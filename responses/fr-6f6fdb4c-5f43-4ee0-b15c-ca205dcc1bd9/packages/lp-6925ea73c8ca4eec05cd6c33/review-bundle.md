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
  "seconds": 12.0,
  "detail": "run by the remote factory executor at 97082a5b4f4ddcafc4d5a90ad4bdf360084f65a6"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.9,
  "detail": "run by the remote factory executor at 97082a5b4f4ddcafc4d5a90ad4bdf360084f65a6"
 }
]
```

## lk-ddee66b7-4a51-492c-a506-62c2b523b05f

- inputSha256: `4c0679c51b32e0927a0d65d19d4a920299768fd4c5e114d3cfd9b61b456ac081`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-186a4a6b2618825fd93c0fc6 (context), flemish-vlarem-ii-1995/p-58d00983b70148a53179f1fe (cited), flemish-vlarem-ii-1995/p-40254d6378318b79cb429433 (context), flemish-vlarem-ii-1995/p-bb7d19af952fe53e9c986cc0 (cited), flemish-vlarem-ii-1995/p-b57d1eac1efe1065468121a3 (cited), flemish-vlarem-ii-1995/p-4cd7f8a87622a826c1a4ac89 (context), flemish-vlarem-ii-1995/p-a56bdcf2e9b4cfdf5fe07d82 (cited), flemish-vlarem-ii-1995/p-e54b1929670da5b80b7ea8d7 (context), flemish-vlarem-ii-1995/p-8993d9f3bf3c2c1964d12c1c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-ddee66b7-4a51-492c-a506-62c2b523b05f","kind":"deadline","title":"VLAREM II arts. 5.16.1.8 § 2 and 5.17.3.1.8 §§ 1-2: the examinations by an environmental expert in the discipline of containers for gases or dangerous substances are repeated at least every five years from the commissioning examination and after each major change or repair (six years for vacuum-insulated gas storage tanks; a shorter term in the previous certificate prevails); for LPG tanks of at most 13,000 litres the periodic examination may be limited to an external examination, and above 13,000 litres the internal examination interval becomes twenty years while the external one stays five","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-58d00983b70148a53179f1fe","versionStart":"2017-02-23","quote":"§2. De periodieke onderzoeken, vermeld in paragraaf 1, worden, tenzij een andere termijn is bepaald overeenkomstig paragraaf 1 of in de volgende afdelingen, uitgevoerd ten minste om de vijf jaar, beginnend bij het onderzoek bij ingebruikname, en na elke belangrijke aanpassing of belangrijke herstelling van de installatie. Voor vacuümgeïsoleerde gasopslagreservoirs is de maximumtermijn evenwel zes jaar in plaats van vijf jaar."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-58d00983b70148a53179f1fe","versionStart":"2017-02-23","quote":"Als in het voorgaande afgeleverde attest een kleinere maximumtermijn is opgelegd, wordt deze kleinere maximumtermijn geëerbiedigd, eventueel alleen voor de controles, bepaald in het attest."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b57d1eac1efe1065468121a3","versionStart":"2017-02-23","quote":"2) lpg-reservoirs met een inhoudsvermogen van maximaal 13.000 liter:\nHet periodiek onderzoek mag zich beperken tot een uitwendig onderzoek."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b57d1eac1efe1065468121a3","versionStart":"2017-02-23","quote":"Wat het inwendig onderzoek betreft, wordt de i maximumtermijn, vermeld in paragraaf 2, van de periodieke onderzoeken van vijf jaar op twintig jaar gebracht. De termijn voor het uitwendig periodiek onderzoek blijft echter vijf jaar."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a56bdcf2e9b4cfdf5fe07d82","versionStart":"2017-02-23","quote":"§2. De periodieke onderzoeken, vermeld in paragraaf 1, worden, tenzij een andere termijn is bepaald conform paragraaf 1 of in de volgende afdelingen, uitgevoerd ten minste om de vijf jaar, beginnend bij het onderzoek bij ingebruikname, en na elke belangrijke aanpassing of belangrijke herstelling van de installatie."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-bb7d19af952fe53e9c986cc0","versionStart":"2017-02-23","quote":"De onderzoeken, vermeld in deze afdeling voor bepaalde installaties, uit te voeren door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen"}],"actor":{"text":"Operator of a gas installation (chapter 5.16) or a store of dangerous gases (section 5.17.3), such as a fixed LPG or propane tank, for which the decree prescribes expert examinations.","evidenceIds":["e5","e6"]},"action":{"text":"Have the periodic examinations carried out by an environmental expert in the discipline of containers for gases or dangerous substances.","evidenceIds":["e1","e5","e6"]},"conditions":[{"text":"The five-year rule applies unless another term is set under § 1 of the article or in the following sections.","evidenceIds":["e1","e5"]},{"text":"A shorter maximum term set in the previous certificate must be respected.","evidenceIds":["e2"]}],"exceptions":[{"text":"LPG tanks of at most 13,000 litres: the periodic examination may be limited to an external examination.","evidenceIds":["e3"]},{"text":"LPG tanks over 13,000 litres: internal examination at most every twenty years, external examination every five years.","evidenceIds":["e4"]}],"timing":[{"text":"At least every five years, counted from the commissioning examination, and after each major change or major repair; six years for vacuum-insulated gas storage tanks.","evidenceIds":["e1","e5"]}],"quantities":[{"text":"13,000 litres capacity separates the LPG regimes.","evidenceIds":["e3","e4"]}],"limitations":["Read from the Codex Vlaanderen plain-text copy of VLAREM II (SHA-256 1acee144…), whose table of contents lists arts. 5.16.1.8 and 5.17.3.1.8 with the version '23/02/2017 - ...' (no end date recorded in the copy); the effective period on 9 December 2026, later amendments and the authentic Belgian Official Gazette text were not verified.","The two articles carry the same rule for chapter 5.16 (gases) and section 5.17.3 (stores of dangerous gases). Compared at review: § 1, b) is the same in both for LPG tanks and vacuum-insulated tanks. They differ for compressed-air vessels, which always need an internal examination: art. 5.16.1.8 sets the threshold at PS x V above 3,000 bar.litre (PS more than 4 bar gauge) or PS above 3,000 bar, art. 5.17.3.1.8 at a content above 300 litres. Other gas tanks need an internal examination as well, unless an expert's risk analysis shows no internal corrosion can occur. These points are not claimed here. Rubric 17.1.2.2 (annex 1, version from 3 November 2026, read at review) classifies every store of dangerous gases in fixed reservoirs: class 3 up to 3,000 litres water capacity, class 2 up to 10,000 litres, class 1 above.","§ 1 also allows the expert to change internal-examination intervals (up to ten years, or twenty in the permit) and to accept alternative methods; those options are not claimed here. The federal royal decree of 21 October 1968 on LPG stores is saved (source propane-butane-stores-royal-decree-1968) but was not compared for this proposition.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-e04c5bbd-a55b-40e6-868b-4396e89cf4ee

- inputSha256: `7f8cda8b028d380843feea5cc84e39a72e99b3875869546817f39cfbacae8544`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-03e73f6c3f5f174fa8148992 (context), flemish-vlarem-ii-1995/p-0f774482b41e248fe316019b (cited), flemish-vlarem-ii-1995/p-28bbdbf39532d9e4451d2714 (cited), flemish-vlarem-ii-1995/p-c2725fe15e6d8116eaf96dcb (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e04c5bbd-a55b-40e6-868b-4396e89cf4ee","kind":"obligation","title":"VLAREM II arts. 6.5.1.1 and 6.5.1.3 (private heating-oil storage installations under 5,000 kg for dwellings, versions from 1 January 2025): the installation and its parts are built, transported, placed and connected under annex 5.17.2 and the applicable codes of good practice; the tank has an overfill system under annex 5.17.7 (an audible warning at 95% audible for the supplier, or automatic shut-off at no more than 98%; an alarm whistle on a tank placed before 1 January 2025 suffices until 31 December 2035), a vent ending where nuisance to neighbours is as limited as possible with measures against water entering, and a level-measuring facility","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0f774482b41e248fe316019b","versionStart":"2025-01-01","quote":"ART. 6.5.1.1. (vanaf 2025-01-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0f774482b41e248fe316019b","versionStart":"2025-01-01","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op particuliere opslaginstallaties waarvan de stookolietank een inhoud heeft van minder dan 5.000 kg. Met opslaginstallatie wordt bedoeld het geheel van vaste houder(s), het systeem tegen overvulling, leidingen, in voorkomend geval inkuiping en lekdetectiesysteem en alle toebehoren tot aan de verbrandingsinstallatie en dienstig voor de verwarming van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0f774482b41e248fe316019b","versionStart":"2025-01-01","quote":"De opslaginstallaties en hun onderdelen dienen gebouwd, getransporteerd, geplaatst en aangesloten volgens bijlage 5.17.2 en de toepasselijke codes van goede praktijk."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-28bbdbf39532d9e4451d2714","versionStart":"2025-01-01","quote":"ART. 6.5.1.3. (vanaf 2025-01-01)"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-28bbdbf39532d9e4451d2714","versionStart":"2025-01-01","quote":"De houder is uitgerust met:\n1° een van de volgende systemen conform bijlage 5.17.7:\na) een overvulwaarschuwingssysteem met een akoestisch signaal dat verwittigt zodra de te vullen houder voor 95% is gevuld, en dat hoorbaar is voor de leverancier. Het voormelde systeem kan mechanisch of elektronisch zijn. Een houder die geplaatst is voor 1 januari 2025, met alleen een alarmfluit als waarschuwingssysteem is maar afdoende tot en met 31 december 2035;\nb) een overvulbeveiligingssysteem waarbij de vloeistoftoevoer automatisch wordt afgesloten zodra de te vullen houder voor maximaal 98% is gevuld. Het voormelde systeem kan mechanisch of elektronisch zijn;"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-28bbdbf39532d9e4451d2714","versionStart":"2025-01-01","quote":"2° een ontluchtingssysteem dat uitmondt op een plaats waar de mogelijke hinder voor de buurt zo beperkt mogelijk is. Alle nodige maatregelen worden getroffen om waterinfiltratie via het ontluchtingssysteem te voorkomen;"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-28bbdbf39532d9e4451d2714","versionStart":"2025-01-01","quote":"3° een mogelijkheid tot peilmeting."}],"actor":{"text":"Owner or user of a private storage installation with a fuel-oil tank of less than 5,000 kg heating a building used mainly as a dwelling, and the installer placing it.","evidenceIds":["e2","e3"]},"action":{"text":"Builds, transports, places and connects the installation under annex 5.17.2 and the applicable codes of good practice and equips the tank with an overfill system, a vent and a level-measuring facility.","evidenceIds":["e3","e5","e6","e7"]},"conditions":[{"text":"Overfill system under annex 5.17.7: an audible warning when the tank is 95% full that the supplier can hear, or automatic shut-off at no more than 98% (mechanical or electronic).","evidenceIds":["e5"]},{"text":"The vent ends where possible nuisance to the neighbourhood is as limited as possible, with all necessary measures against water infiltration through it.","evidenceIds":["e6"]}],"exceptions":[{"text":"A tank placed before 1 January 2025 with only an alarm whistle as warning system complies until 31 December 2035.","evidenceIds":["e5"]}],"timing":[{"text":"Alarm-whistle transition until 31 December 2035; article versions from 1 January 2025.","evidenceIds":["e5","e1","e4"]}],"quantities":[{"text":"Less than 5,000 kg fuel-oil tank; 95% warning; at most 98% shut-off.","evidenceIds":["e2","e5"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); arts. 6.5.1.1 and 6.5.1.3 are shown in the version 'vanaf 2025-01-01', the only version of these provisions in the archived text. Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","Chapter 6.5 (part 6, rules for installations that are not classified) applies to private storage installations whose fuel-oil tank holds less than 5,000 kg and serves to heat a building used mainly as a dwelling (art. 6.5.1.1); it is the regime most relevant to heating installers and renovation contractors. Whether an installation falls under chapter 6.5 or a classified regime was not verified for any case.","lk-910f502f-5d67-4930-a03c-85dcdc6a481b already cites art. 6.5.1.1 for the permitted above-ground tank types (art. 6.5.2.1). Annex 5.17.7 repeats the private-tank alarm-whistle transition to 31 December 2035 (separate proposition).","For a heating installer, these are installation checklist items; Flie could offer them as a configurable office checklist, not as a compliance statement.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-e0d29f2e-73d6-46f7-a981-6d4c35100d1a

- inputSha256: `973aed594883754630514075ed56faa6437bdbca514de1b085a52b32898263f3`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-057439a9494883b3b4b750ab (context), flemish-vlarem-ii-1995/p-aebfeaa35e2e35ad48ad398b (cited), flemish-vlarem-ii-1995/p-bb132bcccdcf5aa0f9698a4a (context), flemish-vlarem-ii-1995/p-e1c7d90d00c103fc8f7291b2 (context), flemish-vlarem-ii-1995/p-0b005421b0bf524ab8e5bcd0 (cited), flemish-vlarem-ii-1995/p-61bf4941f949521bf1d92da1 (context), flemish-vlarem-ii-1995/p-2bebc1da23844a1b6dccd45b (context), flemish-vlarem-ii-1995/p-37eed3bb264da00dfff1e590 (cited), flemish-vlarem-ii-1995/p-f983229eba08444a4a6e629f (cited), flemish-vlarem-ii-1995/p-1309ce0598ea5f664496fa23 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e0d29f2e-73d6-46f7-a981-6d4c35100d1a","kind":"prohibition","title":"VLAREM II art. 5.17.3.3.9 §§ 1, 4 and 5 (stores of dangerous gases in fixed tanks): precise written instructions are given to the person filling and that person keeps constant attentive supervision; filling hoses are used only in the open air unless the permit says otherwise (for class 3 stores an approved expert may allow part of the hose indoors, stated in the examination report); filling a fixed tank with visible defects that may affect safety, or without a report of an approved body or expert showing that the store meets the rules and conditions, is prohibited","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-aebfeaa35e2e35ad48ad398b","versionStart":"2014-10-04","quote":"is deze subafdeling van toepassing op de opslagplaatsen voor gevaarlijke gassen, vermeld in rubriek 17.1.2.2 van de indelingslijst, in vaste houders."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0b005421b0bf524ab8e5bcd0","versionStart":"2017-02-23","quote":"§1. Nauwkeurige en schriftelijke onderrichtingen worden aan de aangestelde gegeven voor de verschillende te verrichten handelingen. Een aangestelde moet voortdurend aandachtig toezicht houden op de behandelingen die aan de gang zijn."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-37eed3bb264da00dfff1e590","versionStart":"2017-02-23","quote":"Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, mogen de slangen die voor het vullen aangewend worden slechts in open lucht gebruikt worden."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-37eed3bb264da00dfff1e590","versionStart":"2017-02-23","quote":"Voor de opslagplaatsen, ingedeeld in klasse 3, kan de erkende milieudeskundige toestemming verlenen om een gedeelte van de slang niet in open lucht te gebruiken. Deze toestemming dient uitdrukkelijk vermeld in het verslag van onderzoek van de opslagplaats."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f983229eba08444a4a6e629f","versionStart":"2017-02-23","quote":"§5. Het is verboden een vaste houder te vullen die zichtbare gebreken vertoont die de veiligheid kunnen schaden of die niet het voorwerp uitmaakt van een verslag opgesteld door een erkend organisme of een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, verslag waaruit blijkt dat de opslagplaats voldoet aan de reglementaire voorschriften en aan de opgelegde voorwaarden."}],"actor":{"text":"Operator of a store of dangerous gases in fixed tanks (rubric 17.1.2.2), and the person ('aangestelde') who fills it.","evidenceIds":["e1","e2"]},"action":{"text":"Give precise written instructions and keep constant supervision during filling; use filling hoses only in the open air; do not fill a fixed tank that shows safety-relevant visible defects or that has no report showing compliance.","evidenceIds":["e2","e3","e5"]},"conditions":[{"text":"The hose rule applies unless the environmental permit provides otherwise.","evidenceIds":["e3"]}],"exceptions":[{"text":"For class 3 stores an approved environmental expert may allow part of the hose not to be in the open air, if stated expressly in the examination report.","evidenceIds":["e4"]}],"limitations":["Read from the Codex Vlaanderen plain-text copy of VLAREM II (SHA-256 1acee144…), whose table of contents lists art. 5.17.3.3.9 with the version '23/02/2017 - ...' (no end date recorded in the copy); the effective period on 9 December 2026, later amendments and the authentic Belgian Official Gazette text were not verified.","The scope article 5.17.3.3.1 is listed with the version '04/10/2014 - ...'. Its § 2 excludes stores existing on 1 May 1999 except as provided in art. 5.17.3.3.17, which makes art. 5.17.3.3.9 apply to them as well; §§ 2-3 of art. 5.17.3.3.9 (filling percentages and vapour pressure) were read but are not claimed here. The federal royal decree of 21 October 1968 on LPG stores, preserved by art. 5.17.3.3.1, is saved (source propane-butane-stores-royal-decree-1968) but was not compared for this proposition.","The similar rule for portable cylinders with an expired inspection date is an earlier proposition on another article and is not repeated.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-e3229298-5344-4f2b-acdf-0ff466ed524d

- inputSha256: `629ca2405678b281232a51810ef3f7ff09bd8694d9a2958586fadad8c818b067`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-045e57febad1369a0b37196c (context), flemish-vlarem-ii-1995/p-a7a8f80a0cee093e2582c5ae (cited), flemish-vlarem-ii-1995/p-0c99aaf635fd24d061767353 (context), flemish-vlarem-ii-1995/p-2b30b7ebfafc5426b5e5d3ed (cited), flemish-vlarem-ii-1995/p-c6704cd39ea95572aaaae14e (cited), flemish-vlarem-ii-1995/p-87f3905b22136d2222b1b1e3 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e3229298-5344-4f2b-acdf-0ff466ed524d","kind":"obligation","title":"VLAREM II art. 4.1.9.2.2 §§ 2-3 (version from 3 November 2026): an environmental coordinator of the first level (installations marked A) holds a master's degree in a listed field, or a master's degree with three years of in-house environmental experience, or a bachelor's degree in a listed field with three years, or any bachelor's degree with five years; one of the second level (marked B) holds a listed bachelor's degree, a bachelor's degree with three years, a listed higher vocational diploma with three years or a listed secondary diploma with five years; both also need the recognised supplementary course or professional qualification, unless recognised on an application before 1 January 2000; an employee may be appointed once, for at most three years, while enrolled in that course; a person recognised on an application filed before 1 January 2027, or who did the coordinator tasks as the operator's employee before 3 November 2026, may stay appointed without these diplomas","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a7a8f80a0cee093e2582c5ae","versionStart":"2026-11-03","quote":"ART. 4.1.9.2.2. (vanaf 2026-11-03)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2b30b7ebfafc5426b5e5d3ed","versionStart":"2026-11-03","quote":"§2. Voor de inrichtingen of activiteiten die in de vijfde kolom van de indelingslijst met de letter “A” zijn aangeduid of voor de milieutechnische eenheid of een groep van inrichtingen of activiteiten die een dergelijke inrichting of activiteit omvat, beschikt de milieucoördinator over minstens een van de volgende kwalificaties:"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2b30b7ebfafc5426b5e5d3ed","versionStart":"2026-11-03","quote":"1° de graad van master of een daarmee gelijkgeschakelde graad als vermeld in artikel II.60 en II.377 van de Codex Hoger Onderwijs van 11 oktober 2013, uit een afstudeerrichting voor master als vermeld in bijlage 4.1.9.2.2 die bij dit besluit is gevoegd;\n2° de graad van master of een daarmee gelijkgeschakelde graad als vermeld in artikel II.60 en II.377 van de Codex Hoger Onderwijs van 11 oktober 2013 en een nuttige ervaring van minstens drie jaar met betrekking tot bedrijfsinterne milieuzorg;\n3° de graad van bachelor of een daarmee gelijkgeschakelde graad als vermeld in artikel II.59, II.60 en II.378 van de Codex Hoger Onderwijs van 11 oktober 2013, uit een afstudeerrichting voor bachelor als vermeld in bijlage 4.1.9.2.2 die bij dit besluit is gevoegd en een nuttige ervaring van minstens drie jaar met betrekking tot bedrijfsinterne milieuzorg;\n4° de graad van bachelor of een daarmee gelijkgeschakelde graad als vermeld in de Codex Hoger Onderwijs van 11 oktober 2013 en een nuttige ervaring van minstens vijf jaar met betrekking tot bedrijfsin­terne mi­lieuzorg."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2b30b7ebfafc5426b5e5d3ed","versionStart":"2026-11-03","quote":"Tenzij de milieucoördinator, vermeld in het eerste lid, erkend is als milieucoördinator door de Vlaamse minister op ba­sis van een aanvraag die daarvoor is ingediend voor 1 januari 2000, voldoet de milieucoördinator bovendien aan minstens een van de volgende voorwaarden:\n1° met vrucht een cursus aanvullende vorming voor milieucoördinatoren van het eerste niveau hebben afgerond die verstrekt is door een opleidingscentrum dat erkend is met toepassing van het VLAREL van 19 november 2010;\n2° met vrucht een overgangscursus van het tweede naar het eerste niveau hebben afgerond die verstrekt is door een opleidingscentrum dat erkend is met toepassing van het VLAREL van 19 november 2010;\n3° beschikken over de erkende beroepskwalificatie van milieucoördinator type A, ingeschaald op niveau 7 van de Vlaamse kwalificatiestructuur met toepassing van artikel 12 van het decreet van 30 april 2009 betreffende de kwalificatiestructuur, waarvan de inhoud in overeenstemming is met bijlage 2 van het VLAREL van 19 november 2010."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2b30b7ebfafc5426b5e5d3ed","versionStart":"2026-11-03","quote":"In afwijking van het tweede lid kan een persoon die werknemer is van de exploitant eenmalig en voor een periode van maximaal drie jaar als milieucoördinator worden aangesteld op voorwaarde dat die ingeschreven is voor de cursus aanvullende vorming voor milieucoördinatoren."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c6704cd39ea95572aaaae14e","versionStart":"2026-11-03","quote":"§3. Voor de inrichtingen of activiteiten die in de vijfde kolom van de indelingslijst met de letter “B” zijn aangeduid of voor de milieutechni­sche een­heid of een groep van inrich­tin­gen of activiteiten die een dergelijke inrichting of activiteit omvat en die geen inrichting of activiteit als vermeld in paragraaf 2 omvat, beschikt de milieucoördinator over minstens een van de volgende kwalificaties:"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c6704cd39ea95572aaaae14e","versionStart":"2026-11-03","quote":"1° de graad van bachelor of een daarmee gelijkgeschakelde graad als vermeld in artikel II.59 en II.378 van de Codex Hoger Onderwijs van 11 oktober 2013, uit een afstudeerrichting voor bachelor als vermeld in bijlage 4.1.9.2.2 die bij dit besluit is gevoegd;\n2° de graad van bachelor of een daarmee gelijkgeschakelde graad als vermeld in artikel II.59 en II.378 van de Codex Hoger Onderwijs van 11 oktober 2013 en een nuttige ervaring van minstens drie jaar met betrekking tot bedrijfsin­terne mi­lieuzorg;\n3° een diploma van het hoger beroepsonderwijs of een studiebewijs dat krachtens een wettelijke norm, een Europese richtlijn of een internationale overeenkomst hiermee als gelijkwaardig wordt erkend, als vermeld in artikel II.176 van de Codex Hoger Onderwijs van 11 oktober 2013, uit een afstudeerrichting voor gegradueerden als vermeld in bijlage 4.1.9.2.2 die bij dit besluit is gevoegd en een nuttige ervaring van minstens drie jaar met betrekking tot bedrijfsinterne milieuzorg;\n4° een diploma secundair onderwijs of een gelijkwaardig getuigschrift of certificaat, uit een afstudeerrichting voor secundair onderwijs als vermeld in bijlage 4.1.9.2.2 die bij dit besluit is gevoegd en een nuttige ervaring van minstens vijf jaar met betrekking tot bedrijfsin­terne milieuzorg."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c6704cd39ea95572aaaae14e","versionStart":"2026-11-03","quote":"Tenzij de milieucoördinator, vermeld in het eerste lid, erkend is als milieucoördinator door de Vlaamse minister op ba­sis van een aanvraag die daarvoor is ingediend voor 1 januari 2000, voldoet de milieucoördinator bovendien aan minstens een van de volgende voorwaarden:\n1° met vrucht een cursus aanvullende vorming voor milieucoördinatoren van het tweede niveau hebben afgerond die verstrekt is door een opleidingscentrum, dat erkend is met toepassing van het VLAREL van 19 november 2010;\n2° beschikken over de erkende beroepskwalificatie van milieucoördinator type B, ingeschaald op niveau 6 van de Vlaamse kwalificatiestructuur met toepassing van artikel 12 van het decreet van 30 april 2009 betreffende de kwalificatiestructuur, waarvan de inhoud in overeenstemming is met bijlage 2 van het VLAREL van 19 november 2010."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c6704cd39ea95572aaaae14e","versionStart":"2026-11-03","quote":"Een persoon die voor 3 november 2026 ingeschreven was voor de cursus aanvullende vorming voor milieucoördinatoren van het tweede niveau, vermeld in het tweede lid, en die de opleiding met vrucht afrondt, wordt voor de toepassing van het eerste lid, 3° en 4°, geacht te beschikken over een diploma uit een afstudeerrichting als vermeld in bijlage 4.1.9.2.2 die bij dit besluit is gevoegd."},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2b30b7ebfafc5426b5e5d3ed","versionStart":"2026-11-03","quote":"In afwijking van het eerste lid kan een persoon die erkend werd als milieucoördinator door de Vlaamse minister op ba­sis van een aanvraag die daarvoor is ingediend voor 1 januari 2027 of die voor 3 november 2026 als werknemer van de exploitant de taken van milieucoördinator uitoefende, als milieucoördinator worden aangesteld en aangesteld blijven voor het niveau, de inrichting, de activiteit of de milieutechnische eenheid waarvoor die voordien als milieucoördinator aangesteld was of kon worden aangesteld, alsook voor soortgelijke inrichtingen, activiteiten of milieutechnische eenheden."},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c6704cd39ea95572aaaae14e","versionStart":"2026-11-03","quote":"In afwijking van het eerste lid kan een persoon die erkend werd als milieucoördinator door de Vlaamse minister op ba­sis van een aanvraag die daarvoor is ingediend voor 1 januari 2027 of die voor 3 november 2026 als werknemer van de exploitant de taken van milieucoördinator uitoefende, als milieucoördinator worden aangesteld en aangesteld blijven voor het niveau, de inrichting, de activiteit of de milieutechnische eenheid waarvoor die voordien als milieucoördinator aangesteld was of kon worden aangesteld, alsook voor soortgelijke inrichtingen, activiteiten of milieutechnische eenheden."}],"actor":{"text":"The operator of a class 1 or 2 installation marked A or B in column 5 of the classification list (for a contractor, e.g. a class 1 crushing or sorting installation for construction waste) and the person it appoints as environmental coordinator.","evidenceIds":["e2","e6"]},"action":{"text":"Appoints as environmental coordinator a person holding one of the listed qualifications for the level (first level for A, second level for B) who has also completed the recognised supplementary course or holds the recognised professional qualification.","evidenceIds":["e2","e3","e4","e6","e7","e8"]},"conditions":[{"text":"First level (A): master in a field listed in annex 4.1.9.2.2; any master with at least three years of useful in-house environmental experience; bachelor in a listed field with three years; or any bachelor with five years.","evidenceIds":["e3"]},{"text":"Second level (B): bachelor in a listed field; any bachelor with three years; listed higher vocational diploma with three years; or listed secondary-education diploma with five years of useful in-house environmental experience.","evidenceIds":["e7"]},{"text":"In addition: completed supplementary training (first level, or the transition course from second to first level) at a VLAREL-recognised centre, or the recognised professional qualification of environmental coordinator type A (level 7) or type B (level 6).","evidenceIds":["e4","e8"]}],"exceptions":[{"text":"The additional course condition does not apply to a coordinator recognised by the Flemish minister on an application filed before 1 January 2000.","evidenceIds":["e4","e8"]},{"text":"By way of derogation from the diploma and experience conditions, a person recognised as environmental coordinator by the Flemish minister on an application filed before 1 January 2027, or who performed the coordinator tasks as the operator's employee before 3 November 2026, may be appointed and stay appointed for the level, installation, activity or technical unit for which that person was or could be appointed before, and for similar ones (same wording in § 2 and § 3).","evidenceIds":["e10","e11"]},{"text":"An employee of the operator may be appointed once, for at most three years, if enrolled in the supplementary training course.","evidenceIds":["e5"]},{"text":"A person enrolled before 3 November 2026 in the second-level supplementary course who completes it is deemed to hold a diploma in a listed field for the second level.","evidenceIds":["e9"]}],"timing":[{"text":"Version from 3 November 2026; the one-off employee appointment lasts at most three years.","evidenceIds":["e1","e5"]}],"quantities":[{"text":"Experience of three or five years of useful in-house environmental care, depending on the diploma.","evidenceIds":["e3","e7"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); art. 4.1.9.2.2 is shown in its version 'vanaf 2026-11-03'. Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","Overlaps in part with lk-22157659-3804-42da-99cf-3524c002f127 (appointment, grandfathering and the recognition requirement until 1 January 2027), which quotes the same passages, and with lk-54e86423 and lk-35be9e40, which state the transitional rules (grandfathering, the one-off three-year appointment of an enrolled employee, the deemed diploma for the second level, recognition until 1 January 2027) from art. 15 of the amending decree of 1 October 2026. What this proposition adds is the diploma, experience and course conditions. Not claimed here: until 1 January 2027 a coordinator who is not the operator's employee and is appointed for two or more installations that are not one technical unit must be recognised under VLAREL. The annex listing the fields of study (bijlage 4.1.9.2.2) was not read.","In the extracted § 2 and § 3 the subparagraph on persons who performed the tasks before 4 July 1996 is cut off by a long run of soft hyphens; that rule was not read and is not claimed.","Only relevant where the company itself operates an installation marked A or B; most contractor activities are class 2 or 3 without a coordinator letter.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-e4f5b18a-6b0f-467b-bdd8-a75b78f63d09

- inputSha256: `5b6a8863a9fe8a7debc7ba10383968dfe0c638c2220010f781a4cdedc56130ac`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-5ad147a377f2db4c0ea67b11 (context), flemish-vlarem-ii-1995/p-f289fe1ffb5ee0adb958e3b1 (cited), flemish-vlarem-ii-1995/p-af0b0f3ae797ef9bb50013eb (context), flemish-vlarem-ii-1995/p-5e16bd475214ec7e16606597 (context), flemish-vlarem-ii-1995/p-96c670cf8f08b43a3ea7fe58 (cited), flemish-vlarem-ii-1995/p-da4e59eb4615ddfcd60b4639 (context), flemish-vlarem-ii-1995/p-9c1ca820e9c3a8c1585974f6 (context), flemish-vlarem-ii-1995/p-f660237f78ba9688a5e91eb8 (cited), flemish-vlarem-ii-1995/p-fd93079f4308aeb744242792 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e4f5b18a-6b0f-467b-bdd8-a75b78f63d09","kind":"obligation","title":"VLAREM II art. 5.16.3.3, § 3, 4°, and annex 5.16.8 (version from 1 January 2026): accessible parts of an air-conditioning or combined air-conditioning and ventilation system above 70 kW nominal output are inspected every five years by a recognised airco energy expert; a new system bringing a building above 70 kW is first inspected within twelve months of commissioning; the report is copied to the building owner and kept by operator and owner for at least five years; exemptions for systems under an energy-performance contract, utility-managed systems and non-residential buildings with building automation and control systems","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f289fe1ffb5ee0adb958e3b1","versionStart":"2026-01-01","quote":"ART. 5.16.3.3. (vanaf 2026-01-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-96c670cf8f08b43a3ea7fe58","versionStart":"2026-01-01","quote":"De toegankelijke delen van een airconditioningsysteem of een gecombineerd airconditioning- en ventilatiesysteem met een nominaal vermogen van meer dan 70 kW worden iedere vijf jaar gekeurd door een erkende airco-energiedeskundige als vermeld in artikel 6, 1°, f), van het VLAREL."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-96c670cf8f08b43a3ea7fe58","versionStart":"2026-01-01","quote":"Een nieuw airconditioningsysteem of gecombineerd airconditioning- en ventilatiesysteem dat geplaatst wordt in of bij een gebouw waar na de plaatsing van het nieuwe systeem meer dan 70 kW nominaal vermogen aanwezig is, wordt binnen twaalf maanden na de inbedrijfstelling een eerste keer gekeurd."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-96c670cf8f08b43a3ea7fe58","versionStart":"2026-01-01","quote":"Het keuringsverslag bevat minstens het resultaat van de keuring, en ook aanbevelingen voor een kostenefficiënte verbetering van de energieprestatie van het gekeurde systeem."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-96c670cf8f08b43a3ea7fe58","versionStart":"2026-01-01","quote":"De exploitant bezorgt een duplicaat van het keuringsverslag aan de eigenaar van het gebouw. De exploitant en de eigenaar van het gebouw houden het keuringsverslag ten minste vijf jaar ter beschikking van de toezichthouder."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-96c670cf8f08b43a3ea7fe58","versionStart":"2026-01-01","quote":"De keuring is niet verplicht voor:"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-96c670cf8f08b43a3ea7fe58","versionStart":"2026-01-01","quote":"a) airconditioningsystemen die onder een overeengekomen energieprestatiecriterium of een contractuele regeling vallen waarin een niveau van energie-efficiëntieverbetering is vermeld;"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-96c670cf8f08b43a3ea7fe58","versionStart":"2026-01-01","quote":"b) airconditioningsystemen die worden beheerd door een nutsbedrijf- of netwerkexploitant en daarom aan prestatiemonitoringsmaatregelen aan de systeemzijde zijn onderworpen;"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-96c670cf8f08b43a3ea7fe58","versionStart":"2026-01-01","quote":"c) niet-residentiële gebouwen met een of meer airconditioningsystemen of gecombineerde airconditioning- en ventilatiesystemen die voorzien zijn van gebouwautomatiserings- en controlesystemen als vermeld in artikel 11.1/1.2 van het Energiedecreet van 8 mei 2009."},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-96c670cf8f08b43a3ea7fe58","versionStart":"2026-01-01","quote":"In de gevallen, vermeld in het eerste lid, 4°, a) en b), moet de aanpak hetzelfde globale resultaat opleveren als de keuring. De airconditioningsystemen moeten worden onderworpen aan een regelmatige beoordeling."},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f660237f78ba9688a5e91eb8","versionStart":"2026-01-01","quote":"De keuring van airconditioningsystemen en gecombineerde airconditioning- en ventilatiesystemen omvat:\n1° een controle van de documentatie;\n2° een visuele inspectie van het systeem;\n3° een beoordeling van het correcte gebruik;\n4° een controle van een aantal werkingsparameters van het systeem."},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f660237f78ba9688a5e91eb8","versionStart":"2026-01-01","quote":"De keuring wordt uitgevoerd aan de hand van de sjabloon waarvan het model ter beschikking wordt gesteld op de website van het Vlaams Energie- en Klimaatagentschap."}],"actor":{"text":"Operator of an air-conditioning system above 70 kW nominal output and the building owner; the inspection is done by a recognised airco energy expert (VLAREL art. 6, 1°, f).","evidenceIds":["e2","e5"]},"action":{"text":"Has the accessible parts of the system inspected every five years, sends a duplicate of the report to the building owner and keeps the report available.","evidenceIds":["e2","e5"]},"conditions":[{"text":"The inspection covers documentation, visual inspection, correct use and operating parameters, using the template published by the Flemish Energy and Climate Agency; the report contains the result and cost-efficient improvement recommendations.","evidenceIds":["e4","e11","e12"]}],"exceptions":[{"text":"Not required for systems under an agreed energy-performance criterion or contractual arrangement, systems managed by a utility or network operator with system-side performance monitoring, and non-residential buildings with building automation and control systems; for the first two the approach must give the same overall result and regular assessment.","evidenceIds":["e6","e7","e8","e9","e10"]}],"timing":[{"text":"Every five years; a new system bringing the building above 70 kW is first inspected within twelve months after commissioning; report kept at least five years. Article version from 1 January 2026.","evidenceIds":["e2","e3","e5","e1"]}],"quantities":[{"text":"Threshold: nominal output of more than 70 kW.","evidenceIds":["e2","e3"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); article 5.16.3.3 is shown in the version 'vanaf 2026-01-01', the only version of these provisions in the archived text. Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","Article 5.16.3.3 sits in section 5.16.3 of VLAREM II, which applies to classified refrigeration installations and heat pumps (rubric 16.3 of the classification list); non-classified installations fall under chapter 6.8 (see lk-3d7bce21 and lk-14e59202), and the EU F-gas rules apply in parallel. Whether a given installation is classified was not assessed.","Whether § 3, 4° applies only to classified installations or is mirrored for non-classified systems in other Flemish energy rules was not checked.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-e6206e3f-adda-464a-9e9d-2ab0fa1ded1c

- inputSha256: `407b38b23f9a265e0538975e01d90a3499ee71fc53f81e90fcabca90c1203776`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-4c038979db98f02370a19dbc (context), flemish-vlarem-ii-1995/p-8cc892f45fc83f89f3ac4353 (cited), flemish-vlarem-ii-1995/p-130414d4b37045b82d239545 (cited), flemish-vlarem-ii-1995/p-964d7cdaa6087cbe5e19ac4c (context), flemish-vlarem-ii-1995/p-236d1a6e0ea211886920556c (cited), flemish-vlarem-ii-1995/p-8c947bf759a4d40ece351b1a (context), flemish-vlarem-ii-1995/p-03e73f6c3f5f174fa8148992 (context), flemish-vlarem-ii-1995/p-0f774482b41e248fe316019b (cited), flemish-vlarem-ii-1995/p-28bbdbf39532d9e4451d2714 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e6206e3f-adda-464a-9e9d-2ab0fa1ded1c","kind":"obligation","title":"VLAREM II art. 6.5.3.1 §§ 1 and 3 (private heating-oil storage, tanks buried directly in the ground, version from 1 January 2025): without prejudice to the rules for water-catchment areas and protection zones, fuel may be stored in directly buried tanks only in double-walled metal tanks, reinforced thermosetting plastic tanks, stainless steel tanks, prefabricated concrete cylinders with a single-walled metal tank, or systems accepted by a recognised environmental expert for gas or dangerous-substance tanks as offering the same guarantees (signed certificate kept for the supervisor); the top of the tank lies at least 0.50 m below ground level, and loads above it are avoided or, if present, carried by a sufficiently strong cover that does not transfer them to the tank","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8cc892f45fc83f89f3ac4353","versionStart":"2025-01-01","quote":"ART. 6.5.3.1. (vanaf 2025-01-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-130414d4b37045b82d239545","versionStart":"2025-01-01","quote":"§ 1. Met behoud van toepassing van de bepalingen van het besluit van de Vlaamse Regering van 27 maart 1985 houdende reglementering van de handelingen binnen de waterwingebieden en de beschermingszones is de opslag van brandstoffen in rechtstreeks in de grond ingegraven houders toegelaten in :\n1° dubbelwandige houders uit metaal;\n2° houders uit gewapend thermohardende kunststoffen;\n3° houders uit roestvrij staal;\n4° prefabconstructies bestaande uit een prefab betonnen cilindrische houder waarin een enkelwandige metalen houder is geplaatst;"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-130414d4b37045b82d239545","versionStart":"2025-01-01","quote":"5° opslagsystemen die naar voorkoming van bodem- en/of grondwaterverontreiniging toe dezelfde waarborgen bieden als voormelde houders; deze opslagsystemen moeten worden aanvaard door een milieudeskundige erkend in de discipline houders voor gassen of gevaarlijke stoffen; een attest van deze aanvaarding wordt opgesteld en ondertekend door de voormelde milieudeskundige; dit attest wordt ter inzage gehouden van de toezichthouder."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-236d1a6e0ea211886920556c","versionStart":"2025-01-01","quote":"§ 3. Het hoogste punt van de houder moet minstens 0,50 m onder het maaiveld liggen. Het plaatsen van roerende of onroerende lasten boven de houder moet vermeden worden."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-236d1a6e0ea211886920556c","versionStart":"2025-01-01","quote":"Indien dit toch gebeurt moeten alle maatregelen genomen zijn om beschadigingen aan de houder te voorkomen o.a. door een voldoende draagkrachtige afdekking die de lasten (met uitzondering van het eventuele opvullings- en afdekkingsmateriaal) niet overdraagt op de houder."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0f774482b41e248fe316019b","versionStart":"2025-01-01","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op particuliere opslaginstallaties waarvan de stookolietank een inhoud heeft van minder dan 5.000 kg. Met opslaginstallatie wordt bedoeld het geheel van vaste houder(s), het systeem tegen overvulling, leidingen, in voorkomend geval inkuiping en lekdetectiesysteem en alle toebehoren tot aan de verbrandingsinstallatie en dienstig voor de verwarming van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt."}],"actor":{"text":"Owner or user of a private heating-oil storage installation with a tank buried directly in the ground, and the installer or groundworks contractor placing it.","evidenceIds":["e2","e6"]},"action":{"text":"Uses only a permitted tank type for direct burial and places the top of the tank at least 0.50 m below ground level, avoiding loads above it.","evidenceIds":["e2","e4"]},"conditions":[{"text":"Permitted types: double-walled metal tanks; reinforced thermosetting plastic tanks; stainless steel tanks; prefabricated concrete cylindrical tanks containing a single-walled metal tank.","evidenceIds":["e2"]},{"text":"Other storage systems only if a recognised environmental expert for gas or dangerous-substance tanks accepts that they give the same guarantees against soil and groundwater pollution; the expert's signed certificate is kept available for the supervisor.","evidenceIds":["e3"]},{"text":"If movable or immovable loads are nevertheless placed above the tank, a sufficiently load-bearing cover must keep the loads (apart from backfill and cover material) off the tank.","evidenceIds":["e5"]}],"exceptions":[{"text":"Without prejudice to the decree of 27 March 1985 on activities in water-catchment areas and protection zones.","evidenceIds":["e2"]}],"timing":[{"text":"Article version from 1 January 2025.","evidenceIds":["e1"]}],"quantities":[{"text":"Top of the tank at least 0.50 m below ground level.","evidenceIds":["e4"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); art. 6.5.3.1 is shown in the version 'vanaf 2025-01-01', the only version of these provisions in the archived text. Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","Chapter 6.5 (part 6, rules for installations that are not classified) applies to private storage installations whose fuel-oil tank holds less than 5,000 kg and serves to heat a building used mainly as a dwelling (art. 6.5.1.1); it is the regime most relevant to heating installers and renovation contractors. Whether an installation falls under chapter 6.5 or a classified regime was not verified for any case.","Whether a site lies in a water-catchment area (waterwingebied) or protection zone is decided under the decree of 27 March 1985 and its delimitations, which were not consulted; Flie must not infer it.","Art. 6.5.3.1 § 2 lies outside this batch and is not quoted; it allows, for tanks placed in a pit, the storage types of § 1 and also single-walled metal tanks. § 3 is not worded as limited to directly buried tanks, so the 0.50 m depth and load rule may also cover tanks in a pit; that was not settled here. Single-walled metal tanks buried directly are not in the list; existing tanks first filled before 1 August 1995 are exempt from construction rules (art. 6.5.7.1, separate proposition).","Directly relevant to groundworks, driveways and paving over buried heating-oil tanks in renovation projects.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-e6905fb2-d89c-4a1a-b4aa-d77281c0dc05

- inputSha256: `d79cdcffeee152dbca73564b183ee9eb05028ab8a20ec07561a42a24cd378957`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-e1ca23c8a38977fa17a37636 (context), flemish-vlarem-ii-1995/p-992db88cff6442d32d8578d1 (cited), flemish-vlarem-ii-1995/p-48a0550df67653b66af3af60 (context), flemish-vlarem-ii-1995/p-04dafe22e5658c84e9462a04 (context), flemish-vlarem-ii-1995/p-0f950b68798d1248e52b8b98 (cited), flemish-vlarem-ii-1995/p-ff4ebce8410efaade897122f (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e6905fb2-d89c-4a1a-b4aa-d77281c0dc05","kind":"exception","title":"VLAREM II arts. 5.2.2.4.1 and 5.2.2.4.2 § 3: at an installation for storing and treating non-hazardous solid waste, solid waste may be processed if the environmental permit expressly says so, and, by way of derogation from the liquid-tight concrete floor otherwise required for treatment and storage, inert waste and non-tar asphalt are stored and treated on a hardened ground that need not be liquid-tight","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-992db88cff6442d32d8578d1","versionStart":"2019-10-01","quote":"In de inrichting voor de opslag en behandeling van ongevaarlijke afvalstoffen kunnen vaste afvalstoffen worden verwerkt, als dat uitdrukkelijk vermeld is in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0f950b68798d1248e52b8b98","versionStart":"2019-10-01","quote":"§ 3. In afwijking van § 1 en § 2 gebeurt het opslaan en behandelen van inerte afvalstoffen en niet-teerhoudend asfalt op een verharde niet-vloeistofdichte bodem, zonder dat die moet uitgerust zijn met een vloeistofdichte verharding."}],"actor":{"text":"Operator of an installation for the storage and treatment of non-hazardous solid waste (subsection 5.2.2.4).","evidenceIds":["e1","e2"]},"action":{"text":"Store and treat inert waste and non-tar asphalt on a hardened ground; a liquid-tight paving is not required for these materials.","evidenceIds":["e2"]},"conditions":[{"text":"Solid waste may only be processed in the installation if the environmental permit expressly mentions it.","evidenceIds":["e1"]},{"text":"The materials are inert waste or asphalt that does not contain tar.","evidenceIds":["e2"]}],"exceptions":[{"text":"Derogation from § 1 and § 2 of art. 5.2.2.4.2, which otherwise require a liquid-tight concrete or equivalent floor with drainage for treatment and storage.","evidenceIds":["e2"]}],"limitations":["Archived Codex Vlaanderen plain-text VLAREM II (Flemish government decree of 1 June 1995), article version marked '(vanaf 2019-10-01)' with an open end in the archive's table of contents; whether this wording is still in force on 9 December 2026, later amendments and the authentic Belgian Official Gazette text were not verified.","§§ 1, 2 and 5 of art. 5.2.2.4.2 (liquid-tight floor, orderly storage, avoiding long storage and large quantities) were read as context only; they are in another passage.","Tar-containing asphalt and non-inert construction waste are not covered by the derogation; how 'inert' and 'teerhoudend' are determined (definitions, VLAREMA, tar tests) was not checked.","Subsection 5.2.2.4bis (temporary treatment on one construction or demolition site or road work) has its own rules, which were not read.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; empty arrays do not establish the absence of conditions, exceptions or deadlines."]}
```

