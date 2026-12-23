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
  "seconds": 9.0,
  "detail": "run by the remote factory executor at e797f830145cbf0047a23efa5aa0676b8704740a"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 3.7,
  "detail": "run by the remote factory executor at e797f830145cbf0047a23efa5aa0676b8704740a"
 }
]
```

## lk-0ae9b6ff-3720-4935-afc6-59c61b06b9fd

- inputSha256: `7c6d3c6b91f764f95da9d7c20f5d9500cc3455f8df8d95e9e7eca552d172710b`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-c6a377a23b99b2fcc7d1a9f0 (context), flemish-vlarem-ii-1995/p-e791fc1461d7638bbbc49cf2 (cited), flemish-vlarem-ii-1995/p-a04747077dacd459c98c6ed1 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-0ae9b6ff-3720-4935-afc6-59c61b06b9fd","kind":"obligation","title":"VLAREM II art. 5.16.4.4.10 § 1 (buried LPG tanks and underground pipes at motor-fuel refuelling stations): installed, coated and cathodically protected per a code of good practice; 5 m minimum horizontal distance from openings of dwellings and of work rooms not under the open-fire ban, public roads, neighbouring property and sewers; coating checked by a recognised environmental expert after placing and before covering with a 50 cm layer of inert, non-combustible sieved material; cathodic protection checked at least yearly; a wire-mesh fence at least 2 m high at least 1 m from the tank with no vehicles inside; the tank is removed or made gas-free (e.g. filled with sand) when finally taken out of service","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e791fc1461d7638bbbc49cf2","versionStart":"2019-10-01","quote":"Met behoud van de toepassing van subafdeling 5.17.3.3 beantwoorden de ingegraven houders of ondergrondse leidingen die vloeibaar gemaakte petroleumgassen bevatten en aangewend worden in bevoorradingsstations voor motorbrandstof aan de volgende voorwaarden:"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e791fc1461d7638bbbc49cf2","versionStart":"2019-10-01","quote":"2° de minimumafstand in horizontale projectie gemeten, die de houders, de kranen, de kleppen, de pompen en de vulopeningen van die houders moet scheiden van elke opening van een woonlokaal, van elke opening van een werklokaal dat niet onderworpen is aan het open vuurverbod, van elke openbare weg, van elke naburige eigendom en van riolen, bedraagt 5 m;"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e791fc1461d7638bbbc49cf2","versionStart":"2019-10-01","quote":"in elk geval dient de houder voor­zien van een bekle­ding en van een kathodische bescher­ming;"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e791fc1461d7638bbbc49cf2","versionStart":"2019-10-01","quote":"5° de houder wordt verankerd in een onvervormbare funde­ring aange­bracht op de bodem van de uitgra­ving; nadat de houder in de uitgraving is ge­plaatst en alvo­rens hij wordt bedekt gaat een erkend milieudes­kundige na of de bekle­ding van de houder nog in goede staat verkeert en de diëlek­tri­sche weer­stand tenminste gelijk is aan deze die door de bevoegde deskundige goedge­keurd is; indien dit niet het geval is, wordt de oor­zaak opgespoord en verholpen, waar­na de diëlektrische weer­stand opnieuw gemeten wordt; de houder wordt bedekt met een 50 cm dikke laag inerte en onbrandbare ge­zeefde materia­len;"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e791fc1461d7638bbbc49cf2","versionStart":"2019-10-01","quote":"8° de erkende milieudeskundige gaat tenminste een­maal per jaar na of de kathodische bescher­ming nog aan de in sub 4° gestel­de eisen vol­doet;"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e791fc1461d7638bbbc49cf2","versionStart":"2019-10-01","quote":"10° op tenminste 1 m afstand van de houder wordt een hekwerk uit metaal­draad­vlecht­werk met een mini­mum­hoogte van 2 m aange­bracht; het is verbo­den binnen deze omhei­ning motorvoer­tuigen binnen te laten;"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e791fc1461d7638bbbc49cf2","versionStart":"2019-10-01","quote":"11° de exploitant is verplicht de houder te verwijde­ren, wanneer deze definitief buiten dienst gesteld wordt of de nodige maatregelen te nemen om te voorkomen dat gas in de houder aanwezig blijft, bijvoor­beeld door de houder op te vullen met zand."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e791fc1461d7638bbbc49cf2","versionStart":"2019-10-01","quote":"1° de installatie, de bekleding, de kathodische be­scher­ming en de uitrus­ting van ingegraven houders worden uitgevoerd vol­gens een code van goede prak­tijk;"}],"actor":{"text":"Operator of a motor-fuel refuelling station with buried LPG tanks or underground LPG pipes (and, in practice, whoever installs or removes them).","evidenceIds":["e1","e7"]},"action":{"text":"Install buried tanks and underground pipes with coating and cathodic protection, keep the minimum distances, have the coating checked before covering and the protection checked yearly, fence the tank, and remove the tank or prevent gas remaining in it when it is finally taken out of service.","evidenceIds":["e2","e3","e4","e5","e6","e7","e8"]},"conditions":[{"text":"Applies without prejudice to subsection 5.17.3.3.","evidenceIds":["e1"]}],"exceptions":[{"text":"Other anchoring methods giving an equivalent guarantee are allowed.","evidenceIds":["e4"]}],"timing":[{"text":"Coating check after the tank is placed in the excavation and before it is covered.","evidenceIds":["e4"]},{"text":"Cathodic protection checked at least once a year.","evidenceIds":["e5"]},{"text":"Removal or gas-freeing when the tank is definitively taken out of service.","evidenceIds":["e7"]}],"quantities":[{"text":"5 m minimum horizontal distance.","evidenceIds":["e2"]},{"text":"50 cm cover of inert, non-combustible sieved material.","evidenceIds":["e4"]},{"text":"Fence at least 2 m high, at least 1 m from the tank.","evidenceIds":["e6"]}],"limitations":["Archived VLAREM II consolidation (Codex Vlaanderen open data) as plain text; the article header shows '(vanaf 2019-10-01)' but the archive records no effective dates and holds several historical versions. Force on 9 December 2026, later amendments and the authentic Belgian Official Gazette text were not verified.","Points 3°, 4°, 6°, 7° and 9° (soil survey for the corrosion advice, dielectric resistance of at least 3 kV/mm, polarisation potential of -850 mV or -950 mV, electrical insulation, approval certificate contents) were read but are only summarised here; read the full passage. Subsection 5.17.3.3 (outside this batch) was not checked.","The passage does not say whether a contractor removing or filling a decommissioned tank needs other permits, soil investigations or waste handling; those questions were not researched.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; it does not establish that a company's installation is classified, which class or rubric applies, or that it complies. Empty arrays do not establish the absence of conditions or exceptions."]}
```

## lk-0d239501-5d3b-41e2-be46-0388dfc76d6c

- inputSha256: `55ce0e64231e309d641376c9c160946518bbfc20711c32b699f6d52f5b953e78`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-76ada976dabee51405961405 (context), flemish-vlarem-ii-1995/p-b9df34378171a26e81b9b36d (cited), flemish-vlarem-ii-1995/p-d2c6233d5f77b873cd28916e (context), flemish-vlarem-ii-1995/p-3345515c47d45ce2666b30a7 (context), flemish-vlarem-ii-1995/p-4a670db8708e3fb17d08efb8 (cited), flemish-vlarem-ii-1995/p-2a81824dcea2fa57d8d5fe02 (context), flemish-vlarem-ii-1995/p-d022b594267c49b159220165 (context), flemish-vlarem-ii-1995/p-87fd1d1174fb9dab07442b57 (cited), flemish-vlarem-ii-1995/p-63fd265cf3468851b75d0c71 (context), flemish-vlarem-ii-1995/p-31eb648680af7e78a60457e3 (context), flemish-vlarem-ii-1995/p-fd355f6b8c5aa3b9e6eca6b0 (cited), flemish-vlarem-ii-1995/p-dfa05101451144b877e58355 (cited), flemish-vlarem-ii-1995/p-ac549ce3116ebb21404893c2 (context), flemish-vlarem-ii-1995/p-b02719ff4d4c63be4aa3f3ed (context), flemish-vlarem-ii-1995/p-bba69c450484a67ccd845958 (cited), flemish-vlarem-ii-1995/p-b95b106c96f5ee35348b7ce6 (cited), flemish-vlarem-ii-1995/p-9a380d236452f66cc3cf9e09 (context), flemish-vlarem-ii-1995/p-d088c7e86d113785730a343c (cited), flemish-vlarem-ii-1995/p-aae6ff484820d53a326d2261 (cited), flemish-vlarem-ii-1995/p-47a5a6205711e214ab9e730b (context), flemish-vlarem-ii-1995/p-7449c19f7a1e012d8e492100 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-0d239501-5d3b-41e2-be46-0388dfc76d6c","kind":"threshold","title":"Flemish VLAREM II art. 4.4.7.2.2bis (non-channelled dust emissions): silos for dusty substances of dust category SC1 (dust-sensitive, not wettable) or SC2 (dust-sensitive, wettable) are fitted with a dust removal installation, with a dust emission limit value of 10 mg/Nm³; for installations permitted before 1 July 2014 this applies from 1 July 2017","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b9df34378171a26e81b9b36d","versionStart":"2014-10-02","quote":"Silo's voor de opslag van stuivende stoffen van stuifcategorie SC1 en SC2 worden uitgerust met een stofverwijderingsinstallatie."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b9df34378171a26e81b9b36d","versionStart":"2014-10-02","quote":"Voor installaties vergund voor 1 juli 2014, geldt deze bepaling vanaf 1 juli 2017."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4a670db8708e3fb17d08efb8","versionStart":"2019-10-01","quote":"1° SC1 : stuifgevoelig, niet bevochtigbaar;\n2° SC2 : stuifgevoelig, wel bevochtigbaar;"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b9df34378171a26e81b9b36d","versionStart":"2014-10-02","quote":"ART. 4.4.7.2.2bis. (vanaf 2014-10-02)"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-87fd1d1174fb9dab07442b57","versionStart":"2013-04-19","quote":"§ 1. De exploitant neemt maatregelen om de stofemissies die afkomstig zijn van de opslag van stuivende stoffen en van installaties waarbij stuivende stoffen worden getransporteerd of behandeld, zo laag mogelijk te houden."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b9df34378171a26e81b9b36d","versionStart":"2014-10-02","quote":"Er geldt een emissiegrenswaarde voor stof van 10 mg/Nm"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-fd355f6b8c5aa3b9e6eca6b0","versionStart":"2019-10-01","quote":"Bijlage 4.4.7.1. - Indeling stuifgevoelige stoffen in stuifgevoeligheidscategorieën als vermeld in artikel 4.4.7.2.1"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-dfa05101451144b877e58355","versionStart":"2019-10-01","quote":"Cement | vochtgehalte 0,3 % | SC1 | 5)"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-bba69c450484a67ccd845958","versionStart":"2019-10-01","quote":"Gips | | SC1"},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d088c7e86d113785730a343c","versionStart":"2019-10-01","quote":"Vliegas | vochtgehalte < 1 % | SC2 | 4) 5)"},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-aae6ff484820d53a326d2261","versionStart":"2019-10-01","quote":"| grof zand (waaronder beton-, metsel- en filterzand voor de betonmortel en betonproductenindustrie) | SC2"},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b95b106c96f5ee35348b7ce6","versionStart":"2019-10-01","quote":"Grof toeslagmateriaal voor de betonmortel en betonproductenindustrie (waaronder grind, lytag, kalksteen, lava, granulaat) | | SC3"}],"actor":{"text":"The operator of a classified installation with silos storing SC1 or SC2 dusty substances.","evidenceIds":["e1","e5","e4"]},"action":{"text":"Fits the silos with a dust removal installation meeting the dust emission limit value.","evidenceIds":["e1"]},"conditions":[{"text":"Applies to silos storing dusty substances of dust category SC1 or SC2.","evidenceIds":["e1","e3"]},{"text":"Annex 4.4.7.1 (version from 1 October 2019) places cement (moisture 0.3 %) and gypsum in SC1 and fly ash (moisture < 1 %) and coarse sand for concrete, masonry and filter use in SC2, so silos of these products fall under the rule; coarse aggregate for concrete (gravel, limestone, granulate) is SC3 and does not.","evidenceIds":["e7","e8","e9","e10","e11","e12"]}],"timing":[{"text":"For installations permitted before 1 July 2014, the rule applies from 1 July 2017.","evidenceIds":["e2"]}],"quantities":[{"text":"Dust emission limit value 10 mg/Nm³ (the source shows 'mg/Nm®'; the quote stops before that character; see the limitations).","evidenceIds":["e6"]}],"limitations":["Research package rq-294c1b34fbdcf3b344f145678c4f00bc (flemish-vlarem-ii-1995). Assigned passage p-b9df34378171a26e81b9b36d; context passages p-4a670db8708e3fb17d08efb8 (art. 4.4.7.2.1, version from 1 October 2019, dust categories) and p-87fd1d1174fb9dab07442b57 (art. 4.4.7.1.1 § 1).","Source: VLAREM II (Flemish government decree of 1 June 1995, numac 1995035883), Codex Vlaanderen open-data copy converted to plain text; the passages carry no version ID. Force check (phase-2 follow-up of 9 December 2026): Codex Vlaanderen's consolidation of 9 December 2026 shows art. 4.4.7.1.1 (version from 19 April 2013), art. 4.4.7.2.1 (version from 1 October 2019) and art. 4.4.7.2.2bis (version from 2 October 2014) as the current versions, with no later or announced future version. Annex 4.4.7.1 is cited in its version from 1 October 2019, also current on that date. A consolidation is not the Official Gazette: the Gazette texts of the amending decrees were not read.","Unit (phase-2 follow-up): the character after 'mg/Nm' is U+00AE ('®') in Codex Vlaanderen itself, both in the consolidated article (WetgevingArtikelVersie 1250473, read on 9 December 2026) and in Codex's copy of the inserting provision (art. 4.1.2.4 of the Flemish government decree of 16 May 2014, 'titel III van het VLAREM', Belgian Official Gazette 22 September 2014, p. 74170, numac 2014035934); it is not an error of Flie's conversion. The Gazette original could not be read (the Gazette site answered with a bot challenge). VLAREM II writes every comparable limit as 'mg/Nm³' or 'mg/Nm3' and the same character appears once more, in an NOx limit, so 'mg/Nm³' is the evident reading, but it stays unconfirmed against the Gazette; the quote stops before the character. Section 4.4.7 applies to classified installations; whether a mobile cement silo on a construction site is part of a classified installation was not verified (art. 5.30.0.1 § 2 excludes concrete and mortar mixers and works-linked mineral treatment from chapter 5.30, and rubric 30.3 classifies mortar and concrete plants by installed power, see lk-3fb1fca0-c83b-4973-b17f-a0b3e3e941bf).","The scope rule for the special dust provisions (art. 4.4.7.2.3) is proposed in a concurrent batch (lk-5123126d-fcac-4e8b-bc2e-dffc8ee28213); it names arts. 4.4.7.2.4 to 4.4.7.2.9, so whether it also limits art. 4.4.7.2.2bis was not established.","For Flie: no measurement belongs in Flie; a company that runs a classified depot with silos could record the permit condition as its own data.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-10a9832a-5e8e-4a71-9496-e9da61b37b3a

- inputSha256: `d8cba0d339a0259ec67a0a73d8ba36e556598ebaa754ecd1ff93395cd7eb1d67`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-e2c17a683d18253824b0bf2e (context), flemish-vlarem-ii-1995/p-e0e10f44d8d991926264bdb4 (cited), flemish-vlarem-ii-1995/p-b9ec46674464ef73449fedb3 (cited), flemish-vlarem-ii-1995/p-2d5ecdb1b1193f4e9643fb90 (cited), flemish-vlarem-ii-1995/p-1a4c4b4a236960aa177e98a8 (context), flemish-vlarem-ii-1995/p-1e592a5d08a38b4a0855c069 (context), flemish-vlarem-ii-1995/p-c26d8e280186c83daef79937 (cited), flemish-vlarem-ii-1995/p-345a438ed7400b87dc66780e (context)

```json
{"schemaVersion":"1.1.0","id":"lk-10a9832a-5e8e-4a71-9496-e9da61b37b3a","kind":"prohibition","title":"VLAREM II art. 4.2.1.3 §§ 1-3: for classified installations, discharging industrial wastewater into artificial rainwater drains or the rainwater part of a separated sewer is prohibited unless expressly permitted under special permit conditions; discharging class 1 or 2 cooling water into public sewers is prohibited except into the rainwater part of a separated sewer; and discharging domestic wastewater into ordinary surface water or a rainwater drain is prohibited where the public road has a public sewer, unless the permit expressly says otherwise and the outlying-area discharge conditions are met","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e0e10f44d8d991926264bdb4","versionStart":"2019-10-01","quote":"§ 1. De lozing van bedrijfsafvalwater in de kunstmatige afvoerwegen voor hemelwater of in het gedeelte van een gescheiden riolering voor de afvoer van hemelwater is verboden, behalve - mits uitdrukkelijke vergunning - indien het bedrijfsafvalwater betreft dat voldoet aan de bijzondere voorwaarden zoals bepaald in de vergunning."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b9ec46674464ef73449fedb3","versionStart":"2019-10-01","quote":"§ 2. De lozing van koelwater, ingedeeld in klasse 1 of 2, is verboden in openbare riolering en collectoren, behalve in het gedeelte van een gescheiden riolering, bestemd voor de afvoer van hemelwater."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2d5ecdb1b1193f4e9643fb90","versionStart":"2019-10-01","quote":"§ 3. De lozing van huishoudelijk afvalwater in de gewone oppervlaktewateren of in een kunstmatige afvoerweg voor hemelwater is verboden, wanneer de openbare weg van openbare riolering is voorzien, tenzij dat uitdrukkelijk anders is vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit en op voorwaarde dat de lozingsvoorwaarden voor lozingen in het individueel te optimaliseren buitengebied, vermeld in subafdeling 4.2.8.1, worden nageleefd."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c26d8e280186c83daef79937","versionStart":"2025-04-08","quote":"De bepalingen van dit hoofd­stuk zijn van toe­passing op de lozing van:\n- bedrijfsafvalwater, bemalingswater en koelwater als vermeld in rubriek 3.4, 3.5, 3.7 en 3.8;\n- afvalwater, afkomstig van afvalwaterzuive­rings-in­stal­laties zoals bedoeld in rubriek 3.6.,\n- huishoudelijk afvalwater zoals bedoeld in de ru­briek 3.2."}],"actor":{"text":"Operator of a classified installation or activity that discharges wastewater.","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"Do not discharge industrial wastewater into rainwater drains or the rainwater part of a separated sewer, class 1 or 2 cooling water into public sewers, or domestic wastewater into surface water or a rainwater drain where the road has a public sewer.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Chapter 4.2 applies to the discharge of industrial wastewater, dewatering water and cooling water of rubrics 3.4, 3.5, 3.7 and 3.8, of wastewater from the treatment plants of rubric 3.6 and of domestic wastewater of rubric 3.2.","evidenceIds":["e4"]}],"exceptions":[{"text":"Industrial wastewater meeting special conditions set in an express permit.","evidenceIds":["e1"]},{"text":"Cooling water into the rainwater part of a separated sewer.","evidenceIds":["e2"]},{"text":"Domestic wastewater where the environmental permit expressly provides otherwise and the conditions for discharges in individually optimised outlying areas (subsection 4.2.8.1) are met.","evidenceIds":["e3"]}],"limitations":["Part 4 of VLAREM II applies to classified installations; part 6 contains separate rules for non-classified buildings (already proposed as lk-7016b71a-2f4a-42a2-af92-000000000034 and lk-7016b71a-2f4a-42a2-af92-000000000035), and under art. 4.2.1.1 part 6 also holds the conditions for domestic wastewater from dwellings and for other domestic wastewater up to 600 m3 per year. Art. 4.2.1.1 (version from 8 April 2025) names dewatering water (bemalingswater) next to industrial wastewater as a separate kind of discharge, and § 1 of art. 4.2.1.3 names only industrial wastewater; the passages read do not say that § 1 also covers site dewatering water. See the existing proposition on art. 6.2.1.2 for uncontaminated dewatering water.","Archived VLAREM II consolidation (Codex Vlaanderen open data) only; passages carry no version ID. The quoted article versions are marked as applying from the date in their heading with no recorded end in the archived table of contents, but force on 9 December 2026, later amendments (several VLAREM II provisions change from 11 December 2026) and the authentic Belgian Official Gazette text were not verified.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish absence of conditions. No executable rule and no legal advice."]}
```

## lk-1129938a-9706-4715-98d3-de5154ae4b72

- inputSha256: `38a6f75955d555b1d56f382677800c30defaa2008e5a60c34c49820e28c3d903`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-a4c71208efb69baa6507bc67 (context), flemish-vlarem-ii-1995/p-cd3534fa18b591974dfbb630 (cited), flemish-vlarem-ii-1995/p-7e1ca4313060913858131773 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-1129938a-9706-4715-98d3-de5154ae4b72","kind":"threshold","title":"VLAREM II annex 1, rubric 29.5.4 (version from 3 November 2026): installations for blasting metals or metal objects, or blasting with sand or other products, are classified by installed motive power (class 3 from 5 kW, class 2 above 200 kW in an industrial area or above 100 kW elsewhere, class 1 above 1,000 kW in an industrial area or above 500 kW elsewhere); blasting of a building or another fixed structure is excluded from the rubric","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-cd3534fa18b591974dfbb630","versionStart":"2026-11-03","quote":"29.5.4. | inrichtingen voor het stralen van metalen of voorwerpen uit metaal of stralen met zand of andere producten (uitgezonderd het stralen van een gebouw of een andere vaste constructie) met een geïnstalleerde totale drijfkracht van:"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-cd3534fa18b591974dfbb630","versionStart":"2026-11-03","quote":"1° | a) | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | 3 | | | | O\nb) | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3 | | | | O"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-cd3534fa18b591974dfbb630","versionStart":"2026-11-03","quote":"2° | a) | meer dan 200 kW tot en met 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 2 | T | | | A\nb) | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 2 | T | | | A"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-cd3534fa18b591974dfbb630","versionStart":"2026-11-03","quote":"3° | a) | meer dan 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 1 | T | B | M2 | B\nb) | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 1 | T | B | M2 | B"}],"actor":{"text":"The operator of a blasting installation (for example a contractor's own blasting workshop).","evidenceIds":["e1"]},"action":{"text":"The blasting installation is classified in class 3, 2 or 1 of rubric 29.5.4 according to its total installed motive power and whether it lies wholly in an industrial area.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"The rubric covers installations for blasting metals or metal objects, or blasting with sand or other products, classified by total installed motive power and by location in or outside an industrial area.","evidenceIds":["e1"]}],"exceptions":[{"text":"Blasting of a building or another fixed structure is excluded from rubric 29.5.4, so façade or structure blasting on site is not classified under this rubric (other rubrics or rules may still apply).","evidenceIds":["e1"]}],"quantities":[{"text":"Class 3: 5 kW to 200 kW in an industrial area, 5 kW to 100 kW wholly or partly outside one.","evidenceIds":["e2"]},{"text":"Class 2: more than 200 kW to 1,000 kW in an industrial area, more than 100 kW to 500 kW elsewhere.","evidenceIds":["e3"]},{"text":"Class 1: more than 1,000 kW in an industrial area, more than 500 kW elsewhere.","evidenceIds":["e4"]}],"limitations":["Source: plain-text Codex Vlaanderen consolidation of VLAREM II archived with SHA-256 1acee144…dedbe744c. The classification list (annex 1, formerly VLAREM I) is embedded in this text and its rows are mechanically labelled 'Art. 5.59.1.2 §3' by the extraction; the label is wrong and the passage is annex 1 text, not art. 5.59.1.2.","Rubric 29.5.4 is shown in the annex 1 version headed 'Rubriek 21 tot 29.5.10. (vanaf 2026-11-03)'; whether it is still in force on 9 December 2026 was not verified. The rows for 3° b) of rubric 29.5.3 and 29.5.4 have identical wording, so the class-1 row quoted here also occurs at the start of the passage for rubric 29.5.3.","Only the description and the class (1, 2 or 3) are read from each row; what each class requires (notification or environmental permit) follows from the Decree on the environmental permit, not read here, and the further columns (codes such as W, T, N, M, A, B, O) were not interpreted.","Not established here: whether façade blasting on site is covered by other rules (noise, dust, asbestos, waste, the Codex on well-being at work); the exclusion only takes it out of this rubric.","Whether a given site activity is classified, in which class, and who is the operator (contractor, specialised subcontractor or client) depends on the facts and on the permit or notification; Flie must not decide classification.","Research proposition only (PROPOSED, review null): not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-1552a91d-9974-4626-a675-616905e223b6

- inputSha256: `e194487ddb9bbd2816870f63b2caa7dedbc5a12bae65b5b281472b398ee973c3`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-0757740560e4a7619726e12c (context), flemish-vlarem-ii-1995/p-c80de41d10af3293dd2dcbae (cited), flemish-vlarem-ii-1995/p-4aeaca627ce4744b4b4277bc (cited), flemish-vlarem-ii-1995/p-da569a922f88b1773fe8e3f6 (context), flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03/p-a9bf651e42ad60929745d4da (context), flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03/p-c91c23bcbc4e1b8c95d727cb (cited), flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03/p-f6349bf9bb4aa7fb25ab0519 (cited), flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03/p-c9055f4e3e0f69fb42ba29a5 (context), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-432deb3289d9f7977a22b3e8 (context), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-7b65af48da4eb66b8d6bf2f2 (cited), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-ee0fe76b5c0553a5cfea86c9 (context), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-1da3ef29fe149a95025b832b (context), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-628a88590184136c92f453f6 (cited), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-eebc543041c06a7aaa448dce (cited), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-979e99f35465cf5f126c90a1 (cited), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-3fa0e166a226a0e54c523dab (context)

