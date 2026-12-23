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
  "seconds": 10.0,
  "detail": "run by the remote factory executor at 4fc102f3a62d925f399624b6fa1d2f41724c9afe"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.0,
  "detail": "run by the remote factory executor at 4fc102f3a62d925f399624b6fa1d2f41724c9afe"
 }
]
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

## lk-ed48f3df-2489-4fbc-9cb6-2043bab37615

- inputSha256: `0dc2913ddbbcb38efdd7a8c06f2e47511ab037af21f4a05afd9ba13ca14f1b52`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-3345515c47d45ce2666b30a7 (context), flemish-vlarem-ii-1995/p-4a670db8708e3fb17d08efb8 (cited), flemish-vlarem-ii-1995/p-2a81824dcea2fa57d8d5fe02 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-ed48f3df-2489-4fbc-9cb6-2043bab37615","kind":"obligation","title":"VLAREM II art. 4.4.7.2.1: dusty substances are classed SC1 (dust-sensitive, cannot be wetted), SC2 (dust-sensitive, can be wetted) or SC3 (hardly dust-sensitive) in annex 4.4.7.1; from 1 January 2014 the operator itself determines and records the category, with its reasons, for a substance not listed or one whose properties on site differ, before the goods are received, and acts at once to minimise dust if a delivery turns out to belong to another category","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4a670db8708e3fb17d08efb8","versionStart":"2019-10-01","quote":"Stuivende stoffen worden in bijlage 4.4.7.1 in stuifcategorieën ingedeeld op basis van de stuifgevoeligheid van de stof en de mogelijkheid om de verstuiving al dan niet door bevochtiging tegen te gaan. De verschillende stuifcategorieën zijn :\n1° SC1 : stuifgevoelig, niet bevochtigbaar;\n2° SC2 : stuifgevoelig, wel bevochtigbaar;\n3° SC3 : nauwelijks stuifgevoelig;"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4a670db8708e3fb17d08efb8","versionStart":"2019-10-01","quote":"Vanaf 1 januari 2014 bepaalt de exploitant zelf de stuifcategorie op basis van de indeling van vergelijkbare stoffen in bijlage 4.4.7.1 wat betreft de stuifgevoeligheid of op basis van een specifiek daarvoor ontwikkelde test als :"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4a670db8708e3fb17d08efb8","versionStart":"2019-10-01","quote":"2° de stof niet in de tabel van bijlage 4.4.7.1 is ingedeeld.De exploitant legt de stuifcategorie en de motivatie ervan vast en houdt de informatie ter beschikking van de toezichthouder. Bij ontvangst van goederen moet de stuifcategorie en de motivatie ervan vastgelegd zijn voor die goederen op het terrein worden ontvangen."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4a670db8708e3fb17d08efb8","versionStart":"2019-10-01","quote":"Als bij de ontvangst van de goederen blijkt dat ze tot een andere stuifcategorie behoren dan wat was verwacht, neemt de exploitant onmiddellijk de nodige maatregelen om de stofemissie tot een minimum te beperken."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4a670db8708e3fb17d08efb8","versionStart":"2019-10-01","quote":"1° een stof ingedeeld is in de tabel van bijlage 4.4.7.1, maar de fysicochemische eigenschappen gedurende haar verblijftijd op het bedrijfsterrein voortdurend van die aard zijn dat ze in een andere stuifcategorie thuishoort. De exploitant houdt de stuifcategorie en de motivatie ervan ter beschikking van de toezichthoudende overheid;"}],"actor":{"text":"Operator of a classified installation that stores, transports or handles dusty substances (section 4.4.7 on non-ducted dust emissions).","evidenceIds":["e1","e2"]},"action":{"text":"Determine the dust category (SC1, SC2 or SC3) of a substance by comparison with annex 4.4.7.1 or by a specific test, record the category and its reasons and keep them available for the supervising authority.","evidenceIds":["e2","e3","e5"]},"conditions":[{"text":"The substance is not listed in annex 4.4.7.1, or it is listed but its physico-chemical properties on the site constantly place it in another category.","evidenceIds":["e3","e5"]},{"text":"For goods received on the site, the category and reasons are recorded before the goods arrive.","evidenceIds":["e3"]}],"timing":[{"text":"Applies from 1 January 2014.","evidenceIds":["e2"]},{"text":"When a delivery turns out to belong to another category than expected, measures to minimise dust are taken immediately.","evidenceIds":["e4"]}],"quantities":[{"text":"Three dust categories: SC1 dust-sensitive and not wettable, SC2 dust-sensitive and wettable, SC3 hardly dust-sensitive.","evidenceIds":["e1"]}],"limitations":["Archived Codex Vlaanderen plain-text VLAREM II (Flemish government decree of 1 June 1995), article version marked '(vanaf 2019-10-01)' with an open end in the archive's table of contents; whether this wording is still in force on 9 December 2026, later amendments and the authentic Belgian Official Gazette text were not verified.","Annex 4.4.7.1 (the list of substances and their categories) and the measures per category in the rest of section 4.4.7 were not read; which construction materials (sand, gravel, rubble, cement) fall into which category is not established here.","Section 4.4.7 applies to classified installations; whether a contractor's yard or a temporary site installation is classified, and under which rubric, was not checked.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; empty arrays do not establish the absence of conditions, exceptions or deadlines."]}
```

## lk-f07b7ae9-ea5e-4081-af38-57023baa9704

- inputSha256: `065fddcbc33e7697660cfe935984318f1320b0eac5479aade9c9cbb09d801ef1`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-375f99e3241d22a107c49115 (context), flemish-vlarem-ii-1995/p-529b6aa4abc469f1e8bb6584 (cited), flemish-vlarem-ii-1995/p-dee5b1d0e8aca36fd2252012 (context), flemish-vlarem-ii-1995/p-0e9d7bc21b66e92bc2bce96d (context), flemish-vlarem-ii-1995/p-daba1ad11a1c421daa62aa5a (cited), flemish-vlarem-ii-1995/p-f5d820cbdf247c4823fea65f (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f07b7ae9-ea5e-4081-af38-57023baa9704","kind":"obligation","title":"VLAREM II art. 4.1.6.1 (version from 23 February 2017): without prejudice to the rules for storing hazardous substances, waste is stored temporarily in suitable packaging or waste containers (not required for inert waste and non-tar asphalt); unless VLAREM II or the permit says otherwise, it is removed regularly from the installation for processing under art. 4.1.6.2, in a way that no waste can spread outside the installation","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-529b6aa4abc469f1e8bb6584","versionStart":"2017-02-23","quote":"Onverminderd de bepalingen die gelden voor de opslag van gevaarlijke stoffen, gebeurt de tijdelijke opslag van afvalstoffen, in aangepaste verpakkingen en/of afvalcontainers."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-529b6aa4abc469f1e8bb6584","versionStart":"2017-02-23","quote":"Deze bepaling is niet van toepassing op inerte afvalstoffen en niet-teerhoudend asfalt."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-529b6aa4abc469f1e8bb6584","versionStart":"2017-02-23","quote":"Behoudens afwijkende bepaling in dit besluit of in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, moeten deze afvalstoffen regelmatig uit de inrichting worden afgevoerd voor verwerking overeenkomstig art. 4.1.6.2.."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-529b6aa4abc469f1e8bb6584","versionStart":"2017-02-23","quote":"Het afvoeren van de afvalstoffen moet zodanig geschieden dat zich geen afval buiten de inrichting kan verspreiden."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-daba1ad11a1c421daa62aa5a","versionStart":"2017-02-23","quote":"Ze zijn van toepassing alle ingedeelde inrichtingen of activiteiten, vermeld in artikel 5.1.1, 8°"}],"actor":{"text":"The operator of a classified installation or activity that stores waste temporarily.","evidenceIds":["e1","e5"]},"action":{"text":"Stores waste temporarily in suitable packaging or waste containers and removes it regularly for processing, without letting waste spread outside the installation.","evidenceIds":["e1","e3","e4"]},"conditions":[{"text":"The rules for storing hazardous substances apply in addition.","evidenceIds":["e1"]}],"exceptions":[{"text":"Inert waste and non-tar-containing asphalt need not be stored in packaging or containers.","evidenceIds":["e2"]},{"text":"VLAREM II or the environmental permit may provide otherwise on regular removal.","evidenceIds":["e3"]}],"limitations":["Research package rq-8f4beda718ca93cf4f8ba0a754dc463a (flemish-vlarem-ii-1995). Assigned passages p-529b6aa4abc469f1e8bb6584; context passages p-daba1ad11a1c421daa62aa5a.","Source: Codex Vlaanderen open-data consolidation of VLAREM II (decree of the Flemish Government of 1 June 1995), archived as plain text; the file mixes historical and current versions and the passages carry no version ID. The archived table of contents lists the version of art. 4.1.6.1 quoted here as applying from 23 February 2017 with no end date. Force: the Codex Vlaanderen consolidation, compared on 9 December 2026 (phase 2 follow-up), shows the versions quoted here of art. 4.1.6.1 and art. 3.1.1 (both from 23 February 2017) as current, with no later or future version; force rests on the Codex consolidation. Amending decrees (round 3 follow-up, 10 December 2026): the three VLAREM II amending decrees saved in December 2026 were read in full (Codex copies of the decrees as published): the industrial-emissions decree of 1 October 2026 (flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01, Gazette 20 November 2026, in force 3 November 2026 under its art. 76, except arts. 51 to 56, 58 to 60 and 64, which amend VLAREL from 1 January 2027), the air-quality decree of 1 October 2026 (flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01, in force 11 December 2026) and the chemical waste-gas decree of 12 September 2025 (flemish-vlarem-ii-chemical-waste-gas-bat-amendment-decree-2025-09-12, Gazette 25 November 2025; its VLAREM II amendments apply from 5 December 2025 or, under its art. 100, from 12 December 2026). None of them amends art. 4.1.6.1 or art. 3.1.1. The version from 23 February 2017 of art. 4.1.6.1 comes from the Flemish government decree of 27 November 2015 implementing the environmental permit decree, which is archived (flemish-permit-government-decree-2015, in force 23 February 2017 under its art. 798): its art. 199 (p-77d7fe6d916d1a66173fe26c) only replaces 'milieuvergunning' by 'omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit'; its art. 188 (p-3f9d82c13f468e2ab004e4d9) rewrites the references in art. 3.1.1 § 1. The decrees that wrote the rest of the wording were not traced in the archive, so that wording still rests on Codex.","'Regularly' is not quantified. Phase 2 (9 December 2026): the sorting duties of VLAREMA art. 4.3.2 (lk-d746e7e0-b03e-4b82-9678-7737b85b8ef0) and the rubric 2 title exceptions for temporary storage and sorting at the place of production or operating seat (lk-d6c12e1c-9674-46c8-829e-599379e9cec3) were read; the definitions of inert and hazardous waste in the Materials Decree and VLAREMA were not.","Scope: applies to classified installations (art. 3.1.1 § 1), such as a company's yard or depot if classified; a construction site is not as such a classified installation, so this article is not the source of on-site sorting duties.","For Flie: a yard could record waste containers and pick-ups as the office enters them; Flie must not judge whether removal is 'regular'.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-f765182f-6f7b-4930-b588-161199192f4a

- inputSha256: `c0b8884c3caa118b423ed00d0eeb8554ff3a4b8c6e81b89fef7d4653a1781305`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-331b2274535fbb4520fc2a3f (context), flemish-vlarem-ii-1995/p-42346bc451cc6d84066dafe1 (cited), flemish-vlarem-ii-1995/p-8b8d94daf02c3fa770fadd97 (cited), flemish-vlarem-ii-1995/p-fe7223c8d77071559d2b125a (cited), flemish-vlarem-ii-1995/p-604229024e4224915f19692b (cited), flemish-vlarem-ii-1995/p-a732b6a0e8dee6ec7d6c2189 (cited), flemish-vlarem-ii-1995/p-8a9c05863872fd03c8cd9894 (context), flemish-vlarem-ii-1995/p-98f4cfe41fe103718b5d4037 (context), flemish-vlarem-ii-1995/p-e34df77c3fc8ae915b09fe24 (cited), flemish-vlarem-ii-1995/p-ddf0de2f9790279597933031 (context), flemish-vlarem-ii-1995/p-fee501086fc19440841a13c0 (cited), flemish-vlarem-ii-1995/p-b0f51fcce82edca127be4d14 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f765182f-6f7b-4930-b588-161199192f4a","kind":"obligation","title":"Electrical installations at gas installations and stores (VLAREM II art. 5.16.1.5 §§ 1-3 and 5.17.3.1.5 § 2): electrical installations, appliances and lighting meet the Code of Well-being at Work and the AREI, in particular the articles on spaces where an explosive atmosphere can form; the installation meets the royal decree of 26 March 2003 on workers exposed to explosive atmospheres; with GHS02 gases, tanks, metal supports, flanged pipe sections and all metal parts are kept at the same electrical potential by effective conductors or an equivalent system accepted by an environmental expert; the operator keeps each electrical inspection certificate and any zoning plan until the certificate of the second following inspection is available","jurisdiction":"BE-VLG","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-36746b90-b0ee-4a77-aa2a-efbe3ec886d7","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-42346bc451cc6d84066dafe1","versionStart":"2015-06-01","quote":"ART. 5.16.1.5. (vanaf 2015-06-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8b8d94daf02c3fa770fadd97","versionStart":"2015-06-01","quote":"§ 1. De elektrische installaties, toestellen en verlichtingstoestellen moeten beantwoorden aan de voorschriften van de Codex voor het Welzijn op het Werk en van het AREI (Algemeen Reglement op de Elektrische Installaties), in het bijzonder de artikelen die handelen over ruimten waarin een ontplofbare atmosfeer kan ontstaan."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-fe7223c8d77071559d2b125a","versionStart":"2015-06-01","quote":"§2. De installatie moet beantwoorden aan de voorschriften vermeld in het koninklijk besluit van 26 maart 2003 betreffende het welzijn van de werknemers die door explosieve atmosferen gevaar kunnen lopen."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-604229024e4224915f19692b","versionStart":"2015-06-01","quote":"§ 3. Bij installaties met gassen gekenmerkt door gevarenpictogram GHS02 volgens de CLP-verordening moeten de reservoirs, de metalen steunen, de verschillende met flenzen verbonden gedeelten van buisleidingen en alle metalen onderdelen zich voortdurend onder hetzelfde elektrische potentiaal bevinden."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-604229024e4224915f19692b","versionStart":"2015-06-01","quote":"Andere systemen die een gelijkwaardige beveiliging bieden, kunnen toegelaten worden door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a732b6a0e8dee6ec7d6c2189","versionStart":"2015-06-01","quote":"§ 4. De exploitant houdt elk keuringsattest van de elektrische installatie en, indien van toepassing, het zoneringsplan ter inzage van de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen en van de toezichthouder en dit ten minste tot het attest van het tweede navolgende gelijkaardige onderzoek beschikbaar is."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e34df77c3fc8ae915b09fe24","versionStart":"2015-06-01","quote":"ART. 5.17.3.1.5. (vanaf 2015-06-01)"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-fee501086fc19440841a13c0","versionStart":"2015-06-01","quote":"§2. De installatie moet beantwoorden aan de voorschriften vermeld in het koninklijk besluit van 26 maart 2003 betreffende het welzijn van de werknemers die door explosieve atmosferen gevaar kunnen lopen."}],"actor":{"text":"The operator of a gas-handling installation (chapter 5.16) or a store of dangerous gases (section 5.17.3).","evidenceIds":["e1","e7"]},"action":{"text":"Makes electrical installations, appliances and lighting meet the Code of Well-being at Work and the AREI (in particular the rules on explosive atmospheres), and the installation meet the royal decree of 26 March 2003 on explosive atmospheres.","evidenceIds":["e2","e3","e8"]},"conditions":[{"text":"With gases marked GHS02: tanks, metal supports, flanged pipe sections and all metal parts are permanently at the same electrical potential, connected by effective conductors.","evidenceIds":["e4"]},{"text":"The operator keeps every inspection certificate of the electrical installation and, where applicable, the zoning plan available to the environmental expert and the inspector.","evidenceIds":["e6"]}],"exceptions":[{"text":"Other systems giving equivalent protection may be allowed by an environmental expert in the discipline of containers for gases or dangerous substances.","evidenceIds":["e5"]}],"timing":[{"text":"Certificates and the zoning plan are kept at least until the certificate of the second following similar inspection is available.","evidenceIds":["e6"]},{"text":"Article versions recorded as in force from 1 June 2015.","evidenceIds":["e1","e7"]}],"limitations":["Research packages rq-524b49bd205ec486db0d371458ea444f, rq-11ba9efd1e2caf6fe4afb1700dad08a3, rq-79be8929fe8c0dcc36e3318e1e4949e9 (flemish-vlarem-ii-1995). Assigned passages p-42346bc451cc6d84066dafe1, p-604229024e4224915f19692b, p-8b8d94daf02c3fa770fadd97, p-e34df77c3fc8ae915b09fe24, p-fe7223c8d77071559d2b125a, p-fee501086fc19440841a13c0; context passages p-a732b6a0e8dee6ec7d6c2189.","Source: VLAREM II (Flemish government decree of 1 June 1995), Codex Vlaanderen open data converted to plain text. Force (phase-2 follow-up of 2026-12-09): the Codex Vlaanderen consolidation on 9 December 2026 shows the cited versions of art. 5.16.1.5 and 5.17.3.1.5 (from 1 June 2015) as current, with no later or future version; the Official Gazette amending decrees were not read.","Art. 5.17.3.1.5 §§ 1, 3 and 4 (same wording as art. 5.16.1.5) were read but only § 2 is an assigned passage of this batch; § 4 is cited from art. 5.16.1.5 (context passage p-a732b6a0e8dee6ec7d6c2189). The AREI and the royal decree of 26 March 2003 themselves were not read here.","For Flie: the electrical inspection certificate and zoning plan could be stored as dated documents of the depot with a reminder before the next inspection; Flie must not judge AREI conformity.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-fae62dbf-0ee3-4556-a1cb-a2930af3ecc3

- inputSha256: `5e351f26e1379841a98e0d3ae73c277393b79a96c4eef87bc85626084633e04e`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-0b061f507b0a41faca9eaf0c (cited), flemish-vlarem-ii-1995/p-6d9444f521eefa692a5278f7 (cited), flemish-vlarem-ii-1995/p-45297ed4abecc1046b30513c (context), flemish-vlarem-ii-1995/p-22a96af34aa7779253a26a02 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-fae62dbf-0ee3-4556-a1cb-a2930af3ecc3","kind":"exception","title":"Noise rules and construction works (VLAREM II art. 4.5.1.1, wording from 26 November 2022): unless other provisions apply to certain categories of installations, the noise provisions of sections 4.5.2 to 4.5.5 apply except during the actual building, demolition or road works; the general duty of § 1 to limit noise at the source and its transmission remains","jurisdiction":"BE-VLG","regulatoryIds":["REG-bc1cc87f-bd32-45b6-8923-1029dd054ccc","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6d9444f521eefa692a5278f7","versionStart":"2022-11-26","quote":"§ 2. Tenzij voor bepaalde categorieën van inrichtingen in dit besluit andere bepalingen zijn opgenomen, zijn de bepalingen, vermeld in afdeling 4.5.2, 4.5.3, 4.5.4 en 4.5.5 van dit besluit van toepassing, uitgezonderd tijdens de eigenlijke bouw-, sloop- of wegenwerken."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0b061f507b0a41faca9eaf0c","versionStart":"2022-11-26","quote":"De exploitant treft ter naleving van de bepalingen van dit hoofdstuk, de nodige maatre-gelen om de geluidsproductie aan de bron en de geluidsoverdracht naar de omgeving te beperken."}],"actor":{"text":"Operators of classified installations subject to chapter 4.5 (noise).","evidenceIds":["e1","e2"]},"action":{"text":"Take the necessary measures to limit noise production at the source and noise transmission to the surroundings, in compliance with chapter 4.5.","evidenceIds":["e2"]},"conditions":[{"text":"Sections 4.5.2, 4.5.3, 4.5.4 and 4.5.5 apply unless this decree contains other provisions for certain categories of installations.","evidenceIds":["e1"]}],"exceptions":[{"text":"Sections 4.5.2 to 4.5.5 do not apply during the actual building, demolition or road works ('eigenlijke bouw-, sloop- of wegenwerken').","evidenceIds":["e1"]}],"limitations":["The exception covers only sections 4.5.2-4.5.5 of chapter 4.5; noise from construction sites may be governed by other rules (mobile machinery, municipal police regulations, permit conditions, chapter 6.7 on music) that were not read here.","'Actual' building, demolition or road works is not defined in the passage; whether site installations such as a crusher, a concrete plant or a site transformer fall under it was not verified (art. 6.13.1.4 refers site transformers to section 4.5.5).","Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…), plain text without version IDs; the article heading gives the start date of the archived wording. Whether this wording is still in force on the date of use, and later amendments, were not verified against the Belgian Official Gazette.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; empty arrays do not establish the absence of conditions or exceptions, and applicability to a given company, site or installation (classification in the VLAREM I list, permit conditions) was not checked."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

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

### flemish-vlarem-ii-1995 p-3345515c47d45ce2666b30a7 (context by lk-ed48f3df-2489-4fbc-9cb6-2043bab37615)

```text
ART. 4.4.6.2.5. (vanaf 2019-10-01 tot 2026-12-11)
Jaarlijks en uiterlijk op 14 maart wordt voor de volledige inrichting het rapporteringsdocument, vermeld in hoofdstuk VI van bijlage 4.4.6, over het vorige kalenderjaar ingevuld. Als het meet- en beheersprogramma wordt toegepast per individuele productie-eenheid, wordt het rapporteringsdocument ingevuld per productie-eenheid.
Als conform afdeling 4.1.8 een integraal emissiejaarverslag opgemaakt moet worden, wordt dat document als bijlage bij het milieujaarverslag gevoegd.
Per productie-eenheid wordt een overzichtslijst ter beschikking gehouden van alle apparaten die nog te herstellen zijn, met daarin ten minste de volgende gegevens:
1° de identificatie van het apparaat;
2° de datum van de identificatie van het lek;
3° de geplande hersteltermijn, zijnde één, drie of meer dan drie maanden);
4° de oorzaak dat het apparaat niet hersteld kan worden binnen een termijn van één of drie maanden en de emissie per jaar (in kg/jaar) die daarmee gepaard gaat, als dat van toepassing is.
De video-opnames van alle lekkende apparaten die nog te herstellen zijn, en de controle-opnames na herstelling, worden ter beschikking gehouden van de toezichthouder.
```

### flemish-vlarem-ii-1995 p-4a670db8708e3fb17d08efb8 (cited by lk-ed48f3df-2489-4fbc-9cb6-2043bab37615)

```text
ART. 4.4.7.2.1. (vanaf 2019-10-01)
Stuivende stoffen worden in bijlage 4.4.7.1 in stuifcategorieën ingedeeld op basis van de stuifgevoeligheid van de stof en de mogelijkheid om de verstuiving al dan niet door bevochtiging tegen te gaan. De verschillende stuifcategorieën zijn :
1° SC1 : stuifgevoelig, niet bevochtigbaar;
2° SC2 : stuifgevoelig, wel bevochtigbaar;
3° SC3 : nauwelijks stuifgevoelig;
De minister kan bijlage 4.4.7.1 aanvullen of wijzigen.
Vanaf 1 januari 2014 bepaalt de exploitant zelf de stuifcategorie op basis van de indeling van vergelijkbare stoffen in bijlage 4.4.7.1 wat betreft de stuifgevoeligheid of op basis van een specifiek daarvoor ontwikkelde test als :
1° een stof ingedeeld is in de tabel van bijlage 4.4.7.1, maar de fysicochemische eigenschappen gedurende haar verblijftijd op het bedrijfsterrein voortdurend van die aard zijn dat ze in een andere stuifcategorie thuishoort. De exploitant houdt de stuifcategorie en de motivatie ervan ter beschikking van de toezichthoudende overheid;
2° de stof niet in de tabel van bijlage 4.4.7.1 is ingedeeld.De exploitant legt de stuifcategorie en de motivatie ervan vast en houdt de informatie ter beschikking van de toezichthouder. Bij ontvangst van goederen moet de stuifcategorie en de motivatie ervan vastgelegd zijn voor die goederen op het terrein worden ontvangen. Als bij de ontvangst van de goederen blijkt dat ze tot een andere stuifcategorie behoren dan wat was verwacht, neemt de exploitant onmiddellijk de nodige maatregelen om de stofemissie tot een minimum te beperken.
```

### flemish-vlarem-ii-1995 p-2a81824dcea2fa57d8d5fe02 (context by lk-ed48f3df-2489-4fbc-9cb6-2043bab37615)

```text
ART. 4.4.7.2.4. (vanaf 2019-10-01)
Informatie over onderhoudsbeurten voor de technische installaties, vermeld in artikel 4.4.7.1.1, § 2, wordt bijgehouden en wordt ter inzage gehouden van de toezichthouder.
```

### flemish-vlarem-ii-1995 p-375f99e3241d22a107c49115 (context by lk-f07b7ae9-ea5e-4081-af38-57023baa9704)

```text
ART. 4.1.5.5. (vanaf 2017-02-23)
De exploitant bezorgt op verzoek van de instanties die belast zijn met het uitvoeren van een evaluatie, vermeld in artikel 1.4.4.1, alle gegevens die met toepassing van artikel 1.4.5.1.1, § 1, tweede lid, worden gevraagd.
```

### flemish-vlarem-ii-1995 p-529b6aa4abc469f1e8bb6584 (cited by lk-f07b7ae9-ea5e-4081-af38-57023baa9704)

```text
ART. 4.1.6.1. (vanaf 2017-02-23)
Onverminderd de bepalingen die gelden voor de opslag van gevaarlijke stoffen, gebeurt de tijdelijke opslag van afvalstoffen, in aangepaste verpakkingen en/of afvalcontainers. Deze bepaling is niet van toepassing op inerte afvalstoffen en niet-teerhoudend asfalt. Behoudens afwijkende bepaling in dit besluit of in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, moeten deze afvalstoffen regelmatig uit de inrichting worden afgevoerd voor verwerking overeenkomstig art. 4.1.6.2.. Het afvoeren van de afvalstoffen moet zodanig geschieden dat zich geen afval buiten de inrichting kan verspreiden.
```

### flemish-vlarem-ii-1995 p-dee5b1d0e8aca36fd2252012 (context by lk-f07b7ae9-ea5e-4081-af38-57023baa9704)

```text
ART. 4.1.6.2. (vanaf 2017-02-23)
```

### flemish-vlarem-ii-1995 p-0e9d7bc21b66e92bc2bce96d (context by lk-f07b7ae9-ea5e-4081-af38-57023baa9704)

```text
ART. 3.1.1. (vanaf 2017-02-23)
```

### flemish-vlarem-ii-1995 p-daba1ad11a1c421daa62aa5a (cited by lk-f07b7ae9-ea5e-4081-af38-57023baa9704)

```text
§ 1. De bepalingen van de delen 3, 4 en 5 van dit besluit zijn getroffen ter uitvoering van het decreet van 28 juni 1985 betreffende de milieuvergunning, titel III of titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid. Ze zijn van toepassing alle ingedeelde inrichtingen of activiteiten, vermeld in artikel 5.1.1, 8°, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid.
```

### flemish-vlarem-ii-1995 p-f5d820cbdf247c4823fea65f (context by lk-f07b7ae9-ea5e-4081-af38-57023baa9704)

```text
§ 2. Voor nieuwe inrichtingen gelden ze onmiddellijk. Ze gelden eveneens onmiddellijk voor:
- inrichtingen of onderdelen ervan waarvan de exploitatie niet meer vergund is en waarvoor voor het verstrijken van de vergunningstermijn geen aanvraag tot hervergunning is ingediend of melding is gebeurd,
- inrichtingen of onderdelen ervan waarvan de exploitatie na uitputting van de beroepsmiddelen definitief geweigerd werd.
```

### flemish-vlarem-ii-1995 p-331b2274535fbb4520fc2a3f (context by lk-f765182f-6f7b-4930-b588-161199192f4a)

```text
§ 3. Wanneer gassen gekenmerkt door gevarenpictogram GHS02 volgens de CLP-verordening van een veiligheidsklep naar de openlucht geëvacueerd worden zijn onderstaande regels op de uitmonding van toepassing :
1° indien er zich binnen een straal van 5 m van de uitmonding een ventilatie- en/of luchttoevoeropening bevindt van een gebouw of een ruimte waarin zich gas kan ophopen, dan moet de evacuatieleiding uitmonden op een hoogte van ten minste 3 m boven het maaiveld, en ten minste 1 m hoger zijn dan dit gebouw;
2° de uitmonding gebeurt op een veilige plaats, ten minste 1 m verwijderd van ontstekingsbronnen (waaronder niet-explosieveilig elektrisch materieel);
3° de uitmonding moet ten minste 1 m zijn verwijderd van het verharde gedeelte van een voor publiek vrij toegankelijk terrein;
4° de uitmonding moet zich bevinden op een voldoende verluchte plaats waar geen gasophoping kan plaatsvinden.
Een andere configuratie, die volgens een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen minstens even veilig is voor de omgeving, gelet op de aard van het gas en de omgeving, is eveneens toegestaan.
```

### flemish-vlarem-ii-1995 p-42346bc451cc6d84066dafe1 (cited by lk-f765182f-6f7b-4930-b588-161199192f4a)

```text
ART. 5.16.1.5. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-8b8d94daf02c3fa770fadd97 (cited by lk-f765182f-6f7b-4930-b588-161199192f4a)

