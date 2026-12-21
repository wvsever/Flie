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
  "detail": "run by the remote factory executor at 7902ae6280dd07f5c3c77bda397380e9e32bfe62"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.2,
  "detail": "run by the remote factory executor at 7902ae6280dd07f5c3c77bda397380e9e32bfe62"
 }
]
```

## lk-3501f74a-a678-4631-9af7-6079f299a940

- inputSha256: `d573022859bf64ef5a73b3bee59793baf1f04af95878c9a86e1f36dbf7855493`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-359f385f40dd028264388649 (context), flemish-energy-decree-2009/p-e1bc26c3e56e703d85518654 (cited), flemish-energy-decree-2009/p-7153d2f9e444baefce59eefe (cited), flemish-energy-decree-2009/p-050491e89b7a12b7403fd199 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-3501f74a-a678-4631-9af7-6079f299a940","kind":"reference","title":"EPB declarant airflow deviation measurement rules","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-e1bc26c3e56e703d85518654","versionId":"1490045","versionStart":"2023-12-17","quote":"°Als het toevoerdebiet met buitenlucht gerealiseerd moet worden, wordt er echter alleen gesommeerd over de toevoervoorzieningen die buitenlucht binnen brengen"},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-e1bc26c3e56e703d85518654","versionId":"1490045","versionStart":"2023-12-17","quote":"° Als de regelkarakteristieken van een regelbare toevoeropening niet voldoen aan de gestelde eisen, dan wordt het toevoerdebiet gelijkgesteld aan nul voor die opening."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-e1bc26c3e56e703d85518654","versionId":"1490045","versionStart":"2023-12-17","quote":"° Het debiet van regelbare doorstroomopeningen wordt niet meegerekend."},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-e1bc26c3e56e703d85518654","versionId":"1490045","versionStart":"2023-12-17","quote":"° Het debiet van een spleet onder een deur, in m3/h, wordt gegeven door:"},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-e1bc26c3e56e703d85518654","versionId":"1490045","versionStart":"2023-12-17","quote":"3600 . Aspleet, aangifte voor een drukverschil van 2 Pa"},{"id":"e6","sourceId":"flemish-energy-decree-2009","passageId":"p-e1bc26c3e56e703d85518654","versionId":"1490045","versionStart":"2023-12-17","quote":"8000 . Aspleet, aangifte voor een drukverschil van 10 Pa"},{"id":"e7","sourceId":"flemish-energy-decree-2009","passageId":"p-e1bc26c3e56e703d85518654","versionId":"1490045","versionStart":"2023-12-17","quote":"Aspleet, aangifte de in de EPB-aangifte opgegeven sectie van de deurspleet, in m2."},{"id":"e8","sourceId":"flemish-energy-decree-2009","passageId":"p-e1bc26c3e56e703d85518654","versionId":"1490045","versionStart":"2023-12-17","quote":"° Als in een ruimte met residentiële bestemming er verplichte afvoer rechtstreeks naar buiten is, dan worden voor de bepaling van het toevoerdebiet alleen de doorstroomopeningen (inclusief spleten van binnendeuren) beschouwd. Als de verticale scheidingsconstructies van de ruimte echter alleen grenzen aan een garage, een gemeenschappelijke gang of trappenhuis, een huisvuilkoker of verzamelruimte voor huisvuil, een liftkoker, een stookplaats, een gasmeterruimte of een brandstofopslagplaats, dan worden voor de bepaling van het toevoerdebiet ook andere toevoeropeningen beschouwd."},{"id":"e9","sourceId":"flemish-energy-decree-2009","passageId":"p-e1bc26c3e56e703d85518654","versionId":"1490045","versionStart":"2023-12-17","quote":"1.4.2. Afvoervoorzieningen"},{"id":"e10","sourceId":"flemish-energy-decree-2009","passageId":"p-e1bc26c3e56e703d85518654","versionId":"1490045","versionStart":"2023-12-17","quote":"Als in de EPB-aangifte wordt opgegeven dat het totale afvoerdebiet in een ruimte kleiner is dan de minimumwaarde zoals die op basis van de EPB-eis voor die ruimte is bepaald in de EPB-aangifte, wordt de overeenkomstige afwijking voor de afvoer in die ruimte, uitgedrukt in m3/h, als volgt bepaald:"},{"id":"e11","sourceId":"flemish-energy-decree-2009","passageId":"p-e1bc26c3e56e703d85518654","versionId":"1490045","versionStart":"2023-12-17","quote":"Vafvoer, min, aangifte – Vafvoer, aangifte"},{"id":"e12","sourceId":"flemish-energy-decree-2009","passageId":"p-e1bc26c3e56e703d85518654","versionId":"1490045","versionStart":"2023-12-17","quote":"Vafvoer, min, aangifte het opgelegde minimale afvoerdebiet voor die ruimte zoals dat op basis van de EPB-eis voor die ruimte is bepaald in de EPB-aangifte, in m3/h;"},{"id":"e13","sourceId":"flemish-energy-decree-2009","passageId":"p-e1bc26c3e56e703d85518654","versionId":"1490045","versionStart":"2023-12-17","quote":"Vafvoer, aangifte het in de EPB-aangifte opgegeven totale afvoerdebiet in die ruimte, bepaald zoals hieronder nader vastgelegd, in m3/h."},{"id":"e14","sourceId":"flemish-energy-decree-2009","passageId":"p-e1bc26c3e56e703d85518654","versionId":"1490045","versionStart":"2023-12-17","quote":"° Er wordt gesommeerd over alle luchtafvoervoorzieningen in die ruimte;"},{"id":"e15","sourceId":"flemish-energy-decree-2009","passageId":"p-e1bc26c3e56e703d85518654","versionId":"1490045","versionStart":"2023-12-17","quote":"° Als er afvoer rechtstreeks naar buiten gerealiseerd moet worden, wordt er echter alleen gesommeerd over de afvoervoorzieningen die de lucht rechtstreeks naar buiten lozen."},{"id":"e16","sourceId":"flemish-energy-decree-2009","passageId":"p-e1bc26c3e56e703d85518654","versionId":"1490045","versionStart":"2023-12-17","quote":"° Voor het debiet van een regelbare afvoeropening en bijbehorend afvoerkanaal geldt:"},{"id":"e17","sourceId":"flemish-energy-decree-2009","passageId":"p-e1bc26c3e56e703d85518654","versionId":"1490045","versionStart":"2023-12-17","quote":"- Als de regelkarakteristieken van de regelbare afvoeropening niet voldoen aan de gestelde eisen, dan wordt het afvoerdebiet gelijk gesteld aan nul."},{"id":"e18","sourceId":"flemish-energy-decree-2009","passageId":"p-7153d2f9e444baefce59eefe","versionId":"1490045","versionStart":"2023-12-17","quote":"- Zoniet dient het minimum genomen te worden van volgende debieten:"},{"id":"e19","sourceId":"flemish-energy-decree-2009","passageId":"p-7153d2f9e444baefce59eefe","versionId":"1490045","versionStart":"2023-12-17","quote":"° enerzijds het in de EPB-aangifte opgegeven nominale debiet van de regelbare afvoeropening"},{"id":"e20","sourceId":"flemish-energy-decree-2009","passageId":"p-7153d2f9e444baefce59eefe","versionId":"1490045","versionStart":"2023-12-17","quote":"° anderzijds het debiet van het bijbehorende afvoerkanaal, berekend als"},{"id":"e21","sourceId":"flemish-energy-decree-2009","passageId":"p-7153d2f9e444baefce59eefe","versionId":"1490045","versionStart":"2023-12-17","quote":"3600 . Aafvoerkanaal, aangifte"},{"id":"e22","sourceId":"flemish-energy-decree-2009","passageId":"p-7153d2f9e444baefce59eefe","versionId":"1490045","versionStart":"2023-12-17","quote":"Aafvoerkanaal, aangifte de in de EPB-aangifte opgegeven sectie van het afvoerkanaal, in m2."},{"id":"e23","sourceId":"flemish-energy-decree-2009","passageId":"p-7153d2f9e444baefce59eefe","versionId":"1490045","versionStart":"2023-12-17","quote":"° Het debiet van regelbare doorstroomopeningen wordt niet meegerekend."},{"id":"e24","sourceId":"flemish-energy-decree-2009","passageId":"p-7153d2f9e444baefce59eefe","versionId":"1490045","versionStart":"2023-12-17","quote":"° Het debiet van een spleet onder een deur, in m3/h, wordt gegeven door:"},{"id":"e25","sourceId":"flemish-energy-decree-2009","passageId":"p-7153d2f9e444baefce59eefe","versionId":"1490045","versionStart":"2023-12-17","quote":"3600 . Aspleet, aangifte voor een drukverschil van 2 Pa"},{"id":"e26","sourceId":"flemish-energy-decree-2009","passageId":"p-7153d2f9e444baefce59eefe","versionId":"1490045","versionStart":"2023-12-17","quote":"8000 . Aspleet, aangifte voor een drukverschil van 10 Pa"},{"id":"e27","sourceId":"flemish-energy-decree-2009","passageId":"p-7153d2f9e444baefce59eefe","versionId":"1490045","versionStart":"2023-12-17","quote":"Aspleet, aangifte de in de EPB-aangifte opgegeven sectie van de deurspleet, in m2."},{"id":"e28","sourceId":"flemish-energy-decree-2009","passageId":"p-7153d2f9e444baefce59eefe","versionId":"1490045","versionStart":"2023-12-17","quote":"° In een ruimte met residentiële bestemming waar verplichte toevoer van buitenlucht is en in een woonkamer of analoge ruimte, worden voor de bepaling van het afvoerdebiet alleen de doorstroomopeningen (inclusief spleten van binnendeuren) beschouwd. Als de verticale scheidingsconstructies van de ruimte echter alleen grenzen aan een garage, een gemeenschappelijke gang of trappenhuis, een huisvuilkoker of verzamelruimte voor huisvuil, een liftkoker, een stookplaats, een gasmeterruimte of een brandstofopslagplaats, dan worden voor de bepaling van het afvoerdebiet ook andere afvoeropeningen beschouwd."}],"actor":{"text":"Authority calculating administrative fine for EPB declarant","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12","e13","e14","e15","e16","e17","e18","e19","e20","e21","e22","e23","e24","e25","e26","e27","e28"]},"action":{"text":"For declared exhaust below required minimum determine deviation as minimum required minus declared exhaust in cubic metres per hour; apply specified inclusion rules, zero noncompliant adjustable openings and use minimum of nominal opening flow and associated duct flow for compliant adjustable exhaust openings.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12","e13","e14","e15","e16","e17","e18","e19","e20","e21","e22","e23","e24","e25","e26","e27","e28"]},"conditions":[{"text":"Apply room-specific outdoor-air and direct-exhaust requirements and specified residential transfer-opening cases.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12","e13","e14","e15","e16","e17","e18","e19","e20","e21","e22","e23","e24","e25","e26","e27","e28"]}],"exceptions":[{"text":"Do not count adjustable transfer opening flow; apply listed exceptions to room-opening selection.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12","e13","e14","e15","e16","e17","e18","e19","e20","e21","e22","e23","e24","e25","e26","e27","e28"]}],"quantities":[{"text":"Door gap flow in m3/h equals 3,600 times declared gap area in m2 at 2 Pa or 8,000 times area at 10 Pa; associated exhaust duct flow equals 3,600 times declared duct area in m2.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12","e13","e14","e15","e16","e17","e18","e19","e20","e21","e22","e23","e24","e25","e26","e27","e28"]}],"limitations":["Annex part 1 sections 1.4.1 and 1.4.2; supply rules here are partial because preceding block range is not assigned.","Archived wording only; verify authentic publication, operative dates, cross-references, calculation notation, units and implementing provisions. Evidence extraction preserves flattened text, not mathematical layout. Independent legal and technical review required; not an executable rule."]}
```