## lk-e84218fd-1ad5-4e0c-b849-c68abbac078a

- inputSha256: `53d1173a7492de42e78623ef1a6f76259e6521ac000711c2ec3ed2749153c9a4`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-78cb4f9a8cb1a88e68c8660a (context), flemish-vlarem-ii-1995/p-d6462a4e2b1c2cccaa5a5bd2 (cited), flemish-vlarem-ii-1995/p-e314e1aae33aa11d42d45f08 (context), flemish-vlarem-ii-1995/p-fa22482c4c311e61d6dd5bb2 (context), flemish-vlarem-ii-1995/p-917f0bf88871c6f74453c16e (cited), flemish-vlarem-ii-1995/p-e545a9d6a667017793dee4cc (context), flemish-vlarem-ii-1995/p-b1247c6feb969ab80e2f4e4b (context), flemish-vlarem-ii-1995/p-324cd789d45b6f698ef64d1a (cited), flemish-vlarem-ii-1995/p-a524a4fb5ada49b4727ecf03 (context), flemish-vlarem-ii-1995/p-1ca963a84c7bc9fb9dbc9d02 (context), flemish-vlarem-ii-1995/p-3bb42b0e213471dd661c5486 (cited), flemish-vlarem-ii-1995/p-7c7852cc8c59ebee2e49227c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e84218fd-1ad5-4e0c-b849-c68abbac078a","kind":"obligation","title":"VLAREM II arts. 5.32.8.2.2.1 and 5.32.8.3.1 (versions from 1 October 2019): slip-resistant bottom of a hot whirlpool (placed under that heading, although the text says 'zwembad') and of an immersion bath permitted or acknowledged after 1 October 2019","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d6462a4e2b1c2cccaa5a5bd2","versionStart":"2019-10-01","quote":"De bodem van een zwembad dat vergund of geakteerd is na 1 oktober 2019, is slipwerend."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-917f0bf88871c6f74453c16e","versionStart":"2019-10-01","quote":"De bodem van een dompelbad dat vergund of geakteerd is na 1 oktober 2019, is slipwerend."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-324cd789d45b6f698ef64d1a","versionStart":"2024-03-09","quote":"Deze afdeling is van toepassing op de inrichtingen, vermeld in rubriek 32.8 van de indelingslijst, met uitzondering van de inrichtingen die verbonden zijn aan hotels of appartementsgebouwen die niet voor het publiek worden opengesteld."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3bb42b0e213471dd661c5486","versionStart":"2019-10-01","quote":"§ 2. De bodem van het bad is in zijn ondiepe gedeelte ten minste tot op een diepte van 1,35 meter slipwerend."}],"actor":{"text":"Operator of a bath permitted or acknowledged after 1 October 2019.","evidenceIds":["e1","e2"]},"action":{"text":"The bottom is slip-resistant.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Section 5.32.8 applies to installations in rubric 32.8, except baths of hotels or apartment buildings not open to the public.","evidenceIds":["e3"]},{"text":"Permitted or acknowledged after 1 October 2019.","evidenceIds":["e1","e2"]},{"text":"Swimming pools, therapy baths and natural pools have their own rule in art. 5.32.8.2.1.2, § 2: the bottom is slip-resistant in the shallow part, at least down to 1.35 m.","evidenceIds":["e4"]}],"timing":[{"text":"Applies to baths permitted or acknowledged after 1 October 2019.","evidenceIds":["e1","e2"]}],"limitations":["Section 5.32.8 applies to classified fixed baths and swimming facilities; the obligations fall on the operator. A builder or renovator of a pool is named here only as the party likely to execute the design, which the text does not state.","Scope of art. 5.32.8.2.2.1: it is the first article under the heading 'Onderafdeling 5.32.8.2.2. Hot whirlpools', 'Architectonische normen', and its neighbours concern hot whirlpools, while swimming pools have their own slip-resistance rule in art. 5.32.8.2.1.2, § 2. Two readings: (a) it applies to hot whirlpools, its word 'zwembad' being a drafting slip; (b) it applies to every swimming pool permitted or acknowledged after 1 October 2019, over the whole bottom. The text does not settle this; the placement favours (a). A human should decide which reading the company applies.","Read in the Codex copy of VLAREM II (`flemish-vlarem-ii-1995`, SHA-256 1acee144…), which holds the article versions in force on 6 December 2026. Its table of contents lists section 5.32.8 with no end date, and the saved VLAREM II amendment decrees of 12 September 2025 and 1 October 2026 do not touch them. Future article versions that Codex lists but the copy leaves out were not checked one by one. Verify the authentic Gazette text, the classification rubric and any permit-specific conditions before use.","Register entry: the environmental permit conditions of a classified installation (REG-21d350fa). The rules bind the operator; a contractor is bound only through the operator's order.","Research proposition only; not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."]}
```

## lk-ea14b4b9-0162-4c74-a709-bd91fa48dd35

- inputSha256: `c180a24f04deeeaa9e14237a57340d77f9bc8d0d87865cf5f5ca8315ab66fc32`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-3340c756cf5afaa201905541 (context), flemish-vlarem-ii-1995/p-a4ed681011992ca30c57a707 (cited), flemish-vlarem-ii-1995/p-7d314b9acf0840189715b82b (context), flemish-vlarem-ii-1995/p-1acc7ee22447b3f8741188ea (cited), flemish-vlarem-ii-1995/p-217d48b76433010c864bc9e1 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-ea14b4b9-0162-4c74-a709-bd91fa48dd35","kind":"exception","title":"VLAREM II art. 5.29.0.6 (version from 4 November 2026, metal-working installations of rubric 29): the article 4.4.2.2 rule that vapours, mists and waste gases are captured where they arise does not apply to work on voluminous metal structures that must necessarily be done in the open air, such as ship hulls, engineering structures (kunstwerken) and masts; the environmental permit may impose specific measures instead","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a4ed681011992ca30c57a707","versionStart":"2026-11-04","quote":"ART. 5.29.0.6. (vanaf 2026-11-04)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1acc7ee22447b3f8741188ea","versionStart":"2026-11-04","quote":"Artikel 4.4.2.2 is niet van toepassing bij handelingen aan volumineuze metalen constructies, die noodzakelijkerwijs worden uitgevoerd in open lucht, zoals scheepsrompen, boven- en onderbouw van schepen, kunstwerken, masten, en dergelijke. Daarvoor kunnen in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit evenwel specifieke maatregelen worden opgelegd."}],"actor":{"text":"Operator of a classified metal-working installation carrying out work on voluminous metal structures in the open air.","evidenceIds":["e1","e2"]},"action":{"text":"Is not bound by article 4.4.2.2 for that work; the environmental permit for the classified installation may instead impose specific measures.","evidenceIds":["e2"]},"conditions":[{"text":"The work concerns voluminous metal structures that necessarily have to be treated in the open air (examples given: ship hulls, superstructure and substructure of ships, engineering structures, masts and the like).","evidenceIds":["e2"]}],"timing":[{"text":"The archived heading shows the article version applicable from 4 November 2026.","evidenceIds":["e1"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); art. 5.29.0.6 is shown in its version 'vanaf 2026-11-04'. Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","The extracted text is out of document order: the sentence sits under the heading of art. 5.29.0.6 but its passage is mechanically labelled art. 4.4.2.2 and is followed in the same block by dioxin limits for rubrics 20.2 and 29.4. Which paragraph of art. 5.29.0.6 contains the sentence, and that it disapplies art. 4.4.2.2 (capture of emissions at source and discharge via a chimney, see p-e85c0067bd23f992b20a1f36), must be checked in the authentic text.","Only relevant where the company itself operates a classified installation under rubric 29 of the VLAREM I classification list; work on a client's bridge or mast by a contractor is not shown here to be a classified activity of the contractor.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-ec132c39-59c2-410e-bc3a-f689f38f26f4

- inputSha256: `bbc8ca8e0c588148fd333cb838d7cc2e56fb8628ecc61517cef381eff2c4f7df`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-a14a06e2f2dd6edf31598620 (context), flemish-vlarem-ii-1995/p-0777bafc431cc718d757a47e (cited), flemish-vlarem-ii-1995/p-1f0b655cddf63b78c517007b (cited), flemish-vlarem-ii-1995/p-67783ff8494ce5fe1851413a (context)

```json
{"schemaVersion":"1.1.0","id":"lk-ec132c39-59c2-410e-bc3a-f689f38f26f4","kind":"obligation","title":"Register of stored dangerous products in class 1 installations (VLAREM II art. 5.17.1.2, wording from 26 November 2022): the operator of a class 1 installation keeps a register or alternative information carrier stating, per hazard pictogram, at least the nature or hazard category and the quantities of dangerous products stored, so that the quantities present can be determined at any moment, and keeps it on site available to the inspector for at least one month","jurisdiction":"BE-VLG","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0777bafc431cc718d757a47e","versionStart":"2022-11-26","quote":"De exploitant van een inrichting die in klasse 1 is ingedeeld, houdt een register of een alternatieve informatiedrager bij waarin, per gevarenpictogram, ten minste de aard of gevarencategorie en hoeveelheden van de opgeslagen gevaarlijke producten worden vermeld.\nDeze gegevens worden zo opgeslagen dat het mogelijk is om op elk ogenblik de hoeveelheden gevaarlijke producten, die in het bedrijf aanwezig zijn, te bepalen."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1f0b655cddf63b78c517007b","versionStart":"2022-11-26","quote":"Het register, vermeld in paragraaf 1, of de alternatieve informatiedrager wordt ter plaatse ter beschikking gehouden van de toezichthouder en dit gedurende een periode van ten minste 1 maand."}],"actor":{"text":"The operator of an installation classified in class 1 under chapter 5.17 (storage of dangerous products).","evidenceIds":["e1"]},"action":{"text":"Keep a register or alternative information carrier listing per hazard pictogram at least the nature or hazard category and quantities of stored dangerous products, and keep it on site available to the inspector.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The installation is classified in class 1.","evidenceIds":["e1"]},{"text":"The data must allow the quantities present in the company to be determined at any moment.","evidenceIds":["e1"]}],"timing":[{"text":"Kept available on site for a period of at least one month.","evidenceIds":["e2"]}],"limitations":["Paragraph 1 is a context passage outside the assigned batch (p-0777bafc431cc718d757a47e). The 'at least 1 month' period in § 2 is ambiguous (retention of entries or availability period) and must be read in the official text.","A construction company's fuel or product store is usually class 2 or 3 or not classified; the classification was not checked.","Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…), plain text without version IDs; the article heading gives the start date of the archived wording. Whether this wording is still in force on the date of use, and later amendments, were not verified against the Belgian Official Gazette.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; empty arrays do not establish the absence of conditions or exceptions, and applicability to a given company, site or installation (classification in the VLAREM I list, permit conditions) was not checked."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-vlarem-ii-1995 p-186a4a6b2618825fd93c0fc6 (context by lk-ddee66b7-4a51-492c-a506-62c2b523b05f)

```text
Aanvullende onderzoeken voor ondergrondse houders:
1° zonder kathodische bescherming
In verband met het nagaan van de uitwendige invreting van de platen van de gasreservoirs wordt bij de ingegraven reservoirs zonder kathodische bescherming dit onderzoek verricht met behulp van ultrasone stralingen of van elk ander procedé dat de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen als toereikend beschouwt.
2° met kathodische bescherming
Bij de ingegraven reservoirs met kathodische bescherming volstaat het de kathodische bescherming jaarlijks door een milieudeskundige in de discipline bodemcorrosie te laten nazien;
5° de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen controleert de goede werking van de veiligheidsvoorzieningen. Voor het nazicht van de veiligheidskleppen van vacuümgeïsoleerde gasopslagreservoirs wordt de maximumtussentijd van zes jaar vervangen door een maximumtussentijd van drie jaar. De veiligheidskleppen van de andere gasopslagreservoirs worden ten minste om de tien jaar herafgesteld;
6° alleen als de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen het nodig acht maar nooit bij ingebruikname wanneer voor het desbetreffende onderdeel of wanneer voor het samenstel een EG-verklaring van overeenstemming voorhanden is, wordt een drukweerstandproef uitgevoerd, gewoonlijk een hydrostatische druktest van de drukvaten: de beproevingsdruk is minstens gelijk aan de hoogste van de volgende waarden:
a) de druk die overeenstemt met de maximale gebruiksbelasting die het apparaat kan weerstaan gelet op de maximaal toelaatbare druk en de maximaal toelaatbare temperatuur, vermenigvuldigd met 1,25;
b) de maximaal toelaatbare druk, vermenigvuldigd met 1,43;
voor een drukvat zonder EG-verklaring van overeenstemming mag deze factor 1,43 vervangen worden door de factor voorzien in de code van goede praktijk, die gehanteerd werd bij het ontwerp van het drukvat; bij vacuümgeïsoleerde reservoirs wordt de proefdruk echter 1 bar hoger genomen.
De hoger bepaalde beproevingsdruk mag op aanvraag van de constructeur verhoogd worden, op voorwaarde dat deze schriftelijk aantoont dat de voorgestelde beproevingdruk geen overdreven spanning in de verschillende delen van het reservoir zal veroorzaken; gedurende de proef mag in het apparaat geen significant lek of een vervorming boven een vastgestelde drempel optreden; de proef mag tot geen enkele blijvende vervorming aanleiding geven; ingeval de hydrostatische druktest schadelijk is of zeer hinderlijk voor de exploitatie, kunnen er alternatieve onderzoeksmethodes worden toegepast om te achterhalen of de sterkte nog voldoende gewaarborgd blijft;
7° de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen maakt het attest, vermeld in artikel 5.17.3.1.9, op.
```

### flemish-vlarem-ii-1995 p-58d00983b70148a53179f1fe (cited by lk-ddee66b7-4a51-492c-a506-62c2b523b05f)

```text
§2. De periodieke onderzoeken, vermeld in paragraaf 1, worden, tenzij een andere termijn is bepaald overeenkomstig paragraaf 1 of in de volgende afdelingen, uitgevoerd ten minste om de vijf jaar, beginnend bij het onderzoek bij ingebruikname, en na elke belangrijke aanpassing of belangrijke herstelling van de installatie. Voor vacuümgeïsoleerde gasopslagreservoirs is de maximumtermijn evenwel zes jaar in plaats van vijf jaar.
Als in het voorgaande afgeleverde attest een kleinere maximumtermijn is opgelegd, wordt deze kleinere maximumtermijn geëerbiedigd, eventueel alleen voor de controles, bepaald in het attest.
```

### flemish-vlarem-ii-1995 p-40254d6378318b79cb429433 (context by lk-ddee66b7-4a51-492c-a506-62c2b523b05f)

```text
ART. 5.17.3.3.3. (vanaf 2017-02-23)
Scheidingsafstanden voor opslagplaatsen van gassen andere dan vloeibaar gemaakte handelspropaan, handelsbutaan of mengsels daarvan in vaste ongekoelde houders
```

### flemish-vlarem-ii-1995 p-bb7d19af952fe53e9c986cc0 (cited by lk-ddee66b7-4a51-492c-a506-62c2b523b05f)

```text
§1. De onderzoeken, vermeld in deze afdeling voor bepaalde installaties, uit te voeren door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, omvatten, tenzij uitdrukkelijk anders vermeld in de betrokken afdeling, het volgende:
1° de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen onderzoekt de EG-verklaring van overeenstemming, de attesten en de gebruiksaanwijzing, die hem worden voorgelegd door de exploitant;
2° hij gaat na of de installatie voldoet aan de voorwaarden van deze afdeling, aan de bijzondere vergunningsvoorwaarden, alsmede aan alle andere eisen die de goede en veilige werking van de installatie moeten waarborgen. Hij gaat eveneens na of de goede werking van de installatie niet in het gedrang wordt gebracht door de opstelling ervan, door de voorziene gebruiksomstandigheden of door enig ander zichtbaar gebrek;
3° behalve bij installaties met samengeperste lucht, onderwerpt de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen de gehele installatie aan een lekdichtheidstest volgens een code van goede praktijk. Bij de ingebruikname van de installatie dient deze test evenwel niet te worden uitgevoerd op de onderdelen of het geheel waarvoor een EG-verklaring van overeenstemming voorhanden is;
4° de installatie wordt volgens een code van goede praktijk gecontroleerd op de staat van bewaring en op de bescherming tegen corrosie.
a) Onderzoeken bij (her)ingebruikname
Met uitzondering van de vacuümgeïsoleerde reservoirs waarvan de binnenmantel uit roestvrij staal of aluminium bestaat, omvat het onderzoek bij (her)ingebruikname steeds een inwendig onderzoek van de houder.
Het inwendig onderzoek van de houders bij ingebruikname kan worden weggelaten in de volgende omstandigheden:
1) de houder wordt bij de constructeur onderworpen aan een inwendig onderzoek conform de bepalingen van het koninklijk besluit van 13 juni 1999 betreffende het op de markt brengen van drukapparatuur;
2) de houder wordt onmiddellijk na het inwendig onderzoek gevuld met een inert gas en op een permanente overdruk van ten minste 100 mbar bewaard;
3) de constructeur of zijn aangestelde persoon, conform het koninklijk besluit van 13 juni 1999 betreffende het op de markt brengen van drukapparatuur, maakt een attest op, met de naam van het inert gas en waarin ondubbelzinnig verklaard wordt dat het inwendige van de tank in goede staat is en de vulling met het inert gas op voldoende druk gebeurd is;
4) de exploitant legt dit attest voor aan de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen bij de keuring voor ingebruikname;
5) bij twijfel over de staat van bewaring en de bescherming tegen corrosie van de nieuwe houder kan de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen steeds een nieuw inwendig onderzoek uitvoeren.
Het inwendig onderzoek van de houders bij heringebruikname kan worden weggelaten in de volgende omstandigheden:
1) de houder wordt bij de leverancier onderworpen aan een inwendig onderzoek door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen;
2) de houder wordt onmiddellijk na het inwendig onderzoek gevuld met een inert gas en op een permanente overdruk van ten minste 100 mbar bewaard;
3) de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen maakt een attest op, met de naam van het inert gas en waarin ondubbelzinnig verklaard wordt dat het inwendige van de tank in goede staat is en de vulling met het inert gas op voldoende druk gebeurd is;
4) de exploitant legt dit attest voor aan de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen bij de keuring voor heringebruikname;
5) bij twijfel over de staat van bewaring en de bescherming tegen corrosie van de houder kan de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen steeds een nieuw inwendig onderzoek uitvoeren.
b) Periodieke onderzoeken
```

### flemish-vlarem-ii-1995 p-b57d1eac1efe1065468121a3 (cited by lk-ddee66b7-4a51-492c-a506-62c2b523b05f)

```text
1) Vacuümgeïsoleerde reservoirs
Als aan een of meerdere van de drie onderstaande condities is voldaan, mag het periodiek onderzoek zich beperken tot een uitwendig onderzoek, zo niet wordt het periodiek onderzoek steeds aangevuld met een inwendig onderzoek:
a. het dauwpunt van het opgeslagen product is lager dan -10 °C,
b. de binnenmantel bestaat uit roestvrij staal of aluminium,
c. als uit een risicoanalyse van een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen blijkt dat, gelet op de eigenschappen van het opgeslagen product, het materiaal van het reservoir, de gebruikshistoriek van het reservoir, de opslagcondities en eventuele andere relevante parameters, geen inwendige corrosie kan optreden.
2) lpg-reservoirs met een inhoudsvermogen van maximaal 13.000 liter:
Het periodiek onderzoek mag zich beperken tot een uitwendig onderzoek.
3) lpg-reservoirs met een inhoudsvermogen van meer dan 13.000 liter:
Het periodiek onderzoek bestaat uit een uitwendig onderzoek aangevuld met een inwendig onderzoek. Wat het inwendig onderzoek betreft, wordt de i maximumtermijn, vermeld in paragraaf 2, van de periodieke onderzoeken van vijf jaar op twintig jaar gebracht. De termijn voor het uitwendig periodiek onderzoek blijft echter vijf jaar.
4) Voor houders met samengeperste lucht met een inhoud van meer dan 300 liter is steeds een inwendig onderzoek vereist.
5) Andere reservoirs voor opslag van gassen, dan deze vermeld in punt 1) tot en met 4):
Het periodiek onderzoek betreft naast een uitwendig onderzoek steeds een inwendig onderzoek, tenzij uit een risicoanalyse van een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen blijkt dat, gelet op de eigenschappen van het opgeslagen product, het materiaal van het reservoir, de gebruikshistoriek van het reservoir, de opslagcondities en eventuele andere relevante parameters, geen inwendige corrosie kan optreden.
Deze bepalingen gelden zowel voor bovengrondse, ondergrondse als ingeterpte opslaghouders.
Wijziging termijnen periodieke onderzoeken:
Bovendien kan, in het algemeen, de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen de periodiciteit van de onderzoeken, vermeld in paragraaf 2, wat betreft de inwendige onderzoeken, in functie van de gedane vaststellingen of ervaring, mits motivatie, wijzigen, evenwel zonder dat de termijn tussen twee opeenvolgende inwendige onderzoeken bij verhoging van de termijn meer dan tien jaar mag bedragen. In de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit kan deze termijn van tien jaar verlengd worden tot maximaal twintig jaar.
Alternatieve onderzoeksmethoden ter vervanging van het inwendig onderzoek:
Het periodieke inwendige onderzoek mag vervangen worden door een alternatieve onderzoeksmethode die dezelfde waarborgen biedt. Elk deelonderzoek wordt hierbij uitgevoerd volgens een code van goede praktijk. De voormelde alternatieve onderzoeksmethode en code van goede praktijk worden aanvaard door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen. Bij het gebruik van een alternatieve onderzoeksmethode moet de periodieke herhaling korter of gelijk zijn aan de termijn, die door dit besluit of in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit is opgelegd. Deze termijn wordt vastgelegd op basis van een risicoanalyse uitgevoerd door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen.
De voormelde milieudeskundige stelt een ondertekend attest op van de aanvaarding van de alternatieve onderzoeksmethode en gebruikte code van goede praktijk, alsook de verplichte periodiciteit op basis van de risicoanalyse. De exploitant houdt dit attest ter beschikking van de toezichthouder.
Aanvullende onderzoeken op basis van vaststellingen tijdens het periodiek onderzoek:
Als een reservoir sterk gecorrodeerd is, kan de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, aanvullende onderzoeken, met inbegrip van een hydrostatische druktest, van het reservoir opleggen;
```

### flemish-vlarem-ii-1995 p-4cd7f8a87622a826c1a4ac89 (context by lk-ddee66b7-4a51-492c-a506-62c2b523b05f)

```text
De voormelde milieudeskundige stelt een ondertekend attest op van de aanvaarding van de alternatieve onderzoeksmethode en gebruikte code van goede praktijk, alsook de verplichte periodiciteit op basis van de risicoanalyse. De exploitant houdt dit attest ter beschikking van de toezichthouder.
Aanvullende onderzoeken op basis van vaststellingen tijdens het periodiek onderzoek:
Als een reservoir sterk gecorrodeerd is, kan de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, aanvullende onderzoeken, met inbegrip van een hydrostatische druktest, van het reservoir opleggen.
Aanvullende onderzoeken voor ondergrondse houders:
1° zonder kathodische bescherming
In verband met het nagaan van de uitwendige invreting van de platen van de gasreservoirs wordt bij de ingegraven reservoirs zonder kathodische bescherming dit onderzoek verricht met behulp van ultrasone stralingen of van elk ander procedé dat de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen als toereikend beschouwt.
2° met kathodische bescherming
Bij de ingegraven reservoirs met kathodische bescherming volstaat het de kathodische bescherming jaarlijks door een milieudeskundige in de discipline bodemcorrosie te laten nazien;
5° de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen controleert de goede werking van de veiligheidsvoorzieningen. Voor het nazicht van de veiligheidskleppen van vacuümgeïsoleerde gasopslagreservoirs wordt de maximumtussentijd van zes jaar vervangen door een maximumtussentijd van drie jaar. De veiligheidskleppen van de andere gasopslagreservoirs worden ten minste om de tien jaar herafgesteld;
6° alleen als de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen het nodig acht, maar nooit bij ingebruikname als voor het desbetreffende onderdeel of als voor het samenstel een EG-verklaring van overeenstemming voorhanden is, wordt een drukweerstandproef uitgevoerd, gewoonlijk een hydrostatische druktest van de drukvaten: de beproevingsdruk is minstens gelijk aan de hoogste van de volgende waarden:
a) de druk die overeenstemt met de maximale gebruiksbelasting die het apparaat kan weerstaan gelet op de maximaal toelaatbare druk en de maximaal toelaatbare temperatuur, vermenigvuldigd met 1,25;
b) de maximaal toelaatbare druk, vermenigvuldigd met 1,43;
voor een drukvat zonder EG-verklaring van overeenstemming mag deze factor 1,43 vervangen worden door de factor voorzien in de code van goede praktijk, die gehanteerd werd bij het ontwerp van het drukvat; bij vacuümgeïsoleerde reservoirs wordt de proefdruk echter 1 bar hoger genomen. De hoger bepaalde beproevingsdruk mag op aanvraag van de constructeur verhoogd worden, op voorwaarde dat deze schriftelijk aantoont dat de voorgestelde beproevingdruk geen overdreven spanning in de verschillende delen van het reservoir zal veroorzaken; gedurende de proef mag in het apparaat geen significant lek of een vervorming boven een vastgestelde drempel optreden; de proef mag tot geen enkele blijvende vervorming aanleiding geven; ingeval de hydrostatische druktest schadelijk is of zeer hinderlijk voor de exploitatie, kunnen er alternatieve onderzoeksmethodes worden toegepast om te achterhalen of de sterkte nog voldoende gewaarborgd blijft;
7° de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen maakt het attest, vermeld in artikel 5.16.1.9, op.
```

### flemish-vlarem-ii-1995 p-a56bdcf2e9b4cfdf5fe07d82 (cited by lk-ddee66b7-4a51-492c-a506-62c2b523b05f)

```text
§2. De periodieke onderzoeken, vermeld in paragraaf 1, worden, tenzij een andere termijn is bepaald conform paragraaf 1 of in de volgende afdelingen, uitgevoerd ten minste om de vijf jaar, beginnend bij het onderzoek bij ingebruikname, en na elke belangrijke aanpassing of belangrijke herstelling van de installatie. Voor vacuümgeïsoleerde gasopslagreservoirs is de maximumtermijn evenwel zes jaar in plaats van vijf jaar.
Als in het voorgaande afgeleverde attest een kleinere maximumtermijn is opgelegd, wordt deze kleinere maximumtermijn geëerbiedigd, eventueel alleen voor de controles, vermeld in het attest.
```

### flemish-vlarem-ii-1995 p-e54b1929670da5b80b7ea8d7 (context by lk-ddee66b7-4a51-492c-a506-62c2b523b05f)

```text
ART. 5.16.2.1.1. (vanaf 2017-02-23)
Deze subafdeling is van toepassing op de inrichtingen, vermeld in de rubrieken 16.1, 16.2 en 16.6 van de indelingslijst.
Tenzij het met inachtneming van verordening (EG) nr. 1005/2009 van het Europees Parlement en de Raad van 16 september 2009 betreffende de ozonlaagafbrekende stoffen anders is vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, zijn de productie en het gebruik van de volgende stoffen verboden:
1° chloorfluorkoolstoffen;
2° andere volledig gehalogeneerde chloorfluorkoolstoffen;
3° halonen;
4° tetrachloorkoolstof;
5° 1,1,1-trichloorethaan;
6° broomfluorkoolwaterstoffen;
7° broomchloormethaan.
```

### flemish-vlarem-ii-1995 p-8993d9f3bf3c2c1964d12c1c (context by lk-ddee66b7-4a51-492c-a506-62c2b523b05f)

```text
ART. 5.17.3.1.8. (vanaf 2017-02-23)
```

### flemish-vlarem-ii-1995 p-03e73f6c3f5f174fa8148992 (context by lk-e04c5bbd-a55b-40e6-868b-4396e89cf4ee, lk-e6206e3f-adda-464a-9e9d-2ab0fa1ded1c)

```text
§3. Bij definitieve buitengebruikstelling van houders, al dan niet wegens lekken, wordt binnen een termijn van 36 maanden de houder geledigd, gereinigd en verwijderd met behoud van de toepassing van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen.
Bij materiële onmogelijkheid tot verwijderen van de houder, wordt binnen dezelfde termijn, in overleg met een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen of met een bevoegd deskundige of voor de opslag van gevaarlijke vloeistoffen van groep 2 bestemd voor de verwarming van gebouwen met een erkende stookolietechnicus, de houder geledigd, gereinigd en worden de nodige maatregelen getroffen voor explosiebeveiliging en om bodem- en grondwaterverontreiniging te voorkomen..
Vanaf 1 juni 2015 stelt de deskundige of de erkende stookolietechnicus naar aanleiding van de buitengebruikstelling van de houder een attest op waaruit ondubbelzinnig moet blijken dat de buitengebruikstelling werd uitgevoerd volgens de regels van het vak. Dit attest vermeldt bovendien de naam en het erkenningsnummer van de deskundige of de erkende stookolietechnicus. De Vlaamse minister kan de verdere minimaal vereiste inhoud en de vorm van het attest vaststellen.
```

### flemish-vlarem-ii-1995 p-0f774482b41e248fe316019b (cited by lk-e04c5bbd-a55b-40e6-868b-4396e89cf4ee, lk-e6206e3f-adda-464a-9e9d-2ab0fa1ded1c)

```text
ART. 6.5.1.1. (vanaf 2025-01-01)
De bepalingen van dit hoofdstuk zijn van toepassing op particuliere opslaginstallaties waarvan de stookolietank een inhoud heeft van minder dan 5.000 kg. Met opslaginstallatie wordt bedoeld het geheel van vaste houder(s), het systeem tegen overvulling, leidingen, in voorkomend geval inkuiping en lekdetectiesysteem en alle toebehoren tot aan de verbrandingsinstallatie en dienstig voor de verwarming van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt.
De opslaginstallaties en hun onderdelen dienen gebouwd, getransporteerd, geplaatst en aangesloten volgens bijlage 5.17.2 en de toepasselijke codes van goede praktijk.
```

### flemish-vlarem-ii-1995 p-28bbdbf39532d9e4451d2714 (cited by lk-e04c5bbd-a55b-40e6-868b-4396e89cf4ee, lk-e6206e3f-adda-464a-9e9d-2ab0fa1ded1c)

```text
ART. 6.5.1.3. (vanaf 2025-01-01)
De houder is uitgerust met:
1° een van de volgende systemen conform bijlage 5.17.7:
a) een overvulwaarschuwingssysteem met een akoestisch signaal dat verwittigt zodra de te vullen houder voor 95% is gevuld, en dat hoorbaar is voor de leverancier. Het voormelde systeem kan mechanisch of elektronisch zijn. Een houder die geplaatst is voor 1 januari 2025, met alleen een alarmfluit als waarschuwingssysteem is maar afdoende tot en met 31 december 2035;
b) een overvulbeveiligingssysteem waarbij de vloeistoftoevoer automatisch wordt afgesloten zodra de te vullen houder voor maximaal 98% is gevuld. Het voormelde systeem kan mechanisch of elektronisch zijn;
2° een ontluchtingssysteem dat uitmondt op een plaats waar de mogelijke hinder voor de buurt zo beperkt mogelijk is. Alle nodige maatregelen worden getroffen om waterinfiltratie via het ontluchtingssysteem te voorkomen;
3° een mogelijkheid tot peilmeting.
```

### flemish-vlarem-ii-1995 p-c2725fe15e6d8116eaf96dcb (context by lk-e04c5bbd-a55b-40e6-868b-4396e89cf4ee)

```text
ART. 6.5.1.5. (vanaf 2025-01-01)
De houder mag alleen gevuld zijn met die brandstoffen waarvoor hij gebouwd is. De nodige maatregelen dienen genomen om het morsen van brandstof tijdens het vullen te voorkomen. Elke vulverrichting gebeurt onder het toezicht van de persoon, rechtspersoon of zijn aangestelde die instaat voor het gebruik of het in stand houden van de houder.
Een houder met een rode merkplaat of een houder waarvan de merkplaat ontbreekt, kan niet worden gevuld. Vóór de levering wordt op verzoek van de brandstofleverancier het attest van de installatie of het attest van de laatste periodieke controle voorgelegd.
```

### flemish-vlarem-ii-1995 p-057439a9494883b3b4b750ab (context by lk-e0d29f2e-73d6-46f7-a981-6d4c35100d1a)

```text
ART. 5.17.3.3.1. (vanaf 2014-10-04)
```

### flemish-vlarem-ii-1995 p-aebfeaa35e2e35ad48ad398b (cited by lk-e0d29f2e-73d6-46f7-a981-6d4c35100d1a)

```text
§1. Met behoud van de toepasing van het koninklijk besluit van 21 oktober 1968 betreffende de opslagplaatsen voor vloeibaar gemaakte handelspropaan, handelsbutaan of mengsels daarvan in vaste ongekoelde houders, gewijzigd bij latere koninklijke besluiten, is deze subafdeling van toepassing op de opslagplaatsen voor gevaarlijke gassen, vermeld in rubriek 17.1.2.2 van de indelingslijst, in vaste houders.<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-bb132bcccdcf5aa0f9698a4a (context by lk-e0d29f2e-73d6-46f7-a981-6d4c35100d1a)

```text
§2. Behoudens wat bepaald is in artikel 5.17.3.3.17, is deze subafdeling niet van toepassing op de op 1 mei 1999 bestaande opslagplaatsen.
```

### flemish-vlarem-ii-1995 p-e1c7d90d00c103fc8f7291b2 (context by lk-e0d29f2e-73d6-46f7-a981-6d4c35100d1a)

```text
ART. 5.17.3.3.9. (vanaf 2017-02-23)
Vullen van de houders
```

### flemish-vlarem-ii-1995 p-0b005421b0bf524ab8e5bcd0 (cited by lk-e0d29f2e-73d6-46f7-a981-6d4c35100d1a)

```text
§1. Nauwkeurige en schriftelijke onderrichtingen worden aan de aangestelde gegeven voor de verschillende te verrichten handelingen. Een aangestelde moet voortdurend aandachtig toezicht houden op de behandelingen die aan de gang zijn.
```

### flemish-vlarem-ii-1995 p-61bf4941f949521bf1d92da1 (context by lk-e0d29f2e-73d6-46f7-a981-6d4c35100d1a)

```text
§2. Bij het vullen van de houders mag het percentage van vulling van de hierna opgegeven tabel in functie van de dichtheid van de vloeistof op 15 °C niet overschreden worden, het percentage van vulling zijnde het quotiënt van het gewicht van de ingehouden vloeistof en het gewicht water dat de houder zou kunnen bevatten:
1° maximaal percentage van vulling van de houders voor vloeibaar gemaakt handelspropaan, handelsbutaan of mengsels daarvan:
Dichtheid van het gas of van het mengsel op 15 °C kg/l | bovengrondse houders | ingegraven houders alle inhoudsvermogens
| van 0 tot 4,5 m³ | groter dan 4,5 m³
0,497 - 0,504 | 41% | 44% | 45%
0,505 - 0,511 | 42% | 45% | 46%
0,512 - 0,520 | 43% | 46% | 47%
0,521 - 0,528 | 44% | 47% | 48%
0,529 - 0,537 | 45% | 48% | 49%
0,538 - 0,545 | 46% | 49% | 50%
0,546 - 0,553 | 47% | 50% | 51%
0,554 - 0,561 | 48% | 51% | 52%
0,562 - 0,568 | 49% | 52% | 53%
0,569 - 0,576 | 50% | 53% | 54%
0,577 - 0,585 | 51% | 54% | 55%
0,586 - 0,592 | 52% | 55% | 56%
0,593 - 0,601 | 53% | 56% | 57%
0,602 - 0,609 | 54% | 57% | 58%
0,610 - 0,618 | 55% | 58% | 59%
0,619 - 0,627 | 56% | 59% | 60%
```

### flemish-vlarem-ii-1995 p-2bebc1da23844a1b6dccd45b (context by lk-e0d29f2e-73d6-46f7-a981-6d4c35100d1a)

```text
§3. Het is verboden een niet gekoelde en niet-vacuüm-geïsoleerde houder, zelfs gedeeltelijk, te vullen met een vloeistof waarvan de dampspanning, bij 50 °C voor de houders met een inhoudsvermogen van minder dan 5000 l, en bij 40 °C voor de houders met een inhoudsvermogen van minstens 5000 l, hoger is dan de maximale dienstdruk waarvoor de houder werd afgenomen.
Lpg-systemen mogen slechts met vloeistof worden gevuld nadat ze vooreerst met de gasfase op minimale druk zijn gebracht.
```

### flemish-vlarem-ii-1995 p-37eed3bb264da00dfff1e590 (cited by lk-e0d29f2e-73d6-46f7-a981-6d4c35100d1a)

```text
§4. Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, mogen de slangen die voor het vullen aangewend worden slechts in open lucht gebruikt worden.
Voor de opslagplaatsen, ingedeeld in klasse 3, kan de erkende milieudeskundige toestemming verlenen om een gedeelte van de slang niet in open lucht te gebruiken. Deze toestemming dient uitdrukkelijk vermeld in het verslag van onderzoek van de opslagplaats.
```

### flemish-vlarem-ii-1995 p-f983229eba08444a4a6e629f (cited by lk-e0d29f2e-73d6-46f7-a981-6d4c35100d1a)

```text
§5. Het is verboden een vaste houder te vullen die zichtbare gebreken vertoont die de veiligheid kunnen schaden of die niet het voorwerp uitmaakt van een verslag opgesteld door een erkend organisme of een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, verslag waaruit blijkt dat de opslagplaats voldoet aan de reglementaire voorschriften en aan de opgelegde voorwaarden.
```

### flemish-vlarem-ii-1995 p-1309ce0598ea5f664496fa23 (context by lk-e0d29f2e-73d6-46f7-a981-6d4c35100d1a)

```text
ART. 5.17.3.3.12. (vanaf 2017-02-23)
Herstelling van de houders voor vloeibaar gemaakt handelspropaan, handelsbutaan of mengsels daarvan in vaste ongekoelde houders
```

### flemish-vlarem-ii-1995 p-045e57febad1369a0b37196c (context by lk-e3229298-5344-4f2b-acdf-0ff466ed524d)

```text
§2. De exploitant van een inrich¬ting of activiteit die in de indelingslijst in de vijfde kolom met de letter “N” is aangeduid, is vrijgesteld van de verplichting om een milieucoördinator aan te stellen voor die inrichting of activiteit.
```

### flemish-vlarem-ii-1995 p-a7a8f80a0cee093e2582c5ae (cited by lk-e3229298-5344-4f2b-acdf-0ff466ed524d)

```text
ART. 4.1.9.2.2. (vanaf 2026-11-03)
```

### flemish-vlarem-ii-1995 p-0c99aaf635fd24d061767353 (context by lk-e3229298-5344-4f2b-acdf-0ff466ed524d)

```text
§1. Met behoud van de toepassing van artikel 3.2.3 van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid beschikt de milieucoördi­nator over voldoende kennis van de milieuregelgeving die van toepassing is op de ingedeelde inrichtingen of activiteiten waarop zijn aanstelling betrekking heeft. De milieucoördinator bezit de nodige technische kennis om mogelijke milieuproblemen binnen die ingedeelde inrichtingen of activiteiten te bestuderen.
```

### flemish-vlarem-ii-1995 p-2b30b7ebfafc5426b5e5d3ed (cited by lk-e3229298-5344-4f2b-acdf-0ff466ed524d)

```text
§2. Voor de inrichtingen of activiteiten die in de vijfde kolom van de indelingslijst met de letter “A” zijn aangeduid of voor de milieutechnische eenheid of een groep van inrichtingen of activiteiten die een dergelijke inrichting of activiteit omvat, beschikt de milieucoördinator over minstens een van de volgende kwalificaties:
1° de graad van master of een daarmee gelijkgeschakelde graad als vermeld in artikel II.60 en II.377 van de Codex Hoger Onderwijs van 11 oktober 2013, uit een afstudeerrichting voor master als vermeld in bijlage 4.1.9.2.2 die bij dit besluit is gevoegd;
2° de graad van master of een daarmee gelijkgeschakelde graad als vermeld in artikel II.60 en II.377 van de Codex Hoger Onderwijs van 11 oktober 2013 en een nuttige ervaring van minstens drie jaar met betrekking tot bedrijfsinterne milieuzorg;
3° de graad van bachelor of een daarmee gelijkgeschakelde graad als vermeld in artikel II.59, II.60 en II.378 van de Codex Hoger Onderwijs van 11 oktober 2013, uit een afstudeerrichting voor bachelor als vermeld in bijlage 4.1.9.2.2 die bij dit besluit is gevoegd en een nuttige ervaring van minstens drie jaar met betrekking tot bedrijfsinterne milieuzorg;
4° de graad van bachelor of een daarmee gelijkgeschakelde graad als vermeld in de Codex Hoger Onderwijs van 11 oktober 2013 en een nuttige ervaring van minstens vijf jaar met betrekking tot bedrijfsin­terne mi­lieuzorg.
Tenzij de milieucoördinator, vermeld in het eerste lid, erkend is als milieucoördinator door de Vlaamse minister op ba­sis van een aanvraag die daarvoor is ingediend voor 1 januari 2000, voldoet de milieucoördinator bovendien aan minstens een van de volgende voorwaarden:
1° met vrucht een cursus aanvullende vorming voor milieucoördinatoren van het eerste niveau hebben afgerond die verstrekt is door een opleidingscentrum dat erkend is met toepassing van het VLAREL van 19 november 2010;
2° met vrucht een overgangscursus van het tweede naar het eerste niveau hebben afgerond die verstrekt is door een opleidingscentrum dat erkend is met toepassing van het VLAREL van 19 november 2010;
3° beschikken over de erkende beroepskwalificatie van milieucoördinator type A, ingeschaald op niveau 7 van de Vlaamse kwalificatiestructuur met toepassing van artikel 12 van het decreet van 30 april 2009 betreffende de kwalificatiestructuur, waarvan de inhoud in overeenstemming is met bijlage 2 van het VLAREL van 19 november 2010.
In afwijking van het eerste lid kan een persoon die erkend werd als milieucoördinator door de Vlaamse minister op ba­sis van een aanvraag die daarvoor is ingediend voor 1 januari 2027 of die voor 3 november 2026 als werknemer van de exploitant de taken van milieucoördinator uitoefende, als milieucoördinator worden aangesteld en aangesteld blijven voor het niveau, de inrichting, de activiteit of de milieutechnische eenheid waarvoor die voordien als milieucoördinator aangesteld was of kon worden aangesteld, alsook voor soortgelijke inrichtingen, activiteiten of milieutechnische eenheden.
In afwijking van het tweede lid kan een persoon die werknemer is van de exploitant eenmalig en voor een periode van maximaal drie jaar als milieucoördinator worden aangesteld op voorwaarde dat die ingeschreven is voor de cursus aanvullende vorming voor milieucoördinatoren.
In afwijking van het eerste en tweede lid kan een persoon die de taken van milieu­co­ördinator als werknemer van de ex­ploitant al uitoefende voor 4 juli 1996, als milieucoö­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­rdinator worden aangesteld en aangesteld blijven voor de inrichting, activiteit of milieutechni­sche eenheid waarin die is tewerkgesteld, als­ook voor soortgelijke in­richtingen, activiteiten of milieu­technische eenheden.
Tot 1 januari 2027 is het vereist dat de milieucoördinator die geen werknemer is van de exploitant en als milieucoördinator wordt aangesteld voor twee of meer ingedeelde inrichtingen of activiteiten die samen geen milieutechnische eenheid vormen, met toepassing van het VLAREL van 19 november 2010 als milieucoördinator is erkend.
```

### flemish-vlarem-ii-1995 p-c6704cd39ea95572aaaae14e (cited by lk-e3229298-5344-4f2b-acdf-0ff466ed524d)

```text
§3. Voor de inrichtingen of activiteiten die in de vijfde kolom van de indelingslijst met de letter “B” zijn aangeduid of voor de milieutechni­sche een­heid of een groep van inrich­tin­gen of activiteiten die een dergelijke inrichting of activiteit omvat en die geen inrichting of activiteit als vermeld in paragraaf 2 omvat, beschikt de milieucoördinator over minstens een van de volgende kwalificaties:
1° de graad van bachelor of een daarmee gelijkgeschakelde graad als vermeld in artikel II.59 en II.378 van de Codex Hoger Onderwijs van 11 oktober 2013, uit een afstudeerrichting voor bachelor als vermeld in bijlage 4.1.9.2.2 die bij dit besluit is gevoegd;
2° de graad van bachelor of een daarmee gelijkgeschakelde graad als vermeld in artikel II.59 en II.378 van de Codex Hoger Onderwijs van 11 oktober 2013 en een nuttige ervaring van minstens drie jaar met betrekking tot bedrijfsin­terne mi­lieuzorg;
3° een diploma van het hoger beroepsonderwijs of een studiebewijs dat krachtens een wettelijke norm, een Europese richtlijn of een internationale overeenkomst hiermee als gelijkwaardig wordt erkend, als vermeld in artikel II.176 van de Codex Hoger Onderwijs van 11 oktober 2013, uit een afstudeerrichting voor gegradueerden als vermeld in bijlage 4.1.9.2.2 die bij dit besluit is gevoegd en een nuttige ervaring van minstens drie jaar met betrekking tot bedrijfsinterne milieuzorg;
4° een diploma secundair onderwijs of een gelijkwaardig getuigschrift of certificaat, uit een afstudeerrichting voor secundair onderwijs als vermeld in bijlage 4.1.9.2.2 die bij dit besluit is gevoegd en een nuttige ervaring van minstens vijf jaar met betrekking tot bedrijfsin­terne milieuzorg.
Tenzij de milieucoördinator, vermeld in het eerste lid, erkend is als milieucoördinator door de Vlaamse minister op ba­sis van een aanvraag die daarvoor is ingediend voor 1 januari 2000, voldoet de milieucoördinator bovendien aan minstens een van de volgende voorwaarden:
1° met vrucht een cursus aanvullende vorming voor milieucoördinatoren van het tweede niveau hebben afgerond die verstrekt is door een opleidingscentrum, dat erkend is met toepassing van het VLAREL van 19 november 2010;
2° beschikken over de erkende beroepskwalificatie van milieucoördinator type B, ingeschaald op niveau 6 van de Vlaamse kwalificatiestructuur met toepassing van artikel 12 van het decreet van 30 april 2009 betreffende de kwalificatiestructuur, waarvan de inhoud in overeenstemming is met bijlage 2 van het VLAREL van 19 november 2010.
In afwijking van het eerste lid kan een persoon die erkend werd als milieucoördinator door de Vlaamse minister op ba­sis van een aanvraag die daarvoor is ingediend voor 1 januari 2027 of die voor 3 november 2026 als werknemer van de exploitant de taken van milieucoördinator uitoefende, als milieucoördinator worden aangesteld en aangesteld blijven voor het niveau, de inrichting, de activiteit of de milieutechnische eenheid waarvoor die voordien als milieucoördinator aangesteld was of kon worden aangesteld, alsook voor soortgelijke inrichtingen, activiteiten of milieutechnische eenheden.
In afwijking van het tweede lid kan een persoon die werknemer is van de exploitant eenmalig en voor een periode van maximaal drie jaar als milieucoördinator worden aangesteld op voorwaarde dat die ingeschreven is voor de cursus aanvullende vorming voor milieucoördinatoren.
In afwijking van het eerste en tweede lid kan een persoon die de taken van milieu­co­ördinator als werknemer van de ex­ploitant al uitoefende voor 4 juli 1996, als milieucoö­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­­rdinator worden aange­steld en aangesteld blijven voor de inrichting, activiteit of milieutechni­sche eenheid waarin die is tewerkgesteld, als­ook voor soortgelijke in­richtingen, activiteiten of milieu­technische eenheden.
Een persoon die voor 3 november 2026 ingeschreven was voor de cursus aanvullende vorming voor milieucoördinatoren van het tweede niveau, vermeld in het tweede lid, en die de opleiding met vrucht afrondt, wordt voor de toepassing van het eerste lid, 3° en 4°, geacht te beschikken over een diploma uit een afstudeerrichting als vermeld in bijlage 4.1.9.2.2 die bij dit besluit is gevoegd.
Tot 1 januari 2027 is het vereist dat de milieucoördinator die geen werknemer is van de exploitant en als milieucoördinator wordt aangesteld voor twee of meer ingedeelde inrichtingen of activiteiten die samen geen milieutechnische eenheid vormen, met toepassing van het VLAREL van 19 november 2010 als milieucoördinator is erkend.
```

### flemish-vlarem-ii-1995 p-87f3905b22136d2222b1b1e3 (context by lk-e3229298-5344-4f2b-acdf-0ff466ed524d)

```text
§4. De milieucoördinator schoolt zich permanent bij inzake mi­lieu­we­ten­schappen, inclusief milieutech­nolo­gie en -recht door relevante bijscholingen te volgen.
De bijscholing van de milieucoördi­nator be­draagt ten minste dertig uur per kalender­jaar en de tijd die besteed wordt aan de bijscholing, wordt beschouwd als nor­male werktijd als de milieucoördinator een werknemer is van de exploitant van de ingedeelde inrichting of activiteit. De kosten die horen bij de bijscholing, wor­den ver­goed door de ex­ploitant.
De milieucoördinator is vrijgesteld van de jaarlijkse bijscholing in een kalenderjaar voor het aantal uren dat die in datzelfde kalenderjaar de aanvullende vorming volgt, vermeld in paragraaf 2 en 3.
```

### flemish-vlarem-ii-1995 p-5ad147a377f2db4c0ea67b11 (context by lk-e4f5b18a-6b0f-467b-bdd8-a75b78f63d09)

```text
§ 5. Voor de jaren waarin de BKG-installatie uitgesloten is van het EU-ETS geldt de verplichting, vermeld in paragraaf 1, niet. Ook voor de BKG-installaties, vermeld in rubriek 2.3.4.4 van de indelingslijst geldt de verplichting, vermeld in paragraaf 1, niet.
```

### flemish-vlarem-ii-1995 p-f289fe1ffb5ee0adb958e3b1 (cited by lk-e4f5b18a-6b0f-467b-bdd8-a75b78f63d09)

```text
ART. 5.16.3.3. (vanaf 2026-01-01)
Koelinstallaties en warmtepompen
```

### flemish-vlarem-ii-1995 p-af0b0f3ae797ef9bb50013eb (context by lk-e4f5b18a-6b0f-467b-bdd8-a75b78f63d09)

```text
§ 1. Het aanwenden van chloorfluorkoolstoffen en halonen in of voorhanden houden ervan ten behoeve van koelinstallaties en warmtepompen is verboden. Dit verbod geldt niet voor chloorfluorkoolstoffen aanwezig in hermetisch gesloten koelsystemen met een geïnstalleerde drijf­kracht van 500W of minder.
```

### flemish-vlarem-ii-1995 p-5e16bd475214ec7e16606597 (context by lk-e4f5b18a-6b0f-467b-bdd8-a75b78f63d09)

```text
§ 2. De bouw en opstelling van koelinstallaties en warmtepompen:
1° de exploitant houdt een attest ter beschikking van de toe­zichthoudende ambtenaar dat is opgesteld door de constructeur of een milieudeskundige in de discipline toestellen onder druk of een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, waaruit blijkt dat:
a) iedere installatie die werkt onder een absolute gasdruk van meer dan 100 kPa met goed gevolg de volgende beproevingen heeft ondergaan:
aard van de beproeving | beproevingsdruk
- op mechanische sterkte van: - gegoten onderdelen - andere dan gegoten onderdelen - op het gehele systeem na installatie | >= 1,5 x p >= 1,5 x p >= 1,5 x p
Onder p moet hierbij verstaan worden de maxima­le werkdruk, namelijk de druk die niet mag wor­den overschre­den, noch in werking, noch bij stil­stand van de installatie, reke­ning hou­dend met de hoe­veel­heid niet-condenseer­bare gassen, de ont­dooi­methode, de hoogst mogelijke temperatuur die in het systeem kan optreden zowel bij werking als bij stilstand of moge­lijke andere factoren;
b) de constructie van de druktoestellen beant­woordt aan een erkende norm zoals CEN, ASME, CO­DAP, AD merkblatt BS5500, Kema of elke andere gelijk­waardige norm;
c) de installaties, met inbegrip van de leidingen, koppelin­gen, en alle andere onderdelen die koel­mid­del bevatten zijn gebouwd volgens een erkende code van goede praktijk zoals bij­voorbeeld de EN-378 of een gelijkwaardige code van goede prak­tijk;
d) voor de samengestelde delen van de installatie die voorge­monteerd werden bij de fabrikant (mono­bloc-syste­men) wordt een attest opgemaakt door bevoegde deskundigen, in opdracht van de fabrikant, waaruit blijkt dat die delen aan de hier­boven vermel­de voorwaarden voldoen of dat ze voldoen aan een, in een van de landen van de Europese Gemeen­schap, erkende code of norm;
2° het in het eerste lid bedoelde attest is niet vereist voor de kleine installaties, namelijk installaties waar­van de no­minale koelmiddelinhoud minder bedraagt dan:
a) voor installaties met een koelmiddel dat geen gevarenpictogram GHS02, GHS06 of GHS07 draagt:
1) met een thermostatisch of elektronisch expan­sie­ventiel: 10 kg;
2) met een capillair expansiesysteem: 3 kg;
b) voor installaties met een koelmiddel dat in geval van ern­stige lekkage in het koelsysteem schade voor de gezondheid (gevarenpictogram GHS07) kan ople­veren of dat, vermengd met lucht, brandbaar of explosief met een onderste explosiegrens van 3,5 % (V/V) of hoger is, zoals dichlooretheen, ethyl­chloride, me­thylchlori­de, me­thyleenchloride en methylformiaat: 2,5 kg;
c) voor installaties met een koelmiddel dat in geval van ern­stige lekkage in het koelmiddelsysteem gevaar voor ernstige vergiftiging (gevarenpictogram GHS06) kan opleveren of dat, vermengd met lucht, brand­baar of explosief met een onderste ex­plosie­grens lager dan 3,5 % (V/V) is, zoals bu­taan, et­haan, etheen, isobu­taan, propaan, propeen en zwa­veldi­oxyde: 1 kg;
3° het attest, vermeld in het eerste lid, is niet vereist voor installaties die beantwoorden aan de voorwaarden, vermeld in de volgende besluiten:
a) het koninklijk besluit van 21 april 2016 betreffende het op de markt brengen van elektrisch materiaal;
b) het koninklijk besluit van 12 augustus 2008 betreffende het op de markt brengen van machines;
c) het koninklijk besluit van 13 juni 1999 betreffende het op de markt brengen van drukapparatuur of het koninklijk besluit van 11 juli 2016 betreffende het op de markt aanbieden van drukapparatuur;
4° de handelingen, voorafgaand aan de ingebruik­name van een koelinstallatie of een warmtepomp, moeten gebeuren con­form de bepalingen van de norm EN 378 of een ge­lijkwaar­dige code van goede praktijk.
```

### flemish-vlarem-ii-1995 p-96c670cf8f08b43a3ea7fe58 (cited by lk-e4f5b18a-6b0f-467b-bdd8-a75b78f63d09)

```text
§ 3. Onderhoud:
1° de bewerkingen die verband houden met koelin­stallaties of warmtepompen en waarbij de mogelijkheid tot het ontsnap­pen van koelmiddel bestaat, moeten worden uitge­voerd door bevoegde koeltechnici;
2° de nodige voorzorgen zijn getroffen opdat bij een herstel­ling, een lek, een ontsnapping via veiligheids­klep e.d., het ontsnappende koelmiddel de buurt niet kan hinderen, noch het milieu kan bezoedelen. Om de eventuele lekken tot het strik­te minimum te beper­ken worden de koelinstallaties, de warmtepompen en toebehoren onder­houden volgens de norm EN 378 of een gelijkwaardige code van goede praktijk en af­hankelijk van de gebruikswijze, regelmatig onder­zocht door een be­voegd koeltechnicus. Bij vaststellen van lekkage moeten onmiddellijk de nodige herstel­lingen worden uitgevoerd om die lekkage te verhel­pen en moet een nieuwe con­trole op lekdicht­heid worden uitgevoerd. De resultaten van deze onder­zoeken worden inge­schreven in een register dat ter inzage is van de toe­zichthou­dende ambtenaar;
3° in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit kunnen modaliteiten en de frequentie van die onderzoeken nader worden be­paald;
4° Dit punt voorziet in de gedeeltelijke omzetting van richtlijn 2010/31/EU van het Europees Parlement en de Raad van 19 mei 2010 betreffende de energieprestatie van gebouwen. De toegankelijke delen van een airconditioningsysteem of een gecombineerd airconditioning- en ventilatiesysteem met een nominaal vermogen van meer dan 70 kW worden iedere vijf jaar gekeurd door een erkende airco-energiedeskundige als vermeld in artikel 6, 1°, f), van het VLAREL. Een nieuw airconditioningsysteem of gecombineerd airconditioning- en ventilatiesysteem dat geplaatst wordt in of bij een gebouw waar na de plaatsing van het nieuwe systeem meer dan 70 kW nominaal vermogen aanwezig is, wordt binnen twaalf maanden na de inbedrijfstelling een eerste keer gekeurd. De keuring omvat een beoordeling van het rendement en de dimensionering van het airconditioningsysteem vergeleken met de koelingsbehoeften van het gebouw en, in voorkomend geval, rekening houdend met het vermogen van het airconditioningsysteem om zijn prestaties onder gemiddelde werkingsomstandigheden te optimaliseren. De elementen waaruit de keuring bestaat zijn opgenomen in bijlage 5.16.8. De Vlaamse minister, bevoegd voor de energie, kan bijlage 5.16.8 aanvullen of wijzigen. Het keuringsverslag bevat minstens het resultaat van de keuring, en ook aanbevelingen voor een kostenefficiënte verbetering van de energieprestatie van het gekeurde systeem. De exploitant bezorgt een duplicaat van het keuringsverslag aan de eigenaar van het gebouw. De exploitant en de eigenaar van het gebouw houden het keuringsverslag ten minste vijf jaar ter beschikking van de toezichthouder. De keuring is niet verplicht voor:
a) airconditioningsystemen die onder een overeengekomen energieprestatiecriterium of een contractuele regeling vallen waarin een niveau van energie-efficiëntieverbetering is vermeld;
b) airconditioningsystemen die worden beheerd door een nutsbedrijf- of netwerkexploitant en daarom aan prestatiemonitoringsmaatregelen aan de systeemzijde zijn onderworpen;
c) niet-residentiële gebouwen met een of meer airconditioningsystemen of gecombineerde airconditioning- en ventilatiesystemen die voorzien zijn van gebouwautomatiserings- en controlesystemen als vermeld in artikel 11.1/1.2 van het Energiedecreet van 8 mei 2009.
Het eerste lid voorziet in de gedeeltelijke omzetting van richtlijn 2002/91/EG van het Europees Parlement en de Raad van 16 december 2002 betreffende de energieprestaties van gebouwen.
In de gevallen, vermeld in het eerste lid, 4°, a) en b), moet de aanpak hetzelfde globale resultaat opleveren als de keuring. De airconditioningsystemen moeten worden onderworpen aan een regelmatige beoordeling. De Vlaamse minister, bevoegd voor de energie, kan de nadere regels vaststellen om na te gaan of aan deze voorwaarde is voldaan.
```

### flemish-vlarem-ii-1995 p-da4e59eb4615ddfcd60b4639 (context by lk-e4f5b18a-6b0f-467b-bdd8-a75b78f63d09)

```text
§ 4. Terugwinning van koelmiddelen: bij definitieve buitenbedrijfstelling moet het koelmid­del binnen de maand worden verwijderd. Bij buiten­be­drijfstelling of bij herstellingen waarbij het koel­mid­del moet worden afge­tapt, moet het koelmiddel met doelmatige appa­ratuur door be­voegde koeltech­nici worden opgevan­gen in speciaal daarvoor bestem­de en gemarkeerde recipi­nten.
```

### flemish-vlarem-ii-1995 p-9c1ca820e9c3a8c1585974f6 (context by lk-e4f5b18a-6b0f-467b-bdd8-a75b78f63d09)

```text
§ 8. Documentatie:
1° de exploitant moet bij een koelinstallatie of een warmtepomp op een goed toegankelijke plaats een instructiekaart beschik­baar hebben. Die instructiekaart moet ten minste vermelden:
a) indien van toepassing, de naam, het adres en het telefoon­nummer van de installateur en van de onder­houds­dienst. Indien de installatie gefluoreerde broeikasgassen als koelmiddel bevat, dan wordt de nominale koelmiddelinhoud zowel in metrische eenheid als in ton CO2-equivalent uitgedrukt. Indien bij de installatie gerecycleerde of geregenereerde gefluoreerde broeikasgassen gebruikt worden, moet dit vermeld worden in het logboek met de naam en het adres van het recyclage- of regeneratiebedrijf;
b) het type koelmiddel dat wordt gebruikt;
c) de maximaal toelaatbare werkdrukken (hoge- en lagedrukzij­de);
d) instructies over de wijze waarop een koelsys­teem in of buiten bedrijf kan worden gesteld;
e) instructies over de wijze waarop het koelsys­teem in geval van nood buiten werking kan wor­den ge­steld;
2° de beheerder van een koelinstallatie of een warmtepomp moet een in­stallatie­gebonden logboek bijhouden dat zich in de nabijheid van de installatie bevindt. Dat logboek kan ook geheel of gedeel­telijk uit een computerbe­stand bestaan. In dat logboek wordt, onder vermel­ding van datum, ten minste bijgehouden:
a) de datum van ingebruikname van de instal­latie met ver­melding van type koelmiddel en de nominale koelmiddelinhoud;
b) de aard van controle-, onderhouds-, herstel- en installa­tiewerkzaamheden die aan een installa­tie worden verricht;
c) alle storingen en alarmeringen met betrekking tot de ­installatie die mogelijk aanleiding kun­nen geven tot lekver­liezen;
d) de hoeveelheid koelmiddel dat aan een installatie wordt toegevoegd en het relatief lekverlies na elke bijvulling;
e) de hoeveelheid koelmiddel die uit een in­stalla­tie wordt afgetapt en de hoeveelheid koelmid­del die is afgevoerd, met vermelding van datum, vervoerder en bestemming;
f) een beschrijving en de resultaten van de lek­dicht­heidscon­troles;
g) significante periodes van buitenbedrijfstelling;
h) indien de installatie buiten dienst is gesteld : de maatregelen die genomen zijn om het koelmiddel terug te winnen en te verwijderen;
i) de voor- en achternaam en, indien van toepassing, het erkenningsnummer van de persoon die werkzaamheden en waarnemingen heeft verricht als genoemd onder a) tot en met h) en, indien van toepassing, de naam en het erkenningsnummer van de onderneming waarbij de persoon in dienst is;
j) indien van toepassing, een attest dat is afgegeven door de onder i) bedoelde persoon met betrekking tot de door hem verrichte handelingen.
3° om controle over de toegevoegde en afgetapte koel­middelen mogelijk te maken, moet de exploitant de volgende documenten ter beschikking van de toezicht­houdende ambtenaar houden:
a) de facturen met betrekking tot de aangekochte hoeveelheden koelmiddelen;
```

### flemish-vlarem-ii-1995 p-f660237f78ba9688a5e91eb8 (cited by lk-e4f5b18a-6b0f-467b-bdd8-a75b78f63d09)

```text
b) het in sub 2° bedoelde logboek.
BIJLAGE 5.16.8. (vanaf 2026-01-01)
Bijlage 5.16.8. De elementen van de keuring van airconditioningsystemen en gecombineerde airconditioning- en ventilatiesystemen met een nominaal vermogen van meer dan 70 kW in gebouwen, vermeld in artikel 5.16.3.3, § 3, eerste lid, 4°
De keuring van airconditioningsystemen en gecombineerde airconditioning- en ventilatiesystemen omvat:
1° een controle van de documentatie;
2° een visuele inspectie van het systeem;
3° een beoordeling van het correcte gebruik;
4° een controle van een aantal werkingsparameters van het systeem.
De keuring wordt uitgevoerd aan de hand van de sjabloon waarvan het model ter beschikking wordt gesteld op de website van het Vlaams Energie- en Klimaatagentschap.
```

### flemish-vlarem-ii-1995 p-fd93079f4308aeb744242792 (context by lk-e4f5b18a-6b0f-467b-bdd8-a75b78f63d09)

```text
ART. 4.10.1.5. (vanaf 2026-07-20)
```

### flemish-vlarem-ii-1995 p-4c038979db98f02370a19dbc (context by lk-e6206e3f-adda-464a-9e9d-2ab0fa1ded1c)

```text
ART. 6.5.2.2. (vanaf 2025-01-01)
De houders dienen in of boven een inkuiping geplaatst.
Dubbelwandige houders en prefabconstructies als vermeld in artikel 6.5.2.1., dienen niet in of boven een inkuiping geplaatst mits ze uitgerust zijn met een permanent lekdetectiesysteem. Het lekdetectiesysteem beantwoordt aan de bepalingen, vermeld in bijlage 5.17.3, die bij dit besluit is gevoegd.
Een inkuiping mag alleen de houder en zijn toebehoren omvatten. Enkel de leidingen vereist voor de exploitatie van de houder mogen door de inkuiping gevoerd worden en wel boven het peil dat bereikt zou zijn wanneer de inkuiping gevuld zou zijn met de totale nominale inhoud van de erin geplaatste houders.
Indien zich hemelwater in de inkuiping kan bevinden dienen de nodige maatregelen getroffen om dit regelmatig te verwijderen zonder vervuiling van het milieu. Ongeacht de hoeveelheid water die zich eventueel in de inkuiping bevindt, moet deze steeds de totale maximale inhoud van de erin geplaatste houders kunnen opvangen.
```

### flemish-vlarem-ii-1995 p-8cc892f45fc83f89f3ac4353 (cited by lk-e6206e3f-adda-464a-9e9d-2ab0fa1ded1c)

```text
ART. 6.5.3.1. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-130414d4b37045b82d239545 (cited by lk-e6206e3f-adda-464a-9e9d-2ab0fa1ded1c)