```text
§ 1. De elektrische installaties, toestellen en verlichtingstoestellen moeten beantwoorden aan de voorschriften van de Codex voor het Welzijn op het Werk en van het AREI (Algemeen Reglement op de Elektrische Installaties), in het bijzonder de artikelen die handelen over ruimten waarin een ontplofbare atmosfeer kan ontstaan.
```

### flemish-vlarem-ii-1995 p-fe7223c8d77071559d2b125a (cited by lk-f765182f-6f7b-4930-b588-161199192f4a)

```text
§2. De installatie moet beantwoorden aan de voorschriften vermeld in het koninklijk besluit van 26 maart 2003 betreffende het welzijn van de werknemers die door explosieve atmosferen gevaar kunnen lopen.
```

### flemish-vlarem-ii-1995 p-604229024e4224915f19692b (cited by lk-f765182f-6f7b-4930-b588-161199192f4a)

```text
§ 3. Bij installaties met gassen gekenmerkt door gevarenpictogram GHS02 volgens de CLP-verordening moeten de reservoirs, de metalen steunen, de verschillende met flenzen verbonden gedeelten van buisleidingen en alle metalen onderdelen zich voortdurend onder hetzelfde elektrische potentiaal bevinden. Daartoe zijn deze verschillende elementen met elkaar verbonden door een systeem van doelmatige geleiders. Andere systemen die een gelijkwaardige beveiliging bieden, kunnen toegelaten worden door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen.
```

