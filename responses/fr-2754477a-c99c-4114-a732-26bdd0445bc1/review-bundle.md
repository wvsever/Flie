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
  "seconds": 14.1,
  "detail": "run by the remote factory executor at 220400b8f71d5c35511112c2c36055dfb1392805"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 6.3,
  "detail": "run by the remote factory executor at 220400b8f71d5c35511112c2c36055dfb1392805"
 }
]
```

## lk-f70ea5de-6e9c-4c03-a3bd-3b85dec405b0

- inputSha256: `7e73db6f988cc0289850d010715e7a0e4b41a29670329fb3652d12dcb44acf1c`
- dependencyDigests: `{}`
- passages: economic-law-code-2013/p-199b27c933fb9fd511c3210e (context), economic-law-code-2013/p-4af995514d12ed5891750bbc (cited), economic-law-code-2013/p-8962765cabc87d9107fce990 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f70ea5de-6e9c-4c03-a3bd-3b85dec405b0","kind":"exception","title":"An SME creditor whose damages clause provides for late-payment interest may, once the 14-day period has lapsed unpaid, let that interest run from the day after the first reminder was sent (Code of Economic Law art. XIX.2 § 4)","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"economic-law-code-2013","passageId":"p-4af995514d12ed5891750bbc","quote":"Als de consument zijn schuld niet heeft betaald wanneer de termijn van veertien kalenderdagen bedoeld in paragraaf 1, is afgelopen, en wanneer een schadebeding bepaalt dat er een verwijlinterest"},{"id":"e2","sourceId":"economic-law-code-2013","passageId":"p-4af995514d12ed5891750bbc","quote":"kan de onderneming die een kmo is, beslissen om de verwijlinterest te laten lopen vanaf de kalenderdag die volgt op de dag waarop de herinnering aan de consument wordt verzonden."},{"id":"e3","sourceId":"economic-law-code-2013","passageId":"p-4af995514d12ed5891750bbc","quote":"Een kmo is elke onderneming die, op het moment van de toepassing van dit artikel, voldoet aan de criteria bedoeld in artikel 1:24"},{"id":"e4","sourceId":"economic-law-code-2013","passageId":"p-4af995514d12ed5891750bbc","quote":"<Ingevoegd bij W 2023-05-04/02, art. 4, 121; Inwerkingtreding : 01-09-2023>"}],"actor":{"text":"Creditor undertaking that is an SME, meaning it meets the criteria of art. 1:24 § 1 of the Companies and Associations Code when the article is applied.","evidenceIds":["e2","e3"]},"action":{"text":"May decide to let late-payment interest run from the calendar day after the day the first reminder was sent to the consumer.","evidenceIds":["e2"]},"conditions":[{"text":"Only if the consumer has not paid when the 14-day period has lapsed and a damages clause provides for late-payment interest within the art. XIX.4 cap.","evidenceIds":["e1"]}],"limitations":["Research package rq-6a09138403d9789dcb00d10c94785933.","Source: Code of Economic Law of 28 February 2013 (economic-law-code-2013), Justel consolidated Dutch text as archived. The archive carries amendments up to at least the law of 20 July 2026 (in force 20 November 2026). The passages have no version ID and the registry records no effective dates, so force on the research date (8 December 2026) and any later amendment were not verified against the Belgian Official Gazette.","The extracted text replaces accented characters, degree signs and the section sign with a replacement character; quotes are cut to avoid those characters, so some quotes stop mid-sentence. Read the original article before relying on the wording.","Book XIX title 1 was inserted by the law of 4 May 2023 and applies from 1 September 2023; transitional rules for debts or contracts predating that date were not located in this batch.","The SME criteria of art. 1:24 of the Companies and Associations Code were not read. Most small construction firms are likely SMEs, but the company must check this itself.","For Flie: an invoicing or payment-follow-up feature for private clients would need to respect these rules; Flie's current scope (REG-019a5498) was not compared. Whether a given client is a consumer is a fact the company must establish.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-09-01","evidenceIds":["e4"],"note":"Start of the wording quoted in this record: the date that Justel shows for the insertion of Art. XIX.2. For contracts concluded before that date the start is not verified: the transitional article of the Act of 4 May 2023 is not archived. The Chamber's text of the bill (DOC 55 3132/007, art. 15) gives such contracts a later start, reported as 1 December 2023."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-00b63d79-caa6-485a-a2cf-d518d1bc842d

- inputSha256: `6b415c66c623b9b05730d8123aa078e2afb8559978cc356d4360910ea8e88556`
- dependencyDigests: `{}`
- passages: flemish-central-heating-maintenance-decree-2006-12-08/p-613e820b61420953290a7c64 (context), flemish-central-heating-maintenance-decree-2006-12-08/p-fa551b41682a182ef68991cc (cited), flemish-central-heating-maintenance-decree-2006-12-08/p-a3d94733eea2e54e9ea2cb23 (context), flemish-central-heating-maintenance-decree-2006-12-08/p-b0690b4b4186fac732ddacc4 (cited), flemish-central-heating-maintenance-decree-2006-12-08/p-69aadf019756ac9b460fd406 (cited), flemish-central-heating-maintenance-decree-2006-12-08/p-d9bec3a37834d84cdc3003e3 (context), flemish-central-heating-maintenance-decree-2006-12-08/p-e4b98a74258fdbd527757179 (cited), flemish-central-heating-maintenance-decree-2006-12-08/p-e0a0c67c4c5a4da5de35f8ea (cited), flemish-central-heating-maintenance-decree-2006-12-08/p-e3dc7606d4a56c4e966936e9 (context), flemish-central-heating-maintenance-decree-2006-12-08/p-106972f6665d7c325021f19f (cited), flemish-central-heating-maintenance-decree-2006-12-08/p-ef8d1be09c7566dd253abf29 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-00b63d79-caa6-485a-a2cf-d518d1bc842d","kind":"obligation","title":"Central heating appliances decree, art. 8, 4° (from 5 September 2016): the user has the central heating appliance maintained periodically: solid fuel every year by a trained professional (geschoolde vakman); liquid fuel of 20 kW or more every year by a recognised liquid-fuel technician; gas of 20 kW or more every two years ('tweejaarlijks') by a recognised gas technician, level GI or GII for non-premix or premix burners and level GII for boilers with a fan burner","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46"],"evidence":[{"id":"e1","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-fa551b41682a182ef68991cc","versionStart":"2016-09-05","quote":"ART. 8. (vanaf 2016-09-05)"},{"id":"e2","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-fa551b41682a182ef68991cc","versionStart":"2016-09-05","quote":"De gebruiker van een centraal stooktoestel moet :"},{"id":"e3","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-fa551b41682a182ef68991cc","versionStart":"2016-09-05","quote":"4° Het centraal stooktoestel periodiek een onderhoudsbeurt laten geven in overeenstemming met de bepalingen in onderstaande tabel :"},{"id":"e4","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-fa551b41682a182ef68991cc","versionStart":"2016-09-05","quote":"Centraal stooktoestel gevoed met | Nominaal vermogen V | Onderhoudsfrequentie | Onderhoud moet worden uitgevoerd door"},{"id":"e5","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-fa551b41682a182ef68991cc","versionStart":"2016-09-05","quote":"Vaste brandstof | Alle | Jaarlijks | geschoolde vakman"},{"id":"e6","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-fa551b41682a182ef68991cc","versionStart":"2016-09-05","quote":"Vloeibare brandstof | >= 20 kW | Jaarlijks | erkende technicus vloeibare brandstof"},{"id":"e7","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-fa551b41682a182ef68991cc","versionStart":"2016-09-05","quote":"Gasvormige brandstof | >= 20 kW | Tweejaarlijks | erkende technicus gasvormige brandstof gasketels met niet-premix- of premixbrander : niveau GI of GII, gasketels met ventilatorbrander : niveau GII"},{"id":"e8","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-69aadf019756ac9b460fd406","versionStart":"2026-12-11","quote":"38° geschoolde vakman : persoon die vakbekwaam is in het onderhouden van een centraal stooktoestel, gevoed met vaste brandstof;"},{"id":"e9","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-b0690b4b4186fac732ddacc4","versionStart":"2026-12-11","quote":"26° erkende technicus vloeibare brandstof : een technicus erkend volgens het besluit van de Vlaamse Regering tot vaststelling van het Vlaams reglement van 19 november 2010 inzake erkenningen met betrekking tot het leefmilieu, voor verbrandingscontrole en onderhoud van centrale stooktoestellen, gevoed met vloeibare brandstof;"},{"id":"e10","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-b0690b4b4186fac732ddacc4","versionStart":"2026-12-11","quote":"28° erkende technicus gasvormige brandstof : een technicus erkend volgens het besluit van de Vlaamse Regering tot vaststelling van het Vlaams reglement van 19 november 2010 inzake erkenningen met betrekking tot het leefmilieu, voor verbrandingscontrole en onderhoud van centrale stooktoestellen, gevoed met gasvormige brandstof;"},{"id":"e11","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-69aadf019756ac9b460fd406","versionStart":"2026-12-11","quote":"44° ketel met ventilatorbrander: een ketel met brander die los van de verwarmingsketel verkocht mag worden, waarbij de verbrandingslucht wordt aangevoerd met behulp van een ventilator."},{"id":"e12","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-69aadf019756ac9b460fd406","versionStart":"2026-12-11","quote":"43° premix-brander: een brander waarbij alle verbrandingslucht gemengd wordt met de brandstof vóór de aanvang van de verbranding;"},{"id":"e13","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-e0a0c67c4c5a4da5de35f8ea","versionStart":"2024-07-01","versionEnd":"2026-12-10","quote":"38° geschoolde vakman : persoon die vakbekwaam is in het onderhouden van een centraal stooktoestel, gevoed met vaste brandstof;"},{"id":"e14","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-e4b98a74258fdbd527757179","versionStart":"2024-07-01","versionEnd":"2026-12-10","quote":"26° erkende technicus vloeibare brandstof : een technicus erkend volgens het besluit van de Vlaamse Regering tot vaststelling van het Vlaams reglement van 19 november 2010 inzake erkenningen met betrekking tot het leefmilieu, voor verbrandingscontrole en onderhoud van centrale stooktoestellen, gevoed met vloeibare brandstof;"},{"id":"e15","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-e4b98a74258fdbd527757179","versionStart":"2024-07-01","versionEnd":"2026-12-10","quote":"28° erkende technicus gasvormige brandstof : een technicus erkend volgens het besluit van de Vlaamse Regering tot vaststelling van het Vlaams reglement van 19 november 2010 inzake erkenningen met betrekking tot het leefmilieu, voor verbrandingscontrole en onderhoud van centrale stooktoestellen, gevoed met gasvormige brandstof;"},{"id":"e16","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-e0a0c67c4c5a4da5de35f8ea","versionStart":"2024-07-01","versionEnd":"2026-12-10","quote":"44° ketel met ventilatorbrander: een ketel met brander die los van de verwarmingsketel verkocht mag worden, waarbij de verbrandingslucht wordt aangevoerd met behulp van een ventilator."},{"id":"e17","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-e0a0c67c4c5a4da5de35f8ea","versionStart":"2024-07-01","versionEnd":"2026-12-10","quote":"43° premix-brander: een brander waarbij alle verbrandingslucht gemengd wordt met de brandstof vóór de aanvang van de verbranding;"},{"id":"e18","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-106972f6665d7c325021f19f","versionStart":"2024-07-01","versionEnd":"2026-12-10","quote":"ART. 2. (vanaf 2024-07-01 tot 2026-12-10)"}],"actor":{"text":"The user (gebruiker) of a central heating appliance.","evidenceIds":["e2"]},"action":{"text":"Has the appliance periodically maintained according to the table in art. 8, 4°, by the type of person the table names for the fuel.","evidenceIds":["e3","e4"]},"conditions":[{"text":"Solid fuel, any output: annual maintenance by a trained professional (a person competent to maintain solid-fuel central heating appliances).","evidenceIds":["e5","e8"]},{"text":"Liquid fuel, nominal output of 20 kW or more: annual maintenance by a technician recognised under VLAREL for combustion checks and maintenance of liquid-fuel appliances.","evidenceIds":["e6","e9"]},{"text":"Gaseous fuel, nominal output of 20 kW or more: maintenance by a technician recognised under VLAREL for gas appliances; level GI or GII for boilers with a non-premix or premix burner, level GII for boilers with a fan burner (a burner that may be sold separately from the boiler, with combustion air supplied by a fan).","evidenceIds":["e7","e10","e11","e12"]}],"timing":[{"text":"Annual for solid and liquid fuel; every two years ('tweejaarlijks') for gaseous fuel. Art. 8 in this wording since 5 September 2016.","evidenceIds":["e1","e5","e6","e7"]}],"quantities":[{"text":"Capacity threshold of 20 kW nominal output for liquid and gaseous fuel; no threshold for solid fuel ('Alle').","evidenceIds":["e5","e6","e7"]}],"limitations":["Source: Flemish Government decree of 8 December 2006 on the maintenance and inspection of central heating appliances for heating buildings or producing domestic hot water (Belgian Official Gazette 27 April 2007, numac 2007035507) as archived from Codex Vlaanderen open data on 9 December 2026 (SHA-256 33a9bae6…7b8ab3), plain text without version IDs. Codex dates the cited article versions as follows: art. 8 from 5 September 2016; art. 2 from 11 December 2026 (the version quoted). The authentic Gazette texts of the decree and its amending acts, and any later amendment or correction, were not verified.","'Tweejaarlijks' means once every two years (twice a year would be 'halfjaarlijks'); confirmed by the project owner on 9 December 2026, and consistent with the maximum-interval rule in the same article (frequency plus three months).","The table lists no row for liquid-fuel or gas appliances below 20 kW; whether such appliances have no periodic maintenance duty under this decree, or are covered elsewhere (for example by the Energy Decree or a product rule), is not established here.","For gas boilers with a fan burner the table requires level GII only; what levels GI and GII cover, and the conditions for each, are in VLAREL and were not read. Recognition of technicians (categories, levels GI and GII, conditions, training, validity and withdrawal) is governed by VLAREL (decree of 19 November 2010), which this proposition does not read; arts. 16 to 30 of this decree (the former recognition chapters V and VI) appear only as '...' in the archived text.","Version: the evidence quotes art. 2 in the version in force from 11 December 2026 (passages p-b0690b4b4186fac732ddacc4, p-69aadf019756ac9b460fd406). The earlier version, from 1 July 2024 to 10 December 2026, differs only in 5° (the supervisor; see lk-a4c49678-5016-464e-8cdb-1cc0e2d08c13); definitions 26°, 28°, 38°, 43° and 44° keep the same wording in both, so the reading is the same before and after 11 December 2026.","LR5 improvement 2026-12-11: art. 2 evidence (e8 to e12) re-anchored from the version that ended on 10 December 2026 to the version in force from 11 December 2026; the two versions differ only in 5° (compared line by line), so no claim changed.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; it does not establish that a company, appliance, building or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-07-01","evidenceIds":["e18","e13","e14","e15","e16","e17"],"note":"Start of the archived Codex Vlaanderen version of art. 2 of 1 July 2024, which has the definitions quoted here (38°, 26°, 28°, 44° and 43°) in the same words as the version from 11 December 2026. The two archived versions differ only in point 5° (the supervisor). No other quoted article has a later version start. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-030d6808-eb3e-4e6d-b681-86201c0065db

- inputSha256: `d8058258bcb134f6e8e17569d35cf8c7e3759c7ed1112b5f98b7503d56b20b72`
- dependencyDigests: `{}`
- passages: flemish-central-heating-maintenance-decree-2006-12-08/p-4349d07046d77e070535bf8a (context), flemish-central-heating-maintenance-decree-2006-12-08/p-d9bec3a37834d84cdc3003e3 (cited), flemish-central-heating-maintenance-decree-2006-12-08/p-b0690b4b4186fac732ddacc4 (context), flemish-central-heating-maintenance-decree-2006-12-08/p-178b902654ab8d3bc7127a93 (context), flemish-central-heating-maintenance-decree-2006-12-08/p-42d23617a98176e931166fb4 (cited), flemish-central-heating-maintenance-decree-2006-12-08/p-67cafe0ca06abf01d37d0bd7 (context), flemish-central-heating-maintenance-decree-2006-12-08/p-dff0a7c7fb70f6ad900e563d (context), flemish-central-heating-maintenance-decree-2006-12-08/p-438ff8416e5252361bc1ca61 (cited), flemish-central-heating-maintenance-decree-2006-12-08/p-c0244687648bdc1e30819462 (context), flemish-central-heating-maintenance-decree-2006-12-08/p-ef8d1be09c7566dd253abf29 (context), flemish-central-heating-maintenance-decree-2006-12-08/p-106972f6665d7c325021f19f (cited), flemish-central-heating-maintenance-decree-2006-12-08/p-e4b98a74258fdbd527757179 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-030d6808-eb3e-4e6d-b681-86201c0065db","kind":"definition","title":"Central heating appliances decree, art. 2, 10° and 11° (version in force from 11 December 2026, same wording from 1 July 2024) with art. 45: a 'new' central heating appliance is one that, after the decree's entry into force (1 June 2007), was first put into use, had its boiler or burner replaced, was rebuilt or was moved; every other central heating appliance is 'existing'","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-d9bec3a37834d84cdc3003e3","versionStart":"2026-12-11","quote":"10° nieuw centraal stooktoestel : een centraal stooktoestel dat na de inwerkingtreding van dit besluit een van onderstaande handelingen heeft ondergaan :"},{"id":"e2","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-d9bec3a37834d84cdc3003e3","versionStart":"2026-12-11","quote":"a) het stooktoestel werd voor het eerst in gebruik genomen;"},{"id":"e3","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-d9bec3a37834d84cdc3003e3","versionStart":"2026-12-11","quote":"b) de ketel of brander van het stooktoestel werd vervangen;"},{"id":"e4","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-d9bec3a37834d84cdc3003e3","versionStart":"2026-12-11","quote":"c) het stooktoestel werd verbouwd;"},{"id":"e5","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-d9bec3a37834d84cdc3003e3","versionStart":"2026-12-11","quote":"d) het stooktoestel werd verplaatst."},{"id":"e6","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-d9bec3a37834d84cdc3003e3","versionStart":"2026-12-11","quote":"11° bestaand centraal stooktoestel : een centraal stooktoestel dat niet beantwoordt aan de definitie van een nieuw centraal stooktoestel;"},{"id":"e7","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-42d23617a98176e931166fb4","versionStart":"2007-06-01","quote":"Dit besluit treedt in werking op de eerste dag van de tweede maand die volgt op de maand waarin het in het Belgisch Staatsblad is bekendgemaakt."},{"id":"e8","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-42d23617a98176e931166fb4","versionStart":"2007-06-01","quote":"ART. 45. (vanaf 2007-06-01)"},{"id":"e9","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-438ff8416e5252361bc1ca61","versionStart":"2014-10-04","quote":"§ 1. De eigenaar van een nieuw centraal stooktoestel zorgt ervoor dat de goede en veilige staat van werking van het toestel, vóór de ingebruikname door de gebruiker, gekeurd wordt."},{"id":"e10","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-438ff8416e5252361bc1ca61","versionStart":"2014-10-04","quote":"In afwijking van het bepaalde in het eerste lid is de eigenaar van een nieuw centraal stooktoestel gevoed met gasvormige brandstof dat in gebruik werd genomen vóór 1 juni 2010, niet verplicht tot keuring voor eerste ingebruikname."},{"id":"e11","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-106972f6665d7c325021f19f","versionStart":"2024-07-01","versionEnd":"2026-12-10","quote":"10° nieuw centraal stooktoestel : een centraal stooktoestel dat na de inwerkingtreding van dit besluit een van onderstaande handelingen heeft ondergaan :"},{"id":"e12","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-106972f6665d7c325021f19f","versionStart":"2024-07-01","versionEnd":"2026-12-10","quote":"a) het stooktoestel werd voor het eerst in gebruik genomen;"},{"id":"e13","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-106972f6665d7c325021f19f","versionStart":"2024-07-01","versionEnd":"2026-12-10","quote":"b) de ketel of brander van het stooktoestel werd vervangen;"},{"id":"e14","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-106972f6665d7c325021f19f","versionStart":"2024-07-01","versionEnd":"2026-12-10","quote":"c) het stooktoestel werd verbouwd;"},{"id":"e15","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-106972f6665d7c325021f19f","versionStart":"2024-07-01","versionEnd":"2026-12-10","quote":"d) het stooktoestel werd verplaatst."},{"id":"e16","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-106972f6665d7c325021f19f","versionStart":"2024-07-01","versionEnd":"2026-12-10","quote":"11° bestaand centraal stooktoestel : een centraal stooktoestel dat niet beantwoordt aan de definitie van een nieuw centraal stooktoestel;"},{"id":"e17","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-106972f6665d7c325021f19f","versionStart":"2024-07-01","versionEnd":"2026-12-10","quote":"ART. 2. (vanaf 2024-07-01 tot 2026-12-10)"}],"actor":{"text":"Owners and users of central heating appliances, and installers who first commission, replace the boiler or burner of, rebuild or move one.","evidenceIds":["e1"]},"action":{"text":"Classifies a central heating appliance as 'new' when, after the decree's entry into force, it was first put into use, its boiler or burner was replaced, it was rebuilt or it was moved; all others are 'existing'. The 'new' status triggers the inspection before first use (art. 7).","evidenceIds":["e1","e2","e3","e4","e5","e6","e9"]},"exceptions":[{"text":"The 'new' status does not always lead to the inspection before first use: by derogation, the owner of a new gas-fired central heating appliance that was put into use before 1 June 2010 is not required to have it inspected before first use (art. 7, § 1, second paragraph).","evidenceIds":["e9","e10"]}],"timing":[{"text":"The decree entered into force on the first day of the second month after its publication; with publication in the Gazette of 27 April 2007 Codex dates that as 1 June 2007.","evidenceIds":["e7","e8"]}],"limitations":["Source: Flemish Government decree of 8 December 2006 on the maintenance and inspection of central heating appliances for heating buildings or producing domestic hot water (Belgian Official Gazette 27 April 2007, numac 2007035507) as archived from Codex Vlaanderen open data on 9 December 2026 (SHA-256 33a9bae6…7b8ab3), plain text without version IDs. Codex dates the cited article versions as follows: art. 2 from 11 December 2026 (the version quoted); art. 45 from 1 June 2007; art. 7 from 4 October 2014. The authentic Gazette texts of the decree and its amending acts, and any later amendment or correction, were not verified.","The text does not define 'verbouwd' (rebuilt); which interventions short of replacing the boiler or burner (for example replacing a heat exchanger, control unit or fan) make an appliance 'new' is not decided here.","Version: the evidence quotes art. 2 in the version in force from 11 December 2026 (passage p-d9bec3a37834d84cdc3003e3). The earlier version, from 1 July 2024 to 10 December 2026, differs only in 5° (the supervisor; see lk-a4c49678-5016-464e-8cdb-1cc0e2d08c13); definitions 10° and 11° keep the same wording in both, so the reading is the same before and after 11 December 2026.","LR5 improvement 2026-12-11: art. 2 evidence (e1 to e6) re-anchored from the version that ended on 10 December 2026 to the version in force from 11 December 2026; the two versions differ only in 5° (compared line by line), so no claim changed.","LR5 improvement 2026-12-11: the art. 7, § 1, second paragraph derogation (no inspection before first use for a new gas-fired appliance put into use before 1 June 2010) added as an exception (e10), after both reviews and the trial review raised it.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; it does not establish that a company, appliance, building or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-07-01","evidenceIds":["e17","e11","e12","e13","e14","e15","e16"],"note":"Start of the archived Codex Vlaanderen version of art. 2 of 1 July 2024, which has the definitions quoted here (10° and 11°) in the same words as the version from 11 December 2026. The two archived versions differ only in point 5° (the supervisor). No other quoted article has a later version start. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-07072692-523a-4e06-b749-a34be7e14a85

- inputSha256: `93315574cb3791f06fa0d257483fabc65c05785dcd37d657f2f47af57b719c05`
- dependencyDigests: `{}`
- passages: flemish-central-heating-maintenance-decree-2006-12-08/p-e2e0fec7625ad7abbc5b792d (context), flemish-central-heating-maintenance-decree-2006-12-08/p-00526488d4926a907a319a47 (cited), flemish-central-heating-maintenance-decree-2006-12-08/p-dff0a7c7fb70f6ad900e563d (context), flemish-central-heating-maintenance-decree-2006-12-08/p-4349d07046d77e070535bf8a (context), flemish-central-heating-maintenance-decree-2006-12-08/p-d9bec3a37834d84cdc3003e3 (cited), flemish-central-heating-maintenance-decree-2006-12-08/p-b0690b4b4186fac732ddacc4 (context), flemish-central-heating-maintenance-decree-2006-12-08/p-69aadf019756ac9b460fd406 (cited), flemish-central-heating-maintenance-decree-2006-12-08/p-ef8d1be09c7566dd253abf29 (context), flemish-central-heating-maintenance-decree-2006-12-08/p-106972f6665d7c325021f19f (cited), flemish-central-heating-maintenance-decree-2006-12-08/p-e4b98a74258fdbd527757179 (context), flemish-central-heating-maintenance-decree-2006-12-08/p-e0a0c67c4c5a4da5de35f8ea (cited), flemish-central-heating-maintenance-decree-2006-12-08/p-e3dc7606d4a56c4e966936e9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-07072692-523a-4e06-b749-a34be7e14a85","kind":"definition","title":"Central heating appliances decree (8 December 2006), art. 1 and art. 2, 6° and 9° (art. 2 in the version in force from 11 December 2026, same wording from 1 July 2024): the decree applies to central heating appliances used mainly to heat buildings and optionally to make domestic hot water; a central heating appliance is one with a central boiler (and optionally a separate burner) whose heat is distributed through a ducted system to several separate rooms","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-00526488d4926a907a319a47","versionStart":"2014-10-04","quote":"ART. 1. (vanaf 2014-10-04)"},{"id":"e2","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-00526488d4926a907a319a47","versionStart":"2014-10-04","quote":"De bepalingen van dit besluit zijn van toepassing op de centrale stooktoestellen die in hoofdzaak gebruikt worden voor het verwarmen van gebouwen en optioneel voor het aanmaken van warm verbruikswater."},{"id":"e3","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-d9bec3a37834d84cdc3003e3","versionStart":"2026-12-11","quote":"6° stooktoestel : technisch toestel waarin vaste, vloeibare of gasvormige brandstof verbrand wordt om de gegenereerde warmte te gebruiken voor ruimteverwarming en optioneel voor de aanmaak van warm verbruikswater;"},{"id":"e4","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-d9bec3a37834d84cdc3003e3","versionStart":"2026-12-11","quote":"9° centraal stooktoestel : een stooktoestel met een centrale stookketel, en, optioneel, een aparte brander, waarbij de gegenereerde warmte via een geleid en gekanaliseerd transportsysteem gedistribueerd wordt naar meerdere, afzonderlijke ruimten waar deze warmte aangewend wordt om het binnenklimaat van de betreffende ruimte te conditioneren en, optioneel, naar een voorziening voor de productie van warm verbruikswater;"},{"id":"e5","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-69aadf019756ac9b460fd406","versionStart":"2026-12-11","quote":"40° gebouw : een overdekte constructie met muren waarvoor energie gebruikt wordt om het binnenklimaat te regelen;"},{"id":"e6","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-69aadf019756ac9b460fd406","versionStart":"2026-12-11","quote":"41° nominaal vermogen : het maximale verwarmingsvermogen, uitgedrukt in kW, dat door de fabrikant voor continu gebruik is aangegeven en gegarandeerd, waarbij het door hem aangegeven nuttig rendement wordt gehaald."},{"id":"e7","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-d9bec3a37834d84cdc3003e3","versionStart":"2026-12-11","quote":"ART. 2. (vanaf 2026-12-11)"},{"id":"e8","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-106972f6665d7c325021f19f","versionStart":"2024-07-01","versionEnd":"2026-12-10","quote":"6° stooktoestel : technisch toestel waarin vaste, vloeibare of gasvormige brandstof verbrand wordt om de gegenereerde warmte te gebruiken voor ruimteverwarming en optioneel voor de aanmaak van warm verbruikswater;"},{"id":"e9","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-106972f6665d7c325021f19f","versionStart":"2024-07-01","versionEnd":"2026-12-10","quote":"9° centraal stooktoestel : een stooktoestel met een centrale stookketel, en, optioneel, een aparte brander, waarbij de gegenereerde warmte via een geleid en gekanaliseerd transportsysteem gedistribueerd wordt naar meerdere, afzonderlijke ruimten waar deze warmte aangewend wordt om het binnenklimaat van de betreffende ruimte te conditioneren en, optioneel, naar een voorziening voor de productie van warm verbruikswater;"},{"id":"e10","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-e0a0c67c4c5a4da5de35f8ea","versionStart":"2024-07-01","versionEnd":"2026-12-10","quote":"40° gebouw : een overdekte constructie met muren waarvoor energie gebruikt wordt om het binnenklimaat te regelen;"},{"id":"e11","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-e0a0c67c4c5a4da5de35f8ea","versionStart":"2024-07-01","versionEnd":"2026-12-10","quote":"41° nominaal vermogen : het maximale verwarmingsvermogen, uitgedrukt in kW, dat door de fabrikant voor continu gebruik is aangegeven en gegarandeerd, waarbij het door hem aangegeven nuttig rendement wordt gehaald."},{"id":"e12","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-106972f6665d7c325021f19f","versionStart":"2024-07-01","versionEnd":"2026-12-10","quote":"ART. 2. (vanaf 2024-07-01 tot 2026-12-10)"}],"actor":{"text":"The decree's provisions apply to central heating appliances (owners, users, and the persons who inspect and maintain them).","evidenceIds":["e1","e2"]},"action":{"text":"Defines a heating appliance as a technical appliance burning solid, liquid or gaseous fuel for space heating and optionally domestic hot water, and a central heating appliance as one with a central boiler, optionally a separate burner, distributing heat through a ducted transport system to several separate rooms and optionally to a hot-water facility.","evidenceIds":["e3","e4"]},"conditions":[{"text":"The appliance is mainly used to heat buildings; a building is a covered construction with walls in which energy is used to regulate the indoor climate.","evidenceIds":["e2","e5"]},{"text":"Capacity thresholds elsewhere in the decree use the nominal output: the maximum heating output in kW stated and guaranteed by the manufacturer for continuous use.","evidenceIds":["e6"]}],"timing":[{"text":"Art. 1 in this wording since 4 October 2014; art. 2 is quoted in the version in force from 11 December 2026, whose definitions cited here have the same wording as the version from 1 July 2024 to 10 December 2026.","evidenceIds":["e1","e7"]}],"limitations":["Source: Flemish Government decree of 8 December 2006 on the maintenance and inspection of central heating appliances for heating buildings or producing domestic hot water (Belgian Official Gazette 27 April 2007, numac 2007035507) as archived from Codex Vlaanderen open data on 9 December 2026 (SHA-256 33a9bae6…7b8ab3), plain text without version IDs. Codex dates the cited article versions as follows: art. 1 from 4 October 2014; art. 2 from 11 December 2026 (the version quoted). The authentic Gazette texts of the decree and its amending acts, and any later amendment or correction, were not verified.","Whether a given installation is 'central' (heat distributed to several separate rooms) or a local appliance outside the decree, and whether heat pumps, district heating substations or appliances used mainly for process heat fall outside it, is not decided here; the definition is limited to appliances that burn fuel.","Version: the evidence quotes art. 2 in the version in force from 11 December 2026 (passages p-d9bec3a37834d84cdc3003e3, p-69aadf019756ac9b460fd406). The earlier version, from 1 July 2024 to 10 December 2026, differs only in 5° (the supervisor; see lk-a4c49678-5016-464e-8cdb-1cc0e2d08c13); definitions 6°, 9°, 40° and 41° keep the same wording in both, so the reading is the same before and after 11 December 2026.","LR5 improvement 2026-12-11: art. 2 evidence (e3 to e7) re-anchored from the version that ended on 10 December 2026 to the version in force from 11 December 2026; the two versions differ only in 5° (compared line by line), so no claim changed.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; it does not establish that a company, appliance, building or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-07-01","evidenceIds":["e12","e8","e9","e10","e11"],"note":"Start of the archived Codex Vlaanderen version of art. 2 of 1 July 2024, which has the definitions quoted here (6°, 9°, 40° and 41°) in the same words as the version from 11 December 2026. The two archived versions differ only in point 5° (the supervisor). No other quoted article has a later version start. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-2183b719-5e3f-4007-911a-286df4e5f530

- inputSha256: `44e47fdc6fd1f63822070fb64122a9ca3c2892b2ea6adecb5f1887a1b0d21c8f`
- dependencyDigests: `{}`
- passages: flemish-central-heating-maintenance-decree-2006-12-08/p-613e820b61420953290a7c64 (context), flemish-central-heating-maintenance-decree-2006-12-08/p-fa551b41682a182ef68991cc (cited), flemish-central-heating-maintenance-decree-2006-12-08/p-a3d94733eea2e54e9ea2cb23 (context), flemish-central-heating-maintenance-decree-2006-12-08/p-1768a981f56d7b4162ca6d6d (context), flemish-central-heating-maintenance-decree-2006-12-08/p-ac4d97d15bd035a72b5d970f (cited), flemish-central-heating-maintenance-decree-2006-12-08/p-0fecdf90e5ea11102de39a6b (context), flemish-central-heating-maintenance-decree-2006-12-08/p-b0690b4b4186fac732ddacc4 (context), flemish-central-heating-maintenance-decree-2006-12-08/p-69aadf019756ac9b460fd406 (cited), flemish-central-heating-maintenance-decree-2006-12-08/p-24437e1e456317a01ab919d1 (context), flemish-central-heating-maintenance-decree-2006-12-08/p-0f5ca7d2af33a96900233515 (cited), flemish-central-heating-maintenance-decree-2006-12-08/p-4349d07046d77e070535bf8a (context), flemish-central-heating-maintenance-decree-2006-12-08/p-216254c2b17d185f574fd3a6 (context), flemish-central-heating-maintenance-decree-2006-12-08/p-910ae0620e37d8bb5f03dc27 (cited), flemish-central-heating-maintenance-decree-2006-12-08/p-e7c3b8ad68492e012d6b0283 (context), flemish-central-heating-maintenance-decree-2006-12-08/p-ad58c1b1539a112debaa0b2f (context), flemish-central-heating-maintenance-decree-2006-12-08/p-cd6a71735b1c71e642d60cd3 (cited), flemish-central-heating-maintenance-decree-2006-12-08/p-9e4b80101451184c3d1708af (context), flemish-central-heating-maintenance-decree-2006-12-08/p-e4b98a74258fdbd527757179 (context), flemish-central-heating-maintenance-decree-2006-12-08/p-e0a0c67c4c5a4da5de35f8ea (cited), flemish-central-heating-maintenance-decree-2006-12-08/p-e3dc7606d4a56c4e966936e9 (context), flemish-central-heating-maintenance-decree-2006-12-08/p-ef8d1be09c7566dd253abf29 (context), flemish-central-heating-maintenance-decree-2006-12-08/p-106972f6665d7c325021f19f (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-2183b719-5e3f-4007-911a-286df4e5f530","kind":"obligation","title":"Central heating appliances decree, art. 8, 4° and art. 13, § 5: a chimney sweep may always clean and check the flue but nothing else; where the flue must be cleaned and checked during maintenance it is done before the appliance is cleaned, and a technician who does not clean and check the flue himself starts the maintenance only after the flue cleaning certificate has been shown to him","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-fa551b41682a182ef68991cc","versionStart":"2016-09-05","quote":"Het reinigen en het controleren van het rookgasafvoerkanaal mag steeds door een schoorsteenveger uitgevoerd worden;"},{"id":"e2","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-fa551b41682a182ef68991cc","versionStart":"2016-09-05","quote":"Als bij de onderhoudsbeurt, vermeld in artikel 13, het rookgasafvoerkanaal gereinigd en gecontroleerd moet worden, zal dat voorafgaand aan de reinigingsbeurt van het centrale stooktoestel gebeuren. Als de technicus de reiniging en controle van het rookgasafvoerkanaal niet zelf uitvoert, zal het reinigingsattest daarvan aan de erkende technicus worden voorgelegd."},{"id":"e3","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-ac4d97d15bd035a72b5d970f","versionStart":"2019-10-01","quote":"Een schoorsteenveger mag het rookgasafvoerkanaal alleen reinigen en controleren. Als de technicus het rookgasafvoerkanaal niet zelf reinigt en controleert, vat hij het onderhoud pas aan nadat hem het reinigingsattest is voorgelegd."},{"id":"e4","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-69aadf019756ac9b460fd406","versionStart":"2026-12-11","quote":"37° schoorsteenveger : persoon, die vakbekwaam is in het reinigen en controleren van het rookgasafvoerkanaal van een stooktoestel;"},{"id":"e5","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-0f5ca7d2af33a96900233515","versionStart":"2024-07-01","quote":"Een schoorsteenveger mag alleen een reinigingsattest opstellen voor het gedeelte reinigen en controleren van het rookgasafvoerkanaal."},{"id":"e6","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-910ae0620e37d8bb5f03dc27","versionStart":"2019-10-01","quote":"ART. 13. (vanaf 2019-10-01)"},{"id":"e7","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-fa551b41682a182ef68991cc","versionStart":"2016-09-05","quote":"ART. 8. (vanaf 2016-09-05)"},{"id":"e8","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-cd6a71735b1c71e642d60cd3","versionStart":"2024-07-01","quote":"ART. 15. (vanaf 2024-07-01)"},{"id":"e9","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-fa551b41682a182ef68991cc","versionStart":"2016-09-05","quote":"Vaste brandstof | Alle | Jaarlijks | geschoolde vakman"},{"id":"e10","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-ac4d97d15bd035a72b5d970f","versionStart":"2019-10-01","quote":"§ 5. De persoon die belast is met het uitvoeren van het onderhoud van een centraal stooktoestel beschikt over een erkenning als :"},{"id":"e11","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-fa551b41682a182ef68991cc","versionStart":"2016-09-05","quote":"De gebruiker van een centraal stooktoestel moet :"},{"id":"e12","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-e0a0c67c4c5a4da5de35f8ea","versionStart":"2024-07-01","versionEnd":"2026-12-10","quote":"37° schoorsteenveger : persoon, die vakbekwaam is in het reinigen en controleren van het rookgasafvoerkanaal van een stooktoestel;"},{"id":"e13","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-106972f6665d7c325021f19f","versionStart":"2024-07-01","versionEnd":"2026-12-10","quote":"ART. 2. (vanaf 2024-07-01 tot 2026-12-10)"}],"actor":{"text":"The recognised technician carrying out the maintenance, a chimney sweep (a person competent to clean and check the flue of a heating appliance) and the user.","evidenceIds":["e2","e3","e4","e11"]},"action":{"text":"The flue is cleaned and checked before the appliance itself is cleaned; if the technician does not do this himself, the chimney sweep's cleaning certificate is shown to him and he starts the maintenance only after that.","evidenceIds":["e2","e3"]},"conditions":[{"text":"Applies where the flue has to be cleaned and checked as part of the maintenance under art. 13.","evidenceIds":["e2"]}],"exceptions":[{"text":"A chimney sweep may only clean and check the flue, and may only draw up a cleaning certificate for that part; the rest of the maintenance stays with the recognised technician or, for solid fuel, the trained professional.","evidenceIds":["e1","e3","e5","e9","e10"]}],"timing":[{"text":"Art. 8 since 5 September 2016, art. 13 since 1 October 2019, art. 15 since 1 July 2024.","evidenceIds":["e6","e7","e8"]}],"limitations":["Source: Flemish Government decree of 8 December 2006 on the maintenance and inspection of central heating appliances for heating buildings or producing domestic hot water (Belgian Official Gazette 27 April 2007, numac 2007035507) as archived from Codex Vlaanderen open data on 9 December 2026 (SHA-256 33a9bae6…7b8ab3), plain text without version IDs. Codex dates the cited article versions as follows: art. 8 from 5 September 2016; art. 13 from 1 October 2019; art. 15 from 1 July 2024; art. 2 from 11 December 2026 (the version quoted). The authentic Gazette texts of the decree and its amending acts, and any later amendment or correction, were not verified.","The decree sets no qualification or recognition for chimney sweeps beyond competence ('vakbekwaam'); any recognition or professional-access rule for chimney sweeps elsewhere was not checked.","Version: the evidence quotes art. 2 in the version in force from 11 December 2026 (passage p-69aadf019756ac9b460fd406). The earlier version, from 1 July 2024 to 10 December 2026, differs only in 5° (the supervisor; see lk-a4c49678-5016-464e-8cdb-1cc0e2d08c13); definition 37° keeps the same wording in both, so the reading is the same before and after 11 December 2026.","LR5 improvement 2026-12-11: art. 2 evidence (e4) re-anchored from the version that ended on 10 December 2026 to the version in force from 11 December 2026; the two versions differ only in 5° (compared line by line), so no claim changed.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; it does not establish that a company, appliance, building or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-07-01","evidenceIds":["e13","e12"],"note":"Start of the archived Codex Vlaanderen version of art. 2 of 1 July 2024, which has the definitions quoted here (37°) in the same words as the version from 11 December 2026. The two archived versions differ only in point 5° (the supervisor). No other quoted article has a later version start. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-2c2378f8-00f6-4637-89a5-c1a8f64fde06

- inputSha256: `aeb3a43dc794675e4ee923654f19254afc658a0dbccdeae928e1b0c4bd33d3a2`
- dependencyDigests: `{}`
- passages: flemish-central-heating-maintenance-decree-2006-12-08/p-cd6a71735b1c71e642d60cd3 (cited), flemish-central-heating-maintenance-decree-2006-12-08/p-9e4b80101451184c3d1708af (cited), flemish-central-heating-maintenance-decree-2006-12-08/p-d5a022ca93d454d31e0ef82d (cited), flemish-central-heating-maintenance-decree-2006-12-08/p-5acedb64a5058babe22b88ee (context), flemish-central-heating-maintenance-decree-2006-12-08/p-4db5ba1e0c0dba5fe9fc1e62 (context), flemish-central-heating-maintenance-decree-2006-12-08/p-24437e1e456317a01ab919d1 (cited), flemish-central-heating-maintenance-decree-2006-12-08/p-0f5ca7d2af33a96900233515 (context), flemish-central-heating-maintenance-decree-2006-12-08/p-ad58c1b1539a112debaa0b2f (context), flemish-central-heating-maintenance-decree-2006-12-08/p-5b1ebba03d7c0f35c00e493f (context), flemish-central-heating-maintenance-decree-2006-12-08/p-7f5340122ad94406b7018ebc (cited), flemish-central-heating-maintenance-decree-2006-12-08/p-ef8d1be09c7566dd253abf29 (context), flemish-central-heating-maintenance-decree-2006-12-08/p-b0690b4b4186fac732ddacc4 (context), flemish-central-heating-maintenance-decree-2006-12-08/p-69aadf019756ac9b460fd406 (cited), flemish-central-heating-maintenance-decree-2006-12-08/p-e4b98a74258fdbd527757179 (context), flemish-central-heating-maintenance-decree-2006-12-08/p-e0a0c67c4c5a4da5de35f8ea (cited), flemish-central-heating-maintenance-decree-2006-12-08/p-e3dc7606d4a56c4e966936e9 (context), flemish-central-heating-maintenance-decree-2006-12-08/p-106972f6665d7c325021f19f (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-2c2378f8-00f6-4637-89a5-c1a8f64fde06","kind":"obligation","title":"Central heating appliances decree, art. 15, §§ 1, 2 and 5: the inspecting technician hands the owner a properly completed inspection report and combustion certificate; the person who did a partial or full maintenance hands the user the properly completed cleaning and/or combustion certificate; each keeps a duplicate available to the supervisor for at least one year; a report or certificate is valid only if properly completed with at least the data of the annex III model in legible characters","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-9e4b80101451184c3d1708af","versionStart":"2024-07-01","quote":"§1. De persoon die de keuring van een nieuw centraal stooktoestel, bedoeld in artikel 7, uitvoert, overhandigt aan de eigenaar een behoorlijk ingevuld keuringsrapport en een verbrandingsattest. Een duplicaat ervan houdt hij gedurende minstens één jaar ter beschikking van de toezichthouder."},{"id":"e2","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-d5a022ca93d454d31e0ef82d","versionStart":"2024-07-01","quote":"§2. De persoon die de gedeeltelijke of de volledige onderhoudsbeurt van artikel 8, 4°, heeft uitgevoerd overhandigt aan de gebruiker van het centrale stooktoestel het behoorlijk ingevulde reinigingsattest en/of het behoorlijk ingevulde verbrandingsattest. Een duplicaat ervan houdt hij gedurende minstens één jaar ter beschikking van de toezichthouder."},{"id":"e3","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-24437e1e456317a01ab919d1","versionStart":"2024-07-01","quote":"§5. Een behoorlijk ingevuld reinigingsattest, verbrandingsattest of keuringsrapport bevat minstens de gegevens, gevraagd in het toepasselijke model uit bijlage III in duidelijk leesbare alfanumerieke tekens. Een rapport of attest is enkel geldig indien het behoorlijk werd ingevuld."},{"id":"e4","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-cd6a71735b1c71e642d60cd3","versionStart":"2024-07-01","quote":"ART. 15. (vanaf 2024-07-01)"},{"id":"e5","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-cd6a71735b1c71e642d60cd3","versionStart":"2024-07-01","quote":"Afgeven en ter beschikking houden van attesten en rapporten"},{"id":"e6","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-7f5340122ad94406b7018ebc","versionStart":"2019-10-01","quote":"Modellen van attesten en rapporten"},{"id":"e7","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-7f5340122ad94406b7018ebc","versionStart":"2019-10-01","quote":"I. Model van het reiningingsattest"},{"id":"e8","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-7f5340122ad94406b7018ebc","versionStart":"2019-10-01","quote":"II. Model van het verbrandingsattest"},{"id":"e9","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-7f5340122ad94406b7018ebc","versionStart":"2019-10-01","quote":"III. Model van het keuringsrapport"},{"id":"e10","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-69aadf019756ac9b460fd406","versionStart":"2026-12-11","quote":"32° reinigingsattest: het attest dat opgemaakt wordt na het beëindigen van de reinigingsbeurt van het centrale stooktoestel of het rookgasafvoerkanaal;"},{"id":"e11","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-69aadf019756ac9b460fd406","versionStart":"2026-12-11","quote":"33° verbrandingsattest: het attest dat opgemaakt wordt na de verbrandingscontrole van het centrale stooktoestel;"},{"id":"e12","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-e0a0c67c4c5a4da5de35f8ea","versionStart":"2024-07-01","versionEnd":"2026-12-10","quote":"32° reinigingsattest: het attest dat opgemaakt wordt na het beëindigen van de reinigingsbeurt van het centrale stooktoestel of het rookgasafvoerkanaal;"},{"id":"e13","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-e0a0c67c4c5a4da5de35f8ea","versionStart":"2024-07-01","versionEnd":"2026-12-10","quote":"33° verbrandingsattest: het attest dat opgemaakt wordt na de verbrandingscontrole van het centrale stooktoestel;"},{"id":"e14","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-106972f6665d7c325021f19f","versionStart":"2024-07-01","versionEnd":"2026-12-10","quote":"ART. 2. (vanaf 2024-07-01 tot 2026-12-10)"}],"actor":{"text":"The person who carries out the first-use inspection, and the person who carries out a partial or full maintenance of art. 8, 4°.","evidenceIds":["e1","e2"]},"action":{"text":"Hands over the properly completed documents (inspection report and combustion certificate to the owner after a first-use inspection; cleaning and/or combustion certificate to the user after maintenance) and keeps a duplicate available to the supervisor.","evidenceIds":["e1","e2","e10","e11"]},"conditions":[{"text":"A document is properly completed when it contains at least the data required by the applicable annex III model (cleaning certificate, combustion certificate, inspection report) in clearly legible alphanumeric characters; otherwise it is not valid.","evidenceIds":["e3","e6","e7","e8","e9"]}],"timing":[{"text":"Duplicates kept for at least one year. Art. 15 in this wording since 1 July 2024; annex III since 1 October 2019.","evidenceIds":["e1","e2","e4","e5"]}],"quantities":[{"text":"Retention of the technician's duplicate: at least one year.","evidenceIds":["e1","e2"]}],"limitations":["Source: Flemish Government decree of 8 December 2006 on the maintenance and inspection of central heating appliances for heating buildings or producing domestic hot water (Belgian Official Gazette 27 April 2007, numac 2007035507) as archived from Codex Vlaanderen open data on 9 December 2026 (SHA-256 33a9bae6…7b8ab3), plain text without version IDs. Codex dates the cited article versions as follows: art. 15 from 1 July 2024; annex III from 1 October 2019; art. 2 from 11 December 2026 (the version quoted). The authentic Gazette texts of the decree and its amending acts, and any later amendment or correction, were not verified.","The annex III model forms are not reproduced in the archived plain text (only their titles); the required fields were not read. A Flie certificate template must not be presented as an official model until a human compares it with the published annex.","Art. 15, §§ 3 and 4 appear as '...' (repealed or not shown). Whether the duty to keep a duplicate falls on the individual technician or on the employing company is not stated; 'hij' refers to the person who carried out the work.","Keeping duplicates for at least one year is a minimum; it is not a maximum retention period under data-protection law, which was not assessed.","LR5 improvement 2026-12-11: art. 2 evidence (e10 and e11) re-anchored from the version that ended on 10 December 2026 to the version in force from 11 December 2026; the two versions differ only in 5° (compared line by line), so no claim changed.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; it does not establish that a company, appliance, building or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions.","Update, 9 December 2026: the annex III models (Gazette of 26 September 2019, art. 221 of the decree of 3 May 2019) are now archived as `flemish-central-heating-annex-iii-forms-gazette-2019-09-26`; their fields, read from the rendered pages, are in lk-d8b8d156-fe8d-408f-8d33-b7554df10b6c.","Version: the evidence quotes art. 2 in the version in force from 11 December 2026 (passage p-69aadf019756ac9b460fd406). The earlier version, from 1 July 2024 to 10 December 2026, differs only in 5° (the supervisor; see lk-a4c49678-5016-464e-8cdb-1cc0e2d08c13); definitions 32° and 33° keep the same wording in both, so the reading is the same before and after 11 December 2026."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-07-01","evidenceIds":["e14","e12","e13"],"note":"Start of the archived Codex Vlaanderen version of art. 2 of 1 July 2024, which has the definitions quoted here (32° and 33°) in the same words as the version from 11 December 2026. The two archived versions differ only in point 5° (the supervisor). No other quoted article has a later version start. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-32225c9f-2db2-48a1-b677-5d8d2dccafc0

- inputSha256: `afb58278580f86bc69b39c0cc4d50c7945a31872e791c0cbe3d557732f408d1e`
- dependencyDigests: `{"lk-2183b719-5e3f-4007-911a-286df4e5f530": "44e47fdc6fd1f63822070fb64122a9ca3c2892b2ea6adecb5f1887a1b0d21c8f"}`
- passages: flemish-central-heating-maintenance-decree-2006-12-08/p-1768a981f56d7b4162ca6d6d (context), flemish-central-heating-maintenance-decree-2006-12-08/p-ac4d97d15bd035a72b5d970f (cited), flemish-central-heating-maintenance-decree-2006-12-08/p-0fecdf90e5ea11102de39a6b (context), flemish-central-heating-maintenance-decree-2006-12-08/p-24437e1e456317a01ab919d1 (context), flemish-central-heating-maintenance-decree-2006-12-08/p-0f5ca7d2af33a96900233515 (cited), flemish-central-heating-maintenance-decree-2006-12-08/p-4349d07046d77e070535bf8a (context), flemish-central-heating-maintenance-decree-2006-12-08/p-216254c2b17d185f574fd3a6 (context), flemish-central-heating-maintenance-decree-2006-12-08/p-910ae0620e37d8bb5f03dc27 (cited), flemish-central-heating-maintenance-decree-2006-12-08/p-e7c3b8ad68492e012d6b0283 (context), flemish-central-heating-maintenance-decree-2006-12-08/p-ad58c1b1539a112debaa0b2f (context), flemish-central-heating-maintenance-decree-2006-12-08/p-cd6a71735b1c71e642d60cd3 (cited), flemish-central-heating-maintenance-decree-2006-12-08/p-9e4b80101451184c3d1708af (context), flemish-central-heating-maintenance-decree-2006-12-08/p-613e820b61420953290a7c64 (context), flemish-central-heating-maintenance-decree-2006-12-08/p-fa551b41682a182ef68991cc (cited), flemish-central-heating-maintenance-decree-2006-12-08/p-a3d94733eea2e54e9ea2cb23 (context), flemish-central-heating-maintenance-decree-2006-12-08/p-b0690b4b4186fac732ddacc4 (context), flemish-central-heating-maintenance-decree-2006-12-08/p-69aadf019756ac9b460fd406 (cited), flemish-central-heating-maintenance-decree-2006-12-08/p-e4b98a74258fdbd527757179 (context), flemish-central-heating-maintenance-decree-2006-12-08/p-e0a0c67c4c5a4da5de35f8ea (cited), flemish-central-heating-maintenance-decree-2006-12-08/p-e3dc7606d4a56c4e966936e9 (context), flemish-central-heating-maintenance-decree-2006-12-08/p-ef8d1be09c7566dd253abf29 (context), flemish-central-heating-maintenance-decree-2006-12-08/p-106972f6665d7c325021f19f (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-32225c9f-2db2-48a1-b677-5d8d2dccafc0","kind":"obligation","title":"Central heating appliances decree, art. 13, § 5 and art. 15, § 6: whoever maintains a gas or liquid-fuel central heating appliance holds a recognition as gas or liquid-fuel technician, and whoever draws up and hands over an inspection report, cleaning or combustion certificate for such an appliance must hold the recognition at the moment of issue; by exception, a chimney sweep, who needs only competence and no recognition under this decree, may clean and check the flue and draw up the cleaning certificate for that part","jurisdiction":"BE-VLG","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46"],"evidence":[{"id":"e1","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-ac4d97d15bd035a72b5d970f","versionStart":"2019-10-01","quote":"§ 5. De persoon die belast is met het uitvoeren van het onderhoud van een centraal stooktoestel beschikt over een erkenning als :"},{"id":"e2","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-ac4d97d15bd035a72b5d970f","versionStart":"2019-10-01","quote":"1° technicus gasvormige brandstof als het centrale stooktoestel gevoed wordt met gasvormige brandstof;"},{"id":"e3","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-ac4d97d15bd035a72b5d970f","versionStart":"2019-10-01","quote":"2° technicus vloeibare brandstof als het centrale stooktoestel gevoed wordt met vloeibare brandstof."},{"id":"e4","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-0f5ca7d2af33a96900233515","versionStart":"2024-07-01","quote":"§6. De persoon die het keuringsrapport, reinigings- of verbrandingsattest opstelt en overhandigt aan de eigenaar of gebruiker van een centraal stooktoestel op gasvormige of vloeibare brandstof, moet op het moment van de uitreikingen daarvan over een erkenning als vermeld in hoofdstuk IV beschikken."},{"id":"e5","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-910ae0620e37d8bb5f03dc27","versionStart":"2019-10-01","quote":"ART. 13. (vanaf 2019-10-01)"},{"id":"e6","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-cd6a71735b1c71e642d60cd3","versionStart":"2024-07-01","quote":"ART. 15. (vanaf 2024-07-01)"},{"id":"e7","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-ac4d97d15bd035a72b5d970f","versionStart":"2019-10-01","quote":"Een schoorsteenveger mag het rookgasafvoerkanaal alleen reinigen en controleren."},{"id":"e8","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-0f5ca7d2af33a96900233515","versionStart":"2024-07-01","quote":"Een schoorsteenveger mag alleen een reinigingsattest opstellen voor het gedeelte reinigen en controleren van het rookgasafvoerkanaal."},{"id":"e9","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-fa551b41682a182ef68991cc","versionStart":"2016-09-05","quote":"Het reinigen en het controleren van het rookgasafvoerkanaal mag steeds door een schoorsteenveger uitgevoerd worden;"},{"id":"e10","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-69aadf019756ac9b460fd406","versionStart":"2026-12-11","quote":"37° schoorsteenveger : persoon, die vakbekwaam is in het reinigen en controleren van het rookgasafvoerkanaal van een stooktoestel;"},{"id":"e11","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-e0a0c67c4c5a4da5de35f8ea","versionStart":"2024-07-01","versionEnd":"2026-12-10","quote":"37° schoorsteenveger : persoon, die vakbekwaam is in het reinigen en controleren van het rookgasafvoerkanaal van een stooktoestel;"},{"id":"e12","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-106972f6665d7c325021f19f","versionStart":"2024-07-01","versionEnd":"2026-12-10","quote":"ART. 2. (vanaf 2024-07-01 tot 2026-12-10)"}],"actor":{"text":"The person maintaining a central heating appliance, and the person who draws up and hands over an inspection report, cleaning certificate or combustion certificate for a gas- or liquid-fuel appliance.","evidenceIds":["e1","e4"]},"action":{"text":"Holds a recognition as gas technician (gas appliances) or liquid-fuel technician (liquid-fuel appliances); for certificates and reports the recognition must be held at the moment they are issued.","evidenceIds":["e2","e3","e4"]},"exceptions":[{"text":"A chimney sweep (a person competent in cleaning and checking the flue of a heating appliance, art. 2, 37°) may clean and check the flue, and may draw up a cleaning certificate for that part only; this decree requires no technician recognition of a chimney sweep. Art. 8, 4° allows the flue cleaning and check always to be done by a chimney sweep. See lk-2183b719-5e3f-4007-911a-286df4e5f530.","evidenceIds":["e7","e8","e9","e10"]}],"timing":[{"text":"At the time of the maintenance and at the moment the report or certificate is issued. Art. 13 since 1 October 2019, art. 15 since 1 July 2024 (art. 8 since 5 September 2016; art. 2 quoted in the version from 11 December 2026).","evidenceIds":["e4","e5","e6"]}],"limitations":["Source: Flemish Government decree of 8 December 2006 on the maintenance and inspection of central heating appliances for heating buildings or producing domestic hot water (Belgian Official Gazette 27 April 2007, numac 2007035507) as archived from Codex Vlaanderen open data on 9 December 2026 (SHA-256 33a9bae6…7b8ab3), plain text without version IDs. Codex dates the cited article versions as follows: art. 13 from 1 October 2019; art. 15 from 1 July 2024; art. 8 from 5 September 2016; art. 2 from 11 December 2026 (definition 37° has the same wording in the version from 1 July 2024 to 10 December 2026). The authentic Gazette texts of the decree and its amending acts, and any later amendment or correction, were not verified.","Art. 15, § 6 refers to 'een erkenning als vermeld in hoofdstuk IV', but chapter IV is headed as the obligations of the inspecting and maintaining person and the recognitions themselves are in VLAREL; the reference was not resolved.","The recognition is personal to the technician; whether an employer company needs its own registration or recognition is not stated in this decree. A company tool may record a technician's recognition number and expiry as entered by the company, but must not claim the recognition is valid. Recognition of technicians (categories, levels GI and GII, conditions, training, validity and withdrawal) is governed by VLAREL (decree of 19 November 2010), which this proposition does not read; arts. 16 to 30 of this decree (the former recognition chapters V and VI) appear only as '...' in the archived text.","LR5 improvement 2026-12-11: the chimney-sweep exception added from the same paragraphs (art. 13, § 5, second paragraph, e7; art. 15, § 6, second paragraph, e8; art. 8, 4°, e9; definition art. 2, 37°, e10); the title no longer reads as if a sweep's flue cleaning certificate needs the technician recognition. Raised by both reviews.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; it does not establish that a company, appliance, building or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions.","Independent correction 2026-12-11 (GPT-6.2): revised research only; independent final-digest review required.","Negative scenario: where required flue cleaning was performed by another person and certificate has not been presented, recognition alone does not permit maintenance to start. Do not duplicate the linked claim or impose it where flue cleaning is not required."],"relationships":[{"type":"DEPENDS_ON","target":"lk-2183b719-5e3f-4007-911a-286df4e5f530","evidenceIds":["e7","e9"],"note":"Where flue cleaning and checking is required and not personally performed by technician, the existing proposition owns the prerequisite of presenting the cleaning certificate before maintenance starts."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-07-01","evidenceIds":["e12","e11"],"note":"Start of the archived Codex Vlaanderen version of art. 2 of 1 July 2024, which has the definitions quoted here (37°) in the same words as the version from 11 December 2026. The two archived versions differ only in point 5° (the supervisor). No other quoted article has a later version start. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-39a4cde7-67dc-461c-bccf-da8a4c2634bb

- inputSha256: `1859f90614d82e4c5a2090f4c9460a813bdab2ccdf96dffec01b3516dcd94765`
- dependencyDigests: `{}`
- passages: flemish-central-heating-maintenance-decree-2006-12-08/p-9bc491fdfcd3750e8e8d9e04 (context), flemish-central-heating-maintenance-decree-2006-12-08/p-d0da2218c25d2ce23163c9be (cited), flemish-central-heating-maintenance-decree-2006-12-08/p-fabc6133cefcb4c3c487864e (context), flemish-central-heating-maintenance-decree-2006-12-08/p-c7b79eb9c3017a58b79a22d4 (cited), flemish-central-heating-maintenance-decree-2006-12-08/p-369d5282cb3bdaa8f610fddf (context), flemish-central-heating-maintenance-decree-2006-12-08/p-1768a981f56d7b4162ca6d6d (context), flemish-central-heating-maintenance-decree-2006-12-08/p-ac4d97d15bd035a72b5d970f (cited), flemish-central-heating-maintenance-decree-2006-12-08/p-0fecdf90e5ea11102de39a6b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-39a4cde7-67dc-461c-bccf-da8a4c2634bb","kind":"exception","title":"Central heating appliances decree, art. 32, § 2 (transitional, from 4 October 2014): for a gas-fired central heating appliance first used before 1 June 2007, where the control tests are impossible because there is no measuring opening and one cannot technically be made (in particular type C), the technician gives detailed reasons and the control tests lapse","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46"],"evidence":[{"id":"e1","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-d0da2218c25d2ce23163c9be","versionStart":"2014-10-04","quote":"ART. 32. (vanaf 2014-10-04)"},{"id":"e2","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-d0da2218c25d2ce23163c9be","versionStart":"2014-10-04","quote":"Eerste onderhoud en verder periodiek onderhoud van een bestaand centraal stooktoestel, gevoed met gasvormige brandstof"},{"id":"e3","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-c7b79eb9c3017a58b79a22d4","versionStart":"2014-10-04","quote":"§ 2. Als het uitvoeren van de controleproeven omtrent de goede staat van werking op een centraal stooktoestel, dat vóór 1 juni 2007 voor het eerst in gebruik genomen werd, gevoed met gasvormige brandstof, niet mogelijk is, wegens afwezigheid van de vereiste meetopening en de technische onmogelijkheid tot het aanbrengen van een meetopening, inzonderheid bij een stooktoestel aangesloten als type C, dan motiveert de technicus dit omstandig. In dit geval vervallen de controleproeven omtrent de goede staat van werking."},{"id":"e4","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-ac4d97d15bd035a72b5d970f","versionStart":"2019-10-01","quote":"Daar waar dit besluit het toelaat, kan voor sommige bestaande, centrale stooktoestellen, gevoed met gasvormige brandstof, het uitvoeren van de controleproeven omtrent de goede staat van werking wegvallen."}],"actor":{"text":"The technician maintaining an existing gas-fired central heating appliance first used before 1 June 2007.","evidenceIds":["e2","e3"]},"action":{"text":"Gives detailed reasons ('motiveert ... omstandig') when the control tests cannot be carried out; the control tests then lapse.","evidenceIds":["e3","e4"]},"conditions":[{"text":"Gas-fired appliance first put into use before 1 June 2007; no required measuring opening and technically impossible to make one, in particular with a type C connection.","evidenceIds":["e3"]}],"timing":[{"text":"Transitional provision in chapter VII, in this wording since 4 October 2014.","evidenceIds":["e1"]}],"limitations":["Source: Flemish Government decree of 8 December 2006 on the maintenance and inspection of central heating appliances for heating buildings or producing domestic hot water (Belgian Official Gazette 27 April 2007, numac 2007035507) as archived from Codex Vlaanderen open data on 9 December 2026 (SHA-256 33a9bae6…7b8ab3), plain text without version IDs. Codex dates the cited article versions as follows: art. 32 from 4 October 2014. The authentic Gazette texts of the decree and its amending acts, and any later amendment or correction, were not verified.","Art. 32, § 1 appears as '...'; the other transitional articles 33 to 40 also appear as '...' and were not read. Where the detailed reasons must be recorded (presumably on the combustion certificate) is not stated.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; it does not establish that a company, appliance, building or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-10-04","evidenceIds":["e1"],"note":"Start of the archived Codex Vlaanderen version of art. 32, whose § 2 contains the rule. The sentence quoted from annex I (version from 1 October 2019) only refers to this exception and adds no condition. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-3d1b3388-ac2a-4ab0-ba14-949b44cb7241

- inputSha256: `7cd0159d166e484c181d5096ed3db4c7209f20f0fc201d8f434e06aa7a04db8f`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2010/p-836e4cdf30c5caa455bb4429 (context), flemish-energy-decree-2010/p-d2505459edb5af57390eb267 (cited), flemish-energy-decree-2010/p-23fdbe1732ce294369a3aab8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3d1b3388-ac2a-4ab0-ba14-949b44cb7241","kind":"financial","title":"Flemish Energiebesluit: Distribution operator compensation for actual reported premiums","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-d2505459edb5af57390eb267","versionId":"1527403","versionStart":"2025-07-01","versionEnd":"2899-12-31","quote":"Alleen effectief toegekende en gerapporteerde premies komen in aanmerking voor de vergoedingen waarvoor de elektriciteitsdistributienetbeheerder een schuldvordering indient."}],"actor":{"text":"Electricity distribution network operator compensation claims","evidenceIds":["e1"]},"action":{"text":"Only actually granted and reported premiums qualify for compensation under this paragraph","evidenceIds":["e1"]},"limitations":["Archived article 6.4.1/12., publisher version 1527403, recorded start 2025-07-01T00:00:00, recorded end 2899-12-31T00:00:00; these are source metadata, not verified legal applicability.","Only the narrow cited claim is proposed; check surrounding conditions, exceptions, subsequent law and current applicability independently. No executable rule or entitlement."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-07-01","evidenceIds":["e1"],"note":"Start of the archived Codex Vlaanderen version of Art. 6.4.1/12, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version carries the end date 2899-12-31. That is a placeholder: the publisher marks the end as a date still to be set by the minister. Later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-577e1d42-8386-4f6b-a1f4-876bc3d4e5f6

- inputSha256: `4fece37eeb53d4d03a814cd0762988decd8a7312f70e6d3dc9a9825eb07cfb90`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2010/p-609e4169c01eeba81c9fb795 (context), flemish-energy-decree-2010/p-577e1d4283865f6b31f4876b (cited), flemish-energy-decree-2010/p-a102b19557759d714702e491 (context), flemish-energy-decree-2010/p-a2e303788f2ecbb89c7511e8 (context), flemish-energy-decree-2010/p-c6644f6b45226971b393eb41 (cited), flemish-energy-decree-2010/p-0dc85c96ccc8a6c72a19d08c (context), flemish-energy-decree-2010/p-020248adadf2388664566010 (cited), flemish-energy-decree-2010/p-624b68c3e54b32e74c07441f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-577e1d42-8386-4f6b-a1f4-876bc3d4e5f6","kind":"obligation","title":"Energiebesluit art. 3/1.5.1, § 3: in apartment and multifunctional buildings with a central heating, cooling or hot-water source serving several consumers (or supplied from a heating or cooling network or a central source serving several buildings), the energy costs of an installation serving more than one of heating, cooling and hot water must be divided between those services by the stated order of metering methods","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-577e1d4283865f6b31f4876b","versionId":"1407443","versionStart":"2020-11-07","quote":"§ 3. Indien verwarming, koeling en/of warmwatervoorziening door dezelfde installatie worden verzorgd, moeten de energiekosten voor die installatie worden verdeeld in energiekosten voor verwarming, energiekosten voor koeling en energiekosten voor warmwatervoorziening. Afhankelijk van de beschikbare meetapparaten moet deze verdeling gebeuren op één van volgende manieren:"},{"id":"e2","sourceId":"flemish-energy-decree-2010","passageId":"p-577e1d4283865f6b31f4876b","versionId":"1407443","versionStart":"2020-11-07","quote":"1° Indien er afzonderlijke verbruiksmeters geplaatst zijn ter hoogte van deze gemeenschappelijke installatie, die toelaten de geleverde hoeveelheid thermische energie per voorziening te kennen, namelijk voor verwarming, koeling en/of warmwatervoorziening, worden de energiekosten per voorziening verdeeld in verhouding met deze geleverde hoeveelheden thermische energie."},{"id":"e3","sourceId":"flemish-energy-decree-2010","passageId":"p-577e1d4283865f6b31f4876b","versionId":"1407443","versionStart":"2020-11-07","quote":"2° Indien er geen afzonderlijke verbruiksmeters geplaatst zijn ter hoogte van de gemeenschappelijke installatie, maar er wel individuele verbruiksmeters van het integrale type voor alle geleverde voorzieningen geïnstalleerd zijn, dan worden de energiekosten per voorziening verdeeld in verhouding tot de som van de individuele energiemetingen per voorziening, namelijk verwarming, koeling en/of warm water."},{"id":"e4","sourceId":"flemish-energy-decree-2010","passageId":"p-577e1d4283865f6b31f4876b","versionId":"1407443","versionStart":"2020-11-07","quote":"3° Indien er geen afzonderlijke verbruiksmeters geplaatst zijn ter hoogte van de gemeenschappelijke installatie, en er geen individuele verbruiksmeters van het integrale type voor alle geleverde voorzieningen beschikbaar zijn, dan moet er op een andere, voor de eindgebruikers van thermische energie transparante manier een schatting gemaakt worden van de verdeling van de energiekosten over de verschillende voorzieningen, namelijk verwarming, koeling en/of warm water. Waar mogelijk wordt wel gebruik gemaakt van de som van eventuele individuele verbruiksmeters van het integrale type, of een inschatting van de benodigde thermische energie voor warmwatervoorziening op basis van het geleverde volume aan warm water en de temperatuur van het water. De minister kan bijkomende voorwaarden bepalen voor de schatting van de verdeling van de energiekosten over de verschillende voorzieningen."},{"id":"e5","sourceId":"flemish-energy-decree-2010","passageId":"p-c6644f6b45226971b393eb41","versionId":"1407443","versionStart":"2020-11-07","quote":"§ 1. De verdeling van de kosten van het thermische of warmwaterverbruik bij appartementengebouwen en multifunctionele gebouwen met een centrale bron voor verwarming, koeling of warmwatervoorziening die verschillende verbruikers binnen één gebouw bedient of met levering vanuit een warmte- of koudenet of een centrale bron die verschillende gebouwen bedient, gebeurt op basis van de in dit artikel bepaalde wijze."},{"id":"e6","sourceId":"flemish-energy-decree-2010","passageId":"p-020248adadf2388664566010","versionId":"1512708","versionStart":"2025-01-01","quote":"Voor de toepassing van dit artikel wordt een beheerder van een centrale bron, die een natuurlijke of rechtspersoon kan zijn, en die warmte, koude of warm water binnen een appartementengebouw of multifunctioneel gebouw verder verdeelt bij verschillende eindgebruikers van thermische energie, beschouwd als een warmte- of koudeleverancier, vermeld in artikel 1.1.3, 133° /1 van het Energiedecreet van 8 mei 2009."}],"actor":{"text":"Not named in the article: § 3 is impersonal ('moeten de energiekosten ... worden verdeeld'). The person who carries out the cost allocation (for example the manager of the central source or the building's syndic) is an inference, not stated text. Art. 3/1.4.1 treats a manager of a central source who redistributes heat, cold or hot water to several end users within an apartment or multifunctional building as a heat or cold supplier for that article's billing duties.","evidenceIds":["e1","e6"]},"action":{"text":"Separate energy costs by service using the stated hierarchy of metering or transparent estimation","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Scope of the whole article (§ 1): cost allocation of thermal or hot-water consumption in apartment buildings and multifunctional buildings with a central source for heating, cooling or hot water serving several consumers within one building, or supplied from a heating or cooling network or a central source serving several buildings. A shared installation outside these building types (for example a single-user office) is not covered.","evidenceIds":["e5"]},{"text":"Heating, cooling and/or hot water are provided by the same installation.","evidenceIds":["e1"]},{"text":"The method depends on the meters available: (1) separate consumption meters at the common installation: split in proportion to the thermal energy delivered per service; (2) otherwise, if individual integral-type meters are installed for all services: split in proportion to the sum of individual measurements per service; (3) otherwise: a transparent estimate for end users, using integral-type meters or the hot-water volume and temperature where possible.","evidenceIds":["e1","e2","e3","e4"]}],"limitations":["Archived article 3/1.5.1., publisher version 1407443; start metadata 2020-11-07T00:00:00, end metadata unknown. Dates are not a current applicability conclusion.","Proposed reading only. Independent review, operative dates, cross-references, implementing instruments and authentic publication must be checked before use as a rule.","This is the allocation between services, not the subsequent split between end users.","The minister may set further conditions for the estimate under method 3; no such ministerial rules are extracted here. The later split of costs between end users (§§ 4 to 6) and the yearly communication of the result (§ 7) are separate rules not restated here.","LR5 improvement 2026-12-16: after two blind reviews (package lp-9de90fb9f22b37816cf4abcd), the § 1 scope (apartment and multifunctional buildings with a central source serving several consumers, or supply from a heating or cooling network or central source serving several buildings) was added as a condition and to the title, and the actor was marked as not named in the article (inference only), with the art. 3/1.4.1 central-source manager rule as context."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2020-11-07","evidenceIds":["e1","e2","e3","e4","e5"],"note":"Start of the archived Codex Vlaanderen version of Art. 3/1.5.1, which holds the rule. The quoted sentence of Art. 3/1.4.1 only gives context for the actor; it is quoted in the version from 1 January 2025, and its earlier versions are not archived. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date. Read in the Codex open data on 24 December 2026, not archived and so unverified: a Flemish Government decree of 11 December 2026, not yet published in the Belgian Official Gazette, will replace Art. 3/1.4.1, quoted here only as context; it does not amend Art. 3/1.5.1, which holds the rule."},"verifiedOn":"2026-12-24"}}
```