```json
{"schemaVersion":"1.1.0","id":"lk-1552a91d-9974-4626-a675-616905e223b6","kind":"obligation","title":"Flemish VLAREM II arts. 5.6.1.1.12-5.6.1.1.13 (storage of flammable liquids, rubric 6.4): the operator holds certificates for the construction proofs, inspections and tests prescribed by the section, stating the codes of good practice used, the checks made and the relevant findings, and keeps them available to the supervisor; tanks are transported, placed and connected according to the applicable Belgian or European standards","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c80de41d10af3293dd2dcbae","versionStart":"2015-06-01","quote":"De exploitant beschikt aangaande de bouwbewijzen, keuringen en beproevingen die door deze afdeling zijn voorgeschreven, over attesten waarin de gebruikte codes van goede praktijk, de uitgevoerde controles en de relevante vaststellingen duidelijk vermeld zijn."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c80de41d10af3293dd2dcbae","versionStart":"2015-06-01","quote":"Hij houdt de vermelde attesten steeds ter beschikking van de toezichthouder."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4aeaca627ce4744b4b4277bc","versionStart":"2015-06-01","quote":"Met behoud van de toepassing van dit hoofdstuk, gebeurt het transport, de plaatsing en de aansluiting van houders volgens de geldende Belgische of Europese normen."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c80de41d10af3293dd2dcbae","versionStart":"2015-06-01","quote":"ART. 5.6.1.1.12. (vanaf 2015-06-01)"},{"id":"e5","sourceId":"flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03","passageId":"p-c91c23bcbc4e1b8c95d727cb","versionId":"1553163","versionStart":"2026-11-03","quote":"6.4. | opslagplaatsen voor brandbare vloeistoffen met een totale opslagcapaciteit van:\n| 1° | | 200 l tot en met 50.000 l uitgezonderd de gezamenlijke opslag van minder dan 5 ton gasolie, diesel, lichte stookolie en gelijkaardige brandstoffen bij de woonfunctie van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt | | | | | 3\n| 2° | | meer dan 50.000 l tot en met 5.000.000 l | | | | | 2 | | | | A*"},{"id":"e6","sourceId":"flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03","passageId":"p-f6349bf9bb4aa7fb25ab0519","versionId":"1553163","versionStart":"2026-11-03","quote":"| 3° | | meer dan 5.000.000 l | | | | | 1 | | B | M2 | B*"},{"id":"e7","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-12","passageId":"p-7b65af48da4eb66b8d6bf2f2","versionId":"1533300","versionStart":"2026-12-12","quote":"1° brandbare vloeistoffen : de vloeistoffen die op basis van de etikettering niet gekenmerkt zijn door een gevarenpictogram volgens de CLP-verordening met een vlampunt hoger dan 60 ° C tot maximaal 250 ° C, of de vloeibare brandstoffen die op basis van de etikettering niet gekenmerkt zijn door gevarenpictogram GHS02 volgens de CLP-verordening met een vlampunt hoger dan 60 ° C tot maximaal 250 ° C;"},{"id":"e8","sourceId":"flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03","passageId":"p-628a88590184136c92f453f6","versionId":"1553166","versionStart":"2026-11-03","quote":"Voor de subrubricering van vloeibare brandstoffen moet evenwel uitsluitend met het gevarenpictogram GHS02 rekening gehouden worden. Vloeibare brandstoffen die niet gekenmerkt worden door gevarenpictogram GHS02, worden ingedeeld in rubriek 6.4 in plaats van in rubriek 17.3."},{"id":"e9","sourceId":"flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03","passageId":"p-eebc543041c06a7aaa448dce","versionId":"1553166","versionStart":"2026-11-03","quote":"17.3.2.1.1. | gasolie, diesel, lichte stookolie en gelijkaardige vloeistoffen met een vlampunt ≥ 55 °C met een gezamenlijke opslagcapaciteit van:\n17.3.2.1.1. | 1° | a) | | | 5 ton tot en met 20 ton als de inrichting hoort bij de woonfunctie van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt | | 3"},{"id":"e10","sourceId":"flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03","passageId":"p-979e99f35465cf5f126c90a1","versionId":"1553166","versionStart":"2026-11-03","quote":"17.3.2.1.1. | | b) | | | 100 kg tot en met 20 ton voor andere inrichtingen dan de inrichtingen, vermeld in punt a | | 3\n17.3.2.1.1. | 2° | meer dan 20 ton tot en met 500 ton | | | | | 2 | | | | A*\n17.3.2.1.1. | 3° | meer dan 500 ton | | | | | 1 | | B | M2 | B*"}],"actor":{"text":"The operator of a classified storage of flammable liquids. Art. 5.6.1.1.13 is worded in the passive and names no addressee; whoever transports, places and connects the tanks carries it out in practice.","evidenceIds":["e1","e3","e4"]},"action":{"text":"Holds and keeps available certificates of construction, inspections and tests, and has tanks transported, placed and connected according to the applicable standards.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"The certificates concern the construction proofs, inspections and tests that the section prescribes.","evidenceIds":["e1"]},{"text":"Rubric 6.4 covers stores of 'brandbare vloeistoffen': liquids not labelled with a CLP hazard pictogram, and liquid fuels not labelled with GHS02, with a flash point above 60 °C up to 250 °C. Liquid fuels labelled GHS02 are classified under rubric 17.3 instead (diesel, gas oil, light heating oil and similar liquids with a flash point of 55 °C or more under rubric 17.3.2.1.1).","evidenceIds":["e7","e8","e9"]}],"timing":[{"text":"The certificates are kept available to the supervisor at all times.","evidenceIds":["e2"]}],"quantities":[{"text":"Rubric 6.4 classes by total storage capacity: 200 l up to 50,000 l class 3 (except joint storage of less than 5 tonnes of gas oil, diesel, light heating oil and similar fuels serving a building used mainly as a dwelling); more than 50,000 l up to 5,000,000 l class 2; more than 5,000,000 l class 1. For comparison, rubric 17.3.2.1.1: 100 kg up to 20 tonnes class 3 (5 to 20 tonnes when serving a dwelling), more than 20 up to 500 tonnes class 2, more than 500 tonnes class 1.","evidenceIds":["e5","e6","e9","e10"]}],"limitations":["Research package rq-3bbb36bcb5d1053d4266ad364c46e1cb (flemish-vlarem-ii-1995). Assigned passages p-c80de41d10af3293dd2dcbae, p-4aeaca627ce4744b4b4277bc.","Source: VLAREM II (Flemish government decree of 1 June 1995, numac 1995035883), Codex Vlaanderen open-data copy converted to plain text; the passages carry no version ID. Force check (phase-2 follow-up of 9 December 2026): Codex Vlaanderen's consolidation of 9 December 2026 shows art. 5.6.1.1.12 (version from 1 June 2015) and art. 5.6.1.1.13 (version from 1 June 2015) as the current versions, with no later or announced future version. A consolidation is not the Official Gazette: the Gazette texts of the amending decrees were not read.","Afdeling 5.6.1 applies to storage of flammable liquids classified under rubric 6.4 of the classification list (art. 5.6.1.1.1 § 1, context passage p-3635f90ffdd36990cb507b64). Classification (phase-2 follow-up): annex 1 (classification list, version from 3 November 2026, Codex article versions 1553163 for rubrics 4-7.14 and 1553166 for rubrics 16-18.7, archived as readable per-rubric copies) is now quoted for rubrics 6.4 and 17.3.2.1.1; Codex shows no later or announced version of these parts on 9 December 2026. Which rubric a stored fuel falls under depends on its label (GHS02 or not) and flash point as stated on its label or safety data sheet, which Flie does not know; whether a particular depot, yard or site tank is classified, and in which class, is not concluded here. The definition of 'brandbare vloeistoffen' sits under an art. 1.1.2 heading that names chapters 4.1, 5.17 and 6.5 and sections 5.6.2 and 5.6.3 but not section 5.6.1; reading it as the definition used by rubric 6.4 and section 5.6.1 rests on the rubric 17 note that sends liquid fuels without GHS02 to rubric 6.4. The art. 1.1.2 versions of 11 and 12 December 2026 leave these definitions unchanged (compared word for word with the saved copies on 10 December 2026); the version from 12 December 2026 is quoted. A GHS02-labelled diesel, gas oil or heating oil stored in the same depot falls under rubric 17.3.2.1.1, for which chapter 5.17 has its own rules (for example lk-a8c8df04 on bund capacity).","Phase-2 follow-up: the 2025 versions of arts. 5.6.1.2.6 and 5.6.1.3.3 (report of the construction check, or a declaration of conformity per series-built tank, under annex 5.17.2) and 5.6.1.2.7 and 5.6.1.3.4 (checks before placement and before first use under a recognised expert) were read; Codex shows them as current on 9 December 2026. The inspection certificates and the green/orange/red filling label are proposed in lk-6fdadc6a-677f-4814-8051-e6d010cd6126. The periodic inspections and their intervals (arts. 5.6.1.2.8 and 5.6.1.3.14) were not claimed. The applicable Belgian or European standards are not named.","For Flie: an installer that places or connects a tank could attach the certificates and test reports to the work order so the client receives them at handover; Flie does not judge whether they are complete.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Art. 1.1.2 is quoted from its version from 12 December 2026 (Codex article version 1533300, saved as flemish-vlarem-ii-art-1-1-2-2026-12-12, no end date when read on 10 December 2026). The follow-up of 10 December 2026 compared it word for word with the version from 3 November to 10 December 2026 (in flemish-vlarem-ii-1995) and with the version for 11 December 2026 only (flemish-vlarem-ii-art-1-1-2-2026-12-11): the definitions quoted here read the same in all three. The version of 11 December 2026 replaces only the air-quality definitions under \"Luchtverontreiniging: milieukwaliteitsnormen en beleidstaken (deel 2)\" (decree of 1 October 2026 on air quality); the version from 12 December 2026 also changes the fugitive-VOC definitions (section 4.4.6) and corrects the hyphenation typo \"uitge-voerd\" in the definition of \"locatie\". The one-day version of 11 December 2026 is not quoted separately; until 12 December 2026 the quoted version is not yet in force, and the wording that applies up to then is the same."]}
```

## lk-1897df65-3477-4f58-8505-ffa5150911d7

- inputSha256: `a92351eda61e8e73d05615c6895f9701ea95aae2d4b60fbf6f1a9dfc5547dd62`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-201430e6108c892b7088d560 (context), flemish-vlarem-ii-1995/p-d6eb4f121fc17f4de327100e (cited), flemish-vlarem-ii-1995/p-49485fc9ef475d381f7fc595 (cited), flemish-vlarem-ii-1995/p-71137739682a5404e5cde1e2 (cited), flemish-vlarem-ii-1995/p-c8eb7cb63a5b359c049016fc (context), flemish-vlarem-ii-1995/p-3f8e12cc0872ee0ce846c621 (context), flemish-vlarem-ii-1995/p-db3c3675f6f960b55a3167a5 (cited), flemish-vlarem-ii-1995/p-11da2751c659d1575dd4e89d (cited), flemish-vlarem-ii-1995/p-8687630e38d85738c443e568 (cited), flemish-vlarem-ii-1995/p-c4875976d2ba53a0357235c5 (context), flemish-vlarem-ii-1995/p-8ec21e11a4ba8fa5d05b60e3 (context), flemish-vlarem-ii-1995/p-725efafd3b85f63f3e659451 (cited), flemish-vlarem-ii-1995/p-734d9dc076b33c99e85c211a (cited), flemish-vlarem-ii-1995/p-da3757e6f797170f40884a2f (cited), flemish-vlarem-ii-1995/p-423e269bbe29bc276653c710 (context), flemish-vlarem-ii-1995/p-c5fd880d4397da222221ded9 (context), flemish-vlarem-ii-1995/p-a636efc2cbda2bce2197cbb0 (cited), flemish-vlarem-ii-1995/p-1ce30c8210fef96fa74e0b67 (cited), flemish-vlarem-ii-1995/p-50f8fa1db5cb2a9814d9ebf9 (cited), flemish-vlarem-ii-1995/p-ffcd7dc2ffd53049c7630b34 (context), flemish-vlarem-ii-1995/p-f9fb10f1e3e08219f3e41c81 (context), flemish-vlarem-ii-1995/p-3635f90ffdd36990cb507b64 (cited), flemish-vlarem-ii-1995/p-deeabd71f8da32adc8be24fc (context), flemish-vlarem-ii-1995/p-6d0405dc37baf452d0f5039f (context), flemish-vlarem-ii-1995/p-bed215324516fc36b4f4ceb3 (cited), flemish-vlarem-ii-1995/p-aacda7fe0e35fb1c8d864038 (context), flemish-vlarem-ii-1995/p-0b93a1b4e6a5e09a58472443 (context), flemish-vlarem-ii-1995/p-d3fd8573a377fb5130632281 (cited), flemish-vlarem-ii-1995/p-0a95d3cce81cec2c4b4dc4a5 (context), flemish-vlarem-ii-1995/p-223087ae37642202a3e71fc6 (context), flemish-vlarem-ii-1995/p-88e819f3bbeb143290e03574 (cited), flemish-vlarem-ii-1995/p-b30bef1f81f2714c4bf3fd8f (context)