```text
§ 1. Met behoud van toepassing van de bepalingen van het besluit van de Vlaamse Regering van 27 maart 1985 houdende reglementering van de handelingen binnen de waterwingebieden en de beschermingszones is de opslag van brandstoffen in rechtstreeks in de grond ingegraven houders toegelaten in :
1° dubbelwandige houders uit metaal;
2° houders uit gewapend thermohardende kunststoffen;
3° houders uit roestvrij staal;
4° prefabconstructies bestaande uit een prefab betonnen cilindrische houder waarin een enkelwandige metalen houder is geplaatst;
5° opslagsystemen die naar voorkoming van bodem- en/of grondwaterverontreiniging toe dezelfde waarborgen bieden als voormelde houders; deze opslagsystemen moeten worden aanvaard door een milieudeskundige erkend in de discipline houders voor gassen of gevaarlijke stoffen; een attest van deze aanvaarding wordt opgesteld en ondertekend door de voormelde milieudeskundige; dit attest wordt ter inzage gehouden van de toezichthouder.
```

### flemish-vlarem-ii-1995 p-964d7cdaa6087cbe5e19ac4c (context by lk-e6206e3f-adda-464a-9e9d-2ab0fa1ded1c)

```text
§ 2. Met behoud van toepassing van de bepalingen van het besluit van de Vlaamse Regering van 27 maart 1985 houdende reglementering van de handelingen binnen de waterwingebieden en de beschermingszones is de opslag van brandstoffen in houders geplaatst in een groeve toegelaten in :
1° de opslagwijzen vermeld in § 1;
2° enkelwandige houders uit metaal.
```