## lk-3565b1c6-40ce-4054-bf63-3d5a46741e75

- inputSha256: `0cf7652df5cc86bfdd069706f4b42809aa0f3e717855251033393c997f5672a5`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-95d4c23ffd5b0907046058fe (context), flemish-energy-decree-2009/p-294f421eeadaef2f1c814406 (cited), flemish-energy-decree-2009/p-1d66bafffb7190909ca0425c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-3565b1c6-40ce-4054-bf63-3d5a46741e75","kind":"reference","title":"Household continuity of electricity and gas supply","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-294f421eeadaef2f1c814406","versionId":"1278019","versionStart":"2016-01-01","quote":"Behoudens de gevallen, vermeld in artikel 6.1.2, heeft iedere huishoudelijke afnemer recht op een ononderbroken toevoer van elektriciteit en aardgas."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-294f421eeadaef2f1c814406","versionId":"1278019","versionStart":"2016-01-01","quote":"De kosten voor de levering van elektriciteit en aardgas komen steeds ten laste van de huishoudelijke afnemer."}],"actor":{"text":"Household customer","evidenceIds":["e1","e2"]},"action":{"text":"Has right to uninterrupted supply of electricity and natural gas; bears costs of supply.","evidenceIds":["e1","e2"]},"exceptions":[{"text":"Cases under article 6.1.2.","evidenceIds":["e1","e2"]}],"limitations":["Article 6.1.1. Not a right to free energy; read with disconnection safeguards.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-35b8c2c7-bff7-48aa-9cf0-532d803ffaf2

- inputSha256: `1b303a69197777f6678ec41a5082c5f157a9daa444afba2d70f8693d441eef25`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-ae2c6ee1ead0cc06440ac38a (context), flemish-energy-decree-2009/p-ce7065308e12b40aa09a75e6 (cited), flemish-energy-decree-2009/p-8f33276fa77a1246790011bd (context)

```json
{"schemaVersion":"1.1.0","id":"lk-35b8c2c7-bff7-48aa-9cf0-532d803ffaf2","kind":"reference","title":"Electromobility requirements for new or extensively renovated parking buildings","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-ce7065308e12b40aa09a75e6","versionId":"1409363","versionStart":"2020-12-05","quote":"De Vlaamse Regering bepaalt de eisen inzake elektromobiliteit waaraan nieuwe gebouwen en parkeergebouwen met meer dan tien parkeerplaatsen en gebouwen en parkeergebouwen die een ingrijpende renovatie ondergaan met meer dan tien parkeerplaatsen moeten voldoen."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-ce7065308e12b40aa09a75e6","versionId":"1409363","versionStart":"2020-12-05","quote":"De Vlaamse Regering bepaalt wie verantwoordelijk is om te voldoen aan de eisen, vermeld in het eerste lid."}],"actor":{"text":"Flemish Government.","evidenceIds":["e1","e2"]},"action":{"text":"Determine electromobility requirements and responsible parties.","evidenceIds":["e1","e2"]},"conditions":[{"text":"New buildings or parking buildings and buildings or parking buildings undergoing major renovation.","evidenceIds":["e1","e2"]}],"quantities":[{"text":"More than ten parking spaces.","evidenceIds":["e1","e2"]}],"limitations":["Article 11/1.1.1 §1; actual charging point counts, conduit requirements, exemptions (§3), responsible party and implementing provisions require verification.","Archived source wording only. Verify authentic publication, later amendments, effective dates, related provisions and actual applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-366ce029-c94c-4054-b823-5a69795ba29b

- inputSha256: `14138cf67e76c2d744cb901233288f6d57c0782a88e456d646bfd2c0246049c0`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-534851e61df5c0ac2c57b980 (context), flemish-energy-decree-2009/p-278911e944d21fbaf2cf93db (cited), flemish-energy-decree-2009/p-dc88555836c15db2327c9721 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-366ce029-c94c-4054-b823-5a69795ba29b","kind":"financial","title":"Free regulated energy tariff comparison for smaller businesses","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-278911e944d21fbaf2cf93db","versionId":"1507373","versionStart":"2025-01-01","quote":"De Vlaamse Nutsregulator stelt op zijn website een vergelijkingsinstrument ter beschikking waarmee het aanbod van de leveranciers aan huishoudelijke afnemers en ondernemingen met een verwacht jaarlijks elektriciteitsverbruik van minder dan 100.000 kWh en een verwacht jaarlijks aardgasverbruik van minder dan 150.000 kWh, gratis vergeleken kan worden."}],"actor":{"text":"Flemish Utilities Regulator","evidenceIds":["e1"]},"action":{"text":"Make a free energy supplier comparison tool available for households and enterprises within the consumption thresholds.","evidenceIds":["e1"]},"quantities":[{"text":"Expected annual electricity consumption <100,000 kWh and expected annual gas consumption <150,000 kWh.","evidenceIds":["e1"]}],"limitations":["Article 4.4.3: not a promise of savings; verify available instrument and scope.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-36a0bcb2-7751-40f3-af19-e7a1db612c1c

- inputSha256: `ba99ca09611dcd3f6a353bfea717447899eafed1e206555aa9d04102b524ffda`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-5fe265e27ad2c0fee6a192e8 (context), flemish-energy-decree-2009/p-9db00e05cf8d7cf30f223c69 (cited), flemish-energy-decree-2009/p-35218e4af3ce3dedd082daad (context)

```json
{"schemaVersion":"1.1.0","id":"lk-36a0bcb2-7751-40f3-af19-e7a1db612c1c","kind":"reference","title":"Statutory grant portal applicant and building data categories","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-9db00e05cf8d7cf30f223c69","versionId":"1504095","versionStart":"2024-05-27","quote":"§ 3. In het kader van het unieke loket, vermeld in paragraaf 1, kunnen de volgende persoonsgegevens of categorieën van persoonsgegevens opgevraagd en verwerkt worden:"},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-9db00e05cf8d7cf30f223c69","versionId":"1504095","versionStart":"2024-05-27","quote":"1° de volgende gegevens over de premieaanvrager of de persoon namens wie de premie wordt aangevraagd:"},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-9db00e05cf8d7cf30f223c69","versionId":"1504095","versionStart":"2024-05-27","quote":"a) het huidige adres en de vorige adressen en de contactgegevens;"},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-9db00e05cf8d7cf30f223c69","versionId":"1504095","versionStart":"2024-05-27","quote":"b) de gezinssamenstelling, de personen ten laste en de personen die samenwonen met de persoon namens wie de premie wordt aangevraagd;"},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-9db00e05cf8d7cf30f223c69","versionId":"1504095","versionStart":"2024-05-27","quote":"c) de handicap van de persoon namens wie de premie wordt aangevraagd, of van de personen die samenwonen met de persoon namens wie de premie wordt aangevraagd;"},{"id":"e6","sourceId":"flemish-energy-decree-2009","passageId":"p-9db00e05cf8d7cf30f223c69","versionId":"1504095","versionStart":"2024-05-27","quote":"d) de burgerlijke staat;"},{"id":"e7","sourceId":"flemish-energy-decree-2009","passageId":"p-9db00e05cf8d7cf30f223c69","versionId":"1504095","versionStart":"2024-05-27","quote":"2° de volgende gegevens over het inkomen van de persoon namens wie de premie wordt aangevraagd, of het inkomen van de personen met wie de persoon samenwoont namens wie de premie wordt aangevraagd, voor de premies waar een inkomensgrens van toepassing is:"},{"id":"e8","sourceId":"flemish-energy-decree-2009","passageId":"p-9db00e05cf8d7cf30f223c69","versionId":"1504095","versionStart":"2024-05-27","quote":"a) het gezamenlijk belastbaar inkomen;"},{"id":"e9","sourceId":"flemish-energy-decree-2009","passageId":"p-9db00e05cf8d7cf30f223c69","versionId":"1504095","versionStart":"2024-05-27","quote":"b) het afzonderlijk belastbaar inkomen;"},{"id":"e10","sourceId":"flemish-energy-decree-2009","passageId":"p-9db00e05cf8d7cf30f223c69","versionId":"1504095","versionStart":"2024-05-27","quote":"c) het leefloon;"},{"id":"e11","sourceId":"flemish-energy-decree-2009","passageId":"p-9db00e05cf8d7cf30f223c69","versionId":"1504095","versionStart":"2024-05-27","quote":"d) de inkomensvervangende tegemoetkoming aan personen met een handicap;"},{"id":"e12","sourceId":"flemish-energy-decree-2009","passageId":"p-9db00e05cf8d7cf30f223c69","versionId":"1504095","versionStart":"2024-05-27","quote":"e) de beroepsinkomsten die van belasting vrijgesteld zijn, uit het buitenland of verworven bij een Europese of internationale instelling;"},{"id":"e13","sourceId":"flemish-energy-decree-2009","passageId":"p-9db00e05cf8d7cf30f223c69","versionId":"1504095","versionStart":"2024-05-27","quote":"3° de zakelijke rechten waarvan de persoon namens wie de premie wordt aangevraagd, houder is;"},{"id":"e14","sourceId":"flemish-energy-decree-2009","passageId":"p-9db00e05cf8d7cf30f223c69","versionId":"1504095","versionStart":"2024-05-27","quote":"4° de volgende gegevens over het gebouw of de energieopwekkingsinstallatie waarvoor een premie wordt aangevraagd:"},{"id":"e15","sourceId":"flemish-energy-decree-2009","passageId":"p-9db00e05cf8d7cf30f223c69","versionId":"1504095","versionStart":"2024-05-27","quote":"a) de aard;"},{"id":"e16","sourceId":"flemish-energy-decree-2009","passageId":"p-9db00e05cf8d7cf30f223c69","versionId":"1504095","versionStart":"2024-05-27","quote":"b) de ligging;"},{"id":"e17","sourceId":"flemish-energy-decree-2009","passageId":"p-9db00e05cf8d7cf30f223c69","versionId":"1504095","versionStart":"2024-05-27","quote":"c) de ouderdom;"},{"id":"e18","sourceId":"flemish-energy-decree-2009","passageId":"p-9db00e05cf8d7cf30f223c69","versionId":"1504095","versionStart":"2024-05-27","quote":"d) de eigendom of zakelijke rechten die erop zijn gevestigd;"},{"id":"e19","sourceId":"flemish-energy-decree-2009","passageId":"p-9db00e05cf8d7cf30f223c69","versionId":"1504095","versionStart":"2024-05-27","quote":"e) de EAN-code van het toegangspunt;"},{"id":"e20","sourceId":"flemish-energy-decree-2009","passageId":"p-9db00e05cf8d7cf30f223c69","versionId":"1504095","versionStart":"2024-05-27","quote":"f) het energieprestatiecertificaat;"}],"actor":{"text":"Statutory grant portal processing actors","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12","e13","e14","e15","e16","e17","e18","e19","e20"]},"action":{"text":"May request and process specified applicant/household data, income data where income limit applies, property rights and building or generation-installation attributes, including EAN and EPC.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12","e13","e14","e15","e16","e17","e18","e19","e20"]},"conditions":[{"text":"Relevant grant application and statutory processing scope; income categories only for grants subject to income limit.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12","e13","e14","e15","e16","e17","e18","e19","e20"]}],"limitations":["Article 12.6.1 §3 points 1–4. Read with points 5–6 and statutory limitations on disability status, necessity, authorised personnel, legal basis and security. No private collection right inferred.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-37c6c3a9-a922-4718-b153-5e1c4d9d92a8

- inputSha256: `4982a2bb9e8dc5001728319cbb38e68edd70fa9fdd9cdb60fb03bef73798d1ed`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-d1c469c6587af2b12a81e5a4 (context), flemish-energy-decree-2009/p-1efe61c28f2d8c5a7b11cbe0 (cited), flemish-energy-decree-2009/p-f28ad64ee1298d5f55e8ca7d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-37c6c3a9-a922-4718-b153-5e1c4d9d92a8","kind":"reference","title":"Flemish renovation obligations after property transactions and succession","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-1efe61c28f2d8c5a7b11cbe0","versionId":"1540861","versionStart":"2026-09-01","quote":"§ 1. De Vlaamse Regering kan bepalen dat residentiële gebouwen en niet-residentiële gebouwen of gebouweenheden bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, of bij het vestigen of overdragen van een opstalrecht of erfpacht op een residentieel gebouw of niet-residentieel gebouw of de niet-residentiële gebouweenheid, binnen een gestelde termijn na het verlijden van de authentieke akte aan een minimaal energieprestatieniveau voldoen. De Vlaamse Regering kan hier ook een reeks van aparte eisen, maatregelen en type-renovatiewerken bepalen die daarbij als een minimum binnen die termijn moeten worden uitgevoerd. Als er een minimaal energieprestatieniveau opgelegd wordt aan een gebouw of gebouweenheid, kan de Vlaamse Regering bepalen dat dat energiepresta-tieniveau behaald kan worden op een groep van gebouwen of gebouweenhe-den, ook als die gebouwen of gebouweenheden niet betrokken waren in een notariële overdracht in volle eigendom of het vestigen of overdragen van een opstalrecht of erfpachtrecht."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-1efe61c28f2d8c5a7b11cbe0","versionId":"1540861","versionStart":"2026-09-01","quote":"De uitvoering van de verplichting, vermeld in het eerste lid, wordt opgelegd aan respectievelijk de eigenaar, de opstalhouder, of de erfpachter. In geval na de verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom van, of de vestiging of overdracht van een opstalrecht of erfpacht op het residentieel gebouw of niet-residentieel gebouw of de niet-residentiële gebouweenheid gedurende de looptijd van deze verplichting die op het gebouw of de gebouweenheid rust:"},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-1efe61c28f2d8c5a7b11cbe0","versionId":"1540861","versionStart":"2026-09-01","quote":"1° het residentieel gebouw of niet-residentieel gebouw of de niet-residentiële gebouweenheid wordt geërfd, dan gaat de verplichting over op de erfgenaam of legataris. De erfgenaam of de legataris moet dan binnen de resterende termijn voldoen aan het minimaal energieprestatieniveau dat de erflater diende te halen;"},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-1efe61c28f2d8c5a7b11cbe0","versionId":"1540861","versionStart":"2026-09-01","quote":"2° het residentieel gebouw of niet-residentieel gebouw of de niet-residentiële gebouweenheid wordt verkocht, geruild, geschonken of ingebracht in een rechtspersoon in volle eigendom, of een opstalrecht of erfpacht wordt erop gevestigd, dan gaat de verplichting over op de nieuwe eigenaar of de erfpachter of opstalhouder. De nieuwe eigenaar, de erfpachter of de opstalhouder moet dan binnen de resterende termijn voldoen aan het minimaal energieprestatieniveau dat de oorspronkelijke eigenaar, erfpachtgever of opstalgever zelf diende te halen. Indien het te behalen minimaal energieprestatieniveau sindsdien werd verstrengd rust bijkomend op de nieuwe eigenaar, erfpachter of de opstalhouder de verplichting om binnen een gestelde termijn na het verlijden van de authentieke akte aan dat verstrengde minimaal energieprestatieniveau te voldoen."},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-1efe61c28f2d8c5a7b11cbe0","versionId":"1540861","versionStart":"2026-09-01","quote":"In geval een rechtspersoon wordt gesplitst of indien een rechtspersoon fusioneert met, of wordt overgenomen door een andere rechtspersoon, dan ontstaat door die splitsing, fusie of overneming voor de gebouwen van die rechtspersonen echter geen verplichting, vermeld in het eerste lid. Indien er voorafgaand aan de splitsing, de fusie of de overneming op een gebouw van een van die rechtspersonen echter reeds een verplichting, vermeld in het eerste lid, van toepassing was, dan voldoet de rechtsopvolger binnen de resterende termijn aan het minimaal energieprestatieniveau dat de rechtspersoon die fusioneerde, splitste of werd overgenomen en tot wie het gebouw in kwestie behoorde zelf diende te halen."},{"id":"e6","sourceId":"flemish-energy-decree-2009","passageId":"p-1efe61c28f2d8c5a7b11cbe0","versionId":"1540861","versionStart":"2026-09-01","quote":"Als er in het kader van echtscheiding of de beëindiging van een al dan niet wettelijke samenwoning een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom van een deel van die volle eigendom plaatsvindt tussen natuurlijke personen die allen reeds eigenaar zijn van het residentieel gebouw en waarbij minstens een van hen daar zijn hoofdverblijfplaats heeft en behoudt, dan is er geen verplichting, vermeld in het eerste lid."},{"id":"e7","sourceId":"flemish-energy-decree-2009","passageId":"p-1efe61c28f2d8c5a7b11cbe0","versionId":"1540861","versionStart":"2026-09-01","quote":"Als een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom van een deel van die volle eigendom plaatsvindt tussen natuurlijke personen die allen reeds eigenaar zijn van één residentieel gebouw in kwestie, en waarbij minstens een van hen daar zijn hoofdverblijfplaats heeft en behoudt, dan is er geen verplichting, vermeld in het eerste lid."},{"id":"e8","sourceId":"flemish-energy-decree-2009","passageId":"p-1efe61c28f2d8c5a7b11cbe0","versionId":"1540861","versionStart":"2026-09-01","quote":"In geval van een verkoop, ruil of schenking tussen gehuwden of wettelijk samenwonenden van een deel van het residentieel gebouw waarin ze beiden hun hoofdverblijfplaats hebben en behouden, is er geen verplichting als ver-meld in het eerste lid."},{"id":"e9","sourceId":"flemish-energy-decree-2009","passageId":"p-1efe61c28f2d8c5a7b11cbe0","versionId":"1540861","versionStart":"2026-09-01","quote":"Bij een onteigening, afgehandeld door het federaal comité tot aankoop van onroerende goederen of door de dienst, bevoegd voor vastgoedtransacties binnen de Vlaamse Belastingdienst, is er geen verplichting als vermeld in het eerste lid."}],"actor":{"text":"Owners, building-right holders and emphyteutic lessees under applicable renovation obligations.","evidenceIds":["e1"]},"action":{"text":"Article 11.2/2.1(1), version effective 1 September 2026, enables minimum energy-performance and renovation requirements after specified transactions. An existing duty follows inheritance or qualifying transfer within the remaining original period; a tightened target may create an additional duty with its own term. Merger, split or takeover creates no new duty by itself, but existing obligations survive. Specified co-owner, relationship and expropriation exceptions apply.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9"]},"limitations":["P1-011 package rq-488c35400f00d975c1a4601850509aad. Archived Codex version identifiers preserved; verify authentic current text and commencement, including 1 September 2026 for article 11.2/2.1.","The decree enables requirements; check implementing measures for actual labels, building categories, transaction dates, deadlines, group compliance and exact exception conditions. No universal renovation deadline inferred.","Independent review required. No executable rule; empty collections do not imply absence."]}
```

## lk-380869e8-7604-4f99-88ca-de90b0932d39

- inputSha256: `6e6a84083b5d7da33ace37c9a38b4c5e717501bf8b40642494373f488fcce358`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-3b2c95046670002285af0e04 (context), flemish-energy-decree-2009/p-a5f6bb7c19b6c336645e7c0b (cited), flemish-energy-decree-2009/p-78bd27882ef3bd0999971848 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-380869e8-7604-4f99-88ca-de90b0932d39","kind":"reference","title":"Delegated public-utility rights for lines and equipment on private property","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-a5f6bb7c19b6c336645e7c0b","versionId":"1445178","versionStart":"2022-04-09","quote":"§ 3. De Vlaamse Regering kan per geval bepalen dat het voor de netbeheerder van algemeen nut is om elektrische lijnen of aardgasleidingen aan te leggen boven of onder private onbebouwde gronden en onder welke voorwaarden dat dient te gebeuren."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-a5f6bb7c19b6c336645e7c0b","versionId":"1445178","versionStart":"2022-04-09","quote":"De netbeheerder heeft in dat geval het recht de lijnen of leidingen aan te leggen boven of onder deze gronden, voor het toezicht daarop te zorgen en de noodzakelijke onderhouds- en herstellingswerken uit te voeren."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-a5f6bb7c19b6c336645e7c0b","versionId":"1445178","versionStart":"2022-04-09","quote":"§ 3/1. De Vlaamse Regering kan bepalen in welke gevallen het voor de netbeheerder van algemeen nut is om installaties die deel uitmaken van het elektriciteits- of aardgasdistributienet in of op private onroerende goederen te plaatsen, en onder welke voorwaarden dat moet gebeuren."},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-a5f6bb7c19b6c336645e7c0b","versionId":"1445178","versionStart":"2022-04-09","quote":"De netbeheerder heeft in het geval, vermeld in het eerste lid, de volgende rechten:"},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-a5f6bb7c19b6c336645e7c0b","versionId":"1445178","versionStart":"2022-04-09","quote":"1° het recht om de installaties, vermeld in het eerste lid, in of op de onroerende goederen, vermeld in het eerste lid, te plaatsen;"},{"id":"e6","sourceId":"flemish-energy-decree-2009","passageId":"p-a5f6bb7c19b6c336645e7c0b","versionId":"1445178","versionStart":"2022-04-09","quote":"2° het recht om te zorgen voor het toezicht op de installaties, vermeld in het eerste lid;"},{"id":"e7","sourceId":"flemish-energy-decree-2009","passageId":"p-a5f6bb7c19b6c336645e7c0b","versionId":"1445178","versionStart":"2022-04-09","quote":"3° het recht om de noodzakelijke onderhouds- en herstellingswerken uit te voeren."}],"actor":{"text":"Flemish Government and network operator","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]},"action":{"text":"Government may determine public-utility cases and conditions for laying lines on undeveloped private land or placing distribution equipment on private property; operator then has the specified installation, supervision, maintenance and repair rights.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]},"conditions":[{"text":"Relevant government public-utility determination and conditions.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]}],"limitations":["Article 4.1.23 §§3 and 3/1. Distinguish the two property categories; verify applicable decision and land rights.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-3c5a893f-265b-48c6-823d-5583be6d2077

- inputSha256: `9eacb51707b6b7b2090b4f3b6c8f13281bc975a9e3274c9179c04c70c5dc5836`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-71790c4164a455d6318b777b (context), flemish-energy-decree-2009/p-4d75801e13e1667bd954725a (cited), flemish-energy-decree-2009/p-0762a7d99d7c7b4f4bcbe22c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-3c5a893f-265b-48c6-823d-5583be6d2077","kind":"financial","title":"Payment of energy expert or EPB reporter fee","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-4d75801e13e1667bd954725a","versionId":"1410207","versionStart":"2011-12-15","quote":"§ 3. De retributie is hoofdelijk verschuldigd door de verslaggever of de energiedeskundige. De retributie moet binnen de door de Vlaamse Regering bepaalde termijn worden betaald aan de door de Vlaamse Regering aangewezen ontvangers."}],"actor":{"text":"EPB reporter or energy expert","evidenceIds":["e1"]},"action":{"text":"Pay the applicable fee, for which the reporter or expert is jointly and severally liable, to the designated recipients within the government-set period.","evidenceIds":["e1"]},"conditions":[{"text":"Fee applicable under article 11.3.1.","evidenceIds":["e1"]}],"timing":[{"text":"Within period determined by Flemish Government.","evidenceIds":["e1"]}],"limitations":["Article 11.3.1 §3. Only assigned passage cited; verify paragraphs 1–2, fee triggers and tariff.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-3d057073-1418-4cb0-9969-c4b6552b126e

- inputSha256: `e9610f674b9d34c826fa1a7e00249b663f2b1a3f9f20ee7615ea22c98b693479`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-dfe2f351bd4dd0d3d8658448 (context), flemish-energy-decree-2009/p-ad8261f934ec6cc278ea44e9 (cited), flemish-energy-decree-2009/p-c6cf87c17d29888d8de1e246 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-3d057073-1418-4cb0-9969-c4b6552b126e","kind":"financial","title":"Access holder levy bad-debt allowance and reconciliation","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-ad8261f934ec6cc278ea44e9","versionId":"1492785","versionStart":"2024-01-01","quote":"§ 3. Om rekening te houden met de heffingen die hem niet volledig gestort zouden worden door afnemers, mag elke toegangshouder een forfait van 0,5 procent afhouden van de heffingen die in rekening worden gebracht op de afrekeningsfacturen en slotfacturen."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-ad8261f934ec6cc278ea44e9","versionId":"1492785","versionStart":"2024-01-01","quote":"Bij de jaarlijkse afsluiting van de rekeningen, uiterlijk zes maanden later, deelt de toegangshouder aan de Vlaamse Belastingdienst het bedrag van de boekhoudkundig geregistreerde niet-invorderbare schuldvorderingen van de heffing mee dat betrekking heeft op de leveringen onderworpen aan deze heffing."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-ad8261f934ec6cc278ea44e9","versionId":"1492785","versionStart":"2024-01-01","quote":"Als het totaal bedrag van de niet-invorderbare schuldvorderingen hoger is dan het jaarlijks bedrag van het forfait bedoeld in het eerste lid, wordt het verschil door de toegangshouder in mindering gebracht van het bedrag van de heffing dat de toegangshouder op de volgende vervaldatum moet storten."},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-ad8261f934ec6cc278ea44e9","versionId":"1492785","versionStart":"2024-01-01","quote":"Als het totaal bedrag van de niet-invorderbare schuldvorderingen lager is dan het jaarlijks bedrag van het forfait bedoeld in het eerste lid, wordt het verschil door de toegangshouder opgeteld bij het bedrag van de heffing dat de toegangshouder op de volgende vervaldatum moet storten."}],"actor":{"text":"Access holder","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"May retain flat-rate allowance for potentially unpaid levies; report accounting-recorded uncollectible receivables to Flemish Tax Service and reconcile difference against next levy remittance.","evidenceIds":["e1","e2","e3","e4"]},"timing":[{"text":"Report at annual account closing, no later than six months afterwards.","evidenceIds":["e1","e2","e3","e4"]}],"quantities":[{"text":"Flat-rate allowance 0.5% of levies billed on settlement and final invoices.","evidenceIds":["e1","e2","e3","e4"]}],"limitations":["Article 14.2.2 §3. Verify accounting treatment, applicable levy and settlement schedule.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-3d64e59a-3b4e-4e1b-afd3-e0038f2f478f

- inputSha256: `b6e06fd83260386a7428a2a8daad8dbf7ce90c88b8e5167e58cd023d4231a983`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-d06b8c690b1acb1dc54d9d40 (context), flemish-energy-decree-2009/p-7acc1a3e724198ec865859e6 (cited), flemish-energy-decree-2009/p-3e5505f251e9dc77a03a603d (context)

```json
{"schemaVersion":"1.1.0","id":"lk-3d64e59a-3b4e-4e1b-afd3-e0038f2f478f","kind":"prohibition","title":"Electricity and gas disconnection restrictions","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-7acc1a3e724198ec865859e6","versionId":"1375244","versionStart":"2019-06-21","quote":"§ 1. De netbeheerder kan de toevoer van elektriciteit of aardgas alleen in de volgende gevallen afsluiten :"},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-7acc1a3e724198ec865859e6","versionId":"1375244","versionStart":"2019-06-21","quote":"1° bij een onmiddellijke bedreiging van de veiligheid, zolang die toestand duurt;"},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-7acc1a3e724198ec865859e6","versionId":"1375244","versionStart":"2019-06-21","quote":"2° bij een leegstaande woning, na het volgen van een procedure die door de Vlaamse Regering wordt bepaald;"},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-7acc1a3e724198ec865859e6","versionId":"1375244","versionStart":"2019-06-21","quote":"3° bij energiefraude als vermeld in artikel 1.1.3, 40° /1, a), b), c), d) en g) van de huishoudelijke afnemer, na het volgen van een procedure die door de Vlaamse Regering wordt bepaald;"},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-7acc1a3e724198ec865859e6","versionId":"1375244","versionStart":"2019-06-21","quote":"4° als de huishoudelijke afnemer geen wanbetaler is en weigert om een leveringscontract te sluiten, na het volgen van een procedure die door de Vlaamse Regering wordt bepaald;"},{"id":"e6","sourceId":"flemish-energy-decree-2009","passageId":"p-7acc1a3e724198ec865859e6","versionId":"1375244","versionStart":"2019-06-21","quote":"5° als de huishoudelijke afnemer weigert om aan de netbeheerder toegang te geven tot de ruimte waarin de elektriciteits- of aardgasmeter is opgesteld en waarover hij het eigendoms- of gebruiksrecht heeft, voor de plaatsing, de inschakeling, de controle of de meteropname van de elektriciteitsmeter, inclusief de budgetmeter voor elektriciteit en de stroombegrenzer of van de aardgasmeter, inclusief de budgetmeter voor aardgas of voor werken aan de aansluiting;"},{"id":"e7","sourceId":"flemish-energy-decree-2009","passageId":"p-7acc1a3e724198ec865859e6","versionId":"1375244","versionStart":"2019-06-21","quote":"6° als de huishoudelijke afnemer weigert om aan de netbeheerder toegang te geven tot de ruimte waarin de budgetmeter voor elektriciteit is opgesteld en waarover hij het eigendoms- of gebruiksrecht heeft, voor technische ingrepen aan de meter die nodig zijn om de opgelegde regelingen in het kader van de sociale openbaredienstverplichtingen mogelijk te maken en die niet vanop afstand uitgevoerd kunnen worden;"},{"id":"e8","sourceId":"flemish-energy-decree-2009","passageId":"p-7acc1a3e724198ec865859e6","versionId":"1375244","versionStart":"2019-06-21","quote":"7° als de huishoudelijke afnemer weigert om met de netbeheerder een afbetalingsplan te sluiten of als hij het gesloten afbetalingsplan met de netbeheerder niet naleeft, onder de voorwaarden die door de Vlaamse Regering worden bepaald, en na het volgen van een procedure die door de Vlaamse Regering wordt bepaald;"},{"id":"e9","sourceId":"flemish-energy-decree-2009","passageId":"p-7acc1a3e724198ec865859e6","versionId":"1375244","versionStart":"2019-06-21","quote":"8° als het leveringscontract van de huishoudelijke afnemer werd opgezegd om een andere reden dan wanbetaling en als de huishoudelijke afnemer binnen een periode die door de Vlaamse Regering wordt vastgelegd, geen leveringscontract heeft gesloten, tenzij de betreffende afnemer kan aantonen dat hij geen leveringscontract heeft kunnen sluiten."},{"id":"e10","sourceId":"flemish-energy-decree-2009","passageId":"p-7acc1a3e724198ec865859e6","versionId":"1375244","versionStart":"2019-06-21","quote":"[... (vernietigd bij arrest 5/2021 van het Grondwettelijk Hof van 14 januari 2021)]"},{"id":"e11","sourceId":"flemish-energy-decree-2009","passageId":"p-7acc1a3e724198ec865859e6","versionId":"1375244","versionStart":"2019-06-21","quote":"In de gevallen, vermeld in 5°, 6°, 7° en 8°, van het eerste lid, kan de Vlaamse Regering de afsluiting van de elektriciteits- of aardgastoevoer in bepaalde periodes beperken of verbieden."},{"id":"e12","sourceId":"flemish-energy-decree-2009","passageId":"p-7acc1a3e724198ec865859e6","versionId":"1375244","versionStart":"2019-06-21","quote":"De netbeheerder kan alleen in het voordeel van de huishoudelijke afnemer afwijken van het advies van de lokale adviescommissie."}],"actor":{"text":"Network operator","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12"]},"action":{"text":"Disconnect electricity or gas only in the listed cases and observe the applicable procedures; depart from local advisory committee advice only in favour of household customer.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12"]},"conditions":[{"text":"Applicable statutory case and case-specific safeguards.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12"]}],"exceptions":[{"text":"Government may restrict or prohibit disconnection during specified periods in cases 5–8; case 8 exception where customer proves inability to conclude supply contract.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12"]}],"limitations":["Article 6.1.2 §1. Archived text contains a provision annulled by Constitutional Court judgment 5/2021; do not reconstruct annulled requirement. Verify current law and all procedural safeguards.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-energy-decree-2009 p-359f385f40dd028264388649 (context by lk-3501f74a-a678-4631-9af7-6079f299a940)

```text
Ekarakteristiek jaarlijks primair energieverbruik, aangifte – Ekarakteristiek jaarlijks primair energieverbruik, eis
Waarin:
Ekarakteristiek jaarlijks primair energieverbruik, aangifte de in de EPB-aangifte vermelde waarde van het karakteristiek jaarlijks primair energieverbruik, in MJ/jaar;
Ekarakteristiek jaarlijks primair energieverbruik, eis de maximaal toegestane waarde van het karakteristiek jaarlijks primair energieverbruik voor de betreffende bestemming, in MJ/jaar.
1.3. Afwijking bij niet-conformiteit met de EPB-eisen op het vlak van het risico op oververhitting
Als in de EPB-aangifte wordt opgegeven dat niet voldaan is aan een of meer eisen i.v.m het risico op oververhitting, wordt voor elk de overeenkomstige afwijking op het vlak van het risico op oververhitting, uitgedrukt in Khm3, als volgt bepaald:
(Ioververhitting,aangifte – Ioververhitting,eis) Vvaststelling
waarin:
Ioververhitting,aangifte de in de EPB-aangifte vermelde waarde van de indicator voor oververhitting, in Kh;
Ioververhitting,eis de maximaal toegestane waarde van de indicator voor oververhitting, in Kh;
Vvaststelling het bij controle vastgestelde volume van het gebouwdeel waarvoor de evaluatie van het risico op oververhitting gebeurd is, in m3.
1.4. Afwijking bij niet-conformiteit met de EPB-eisen op het vlak van ventilatie
1.4.1. Toevoervoorzieningen
Als in de EPB-aangifte wordt opgegeven dat het totale toevoerdebiet in een ruimte kleiner is dan de minimumwaarde zoals die op basis van de EPB-eis voor die ruimte is bepaald in de EPB-aangifte, wordt de overeenkomstige afwijking voor de toevoer in die ruimte, uitgedrukt in m3/h, als volgt bepaald:
Vtoevoer, min, aangifte – Vtoevoer, aangifte
Waarin:
Vtoevoer, min, aangifte het opgelegde minimale toevoerdebiet voor die ruimte zoals dat op basis van de EPB-eis voor die ruimte is bepaald in de EPB-aangifte, in m3/h;
Vtoevoer, aangifte het in de EPB-aangifte opgegeven totale toevoerdebiet in die ruimte, bepaald zoals hieronder nader vastgelegd, in m3/h;
Bij de bepaling van het totale toevoerdebiet in een ruimte gelden de volgende regels:
° Er wordt gesommeerd over alle luchttoevoervoorzieningen in die ruimte
```

### flemish-energy-decree-2009 p-e1bc26c3e56e703d85518654 (cited by lk-3501f74a-a678-4631-9af7-6079f299a940)

```text
°Als het toevoerdebiet met buitenlucht gerealiseerd moet worden, wordt er echter alleen gesommeerd over de toevoervoorzieningen die buitenlucht binnen brengen
° Als de regelkarakteristieken van een regelbare toevoeropening niet voldoen aan de gestelde eisen, dan wordt het toevoerdebiet gelijkgesteld aan nul voor die opening.
° Het debiet van regelbare doorstroomopeningen wordt niet meegerekend.
° Het debiet van een spleet onder een deur, in m3/h, wordt gegeven door:
3600 . Aspleet, aangifte voor een drukverschil van 2 Pa
8000 . Aspleet, aangifte voor een drukverschil van 10 Pa
Waarin:
Aspleet, aangifte de in de EPB-aangifte opgegeven sectie van de deurspleet, in m2.
° Als in een ruimte met residentiële bestemming er verplichte afvoer rechtstreeks naar buiten is, dan worden voor de bepaling van het toevoerdebiet alleen de doorstroomopeningen (inclusief spleten van binnendeuren) beschouwd. Als de verticale scheidingsconstructies van de ruimte echter alleen grenzen aan een garage, een gemeenschappelijke gang of trappenhuis, een huisvuilkoker of verzamelruimte voor huisvuil, een liftkoker, een stookplaats, een gasmeterruimte of een brandstofopslagplaats, dan worden voor de bepaling van het toevoerdebiet ook andere toevoeropeningen beschouwd.
1.4.2. Afvoervoorzieningen
Als in de EPB-aangifte wordt opgegeven dat het totale afvoerdebiet in een ruimte kleiner is dan de minimumwaarde zoals die op basis van de EPB-eis voor die ruimte is bepaald in de EPB-aangifte, wordt de overeenkomstige afwijking voor de afvoer in die ruimte, uitgedrukt in m3/h, als volgt bepaald:
Vafvoer, min, aangifte – Vafvoer, aangifte
Waarin:
Vafvoer, min, aangifte het opgelegde minimale afvoerdebiet voor die ruimte zoals dat op basis van de EPB-eis voor die ruimte is bepaald in de EPB-aangifte, in m3/h;
Vafvoer, aangifte het in de EPB-aangifte opgegeven totale afvoerdebiet in die ruimte, bepaald zoals hieronder nader vastgelegd, in m3/h.
Bij de bepaling van het totale afvoerdebiet in een ruimte gelden de volgende regels:
° Er wordt gesommeerd over alle luchtafvoervoorzieningen in die ruimte;
° Als er afvoer rechtstreeks naar buiten gerealiseerd moet worden, wordt er echter alleen gesommeerd over de afvoervoorzieningen die de lucht rechtstreeks naar buiten lozen.
° Voor het debiet van een regelbare afvoeropening en bijbehorend afvoerkanaal geldt:
- Als de regelkarakteristieken van de regelbare afvoeropening niet voldoen aan de gestelde eisen, dan wordt het afvoerdebiet gelijk gesteld aan nul.
```

### flemish-energy-decree-2009 p-7153d2f9e444baefce59eefe (cited by lk-3501f74a-a678-4631-9af7-6079f299a940)

```text
- Zoniet dient het minimum genomen te worden van volgende debieten:
° enerzijds het in de EPB-aangifte opgegeven nominale debiet van de regelbare afvoeropening
° anderzijds het debiet van het bijbehorende afvoerkanaal, berekend als
3600 . Aafvoerkanaal, aangifte
Met
Aafvoerkanaal, aangifte de in de EPB-aangifte opgegeven sectie van het afvoerkanaal, in m2.
° Het debiet van regelbare doorstroomopeningen wordt niet meegerekend.
° Het debiet van een spleet onder een deur, in m3/h, wordt gegeven door:
3600 . Aspleet, aangifte voor een drukverschil van 2 Pa
8000 . Aspleet, aangifte voor een drukverschil van 10 Pa
Waarin
Aspleet, aangifte de in de EPB-aangifte opgegeven sectie van de deurspleet, in m2.
° In een ruimte met residentiële bestemming waar verplichte toevoer van buitenlucht is en in een woonkamer of analoge ruimte, worden voor de bepaling van het afvoerdebiet alleen de doorstroomopeningen (inclusief spleten van binnendeuren) beschouwd. Als de verticale scheidingsconstructies van de ruimte echter alleen grenzen aan een garage, een gemeenschappelijke gang of trappenhuis, een huisvuilkoker of verzamelruimte voor huisvuil, een liftkoker, een stookplaats, een gasmeterruimte of een brandstofopslagplaats, dan worden voor de bepaling van het afvoerdebiet ook andere afvoeropeningen beschouwd.
1.5. Afwijkingen bij niet-conformiteit met de EPB-eisen op het vlak van de netto-energiebehoefte voor verwarming
Als in de EPB-aangifte opgegeven is dat niet voldaan is aan de eis betreffende de netto-energiebehoefte voor verwarming, dan wordt de overeenkomstige afwijking op het vlak van de netto-energiebehoefte voor verwarming, uitgedrukt in kWh/jaar, als volgt bepaald :
(Q heat net spec, aangifte- Q heat net spec, eis)Af,gross
waarin :
(Q heat net spec, aangifte- Q heat net spec, eis)Af,gross
waarin :
Q heat net spec, aangifte-
```

### flemish-energy-decree-2009 p-050491e89b7a12b7403fd199 (context by lk-3501f74a-a678-4631-9af7-6079f299a940)

```text
de in de EPB-aangifte vermelde waarde van de netto-energiebehoefte voor verwarming per eenheid brutovloeroppervlakte, in kWh/m2.jaar;
Q heat net spec, eis
de maximaal toegestane waarde van de netto-energiebehoefte voor verwarming per eenheid brutovloeroppervlakte, in kWh/ m2.jaar;
Af,gross
de in de EPB-aangifte vermelde brutovloeroppervlakte in m2;";
1.6. ...
1.7. Afwijkingen bij niet-conformiteit met de EPB-eisen op het vlak van de eisen voor technische installaties
1.7.1. Ketels op gasvormige en vloeibare brandstof
Als in de EPB-aangifte gerapporteerd is dat niet voldaan is aan de eis betreffende het minimale systeemrendement, wordt de overeenkomstige afwijking op het vlak van het systeemrendement, uitgedrukt in m2, op de volgende wijze bepaald:
(ηsys,eis - ηsys,aangifte ). Asys,heat,net,aangifte)
waarbij:
1° ηsys,eis: de minimaal vereiste waarde van het systeemrendement, (-);
2° ηsys,aangifte: de waarde van het systeemrendement die in de EPB-aangifte vermeld is, (-);
3° Asys,heat,net,aangifte: de netto vloeroppervlakte die in de EPB-aangifte vermeld is en die bediend wordt door de verwarmingsinstallatie, in m2. Dit is de som van de vloeroppervlakte, uitgedrukt in m2, van alle ruimtes waarin minstens één warmteafgifte-element of inblaasmond van warme lucht aangesloten is op de verwarmingsinstallatie in kwestie.
1.7.2. Elektrische warmtepompen (bodem/water, water/water, lucht/water, lucht/lucht)
Als in de EPB-aangifte gerapporteerd is dat niet voldaan is aan de eis betreffende het minimale systeemrendement, wordt de overeenkomstige afwijking op het vlak van het systeemrendement, uitgedrukt in m2, op de volgende wijze bepaald:
(ηsys,eis - ηsys,aangifte ). Asys,heat,net,aangifte)
waarbij:
1° ηsys,eis: de minimaal vereiste waarde van het systeemrendement, (-);
2° ηsys,aangifte: de waarde van het systeemrendement die in de EPB-aangifte vermeld is, (-);
```

### flemish-energy-decree-2009 p-95d4c23ffd5b0907046058fe (context by lk-3565b1c6-40ce-4054-bf63-3d5a46741e75)

```text
De netbeheerder of zijn werkmaatschappij brengen de evenwichtsverantwoordelijken onmiddellijk op de hoogte van de onderbreking of van de beperking van de afname en injectie van de productie-eenheden, aangesloten op hun net en de modaliteiten hiervan. De Vlaamse Regering kan nadere regels bepalen betreffende welke gegevens worden vrijgegeven en de wijze waarop deze worden vrijgegeven.
```

### flemish-energy-decree-2009 p-294f421eeadaef2f1c814406 (cited by lk-3565b1c6-40ce-4054-bf63-3d5a46741e75)

```text
Behoudens de gevallen, vermeld in artikel 6.1.2, heeft iedere huishoudelijke afnemer recht op een ononderbroken toevoer van elektriciteit en aardgas.
De kosten voor de levering van elektriciteit en aardgas komen steeds ten laste van de huishoudelijke afnemer.
```

### flemish-energy-decree-2009 p-1d66bafffb7190909ca0425c (context by lk-3565b1c6-40ce-4054-bf63-3d5a46741e75)

```text
§ 1. De tegemoetkomingen die ter uitvoering van deze titel worden toegekend aan natuurlijke personen, niet-commerciële instellingen en publiekrechtelijke rechtspersonen, kunnen maximaal 100 % van de in aanmerking komende kosten bedragen.
```

### flemish-energy-decree-2009 p-ae2c6ee1ead0cc06440ac38a (context by lk-35b8c2c7-bff7-48aa-9cf0-532d803ffaf2)

```text
De Vlaamse Regering kan in het kader van haar beleid over het rationeel energiegebruik en de bevordering van de energieprestaties van gebouwen het gebruik van bepaalde verwarmingsinstallaties, technische installaties en technische bouwsystemen aan eisen of voorwaarden onderwerpen.
```

### flemish-energy-decree-2009 p-ce7065308e12b40aa09a75e6 (cited by lk-35b8c2c7-bff7-48aa-9cf0-532d803ffaf2)

```text
§ 1. De Vlaamse Regering bepaalt de eisen inzake elektromobiliteit waaraan nieuwe gebouwen en parkeergebouwen met meer dan tien parkeerplaatsen en gebouwen en parkeergebouwen die een ingrijpende renovatie ondergaan met meer dan tien parkeerplaatsen moeten voldoen. De eisen inzake elektromobiliteit kunnen bestaan uit het voorzien van:
1° een minimum aantal oplaadpunten voor elektrische voertuigen en eventueel noodzakelijke accessoria;
2° infrastructuur voor leidingen om de installatie van oplaadpunten voor elektrische voertuigen in een later stadium mogelijk te maken.
Bij het vaststellen van de eisen, vermeld in het eerste lid, wordt minstens een onderscheid gemaakt tussen voor bewoning bestemde gebouwen en niet voor bewoning bestemde gebouwen of parkeergebouwen. Bij het vaststellen van die eisen kan ook een onderscheid worden gemaakt tussen parkeerterreinen binnen het gebouw en parkeerterreinen naast het gebouw.
De Vlaamse Regering bepaalt wie verantwoordelijk is om te voldoen aan de eisen, vermeld in het eerste lid.
De Vlaamse Regering kan nadere regels vaststellen met betrekking tot de accessoria en infrastructuur, vermeld in het eerste lid.
```

### flemish-energy-decree-2009 p-8f33276fa77a1246790011bd (context by lk-35b8c2c7-bff7-48aa-9cf0-532d803ffaf2)

```text
§ 2. Alle bestaande niet voor bewoning bestemde gebouwen of parkeergebouwen met meer dan twintig parkeerplaatsen zijn ten laatste op 1 januari 2025 uitgerust met een door de Vlaamse Regering bepaald minimum aantal oplaadpunten voor elektrische voertuigen. De Vlaamse Regering bepaalt wie verantwoordelijk is om te voldoen aan deze eis.
```

### flemish-energy-decree-2009 p-534851e61df5c0ac2c57b980 (context by lk-366ce029-c94c-4054-b823-5a69795ba29b)

```text
De Vlaamse Regering kan, na advies van de Vlaamse Nutsregulator, iedere leverancier die elektriciteit of aardgas levert aan afnemers in het Vlaamse Gewest openbaredienstverplichtingen opleggen met betrekking tot :
1° de facturatie van het elektriciteits- en aardgasverbruik;
2° de informatieverlening;
3° de behandeling van klachten van hun klanten;
4° maatregelen van sociale aard, zoals beschermingsmaatregelen bij wanbetaling en opzegging van het leveringscontract.
```

### flemish-energy-decree-2009 p-278911e944d21fbaf2cf93db (cited by lk-366ce029-c94c-4054-b823-5a69795ba29b)

```text
De Vlaamse Nutsregulator stelt op zijn website een vergelijkingsinstrument ter beschikking waarmee het aanbod van de leveranciers aan huishoudelijke afnemers en ondernemingen met een verwacht jaarlijks elektriciteitsverbruik van minder dan 100.000 kWh en een verwacht jaarlijks aardgasverbruik van minder dan 150.000 kWh, gratis vergeleken kan worden. Dat instrument bestrijkt de hele markt in het Vlaamse Gewest en alle aanbiedingen van leveranciers die daarin publiek beschikbaar zijn, waaronder aanbiedingen voor dynamische prijscontracten en teruglevercontracten. Het vergelijkingsinstrument maakt het voor klanten ook mogelijk om hun huidige leveringsvoorwaarden te vergelijken met het actuele aanbod op de markt.
Het vergelijkingsinstrument, vermeld in het eerste lid, voldoet aan alle onderstaande vereisten:
1° alle leveranciers worden gelijk behandeld in de zoekresultaten;
2° er worden objectieve criteria gebruikt als basis voor de vergelijking en die criteria worden duidelijk vermeld op de website;
3° er wordt gebruikgemaakt van duidelijke en ondubbelzinnige bewoordingen;
4° de informatie is nauwkeurig en actueel, en vermeldt het tijdstip van de meest recente actualisering;
5° er is een doeltreffende procedure om onjuiste informatie over gepubliceerde aanbiedingen te melden;
6° de opgevraagde persoonlijke gegevens blijven beperkt tot de gegevens die noodzakelijk zijn voor de gevraagde vergelijking.
Met behoud van toepassing van artikel II.16 van het Bestuursdecreet van 7 december 2018 is het vergelijkingsinstrument, vermeld in het eerste lid, toegankelijk voor personen met een handicap door waarneembaar, bedienbaar, begrijpelijk en robuust te zijn.
De leveranciers bezorgen de Vlaamse Nutsregulator nauwkeurige en geactualiseerde informatie over de prijzen en voorwaarden, inclusief de aangeboden diensten, van de producten, vermeld in het eerste lid, alsook over het aantal klanten per versie van dat product, met het oog op de opname daarvan in het vergelijkingsinstrument, vermeld in het eerste lid, en de uitvoering van de taken, vermeld in hoofdstuk 2, afdeling 2, van het decreet van […] over de operationalisering van een Vlaamse Nutsregulator. De Vlaamse Nutsregulator legt na overleg met de betrokken stakeholders de methode en procedure vast voor de voormelde informatieoverdracht.
```

### flemish-energy-decree-2009 p-dc88555836c15db2327c9721 (context by lk-366ce029-c94c-4054-b823-5a69795ba29b)

```text
De volgende persoonsgegevens of categorieën van persoonsgegevens kunnen opgevraagd en verwerkt worden in het kader van het gebruik en het beheer van het vergelijkingsinstrument, vermeld in artikel 4.4.3:
1° het energietype;
2° de adres- en contactgegevens;
3° de gegevens over de aansluiting en de meter;
4° de meetgegevens;
5° de gegevens over aanwezige decentrale productie-installaties;
6° de contractvoorkeuren;
7° de huidige leveringsvoorwaarden;
8° het profiel, vermeld in het derde lid;
9° de identificatiegegevens, vermeld in het vierde lid.
Na de toestemming van de betrokkene, conform artikel 4, 11), van de algemene verordening gegevensbescherming, kan de Vlaamse Nutsregulator de persoonsgegevens, vermeld in het eerste lid, 1° tot en met 5°, automatisch laten verwerken via een koppeling met de databanken van de distributienetbeheerder of zijn werkmaatschappij. Via die koppeling verleent de netbeheerder of zijn werkmaatschappij de Vlaamse Nutsregulator toegang tot de gegevens, vermeld in het eerste lid, 1° tot en met 5°, waartoe de betrokkene toegang heeft in zijn databanken.
Na de toestemming van de betrokkene, conform artikel 4, 11), van de algemene verordening gegevensbescherming, kunnen de persoonsgegevens, vermeld in het eerste lid, in een profiel worden bijgehouden met het oog op het gebruik en het beheer van het vergelijkingsinstrument, vermeld in het eerste lid. Het profiel wordt maximaal bewaard voor een periode van vijf jaar nadat de betrokkene daarvoor zijn toestemming heeft verleend.
Voor de unieke identificatie van de betrokkene kan het ondernemingsnummer, het rijksregisternummer of het vreemdelingennummer opgevraagd en verwerkt worden in het kader van:
1° de automatische verwerking van de gegevens, vermeld in het tweede lid;
2° de aanmaak en het beheer van het profiel, vermeld in het derde lid.
De Vlaamse Nutsregulator kan de verwerkte gegevens en de resultaten van de uitgevoerde vergelijkingen gedurende twaalf maanden na de uitvoering van de vergelijking geanonimiseerd bewaren met het oog op het gebruik voor monitoring, evaluatie en onderzoek.
Voor de verwerkingen van persoonsgegevens in het kader van het gebruik en het beheer van het vergelijkingsinstrument, vermeld in artikel 4.4.3, is de Vlaamse Nutsregulator de verwerkingsverantwoordelijke, vermeld in artikel 4, 7), van de algemene verordening gegevensbescherming.
De Vlaamse Nutsregulator neemt passende maatregelen opdat de betrokkene overeenkomstig artikel 12 van de algemene verordening gegevensbescherming in een beknopte, transparante, begrijpelijke en gemakkelijk toegankelijke vorm en in duidelijke en eenvoudige taal toegang heeft tot de noodzakelijke informatie en communicatie in verband met de verwerking van zijn persoonsgegevens.
```

### flemish-energy-decree-2009 p-5fe265e27ad2c0fee6a192e8 (context by lk-36a0bcb2-7751-40f3-af19-e7a1db612c1c)

```text
§ 2. De diensten van de Vlaamse overheid die de Vlaamse Regering aanwijst, worden belast met de behandeling van premieaanvragen in het kader van het unieke loket, vermeld in het paragraaf 1. De Vlaamse Regering bepaalt welke premies onder dat unieke loket vallen.
In het kader van het unieke loket, vermeld in paragraaf 1, kan de Vlaamse Regering de distributienetbeheerder of zijn werkmaatschappij bepaalde taken toekennen die verband houden met de behandeling en de verwerking van premieaanvragen en die verband houden met de uitbetaling van premies voor werkzaamheden aan gebouwen, om rationeel energiegebruik te bevorderen of voor energieopwekkingsinstallaties. De Vlaamse Regering bepaalt voor welke type premies dat van toepassing is en wijst de diensten van de Vlaamse overheid of de energiehuizen aan die daarbij worden betrokken. De distributienetbeheerder of zijn werkmaatschappij kan voor zijn taken in het kader van het unieke loket een vergoeding krijgen die de Vlaamse Regering bepaalt.
De Vlaamse Regering kan nadere voorwaarden en modaliteiten vastleggen voor de gegevensuitwisseling tussen de diensten van de Vlaamse overheid, vermeld in het eerste lid, en de distributienetbeheerder of zijn werkmaatschappij, vermeld in het tweede lid.
```

### flemish-energy-decree-2009 p-9db00e05cf8d7cf30f223c69 (cited by lk-36a0bcb2-7751-40f3-af19-e7a1db612c1c)

```text
§ 3. In het kader van het unieke loket, vermeld in paragraaf 1, kunnen de volgende persoonsgegevens of categorieën van persoonsgegevens opgevraagd en verwerkt worden:
1° de volgende gegevens over de premieaanvrager of de persoon namens wie de premie wordt aangevraagd:
a) het huidige adres en de vorige adressen en de contactgegevens;
b) de gezinssamenstelling, de personen ten laste en de personen die samenwonen met de persoon namens wie de premie wordt aangevraagd;
c) de handicap van de persoon namens wie de premie wordt aangevraagd, of van de personen die samenwonen met de persoon namens wie de premie wordt aangevraagd;
d) de burgerlijke staat;
2° de volgende gegevens over het inkomen van de persoon namens wie de premie wordt aangevraagd, of het inkomen van de personen met wie de persoon samenwoont namens wie de premie wordt aangevraagd, voor de premies waar een inkomensgrens van toepassing is:
a) het gezamenlijk belastbaar inkomen;
b) het afzonderlijk belastbaar inkomen;
c) het leefloon;
d) de inkomensvervangende tegemoetkoming aan personen met een handicap;
e) de beroepsinkomsten die van belasting vrijgesteld zijn, uit het buitenland of verworven bij een Europese of internationale instelling;
3° de zakelijke rechten waarvan de persoon namens wie de premie wordt aangevraagd, houder is;
4° de volgende gegevens over het gebouw of de energieopwekkingsinstallatie waarvoor een premie wordt aangevraagd:
a) de aard;
b) de ligging;
c) de ouderdom;
d) de eigendom of zakelijke rechten die erop zijn gevestigd;
e) de EAN-code van het toegangspunt;
f) het energieprestatiecertificaat;
```

### flemish-energy-decree-2009 p-35218e4af3ce3dedd082daad (context by lk-36a0bcb2-7751-40f3-af19-e7a1db612c1c)

```text
5° de gegevens over de uitgevoerde werken waarvoor een premie wordt aangevraagd, met inbegrip van facturen;
6° alle andere gegevens dan de gegevens, vermeld in punt 1° tot en met 5°, die verband houden met de premievoorwaarden die de Vlaamse Regering krachtens dit decreet of krachtens de Vlaamse Codex Wonen van 2021 vaststelt en die noodzakelijk zijn om de premie toe te kennen.
Om na te gaan of de persoon namens wie de premie wordt aangevraagd, recht heeft op de premie, doet de dienst die de Vlaamse Regering conform paragraaf 2, eerste lid, aanwijst, de distributienetbeheerder of de werkmaatschappij conform artikel 6, lid 1, c), en artikel 9, lid 2, g), van de algemene verordening gegevensbescherming, een beroep op de bevoegde diensten van de Federale Overheidsdienst Financiën, op het Rijksregister, op de Kruispuntbank van de Sociale Zekerheid, op de lokale besturen en op het toegangsregister om digitaal toegang te krijgen tot de noodzakelijke gegevens conform de regelgeving over de bescherming van natuurlijke personen bij de verwerking van persoonsgegevens die van toepassing is bij de mededeling van persoonsgegevens, zoals ze, in voorkomend geval, op federaal of Vlaams niveau verder is of wordt gespecificeerd.
De vastgestelde handicap van de persoon namens wie de premie wordt aangevraagd, of zijn inwonende gezinsleden wordt opgevraagd en verwerkt conform artikel 9, lid 2, g), van de algemene verordening gegevensbescherming. De gegevens met betrekking tot een handicap worden opgevraagd en verwerkt om te bepalen of de aanvrager of de persoon namens wie de premie wordt aangevraagd in aanmerking komt voor een specifieke premieverhoging. Enkel het statuut van de persoon kan worden opgevraagd en verwerkt.
Voor de unieke identificatie van de betrokkene kan het ondernemingsnummer, het rijksregisternummer of het vreemdelingennummer opgevraagd en verwerkt worden in het kader van de automatische verwerking van de gegevens, vermeld in het eerste lid.
De Vlaamse Dienstenintegrator en de Kruispuntbank van de Sociale Zekerheid staan mee in voor de organisatie en coördinatie van de gegevensstromen. Alleen de personeelsleden van de dienst die de Vlaamse Regering conform paragraaf 2, eerste lid, aanwijst, van de distributienetbeheerder of van de werkmaatschappij die belast zijn met de beoordeling van de aanvragen van een tegemoetkoming, kunnen de gegevens, vermeld in het eerste lid, opvragen en verwerken. De dienst die de Vlaamse Regering conform paragraaf 2 aanwijst, de distributienetbeheerder of de werkmaatschappij houdt een lijst van die personeelsleden ter beschikking en zorgt ervoor dat de aangewezen personen door een wettelijke of statutaire verplichting, of door een evenwaardige contractuele bepaling ertoe gehouden zijn het vertrouwelijke karakter van de betrokken gegevens in acht te nemen.
Bij de verwerking van de persoonsgegevens van de betrokkenen worden passende technische en organisatorische maatregelen gehandhaafd zodat de verwerking voldoet aan de vereisten van de algemene verordening gegevensbescherming en de bescherming van de rechten van de betrokkenen wordt gewaarborgd. Daarbij worden de passende technische en organisatorische maatregelen genomen om een overeenkomstig het risico afgestemd beveiligingsniveau te waarborgen conform artikel 32 van de algemene verordening gegevensbescherming.
Voor de verwerkingen van persoonsgegevens in het kader van het gebruik en het beheer van het unieke loket worden de gepaste technische en organisatorische maatregelen tegen onbevoegde of onrechtmatige verwerking genomen en wordt op regelmatige basis de geschiktheid van die veiligheidsmaatregelen geëvalueerd en waar nodig aangepast.
Voor de verwerkingen van persoonsgegevens in het kader van het gebruik en het beheer van het unieke loket is de dienst die de Vlaamse Regering, conform paragraaf 2, eerste lid, aanwijst, de verwerkingsverantwoordelijke, vermeld in artikel 4, 7), van de algemene verordening gegevensbescherming, voor de taken die conform paragraaf 2, eerste lid, aan die dienst worden toegekend.
Voor de verwerkingen van persoonsgegevens in het kader van het gebruik en het beheer van het unieke loket is de distributienetbeheerder of zijn werkmaatschappij de verwerkingsverantwoordelijke, vermeld in artikel 4, 7), van de algemene verordening gegevensbescherming, voor de taken die aan de distributienetbeheerder of zijn werkmaatschappij conform paragraaf 2, tweede lid, worden toegekend.
```

### flemish-energy-decree-2009 p-d1c469c6587af2b12a81e5a4 (context by lk-37c6c3a9-a922-4718-b153-5e1c4d9d92a8)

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

### flemish-energy-decree-2009 p-1efe61c28f2d8c5a7b11cbe0 (cited by lk-37c6c3a9-a922-4718-b153-5e1c4d9d92a8)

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

### flemish-energy-decree-2009 p-f28ad64ee1298d5f55e8ca7d (context by lk-37c6c3a9-a922-4718-b153-5e1c4d9d92a8)

```text
§ 2. Iedereen die een residentieel gebouw of een niet-residentieel gebouw of niet-residentiële gebouweenheid in volle eigendom verkoopt, ruilt, schenkt of inbrengt in een rechtspersoon of hierop een opstalrecht of erfpachtrecht vestigt of overdraagt, moet in de hieraan verbonden publiciteit vermelden dat er verplichtingen gelden als vermeld in paragraaf 1.
Iedereen die voor een residentieel gebouw of een niet-residentieel gebouw of niet-residentiële gebouweenheid een onderhandse overeenkomst voor één van de rechtshandelingen, vermeld in paragraaf 2, eerste lid, opmaakt, moet vermelden dat voor het residentieel gebouw of het niet-residentieel gebouw of de niet-residentiële gebouweenheid verplichtingen gelden als vermeld in paragraaf 1.
De instrumenterende ambtenaar die voor een residentieel gebouw of een niet-residentieel gebouw of niet-residentiële gebouweenheid een authentieke akte voor één van de rechtshandelingen, vermeld in paragraaf 2, eerste lid, opmaakt, moet vermelden welke verplichtingen, als vermeld in paragraaf 1, gelden voor het residentieel gebouw of het niet-residentieel gebouw of de niet-residentiële gebouweenheid.
De Vlaamse Regering kan aan de instrumenterende ambtenaar, de personen, vermeld in het eerste lid, en aan derden verplichtingen opleggen in het kader van de uitvoering van de verplichtingen, vermeld in het eerste tot en met derde lid.
```

### flemish-energy-decree-2009 p-3b2c95046670002285af0e04 (context by lk-380869e8-7604-4f99-88ca-de90b0932d39)

```text
§ 2. In afwijking van paragraaf 1, 3° en 4°, kan de netbeheerder ook overgaan tot het rooien van de aanwezige bomen en beplantingen, als om veiligheidsredenen het recht, vermeld in paragraaf 1, eerste lid, 3° en 4°, niet volstaat.
```

### flemish-energy-decree-2009 p-a5f6bb7c19b6c336645e7c0b (cited by lk-380869e8-7604-4f99-88ca-de90b0932d39)

```text
§ 3. De Vlaamse Regering kan per geval bepalen dat het voor de netbeheerder van algemeen nut is om elektrische lijnen of aardgasleidingen aan te leggen boven of onder private onbebouwde gronden en onder welke voorwaarden dat dient te gebeuren.
De netbeheerder heeft in dat geval het recht de lijnen of leidingen aan te leggen boven of onder deze gronden, voor het toezicht daarop te zorgen en de noodzakelijke onderhouds- en herstellingswerken uit te voeren.
§ 3/1. De Vlaamse Regering kan bepalen in welke gevallen het voor de netbeheerder van algemeen nut is om installaties die deel uitmaken van het elektriciteits- of aardgasdistributienet in of op private onroerende goederen te plaatsen, en onder welke voorwaarden dat moet gebeuren.
De netbeheerder heeft in het geval, vermeld in het eerste lid, de volgende rechten:
1° het recht om de installaties, vermeld in het eerste lid, in of op de onroerende goederen, vermeld in het eerste lid, te plaatsen;
2° het recht om te zorgen voor het toezicht op de installaties, vermeld in het eerste lid;
3° het recht om de noodzakelijke onderhouds- en herstellingswerken uit te voeren.
```

### flemish-energy-decree-2009 p-78bd27882ef3bd0999971848 (context by lk-380869e8-7604-4f99-88ca-de90b0932d39)

```text
§ 4. De aangelegde installaties, kabels, lijnen, leidingen en de bijbehorende uitrustingen blijven eigendom van de netbeheerder. Hij is ertoe gemachtigd alle nodige instandhoudingswerken daarvoor uit te voeren.
```

### flemish-energy-decree-2009 p-71790c4164a455d6318b777b (context by lk-3c5a893f-265b-48c6-823d-5583be6d2077)

```text
§ 2. Met inachtneming van de ter zake geldende grondwettelijke regelen bepaalt de Vlaamse Regering het tarief van de retributie alsook de wijze waarop en de instantie waardoor de retributie wordt geïnd.
```

### flemish-energy-decree-2009 p-4d75801e13e1667bd954725a (cited by lk-3c5a893f-265b-48c6-823d-5583be6d2077)

```text
§ 3. De retributie is hoofdelijk verschuldigd door de verslaggever of de energiedeskundige. De retributie moet binnen de door de Vlaamse Regering bepaalde termijn worden betaald aan de door de Vlaamse Regering aangewezen ontvangers.
```

### flemish-energy-decree-2009 p-0762a7d99d7c7b4f4bcbe22c (context by lk-3c5a893f-265b-48c6-823d-5583be6d2077)

```text
§ 1. Het VEKA berekent en actualiseert minstens jaarlijks de onrendabele toppen volgens een procedure en methode die door de Vlaamse Regering wordt vastgelegd, als vermeld in § 3. De Vlaamse Regering bepaalt in dit kader de verschillende categorieën waarvoor een onrendabele top wordt berekend en houdt daarbij minstens rekening met de gehanteerde technologievorm, de vermogensklasse en de gebruikte brandstof.
De onrendabele toppen worden berekend voor representatieve projectcategorieën. De Vlaamse Regering legt deze representatieve projectcategorieën vast. De Vlaamse Regering kan ook niet-representatieve projectcategorieën vastleggen waarvoor per project een specifieke onrendabele top wordt bepaald.
De onrendabele toppen worden berekend voor nieuwe projecten die certificaten kunnen ontvangen op grond van artikel 7.1.1, § 2, of artikel 7.1.2, § 2, volgens een methodiek die de Vlaamse Regering vastlegt, als vermeld in § 4.
De onrendabele toppen worden ook berekend voor lopende projecten voor de periode dat ze certificaten kunnen ontvangen op grond van artikel 7.1.1, § 1, vierde en vijfde lid, en § 2 of § 3 of artikel 7.1.2, § 2 of § 3, volgens een methodiek die de Vlaamse Regering vastlegt, als vermeld in § 4.
Op basis van de onrendabele toppen berekent het VEKA telkens ook de overeenstemmende bandingfactoren.
De bandingfactoren die van toepassing zijn worden zowel voor nieuwe als voor lopende projecten aangepast als de geactualiseerde bandingfactor meer dan 2 % afwijkt van de bandingfactor die van toepassing is.
De geactualiseerde bandingsfactoren voor lopende projecten en voor nieuwe projecten met een startdatum vanaf 1 augustus tot en met 31 december van het lopende kalenderjaar zijn één maand na de actualisering van toepassing.
Het VEKA deelt minstens een keer per jaar en dit in elk geval voor 30 juni het rapport met de berekening van de onrendabele toppen en overeenstemmende bandingfactoren voor de representatieve en niet-representatieve projectcategorieën, bedoeld in het tweede lid mee aan de Vlaamse Regering en aan de minister.
De Vlaamse Regering legt de procedure vast voor aanpassing van de nieuwe banding factoren op basis van het rapport, meegedeeld aan de Vlaamse Regering en de minister.
Voor relevante technologieën en projecten die buiten de vastgestelde representatieve projectcategorieën vallen, legt het VEKA ook een voorstel voor op basis van een berekening van de onrendabele top en de bandingfactor. Daarbij legt het VEKA op basis van het verwachte aantal toe te kennen certificaten een analyse voor van de verwachte impact op de certificatenmarkt en de certificatenverplichting.
```

### flemish-energy-decree-2009 p-dfe2f351bd4dd0d3d8658448 (context by lk-3d057073-1418-4cb0-9969-c4b6552b126e)

```text
§ 2. Elke toegangshouder bezorgt uiterlijk de twintigste dag van elke maand aan de Vlaamse Belastingdienst een overzicht van de ten laste van de afnemers aangerekende heffingen die hij in de loop van de vorige maand heeft geboekt.
Het model en de wijze van indienen van dit overzicht wordt door de Vlaamse Regering vastgesteld maar bevat minstens:
1° de benaming van de toegangshouder;
2° zijn maatschappelijke zetel en exploitatiezetel;
3° de personalia van de persoon die instaat voor de inning en de storting van de heffing.
De toegangshouder stort uiterlijk de dertigste dag van elke maand de in de vorige maand geïnde heffingen ten gunste van het Energiefonds op de rekening van de Vlaamse Belastingdienst.
```

### flemish-energy-decree-2009 p-ad8261f934ec6cc278ea44e9 (cited by lk-3d057073-1418-4cb0-9969-c4b6552b126e)

```text
§ 3. Om rekening te houden met de heffingen die hem niet volledig gestort zouden worden door afnemers, mag elke toegangshouder een forfait van 0,5 procent afhouden van de heffingen die in rekening worden gebracht op de afrekeningsfacturen en slotfacturen.
Bij de jaarlijkse afsluiting van de rekeningen, uiterlijk zes maanden later, deelt de toegangshouder aan de Vlaamse Belastingdienst het bedrag van de boekhoudkundig geregistreerde niet-invorderbare schuldvorderingen van de heffing mee dat betrekking heeft op de leveringen onderworpen aan deze heffing.
Als het totaal bedrag van de niet-invorderbare schuldvorderingen hoger is dan het jaarlijks bedrag van het forfait bedoeld in het eerste lid, wordt het verschil door de toegangshouder in mindering gebracht van het bedrag van de heffing dat de toegangshouder op de volgende vervaldatum moet storten.
Als het totaal bedrag van de niet-invorderbare schuldvorderingen lager is dan het jaarlijks bedrag van het forfait bedoeld in het eerste lid, wordt het verschil door de toegangshouder opgeteld bij het bedrag van de heffing dat de toegangshouder op de volgende vervaldatum moet storten.
```

### flemish-energy-decree-2009 p-c6cf87c17d29888d8de1e246 (context by lk-3d057073-1418-4cb0-9969-c4b6552b126e)

```text
§ 1. Het VEKA houdt een databank voor premies en subsidies bij. In die databank worden gegevens bewaard en verwerkt die noodzakelijk zijn voor de voorbereiding, ondersteuning, monitoring en evaluatie van het Vlaamse energie- en klimaatbeleid, voor de aanvraag, toekenning of weigering, uitbetaling en terugvordering van de door of krachtens dit decreet ingevoerde premies en subsidies, voor de correcte toepassing van de voorschriften die op die premies en subsidies van toepassing zijn, voor het voorkomen, detecteren en vaststellen van energiefraude, en om te voldoen aan de rapporteringsverplichtingen die op de diensten van de Vlaamse overheid rusten. Die gegevens omvatten persoons- en identificatiegegevens van natuurlijke personen en rechtspersonen die een dergelijke premie of subsidie aanvragen of hebben aangevraagd, en gegevens over de investeringen waarvoor een premie of subsidie werd aangevraagd en verkregen. De Vlaamse Regering bepaalt binnen die grenzen welke gegevens van welke natuurlijke personen en rechtspersonen in de databank worden bijgehouden, verwerkt, doorgestuurd en opgenomen. Voor de unieke identificatie van de betrokkene kan het ondernemingsnummer, het rijksregisternummer of het BIS-nummer opgevraagd en verwerkt worden in het kader van de behandeling van premie- of subsidieaanvragen.
De databank, vermeld in het eerste lid, heeft de volgende doelstellingen:
1° de voorbereiding en uitvoering van het Vlaamse energie- en klimaatbeleid ondersteunen, en dat beleid monitoren en evalueren;
2° voldoen aan de rapporteringsvereisten voor energie en klimaat die in de federale, gewestelijke en Europese regelgeving zijn opgenomen;
3° de Vlaamse en Europese doelstellingen voor energie- en klimaatbeleid monitoren;
4° data over energie en klimaat voor communicatie en sensibilisering ter beschikking stellen;
5° data aanleveren voor beleidsmatig wetenschappelijk onderzoek rond energie en klimaat;
6° informatie ter beschikking stellen om informatievragen rond energie, klimaat, premies en subsidies te beantwoorden;
7° aangevraagde en toegekende premies en subsidies controleren;
8° informatie ter beschikking stellen om natuurlijke personen en rechtspersonen actief te kunnen informeren over premies en subsidies;
9° energiefraude opsporen en detecteren.
```

### flemish-energy-decree-2009 p-d06b8c690b1acb1dc54d9d40 (context by lk-3d64e59a-3b4e-4e1b-afd3-e0038f2f478f)

```text
[... (vernietigd bij arrest 5/2021 van het Grondwettelijk Hof van 14 januari 2021)]
```

### flemish-energy-decree-2009 p-7acc1a3e724198ec865859e6 (cited by lk-3d64e59a-3b4e-4e1b-afd3-e0038f2f478f)

```text
§ 1. De netbeheerder kan de toevoer van elektriciteit of aardgas alleen in de volgende gevallen afsluiten :
1° bij een onmiddellijke bedreiging van de veiligheid, zolang die toestand duurt;
2° bij een leegstaande woning, na het volgen van een procedure die door de Vlaamse Regering wordt bepaald;
3° bij energiefraude als vermeld in artikel 1.1.3, 40° /1, a), b), c), d) en g) van de huishoudelijke afnemer, na het volgen van een procedure die door de Vlaamse Regering wordt bepaald;
4° als de huishoudelijke afnemer geen wanbetaler is en weigert om een leveringscontract te sluiten, na het volgen van een procedure die door de Vlaamse Regering wordt bepaald;
5° als de huishoudelijke afnemer weigert om aan de netbeheerder toegang te geven tot de ruimte waarin de elektriciteits- of aardgasmeter is opgesteld en waarover hij het eigendoms- of gebruiksrecht heeft, voor de plaatsing, de inschakeling, de controle of de meteropname van de elektriciteitsmeter, inclusief de budgetmeter voor elektriciteit en de stroombegrenzer of van de aardgasmeter, inclusief de budgetmeter voor aardgas of voor werken aan de aansluiting;
6° als de huishoudelijke afnemer weigert om aan de netbeheerder toegang te geven tot de ruimte waarin de budgetmeter voor elektriciteit is opgesteld en waarover hij het eigendoms- of gebruiksrecht heeft, voor technische ingrepen aan de meter die nodig zijn om de opgelegde regelingen in het kader van de sociale openbaredienstverplichtingen mogelijk te maken en die niet vanop afstand uitgevoerd kunnen worden;
7° als de huishoudelijke afnemer weigert om met de netbeheerder een afbetalingsplan te sluiten of als hij het gesloten afbetalingsplan met de netbeheerder niet naleeft, onder de voorwaarden die door de Vlaamse Regering worden bepaald, en na het volgen van een procedure die door de Vlaamse Regering wordt bepaald;
8° als het leveringscontract van de huishoudelijke afnemer werd opgezegd om een andere reden dan wanbetaling en als de huishoudelijke afnemer binnen een periode die door de Vlaamse Regering wordt vastgelegd, geen leveringscontract heeft gesloten, tenzij de betreffende afnemer kan aantonen dat hij geen leveringscontract heeft kunnen sluiten.
[... (vernietigd bij arrest 5/2021 van het Grondwettelijk Hof van 14 januari 2021)]
In de gevallen, vermeld in 5°, 6°, 7° en 8°, van het eerste lid, kan de Vlaamse Regering de afsluiting van de elektriciteits- of aardgastoevoer in bepaalde periodes beperken of verbieden.
De netbeheerder kan alleen in het voordeel van de huishoudelijke afnemer afwijken van het advies van de lokale adviescommissie.
```

### flemish-energy-decree-2009 p-3e5505f251e9dc77a03a603d (context by lk-3d64e59a-3b4e-4e1b-afd3-e0038f2f478f)

```text
§ 2. In het geval, vermeld in § 1, 1°, komen alle kosten die verbonden zijn aan de afsluiting of heraansluiting van de huishoudelijke afnemer, ten laste van de netbeheerder, tenzij de netbeheerder kan aantonen dat de oorzaak van de onveiligheid toegeschreven kan worden aan de huishoudelijke afnemer of aan de eigenaar van de woning.
In de gevallen, vermeld in § 1, 2°, komen alle kosten die verbonden zijn aan de afsluiting en de heraansluiting van de woning, ten laste van de eigenaar van de woning.
In de gevallen, vermeld in § 1, 3°, 4°, 5°, 6°, 7° en 8°, komen alle kosten die verbonden zijn aan de afslui-ting en de heraansluiting van de huishoudelijke afnemer, ten laste van die huishoudelijke afnemer.
In afwijking van de vorige leden vallen de kosten die verbonden zijn aan de heraansluiting steeds ten laste van de netbeheerder als blijkt dat de huishoudelijke afnemer ten onrechte werd afgesloten.
```