```json
{"schemaVersion":"1.1.0","id":"lk-1897df65-3477-4f58-8505-ffa5150911d7","kind":"obligation","title":"VLAREM II arts. 5.6.1.2.4 § 2, 5.6.1.2.5 § 2, 5.17.4.2.4 § 2 and 5.17.4.2.5 § 2 (underground tanks buried directly or placed in a pit, versions from 1 January 2025): every tank has a permanent leak-detection system meeting annex 5.17.3, except reinforced thermosetting plastic or stainless steel tanks built before 1 January 2025, outside a water-catchment area or protection zone, with an individual capacity below 10,000 l (flammable liquids and group 2 dangerous liquids) or below 5,000 l (other dangerous liquids)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d6eb4f121fc17f4de327100e","versionStart":"2025-01-01","quote":"ART. 5.6.1.2.4. (vanaf 2025-01-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-71137739682a5404e5cde1e2","versionStart":"2025-01-01","quote":"§2. Alle houders zijn uitgerust met een permanent lekdetectiesysteem. Deze verplichting geldt niet voor houders uit gewapende thermohardende kunststoffen of uit roestvrij staal, die gebouwd zijn voor 1 januari 2025, die gelegen zijn buiten een waterwingebied of een beschermingszone en waarvan het individueel waterinhoudsvermogen minder dan 10.000 l bedraagt."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-db3c3675f6f960b55a3167a5","versionStart":"2025-01-01","quote":"ART. 5.6.1.2.5. (vanaf 2025-01-01)"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8687630e38d85738c443e568","versionStart":"2025-01-01","quote":"§2. Alle houders worden uitgerust met een permanent lekdetectiesysteem. Deze verplichting geldt niet voor houders uit gewapende thermohardende kunststoffen of uit roestvrij staal, die gebouwd zijn voor 1 januari 2025, die gelegen zijn buiten een waterwingebied of een beschermingszone en waarvan het individuele waterinhoudsvermogen minder dan 10.000 l bedraagt."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-725efafd3b85f63f3e659451","versionStart":"2025-01-01","quote":"ART. 5.17.4.2.4. (vanaf 2025-01-01)"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-da3757e6f797170f40884a2f","versionStart":"2025-01-01","quote":"§2. Alle houders zijn uitgerust met een permanent lekdetectiesysteem. Deze verplichting geldt niet voor houders uit gewapende thermohardende kunststoffen of uit roestvrij staal, die gebouwd zijn voor 1 januari 2025, die gelegen zijn buiten een waterwingebied of een beschermingszone en waarvan het individueel waterinhoudsvermogen minder dan 5000 l bedraagt, of minder dan 10.000 l als deze houders bestemd zijn voor de opslag van gevaarlijke vloeistoffen van groep 2."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-da3757e6f797170f40884a2f","versionStart":"2025-01-01","quote":"Het lekdetectiesysteem voor houders beantwoordt aan de overeenkomstige bepalingen van bijlage 5.17.3."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a636efc2cbda2bce2197cbb0","versionStart":"2025-01-01","quote":"ART. 5.17.4.2.5. (vanaf 2025-01-01)"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-50f8fa1db5cb2a9814d9ebf9","versionStart":"2025-01-01","quote":"§2. Alle houders worden uitgerust met een permanent lekdetectiesysteem. Deze verplichting geldt niet voor houders uit gewapende thermohardende kunststoffen of uit roestvrij staal, die gebouwd zijn voor 1 januari 2025, die gelegen zijn buiten een waterwingebied of een beschermingszone en waarvan het individuele waterinhoudsvermogen minder dan 5000 l bedraagt, of minder dan 10.000 l indien deze houders bestemd zijn voor de opslag van gevaarlijke vloeistoffen van groep 2."},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-49485fc9ef475d381f7fc595","versionStart":"2025-01-01","quote":"Houders die rechtstreeks in de grond worden ingegraven"},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-11da2751c659d1575dd4e89d","versionStart":"2025-01-01","quote":"Houders die in een groeve worden geplaatst"},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-734d9dc076b33c99e85c211a","versionStart":"2025-01-01","quote":"Houders die rechtstreeks in de grond worden ingegraven"},{"id":"e13","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1ce30c8210fef96fa74e0b67","versionStart":"2025-01-01","quote":"Houders die in een groeve worden geplaatst"},{"id":"e14","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3635f90ffdd36990cb507b64","versionStart":"2015-06-01","quote":"Deze afdeling is van toepassing op de opslagplaatsen voor brandbare vloeistoffen zoals ingedeeld in rubriek 6.4 van de indelingslijst."},{"id":"e15","sourceId":"flemish-vlarem-ii-1995","passageId":"p-bed215324516fc36b4f4ceb3","versionStart":"2015-06-01","quote":"Deze afdeling is van toepassing op de inrichtingen vermeld in rubriek 17 van de indelingslijst voor zover het gevaarlijke vaste stoffen of vloeistoffen betreffen."},{"id":"e16","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d3fd8573a377fb5130632281","quote":"Subafdeling 5.6.1.2. Opslag van brandbare vloeistoffen in ondergrondse houders"},{"id":"e17","sourceId":"flemish-vlarem-ii-1995","passageId":"p-88e819f3bbeb143290e03574","quote":"Subafdeling 5.17.4.2. Opslag van gevaarlijke vloeistoffen in ondergrondse houders"}],"actor":{"text":"Operator of a classified underground tank for flammable liquids (chapter 5.6) or dangerous liquids (section 5.17.4), buried directly in the ground or placed in a pit.","evidenceIds":["e2","e4","e6","e9","e10","e11","e12","e13","e14","e15","e16","e17"]},"action":{"text":"Equips every such tank with a permanent leak-detection system; art. 5.17.4.2.4 § 2 (dangerous liquids, buried directly) adds that the system meets the corresponding provisions of annex 5.17.3.","evidenceIds":["e2","e4","e6","e7","e9"]},"exceptions":[{"text":"Flammable liquids: no obligation for reinforced thermosetting plastic or stainless steel tanks built before 1 January 2025, located outside a water-catchment area or protection zone, with an individual capacity below 10,000 l.","evidenceIds":["e2","e4"]},{"text":"Dangerous liquids: the same exemption applies below 5,000 l, or below 10,000 l for tanks storing group 2 dangerous liquids.","evidenceIds":["e6","e9"]}],"timing":[{"text":"Article versions from 1 January 2025; the exemption concerns tanks built before that date.","evidenceIds":["e1","e3","e5","e8","e2","e6"]}],"quantities":[{"text":"Exemption thresholds: individual water capacity below 10,000 l (flammable liquids, group 2 dangerous liquids) or below 5,000 l (other dangerous liquids).","evidenceIds":["e2","e6","e9"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); arts. 5.6.1.2.4, 5.6.1.2.5, 5.17.4.2.4 and 5.17.4.2.5 are shown in the version 'vanaf 2025-01-01', the only version of these provisions in the archived text. Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","Chapter 5.6 covers classified storage of flammable liquids (rubric 6.4) and section 5.17.4 classified stores of dangerous liquids (rubric 17, groups 1-3 defined in art. 1.1.2); which regime applies to a given depot tank depends on its classification and CLP labelling (see lk-0790c314-d81f-4c19-b221-5fb807f4d6c4) and was not verified; the environmental permit may set other or additional conditions.","Whether a site lies in a water-catchment area (waterwingebied) or protection zone is decided under the decree of 27 March 1985 and its delimitations, which were not consulted; Flie must not infer it.","Tanks that count as existing tanks or that became classified on 1 June 2015 have their own leak-detection exemptions (see the proposition on arts. 5.6.1.2.11 § 5, 5.6.1.2.12 § 3, 5.17.4.2.11 § 6 and 5.17.4.2.12 § 3). What a permanent leak-detection system is (acoustic and visual signal) is set in annex 5.17.3.","Of the four paragraphs only art. 5.17.4.2.4 § 2 itself names annex 5.17.3. For the other three the link to that annex follows from arts. 5.6.1.1.14 (p-c6a3338c6e1a5a4193a5d705, read as context) and 5.17.4.1.21 (lk-192ceb78-892d-447e-9a9b-4ab9d0c958b4), under which leak-detection systems are made and checked according to annex 5.17.3.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-192ceb78-892d-447e-9a9b-4ab9d0c958b4

- inputSha256: `5faab44d005ee434b1061cd251bda40a5c9f40b4d1d34397ae3faec824a7f6f0`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-77878aa4724510438b539c7d (context), flemish-vlarem-ii-1995/p-5ef71edd6efdaf71a703d209 (cited), flemish-vlarem-ii-1995/p-2ff500f71fd29374388142db (cited), flemish-vlarem-ii-1995/p-34c43b57ae46c4c0caa471a7 (context), flemish-vlarem-ii-1995/p-6d0405dc37baf452d0f5039f (context), flemish-vlarem-ii-1995/p-bed215324516fc36b4f4ceb3 (cited), flemish-vlarem-ii-1995/p-aacda7fe0e35fb1c8d864038 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-192ceb78-892d-447e-9a9b-4ab9d0c958b4","kind":"obligation","title":"VLAREM II arts. 5.17.4.1.17 and 5.17.4.1.21 (stores of dangerous liquids, versions from 1 January 2025): overfill-prevention systems and leak-detection systems are made under a code of good practice of annexes 5.17.7 and 5.17.3 respectively; their construction control follows those annexes, the operator holds the construction-control report (individually built system) or a declaration of conformity per system (series-built, one prototype inspection per model), and each system carries an identification plate","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5ef71edd6efdaf71a703d209","versionStart":"2025-01-01","quote":"ART. 5.17.4.1.17. (vanaf 2025-01-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5ef71edd6efdaf71a703d209","versionStart":"2025-01-01","quote":"Het systeem tegen overvulling wordt vervaardigd conform een code van goede praktijk als vermeld in bijlage 5.17.7, die bij dit besluit is gevoegd."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5ef71edd6efdaf71a703d209","versionStart":"2025-01-01","quote":"De controle op de bouw van een afzonderlijk gebouwd systeem tegen overvulling wordt uitgevoerd conform bijlage 5.17.7, die bij dit besluit is gevoegd. De exploitant beschikt over het verslag van de controle op de bouw, vermeld in bijlage 5.17.7, die bij dit besluit is gevoegd."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5ef71edd6efdaf71a703d209","versionStart":"2025-01-01","quote":"De controle op de bouw van in serie vervaardigde systemen tegen overvulling kan worden beperkt tot één prototypekeuring per model en wordt uitgevoerd conform bijlage 5.17.7, die bij dit besluit is gevoegd. De exploitant beschikt voor elk in serie gebouwd systeem tegen overvulling over een verklaring van conformiteit conform bijlage 5.17.7, die bij dit besluit is gevoegd."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5ef71edd6efdaf71a703d209","versionStart":"2025-01-01","quote":"Op elk systeem tegen overvulling wordt een kenplaat aangebracht conform bijlage 5.17.7, die bij dit besluit is gevoegd."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2ff500f71fd29374388142db","versionStart":"2025-01-01","quote":"ART 5.17.4.1.21. (vanaf 2025-01-01)"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2ff500f71fd29374388142db","versionStart":"2025-01-01","quote":"Het lekdetectiesysteem wordt vervaardigd conform een code van goede praktijk als vermeld in bijlage 5.17.3, die bij dit besluit is gevoegd."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2ff500f71fd29374388142db","versionStart":"2025-01-01","quote":"De controle op de bouw van een afzonderlijk gebouwd lekdetectiesysteem wordt uitgevoerd conform bijlage 5.17.3, die bij dit besluit is gevoegd. De exploitant beschikt over het verslag van de controle op de bouw, vermeld in bijlage 5.17.3, die bij dit besluit is gevoegd."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2ff500f71fd29374388142db","versionStart":"2025-01-01","quote":"De controle op de bouw van in serie gebouwde lekdetectiesystemen kan beperkt worden tot één prototypekeuring per model en wordt uitgevoerd conform bijlage 5.17.3, die bij dit besluit is gevoegd. De exploitant beschikt voor elk in serie gebouwd lekdetectiesysteem over een verklaring van conformiteit conform bijlage 5.17.3, die bij dit besluit is gevoegd."},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2ff500f71fd29374388142db","versionStart":"2025-01-01","quote":"Op elk lekdetectiesysteem wordt een kenplaat aangebracht conform bijlage 5.17.3, die bij dit besluit is gevoegd."},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-bed215324516fc36b4f4ceb3","versionStart":"2015-06-01","quote":"Deze afdeling is van toepassing op de inrichtingen vermeld in rubriek 17 van de indelingslijst voor zover het gevaarlijke vaste stoffen of vloeistoffen betreffen."}],"actor":{"text":"Operator of a classified store of dangerous liquids with an overfill-prevention system or leak-detection system.","evidenceIds":["e3","e8","e11"]},"action":{"text":"Uses systems made under a code of good practice of annex 5.17.7 (overfill) or annex 5.17.3 (leak detection) and holds the construction-control report or declaration of conformity; each system carries an identification plate.","evidenceIds":["e2","e3","e4","e5","e7","e8","e9","e10"]},"conditions":[{"text":"Series-built systems may be checked by one prototype inspection per model; the operator then holds a declaration of conformity for each system.","evidenceIds":["e4","e9"]}],"timing":[{"text":"Article versions from 1 January 2025.","evidenceIds":["e1","e6"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); arts. 5.17.4.1.17 and 5.17.4.1.21 are shown in the version 'vanaf 2025-01-01', the only version of these provisions in the archived text. Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","Section 5.17.4 applies to stores of dangerous liquids classified under rubric 17 (scope in art. 5.17.4.1.1, see lk-0790c314-d81f-4c19-b221-5fb807f4d6c4); subsection 5.17.4.2 covers underground tanks and 5.17.4.3 above-ground tanks. Groups 1, 2 and 3 of dangerous liquids are defined in art. 1.1.2, which was not re-read; whether a given tank is classified, and in which class, was not verified.","The annexes apply to systems built from 1 January 2025; older systems follow the earlier annexes, with the alarm-whistle and single-signal transitions described in the annex 5.17.3 and 5.17.7 propositions.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-1c82e5bc-2b53-4b32-ba07-a4ae22eb7fb5

- inputSha256: `c4fa35abf06c3b49f734aed5acf22454d3157e53618b6c40eca58515b03af738`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-6c54e4370f60f4aaef96fcf0 (context), flemish-vlarem-ii-1995/p-3743e7c6c9bf6a91ad382c95 (cited), flemish-vlarem-ii-1995/p-1b06730cd694f940b59687e3 (cited), flemish-vlarem-ii-1995/p-dc5e1941140cc8f0a12fc568 (cited), flemish-vlarem-ii-1995/p-93c9b9b5b4471048e858da67 (context), flemish-vlarem-ii-1995/p-0fb78314a2090b65b7fb07c7 (context), flemish-vlarem-ii-1995/p-a9aad9aa4d7b3081fa194954 (cited), flemish-vlarem-ii-1995/p-5d35c7a7ffed7d836edd8b74 (context), flemish-vlarem-ii-1995/p-ae33748ceecb073025a3a684 (context), flemish-vlarem-ii-1995/p-8100751e23b259d4ece62bb9 (cited), flemish-vlarem-ii-1995/p-18a0470bfda29c51294863cd (context), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-3fa0e166a226a0e54c523dab (context), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-5a57bc352109346f6caef774 (cited), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-439a3a24bfd78b059fb5da0b (cited)

```json
{"schemaVersion":"1.1.0","id":"lk-1c82e5bc-2b53-4b32-ba07-a4ae22eb7fb5","kind":"obligation","title":"VLAREM II arts. 5.18.2.10.1, 5.18.2.10.2, 5.18.2.11.1 and 5.18.2.13.2, instability in surface mineral extraction: the operator of an extraction under chapter 5.18 reports immediately by fax, e-mail or telephone to the mayor and to the supervisors of the environmental enforcement and natural resources divisions every threatening instability that may endanger the surroundings and every serious accident or incident or actual instability affecting more than 10% of a protective strip's width or exceeding 250 m³ with a protective strip or imposed slope affected; above 500 m³ (or reaching past half a strip) it surveys the slopes within seven calendar days and sends the survey with a detailed instability report within ninety calendar days; affected strips, slopes and berms are repaired as soon as possible and each repair of at least 250 m³ is reported within 24 hours","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3743e7c6c9bf6a91ad382c95","versionStart":"2013-09-20","quote":"De exploitant meldt elke dreigende instabiliteit die een gevaar voor de omgeving kan vormen, onmiddellijk per fax, e-mail of telefoon aan de burgemeester en aan de toezichthouders van de afdeling, bevoegd voor milieuhandhaving, en van de afdeling, bevoegd voor natuurlijke rijkdommen."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3743e7c6c9bf6a91ad382c95","versionStart":"2013-09-20","quote":"De exploitant meldt elk zwaar ongeval of incident en elke effectieve instabiliteit die meer dan 10 % van de breedte van een beschermingsstrook aantast of die een volume van meer dan 250 m3 heeft en waarbij een beschermingsstrook of een opgelegde helling werd aangetast"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1b06730cd694f940b59687e3","versionStart":"2013-09-20","quote":"In geval van een instabiliteit met een volume van meer dan 500 m3 waarbij een beschermingsstrook of een opgelegde helling werd aangetast, of in geval van een instabiliteit die tot voorbij de helft van een beschermingsstrook reikt, meet de exploitant binnen zeven kalenderdagen de geometrie van de hellingen op."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1b06730cd694f940b59687e3","versionStart":"2013-09-20","quote":"De exploitant bezorgt de opgemeten geometrie samen met een omstandig instabiliteitsrapport binnen negentig kalenderdagen aan de afdeling, bevoegd voor natuurlijke rijkdommen."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1b06730cd694f940b59687e3","versionStart":"2013-09-20","quote":"een fotoreportage;"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-dc5e1941140cc8f0a12fc568","versionStart":"2013-09-20","quote":"De exploitant herstelt beschermingsstroken en opgelegde hellingen die aangetast zijn, zo snel mogelijk."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-dc5e1941140cc8f0a12fc568","versionStart":"2013-09-20","quote":"De exploitant meldt elke herstelling met een volume van ten minste 250 m3 binnen 24 uur per fax, e-mail of brief aan de afdeling, bevoegd voor milieuhandhaving, en aan de afdeling, bevoegd voor natuurlijke rijkdommen."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a9aad9aa4d7b3081fa194954","versionStart":"2013-09-20","quote":"De exploitant herstelt opgelegde hellingen en bermen die aangetast zijn, zo snel mogelijk."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8100751e23b259d4ece62bb9","versionStart":"2017-02-23","quote":"Dit hoofdstuk is van toepassing op de inrichtingen, vermeld in de rubrieken 18.1, 2°, 18.2, 2°, 18.5 en 18.7 van de indelingslijst."},{"id":"e10","sourceId":"flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03","passageId":"p-5a57bc352109346f6caef774","versionId":"1553166","versionStart":"2026-11-03","quote":"18.1. | groeven en graverijen, uitgravingen van de industriële winning van steen, zand, grind, klei en dergelijke met een totale, voor winning bestemde oppervlakte:"},{"id":"e11","sourceId":"flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03","passageId":"p-5a57bc352109346f6caef774","versionId":"1553166","versionStart":"2026-11-03","quote":"18.1. | 2° | van 1 ha en meer | | | | | 1 | N,M,O,W | B | M2"},{"id":"e12","sourceId":"flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03","passageId":"p-439a3a24bfd78b059fb5da0b","versionId":"1553166","versionStart":"2026-11-03","quote":"18.2. | turfwinning met een terreinoppervlakte van:"},{"id":"e13","sourceId":"flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03","passageId":"p-439a3a24bfd78b059fb5da0b","versionId":"1553166","versionStart":"2026-11-03","quote":"18.5. | dagbouw in de minerale industrie en steenwinning bij een effectief productieareaal van 25 ha of meer"},{"id":"e14","sourceId":"flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03","passageId":"p-439a3a24bfd78b059fb5da0b","versionId":"1553166","versionStart":"2026-11-03","quote":"18.7. | afgraving van steenkoolterrils"}],"actor":{"text":"The operator of a surface mineral extraction (rubrics 18.1, 2°, 18.2, 2°, 18.5 and 18.7, VLAREM II chapter 5.18).","evidenceIds":["e1","e9"]},"action":{"text":"Reports instabilities immediately to the mayor and the supervisors, surveys and reports large instabilities, repairs affected protective strips, slopes and berms as soon as possible and reports large repairs.","evidenceIds":["e1","e2","e3","e4","e6","e7","e8"]},"conditions":[{"text":"Scope: rubric 18.1, 2° (quarries and pits, excavations for the industrial extraction of stone, sand, gravel, clay and the like with a total extraction area of 1 ha or more, class 1), rubric 18.2, 2° (peat extraction of 1 ha or more), rubric 18.5 (open-cast mining and stone extraction with an effective production area of 25 ha or more) and rubric 18.7 (excavation of coal spoil heaps).","evidenceIds":["e10","e11","e12","e13","e14"]},{"text":"Immediate report: a threatening instability that may endanger the surroundings, a serious accident or incident, or an actual instability affecting more than 10% of a protective strip's width or exceeding 250 m³ where a strip or imposed slope was affected.","evidenceIds":["e1","e2"]},{"text":"Survey and report: an instability above 500 m³ affecting a strip or imposed slope, or reaching past half a protective strip; the report contains at least a photo report, a survey plan with three profiles, production data, groundwater data, a soil investigation, the estimated cause, a stability study and proposed measures with a timetable.","evidenceIds":["e3","e4","e5"]}],"timing":[{"text":"Immediately; slope survey within seven calendar days; report within ninety calendar days; repair as soon as possible and repair report within 24 hours.","evidenceIds":["e1","e3","e4","e6","e7"]}],"quantities":[{"text":"More than 10% of a strip's width or more than 250 m³; more than 500 m³; repairs of at least 250 m³.","evidenceIds":["e2","e3","e7"]}],"limitations":["Research package rq-259c441c50621c0a5d2816fe988c9b71, rq-909e52951776994073f655216f026d05 (flemish-vlarem-ii-1995). Assigned passages p-3743e7c6c9bf6a91ad382c95, p-1b06730cd694f940b59687e3, p-dc5e1941140cc8f0a12fc568, p-a9aad9aa4d7b3081fa194954; context passages p-8100751e23b259d4ece62bb9.","Source: VLAREM II (Flemish government decree of 1 June 1995), Codex Vlaanderen open data converted to plain text. The Codex consolidation on 9 December 2026 shows the cited versions (arts. 5.18.2.10.1, 5.18.2.10.2, 5.18.2.11.1 and 5.18.2.13.2, from 20 September 2013, and art. 5.18.1.1, from 23 February 2017) as current, with no later or announced version. A Codex consolidation is not the Belgian Official Gazette: the amending decrees published there were not read.","Scope from context passage p-8100751e23b259d4ece62bb9, art. 5.18.1.1 § 1 in the version from 23 February 2017; the rubrics are now quoted from annex 1 (flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03, Codex version from 3 November 2026, one row per table line with cells joined by ' | '; phase 1 found no later Codex version of this part of annex 1). Rubric 18.1 covers 'industriële winning'; an ordinary building excavation is not named in it, but whether a given excavation is classified was not checked. Chapter 5.18 concerns quarries and sand, gravel or clay pits, not ordinary building excavations; the operator is the holder of the extraction permit.","The other assigned 5.18 articles (signage, reference points, extraction method, stacking of topsoil, protective strips, slopes, groundwater, wet extraction near backfills, surface water in backfilled zones) are operating conditions of the extraction permit and were not proposed. Comparable duties for pit filling (chapter 5.60) are in lk-3b414e0a, lk-0d86dee8 and lk-1847805e.","For Flie: only for a company that operates an extraction; an incident record with the volume and the notification times could support the office. Flie must not send the notices or decide that a slip is below a threshold.","Research proposition rejected by Opus; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-1e9b9015-0166-45d9-adf1-691ab5e839e0

- inputSha256: `8b1dd3dc6118224c6b33ca84bb8119cfc69a0aac00ffa83829d486b4e5556ee3`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-89adb266b24b90d8eaf084f0 (cited), flemish-vlarem-ii-1995/p-344d2acc6424eb3f1c86cf79 (cited), flemish-vlarem-ii-1995/p-ae2463e9880941c278caabf4 (cited), flemish-vlarem-ii-1995/p-36f3df8fa4033bb7f3af6812 (cited), flemish-vlarem-ii-1995/p-0852d0c945efa0be7ca642f6 (cited), flemish-vlarem-ii-1995/p-dbf8cc3216ae0602702e5d5b (context), flemish-vlarem-ii-1995/p-4f413e0598b86dc694f12ed4 (context), flemish-vlarem-ii-1995/p-b95b1a92e573493492d2bc08 (context), flemish-vlarem-ii-1995/p-65acd787428e85290efed60b (cited), flemish-vlarem-ii-1995/p-80dd5837db061cfd140ad471 (context), flemish-vlarem-ii-1995/p-63760dffdb558c0babdaa1c1 (context), flemish-vlarem-ii-1995/p-ff4b6a4e009c3c82c3d3037f (cited), flemish-vlarem-ii-1995/p-be6e023e597e4fd96d7edcff (context)

```json
{"schemaVersion":"1.1.0","id":"lk-1e9b9015-0166-45d9-adf1-691ab5e839e0","kind":"threshold","title":"Flemish VLAREM II art. 4.5.3.1 (noise of new class 1 and 2 installations and of changes to existing ones): the specific outdoor noise is limited, depending on the original ambient LA95,1h, to that ambient level minus 5 dB(A) and the annex 4.5.4 guide values (when ambient is at or above the annex 2.2.1 guide value), to the ambient level and the annex 4.5.4 guide values minus 5 dB(A) (when lower, in areas 1°, 4°, 6° or 7° of annex 2.2.1), or to the annex 4.5.4 guide values minus 5 dB(A) (when lower, in areas 2°, 3°, 5°, 8°, 9° or 10°); installations sharing a wall or floor with inhabited rooms keep indoor noise, windows and doors closed, to the annex 2.2.2 guide values minus 3 dB(A)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-bc1cc87f-bd32-45b6-8923-1029dd054ccc"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-344d2acc6424eb3f1c86cf79","versionStart":"2014-10-04","quote":"§ 1. LA95,1h van het oorspronkelijke omgevingsgeluid is gelijk aan of hoger dan de richtwaarde van bijlage 2.2.1 bij dit besluit."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-344d2acc6424eb3f1c86cf79","versionStart":"2014-10-04","quote":"In dat geval moet het specifieke geluid, in open lucht voortgebracht door de nieuwe inrichting of door het geheel, respectievelijk door het onderdeel van een bestaande inrichting dat het voorwerp van een verandering heeft uitgemaakt, beperkt worden tot het LA95,1h van het oorspronkelijke omgevingsgeluid verminderd met 5 dB(A) enerzijds alsmede tot de in bijlage 4.5.4 bij dit besluit bepaalde richtwaarden anderzijds."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ae2463e9880941c278caabf4","versionStart":"2014-10-04","quote":"§ 2. LA95,1h van het oorspronkelijke omgevingsgeluid is lager dan de richtwaarden in de gebieden onder 1°, 4°, 6° of 7° van de bijlage 2.2.1 bij dit besluit."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ae2463e9880941c278caabf4","versionStart":"2014-10-04","quote":"beperkt worden tot het LA95,1h van het oorspronkelijke omgevingsgeluid enerzijds en tot de in bijlage 4.5.4 bij dit besluit bepaalde richtwaarden verminderd met 5 dB(A) anderzijds."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-36f3df8fa4033bb7f3af6812","versionStart":"2014-10-04","quote":"§ 3. LA95,1h van het oorspronkelijke omgevingsgeluid is lager dan de richtwaarden in de gebieden onder 2°, 3°, 5°, 8°, 9° of 10° van de bijlage 2.2.1 bij dit besluit."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-36f3df8fa4033bb7f3af6812","versionStart":"2014-10-04","quote":"beperkt worden tot de in bijlage 4.5.4 bij dit besluit bepaalde richtwaarden verminderd met 5 dB(A)."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0852d0c945efa0be7ca642f6","versionStart":"2014-10-04","quote":"§ 4. Onverminderd de bepalingen van § 1, 2 en 3 moeten nieuwe inrichtingen van klasse 1 of 2, alsmede veranderingen van bestaande inrichtingen van klasse 1 of 2 die een gemene muur en/of vloer hebben met bewoonde vertrekken voldoen aan volgende bepalingen:"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0852d0c945efa0be7ca642f6","versionStart":"2014-10-04","quote":"Het specifieke geluid binnenshuis van de inrichting gemeten in de bewoonde vertrekken, waarvan vensters en deuren gesloten zijn, dient beperkt te worden tot de in bijlage 2.2.2 bij dit besluit bepaalde richtwaarden verminderd met 3 dB(A)."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-89adb266b24b90d8eaf084f0","versionStart":"2014-10-04","quote":"ART. 4.5.3.1. (vanaf 2014-10-04)"},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-65acd787428e85290efed60b","versionStart":"2014-10-04","quote":"GEBIED | MILIEUKWALITEITSNORMEN IN dB(A) IN OPEN LUCHT\nOverdag | ‘s Avonds | ‘s Nachts"},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-65acd787428e85290efed60b","versionStart":"2014-10-04","quote":"1˚ Landelijke gebieden en gebieden voor verblijfsrecreatie | 40 | 35 | 30"},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-65acd787428e85290efed60b","versionStart":"2014-10-04","quote":"4˚ Woongebieden | 45 | 40 | 35"},{"id":"e13","sourceId":"flemish-vlarem-ii-1995","passageId":"p-65acd787428e85290efed60b","versionStart":"2014-10-04","quote":"5˚ Industriegebieden, dienstverleningsgebieden, gebieden voor gemeenschapsvoorzieningen en openbare nutsvoorzieningen en ontginningsgebieden tijdens de ontginning | 60 | 55 | 55"},{"id":"e14","sourceId":"flemish-vlarem-ii-1995","passageId":"p-65acd787428e85290efed60b","versionStart":"2014-10-04","quote":"10° Agrarische gebieden | 45 | 40 | 35"},{"id":"e15","sourceId":"flemish-vlarem-ii-1995","passageId":"p-65acd787428e85290efed60b","versionStart":"2014-10-04","quote":"Opmerking: Als een gebied valt onder twee of meer punten van de tabel dan is in dat gebied de hoogste milieukwaliteitsnorm van toepassing."},{"id":"e16","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ff4b6a4e009c3c82c3d3037f","quote":"| Richtwaarden in dB(A) voor binnenshuis\nGebied | overdag | ‘s avonds | ’s nachts\n1° landelijke gebieden en gebieden voor verblijfsrecreatie | 30 | 25 | 25\n2° industriegebieden, dienstverleningsgebieden, gebieden voor gemeenschapsvoorzieningen en openbare nutsvoorzieningen en ontginningsgebieden tijdens de ontginning | 36 | 31 | 31\nwoongebieden en alle andere gebieden uitgezonderd deze sub 1° en sub 2° | 33 | 28 | 28"}],"actor":{"text":"The operator of a new class 1 or 2 installation, or of a changed part of an existing class 1 or 2 installation.","evidenceIds":["e2","e7","e9"]},"action":{"text":"Limits the specific noise produced outdoors, and indoors in adjoining inhabited rooms, to the levels derived from the ambient noise and the annex guide values.","evidenceIds":["e2","e4","e6","e8"]},"conditions":[{"text":"The outdoor limit depends on whether the original ambient LA95,1h is at or above the annex 2.2.1 guide value or lower, and on the area type of annex 2.2.1.","evidenceIds":["e1","e3","e5"]},{"text":"The indoor limit applies where the installation shares a wall or floor with inhabited rooms, measured with windows and doors closed.","evidenceIds":["e7","e8"]}],"quantities":[{"text":"Ambient LA95,1h minus 5 dB(A); annex 4.5.4 guide values minus 5 dB(A); annex 2.2.2 indoor guide values minus 3 dB(A).","evidenceIds":["e2","e4","e6","e8"]},{"text":"Annex 2.2.1 outdoor values in dB(A) (day / evening / night), for example: rural areas and holiday-residence areas 40/35/30; residential areas 45/40/35; agricultural areas 45/40/35; industrial, service, public-facility areas and extraction areas during extraction 60/55/55; where an area falls under several rows the highest value applies.","evidenceIds":["e10","e11","e12","e13","e14","e15"]},{"text":"Annex 2.2.2 indoor guide values in dB(A) (day / evening / night): rural and holiday-residence areas 30/25/25; industrial, service and public-facility areas 36/31/31; residential and all other areas 33/28/28.","evidenceIds":["e16"]}],"limitations":["Research package rq-8826e021a271aa861ead8cd6de6369e7 (§§ 1-2) and rq-8d3da36a5c2f0b91ce9b70406ea19634 (§§ 3-4) (flemish-vlarem-ii-1995). Assigned passages p-89adb266b24b90d8eaf084f0, p-344d2acc6424eb3f1c86cf79, p-ae2463e9880941c278caabf4, p-36f3df8fa4033bb7f3af6812, p-0852d0c945efa0be7ca642f6.","Source: VLAREM II (Flemish government decree of 1 June 1995, numac 1995035883), Codex Vlaanderen open-data copy converted to plain text; the passages carry no version ID. Force check (phase-2 follow-up of 9 December 2026): Codex Vlaanderen's consolidation of 9 December 2026 shows art. 4.5.3.1 (version from 4 October 2014) as the current version, with no later or announced future version. Annex 2.2.1 is cited in its version from 4 October 2014 and annex 2.2.2 in its version without a start date (inserted by the decree of 19 January 1999 from 1 May 1999), both current on that date. A consolidation is not the Official Gazette: the Gazette texts of the amending decrees were not read.","Section 4.5.3 is headed 'Voorwaarden voor nieuwe inrichtingen van klasse 1 en 2 en voor veranderingen van bestaande inrichtingen van klasse 1 en 2'. Phase-2 follow-up: annexes 2.2.1 and 2.2.2 are now quoted; only some rows of annex 2.2.1 are repeated here, the others (areas 2°, 3°, 6°-9°) are in the same passage. Wording difference, recorded with both readings: art. 4.5.3.1 calls the annex 2.2.1 values 'richtwaarde(n)' (guide values), while annex 2.2.1 heads its table 'MILIEUKWALITEITSNORMEN IN dB(A) IN OPEN LUCHT' (environmental quality standards); the numbers are the same table either way, so no value differs. The annex 4.5.4 values and day, evening and night periods were not re-read here. Exceptions in other articles of chapter 4.5 (for example for temporary activities or construction works) were not examined.","The annex 4.5.4 guide values and the rules for existing installations are proposed in concurrent batches (lk-30dbf77f-69c0-43b4-919b-6fca63a13f1d, lk-6e554dd8-f3b5-4a83-9ca0-a4bc619f272d); they were not re-read here.","Construction works on a site are not, as such, classified installations; this article concerns installations such as a company depot, workshop or classified crushing plant. Municipal noise and working-hour rules (REG-bc1cc87f) are separate.","For Flie: no noise measurement or computation belongs in Flie. At most the office records a depot's permit conditions as the company's own data (ADR 0036 site permits).","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-2a2ca13d-80ad-407d-9928-14c72c57f101

- inputSha256: `24388c7463837f91eed5530dac11a5859d36ab7ee2df06d6605c0cc878d54a7a`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-2baa2427b24a0171c9ae06fb (context), flemish-vlarem-ii-1995/p-057439a9494883b3b4b750ab (cited), flemish-vlarem-ii-1995/p-aebfeaa35e2e35ad48ad398b (cited), flemish-vlarem-ii-1995/p-bb132bcccdcf5aa0f9698a4a (cited), flemish-vlarem-ii-1995/p-fe78480dc4a2bd4933e81a44 (cited), flemish-vlarem-ii-1995/p-32516b8808a4cc800890d9b7 (cited), flemish-vlarem-ii-1995/p-e92807ab558357bc2f583004 (cited), flemish-vlarem-ii-1995/p-0cd32d96f43fa77ac217e2da (cited), flemish-vlarem-ii-1995/p-a334f56fc28a46f47841e213 (context), flemish-vlarem-ii-1995/p-5e6c12d37dc06a8a44cb0ee7 (context), flemish-vlarem-ii-1995/p-5aaf83faa9b0096411424869 (cited), flemish-vlarem-ii-1995/p-a1634b1c944b114de6e20a7b (context), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-628a88590184136c92f453f6 (context), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-eebc543041c06a7aaa448dce (cited), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-979e99f35465cf5f126c90a1 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-2a2ca13d-80ad-407d-9928-14c72c57f101","kind":"obligation","title":"Stores of dangerous gases in fixed tanks, scope and compartments (VLAREM II art. 5.17.3.3.1 and 5.17.3.3.2, rubric 17.1.2.2): without prejudice to the royal decree of 21 October 1968 on stores of liquefied commercial propane and butane in fixed unrefrigerated tanks, the subsection applies to stores of dangerous gases in fixed tanks, but not to stores existing on 1 May 1999 except for art. 5.17.3.3.17; gases of different groups are stored in separate compartments with the distances of art. 5.17.3.3.3 (one compartment where that distance is zero); decanting into portable containers is forbidden in the store and within its separation zones and screens; existing stores meet the articles listed in art. 5.17.3.3.17 and carry identification marks with a first expert examination; rubric 17.1.2.2 is class 3 up to 3,000 l, class 2 up to 10,000 l, class 1 above","jurisdiction":"BE-VLG","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-057439a9494883b3b4b750ab","versionStart":"2014-10-04","quote":"ART. 5.17.3.3.1. (vanaf 2014-10-04)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-aebfeaa35e2e35ad48ad398b","versionStart":"2014-10-04","quote":"§1. Met behoud van de toepasing van het koninklijk besluit van 21 oktober 1968 betreffende de opslagplaatsen voor vloeibaar gemaakte handelspropaan, handelsbutaan of mengsels daarvan in vaste ongekoelde houders, gewijzigd bij latere koninklijke besluiten, is deze subafdeling van toepassing op de opslagplaatsen voor gevaarlijke gassen, vermeld in rubriek 17.1.2.2 van de indelingslijst, in vaste houders."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-bb132bcccdcf5aa0f9698a4a","versionStart":"2014-10-04","quote":"§2. Behoudens wat bepaald is in artikel 5.17.3.3.17, is deze subafdeling niet van toepassing op de op 1 mei 1999 bestaande opslagplaatsen."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-fe78480dc4a2bd4933e81a44","versionStart":"2015-06-01","quote":"ART. 5.17.3.3.2. (vanaf 2015-06-01)"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-32516b8808a4cc800890d9b7","versionStart":"2015-06-01","quote":"wordt de opslagplaats verdeeld in verschillende compartimenten, waarbij in elk compartiment alleen gassen gerangschikt in eenzelfde groep mogen worden opgeslagen."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e92807ab558357bc2f583004","versionStart":"2015-06-01","quote":"§2. In afwijking van paragraaf 1 mogen gassen gerangschikt in verschillende van de groepen, vermeld in artikel 5.17.3.1.1, §4, wel samen in eenzelfde compartiment worden opgeslagen op voorwaarde dat de minimumafstand, vermeld in artikel 5.17.3.3.3, tussen deze groepen nul meter bedraagt."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0cd32d96f43fa77ac217e2da","versionStart":"2015-06-01","quote":"§3. In de opslagplaatsen en in de zones die begrensd zijn door de scheidingsafstanden en de schermen, vermeld in artikel 5.17.3.3.3, is het verboden overtappingsoperaties in verplaatsbare recipiënten uit te voeren."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5aaf83faa9b0096411424869","versionStart":"2017-02-23","quote":"ART. 5.17.3.3.17. (vanaf 2017-02-23)"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5aaf83faa9b0096411424869","versionStart":"2017-02-23","quote":"De opslagplaatsen voor gevaarlijke gassen, vermeld in artikel 5.17.3.3.1, §2, beantwoorden aan de voorschriften van artikel 5.17.3.3.1, 5.17.3.3.2, 5.17.3.3.3, 5.17.3.3.8, 5.17.3.3.9, 5.17.3.3.10, 5.17.3.3.11, §§ 4, 5, 6, 7, 8 en 9, 5.17.3.3.12, 5.17.3.3.13, 5.17.3.3.14 en 5.17.3.3.15, alsook aan de volgende voorschriften:"},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5aaf83faa9b0096411424869","versionStart":"2017-02-23","quote":"1° de houder draagt de volgende identificatiemerken: nummer, maximum dienstdruk, proefdruk, letter E gevolgd door de datum van de proef en door de ijkstempel van de erkende milieudeskundige;"},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5aaf83faa9b0096411424869","versionStart":"2017-02-23","quote":"hij bepaalt in dat verslag de termijn gedurende dewelke, naar zijn mening, de houder nog veilig kan gebruikt worden voordat hij aan een nieuw onderzoek moet onderworpen worden;"},{"id":"e12","sourceId":"flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03","passageId":"p-eebc543041c06a7aaa448dce","versionId":"1553166","versionStart":"2026-11-03","quote":"17.1.2.2. | 1° | tot en met 3000 liter | | | | | 3\n17.1.2.2. | 2° | van meer dan 3000 liter tot en met 10.000 liter | | | | | 2 | T\n17.1.2.2. | 3° | van meer dan 10.000 liter | | | | | 1 | T | B | M2"},{"id":"e13","sourceId":"flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03","passageId":"p-eebc543041c06a7aaa448dce","versionId":"1553166","versionStart":"2026-11-03","quote":"17.1.2.2. | opslagplaatsen voor gevaarlijke gassen in vaste reservoirs, uitgezonderd de opslagplaatsen van drukvaten die deel uitmaken van compressoren, en uitgezonderd buffervaten"},{"id":"e14","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5aaf83faa9b0096411424869","versionStart":"2017-02-23","quote":"deze merken worden er ten laatste ter gelegenheid van het eerste onderzoek van de erkende milieudeskundige op aangebracht"}],"actor":{"text":"The operator of a store of dangerous gases in fixed tanks (rubric 17.1.2.2).","evidenceIds":["e2"]},"action":{"text":"Divides the store into compartments per gas group and does not decant gas into portable containers in the store or its separation zones.","evidenceIds":["e5","e7"]},"conditions":[{"text":"The subsection applies without prejudice to the royal decree of 21 October 1968 on stores of liquefied commercial propane, butane or mixtures in fixed unrefrigerated tanks.","evidenceIds":["e2"]}],"exceptions":[{"text":"The subsection does not apply to stores existing on 1 May 1999, except that art. 5.17.3.3.17 makes such stores meet art. 5.17.3.3.1 to 5.17.3.3.3, 5.17.3.3.8 to 5.17.3.3.10, 5.17.3.3.11 §§ 4-9 and 5.17.3.3.12 to 5.17.3.3.15, carry identification marks applied at the latest at the expert's first examination, and be examined by the expert, who sets in the report the term until the next examination.","evidenceIds":["e3","e9","e10","e11","e14"]},{"text":"Gases of different groups may share a compartment where the minimum distance between those groups in art. 5.17.3.3.3 is zero.","evidenceIds":["e6"]}],"timing":[{"text":"Article versions recorded as in force from 4 October 2014 (art. 5.17.3.3.1) and 1 June 2015 (art. 5.17.3.3.2).","evidenceIds":["e1","e4"]},{"text":"Art. 5.17.3.3.17 recorded as in force from 23 February 2017.","evidenceIds":["e8"]}],"quantities":[{"text":"Classification list (rubric 17.1.2.2, fixed tanks for dangerous gases, excluding pressure vessels of compressors and buffer vessels): combined water capacity up to 3,000 l class 3, over 3,000 l up to 10,000 l class 2, over 10,000 l class 1.","evidenceIds":["e13","e12"]}],"limitations":["Research package rq-945dde36ae829df9afa1fb0ad0b2cccd (flemish-vlarem-ii-1995). Assigned passages p-057439a9494883b3b4b750ab, p-0cd32d96f43fa77ac217e2da, p-bb132bcccdcf5aa0f9698a4a, p-e92807ab558357bc2f583004, p-fe78480dc4a2bd4933e81a44; context passages p-32516b8808a4cc800890d9b7, p-aebfeaa35e2e35ad48ad398b.","Source: VLAREM II (Flemish government decree of 1 June 1995), Codex Vlaanderen open data converted to plain text. Force (phase-2 follow-up of 2026-12-09): the Codex Vlaanderen consolidation on 9 December 2026 shows the cited versions of art. 5.17.3.3.1 (from 4 October 2014), 5.17.3.3.2 (from 1 June 2015) and 5.17.3.3.17 (from 23 February 2017) as current, with no later or future version; the Official Gazette decrees that produced those article versions are not archived and were not read. Of the saved later amending decrees (industrial emissions and air quality, both of 1 October 2026; waste gas in the chemical sector, 12 September 2025), none amends these articles (checked 10 December 2026; in chapter 5.17 the last one changes only subsection 5.17.4.5, from 12 December 2026). The classification list is cited from the annex 1 part for rubrics 16 to 18 (version from 3 November 2026, version ID 1553166), produced by art. 41 of the Flemish government decree of 1 October 2026 on industrial emissions (in force 3 November 2026; flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01, passages p-817670bd7e2c3b9626974007 and p-6b76a5a2028bb28b3cbfcbab), read on 10 December 2026. For rubric 17.1.2.2 it only adds code M2 in column 6 to the class 1 row 3° (column 6 now reads 'MBS': under art. 40, 4°, p-11e6d3ad90ad7e477984f0f7, M2 means the operator must apply an environmental management system under art. 3.3.2 of the DABM) and, for the whole list, removes column 7 (annual report); the quoted descriptions, thresholds and classes are unchanged. The only further announced change to annex 1 concerns rubrics 46 to 56.2 from 26 September 2027.","Art. 5.17.3.3.1 § 1 and art. 5.17.3.3.2 § 1 are context passages (p-aebfeaa35e2e35ad48ad398b, p-32516b8808a4cc800890d9b7). Phase 2 read art. 5.17.3.3.3 (version from 23 February 2017): its distances, with table C of annex 5.17.1, cover only gases other than liquefied commercial propane and butane (lk-7e78c83e-7bb7-4020-8d3a-16d53ab93002), so the compartment distances of art. 5.17.3.3.2 for LPG are not given by VLAREM II. Art. 5.17.3.3.17 (existing stores) is now cited (p-5aaf83faa9b0096411424869).","Rubric 17.1.2.2 is now cited from the annex 1 part for rubrics 16 to 18 (p-eebc543041c06a7aaa448dce). A propane tank for site heating or a customer's home falls under it when it is a store of dangerous gases in a fixed tank; whether a particular tank or depot is classified is not concluded here.","For Flie: a company's depot or site storage is the operator's installation; Flie can at most record, per depot, the classification (rubric 17.1.2 class 3, 2 or 1 as the office types it), the permit or notification reference and the expert certificates with their next due date, and show these conditions as advice. Flie must not decide that a store complies.","Force conflict, unsettled (phase-2 follow-up of 2026-12-09): the royal decree of 21 October 1968 on stores of liquefied commercial propane and butane in fixed unrefrigerated tanks is now archived (propane-butane-stores-royal-decree-1968, Justel text updated to 28 July 2005) and proposed in lk-0d248a2a-d1b9-4868-b39b-107d4dcc7081. Justel records its repeal for the Flemish Community from 1 January 1993 by the Flemish Executive decree of 7 January 1992 (art. 813, 5°) and the annulment of that decree by Council of State judgment no. 52.260 of 16 March 1995, which it notes was not published in the Official Gazette. The judgment is now saved as an excerpt (council-of-state-judgment-52260-1995-03-16, passages p-607462343e60e67737f3e081 and p-9328a5e29bf5cb573afa4327): its art. 1 annuls the Flemish government decree of 7 January 1992 establishing VLAREM II as a whole, and its art. 2 orders the judgment published in the same way as the annulled decree. It does not mention the 1968 decree or propane and butane, and the saved texts do not show whether it was published; Justel's note says it was not. Reading A: the 1968 decree, including its distances (art. 3) and zone, still applies in Flanders, as VLAREM II (1995) applies 'without prejudice to' it and refers to its art. 3. Reading B: it no longer applies, or not fully, in Flanders, as Justel still records the repeal, the judgment's publication is not shown and its effect on that repeal was not verified; that the annulment reached the repeal rests on Justel's note naming art. 813 of the 1992 decree as the repealing provision. The archived sources do not settle this; the company's administrator, after consulting its own advisor, provides the value the company applies, and until then the LPG distances and zone are unknown here, not binding (open question Q-1b9e957f-df6d-4612-8d9b-2cb628dfbbb0).","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-vlarem-ii-1995 p-c6a377a23b99b2fcc7d1a9f0 (context by lk-0ae9b6ff-3720-4935-afc6-59c61b06b9fd)

```text
ART. 5.16.4.4.10. (vanaf 2019-10-01)
Ondergrondse houder of ondergrondse leidingen
```

### flemish-vlarem-ii-1995 p-e791fc1461d7638bbbc49cf2 (cited by lk-0ae9b6ff-3720-4935-afc6-59c61b06b9fd)

```text
§ 1. Met behoud van de toepassing van subafdeling 5.17.3.3 beantwoorden de ingegraven houders of ondergrondse leidingen die vloeibaar gemaakte petroleumgassen bevatten en aangewend worden in bevoorradingsstations voor motorbrandstof aan de volgende voorwaarden:
1° de installatie, de bekleding, de kathodische be­scher­ming en de uitrus­ting van ingegraven houders worden uitgevoerd vol­gens een code van goede prak­tijk;
2° de minimumafstand in horizontale projectie gemeten, die de houders, de kranen, de kleppen, de pompen en de vulopeningen van die houders moet scheiden van elke opening van een woonlokaal, van elke opening van een werklokaal dat niet onderworpen is aan het open vuurverbod, van elke openbare weg, van elke naburige eigendom en van riolen, bedraagt 5 m;
3° de nodige voorzieningen worden getroffen om de houder en de onder­grond­se leidin­gen, tegen corrosie te beschermen; de aard en de omvang van deze voorzieningen worden bepaald door de exploitant in overleg met en op basis van het advies van een bevoegd deskundi­ge of van een milieudes­kundige erkend in de discipline bodem­cor­rosie; dit advies steunt ondermeer op een onder­zoek van de bodem­gesteld­heid, dat tenminste betrek­king heeft op de soort­ge­lijke weerstand en de zuurte­graad (pH) van de bodem, alsook het al dan niet aanwezig zijn van zwerf­stromen en sulfaat­reduceren­de bacteri­ën; in elk geval dient de houder voor­zien van een bekle­ding en van een kathodische bescher­ming;
4° de sub 3° bedoelde kathodische beschermingen dienen tenmin­ste aan volgen­de regels te voldoen:
a) de bekleding van de houder en de ondergrondse leidin­gen heeft een diëlektrische weerstand van ten­min­ste 3 kV/mm;
b) de kathodische bescherming is zodanig dat het te be­scher­men opper­vlak een polarisatiepotentiaal heeft van -850 mV of een meer negatieve waarde, geme­ten ten op­zichte van een Cu/Cu SO4-referen­tieëlek­tro­de; het potentiaal be­draagt -950 mV of een meer negatieve waarde, wanneer sul­faatredu­ce­rende bacte­riën in de bodem aanwezig zijn;
5° de houder wordt verankerd in een onvervormbare funde­ring aange­bracht op de bodem van de uitgra­ving; nadat de houder in de uitgraving is ge­plaatst en alvo­rens hij wordt bedekt gaat een erkend milieudes­kundige na of de bekle­ding van de houder nog in goede staat verkeert en de diëlek­tri­sche weer­stand tenminste gelijk is aan deze die door de bevoegde deskundige goedge­keurd is; indien dit niet het geval is, wordt de oor­zaak opgespoord en verholpen, waar­na de diëlektrische weer­stand opnieuw gemeten wordt; de houder wordt bedekt met een 50 cm dikke laag inerte en onbrandbare ge­zeefde materia­len; in­dien andere methoden van ver­ankering een gelijk­waardige waarborg verzeke­ren zijn deze eveneens toegelaten;
6° de houder is elektrisch geïsoleerd van het boven­grondse deel van de installatie; het geheel van de bo­vengrondse lei­din­gen wordt stroomop­waarts van deze isolatie elektrisch geaard;
7° het attest van goedkeuring dat de erkende milieu­deskundige afle­vert na kennis genomen te hebben van het onderzoek van de bodemge­steld­heid vermeldt eveneens:
a) de goedkeuring van de bekleding van de houder en van de onder­grondse leidingen, rekening hou­dend met de bodem­ge­steld­heid;
b) de goedkeuring van de keuze van de kathodi­sche be­scher­ming;
c) het resultaat van de sub 5° vermelde meting van de di­ëlek­tri­sche weerstand van de bekleding;
d) de polarisatiepotentiaal van het te beschermen opper­vlak gemeten ten opzichte van de Cu/CuSO4 referentie­lek­tro­de;
8° de erkende milieudeskundige gaat tenminste een­maal per jaar na of de kathodische bescher­ming nog aan de in sub 4° gestel­de eisen vol­doet; indien de milieudes­kundige vaststelt dat de kathodische be­scher­ming niet meer voldoet aan de bepalingen van sub 4° of indien hij twijfels heeft over de goede werking van de katho­di­sche be­scher­ming, gaat hij na of de diëlek­tri­sche weer­stand van de bekleding nog voldoet aan de in sub 4° gestelde eisen; bij vaststel­ling van bescha­diging van de bekle­ding wordt de houder ultrasoon onderzocht om na te gaan of er geen uitwen­dige corrosie is opge­tre­den; in voorko­mend geval dienen pas­sende maatre­gelen getroffen;
9° de exploitant houdt de installatie in goede staat;
10° op tenminste 1 m afstand van de houder wordt een hekwerk uit metaal­draad­vlecht­werk met een mini­mum­hoogte van 2 m aange­bracht; het is verbo­den binnen deze omhei­ning motorvoer­tuigen binnen te laten;
11° de exploitant is verplicht de houder te verwijde­ren, wanneer deze definitief buiten dienst gesteld wordt of de nodige maatregelen te nemen om te voorkomen dat gas in de houder aanwezig blijft, bijvoor­beeld door de houder op te vullen met zand.
```

### flemish-vlarem-ii-1995 p-a04747077dacd459c98c6ed1 (context by lk-0ae9b6ff-3720-4935-afc6-59c61b06b9fd)

```text
§ 2. In de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit kunnen voor het bevoor­raden van motorvoertui­gen die binnen het bedrijf blijven en die ter plaatse met LPG worden bevoorraad, voor­waar­den worden opgelegd die afwijken van de bepa­lin­gen van onder­havige afdeling.
```

### flemish-vlarem-ii-1995 p-76ada976dabee51405961405 (context by lk-0d239501-5d3b-41e2-be46-0388dfc76d6c)

```text
ART. 4.1.13.5. (vanaf 2014-10-02)
...
```

### flemish-vlarem-ii-1995 p-b9df34378171a26e81b9b36d (cited by lk-0d239501-5d3b-41e2-be46-0388dfc76d6c)

```text
ART. 4.4.7.2.2bis. (vanaf 2014-10-02)
Silo's voor de opslag van stuivende stoffen van stuifcategorie SC1 en SC2 worden uitgerust met een stofverwijderingsinstallatie. Er geldt een emissiegrenswaarde voor stof van 10 mg/Nm®.
Voor installaties vergund voor 1 juli 2014, geldt deze bepaling vanaf 1 juli 2017.
```

### flemish-vlarem-ii-1995 p-d2c6233d5f77b873cd28916e (context by lk-0d239501-5d3b-41e2-be46-0388dfc76d6c)

```text
ART. 5.20.3.1. (vanaf 2014-10-02)
...
```

### flemish-vlarem-ii-1995 p-3345515c47d45ce2666b30a7 (context by lk-0d239501-5d3b-41e2-be46-0388dfc76d6c)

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

### flemish-vlarem-ii-1995 p-4a670db8708e3fb17d08efb8 (cited by lk-0d239501-5d3b-41e2-be46-0388dfc76d6c)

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

### flemish-vlarem-ii-1995 p-2a81824dcea2fa57d8d5fe02 (context by lk-0d239501-5d3b-41e2-be46-0388dfc76d6c)

```text
ART. 4.4.7.2.4. (vanaf 2019-10-01)
Informatie over onderhoudsbeurten voor de technische installaties, vermeld in artikel 4.4.7.1.1, § 2, wordt bijgehouden en wordt ter inzage gehouden van de toezichthouder.
```

### flemish-vlarem-ii-1995 p-d022b594267c49b159220165 (context by lk-0d239501-5d3b-41e2-be46-0388dfc76d6c)

```text
ART. 4.4.7.1.1. (vanaf 2013-04-19)
```

### flemish-vlarem-ii-1995 p-87fd1d1174fb9dab07442b57 (cited by lk-0d239501-5d3b-41e2-be46-0388dfc76d6c)

```text
§ 1. De exploitant neemt maatregelen om de stofemissies die afkomstig zijn van de opslag van stuivende stoffen en van installaties waarbij stuivende stoffen worden getransporteerd of behandeld, zo laag mogelijk te houden.
De maatregelen houden rekening met het type en de eigenschappen van de stuivende stoffen of zijn componenten, de (ont)ladingsinstallatie en -methode, de massastroom, de meteorologische omstandigheden, storingen aan installaties en de locatie van de (ont)laadplaats. Ook veiligheidsaspecten worden in rekening gebracht.
```

### flemish-vlarem-ii-1995 p-63fd265cf3468851b75d0c71 (context by lk-0d239501-5d3b-41e2-be46-0388dfc76d6c)

```text
§ 2. De technische installaties die stofemissies kunnen veroorzaken, en de installaties voor de reductie van de stofemissies worden tijdig onderhouden en gecontroleerd om stofemissies te minimaliseren. Stoffilters worden tijdig vervangen om de goede werking te verzekeren.
```

### flemish-vlarem-ii-1995 p-31eb648680af7e78a60457e3 (context by lk-0d239501-5d3b-41e2-be46-0388dfc76d6c)

```text
Voor de berekening van de fugitieve emissie van de apparaten, waarover wordt gerapporteerd in het rapporteringsdocument, vermeld in hoofdstuk VI, wordt de volgende berekeningsmethodiek gehanteerd.
Andere methoden kunnen aanvaard worden indien hiervoor de schriftelijke toestemming van de toezichthoudende overheid werd verkregen.
Berekening fugitieve VOS-emissies per apparaat in kg/uur/apparaat
Voor de jaarlijkse berekening van de fugitieve VOS-emissie per apparaat in kg/uur wordt de correlatiemethode gebruikt. Hierbij worden de emissies per apparaat ingeschat door gebruik te maken van een vergelijking waarin de emissie (uitgedrukt in massa VOS / uur / apparaat) uitgedrukt wordt als een functie van de meetwaarde van een bepaald type apparaat.
De volgende methoden uit het document 'protocol for equipment leaks emission estimates'(EPA- 453/R-95-017) worden hierbij toegepast :
1° de correlation approach;
2° de unit-specific correlation approach.
Berekening jaarlijkse fugitieve VOS-emissies per apparaat in kg/jaar/apparaat
1) De fugitieve emissies van een apparaat in kg/uur/apparaat, berekend volgens bovenstaande methode, moet vermenigvuldigd worden met het aantal werkingsuren van het apparaat in kwestie.
2) Als één meetwaarde beschikbaar is gedurende het jaar dan moet de omrekening naar jaaremissies gebeuren op basis van die ene meetwaarde, waarbij verondersteld wordt dat de afgeleide emissiefactor (kg/uur/apparaat) constant is gedurende het hele jaar.
3) Als twee of meer meetwaarden beschikbaar zijn gedurende het jaar, met name voor en na een reparatie, dan moet het voorbeeld in de onderstaande figuur 1 gevolgd worden als benadering van de jaarlijkse emissie van het betreffende apparaat.
Figuur 1 : Voorbeeld verrekening naar jaaremissies bij een reparatie
(niet opgenomen: figuur)
Berekening jaarlijkse fugitieve VOS-emissies van de inrichting in kg/jaar/apparaat
1) Per type apparaat wordt een inschatting gemaakt van de jaarlijkse fugitieve emissies volgens de bovenvermelde methoden.
2) Als niet alle apparaten van het type werden opgemeten tijdens het jaar, moet het resultaat geëxtrapoleerd worden naar de volledige populatie van dit type.
3) De totale jaarlijkse emissie van de inrichting wordt verkregen door de som te maken van de jaarlijkse emissie van elk type apparaat voor alle apparaten van de inrichting.
HOOFDSTUK VI.
RAPPORTERINGSDOCUMENT
bedrijf:
```

### flemish-vlarem-ii-1995 p-fd355f6b8c5aa3b9e6eca6b0 (cited by lk-0d239501-5d3b-41e2-be46-0388dfc76d6c)

```text
Inrichting:
productie-eenheid:
jaar controle:
toegepaste techniek[1]:
uitvoerder:
toegepast meetprogramma[2]:
type apparaat | aantal gecontroleerde apparaten | aantal apparaten boven herstelcriterium of gevisualiseerd met IR camera | aantal apparaten met meetwaarde groter dan 100.000 ppm [3] | Geschatte fugitieve emissie van alle apparaten [4] (in kg)
| type 1 | type 2 | type 1 | type 2 | type1 | type2 | type 1 | type 2
overige kleppen
regelkleppen open einden
veiligheidskleppen, pompen, compressoren, roerwerken, monsternamepunten
flenzen en andere verbindingen
TOTAAL
[1] EN15446:2008, NTA8399:2015 of een andere methodiek, goedgekeurd door de toezichthouder
[2] paragraaf 4, 5 of 7 van artikel 4.4.6.2.3
[3] alleen in geval van controle met EN15446:2008 in te vullen
[4] voor apparaten, gecontroleerd met behulp van een IR-camera wordt de emissie ingeschat op basis van de laatste controle met EN15446:2008
BIJLAGE 4.4.7.1. (vanaf 2019-10-01)
Bijlage 4.4.7.1. - Indeling stuifgevoelige stoffen in stuifgevoeligheidscategorieën als vermeld in artikel 4.4.7.2.1
Product | Specificatie | Stuifcategorie | Voetnoot
```

### flemish-vlarem-ii-1995 p-dfa05101451144b877e58355 (cited by lk-0d239501-5d3b-41e2-be46-0388dfc76d6c)

```text
Abbrände (pyrietas) | | SC2
Aluinaarde | | SC1
Bariet | | SC1
Bariet (gemalen) | | SC1
Bauxiet | China gecalcineerd | SC1
| gecalcineerd | SC1
| ruw bauxiet | SC3
Bimskies | | SC2
Borax | | SC1
Bodemas | vochtgehalte 30 % | SC2 | 4)
Bruinsteen | | SC2
Calcium Carbid | | SC1
Carborundum | | SC3
Cement | vochtgehalte 0,3 % | SC1 | 5)
| Klinker (grondstof) | SC1
Cokes | steenkoolcokes | SC2
| petroleumcokes, grof | SC2
| petroleumcokes, fijn | SC2
| petroleumcokes, gecalcineerd | SC1
| petroleumcokes oiled/non-oiled | SC2 | 5)
```

### flemish-vlarem-ii-1995 p-ac549ce3116ebb21404893c2 (context by lk-0d239501-5d3b-41e2-be46-0388dfc76d6c)

```text
| fluid cokes | SC1
Derivaten en aanverwante producten | aardappelmeel | SC1
| aardappelschijfjes | SC1
| alfalfapellets | SC1
| amandelmeel | SC1
| appelpulppellets | SC1
| babassupellets | SC1
| babassuschroot | SC1
| beendermeel | SC1
| beenderschroot | SC1
| bierbostelpellets | SC1
| bladmeelpellets | SC1
| boekweitmeel | SC1
| cacaobonen | SC1 | 3)
| corndistillergrainpellets | SC1
| corndistillergrainmeel | SC1
| corncobpellets | SC1
| cornplantpellets | SC1
| citruspellets | SC1
| D.F.G. pellets (maiskiempellets) | SC1
```

### flemish-vlarem-ii-1995 p-b02719ff4d4c63be4aa3f3ed (context by lk-0d239501-5d3b-41e2-be46-0388dfc76d6c)

```text
| sweetpotatopellets | SC1
| tapiochips | SC1
| tapiocabrokjes | SC1
| tapiocapellets, hard | SC1
| tapiocapellets, natives | SC1
| tarwemeel | SC1
| tarwepellets | SC1
| theepellets | SC1
| tucumschroot | SC1
| veevoederpellets | SC1
| zonnebloemzaadpellets | SC1
| zonnebloemzaadschroot | SC1
Dolomiet | brokken | SC3
| gemalen | SC1
Erts | amarilerts, brokken | SC3
| chroomerts | SC2
| ijzererts (zie IJzererts)
| kopererts | SC2
| looderts | SC2
| mangaanerts | SC3 | 1)
```

### flemish-vlarem-ii-1995 p-bba69c450484a67ccd845958 (cited by lk-0d239501-5d3b-41e2-be46-0388dfc76d6c)

```text
| tantalieterts | SC2
| titaanerts (zie Titaan)
| zinkblende | SC2
Ferrochroom, brokken | | SC3
Ferrofosfor, brokken | | SC3
Ferromangaan, brokken | | SC3
Ferrosilicium, brokken | | SC1
Fosfaat | gehalte vrij vocht >4 gew % | SC2
| gehalte vrij vocht <1 gew % | SC1
Gips | | SC1
| gipsstof grof (vochtgehalte 33,5 %) | SC2 | 4)
Glasafval | | SC3
Graan | boekweit | SC1
| gerst (vochtgehalte 4,2 %) | SC1 | 5)
| gort | SC1
| haver | SC3
| haverscreenings | SC1
| kaficorn | SC1
| lijnzaadscreenings | SC1
| maïs | SC1
```

### flemish-vlarem-ii-1995 p-b95b106c96f5ee35348b7ce6 (cited by lk-0d239501-5d3b-41e2-be46-0388dfc76d6c)

```text
| milicorn | SC1
| mout | SC1
| raapzaadscreenings | SC1
| ricehusk | SC1
| rogge | SC1
| rijst | SC3
| sojagrits | SC1
| sorghumzaad | SC1
| tarwe | SC1
Graniet | | SC2 | 4)
Grind
Grof toeslagmateriaal voor de betonmortel en betonproductenindustrie (waaronder grind, lytag, kalksteen, lava, granulaat) | | SC3
Grond | grond (vochtgehalte 4,5 %) | SC2 | 4)
| leemgrond (vochtgehalte 3,6 %) | SC2 | 4)
| veengrond (vochtgehalte 50 %) | SC2 | 5)
| veengrond (vochtgehalte 60 %) | SC3 | 5)
| Klei- en leemgrond | SC2
Hoogovenslakken | | SC2
| slakken (vochtgehalte 0,2 %) | SC2 | 5)
Huisvuil | | ..
```

### flemish-vlarem-ii-1995 p-9a380d236452f66cc3cf9e09 (context by lk-0d239501-5d3b-41e2-be46-0388dfc76d6c)

```text
| linzen | SC1
| lupinezaad | SC1
| paardenbonen | SC1
| sojabonen | SC1
| sojabeanhusk | SC1
| sojascreenings | SC1
| wikken | SC1
Piekijzer | | SC2
Puin | te breken en te zeven - bevochtigbaar | SC2
| te breken en te zeven - niet bevochtigbaar | SC1
Puingranulaat | | SC3 | 5)
Pyrietas | | SC2
Polymeerprodukten | kunststofpoeder | SC1
Potas | | SC1
Puimsteen | | SC3
Roet | | SC1
Schroot | ferrometaal met een belangrijke mate van roestvorming | SC2
| schroot als reststof uit een afvalverbrandingsinstallatie | SC2
Shredderafval | lichte fractie (fluff en fines) en zware fractie | SC2
Shreddervoormateriaal | schroot en metaalhoudende materialen die bestemd zijn om verwerkt te worden in een metaalshredder | SC3 | 1)
```

### flemish-vlarem-ii-1995 p-d088c7e86d113785730a343c (cited by lk-0d239501-5d3b-41e2-be46-0388dfc76d6c)

```text
Sillimaniet | | SC3
Sintels, slakken | | SC2
Sintermagnesiet | | SC1
Soda | | SC1
Suiker | | SC3
Talk | gemalen | SC1
| gebroken | SC1
Tapioca (zie Derivaten)
Titaan | ilmeniet | SC3
| rutiel | SC1
| rutielzand | SC1
| rutielslakken | SC3
Toonaarde (zie Aluinaarde)
Ureum | | SC1
Vanadiumslakken | | SC2
Veltspaat | | SC3
Vermiculiet | brokken | SC1
| gemalen | SC1
Vliegas | vochtgehalte < 1 % | SC2 | 4) 5)
Vloeispaat | | SC3
```

### flemish-vlarem-ii-1995 p-aae6ff484820d53a326d2261 (cited by lk-0d239501-5d3b-41e2-be46-0388dfc76d6c)

```text
Wolastonie | | SC3
Wegenzout | | SC3
Zaden en aanverwante produkten | darizaad | SC1
| kanariezaad | SC3
| kardizaad | SC1
| koolzaad | SC1
| lijnzaad | SC3
| maanzaad | SC3
| millietzaad | SC3
| mosterdzaad | SC3
| negerzaad | SC3
| paricumzaad | SC1
| raapzaad | SC3
| safflowerzaad | SC3
| sesamzaad | SC3
| tamarinzaad | SC1
| zonnebloemzaad | SC3
Zand | fijn zand | SC2
| grof zand (waaronder beton-, metsel- en filterzand voor de betonmortel en betonproductenindustrie) | SC2
| olivinzand | SC2
```

### flemish-vlarem-ii-1995 p-47a5a6205711e214ab9e730b (context by lk-0d239501-5d3b-41e2-be46-0388dfc76d6c)

```text
| rutielzand (zie Titaan)
| speelzand (grof zand, vochtgehalte 2,5 %) | SC2 | 5)
| zilverzand (vochtgehalte 2,0 %) | SC2 | 5)
| zilverzand (vochtgehalte 3,8 %) | SC3 | 5)
| zirconzand | SC1
Zwaarspaat | | SC3
Zwavel | grof | SC2
| Fijn | SC1
Voetnoten
1. geldt voor opslag; laden en lossen SC2
2. geldt voor opslag; laden en lossen SC3
3. voorlopige indeling
4. ingedeeld op basis van meting met methode EPA-microwindtunnel
5. ingedeeld op basis van meting met Lundgrenmethode
BIJLAGE 5. (vanaf 2019-10-01)
Bijlage 5. Inrichtingen als bedoeld in de indelingsrubrieken 17.2 of 48.1.1.1°
Voor gevaarlijke stoffen die vallen onder de gevarencategorieën, opgenomen in kolom 1 van deel 1 van deze bijlage, gelden de drempelwaarden die zijn opgenomen in kolom 2 en 3 van deel 1.
Als een gevaarlijke stof onder deel 1 van deze bijlage valt en ook is opgenomen in deel 2, zijn de drempelwaarden die zijn opgenomen in kolom 2 en 3 van deel 2 van toepassing.
DEEL 1
Categorieën gevaarlijke stoffen
```

### flemish-vlarem-ii-1995 p-7449c19f7a1e012d8e492100 (context by lk-0d239501-5d3b-41e2-be46-0388dfc76d6c)

```text
IJzererts | Beeshoek, fijn erts | SC3 | 1)
| Beeshoek, stuk erts | SC3 | 1)
| Bomi Hill, stuk erts | SC2
| Bong Range pellets | SC3 | 1)
| Bong Range concentraat | SC2 | 2)
| Braz. Nat. erts | SC2
| Carol Lake pellets | SC3 | 1)
| Carol Lake concentraat | SC2 | 2)
| Cassinga, fijn erts | SC2
| Cassinga, stuk erts | SC3 | 1)
| Cassinga pellets | SC3
| Cerro Bolivar erts | SC2
| Coto Wagner erts | SC3 | 2)
| Dannemora erts | SC2
| El Pao, fijn erts | SC2
| Fabrica pellets | SC3 | 1)
| Fabrica Sinter Feed | SC3
| Fabrica Special pellet ore | SC3
| F'Derik Ho | SC2
| Fire Lake pellets | SC3 | 1)
```

### flemish-vlarem-ii-1995 p-e2c17a683d18253824b0bf2e (context by lk-10a9832a-5e8e-4a71-9496-e9da61b37b3a)

```text
ART. 4.2.1.3. (vanaf 2019-10-01)
```

### flemish-vlarem-ii-1995 p-e0e10f44d8d991926264bdb4 (cited by lk-10a9832a-5e8e-4a71-9496-e9da61b37b3a)

```text
§ 1. De lozing van bedrijfsafvalwater in de kunstmatige afvoerwegen voor hemelwater of in het gedeelte van een gescheiden riolering voor de afvoer van hemelwater is verboden, behalve - mits uitdrukkelijke vergunning - indien het bedrijfsafvalwater betreft dat voldoet aan de bijzondere voorwaarden zoals bepaald in de vergunning.
```

### flemish-vlarem-ii-1995 p-b9ec46674464ef73449fedb3 (cited by lk-10a9832a-5e8e-4a71-9496-e9da61b37b3a)

```text
§ 2. De lozing van koelwater, ingedeeld in klasse 1 of 2, is verboden in openbare riolering en collectoren, behalve in het gedeelte van een gescheiden riolering, bestemd voor de afvoer van hemelwater.
```

### flemish-vlarem-ii-1995 p-2d5ecdb1b1193f4e9643fb90 (cited by lk-10a9832a-5e8e-4a71-9496-e9da61b37b3a)

```text
§ 3. De lozing van huishoudelijk afvalwater in de gewone oppervlaktewateren of in een kunstmatige afvoerweg voor hemelwater is verboden, wanneer de openbare weg van openbare riolering is voorzien, tenzij dat uitdrukkelijk anders is vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit en op voorwaarde dat de lozingsvoorwaarden voor lozingen in het individueel te optimaliseren buitengebied, vermeld in subafdeling 4.2.8.1, worden nageleefd.
```

### flemish-vlarem-ii-1995 p-1a4c4b4a236960aa177e98a8 (context by lk-10a9832a-5e8e-4a71-9496-e9da61b37b3a)

```text
§ 4. Een volledige scheiding tussen het afvalwater en het hemelwater, afkomstig van dakvlakken en grondvlakken, is verplicht op het ogenblik dat een gescheiden riolering wordt aangelegd of heraangelegd, tenzij het anders bepaald is in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit of in het uitvoeringsplan.
Voor bestaande gebouwen is de scheiding tussen het afvalwater en het hemelwater, afkomstig van dakvlakken en grondvlakken, enkel verplicht indien daarvoor geen leidingen onder of door het gebouw moeten worden aangelegd.
Onder bestaande gebouwen wordt verstaan: de gebouwen die gebouwd zijn voor de inwerkingtreding van de gewestelijke verordening inzake hemelwaterputten, infiltratievoorzieningen, buffervoorzieningen en gescheiden lozen van afvalwater en hemelwater van 1 oktober 2004, zijnde 1 februari 2005, of de gebouwen die niet het voorwerp van die verordening uitmaken.
```

### flemish-vlarem-ii-1995 p-1e592a5d08a38b4a0855c069 (context by lk-10a9832a-5e8e-4a71-9496-e9da61b37b3a)

```text
ART. 2.4.3.5. (vanaf 2024-10-06)
...
```

### flemish-vlarem-ii-1995 p-c26d8e280186c83daef79937 (cited by lk-10a9832a-5e8e-4a71-9496-e9da61b37b3a)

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

### flemish-vlarem-ii-1995 p-345a438ed7400b87dc66780e (context by lk-10a9832a-5e8e-4a71-9496-e9da61b37b3a)

```text
ART. 4.2.1.2. (vanaf 2025-04-08)
Het mengsel van bedrijfsaf­valwater met huis­houdelijk afvalwa­ter en/of koelwater en/of hemelwater dat niet in aanraking is geweest met verontreinigende stoffen, af­komstig van de­zelfde mi­lieutechni­sche eenheid, dat via een niet-gescheiden rio­leringsnet samen wordt geloosd en zonder dat de ver­schillende deel­stromen apart kun­nen worden ge­con­tro­leerd, wordt integraal beschouwd als be­drijfsaf­val­water. In de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit kunnen in dat geval de emissie­grenswaarden bepaald worden in functie van de verhouding tussen de ver­schillende deelstromen.
Het mengsel van bemalingswater met hemelwater dat niet in aanraking is geweest met verontreinigende stoffen, dat samen wordt geloosd zonder dat de verschillende deelstromen apart kunnen worden gecontroleerd, wordt integraal beschouwd als bemalingswater. In de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit kunnen in dat geval de emissiegrenswaarden bepaald worden op basis van de verhouding tussen de verschillende deelstromen. Voor een bemaling als vermeld in rubriek 53.5 van de indelingslijst, die noodzakelijk is om het gebruik of de exploitatie van constructies of terreinen die al gebouwd waren, mogelijk te maken of te houden, kan in de omgevingsvergunning of de aktename van de melding een werkwijze worden vastgesteld om bij lozing van een gemengde stroom, van bemalingswater en van hemelwater dat niet in aanraking is geweest met verontreinigende stoffen, het aandeel van beide stromen in het totale dag- en jaardebiet en de emissiegrenswaarden te bepalen.
```

### flemish-vlarem-ii-1995 p-a4c71208efb69baa6507bc67 (context by lk-1129938a-9706-4715-98d3-de5154ae4b72)

```text
29.4.1. | gieterijen met gebruik van smeltkroezen, met een totaal inhoudsvermogen van:
a) | 1 dm3 tot en met 1 m3 | 2 | | | | A
b) | meer dan 1 m3 | 1 | M | A | M2 | B
29.4.2. | metaalpoeders (inrichtingen voor het vervaardigen van) | 2 | | | | B
29.4.3. | inrichtingen voor het vervaardigen van metaaloxiden | 1 | M | A | M2 | B
29.5. | metalen of voorwerpen uit metaal (bewerking of behandeling van)
29.5.1. | smederijen
1° smeden met hamers met een slagarbeid van meer dan 50 kilojoule per hamer | 1 | E,M,X | A | M1 | B,S
2° smeden met een smeedpers met een kracht van meer dan 30 meganewton (MN) per pers | 1 | E,M,X | A | M1 | B,S
29.5.2. | Smederijen, andere dan deze vermeld in rubriek 29.5.1, en inrichtingen voor het mechanisch of fysisch behandelen van metalen en het vervaardigen van voorwerpen uit metaal met een geïnstalleerde totale drijfkracht van:
1° | a) | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | 3 | | | | O
b) | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3 | | | | O
2° | a) | meer dan 200 kW, als de inrichting volledig is gelegen in een industriegebied | 2 | T | N | | A
b) | meer dan 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 2 | T | | | A
29.5.3. | inrichtingen voor het thermisch behandelen van metalen of voorwerpen uit metaal met een thermisch vermogen van:
1° | a) | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | 3 | | | | O
b) | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3 | | | | O
2° | a) | meer dan 200 kW tot en met 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 2 | T | | | A
b) | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 2 | T | | | A
3° | a) | meer dan 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 1 | T | B | M2 | B
```

### flemish-vlarem-ii-1995 p-cd3534fa18b591974dfbb630 (cited by lk-1129938a-9706-4715-98d3-de5154ae4b72)

```text
b) | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 1 | T | B | M2 | B
29.5.4. | inrichtingen voor het stralen van metalen of voorwerpen uit metaal of stralen met zand of andere producten (uitgezonderd het stralen van een gebouw of een andere vaste constructie) met een geïnstalleerde totale drijfkracht van:
1° | a) | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | 3 | | | | O
b) | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3 | | | | O
2° | a) | meer dan 200 kW tot en met 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 2 | T | | | A
b) | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 2 | T | | | A
3° | a) | meer dan 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 1 | T | B | M2 | B
b) | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 1 | T | B | M2 | B
29.5.5. | oppervlaktebehandeling, met inbegrip van ontvetting van metalen door middel van een elektrolytisch of chemisch procedé, als de gezamenlijke inhoud van de gebruikte behandelingsbaden en spoelbaden of van de opvangrecipiënten voor de opvang van de gebruikte chemicaliën, als niet gebruikgemaakt wordt van behandelingsbaden en spoelbaden, uit de volgende volumes bestaat: opmerking:
1° | a) | 10 liter tot en met 1000 liter, als de inrichting volledig in een industriegebied ligt | 3
| b) | 10 liter tot en met 300 liter, als de inrichting volledig of gedeeltelijk in een ander gebied dan een industriegebied ligt | 3
2° | a) | meer dan 1000 liter tot en met 5000 liter, als de inrichting volledig in een industriegebied ligt | 2 | | | | A
| b) | meer dan 300 liter tot en met 5000 liter, als de inrichting volledig of gedeeltelijk in een ander gebied dan een industriegebied ligt | 2 | | | | A
3° | meer dan 5000 liter, voor een andere installatie dan de installatie, vermeld in punt 4 | 1 | M | B | M2 | B
4° | meer dan 30.000 liter inhoud van alleen de behandelingsbaden (exclusief spoelbaden) | 1 | M,X | B | M1 | B,S
29.5.6. | aanbrengen van deklagen van gesmolten metaal:
a) | met een verwerkingscapaciteit van meer dan 2 ton ruwstaal per uur | 1 | M,X | B | M1 | B,S
b) | door indompeling, in baden met een vloeibaar metaal (verzinken, vertinnen enzovoort) en met een gezamenlijk inhoudsvermogen van de baden en de spoelbaden:
1° | 10 l tot en met 300 l | 3
2° | meer dan 300 l tot en met 5000 l | 2 | | | | B
```

### flemish-vlarem-ii-1995 p-7e1ca4313060913858131773 (context by lk-1129938a-9706-4715-98d3-de5154ae4b72)

```text
3° | meer dan 5000 l | 1 | | | | B
Er kan overlapping zijn tussen a) en b).
29.5.7. | ontvetten van metalen of voorwerpen van metaal door middel van: opmerkingen:
1° | gehalogeneerde oplosmiddelen of oplosmiddelen met een vlampunt tot en met 55 °C met een totaal inhoudsvermogen van de baden en de spoelbaden of van de opvangrecipiënten voor de opvang van de gebruikte chemicaliën als niet gebruikgemaakt wordt van behandelingsbaden en spoelbaden, van:
a) | 1) | 10 l tot en met 1000 l, als de inrichting volledig is gelegen in een industriegebied | 3 | | | | O
2) | 10 l tot en met 300 l, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3 | | | | O
b) | 1) | meer dan 1000 l tot en met 5000 l, als de inrichting volledig is gelegen in een industriegebied | 2 | | | | B
2) | meer dan 300 l tot en met 5000 l, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 2 | | | | B
c) | meer dan 5000 l | 1 | M | B | M2 | B
2° | andere organische oplosmiddelen met een totaal inhoudsvermogen van de baden en de spoelbaden of van de opvangrecipiënten voor de opvang van de gebruikte chemicaliën als niet gebruikgemaakt wordt van behandelingsbaden en spoelbaden, van:
a) | 1) | 10 l tot en met 1000 l, als de inrichting volledig is gelegen in een industriegebied | 3
2) | 10 l tot en met 300 l, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3
b) | 1) | meer dan 1000 l tot en met 5000 l, als de inrichting volledig is gelegen in een industriegebied | 2 | T | N | | B
2) | meer dan 300 l tot en met 5000 l, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 2 | T | N | | B
c) | meer dan 5000 l | 1 | T | B | M2 | B
29.5.8. | inrichting voor het uitstampen van metalen door middel van springstoffen | 1 | M | B | M2 | O
29.5.9. | [...]
29.5.10. | thermisch reinigen van metalen voorwerpen met het oog op onderhoud of reiniging voor gebruik in de oorspronkelijke functie door middel van pyrolyseovens, wervelbed of gelijkaardige installaties voor het verwijderen van bedekkingsmiddelen en voedingsresten, met een totaal thermisch vermogen van:
1° | tot en met 0,2 MW (vermogen zonder naverbrander of ontstoffing), waarbij: - geen verwijdering van halogeenhoudende stoffen, zoals vinyl, chloropreen, pvc, PVDC, gechloreerde polymeren, teflon, PVDF gebeurt - geen rubbers of viscosehoudende producten verwijderd worden - geen asbestcontaminanten verwijderd worden | 3
2° | Overige
```

### flemish-vlarem-ii-1995 p-0757740560e4a7619726e12c (context by lk-1552a91d-9974-4626-a675-616905e223b6)

```text
ART. 5.6.1.1.8. (vanaf 2015-06-01)
De personen tewerkgesteld in de inrichting zijn op de hoogte van de aard en de gevaaraspecten van de opgeslagen brandbare vloeistoffen en van de te nemen maatregelen bij onregelmatigheden.
De exploitant moet kunnen aantonen dat hij hiertoe de nodige en actuele instructies heeft verstrekt.
Ten minste éénmaal per jaar worden deze instructies door de exploitant geëvalueerd.<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-c80de41d10af3293dd2dcbae (cited by lk-1552a91d-9974-4626-a675-616905e223b6)