## lk-5cb88eea-8dd3-48f9-8dd3-60d8f2af6275

- inputSha256: `cc174a346d071de0673033dc31f03d0107b9a5ff43611d5d37d5aca9b68ae10d`
- dependencyDigests: `{}`
- passages: flemish-central-heating-maintenance-decree-2006-12-08/p-1768a981f56d7b4162ca6d6d (context), flemish-central-heating-maintenance-decree-2006-12-08/p-ac4d97d15bd035a72b5d970f (cited), flemish-central-heating-maintenance-decree-2006-12-08/p-0fecdf90e5ea11102de39a6b (cited), flemish-central-heating-maintenance-decree-2006-12-08/p-ce8d7856126ffff1431b59b0 (cited), flemish-central-heating-maintenance-decree-2006-12-08/p-c2c253d8e660cc2b3a493dfd (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5cb88eea-8dd3-48f9-8dd3-60d8f2af6275","kind":"obligation","title":"Central heating appliances decree, annex I, chapter I (from 1 October 2019): control tests on liquid and gas appliances are done at every periodic maintenance, after every intervention on the combustion part and before first use; they measure at least O2, CO2, CO and flue-gas temperature (plus smoke index for liquid fuel, determined first), with an initial series on arrival and a final series at the end (more series for boilers of 1 MW or more), separately per stage for multi-stage burners with one combustion certificate per stage; measuring openings are closed afterwards","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-ac4d97d15bd035a72b5d970f","versionStart":"2019-10-01","quote":"De controleproeven omtrent de goede staat van werking van centrale stooktoestellen, gevoed met vloeibare brandstof, en van centrale stooktoestellen, gevoed met gasvormige brandstof, worden uitgevoerd:"},{"id":"e2","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-ac4d97d15bd035a72b5d970f","versionStart":"2019-10-01","quote":"1° tijdens elke periodieke onderhoudsbeurt;"},{"id":"e3","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-ac4d97d15bd035a72b5d970f","versionStart":"2019-10-01","quote":"2° na elke interventie aan het verbrandingsgedeelte van het centrale stooktoestel;"},{"id":"e4","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-ac4d97d15bd035a72b5d970f","versionStart":"2019-10-01","quote":"3° vóór de ingebruikname van een nieuw centraal stooktoestel, als onderdeel van de keuring."},{"id":"e5","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-ac4d97d15bd035a72b5d970f","versionStart":"2019-10-01","quote":"a) de bepaling van de rookindex van de rookgassen;"},{"id":"e6","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-0fecdf90e5ea11102de39a6b","versionStart":"2019-10-01","quote":"a) de bepaling van het gehalte aan zuurstof (O2) in de rookgassen;"},{"id":"e7","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-0fecdf90e5ea11102de39a6b","versionStart":"2019-10-01","quote":"c) de bepaling van het gehalte aan koolstofmonoxide (CO) in de rookgassen;"},{"id":"e8","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-0fecdf90e5ea11102de39a6b","versionStart":"2019-10-01","quote":"Er worden minstens twee meetreeksen uitgevoerd : een initiële meetreeks en een eindmeetreeks."},{"id":"e9","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-0fecdf90e5ea11102de39a6b","versionStart":"2019-10-01","quote":"1° Initiële meetreeks : Bij aankomst stelt de erkende technicus het stooktoestel in werking, en meet de verschillende parameters nog voor enige onderhouds- of vervangingsactiviteit heeft plaatsgevonden."},{"id":"e10","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-0fecdf90e5ea11102de39a6b","versionStart":"2019-10-01","quote":"b) voor \"alles of weinig\"-branders (ketels met een nominaal vermogen vanaf 1 MW): een meetreeks bij maximaal gebruiksvermogen en een meetreeks bij minimaal gebruiksvermogen;"},{"id":"e11","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-ce8d7856126ffff1431b59b0","versionStart":"2019-10-01","quote":"Bij meertrapsbranders worden de hierboven bedoelde initiële meetreeks en eindmeetreeks uitgevoerd voor elke trap afzonderlijk. Per trap wordt een corresponderend verbrandingsattest opgemaakt."},{"id":"e12","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-ce8d7856126ffff1431b59b0","versionStart":"2019-10-01","quote":"Bij het beëindigen van de controlemetingen worden de meetopeningen vakkundig afgesloten."},{"id":"e13","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-ce8d7856126ffff1431b59b0","versionStart":"2019-10-01","quote":"De rookindex wordt bepaald voor enige andere parameter. Indien de technicus het stooktoestel niet zodanig geregeld krijgt dat aan de voorwaarde van de maximale toegelaten rookindex wordt voldaan, dan hoeven de overige parameters niet verder bepaald te worden. Het centrale stooktoestel wordt dan geacht niet in goede staat van werking te zijn."},{"id":"e14","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-ce8d7856126ffff1431b59b0","versionStart":"2019-10-01","quote":"Het stooktoestel wordt al dan niet in goede staat van werking verklaard op basis van de resultaten van de eindmeetreeks."},{"id":"e15","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-ce8d7856126ffff1431b59b0","versionStart":"2019-10-01","quote":"Het verbrandingsattest vermeldt de waarden, gemeten met het elektronische rookgasanalysetoestel. De afdruk van het toestel wordt opgenomen in de daarvoor bestemde ruimte."},{"id":"e16","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-ac4d97d15bd035a72b5d970f","versionStart":"2019-10-01","quote":"BIJLAGE I (vanaf 2019-10-01)"},{"id":"e17","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-0fecdf90e5ea11102de39a6b","versionStart":"2019-10-01","quote":"c) voor branders met een door de gebruiker regelbaar gebruiksvermogen (ketels met een nominaal vermogen vanaf 1 MW): een meetreeks bij maximaal gebruiksvermogen, een meetreeks bij minimaal gebruiksvermogen, en drie meetreeksen bij tussenliggend gebruiksvermogen, respectievelijk op 75%, 50% en 25% van het regelbereik."},{"id":"e18","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-ac4d97d15bd035a72b5d970f","versionStart":"2019-10-01","quote":"Daar waar dit besluit het toelaat, kan voor sommige bestaande, centrale stooktoestellen, gevoed met gasvormige brandstof, het uitvoeren van de controleproeven omtrent de goede staat van werking wegvallen."}],"actor":{"text":"The recognised technician carrying out control tests on a liquid- or gas-fired central heating appliance.","evidenceIds":["e1","e9"]},"action":{"text":"Performs the control tests, measuring at least oxygen, carbon dioxide, carbon monoxide and flue-gas temperature (and for liquid fuel first the smoke index), with an initial measurement series on arrival before any work and a final series at the end; declares good working order on the final series; records the electronic analyser values and printout on the combustion certificate; closes the measuring openings properly.","evidenceIds":["e5","e6","e7","e8","e9","e12","e13","e14","e15"]},"conditions":[{"text":"At every periodic maintenance, after every intervention on the combustion part, and before first use of a new appliance as part of the inspection.","evidenceIds":["e1","e2","e3","e4"]},{"text":"Boilers of 1 MW or more with high/low burners: a series at maximum and minimum output; with user-modulated burners also at 75 %, 50 % and 25 % of the range.","evidenceIds":["e10","e17"]},{"text":"Multi-stage burners: initial and final series for each stage and one combustion certificate per stage.","evidenceIds":["e11"]}],"exceptions":[{"text":"Liquid fuel: if the technician cannot meet the maximum smoke index, the other parameters need not be determined and the appliance is deemed not in good working order.","evidenceIds":["e13"]},{"text":"Where the decree allows it, the control tests may lapse for some existing gas-fired appliances: under art. 32, § 2 (lk-39a4cde7-67dc-461c-bccf-da8a4c2634bb), for a gas-fired appliance first used before 1 June 2007 without a measuring opening that can technically be made, the technician gives detailed reasons and the tests lapse.","evidenceIds":["e18"]}],"timing":[{"text":"Annex I in this wording since 1 October 2019.","evidenceIds":["e16"]}],"limitations":["Source: Flemish Government decree of 8 December 2006 on the maintenance and inspection of central heating appliances for heating buildings or producing domestic hot water (Belgian Official Gazette 27 April 2007, numac 2007035507) as archived from Codex Vlaanderen open data on 9 December 2026 (SHA-256 33a9bae6…7b8ab3), plain text without version IDs. Codex dates the cited article versions as follows: annex I from 1 October 2019. The authentic Gazette texts of the decree and its amending acts, and any later amendment or correction, were not verified.","Only the main measurement rules are summarised; sampling technique, measuring-point rules for type C appliances and parasitic-air precautions are in the same passages and were not separately proposed.","For Flie, the combustion certificate content (initial and final series, per stage) is the technician's record; Flie may store an image or file of it but must not compute the pass or fail itself.","LR5 improvement 2026-12-11: the lapse of the control tests for some existing gas-fired appliances, stated in annex I, chapter I, point 1 itself (e18), added as an exception with a pointer to art. 32, § 2 in lk-39a4cde7; raised by both reviews and the trial review.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; it does not establish that a company, appliance, building or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-10-01","evidenceIds":["e16"],"note":"Start of the archived Codex Vlaanderen version of annex I, whose chapter I contains the quoted rules. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-69297d33-c7b2-4397-a554-7641c3d4e5f6

- inputSha256: `357f37e78d276a39a8aa5edd5ea9862422873b633e2fa1a23284aca3540e99be`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2010/p-423535d35efda6188f7b01cc (cited), flemish-energy-decree-2010/p-69297d33c7b22397b5547641 (cited), flemish-energy-decree-2010/p-4ec5adbee88f494fa282b8ec (context), flemish-energy-decree-2010/p-53f324a0dac107b847d713ad (context)

```json
{"schemaVersion":"1.2.0","id":"lk-69297d33-c7b2-4397-a554-7641c3d4e5f6","kind":"exception","title":"Archived public office and school renewable energy early trigger","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-69297d33c7b22397b5547641","versionId":"1454275","versionStart":"2023-01-01","quote":"§ 2. In afwijking van § 1 geldt de verplichting voor nieuw op te richten kantoor- en schoolgebouwen van publieke organisaties waarvoor de melding gedaan wordt, of de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2013."},{"id":"e2","sourceId":"flemish-energy-decree-2010","passageId":"p-423535d35efda6188f7b01cc","versionId":"1454275","versionStart":"2023-01-01","quote":"§ 1. Nieuw op te richten kantoor- en schoolgebouwen waarvoor de melding gedaan wordt of de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2014, halen minimaal 10 kWh/jaar energie per m2 bruikbare vloeroppervlakte uit hernieuwbare energiebronnen door middel van een of meerdere van de systemen, vermeld in artikel 9.1.12/2."}],"actor":{"text":"Public organisation constructing a new office or school building","evidenceIds":["e1"]},"action":{"text":"Apply the legacy paragraph 1 renewable-energy requirement at the earlier public-office/school application trigger.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Newly erected office or school building of a public organisation; notification made or planning/environmental planning permit applied for.","evidenceIds":["e1"]}],"timing":[{"text":"Special public-office/school trigger from 1 January 2013, rather than the ordinary office/school trigger from 1 January 2014.","evidenceIds":["e1","e2"]}],"quantities":[{"text":"Legacy paragraph 1 requirement is at least 10 kWh/year per m² usable floor area from renewable sources through referenced systems.","evidenceIds":["e2"]}],"limitations":["Archived article 9.1.12/3., publisher version 1454275; start metadata 2023-01-01T00:00:00, end metadata unknown. Dates are not a current applicability conclusion.","Proposed reading only. Independent review, operative dates, cross-references, implementing instruments and authentic publication must be checked before use as a rule.","Historical early applicability provision only; read paragraph 1 and successor versions.","The 2013/2014 dates are notification or application triggers, not construction commencement dates. Later EPN regimes must be assessed separately; authentic historical amendment and transition remain unresolved. Historical context only, no current compliance determination."],"unresolvedReferences":[{"type":"DEPENDS_ON","citation":"Energiebesluit art. 9.1.12/3 §1 first paragraph and art. 9.1.12/2 eligible systems","sourceId":"flemish-energy-decree-2010","evidenceIds":["e2"],"note":"Legacy office/school requirement; do not substitute the later EPN cohort record."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e1","e2"],"note":"Start of the archived Codex Vlaanderen version of Art. 9.1.12/3. The publisher comment on this version says that it applies for the first time to files whose notification or application for an environmental permit for urban-planning acts is submitted from 1 January 2023. Files submitted earlier are not governed by this version; the earlier versions are not archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-8f427eb9-57b8-4aa5-ba15-71db5fa8c2fa

- inputSha256: `76ca4e2b5c5eb93371b3c7daba01f2f634e6ad625ea38a557a177fa9431eef16`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2010/p-b8ba08e59d2efc77a0b27b9e (context), flemish-energy-decree-2010/p-96bb1ee39739d8713b1f0210 (cited), flemish-energy-decree-2010/p-964ecd31950fe025a6d8b53e (context), flemish-energy-decree-2009/p-c4b33c15e42d6b395ba44390 (context), flemish-energy-decree-2009/p-e96015cebe287db853db2588 (cited), flemish-energy-decree-2009/p-d67919ecee3558e367499a2a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8f427eb9-57b8-4aa5-ba15-71db5fa8c2fa","kind":"obligation","title":"Flemish Energiebesluit art. 3.1.61, § 3, first and second paragraphs: the network operator keeps the data collected from digital, electronic or analogue meters under Energy Decree art. 4.1.8/2 in a separate database that is not linked to its other databases, files or data unless necessary for its tasks or another legal obligation, and that is accessible only to the parties listed in Energy Decree art. 4.1.22/5","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-96bb1ee39739d8713b1f0210","versionId":"1377049","versionStart":"2019-06-21","quote":"§ 3. De netbeheerder zorgt ervoor dat de gegevens verzameld uit de digitale, elektronische of analoge meters overeenkomstig artikel 4.1.8/2 van het Energiedecreet van 8 mei 2009, worden bewaard in een afzonderlijke databank, in de zin van artikel I.13, 6° Wetboek Economisch Recht, die op geen enkele wijze gelinkt wordt met andere databanken, bestanden en/of gegevens van de netbeheerder, tenzij dit noodzakelijk zou zijn ingevolge de uitvoering van zijn taken voortvloeiend uit het Energiedecreet van 8 mei 2009, dit besluit of ter nakoming van enige andere wettelijke verplichting."},{"id":"e2","sourceId":"flemish-energy-decree-2010","passageId":"p-96bb1ee39739d8713b1f0210","versionId":"1377049","versionStart":"2019-06-21","quote":"De gegevens in de databank, vermeld in het eerste lid, zijn alleen toegankelijk voor de partijen opgesomd in artikel 4.1.22/5 van het Energiedecreet van 8 mei 2009."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-e96015cebe287db853db2588","versionId":"1507360","versionStart":"2025-01-01","quote":"De netbeheerder of zijn werkmaatschappij verleent, met inachtneming van het tweede lid en hetgeen bepaald is in artikel 4.1.8/2, aan de volgende partijen toegang tot de gegevens verzameld uit de digitale, elektronische of analoge meter:"}],"actor":{"text":"Network operator (netbeheerder)","evidenceIds":["e1"]},"action":{"text":"Ensure that the data collected from digital, electronic or analogue meters under Energy Decree art. 4.1.8/2 are kept in a separate database (within the meaning of Code of Economic Law art. I.13, 6°) that is not linked in any way to other databases, files or data of the network operator, and that the data in that database are accessible only to the parties listed in Energy Decree art. 4.1.22/5.","evidenceIds":["e1","e2","e3"]},"exceptions":[{"text":"The database may be linked where this is necessary to carry out the network operator's tasks under the Energy Decree of 8 May 2009 or the Energiebesluit, or to comply with any other legal obligation. The exception concerns linking only, not the access restriction.","evidenceIds":["e1"]}],"limitations":["Archived article 3.1.61., publisher version 1377049; start metadata 2019-06-21T00:00:00, end metadata unknown, no future version in the archive and not amended by the government decree of 29 May 2026. Dates are not a current applicability conclusion.","Scope: art. 3.1.61 sits in title III, chapter I (management of the distribution networks and the local transport network of electricity in the Flemish Region), section X (data processing), subsection III (risk management system), as read in the archived table of contents.","The parties listed in Energy Decree art. 4.1.22/5 (version 1507360, from 1 January 2025) include authorities, bodies with tasks of general interest, network operators, producers, suppliers and other market parties, the network user, another party with the network user's consent, and any party for fully anonymised data; the network operator grants each party access only to the data strictly necessary for its tasks (second paragraph). The list is context and is not restated as a claim.","Not covered here: the duty of the parties with access to limit processing and not to combine the data (third paragraph of § 3, successor lk-af13785c-c028-4896-b307-5bc96185b526); the network operator's duty to publish on its website a list of the situations in which combining databases is legally allowed (fourth paragraph); the security, pseudonymisation and encryption requirement (fifth paragraph); and the data protection impact assessment duties of §§ 1 and 2.","LR5 improvement 2026-12-17: split from the compound record lk-96bb1ee3-9739-4871-ab1f-0210d4e5f6a7 after two blind Opus initial reviews (run-lr5-opus-w23-7804-a and -b, package lp-780484206e126f8302d89d40), which found duties of different actors joined; this record states the network operator's separate-database and access-restriction duty with its linking exception. Quotations re-checked against version 1377049.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-96bb1ee3-9739-4871-ab1f-0210d4e5f6a7","evidenceIds":["e1","e2"],"note":"Atomic successor: network operator's separate-database and access-restriction duty, art. 3.1.61, § 3, first and second paragraphs."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-06-21","evidenceIds":["e1","e2"],"note":"Start of the archived Codex Vlaanderen version of Art. 3.1.61 of the Energiebesluit, which holds the rule and already refers to Art. 4.1.22/5 of the Energy Decree. The quotation of Art. 4.1.22/5 itself is from the version of 1 January 2025; its earlier versions are not archived, so the list of parties may have been different before that date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-9d842d55-f914-4555-907d-9084fca6c153

- inputSha256: `bdcfd869b688836b673ccba79577e63feb91b7374d9f720684019f512582b993`
- dependencyDigests: `{}`
- passages: fire-safety-royal-decree-1994/p-2b875e301a928e0600cc0a97 (cited), fire-safety-royal-decree-1994/p-78eef66e950c559626319777 (cited), fire-safety-royal-decree-1994/p-c9132d78cf8069fe6fb3f442 (context), fire-safety-royal-decree-1994/p-8ae280be87ceb59a7c68ba7c (cited), fire-safety-royal-decree-1994/p-097bcd5d7ec882c4a7d2202b (cited), fire-safety-royal-decree-1994/p-3ef6aee48e5bf3bcc7717fc2 (cited), fire-safety-royal-decree-1994/p-b9dca0cac0892553208bed84 (context), fire-safety-royal-decree-1994/p-3263ada213a4e01118f846d1 (cited), fire-safety-royal-decree-1994/p-926f7104e483401b3cace260 (context), fire-safety-royal-decree-1994/p-cf0feb19503e93013f112731 (cited), fire-safety-royal-decree-1994/p-82402def7f88840bbc03af64 (context), fire-safety-royal-decree-1994/p-91b384087c9ead6fedf813f5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9d842d55-f914-4555-907d-9084fca6c153","kind":"obligation","title":"Automatic energy shut-off and damper opening in gas boiler rooms of 75 kW or more","jurisdiction":"BE","regulatoryIds":["REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"fire-safety-royal-decree-1994","passageId":"p-78eef66e950c559626319777","quote":"4.5.2.3 De automatische uitschakeling van de energietoevoer en de opening van de eventuele gemotoriseerde verluchtingskleppen wordt als volgt bevolen:"},{"id":"e2","sourceId":"fire-safety-royal-decree-1994","passageId":"p-78eef66e950c559626319777","quote":"- automatisch bij de detectie van een gaslek in het stooklokaal ;"},{"id":"e3","sourceId":"fire-safety-royal-decree-1994","passageId":"p-78eef66e950c559626319777","quote":"- automatisch bij de detectie van een brand in het stooklokaal;"},{"id":"e4","sourceId":"fire-safety-royal-decree-1994","passageId":"p-78eef66e950c559626319777","quote":"- automatisch bij een defect aan de energiebron, de voeding of de bediening (toestel met positieve veiligheid)."},{"id":"e5","sourceId":"fire-safety-royal-decree-1994","passageId":"p-8ae280be87ceb59a7c68ba7c","quote":"Voor de gebouwen waarvoor de aanvraag voor de bouw werd ingediend vóór 1 juli 2022, gelden de volgende afwijkende bepalingen:"},{"id":"e6","sourceId":"fire-safety-royal-decree-1994","passageId":"p-097bcd5d7ec882c4a7d2202b","quote":"- Punten 4.5.2.1, 4.5.2.3 en 4.5.2.4: Enkel van toepassing op stooklokalen waarin één of meerdere verbrandingstoestellen geïnstalleerd of gemoderniseerd werden vanaf 1 juli 2022;"},{"id":"e7","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3263ada213a4e01118f846d1","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de stookafdelingen bedoeld in het punt 5.1.2.2 van de bijlagen 2/1, 3/1 en 4/1 van dit besluit."},{"id":"e8","sourceId":"fire-safety-royal-decree-1994","passageId":"p-2b875e301a928e0600cc0a97","quote":"4.5 Stooklokalen met verbrandingstoestellen met een gecumuleerd verbrandingsdebiet groter dan of gelijk aan 75 kW"},{"id":"e9","sourceId":"fire-safety-royal-decree-1994","passageId":"p-2b875e301a928e0600cc0a97","quote":"4.5.2 Stooklokalen die gevoed worden met gasvormige brandstof"},{"id":"e10","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de op te richten gebouwen;"},{"id":"e11","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de uitbreidingen aan bestaande gebouwen maar beperkt tot het gedeelte van de uitbreiding."},{"id":"e12","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"De basisnormen zijn niet van toepassing op bestaande gebouwen."},{"id":"e13","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de hoge en middelhoge gebouwen waarvoor de bouwaanvraag werd ingediend vóór 26 mei 1995;"},{"id":"e14","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de lage gebouwen waarvoor de bouwaanvraag werd ingediend vóór 1 januari 1998."},{"id":"e15","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3ef6aee48e5bf3bcc7717fc2","quote":"(5)<KB 2022-05-20/16, art. 52, 010; Inwerkingtreding : 01-07-2022>"},{"id":"e17","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"<KB 2003-04-04/58, art. 1, 005; Inwerkingtreding : 04-04-2003>"}],"actor":{"text":"Not named in the text; the requirement concerns the safety installation of a gas-fuelled boiler room within chapter 4 of annex 7.","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"Automatically shut off energy supply and open any motorised ventilation dampers on the specified trigger events.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Applies only to heating departments referred to in point 5.1.2.2 of annexes 2/1, 3/1 and 4/1 (annex 7 point 4.2); that point is archived only as an image, so which installations it covers stays unknown. Industrial buildings under annex 6 are not referred to by point 4.2.","evidenceIds":["e7"]},{"text":"The boiler room contains combustion appliances with a cumulative combustion input of 75 kW or more (inclusive) (point 4.5).","evidenceIds":["e8"]},{"text":"The boiler room is supplied with gaseous fuel (point 4.5.2).","evidenceIds":["e9"]},{"text":"The annexes apply only to buildings to be constructed and to extensions of existing buildings, limited to the extension (art. 1); they do not apply to existing buildings, that is high and medium-high buildings whose building application was submitted before 26 May 1995 and low buildings whose building application was submitted before 1 January 1998.","evidenceIds":["e10","e11","e12","e13","e14"]},{"text":"Detection of gas leak, detection of fire, or defect in energy source, supply or control.","evidenceIds":["e1","e2","e3","e4"]}],"exceptions":[{"text":"For buildings whose building application was submitted before 1 July 2022, points 4.5.2.1, 4.5.2.3 and 4.5.2.4 apply only if one or more combustion appliances were installed or modernised from 1 July 2022.","evidenceIds":["e5","e6"]}],"timing":[{"text":"Chapter 4 of annex 7 was inserted by the royal decree of 20 May 2022 (art. 52), in force from 1 July 2022; point 4.9 sets the derogations for buildings whose building application was submitted before that date.","evidenceIds":["e15"]}],"limitations":["Chapter 4.5.2.3; see chapter 4.5 for aggregate input >=75 kW and chapter 4.2 for annex scope. Not a complete fire-safety design specification.","Archived text only; verify authentic publication, permit date, applicable building and annex classification, derogations and amendments. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule.","Point 4.9 transition explicitly recorded.","LR5 improvement 2026-12-16: two blind Opus initial reviews (run-lr5-opus-w11-41e4-a and -b, package lp-41e47743ede97b41b0fdd216) found that the 75 kW threshold, the gaseous-fuel condition and the chapter 4 scope (point 4.2) appeared only in a limitation. They are now conditions with quotations, together with the art. 1 scope (new buildings and extensions; existing buildings excluded with their application-date cut-offs) and the 1 July 2022 insertion of chapter 4 as timing. Annexes 2/1, 3/1 and 4/1 are archived only as images and the royal decree of 20 May 2022 is not archived; their content remains unknown. Regional rules may add requirements.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from fire-safety-royal-decree-1994 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-07-01","evidenceIds":["e15","e17"],"note":"Start of the wording quoted in this record. Annex 7 point 4.5.2.3 and the other quoted parts of chapter 4 have their wording from the royal decree of 20 May 2022 (art. 52; annex 7, footnote 5), in force 1 July 2022. The quoted parts of art. 1 already had their wording from 4 April 2003. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-9ec43d67-7a8b-4d21-a6b8-f1e29503c47d

- inputSha256: `ac37d3e0f298992e201a5b898a8ea9ff7902676b23bb4e01949c47e8171c2d87`
- dependencyDigests: `{}`
- passages: fire-safety-royal-decree-1994/p-926f7104e483401b3cace260 (context), fire-safety-royal-decree-1994/p-cf0feb19503e93013f112731 (cited), fire-safety-royal-decree-1994/p-82402def7f88840bbc03af64 (context), fire-safety-royal-decree-1994/p-400a0cb66fe00d45f17edb6b (context), fire-safety-royal-decree-1994/p-240617aadb0ccaaf0330855a (cited), fire-safety-royal-decree-1994/p-f781f2c1255fa7c660f0cb12 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9ec43d67-7a8b-4d21-a6b8-f1e29503c47d","kind":"obligation","title":"Scope of the basic fire standards: new buildings and extensions","jurisdiction":"BE","regulatoryIds":["REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de op te richten gebouwen;"},{"id":"e2","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de uitbreidingen aan bestaande gebouwen maar beperkt tot het gedeelte van de uitbreiding."},{"id":"e3","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"De basisnormen zijn niet van toepassing op bestaande gebouwen."},{"id":"e4","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de hoge en middelhoge gebouwen waarvoor de bouwaanvraag werd ingediend vóór 26 mei 1995;"},{"id":"e5","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de lage gebouwen waarvoor de bouwaanvraag werd ingediend vóór 1 januari 1998."},{"id":"e6","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"<KB 2003-04-04/58, art. 1, 005; Inwerkingtreding : 04-04-2003>"},{"id":"e7","sourceId":"fire-safety-royal-decree-1994","passageId":"p-240617aadb0ccaaf0330855a","quote":"Koninklijk Besluit van 04-04-2003 gepubliceerd op 05-05-2003"}],"actor":{"text":"No duty-holder is named; article 1 sets the material scope of the annexes (buildings to be constructed and extensions of existing buildings).","evidenceIds":["e1","e2"]},"action":{"text":"The technical specifications in the annexes apply to buildings to be constructed and to extensions of existing buildings, limited to the extension.","evidenceIds":["e1","e2"]},"exceptions":[{"text":"The basic standards do not apply to existing buildings: high and medium-high buildings whose building application was submitted before 26 May 1995, and low buildings whose building application was submitted before 1 January 1998. An extension of such a building is covered for the extension part.","evidenceIds":["e2","e3","e4","e5"]}],"limitations":["Archived consolidated decree. Verify applicable annex, building classification, permit date, exclusions, amendments and competent authority interpretation before project use. Not a certification or executable safety rule.","LR5 improvement 2026-12-16: two blind Opus initial reviews (run-lr5-opus-w11-41e4-a and -b, package lp-41e47743ede97b41b0fdd216): the exception now states the two application-date cut-offs that art. 1 gives for existing buildings, and the actor says that the article names no duty-holder and sets the material scope. Which annex version applies to a project depends on its building application date: the annexes were replaced or amended by royal decrees of 2003, 2009, 2012, 2016 (in force 1 April 2017) and 20 May 2022 (in force 1 July 2022), whose own transitional rules are not archived; annexes 2/1, 3/1 and 4/1 are archived only as images and annex 1 is not reproduced. Annex 6 (industrial buildings) has its own scope for applications from 15 August 2009 with exclusions in its point 1.2.2. Art. 2 applies the specifications to all buildings defined in the annexes regardless of use and presumes compliance where a building meets the matching specifications for a later application of the same category. Regional rules may add requirements.","Unreviewed research; no effective period or final applicability decision asserted.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from fire-safety-royal-decree-1994 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2003-04-04","evidenceIds":["e6","e7"],"note":"Start of the wording quoted in this record, based only on the Justel note at art. 1. That date is also the date of the amending royal decree, which was published on 5 May 2003. The decree's own entry-into-force clause is not archived, so the real start may be some weeks later. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-af13785c-c028-4896-b307-5bc96185b526

- inputSha256: `79567359997ef9e5c61a3afdcdfaec768f759e27489174a0b00c2dd7e05dcbe5`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2010/p-b8ba08e59d2efc77a0b27b9e (context), flemish-energy-decree-2010/p-96bb1ee39739d8713b1f0210 (cited), flemish-energy-decree-2010/p-964ecd31950fe025a6d8b53e (context), flemish-energy-decree-2009/p-c4b33c15e42d6b395ba44390 (context), flemish-energy-decree-2009/p-e96015cebe287db853db2588 (cited), flemish-energy-decree-2009/p-d67919ecee3558e367499a2a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-af13785c-c028-4896-b307-5bc96185b526","kind":"obligation","title":"Flemish Energiebesluit art. 3.1.61, § 3, third paragraph: parties with access under Energy Decree art. 4.1.22/5 to the meter data read by the network operator process those data only for the tasks of Energy Decree arts. 4.1.22/6 to 4.1.22/12 or another legal obligation, and do not combine them with other data they already process unless required for those tasks or another legal obligation","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-96bb1ee39739d8713b1f0210","versionId":"1377049","versionStart":"2019-06-21","quote":"De partijen die overeenkomstig artikel 4.1.22/5 van het Energiedecreet van 8 mei 2009 toegang hebben tot de gegevens die door de netbeheerder overeenkomstig artikel 4.1.8/2 van hetzelfde decreet worden af- en uitgelezen, zorgen ervoor dat deze gegevens enkel verwerkt worden om de taken vermeld in artikel 4.1.22/6 tot en met 4.1.22/12 van het voormelde decreet uit te voeren of om te voldoen aan enige andere wettelijke verplichting. Deze gegevens worden niet gecombineerd met andere gegevens die de partij reeds verwerkt, tenzij dit vereist is om voormelde taken uit te voeren of te voldoen aan enige andere wettelijke verplichting."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-e96015cebe287db853db2588","versionId":"1507360","versionStart":"2025-01-01","quote":"De netbeheerder of zijn werkmaatschappij verleent, met inachtneming van het tweede lid en hetgeen bepaald is in artikel 4.1.8/2, aan de volgende partijen toegang tot de gegevens verzameld uit de digitale, elektronische of analoge meter:"}],"actor":{"text":"Each party that has access, under Energy Decree art. 4.1.22/5, to the data read by the network operator under Energy Decree art. 4.1.8/2","evidenceIds":["e1","e2"]},"action":{"text":"Ensure that these data are processed only to carry out the tasks set out in Energy Decree arts. 4.1.22/6 to 4.1.22/12 or to comply with any other legal obligation, and do not combine them with other data the party already processes.","evidenceIds":["e1"]},"exceptions":[{"text":"Combining with other data the party already processes is allowed where it is required to carry out those tasks or to comply with any other legal obligation.","evidenceIds":["e1"]}],"limitations":["Archived article 3.1.61., publisher version 1377049; start metadata 2019-06-21T00:00:00, end metadata unknown, no future version in the archive and not amended by the government decree of 29 May 2026. Dates are not a current applicability conclusion.","Scope: art. 3.1.61 sits in title III, chapter I (management of the distribution networks and the local transport network of electricity in the Flemish Region), section X (data processing), subsection III (risk management system), as read in the archived table of contents.","Arts. 4.1.22/6 to 4.1.22/12 of the Energy Decree set the processing purposes of particular parties (for example the network operator, suppliers, energy service providers, flexibility service providers and aggregators, authorities, bodies with tasks of general interest and the Flemish Utility Regulator). Not every party in art. 4.1.22/5 (for example the network user, a party with the network user's consent, or a party receiving fully anonymised data) was matched to a task article; how the purpose limitation applies to those parties is left unknown.","The network operator's separate-database and access-restriction duty (first and second paragraphs of § 3) is in successor lk-8f427eb9-57b8-4aa5-ba15-71db5fa8c2fa. The publication of the list of situations in which databases may be combined, the security, pseudonymisation and encryption requirement, and the impact assessment duties of §§ 1 and 2 are not stated here.","Relevance to a construction company: it is not a listed market party; it could have access only as a network user or with the network user's consent (art. 4.1.22/5, first paragraph, 4° and 5°), which is not established here.","LR5 improvement 2026-12-17: split from the compound record lk-96bb1ee3-9739-4871-ab1f-0210d4e5f6a7 after two blind Opus initial reviews (run-lr5-opus-w23-7804-a and -b, package lp-780484206e126f8302d89d40), which found that the third paragraph binds the parties with access, not the network operator named as actor. Quotations re-checked against version 1377049 of art. 3.1.61 and version 1507360 of Energy Decree art. 4.1.22/5.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-96bb1ee3-9739-4871-ab1f-0210d4e5f6a7","evidenceIds":["e1"],"note":"Atomic successor: purpose limitation and ban on combining for parties with access, art. 3.1.61, § 3, third paragraph."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-06-21","evidenceIds":["e1"],"note":"Start of the archived Codex Vlaanderen version of Art. 3.1.61 of the Energiebesluit, which holds the rule and already refers to Art. 4.1.22/5 of the Energy Decree. The quotation of Art. 4.1.22/5 itself is from the version of 1 January 2025; its earlier versions are not archived, so the list of parties may have been different before that date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-b7ab3df9-84d2-48a5-b79d-0a1934cc000a

- inputSha256: `f920a82d31aa5026d1029e3770cf3811c54eaa357d38906e1a14456506185e7c`
- dependencyDigests: `{}`
- passages: fire-safety-royal-decree-1994/p-319a66ef291578190b0e6c61 (context), fire-safety-royal-decree-1994/p-fa76fb3c5407806ed6242a6d (cited), fire-safety-royal-decree-1994/p-27d6753db17f3229c5b9ca96 (context), fire-safety-royal-decree-1994/p-926f7104e483401b3cace260 (context), fire-safety-royal-decree-1994/p-cf0feb19503e93013f112731 (cited), fire-safety-royal-decree-1994/p-82402def7f88840bbc03af64 (cited), fire-safety-royal-decree-1994/p-611a2d01d1699e8ef3873114 (context), fire-safety-royal-decree-1994/p-f0982cac7c39b2b9cf0c5204 (context), fire-safety-royal-decree-1994/p-0c0fb7880965a83132f48876 (cited), fire-safety-royal-decree-1994/p-fcc659e703cd72986f0939b7 (cited), fire-safety-royal-decree-1994/p-41c512336d42681b83131b97 (context), fire-safety-royal-decree-1994/p-d49c680e04eff7146a085b71 (cited), fire-safety-royal-decree-1994/p-e99e147582f9239107ca3408 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b7ab3df9-84d2-48a5-b79d-0a1934cc000a","kind":"obligation","title":"Industrial building evacuation exits","jurisdiction":"BE","regulatoryIds":["REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fa76fb3c5407806ed6242a6d","quote":"De gebruikers beschikken over ten minste twee uitgangen die toegang geven tot een veilige plaats. Het eerste gedeelte van de af te leggen weg naar deze uitgangen mag gemeenschappelijk zijn."},{"id":"e2","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fa76fb3c5407806ed6242a6d","quote":"De uitgangen zijn gelegen in tegenovergestelde zones."},{"id":"e3","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fa76fb3c5407806ed6242a6d","quote":"- voor de lokalen, compartimenten of bouwlagen waar tijdens de normale bedrijfsactiviteiten sporadisch een beperkt aantal personen aanwezig zijn voor onderhoud en controle van de installaties;"},{"id":"e4","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fa76fb3c5407806ed6242a6d","quote":"- wanneer voor lokalen, compartimenten of bouwlagen met minder dan 50 gebruikers, de af te leggen weg om een veilige plaats te bereiken kleiner is dan deze die gemeenschappelijk mag zijn zoals bepaald in punt 7.2."},{"id":"e5","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fa76fb3c5407806ed6242a6d","quote":"Als de ruimte van het lokaal, compartiment of bouwlaag voorzien is op een mogelijke aanwezigheid van meer dan 500 personen, dan zijn er meer dan twee uitgangen noodzakelijk. Het aantal uitgangen wordt bepaald zoals aangegeven in Tabel 5."},{"id":"e6","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de op te richten gebouwen;\n- de uitbreidingen aan bestaande gebouwen maar beperkt tot het gedeelte van de uitbreiding."},{"id":"e7","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"De basisnormen zijn niet van toepassing op bestaande gebouwen."},{"id":"e8","sourceId":"fire-safety-royal-decree-1994","passageId":"p-82402def7f88840bbc03af64","quote":"geldt dat een gebouw wordt verondersteld eveneens aan bepaalde technische specificaties te voldoen indien dit gebouw aan de overeenstemmende technische specificaties voldoet die van toepassing zijn op een willekeurig gebouw van dezelfde categorie waarvoor de aanvraag voor de bouw later werd ingediend."},{"id":"e9","sourceId":"fire-safety-royal-decree-1994","passageId":"p-0c0fb7880965a83132f48876","quote":"1.2.1 Deze bijlage is van toepassing op de volgende op te richten gebouwen en de volgende uitbreidingen van bestaande gebouwen, waarvoor de aanvraag voor de bouw wordt ingediend vanaf 15 augustus 2009 :\n1. de industriegebouwen;\n2. uitbreidingen die na realisatie een industriegebouw zijn;"},{"id":"e10","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fcc659e703cd72986f0939b7","quote":"1.2.2 Uitgesloten van het toepassingsgebied van deze bijlage zijn echter :"},{"id":"e11","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fcc659e703cd72986f0939b7","quote":"bouwlaag, waarvan de totale oppervlakte kleiner dan of gelijk aan 100 m is;"},{"id":"e12","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fcc659e703cd72986f0939b7","quote":"activiteiten die niet in gebouwen gelegen zijn;"},{"id":"e13","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fcc659e703cd72986f0939b7","quote":"plaats vinden en waarvan de totale oppervlakte van de bouwlagen per compartiment groter is dan 100 m, behalve de delen van industriegebouwen bedoeld in punt 3 van het voormelde punt 1.2.1;"},{"id":"e14","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fcc659e703cd72986f0939b7","quote":"4. de lokalen of delen van gebouwen bedoeld in punt 3 van het punt 0.2.1 van de bijlagen 2, 2/1, 3, 3/1, 4 en 4/1."},{"id":"e15","sourceId":"fire-safety-royal-decree-1994","passageId":"p-0c0fb7880965a83132f48876","quote":"Ingevoegd bij KB 2009-03-01/42, art. 7, 007; Inwerkingtreding : 15-08-2009"},{"id":"e16","sourceId":"fire-safety-royal-decree-1994","passageId":"p-d49c680e04eff7146a085b71","quote":"KB 2016-12-07/20, art. 91, 009; Inwerkingtreding : 01-04-2017"},{"id":"e18","sourceId":"fire-safety-royal-decree-1994","passageId":"p-82402def7f88840bbc03af64","quote":"<KB 2016-12-07/20, art. 2, 009; Inwerkingtreding : 01-04-2017>"},{"id":"e19","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"<KB 2003-04-04/58, art. 1, 005; Inwerkingtreding : 04-04-2003>"}],"actor":{"text":"Duty-holder not named in the text (the person who designs, builds or operates the industrial building is an inference, not a statutory allocation). The users are the persons protected.","evidenceIds":["e1"]},"action":{"text":"Users have at least two exits giving access to a safe place, located in opposite zones; the first part of the route to them may be common (point 7.1.1). Where the room, compartment or storey is designed for the possible presence of more than 500 persons, more than two exits are required and their number is set by Table 5 (point 7.1.3).","evidenceIds":["e1","e2","e5"]},"conditions":[{"text":"Only new buildings and extensions: the annexes apply to buildings to be erected and to extensions of existing buildings, limited to the extension; the basic standards do not apply to existing buildings (royal decree of 7 July 1994, art. 1).","evidenceIds":["e6","e7"]},{"text":"Annex 6 scope (point 1.2.1): industrial buildings to be erected and extensions of existing buildings that are an industrial building once completed, for which the building application is filed from 15 August 2009; also, under the cumulative conditions of point 1.2.1(3), rooms or parts of industrial buildings with non-industrial activities of at most 500 m2 per compartment.","evidenceIds":["e9"]}],"exceptions":[{"text":"One exit is enough (point 7.1.2) either (a) for rooms, compartments or storeys where, during normal operations, a limited number of persons is only sporadically present for maintenance and checks of the installations, or (b) for rooms, compartments or storeys with fewer than 50 users where the route to a safe place is shorter than (strictly less than) the part that may be common under point 7.2 (Table 6). The two grounds are alternatives.","evidenceIds":["e3","e4"]},{"text":"Excluded from annex 6 (point 1.2.2): (1) single-storey industrial buildings with a total area of at most 100 m2; (2) industrial installations and activities not located in buildings; (3) parts of industrial buildings without industrial activity whose total storey area per compartment exceeds 100 m2, except the parts of point 1.2.1(3); (4) the rooms or parts of buildings referred to in point 3 of point 0.2.1 of annexes 2, 2/1, 3, 3/1, 4 and 4/1 (those annexes are not archived as text, so what they cover is unknown).","evidenceIds":["e10","e11","e12","e13","e14"]},{"text":"Alternative: a building is presumed to meet a technical specification if it meets the corresponding specification that applies to any building of the same category whose building application was filed later (art. 2, second sentence, in force 1 April 2017).","evidenceIds":["e8"]}],"timing":[{"text":"Annex 6 was inserted by the royal decree of 1 March 2009 (art. 7), in force 15 August 2009, and applies to building applications filed from 15 August 2009; its scope point 1.2 was replaced by the royal decree of 7 December 2016 (art. 91), in force 1 April 2017 (Justel footnotes). The quoted point carries no later amendment marker in the archived consolidation.","evidenceIds":["e9","e15","e16"]}],"quantities":[{"text":"At least two exits as the general rule; more than two where the design provides for the possible presence of more than 500 persons, the number following Table 5 (not archived); one exit only under point 7.1.2, with fewer than 50 users as one of its grounds.","evidenceIds":["e1","e4","e5"]}],"limitations":["Archived Dutch consolidated Royal Decree. Confirm applicable annex, classification, permit date, exclusions, referenced tables, standards and fire authority interpretation. Missing table images must be consulted in the authentic publication. Not a design certificate.","Table 5 (number of exits) and Table 6 (route lengths) are images not reproduced in the archive (B.St. 15-07-2009, p. 49396); the number of exits above 500 persons, the permitted common route length and whether the table treats exactly 500 persons differently from the prose 'meer dan 500' stay unknown. This record does not state that two exits suffice at exactly 500 persons; check the authentic table.","Annex 1 (terminology, e.g. 'industriegebouw', 'veilige plaats') and annexes 2 to 4/1 are not reproduced in the archived consolidation (images or not included), so defined terms and the rooms excluded by point 1.2.2(4) stay unknown. The archived extraction drops the exponent of 'm2' in points 1.2.1-1.2.2 ('500 m', '100 m'). Regional or municipal rules and the fire service's advice may add requirements; not checked.","LR5 improvement 2026-12-16 (run-lr5-opus-w11-a672-imp): after blind initial reviews run-lr5-opus-w11-a672-a and -b and the GPT-6.2 review chatgpt-p1-009 (SCOPE, MAJOR), the annex 6 scope (art. 1, annex 6 points 1.2.1-1.2.2, applications from 15 August 2009, exclusions), the art. 2 later-standard alternative and the annex version dates are stated as conditions, exceptions and timing; the actor no longer names a thing as duty-holder. The one-exit grounds are stated as alternatives with the strict 'kleiner is dan' comparison, and the unarchived Tables 5 and 6 (including the 500-person boundary raised by chatgpt-p1-009 f2) are stated as unknown.","Research only; no effective period established. Empty claim arrays do not establish absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-04-01","evidenceIds":["e16","e18","e19"],"note":"Start of the wording quoted in this record. Annex 6 point 1.2 (scope and exclusions) was replaced by the royal decree of 7 December 2016 (art. 91; annex 6, footnote 1), in force 1 April 2017. The quoted sentence of art. 2 has the same start date (art. 2 of the same decree). The quoted parts of art. 1 already had their wording from 4 April 2003. Annex 6 point 7.1, or an earlier wording of it, may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### economic-law-code-2013 p-199b27c933fb9fd511c3210e (context by lk-f70ea5de-6e9c-4c03-a3bd-3b85dec405b0)

```text
Art. XIX.1. [1 Deze titel is van toepassing op iedere betalingsachterstand van een schuld van een consument aan een onderneming.]1
----------
(1)<Ingevoegd bij W 2023-05-04/02, art. 4, 121; Inwerkingtreding : 01-09-2023>
HOOFDSTUK 2. [1 - Betalingsachterstand]1
----------
(1)<Ingevoegd bij W 2023-05-04/02, art. 4, 121; Inwerkingtreding : 01-09-2023>
```

### economic-law-code-2013 p-4af995514d12ed5891750bbc (cited by lk-f70ea5de-6e9c-4c03-a3bd-3b85dec405b0)

```text
Art. XIX.2. [1 � 1. Wanneer de consument zijn schuld niet heeft betaald op de vervaldatum en een schadebeding van toepassing is, kan dit beding enkel toegepast worden na het verzenden van een ingebrekestelling die de vorm aanneemt van een eerste herinnering en na het verstrijken van een termijn van ten minste veertien kalenderdagen die ingaat op de derde werkdag na verzending van de herinnering aan de consument.
Wanneer de herinnering langs elektronische weg wordt verzonden, vangt de termijn van veertien kalenderdagen aan op de kalenderdag die volgt op de dag waarop de herinnering werd verzonden aan de consument.
� 2. Er mogen geen kosten worden aangerekend aan de consument voor de eerste herinnering bij niet-betaling van ��n vervaldatum.
In afwijking van het eerste lid, mogen er per kalenderjaar geen kosten worden aangerekend aan de consument voor de herinneringen bij niet-betaling van drie vervaldata in het geval van overeenkomsten betreffende de regelmatige levering van goederen of diensten. De kosten voor bijkomende herinneringen mogen niet hoger liggen dan 7,50 euro, vermeerderd met de op het ogenblik van de verzending geldende portokosten.
De herinneringen worden verzonden op een duurzame drager.
� 3. De eerste herinnering bevat minimaal de volgende gegevens:
1� het verschuldigde saldo en het bedrag van het schadebeding dat zal worden ge�ist bij niet-betaling binnen de termijn van veertien kalenderdagen bedoeld in paragraaf 1;
2� de naam of de benaming, en het ondernemingsnummer van de onderneming die schuldeiser is;
3� een beschrijving van het product dat de schuld heeft doen ontstaan, alsook de datum van opeisbaarheid van deze schuld;
4� de termijn bedoeld in paragraaf 1, waarbinnen de schuld moet terugbetaald worden vooraleer enige kost, interesten of vergoedingen bedoeld in artikel XIX.4 mogen worden gevorderd.
� 4. Als de consument zijn schuld niet heeft betaald wanneer de termijn van veertien kalenderdagen bedoeld in paragraaf 1, is afgelopen, en wanneer een schadebeding bepaalt dat er een verwijlinterest zoals bedoeld in artikel XIX.4, eerste lid, 1�, van toepassing is, kan de onderneming die een kmo is, beslissen om de verwijlinterest te laten lopen vanaf de kalenderdag die volgt op de dag waarop de herinnering aan de consument wordt verzonden.
Een kmo is elke onderneming die, op het moment van de toepassing van dit artikel, voldoet aan de criteria bedoeld in artikel 1:24, � 1, van het Wetboek van vennootschappen en verenigingen.
� 5. De bewijslast betreffende de naleving van de verplichtingen bedoeld in dit artikel ligt bij de onderneming.
� 6. Is verboden en nietig, elk beding dat vrijstelt van de voorafgaande vormvereisten bepaald in dit artikel.]1
----------
(1)<Ingevoegd bij W 2023-05-04/02, art. 4, 121; Inwerkingtreding : 01-09-2023>
```

### economic-law-code-2013 p-8962765cabc87d9107fce990 (context by lk-f70ea5de-6e9c-4c03-a3bd-3b85dec405b0)

```text
Art. XIX.3. [1 De onderneming verstrekt onverwijld, op vraag van de consument, op een duurzame drager, alle bewijsstukken van de schuld en alle nodige informatie over hoe een betwisting van de schuld in te dienen.]1
----------
(1)<Ingevoegd bij W 2023-05-04/02, art. 4, 121; Inwerkingtreding : 01-09-2023>
HOOFDSTUK 3. [1 - Schadebedingen]1
----------
(1)<Ingevoegd bij W 2023-05-04/02, art. 4, 121; Inwerkingtreding : 01-09-2023>
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-613e820b61420953290a7c64 (context by lk-00b63d79-caa6-485a-a2cf-d518d1bc842d, lk-2183b719-5e3f-4007-911a-286df4e5f530, lk-32225c9f-2db2-48a1-b677-5d8d2dccafc0)

```text
ART. 37. (vanaf 2014-10-04)
...
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-fa551b41682a182ef68991cc (cited by lk-00b63d79-caa6-485a-a2cf-d518d1bc842d, lk-2183b719-5e3f-4007-911a-286df4e5f530, lk-32225c9f-2db2-48a1-b677-5d8d2dccafc0)

```text
ART. 8. (vanaf 2016-09-05)
Gebruik en onderhoud van een centraal stooktoestel
De gebruiker van een centraal stooktoestel moet :
1° uitsluitend de brandstof gebruiken waarvoor dit toestel gebouwd en afgesteld is;
2° het nodige doen om dit toestel steeds in goede en veilige staat van werking te houden;
3° de gebruikersinstructies van de fabrikant van het centrale stooktoestel respecteren;
4° Het centraal stooktoestel periodiek een onderhoudsbeurt laten geven in overeenstemming met de bepalingen in onderstaande tabel :
Centraal stooktoestel gevoed met | Nominaal vermogen V | Onderhoudsfrequentie | Onderhoud moet worden uitgevoerd door
Vaste brandstof | Alle | Jaarlijks | geschoolde vakman
Vloeibare brandstof | >= 20 kW | Jaarlijks | erkende technicus vloeibare brandstof
Gasvormige brandstof | >= 20 kW | Tweejaarlijks | erkende technicus gasvormige brandstof gasketels met niet-premix- of premixbrander : niveau GI of GII, gasketels met ventilatorbrander : niveau GII
De tijd tussen twee opeenvolgende onderhoudsbeurten mag niet langer zijn dan de weergegeven onderhoudsfrequentie, vermeerderd met 3 maanden. Die vermeerdering verstoort de onderhoudsfrequentie, vermeld in het eerste lid, niet.
Het reinigen en het controleren van het rookgasafvoerkanaal mag steeds door een schoorsteenveger uitgevoerd worden;
Als bij de onderhoudsbeurt, vermeld in artikel 13, het rookgasafvoerkanaal gereinigd en gecontroleerd moet worden, zal dat voorafgaand aan de reinigingsbeurt van het centrale stooktoestel gebeuren. Als de technicus de reiniging en controle van het rookgasafvoerkanaal niet zelf uitvoert, zal het reinigingsattest daarvan aan de erkende technicus worden voorgelegd.
5° zodanig stoken dat de hinder en de uitstoot aan verontreinigende stoffen zo klein mogelijk is.
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-a3d94733eea2e54e9ea2cb23 (context by lk-00b63d79-caa6-485a-a2cf-d518d1bc842d, lk-2183b719-5e3f-4007-911a-286df4e5f530, lk-32225c9f-2db2-48a1-b677-5d8d2dccafc0)

```text
ART. 4. (vanaf 2019-10-01)
Goede en veilige staat van werking van een centraal stooktoestel, gevoed met vloeibare brandstof
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-b0690b4b4186fac732ddacc4 (cited by lk-00b63d79-caa6-485a-a2cf-d518d1bc842d, lk-030d6808-eb3e-4e6d-b681-86201c0065db, lk-07072692-523a-4e06-b749-a34be7e14a85, lk-2183b719-5e3f-4007-911a-286df4e5f530, lk-2c2378f8-00f6-4637-89a5-c1a8f64fde06, lk-32225c9f-2db2-48a1-b677-5d8d2dccafc0)

```text
15° ...
16° ...
17° ...
18° rookgasafvoerkanaal : constructie, bedoeld voor het afvoeren van de rookgassen;
19° stooklokaal : het lokaal waarin het stooktoestel zich bevindt;
20° bouwjaar : Het bouwjaar van het toestel, bepaald uit de informatie vermeld op de kenplaat van de ketel of brander. Indien geen kenplaat aanwezig is of indien de kenplaat onleesbaar is, dan wordt het bouwjaar van het toestel afgeleid uit de factuur van plaatsing, uit het keuringsrapport of uit de technische documentatie van de ketel. Indien het bouwjaar van de ketel verschilt van het bouwjaar van de brander, wordt het bouwjaar van het stooktoestel gelijkgesteld aan het bouwjaar van de ketel;
21° rookgassen (of verbrandingsproducten) : de gasvormige uitstoot van een stooktoestel als resultaat van de verbranding, met daarin vaste, vloeibare en gasvormige emissies;
22° controleproeven omtrent de goede werking : de controleproeven, beschreven in bijlage I bij dit besluit;
23° rookindex : maat voor de zwarting van de rookgassen van een stooktoestel, gevoed met vloeibare brandstof; het getal dat met de rookindexpomp wordt gemeten tijdens de controleproeven omtrent de goede staat van werking;
24° verbrandingsrendement : het verbrandingsrendement, berekend volgens de formule van Siegert;
25° code van goede praktijk : een geheel van geschreven en publiek toegankelijke regels over de bouw, de plaatsing, de aansluiting, het gebruik en het onderhoud van stooktoestellen, met inbegrip van de
toepasselijke productnormen en de algemeen aanvaarde regels van goed vakmanschap bij de beroepscategorieën in kwestie. Als code van goede praktijk gelden in elk geval :
a) de toepasselijke bepalingen in Belgische wetten en koninklijke besluiten, en in Vlaamse decreten en besluiten;
b) de bij het Belgisch Instituut voor Normalisatie geregistreerde toepasselijke normen;
c) de toepasselijke Europese normen;
d) de regels, uitgegeven door de beroepsfederaties van de fabrikanten en distributeurs van stooktoestellen.
Bij tegenstrijdigheden is de opgegeven volgorde bepalend;
26° erkende technicus vloeibare brandstof : een technicus erkend volgens het besluit van de Vlaamse Regering tot vaststelling van het Vlaams reglement van 19 november 2010 inzake erkenningen met betrekking tot het leefmilieu, voor verbrandingscontrole en onderhoud van centrale stooktoestellen, gevoed met vloeibare brandstof;
27° erkend opleidingscentrum vloeibare brandstof : een opleidingscentrum erkend volgens het besluit van de Vlaamse Regering tot vaststelling van het Vlaams reglement van 19 november 2010 inzake erkenningen met betrekking tot het leefmilieu, voor het uitreiken van het certificaat van bekwaamheid en bijscholing inzake vloeibare brandstof;
28° erkende technicus gasvormige brandstof : een technicus erkend volgens het besluit van de Vlaamse Regering tot vaststelling van het Vlaams reglement van 19 november 2010 inzake erkenningen met betrekking tot het leefmilieu, voor verbrandingscontrole en onderhoud van centrale stooktoestellen, gevoed met gasvormige brandstof;
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-69aadf019756ac9b460fd406 (cited by lk-00b63d79-caa6-485a-a2cf-d518d1bc842d, lk-07072692-523a-4e06-b749-a34be7e14a85, lk-2183b719-5e3f-4007-911a-286df4e5f530, lk-2c2378f8-00f6-4637-89a5-c1a8f64fde06, lk-32225c9f-2db2-48a1-b677-5d8d2dccafc0)