### flemish-vlarem-ii-1995 p-236d1a6e0ea211886920556c (cited by lk-e6206e3f-adda-464a-9e9d-2ab0fa1ded1c)

```text
§ 3. Het hoogste punt van de houder moet minstens 0,50 m onder het maaiveld liggen. Het plaatsen van roerende of onroerende lasten boven de houder moet vermeden worden. Indien dit toch gebeurt moeten alle maatregelen genomen zijn om beschadigingen aan de houder te voorkomen o.a. door een voldoende draagkrachtige afdekking die de lasten (met uitzondering van het eventuele opvullings- en afdekkingsmateriaal) niet overdraagt op de houder.
```

### flemish-vlarem-ii-1995 p-8c947bf759a4d40ece351b1a (context by lk-e6206e3f-adda-464a-9e9d-2ab0fa1ded1c)

```text
ART. 6.5.4.1. (vanaf 2025-01-01)
Opslaginstallaties worden geplaatst onder toezicht van een erkende technicus of een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen. Na de plaatsing maar vóór de ingebruikname stelt de erkende technicus of een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen een attest op waaruit ondubbelzinnig moet blijken dat de opslaginstallatie voldoet aan de bepalingen van dit hoofdstuk. Dit attest vermeldt de naam en het erkenningsnummer van de erkende technicus of een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen. De Vlaamse minister kan de verdere minimaal vereiste inhoud en de vorm van het attest vaststellen.
```