```text
ART. 5.6.1.1.12. (vanaf 2015-06-01)
De exploitant beschikt aangaande de bouwbewijzen, keuringen en beproevingen die door deze afdeling zijn voorgeschreven, over attesten waarin de gebruikte codes van goede praktijk, de uitgevoerde controles en de relevante vaststellingen duidelijk vermeld zijn. Hij houdt de vermelde attesten steeds ter beschikking van de toezichthouder.<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-4aeaca627ce4744b4b4277bc (cited by lk-1552a91d-9974-4626-a675-616905e223b6)

```text
ART. 5.6.1.1.13. (vanaf 2015-06-01)
Met behoud van de toepassing van dit hoofdstuk, gebeurt het transport, de plaatsing en de aansluiting van houders volgens de geldende Belgische of Europese normen.
```

### flemish-vlarem-ii-1995 p-da569a922f88b1773fe8e3f6 (context by lk-1552a91d-9974-4626-a675-616905e223b6)

```text
ART. 5.6.1.2.1. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03 p-a9bf651e42ad60929745d4da (context by lk-1552a91d-9974-4626-a675-616905e223b6)

```text
4.3. | c) | andere inrichtingen voor het mechanisch, pneumatisch of elektrostatisch aanbrengen van bedekkingsmiddelen dan de inrichtingen, vermeld in a) en b), met een geïnstalleerde totale drijfkracht van:
4.3. | c) | 1° | | | i) | 5 kW tot en met 25 kW, als de inrichting volledig is gelegen in een industriegebied | | 3 | | | | A
4.3. | c) | 1° | | | ii) | 5 kW tot en met 10 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan het industriegebied, vermeld in i) | | 3 | | | | A
4.3. | c) | 2° | | | i) | meer dan 25 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | | 2 | T | | | A
4.3. | c) | 2° | | | ii) | meer dan 10 kW tot en met 200 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan het industriegebied, vermeld in i) | | 2 | T | | | A
4.3. | c) | 3° | | | | meer dan 200 kW | | 2 | T,G | A | | A
4.4. | inrichtingen voor het thermisch behandelen (bij een temperatuur van 100 °C of meer) van voorwerpen, bedekt met bedekkingsmiddelen, als het inwendige volume van de ovens groter is dan 0,25 m3 | | | | | | | 2 | | | | A
4.5. | opslagplaatsen voor meer dan 10 ton bedekkingsmiddelen, met uitzondering van de opslagplaatsen, vermeld in rubriek 17 en 48 | | | | | | | 2 | T | | | A
4.6. | de oppervlaktebehandeling van stoffen, voorwerpen of producten met behulp van organische oplosmiddelen, in het bijzonder voor het appreteren, bedrukken, het aanbrengen van een laag, het ontvetten, het vochtdicht maken, lijmen, verven reinigen of impregneren, met een verbruikscapaciteit van : Er kan overlapping zijn met deelrubrieken van rubriek 29 en 41
4.6. | a) meer dan 150 kg organisch oplosmiddel per uur | | | | | | | 1 | G,M,T,X | A | M1 | B,S
4.6. | b) meer dan 200 ton per jaar | | | | | | | 1 | G,M,T,X | A | M1 | B,S
5. | Pesticiden (biociden en gewasbeschermingsmiddelen)
5.1. | inrichtingen voor het bereiden of het formuleren van pesticiden | | | | | | | 1 | G,M | A | M2 | B
5.2. | inrichtingen voor het verpakken van pesticiden | | | | | | | 2 | G | | | B
5.3. | opslagplaatsen, met uitzondering van de opslagplaatsen, vermeld in rubriek 17 en 48, voor pesticiden van:
5.3. | 1° | a) | | meer dan 0,5 ton tot en met 1 ton | | | | 3
5.3. | | b) | | meer dan 1 ton tot en met 2 ton | | | | 3 | | | | A
5.3. | 2° | meer dan 2 ton | | | | | | 2 | G,T | | | A
5.4. | [...]
5.5. | fabricage van pesticiden (Onder fabricage in de zin van deze rubriek wordt verstaan de fabricage van de stoffen of groepen stoffen, vermeld in deze rubriek, op industriële schaal door chemische of biologische omzetting.) | | | | | | | 1 | G,M,X | A | M1 | B,S
```

### flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03 p-c91c23bcbc4e1b8c95d727cb (cited by lk-1552a91d-9974-4626-a675-616905e223b6)

```text
5.6. | inrichtingen voor het schoonmaken van apparatuur, met uitzondering van hand- en rugspuitapparatuur, voor de toepassing van gewasbeschermingsmiddelen, die horen bij een inrichting voor de opslag en het behandelen van restvloeistoffen | | | | | | | 2 | G,T
6. | Brandstoffen en brandbare vloeistoffen
6.1. | inrichtingen voor het mechanisch behandelen en verwerken van vaste brandstoffen met een geïnstalleerde totale drijfkracht van:
6.1. | 1° | a) | | | 5 kW tot en met 200 kW, alsde inrichting volledig is gelegen in een industriegebied | | | 3 | | | | O
6.1. | 1° | b) | | | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | 3 | | | | O
6.1. | 2° | a) | | | meer dan 200 kW tot en met 1000 kW, als de inrichting volledig is gelegen in een industriegebied | | | 2 | T | | | A
6.1. | 2° | b) | | | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | 2 | T | | | A
6.1. | 3° | a) | | | meer dan 1000 kW, als de inrichting volledig is gelegen in een industriegebied | | | 1 | T | B | M2 | A
6.1. | 3° | b) | | | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | 1 | T | B | M2 | A
6.2. | opslagplaatsen voor vaste brandstoffen, met uitzondering van de opslagplaatsen, vermeld in rubriek 19.6 en rubriek 48:
6.2. | 1° | in woon- en woonuitbreidingsgebieden, opslagplaatsen met een capaciteit van meer dan 5 ton en met een oppervlakte van:
6.2. | 1° | a) | | | maximaal 2,5 ha | | | 2 | | | | O
6.2. | 1° | b) | | | meer dan 2,5 ha | | | 1 | | B | M2 | A
6.2. | 2° | in andere gebieden, opslagplaatsen met een capaciteit van meer dan 20 ton en met een oppervlakte van:
6.2. | 2° | a) | | | maximaal 10 ha | | | 2 | | | | O
6.2. | 2° | b) | | | meer dan 10 ha | | | 1 | | B | M2 | A
6.3. | [...]
6.4. | opslagplaatsen voor brandbare vloeistoffen met een totale opslagcapaciteit van:
| 1° | | 200 l tot en met 50.000 l uitgezonderd de gezamenlijke opslag van minder dan 5 ton gasolie, diesel, lichte stookolie en gelijkaardige brandstoffen bij de woonfunctie van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt | | | | | 3
| 2° | | meer dan 50.000 l tot en met 5.000.000 l | | | | | 2 | | | | A*
```

### flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03 p-f6349bf9bb4aa7fb25ab0519 (cited by lk-1552a91d-9974-4626-a675-616905e223b6)

```text
| 3° | | meer dan 5.000.000 l | | | | | 1 | | B | M2 | B*
6.5. | brandstofverdeelinstallaties voor motorvoertuigen, namelijk installaties voor het vullen van brandstoftanks van motorvoertuigen met vloeibare koolwaterstoffen, bestemd voor de voeding van de erop geïnstalleerde motor(en):
6.5. | 1° | | inrichtingen met maximaal 2 verdeelslangen | | | | | 3
6.5. | 2° | | overige inrichtingen | | | | | 2 | | B | | B
7. | Chemicaliën (zie ook rubriek 17)
7.1. | Inrichtingen of activiteiten die niet elders ingedeeld zijn voor de productie of behandeling van organische of anorganische chemicaliën, waarbij gebruikgemaakt wordt van:· · distillatie · extractie · solvatie · menging met een jaarcapaciteit:
7.1. | 1° | tot en met 1000 ton | | | | | | 3 | | | | B
7.1. | 2° | van meer dan 1000 ton tot en met 10.000 ton | | | | | | 2 | G | | | B
7.1. | 3° | van meer dan 10.000 ton | | | | | | 1 | G,M | A | M2 | B
7.2. | [...]
7.3. | [...]
7.4. | [...]
7.5. | [...]
7.6. | [...]
7.7. | [...]
7.8. | [...]
7.9. | [...]
7.10. | [...]
7.11. | De fabricage van: (Er kan een overlapping zijn met de deelrubrieken van rubriek 7, 13 en 38. Onder fabricage in de zin van deze rubriek wordt verstaan de fabricage van de stoffen of groepen van stoffen, vermeld in deze rubriek, op industriële schaal door chemische of biologische omzetting.)
7.11. | 1° | organisch-chemische producten, zoals:
```

### flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03 p-c9055f4e3e0f69fb42ba29a5 (context by lk-1552a91d-9974-4626-a675-616905e223b6)

```text
7.11. | | a) | | | eenvoudige koolwaterstoffen (lineaire of cyclische, verzadigde of onverzadigde, alifatische of aromatische) | | | 1 | G,M,X | A | M1 | B,S
7.11. | | b) | | | zuurstofhoudende koolwaterstoffen, zoals alcoholen, aldehyden, ketonen, carbonzuren, esters en mengsels van esters, acetaten, ethers, peroxiden, epoxyharsen | | | 1 | G,M,X | A | M1 | B,S
7.11. | | c) | | | zwavelhoudende koolwaterstoffen | | | 1 | G,M,X | A | M1 | B,S
7.11. | | d) | | | stikstofhoudende koolwaterstoffen, zoals aminen, amiden, nitroso-, nitro- en nitraatverbindingen, nitrillen, cyanaten, isocyanaten | | | 1 | G,M,X | A | M1 | B,S
7.11. | | e) | | | fosforhoudende koolwaterstoffen | | | 1 | G,M,X | A | M1 | B,S
7.11. | | f) | | | halogeenhoudende koolwaterstoffen | | | 1 | G,M,X | A | M1 | B,S
7.11. | | g) | | | Organometaalverbindingen | | | 1 | G,M,X | A | M1 | B,S
7.11. | | h) | | | kunststofmaterialen (polymeren, kunstvezels, cellulosevezels) | | | 1 | G,M,X | A | M1 | B,S
7.11. | | i) | | | synthetische rubber | | | 1 | G,M,X | A | M1 | B,S
7.11. | | j) | | | kleurstoffen en pigmenten | | | 1 | G,M,X | A | M1 | B,S
7.11. | | k) | | | tensioactieve stoffen en tensiden | | | 1 | G,M,X | A | M1 | B,S
7.11. | 2° | anorganisch-chemische producten, zoals:
7.11. | | a) | | | van gassen, zoals ammoniak, chloor of chloorwaterstof, fluor of fluorwaterstof, kooloxiden, zwavelverbindingen, stikstofoxiden, waterstof, zwaveldioxide, carbonylchloride | | | 1 | G,M,X | A | M1 | B,S
7.11. | | b) | | | van zuren, zoals chroomzuur, fluorwaterstofzuur, fosforzuur, salpeterzuur, zoutzuur, zwavelzuur, oleum, zwaveligzuur | | | 1 | G,M,X | A | M1 | B,S
7.11. | | c) | | | van basen, zoals ammoniumhydroxide, kaliumhydroxide, natriumhydroxide | | | 1 | G,M,X | A | M1 | B,S
7.11. | | d) | | | van zouten, zoals ammoniumchloride, kaliumchloraat, kaliumcarbonaat, natriumcarbonaat, perboraat, zilvernitraat | | | 1 | G,M,X | A | M1 | B,S
7.11. | | e) | | | van niet-metalen, metaaloxiden of andere anorganische verbindingen, zoals calciumcarbide, silicium, siliciumcarbide, titaandioxide | | | 1 | G,M,X | A | M1 | B,S
7.11. | 3° | fosfaat-, stikstof- of kaliumhoudende meststoffen (enkelvoudige of samengestelde meststoffen) | | | | | | 1 | G,M,X | A | M1 | B,S
7.11. | 4° | farmaceutische producten met inbegrip van tussenproducten | | | | | | 1 | G,M,X | A | M1 | B,S
7.11. | 5° | explosieven | | | | | | 1 | G,M,X | A | M1 | B,S
```

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-432deb3289d9f7977a22b3e8 (context by lk-1552a91d-9974-4626-a675-616905e223b6)

```text
-« muziek » : alle vormen van muziekemissie, elektronisch versterkt en voortkomend uit blijvende of tijdelijke geluidsbronnen;
- « muziekactiviteit » : elke activiteit, al dan niet ingedeeld, waarbij muziek wordt geproduceerd;
- « bijzondere gelegenheid » : zoals kermis, carnaval, muziekfestival, fuif, schoolfeest, jaarfeest van een vereniging, huwelijksfeest, jubileumviering en andere bijzondere feesten en festiviteiten;
-"drempelwaarde": waarde van Lden of Lnight, en waar passend Lday en Levening, als bepaald door de Vlaamse Regering, bij overschrijding waarvan de bevoegde instanties beperkingsmaatregelen in overweging nemen of opleggen; de drempelwaarden kunnen verschillend zijn voor verschillende typen lawaai (lawaai door weg-, spoorweg- of luchtverkeer, industrielawaai enz.), verschillende omgevingen en verschillende gevoeligheden van bevolkingsgroepen voor lawaai; zij kunnen ook verschillend zijn voor bestaande en nieuwe situaties (bij verandering van de situatie wat de geluidsbron of het omgevingsgebruik betreft);
Voorwaarden voor laad- en losverrichtingen voor bepaalde inrichtingen, ingedeeld volgens rubriek 16.3.1 (afdeling 4.5.7)
1° laad- en losverrichtingen : de verrichtingen die bestaan uit het laden en lossen van goederen én het manoeuvreren van de vrachtwagen om de inrichtingen, vermeld in artikel 4.5.7.0.1, te bevoorraden;
2° het laden en lossen van goederen : het laden en lossen van goederen uit een geparkeerde vrachtwagen aan de bedrijfseigen laad- en losplaats, inclusief de handelingen die dit mogelijk moeten maken, zoals het openen en sluiten van deuren en poorten. Pauzes en andere onderbrekingen worden hierbij niet omvat;
3° manoeuvreren van de vrachtwagen : de bewegingen en manoeuvres van de vrachtwagen op het perceel of de percelen, gebruikt door de inrichting, met als doel de bedrijfseigen laad- en losplaats te bereiken om goederen te laden en te lossen of het terrein na het laden en lossen van goederen aan de laad- en losplaats te verlaten, inclusief het stilleggen en het opstarten van de motor en het stationair draaien van de motor in afwachting van de uitvoering van bewegingen en manoeuvres;
4° dagrand :
a) ochtenddagrand : de periode van 6 tot 7 uur;
b) avonddagrand : de periode van 19 tot 23 uur;
5° een inpandige laad- en losplaats : een laad- en losplaats in een afgesloten gebouw, waarbij de volledige vrachtwagen in dat gebouw geparkeerd wordt en waarbij goederen alleen geladen en gelost worden als de toegangspoorten van het gebouw gesloten zijn;
6° een overdekte laad- en losplaats : een laad- en losplaats met een overkapping die altijd minstens de volledige laadruimte van de vrachtwagen overdekt;
7° een laad- en losplaats in open lucht : een laad- en losplaats die geen overdekte of inpandige laad- en losplaats is;
8° laad- en losverrichtingen met geluidsarm materieel : de laad- en losverrichtingen waarbij materiaal gebruikt wordt overeenkomstig de criteria, vermeld in bijlage 4.5.7.4;
9° één belevering : de uitvoering van laad- en losverrichtingen waarbij één vrachtwagen de inrichting bevoorraadt met één lading van goederen;
10° de dichtstbijzijnde woningen : de woningen waar ter hoogte van de ramen het hoogste geluidsniveau wordt verwacht ten gevolge van de laad- en losverrichtingen;
DEFINITIES GENETISCH GEMODIFICEERDE EN/OF PATHOGENE ORGANISMEN
- "pathogeen micro-organisme of organisme": het geheel van menselijke, fytopathogene en zoöpathogene agentia van risiconiveau 2, 3 en 4, bedoeld in artikel 5.51.3.1, § 2, van dit besluit;
- "organismen die zich actief kunnen verspreiden": de eukaryoten die behoren tot de insecten, de ongewervelde dieren, de vissen, de vogels, de knaagdieren, de lagomorfen en de planten die kunnen bestuiven;
```

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-7b65af48da4eb66b8d6bf2f2 (cited by lk-1552a91d-9974-4626-a675-616905e223b6)