```text
29° erkend opleidingscentrum gasvormige brandstof : een opleidingscentrum erkend volgens het besluit van de Vlaamse Regering tot vaststelling van het Vlaams reglement van 19 november 2010 inzake erkenningen met betrekking tot het leefmilieu, voor het uitreiken van het certificaat van bekwaamheid en bijscholing inzake gasvormige brandstof;
30° ...;
31° ...;
32° reinigingsattest: het attest dat opgemaakt wordt na het beëindigen van de reinigingsbeurt van het centrale stooktoestel of het rookgasafvoerkanaal;
33° verbrandingsattest: het attest dat opgemaakt wordt na de verbrandingscontrole van het centrale stooktoestel;
34° keuringsrapport: het rapport dat opgemaakt wordt na de keuring voor de eerste ingebruikname van het centrale stooktoestel;
35° ...;
36° ...;
37° schoorsteenveger : persoon, die vakbekwaam is in het reinigen en controleren van het rookgasafvoerkanaal van een stooktoestel;
38° geschoolde vakman : persoon die vakbekwaam is in het onderhouden van een centraal stooktoestel, gevoed met vaste brandstof;
39° energieaudit : audit uitgevoerd conform het besluit van de Vlaamse Regering van 11 januari 2008 houdende de invoering van het energieprestatiecertificaat residentiële gebouwen bij verkoop en verhuur en de uitvoering van de energieaudit;
40° gebouw : een overdekte constructie met muren waarvoor energie gebruikt wordt om het binnenklimaat te regelen;
41° nominaal vermogen : het maximale verwarmingsvermogen, uitgedrukt in kW, dat door de fabrikant voor continu gebruik is aangegeven en gegarandeerd, waarbij het door hem aangegeven nuttig rendement wordt gehaald.
42° niet-premix-brander: een brander waarbij maar een deel van de verbrandingslucht gemengd wordt met de brandstof vóór de aanvang van de verbranding;
43° premix-brander: een brander waarbij alle verbrandingslucht gemengd wordt met de brandstof vóór de aanvang van de verbranding;
44° ketel met ventilatorbrander: een ketel met brander die los van de verwarmingsketel verkocht mag worden, waarbij de verbrandingslucht wordt aangevoerd met behulp van een ventilator. De ketel beantwoordt aan de norm EN 676 voor gasvormige brandstoffen en aan de norm EN 267 voor vloeibare brandstoffen;
45° toestel type B1: toestel type B uitgerust met een valwindafleider/trekonderbreker, dat zijn verbrandingslucht haalt uit het lokaal waar het geplaatst is en dat aangesloten dient te worden op een leiding voor de afvoer voor verbrandingsgassen met natuurlijke trek.
.
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-d9bec3a37834d84cdc3003e3 (cited by lk-00b63d79-caa6-485a-a2cf-d518d1bc842d, lk-030d6808-eb3e-4e6d-b681-86201c0065db, lk-07072692-523a-4e06-b749-a34be7e14a85)

```text
ART. 2. (vanaf 2026-12-11)
Voor de toepassing van dit besluit wordt verstaan onder :
1° de minister : de Vlaamse minister, bevoegd voor het leefmilieu;
2° ...;
3° titel I van het Vlarem : het besluit van de Vlaamse Regering van 6 februari 1991 houdende vaststelling van het Vlaams reglement betreffende de milieuvergunning;
4° titel II van het Vlarem : het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne;
5° de toezichthouder : de toezichthouder, vermeld in artikel 2, 10° van het besluit van de Vlaamse Regering van 23 mei 2025 over de omgevingshandhaving;
6° stooktoestel : technisch toestel waarin vaste, vloeibare of gasvormige brandstof verbrand wordt om de gegenereerde warmte te gebruiken voor ruimteverwarming en optioneel voor de aanmaak van warm verbruikswater;
7° stooktoestel aangesloten als type B (open stooktoestel): een stooktoestel aangesloten op een rookgasafvoerkanaal, waarbij de verbrandingslucht ontnomen wordt uit het stooklokaal;
8° stooktoestel aangesloten als type C (gesloten stooktoestel): een stooktoestel, waarvan de verbrandingskamer gesloten is ten opzichte van het stooklokaal. De leidingen voor de aanvoer van de verbrandingslucht en de afvoer van de rookgassen en het eindstuk vormen een geheel met het toestel;
9° centraal stooktoestel : een stooktoestel met een centrale stookketel, en, optioneel, een aparte brander, waarbij de gegenereerde warmte via een geleid en gekanaliseerd transportsysteem gedistribueerd wordt naar meerdere, afzonderlijke ruimten waar deze warmte aangewend wordt om het binnenklimaat van de betreffende ruimte te conditioneren en, optioneel, naar een voorziening voor de productie van warm verbruikswater;
10° nieuw centraal stooktoestel : een centraal stooktoestel dat na de inwerkingtreding van dit besluit een van onderstaande handelingen heeft ondergaan :
a) het stooktoestel werd voor het eerst in gebruik genomen;
b) de ketel of brander van het stooktoestel werd vervangen;
c) het stooktoestel werd verbouwd;
d) het stooktoestel werd verplaatst.
11° bestaand centraal stooktoestel : een centraal stooktoestel dat niet beantwoordt aan de definitie van een nieuw centraal stooktoestel;
12° gasvormige brandstof : elke brandstof die bij een temperatuur van 15 °C onder een druk van 1 bar (0,1 MPa) in een gasvormige toestand verkeert;
13° gastoestel : een centraal stooktoestel, gevoed met gasvormige brandstof;
14° categorie : categorie waartoe een gastoestel behoort naargelang de gebruikte gasvormige brandstof en de technologische kenmerken, overeenkomstig de Europese norm EN 437 en addendum 1 - 1993;
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-e4b98a74258fdbd527757179 (cited by lk-00b63d79-caa6-485a-a2cf-d518d1bc842d, lk-030d6808-eb3e-4e6d-b681-86201c0065db, lk-07072692-523a-4e06-b749-a34be7e14a85, lk-2183b719-5e3f-4007-911a-286df4e5f530, lk-2c2378f8-00f6-4637-89a5-c1a8f64fde06, lk-32225c9f-2db2-48a1-b677-5d8d2dccafc0)