### flemish-vlarem-ii-1995 p-e1ca23c8a38977fa17a37636 (context by lk-e6905fb2-d89c-4a1a-b4aa-d77281c0dc05)

```text
§ 4. Composteerinstallaties met een composteerruimte groter dan 10 m3; dienen voorzien te zijn van een vloeistofdichte vloer, die is uitgerust met een afwateringssysteem. Het afvloeiwater wordt opgevangen, indien nodig behandeld, en opgeslagen met het oog op het gebruik ervan voor het bevochtigen van de te composteren afvalstoffen.
```

### flemish-vlarem-ii-1995 p-992db88cff6442d32d8578d1 (cited by lk-e6905fb2-d89c-4a1a-b4aa-d77281c0dc05)

```text
ART. 5.2.2.4.1. (vanaf 2019-10-01)
In de inrichting voor de opslag en behandeling van ongevaarlijke afvalstoffen kunnen vaste afvalstoffen worden verwerkt, als dat uitdrukkelijk vermeld is in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit.
```

### flemish-vlarem-ii-1995 p-48a0550df67653b66af3af60 (context by lk-e6905fb2-d89c-4a1a-b4aa-d77281c0dc05)

```text
ART. 5.2.2.4.2. (vanaf 2019-10-01)
```

### flemish-vlarem-ii-1995 p-04dafe22e5658c84e9462a04 (context by lk-e6905fb2-d89c-4a1a-b4aa-d77281c0dc05)