### flemish-vlarem-ii-1995 p-a732b6a0e8dee6ec7d6c2189 (cited by lk-f765182f-6f7b-4930-b588-161199192f4a)

```text
§ 4. De exploitant houdt elk keuringsattest van de elektrische installatie en, indien van toepassing, het zoneringsplan ter inzage van de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen en van de toezichthouder en dit ten minste tot het attest van het tweede navolgende gelijkaardige onderzoek beschikbaar is.
```

### flemish-vlarem-ii-1995 p-8a9c05863872fd03c8cd9894 (context by lk-f765182f-6f7b-4930-b588-161199192f4a)

```text
ART. 5.16.1.6. (vanaf 2014-10-04)
```

### flemish-vlarem-ii-1995 p-98f4cfe41fe103718b5d4037 (context by lk-f765182f-6f7b-4930-b588-161199192f4a)

```text
§3. Als gassen gekenmerkt door gevarenpictogram GHS02 (groep 1) van een veiligheidsklep naar de openlucht geëvacueerd worden, zijn onderstaande regels op de uitmonding van toepassing:
1° als er zich binnen een straal van 5 m van de uitmonding een ventilatie- of luchttoevoeropening bevindt van een gebouw of een ruimte waarin zich gas kan ophopen, dan moet de evacuatieleiding uitmonden op een hoogte van ten minste 3 m boven het maaiveld, en ten minste 1 m hoger zijn dan dit gebouw;
2° de uitmonding gebeurt op een veilige plaats, ten minste 1 m verwijderd van ontstekingsbronnen (waaronder niet-explosieveilig elektrisch materieel);
3° de uitmonding is ten minste 1 m verwijderd van het verharde gedeelte van een voor publiek vrij toegankelijk terrein;
4° de uitmonding bevindt zich op een voldoende verluchte plaats waar geen gasophoping kan plaatsvinden.
Een andere configuratie, die volgens een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen minstens even veilig is voor de omgeving, gelet op de aard van het gas en de omgeving, is eveneens toegestaan.
```