```text
15° ...
16° ...
17° ...
18° rookgasafvoerkanaal : constructie, bedoeld voor het afvoeren van de rookgassen;
19° stooklokaal : het lokaal waarin het stooktoestel zich bevindt;
20° bouwjaar : Het bouwjaar van het toestel, bepaald uit de informatie vermeld op de kenplaat van de ketel of brander. Indien geen kenplaat aanwezig is of indien de kenplaat onleesbaar is, dan wordt het bouwjaar van het toestel afgeleid uit de factuur van plaatsing, uit het keuringsrapport of uit de technische documentatie van de ketel. Indien het bouwjaar van de ketel verschilt van het bouwjaar van de brander, wordt het bouwjaar van het stooktoestel gelijkgesteld aan het bouwjaar van de ketel;
21° rookgassen (of verbrandingsproducten) : de gasvormige uitstoot van een stooktoestel als resultaat van de verbranding, met daarin vaste, vloeibare en gasvormige emissies;
22° controleproeven omtrent de goede werking : de controleproeven, beschreven in bijlage I bij dit besluit;
23° rookindex : maat voor de zwarting van de rookgassen van een stooktoestel, gevoed met vloeibare brandstof; het getal dat met de rookindexpomp wordt gemeten tijdens de controleproeven omtrent de goede staat van werking;
24° verbrandingsrendement : het verbrandingsrendement, berekend volgens de formule van Siegert;
25° code van goede praktijk : een geheel van geschreven en publiek toegankelijke regels over de bouw, de plaatsing, de aansluiting, het gebruik en het onderhoud van stooktoestellen, met inbegrip van de
toepasselijke productnormen en de algemeen aanvaarde regels van goed vakmanschap bij de beroepscategorieën in kwestie. Als code van goede praktijk gelden in elk geval :
a) de toepasselijke bepalingen in Belgische wetten en koninklijke besluiten, en in Vlaamse decreten en besluiten;
b) de bij het Belgisch Instituut voor Normalisatie geregistreerde toepasselijke normen;
c) de toepasselijke Europese normen;
d) de regels, uitgegeven door de beroepsfederaties van de fabrikanten en distributeurs van stooktoestellen.
Bij tegenstrijdigheden is de opgegeven volgorde bepalend;
26° erkende technicus vloeibare brandstof : een technicus erkend volgens het besluit van de Vlaamse Regering tot vaststelling van het Vlaams reglement van 19 november 2010 inzake erkenningen met betrekking tot het leefmilieu, voor verbrandingscontrole en onderhoud van centrale stooktoestellen, gevoed met vloeibare brandstof;
27° erkend opleidingscentrum vloeibare brandstof : een opleidingscentrum erkend volgens het besluit van de Vlaamse Regering tot vaststelling van het Vlaams reglement van 19 november 2010 inzake erkenningen met betrekking tot het leefmilieu, voor het uitreiken van het certificaat van bekwaamheid en bijscholing inzake vloeibare brandstof;
28° erkende technicus gasvormige brandstof : een technicus erkend volgens het besluit van de Vlaamse Regering tot vaststelling van het Vlaams reglement van 19 november 2010 inzake erkenningen met betrekking tot het leefmilieu, voor verbrandingscontrole en onderhoud van centrale stooktoestellen, gevoed met gasvormige brandstof;
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-e0a0c67c4c5a4da5de35f8ea (cited by lk-00b63d79-caa6-485a-a2cf-d518d1bc842d, lk-07072692-523a-4e06-b749-a34be7e14a85, lk-2183b719-5e3f-4007-911a-286df4e5f530, lk-2c2378f8-00f6-4637-89a5-c1a8f64fde06, lk-32225c9f-2db2-48a1-b677-5d8d2dccafc0)

```text
29° erkend opleidingscentrum gasvormige brandstof : een opleidingscentrum erkend volgens het besluit van de Vlaamse Regering tot vaststelling van het Vlaams reglement van 19 november 2010 inzake erkenningen met betrekking tot het leefmilieu, voor het uitreiken van het certificaat van bekwaamheid en bijscholing inzake gasvormige brandstof;
30° ...;
31° ...;
32° reinigingsattest: het attest dat opgemaakt wordt na het beëindigen van de reinigingsbeurt van het centrale stooktoestel of het rookgasafvoerkanaal;
33° verbrandingsattest: het attest dat opgemaakt wordt na de verbrandingscontrole van het centrale stooktoestel;
34° keuringsrapport: het rapport dat opgemaakt wordt na de keuring voor de eerste ingebruikname van het centrale stooktoestel;
35° ...;
36° ...;
37° schoorsteenveger : persoon, die vakbekwaam is in het reinigen en controleren van het rookgasafvoerkanaal van een stooktoestel;
38° geschoolde vakman : persoon die vakbekwaam is in het onderhouden van een centraal stooktoestel, gevoed met vaste brandstof;
39° energieaudit : audit uitgevoerd conform het besluit van de Vlaamse Regering van 11 januari 2008 houdende de invoering van het energieprestatiecertificaat residentiële gebouwen bij verkoop en verhuur en de uitvoering van de energieaudit;
40° gebouw : een overdekte constructie met muren waarvoor energie gebruikt wordt om het binnenklimaat te regelen;
41° nominaal vermogen : het maximale verwarmingsvermogen, uitgedrukt in kW, dat door de fabrikant voor continu gebruik is aangegeven en gegarandeerd, waarbij het door hem aangegeven nuttig rendement wordt gehaald.
42° niet-premix-brander: een brander waarbij maar een deel van de verbrandingslucht gemengd wordt met de brandstof vóór de aanvang van de verbranding;
43° premix-brander: een brander waarbij alle verbrandingslucht gemengd wordt met de brandstof vóór de aanvang van de verbranding;
44° ketel met ventilatorbrander: een ketel met brander die los van de verwarmingsketel verkocht mag worden, waarbij de verbrandingslucht wordt aangevoerd met behulp van een ventilator. De ketel beantwoordt aan de norm EN 676 voor gasvormige brandstoffen en aan de norm EN 267 voor vloeibare brandstoffen;
45° toestel type B1: toestel type B uitgerust met een valwindafleider/trekonderbreker, dat zijn verbrandingslucht haalt uit het lokaal waar het geplaatst is en dat aangesloten dient te worden op een leiding voor de afvoer voor verbrandingsgassen met natuurlijke trek.
.
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-e3dc7606d4a56c4e966936e9 (context by lk-00b63d79-caa6-485a-a2cf-d518d1bc842d, lk-07072692-523a-4e06-b749-a34be7e14a85, lk-2183b719-5e3f-4007-911a-286df4e5f530, lk-2c2378f8-00f6-4637-89a5-c1a8f64fde06, lk-32225c9f-2db2-48a1-b677-5d8d2dccafc0)