```text
§ 2. De opslag geschiedt op ordelijke en veilige wijze op daartoe aangewezen vloeren of in containers, voor zover dit geen aanleiding geeft tot hinder en overeenkomstig het goedgekeurde werkplan. De opslag van de afval-stoffen, al dan niet in containers, gebeurt op een vloeistofdichte vloer die bestaat uit een betonnen of gelijkwaardige verharding met een afwateringssysteem.
```

### flemish-vlarem-ii-1995 p-0f950b68798d1248e52b8b98 (cited by lk-e6905fb2-d89c-4a1a-b4aa-d77281c0dc05)

```text
§ 3. In afwijking van § 1 en § 2 gebeurt het opslaan en behandelen van inerte afvalstoffen en niet-teerhoudend asfalt op een verharde niet-vloeistofdichte bodem, zonder dat die moet uitgerust zijn met een vloeistofdichte verharding.
```

### flemish-vlarem-ii-1995 p-ff4ebce8410efaade897122f (context by lk-e6905fb2-d89c-4a1a-b4aa-d77281c0dc05)

```text
§ 4. Om stof en lawaai te beperken kan in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, al dan niet ter aanvulling van het groenscherm, de aanleg van een aarden wal worden opgelegd.
```

### flemish-vlarem-ii-1995 p-78cb4f9a8cb1a88e68c8660a (context by lk-e84218fd-1ad5-4e0c-b849-c68abbac078a)