```text
- "ongeval": elk incident tijdens het ingeperkt gebruik waarbij onbedoeld een significante hoeveelheid pathogene en/ of genetisch gemodificeerde micro-organismen of organismen vrijkomt waardoor de menselijke gezondheid of het milieu onmiddellijk of op termijn in gevaar kan worden gebracht.
- "gebruiker" : elke natuurlijke of rechtspersoon die verantwoordelijk is voor het ingeperkte gebruik van GGO's of pathogene organismen;
- "genetisch gemodificeerd micro-organisme (GGM) of organisme (GGO)" : een micro-organisme of een organisme waarvan het genetische materiaal gewijzigd is op een wijze die van nature of door voortplanting of natuurlijke recombinatie niet mogelijk is. Volgens deze definitie vindt genetische modificatie plaats als een van de technieken, vermeld in bijlage 1.5.1.1. A, deel 1, wordt toegepast, met uitzondering van de technieken, opgesomd in bijlage 1.5.1.1. A, deel 2;
- "technisch deskundige" : de sectie Bioveiligheid en Biotechnologie van het Wetenschappelijk Instituut voor Volksgezondheid (SBB), vermeld in artikel 4 van het samenwerkingsakkoord van 25 april 1997 tussen de Federale Staat en de Gewesten betreffende de administratieve en wetenschappelijke coördinatie inzake bioveiligheid, die conform artikel 12, § 2, van het voormelde samenwerkingsakkoord, op basis van een bevoegdheidsdelegatie de evaluatie van de bioveiligheid uitvoert;
- "bevoegde instantie" : de afdeling milieu, bevoegd voor de omgevingsvergunning.
DEFINITIES GEVAARLIJKE PRODUCTEN EN BRANDBARE VLOEISTOFFEN (Hoofdstukken 4.1., 5.17. en 6.5. en afdelingen 5.6.2 en 5.6.3)
- ALGEMENE DEFINITIES
1° brandbare vloeistoffen : de vloeistoffen die op basis van de etikettering niet gekenmerkt zijn door een gevarenpictogram volgens de CLP-verordening met een vlampunt hoger dan 60 ° C tot maximaal 250 ° C, of de vloeibare brandstoffen die op basis van de etikettering niet gekenmerkt zijn door gevarenpictogram GHS02 volgens de CLP-verordening met een vlampunt hoger dan 60 ° C tot maximaal 250 ° C;
2° CLP-verordening : verordening (EG) nr. 1272/2008 van het Europees Parlement en de Raad van 16 december 2008 betreffende de indeling, etikettering en verpakking van stoffen en mengsels tot wijziging en intrekking van de Richtlijnen 67/548/EEG en 1999/45/EG en tot wijziging van Verordening (EG) nr. 1907/2006;
3° gevaarlijke gassen : de samengeperste, vloeibaar gemaakte, in oplossing gehouden of sterk gekoelde vloeibare gassen volgens de CLP-verordening;
4° gevaarlijke producten : de stoffen en mengsels, vermeld in artikel 3 van de CLP-verordening;
5° gevarencategorie : een onderverdeling naar de ernst van het gevaar binnen elke gevarenklasse op basis van de criteria volgens de CLP-verordening;
6° gevarenklasse : de aard van het fysische, gezondheids- of milieugevaar, volgens de CLP-verordening;
7° gevarenpictogram : de grafische voorstelling die bestaat uit een symbool en andere grafische elementen, zoals een kader, een achtergrondpatroon of -kleur, bedoeld om specifieke informatie over het gevaar in kwestie te verstrekken, volgens de CLP-verordening;
8° opslagplaats : de ruimten of plaatsen in gebouwen, ondergronds of in de openlucht, waarin de gevaarlijke producten of de brandbare vloeistoffen, vermeld in dit besluit, in vaste houders, in verplaatsbare recipiënten of onverpakt zijn opgeslagen in een hoeveelheid die het dagverbruik per 24 uur overschrijdt. Daarbij wordt verstaan onder :
a) vaste houders : de houders die worden gevuld of bijgevuld op de plaats van gebruik;
b) verplaatsbare recipiënten : de houders die worden gevuld of bijgevuld op een andere plaats dan de plaats van gebruik;
De volgende ruimten of plaatsen worden niet beschouwd als opslagplaats als vermeld in punt 8° :
a) transportvoertuigen;
b) fabricagetoestellen waarin de producten een bewerking moeten ondergaan, en de pompen en buffervaten, gekoppeld aan de productie;
```

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-ee0fe76b5c0553a5cfea86c9 (context by lk-1552a91d-9974-4626-a675-616905e223b6)

```text
c) winkelruimten, voor het publiek toegankelijk, voor de verkoop van gevaarlijke producten in verpakkingen met een inhoudsvermogen van maximaal 30 l of 30 kg, met uitzondering van producten, gekenmerkt door gevarenpictogram GHS01;
d) geïntegreerde brandstoftanks bij vast opgestelde motoren, zoals bij aggregaten, pompen, noodgeneratoren en dergelijke, met een maximale waterinhoud van 2000 l;
e) de vaste houders (onder andere bladdertanks) voor de opslag van blus- of schuimmiddelen, aangesloten op een blus- of sprinklerinstallatie;
Gevaarlijke gassen
- "open opslagplaats": een opslagplaats in open lucht of in een ruimte die maximum voor drie vierde van de omtrek van de opslagplaats gesloten is;
- "gesloten opslagplaats": een opslagplaats in een gesloten lokaal of in een ruimte die voor meer dan drie vierde van de omtrek van de opslagplaats gesloten is;
- "opslagcapaciteit": het totaal waterinhoudsvermogen van de recipiënten, zowel de volle als de ledige, die maximaal opgeslagen worden zoals opgegeven in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit of in de melding;
- "stockeringszone": in de inrichting voorziene zone voor het stockeren van verplaatsbare recipiënten;
- "veiligheidsscherm (opslag van gassen in verplaatsbare recipiënten)": scherm dat tot doel heeft de opslagplaats voor een brand van buitenaf te beschermen; het gaat ofwel om een tussenmuur ofwel om één of meerdere muren van de opslagplaats of de stockeringszone.
- "inhoudsvermogen van de houders": hun waterinhoudsvermogen;
- "veiligheidsscherm (opslag van gassen in vaste houders)":
a) voor opslagplaatsen met een gezamenlijk waterinhoudsvermogen van meer dan 3000 l: wand of muur ofwel van metselwerk met een dikte van tenminste 18 cm, ofwel van beton met een dikte van tenminste 10 cm, ofwel van enig ander materiaal met een dikte die een equivalente vuurweerstandscoëfficient heeft; dit scherm heeft een hoogte van minimaal 2 m en moet de maximale hoogte van de gashouder met minimaal 0,5 m overschrijden;
b) Voor opslagplaatsen met een gezamenlijk waterinhoudsvermogen tot en met 3000 l: dicht en onbrandbaar scherm; dit scherm heeft een hoogte van minimaal 2 m en moet de maximale hoogte van de gashouder met minimaal 0,5 m overschrijden. “;
- “lpg-reservoir”: vaste houder voor de opslag van onder druk vloeibaar gemaakte petroleumgassen, zijnde gassen of mengsels van gassen die rechtstreeks kunnen gevormd worden uit de raffinage van ruwe olie.
Gevaarlijke vloeistoffen en vaste stoffen en brandbare vloeistoffen
- "vlampunt": temperatuur, bepaald volgens de voorschriften van de normen NBN T 52-900, NBN t 52-110 en NBN T 52.075;
- "niet-brandbare materialen": een materiaal wordt niet-brandbaar genoemd (NBN S21-201) wanneer het geen enkel uitwendig verschijnsel van merkbare warmte-ontwikkeling vertoont tijdens een genormaliseerde proef waarbij het aan een voorgeschreven verhitting blootgesteld wordt;
- "vloeistofdicht/ondoordringbaar": met een zodanig kleine doorlatendheid ten opzichte van de te weerhouden producten dat verontreiniging van bodem, grond- en oppervlaktewater uitgesloten is;
- "inkuiping": een kuipvormige uitgevoerde vloeistofdichte constructie uit niet-brandbare materialen, die in staat is om de lekvloeistof te weerhouden; onder deze definitie valt tevens de "opvanglade" bedoeld in het besluit van de Vlaamse regering van 27 maart 1985 houdende reglementering van de handelingen binnen de waterwingebieden en de beschermingszones;
- "groeve": een ondergrondse constructie in metselwerk of beton die geen deel uitmaakt van een gebouw en die begrensd is door een vloer, wanden en eventueel een dakplaat, waarin houders zijn geplaatst en die in staat is om de lekvloeistof te weerhouden, derwijze opgevat dat:
```

### flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03 p-1da3ef29fe149a95025b832b (context by lk-1552a91d-9974-4626-a675-616905e223b6)

```text
16.3. | | | | a) 5 kW tot en met 200 kW | | | 3
16.3. | | | | b) meer dan 200 kW | | | 2 | T
16.3. | 3° Installaties voor de vloeibaarmaking van koolstofdioxide, inclusief bijhorende installaties voor de zuivering van koolstofdioxide, voor het vervoer van koolstofdioxidestromen voor geologische opslag | | | | | | 1 | N, Yk | | M1
16.4. | inrichtingen voor het niet-huishoudelijk vullen van verplaatsbare recipiënten en voor de bevoorrading van motorvoertuigen, met uitzondering van de inrichtingen, vermeld in rubriek 16.9, met:
16.4. | 1° | gevaarlijke gassen, op basis van de etikettering gekenmerkt door het gevarenpictogram GHS02 ( ) of GHS06 ( ) | | | | | 1 | | B | M2
16.4. | 2° | andere gassen dan de gevaarlijke gassen, vermeld in punt 1° | | | | | 2
16.4. | Opmerking Onder “gekenmerkt zijn door een gevarenpictogram” wordt verstaan: a) het voorkomen van een of meer van de gevarenpictogrammen GHS01 tot en met GHS09, als etiketteringselement op het etiket b) het voorkomen van een of meer van de gevarenpictogrammen GHS01 tot en met GHS09, als etiketteringselement in hoofdstuk 2 van het veiligheidsinformatieblad.
16.5. | ontspanningsstations voor gassen, met een maximumdebiet van meer dan 20.000 Nm3/h | | | | | | 1 | | B | M2
16.6. | gasautoklaven met een inhoudsvermogen van:
16.6. | 1° | 25 tot en met 500 l | | | | | 2 | | N
16.6. | 2° | meer dan 500 l | | | | | 1 | | N
16.7. | […]
16.8. | […]
16.9. | aardgas:
16.9. | a) | inrichting voor de bovengrondse opslag of overslag van aardgas, niet ingedeeld in rubriek 17 met een opslagcapaciteit:
16.9. | a) | 1° | | tot en met 1000 m³ | | | 3
16.9. | a) | 2° | | van meer dan 1000 m³ tot en met 10.000 m³ | | | 2
16.9. | a) | 3° | | van meer dan 10.000 m³ | | | 1 | | A | M2
16.9. | b) | ondergronds aangelegde opslagplaatsen van aardgas, niet ingedeeld in rubriek 17 | | | | | 1 | E,N | A | M2
16.9. | c) | niet voor publiek toegankelijke aardgasaflevereenheden ("homecompressors") met een totale capaciteit tot en met 20 Nm³/uur aanzuigzijdig debiet | | | | | 3
```

### flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03 p-628a88590184136c92f453f6 (cited by lk-1552a91d-9974-4626-a675-616905e223b6, lk-2a2ca13d-80ad-407d-9928-14c72c57f101)

```text
16.9. | d) | niet voor publiek toegankelijke aardgasafleverinstallaties met een totale capaciteit tot en met 20 Nm³/uur aanzuigzijdig debiet en een maximale aardgasopslag met een waterinhoud tot en met 3000 l | | | | | 2
16.9. | e) | andere inrichtingen voor de bevoorrading van motorvoertuigen met aardgas dan de inrichtingen, vermeld in rubriek 16.9, c), en 16.9, d) | | | | | 1 | | B | M2
| f) | commerciële winning van aardgas als de gewonnen hoeveelheid meer dan 500.000 Nm³ aardgas per dag bedraagt | | | | | 1 | E,N | A | M2
| g) | winning van andere koolwaterstoffen dan de gasvormige koolwaterstoffen, vermeld in rubriek 16.9, f), zoals gedefinieerd in artikel 2, 2°, van het decreet van 8 mei 2009 betreffende de diepe ondergrond | | | | | 1 | E,N | A | M2
16.10. | ondergrondse opslag van gasvormige brandstoffen met een opslagcapaciteit :
16.10. | 1° | tot en met 1000 m3 | | | | | 3
16.10. | 2° | van meer dan 1000 m3 tot en met 10.000 m3 | | | | | 2
16.10. | 3° | van meer dan 10.000 m3 | | | | | 1 | | A | M2
16.11. | ondergrondse opslag van koolstofdioxide: opslaglocaties als vermeld in het decreet van 8 mei 2009 betreffende de diepe ondergrond | | | | | | 1 | N,W,Yk | | M1
16.12. | installaties die met het oog op de geologische opslag overeenkomstig het decreet van 8 mei 2009 betreffende de diepe ondergrond of richtlijn 2009/31/EG van het Europees Parlement en de Raad van 23 april 2009 betreffende de geologische opslag van kooldioxide en tot wijziging van Richtlijn 85/337/EEG van de Raad, de Richtlijnen 2000/60/EG, 2001/80/EG, 2004/35/EG, 2006/12/EG en 2008/1/EG en Verordening (EG) nr. 1013/2006 van het Europees Parlement en de Raad:
16.12. | 1° koolstofdioxidestromen afvangen | | | | | | 1 | N | A | M2
16.12. | 2° koolstofdioxidestromen afvangen, afkomstig van installaties die met een X zijn aangeduid in de vierde kolom van de indelingslijst | | | | | | 1 | M,N,X | A | M1
16.12. | 3° broeikasgassen afvangen, afkomstig van installaties die met een Y zijn aangeduid in de vierde kolom van de indelingslijst | | | | | | 1 | N,Yk | A | M1
17. | Gevaarlijke stoffen Voor de toepassing van deze rubriek worden als “gevaarlijke producten” beschouwd de stoffen en de mengsels, vermeld in de CLP-verordening. Als uitzondering daarop vallen alle aerosolen waarop minstens een gevarenpictogram is aangebracht, echter altijd onder deze rubriek. De aerosolen worden alleen ingedeeld in rubriek 17.1.1 en, in voorkomend geval, ook in rubriek 17.2. Met uitzondering van rubriek 17.2 vallen onder de toepassing van deze rubriek alleen de gevaarlijke producten die gekenmerkt worden door minstens een gevarenpictogram als etiketteringselement volgens de CLP-verordening. Onder “gekenmerkt zijn als gevaarlijk product door minstens één gevarenpictogram” wordt verstaan: a) het voorkomen van een of meer van de gevarenpictogrammen GHS01 tot en met GHS09, als etiketteringselement op het etiket b) het voorkomen van een of meer van de gevarenpictogrammen GHS01 tot en met GHS09, als etiketteringselement in hoofdstuk 2 van het veiligheidsinformatieblad. Voor een gevaarlijke vloeistof of vaste stof die op basis van etikettering gekenmerkt wordt door verschillende gevarenpictogrammen, geldt in subrubriek 17.3 een meervoudige subrubricering. Voor de subrubricering van vloeibare brandstoffen moet evenwel uitsluitend met het gevarenpictogram GHS02 rekening gehouden worden. Vloeibare brandstoffen die niet gekenmerkt worden door gevarenpictogram GHS02, worden ingedeeld in rubriek 6.4 in plaats van in rubriek 17.3.
17.1. | opslagplaatsen voor aerosolen waarop minstens één gevarenpictogram is aangebracht, en opslagplaatsen voor gevaarlijke gassen
17.1.1. | opslagplaatsen voor aerosolen waarop minstens één gevarenpictogram is aangebracht, met uitzondering van de opslagplaatsen, vermeld in rubriek 48, met een gezamenlijke netto-inhoud van:
| 1° | 300 liter tot en met 3000 liter | | | | | 3
| 2° | meer dan 3000 liter tot en met 30.000 liter | | | | | 2 | T
| 3° | meer dan 30.000 liter | | | | | 1 | T | B | M2
17.1.2. | opslagplaatsen voor gevaarlijke gassen, met uitzondering van de opslagplaatsen, vermeld in rubriek 17.1.1
```

### flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03 p-eebc543041c06a7aaa448dce (cited by lk-1552a91d-9974-4626-a675-616905e223b6, lk-2a2ca13d-80ad-407d-9928-14c72c57f101)

```text
17.1.2.1. | opslagplaatsen voor gevaarlijke gassen in verplaatsbare recipiënten, met uitzondering van de opslagplaatsen, vermeld in rubriek 48, met een gezamenlijk waterinhoudsvermogen van: Opmerking: De gebruikte verplaatsbare recipiënten moeten worden meegeteld voor de bepaling van het gezamenlijke waterinhoudsvermogen. Verplaatsbare recipiënten aangeschakeld aan verplaatsbare verbruikstoestellen, worden niet meegeteld. Verplaatsbare recipiënten aangeschakeld aan vaste verbruikstoestellen, worden evenmin meegeteld als het waterinhoudsvermogen van de recipiënt of van de flessenbatterij minder dan 300 liter bedraagt.
17.1.2.1. | 1° | 300 liter tot en met 1000 liter | | | | | 3
17.1.2.1. | 2° | meer dan 1000 liter tot en met 10.000 liter | | | | | 2 | T
17.1.2.1. | 3° | meer dan 10.000 liter | | | | | 1 | T | B | M2
17.1.2.2. | opslagplaatsen voor gevaarlijke gassen in vaste reservoirs, uitgezonderd de opslagplaatsen van drukvaten die deel uitmaken van compressoren, en uitgezonderd buffervaten (reserve aan koelmiddel in een opslagtank waarvan de afnameleiding afgesloten is van het koelcircuit, is wel ingedeeld), met een gezamenlijk waterinhoudsvermogen:
17.1.2.2. | 1° | tot en met 3000 liter | | | | | 3
17.1.2.2. | 2° | van meer dan 3000 liter tot en met 10.000 liter | | | | | 2 | T
17.1.2.2. | 3° | van meer dan 10.000 liter | | | | | 1 | T | B | M2
17.2. | inrichtingen met risico’s voor zware ongevallen, waarbij gevaarlijke stoffen zijn betrokken (EU-richtlijn 2012/18/EU van 4 juli 2012 betreffende de beheersing van de gevaren van zware ongevallen waarbij gevaarlijke stoffen zijn betrokken)
17.2.1. | inrichting waar gevaarlijke producten in hoeveelheden die gelijk zijn aan of groter zijn dan de hoeveelheid, vermeld in bijlage 5, deel 1 en 2, kolom 2, bij dit besluit, aanwezig zijn, in voorkomend geval gebruikmakend van de sommatieregel, vermeld in noot 4 bij bijlage 5, deel 1 en deel 2 noot: lagedrempelinrichting | | | | | | 1 | G | A | M2 | B
17.2.2. | VR-plichtige inrichting waar gevaarlijke producten in hoeveelheden die gelijk zijn aan of groter zijn dan de hoeveelheid, vermeld in bijlage 5, deel 1 en 2, kolom 3, bij dit besluit, aanwezig zijn, in voorkomend geval gebruikmakend van de sommatieregel, vermeld in noot 4 bij bijlage 5, deel 1 en deel 2 noot: hogedrempelinrichting | | | | | | 1 | G | A | M2 | B
17.3. | opslagplaatsen voor gevaarlijke vloeistoffen en vaste stoffen, met uitzondering van de opslagplaatsen, vermeld in rubriek 17.1, 17.4 en rubriek 48 opmerking De omschrijving van de rubrieken wordt telkens voorafgegaan door een titel die de rubriek zo accuraat mogelijk duidt. Die titel geeft een eerste indicatie van de draagwijdte van de subrubriek, maar moet altijd nader gespecificeerd worden aan de hand van gevarenpictogram GHS01 tot en met GHS09.
17.3.1. | ontploffingsgevaarlijke vloeistoffen en vaste stoffen opslagplaatsen voor vloeistoffen en vaste stoffen op basis van etikettering, gekenmerkt door het gevarenpictogram GHS01 ( ), met een gezamenlijke opslagcapaciteit van:
17.3.1. | 1° | meer dan1 kg tot en met 100 kg | | | | | 3
17.3.1. | 2° | meer dan 100 kg tot en met 1 ton | | | | | 2 | | | | A
17.3.1. | 3° | meer dan 1 ton | | | | | 1 | G | B | M2 | B
17.3.2. | brandgevaarlijke vloeistoffen en vaste stoffen opslagplaatsen voor vloeistoffen en vaste stoffen op basis van etikettering, gekenmerkt door het gevarenpictogram GHS02 ( )
17.3.2.1. | ontvlambare vloeistoffen van gevarencategorie 3
17.3.2.1.1. | gasolie, diesel, lichte stookolie en gelijkaardige vloeistoffen met een vlampunt ≥ 55 °C met een gezamenlijke opslagcapaciteit van:
17.3.2.1.1. | 1° | a) | | | 5 ton tot en met 20 ton als de inrichting hoort bij de woonfunctie van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt | | 3
```

### flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03 p-979e99f35465cf5f126c90a1 (cited by lk-1552a91d-9974-4626-a675-616905e223b6, lk-2a2ca13d-80ad-407d-9928-14c72c57f101)

```text
17.3.2.1.1. | | b) | | | 100 kg tot en met 20 ton voor andere inrichtingen dan de inrichtingen, vermeld in punt a | | 3
17.3.2.1.1. | 2° | meer dan 20 ton tot en met 500 ton | | | | | 2 | | | | A*
17.3.2.1.1. | 3° | meer dan 500 ton | | | | | 1 | | B | M2 | B*
17.3.2.1.2. | overige ontvlambare vloeistoffen van gevarencategorie 3 met een gezamenlijke opslagcapaciteit van:
17.3.2.1.2. | 1° | 100 kg tot en met 10 ton | | | | | 3
17.3.2.1.2. | 2° | meer dan 10 ton tot en met 200 ton | | | | | 2 | | | | A
17.3.2.1.2. | 3° | meer dan 200 ton | | | | | 1 | | B | M2 | B
17.3.2.2. | ontvlambare vloeistoffen van gevarencategorie 1 en 2 met een gezamenlijke opslagcapaciteit van:
17.3.2.2. | 1° | | | | 50 kg tot en met 2 ton | | 3
17.3.2.2. | 2° | a) | | | meer dan 2 ton tot en met 90 ton voor opslag in uitsluitend ondergrondse houders | | 2 | | | | A
17.3.2.2. | | b) | | | meer dan 2 ton tot en met 50 ton, als de inrichting volledig is gelegen in industriegebied voor de opslag in bovengrondse houders of een combinatie van bovengrondse en ondergrondse houders | | 2 | | | | A*
17.3.2.2. | | c) | | | meer dan 2 ton tot en met 30 ton, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied voor de opslag in bovengrondse houders of een combinatie van bovengrondse en ondergrondse houders | | 2 | | | | A*
17.3.2.2. | 3° | a) | | | meer dan 90 ton voor opslag in uitsluitend ondergrondse houders | | 1 | | B | M2 | B
17.3.2.2. | | b) | | | meer dan 50 ton, als de inrichting volledig is gelegen in industriegebied voor de opslag in bovengrondse houders of een combinatie van bovengrondse en ondergrondse houders | | 1 | | B | M2 | B*
17.3.2.2. | | c) | | | meer dan 30 ton, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied voor de opslag in bovengrondse houders of een combinatie van bovengrondse en ondergrondse houders | | 1 | | B | M2 | B*
17.3.2.3. | overige brandgevaarlijke vloeistoffen en vaste stoffen, niet vermeld in rubriek 17.3.2.1 en 17.3.2.2, met een gezamenlijke opslagcapaciteit van:
17.3.2.3. | 1° | a) | | | 50 kg tot en met 1 ton, als de inrichting volledig is gelegen in industriegebied | | 3
17.3.2.3. | | b) | | | 50 kg tot en met 500 kg, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | 3
17.3.2.3. | 2° | a) | | | meer dan 1 ton tot en met 50 ton, als de inrichting volledig is gelegen in industriegebied | | 2 | | | | A*
17.3.2.3. | | b) | | | meer dan 500 kg tot en met 50 ton, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | 2 | | | | A*
```

### flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03 p-3fa0e166a226a0e54c523dab (context by lk-1552a91d-9974-4626-a675-616905e223b6, lk-1c82e5bc-2b53-4b32-ba07-a4ae22eb7fb5)

```text
17.3.2.3. | 3° | meer dan 50 ton | | | | | 1 | | B | M2 | B*
17.3.3. | oxiderende vloeistoffen en vaste stoffen opslagplaatsen voor vloeistoffen en vaste stoffen op basis van etikettering, gekenmerkt door het gevarenpictogram GHS03 ( ), met een gezamenlijke opslagcapaciteit van:
17.3.3. | 1° | a) | | 200 kg tot en met 20 ton, als de inrichting volledig is gelegen in industriegebied | | | 3
17.3.3. | 1° | b) | | 200 kg tot en met 2 ton, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | 3
17.3.3. | 2° | a) | | meer dan 20 ton tot en met 50 ton, als de inrichting volledig is gelegen in industriegebied | | | 2 | | | | A
17.3.3. | 2° | b) | | meer dan 2 ton tot en met 50 ton, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | 2 | | | | A
17.3.3. | 3° | meer dan 50 ton | | | | | 1 | | B | P, M2 | B
17.3.4. | bijtende vloeistoffen en vaste stoffen opslagplaatsen voor vloeistoffen en vaste stoffen op basis van etikettering, gekenmerkt door het gevarenpictogram GHS05 ( ), met een gezamenlijke opslagcapaciteit van:
17.3.4. | 1° | a) | | 200 kg tot en met 20 ton, als de inrichting volledig is gelegen in industriegebied | | | 3
17.3.4. | 1° | b) | | 200 kg tot en met 2 ton, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | 3
17.3.4. | 2° | a) | | meer dan 20 ton tot en met 100 ton, als de inrichting volledig is gelegen in industriegebied | | | 2 | | | | A
17.3.4. | 2° | b) | | meer dan 2 ton tot en met 100 ton, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | 2 | | | | A
17.3.4. | 3° | meer dan 100 ton | | | | | 1 | | B | M2 | B
17.3.5. | giftige vloeistoffen en vaste stoffen opslagplaatsen voor vloeistoffen en vaste stoffen op basis van etikettering, gekenmerkt door het gevarenpictogram GHS06 ( ), met een gezamenlijke opslagcapaciteit van:
17.3.5. | 1° | a) | 10 kg tot en met 2 ton, als de inrichting volledig is gelegen in industriegebied | | | | 3
17.3.5. | | b) | 10 kg tot en met 200 kg, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | | 3
17.3.5. | 2° | a) | meer dan 2 ton tot en met 5 ton, als de inrichting volledig is gelegen in industriegebied | | | | 2 | | | | A
17.3.5. | | b) | meer dan 200 kg tot en met 5 ton, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | | 2 | | | | A
| 3° | meer dan 5 ton | | | | | 1 | G | B | M2 | B
17.3.6. | schadelijke vloeistoffen en vaste stoffen opslagplaatsen voor vloeistoffen en vaste stoffen op basis van etikettering, gekenmerkt door het gevarenpictogram GHS07 ( ) met een gezamenlijke opslagcapaciteit van:
```