```text
ART. 9. (vanaf 2024-07-01)
...
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-106972f6665d7c325021f19f (cited by lk-00b63d79-caa6-485a-a2cf-d518d1bc842d, lk-030d6808-eb3e-4e6d-b681-86201c0065db, lk-07072692-523a-4e06-b749-a34be7e14a85, lk-2183b719-5e3f-4007-911a-286df4e5f530, lk-2c2378f8-00f6-4637-89a5-c1a8f64fde06, lk-32225c9f-2db2-48a1-b677-5d8d2dccafc0)

```text
ART. 2. (vanaf 2024-07-01 tot 2026-12-10)
Voor de toepassing van dit besluit wordt verstaan onder :
1° de minister : de Vlaamse minister, bevoegd voor het leefmilieu;
2° ...;
3° titel I van het Vlarem : het besluit van de Vlaamse Regering van 6 februari 1991 houdende vaststelling van het Vlaams reglement betreffende de milieuvergunning;
4° titel II van het Vlarem : het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne;
5° de toezichthouder : de toezichthouder, vermeld in het besluit van de Vlaamse Regering van 12 december 2008 tot uitvoering van titel XVI van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, die het toezicht uitoefent op de toepassing van de wet van 28 december 1964 betreffende de bestrijding van de luchtverontreiniging;
6° stooktoestel : technisch toestel waarin vaste, vloeibare of gasvormige brandstof verbrand wordt om de gegenereerde warmte te gebruiken voor ruimteverwarming en optioneel voor de aanmaak van warm verbruikswater;
7° stooktoestel aangesloten als type B (open stooktoestel): een stooktoestel aangesloten op een rookgasafvoerkanaal, waarbij de verbrandingslucht ontnomen wordt uit het stooklokaal;
8° stooktoestel aangesloten als type C (gesloten stooktoestel): een stooktoestel, waarvan de verbrandingskamer gesloten is ten opzichte van het stooklokaal. De leidingen voor de aanvoer van de verbrandingslucht en de afvoer van de rookgassen en het eindstuk vormen een geheel met het toestel;
9° centraal stooktoestel : een stooktoestel met een centrale stookketel, en, optioneel, een aparte brander, waarbij de gegenereerde warmte via een geleid en gekanaliseerd transportsysteem gedistribueerd wordt naar meerdere, afzonderlijke ruimten waar deze warmte aangewend wordt om het binnenklimaat van de betreffende ruimte te conditioneren en, optioneel, naar een voorziening voor de productie van warm verbruikswater;
10° nieuw centraal stooktoestel : een centraal stooktoestel dat na de inwerkingtreding van dit besluit een van onderstaande handelingen heeft ondergaan :
a) het stooktoestel werd voor het eerst in gebruik genomen;
b) de ketel of brander van het stooktoestel werd vervangen;
c) het stooktoestel werd verbouwd;
d) het stooktoestel werd verplaatst.
11° bestaand centraal stooktoestel : een centraal stooktoestel dat niet beantwoordt aan de definitie van een nieuw centraal stooktoestel;
12° gasvormige brandstof : elke brandstof die bij een temperatuur van 15 °C onder een druk van 1 bar (0,1 MPa) in een gasvormige toestand verkeert;
13° gastoestel : een centraal stooktoestel, gevoed met gasvormige brandstof;
14° categorie : categorie waartoe een gastoestel behoort naargelang de gebruikte gasvormige brandstof en de technologische kenmerken, overeenkomstig de Europese norm EN 437 en addendum 1 - 1993;
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-ef8d1be09c7566dd253abf29 (context by lk-00b63d79-caa6-485a-a2cf-d518d1bc842d, lk-030d6808-eb3e-4e6d-b681-86201c0065db, lk-07072692-523a-4e06-b749-a34be7e14a85, lk-2183b719-5e3f-4007-911a-286df4e5f530, lk-2c2378f8-00f6-4637-89a5-c1a8f64fde06, lk-32225c9f-2db2-48a1-b677-5d8d2dccafc0)

```text
ART. 31. (vanaf 2023-08-28)
In afwijking van artikel 15, §7, in fine, gebeurt de melding voor het eerst vanaf 1 september 2023.
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-4349d07046d77e070535bf8a (context by lk-030d6808-eb3e-4e6d-b681-86201c0065db, lk-07072692-523a-4e06-b749-a34be7e14a85, lk-2183b719-5e3f-4007-911a-286df4e5f530, lk-32225c9f-2db2-48a1-b677-5d8d2dccafc0)

```text
§7. De persoon die de keuring of de volledige onderhoudsbeurt heeft uitgevoerd of zijn aangestelde doet melding van de kenmerken van het centraal stooktoestel zoals het type toestel, de locatie, het vermogen, de brandstof, de brandertechnologie, het bouwjaar en de kenmerken van de keuring of de volledige onderhoudsbeurt, zoals het type activiteit, de datum van uitvoering van de activiteit en de eindbeoordeling, en dit via de webapplicatie van het VEKA in de databank, vermeld in artikel 12.5.1 van het Energiedecreet van 8 mei 2009. De voormelde melding gebeurt volgens het formaat dat het VEKA vastlegt. De voormelde melding gebeurt binnen dertig dagen na de uitvoering van de keuring of de volledige onderhoudsbeurt.
TOEKOMSTIGE ARTIKELVERSIES
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-178b902654ab8d3bc7127a93 (context by lk-030d6808-eb3e-4e6d-b681-86201c0065db)

```text
ART. 44. (vanaf 2007-06-01)
Opheffingsbepalingen
Het koninklijk besluit van 6 januari 1978 tot voorkoming van luchtverontreiniging bij het verwarmen van gebouwen met vaste of vloeibare brandstof wordt opgeheven.
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-42d23617a98176e931166fb4 (cited by lk-030d6808-eb3e-4e6d-b681-86201c0065db)

```text
ART. 45. (vanaf 2007-06-01)
Datum van inwerkingtreding
Dit besluit treedt in werking op de eerste dag van de tweede maand die volgt op de maand waarin het in het Belgisch Staatsblad is bekendgemaakt.
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-67cafe0ca06abf01d37d0bd7 (context by lk-030d6808-eb3e-4e6d-b681-86201c0065db)

```text
ART. 46. (vanaf 2007-06-01)
Uitvoering
De Vlaamse minister, bevoegd voor het leefmilieu, en de Vlaamse minister, bevoegd voor het energiebeleid, zijn, elk voor wat hun bevoegdheid betreft, belast met de uitvoering van dit besluit.
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-dff0a7c7fb70f6ad900e563d (context by lk-030d6808-eb3e-4e6d-b681-86201c0065db, lk-07072692-523a-4e06-b749-a34be7e14a85)

```text
ART. 7. (vanaf 2014-10-04)
Keuring voor de eerste ingebruikname van een nieuw centraal stooktoestel
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-438ff8416e5252361bc1ca61 (cited by lk-030d6808-eb3e-4e6d-b681-86201c0065db)

```text
§ 1. De eigenaar van een nieuw centraal stooktoestel zorgt ervoor dat de goede en veilige staat van werking van het toestel, vóór de ingebruikname door de gebruiker, gekeurd wordt.
In afwijking van het bepaalde in het eerste lid is de eigenaar van een nieuw centraal stooktoestel gevoed met gasvormige brandstof dat in gebruik werd genomen vóór 1 juni 2010, niet verplicht tot keuring voor eerste ingebruikname.
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-c0244687648bdc1e30819462 (context by lk-030d6808-eb3e-4e6d-b681-86201c0065db)

```text
§ 2. Bij een centraal stooktoestel, gevoed met vloeibare of gasvormige brandstof, wordt de keuring, bedoeld onder § 1, uitgevoerd door respectievelijk een erkende technicus vloeibare brandstof en een erkende technicus gasvormige brandstof. In geval van een centraal stooktoestel, gevoed met vaste brandstof, kan eveneens een geschoolde vakman de keuring, bedoeld onder § 1, uitvoeren.
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-e2e0fec7625ad7abbc5b792d (context by lk-07072692-523a-4e06-b749-a34be7e14a85)

```text
ART. 40. (vanaf 2013-09-01)
...
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-00526488d4926a907a319a47 (cited by lk-07072692-523a-4e06-b749-a34be7e14a85)

```text
ART. 1. (vanaf 2014-10-04)
De bepalingen van dit besluit zijn van toepassing op de centrale stooktoestellen die in hoofdzaak gebruikt worden voor het verwarmen van gebouwen en optioneel voor het aanmaken van warm verbruikswater.
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-1768a981f56d7b4162ca6d6d (context by lk-2183b719-5e3f-4007-911a-286df4e5f530, lk-32225c9f-2db2-48a1-b677-5d8d2dccafc0, lk-39a4cde7-67dc-461c-bccf-da8a4c2634bb, lk-5cb88eea-8dd3-48f9-8dd3-60d8f2af6275)

```text
§4. Bij een centraal stooktoestel, gevoed met vaste brandstof, bestaat de onderhoudsbeurt, vermeld in artikel 8, 4°, uit:
1° het controleren van de algemene staat van het centrale stooktoestel, met inbegrip van het controleren van de verluchting in het lokaal waarin het centrale stooktoestel staat, en van de aanvoer van de verbrandingslucht.
2° het reinigen en het controleren van het rookgasafvoerkanaal: het mechanisch vegen van het rookgasafvoerkanaal en van het verbindingsstuk tussen het rookgasafvoerkanaal en het centrale stooktoestel, het nakijken van de algemene staat van het rookgasafvoerkanaal, en van het verbindingsstuk tussen het rookgasafvoerkanaal en het centrale stooktoestel en het controleren van de goede werking van het rookgasafvoerkanaal (onder meer de druk);
3° het reinigen van de inwendige delen van het centrale stooktoestel: het reinigen van de warmtewisselaar en alle andere inwendige delen die in contact komen met de rookgassen of de brandstof.
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-ac4d97d15bd035a72b5d970f (cited by lk-2183b719-5e3f-4007-911a-286df4e5f530, lk-32225c9f-2db2-48a1-b677-5d8d2dccafc0, lk-39a4cde7-67dc-461c-bccf-da8a4c2634bb, lk-5cb88eea-8dd3-48f9-8dd3-60d8f2af6275)

```text
§ 5. De persoon die belast is met het uitvoeren van het onderhoud van een centraal stooktoestel beschikt over een erkenning als :
1° technicus gasvormige brandstof als het centrale stooktoestel gevoed wordt met gasvormige brandstof;
2° technicus vloeibare brandstof als het centrale stooktoestel gevoed wordt met vloeibare brandstof.
Een schoorsteenveger mag het rookgasafvoerkanaal alleen reinigen en controleren. Als de technicus het rookgasafvoerkanaal niet zelf reinigt en controleert, vat hij het onderhoud pas aan nadat hem het reinigingsattest is voorgelegd.
BIJLAGE I (vanaf 2019-10-01)
Controleproeven omtrent de goede staat van werking : Meetvoorschriften - Meetapparatuur
HOOFDSTUK I. - Meetvoorschriften
1 Inleiding
De controleproeven omtrent de goede staat van werking van centrale stooktoestellen, gevoed met vloeibare brandstof, en van centrale stooktoestellen, gevoed met gasvormige brandstof, worden uitgevoerd:
1° tijdens elke periodieke onderhoudsbeurt;
2° na elke interventie aan het verbrandingsgedeelte van het centrale stooktoestel;
3° vóór de ingebruikname van een nieuw centraal stooktoestel, als onderdeel van de keuring.
Daar waar dit besluit het toelaat, kan voor sommige bestaande, centrale stooktoestellen, gevoed met gasvormige brandstof, het uitvoeren van de controleproeven omtrent de goede staat van werking wegvallen.
Deze controleproeven omvatten minstens het volgende :
1° Voor centrale stooktoestellen, gevoed met vloeibare brandstof :
a) de bepaling van de rookindex van de rookgassen;
b) de bepaling van het gehalte aan zuurstof (O2) in de rookgassen;
c) de bepaling van het gehalte aan koolstofdioxide (CO2) in de rookgassen (het gehalte aan CO2 mag ook berekend worden vanaf de brandstofkarakteristieken en het O2-gehalte);
d) de bepaling van het gehalte aan koolstofmonoxide (CO) in de rookgassen;
e) de bepaling van de temperatuur van de rookgassen.
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-0fecdf90e5ea11102de39a6b (cited by lk-2183b719-5e3f-4007-911a-286df4e5f530, lk-32225c9f-2db2-48a1-b677-5d8d2dccafc0, lk-39a4cde7-67dc-461c-bccf-da8a4c2634bb, lk-5cb88eea-8dd3-48f9-8dd3-60d8f2af6275)

```text
2° Voor centrale stooktoestellen, gevoed met gasvormige brandstof :
a) de bepaling van het gehalte aan zuurstof (O2) in de rookgassen;
b) de bepaling van het gehalte aan koolstofdioxide (CO2) in de rookgassen (het gehalte aan CO2 mag ook berekend worden vanaf de brandstofkarakteristieken en het bepaalde O2-gehalte);
c) de bepaling van het gehalte aan koolstofmonoxide (CO) in de rookgassen;
d) de meting van de temperatuur van de rookgassen.
Verder worden alle variabelen bepaald die noodzakelijk zijn voor het volledig en correct invullen van het reinigingsattest en het verbrandingsattest (o.a. de druk in het rookgasafvoerkanaal, het rookgasrendement, de omgevingstemperatuur, de druk in de vuurhaard, de olie- of gasdruk of het oliedebiet,...) en het beoordelen van de goede en veilige staat van werking en de algemene staat.
2 Uitvoering van de metingen
2.1 Algemeenheden
De metingen worden uitgevoerd met apparatuur die voldoet aan de technische vereisten van hoofdstuk II van deze bijlage.
De sonde voor het meten en het trekken van het rookgasmonster wordt in de kernstroom gebracht via de door de fabrikant van het stooktoestel daarvoor bestemde meetpunten. Als deze meetpunten niet aanwezig zijn, wordt een meetopening aangebracht volgens de code van goede praktijk.
Bij stooktoestellen aangesloten als type C (gesloten stooktoestellen) moet een meetpunt aanwezig zijn op de aansluiting van de verbrandingsgassen en op de aansluiting van de verbrandingslucht. Indien de verbrandingsluchttoevoer en verbrandingsgasafvoer via een concentrische buis gebeurt, moet hierbij een meetelement met twee meetpunten aanwezig zijn. Een meetpunt zal dienen om de rookgassen (verbrandingsproducten) te meten, het andere om de temperatuur van de verbrandingslucht te meten. Dit houdt in dat de meetapparatuur twee temperatuurvoelers moet kunnen ontvangen om het juiste verbrandingsrendement te kunnen bepalen.
Bij het trekken van het rookgasmonster en tijdens de verbrandingscontroleproeven worden alle maatregelen genomen om het aanzuigen van parasitaire lucht, die de meetresultaten kan beïnvloeden, te voorkomen.
Er worden minstens twee meetreeksen uitgevoerd : een initiële meetreeks en een eindmeetreeks.
1° Initiële meetreeks : Bij aankomst stelt de erkende technicus het stooktoestel in werking, en meet de verschillende parameters nog voor enige onderhouds- of vervangingsactiviteit heeft plaatsgevonden. De meet- en rekenresultaten worden op het verbrandingsattest genoteerd in de kolom 'Proef I : Initiële meting'.
2° Eindmeetreeks : Afhankelijk van de brander worden op het einde van de onderhoudsbeurt, na de reinigingsbeurt en de verbrandingscontrole, een of meerdere meetreeksen uitgevoerd :
a) voor "ketels met een nominaal vermogen lager dan 1 MW en" "alles of niets"-branders : een meetreeks tijdens de periode van continue werking van de brander;
b) voor "alles of weinig"-branders (ketels met een nominaal vermogen vanaf 1 MW): een meetreeks bij maximaal gebruiksvermogen en een meetreeks bij minimaal gebruiksvermogen;
c) voor branders met een door de gebruiker regelbaar gebruiksvermogen (ketels met een nominaal vermogen vanaf 1 MW): een meetreeks bij maximaal gebruiksvermogen, een meetreeks bij minimaal gebruiksvermogen, en drie meetreeksen bij tussenliggend gebruiksvermogen, respectievelijk op 75%, 50% en 25% van het regelbereik.
Deze meetreeksen gebeuren in normale bedrijfsomstandigheden, dit wil zeggen bij normale bedrijfstemperatuur, in afgesloten stooklokaal, en, indien van toepassing, met de branderkap of beschermkap geplaatst.
Tussen de initiële meetreeks en de eindmeetreeks staat het de technicus vrij zo veel metingen uit te voeren als hij nodig en nuttig acht om het centrale stooktoestel in goede staat van werking te kunnen brengen.
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-24437e1e456317a01ab919d1 (cited by lk-2183b719-5e3f-4007-911a-286df4e5f530, lk-2c2378f8-00f6-4637-89a5-c1a8f64fde06, lk-32225c9f-2db2-48a1-b677-5d8d2dccafc0)

```text
§5. Een behoorlijk ingevuld reinigingsattest, verbrandingsattest of keuringsrapport bevat minstens de gegevens, gevraagd in het toepasselijke model uit bijlage III in duidelijk leesbare alfanumerieke tekens. Een rapport of attest is enkel geldig indien het behoorlijk werd ingevuld.
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-0f5ca7d2af33a96900233515 (cited by lk-2183b719-5e3f-4007-911a-286df4e5f530, lk-2c2378f8-00f6-4637-89a5-c1a8f64fde06, lk-32225c9f-2db2-48a1-b677-5d8d2dccafc0)

```text
§6. De persoon die het keuringsrapport, reinigings- of verbrandingsattest opstelt en overhandigt aan de eigenaar of gebruiker van een centraal stooktoestel op gasvormige of vloeibare brandstof, moet op het moment van de uitreikingen daarvan over een erkenning als vermeld in hoofdstuk IV beschikken.
Een schoorsteenveger mag alleen een reinigingsattest opstellen voor het gedeelte reinigen en controleren van het rookgasafvoerkanaal.
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-216254c2b17d185f574fd3a6 (context by lk-2183b719-5e3f-4007-911a-286df4e5f530, lk-32225c9f-2db2-48a1-b677-5d8d2dccafc0)

```text
§ 5. Bij de plaatsing of de vervanging van een stooktoestel moet het ventilatiesysteem in het lokaal waar dit stooktoestel geplaatst wordt, voldoen aan de van toepassing zijnde normen NBN B 61-001, NBN B 61-002, NBN D 51-003, NBN D 51-004 en NBN D 51-006.
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-910ae0620e37d8bb5f03dc27 (cited by lk-2183b719-5e3f-4007-911a-286df4e5f530, lk-32225c9f-2db2-48a1-b677-5d8d2dccafc0)

```text
ART. 13. (vanaf 2019-10-01)
Uitvoeren onderhoudsbeurt
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-e7c3b8ad68492e012d6b0283 (context by lk-2183b719-5e3f-4007-911a-286df4e5f530, lk-32225c9f-2db2-48a1-b677-5d8d2dccafc0)

```text
§ 1. De erkende technicus voert de onderhoudsbeurt van een centraal stooktoestel uit volgens de regels van goed vakmanschap. Hij houdt rekening met de onderhoudsinstructies van de fabrikant van het stooktoestel.
De controleproeven omtrent de goede staat van werking, opgenomen in hoofdstuk I van bijlage I bij dit besluit, voert hij uit volgens de instructies van de fabrikant, met apparatuur die minstens voldoet aan de technische specificaties, opgenomen in hoofdstuk II van bijlage I bij dit besluit. Hij houdt daarbij rekening met de voorschriften van hoofdstuk I van bijlage I bij dit besluit.
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-ad58c1b1539a112debaa0b2f (context by lk-2183b719-5e3f-4007-911a-286df4e5f530, lk-2c2378f8-00f6-4637-89a5-c1a8f64fde06, lk-32225c9f-2db2-48a1-b677-5d8d2dccafc0)

```text
ART. 14. (vanaf 2024-07-01)
...
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-cd6a71735b1c71e642d60cd3 (cited by lk-2183b719-5e3f-4007-911a-286df4e5f530, lk-2c2378f8-00f6-4637-89a5-c1a8f64fde06, lk-32225c9f-2db2-48a1-b677-5d8d2dccafc0)

```text
ART. 15. (vanaf 2024-07-01)
Afgeven en ter beschikking houden van attesten en rapporten
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-9e4b80101451184c3d1708af (cited by lk-2183b719-5e3f-4007-911a-286df4e5f530, lk-2c2378f8-00f6-4637-89a5-c1a8f64fde06, lk-32225c9f-2db2-48a1-b677-5d8d2dccafc0)