### flemish-vlarem-ii-1995 p-e34df77c3fc8ae915b09fe24 (cited by lk-f765182f-6f7b-4930-b588-161199192f4a)

```text
ART. 5.17.3.1.5. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-ddf0de2f9790279597933031 (context by lk-f765182f-6f7b-4930-b588-161199192f4a)

```text
§1. De elektrische installaties, toestellen en verlichtingstoestellen beantwoorden aan de voorschriften van de Codex voor het Welzijn op het Werk en van het Algemeen Reglement op de Elektrische Installaties, in het bijzonder de artikelen die handelen over ruimten waarin een ontplofbare atmosfeer kan ontstaan.<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-fee501086fc19440841a13c0 (cited by lk-f765182f-6f7b-4930-b588-161199192f4a)

```text
§2. De installatie moet beantwoorden aan de voorschriften vermeld in het koninklijk besluit van 26 maart 2003 betreffende het welzijn van de werknemers die door explosieve atmosferen gevaar kunnen lopen.
```

### flemish-vlarem-ii-1995 p-b0f51fcce82edca127be4d14 (context by lk-f765182f-6f7b-4930-b588-161199192f4a)

```text
§3. Bij installaties met gassen gekenmerkt door gevarenpictogram GHS02 (groep 1) bevinden de reservoirs, de metalen steunen, de verschillende met flenzen verbonden gedeelten van buisleidingen en alle metalen onderdelen zich voortdurend onder hetzelfde elektrische potentiaal. Daartoe zijn deze verschillende elementen met elkaar verbonden door een systeem van doelmatige geleiders. Andere systemen die een gelijkwaardige beveiliging bieden, kunnen toegelaten worden door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen.
```