### flemish-vlarem-ii-1995 p-201430e6108c892b7088d560 (context by lk-1897df65-3477-4f58-8505-ffa5150911d7)

```text
§2. Nabij de vulopening en nabij het mangat worden de volgende aanduidingen duidelijk en leesbaar aangebracht:
1° het nummer van de houder;
2° de naam of de codenummers of -letters van de opgeslagen brandbare vloeistof;
3° het waterinhoudsvermogen van de houder.
Deze paragraaf is niet van toepassing op opslagplaatsen voor brandbare vloeistoffen die uitsluitend bestemd zijn voor de verwarming van gebouwen.
```

### flemish-vlarem-ii-1995 p-d6eb4f121fc17f4de327100e (cited by lk-1897df65-3477-4f58-8505-ffa5150911d7)

```text
ART. 5.6.1.2.4. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-49485fc9ef475d381f7fc595 (cited by lk-1897df65-3477-4f58-8505-ffa5150911d7)

```text
§1. Houders die rechtstreeks in de grond worden ingegraven, worden vervaardigd conform een code van goede praktijk als vermeld in bijlage 5.17.2, die bij dit besluit is gevoegd.
Op elke houder wordt een kenplaat aangebracht conform bijlage 5.17.2, die bij dit besluit is gevoegd.
```

### flemish-vlarem-ii-1995 p-71137739682a5404e5cde1e2 (cited by lk-1897df65-3477-4f58-8505-ffa5150911d7)

```text
§2. Alle houders zijn uitgerust met een permanent lekdetectiesysteem. Deze verplichting geldt niet voor houders uit gewapende thermohardende kunststoffen of uit roestvrij staal, die gebouwd zijn voor 1 januari 2025, die gelegen zijn buiten een waterwingebied of een beschermingszone en waarvan het individueel waterinhoudsvermogen minder dan 10.000 l bedraagt.
```

### flemish-vlarem-ii-1995 p-c8eb7cb63a5b359c049016fc (context by lk-1897df65-3477-4f58-8505-ffa5150911d7)

```text
§3. Vóór de plaatsing van een metalen houder met een individueel waterinhoudsvermogen vanaf 10.000 l, en de leidingen die erbij horen:
1° binnen een waterwingebied of een beschermingszone type I of II, of
2° in de omgeving van elektrische geleiders waar belangrijke zwerfstromen kunnen aanwezig zijn, wordt de corrosiviteit van de bodem en van de opvulgrond bepaald en gecategoriseerd door een milieudeskundige in de discipline bodemcorrosie, volgens de werkwijzen, vermeld in bijlage 5.17.5.
Hierbij wordt de corrosiviteit van de grond op het diepste punt van de plaats waar de metalen houder komt te liggen, of de opvulgrond, gecategoriseerd als "weinig corrosief", "matig corrosief", "corrosief" of "sterk corrosief".
De bepaling van de corrosiviteit mag niet geschieden onder extreme omstandigheden van droogte of bij vorst.
Van deze paragraaf mag afgezien worden als de corrosiviteit van de bodem en opvulgrond reeds werd bepaald tijdens de laatste vijf jaar of wanneer zonder voorafgaand bodemcorrosiviteitsonderzoek kathodische bescherming wordt aangebracht. Het aanbrengen van deze kathodische bescherming gebeurt onder toezicht van een milieudeskundige in de discipline bodemcorrosie.
```

### flemish-vlarem-ii-1995 p-3f8e12cc0872ee0ce846c621 (context by lk-1897df65-3477-4f58-8505-ffa5150911d7)

```text
§5. De houders worden met een laag aarde, zand of een ander aangepast inert materiaal van ten minste 50 cm dik, bedekt.
Er worden maatregelen getroffen om de doorgang van voertuigen of het opslaan van vrachten boven de houders te beletten, tenzij deze door een niet-brandbare en voldoende weerstand biedende vloer worden beschut.
```

### flemish-vlarem-ii-1995 p-db3c3675f6f960b55a3167a5 (cited by lk-1897df65-3477-4f58-8505-ffa5150911d7)

```text
ART. 5.6.1.2.5. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-11da2751c659d1575dd4e89d (cited by lk-1897df65-3477-4f58-8505-ffa5150911d7)

```text
§1. Houders die in een groeve worden geplaatst, worden vervaardigd conform een code van goede praktijk als vermeld in bijlage 5.17.2, die bij dit besluit is gevoegd.
Op elke houder wordt een kenplaat aangebracht conform bijlage 5.17.2, die bij dit besluit is gevoegd.
```

### flemish-vlarem-ii-1995 p-8687630e38d85738c443e568 (cited by lk-1897df65-3477-4f58-8505-ffa5150911d7)

```text
§2. Alle houders worden uitgerust met een permanent lekdetectiesysteem. Deze verplichting geldt niet voor houders uit gewapende thermohardende kunststoffen of uit roestvrij staal, die gebouwd zijn voor 1 januari 2025, die gelegen zijn buiten een waterwingebied of een beschermingszone en waarvan het individuele waterinhoudsvermogen minder dan 10.000 l bedraagt.
```

### flemish-vlarem-ii-1995 p-c4875976d2ba53a0357235c5 (context by lk-1897df65-3477-4f58-8505-ffa5150911d7)

```text
§3. De groeve wordt gebouwd volgens bijlage 5.17.6. De wanden mogen niet raken aan gemeenschappelijke eigendomsmuren.
```

### flemish-vlarem-ii-1995 p-8ec21e11a4ba8fa5d05b60e3 (context by lk-1897df65-3477-4f58-8505-ffa5150911d7)

```text
§2. Nabij de vulopening en nabij het mangat worden de volgende aanduidingen aangebracht :
1° het nummer van de houder;
2° de naam of de codenummers of -letters van de opgeslagen vloeistof;
3° de gevarenpictogrammen;
4° het waterinhoudsvermogen van de houder.
De aanduidingen moeten duidelijk leesbaar zijn.
Deze paragraaf is niet van toepassing op opslagplaatsen voor gevaarlijke vloeistoffen van groep 2 die uitsluitend bestemd zijn voor de verwarming van gebouwen.
```

### flemish-vlarem-ii-1995 p-725efafd3b85f63f3e659451 (cited by lk-1897df65-3477-4f58-8505-ffa5150911d7)

```text
ART. 5.17.4.2.4. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-734d9dc076b33c99e85c211a (cited by lk-1897df65-3477-4f58-8505-ffa5150911d7)

```text
§1. Houders die rechtstreeks in de grond worden ingegraven, worden vervaardigd conform een code van goede praktijk als vermeld in bijlage 5.17.2, die bij dit besluit is gevoegd.
Op elke houder wordt een kenplaat aangebracht conform bijlage 5.17.2, die bij dit besluit is gevoegd.
```

### flemish-vlarem-ii-1995 p-da3757e6f797170f40884a2f (cited by lk-1897df65-3477-4f58-8505-ffa5150911d7)

```text
§2. Alle houders zijn uitgerust met een permanent lekdetectiesysteem. Deze verplichting geldt niet voor houders uit gewapende thermohardende kunststoffen of uit roestvrij staal, die gebouwd zijn voor 1 januari 2025, die gelegen zijn buiten een waterwingebied of een beschermingszone en waarvan het individueel waterinhoudsvermogen minder dan 5000 l bedraagt, of minder dan 10.000 l als deze houders bestemd zijn voor de opslag van gevaarlijke vloeistoffen van groep 2.
Het lekdetectiesysteem voor houders beantwoordt aan de overeenkomstige bepalingen van bijlage 5.17.3.
```

### flemish-vlarem-ii-1995 p-423e269bbe29bc276653c710 (context by lk-1897df65-3477-4f58-8505-ffa5150911d7)

```text
§3. Vóór de plaatsing van een metalen houder met een individueel waterinhoudsvermogen vanaf 5000 l, of voor de opslag van gevaarlijke vloeistoffen van groep 2 vanaf 10.000 l, en de leidingen die erbij horen:
1° binnen een waterwingebied of een beschermingszone type I of II, of
2° in de omgeving van elektrische geleiders waar belangrijke zwerfstromen kunnen aanwezig zijn, wordt de corrosiviteit van de bodem en van de opvulgrond bepaald en gecategoriseerd door een milieudeskundige in de discipline bodemcorrosie, volgens de werkwijzen, vermeld in bijlage 5.17.5.
Hierbij wordt de corrosiviteit van de grond op het diepste punt van de plaats waar de metalen houder komt te liggen, of de opvulgrond, gecategoriseerd als "weinig corrosief", "matig corrosief", "corrosief" of "sterk corrosief".
De bepaling van de corrosiviteit mag niet geschieden onder extreme omstandigheden van droogte of bij vorst.
Van deze paragraaf mag afgezien worden wanneer de corrosiviteit van de bodem en opvulgrond reeds werd bepaald tijdens de laatste vijf jaar of wanneer zonder voorafgaand bodemcorrosiviteitsonderzoek kathodische bescherming wordt aangebracht. Het aanbrengen van deze kathodische bescherming gebeurt onder toezicht van een milieudeskundige in de discipline bodemcorrosie.
```

### flemish-vlarem-ii-1995 p-c5fd880d4397da222221ded9 (context by lk-1897df65-3477-4f58-8505-ffa5150911d7)

```text
§5. De houders worden met een ten minste 50 cm dikke laag aarde, zand of een ander aangepast inert materiaal bedekt.
Er worden maatregelen getroffen om de doorgang van motorvoertuigen of het opslaan van vrachten boven de houders te beletten, tenzij deze door een niet-brandbare en voldoende weerstand biedende vloer worden beschut.
```

### flemish-vlarem-ii-1995 p-a636efc2cbda2bce2197cbb0 (cited by lk-1897df65-3477-4f58-8505-ffa5150911d7)

```text
ART. 5.17.4.2.5. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-1ce30c8210fef96fa74e0b67 (cited by lk-1897df65-3477-4f58-8505-ffa5150911d7)

```text
§1. Houders die in een groeve worden geplaatst, worden vervaardigd conform een code van goede praktijk als vermeld in bijlage 5.17.2, die bij dit besluit is gevoegd.
Op elke houder wordt een kenplaat aangebracht conform bijlage 5.17.2, die bij dit besluit is gevoegd.
```

### flemish-vlarem-ii-1995 p-50f8fa1db5cb2a9814d9ebf9 (cited by lk-1897df65-3477-4f58-8505-ffa5150911d7)

```text
§2. Alle houders worden uitgerust met een permanent lekdetectiesysteem. Deze verplichting geldt niet voor houders uit gewapende thermohardende kunststoffen of uit roestvrij staal, die gebouwd zijn voor 1 januari 2025, die gelegen zijn buiten een waterwingebied of een beschermingszone en waarvan het individuele waterinhoudsvermogen minder dan 5000 l bedraagt, of minder dan 10.000 l indien deze houders bestemd zijn voor de opslag van gevaarlijke vloeistoffen van groep 2.
```

### flemish-vlarem-ii-1995 p-ffcd7dc2ffd53049c7630b34 (context by lk-1897df65-3477-4f58-8505-ffa5150911d7)

```text
§3. De groeve wordt gebouwd volgens bijlage 5.17.6. De wanden mogen niet raken aan gemeenschappelijke eigendomsmuren.
```

### flemish-vlarem-ii-1995 p-f9fb10f1e3e08219f3e41c81 (context by lk-1897df65-3477-4f58-8505-ffa5150911d7)

```text
ART. 5.6.1.1.1. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-3635f90ffdd36990cb507b64 (cited by lk-1897df65-3477-4f58-8505-ffa5150911d7)

```text
§1. Deze afdeling is van toepassing op de opslagplaatsen voor brandbare vloeistoffen zoals ingedeeld in rubriek 6.4 van de indelingslijst. <?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-deeabd71f8da32adc8be24fc (context by lk-1897df65-3477-4f58-8505-ffa5150911d7)

```text
§2. De kortstondige opslag samenhangend met het vervoer over de weg, per spoor, over binnenwateren of zeewateren of door de lucht, met inbegrip van laden en lossen en de overbrenging naar of van een andere tak van vervoer in havens, op kaden of in spoorwegemplacementen is niet onderworpen aan de voorschriften van dit besluit.
Wanneer de vloeistoffen, vermeld in dit besluit, echter worden opgeslagen in opslagplaatsen die gelegen zijn in havens, langs kaden of spoorwegemplacementen en die bestemd zijn om regelmatig dergelijke vloeistoffen kortstondig op te slaan, dan zijn deze opslagplaatsen wel onderworpen aan de voorschriften van dit besluit.
```

### flemish-vlarem-ii-1995 p-6d0405dc37baf452d0f5039f (context by lk-1897df65-3477-4f58-8505-ffa5150911d7, lk-192ceb78-892d-447e-9a9b-4ab9d0c958b4)

```text
ART. 5.17.3.3.15. (vanaf 2015-06-01)
Onderhoud
De houders worden in goede staat gehouden.
Elk gebrek dat de veiligheid van de buren of het personeel in gevaar kan brengen, wordt onmiddellijk verholpen.
De beschermingsbekleding op de bovengrondse buisleidingen en houders wordt in goede staat gehouden.<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-bed215324516fc36b4f4ceb3 (cited by lk-1897df65-3477-4f58-8505-ffa5150911d7, lk-192ceb78-892d-447e-9a9b-4ab9d0c958b4)

```text
ART. 5.17.4.1.1. (vanaf 2015-06-01)
Deze afdeling is van toepassing op de inrichtingen vermeld in rubriek 17 van de indelingslijst voor zover het gevaarlijke vaste stoffen of vloeistoffen betreffen. <?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-aacda7fe0e35fb1c8d864038 (context by lk-1897df65-3477-4f58-8505-ffa5150911d7, lk-192ceb78-892d-447e-9a9b-4ab9d0c958b4)

```text
ART. 5.17.4.1.2. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-0b93a1b4e6a5e09a58472443 (context by lk-1897df65-3477-4f58-8505-ffa5150911d7)

```text
5.5.2.3.
5.5.2.3. (20/09/2013 - ...)
5.5.2.4.
5.5.2.4. (20/09/2013 - ...)
5.5.2.5.
5.5.2.1 (20/09/2013 - ...)
[HOOFDSTUK 5.6. BRANDSTOFFEN EN BRANDBARE VLOEISTOFFEN (ing. BVR 16 mei 2014, art. 158, I: 1 juni 2015)]
[Afdeling 5.6.1. Brandbare vloeistoffen (ing. BVR 16 mei 2014, art. 158, I: 1 juni 2015)]
[Subafdeling 5.6.1.1. Algemene bepalingen (ing. BVR 16 mei 2014, art. 158, I: 1 juni 2015)]
5.6.1.1.1.
5.6.1.1.1. (01/06/2015 - ...)
5.6.1.1.2.
5.6.1.1.2. (23/02/2017 - ...)
5.6.1.1.3.
5.6.1.1.3. (23/02/2017 - ...)
5.6.1.1.4.
5.6.1.1.4. (23/02/2017 - ...)
5.6.1.1.5.
5.6.1.1.5. (01/06/2015 - ...)
5.6.1.1.6.
```

### flemish-vlarem-ii-1995 p-d3fd8573a377fb5130632281 (cited by lk-1897df65-3477-4f58-8505-ffa5150911d7)

```text
5.6.1.1.6. (01/06/2015 - ...)
5.6.1.1.7.
5.6.1.1.7. (01/06/2015 - ...)
5.6.1.1.8.
5.6.1.1.8. (01/06/2015 - ...)
5.6.1.1.9.
5.6.1.1.9. (01/10/2019 - ...)
5.6.1.1.10.
5.6.1.1.10. (01/01/2025 - ...)
5.6.1.1.11.
5.6.1.1.11. (01/01/2025 - ...)
5.6.1.1.12.
5.6.1.1.12. (01/06/2015 - ...)
5.6.1.1.13.
5.6.1.1.13. (01/06/2015 - ...)
5.6.1.1.14.
5.6.1.1.14. (01/01/2025 - ...)
[Subafdeling 5.6.1.2. Opslag van brandbare vloeistoffen in ondergrondse houders (ing. BVR 16 mei 2014, art. 158, I: 1 juni 2015)]
5.6.1.2.1.
5.6.1.2.1. (01/06/2015 - ...)
```

### flemish-vlarem-ii-1995 p-0a95d3cce81cec2c4b4dc4a5 (context by lk-1897df65-3477-4f58-8505-ffa5150911d7)

```text
5.6.1.2.2.
5.6.1.2.2. (01/01/2025 - ...)
5.6.1.2.3.
5.6.1.2.3. (01/06/2015 - ...)
5.6.1.2.4.
5.6.1.2.4. (01/01/2025 - ...)
5.6.1.2.5.
5.6.1.2.5. (01/01/2025 - ...)
5.6.1.2.6.
5.6.1.2.6. (01/01/2025 - ...)
5.6.1.2.7.
5.6.1.2.7. (01/01/2025 - ...)
5.6.1.2.8.
5.6.1.2.8. (01/01/2025 - ...)
5.6.1.2.9.
5.6.1.2.9. (01/01/2025 - ...)
5.6.1.2.10.
5.6.1.2.10. (01/01/2025 - ...)
5.6.1.2.11.
5.6.1.2.11. (01/01/2025 - ...)
```

### flemish-vlarem-ii-1995 p-223087ae37642202a3e71fc6 (context by lk-1897df65-3477-4f58-8505-ffa5150911d7)

```text
5.17.4.1.4. (23/02/2017 - ...)
5.17.4.1.5.
5.17.4.1.5. (01/06/2015 - ...)
5.17.4.1.6.
5.17.4.1.6. (23/02/2017 - ...)
5.17.4.1.7.
5.17.4.1.7. (01/06/2015 - ...)
5.17.4.1.8.
5.17.4.1.8. (01/10/2019 - ...)
5.17.4.1.9.
5.17.4.1.9. (01/10/2019 - ...)
5.17.4.1.10.
5.17.4.1.10. (26/11/2022 - ...)
5.17.4.1.11.
5.17.4.1.11. (01/06/2015 - ...)
5.17.4.1.12.
5.17.4.1.12. (23/02/2017 - ...)
5.17.4.1.13.
5.17.4.1.13. (01/10/2019 - ...)
5.17.4.1.14.
```

### flemish-vlarem-ii-1995 p-88e819f3bbeb143290e03574 (cited by lk-1897df65-3477-4f58-8505-ffa5150911d7)

```text
5.17.4.1.14. (01/06/2015 - ...)
5.17.4.1.15.
5.17.4.1.15. (23/02/2017 - ...)
5.17.4.1.16.
5.17.4.1.16. (01/01/2025 - ...)
5.17.4.1.17.
5.17.4.1.17. (01/01/2025 - ...)
5.17.4.1.18.
5.17.4.1.18. (23/02/2017 - ...)
5.17.4.1.19.
5.17.4.1.19. (01/06/2015 - ...)
5.17.4.1.20.
5.17.4.1.20. (01/06/2015 - ...)
5.17.4.1.21.
5.17.4.1.21. (01/01/2025 - ...)
[Subafdeling 5.17.4.2. Opslag van gevaarlijke vloeistoffen in ondergrondse houders (verv. BVR 16 mei 2014, art. 271, I: 1 juni 2015)]
5.17.4.2.1.
5.17.4.2.1. (01/06/2015 - ...)
5.17.4.2.2.
5.17.4.2.2. (01/01/2025 - ...)
```

### flemish-vlarem-ii-1995 p-b30bef1f81f2714c4bf3fd8f (context by lk-1897df65-3477-4f58-8505-ffa5150911d7)

```text
5.17.4.2.3.
5.17.4.2.3. (01/06/2015 - ...)
5.17.4.2.4.
5.17.4.2.4. (01/01/2025 - ...)
5.17.4.2.5.
5.17.4.2.5. (01/01/2025 - ...)
5.17.4.2.6.
5.17.4.2.6. (01/01/2025 - ...)
5.17.4.2.7.
5.17.4.2.7. (01/01/2025 - ...)
5.17.4.2.8.
5.17.4.2.8. (01/01/2025 - ...)
5.17.4.2.9.
5.17.4.2.9. (01/01/2025 - ...)
5.17.4.2.10.
5.17.4.2.10. (01/01/2025 - ...)
5.17.4.2.11.
5.17.4.2.11. (01/01/2025 - ...)
5.17.4.2.12.
5.17.4.2.12. (01/01/2025 - ...)
```

### flemish-vlarem-ii-1995 p-77878aa4724510438b539c7d (context by lk-192ceb78-892d-447e-9a9b-4ab9d0c958b4)

```text
8° afdoende maatregelen worden getroffen voor het handhaven van de opslag bij atmosferische druk; het ondergronds verluchtings- en dampterugvoerleidingwerk voldoet aan dezelfde eisen als het overige leidingwerk; het bovengronds geïnstalleerd verluchtingsleidingwerk is bovendien mechanisch voldoende sterk;
9° een houder kan niet worden gevuld met een andere vloeistof dan een vloeistof waarvoor de houder is ontworpen, tenzij na een onderzoek conform bijlage 5.17.2, die bij dit besluit is gevoegd, door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, of door een bevoegde deskundige is bewezen dat die houder daarvoor geschikt is en dat de installatie voldoet aan de voorschriften, vermeld in dit besluit.
In afwijking van het eerste lid, 6°, kunnen gelijkwaardige voorzieningen of maatregelen in de omgevingsvergunning worden toegelaten.
Het eerste lid, 6°, is niet van toepassing op:
1° opslagplaatsen die uitsluitend bestemd zijn voor de verwarming van gebouwen;
2° opslagplaatsen van gevaarlijke vloeistoffen van groep 2 die in klasse 3 zijn ingedeeld.
Voor vaste houders waarvoor de opslag van gevaarlijke vloeistoffen van groep 1 of groep 2 vergund is vóór 1 januari 2025, en nog altijd vergund is, zijn de strengere voorwaarden, vermeld in het eerste lid, 6°, voor de brandbestendigheid van de standplaats van de tankwagen of -wagon, de zones waar de vul- en lospunten van de vaste houders gegroepeerd zijn, en de vulzones bij de verdeelinstallatie niet van toepassing. De voormelde houders blijven, zonder afbreuk te doen aan de bijzondere voorwaarden, voldoen aan de voormelde sectorale voorwaarden zoals die golden vóór 1 januari 2025.
```

### flemish-vlarem-ii-1995 p-5ef71edd6efdaf71a703d209 (cited by lk-192ceb78-892d-447e-9a9b-4ab9d0c958b4)

```text
ART. 5.17.4.1.17. (vanaf 2025-01-01)
Het systeem tegen overvulling wordt vervaardigd conform een code van goede praktijk als vermeld in bijlage 5.17.7, die bij dit besluit is gevoegd.
De controle op de bouw van een afzonderlijk gebouwd systeem tegen overvulling wordt uitgevoerd conform bijlage 5.17.7, die bij dit besluit is gevoegd. De exploitant beschikt over het verslag van de controle op de bouw, vermeld in bijlage 5.17.7, die bij dit besluit is gevoegd.
De controle op de bouw van in serie vervaardigde systemen tegen overvulling kan worden beperkt tot één prototypekeuring per model en wordt uitgevoerd conform bijlage 5.17.7, die bij dit besluit is gevoegd. De exploitant beschikt voor elk in serie gebouwd systeem tegen overvulling over een verklaring van conformiteit conform bijlage 5.17.7, die bij dit besluit is gevoegd.
Op elk systeem tegen overvulling wordt een kenplaat aangebracht conform bijlage 5.17.7, die bij dit besluit is gevoegd.
```

### flemish-vlarem-ii-1995 p-2ff500f71fd29374388142db (cited by lk-192ceb78-892d-447e-9a9b-4ab9d0c958b4)

```text
ART 5.17.4.1.21. (vanaf 2025-01-01)
Het lekdetectiesysteem wordt vervaardigd conform een code van goede praktijk als vermeld in bijlage 5.17.3, die bij dit besluit is gevoegd.
De controle op de bouw van een afzonderlijk gebouwd lekdetectiesysteem wordt uitgevoerd conform bijlage 5.17.3, die bij dit besluit is gevoegd. De exploitant beschikt over het verslag van de controle op de bouw, vermeld in bijlage 5.17.3, die bij dit besluit is gevoegd.
De controle op de bouw van in serie gebouwde lekdetectiesystemen kan beperkt worden tot één prototypekeuring per model en wordt uitgevoerd conform bijlage 5.17.3, die bij dit besluit is gevoegd. De exploitant beschikt voor elk in serie gebouwd lekdetectiesysteem over een verklaring van conformiteit conform bijlage 5.17.3, die bij dit besluit is gevoegd.
Op elk lekdetectiesysteem wordt een kenplaat aangebracht conform bijlage 5.17.3, die bij dit besluit is gevoegd.
```

### flemish-vlarem-ii-1995 p-34c43b57ae46c4c0caa471a7 (context by lk-192ceb78-892d-447e-9a9b-4ab9d0c958b4)

```text
ART. 5.17.4.2.2. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-6c54e4370f60f4aaef96fcf0 (context by lk-1c82e5bc-2b53-4b32-ba07-a4ae22eb7fb5)

```text
ART. 5.18.2.9.3. (vanaf 2013-09-20)
De afstand tussen de bodem van de ontginning en de bovenkant van een dieper gelegen watervoerende laag is minstens gelijk aan de stijghoogte van die watervoerende laag boven de bovenkant ervan, gedeeld door 1,6.
```

### flemish-vlarem-ii-1995 p-3743e7c6c9bf6a91ad382c95 (cited by lk-1c82e5bc-2b53-4b32-ba07-a4ae22eb7fb5)

```text
ART. 5.18.2.10.1. (vanaf 2013-09-20)
De exploitant meldt elke dreigende instabiliteit die een gevaar voor de omgeving kan vormen, onmiddellijk per fax, e-mail of telefoon aan de burgemeester en aan de toezichthouders van de afdeling, bevoegd voor milieuhandhaving, en van de afdeling, bevoegd voor natuurlijke rijkdommen.
De exploitant meldt elk zwaar ongeval of incident en elke effectieve instabiliteit die meer dan 10 % van de breedte van een beschermingsstrook aantast of die een volume van meer dan 250 m3 heeft en waarbij een beschermingsstrook of een opgelegde helling werd aangetast, onmiddellijk per fax, e-mail of telefoon aan de burgemeester en aan de toezichthouders van de afdeling, bevoegd voor milieuhandhaving, en van de afdeling, bevoegd voor natuurlijke rijkdommen.
```

### flemish-vlarem-ii-1995 p-1b06730cd694f940b59687e3 (cited by lk-1c82e5bc-2b53-4b32-ba07-a4ae22eb7fb5)

```text
ART. 5.18.2.10.2. (vanaf 2013-09-20)
In geval van een instabiliteit met een volume van meer dan 500 m3 waarbij een beschermingsstrook of een opgelegde helling werd aangetast, of in geval van een instabiliteit die tot voorbij de helft van een beschermingsstrook reikt, meet de exploitant binnen zeven kalenderdagen de geometrie van de hellingen op. De exploitant bezorgt de opgemeten geometrie samen met een omstandig instabiliteitsrapport binnen negentig kalenderdagen aan de afdeling, bevoegd voor natuurlijke rijkdommen.
Het instabiliteitsrapport vermeldt duidelijk waar er werkzaamheden zijn uitgevoerd op het ogenblik dat de instabiliteit zich voordeed, en bevat verder ten minste de volgende informatie :
1° een fotoreportage;
2° een opmetingsplan van de zone ter hoogte van de instabiliteit, met inbegrip van ten minste drie profielen waaronder de situatie voor en na de instabiliteit, en met vermelding van alle beschikbare informatie uit eerder uitgevoerde grondonderzoeken;
3° gegevens over de productie en de productiewijze;
4° de grondwaterstanden, grondwaterstromingen en uittreding van grondwater;
5° een grondonderzoek, bestaande uit ten minste vier diepsonderingen en ten minste twee peilputten;
6° een inschatting van de oorzaak van de instabiliteit;
7° een stabiliteitsstudie;
8° een voorstel van de te nemen maatregelen en een tijdschema.
```