```text
§1. De persoon die de keuring van een nieuw centraal stooktoestel, bedoeld in artikel 7, uitvoert, overhandigt aan de eigenaar een behoorlijk ingevuld keuringsrapport en een verbrandingsattest. Een duplicaat ervan houdt hij gedurende minstens één jaar ter beschikking van de toezichthouder.
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-d5a022ca93d454d31e0ef82d (cited by lk-2c2378f8-00f6-4637-89a5-c1a8f64fde06)

```text
§2. De persoon die de gedeeltelijke of de volledige onderhoudsbeurt van artikel 8, 4°, heeft uitgevoerd overhandigt aan de gebruiker van het centrale stooktoestel het behoorlijk ingevulde reinigingsattest en/of het behoorlijk ingevulde verbrandingsattest. Een duplicaat ervan houdt hij gedurende minstens één jaar ter beschikking van de toezichthouder.
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-5acedb64a5058babe22b88ee (context by lk-2c2378f8-00f6-4637-89a5-c1a8f64fde06)

```text
§3. ...
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-4db5ba1e0c0dba5fe9fc1e62 (context by lk-2c2378f8-00f6-4637-89a5-c1a8f64fde06)

```text
§4. ....
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-5b1ebba03d7c0f35c00e493f (context by lk-2c2378f8-00f6-4637-89a5-c1a8f64fde06)

```text
3 Vloeibare brandstof : conversie van het CO-gehalte in de rookgassen De emissiegrenswaarde voor het CO-gehalte in de rookgassen (zie artikel 4) is bepaald in massa per kilowatt-uur (mg/kWh) uitgaande van een zuurstofgehalte in de rookgassen van 0 volumepercent. Om het gemeten CO-gehalte in de rookgassen te kunnen vergelijken met de emissiegrenswaarde moet het eerst van het gemeten zuurstofpercentage in de rookgassen teruggebracht worden naar het referentiezuurstofpercentage van 0 %, en dan geconverteerd worden naar de eenheid mg/kWh.
3.1 Omrekening van het gemeten gehalte bij de gemeten zuurstofovermaat naar het gehalte bij de referentiezuurstofovermaat
W (g %O2) = [(21-g) / (21 - Y)] * M
met | W = gewenste emissiewaarde bij gewenste zuurstofovermaat g M = gemeten emissiewaarde bij de gemeten zuurstofovermaat y Y = gemeten zuurstofovermaat g = gewenste zuurstofovermaat
3.2 Conversie naar een andere eenheid bij de referentiezuurstofovermaat van 0 %
| O2 = 0 % | CO
| | 1 ppm = 1 mg/m3 | 1,101 mg/kWh 0,889 mg/kWh
4 Berekening van het verbrandingsrendement Het verbrandingsrendement (η Hi) wordt berekend met de volgende formule: η Hi = 100 - [(tg -ta) * (A2/(21 - %O2) + B)]
met | %O2 = zuurstofpercentage gemeten in de verbrandingsgassen (volumeprocent) tg = temperatuur van de verbrandingsgassen ta = temperatuur van de verbrandingslucht (omgevingstemperatuur) A2 en B = parameters afhankelijk van de brandstof:
brandstof | A2 | B
aardgas | 0,65 | 0,009
propaan | 0,63 | 0,008
stookolie | 0,68 | 0,007
5 Gasvormige brandstof : conversie van het gemeten CO-gehalte in de rookgassen De emissiegrenswaarde voor het CO-gehalte in de rookgassen (zie artikel 5) is bepaald in massa per kilowatt-uur (mg/kWh) uitgaande van een zuurstofgehalte in de rookgassen van 0 volumepercent. Om het gemeten CO-gehalte in de rookgassen te kunnen vergelijken met de emissiegrenswaarde moet het eerst van het gemeten zuurstofpercentage in de rookgassen teruggebracht worden naar het referentiezuurstofpercentage van 0 %, en dan geconverteerd worden naar de eenheid mg/kWh.
5.1 Omrekening van het gemeten gehalte bij de gemeten zuurstofovermaat naar het gehalte bij de referentiezuurstofovermaat
W (g% O2) = [ (21 - g) / (21 - y) *M
met | W = gewenste emissiewaarde bij gewenste zuurstofovermaat g M = gemeten emissiewaarde bij de gemeten zuurstofovermaat y y = gemeten zuurstofovermaat g = gewenste zuurstofovermaat
5.2 Conversie naar een andere eenheid bij de referentiezuurstofovermaat van 0 %
O2 = 0% | CO | Aardgas (G20) | Aardgas (G25) | LPG (G30)
1 ppm = 1 mg/m3 | 1,074 mg/kWh 0,859 mg/kWh | 1,095 mg/kWh 0,875 mg/kWh | 1,091 mg/kWh 0,872 mg/kWh
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-7f5340122ad94406b7018ebc (cited by lk-2c2378f8-00f6-4637-89a5-c1a8f64fde06)

```text
Art. (vanaf 2019-10-01)
Modellen van attesten en rapporten
I. Model van het reiningingsattest
Reinigingsattest
II. Model van het verbrandingsattest
Verbrandingsattest
III. Model van het keuringsrapport
Keuringsrapport
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-9bc491fdfcd3750e8e8d9e04 (context by lk-39a4cde7-67dc-461c-bccf-da8a4c2634bb)

```text
§2. Als na de onderhoudsbeurt uit het reinigings- en/of verbrandingsattest blijkt dat het centrale stooktoestel niet in goede en veilige staat van werking verkeert, of dat herstellingen aan het rookgasafvoerkanaal, het stooklokaal of het centrale stooktoestel noodzakelijk zijn, dan hebben de gebruiker en de eigenaar de plicht om het rookgasafvoerkanaal, het stooklokaal of het centrale stooktoestel binnen de drie maanden na de datum van het reinigings- en/of verbrandingsattest in orde te brengen en om hiervan het bewijs te leveren. Dit bewijs bestaat uit een nieuw attest waaruit minstens blijkt dat deze tekortkoming verholpen werd en dat de meetresultaten van een nieuwe verbrandingscontrole bevat.
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-d0da2218c25d2ce23163c9be (cited by lk-39a4cde7-67dc-461c-bccf-da8a4c2634bb)

```text
ART. 32. (vanaf 2014-10-04)
Eerste onderhoud en verder periodiek onderhoud van een bestaand centraal stooktoestel, gevoed met gasvormige brandstof
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-fabc6133cefcb4c3c487864e (context by lk-39a4cde7-67dc-461c-bccf-da8a4c2634bb)

```text
§ 1. ...
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-c7b79eb9c3017a58b79a22d4 (cited by lk-39a4cde7-67dc-461c-bccf-da8a4c2634bb)

```text
§ 2. Als het uitvoeren van de controleproeven omtrent de goede staat van werking op een centraal stooktoestel, dat vóór 1 juni 2007 voor het eerst in gebruik genomen werd, gevoed met gasvormige brandstof, niet mogelijk is, wegens afwezigheid van de vereiste meetopening en de technische onmogelijkheid tot het aanbrengen van een meetopening, inzonderheid bij een stooktoestel aangesloten als type C, dan motiveert de technicus dit omstandig. In dit geval vervallen de controleproeven omtrent de goede staat van werking.
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-369d5282cb3bdaa8f610fddf (context by lk-39a4cde7-67dc-461c-bccf-da8a4c2634bb)

```text
ART. 33. (vanaf 2014-10-04)
...
```

### flemish-energy-decree-2010 p-836e4cdf30c5caa455bb4429 (context by lk-3d1b3388-ac2a-4ab0-ba14-949b44cb7241)

```text
§4. In afwijking van paragraaf 1 wordt aan de elektriciteitsdistributienetbeheerder een vergoeding toegekend ten laste van de uitgavenbegroting van de Vlaamse Gemeenschap, of ten laste van de middelen die in het Energiefonds beschikbaar zijn om de verplichtingen, vermeld in artikel 6.4.1/6/1, van dit besluit, uit te voeren voor de premies voor de werken, vermeld in boek 5, deel 5, titel 3, hoofdstuk 1, van het Besluit Vlaamse Codex Wonen van 2021, met uitzondering van de vergoedingen, vermeld in artikel 5.192 van het voormelde besluit, en met uitzondering van de kosten waarvoor andere vergoedingen van de Vlaamse overheid voor diezelfde actieverplichtingen zijn ontvangen. De minister bepaalt jaarlijks het bedrag van de voormelde vergoeding.
De vergoeding, vermeld in het eerste lid, kan per elektriciteitsdistributienetbeheerder niet hoger zijn dan de premiebedragen die in het lopende kalenderjaar zijn uitbetaald, verminderd met de kosten waarvoor andere vergoedingen van de Vlaamse overheid voor diezelfde actieverplichtingen zijn ontvangen. De effectieve vergoeding per elektriciteitsdistributienetbeheerder wordt pro rata verdeeld op basis van het bedrag dat is uitbetaald in het verband met de verplichtingen, vermeld in het eerste lid, voor het lopende kalenderjaar.
```

### flemish-energy-decree-2010 p-d2505459edb5af57390eb267 (cited by lk-3d1b3388-ac2a-4ab0-ba14-949b44cb7241)

```text
§5. Alleen effectief toegekende en gerapporteerde premies komen in aanmerking voor de vergoedingen waarvoor de elektriciteitsdistributienetbeheerder een schuldvordering indient.
De elektriciteitsdistributienetbeheerder dient conform artikel 6.4.15, periodiek een functionele en financiële verantwoording in voor de activiteit waarvoor de vergoedingen worden toegekend. Er hoeven geen andere verantwoordings- of bewijsstukken te worden ingediend.
```

### flemish-energy-decree-2010 p-23fdbe1732ce294369a3aab8 (context by lk-3d1b3388-ac2a-4ab0-ba14-949b44cb7241)

```text
§6. Met behoud van de toepassing van paragraaf 1 tot en met 5 kan de minister, binnen de beschikbare middelen op de uitgavenbegroting van de Vlaamse Gemeenschap of in het Energiefonds, voorschotten geven voor een of meer van de vergoedingen, vermeld in dit artikel.
Elk voorschot wordt uitbetaald per elektriciteitsdistributienetbeheerder pro rata het totaalbedrag dat is uitbetaald door de elektriciteitsdistributienetbeheerders in het kader van de verplichtingen, vermeld in paragraaf 1, eerste lid, met uitzondering van de kosten waarvoor andere vergoedingen van de Vlaamse overheid voor diezelfde actieverplichtingen zijn ontvangen, in het lopend kalenderjaar.
De uitbetaalde voorschotten worden in mindering gebracht van de kosten die voor de vergoedingen, vermeld in dit artikel, in aanmerking komen. Als voor een elektriciteitsdistributienetbeheerder het bedrag van de voorschotten die in een bepaalde periode worden uitbetaald, groter is dan het bedrag van de kosten die voor de vergoedingen, vermeld in dit artikel, in aanmerking komen, wordt het resterende bedrag als voorschot gehanteerd voor de kosten in de volgende periode, waar ze in mindering worden gebracht van de kosten die voor die volgende periode in aanmerking komen.
```

### flemish-energy-decree-2010 p-609e4169c01eeba81c9fb795 (context by lk-577e1d42-8386-4f6b-a1f4-876bc3d4e5f6)

```text
§ 2. De kosten voor het thermische of warmwaterverbruik bij appartementengebouwen en multifunctionele gebouwen met een centrale bron voor verwarming, koeling of warmwatervoorziening die verschillende verbruikers binnen één gebouw bedient of met levering vanuit een warmte- of koudenet of een centrale bron die verschillende gebouwen bedient, worden onderverdeeld in energiekosten, onderhoudskosten, kosten voor hulpverbruik gerelateerd aan de geleverde verwarming, koeling of warmwatervoorziening en overige vaste kosten:
1° Onder energiekosten worden de kosten voor de afname van thermische energie uit een warmte- of koudenet of een centrale bron die verschillende gebouwen bedient, de brandstofkosten voor een centrale bron voor verwarming, koeling of warmwatervoorziening die verschillende verbruikers binnen één gebouw bedient of de kosten voor elektriciteit voor een centrale bron voor verwarming, koeling of warmwatervoorziening die elektriciteit verbruikt en waarbij water of koelmiddel gebruikt wordt voor het transporteren van de thermische energie naar de individuele eenheden in appartementengebouwen en multifunctionele gebouwen, verstaan. Deze energiekosten worden onderverdeeld in een deel voor verwarming, een deel voor koeling en een deel voor warmwatervoorziening, voor zover van toepassing.
2° Onder onderhoudskosten worden de kosten voor het onderhouden en keuren van de benodigde installaties verstaan, voor zover deze enkel bedoeld zijn voor de verwarming, koeling of warm watervoorziening in het appartementengebouw of multifunctioneel gebouw waarvoor de kosten verdeeld worden.
3° Onder kosten voor hulpverbruik worden kosten verstaan voor het energieverbruik dat nodig is voor de werking van de centrale bron voor verwarming, koeling of warmwatervoorziening die verschillende verbruikers bedient, of de warmtewisselaar of het leveringspunt in geval thermische energie geleverd wordt door een warmte- of koudenet of een centrale bron die verschillende gebouwen bedient, maar dat niet in hoofdzaak bijdraagt tot de geleverde energiedienst. Het energieverbruik nodig voor het transporteren van de thermische energie van de centrale bron voor verwarming en koeling of van de warmtewisselaar of het leveringspunt naar de individuele eenheden in appartementengebouwen en multifunctionele gebouwen wordt ook beschouwd als hulpverbruik.
4° Onder overige vaste kosten worden alle andere kosten, die niet onder de energiekosten, de onderhoudskosten of de kosten voor hulpverbruik gerekend kunnen worden, verstaan, maar die wel noodzakelijk zijn voor de verwarming, koeling of warmwatervoorziening en die betrekking hebben op het gebouw waarvoor de kosten verdeeld worden.
```

### flemish-energy-decree-2010 p-577e1d4283865f6b31f4876b (cited by lk-577e1d42-8386-4f6b-a1f4-876bc3d4e5f6)

```text
§ 3. Indien verwarming, koeling en/of warmwatervoorziening door dezelfde installatie worden verzorgd, moeten de energiekosten voor die installatie worden verdeeld in energiekosten voor verwarming, energiekosten voor koeling en energiekosten voor warmwatervoorziening. Afhankelijk van de beschikbare meetapparaten moet deze verdeling gebeuren op één van volgende manieren:
1° Indien er afzonderlijke verbruiksmeters geplaatst zijn ter hoogte van deze gemeenschappelijke installatie, die toelaten de geleverde hoeveelheid thermische energie per voorziening te kennen, namelijk voor verwarming, koeling en/of warmwatervoorziening, worden de energiekosten per voorziening verdeeld in verhouding met deze geleverde hoeveelheden thermische energie.
2° Indien er geen afzonderlijke verbruiksmeters geplaatst zijn ter hoogte van de gemeenschappelijke installatie, maar er wel individuele verbruiksmeters van het integrale type voor alle geleverde voorzieningen geïnstalleerd zijn, dan worden de energiekosten per voorziening verdeeld in verhouding tot de som van de individuele energiemetingen per voorziening, namelijk verwarming, koeling en/of warm water.
3° Indien er geen afzonderlijke verbruiksmeters geplaatst zijn ter hoogte van de gemeenschappelijke installatie, en er geen individuele verbruiksmeters van het integrale type voor alle geleverde voorzieningen beschikbaar zijn, dan moet er op een andere, voor de eindgebruikers van thermische energie transparante manier een schatting gemaakt worden van de verdeling van de energiekosten over de verschillende voorzieningen, namelijk verwarming, koeling en/of warm water. Waar mogelijk wordt wel gebruik gemaakt van de som van eventuele individuele verbruiksmeters van het integrale type, of een inschatting van de benodigde thermische energie voor warmwatervoorziening op basis van het geleverde volume aan warm water en de temperatuur van het water. De minister kan bijkomende voorwaarden bepalen voor de schatting van de verdeling van de energiekosten over de verschillende voorzieningen.
```

### flemish-energy-decree-2010 p-a102b19557759d714702e491 (context by lk-577e1d42-8386-4f6b-a1f4-876bc3d4e5f6)

```text
§ 4. De energiekosten voor verwarming of koeling worden opgedeeld in een deel variabele kost, en een deel vaste kost. Het deel van de energiekosten dat als variabele kost beschouwd wordt, is minstens 40% van deze kosten en ten hoogste 90%. Het overige deel is de vaste kost.
Het gedeelte dat als variabele kost beschouwd wordt, wordt verdeeld over de eindgebruikers van thermische energie in verhouding tot het verbruik, dat door de individuele verbruiksmeters voor het warmte- of koelingsverbruik, zoals bedoeld in artikel 1.1.1, § 2, 48/1°, gemeten wordt.
Het gedeelte dat als vaste kost beschouwd wordt, wordt verdeeld over de eindgebruikers van thermische energie zoals bepaald in het Burgerlijk Wetboek wat betreft mede-eigendom, of indien van toepassing zoals bepaald in de basisakte van de mede-eigendom, namelijk het aandeel in de mede-eigendom.
Indien er geen individuele verbruiksmeters voor verwarming zijn geïnstalleerd, wordt het gedeelte van de energiekosten voor verwarming dat als variabele kost beschouwd wordt, verdeeld volgens de aangegeven waarden op de warmtekostenverdelers. De eindgebruiker draagt bij in het variabele deel van de energiekosten in verhouding tot de som van de afgelezen waarden van de warmtekostenverdelers in zijn eigendom, rekening houdend met het afgiftevermogen van iedere radiator, in vergelijking met de som van de metingen van alle warmtekostenverdelers in het gebouw. Het afgiftevermogen van de radiator kan in rekening gebracht worden door een aangepaste schaal per warmtekostenverdeler, of via een evenredigheidsfactor in functie van het afgiftevermogen van de radiator.
Indien er geen individuele verbruiksmeters voor koeling zijn geïnstalleerd, worden de energiekosten voor koeling volledig beschouwd als een vaste kost.
```

### flemish-energy-decree-2010 p-a2e303788f2ecbb89c7511e8 (context by lk-577e1d42-8386-4f6b-a1f4-876bc3d4e5f6)

```text
§ 3. De minister kan nadere regels voor de verificatie van de nauwkeurigheid van verbruiksmeters en warmtekostenverdelers vastleggen. De minister kan bijkomende regels vaststellen voor de minimumvereisten waaraan een op afstand uitleesbare verbruiksmeter of warmtekostenverdeler moet voldoen.
```

### flemish-energy-decree-2010 p-c6644f6b45226971b393eb41 (cited by lk-577e1d42-8386-4f6b-a1f4-876bc3d4e5f6)

```text
§ 1. De verdeling van de kosten van het thermische of warmwaterverbruik bij appartementengebouwen en multifunctionele gebouwen met een centrale bron voor verwarming, koeling of warmwatervoorziening die verschillende verbruikers binnen één gebouw bedient of met levering vanuit een warmte- of koudenet of een centrale bron die verschillende gebouwen bedient, gebeurt op basis van de in dit artikel bepaalde wijze.
```

### flemish-energy-decree-2010 p-0dc85c96ccc8a6c72a19d08c (context by lk-577e1d42-8386-4f6b-a1f4-876bc3d4e5f6)

```text
De warmte- of koudenetbeheerder meldt binnen dertig dagen na de indienstneming of uitbreiding van een warmte- of koudenet, de volgende gegevens aan de Vlaamse Nutsregulator:
1° de identiteit en het adres van de warmte- of koudenetbeheerder;
2° de locatie of ligging van het warmte- of koudenet dat de warmte- of koudenetbeheerder beheert;
3° wijzigingen van of uitbreidingen aan het warmte- of koudenet dat de warmte- of koudenetbeheerder beheert;
4° de identiteit en het adres van de warmte- of koudeleveranciers die thermische energie leveren vanuit het warmte- of koudenet dat de warmte- of koudenetbeheerder beheert.
De minister kan de lijst van te melden gegevens, vermeld in het eerste lid, verder specificeren en aanvullen.
```

### flemish-energy-decree-2010 p-020248adadf2388664566010 (cited by lk-577e1d42-8386-4f6b-a1f4-876bc3d4e5f6)

```text
Voor de toepassing van dit artikel wordt een beheerder van een centrale bron, die een natuurlijke of rechtspersoon kan zijn, en die warmte, koude of warm water binnen een appartementengebouw of multifunctioneel gebouw verder verdeelt bij verschillende eindgebruikers van thermische energie, beschouwd als een warmte- of koudeleverancier, vermeld in artikel 1.1.3, 133° /1 van het Energiedecreet van 8 mei 2009.
Elke warmte- of koudeleverancier:
1° bezorgt aan alle eindgebruikers van thermische energie, op basis van het werkelijke verbruik of de totale warmtekosten en meetgegevens van de warmtekostenverdelers minstens jaarlijks een totale afrekeningsfactuur voor de verkoop en het vervoer van thermische energie, op voorwaarde dat de warmte- of koudeleverancier over de nodige meetgegevens beschikt;
1/1° bezorgt aan alle eindgebruikers van thermische energie, minstens jaarlijks een factuur indien deze niet gebaseerd is op het werkelijke verbruik of op meetgegevens van warmtekostenverdelers. De factuur bevat duidelijke en begrijpbare uitleg over de wijze waarop het in de factuur genoemde bedrag is berekend;
2° stuurt aan alle eindgebruikers van thermische energie in een warmte- of koudenet duidelijke en begrijpbare facturen, en herinneringsbrieven en ingebrekestellingen, als vermeld in artikel 5/1.2.3 en artikel 5/1.2.4;
3° biedt de afnemers van thermische energie flexibele betalingsmogelijkheden, waaronder voor huishoudelijke afnemers van thermische energie in ieder geval:
a) betalingen per maand of per kwartaal;
b) betalingen via overschrijving en domiciliëring;
4/1° zorgt ervoor dat de afnemers van thermische energie kunnen kiezen voor elektronische factureringsinformatie en facturering;
4/2° stuurt, voor zover er gegevens over de energiefacturering en het verbruiksverleden van de afnemer van thermische energie beschikbaar zijn, op verzoek van de afnemer van thermische energie die gegevens door naar een door hem aangewezen aanbieder van energiediensten van thermische energie;
5° biedt alle eindgebruikers van thermische energie de mogelijkheid om telefonisch of via een ander communicatiemiddel uitleg te vragen over de factuur;
6° geeft alle eindgebruikers van thermische energie in een warmte- of koudenet de mogelijkheid om inlichtingen te vragen en klachten in te dienen over de levering en facturatie van thermische energie en die te registreren en daarover te rapporteren aan de Vlaamse Nutsregulator conform de methode, bepaald door de Vlaamse Nutsregulator, in het kader van de uitvoering van zijn opdracht, vermeld in artikel 9, 1°, k), van het decreet van 19 april 2024 houdende de operationalisering van een Vlaamse Nutsregulator;
7° bezorgt aan alle afnemers van thermische energie in een warmte- of koudenet een leveringscontract waarin minstens de volgende gegevens zijn opgenomen:
a) de identiteit en het adres van de warmte- of koudeleverancier en de warmte- of koudenetbeheerder;
b) de geleverde diensten en de bijbehorende prijs;
c) de duur van het contract;
d) voor afnemers van thermische energie, de voorwaarden voor de verlenging en de beëindiging van het contract;
e) voor afnemers van thermische energie, het bestaan van het recht op opzegging;
f) de methode om een klacht in te dienen bij de warmte- of koudeleverancier,;
g) de methode om procedures voor de beslechting van geschillen met de warmte- of koudeleverancier in te leiden;
```

### flemish-energy-decree-2010 p-624b68c3e54b32e74c07441f (context by lk-577e1d42-8386-4f6b-a1f4-876bc3d4e5f6)

```text
h) alle vergoedingen en terugbetalingsregelingen die gelden als de contractuele kwaliteitsniveaus van de diensten niet worden gehaald, met inbegrip van onnauwkeurige en te late facturering;
8° voorziet in een telefoonnummer dat tijdens de kantooruren bereikbaar is voor eindgebruikers van thermische energie, en in een e-mailadres;
9° zorgt ervoor dat hetzij minstens tweemaal per jaar, hetzij wanneer de afnemer van thermische energie gekozen heeft voor elektronische facturering en op zijn vraag minstens elk kwartaal, betrouwbare en nauwkeurige informatie over de facturering of het verbruik kosteloos aan de eindgebruikers van thermische energie wordt verstrekt op basis van het werkelijke verbruik of de meetgegevens van warmtekostenverdelers van alle eindgebruikers van thermische energie.
Vanaf 1 januari 2022 moet deze informatie minstens maandelijks kosteloos worden verstrekt aan de eindgebruikers van thermische energie wanneer op afstand uitleesbare meters of warmtekostenverdelers zijn geïnstalleerd. De informatie wordt op een overzichtelijke en gemakkelijk begrijpbare manier beschikbaar gesteld via een voor de eindgebruiker van thermische energie gepast communicatiekanaal. De warmte- of koudeleverancier vermeldt de mogelijkheid op zijn website.
10° brengt bij het versturen en wijzigen van overeenkomsten, en in de facturen die eindgebruikers van thermische energie ontvangen, of op websites voor individuele klanten zijn eindgebruikers van thermische energie op een duidelijke en begrijpelijke manier op de hoogte van de contactinformatie van onafhankelijke consumentenadviescentra, de Vlaamse Nutsregulator en het VEKA, met inbegrip van hun internetadressen, waar de klanten advies over de beschikbare energie-efficiëntiemaatregelen, benchmarkprofielen van hun energieverbruik en technische details van energieverbruikende apparaten kunnen krijgen om het verbruik van die apparaten te helpen verminderen;
11° zorgt ervoor dat eindgebruikers van thermische energie in of bij elke factuur die is gebaseerd op het werkelijk verbruik of de meetgegevens van de warmtekostenverdelers de huidige actuele prijzen en het werkelijke verbruik van energie of de totale warmtekosten en meetgegevens van de warmtekostenverdelers weergeeft, samen met informatie over de gebruikte brandstofmix en de bijhorende jaarlijkse uitstoot van broeikasgassen, een beschrijving van de verschillende belastingen, heffingen en tarieven, vergelijkingen van het huidige energieverbruik van de eindgebruikers van thermische energie met hun verbruik over dezelfde periode van het voorgaande jaar, in grafiekvorm met een klimaatcorrectie voor verwarming en koeling, en vergelijkingen met benchmarkprofielen van dezelfde verbruikerscategorie;
12° stelt in of bij de factuur informatie ter beschikking aan alle eindgebruikers van thermische energie over relevante klachtenprocedures, ombudsdiensten of alternatieve geschillenbeslechtingsmechanismen.
Aan de verplichting, vermeld in het tweede lid, 9°, kan, behalve in het geval van verbruik vastgesteld via individuele bemetering op basis van warmtekostenverdelers, worden voldaan met een systeem van zelf uitlezen door de afnemer van thermische energie of de eindgebruiker van thermische energie, die de uitgelezen metergegevens meedeelt aan de warmte- of koudeleverancier. Alleen indien de afnemer van thermische energie of de eindgebruiker van thermische energie voor een bepaalde factureringsperiode geen metergegevens heeft verstrekt, wordt de facturering gebaseerd op het geschatte verbruik of op een vast tarief.
De beheerder van een centrale bron kan de in het tweede lid bedoelde verplichtingen ook delegeren aan een derde partij. In geval van uitbesteding aan een derde partij blijft de beheerder van een centrale bron de eindverantwoordelijke voor die verplichtingen. De kosten in verband met de factureringsinformatie betreffende het individuele verbruik van verwarming, koeling en warm water voor huishoudelijk gebruik in appartementsgebouwen en multifunctionele gebouwen mogen, voor zover redelijk, worden doorberekend aan de eindgebruikers van thermische energie ingeval het meten, verdelen en berekenen van het werkelijke individuele verbruik van verwarming, koeling en warm water in appartementengebouwen of multifunctionele gebouwen, wordt uitbesteed aan een derde partij, bijvoorbeeld een dienstenverlener of de lokale energieleverancier.
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-ce8d7856126ffff1431b59b0 (cited by lk-5cb88eea-8dd3-48f9-8dd3-60d8f2af6275)

```text
Bij meertrapsbranders worden de hierboven bedoelde initiële meetreeks en eindmeetreeks uitgevoerd voor elke trap afzonderlijk. Per trap wordt een corresponderend verbrandingsattest opgemaakt.
Bij het beëindigen van de controlemetingen worden de meetopeningen vakkundig afgesloten.
2.2 Meten van de parameters
2.2.1. Meting van de rookindex van de rookgassen (vloeibare brandstof)
De rookindex wordt bepaald door met behulp van een genormaliseerde rookindexpomp een welbepaalde hoeveelheid rookgassen door een genormaliseerd filterpapiertje te trekken.
Dit filterpapier filtert de onverbrande brandstofdelen uit de rookgassen, wat resulteert in een witte, grijze of zwarte vlek op het filterpapier. Deze vlek wordt visueel vergeleken met tien referentievlekken op een zogenaamde Bacharach-schaal. Het nummer van de referentievlek die het best de grijswaarde van de gemeten vlek benadert bepaalt de rookindex van de rookgassen.
Na het testen van de rookindexpomp op de goede werking (o.a. lekdichtheid pomp en slang) brengt men het uiteinde van de monsternameslang via de meetopening in de kernstroom van de rookgassen. Om het juiste volume aan rookgassen door het filterpapier te trekken, voert men tien volledige pompslagen uit.
De lengte van de monsternameslang wordt zo klein mogelijk gehouden.
Het handmodel van de rookindexpomp mag vervangen worden door een elektromechanische versie die zodanig geregeld wordt dat het juiste volume aan rookgassen door het filterpapier getrokken wordt.
Een gelijkwaardige opto-elektronische methode voor de bepaling van de rookindex mag eveneens gebruikt worden.
De rookindex wordt bepaald voor enige andere parameter. Indien de technicus het stooktoestel niet zodanig geregeld krijgt dat aan de voorwaarde van de maximale toegelaten rookindex wordt voldaan, dan hoeven de overige parameters niet verder bepaald te worden. Het centrale stooktoestel wordt dan geacht niet in goede staat van werking te zijn.
2.2.2 Meting van de temperatuur van de verbrandingslucht (omgevingstemperatuur)
De temperatuur van de verbrandingslucht wordt bij stooktoestellen aangesloten als type B gemeten in de buurt van de centrale stookketel, op een hoogte van ca. 1,5 meter.
Bij stooktoestellen aangesloten als type C wordt de temperatuur van de verbrandingslucht gemeten via het daartoe bestemde meetpunt.
2.2.3 Meting van de temperatuur van de rookgassen, het gehalte aan koolstofmonoxide en koolstofdioxide, en de druk in het rookgasafvoerkanaal
Het uiteinde van de meetsensor/monsternameslang wordt via de daartoe bestemde meetopening in de kernstroom van de rookgassen gebracht, waarna de meting begint.
3 Beoordeling goede staat van werking
Het stooktoestel wordt al dan niet in goede staat van werking verklaard op basis van de resultaten van de eindmeetreeks.
Het verbrandingsattest vermeldt de waarden, gemeten met het elektronische rookgasanalysetoestel. De afdruk van het toestel wordt opgenomen in de daarvoor bestemde ruimte.
HOOFDSTUK II. - Technische vereisten meetapparatuur
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-c2c253d8e660cc2b3a493dfd (context by lk-5cb88eea-8dd3-48f9-8dd3-60d8f2af6275)