### flemish-vlarem-ii-1995 p-0b061f507b0a41faca9eaf0c (cited by lk-fae62dbf-0ee3-4556-a1cb-a2930af3ecc3)

```text
§ 1. De exploitant treft ter naleving van de bepalingen van dit hoofdstuk, de nodige maatre-gelen om de geluidsproductie aan de bron en de geluidsoverdracht naar de omgeving te beperken. Naargelang van de omstandigheden en op basis van de technologisch verantwoorde mogelijkheden volgens de beste beschikbare tech-nieken wordt hierbij gebruikgemaakt van een oordeelkundige (her)schikking van de geluidsbronnen, geluidsarme installaties en toestellen, geluidsisolatie en/of -absorptie en/of -afscherming.
```

### flemish-vlarem-ii-1995 p-6d9444f521eefa692a5278f7 (cited by lk-fae62dbf-0ee3-4556-a1cb-a2930af3ecc3)

```text
§ 2. Tenzij voor bepaalde categorieën van inrichtingen in dit besluit andere bepalingen zijn opgenomen, zijn de bepalingen, vermeld in afdeling 4.5.2, 4.5.3, 4.5.4 en 4.5.5 van dit besluit van toepassing, uitgezonderd tijdens de eigenlijke bouw-, sloop- of wegenwerken.
```