### flemish-vlarem-ii-1995 p-dc5e1941140cc8f0a12fc568 (cited by lk-1c82e5bc-2b53-4b32-ba07-a4ae22eb7fb5)

```text
ART. 5.18.2.11.1. (vanaf 2013-09-20)
De exploitant herstelt beschermingsstroken en opgelegde hellingen die aangetast zijn, zo snel mogelijk.
De exploitant meldt elke herstelling met een volume van ten minste 250 m3 binnen 24 uur per fax, e-mail of brief aan de afdeling, bevoegd voor milieuhandhaving, en aan de afdeling, bevoegd voor natuurlijke rijkdommen.
```

### flemish-vlarem-ii-1995 p-93c9b9b5b4471048e858da67 (context by lk-1c82e5bc-2b53-4b32-ba07-a4ae22eb7fb5)

```text
ART. 5.18.2.12.1. (vanaf 2013-09-20)
Bij ontginningen nabij eerder uitgevoerde wederaanvullingen legt de exploitant de hoogst mogelijke voorzichtigheid aan de dag, wegens het verhoogde risico op stabiliteitsproblemen.
```

### flemish-vlarem-ii-1995 p-0fb78314a2090b65b7fb07c7 (context by lk-1c82e5bc-2b53-4b32-ba07-a4ae22eb7fb5)

```text
ART. 5.18.2.12.2. (vanaf 2013-09-20)
Natte ontginningen nabij eerder uitgevoerde wederaanvullingen en ontginningen van wederaangevulde gronden zijn alleen toegelaten als de exploitant door middel van een stabiliteitsstudie heeft aangetoond dat ze voldoende veilig zijn.
```

### flemish-vlarem-ii-1995 p-a9aad9aa4d7b3081fa194954 (cited by lk-1c82e5bc-2b53-4b32-ba07-a4ae22eb7fb5)

```text
ART. 5.18.2.13.2. (vanaf 2013-09-20)
De exploitant herstelt opgelegde hellingen en bermen die aangetast zijn, zo snel mogelijk.
De exploitant meldt elke herstelling met een volume van ten minste 250 m3 binnen 24 uur per fax, e-mail of brief aan de afdeling, bevoegd voor milieuhandhaving, en aan de afdeling, bevoegd voor natuurlijke rijkdommen.
```

### flemish-vlarem-ii-1995 p-5d35c7a7ffed7d836edd8b74 (context by lk-1c82e5bc-2b53-4b32-ba07-a4ae22eb7fb5)

```text
ART. 5.18.2.13.3. (vanaf 2013-09-20)
In wederaangevulde zones en in zones waarin niet meer wordt afgegraven, treft de exploitant de nodige maatregelen om de afvoer van oppervlaktewater op een gecontroleerde wijze via grachten te laten plaatsvinden. In grachten die op bermen of aan de voet van een helling worden aangelegd, brengt de exploitant een afdichting aan om mogelijke erosie en infiltratie van oppervlaktewater zo veel mogelijk te beperken.
In wederaangevulde zones is stagnerend water alleen toegelaten als een bodemafdichting is aangebracht.
```

### flemish-vlarem-ii-1995 p-ae33748ceecb073025a3a684 (context by lk-1c82e5bc-2b53-4b32-ba07-a4ae22eb7fb5)

```text
ART. 5.18.1.1. (vanaf 2017-02-23)
```

### flemish-vlarem-ii-1995 p-8100751e23b259d4ece62bb9 (cited by lk-1c82e5bc-2b53-4b32-ba07-a4ae22eb7fb5)

```text
§ 1. Dit hoofdstuk is van toepassing op de inrichtingen, vermeld in de rubrieken 18.1, 2°, 18.2, 2°, 18.5 en 18.7 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-18a0470bfda29c51294863cd (context by lk-1c82e5bc-2b53-4b32-ba07-a4ae22eb7fb5)

```text
§ 2. Alleen de kadastrale percelen of delen ervan die zowel in de omgevingsvergunning voor stedenbouwkundige handelingen als in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit zijn opgenomen, kunnen ontgonnen worden.
```

### flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03 p-5a57bc352109346f6caef774 (cited by lk-1c82e5bc-2b53-4b32-ba07-a4ae22eb7fb5)

```text
17.3.6. | 1° | a) | | 200 kg tot en met 20 ton, als de inrichting volledig is gelegen in industriegebied | | | 3
17.3.6. | 1° | b) | | 200 kg tot en met 2 ton, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | 3
17.3.6. | 2° | a) | | meer dan 20 ton tot en met 100 ton, als de inrichting volledig is gelegen in industriegebied | | | 2 | | | | A
17.3.6. | | b) | | meer dan 2 ton tot en met 100 ton, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | 2 | | | | A
17.3.6. | 3° | meer dan 100 ton | | | | | 1 | | B | M2 | B
17.3.7. | vloeistoffen en vaste stoffen die op lange termijn gevaarlijk zijn voor de gezondheid opslagplaatsen voor vloeistoffen en vaste stoffen op basis van etikettering, gekenmerkt door het gevarenpictogram GHS08 ( ), met een gezamenlijke opslagcapaciteit van:
17.3.7. | 1° | a) | | 100 kg tot en met 20 ton, als de inrichting volledig is gelegen in industriegebied | | | 3
17.3.7. | | b) | | 100 kg tot en met 2 ton, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | 3
17.3.7. | 2° | a) | | meer dan 20 ton tot en met 50 ton, als de inrichting volledig is gelegen in industriegebied | | | 2 | | | | A
17.3.7. | | b) | | meer dan 2 ton tot en met 50 ton, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | 2 | | | | A
17.3.7. | 3° | meer dan 50 ton | | | | | 1 | G | B | M2 | B
17.3.8. | vloeistoffen en vaste stoffen die gevaarlijk zijn voor het aquatisch milieu opslagplaatsen voor vloeistoffen en vaste stoffen op basis van etikettering, gekenmerkt door het gevarenpictogram GHS09 ( ), met een gezamenlijke opslagcapaciteit van:
17.3.8. | 1° | 100 kg tot en met 2 ton | | | | | 3
17.3.8. | 2° | meer dan 2 ton tot en met 200 ton | | | | | 2 | | | | A
17.3.8. | 3° | meer dan 200 ton | | | | | 1 | | B | M2 | B
17.4. | opslagplaatsen voor gevaarlijke vloeistoffen en vaste stoffen, met uitzondering van de opslagplaatsen, vermeld in rubriek 48, en producten, gekenmerkt door gevarenpictogram GHS01, in verpakkingen met een inhoudsvermogen van maximaal 30 liter of 30 kilogram, voor zover de maximale opslag begrepen is tussen 50 kg of 50 l en 5000 kg of 5000 l | | | | | | 3
18. | Ontginningen
18.1. | groeven en graverijen, uitgravingen van de industriële winning van steen, zand, grind, klei en dergelijke met een totale, voor winning bestemde oppervlakte:
18.1. | 1° | kleiner dan 1 ha | | | | | 2 | N,O,W
18.1. | 2° | van 1 ha en meer | | | | | 1 | N,M,O,W | B | M2
```

### flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03 p-439a3a24bfd78b059fb5da0b (cited by lk-1c82e5bc-2b53-4b32-ba07-a4ae22eb7fb5)

```text
18.2. | turfwinning met een terreinoppervlakte van:
18.2. | 1° | kleiner dan 1 ha | | | | | 2 | N,O,W
18.2. | 2° | van 1 ha en meer | | | | | 1 | N,M,O,W | B | M2
18.3. | winning van mineralen door afbaggering van de zee- of rivierbodem:
| 1° | met een volume van 100.000 m³ per jaar of meer | | | | | 1 | N,M,O,W | N
| 2° | die een aanzienlijke invloed kan hebben op een bijzonder beschermd gebied | | | | | 1 | N,M,O,W | N
18.4. | oppervlakte-installaties van bedrijven voor de winning van ertsen, van bitumineuze schisten en van koolwaterstoffen, zoals gedefinieerd in artikel 2, 2°, van het decreet van 8 mei 2009 betreffende de diepe ondergrond | | | | | | 1 | N,M,O,W | B | M2
| (Er kan overlapping zijn met rubriek 1.3, 1.5, 16.9, e), en 16.9, f).)
18.5. | dagbouw in de minerale industrie en steenwinning bij een effectief productieareaal van 25 ha of meer | | | | | | 1 | N,M,O,W | A | M1
18.6. | ondergrondse winning van vaste koolwaterstoffen, zoals gedefinieerd in artikel 2, 2°, van het decreet van 8 mei 2009 betreffende de diepe ondergrond, ondergrondse mijnbouw en aanverwante activiteiten | | | | | | 1 | N,M,O,W | A | M1
18.7. | afgraving van steenkoolterrils | | | | | | 2 | N,O,W
18.8 | Winning, waaronder behandeling ter plaatse, zoals vergruizen, zeven, verrijking en veredeling, van de volgende ertsen op industriële schaal:
18.8 | 1° bauxiet, chroom, kobalt, koper, goud, ijzer, lood, lithium, mangaan, nikkel, palladium, platina, tin, wolfraam en zink | | | | | | 1 | N,M,X | A | M1 | O,S
18.8 | 2° overige ertsen | | | | | | 1 | N | A | M2 | O
```

### flemish-vlarem-ii-1995 p-89adb266b24b90d8eaf084f0 (cited by lk-1e9b9015-0166-45d9-adf1-691ab5e839e0)

```text
ART. 4.5.3.1. (vanaf 2014-10-04)
```

### flemish-vlarem-ii-1995 p-344d2acc6424eb3f1c86cf79 (cited by lk-1e9b9015-0166-45d9-adf1-691ab5e839e0)

```text
§ 1. LA95,1h van het oorspronkelijke omgevingsgeluid is gelijk aan of hoger dan de richtwaarde van bijlage 2.2.1 bij dit besluit. In dat geval moet het specifieke geluid, in open lucht voortgebracht door de nieuwe inrichting of door het geheel, respectievelijk door het onderdeel van een bestaande inrichting dat het voorwerp van een verandering heeft uitgemaakt, beperkt worden tot het LA95,1h van het oorspronkelijke omgevingsgeluid verminderd met 5 dB(A) enerzijds alsmede tot de in bijlage 4.5.4 bij dit besluit bepaalde richtwaarden anderzijds.
```

### flemish-vlarem-ii-1995 p-ae2463e9880941c278caabf4 (cited by lk-1e9b9015-0166-45d9-adf1-691ab5e839e0)

```text
§ 2. LA95,1h van het oorspronkelijke omgevingsgeluid is lager dan de richtwaarden in de gebieden onder 1°, 4°, 6° of 7° van de bijlage 2.2.1 bij dit besluit. In dat geval moet het specifieke geluid in open lucht voortgebracht door de nieuwe inrichting of door het geheel, respectievelijk door het onderdeel van een bestaande inrichting dat het voorwerp van een verandering heeft uitgemaakt, beperkt worden tot het LA95,1h van het oorspronkelijke omgevingsgeluid enerzijds en tot de in bijlage 4.5.4 bij dit besluit bepaalde richtwaarden verminderd met 5 dB(A) anderzijds.
```

### flemish-vlarem-ii-1995 p-36f3df8fa4033bb7f3af6812 (cited by lk-1e9b9015-0166-45d9-adf1-691ab5e839e0)

```text
§ 3. LA95,1h van het oorspronkelijke omgevingsgeluid is lager dan de richtwaarden in de gebieden onder 2°, 3°, 5°, 8°, 9° of 10° van de bijlage 2.2.1 bij dit besluit. In dat geval moet het specifieke geluid in open lucht voortgebracht door de nieuwe inrichting of door het geheel, respectievelijk door het onderdeel van een bestaande inrichting dat het voorwerp van een verandering heeft uitgemaakt, beperkt worden tot de in bijlage 4.5.4 bij dit besluit bepaalde richtwaarden verminderd met 5 dB(A).
```

### flemish-vlarem-ii-1995 p-0852d0c945efa0be7ca642f6 (cited by lk-1e9b9015-0166-45d9-adf1-691ab5e839e0)

```text
§ 4. Onverminderd de bepalingen van § 1, 2 en 3 moeten nieuwe inrichtingen van klasse 1 of 2, alsmede veranderingen van bestaande inrichtingen van klasse 1 of 2 die een gemene muur en/of vloer hebben met bewoonde vertrekken voldoen aan volgende bepalingen:
Het specifieke geluid binnenshuis van de inrichting gemeten in de bewoonde vertrekken, waarvan vensters en deuren gesloten zijn, dient beperkt te worden tot de in bijlage 2.2.2 bij dit besluit bepaalde richtwaarden verminderd met 3 dB(A).
```

### flemish-vlarem-ii-1995 p-dbf8cc3216ae0602702e5d5b (context by lk-1e9b9015-0166-45d9-adf1-691ab5e839e0)

```text
§ 5. Als het geluid in open lucht van een inrichting een incidenteel, fluctuerend, intermitterend of impulsachtig karakter vertoont, dan worden de in bijlage 4.5.5 bij dit besluit aangegeven richtwaarden toegepast op de toepasselijke waarde. De toepasselijke waarde is de in bijlage 4.5.4 van dit besluit aangegeven richtwaarde voor de verschillende gebieden verminderd met 5 dB(A).
```

### flemish-vlarem-ii-1995 p-4f413e0598b86dc694f12ed4 (context by lk-1e9b9015-0166-45d9-adf1-691ab5e839e0)

```text
ART. 4.4.5.1. (vanaf 2014-10-04)
Toepassingsge­bied
De bepalingen van deze afdeling zijn van toe­pas­sing op de in de eerste klasse inge­deelde inrichtingen waarvan de totaal door de inrich­ting geloosde emis­sies voor één of meer para­me­ters meer bedragen dan de volgende emis­sie­waarden:
parameter | emissiewaarde in kg/uur
stikstofoxyden (uitgedrukt in NO2) | 40
zwaveldioxyde | 60
zwevende deeltjes (stof) | 15
chloor en zijn gasvormige anorganische verbindingen, uitgedrukt als Cl | 20
fluor en zijn gasvormige anorganische verbindingen, uitgedrukt als F | 1
koolmonoxyde | 1.000
Onder voormelde emissiewaarde wordt ver­staan de gemiddelde waarde per bedrijfsuur van de emissies over één kalenderweek onder de inzake luchtver­ont­reiniging meest ongun­stige be­drijfs­omstandighe­den.
```

### flemish-vlarem-ii-1995 p-b95b1a92e573493492d2bc08 (context by lk-1e9b9015-0166-45d9-adf1-691ab5e839e0)

```text
§ 2. De bepalingen van paragraaf 1 zijn niet van toepassing op de muziekactiviteiten, vermeld in artikel 6.7.1, op voorwaarde dat het college van burgemeester en schepenen toelating heeft verleend overeenkomstig artikel 6.7.3, § 3. Het college van burgemeester en schepenen van de gemeente waarin de muziekactiviteit plaatsvindt, kan beperkende maatregelen opleggen, bijvoorbeeld voor het maximaal toegelaten geluidsniveau of voor de duur van de muziekactiviteit.
```

### flemish-vlarem-ii-1995 p-65acd787428e85290efed60b (cited by lk-1e9b9015-0166-45d9-adf1-691ab5e839e0)

```text
§ 3. De metingen worden uitgevoerd overeenkomstig de bepalingen voor binnenshuis, vermeld in artikelen 2 en 3 van bijlage 4.5.1.
BIJLAGE 2.2.1. (vanaf 2014-10-04)
GEBIED | MILIEUKWALITEITSNORMEN IN dB(A) IN OPEN LUCHT
Overdag | ‘s Avonds | ‘s Nachts
1˚ Landelijke gebieden en gebieden voor verblijfsrecreatie | 40 | 35 | 30
2˚ Gebieden of delen van gebieden op minder dan 500 m gelegen van industriegebieden niet vermeld sub 3˚ of van gebieden voor gemeenschapsvoorzieningen en openbare nutsvoorzieningen | 50 | 45 | 45
3˚ Gebieden of delen van gebieden op minder dan 500 m gelegen van gebieden voor ambachtelijke bedrijven en kleine en middelgrote ondernemingen, van dienstverleningsgebieden of van ontginningsgebieden, tijdens de ontginning | 50 | 45 | 40
4˚ Woongebieden | 45 | 40 | 35
5˚ Industriegebieden, dienstverleningsgebieden, gebieden voor gemeenschapsvoorzieningen en openbare nutsvoorzieningen en ontginningsgebieden tijdens de ontginning | 60 | 55 | 55
6˚ Recreatiegebieden, uitgezonderd gebieden voor verblijfsrecreatie | 50 | 45 | 40
7˚ Alle andere gebieden, uitgezonderd: bufferzones, militaire domeinen en deze waarvoor in bijzondere besluiten milieukwaliteitsnormen worden vastgelegd | 45 | 40 | 35
8˚ Bufferzones | 55 | 50 | 50
9˚ Gebieden of delen van gebieden op minder dan 500 m gelegen van voor grindwinning bestemde ontginningsgebieden tijdens de ontginning | 55 | 50 | 45
10° Agrarische gebieden | 45 | 40 | 35
Opmerking: Als een gebied valt onder twee of meer punten van de tabel dan is in dat gebied de hoogste milieukwaliteitsnorm van toepassing.
BIJLAGE 2.3.2. (vanaf 2014-10-04)
```

### flemish-vlarem-ii-1995 p-80dd5837db061cfd140ad471 (context by lk-1e9b9015-0166-45d9-adf1-691ab5e839e0)

```text
Art. 1.
```

### flemish-vlarem-ii-1995 p-63760dffdb558c0babdaa1c1 (context by lk-1e9b9015-0166-45d9-adf1-691ab5e839e0)

```text
§ 1. De Vlaamse Milieumaatschappij verstrekt, via de geëigende kanalen, jaarlijks aan de Europese Commissie :
1° voor elk zwemwater de bij de controles verkregen resultaten;
2° de zwemwaterkwaliteitsbeoordeling overeenkomstig artikel 3 van deel II van bijlage 2.3.3;
3° een beschrijving van de belangrijkste beheersmaatregelen die werden genomen.
Ze verschaft die informatie uiterlijk op 31 december van elk jaar met betrekking tot het voorafgaande badseizoen. Ze begint daarmee nadat de eerste zwemwaterkwaliteitsbeoordeling is uitgevoerd.
```

### flemish-vlarem-ii-1995 p-ff4b6a4e009c3c82c3d3037f (cited by lk-1e9b9015-0166-45d9-adf1-691ab5e839e0)

```text
§ 2. De Vlaamse Milieumaatschappij stelt, via de geëigende kanalen, de Europese Commissie jaarlijks, voor het begin van het badseizoen, in kennis van alle als zwemwater aangewezen wateren en van de redenen voor een mogelijke wijziging ten opzichte van het voorgaande jaar. Ze doet dit voor het eerst voor de aanvang van het eerste badseizoen na 24 maart 2008.
BIJLAGE 2.2.2. (vanaf )
[Ter beoordeling van het geluid van inrichtingen die een gemene muur en/of vloer hebben met
bewoonde vertrekken gelden de aangegeven waaraan het specifieke geluid van een inrichting wordt getoetst.
| Richtwaarden in dB(A) voor binnenshuis
Gebied | overdag | ‘s avonds | ’s nachts
1° landelijke gebieden en gebieden voor verblijfsrecreatie | 30 | 25 | 25
2° industriegebieden, dienstverleningsgebieden, gebieden voor gemeenschapsvoorzieningen en openbare nutsvoorzieningen en ontginningsgebieden tijdens de ontginning | 36 | 31 | 31
woongebieden en alle andere gebieden uitgezonderd deze sub 1° en sub 2° | 33 | 28 | 28
(ing. BVR 19 januari 1999, art. 265, I: 1 mei 1999)]
BIJLAGE 4.1.8. (vanaf )
[... (opgeh. BVR 2 april 2004, art. 9, I: 14 juni 2004)]
BIJLAGE 4.4.4. (vanaf )
```

### flemish-vlarem-ii-1995 p-be6e023e597e4fd96d7edcff (context by lk-1e9b9015-0166-45d9-adf1-691ab5e839e0)

```text
§ 1. Het controlemeetprogramma omvat de procedure zoals weergegeven in het hierna volgende schema:
schema: niet opgenomen
```

### flemish-vlarem-ii-1995 p-2baa2427b24a0171c9ae06fb (context by lk-2a2ca13d-80ad-407d-9928-14c72c57f101)

```text
ART. 5.17.3.2.11. (vanaf 2015-06-01)
Verplaatsbare recipiënten<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
Subafdeling 5.16.4.2 is van toepassing op de verplaatsbare recipiënten aanwezig of opgeslagen in de inrichting.
```

### flemish-vlarem-ii-1995 p-057439a9494883b3b4b750ab (cited by lk-2a2ca13d-80ad-407d-9928-14c72c57f101)

```text
ART. 5.17.3.3.1. (vanaf 2014-10-04)
```

### flemish-vlarem-ii-1995 p-aebfeaa35e2e35ad48ad398b (cited by lk-2a2ca13d-80ad-407d-9928-14c72c57f101)

```text
§1. Met behoud van de toepasing van het koninklijk besluit van 21 oktober 1968 betreffende de opslagplaatsen voor vloeibaar gemaakte handelspropaan, handelsbutaan of mengsels daarvan in vaste ongekoelde houders, gewijzigd bij latere koninklijke besluiten, is deze subafdeling van toepassing op de opslagplaatsen voor gevaarlijke gassen, vermeld in rubriek 17.1.2.2 van de indelingslijst, in vaste houders.<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-bb132bcccdcf5aa0f9698a4a (cited by lk-2a2ca13d-80ad-407d-9928-14c72c57f101)

```text
§2. Behoudens wat bepaald is in artikel 5.17.3.3.17, is deze subafdeling niet van toepassing op de op 1 mei 1999 bestaande opslagplaatsen.
```

### flemish-vlarem-ii-1995 p-fe78480dc4a2bd4933e81a44 (cited by lk-2a2ca13d-80ad-407d-9928-14c72c57f101)

```text
ART. 5.17.3.3.2. (vanaf 2015-06-01)
Inrichting opslagplaatsen<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-32516b8808a4cc800890d9b7 (cited by lk-2a2ca13d-80ad-407d-9928-14c72c57f101)

```text
§1. Als er in de inrichting gassen gerangschikt in verschillende van de groepen, vermeld in artikel 5.17.3.1.1, §4, worden opgeslagen, wordt de opslagplaats verdeeld in verschillende compartimenten, waarbij in elk compartiment alleen gassen gerangschikt in eenzelfde groep mogen worden opgeslagen.
Tussen deze verschillende compartimenten bestaan minimum de afstanden, vermeld in artikel 5.17.3.3.3.
```

### flemish-vlarem-ii-1995 p-e92807ab558357bc2f583004 (cited by lk-2a2ca13d-80ad-407d-9928-14c72c57f101)

```text
§2. In afwijking van paragraaf 1 mogen gassen gerangschikt in verschillende van de groepen, vermeld in artikel 5.17.3.1.1, §4, wel samen in eenzelfde compartiment worden opgeslagen op voorwaarde dat de minimumafstand, vermeld in artikel 5.17.3.3.3, tussen deze groepen nul meter bedraagt.
```

### flemish-vlarem-ii-1995 p-0cd32d96f43fa77ac217e2da (cited by lk-2a2ca13d-80ad-407d-9928-14c72c57f101)

```text
§3. In de opslagplaatsen en in de zones die begrensd zijn door de scheidingsafstanden en de schermen, vermeld in artikel 5.17.3.3.3, is het verboden overtappingsoperaties in verplaatsbare recipiënten uit te voeren.
```

### flemish-vlarem-ii-1995 p-a334f56fc28a46f47841e213 (context by lk-2a2ca13d-80ad-407d-9928-14c72c57f101)

```text
ART. 5.17.3.3.4. (vanaf 2015-06-01)
Bouw van houders voor gassen andere dan vloeibaar gemaakt handelspropaan, handelsbutaan of mengsels daarvan
De bouw van de al of niet vacuüm-geïsoleerde houders voor gassen andere dan vloeibaar gemaakt handelspropaan, handelsbutaan of mengsels daarvan, is aangepast aan het gas dat ze bevatten volgens een code van goede praktijk.<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-5e6c12d37dc06a8a44cb0ee7 (context by lk-2a2ca13d-80ad-407d-9928-14c72c57f101)

```text
ART. 5.17.3.3.16. (vanaf 2017-02-23)
Inbedrijfstelling van de opslagplaatsen
De opslagplaatsen mogen niet in bedrijf gesteld worden alvorens de exploitant in het bezit is van een verslag, opgesteld door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, waaruit blijkt dat de opslagplaats voldoet aan de voorschriften van dit besluit alsmede aan de voorwaarden opgelegd in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit.
De exploitant houdt het attest van goedkeuring van de houder en het verslag van onderzoek ter beschikking van de burgemeester en van de toezichthouder.
```

### flemish-vlarem-ii-1995 p-5aaf83faa9b0096411424869 (cited by lk-2a2ca13d-80ad-407d-9928-14c72c57f101)

```text
ART. 5.17.3.3.17. (vanaf 2017-02-23)
Bestaande opslagplaatsen
De opslagplaatsen voor gevaarlijke gassen, vermeld in artikel 5.17.3.3.1, §2, beantwoorden aan de voorschriften van artikel 5.17.3.3.1, 5.17.3.3.2, 5.17.3.3.3, 5.17.3.3.8, 5.17.3.3.9, 5.17.3.3.10, 5.17.3.3.11, §§ 4, 5, 6, 7, 8 en 9, 5.17.3.3.12, 5.17.3.3.13, 5.17.3.3.14 en 5.17.3.3.15, alsook aan de volgende voorschriften:
1° de houder draagt de volgende identificatiemerken: nummer, maximum dienstdruk, proefdruk, letter E gevolgd door de datum van de proef en door de ijkstempel van de erkende milieudeskundige; deze merken worden er ten laatste ter gelegenheid van het eerste onderzoek van de erkende milieudeskundige op aangebracht, tenzij de houder reeds bij de bouw door een erkend milieudeskundige werd nagezien en voorzien is van de voormelde letter E gevolgd door de datum van de proef en de ijkstempel van de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen; dit eerste onderzoek moet ten laatste binnen de termijnen, vermeld in artikel 5.17.3.3.8, na de datum van inwerkingtreding van dit besluit plaatshebben;
2° het onderzoek, vermeld in punt 1°, omvat:
a) het nazicht van de naleving van de voorschriften van dit besluit en van de voorwaarden opgelegd in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit;
b) het nazien van de veiligheidstoestellen;
c) het onderzoek van de houder om zich ervan te verzekeren dat hij voldoende veiligheidswaarborgen biedt;
3° met het oog op dat eerste onderzoek bezorgt de eigenaar van de houder aan de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen alle documenten die het mogelijk kunnen maken over de veiligheid van de houders te oordelen; bij gebrek aan bewijskrachtige documenten gaat de erkende milieudeskundige over tot een grondig onderzoek van de houder en tot elke andere controle die hij nodig acht; ter gelegenheid van dat onderzoek stelt de milieudeskundige een verslag op met zijn vaststellingen betreffende de naleving van de reglementaire voorschriften en van de opgelegde voorwaarden; hij bepaalt in dat verslag de termijn gedurende dewelke, naar zijn mening, de houder nog veilig kan gebruikt worden voordat hij aan een nieuw onderzoek moet onderworpen worden;
4° de exploitant houdt het eventuele attest van goedkeuring van de houder en het verslag van onderzoek ter beschikking van de burgemeester en van de toezichthouder.
```

### flemish-vlarem-ii-1995 p-a1634b1c944b114de6e20a7b (context by lk-2a2ca13d-80ad-407d-9928-14c72c57f101)

```text
ART. 5.17.4.1.4. (vanaf 2017-02-23)
```