```text
De toestellen gebruikt voor het meten van de CO-, O2- en CO2-concentratie in verbrandingsgassen, voor het meten van de temperatuur van de verbrandingsgassen en van de temperatuur van de verbrandingslucht, evenals voor het meten van de onderdruk van de leiding voor de afvoer van verbrandingsgassen voldoen aan de technische eisen van tabel 1 van norm NBN EN 50379-1 voor wat de meting van deze parameters betreft.
De toestellen worden zo ontworpen dat ze aan de volgende voorwaarden voldoen:
1° het is mogelijk om gelijktijdig twee temperatuursensoren aan te sluiten zodat bij verwarmingsketels type C tegelijkertijd de temperatuur van de verbrandingsgassen en die van de omgevingslucht gemeten kan worden;
2° de toestellen kunnen ofwel een afdruk maken waarop de resultaten van de uitgevoerde metingen en de datum en het uur waarop deze uitgevoerd werden, vermeld staan, ofwel deze resultaten doorsturen zonder dat ze gewijzigd kunnen worden naar een informaticaprogramma dat verslagen en attesten kan genereren.
Voor het opmeten van de verschillende parameters worden uitsluitend meettoestellen gebruikt die voldoen aan de volgende minimale technische specificaties :
Parameter | Toestel | Resolutie | Absolute fout
Rookindex | Een lekdichte rookindexpomp, filterpapier, referentieschaal | | 1
Zuurstof (O2) | Een zuurstofanalysator | 0,1 % | ±0,3 %
Koolstofdioxide (C O2) | Een koolstofdioxideanalysator | 0,1 % | ± 0,3 %
Koolstofmonoxide (CO) | Een koolstofmonoxide-analysator | 1 ppm | ± 20 ppm
Rookgastemperatuur Omgevingstemperatuur | Een thermometer | 1 °C | ± 3 °C
Druk in het rookgasafvoerkanaal | Een drukmeter | 1 Pa | ± 2 Pa
De verschillende meettoestellen bevinden zich steeds in goede staat van werking en onderhoud.
Vóór elke meting wordt het meettoestel gecontroleerd (goede werking, lekdichtheid) en gekalibreerd (nulpuntinstelling) volgens de voorschriften van de fabrikant. De erkende technicus moet de door hem gebruikte meettoestellen tonen aan de toezichthouder wanneer hem daar om gevraagd wordt.
Elektronische meetapparatuur wordt minstens eenmaal om de twee jaar door de fabrikant of invoerder ervan nagekeken en geijkt. De fabrikant of invoerder bevestigt na controle van het apparaat een klever op de toegangswegen tot het toestel. Op deze klever wordt de datum van de laatste controle en de uiterlijke datum van de eerstvolgende controle genoteerd. De fabrikant of invoerder maakt een zogenaamd attest van goede werking van het toestel op. Dit attest van goede werking bevindt zich steeds bij het desbetreffende apparaat. De erkende technicus moet het attest tonen aan de toezichthouder wanneer hem daar om gevraagd wordt.
Art. (vanaf 2019-10-01)
Eenheden, conversies en berekeningsformules
1 Druk Eenheid: Pa (Pascal)
Omzettingen | 1 mm H2O = 9,81 Pa 1 bar = 100.000 Pa 1 mbar = 1 hPa 1 mm Hg = 13,6 mm H2O
2 Temperatuur Eenheid: °C (graden Celsius) Omzettingen: T (in Kelvin) = t (in °C) + 273
```

### flemish-energy-decree-2010 p-423535d35efda6188f7b01cc (cited by lk-69297d33-c7b2-4397-a554-7641c3d4e5f6; excerpt; retrieve the complete passage with source.passages)

```text
§ 1. Nieuw op te richten kantoor- en schoolgebouwen waarvoor de melding gedaan wordt of de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2014, halen minimaal 10 kWh/jaar energie per m2 bruikbare vloeroppervlakte uit hernieuwbare energiebronnen door middel van een of meerdere van de systemen, vermeld in artikel 9.1.12/2. Systemen, geïnstalleerd in dergelijke gebouwen, moeten niet voldoen aan de voorwaarden vermeld in 9.1.12/2, 1°, b en c, 2°, b, 3°, a en 4°, a.
Nieuw op te richten EPN-eenheden halen door middel van een of meer van de systemen, vermeld in artikel 9.1.12/2, minimaal:
1° 10 kWh/jaar energie per m² bruikbare vloeroppervlakte uit hernieuwbare energiebronnen, als de melding gedaan wordt of de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 maart 2017;
2° 15 kWh/jaar energie per m² bruikbare vloeroppervlakte uit hernieuwbare energiebronnen, als de melding gedaan wordt of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2018.
Systemen die geïnstalleerd zijn in dergelijke gebouwen, hoeven niet te voldoen aan de voorwaarden vermeld in 9.1.12/2, eerste lid, 1°, b en c, 2°, b, 3°, a en 4°, a.
In afwijking van het tweede lid, behalen nieuw op te richten EPN-eenheden, waarvoor de melding gedaan wordt of de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2018 minimaal 15 kWh/jaar energie per m2 bruikbare vloeroppervlakte van de EPN-eenheid uit hernieuwbare energiebronnen door middel van een of meerdere van de systemen, vermeld in het eerste lid of wordt de volledige bruto energiebehoefte voor ruimteverwarming gedekt door middel van een of meerdere van de systemen, vermeld in 9.1.12/2, eerste lid, 3° en 4° 
[... 4657 characters after]
```

### flemish-energy-decree-2010 p-69297d33c7b22397b5547641 (cited by lk-69297d33-c7b2-4397-a554-7641c3d4e5f6)

```text
§ 2. In afwijking van § 1 geldt de verplichting voor nieuw op te richten kantoor- en schoolgebouwen van publieke organisaties waarvoor de melding gedaan wordt, of de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2013.
```

### flemish-energy-decree-2010 p-4ec5adbee88f494fa282b8ec (context by lk-69297d33-c7b2-4397-a554-7641c3d4e5f6)

```text
§ 1. De minister bepaalt minstens welke gegevens van de aanvraag tot het verkrijgen van een stedenbouwkundige vergunning of een omgevingsvergunning voor stedenbouwkundige handelingen en welke gegevens over de startdatum of -data of einddatum of -data van de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen of van de melding, door de gemeente in de energieprestatiedatabank moeten worden opgenomen. De minister bepaalt de minimale voorwaarden waaraan de energieprestatiedatabank moet voldoen. De minister legt ook vast in welke vorm die gegevens uitgewisseld worden en bepaalt de nadere regels voor de toekenning van het energieprestatiedossiernummer.
```

### flemish-energy-decree-2010 p-53f324a0dac107b847d713ad (context by lk-69297d33-c7b2-4397-a554-7641c3d4e5f6)

```text
De subsidie wordt op de volgende wijze uitbetaald:
1° een eerste schijf van 40 % van de subsidie wordt uitbetaald na ondertekening van de subsidieovereenkomst en na indiening van een schuldvordering bij het VEKA;
2° een tweede schijf van 25 % wordt uitbetaald na:
a) indiening van een schuldvordering;
b) ontvangst door het VEKA van een vorderingsverslag nadat een derde van de projecttermijn verlopen is. Dat vorderingsverslag bevat een gedetailleerd overzicht van de realisatie van de resultaatsverbintenissen;
3° een derde schijf van 25 % wordt uitbetaald na:
a) indiening van een schuldvordering;
b) ontvangst door het VEKA van een vorderingsverslag nadat twee derde van de projecttermijn verlopen is. Dat vorderingsverslag bevat een gedetailleerd overzicht van de realisatie van de resultaatsverbintenissen;
4° het saldo wordt uitbetaald nadat de looptijd, vermeld in artikel 7.18.4 § 4, tweede lid, 4° is verstreken en na:
a) indiening van een schuldvordering bij het VEKA;
b) indiening van een verklaring op erewoord van de promotor dat de ingediende kosten niet gesubsidieerd zijn of zullen worden door andere subsidieverstrekkers;
c) goedkeuring door het VEKA van het eindverslag, met inbegrip van het financiële verslag.
```

### flemish-energy-decree-2010 p-b8ba08e59d2efc77a0b27b9e (context by lk-8f427eb9-57b8-4aa5-ba15-71db5fa8c2fa, lk-af13785c-c028-4896-b307-5bc96185b526)

```text
§ 2. De gegevensbeschermingseffectbeoordeling, vermeld in paragraaf 1, wordt uitgevoerd door een multidisciplinair team met kennis en ervaring in:
1° IT-architectuur en systeemkunde;
2° informatieveiligheid;
3° regelgeving over de bescherming van natuurlijke personen bij de verwerking van persoonsgegevens;
4° recht;
5° projectmanagement.
Het multidisciplinair team wordt voorafgaandelijk en tijdens het uitvoeren van de gegevensbeschermingseffectbeoordeling geadviseerd door de functionaris voor gegevensbescherming.
De functionaris voor gegevensbescherming die is aangesteld door de netbeheerder maakt van zijn advies, vermeld in het tweede lid, een schriftelijk verslag op. Na het uitvoeren van de gegevensbeschermingseffectbeoordeling kijkt de functionaris voor gegevensbescherming die is aangesteld door de netbeheerder toe op de uitvoering ervan. Hij neemt zijn bevindingen op in een schriftelijk verslag.
```

### flemish-energy-decree-2010 p-96bb1ee39739d8713b1f0210 (cited by lk-8f427eb9-57b8-4aa5-ba15-71db5fa8c2fa, lk-af13785c-c028-4896-b307-5bc96185b526)

```text
§ 3. De netbeheerder zorgt ervoor dat de gegevens verzameld uit de digitale, elektronische of analoge meters overeenkomstig artikel 4.1.8/2 van het Energiedecreet van 8 mei 2009, worden bewaard in een afzonderlijke databank, in de zin van artikel I.13, 6° Wetboek Economisch Recht, die op geen enkele wijze gelinkt wordt met andere databanken, bestanden en/of gegevens van de netbeheerder, tenzij dit noodzakelijk zou zijn ingevolge de uitvoering van zijn taken voortvloeiend uit het Energiedecreet van 8 mei 2009, dit besluit of ter nakoming van enige andere wettelijke verplichting.
De gegevens in de databank, vermeld in het eerste lid, zijn alleen toegankelijk voor de partijen opgesomd in artikel 4.1.22/5 van het Energiedecreet van 8 mei 2009.
De partijen die overeenkomstig artikel 4.1.22/5 van het Energiedecreet van 8 mei 2009 toegang hebben tot de gegevens die door de netbeheerder overeenkomstig artikel 4.1.8/2 van hetzelfde decreet worden af- en uitgelezen, zorgen ervoor dat deze gegevens enkel verwerkt worden om de taken vermeld in artikel 4.1.22/6 tot en met 4.1.22/12 van het voormelde decreet uit te voeren of om te voldoen aan enige andere wettelijke verplichting. Deze gegevens worden niet gecombineerd met andere gegevens die de partij reeds verwerkt, tenzij dit vereist is om voormelde taken uit te voeren of te voldoen aan enige andere wettelijke verplichting.
De netbeheerder stelt op zijn website een lijst ter beschikking van de situaties waarin wettelijk bepaald is dat databanken mogen worden gecombineerd.
De gegevens worden beveiligd met passende technische en organisatorische maatregelen om de informatieveiligheid te garanderen. De persoonsgegevens die de partijen, vermeld in artikel 4.1.22/6 tot en met artikel 4.1.22/12 van het Energiedecreet van 8 mei 2009, verwerken, worden zo veel mogelijk gepseudonimiseerd en versleuteld.
```

### flemish-energy-decree-2010 p-964ecd31950fe025a6d8b53e (context by lk-8f427eb9-57b8-4aa5-ba15-71db5fa8c2fa, lk-af13785c-c028-4896-b307-5bc96185b526)

```text
§ 4. De aanwerving van een functionaris voor gegevensbescherming, als dat vereist is conform artikel 37 algemene verordening gegevensbescherming, verloopt transparant. De aanwervings- en selectieprocedure wordt op voorhand bekendgemaakt door degene die een functionaris voor gegevensbescherming aanwerft.
```

### flemish-energy-decree-2009 p-c4b33c15e42d6b395ba44390 (context by lk-8f427eb9-57b8-4aa5-ba15-71db5fa8c2fa, lk-af13785c-c028-4896-b307-5bc96185b526)

```text
De Vlaamse Regering kan, na advies van de Vlaamse Nutsregulator, de netbeheerders openbaredienstverplichtingen opleggen met betrekking tot hun dienstverlening aan de leveranciers die toegang hebben tot hun net en/of hun aangestelden.
Deze openbaredienstverplichtingen kunnen onder meer handelen over de termijnen waarbinnen meetgegevens en de aansluitingsgegevens van de klanten van de leverancier door de netbeheerder worden overgemaakt aan de leverancier en/of zijn aangestelde.
```

### flemish-energy-decree-2009 p-e96015cebe287db853db2588 (cited by lk-8f427eb9-57b8-4aa5-ba15-71db5fa8c2fa, lk-af13785c-c028-4896-b307-5bc96185b526)

```text
De netbeheerder of zijn werkmaatschappij verleent, met inachtneming van het tweede lid en hetgeen bepaald is in artikel 4.1.8/2, aan de volgende partijen toegang tot de gegevens verzameld uit de digitale, elektronische of analoge meter:
1° de overheden voor de gegevens die ze gemachtigd zijn te kennen uit hoofde van een wet, een decreet of een ordonnantie;
2° de instellingen en de natuurlijke personen of rechtspersonen voor de informatie die ze nodig hebben om de opdrachten van algemeen belang te vervullen die hun zijn toevertrouwd door of krachtens een wet, een decreet of een ordonnantie;
3° distributienetbeheerders en hun werkmaatschappij, beheerders van een gesloten distributienet, de transmissienetbeheerder, de vervoeronderneming, de beheerder van het plaatselijk vervoernet, producenten, leveranciers, tussenpersonen, bevrachters, dienstverleners van flexibiliteit, aggregatoren, evenwichtsverantwoordelijken en de Vlaamse Nutsregulator;
4° de netgebruiker en in voorkomend geval de natuurlijke persoon van wie de persoonsgegevens worden verwerkt;
5° een andere partij, op voorwaarde dat de netgebruiker en in voorkomend geval de natuurlijke persoon van wie de persoonsgegevens worden verwerkt, toestemming heeft gegeven aan die partij;
6° elke partij voor zover de gegevens die worden verwerkt volledig geanonimiseerd zijn.
De netbeheerder of zijn werkmaatschappij verleent de partijen, vermeld in het eerste lid, alleen toegang tot die gegevens die strikt noodzakelijk zijn om hun respectieve taken uit te oefenen. Die gegevens zijn toereikend, ter zake dienend en niet overmatig ten opzichte van de doeleinden waarvoor ze gebruikt zullen worden.
De Vlaamse Regering kan nadere voorwaarden en modaliteiten vastleggen met betrekking tot de gegevensuitwisseling tussen netbeheerder of zijn werkmaatschappij en de andere gelegitimeerde partijen.
```

### flemish-energy-decree-2009 p-d67919ecee3558e367499a2a (context by lk-8f427eb9-57b8-4aa5-ba15-71db5fa8c2fa, lk-af13785c-c028-4896-b307-5bc96185b526)

```text
De Vlaamse Nutsregulator verwerkt technische gegevens, relationele gegevens en meetgegevens, waartoe hij via de netbeheerder of zijn werkmaatschappij overeenkomstig artikel 4.1.22/5 toegang heeft, met het oog op het uitvoeren van zijn taken die hem worden opgelegd door of krachtens dit decreet.
Alle technische gegevens, relationele gegevens en meetgegevens, vermeld in het eerste lid, kunnen ook persoonsgegevens zijn.
Voor de verwerkingen van persoonsgegevens in het kader van de doeleinden, vermeld in het eerste lid, is de Vlaamse Nutsregulator de verwerkingsverantwoordelijke, vermeld in artikel 4, 7), van de algemene verordening gegevensbescherming.
```

### fire-safety-royal-decree-1994 p-2b875e301a928e0600cc0a97 (cited by lk-9d842d55-f914-4555-907d-9084fca6c153)

```text
4.4 Installaties voor opslag en drukreductie van vloeibaar petroleumgas
De installaties voor opslag en drukreductie van vloeibaar petroleumgas, gebruikt voor de verwarming van het gebouw en de productie van warm water, liggen buiten het gebouw.
Dit voorschrift is niet van toepassing op de individuele tweedetrapsdrukregelaar(s) onmiddellijk vóór het verbrandingstoestel van een installatie met dubbele ontspanning die voldoet aan de voorschriften van de norm NBN D 51-006.
4.5 Stooklokalen met verbrandingstoestellen met een gecumuleerd verbrandingsdebiet groter dan of gelijk aan 75 kW
4.5.1 Toegelaten uitrustingen
Alleen de volgende uitrustingen zijn toegelaten in de stooklokalen met verbrandingstoestellen met een gecumuleerd verbrandingsdebiet groter dan of gelijk aan 75 kW :
- toestellen die rechtstreeks betrokken zijn bij de werking van de verbrandingstoestellen, zoals laders, inrichtingen voor het behandelen van de as en individuele tweedetrapsdrukregelaars bedoeld in de uitzondering opgenomen in punt 4.4;
- elektrische toestellen bestemd voor de centrale verwarming of voor de productie van warm water, zoals elektrische warmtepompen, elektrische ketels en elektrische warmwatertoestellen;
- toestellen die deel uitmaken van de centrale verwarmingsinstallatie of van de installatie voor het aanmaken van warm water, zoals pomp, circulatiepompen, hydrofoorgroep, warmtewisselaar, warmwateraccumulator, toestel voor de brandstofbehandeling (voorverwarmer, filter, pomp, ... ), watermeter en elektriciteitsbord dat enkel de stookafdeling bedient;
- taakgerichte uitrustingen, zoals kunstlicht en gasmeter, en de veiligheidsuitrustingen, zoals de brandbestrijdingsmiddelen, die enkel de stookafdeling bedienen;
- ventilatie-uitrustingen die enkel de stookafdeling bedienen;
- uitrustingen voor de behandeling van water, zoals filter en waterverzachter.
4.5.2 Stooklokalen die gevoed worden met gasvormige brandstof
4.5.2.1 De energietoevoer (elektrisch en brandstof) van het stooklokaal is uitgerust met een automatische uitschakeling.
De automatische uitschakeling van de brandstoftoevoer wordt verzekerd door een magneetafsluiter die zich bevindt:
- hetzij in het stooklokaal waar de gastoevoerleiding binnenkomt;
- hetzij in open lucht.
4.5.2.2 Het stooklokaal is voorzien van twee verluchtingsopeningen, één bovenaan, de andere onderaan, elk met een doorsnede van minstens 4 dm2. Deze verluchtingsopeningen verbinden het stooklokaal met de open lucht, hetzij rechtstreeks, hetzij via een kanaalstelsel. Bovendien:
- als de brandstof lichter is dan lucht:
- bevindt de bovenrand van de bovenste verluchtingsopening zich op minder dan 30 cm van het hoogste punt van het stooklokaal;
```

### fire-safety-royal-decree-1994 p-78eef66e950c559626319777 (cited by lk-9d842d55-f914-4555-907d-9084fca6c153)

```text
- bevindt de onderrand van de onderste verluchtingsopening zich op minder dan 30 cm van het laagste punt van het stooklokaal;
- mag het kanaal of het kanaalstelsel van de bovenste verluchtingsopening die het stooklokaal met de buitenlucht verbindt, geen neerwaartse helling hebben.
- als de brandstof zwaarder is dan lucht:
- bevindt de bovenrand van de bovenste verluchtingsopening zich op minder dan 30 cm van het hoogste punt van het stooklokaal;
- bevindt de onderrand van de onderste verluchtingsopening zich gelijk met de vloer van het stooklokaal;
- mag het kanaal of het kanaalstelsel van de onderste verluchtingsopening die het stooklokaal met de buitenlucht verbindt, geen opwaartse helling hebben;
- mogen de vloeren van de lokalen die aan het stooklokaal grenzen en daarmee in verbinding staan, zich niet op een lager peil dan dat van de vloer van het stooklokaal bevinden.
De verluchtingsopeningen mogen uitgerust worden met gemotoriseerde verluchtingskleppen.
4.5.2.3 De automatische uitschakeling van de energietoevoer en de opening van de eventuele gemotoriseerde verluchtingskleppen wordt als volgt bevolen:
- automatisch bij de detectie van een gaslek in het stooklokaal ;
- automatisch bij de detectie van een brand in het stooklokaal;
- automatisch bij een defect aan de energiebron, de voeding of de bediening (toestel met positieve veiligheid).
4.5.2.4 Bovendien, moet het mogelijk zijn om de energietoevoer (elektrisch en brandstof) manueel uit te schakelen via een bediening gelegen buiten het stooklokaal.
De manuele uitschakeling van de brandstoftoevoer wordt verzekerd door een handmatig bediende sectioneerkraan voorzien in de gastoevoer naar de stookafdeling, zodat de gastoevoer van buiten de stookafdeling, op een bereikbare plaats buiten het gebouw of een ruimte binnen het gebouw waartoe men toegang heeft zonder sleutel, op een afstand van maximum 20 van de stookafdeling, zonder hulpmiddelen kan worden bediend in geval van nood.
De kraan van de gasmeter of tussengasmeter kan de functie van deze sectioneerkraan vervullen indien aan bovenstaande voorwaarden voldaan is.
4.6 Brandstofopslagruimtes
4.6.1 Toegelaten uitrustingen
Alleen de volgende uitrustingen zijn toegelaten in de brandstofopslagruimtes:
- uitrustingen voor de opslag of het vervoer van brandstoffen;
- taakgerichte uitrustingen, zoals kunstlicht en gasmeter, en de veiligheidsuitrustingen, zoals de brandbestrijdingsmiddelen, die enkel de stookafdeling bedienen;
```

### fire-safety-royal-decree-1994 p-c9132d78cf8069fe6fb3f442 (context by lk-9d842d55-f914-4555-907d-9084fca6c153)

```text
- ventilatie-uitrustingen die enkel de stookafdeling bedienen.
4.6.2 Opslagruimtes voor vloeibare brandstof
Voor brandstofopslagruimtes gelden de voorschriften van titel 5 "Opslagplaatsen voor ontvlambare vloeistoffen" van boek III van de codex over het welzijn op het werk.
Deze voorschriften gelden ook voor brandstofopslagruimtes in gebouwen waar geen arbeidsplaatsen zijn, mits volgende wijzigingen:
- artikel III.5-8 en punt 2.1 van bijlage III.5-1, die verwijzen naar de voorschriften van artikel 52 van het Algemeen reglement op de arbeidsbescherming (ARAB), zijn niet van toepassing;
- de beheerder van het gebouw houdt de verslagen van de beproevingen en dichtheidsonderzoeken ter beschikking van de met het toezicht belaste ambtenaren.
4.6.3 Opslagruimtes voor vaste brandstof
4.6.3.1 Bescherming tegen vlamterugslag
Het transportsysteem tussen het stooklokaal en de brandstofopslagruimte is uitgerust met een geschikte uitrusting die de terugslag van vlammen vermijdt om de brandverspreiding te voorkomen.
4.6.3.2 Opslagruimte voor een grote hoeveelheid brandstof
In brandstofopslagruimtes waarvan de capaciteit zodanig is dat de totale brandlast van de brandstofopslagruimte groter is dan 187,5 GJ :
- moeten de toestellen minstens van categorie 3 zijn (toestellen die ontworpen zijn om een normaal beschermingsniveau te bieden in een omgeving die weinig waarschijnlijk explosief is en waar een dergelijk gevaar van korte duur is) overeenkomstig de ATEX-reglementering;
- moeten de elektrische toestellen minstens IP 54 zijn.
Bovendien, moeten deze brandstofopslagruimtes toegankelijk zijn om de brandweer in staat te stellen tussen te komen en de brandstof af te voeren nadat de brand is geblust.
4.6.3.3 Bijzondere bepalingen voor pelletsilo's
De pellets worden opgeslagen in silo's. In het gebouw moeten deze silo's opgesteld worden in een brandstofopslagruimte. De brandstofopslagruimte kan ook meteen als silo (silo op maat) worden gebruikt.
4.6.3.3.1 Laden van de silo's
Bij pneumatisch vullen mag er geen sprake zijn van overdruk of onderdruk in een silo. Het is noodzakelijk om de silo uit te rusten met minstens één aansluiting voor het inblazen van de pellets en één aansluiting voor het aanzuigen.
De transportleidingen en hun ophangingen moeten uit staal zijn en zijn verbonden met de hoofdaardingsklem door een hoofdequipotentiale geleider overeenkomstig het Algemeen reglement op de elektrische installaties (A.R.E.I.).
4.6.3.3.2 Bescherming tegen giftige gassen
```

### fire-safety-royal-decree-1994 p-8ae280be87ceb59a7c68ba7c (cited by lk-9d842d55-f914-4555-907d-9084fca6c153)

```text
Door het ontgassen van pellets en storingen in het verbrandingstoestel kunnen giftige gassen, zoals koolstofmonoxide, in de silo vrijkomen. Eén van de volgende twee bepalingen is derhalve van toepassing:
- ofwel moet de silo luchtdicht zijn;
- ofwel moet de brandstofopslagruimte luchtdicht ten opzichte van de rest van het gebouw en naar buiten verlucht zijn, hetzij rechtstreeks, hetzij via een kanaalstelsel, om de opeenhoping van giftige gassen te voorkomen.
Bij de ingang van de brandstofopslagruimte wijst een specifieke signalisatie op de veiligheidsvoorschriften:
- de toegang tot de brandstofopslagruimte is voorbehouden voor bevoegde personen;
- alvorens de brandstofopslagruimte te betreden, moet deze zodanig worden verlucht zodat een gevaarlijke concentratie van giftige gassen wordt vermeden.
4.7 Leidingen en kanalen in de stooklokalen met verbrandingstoestellen met een gecumuleerd verbrandingsdebiet groter dan of gelijk aan 75 kW en brandstofopslagruimtes
Leidingen voor gas, fluïda, vaste stoffen, elektriciteit of elektromagnetische golven en ventilatie-, rook- en verbrandingsluchttoevoerkanalen zijn alleen toegelaten als zij slechts dienen voor de werking van de uitrustingen die in deze stookafdelingen geïnstalleerd zijn.
Water- en waterafvoerleidingen zijn toegelaten in deze stookafdelingen.
Elke andere leiding is verboden in deze stookafdelingen.
4.8 Rook- en verbrandingsluchttoevoerkanalen
De rookkanalen:
1. Hetzij dezelfde brandweerstand hebben als vereist is voor de technische kokers;
2. Hetzij worden ze in een eigen technische koker geplaatst;
3. Hetzij worden ze in een technische koker die gedeeld wordt met andere leidingen en kanalen, maar daarvan gescheiden is door een wand EI 30.
In de gevallen 2 en 3 mogen de verbrandingsluchttoevoerkanalen in dezelfde koker of deel van koker worden geplaatst als de rookkanalen.
Het ontwerp, de installatie en de uitvoering van de rook- en verbrandingsluchttoevoerkanalen voldoen aan de regels van goed vakmanschap en aan de geldende normen terzake.
De doorvoeringen van brandwerende wanden door rook- en verbrandingsluchttoevoerkanalen die ontworpen en uitgevoerd zijn volgens de regels van goed vakmanschap en aan de geldende normen terzake, worden verondersteld te voldoen aan de voorschriften van punt 3.1 van de bijlagen 2/1, 3/1 en 4/1.
4.9 Afwijkende bepalingen
Voor de gebouwen waarvoor de aanvraag voor de bouw werd ingediend vóór 1 juli 2022, gelden de volgende afwijkende bepalingen:
```

### fire-safety-royal-decree-1994 p-097bcd5d7ec882c4a7d2202b (cited by lk-9d842d55-f914-4555-907d-9084fca6c153)

```text
- Punt 4.3: Niet van toepassing op verbrandingstoestellen die vóór 1 juli 2022 zijn geïnstalleerd;
- Punten 4.5.1 en 4.6.1: Niet van toepassing op uitrustingen die vóór 1 juli 2022 zijn geïnstalleerd;
- Punten 4.5.2.1, 4.5.2.3 en 4.5.2.4: Enkel van toepassing op stooklokalen waarin één of meerdere verbrandingstoestellen geïnstalleerd of gemoderniseerd werden vanaf 1 juli 2022;
- Punten 4.5.2.2, 4.6.2, 4.6.3 en 4.7: Niet van toepassing.]5
[6 5 GROENDAKEN
5.1 Voorwerp
Dit hoofdstuk bepaalt de voorwaarden waaraan het ontwerp, de bouw en de inrichting van de groendaken moeten voldoen om:
a) het ontstaan, de ontwikkeling en de voortplanting van brand te voorkomen;
b) de veiligheid van de aanwezigen te waarborgen;
c) preventief het ingrijpen van de brandweer te vergemakkelijken.
5.2 Toepassingsgebied
De bepalingen van dit hoofdstuk zijn van toepassing op de groendaken bedoeld in het punt 8.1 van de bijlage 5/1 en het punt 6.6 van de bijlage 6 van dit besluit.
(Beeld niet opgenomen om technische redenen, zie B.St. van 23-06-2022, p. 52273)
5.3 Substraatlaag.
De substraatlaag is minimum 3 cm dik.
Indien de substraatlaag een dikte heeft van minder dan of gelijk aan 10 cm, bevat het substraat maximum 20% organische stoffen (in massapercentage).
Indien de substraatlaag niet voldoet aan de in de eerste twee leden vermelde vereisten, kan deze substraatlaag toch toegepast worden mits de laag behoort tot klasse BROOF (t1) volgens een test conform de norm CEN/TS 1187 onder een hoek van 15° in droge toestand en zonder plantenbegroeiing.
In industriegebouwen mag de dikte van de substraatlaag niet meer dan 10 cm bedragen.
5.4 Compartimentering van de groendaken.
De groendaken worden opgedeeld in compartimenten met een maximale lengte van 40 m.
```

### fire-safety-royal-decree-1994 p-3ef6aee48e5bf3bcc7717fc2 (cited by lk-9d842d55-f914-4555-907d-9084fca6c153)

```text
Aan weerskanten van de grens van het compartiment is de hoogte van de omliggende vegetatie lager dan of gelijk aan de grens van de omliggende vegetatie die berekend werd ten opzichte van de grens van het compartiment (zie bijlage 1 "Terminologie").
Indien er een wand E 30 is op de grens van het compartiment, dan is he gelijk aan de hoogte ervan.
5.5 Scheiding tussen de groendaken en de aangrenzende gebouwen.
Aan weerskanten van de middenas is de hoogte van de omliggende vegetatie lager dan of gelijk aan de grens van de omliggende vegetatie die berekend werd ten opzichte van de middenas (zie bijlage 1 "Terminologie").
Indien er een wand E 30 is op de middenas, dan is he gelijk aan de hoogte ervan.
5.6 Lichtkoepels, ventilators, rookafvoerbuizen of openingen in de groendaken.
De hoogte van de omliggende vegetatie is lager dan of gelijk aan de grens van de omliggende vegetatie die berekend werd ten opzichte van de rand van de opening (zie bijlage 1 "Terminologie").
Indien de opening verhoogd is door wanden E 30, dan is he gelijk aan hun hoogte.
5.7 Vensters, ventilators, rookafvoerbuizen of openingen die ingebouwd zijn in de gevels die uitgeven op de groendaken.
De hoogte van de omliggende vegetatie is lager dan of gelijk aan de grens van de omliggende vegetatie die berekend werd ten opzichte van de opening in de gevel (zie bijlage 1 "Terminologie"), zowel loodrecht als parallel met de gevel.
Indien de opening een steunmuur E 30 heeft, dan is he gelijk aan de hoogte ervan.
5.8 Niet-brandbare strook.
Indien er een strook is langs de grens van het compartiment, de middenas of de opening waarin geen vegetatie mag zijn omdat de grens van de omliggende vegetatie er negatief of te klein is, dan moet deze strook gerealiseerd worden in materialen van minimum klasse A2FL-s2.]6
----------
(1)<KB 2016-12-07/20, art. 93, 009; Inwerkingtreding : 01-04-2017>
(2)<KB 2022-05-20/16, art. 49, 010; Inwerkingtreding : 01-07-2022>
(3)<KB 2022-05-20/16, art. 50, 010; Inwerkingtreding : 01-07-2022>
(4)<KB 2022-05-20/16, art. 51, 010; Inwerkingtreding : 01-07-2022>
(5)<KB 2022-05-20/16, art. 52, 010; Inwerkingtreding : 01-07-2022>
(6)<KB 2022-05-20/16, art. 53, 010; Inwerkingtreding : 01-07-2022>
```

### fire-safety-royal-decree-1994 p-b9dca0cac0892553208bed84 (context by lk-9d842d55-f914-4555-907d-9084fca6c153)

```text
De specifieke eisen betreffende de interventiewegen hangen af van het beveiligingstype van de parkeerbouwlaag.
3.8.1.1 Beveiligingstype "RWA"
De interventie van de brandweer moet kunnen gebeuren:
- ofwel via een helling zonder parkeerzones voor voertuigen;
- ofwel rechtstreeks vanaf de ingang van de parking bestemd voor de tussenkomst van de brandweer (cf. punt 7.2 van de bijlage 1).
Ter hoogte van het getroffen deelcompartiment moet de toegang tot dit deelcompartiment vanaf deze helling of de ingang van de parking bestemd voor de tussenkomst van de brandweer:
- ofwel rechtstreeks gebeuren;
- ofwel via ten hoogste één ander deelcompartiment.
3.8.1.2 Beveiligingstype "Sprinkler"
De interventie van de brandweer moet kunnen gebeuren:
- ofwel via een helling zonder parkeerzones voor voertuigen;
- ofwel via een uitgang van de parking (cf. punt 3.7.1);
- ofwel rechtstreeks vanaf de ingang van de parking bestemd voor de tussenkomst van de brandweer (cf. punt 7.2 van de bijlage 1).
Ter hoogte van het getroffen deelcompartiment moet de toegang tot dit deelcompartiment vanaf deze helling, de uitgang van de parking of de ingang van de parking bestemd voor de tussenkomst van de brandweer rechtstreeks zijn.
3.8.1.3 Beveiligingstype "Ventilatieopening"
De interventie van de brandweer moet kunnen gebeuren:
- ofwel via een helling zonder parkeerzones voor voertuigen;
- ofwel rechtstreeks vanaf de ingang van de parking bestemd voor de tussenkomst van de brandweer (cf. punt 7.2 van de bijlage 1).
Ter hoogte van het getroffen deelcompartiment moet de toegang tot dit deelcompartiment vanaf deze helling of de ingang van de parking bestemd voor de tussenkomst van de brandweer rechtstreeks zijn.
3.8.1.4 Beveiligingstype "RWA & Sprinkler" of "Open"
```