```text
a) de baders staan onder rechtstreeks en constant toezicht van ten minste één toezichthoudende persoon, die zich uitsluitend aan die activiteit wijdt en zich permanent in de buurt van de kaden bevindt;
b) de toezichthoudende personen zijn vertrouwd met reanimatietechnieken en worden ten minste één keer per jaar in die technieken geoefend. Het bewijs van deelname aan de meest recente bijscholing is door de toezichthouder consulteerbaar op de plaats van de exploitatie.
```

### flemish-vlarem-ii-1995 p-d6462a4e2b1c2cccaa5a5bd2 (cited by lk-e84218fd-1ad5-4e0c-b849-c68abbac078a)

```text
ART 5.32.8.2.2.1. (vanaf 2019-10-01)
De bodem van een zwembad dat vergund of geakteerd is na 1 oktober 2019, is slipwerend.
```

### flemish-vlarem-ii-1995 p-e314e1aae33aa11d42d45f08 (context by lk-e84218fd-1ad5-4e0c-b849-c68abbac078a)

```text
ART 5.32.8.2.2.2. (vanaf 2019-10-01)
Waterbehandelingssysteem
Als het water ontsmet wordt op basis van chloor, is de hot whirlpool altijd aangesloten op een waterbehandelingssysteem dat deel uitmaakt van een inrichting met een zwembad, of op een bufferbak met een nuttige inhoud van ten minste 20 m3.
Het waterbehandelingssysteem voor hot whirlpools is uitgevoerd conform artikel 5.32.8.2.1.6, § 1, 1° tot en met 5°.
Het water heeft een debiet van 3 m3 per bader per uur en een turn-over van maximaal tien minuten.
Bij de doorstroming wordt 100% van het water via de bovenafvoer verwijderd.
Bij eenmalig gebruik van de hot whirlpool, hetzij eenmalig door één persoon of eenmalig maar gelijktijdig door verschillende personen, waarbij het aangevoerde water afkomstig is van een buffersysteem na de waterbehandelingsinstallatie, vervallen de vereisten vermeld in het derde en het vierde lid.
```