### flemish-vlarem-ii-1995 p-45297ed4abecc1046b30513c (context by lk-fae62dbf-0ee3-4556-a1cb-a2930af3ecc3)

```text
ART 4.5.7.0.1. (vanaf 2022-11-26)
Deze afdeling is van toepassing op de laad- en losverrichtingen met vrachtwagens bij inrichtingen die cumulatief aan de volgende voorwaarden voldoen :
1° de inrichting valt onder categorie 47.11 van het referentiekader voor de productie en de verspreiding van statistieken met betrekking tot economische activiteiten in Europa (NACE 2008). Deze categorie wordt omschreven als detailhandel in niet-gespecialiseerde winkels waarbij voedings- en genotsmiddelen overheersen;
2° de inrichting omvat een activiteit als vermeld in rubriek 16.3.2 van de indelingslijst;
3° de inrichting is uitgerust met een bedrijfseigen laad- en losplaats. Een bedrijfseigen laad- en losplaats is een specifieke plaats binnen de perceelsgrenzen van de inrichting die ingericht is voor het laden en lossen van goederen.
```

### flemish-vlarem-ii-1995 p-22a96af34aa7779253a26a02 (context by lk-fae62dbf-0ee3-4556-a1cb-a2930af3ecc3)

```text
ART. 4.5.1.1. (vanaf 2022-11-26)
```