### fire-safety-royal-decree-1994 p-3263ada213a4e01118f846d1 (cited by lk-9d842d55-f914-4555-907d-9084fca6c153)

```text
De interventie van de brandweer moet kunnen gebeuren:
- ofwel via een helling zonder parkeerzones voor voertuigen;
- ofwel via een uitgang van de parking (cf. punt 3.7.1);
- ofwel rechtstreeks vanaf de ingang van de parking bestemd voor de tussenkomst van de brandweer (cf. punt 7.2 van de bijlage 1).
De deelcompartimentering is niet van toepassing op de parkings van het beveiligingstype "RWA & Sprinkler" of "Open" (cf. punt 3.3.5).
3.8.2 Centrale controle- en bedieningspost
Bij elke ingang van de parking bestemd voor de tussenkomst van de brandweer geeft een signalisatie die duidelijk zichtbaar en herkenbaar is voor de brandweer, aan of de parking beschikt over een centrale controle- en bedieningspost en de plaats ervan in het gebouw.
3.8.3 Plannen van de parking
Een exemplaar van de plannen van de parking (inplanting, plannen, doorsnedes, ...) is ter beschikking van de brandweer in de centrale controle- en bedieningspost, of als het niet over een dergelijke post beschikt, bij elke ingang van de parking bestemd voor de tussenkomst van de brandweer.
De beschermingsmiddelen, blusmiddelen en interventiewegen zijn aangegeven op die plannen.]4
[5 4 DE STOOKAFDELINGEN
4.1 Voorwerp
Dit hoofdstuk bepaalt de voorwaarden waaraan het ontwerp, de bouw en de inrichting van de stookafdelingen moeten voldoen om:
a) het ontstaan, de ontwikkeling en de voortplanting van brand te voorkomen;
b) de veiligheid van de aanwezigen te waarborgen;
c) preventief het ingrijpen van de brandweer te vergemakkelijken.
4.2 Toepassingsgebied
De bepalingen van dit hoofdstuk zijn van toepassing op de stookafdelingen bedoeld in het punt 5.1.2.2 van de bijlagen 2/1, 3/1 en 4/1 van dit besluit.
4.3 Algemeen
Verbrandingstoestellen mogen niet worden geïnstalleerd in trappenhuizen en evacuatiewegen.
```

### fire-safety-royal-decree-1994 p-926f7104e483401b3cace260 (context by lk-9d842d55-f914-4555-907d-9084fca6c153, lk-9ec43d67-7a8b-4d21-a6b8-f1e29503c47d, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc000a)

```text
Tekst
```

### fire-safety-royal-decree-1994 p-cf0feb19503e93013f112731 (cited by lk-9d842d55-f914-4555-907d-9084fca6c153, lk-9ec43d67-7a8b-4d21-a6b8-f1e29503c47d, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc000a)

```text
Artikel 1. <KB 2003-04-04/58, art. 1, 005; Inwerkingtreding : 04-04-2003> De technische specificaties die opgenomen zijn in de bijlagen van dit besluit zijn van toepassing op :
- de op te richten gebouwen;
- de uitbreidingen aan bestaande gebouwen maar beperkt tot het gedeelte van de uitbreiding.
De basisnormen zijn niet van toepassing op bestaande gebouwen.
Als " bestaande gebouwen " worden beschouwd :
- de hoge en middelhoge gebouwen waarvoor de bouwaanvraag werd ingediend vóór 26 mei 1995;
- de lage gebouwen waarvoor de bouwaanvraag werd ingediend vóór 1 januari 1998.
```

### fire-safety-royal-decree-1994 p-82402def7f88840bbc03af64 (cited by lk-9d842d55-f914-4555-907d-9084fca6c153, lk-9ec43d67-7a8b-4d21-a6b8-f1e29503c47d, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc000a)

```text
Art. 2.Deze technische specificaties zijn van toepassing op alle [1 ...]1 gebouwen zoals gedefinieerd in de bijlagen bij dit besluit ongeacht hun bestemming.
[1 Ongeacht of een technische specificatie een versoepeling of een verzwaring van de eis inzake brandveiligheid inhoudt, geldt dat een gebouw wordt verondersteld eveneens aan bepaalde technische specificaties te voldoen indien dit gebouw aan de overeenstemmende technische specificaties voldoet die van toepassing zijn op een willekeurig gebouw van dezelfde categorie waarvoor de aanvraag voor de bouw later werd ingediend.]1
----------
(1)<KB 2016-12-07/20, art. 2, 009; Inwerkingtreding : 01-04-2017>
```

### fire-safety-royal-decree-1994 p-91b384087c9ead6fedf813f5 (context by lk-9d842d55-f914-4555-907d-9084fca6c153)

```text
Handtekening
Gegeven te Brussel, 7 juli 1994.
ALBERT
Van Koningswege :
De Minister van Binnenlandse Zaken,
L. TOBBACK
De Minister van Wetenschapsbeleid en van Infrastructuur,
J.-M. DEHOUSSE
De Minister van Tewerkstelling en Arbeid,
Mevr. M. SMET
```

### fire-safety-royal-decree-1994 p-400a0cb66fe00d45f17edb6b (context by lk-9ec43d67-7a8b-4d21-a6b8-f1e29503c47d)

```text
Aanhef
ALBERT II, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 30 juli 1979 betreffende de preventie van brand en ontploffing en betreffende de verplichte verzekering van de burgerrechtelijke aansprakelijkheid in dergelijke gevallen, inzonderheid artikel 2, gewijzigd bij de wet van 22 mei 1990;
Gelet op het advies van de Hoge Raad voor beveiliging tegen brand en ontploffing;
Gelet op het advies van de commissie van de Europese Gemeenschappen, Gelet op het advies van de Raad van State;
Op de voordracht van onze Minister van Binnenlandse Zaken en gelet op het advies van Onze in Raad vergaderde Ministers,
Hebben Wij besloten en besluiten Wij :
```

### fire-safety-royal-decree-1994 p-240617aadb0ccaaf0330855a (cited by lk-9ec43d67-7a8b-4d21-a6b8-f1e29503c47d)

```text
Wijziging(en)
Koninklijk Besluit van 20-05-2022 gepubliceerd op 23-06-2022
Gewijzigde artikelen :
6/1; N1; N2/1; N3/1; N4/1; N5/1; N6/1; N7/1
Koninklijk Besluit van 07-12-2016 gepubliceerd op 18-01-2017
Gewijzigde artikelen :
OPSCHRIFT; 2; 3; 6/1; 6/2; 6/3; N1; N2; N2/1; N3; N3/1; N4; N4/1; N5; N6; N7
Koninklijk Besluit van 12-07-2012 gepubliceerd op 21-09-2012
Gewijzigde artikelen :
N1; N2; 2/1; N3; N3/1; N4; N4/1; N5/1; N7; 6/1-6/3
Koninklijk Besluit van 01-03-2009 gepubliceerd op 15-07-2009
Gewijzigde artikelen :
N1; N6; .N2; N3; N4
Koninklijk Besluit van 18-09-2008 gepubliceerd op 16-10-2008
Gewijzigde artikelen :
4; 5
Koninklijk Besluit van 13-06-2007 gepubliceerd op 18-07-2007
Gewijzigd artikel :N1
Koninklijk Besluit van 04-04-2003 gepubliceerd op 05-05-2003
Gewijzigde artikelen :
```

### fire-safety-royal-decree-1994 p-f781f2c1255fa7c660f0cb12 (context by lk-9ec43d67-7a8b-4d21-a6b8-f1e29503c47d)

```text
1; N1-N5
Koninklijk Besluit van 19-12-1997 gepubliceerd op 30-12-1997
Gewijzigde artikelen :
N1-N1-N5; 6
Koninklijk Besluit van 18-12-1996 gepubliceerd op 31-12-1996
Gewijzigde artikelen :
5; 6; N1-N4
Koninklijk Besluit van 04-04-1996 gepubliceerd op 20-04-1996
Gewijzigd artikel :6
```

### fire-safety-royal-decree-1994 p-319a66ef291578190b0e6c61 (context by lk-b7ab3df9-84d2-48a5-b79d-0a1934cc000a)

```text
6.1 Algemeenheden
Om te vermijden dat een brand tussen twee tegenoverstaande gebouwen kan overslaan, mag de straling van een brand op de tegenoverstaande gebouwen niet meer dan 15 kW/m2 bedragen.
Een industriegebouw wordt verondersteld hieraan te voldoen als de afstand ten opzichte van tegenoverstaande gebouwen - in functie van de brandweerstand van de gevel en van de openingen in de gevel - groter is dan of gelijk aan de afstand zoals bepaald in tabel 4.
(Beeld niet opgenomen om technische redenen, zie B.St. van 15-07-2009, p. 49395)
Als de tegenoverstaande gebouwen op hetzelfde perceel zijn gelegen, wordt de afstand bepaald in functie van de gevel met de hoogste brandwerendheid.
Als de tegenoverstaande gebouwen op hetzelfde perceel zijn gelegen, volstaat voor beide gevels E60 als de tussenafstand tussen beide gevels groter is dan of gelijk is aan de hoogte van de hoogste gevel.
6.2 Spiegelsymmetrie ten opzichte van de perceelsgrens
Bij de bepaling van de tussenafstand ten opzichte van gebouwen op naburige percelen dient de afstand tot aan de perceelsgrens groter of gelijk te zijn aan de helft van de minimale tussenafstand.
6.3 Brandbare gestapelde goederen
Opslag van brandbare goederen is enkel toegelaten indien deze goederen op een afstand van tegenoverstaande gebouwen liggen die minstens gelijk is aan de afstand zoals respectievelijk bepaald in punt 6.1 resp. punt 6.2.
6.4 Gebouwen uitgerust met een automatische blusinstallatie
De minimale tussenafstand bepaald in tabel 4 wordt voor de gevels van gebouwen uitgerust met een sprinklerinstallatie gehalveerd.
Indien gebouwen bovendien op hetzelfde perceel gelegen zijn en beide gebouwen uitgerust zijn met een automatische blusinstallatie, is er geen minimale tussenafstand vereist.
6.5 Gemeenschappelijke wanden
De gemeenschappelijke wanden van belendende gebouwen moeten voldoen aan de voorschriften van compartimentwanden, zoals bepaald in 3.4.
6.6 Brandgedrag van daken
De dakbedekking van het industriegebouw behoort tot klasse BROOF (t1).
[10 Deze vereiste is niet van toepassing op groendaken die beantwoorden aan de bepalingen van punt 5 van bijlage 7.]10
7. EVACUATIE
7.1 Aantal uitgangen
```

### fire-safety-royal-decree-1994 p-fa76fb3c5407806ed6242a6d (cited by lk-b7ab3df9-84d2-48a5-b79d-0a1934cc000a)

```text
7.1.1 Algemene regel
De gebruikers beschikken over ten minste twee uitgangen die toegang geven tot een veilige plaats. Het eerste gedeelte van de af te leggen weg naar deze uitgangen mag gemeenschappelijk zijn.
De uitgangen zijn gelegen in tegenovergestelde zones.
7.1.2 Slechts één uitgang
Eén uitgang is slechts noodzakelijk :
- voor de lokalen, compartimenten of bouwlagen waar tijdens de normale bedrijfsactiviteiten sporadisch een beperkt aantal personen aanwezig zijn voor onderhoud en controle van de installaties;
- wanneer voor lokalen, compartimenten of bouwlagen met minder dan 50 gebruikers, de af te leggen weg om een veilige plaats te bereiken kleiner is dan deze die gemeenschappelijk mag zijn zoals bepaald in punt 7.2.
7.1.3 Meer dan twee uitgangen
Als de ruimte van het lokaal, compartiment of bouwlaag voorzien is op een mogelijke aanwezigheid van meer dan 500 personen, dan zijn er meer dan twee uitgangen noodzakelijk. Het aantal uitgangen wordt bepaald zoals aangegeven in Tabel 5.
(Beeld niet opgenomen om technische redenen, zie B.St. van 15-07-2009, p. 49396)
7.2 Af te leggen weg tot een uitgang
[2 7.2.1]2 De af te leggen weg tot een uitgang wordt beperkt tot de afstand vermeld in Tabel 6.
(Beeld niet opgenomen om technische redenen, zie B.St. van 15-07-2009, p. 49396)
De wegen naar die uitgangen worden vrij gehouden. Ze zijn zodanig ingeplant dat de aanwezige personen ongehinderd een veilige plaats kunnen bereiken.
Elke uitgang of ontruimingsweg kan in geval van brand onmiddellijk gebruikt worden om het gebouw te verlaten of een veilige plaats te bereiken.
[2 7.2.2 In de lokalen en delen van gebouwen bedoeld in punt 3 van het punt 1.2.1 is de afstand die in geval van evacuatie dient afgelegd te worden niet hoger dan :
- 30 m tot aan een uitgang naar een veilige plaats;
- 45 m tot aan een uitgang naar een veilige plaats wanneer de toegang naar die uitgang via een evacuatieweg of een trappenhuis geschiedt en op voorwaarde dat er niet meer dan 30 m hoeft afgelegd te worden tot aan die evacuatieweg of dat trappenhuis.
Bovendien hebben de wanden van die evacuatieweg en van het trappenhuis een brandweerstand EI 60 en zijn ze uitgerust met brandwerende deuren EI1 30.]2
7.3 Breedte van de uitgangen en ontruimingswegen
```

### fire-safety-royal-decree-1994 p-27d6753db17f3229c5b9ca96 (context by lk-b7ab3df9-84d2-48a5-b79d-0a1934cc000a)

```text
De nuttige breedte van de deuren en ontruimingswegen die uitgeven naar buiten of naar een veilige plaats is minstens gelijk aan 0,8 m. Ze is groter of gelijk aan de vereiste nuttige breedte br berekend volgens bijlage 1, rekening houdende met het maximaal aantal personen die zich in normale omstandigheden in het compartiment bevinden.
Enkel deuren die in de vluchtzin opendraaien komen in aanmerking voor de bepaling van de nuttige breedte.
7.4 Veiligheidssignalering en -verlichting
De uitgangen, ontruimingswegen en brandbeveiligingsmiddelen worden aangeduid met goed waarneembare en herkenbare signalisatie die voldoet aan de bepalingen betreffende de veiligheids- en gezondheidssignalering op het werk. Ze worden uitgerust met een veiligheidsverlichting.
Het volgnummer van elke bouwlaag is duidelijk aangebracht op de overlopen en in ontruimingswegen ter hoogte van trappen en liften.
7.5 Alarm en melding
Alle gebruikers worden tijdig op de hoogte gebracht dat er brand is en dat er mogelijkerwijs tot ontruiming van het gebouw overgegaan moet worden.
De industriegebouwen met een oppervlakte groter dan of gelijk aan 500 m2 dienen daartoe uitgerust te zijn met een gepaste alarminstallatie.
In geval van brand, kunnen de gebruikers de brandweer tijdig verwittigen en kan de brandweer in contact treden met een verantwoordelijke van het industriegebouw.
8 VEILIGHEID VAN DE HULPPLOEGEN
8.1 Bereikbaarheid en toegankelijkheid
8.1.1 Algemeenheden
In de nabijheid van het industriegebouw zijn één of meerdere veilige en doelmatige opstelplaatsen ingericht die te allen tijde gemakkelijk bereikbaar zijn voor de voertuigen van de brandweer.
Het aantal en de ligging van de opstelplaatsen zijn, in akkoord met de bevoegde brandweer, zo bepaald dat :
1° de afstand van de brandweertoegang van het gebouw tot een opstelplaats beperkt is;
2° ten minste de helft van de buitenwanden van gebouwen met een [11 grondoppervlakte]11 groter dan of gelijk aan 2 500 m2 bereikbaar is;
3° alle buitenwanden van gebouwen met een [11 grondoppervlakte]11 groter dan of gelijk aan 5 000 m2 bereikbaar zijn en de toegangswegen daartoe niet doodlopend zijn;
4° het opgestelde voertuig geen schade kan oplopen door de brand.
8.1.2 Verbeterde bereikbaarheid
De toelaatbare oppervlakte van de compartimenten van de industriegebouwen kan voor bepaalde klassen (zie tabel 2) verhoogd worden indien deze compartimenten vlot bereikbaar zijn voor de brandbestrijding.
```

### fire-safety-royal-decree-1994 p-611a2d01d1699e8ef3873114 (context by lk-b7ab3df9-84d2-48a5-b79d-0a1934cc000a)

```text
Art. 3.De test- en klasseringsmethoden bedoeld in de bijlagen bij dit besluit zijn van toepassing zolang zij niet zijn vervangen door technische specificaties geconcretiseerd ter uitvoering [1 van de Verordening (EU) nr. 305/2011, van het Europees parlement en de Raad van 9 maart 2011 tot vaststelling van geharmoniseerde voorwaarden voor het verhandelen van bouwproducten en tot intrekking van Richtlijn 89/106/EEG van de Raad]1.
Wanneer, gedurende diezelfde periode, met de nodige dokumenten wordt bewezen dat een produkt voldoet aan de eisen van onderhavig besluit, overeenkomstig met gelijkwaardige test- en klasseringsmethodes in een andere Lid-Staat van de E.E.G., wordt dit produkt geacht te voldoen aan de technische specificaties vastgesteld in dit besluit.
----------
(1)<KB 2016-12-07/20, art. 3, 009; Inwerkingtreding : 01-04-2017>
```

### fire-safety-royal-decree-1994 p-f0982cac7c39b2b9cf0c5204 (context by lk-b7ab3df9-84d2-48a5-b79d-0a1934cc000a)

```text
8.2 Daken van bijgebouwen.
Indien de beglaasde gevels van een gebouw uitsteken boven bouwwerken, al dan niet met inbegrip van uitspringende daken, luifels, uitkragende delen of andere dergelijke toevoegingen, dan vertonen de eindlaagmaterialen van de dakbedekking van deze bouwwerken de reactie bij brand die bepaald is in punt 8.1 over een afstand, te tellen vanaf de voet van de gevels :
- voor de HG van ten minste 8 m;
- voor de MG en de LG van ten minste 6 m.
8.3 Balkons, galerijen, terrassen
De bekleding van de balkons, galerijen en terrassen vertoont de reactie bij brand die bepaald is in punt 8.1.
[4 Een houten terras op een plat dak wordt verondersteld aan de voorschriften vermeld onder de punt 8.1 te voldoen, met andere woorden aan de klasse BROOF (t1), op voorwaarde dat er aan de volgende voorwaarden voldaan wordt:
- houten terrasplanken: minimale densiteit van 750 kg/m3, dikte van 21 tot 40 mm, minimale breedte van 120 mm, mechanische bevestiging op een houten draagstructuur, evenwijdig met of loodrecht op de dakhelling
- breedte van de voegen tussen de planken: 4 tot 6 mm
- houten draagstructuur: houten onderliggers (minimale densiteit van 750 kg/m3, sectie van 60 x 40 mm), rechtstreeks op het dak geplaatst of met tussenplaatsing van polypropyleen terrasdragers (max. 6 per m2)
- daken onder het houten terras: alle platte daken (helling van 0 tot 20° ) die tot de klasse BROOF (t1) behoren.]4
8.4 [5 ...]5
9. De onderstaande tabel V geeft de klassen weer volgens het in bijlage 5 beschreven classificatiesysteem, die aanvaard kunnen worden voor alle bouwproducten met uitzondering van de vloerbekledingen, ten opzichte van de vereisten van de tabellen I, II, III en IV van de bijlage bij dit besluit. De producten worden beproefd in hun uiteindelijke toepassingsvoorwaarden.
TABEL V
(Tabel niet opgenomen om technische redenen, zie B.St. van 21-09-2012, p. 58557)
10. De onderstaande tabel VI geeft de klassen weer volgens het in bijlage 5 beschreven classificatiesysteem die aanvaard kunnen worden voor de vloerbekledingen, ten opzichte van de voorschriften van de tabellen I, II, III en IV van de bijlage bij dit besluit.
De producten worden beproefd in hun uiteindelijke toepassingsvoorwaarden.
TABEL VI
(Tabel niet opgenomen om technische redenen, zie B.St. van 21-09-2012, p. 58558)
----------
```

### fire-safety-royal-decree-1994 p-0c0fb7880965a83132f48876 (cited by lk-b7ab3df9-84d2-48a5-b79d-0a1934cc000a)

```text
(1)<KB 2022-05-20/16, art. 24, 010; Inwerkingtreding : 01-07-2022>
(2)<KB 2022-05-20/16, art. 27, 010; Inwerkingtreding : 01-07-2022>
(3)<KB 2022-05-20/16, art. 28, 010; Inwerkingtreding : 01-07-2022>
(4)<KB 2022-05-20/16, art. 29, 010; Inwerkingtreding : 01-07-2022>
(5)<KB 2022-05-20/16, art. 30, 010; Inwerkingtreding : 01-07-2022>
Art. N6. BIJLAGE 6. - Industriegebouwen
<Ingevoegd bij KB 2009-03-01/42, art. 7, 007; Inwerkingtreding : 15-08-2009>
1. ALGEMEENHEDEN
1.1 Doelstelling
Deze bijlage bepaalt de eisen waaraan het ontwerp, de bouw en de inrichting van industriegebouwen moeten voldoen om :
a) het ontstaan, de ontwikkeling en de voortplanting van brand te voorkomen;
b) de veiligheid van de aanwezigen te waarborgen;
c) preventief het ingrijpen van de brandweer te vergemakkelijken.
1.2 [1 Toepassingsgebied
1.2.1 Deze bijlage is van toepassing op de volgende op te richten gebouwen en de volgende uitbreidingen van bestaande gebouwen, waarvoor de aanvraag voor de bouw wordt ingediend vanaf 15 augustus 2009 :
1. de industriegebouwen;
2. uitbreidingen die na realisatie een industriegebouw zijn;
3. de lokalen of delen van industriegebouwen waarin niet-industriële activiteiten plaatsvinden en waarvan de totale oppervlakte per compartiment kleiner is dan of gelijk aan 500 m, onder volgende voorwaarden :
- in het compartiment hoofdzakelijk industriële activiteiten plaats vinden; de totale oppervlakte van de lokalen voor industriële activiteit is groter dan de overblijvende oppervlakte van het compartiment;
- de niet-industriële activiteiten in deze lokalen de industriële activiteiten in hetzelfde gebouw ondersteunen;
```

### fire-safety-royal-decree-1994 p-fcc659e703cd72986f0939b7 (cited by lk-b7ab3df9-84d2-48a5-b79d-0a1934cc000a)

```text
- deze lokalen zich niet onder het evacuatieniveau bevinden;
- het compartiment waarin niet-industriële activiteiten plaats vinden, is niet bestemd voor nachtbezetting;
- het gebouw uitgerust is met een automatische branddetectie-installatie van het type [3 totale]3 bewaking en een alarminstallatie;
- de lokalen waarin niet-industriële activiteiten plaatsvinden, voldoen aan dezelfde voorschriften als diegene die voortvloeien uit de industriële activiteiten in hetzelfde compartiment, met uitzondering van in voorkomend geval de rook- en warmteafvoerinstallatie.
- de evacuatie van die lokalen met niet-industriële activiteiten gebeurt overeenkomstig punt 7.2.2.
1.2.2 Uitgesloten van het toepassingsgebied van deze bijlage zijn echter :
1. de industriegebouwen met slechts één bouwlaag, waarvan de totale oppervlakte kleiner dan of gelijk aan 100 m is;
2. de industriële installaties en industriële activiteiten die niet in gebouwen gelegen zijn;
3. de delen van industriegebouwen, waarin geen industriële activiteiten plaats vinden en waarvan de totale oppervlakte van de bouwlagen per compartiment groter is dan 100 m, behalve de delen van industriegebouwen bedoeld in punt 3 van het voormelde punt 1.2.1;
4. de lokalen of delen van gebouwen bedoeld in punt 3 van het punt 0.2.1 van de bijlagen 2, 2/1, 3, 3/1, 4 en 4/1.]1
2. INDELING VAN DE INDUSTRIEGEBOUWEN
De industriegebouwen of delen daarvan kunnen in functie van de maatgevende brandbelasting qfi,d, ingedeeld worden in de volgende klassen :
Klasse Aqfi,d = 350 MJ/m2
Klasse B 350 MJ/m2 < qfi,d = 900 MJ/m2
Klasse C 900 MJ/m2 < qfi,d
Een industriegebouw of delen daarvan, opgericht voor een bepaalde maatgevende brandbelasting of klasse, mag enkel gebruikt worden voor activiteiten met dezelfde of een lagere maatgevende brandbelasting of voor activiteiten die leiden tot de indeling in dezelfde klasse of een klasse met een lagere maatgevende brandbelasting.
Als een industriegebouw uit meerdere compartimenten bestaat, kan voor ieder compartiment afzonderlijk de overeenstemmende maatgevende brandbelasting of klasse worden bepaald en blijven de bijhorende voorschriften beperkt tot het desbetreffende compartiment.
De bouwheer bepaalt de klasse en eventueel de maatgevende brandbelasting waarin het industriegebouw of delen ervan met betrekking tot de brandbelasting worden ingedeeld.
Bij ontstentenis hiervan, wordt automatisch verondersteld dat het gebouw niet uitsluitend voor opslag wordt gebruikt en tot klasse C behoort.
3. STRUCTURELE ELEMENTEN EN GROOTTE VAN HET COMPARTIMENT
```

### fire-safety-royal-decree-1994 p-41c512336d42681b83131b97 (context by lk-b7ab3df9-84d2-48a5-b79d-0a1934cc000a)

```text
3.1 Stabiliteit bij brand van de structurele elementen
Bij de bepaling van de stabiliteit bij brand van de structurele elementen houdt men rekening met de algemene stabiliteit van het gebouw en de invloed van de structurele elementen op elkaar. Daarbij houdt men rekening met de uitzettingen en vervormingen van de structurele elementen ten gevolge van de blootstelling aan de brand.
De minimale brandweerstand van de structurele elementen type I is :
1° voor een gebouw of deel ervan van klasse A : R 60;
2° voor een gebouw of deel ervan van klasse B of C : R 120.
De structurele elementen type II mogen bij een blootstelling aan de standaard temperatuur-tijdkromme, bepaald in NBN EN 1363-1, niet bezwijken binnen een tijdspanne gelijk aan de equivalente tijdsduur te,d, bepaald op basis van de norm NBN EN 1991-1-2:2003, waarbij deltaq1 bepaald is op basis van een aanvaardbare faalkans van instorting gelijk aan 10-3 per jaar.
De brandweerstand van tussenvloeren en hun draagstructuur is ten minste gelijk aan R 30.
3.2 Grootte van de compartimenten
De oppervlakte van een industriegebouw of van een compartiment daarvan wordt beperkt zodat de totale brandbelasting per compartiment kleiner is dan of gelijk aan 5700 GJ. Indien dit gebouw gesprinklerd is bedraagt deze 34 200 GJ.
De maximaal toelaatbare oppervlakte wordt bepaald door deling van bovenvermelde energiewaarden door de maatgevende brandbelasting.
Indien in het compartiment meerdere tussenvloeren zijn, wordt de maximaal toelaatbare oppervlakte van een compartiment verminderd door vermenigvuldiging met de waarden uit tabel 1a.
(Beeld niet opgenomen om technische redenen, zie B.St. van 15-07-2009, p. 49391)
Tabel 1a - Reductiefactoren voor de toelaatbare oppervlakte van een compartiment in functie van het aantal tussenvloeren in het compartiment
Indien het gebouw of bouwdeel uit meerdere boven elkaar gelegen compartimenten bestaat, wordt de maximaal toelaatbare oppervlakte van een compartiment verminderd door vermenigvuldiging met de waarden uit tabel 1b.
(Beeld niet opgenomen om technische redenen, zie B.St. van 15-07-2009, p. 49392)
Tabel 1b - Reductiefactoren voor de toelaatbare oppervlakte van een compartiment
3.3 Typeoplossingen
Een industriegebouw met slechts één bouwlaag, of de compartimenten van dat gebouw, wordt (worden) verondersteld aan de voorschriften vermeld onder de punten 3.1 en 3.2 te voldoen als de oppervlakte ervan kleiner is dan of gelijk aan de maximaal toelaatbare oppervlakte zoals bepaald in tabel 2. Deze oppervlakte is functie van de klasse, de brandweerstand van de structurele elementen en het al dan niet aanwezig zijn van een sprinklerinstallatie.
De brandweerstand van de structurele elementen is deze van het structureel element met de laagste brandweerstand.
(Beeld niet opgenomen om technische redenen, zie B.St. van 15-07-2009, p. 49392)
```

### fire-safety-royal-decree-1994 p-d49c680e04eff7146a085b71 (cited by lk-b7ab3df9-84d2-48a5-b79d-0a1934cc000a)

```text
De volgende voorwaarden worden nageleefd :
1° het terrein waarop het gebouw gelegen is, is bereikbaar langs twee onafhankelijke ingangen; deze ingangen zijn op het perceel met elkaar verbonden door een toegangsweg voor de brandweer;
2° minstens de helft van de wanden van het compartiment zijn buitenwanden die bereikbaar zijn voor de brandweer.
8.2 Blusmiddelen en bluswatervoorziening
8.2.1 Blusmiddelen
In het industriegebouw zijn voldoende aangepaste blusmiddelen aanwezig. De aard en de hoeveelheid worden in overleg met de territoriaal bevoegde brandweer bepaald door de exploitant in functie van de aard en de omvang van het brandrisico.
8.2.2 Bluswatervoorziening
In de onmiddellijke nabijheid van het industriegebouw beschikt de brandweer over een primaire bluswatervoorziening die snel door de brandweer kan gebruikt worden.
Deze primaire bluswatervoorziening kan, in overleg met de brandweer, aangevuld worden met een secundaire en eventueel tertiaire bluswatervoorziening.
8.3 Monodisciplinaire interventieplannen
Indien de territoriaal bevoegde brandweer daarom verzoekt, dient de exploitant van het industriegebouw de nodige informatie ter beschikking te stellen van de brandweer voor de opmaak van een interventieplan voor het industriegebouw.]1
----------
(1)<KB 2016-12-07/20, art. 91, 009; Inwerkingtreding : 01-04-2017>
(2)<KB 2016-12-07/20, art. 92, 009; Inwerkingtreding : 01-04-2017>
(3)<KB 2022-05-20/16, art. 31, 010; Inwerkingtreding : 01-07-2022>
(4)<KB 2022-05-20/16, art. 35, 010; Inwerkingtreding : 01-07-2022>
(5)<KB 2022-05-20/16, art. 36, 010; Inwerkingtreding : 01-07-2022>
(6)<KB 2022-05-20/16, art. 37, 010; Inwerkingtreding : 01-07-2022>
(7)<KB 2022-05-20/16, art. 38, 010; Inwerkingtreding : 01-07-2022>
(8)<KB 2022-05-20/16, art. 39, 010; Inwerkingtreding : 01-07-2022>
```

### fire-safety-royal-decree-1994 p-e99e147582f9239107ca3408 (context by lk-b7ab3df9-84d2-48a5-b79d-0a1934cc000a)

```text
(9)<KB 2022-05-20/16, art. 40, 010; Inwerkingtreding : 01-07-2022>
(10)<KB 2022-05-20/16, art. 42, 010; Inwerkingtreding : 01-07-2022>
(11)<KB 2022-05-20/16, art. 48, 010; Inwerkingtreding : 01-07-2022>
Art. N7. Bijlage 7. Gemeenschappelijke bepalingen.
<Ingevoegd bij KB 2012-07-12/38, art. 24, 008; Inwerkingtreding : 01-12-2012>
0 ALGEMEEN
0.1 Toepassingsgebied
Deze bijlage bevat voorschriften die van toepassing zijn op de lage, middelhoge en hoge gebouwen en op industriegebouwen.
0.2 Platen
Platen 7.1a en 7.1b - Doorvoeringen van bouwelementen
Plaat 7.2 - Doorvoeringen van bouwelementen
Plaat 7.3 - Doorvoeringen van bouwelementen
Plaat 7.4 - Doorvoeringen van bouwelementen
[2 Plaat 7.5 - Relatieve positie van luchtinlaten en luchtuitlaten (principeschema's)
Plaat 7.6 - Groendaken]2
(Figuren niet opgenomen om technische redenen, zie B.St. van 21-09-2012, p. 58559)
1 DE DOORVOERINGEN VAN BOUWELEMENTEN
1.1 Toepassingsgebied
De bepalingen van het huidige hoofdstuk zijn van toepassing op de doorvoeringen doorheen bouwelementen van leidingen voor fluïda, vaste stoffen, elektriciteit of elektromagnetische golven, die de vereiste weerstand tegen brand van deze elementen niet nadelig mogen beïnvloeden.
Deze bepalingen zijn niet van toepassing op de luchtkanalen, verluchtingskokers, rookkanalen en brandwerende kleppen.
```