### flemish-vlarem-ii-1995 p-fa22482c4c311e61d6dd5bb2 (context by lk-e84218fd-1ad5-4e0c-b849-c68abbac078a)

```text
ART 5.32.8.2.2.4. (vanaf 2019-10-01)
Het aantal baders is beperkt tot het aantal zitplaatsen van circa 50 cm per bader.
```

### flemish-vlarem-ii-1995 p-917f0bf88871c6f74453c16e (cited by lk-e84218fd-1ad5-4e0c-b849-c68abbac078a)

```text
ART 5.32.8.3.1. (vanaf 2019-10-01)
De bodem van een dompelbad dat vergund of geakteerd is na 1 oktober 2019, is slipwerend.
```

### flemish-vlarem-ii-1995 p-e545a9d6a667017793dee4cc (context by lk-e84218fd-1ad5-4e0c-b849-c68abbac078a)

```text
ART 5.32.8.3.2. (vanaf 2019-10-01)
Waterbehandelingssysteem
```

### flemish-vlarem-ii-1995 p-b1247c6feb969ab80e2f4e4b (context by lk-e84218fd-1ad5-4e0c-b849-c68abbac078a)

```text
§3. Tenzij het anders vermeld is in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, zijn de geluidsnormen, vermeld in hoofdstuk 4.5, van toepassing op de inrichtingen, vermeld in paragraaf 1.
De exploitant treft de nodige maatregelen om de geluidsproductie aan de bron en de geluidsoverdracht naar de omgeving te beperken en vermeldt die in een register of, in voorkomend geval, in een project-MER. Ook de controle en de wijze van de controle op de maatregelen worden in het register, in voorkomend geval in het project-MER, vermeld. Naargelang van de omstandigheden en de technologisch verantwoorde mogelijkheden volgens de huidige stand van de techniek wordt daarbij gebruikgemaakt van de oordeelkundige schikking van de geluidsbronnen, geluidsarme installaties, geluidsisolatie of -absorptie of -afscherming.
In afwijking van het eerste lid, zijn de geluidsnormen, vermeld in hoofdstuk 4.5, niet van toepassing op de inrichtingen bedoeld in punt 1° van subrubriek 32.9 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-324cd789d45b6f698ef64d1a (cited by lk-e84218fd-1ad5-4e0c-b849-c68abbac078a)

```text
ART. 5.32.8.1.1. (vanaf 2024-03-09)
Deze afdeling is van toepassing op de inrichtingen, vermeld in rubriek 32.8 van de indelingslijst, met uitzondering van de inrichtingen die verbonden zijn aan hotels of appartementsgebouwen die niet voor het publiek worden opengesteld. De voormelde inrichtingen die verbonden zijn aan hotels of appartementsgebouwen die niet voor het publiek worden opengesteld, moeten wel voldoen aan de bepalingen van deze afdeling die betrekking hebben op het waterbehandelingssysteem alsook op de kwaliteitsvereisten van het water en de opslag van chemicaliën.
Specifiek voor open zwemgelegenheden en zones voor waterrecreatie zijn, wat deze subafdeling betreft, alleen artikel 5.32.8.1.1 en artikel 5.32.8.1.10, §1 en §4, van toepassing.
Specifiek voor vrije zwemzones is, wat deze subafdeling betreft, alleen dit artikel van toepassing.
```

### flemish-vlarem-ii-1995 p-a524a4fb5ada49b4727ecf03 (context by lk-e84218fd-1ad5-4e0c-b849-c68abbac078a)

```text
ART 5.32.8.4.1.5. (vanaf 2024-03-09)
Als er stortbaden aanwezig zijn, zijn die voorzien van water met aangepaste temperatuur, dat afkomstig is van een warmwaterinstallatie met water van ten minste 60°C. Het mengventiel is in de onmiddellijke nabijheid van het stortbad geplaatst.
```

### flemish-vlarem-ii-1995 p-1ca963a84c7bc9fb9dbc9d02 (context by lk-e84218fd-1ad5-4e0c-b849-c68abbac078a)

```text
§ 1. De wanden zijn vanaf 1,35 meter diep voorzien van een grijprand of touw. Bij overdekte zwembaden en therapiebaden waarvoor de eerste vergunning is verleend vóór 1 oktober 2019, geldt dit artikel vanaf 1 oktober 2022.
```

### flemish-vlarem-ii-1995 p-3bb42b0e213471dd661c5486 (cited by lk-e84218fd-1ad5-4e0c-b849-c68abbac078a)

```text
§ 2. De bodem van het bad is in zijn ondiepe gedeelte ten minste tot op een diepte van 1,35 meter slipwerend.
```

### flemish-vlarem-ii-1995 p-7c7852cc8c59ebee2e49227c (context by lk-e84218fd-1ad5-4e0c-b849-c68abbac078a)

```text
§ 3. De diepte van het bad voldoet aan de volgende voorwaarden:
1° de diepte van het water wordt op regelmatige afstanden aangeduid. Elke plotse verandering van diepte wordt op een opvallende wijze zichtbaar gemaakt. Bij therapiebaden waarvoor de eerste vergunning is verleend vóór 1 oktober 2019, geldt deze bepaling vanaf 1 oktober 2022;
2° de diepte in het therapiebad is maximaal 1,5 meter.
```

### flemish-vlarem-ii-1995 p-3340c756cf5afaa201905541 (context by lk-ea14b4b9-0162-4c74-a709-bd91fa48dd35)

```text
ART 6.14.4. (vanaf 2023-10-14)
De meetprocedure en de meetstrategie voor magnetische velden die afkomstig zijn van hoogspanningsverbindingen, zijn vastgelegd in bijlage 6.14.
```

### flemish-vlarem-ii-1995 p-a4ed681011992ca30c57a707 (cited by lk-ea14b4b9-0162-4c74-a709-bd91fa48dd35)

```text
ART. 5.29.0.6. (vanaf 2026-11-04)
```

### flemish-vlarem-ii-1995 p-7d314b9acf0840189715b82b (context by lk-ea14b4b9-0162-4c74-a709-bd91fa48dd35)

```text
§1. Dampen, nevels en afgassen worden op de plaats waar ze ontstaan opgevangen en zo nodig naar een afgasbehandelingsinstallatie geleid.
```

### flemish-vlarem-ii-1995 p-1acc7ee22447b3f8741188ea (cited by lk-ea14b4b9-0162-4c74-a709-bd91fa48dd35)

```text
Artikel 4.4.2.2 is niet van toepassing bij handelingen aan volumineuze metalen constructies, die noodzakelijkerwijs worden uitgevoerd in open lucht, zoals scheepsrompen, boven- en onderbouw van schepen, kunstwerken, masten, en dergelijke. Daarvoor kunnen in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit evenwel specifieke maatregelen worden opgelegd.
Voor installaties die ingedeeld zijn in de eerste klasse in de rubrieken 20.2 of 29.4 van de indelingslijst, zijn voor dioxinen en furanen de volgende emissiegrenswaarden en emissierichtwaarden van toepassing. De gemiddelden worden bepaald over een bemonsteringsperiode van minimaal zes uur en maximaal acht uur. De emissiewaarde heeft betrekking op de totale concentratie van dioxinen en furanen, berekend aan de hand van het begrip “toxische equivalentie”.
a) nieuwe inrichtingen: emissiegrenswaarde: 0,1 ng TEQ/Nm³;
b) bestaande inrichtingen: emissierichtwaarde: 0,1 ng TEQ/Nm³ en emissiegrenswaarde: 0,5 ng TEQ/Nm³;
De richtwaarde wordt nagestreefd door toepassing van de beste beschikbare technieken zowel op het vlak van de ingezette grond- en hulpstoffen, wijziging of optimalisatie van de procesvoering, als door het gebruik van een efficiënte afgasbehandelingsinstallatie.
De massaconcentratie dioxinen en furanen wordt gemeten volgens de voorschriften van de Belgische norm NBN EN 1948. Die concentratie wordt gemeten gedurende ten minste drie dagen per jaar, gelijkmatig gespreid over het jaar. Het tijdstip en de uitvoerder van de metingen worden uiterlijk 72 uur voor de aanvang van de metingen per faxbericht gemeld aan de toezichthouder.
Deze metingen zijn evenwel niet verplicht voor bronnen die niet, of niet significant, bijdragen tot de emissies. Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit wordt het verlagen van de meetfrequentie of het geheel weglaten van de metingen op bepaalde bronnen alleen aanvaard als dat vooraf is goedgekeurd door de toezichthouder.
Elke gemeten emissiegrenswaarde van dioxinen en furanen voldoet na verrekening van de nauwkeurigheid, vermeld in artikel 4.4.4.2, §5, aan de voorgeschreven emissiegrenswaarde. Als de gemeten concentratie, na verrekening van voormelde nauwkeurigheid, de emissiegrenswaarde overschrijdt, neemt de exploitant onmiddellijk de nodige maatregelen om de dioxine-emissie te verlagen en laat hij zo snel mogelijk en uiterlijk binnen de drie maanden na de vorige meting de volgende emissiemeting uitvoeren.
Als de overschrijding van de emissiegrenswaarde meer dan 100% bedraagt, na verrekening van voormelde nauwkeurigheid, kan de toezichthouder de verplichte basisfrequentie van deze metingen verhogen, waarbij wordt rekening gehouden met de volgende beoordelingscriteria:
a) de aanwezige processen en hun inherent risico op dioxinevorming;
b) de productie- of smeltcapaciteit;
c) de geschatte vuilvracht van de dioxine-uitstoot;
d) de bestaande afgasbehandeling;
e) alle meetresultaten van de voorbije jaren, de naleving van de emissiegrenswaarde en de mate waarin die eventueel werd overschreden;
f) de stabiliteit van de procesvoering;
g) de mogelijkheden tot bewaking van het proces en van de afgasbehandeling, zoals opvolging van de dosering van adsorbentia in de afgasbehandeling, ….
Als bij de verhoogde basisfrequentie alle metingen van het jaar dat volgt op de beslissing tot verhoging van de frequentie, voldoen aan de emissiegrenswaarde, kan de toezichthouder beslissen om terug te vallen op de basisfrequentie van drie metingen per jaar.
Als de overschrijding van de emissiegrenswaarde meer dan 150% bedraagt, kan de vergunningverlenende overheid ambtshalve, op basis van een evaluatieverslag van de toezichthouder, de exploitant verplichten om de dioxinen en furanen op continue wijze te bemonsteren met ten minste tweewekelijkse analyses. Die beslissing houdt ook rekening met de beoordelingscriteria, vermeld in het achtste lid. De vergunningverlenende overheid kan vervolgens, op vraag van de exploitant en op basis van een evaluatieverslag van de toezichthouder, in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit toestaan dat de continue bemonstering mag worden beëindigd of dat de bemonsterings- of analysefrequentie mag worden verminderd. Een minimumvoorwaarde voor het verlenen van die toestemming is dat er in het voorgaande jaar geen overschrijdingen waren van de emissiegrenswaarde voor dioxinen en furanen bij periodieke metingen en van de drempelwaarde bij continue bemonstering.
De basisfrequentie van drie metingen per jaar mag verminderd worden als alle metingen van drie opeenvolgende jaren voldeden aan de emissiegrenswaarde. In dat geval wordt vanaf het vierde jaar maar twee maal per jaar gemeten. Als de metingen in het vierde jaar ook voldoen aan de emissiegrenswaarde, mag vanaf het vijfde jaar maar een maal per jaar gemeten worden. Bij overschrijdingen van de emissiegrenswaarde wordt minstens de basisfrequentie van drie metingen per jaar opnieuw van kracht.
Voor de processen waar afgasbehandeling noodzakelijk is, worden alle voorzorgen genomen om de bedrijfszekerheid van die zuivering te garanderen en op te volgen. Als de afgasbehandeling is gebaseerd op de injectie van adsorbentia, wordt die injectie continu opgevolgd en geregistreerd.
```

### flemish-vlarem-ii-1995 p-217d48b76433010c864bc9e1 (context by lk-ea14b4b9-0162-4c74-a709-bd91fa48dd35)

```text
In afwijking van het derde lid zijn voor sinterinstallaties voor dioxinen en furanen de volgende emissiegrenswaarden en emissierichtwaarden van toepassing op de geloosde afgassen bij een referentiezuurstofgehalte van 16%. De gemiddelden worden bepaald over een bemonsteringsperiode van minimaal zes uur en maximaal acht uur. De emissiewaarde heeft betrekking op de totale concentratie van dioxinen en furanen, berekend aan de hand van het begrip ‘toxische equivalentie’.
1° nieuwe inrichtingen: emissierichtwaarde: 0,1 ng TEQ/Nm³ en emissiegrenswaarde: 0,5 ng TEQ/Nm³;
2° bestaande inrichtingen: emissierichtwaarde: 0,4 ng TEQ/Nm³ en emissiegrenswaarde: 2,5 ng TEQ/Nm³ .
De richtwaarde wordt nagestreefd door toepassing van de beste beschikbare technieken zowel op het vlak van de ingezette grond- en hulpstoffen, wijziging of optimalisatie van de procesvoering als door het gebruik van een efficiënte afgasbehandelingsinstallatie.
```

### flemish-vlarem-ii-1995 p-a14a06e2f2dd6edf31598620 (context by lk-ec132c39-59c2-410e-bc3a-f689f38f26f4)

```text
ART. 5.17.1.2. (vanaf 2022-11-26)
```

### flemish-vlarem-ii-1995 p-0777bafc431cc718d757a47e (cited by lk-ec132c39-59c2-410e-bc3a-f689f38f26f4)

```text
§1. De exploitant van een inrichting die in klasse 1 is ingedeeld, houdt een register of een alternatieve informatiedrager bij waarin, per gevarenpictogram, ten minste de aard of gevarencategorie en hoeveelheden van de opgeslagen gevaarlijke producten worden vermeld.
Deze gegevens worden zo opgeslagen dat het mogelijk is om op elk ogenblik de hoeveelheden gevaarlijke producten, die in het bedrijf aanwezig zijn, te bepalen.
```

### flemish-vlarem-ii-1995 p-1f0b655cddf63b78c517007b (cited by lk-ec132c39-59c2-410e-bc3a-f689f38f26f4)

```text
§2. Het register, vermeld in paragraaf 1, of de alternatieve informatiedrager wordt ter plaatse ter beschikking gehouden van de toezichthouder en dit gedurende een periode van ten minste 1 maand.
```

### flemish-vlarem-ii-1995 p-67783ff8494ce5fe1851413a (context by lk-ec132c39-59c2-410e-bc3a-f689f38f26f4)

```text
ART. 5.17.4.1.10. (vanaf 2022-11-26)
...
```

