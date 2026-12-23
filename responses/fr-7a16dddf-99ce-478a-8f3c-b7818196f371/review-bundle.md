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
  "seconds": 32.8,
  "detail": "run by the remote factory executor at 26b1061cd7eb253a3e01a6c49ce0d724c5a4a880"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 3.8,
  "detail": "run by the remote factory executor at 26b1061cd7eb253a3e01a6c49ce0d724c5a4a880"
 }
]
```

## lk-37ec7331-aac5-499d-ab99-462f926bdc99

- inputSha256: `bfecf1784db29eebeccf320813e940c67be8a8d76cb31a6468d41d0a7258f61d`
- dependencyDigests: `{}`
- passages: flemish-gipod-decree-2014/p-fa0ae0fafc468d2499bd6c48 (context), flemish-gipod-decree-2014/p-06f83c8ee913496b1538646d (cited), flemish-gipod-decree-2014/p-a2b0b16fbbbc1179e8356b10 (cited), flemish-gipod-decree-2014/p-29a04919abea69b89f1778e9 (context), flemish-gipod-government-decree-2016/p-ce8f9b9236a6225b330dcae6 (context), flemish-gipod-government-decree-2016/p-f7ea911ef6c876803c389bd2 (cited), flemish-gipod-government-decree-2016/p-5ba41ae5ca58bcb867915458 (context), flemish-gipod-government-decree-2016/p-220effd103562ed007ae41cc (context), flemish-gipod-government-decree-2016/p-9ecd975e8673189c934d48e0 (cited), flemish-gipod-government-decree-2016/p-7d887c9cd3ff24e849571945 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-37ec7331-aac5-499d-ab99-462f926bdc99","kind":"financial","title":"GIPOD decree of 4 April 2014, art. 16, §§ 1-2, with implementing decree of 9 December 2016, arts. 5 and 9: an administrative fine of EUR 100 to 10,000 may be imposed on a person who commits a sixth breach of the obligations of GIPOD decree arts. 8 to 13 within one year of the first, after five breaches and a written reminder and after a hearing; the fine is imposed within one year of the sixth breach by registered letter or letter against receipt; agency staff send a registered notice of default with a compliance period, set the amount by the seriousness of the hindrance, the size of the occupied zone and its duration, and the fine is paid within thirty days","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-gipod-decree-2014","passageId":"p-06f83c8ee913496b1538646d","versionId":"1423526","versionStart":"2021-05-10","quote":"Een administratieve geldboete van 100 tot 10.000 euro kan worden opgelegd aan iedere natuurlijke persoon of rechtspersoon die zes keer een inbreuk pleegt op de verplichtingen, vermeld in artikel 8 tot en met 13, als aan de volgende cumulatieve voorwaarden is voldaan:"},{"id":"e2","sourceId":"flemish-gipod-decree-2014","passageId":"p-06f83c8ee913496b1538646d","versionId":"1423526","versionStart":"2021-05-10","quote":"2° de betrokken persoon pleegt een zesde inbreuk binnen een termijn van één jaar na de eerste inbreuk;"},{"id":"e3","sourceId":"flemish-gipod-decree-2014","passageId":"p-a2b0b16fbbbc1179e8356b10","versionId":"1423526","versionStart":"2021-05-10","quote":"De administratieve geldboete kan alleen worden opgelegd binnen een termijn van één jaar na de dag van de zesde inbreuk."},{"id":"e4","sourceId":"flemish-gipod-decree-2014","passageId":"p-a2b0b16fbbbc1179e8356b10","versionId":"1423526","versionStart":"2021-05-10","quote":"De betrokken natuurlijke persoon of rechtspersoon wordt van de beslissing tot het opleggen van de administratieve geldboete op de hoogte gebracht met een ter post aangetekende brief of met een brief tegen ontvangstbewijs."},{"id":"e5","sourceId":"flemish-gipod-government-decree-2016","passageId":"p-f7ea911ef6c876803c389bd2","versionId":"1305666","versionStart":"2017-01-01","quote":"stelt het de betrokkene met een aangetekende brief in gebreke door vermelding van de feiten en de inbreuken, en maant het hem aan om, voor zover dat nog mogelijk is, binnen een door het agentschap te bepalen termijn die loopt vanaf de datum van de afgifte op de post van de aangetekende brief, zijn verplichtingen alsnog na te komen."},{"id":"e6","sourceId":"flemish-gipod-government-decree-2016","passageId":"p-f7ea911ef6c876803c389bd2","versionId":"1305666","versionStart":"2017-01-01","quote":"1° de ernst van de hinder voor de weggebruikers;\n2° de grootte van de zone die is ingenomen;\n3° de periode van de inname van de openbare weg."},{"id":"e7","sourceId":"flemish-gipod-government-decree-2016","passageId":"p-f7ea911ef6c876803c389bd2","versionId":"1305666","versionStart":"2017-01-01","quote":"De administratieve geldboete moet worden betaald binnen dertig dagen nadat de beslissing definitief is geworden."},{"id":"e8","sourceId":"flemish-gipod-government-decree-2016","passageId":"p-9ecd975e8673189c934d48e0","versionId":"1367567","versionStart":"2019-03-24","quote":"Dit besluit treedt in werking op 1 januari 2017 met uitzondering van artikel 1, 2 en 4, die in werking treden op 1 juni 2021."},{"id":"e9","sourceId":"flemish-gipod-decree-2014","passageId":"p-06f83c8ee913496b1538646d","versionId":"1423526","versionStart":"2021-05-10","quote":"1° de betrokken persoon heeft vijf inbreuken gepleegd op de verplichtingen, vermeld in artikel 8 tot en met 13, en heeft vervolgens een schriftelijke aanmaning ontvangen om die verplichtingen na te leven;"},{"id":"e10","sourceId":"flemish-gipod-decree-2014","passageId":"p-06f83c8ee913496b1538646d","versionId":"1423526","versionStart":"2021-05-10","quote":"3° de betrokken persoon heeft, al dan niet bijgestaan door een raadsman, de kans gekregen om gehoord te worden."},{"id":"e11","sourceId":"flemish-gipod-decree-2014","passageId":"p-06f83c8ee913496b1538646d","versionId":"1423526","versionStart":"2021-05-10","quote":"Bij het bepalen van het bedrag van de administratieve geldboete wordt rekening gehouden met de ernst van de inbreuk en, in voorkomend geval, met verzachtende omstandigheden."}],"actor":{"text":"Any natural or legal person bound by GIPOD decree arts. 8 to 13, such as an initiator of earthworks or works.","evidenceIds":["e1"]},"action":{"text":"May receive an administrative fine after repeated breaches.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Five breaches, a written reminder, a sixth breach within one year of the first, and a hearing.","evidenceIds":["e1","e9","e2","e10","e5"]}],"timing":[{"text":"Fine within one year of the sixth breach, notified by registered letter or letter against receipt; payment within thirty days of the final decision; implementing art. 5 in force since 1 January 2017.","evidenceIds":["e3","e4","e7","e8"]}],"quantities":[{"text":"EUR 100 to 10,000; under the decree the amount takes account of the seriousness of the breach and any mitigating circumstances, and under the implementing decree of the hindrance severity, zone size and duration.","evidenceIds":["e1","e11","e6"]}],"limitations":["Archived Codex Vlaanderen open-data version of the GIPOD decree of 4 April 2014 (SHA-256 fd37a1c0…); the quoted article version is dated as shown in the archive. Later amendments after the archive date were not checked.","Archived Codex Vlaanderen open-data version of the GIPOD implementing decree of 9 December 2016 (SHA-256 4c24587d…); the quoted article version is dated as shown in the archive. Later amendments were not checked.","The quoted art. 16 versions date from 10 May 2021 (decree) and 1 January 2017 (implementing art. 5) in the archive. The Flemish enforcement framework of 2023-2026 was not checked for changes to GIPOD sanctions. Implementing decree art. 3/1 adds that missed GIPOD deadlines cannot lead to a fine when the required permits allow an earlier start.","Flie does not connect to GIPOD; a site record could remind the office of these GIPOD and permit deadlines as the company's own planning aid, never as confirmation that the entry or permit exists.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-45f735c6-af76-4a60-a176-79aa2fbbd574

- inputSha256: `d26f4d64427dc82a0e3c61faa1f7c72cc703d8724faf934eba4079ec5ea24c48`
- dependencyDigests: `{}`
- passages: flemish-gipod-government-decree-2016/p-ffbc8ce116323716dfd7c969 (context), flemish-gipod-government-decree-2016/p-9124e3d03ffe1aaa5b927841 (cited), flemish-gipod-government-decree-2016/p-f45ac8d16b95d36e5603d47f (context), flemish-gipod-decree-2014/p-637e88b80fe6509ef83608e6 (context), flemish-gipod-decree-2014/p-6bdefe5c205b6cb1332d6ee7 (cited), flemish-gipod-decree-2014/p-5a0088b205c73ffa4369029c (context), flemish-gipod-decree-2014/p-c07249f3d02846aeb6bb196c (context), flemish-gipod-decree-2014/p-775847e36d4e8cef08f5f9f0 (cited), flemish-gipod-decree-2014/p-53d6113cb56f9f3b074c4b48 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-45f735c6-af76-4a60-a176-79aa2fbbd574","kind":"deadline","title":"GIPOD implementing decree of 9 December 2016, art. 3/1 (version from 13 November 2022): earthworks occupying the public road are entered in GIPOD before the start: category 1 (over 50 m², over 100 m or boring over 50 m) at least two months before, or six months if it may cause utility relocation works; category 2 (over 3 m², over 10 running metres or boring over 10 m) at least four weeks before; category 3 (smaller) at the latest the working day before; the category 2 period does not apply to individual utility customer connections that must start faster, local or sector rules remain, and missing these periods cannot lead to a fine where the required permits allow an earlier start","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-gipod-government-decree-2016","passageId":"p-9124e3d03ffe1aaa5b927841","versionId":"1457852","versionStart":"2022-11-13","quote":"1° een grondwerk van categorie 1 dat geen aanleiding kan geven tot een verplaatsingswerk: uiterlijk twee maanden voor de start van de grondwerken;\n2° een grondwerk van categorie 1 dat aanleiding kan geven tot een verplaatsingswerk: uiterlijk zes maanden voor de start van de grondwerken;\n3° een grondwerk van categorie 2: uiterlijk vier weken voor de start van de grondwerken;\n4° een grondwerk van categorie 3: uiterlijk de werkdag voor de start van de grondwerken."},{"id":"e2","sourceId":"flemish-gipod-government-decree-2016","passageId":"p-9124e3d03ffe1aaa5b927841","versionId":"1457852","versionStart":"2022-11-13","quote":"a) een oppervlak, al dan niet een sleuf, dat groter is dan 3 m2, wordt opengebroken;\nb) meer dan tien lopende meter wordt opengebroken;\nc) een boring van meer dan tien lopende meter wordt uitgevoerd;"},{"id":"e3","sourceId":"flemish-gipod-government-decree-2016","passageId":"p-9124e3d03ffe1aaa5b927841","versionId":"1457852","versionStart":"2022-11-13","quote":"De termijn, vermeld in het eerste lid, 3°, is niet van toepassing als de werken betrekking hebben op individuele klantaansluitingen van nutsvoorzieningen die sneller moeten starten."},{"id":"e4","sourceId":"flemish-gipod-government-decree-2016","passageId":"p-9124e3d03ffe1aaa5b927841","versionId":"1457852","versionStart":"2022-11-13","quote":"De termijnen, vermeld in het eerste lid, 1° tot en met 4°, doen geen afbreuk aan de bepalingen uit de toepasselijke lokale of sectorreglementering."},{"id":"e5","sourceId":"flemish-gipod-government-decree-2016","passageId":"p-9124e3d03ffe1aaa5b927841","versionId":"1457852","versionStart":"2022-11-13","quote":"Als de vereiste vergunningen sneller starten toelaten dan kan het niet respecteren van de termijnen, vermeld in het eerste lid, 1° tot en met 4°, geen aanleiding geven tot een administratieve boete"},{"id":"e6","sourceId":"flemish-gipod-decree-2014","passageId":"p-6bdefe5c205b6cb1332d6ee7","versionId":"1546594","versionStart":"2026-07-23","quote":"een grondwerk waarbij een oppervlak van meer dan 50 m2, of een lengte van meer dan 100 lopende meter wordt opengebroken, of waarbij een boring van meer dan 50 lopende meter wordt uitgevoerd."},{"id":"e7","sourceId":"flemish-gipod-decree-2014","passageId":"p-775847e36d4e8cef08f5f9f0","versionId":"1546591","versionStart":"2026-07-23","quote":"Elk grondwerk wordt in het GIPOD ingegeven door de initiatiefnemer of door een natuurlijk persoon of rechtspersoon die de initiatiefnemer heeft aangewezen."}],"actor":{"text":"Initiator of earthworks on the public road, or its designee (GIPOD decree art. 8, § 1).","evidenceIds":["e1","e7"]},"action":{"text":"Enter each earthwork in GIPOD within the category deadline before work starts.","evidenceIds":["e1"]},"conditions":[{"text":"Category 1 per GIPOD decree art. 11, § 1; category 2 above 3 m², 10 m or a 10 m boring; category 3 the rest.","evidenceIds":["e2","e6"]}],"exceptions":[{"text":"Category 2 period not applicable to individual utility customer connections that must start faster.","evidenceIds":["e3"]},{"text":"Local or sector regulations remain applicable.","evidenceIds":["e4"]},{"text":"No fine for missed periods where the permits allow an earlier start.","evidenceIds":["e5"]}],"timing":[{"text":"Two months / six months / four weeks / the working day before the start.","evidenceIds":["e1"]}],"quantities":[{"text":"3 m², 10 m, 10 m boring; 50 m², 100 m, 50 m boring.","evidenceIds":["e2","e6"]}],"limitations":["Archived Codex Vlaanderen open-data version of the GIPOD implementing decree of 9 December 2016 (SHA-256 4c24587d…); the quoted article version is dated as shown in the archive. Later amendments were not checked.","The list of exempt earthworks (art. 3, e.g. preparatory borings, survey trenches, re-paving after a registered earthwork, street furniture) is outside the assigned passages and was read as context only.","A contractor executing earthworks for a utility or a municipality may be the initiator's designee; who enters the data is a contractual question.","Flie does not connect to GIPOD; a site record could remind the office of these GIPOD and permit deadlines as the company's own planning aid, never as confirmation that the entry or permit exists.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-5c91b920-3b2f-4e8e-89d9-40d31676e733

- inputSha256: `fd58922c87ee9566d29b95512391a8bcfbdf40a76c1ff203cc647b56e4c1e79e`
- dependencyDigests: `{}`
- passages: flemish-gipod-decree-2014/p-0d424b20f8ea420e5675c2cf (context), flemish-gipod-decree-2014/p-2a9564610d4a8904a9140f25 (cited), flemish-gipod-decree-2014/p-39e4dd71f316a1404c0b9fe1 (context), flemish-gipod-government-decree-2016/p-79e408298b51b6f511c1ecc7 (context), flemish-gipod-government-decree-2016/p-d21383a276a182f1536792c4 (cited), flemish-gipod-government-decree-2016/p-83dd6c56ad4adf702ec6bb70 (cited), flemish-gipod-government-decree-2016/p-e98c04c1c63addbd576945fe (context)

```json
{"schemaVersion":"1.1.0","id":"lk-5c91b920-3b2f-4e8e-89d9-40d31676e733","kind":"deadline","title":"GIPOD decree of 4 April 2014, art. 12, with implementing decree of 9 December 2016, art. 4: every detour set up for an earthwork, work or event is entered in GIPOD by the municipality or its designee, with the initial proposal at least three weeks before the detour starts (or immediately once the causing occupation becomes known later), stating at least the route, direction, period, description and the road users who must follow it","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-gipod-decree-2014","passageId":"p-2a9564610d4a8904a9140f25","versionId":"1440063","versionStart":"2022-01-01","quote":"Als een omleiding wordt ingesteld voor een grondwerk, een werk of een evenement, wordt die in het GIPOD ingegeven."},{"id":"e2","sourceId":"flemish-gipod-government-decree-2016","passageId":"p-d21383a276a182f1536792c4","versionId":"1457860","versionStart":"2022-11-13","quote":"Elke omleiding als vermeld in artikel 12 van het GIPOD-decreet van 4 april 2014 wordt ofwel door de gemeente, ofwel door de natuurlijke persoon of rechtspersoon die de gemeente heeft aangewezen, ingegeven in het GIPOD. Het initiële voorstel van omleiding wordt uiterlijk drie weken vóór de geplande aanvang van de omleiding ingegeven."},{"id":"e3","sourceId":"flemish-gipod-government-decree-2016","passageId":"p-d21383a276a182f1536792c4","versionId":"1457860","versionStart":"2022-11-13","quote":"In dat geval moet de omleiding onmiddellijk bij kennisneming van de veroorzakende geplande werkopdracht of andere inname worden ingegeven in het GIPOD."},{"id":"e4","sourceId":"flemish-gipod-government-decree-2016","passageId":"p-83dd6c56ad4adf702ec6bb70","versionId":"1457860","versionStart":"2022-11-13","quote":"1° het traject;\n2° de richting;\n3° de periode;\n4° een beschrijving;\n5° de weggebruikers die de omleiding moeten volgen."}],"actor":{"text":"Municipality or the person it designates (possibly the contractor).","evidenceIds":["e2"]},"action":{"text":"Enter the detour in GIPOD with the minimum information.","evidenceIds":["e1","e2","e4"]},"exceptions":[{"text":"If the causing occupation is not known in time, enter it immediately on becoming aware.","evidenceIds":["e3"]}],"timing":[{"text":"Initial proposal at least three weeks before the detour starts.","evidenceIds":["e2"]}],"limitations":["Archived Codex Vlaanderen open-data version of the GIPOD decree of 4 April 2014 (SHA-256 fd37a1c0…); the quoted article version is dated as shown in the archive. Later amendments after the archive date were not checked.","Archived Codex Vlaanderen open-data version of the GIPOD implementing decree of 9 December 2016 (SHA-256 4c24587d…); the quoted article version is dated as shown in the archive. Later amendments were not checked.","A contractor only has this duty if the municipality designates it.","Flie does not connect to GIPOD; a site record could remind the office of these GIPOD and permit deadlines as the company's own planning aid, never as confirmation that the entry or permit exists.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-72c24059-7615-4b25-bf23-d6aafedfb9d7

- inputSha256: `35759300a8dec1c5f32da562f2b1ad2e6a79f3d7e1c94829029e9b45953a0950`
- dependencyDigests: `{}`
- passages: flemish-gipod-decree-2014/p-76e0ae58501d3e2733aef2a9 (context), flemish-gipod-decree-2014/p-1c8c431b2d38c28b946ed7bd (cited), flemish-gipod-decree-2014/p-1dcd9118e5e22edf62c2ff7a (context), flemish-gipod-decree-2014/p-6121509de0c8de09fc835661 (context), flemish-gipod-decree-2014/p-0b6a6fbde827c082f9551d25 (cited), flemish-gipod-decree-2014/p-e54a3660b3c021ee70e5cc25 (context), flemish-gipod-decree-2014/p-c07249f3d02846aeb6bb196c (context), flemish-gipod-decree-2014/p-775847e36d4e8cef08f5f9f0 (cited), flemish-gipod-decree-2014/p-53d6113cb56f9f3b074c4b48 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-72c24059-7615-4b25-bf23-d6aafedfb9d7","kind":"obligation","title":"GIPOD decree of 4 April 2014, arts. 8, § 5 and 9, § 3 (version from 23 July 2026): the initiator or its designee files every application for a signalisation permit or annual signalisation permit for earthworks or works, except signalisation on motorways, with the municipality through the municipal e-desk, or through the GIPOD e-desk if the municipality has none; for works (art. 9, § 3), the municipality forwards the data of a municipal e-desk filing to GIPOD and a GIPOD e-desk filing registers the work automatically","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-gipod-decree-2014","passageId":"p-1c8c431b2d38c28b946ed7bd","versionId":"1546591","versionStart":"2026-07-23","quote":"De initiatiefnemer, of een natuurlijk persoon of rechtspersoon die de initiatiefnemer heeft aangewezen, dient alle aanvragen tot signalisatievergunning of jaarvergunning signalisatie, met uitzondering van de aanvragen voor signalisatie op autosnelwegen, bij de gemeente in via het e-loket van de gemeente of via het e-loket van het GIPOD als de gemeente zelf niet over een e-loket beschikt."},{"id":"e2","sourceId":"flemish-gipod-decree-2014","passageId":"p-0b6a6fbde827c082f9551d25","versionId":"1546592","versionStart":"2026-07-23","quote":"Als de aanvraag, vermeld in het eerste lid, via het e-loket van de gemeente gebeurt, stuurt de gemeente de voor het GIPOD noodzakelijke informatie door naar het GIPOD, wat resulteert in een registratie in het GIPOD."},{"id":"e3","sourceId":"flemish-gipod-decree-2014","passageId":"p-0b6a6fbde827c082f9551d25","versionId":"1546592","versionStart":"2026-07-23","quote":"Als de aanvraag, vermeld in het eerste lid, via het e-loket van het GIPOD wordt ingediend, wordt het werk automatisch geregistreerd in het GIPOD."},{"id":"e4","sourceId":"flemish-gipod-decree-2014","passageId":"p-775847e36d4e8cef08f5f9f0","versionId":"1546591","versionStart":"2026-07-23","quote":"Elk grondwerk wordt in het GIPOD ingegeven door de initiatiefnemer of door een natuurlijk persoon of rechtspersoon die de initiatiefnemer heeft aangewezen."},{"id":"e5","sourceId":"flemish-gipod-decree-2014","passageId":"p-0b6a6fbde827c082f9551d25","versionId":"1546592","versionStart":"2026-07-23","quote":"De initiatiefnemer, of een natuurlijk persoon of rechtspersoon die de initiatiefnemer heeft aangewezen, dient alle aanvragen tot signalisatievergunning of jaarvergunning signalisatie, met uitzondering van de aanvragen voor signalisatie op autosnelwegen, bij de gemeente in via het e-loket van de gemeente of via het e-loket van het GIPOD als de gemeente niet over een eigen e-loket beschikt."}],"actor":{"text":"Initiator of earthworks or works, or its designee.","evidenceIds":["e1","e5"]},"action":{"text":"File signalisation permit applications with the municipality through the prescribed e-desk.","evidenceIds":["e1","e5"]},"conditions":[{"text":"For works (art. 9, § 3): after a filing through the municipal e-desk the municipality forwards the information to GIPOD, which results in a registration; a filing through the GIPOD e-desk registers the work automatically. Art. 8, § 5 (earthworks) contains no such sentence; earthworks are entered in GIPOD under art. 8, § 1.","evidenceIds":["e2","e3","e4"]}],"exceptions":[{"text":"Signalisation on motorways is excluded.","evidenceIds":["e1","e5"]}],"limitations":["Archived Codex Vlaanderen open-data version of the GIPOD decree of 4 April 2014 (SHA-256 fd37a1c0…); the quoted article version is dated as shown in the archive. Later amendments after the archive date were not checked.","The forwarding and automatic-registration sentences are in art. 9, § 3 (works) only; art. 8, § 5 (earthworks) leaves the transfer of e-desk data to periods set by the government.","The minimum data (signalisation plan, site zone drawn on the GRB, period) are in implementing decree arts. 3/3 and 3/5, outside the assigned passages.","Flie does not connect to GIPOD; a site record could remind the office of these GIPOD and permit deadlines as the company's own planning aid, never as confirmation that the entry or permit exists.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-851009b9-9a36-4878-bf2f-1eefddcf8097

- inputSha256: `91c14db9b22615dc5e2c21bd263ff427c4f763502d5f5098bffa71191a81d6f1`
- dependencyDigests: `{}`
- passages: flemish-gipod-decree-2014/p-355488767dbf9b59078e6cfc (context), flemish-gipod-decree-2014/p-76e0ae58501d3e2733aef2a9 (cited), flemish-gipod-decree-2014/p-1c8c431b2d38c28b946ed7bd (context)

```json
{"schemaVersion":"1.1.0","id":"lk-851009b9-9a36-4878-bf2f-1eefddcf8097","kind":"obligation","title":"GIPOD decree of 4 April 2014, art. 8, § 4 (version from 23 July 2026): where earthworks need a permission or an annual earthworks permit, or must be notified to the road manager, the initiator or its designee sends all notifications and applications with the documents to the road manager through GIPOD; the municipality is always informed through GIPOD when it is not the road manager, and the road manager answers through GIPOD, without prejudice to sector rules","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-gipod-decree-2014","passageId":"p-76e0ae58501d3e2733aef2a9","versionId":"1546591","versionStart":"2026-07-23","quote":"In deze paragraaf wordt verstaan onder jaarvergunning grondwerken: een vergunning op jaarbasis van de bevoegde overheid om bepaalde grondwerken uit te voeren."},{"id":"e2","sourceId":"flemish-gipod-decree-2014","passageId":"p-76e0ae58501d3e2733aef2a9","versionId":"1546591","versionStart":"2026-07-23","quote":"Als de initiatiefnemer over een toelating of over een jaarvergunning grondwerken moet beschikken, of die grondwerken moet melden aan de domeinbeheerder, richt de initiatiefnemer of een natuurlijk persoon of rechtspersoon die de initiatiefnemer heeft aangewezen, alle meldingen en de volgende aanvragen met de nodige documenten aan de domeinbeheerder via het GIPOD:"},{"id":"e3","sourceId":"flemish-gipod-decree-2014","passageId":"p-76e0ae58501d3e2733aef2a9","versionId":"1546591","versionStart":"2026-07-23","quote":"Als de gemeente bij een aanvraag of melding als vermeld in het tweede lid geen domeinbeheerder is, wordt de gemeente altijd op de hoogte gebracht van de voormelde aanvragen of meldingen via het GIPOD."},{"id":"e4","sourceId":"flemish-gipod-decree-2014","passageId":"p-76e0ae58501d3e2733aef2a9","versionId":"1546591","versionStart":"2026-07-23","quote":"De domeinbeheerder verstuurt elk antwoord in het kader van de aanvraag, vermeld in het tweede lid, via het GIPOD."},{"id":"e5","sourceId":"flemish-gipod-decree-2014","passageId":"p-76e0ae58501d3e2733aef2a9","versionId":"1546591","versionStart":"2026-07-23","quote":"De verplichtingen, vermeld in dit decreet, doen geen afbreuk aan de bepalingen uit toepasselijke sectorreglementering."}],"actor":{"text":"Initiator of earthworks or a person it designates.","evidenceIds":["e2"]},"action":{"text":"Send permission applications, annual earthworks permit applications and notifications to the road manager through GIPOD.","evidenceIds":["e2"]},"conditions":[{"text":"The earthworks need a permission or annual permit or must be notified.","evidenceIds":["e1","e2"]},{"text":"The municipality is informed through GIPOD when it is not the road manager; the road manager answers through GIPOD.","evidenceIds":["e3","e4"]}],"exceptions":[{"text":"Sector regulations remain applicable.","evidenceIds":["e5"]}],"timing":[{"text":"Article version from 23 July 2026.","evidenceIds":["e2"]}],"limitations":["Archived Codex Vlaanderen open-data version of the GIPOD decree of 4 April 2014 (SHA-256 fd37a1c0…); the quoted article version is dated as shown in the archive. Later amendments after the archive date were not checked.","The minimum data and transfer periods are set by the government (implementing decree art. 3/2, outside the assigned passages).","Flie does not connect to GIPOD; a site record could remind the office of these GIPOD and permit deadlines as the company's own planning aid, never as confirmation that the entry or permit exists.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-8cf2d647-9b84-4440-ae92-6f9cb5f57f86

- inputSha256: `0f3b861fe2ae4322e607f0d0784602efc69f2afa5fa391a6aa930648b84db37a`
- dependencyDigests: `{}`
- passages: flemish-permit-decree-2014/p-d1588154ee4060d3068365af (context), flemish-permit-decree-2014/p-9856e452169670efc4733eea (cited), flemish-permit-decree-2014/p-72c994614513dcb9b281b3f4 (context), flemish-permit-decree-2014/p-f0046b67956f7b92789e26e3 (context), flemish-permit-decree-2014/p-1dd1060a16d434ee26a4d8d2 (cited), flemish-permit-decree-2014/p-0c200269f70319e1d1e85938 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-8cf2d647-9b84-4440-ae92-6f9cb5f57f86","kind":"deadline","title":"Environmental Permit Decree art. 32, § 4 (version from 23 February 2024): if the competent authority takes no decision within the set or extended period, the environmental permit is deemed refused; the periods are only indicative (termijnen van orde) where the application results from a change of the classification list requiring an EIA, environmental safety report or appropriate assessment, in which case operation may continue until a final decision","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-permit-decree-2014","passageId":"p-9856e452169670efc4733eea","versionId":"1495836","versionStart":"2024-02-23","versionEnd":"2999-12-31","quote":"§4. Als geen beslissing is genomen binnen de vastgestelde of in voorkomend geval verlengde termijn, wordt de omgevingsvergunning geacht te zijn geweigerd."},{"id":"e2","sourceId":"flemish-permit-decree-2014","passageId":"p-9856e452169670efc4733eea","versionId":"1495836","versionStart":"2024-02-23","versionEnd":"2999-12-31","quote":"In afwijking van het eerste lid, worden de termijnen, vermeld in paragraaf 1, als termijnen van orde beschouwd als de vergunningsaanvraag het gevolg is van een wijziging of aanvulling van de indelingslijst waardoor een milieueffectrapport of een omgevingsveiligheidsrapport moet worden opgesteld of een passende beoordeling moet worden uitgevoerd. In voorkomend geval mag de exploitatie worden voortgezet tot een definitieve beslissing wordt genomen over de vergunningsaanvraag."},{"id":"e3","sourceId":"flemish-permit-decree-2014","passageId":"p-1dd1060a16d434ee26a4d8d2","versionId":"1495836","versionStart":"2024-02-23","versionEnd":"2999-12-31","quote":"§1. De bevoegde overheid, vermeld in artikel 15, neemt een beslissing over een vergunningsaanvraag binnen een termijn van:\n1° honderdenvijf dagen als geen advies van een omgevingsvergunningscommissie vereist is;\n2° honderdtwintig dagen als een advies van een omgevingsvergunningscommissie vereist is."}],"actor":{"text":"Applicant for an environmental permit and the competent authority (art. 15).","evidenceIds":["e1","e3"]},"action":{"text":"Silence of the authority beyond the decision period counts as a refusal of the permit, not as a grant.","evidenceIds":["e1"]},"exceptions":[{"text":"For applications caused by a change of the classification list that requires an EIA, safety report or appropriate assessment, the periods are indicative and the operation may continue until a final decision.","evidenceIds":["e2"]}],"timing":[{"text":"Decision period in § 1: 105 days without, 120 days with an advice of an environmental permit commission (as possibly extended under the article).","evidenceIds":["e3"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Environmental Permit Decree of 25 April 2014 (omgevingsvergunningsdecreet, SHA-256 1871f4e8…). Art. 32 is shown in its version from 23 February 2024 (Codex version 1495836); § 1 (p-1dd1060a16d434ee26a4d8d2) is outside this batch and cited as context; §§ 2, 3 and 6 to 8 (start of the period, extension) were not read in full. Whether these versions are still the ones in force on 9 December 2026, and any later amendment, was not verified.","The archive also holds a future version of art. 32 (Codex version 1513472 and 1513473) with start date 3000-01-01, which the source notes describe as the publisher's placeholder for a date still to be set; its text was not compared in detail and is not covered here.","Art. 32 is read as governing the ordinary procedure in first instance; the corresponding rules for the simplified procedure and for appeal were not researched here. Special maximum durations for renewable-energy projects (arts. 114/3 to 114/8) apply 'met behoud van de toepassing van artikel 32 en 46'.","For Flie: no permit may be shown as granted because the authority did not answer; a project's permit status is information the company enters.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-90cdd325-093e-4b7a-8cfa-1b8933cbe28c

- inputSha256: `2103ee3b9ce5a926dd62bbf79762344793d536be5186e20b9081665844e8507e`
- dependencyDigests: `{}`
- passages: flemish-permit-decree-2014/p-68dc43fc54eb7879ec94127b (context), flemish-permit-decree-2014/p-6f46bbba925346795895dd90 (cited), flemish-permit-decree-2014/p-2cf5ce0b2338df0fb7bf02f0 (context), flemish-permit-decree-2014/p-b2c06420749bd1db6615ee92 (context), flemish-permit-decree-2014/p-ee5bdd5c2b1652da4e1b9e70 (cited), flemish-permit-decree-2014/p-2b4c22afa9172f5baf77c1bc (context), flemish-permit-decree-2014/p-d91ce628abcbcabaf9203a23 (cited)

```json
{"schemaVersion":"1.1.0","id":"lk-90cdd325-093e-4b7a-8cfa-1b8933cbe28c","kind":"deadline","title":"Environmental Permit Decree art. 99, § 1, first subparagraph, and § 3 (version from 20 August 2026): an environmental permit lapses by law if the permitted urban-development works are not started within two years of the final permit, are interrupted for more than three consecutive years, or the permitted buildings are not wind-tight within five years; it also lapses if a permitted operation does not start, or imposed charges are not carried out, within five years (the charges ground applies to applications filed from 1 January 2024); where only part of a building project is concerned, only the unfinished part lapses","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-permit-decree-2014","passageId":"p-6f46bbba925346795895dd90","versionId":"1548810","versionStart":"2026-08-20","quote":"§ 1. De omgevingsvergunning vervalt van rechtswege in elk van de volgende gevallen:"},{"id":"e2","sourceId":"flemish-permit-decree-2014","passageId":"p-6f46bbba925346795895dd90","versionId":"1548810","versionStart":"2026-08-20","quote":"1° als de verwezenlijking van de vergunde stedenbouwkundige handelingen niet wordt gestart binnen de twee jaar na het verlenen van de definitieve omgevingsvergunning;"},{"id":"e3","sourceId":"flemish-permit-decree-2014","passageId":"p-6f46bbba925346795895dd90","versionId":"1548810","versionStart":"2026-08-20","quote":"2° als het uitvoeren van de vergunde stedenbouwkundige handelingen meer dan drie opeenvolgende jaren wordt onderbroken;"},{"id":"e4","sourceId":"flemish-permit-decree-2014","passageId":"p-6f46bbba925346795895dd90","versionId":"1548810","versionStart":"2026-08-20","quote":"3° als de vergunde gebouwen niet winddicht zijn binnen vijf jaar na het verlenen van de definitieve omgevingsvergunning;"},{"id":"e5","sourceId":"flemish-permit-decree-2014","passageId":"p-6f46bbba925346795895dd90","versionId":"1548810","versionStart":"2026-08-20","quote":"4° als de exploitatie van de vergunde activiteit of inrichting niet binnen vijf jaar na het verlenen van de definitieve omgevingsvergunning aanvangt;"},{"id":"e6","sourceId":"flemish-permit-decree-2014","passageId":"p-6f46bbba925346795895dd90","versionId":"1548810","versionStart":"2026-08-20","quote":"6° als de lasten die in de omgevingsvergunning zijn opgelegd niet zijn uitgevoerd binnen vijf jaar na het verlenen van de definitieve omgevingsvergunning voor stedenbouwkundige handelingen."},{"id":"e7","sourceId":"flemish-permit-decree-2014","passageId":"p-ee5bdd5c2b1652da4e1b9e70","versionId":"1548812","versionStart":"2026-08-20","quote":"Artikel 99, § 1, 6°, en artikel 102, § 1, eerste lid, 3°, en § 2, eerste lid, 4°, zijn van toepassing op vergunningsaanvragen die ingediend zijn vanaf 1 januari 2024."},{"id":"e8","sourceId":"flemish-permit-decree-2014","passageId":"p-d91ce628abcbcabaf9203a23","versionId":"1548810","versionStart":"2026-08-20","quote":"§ 3. Als de gevallen, vermeld in paragraaf 1, betrekking hebben op een gedeelte van het bouwproject, vervalt de omgevingsvergunning alleen voor het niet-afgewerkte gedeelte van een bouwproject. Een gedeelte is eerst afgewerkt als het, in voorkomend geval na de sloping van de niet-afgewerkte gedeelten, kan worden beschouwd als een afzonderlijke constructie die voldoet aan de bouwfysische vereisten."}],"actor":{"text":"Holder of an environmental permit (omgevingsvergunning) for urban-development acts or for the operation of a classified installation or activity.","evidenceIds":["e1","e2","e5"]},"action":{"text":"The permit lapses by operation of law (van rechtswege) in each listed case, without a decision by the authority.","evidenceIds":["e1"]},"conditions":[{"text":"Where a lapse case concerns only part of the building project, the permit lapses only for the unfinished part; a part counts as finished only if, after demolition of unfinished parts where needed, it can be seen as a separate construction meeting the building-physics requirements.","evidenceIds":["e8"]}],"timing":[{"text":"Start of the permitted urban-development works: within two years of the grant of the final environmental permit.","evidenceIds":["e2"]},{"text":"Execution must not be interrupted for more than three consecutive years.","evidenceIds":["e3"]},{"text":"Permitted buildings must be wind-tight (winddicht) within five years of the final permit.","evidenceIds":["e4"]},{"text":"The operation of a permitted activity or installation must start within five years of the final permit.","evidenceIds":["e5"]},{"text":"Charges (lasten) imposed in the permit must be carried out within five years of the final permit for urban-development acts; this ground applies to permit applications filed from 1 January 2024.","evidenceIds":["e6","e7"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Environmental Permit Decree of 25 April 2014 (omgevingsvergunningsdecreet, SHA-256 1871f4e8…). Art. 99 is shown in its version from 20 August 2026 (Codex version 1548810, no end date given) and art. 393/1 in its version from 20 August 2026 (Codex version 1548812). Whether these versions are still the ones in force on 9 December 2026, and any later amendment, was not verified.","Not cited: § 1, 5° (retail activities within five years), § 2 (lapse of an operating permit after more than five consecutive years of interruption, destruction by fire or explosion, voluntary manure-production stop), §§ 2/1 and 2/2 (retail, vegetation). The extension of the two-year start period and the counting per phase are in a companion proposition on art. 99, § 1, second to fifth subparagraphs; suspension of these periods is in the proposition on art. 101; art. 112 applies this lapse regime to notifications (meldingsakte).","The decree does not define in this passage when works count as 'started' or a building as 'wind-tight'; case law and practice on those notions were not researched.","For Flie: a project or site may hold the date of the final permit and reminder dates the company derives from it, as the company's own unvalidated planning data; Flie must not state that a permit is valid or has lapsed.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-92ef3d3d-ea53-4dc9-89df-c923224c7a00

- inputSha256: `f481eb27ac14af93eb00355a24693caa0a02541dfe99a8f52cd2719d296ffaa7`
- dependencyDigests: `{}`
- passages: flemish-gipod-decree-2014/p-508e044db9705bea92bc08aa (context), flemish-gipod-decree-2014/p-7d579b744db4614b87bbfe93 (cited), flemish-gipod-decree-2014/p-88e9e00094e7dfd85d4a4eb2 (context), flemish-gipod-government-decree-2016/p-45121a5109f35855d9d13502 (context), flemish-gipod-government-decree-2016/p-79e408298b51b6f511c1ecc7 (cited), flemish-gipod-government-decree-2016/p-d21383a276a182f1536792c4 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-92ef3d3d-ea53-4dc9-89df-c923224c7a00","kind":"deadline","title":"GIPOD decree of 4 April 2014, art. 11, § 4 (version from 23 July 2026), with implementing decree art. 3/8: for a category 1 earthwork without common-trench utility works the initiator files a project request in GIPOD at least two months before the planned start, unless a coordination meeting with the municipality, road managers, public-transport companies and cable and pipe managers was held at least six months before; the initiator sets an answer period of at least 20 days and a linking period of at least 55 days; project requests are mandatory from 1 June 2023","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-gipod-decree-2014","passageId":"p-7d579b744db4614b87bbfe93","versionId":"1546594","versionStart":"2026-07-23","quote":"geeft de initiatiefnemer, of de natuurlijke persoon of rechtspersoon die de initiatiefnemer heeft aangewezen, een projectaanvraag in het GIPOD in, uiterlijk twee maanden voor de geplande aanvang van het grondwerk."},{"id":"e2","sourceId":"flemish-gipod-decree-2014","passageId":"p-7d579b744db4614b87bbfe93","versionId":"1546594","versionStart":"2026-07-23","quote":"Als uiterlijk zes maanden voor de geplande aanvang van de werkzaamheden een coördinatievergadering heeft plaatsgevonden, is de initiatiefnemer vrijgesteld van de verplichting, vermeld in het eerste lid."},{"id":"e3","sourceId":"flemish-gipod-decree-2014","passageId":"p-7d579b744db4614b87bbfe93","versionId":"1546594","versionStart":"2026-07-23","quote":"De initiatiefnemer nodigt voor de coördinatievergadering ten minste de betrokken gemeente, de domeinbeheerders, de maatschappijen voor geregeld vervoer en de beheerders van kabels en leidingen uit als de samenwerkingszone van die partijen overlapt met de grondwerkzone."},{"id":"e4","sourceId":"flemish-gipod-decree-2014","passageId":"p-7d579b744db4614b87bbfe93","versionId":"1546594","versionStart":"2026-07-23","quote":"Deze termijn bedraagt minstens twintig dagen na de ontvangst van de aanvraag."},{"id":"e5","sourceId":"flemish-gipod-decree-2014","passageId":"p-7d579b744db4614b87bbfe93","versionId":"1546594","versionStart":"2026-07-23","quote":"Deze termijn bedraagt minstens vijfenvijftig dagen vanaf ontvangst van de projectaanvraag."},{"id":"e6","sourceId":"flemish-gipod-government-decree-2016","passageId":"p-79e408298b51b6f511c1ecc7","versionId":"1457859","versionStart":"2022-11-13","quote":"De projectaanvragen zijn verplicht vanaf 1 juni 2023 ter uitvoering van artikel 11, § 4, zevende lid, van het GIPOD-decreet van 4 april 2014."}],"actor":{"text":"Initiator of a category 1 earthwork without common-trench utility works, or its designee.","evidenceIds":["e1"]},"action":{"text":"File a project request in GIPOD in time or hold an early coordination meeting.","evidenceIds":["e1","e2"]},"exceptions":[{"text":"Exempt if a coordination meeting with the listed parties took place at least six months before the planned start.","evidenceIds":["e2","e3"]}],"timing":[{"text":"At least two months before the planned start; answer period at least 20 days; linking period at least 55 days; mandatory from 1 June 2023.","evidenceIds":["e1","e4","e5","e6"]}],"limitations":["Archived Codex Vlaanderen open-data version of the GIPOD decree of 4 April 2014 (SHA-256 fd37a1c0…); the quoted article version is dated as shown in the archive. Later amendments after the archive date were not checked.","Archived Codex Vlaanderen open-data version of the GIPOD implementing decree of 9 December 2016 (SHA-256 4c24587d…); the quoted article version is dated as shown in the archive. Later amendments were not checked.","Flie does not connect to GIPOD; a site record could remind the office of these GIPOD and permit deadlines as the company's own planning aid, never as confirmation that the entry or permit exists.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-bdd45df2-ea08-4526-b7cf-d81c1f85b14e

- inputSha256: `fec0646e656114c6fd73576ca07d1dd94305e504c00d5ce4cd2309339dcb7c4d`
- dependencyDigests: `{}`
- passages: flemish-gipod-decree-2014/p-4ff74b44b45e4c0915ce7a94 (context), flemish-gipod-decree-2014/p-99f3481021252dffe47169d6 (cited), flemish-gipod-decree-2014/p-6db8908ee5b05f887ebb5b51 (cited), flemish-gipod-decree-2014/p-c07249f3d02846aeb6bb196c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-bdd45df2-ea08-4526-b7cf-d81c1f85b14e","kind":"definition","title":"GIPOD decree of 4 April 2014, art. 3 (version from 23 July 2026): definitions of earthwork (grondwerk, a planned occupation breaking open the public road), urgent earthwork, work (werk, any other planned occupation except earthworks or events), occupation (inname), initiator (the person who carries out or has an occupation carried out), hindrance, detour, project, site zone (werfzone) and signalisation permit","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-gipod-decree-2014","passageId":"p-99f3481021252dffe47169d6","versionId":"1546589","versionStart":"2026-07-23","quote":"2° /1/1 dringend grondwerk: een niet-geplande inname waarbij de openbare weg wordt opengebroken en die, onafhankelijk van de grootte, onmiddellijk moet worden uitgevoerd voor de veiligheid of voor de continuïteit van de nutsfunctie of dienstverlening, of om verdere schade te voorkomen;"},{"id":"e2","sourceId":"flemish-gipod-decree-2014","passageId":"p-99f3481021252dffe47169d6","versionId":"1546589","versionStart":"2026-07-23","quote":"5° /2 grondwerk: een geplande inname waarbij de openbare weg wordt opengebroken;"},{"id":"e3","sourceId":"flemish-gipod-decree-2014","passageId":"p-99f3481021252dffe47169d6","versionId":"1546589","versionStart":"2026-07-23","quote":"6° /1 hinder: gevolgen van een inname voor de normale mobiliteit van een bepaalde doelgroep;\n7° initiatiefnemer: de natuurlijke persoon of rechtspersoon die een inname uitvoert of laat uitvoeren;\n7° /0/1 inname: een activiteit waardoor voor bepaalde of onbepaalde duur een bepaalde zone van de openbare weg wordt ingenomen om grondwerken, dringende grondwerken, werken of evenementen te realiseren;"},{"id":"e4","sourceId":"flemish-gipod-decree-2014","passageId":"p-6db8908ee5b05f887ebb5b51","versionId":"1546589","versionStart":"2026-07-23","quote":"8° omleiding: een alternatieve route die de weggebruikers kunnen volgen in geval van een inname;"},{"id":"e5","sourceId":"flemish-gipod-decree-2014","passageId":"p-6db8908ee5b05f887ebb5b51","versionId":"1546589","versionStart":"2026-07-23","quote":"8° /3 signalisatievergunning: de vergunning van de bevoegde overheid om voor de uitvoering van grondwerken, werken of evenementen signalisatie te plaatsen"},{"id":"e6","sourceId":"flemish-gipod-decree-2014","passageId":"p-6db8908ee5b05f887ebb5b51","versionId":"1546589","versionStart":"2026-07-23","quote":"12° werfzone: een zone die de plaats aangeeft van de geplande inname die nodig is voor de uitvoering van de grondwerken of werken, de stockage of doorgang van materiaal, werfvoertuigen en toestellen en de veilige doorgang van voetgangers en fietsers;\n13° werk: een geplande inname, met uitzondering van een inname voor grondwerken of evenementen;"},{"id":"e7","sourceId":"flemish-gipod-decree-2014","passageId":"p-6db8908ee5b05f887ebb5b51","versionId":"1546589","versionStart":"2026-07-23","quote":"8° /1 project: een groepering van geplande innames, hinder en omleidingen die gecoördineerd worden uitgevoerd;"}],"actor":{"text":"Initiators of occupations of the public road, including construction companies carrying out or commissioning works.","evidenceIds":["e3"]},"action":{"text":"Apply the definitions to decide which GIPOD obligations (earthwork, urgent earthwork, work) apply to a site.","evidenceIds":["e1","e2","e3","e6"]},"conditions":[{"text":"Detour, project, signalisation permit and site zone as defined.","evidenceIds":["e4","e5","e6","e7"]}],"limitations":["Archived Codex Vlaanderen open-data version of the GIPOD decree of 4 April 2014 (SHA-256 fd37a1c0…); the quoted article version is dated as shown in the archive. Later amendments after the archive date were not checked.","Art. 3 version from 23 July 2026 in the archive. Whether a contractor or its client is the 'initiator' depends on who carries out or has the occupation carried out; not decided here.","Flie does not connect to GIPOD; a site record could remind the office of these GIPOD and permit deadlines as the company's own planning aid, never as confirmation that the entry or permit exists.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-e2d3f586-9f82-42cc-b9fc-51af705c78ac

- inputSha256: `dacd64abd2850d98d44508f579f993f1f14526556420e64f60bc0d483c51ebf4`
- dependencyDigests: `{}`
- passages: flemish-gipod-decree-2014/p-4f3c8da72c4bc8b20e8464df (context), flemish-gipod-decree-2014/p-f665f22f236c0893616f7b7c (cited), flemish-gipod-decree-2014/p-db8fec3208386eec5d2b4907 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e2d3f586-9f82-42cc-b9fc-51af705c78ac","kind":"obligation","title":"GIPOD update after a change in information","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-gipod-decree-2014","passageId":"p-f665f22f236c0893616f7b7c","versionId":"1243460","versionStart":"2016-07-01","quote":"Als de informatie, vermeld in artikel 8 tot en met 12, verandert na ingave in het GIPOD, passen de verantwoordelijke natuurlijke personen of rechtspersonen die informatie zo snel mogelijk en uiterlijk binnen drie werkdagen nadat ze kennis van die wijzigingen hebben gekregen, aan in het GIPOD."}],"actor":{"text":"Responsible natural or legal persons.","evidenceIds":["e1"]},"action":{"text":"Update the changed information in GIPOD.","evidenceIds":["e1"]},"conditions":[{"text":"Information covered by articles 8 to 12 changes after entry in GIPOD.","evidenceIds":["e1"]}],"timing":[{"text":"As soon as possible and no later than three working days after becoming aware of the changes.","evidenceIds":["e1"]}],"limitations":["Draft interpretation of archived article 13 only; verify current consolidated and authentic texts, referenced articles, exceptions and calculation of working days. Empty exceptions does not establish that none exist.","Publisher version date is not a verified effective period for this proposition. No executable rule."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-gipod-decree-2014 p-fa0ae0fafc468d2499bd6c48 (context by lk-37ec7331-aac5-499d-ab99-462f926bdc99)

```text
Met toepassing van artikel 23, lid 1, e) en h), van de verordening (EU) 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG (algemene verordening gegevensbescherming) kan het agentschap beslissen om de verplichtingen en de rechten, vermeld in artikel 12 tot en met 22 van de voormelde verordening, niet toe te passen bij de verwerkingen van persoonsgegevens in het kader van een onderzoek dat betrekking heeft op een welbepaalde natuurlijke persoon, als voldaan is aan de voorwaarden, vermeld in het tweede tot en met het tiende lid.
De afwijkingsmogelijkheid, vermeld in het eerste lid, geldt alleen gedurende de periode waarin de betrokkene het voorwerp uitmaakt van een controle, een onderzoek of de voorbereidende werkzaamheden die daarmee verband houden, in het kader van de decretale en reglementaire opdrachten van het agentschap, op voorwaarde dat het voor het goede verloop van het onderzoek noodzakelijk is of kan zijn dat de verplichtingen en de rechten, vermeld in artikel 12 tot en met 22 van de voormelde verordening, niet worden toegepast. De duur van de voorbereidende werkzaamheden mag in voorkomend geval niet meer bedragen dan een jaar vanaf de ontvangst van een verzoek tot uitoefening van een van de rechten, vermeld in artikel 12 tot en met 22 van de voormelde verordening.
De persoonsgegevens, vermeld in het eerste lid, worden niet langer bewaard dan nodig is voor de doeleinden waarvoor ze worden verwerkt.
De afwijkingsmogelijkheid, vermeld in het eerste lid, heeft geen betrekking op de gegevens die losstaan van het voorwerp van het onderzoek dat of van de controle die de weigering of beperking van de rechten, vermeld in het eerste lid, rechtvaardigt.
Als de betrokkene in het geval, vermeld in het eerste lid, tijdens de periode, vermeld in het tweede lid, een verzoek indient op basis van artikel 12 tot en met 22 van de voormelde verordening, bevestigt de bevoegde functionaris voor gegevensbescherming de ontvangst daarvan.
De bevoegde functionaris voor gegevensbescherming brengt de betrokkene schriftelijk, zo snel mogelijk en in elk geval binnen een maand vanaf de dag die volgt op de dag waarop hij het verzoek heeft ontvangen, op de hoogte van elke weigering of beperking van de rechten, vermeld in het eerste lid. De verdere informatie over de nadere redenen voor die weigering of die beperking hoeft niet te worden verstrekt als dat de decretale en reglementaire opdrachten van het agentschap zou ondermijnen, Als het nodig is, met behoud van de toepassing van het achtste lid. kan de voormelde termijn met twee maanden worden verlengd, rekening houdend met het aantal aanvragen en de complexiteit ervan. De verwerkingsverantwoordelijke brengt de betrokkene binnen een maand vanaf de dag die volgt op de dag waarop hij het verzoek heeft ontvangen, op de hoogte van die verlenging en van de redenen voor het uitstel.
De bevoegde functionaris voor gegevensbescherming informeert de betrokkene ook over de mogelijkheid om een verzoek in te dienen bij de Vlaamse toezichtcommissie voor de verwerking van persoonsgegevens conform artikel 10/5 van het decreet van 18 juli 2008 betreffende het elektronische bestuurlijke gegevensverkeer en om een beroep in rechte in te stellen.
De bevoegde functionaris voor gegevensbescherming noteert de feitelijke of juridische gronden waarop de beslissing is gebaseerd. Die informatie houdt hij ter beschikking van de voormelde Vlaamse toezichtcommissie.
Nadat het onderzoek afgesloten is, worden de rechten, vermeld in artikel 13 tot en met 22 van de voormelde verordening, in voorkomend geval, conform artikel 12 van de voormelde verordening opnieuw toegepast.
Als een dossier dat persoonsgegevens als vermeld in het eerste lid, bevat, naar het Openbaar Ministerie is gestuurd en kan leiden tot activiteiten onder leiding van het Openbaar Ministerie of een onderzoeksrechter, en er onduidelijkheid is over het geheim van het onderzoek onder leiding van het Openbaar Ministerie of een onderzoeksrechter, mag de bevoegde functionaris voor gegevensbescherming op verzoek van de betrokkene overeenkomstig artikel 12 tot en met 22 van de voormelde verordening pas antwoorden nadat het Openbaar Ministerie of, in voorkomend geval, de onderzoeksrechter heeft bevestigd dat een antwoord het onderzoek niet in het gedrang brengt of kan brengen.
```

### flemish-gipod-decree-2014 p-06f83c8ee913496b1538646d (cited by lk-37ec7331-aac5-499d-ab99-462f926bdc99)

```text
§ 1. Een administratieve geldboete van 100 tot 10.000 euro kan worden opgelegd aan iedere natuurlijke persoon of rechtspersoon die zes keer een inbreuk pleegt op de verplichtingen, vermeld in artikel 8 tot en met 13, als aan de volgende cumulatieve voorwaarden is voldaan:
1° de betrokken persoon heeft vijf inbreuken gepleegd op de verplichtingen, vermeld in artikel 8 tot en met 13, en heeft vervolgens een schriftelijke aanmaning ontvangen om die verplichtingen na te leven;
2° de betrokken persoon pleegt een zesde inbreuk binnen een termijn van één jaar na de eerste inbreuk;
3° de betrokken persoon heeft, al dan niet bijgestaan door een raadsman, de kans gekregen om gehoord te worden.
Bij het bepalen van het bedrag van de administratieve geldboete wordt rekening gehouden met de ernst van de inbreuk en, in voorkomend geval, met verzachtende omstandigheden.
```

### flemish-gipod-decree-2014 p-a2b0b16fbbbc1179e8356b10 (cited by lk-37ec7331-aac5-499d-ab99-462f926bdc99)

```text
§ 2. De Vlaamse Regering wijst aan wie de inbreuken kan vaststellen, de geldboete kan opleggen en de aanmaningen verricht. De vaststellingen gelden tot bewijs van het tegendeel.
De administratieve geldboete kan alleen worden opgelegd binnen een termijn van één jaar na de dag van de zesde inbreuk.
De betrokken natuurlijke persoon of rechtspersoon wordt van de beslissing tot het opleggen van de administratieve geldboete op de hoogte gebracht met een ter post aangetekende brief of met een brief tegen ontvangstbewijs. De kennisgeving van de beslissing vermeldt het bedrag, de wijze waarop en de termijn waarbinnen de boete moet worden betaald alsook de wijze waarop en de termijn waarbinnen beroep tegen de beslissing ingesteld kan worden.
De Vlaamse Regering bepaalt de nadere regels voor het opleggen en het betalen van de administratieve geldboete.
```

### flemish-gipod-decree-2014 p-29a04919abea69b89f1778e9 (context by lk-37ec7331-aac5-499d-ab99-462f926bdc99)

```text
§ 3. De administratieve geldboete wordt geïnd en ingevorderd ten voordele van het Eigen Vermogen Digitaal Vlaanderen, vermeld in artikel 7 van het decreet van 15 januari 2016 houdende de oprichting van het Eigen Vermogen Digitaal Vlaanderen. De Vlaamse Regering wijst aan wie de geldboete kan innen en invorderen.
Als de betrokken natuurlijke persoon of rechtspersoon weigert de administratieve geldboete te betalen, wordt ze bij dwangbevel ingevorderd. De Vlaamse Regering wijst aan wie een dwangbevel kan uitvaardigen en uitvoerbaar kan verklaren. Een dwangbevel wordt betekend bij deurwaardersexploot met bevel tot betaling.
De bepalingen, vermeld in deel V van het Gerechtelijk Wetboek houdende bewarend beslag en middelen tot tenuitvoerlegging, zijn van toepassing op het dwangbevel, vermeld in het tweede lid.
De vordering tot voldoening van de administratieve geldboete verjaart na verloop van vijf jaar, vanaf de datum waarop ze definitief is ontstaan. De verjaring wordt gestuit op de wijze en onder de voorwaarden, vermeld in artikel 2244 tot en met 2250 van het Burgerlijk Wetboek.
```

### flemish-gipod-government-decree-2016 p-ce8f9b9236a6225b330dcae6 (context by lk-37ec7331-aac5-499d-ab99-462f926bdc99)

```text
DE VLAAMSE REGERING,
Gelet op de bijzondere wet van 8 augustus 1980 tot hervorming der instellingen, artikel 20, gewijzigd bij de bijzondere wet van 16 juli 1993;
Gelet op het decreet van 22 februari 1995 tot regeling van de invordering van niet-fiscale schuldvorderingen voor het Vlaamse Gewest en de instellingen die eronder ressorteren, artikel 2, eerste lid, gewijzigd bij het decreet van 16 juni 2006, en tweede lid;
Gelet op het decreet van 22 februari 1995 tot regeling van de invordering van niet-fiscale schuldvorderingen voor de Vlaamse Gemeenschap en de instellingen die eronder ressorteren, artikel 2, eerste lid, gewijzigd bij het decreet van 16 juni 2006, en tweede lid;
Gelet op het GIPOD-decreet van 4 april 2014, artikel 8, § 1 en § 2, artikel 9, § 1, artikel 11, § 3, artikel 12, artikel 16, § 1, § 2 en § 3, en artikel 17;
Gelet op het besluit van de Vlaamse Regering van 16 mei 1995 betreffende de invordering van niet-fiscale schuldvorderingen voor het Vlaamse Gewest en de instellingen die eronder ressorteren;
Gelet op het besluit van de Vlaamse Regering van 16 mei 1995 betreffende de invordering van niet-fiscale schuldvorderingen voor de Vlaamse Gemeenschap en de instellingen die eronder ressorteren;
Gelet op het akkoord van de Vlaamse minister, bevoegd voor de begroting, gegeven op 11 oktober 2016;
Gelet op advies 60.331/3, gegeven op 25 november 2016, met toepassing van artikel 84, § 1, eerste lid, 2°, van de wetten op de Raad van State, gecoördineerd op 12 januari 1973;
Op voorstel van de Vlaamse minister van Binnenlands Bestuur, Inburgering, Wonen, Gelijke Kansen en Armoedebestrijding;
Na beraadslaging,
Besluit :
```

### flemish-gipod-government-decree-2016 p-f7ea911ef6c876803c389bd2 (cited by lk-37ec7331-aac5-499d-ab99-462f926bdc99)

```text
Ter uitvoering van artikel 16 van het GIPOD-decreet van 4 april 2014, wijst de leidend ambtenaar van het agentschap de personeelsleden aan die bevoegd zijn om inbreuken op de verplichtingen, vermeld in artikel 8 tot en met 13 van het GIPOD-decreet van 4 april 2014, vast te stellen en aanmaningen te verzenden.
Als het bevoegde personeelslid van het agentschap, vermeld in het eerste lid, een inbreuk vaststelt op de verplichtingen, vermeld in artikel 8 tot en met 13 van het GIPOD-decreet van 4 april 2014, stelt het de betrokkene met een aangetekende brief in gebreke door vermelding van de feiten en de inbreuken, en maant het hem aan om, voor zover dat nog mogelijk is, binnen een door het agentschap te bepalen termijn die loopt vanaf de datum van de afgifte op de post van de aangetekende brief, zijn verplichtingen alsnog na te komen.
De leidend ambtenaar van het agentschap wijst personeelsleden aan die bevoegd zijn om overeenkomstig artikel 16 van het GIPOD-decreet van 4 april 2014 een administratieve geldboete op te leggen. Om het bedrag van de administratieve geldboete te bepalen wordt rekening gehouden met:
1° de ernst van de hinder voor de weggebruikers;
2° de grootte van de zone die is ingenomen;
3° de periode van de inname van de openbare weg.
De administratieve geldboete moet worden betaald binnen dertig dagen nadat de beslissing definitief is geworden. Als de betrokkene niet in beroep gaat, is dat binnen de termijn van dertig dagen vanaf de datum van de afgifte op de post van de aangetekende brief of vanaf de datum van de brief tegen ontvangstbewijs, vermeld in artikel 16, § 2, derde lid. In geval van een bevestigende beslissing door de beroepsinstantie moet de betrokkene de administratieve geldboete betalen binnen dertig dagen na ontvangst van de beslissing van de beroepsinstantie.
De ambtenaren van het agentschap Vlaamse Belastingdienst, opgericht bij het besluit van de Vlaamse Regering van 11 juni 2004 tot oprichting van het agentschap Vlaamse Belastingdienst, worden ermee belast het dwangbevel, vermeld in artikel 16, § 3, tweede lid, van het GIPOD-decreet van 4 april 2014, uit te vaardigen en de administratieve geldboete in te vorderen.
```

### flemish-gipod-government-decree-2016 p-5ba41ae5ca58bcb867915458 (context by lk-37ec7331-aac5-499d-ab99-462f926bdc99)

```text
Aan artikel 1 van het besluit van de Vlaamse Regering van 16 mei 1995 betreffende de invordering van niet-fiscale schuldvorderingen voor het Vlaamse Gewest en de instellingen die eronder ressorteren, gewijzigd bij de besluiten van de Vlaamse Regering van 17 juli 2000, 4 juli 2003, 11 juni 2004, 14 januari 2005, 30 juni 2006, 15 mei 2009, 11 mei 2012 en 5 oktober 2012, wordt een derde lid toegevoegd, dat luidt als volgt:
"De onbetwiste en opeisbare niet-fiscale schuldvorderingen en de administratieve geldboeten als gevolg van de taken van het agentschap Informatie Vlaanderen en het Eigen Vermogen Informatie Vlaanderen worden ingevorderd door ambtenaren van de Vlaamse Belastingdienst.".
```

### flemish-gipod-government-decree-2016 p-220effd103562ed007ae41cc (context by lk-37ec7331-aac5-499d-ab99-462f926bdc99)

```text
Artikel 8, § 1, tweede en derde lid, artikel 8, § 2, 3°, artikel 9 en artikel 12 van het GIPOD-decreet van 4 april 2014 treden in werking op 1 juni 2021.
```

### flemish-gipod-government-decree-2016 p-9ecd975e8673189c934d48e0 (cited by lk-37ec7331-aac5-499d-ab99-462f926bdc99)

```text
Dit besluit treedt in werking op 1 januari 2017 met uitzondering van artikel 1, 2 en 4, die in werking treden op 1 juni 2021.
```

### flemish-gipod-government-decree-2016 p-7d887c9cd3ff24e849571945 (context by lk-37ec7331-aac5-499d-ab99-462f926bdc99)

```text
In dit artikel wordt verstaan onder Eigen Vermogen Digitaal Vlaanderen: het Eigen Vermogen Digitaal Vlaanderen, vermeld in artikel 7 van het decreet van 15 januari 2016 houdende de oprichting van het Eigen Vermogen Vlaanderen.
De leidend ambtenaar van het agentschap is belast, voor rekening van het Eigen Vermogen Digitaal Vlaanderen, met de vestiging en de uitvoerbaarverklaring van de bijdragen, vermeld in artikel 6, § 3, vijfde lid, van het GIPOD-decreet van 4 april 2014, en ook met de controle op de naleving van de verplichtingen voor de bijdragen.
Als de bijdrage, de verhoging, de interesten en het toebehoren niet binnen zestig dagen vanaf de datum van ontvangst zijn betaald, kan de leidend ambtenaar van het agentschap het dwangbevel dat de financieel verantwoordelijke heeft uitgevaardigd, viseren en uitvoerbaar verklaren.
De financieel verantwoordelijke is belast, voor rekening van het Eigen Vermogen Digitaal Vlaanderen, met de inning en de invordering van de bijdragen, vermeld in artikel 6, § 3, vijfde lid, van het voormelde decreet, en met de uitvaardiging van dwangbevelen, vermeld in artikel 6, § 3, achtste lid, van het voormelde decreet. De financieel verantwoordelijke kan de procedure in kortgeding inleiden als vermeld in artikel 6, § 3, elfde lid, van het voormelde decreet.
```

### flemish-gipod-government-decree-2016 p-ffbc8ce116323716dfd7c969 (context by lk-45f735c6-af76-4a60-a176-79aa2fbbd574)

```text
Ter uitvoering van artikel 8, § 1, tweede lid, van het GIPOD-decreet van 4 april 2014 wordt de volgende limitatieve lijst van uitzonderingen op de verplichting tot registratie in het GIPOD vastgesteld met behoud van de toepassing van artikel 8, § 4, vijfde lid, van het voormelde decreet:
1° boringen in het kader van geotechnisch, infiltratie- of milieuhygiënisch onderzoek ter voorbereiding van een project;
2° peilfilters in het kader van geotechnisch, infiltratie- of milieuhygiënisch onderzoek ter voorbereiding van een project;
3° diepsonderingen in het kader van geotechnisch onderzoek ter voorbereiding van een project;
4° verkenningssleuven om de ligging van nutsleidingen exact te bepalen ter voorbereiding van een project;
5° sleuven voor de opmaak van een sloopopvolgingsplan;
6° herbestrating na een eerder uitgevoerd en geregistreerd grondwerk;
7° plaatsing van straatmeubilair.
De uitzonderingen, vermeld in het eerste lid, 4° en 5°, gelden alleen voor grondwerken als die geen hinder als vermeld in artikel 9/1, § 1, eerste lid, 1°, van het GIPOD-decreet van 4 april 2014, veroorzaken en er geen signalisatievergunning als vermeld in artikel 3, 8° /3, van het voormelde decreet, vereist is.
```

### flemish-gipod-government-decree-2016 p-9124e3d03ffe1aaa5b927841 (cited by lk-45f735c6-af76-4a60-a176-79aa2fbbd574)

```text
De volgende grondwerken die een inname van de openbare weg tot gevolg hebben, worden ter uitvoering van artikel 8, § 2, van het GIPOD-decreet van 4 april 2014, voor de aanvang van de werkzaamheden binnen de volgende termijnen in het GIPOD ingegeven:
1° een grondwerk van categorie 1 dat geen aanleiding kan geven tot een verplaatsingswerk: uiterlijk twee maanden voor de start van de grondwerken;
2° een grondwerk van categorie 1 dat aanleiding kan geven tot een verplaatsingswerk: uiterlijk zes maanden voor de start van de grondwerken;
3° een grondwerk van categorie 2: uiterlijk vier weken voor de start van de grondwerken;
4° een grondwerk van categorie 3: uiterlijk de werkdag voor de start van de grondwerken.
In het eerste lid wordt verstaan onder:
1° grondwerk van categorie 1: het grondwerk van categorie 1, vermeld in artikel 11, § 1, van het voormelde decreet;
2° grondwerk van categorie 2: een grondwerk dat geen grondwerk van categorie 1 is en dat voldoet aan een van de volgende voorwaarden:
a) een oppervlak, al dan niet een sleuf, dat groter is dan 3 m2, wordt opengebroken;
b) meer dan tien lopende meter wordt opengebroken;
c) een boring van meer dan tien lopende meter wordt uitgevoerd;
3° grondwerk van categorie 3: een grondwerk dat geen grondwerk van categorie 1 of 2 is en dat voldoet aan een van de volgende voorwaarden:
a) een oppervlak, al dan niet een sleuf, dat kleiner is dan of dat gelijk is aan 3 m2, wordt opengebroken;
b) tien lopende meter of minder dan tien lopende meter wordt opengebroken;
c) een boring van tien lopende meter of minder dan tien lopende meter wordt uitgevoerd.
De termijn, vermeld in het eerste lid, 3°, is niet van toepassing als de werken betrekking hebben op individuele klantaansluitingen van nutsvoorzieningen die sneller moeten starten.
De termijnen, vermeld in het eerste lid, 1° tot en met 4°, doen geen afbreuk aan de bepalingen uit de toepasselijke lokale of sectorreglementering.
Als de vereiste vergunningen sneller starten toelaten dan kan het niet respecteren van de termijnen, vermeld in het eerste lid, 1° tot en met 4°, geen aanleiding geven tot een administratieve boete, vermeld in artikel 16, § 1, eerste lid van het voormelde decreet.
```

### flemish-gipod-government-decree-2016 p-f45ac8d16b95d36e5603d47f (context by lk-45f735c6-af76-4a60-a176-79aa2fbbd574)

```text
§ 1. De volgende minimale informatie over de aanvraag of melding van grondwerken wordt in het GIPOD geregistreerd ter uitvoering van artikel 8, § 4, zesde lid, 1°, van het GIPOD-decreet van 4 april 2014:
1° de identificatie van de initiatiefnemer of van een natuurlijk persoon of rechtspersoon die de initiatiefnemer heeft aangewezen;
2° de koppeling met het grondwerk dat het onderwerp is van de aanvraag of melding, met inbegrip van de bijlagen die vereist zijn in de toepasselijke sectorreglementering;
3° de koppeling met de synergie die of het project dat het onderwerp is van de aanvraag als het een gebundelde aanvraag betreft.
Over het antwoord op de aanvraag, vermeld in het eerste lid, wordt de volgende minimale informatie in het GIPOD geregistreerd ter uitvoering van artikel 8, § 4, zesde lid, 2°, van het voormelde decreet:
1° de behandelingsstatus van de aanvraag;
2° de periode waarvoor de vergunning is verleend;
3° de domeinbeheerder die de toelating aflevert;
4° de link naar de vergunning of de vergunning zelf.
```

### flemish-gipod-decree-2014 p-637e88b80fe6509ef83608e6 (context by lk-45f735c6-af76-4a60-a176-79aa2fbbd574)

```text
§ 3. Bij het ingeven van een dringend grondwerk als vermeld in paragraaf 1 wordt in het GIPOD minstens de informatie, vermeld in artikel 6, lid 1, van de Gigabitinfrastructuurverordening, ingegeven van de aard van het dringende grondwerk, rekening houdend met de informatie die op dat moment beschikbaar is. Die informatie wordt zo nauwkeurig mogelijk ingetekend op basis van het GRB.
```

### flemish-gipod-decree-2014 p-6bdefe5c205b6cb1332d6ee7 (cited by lk-45f735c6-af76-4a60-a176-79aa2fbbd574)

```text
§ 1. In dit artikel wordt verstaan onder grondwerk van categorie 1: een grondwerk waarbij een oppervlak van meer dan 50 m2, of een lengte van meer dan 100 lopende meter wordt opengebroken, of waarbij een boring van meer dan 50 lopende meter wordt uitgevoerd.
```

### flemish-gipod-decree-2014 p-5a0088b205c73ffa4369029c (context by lk-45f735c6-af76-4a60-a176-79aa2fbbd574)

```text
§ 2. Voor elk grondwerk van categorie 1 geeft de initiatiefnemer een sleufsynergieaanvraag of een projectaanvraag in het GIPOD in conform paragraaf 3 en 4.
```

### flemish-gipod-decree-2014 p-c07249f3d02846aeb6bb196c (context by lk-45f735c6-af76-4a60-a176-79aa2fbbd574, lk-72c24059-7615-4b25-bf23-d6aafedfb9d7, lk-bdd45df2-ea08-4526-b7cf-d81c1f85b14e)

```text
Het GIPOD is het unieke uitwisselingsplatform dat de volgende doelstellingen heeft:
1° hinder door geplande innames op openbaar domein minimaliseren, in het bijzonder door de afstemming tussen grondwerken te faciliteren en conflicten tussen geplande innames te vermijden;
2° een overzicht bieden van de locatie en de initiatiefnemer van de geregistreerde innames op het openbaar domein;
3° de informatiestromen en administratieve processen die gerelateerd zijn aan innames op het openbaar domein optimaliseren en vereenvoudigen;
4° toegang geven tot informatie in het GIPOD aan de diensten die het algemeen belang behartigen zodat ze hun dienstverlening kunnen verzekeren;
5° het principe van unieke gegevensinzameling realiseren door data en systemen te linken.
Naast de doelstellingen, vermeld in het eerste lid, voert het GIPOD de doelstelling, vermeld in artikel 1, lid 1, van de Gigabitinfrastructuurverordening, uit.
```

### flemish-gipod-decree-2014 p-775847e36d4e8cef08f5f9f0 (cited by lk-45f735c6-af76-4a60-a176-79aa2fbbd574, lk-72c24059-7615-4b25-bf23-d6aafedfb9d7)

```text
§ 1. Elk grondwerk wordt in het GIPOD ingegeven door de initiatiefnemer of door een natuurlijk persoon of rechtspersoon die de initiatiefnemer heeft aangewezen.
De Vlaamse Regering kan een limitatieve lijst van uitzonderingen op de verplichting, vermeld in het eerste lid, vastleggen. De lijst bevat grondwerken die een beperkte oppervlakte en impact hebben, of grondwerken aan kritieke nationale of Vlaamse kritieke infrastructuur. De Vlaamse Regering kan een lijst van Vlaamse kritieke infrastructuur opstellen.
```

### flemish-gipod-decree-2014 p-53d6113cb56f9f3b074c4b48 (context by lk-45f735c6-af76-4a60-a176-79aa2fbbd574, lk-72c24059-7615-4b25-bf23-d6aafedfb9d7)

```text
§ 2. Binnen de termijnen die de Vlaamse Regering bepaalt, wordt een grondwerk in het GIPOD ingegeven voor de aanvang van de werkzaamheden die een inname van de openbare weg tot gevolg hebben.
```

### flemish-gipod-decree-2014 p-0d424b20f8ea420e5675c2cf (context by lk-5c91b920-3b2f-4e8e-89d9-40d31676e733)

```text
Om samenwerkingsaanvragen van andere initiatiefnemers te kunnen ontvangen en beantwoorden, geeft elke initiatiefnemer in het GIPOD een samenwerkingszone in die minstens zijn bestaande werkingsgebied dekt. Die ingegeven zone bepaalt het gebied waarvoor de initiatiefnemer samenwerkingsaanvragen ontvangt.
De samenwerkingsaanvraag, vermeld in het eerste lid, kan bestaan uit een sleufsynergieaanvraag of een projectaanvraag.
```

### flemish-gipod-decree-2014 p-2a9564610d4a8904a9140f25 (cited by lk-5c91b920-3b2f-4e8e-89d9-40d31676e733)

```text
Als een omleiding wordt ingesteld voor een grondwerk, een werk of een evenement, wordt die in het GIPOD ingegeven.
De Vlaamse Regering bepaalt:
1° de informatie die minstens moet worden ingegeven bij de omleiding;
2° de procedure die de verschillende betrokken actoren moeten volgen bij het ingeven van een omleiding in het GIPOD;
3° de verantwoordelijkheden voor de betrokken actoren bij de ingave en het beheer van informatie over de omleiding in het GIPOD;
4° de uiterlijke termijnen waarbinnen de omleidingen in het GIPOD moeten zijn ingegeven.
```

### flemish-gipod-decree-2014 p-39e4dd71f316a1404c0b9fe1 (context by lk-5c91b920-3b2f-4e8e-89d9-40d31676e733)

```text
Tabel met de verdeling van de kosten voor het onderhoud, de exploitatie, het operationeel beheer en de verdere evolutie, als vermeld in artikel 6, § 3, derde lid
Netbeheerder van fysieke infrastructuur Eindtotaal (%) Vanaf 2022
Fluvius 39,31% 117 916,64 EUR
Proximus NV 17,8586% 53 575,70 EUR
Telenet 10,6988% 32 096,54 EUR
De Watergroep 9,4871% 28 461,35 EUR
Farys 5,4% 16 191,13 EUR
PIDPA 4,8039% 14 411,76 EUR
Aquafin 3,4161% 10 248,42 EUR
Elia Asset 2,6792% 8 037,49 EUR
Fluxys Belgium NV 1,3158% 3 947,42 EUR
Water-link 1,3046% 3 913,87 EUR
Orange Belgium MES 0,4966% 1 489,65 EUR
Eurofiber NV 0,4350% 1 304,92 EUR
Air Liquide Industries Belgium NV 0,4277% 1 283,06 EUR
Syntigo Scarlet Business 0,3604% 1 081,32 EUR
IWVA 0,3527% 1 058,01 EUR
Level 3 Communications SA 0,2621% 786,25 EUR
VIVAQUA 0,2127% 638,10 EUR
Interoute Belgium NV 0,1787% 536,16 EUR
```

### flemish-gipod-government-decree-2016 p-79e408298b51b6f511c1ecc7 (cited by lk-5c91b920-3b2f-4e8e-89d9-40d31676e733, lk-92ef3d3d-ea53-4dc9-89df-c923224c7a00)

```text
De projectaanvragen zijn verplicht vanaf 1 juni 2023 ter uitvoering van artikel 11, § 4, zevende lid, van het GIPOD-decreet van 4 april 2014.
```

### flemish-gipod-government-decree-2016 p-d21383a276a182f1536792c4 (cited by lk-5c91b920-3b2f-4e8e-89d9-40d31676e733, lk-92ef3d3d-ea53-4dc9-89df-c923224c7a00)

```text
§ 1. Elke omleiding als vermeld in artikel 12 van het GIPOD-decreet van 4 april 2014 wordt ofwel door de gemeente, ofwel door de natuurlijke persoon of rechtspersoon die de gemeente heeft aangewezen, ingegeven in het GIPOD. Het initiële voorstel van omleiding wordt uiterlijk drie weken vóór de geplande aanvang van de omleiding ingegeven.
De termijn, vermeld in het eerste lid, is niet van toepassing als het grondwerk, het werk of het evenement die de omleiding veroorzaakt, niet bekend is binnen die termijn. In dat geval moet de omleiding onmiddellijk bij kennisneming van de veroorzakende geplande werkopdracht of andere inname worden ingegeven in het GIPOD.
```

### flemish-gipod-government-decree-2016 p-83dd6c56ad4adf702ec6bb70 (cited by lk-5c91b920-3b2f-4e8e-89d9-40d31676e733)

```text
§ 2. Minstens de volgende informatie over de aangevraagde omleiding moet worden ingegeven in het GIPOD:
1° het traject;
2° de richting;
3° de periode;
4° een beschrijving;
5° de weggebruikers die de omleiding moeten volgen.
```

### flemish-gipod-government-decree-2016 p-e98c04c1c63addbd576945fe (context by lk-5c91b920-3b2f-4e8e-89d9-40d31676e733)

```text
§ 1. De leidend ambtenaar van het agentschap, wijst personeelsleden aan die bevoegd zijn om een administratieve geldboete, vermeld in artikel 10 van het decreet van 10 november 2017 inzake maatregelen ter verlaging van de kosten voor de aanleg van elektronische communicatienetwerken met hoge snelheid en tot wijziging van diverse decreten, hierna het decreet van 10 november 2017 te noemen, op te leggen en om aanmaningen te verzenden, overeenkomstig artikel 11, § 1, van het decreet van 10 november 2017.
Om het bedrag van de administratieve geldboete te bepalen wordt overeenkomstig artikel 10, tweede lid, van het decreet van 10 november 2017 rekening gehouden met verzachtende omstandigheden, en wordt rekening gehouden met:
1° de frequentie van het onterecht weigeren van de toegang, vermeld in artikel 4 en 5 van het decreet van 10 november 2017;
2° de frequentie van het plegen van inbreuken op de verplichtingen, vermeld in artikel 6 en 7 van het decreet van 10 november 2017;
3° de impact en de ernst van de hinder ingevolge de ten onrechte geweigerde toegang, vermeld in artikel 4 en 5 van het decreet van 10 november 2017;
4° de impact en de ernst van de hinder ingevolge het plegen van inbreuken op de verplichtingen, vermeld in artikel 6 en 7 van het decreet van 10 november 2017.
De administratieve geldboete wordt binnen de volgende termijnen betaald:
1° als de betrokkene niet in beroep gaat, betaalt hij de administratieve geldboete binnen dertig dagen vanaf de datum van de afgifte van de aangetekende zending of vanaf de datum van kennisgeving tegen ontvangstbewijs;
2° als de betrokkene in beroep gaat en de beroepsinstantie bevestigt de beslissing, vermeld in artikel 11, § 1, tweede lid, van het decreet van 10 november 2017, of hervormt het bedrag van de administratieve geldboete, betaalt hij de administratieve geldboete binnen dertig dagen nadat hij de beslissing van de beroepsinstantie heeft ontvangen.
```

### flemish-gipod-decree-2014 p-76e0ae58501d3e2733aef2a9 (cited by lk-72c24059-7615-4b25-bf23-d6aafedfb9d7, lk-851009b9-9a36-4878-bf2f-1eefddcf8097)

```text
§ 4. In deze paragraaf wordt verstaan onder jaarvergunning grondwerken: een vergunning op jaarbasis van de bevoegde overheid om bepaalde grondwerken uit te voeren.
Als de initiatiefnemer over een toelating of over een jaarvergunning grondwerken moet beschikken, of die grondwerken moet melden aan de domeinbeheerder, richt de initiatiefnemer of een natuurlijk persoon of rechtspersoon die de initiatiefnemer heeft aangewezen, alle meldingen en de volgende aanvragen met de nodige documenten aan de domeinbeheerder via het GIPOD:
1° alle aanvragen tot toelating;
2° alle aanvragen voor een jaarvergunning grondwerken.
Als de gemeente bij een aanvraag of melding als vermeld in het tweede lid geen domeinbeheerder is, wordt de gemeente altijd op de hoogte gebracht van de voormelde aanvragen of meldingen via het GIPOD.
De domeinbeheerder verstuurt elk antwoord in het kader van de aanvraag, vermeld in het tweede lid, via het GIPOD.
De verplichtingen, vermeld in dit decreet, doen geen afbreuk aan de bepalingen uit toepasselijke sectorreglementering.
De Vlaamse Regering bepaalt:
1° welke minimale informatie over de aanvraag, melding of jaarvergunning grondwerken moet worden geregistreerd;
2° welke minimale informatie over het antwoord in het GIPOD moet worden geregistreerd;
3° de termijnen waarin de gegevens vanuit het e-loket naar het GIPOD moeten worden doorgestuurd.
```

### flemish-gipod-decree-2014 p-1c8c431b2d38c28b946ed7bd (cited by lk-72c24059-7615-4b25-bf23-d6aafedfb9d7, lk-851009b9-9a36-4878-bf2f-1eefddcf8097)

```text
§ 5. De initiatiefnemer, of een natuurlijk persoon of rechtspersoon die de initiatiefnemer heeft aangewezen, dient alle aanvragen tot signalisatievergunning of jaarvergunning signalisatie, met uitzondering van de aanvragen voor signalisatie op autosnelwegen, bij de gemeente in via het e-loket van de gemeente of via het e-loket van het GIPOD als de gemeente zelf niet over een e-loket beschikt.
De Vlaamse Regering bepaalt de volgende elementen voor de aanvraag, vermeld in het eerste lid, die via het e-loket van de gemeente of via het e-loket van GIPOD gebeurt:
1° de minimale informatie die moet worden geregistreerd over de aanvraag en het antwoord in het GIPOD;
2° de manier waarop de informatie, vermeld in punt 1°, in het GIPOD moet worden geregistreerd;
3° de termijnen waarin de gegevens vanuit het e-loket naar het GIPOD moeten worden doorgestuurd.
```

### flemish-gipod-decree-2014 p-1dcd9118e5e22edf62c2ff7a (context by lk-72c24059-7615-4b25-bf23-d6aafedfb9d7)

```text
§ 1. De initiatiefnemer, of een natuurlijk persoon of rechtspersoon die de initiatiefnemer heeft aangewezen, geven in het GIPOD elk werk in dat voldoet aan al de volgende voorwaarden:
1° het leidt tot hinder die veroorzaakt wordt door minstens een van de volgende situaties:
a) er wordt een rijstrook ingenomen, eventueel door de verplichte gang voor fietsers of voetgangers;
b) een deel van een rijstrook wordt ingenomen, eventueel door de verplichte gang voor fietsers of voetgangers, waardoor er een beurtelingse voorrangsregeling moet worden ingesteld of tijdelijke verkeerslichten worden gebruikt;
c) er wordt eenrichtingsverkeer opgeheven of ingesteld;
d) er wordt een straat afgesloten;
e) er wordt een omleiding ingesteld;
2° het neemt meer dan een dag in beslag;
3° er is een signalisatievergunning voor nodig.
De Vlaamse Regering bepaalt de termijnen waarin de gegevens, vermeld in het eerste lid, in het GIPOD moeten worden ingegeven.
Ten vroegste twee jaar na de datum van de inwerkingtreding van dit artikel kan de Vlaamse Regering de verplichting, vermeld in het eerste lid, uitbreiden tot andere werken die hinder veroorzaken.
§1/1. De initiatiefnemer, of een natuurlijke persoon of rechtspersoon die de initiatiefnemer heeft aangewezen, geven in het GIPOD elk werk aan een fysieke infrastructuur als vermeld in artikel 2, 4), van de Gigabitinfrastructuur-verordening, dat groter is dan 50 m², in.
De Vlaamse Regering kan een limitatieve lijst van uitzonderingen op de verplichting, vermeld in het eerste lid, vastleggen. De lijst bevat werken die een beperkte oppervlakte en impact hebben of werken aan kritieke nationale of Vlaamse kritieke infrastructuur. De Vlaamse Regering kan een lijst van Vlaamse kritieke infrastructuur opstellen.
```

### flemish-gipod-decree-2014 p-6121509de0c8de09fc835661 (context by lk-72c24059-7615-4b25-bf23-d6aafedfb9d7)

```text
§ 2. Bij een werk wordt in het GIPOD minstens de informatie, vermeld in artikel 6, lid 1, van de Gigabitinfrastructuurverordening ingegeven van het werk en van de werfzone, rekening houdend met de informatie die op dat moment beschikbaar is. Die informatie wordt zo nauwkeurig mogelijk ingetekend op basis van het GRB.
```

### flemish-gipod-decree-2014 p-0b6a6fbde827c082f9551d25 (cited by lk-72c24059-7615-4b25-bf23-d6aafedfb9d7)

```text
§ 3. De initiatiefnemer, of een natuurlijk persoon of rechtspersoon die de initiatiefnemer heeft aangewezen, dient alle aanvragen tot signalisatievergunning of jaarvergunning signalisatie, met uitzondering van de aanvragen voor signalisatie op autosnelwegen, bij de gemeente in via het e-loket van de gemeente of via het e-loket van het GIPOD als de gemeente niet over een eigen e-loket beschikt.
Als de aanvraag, vermeld in het eerste lid, via het e-loket van de gemeente gebeurt, stuurt de gemeente de voor het GIPOD noodzakelijke informatie door naar het GIPOD, wat resulteert in een registratie in het GIPOD.
Als de aanvraag, vermeld in het eerste lid, via het e-loket van het GIPOD wordt ingediend, wordt het werk automatisch geregistreerd in het GIPOD.
De Vlaamse Regering bepaalt de volgende elementen voor de aanvraag, vermeld in het eerste lid, die via het e-loket van de gemeente of via het GIPOD gebeurt:
1° de minimale informatie die over de aanvraag en het antwoord in het GIPOD moet worden geregistreerd;
2° de manier waarop die informatie in het GIPOD moet worden geregistreerd;
3° de termijnen waarin de gegevens vanuit het e-loket naar het GIPOD moeten worden doorgestuurd.
```

### flemish-gipod-decree-2014 p-e54a3660b3c021ee70e5cc25 (context by lk-72c24059-7615-4b25-bf23-d6aafedfb9d7)

```text
§ 1. Elk dringend grondwerk wordt ingegeven in het GIPOD door de initiatiefnemer of door een natuurlijk persoon of rechtspersoon die de initiatiefnemer heeft aangewezen.
```

### flemish-gipod-decree-2014 p-355488767dbf9b59078e6cfc (context by lk-851009b9-9a36-4878-bf2f-1eefddcf8097)

```text
§ 3. Bij het ingeven van het grondwerk, vermeld in paragraaf 2, wordt in het GIPOD minstens de informatie, vermeld in artikel 6, lid 1, van de Gigabitinfrastructuurverordening ingegeven van het grondwerk, rekening houdend met de informatie die op dat moment beschikbaar is. Die informatie wordt zo nauwkeurig mogelijk ingetekend op basis van het GRB.
```

### flemish-permit-decree-2014 p-d1588154ee4060d3068365af (context by lk-8cf2d647-9b84-4440-ae92-6f9cb5f57f86)

```text
§3. De termijnen, vermeld in paragraaf 1, gaan altijd in op de dag na de datum dat de vergunningsaanvraag ontvankelijk en volledig wordt verklaard of, bij ontstentenis van een beslissing daarover, de dertigste dag na de datum waarop de aanvraag is ingediend hetzij na de ontvangst van de ontbrekende gegevens of documenten.
```

### flemish-permit-decree-2014 p-9856e452169670efc4733eea (cited by lk-8cf2d647-9b84-4440-ae92-6f9cb5f57f86)

```text
§4. Als geen beslissing is genomen binnen de vastgestelde of in voorkomend geval verlengde termijn, wordt de omgevingsvergunning geacht te zijn geweigerd.
In afwijking van het eerste lid, worden de termijnen, vermeld in paragraaf 1, als termijnen van orde beschouwd als de vergunningsaanvraag het gevolg is van een wijziging of aanvulling van de indelingslijst waardoor een milieueffectrapport of een omgevingsveiligheidsrapport moet worden opgesteld of een passende beoordeling moet worden uitgevoerd. In voorkomend geval mag de exploitatie worden voortgezet tot een definitieve beslissing wordt genomen over de vergunningsaanvraag.
```

### flemish-permit-decree-2014 p-72c994614513dcb9b281b3f4 (context by lk-8cf2d647-9b84-4440-ae92-6f9cb5f57f86)

```text
§5. De bevoegde overheid kan over een vergunningsaanvraag als vermeld in artikel 5.4.1 en 5.4.2 van het Onroerenderfgoeddecreet van 12 juli 2013, waarbij een gemelde archeologienota werd toegevoegd bij de aanvraag, maar een beslissing nemen als de archeologienota waarvan akte is genomen is bezorgd. Als er geen archeologienota waarvan akte is genomen is bezorgd voor het verstrijken van de termijn, vermeld in paragraaf 1 tot en met 3, dan moet de omgevingsvergunning worden geweigerd.
```

### flemish-permit-decree-2014 p-f0046b67956f7b92789e26e3 (context by lk-8cf2d647-9b84-4440-ae92-6f9cb5f57f86)

```text
Als de bevoegde overheid, vermeld in artikel 15 of artikel 52, vaststelt dat een onregelmatigheid die kan leiden tot een vernietiging van de beslissing, is begaan, kan ze de onregelmatigheid herstellen. De bevoegde overheid, vermeld in artikel 52, kan ook van die mogelijkheid gebruikmaken om onregelmatigheden te herstellen die de bevoegde overheid, vermeld in artikel 15, heeft begaan.
De bevoegde overheid kan in voorkomend geval:
1° een nieuw openbaar onderzoek organiseren;
2° het advies van de omgevingsvergunningscommissie, vermeld in artikel 16, § 1, of de adviezen, vermeld in artikel 24, artikel 42 of artikel 59, alsnog, dan wel een tweede keer inwinnen.
```

### flemish-permit-decree-2014 p-1dd1060a16d434ee26a4d8d2 (cited by lk-8cf2d647-9b84-4440-ae92-6f9cb5f57f86)

```text
§1. De bevoegde overheid, vermeld in artikel 15, neemt een beslissing over een vergunningsaanvraag binnen een termijn van:
1° honderdenvijf dagen als geen advies van een omgevingsvergunningscommissie vereist is;
2° honderdtwintig dagen als een advies van een omgevingsvergunningscommissie vereist is.
```

### flemish-permit-decree-2014 p-0c200269f70319e1d1e85938 (context by lk-8cf2d647-9b84-4440-ae92-6f9cb5f57f86)

```text
§2. De termijnen, vermeld in paragraaf 1, worden van rechtswege eenmalig met zestig dagen verlengd in de volgende gevallen:
1° als met toepassing van artikel 30, derde lid, een openbaar onderzoek georganiseerd wordt;
2° als toepassing wordt gemaakt van de administratieve lus, vermeld in artikel 13;
3° als de vergunningsaanvraag de aanleg, wijziging, verplaatsing of opheffing van een gemeenteweg omvat waarover de gemeenteraad beslissingsbevoegdheid heeft.
De mededeling van de termijnverlenging wordt aan de aanvrager verzonden vóór de einddatum van de normale beslissingstermijn.
```

### flemish-permit-decree-2014 p-68dc43fc54eb7879ec94127b (context by lk-90cdd325-093e-4b7a-8cfa-1b8933cbe28c)

```text
§ 3. Het bijstellen van de omgevingsvergunning, vermeld in dit artikel, verloopt overeenkomstig de bepalingen van afdeling 4 en 5.
```

### flemish-permit-decree-2014 p-6f46bbba925346795895dd90 (cited by lk-90cdd325-093e-4b7a-8cfa-1b8933cbe28c)

```text
§ 1. De omgevingsvergunning vervalt van rechtswege in elk van de volgende gevallen:
1° als de verwezenlijking van de vergunde stedenbouwkundige handelingen niet wordt gestart binnen de twee jaar na het verlenen van de definitieve omgevingsvergunning;
2° als het uitvoeren van de vergunde stedenbouwkundige handelingen meer dan drie opeenvolgende jaren wordt onderbroken;
3° als de vergunde gebouwen niet winddicht zijn binnen vijf jaar na het verlenen van de definitieve omgevingsvergunning;
4° als de exploitatie van de vergunde activiteit of inrichting niet binnen vijf jaar na het verlenen van de definitieve omgevingsvergunning aanvangt;
5° als de kleinhandelsactiviteiten niet binnen vijf jaar na het verlenen van de definitieve omgevingsvergunning aanvangen;
6° als de lasten die in de omgevingsvergunning zijn opgelegd niet zijn uitgevoerd binnen vijf jaar na het verlenen van de definitieve omgevingsvergunning voor stedenbouwkundige handelingen.
De termijn, vermeld in het eerste lid, 1°, kan evenwel, op verzoek van de vergunninghouder, voor een periode van twee jaar verlengd worden als hij aantoont dat de niet-verwezenlijking het gevolg is van een vreemde oorzaak die hem niet kan worden toegerekend. De vergunninghouder dient de aanvraag van de verlenging, op straffe van verval, met een beveiligde zending en minstens drie maanden vóór het verstrijken van de oorspronkelijke vervaltermijn van twee jaar in bij de overheid die de vergunning heeft verleend. Die overheid weigert de aanvraag van de verlenging alleen als:
1° er geen sprake is van een vreemde oorzaak die niet aan de vergunninghouder kan worden toegerekend;
2° de aangevraagde en vergunde handelingen strijdig zijn met inmiddels gewijzigde stedenbouwkundige voorschriften of verkavelingsvoorschriften.
De overheid bezorgt haar beslissing uiterlijk de dag van het verstrijken van de oorspronkelijke vervaltermijn van twee jaar. Bij ontstentenis van een beslissing wordt de verlenging geacht te zijn goedgekeurd. Als de verlenging wordt goedgekeurd, worden de termijnen, vermeld in het eerste lid, 3°, 4°, 5° en 6°, ook met twee jaar verlengd.
Als de omgevingsvergunning uitdrukkelijk melding maakt van de verschillende fasen van het bouwproject, worden de termijnen van twee, drie of vijf jaar, vermeld in het eerste lid, gerekend per fase. Voor de tweede fase en de volgende fasen worden de termijnen van verval bijgevolg gerekend vanaf de aanvangsdatum van de fase in kwestie.
```

### flemish-permit-decree-2014 p-2cf5ce0b2338df0fb7bf02f0 (context by lk-90cdd325-093e-4b7a-8cfa-1b8933cbe28c)

```text
§ 2. De omgevingsvergunning voor de exploitatie van een ingedeelde inrichting of activiteit vervalt van rechtswege in elk van de volgende gevallen:
1° als de exploitatie van de vergunde activiteit of inrichting meer dan vijf opeenvolgende jaren wordt onderbroken;
2° als de ingedeelde inrichting vernield is wegens brand of ontploffing veroorzaakt ten gevolge van de exploitatie;
3° als de exploitatie op vrijwillige basis volledig en definitief wordt stopgezet overeenkomstig de voorwaarden en de regels, vermeld in het decreet van 9 maart 2001 tot regeling van de vrijwillige, volledige en definitieve stopzetting van de productie van alle dierlijke mest, afkomstig van een of meerdere diersoorten, en de uitvoeringsbesluiten ervan. De Vlaamse Regering kan nadere regels bepalen voor de inkennisstelling van de stopzetting.
§ 2/1. De omgevingsvergunning voor het uitvoeren van kleinhandelsactiviteiten vervalt van rechtswege als de kleinhandelsactiviteiten meer dan vijf opeenvolgende jaren worden onderbroken.
§ 2/2. De omgevingsvergunning voor het wijzigen van de vegetatie vervalt van rechtswege als het wijzigen van de vegetatie niet binnen twee jaar na het verlenen van de definitieve omgevingsvergunning aanvangt.
```

### flemish-permit-decree-2014 p-b2c06420749bd1db6615ee92 (context by lk-90cdd325-093e-4b7a-8cfa-1b8933cbe28c)

```text
De termijnen van twee, drie of vijf jaar, vermeld in artikel 99, in voorkomend geval verlengd conform artikel 99, § 1 worden geschorst zolang een beroep tot vernietiging van de omgevingsvergunning aanhangig is bij de Raad voor Vergunningsbetwistingen, overeenkomstig hoofdstuk 9 behoudens indien de vergunde handelingen in strijd zijn met een vóór de definitieve uitspraak van de Raad van kracht geworden ruimtelijk uitvoeringsplan. In dat laatste geval blijft het eventuele recht op planschadevergoeding desalniettemin behouden.
De termijnen van twee, drie of vijf jaar, vermeld in artikel 99, in voorkomend geval verlengd conform artikel 99, § 1, worden geschorst tijdens het uitvoeren van de archeologische opgraving, omschreven in de archeologienota waarvan akte is genomen overeenkomstig artikel 5.4.9 van het Onroerenderfgoeddecreet van 12 juli 2013 en in de nota waarvan akte is genomen overeenkomstig artikel 5.4.17 van het Onroerenderfgoeddecreet van 12 juli 2013, met een maximumtermijn van een jaar vanaf de aanvangsdatum van de archeologische opgraving.
De termijnen van twee, drie of vijf jaar, vermeld in artikel 99, in voorkomend geval verlengd conform artikel 99, § 1, worden geschorst tijdens het uitvoeren van de bodemsaneringswerken van een bodemsaneringsproject waarvoor de OVAM overeenkomstig artikel 50, § 1, van het Bodemdecreet van 27 oktober 2006 een conformiteitsattest heeft afgeleverd, met een maximumtermijn van drie jaar vanaf de aanvangsdatum van de bodemsaneringswerken.
De termijnen van twee, drie of vijf jaar, vermeld in artikel 99, in voorkomend geval verlengd conform artikel 99, § 1, worden geschorst zolang een bekrachtigde beveiligingsmaatregel als vermeld in artikel 63, § 2, 1°, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, die de staking van handelingen oplegt, niet wordt opgeheven door de bevoegde toezichthouder of herstelinstantie, hetzij niet wordt opgeheven bij een in kracht van gewijsde gegane beslissing. De schorsing eindigt van rechtswege wanneer geen opheffing van de beveiligingsmaatregel wordt gevorderd of geen opheffing ervan wordt gedaan door de bevoegde toezichthouder of herstelinstantie binnen een termijn van twee jaar vanaf de bekrachtiging van de beveiligingsmaatregel.
```

### flemish-permit-decree-2014 p-ee5bdd5c2b1652da4e1b9e70 (cited by lk-90cdd325-093e-4b7a-8cfa-1b8933cbe28c)

```text
Artikel 99, § 1, 6°, en artikel 102, § 1, eerste lid, 3°, en § 2, eerste lid, 4°, zijn van toepassing op vergunningsaanvragen die ingediend zijn vanaf 1 januari 2024.
```

### flemish-permit-decree-2014 p-2b4c22afa9172f5baf77c1bc (context by lk-90cdd325-093e-4b7a-8cfa-1b8933cbe28c)

```text
In dit decreet wordt verstaan onder:
1° aanvraag: de aanvraag, het verzoek of het ambtshalve initiatief waarmee een of een combinatie van de procedures, vermeld in artikel 15, wordt opgestart;
2° aanvrager: de vergunningsaanvrager, de verzoeker of het bestuursorgaan dat het ambtshalve initiatief heeft genomen, die een van de inhoudelijke elementen, vermeld in artikel 15, of een combinatie ervan willen verkrijgen;
3° analoge beveiligde zending: een van de volgende betekeningswijzen:
a) een aangetekende brief;
b) een afgifte tegen ontvangstbewijs;
4° beroepsindiener: de persoon die conform artikel 52 beroep instelt;
5° betrokken publiek: elke natuurlijke persoon of rechtspersoon, alsook elke vereniging, organisatie of groep met rechtspersoonlijkheid die gevolgen ondervindt of waarschijnlijk ondervindt van of belanghebbende is bij de besluitvorming over de afgifte of bijstelling van een omgevingsvergunning of van vergunningsvoorwaarden waarbij niet-gouvernementele organisaties die zich voor milieubescherming inzetten, geacht worden belanghebbende te zijn;
6° beveiligde zending: een van de volgende betekeningswijzen:
a) een analoge beveiligde zending;
b) een digitale beveiligde zending;
7° DABM: het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;
8° definitieve beslissing: een beslissing waartegen geen georganiseerd administratief beroep meer kan worden ingesteld;
9° digitale beveiligde zending:
a) het opladen van een dossierstuk in het omgevingsloket;
b) elke andere betekeningswijze die de Vlaamse Regering toelaat, waarbij de datum van kennisgeving met zekerheid kan worden vastgesteld;
10° meldingsakte: het document waaruit blijkt dat de bevoegde overheid uitdrukkelijk of stilzwijgend akte heeft genomen van een melding;
11° MER: een milieueffectrapport over een project als vermeld in artikel 4.1.1, §1, 8°, van het DABM;
12° omgevingsbesluit: een beslissing over een aanvraag van een omgevingsvergunning op grond van een aanvraag tot wijziging van het vigerende plan van aanleg of ruimtelijk uitvoeringsplan voor een projectgebied als vermeld in ar- tikel 7.4.4/2 van de VCRO;
13° omgevingsloket: het digitale systeem dat Vlaanderen ter beschikking stelt om aanvragen, meldingen en beroepen in te dienen en te behandelen;
```

### flemish-permit-decree-2014 p-d91ce628abcbcabaf9203a23 (cited by lk-90cdd325-093e-4b7a-8cfa-1b8933cbe28c)

```text
§ 3. Als de gevallen, vermeld in paragraaf 1, betrekking hebben op een gedeelte van het bouwproject, vervalt de omgevingsvergunning alleen voor het niet-afgewerkte gedeelte van een bouwproject. Een gedeelte is eerst afgewerkt als het, in voorkomend geval na de sloping van de niet-afgewerkte gedeelten, kan worden beschouwd als een afzonderlijke constructie die voldoet aan de bouwfysische vereisten.
Als de gevallen, vermeld in paragraaf 1 of 2, alleen betrekking hebben op een gedeelte van de exploitatie van de ingedeelde inrichting of activiteit, vervalt de omgevingsvergunning alleen voor dat gedeelte.
Als de gevallen, vermeld in paragraaf 1 of 2/1, alleen betrekking hebben op een gedeelte van de kleinhandelsactiviteiten, vervalt de omgevingsvergunning alleen voor dat gedeelte.
```

### flemish-gipod-decree-2014 p-508e044db9705bea92bc08aa (context by lk-92ef3d3d-ea53-4dc9-89df-c923224c7a00)

```text
§ 3. Voor elk grondwerk van categorie 1 waarbij de initiatiefnemer de intentie heeft om nutswerken in een gemeenschappelijke sleuf uit te voeren, en waarvoor binnen de zone in kwestie nog geen relevante sleufsynergie of sleufsynergieaanvraag bestaat, geeft de initiatiefnemer, of de natuurlijke persoon of rechtspersoon die de initiatiefnemer heeft aangewezen, een sleufsynergieaanvraag in het GIPOD in, uiterlijk twee maanden voor de geplande aanvang van het grondwerk.
Als het grondwerk wordt ingegeven als antwoord op een sleufsynergieaanvraag die voor een ander grondwerk is aangemaakt, is de initiatiefnemer vrijgesteld van de verplichting, vermeld in het eerste lid.
De ontvangers van de sleufsynergieaanvraag geven binnen vijftien dagen na de ontvangst van de aanvraag een antwoord op de sleufsynergieaanvraag, vermeld in het eerste lid. Als de ontvanger van die sleufsynergieaanvraag binnen de voormelde antwoordtermijn geen antwoord heeft verstrekt, geldt dat als een negatief antwoord van die ontvanger.
De ontvangers van de sleufsynergieaanvraag die een positief antwoord hebben verstrekt binnen vijftien dagen na de ontvangst van de aanvraag, koppelen binnen vijfenveertig dagen na de ontvangst van de aanvraag minstens één grondwerk aan de aanvraag.
Als de ontvangers van de sleufsynergieaanvraag die een positief antwoord hebben verstrekt binnen vijftien dagen na de ontvangst van de aanvraag, geen grondwerk koppelen binnen vijfenveertig kalenderdagen na de ontvangst van de aanvraag, geldt dat als een negatief antwoord.
```

### flemish-gipod-decree-2014 p-7d579b744db4614b87bbfe93 (cited by lk-92ef3d3d-ea53-4dc9-89df-c923224c7a00)

```text
§ 4. Voor elk grondwerk van categorie 1 waarbij de initiatiefnemer niet de intentie heeft om nutswerken in een gemeenschappelijke sleuf uit te voeren, geeft de initiatiefnemer, of de natuurlijke persoon of rechtspersoon die de initiatiefnemer heeft aangewezen, een projectaanvraag in het GIPOD in, uiterlijk twee maanden voor de geplande aanvang van het grondwerk.
Als uiterlijk zes maanden voor de geplande aanvang van de werkzaamheden een coördinatievergadering heeft plaatsgevonden, is de initiatiefnemer vrijgesteld van de verplichting, vermeld in het eerste lid. Die coördinatievergadering wordt georganiseerd door de initiatiefnemer met als doel werkzaamheden in de grondwerkzone op elkaar af te stemmen. De initiatiefnemer nodigt voor de coördinatievergadering ten minste de betrokken gemeente, de domeinbeheerders, de maatschappijen voor geregeld vervoer en de beheerders van kabels en leidingen uit als de samenwerkingszone van die partijen overlapt met de grondwerkzone.
De initiatiefnemer die de projectaanvraag, vermeld in het eerste lid, ingeeft in het GIPOD, bepaalt de termijn waarin de ontvangers van de projectaanvraag op de projectaanvraag moeten antwoorden.
Deze termijn bedraagt minstens twintig dagen na de ontvangst van de aanvraag. Als de ontvanger van de projectaanvraag binnen die antwoordtermijn geen antwoord heeft verstrekt, geldt dat als een negatief antwoord van die ontvanger.
De initiatiefnemer die de projectvraag, vermeld in het eerste lid, ingeeft in het GIPOD, bepaalt de termijn waarin de ontvangers van de projectaanvraag die een positief antwoord hebben verstrekt binnen de termijn, vermeld in het vierde lid, een grondwerk moeten koppelen. Deze termijn bedraagt minstens vijfenvijftig dagen vanaf ontvangst van de projectaanvraag.
Als de ontvangers van de projectaanvraag die een positief antwoord hebben verstrekt binnen de termijn, vermeld in het vierde lid, geen grondwerk koppelen binnen de termijn, vermeld in het vijfde lid, geldt dat als een negatief antwoord.
De Vlaamse Regering bepaalt vanaf wanneer projectvragen verplicht zijn.
```

### flemish-gipod-decree-2014 p-88e9e00094e7dfd85d4a4eb2 (context by lk-92ef3d3d-ea53-4dc9-89df-c923224c7a00)

```text
§5. Er is geen verplichting om in te gaan op de sleufsynergieaanvraag, vermeld in paragraaf 3, als de zone van de sleufsynergieaanvraag kritieke nationale of Vlaamse kritieke infrastructuur omvat. De Vlaamse Regering kan een lijst van Vlaamse kritieke infrastructuur opstellen.
```

### flemish-gipod-government-decree-2016 p-45121a5109f35855d9d13502 (context by lk-92ef3d3d-ea53-4dc9-89df-c923224c7a00)

```text
Elk dringend grondwerk wordt uiterlijk de eerste werkdag na de start van het dringend grondwerk in het GIPOD ingegeven ter uitvoering van artikel 9/2, § 2, van het GIPOD-decreet van 4 april 2014.
```

### flemish-gipod-decree-2014 p-4ff74b44b45e4c0915ce7a94 (context by lk-bdd45df2-ea08-4526-b7cf-d81c1f85b14e)

```text
Dit decreet wordt aangehaald als: GIPOD-decreet van 4 april 2014.
```

### flemish-gipod-decree-2014 p-99f3481021252dffe47169d6 (cited by lk-bdd45df2-ea08-4526-b7cf-d81c1f85b14e)

```text
In dit decreet wordt verstaan onder:
1° agentschap: het privaatrechtelijk vormgegeven extern verzelfstandigd agentschap Vlaams Datanutsbedrijf, opgericht krachtens het decreet van 2 december 2022 houdende machtiging tot oprichting van het privaatrechtelijk vormgegeven extern verzelfstandigd agentschap Vlaams Datanutsbedrijf in de vorm van een naamloze vennootschap;
2° ...
2° /1 ...;
2° /1/1 dringend grondwerk: een niet-geplande inname waarbij de openbare weg wordt opengebroken en die, onafhankelijk van de grootte, onmiddellijk moet worden uitgevoerd voor de veiligheid of voor de continuïteit van de nutsfunctie of dienstverlening, of om verdere schade te voorkomen;
2° /2 ...;
2° /3 ...;
3° evenement: een geplande inname voor een gebeurtenis waarbij muziek, kunst, cultuur, sport, religie, wetenschap, een economische activiteit, of een combinatie daarvan centraal staat;
3° /0/1 evenementenzone: een zone die de plaats van de geplande inname aangeeft voor de organisatie van een evenement;
3° /1 ...;
4° Generiek Informatieplatform Openbaar Domein, hierna GIPOD te noemen: het elektronisch informatiesysteem voor de uitwisseling van informatie over innames en geplande hinder en voor de ontsluiting voor het grote publiek over innames, geplande hinder en omleidingen;
5° ...
5° /1 geschillencommissie: de geschillencommissie, vermeld in artikel 16/4;
5°/1/1 Gigabitinfrastructuurverordening: verordening (EU) 2024/1309 van het Europees Parlement en de Raad van 29 april 2024 inzake maatregelen om de kosten van de uitrol van elektronischecommunicatienetwerken met gigabitsnelheden te verlagen, tot wijziging van Verordening (EU) 2015/2120 en tot intrekking van Richtlijn 2014/61/EU (Gigabitinfrastructuurverordening);
5° /2 grondwerk: een geplande inname waarbij de openbare weg wordt opengebroken;
5° /3 grondwerkzone: een zone, een adres, of de x/y-coördinaten die de plaats aangeven waar de openbare weg wordt opengebroken voor de uitvoering van grondwerken;
6° Grootschalig Referentie Bestand, hierna GRB te noemen: het databanksysteem, vermeld in artikel 2, 3°, van het decreet van 16 april 2004 houdende het Grootschalig Referentie Bestand;
6° /1 hinder: gevolgen van een inname voor de normale mobiliteit van een bepaalde doelgroep;
7° initiatiefnemer: de natuurlijke persoon of rechtspersoon die een inname uitvoert of laat uitvoeren;
7° /0/1 inname: een activiteit waardoor voor bepaalde of onbepaalde duur een bepaalde zone van de openbare weg wordt ingenomen om grondwerken, dringende grondwerken, werken of evenementen te realiseren;
```

### flemish-gipod-decree-2014 p-6db8908ee5b05f887ebb5b51 (cited by lk-bdd45df2-ea08-4526-b7cf-d81c1f85b14e)

```text
7° /0/2 jaartoelating signalisatie: een toelating op jaarbasis om signalisatie te plaatsen;
7° /1 kritieke nationale infrastructuur: de infrastructuur die als kritiek is aangeduid ter uitvoering van de wet van 1 juli 2011 betreffende de beveiliging en de bescherming van kritieke infrastructuren;
7° /2 ...;
8° omleiding: een alternatieve route die de weggebruikers kunnen volgen in geval van een inname;
8° /1 project: een groepering van geplande innames, hinder en omleidingen die gecoördineerd worden uitgevoerd;
8° /2 projectaanvraag: een aanvraag van een initiatiefnemer tot samenwerking met andere initiatiefnemers, met als doel het creëren van een project om grondwerken, werken, of de combinatie van beide gecoördineerd uit te voeren;
8° /3 signalisatievergunning: de vergunning van de bevoegde overheid om voor de uitvoering van grondwerken, werken of evenementen signalisatie te plaatsen, conform artikel 78.1.1 van het koninklijk besluit van 1 december 1975 houdende algemeen reglement op de politie van het wegverkeer en van het gebruik van de openbare weg. De signalisatievergunning kan in voorkomend geval ook de werfzone of evenementenzone aanduiden;
8° /4 sleufsynergie: de registratie van een samenwerking tussen initiatiefnemers om nutswerken in dezelfde sleuf gecoördineerd uit te voeren;
8° /5 sleufsynergieaanvraag: een aanvraag van een initiatiefnemer tot samenwerking met andere initiatiefnemers, met als doel het creëren van een sleufsynergie;
9° synergie: de registratie van een samenwerking tussen initiatiefnemers om welbepaalde werken gecoördineerd uit te voeren;
10° synergieaanvraag: een aanvraag van een initiatiefnemer tot samenwerking met andere initiatiefnemers, met als doel het creëren van een synergie;
11° verplaatsingswerk: een grondwerk voor de verplaatsing of de heraanleg van nutsleidingen, dat veroorzaakt wordt door een ander grondwerk;
12° werfzone: een zone die de plaats aangeeft van de geplande inname die nodig is voor de uitvoering van de grondwerken of werken, de stockage of doorgang van materiaal, werfvoertuigen en toestellen en de veilige doorgang van voetgangers en fietsers;
13° werk: een geplande inname, met uitzondering van een inname voor grondwerken of evenementen;
```

### flemish-gipod-decree-2014 p-4f3c8da72c4bc8b20e8464df (context by lk-e2d3f586-9f82-42cc-b9fc-51af705c78ac)

```text
Elke natuurlijke persoon of rechtspersoon die het GIPOD gebruikt conform artikel 8 tot en met 12, registreert zich in het GIPOD ten minste vijf werkdagen vóór de uiterlijke termijn voor ingave van de informatie is verstreken. De betrokken personen kunnen daarbij ook andere personen aanwijzen, die namens hen informatie in het GIPOD kunnen ingeven en wijzigen.
```

### flemish-gipod-decree-2014 p-f665f22f236c0893616f7b7c (cited by lk-e2d3f586-9f82-42cc-b9fc-51af705c78ac)

```text
Als de informatie, vermeld in artikel 8 tot en met 12, verandert na ingave in het GIPOD, passen de verantwoordelijke natuurlijke personen of rechtspersonen die informatie zo snel mogelijk en uiterlijk binnen drie werkdagen nadat ze kennis van die wijzigingen hebben gekregen, aan in het GIPOD.
```

### flemish-gipod-decree-2014 p-db8fec3208386eec5d2b4907 (context by lk-e2d3f586-9f82-42cc-b9fc-51af705c78ac)

```text
Elke natuurlijke of rechtspersoon is verantwoordelijk voor de juistheid van de informatie die hij invoert of aanpast in het GIPOD en voor de informatie die hij verstrekt aan het agentschap in verband met het GIPOD. De voormelde personen zijn evenwel niet verantwoordelijk voor rechtstreekse of onrechtstreekse schade die voortvloeit uit het oneigenlijk gebruik door derden van die informatie in het GIPOD.
Het agentschap is niet verantwoordelijk voor de informatie die door andere natuurlijke personen of rechtspersonen in het GIPOD wordt ingegeven, en evenmin voor rechtstreekse of onrechtstreekse schade die voortvloeit uit het gebruik door derden van die informatie in het GIPOD.
```

