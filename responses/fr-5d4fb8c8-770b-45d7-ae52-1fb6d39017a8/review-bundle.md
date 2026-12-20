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
  "seconds": 11.5,
  "detail": "run by the remote factory executor at 6e7eb119c4a9a06009b28eb0cc5fe7e505185c35"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 3.6,
  "detail": "run by the remote factory executor at 6e7eb119c4a9a06009b28eb0cc5fe7e505185c35"
 }
]
```

## lk-45f735c6-af76-4a60-a176-79aa2fbbd574

- inputSha256: `d26f4d64427dc82a0e3c61faa1f7c72cc703d8724faf934eba4079ec5ea24c48`
- dependencyDigests: `{}`
- passages: flemish-gipod-government-decree-2016/p-ffbc8ce116323716dfd7c969 (context), flemish-gipod-government-decree-2016/p-9124e3d03ffe1aaa5b927841 (cited), flemish-gipod-government-decree-2016/p-f45ac8d16b95d36e5603d47f (context), flemish-gipod-decree-2014/p-637e88b80fe6509ef83608e6 (context), flemish-gipod-decree-2014/p-6bdefe5c205b6cb1332d6ee7 (cited), flemish-gipod-decree-2014/p-5a0088b205c73ffa4369029c (context), flemish-gipod-decree-2014/p-c07249f3d02846aeb6bb196c (context), flemish-gipod-decree-2014/p-775847e36d4e8cef08f5f9f0 (cited), flemish-gipod-decree-2014/p-53d6113cb56f9f3b074c4b48 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-45f735c6-af76-4a60-a176-79aa2fbbd574","kind":"deadline","title":"GIPOD implementing decree of 9 December 2016, art. 3/1 (version from 13 November 2022): earthworks occupying the public road are entered in GIPOD before the start: category 1 (over 50 m², over 100 m or boring over 50 m) at least two months before, or six months if it may cause utility relocation works; category 2 (over 3 m², over 10 running metres or boring over 10 m) at least four weeks before; category 3 (smaller) at the latest the working day before; the category 2 period does not apply to individual utility customer connections that must start faster, local or sector rules remain, and missing these periods cannot lead to a fine where the required permits allow an earlier start","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-gipod-government-decree-2016","passageId":"p-9124e3d03ffe1aaa5b927841","versionId":"1457852","versionStart":"2022-11-13","quote":"1° een grondwerk van categorie 1 dat geen aanleiding kan geven tot een verplaatsingswerk: uiterlijk twee maanden voor de start van de grondwerken;\n2° een grondwerk van categorie 1 dat aanleiding kan geven tot een verplaatsingswerk: uiterlijk zes maanden voor de start van de grondwerken;\n3° een grondwerk van categorie 2: uiterlijk vier weken voor de start van de grondwerken;\n4° een grondwerk van categorie 3: uiterlijk de werkdag voor de start van de grondwerken."},{"id":"e2","sourceId":"flemish-gipod-government-decree-2016","passageId":"p-9124e3d03ffe1aaa5b927841","versionId":"1457852","versionStart":"2022-11-13","quote":"a) een oppervlak, al dan niet een sleuf, dat groter is dan 3 m2, wordt opengebroken;\nb) meer dan tien lopende meter wordt opengebroken;\nc) een boring van meer dan tien lopende meter wordt uitgevoerd;"},{"id":"e3","sourceId":"flemish-gipod-government-decree-2016","passageId":"p-9124e3d03ffe1aaa5b927841","versionId":"1457852","versionStart":"2022-11-13","quote":"De termijn, vermeld in het eerste lid, 3°, is niet van toepassing als de werken betrekking hebben op individuele klantaansluitingen van nutsvoorzieningen die sneller moeten starten."},{"id":"e4","sourceId":"flemish-gipod-government-decree-2016","passageId":"p-9124e3d03ffe1aaa5b927841","versionId":"1457852","versionStart":"2022-11-13","quote":"De termijnen, vermeld in het eerste lid, 1° tot en met 4°, doen geen afbreuk aan de bepalingen uit de toepasselijke lokale of sectorreglementering."},{"id":"e5","sourceId":"flemish-gipod-government-decree-2016","passageId":"p-9124e3d03ffe1aaa5b927841","versionId":"1457852","versionStart":"2022-11-13","quote":"Als de vereiste vergunningen sneller starten toelaten dan kan het niet respecteren van de termijnen, vermeld in het eerste lid, 1° tot en met 4°, geen aanleiding geven tot een administratieve boete"},{"id":"e6","sourceId":"flemish-gipod-decree-2014","passageId":"p-6bdefe5c205b6cb1332d6ee7","versionId":"1546594","versionStart":"2026-07-23","quote":"een grondwerk waarbij een oppervlak van meer dan 50 m2, of een lengte van meer dan 100 lopende meter wordt opengebroken, of waarbij een boring van meer dan 50 lopende meter wordt uitgevoerd."},{"id":"e7","sourceId":"flemish-gipod-decree-2014","passageId":"p-775847e36d4e8cef08f5f9f0","versionId":"1546591","versionStart":"2026-07-23","quote":"Elk grondwerk wordt in het GIPOD ingegeven door de initiatiefnemer of door een natuurlijk persoon of rechtspersoon die de initiatiefnemer heeft aangewezen."}],"actor":{"text":"Initiator of earthworks on the public road, or its designee (GIPOD decree art. 8, § 1).","evidenceIds":["e1","e7"]},"action":{"text":"Enter each earthwork in GIPOD within the category deadline before work starts.","evidenceIds":["e1"]},"conditions":[{"text":"Category 1 per GIPOD decree art. 11, § 1; category 2 above 3 m², 10 m or a 10 m boring; category 3 the rest.","evidenceIds":["e2","e6"]}],"exceptions":[{"text":"Category 2 period not applicable to individual utility customer connections that must start faster.","evidenceIds":["e3"]},{"text":"Local or sector regulations remain applicable.","evidenceIds":["e4"]},{"text":"No fine for missed periods where the permits allow an earlier start.","evidenceIds":["e5"]}],"timing":[{"text":"Two months / six months / four weeks / the working day before the start.","evidenceIds":["e1"]}],"quantities":[{"text":"3 m², 10 m, 10 m boring; 50 m², 100 m, 50 m boring.","evidenceIds":["e2","e6"]}],"limitations":["Archived Codex Vlaanderen open-data version of the GIPOD implementing decree of 9 December 2016 (SHA-256 4c24587d…); the quoted article version is dated as shown in the archive. Later amendments were not checked.","The list of exempt earthworks (art. 3, e.g. preparatory borings, survey trenches, re-paving after a registered earthwork, street furniture) is outside the assigned passages and was read as context only.","A contractor executing earthworks for a utility or a municipality may be the initiator's designee; who enters the data is a contractual question.","Flie does not connect to GIPOD; a site record could remind the office of these GIPOD and permit deadlines as the company's own planning aid, never as confirmation that the entry or permit exists.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-546f4fe4-b448-45c3-ada6-41668862b60f

- inputSha256: `087e96df1aa3dcea3b70f85337afc202063460a50428b9b1020e777d3cf67b56`
- dependencyDigests: `{}`
- passages: flemish-gipod-decree-2014/p-1c8c431b2d38c28b946ed7bd (context), flemish-gipod-decree-2014/p-1dcd9118e5e22edf62c2ff7a (cited), flemish-gipod-decree-2014/p-6121509de0c8de09fc835661 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-546f4fe4-b448-45c3-ada6-41668862b60f","kind":"obligation","title":"GIPOD decree of 4 April 2014, art. 9, §§ 1 and 1/1 (version from 23 July 2026): the initiator or its designee enters in GIPOD every work that causes hindrance (a lane or part of a lane taken with alternating priority or temporary traffic lights, one-way traffic changed, a street closed or a detour), lasts more than one day and needs a signalisation permit, and every work on physical infrastructure under the Gigabit Infrastructure Act larger than 50 m², subject to a government list of exceptions","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-gipod-decree-2014","passageId":"p-1dcd9118e5e22edf62c2ff7a","versionId":"1546592","versionStart":"2026-07-23","quote":"De initiatiefnemer, of een natuurlijk persoon of rechtspersoon die de initiatiefnemer heeft aangewezen, geven in het GIPOD elk werk in dat voldoet aan al de volgende voorwaarden:"},{"id":"e2","sourceId":"flemish-gipod-decree-2014","passageId":"p-1dcd9118e5e22edf62c2ff7a","versionId":"1546592","versionStart":"2026-07-23","quote":"a) er wordt een rijstrook ingenomen, eventueel door de verplichte gang voor fietsers of voetgangers;"},{"id":"e3","sourceId":"flemish-gipod-decree-2014","passageId":"p-1dcd9118e5e22edf62c2ff7a","versionId":"1546592","versionStart":"2026-07-23","quote":"2° het neemt meer dan een dag in beslag;\n3° er is een signalisatievergunning voor nodig."},{"id":"e4","sourceId":"flemish-gipod-decree-2014","passageId":"p-1dcd9118e5e22edf62c2ff7a","versionId":"1546592","versionStart":"2026-07-23","quote":"De Vlaamse Regering bepaalt de termijnen waarin de gegevens, vermeld in het eerste lid, in het GIPOD moeten worden ingegeven."},{"id":"e5","sourceId":"flemish-gipod-decree-2014","passageId":"p-1dcd9118e5e22edf62c2ff7a","versionId":"1546592","versionStart":"2026-07-23","quote":"geven in het GIPOD elk werk aan een fysieke infrastructuur als vermeld in artikel 2, 4), van de Gigabitinfrastructuur-verordening, dat groter is dan 50 m², in."},{"id":"e6","sourceId":"flemish-gipod-decree-2014","passageId":"p-1dcd9118e5e22edf62c2ff7a","versionId":"1546592","versionStart":"2026-07-23","quote":"De Vlaamse Regering kan een limitatieve lijst van uitzonderingen op de verplichting, vermeld in het eerste lid, vastleggen."},{"id":"e7","sourceId":"flemish-gipod-decree-2014","passageId":"p-1dcd9118e5e22edf62c2ff7a","versionId":"1546592","versionStart":"2026-07-23","quote":"b) een deel van een rijstrook wordt ingenomen, eventueel door de verplichte gang voor fietsers of voetgangers, waardoor er een beurtelingse voorrangsregeling moet worden ingesteld of tijdelijke verkeerslichten worden gebruikt;\nc) er wordt eenrichtingsverkeer opgeheven of ingesteld;\nd) er wordt een straat afgesloten;\ne) er wordt een omleiding ingesteld;"}],"actor":{"text":"Initiator of a work (non-earthwork occupation) or its designee.","evidenceIds":["e1"]},"action":{"text":"Enter qualifying works in GIPOD.","evidenceIds":["e1","e5"]},"conditions":[{"text":"Hindrance by one of the listed situations, duration over one day and a signalisation permit needed (cumulative).","evidenceIds":["e1","e2","e7","e3"]},{"text":"Works on physical infrastructure over 50 m².","evidenceIds":["e5"]}],"exceptions":[{"text":"The government may set a limited list of exceptions for § 1/1.","evidenceIds":["e6"]}],"timing":[{"text":"The Flemish Government sets the periods for entering the data.","evidenceIds":["e4"]}],"quantities":[{"text":"More than one day; more than 50 m².","evidenceIds":["e3","e5"]}],"limitations":["Archived Codex Vlaanderen open-data version of the GIPOD decree of 4 April 2014 (SHA-256 fd37a1c0…); the quoted article version is dated as shown in the archive. Later amendments after the archive date were not checked.","The four-week deadline of implementing decree art. 3/4 (p-cb7df2ba…) was read but is not part of this batch's assigned passages.","Flie does not connect to GIPOD; a site record could remind the office of these GIPOD and permit deadlines as the company's own planning aid, never as confirmation that the entry or permit exists.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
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

## lk-92ef3d3d-ea53-4dc9-89df-c923224c7a00

- inputSha256: `f481eb27ac14af93eb00355a24693caa0a02541dfe99a8f52cd2719d296ffaa7`
- dependencyDigests: `{}`
- passages: flemish-gipod-decree-2014/p-508e044db9705bea92bc08aa (context), flemish-gipod-decree-2014/p-7d579b744db4614b87bbfe93 (cited), flemish-gipod-decree-2014/p-88e9e00094e7dfd85d4a4eb2 (context), flemish-gipod-government-decree-2016/p-45121a5109f35855d9d13502 (context), flemish-gipod-government-decree-2016/p-79e408298b51b6f511c1ecc7 (cited), flemish-gipod-government-decree-2016/p-d21383a276a182f1536792c4 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-92ef3d3d-ea53-4dc9-89df-c923224c7a00","kind":"deadline","title":"GIPOD decree of 4 April 2014, art. 11, § 4 (version from 23 July 2026), with implementing decree art. 3/8: for a category 1 earthwork without common-trench utility works the initiator files a project request in GIPOD at least two months before the planned start, unless a coordination meeting with the municipality, road managers, public-transport companies and cable and pipe managers was held at least six months before; the initiator sets an answer period of at least 20 days and a linking period of at least 55 days; project requests are mandatory from 1 June 2023","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-gipod-decree-2014","passageId":"p-7d579b744db4614b87bbfe93","versionId":"1546594","versionStart":"2026-07-23","quote":"geeft de initiatiefnemer, of de natuurlijke persoon of rechtspersoon die de initiatiefnemer heeft aangewezen, een projectaanvraag in het GIPOD in, uiterlijk twee maanden voor de geplande aanvang van het grondwerk."},{"id":"e2","sourceId":"flemish-gipod-decree-2014","passageId":"p-7d579b744db4614b87bbfe93","versionId":"1546594","versionStart":"2026-07-23","quote":"Als uiterlijk zes maanden voor de geplande aanvang van de werkzaamheden een coördinatievergadering heeft plaatsgevonden, is de initiatiefnemer vrijgesteld van de verplichting, vermeld in het eerste lid."},{"id":"e3","sourceId":"flemish-gipod-decree-2014","passageId":"p-7d579b744db4614b87bbfe93","versionId":"1546594","versionStart":"2026-07-23","quote":"De initiatiefnemer nodigt voor de coördinatievergadering ten minste de betrokken gemeente, de domeinbeheerders, de maatschappijen voor geregeld vervoer en de beheerders van kabels en leidingen uit als de samenwerkingszone van die partijen overlapt met de grondwerkzone."},{"id":"e4","sourceId":"flemish-gipod-decree-2014","passageId":"p-7d579b744db4614b87bbfe93","versionId":"1546594","versionStart":"2026-07-23","quote":"Deze termijn bedraagt minstens twintig dagen na de ontvangst van de aanvraag."},{"id":"e5","sourceId":"flemish-gipod-decree-2014","passageId":"p-7d579b744db4614b87bbfe93","versionId":"1546594","versionStart":"2026-07-23","quote":"Deze termijn bedraagt minstens vijfenvijftig dagen vanaf ontvangst van de projectaanvraag."},{"id":"e6","sourceId":"flemish-gipod-government-decree-2016","passageId":"p-79e408298b51b6f511c1ecc7","versionId":"1457859","versionStart":"2022-11-13","quote":"De projectaanvragen zijn verplicht vanaf 1 juni 2023 ter uitvoering van artikel 11, § 4, zevende lid, van het GIPOD-decreet van 4 april 2014."}],"actor":{"text":"Initiator of a category 1 earthwork without common-trench utility works, or its designee.","evidenceIds":["e1"]},"action":{"text":"File a project request in GIPOD in time or hold an early coordination meeting.","evidenceIds":["e1","e2"]},"exceptions":[{"text":"Exempt if a coordination meeting with the listed parties took place at least six months before the planned start.","evidenceIds":["e2","e3"]}],"timing":[{"text":"At least two months before the planned start; answer period at least 20 days; linking period at least 55 days; mandatory from 1 June 2023.","evidenceIds":["e1","e4","e5","e6"]}],"limitations":["Archived Codex Vlaanderen open-data version of the GIPOD decree of 4 April 2014 (SHA-256 fd37a1c0…); the quoted article version is dated as shown in the archive. Later amendments after the archive date were not checked.","Archived Codex Vlaanderen open-data version of the GIPOD implementing decree of 9 December 2016 (SHA-256 4c24587d…); the quoted article version is dated as shown in the archive. Later amendments were not checked.","Flie does not connect to GIPOD; a site record could remind the office of these GIPOD and permit deadlines as the company's own planning aid, never as confirmation that the entry or permit exists.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-bd9ab673-f35a-4d9b-8c72-15862cc4ad9f

- inputSha256: `3760f70a77e94e7d23e79e3e67a7376334bb4b32498b9cf79788e20ec699f958`
- dependencyDigests: `{}`
- passages: flemish-gipod-decree-2014/p-88e9e00094e7dfd85d4a4eb2 (context), flemish-gipod-decree-2014/p-8c6e08ff955c74c8fffb07a2 (cited), flemish-gipod-decree-2014/p-13b9fe3b0d9c112a2507b9a2 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-bd9ab673-f35a-4d9b-8c72-15862cc4ad9f","kind":"deadline","title":"GIPOD decree of 4 April 2014, art. 11/1, § 1 (version from 23 July 2026): for every work larger than 50 m² the initiator or its designee files a project request in GIPOD at least sixty days before the planned start, unless a coordination meeting with the municipality, road managers, public-transport companies and cable and pipe managers whose cooperation zones overlap was held at least six months before; answer period at least 20 days, linking period at least 55 days, silence counting as refusal","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-gipod-decree-2014","passageId":"p-8c6e08ff955c74c8fffb07a2","versionId":"1546595","versionStart":"2026-07-23","quote":"Voor elk werk dat groter is dan 50 m², geeft de initiatiefnemer, of de natuurlijke persoon of rechtspersoon die de initiatiefnemer heeft aangewezen, een projectaanvraag in het GIPOD in, uiterlijk zestig dagen voor de geplande start van het werk."},{"id":"e2","sourceId":"flemish-gipod-decree-2014","passageId":"p-8c6e08ff955c74c8fffb07a2","versionId":"1546595","versionStart":"2026-07-23","quote":"Als uiterlijk zes maanden voor de geplande start van de werkzaamheden een coördinatievergadering heeft plaatsgevonden, is de initiatiefnemer vrijgesteld van de verplichting, vermeld in het eerste lid."},{"id":"e3","sourceId":"flemish-gipod-decree-2014","passageId":"p-8c6e08ff955c74c8fffb07a2","versionId":"1546595","versionStart":"2026-07-23","quote":"1° de gemeente in kwestie;\n2° de domeinbeheerders;\n3° de maatschappijen voor geregeld vervoer;\n4° de beheerders van kabels en leidingen."},{"id":"e4","sourceId":"flemish-gipod-decree-2014","passageId":"p-8c6e08ff955c74c8fffb07a2","versionId":"1546595","versionStart":"2026-07-23","quote":"De termijn bedraagt minstens twintig dagen na de dag waarop de ontvangers van de projectaanvraag de projectaanvraag hebben ontvangen. Als de ontvanger van de projectaanvraag binnen die antwoordtermijn geen antwoord heeft verstrekt, geldt dat als een negatief antwoord van die ontvanger."},{"id":"e5","sourceId":"flemish-gipod-decree-2014","passageId":"p-8c6e08ff955c74c8fffb07a2","versionId":"1546595","versionStart":"2026-07-23","quote":"De termijn bedraagt minstens vijfenvijftig dagen na de dag waarop de ontvangers van de projectaanvraag de projectaanvraag hebben ontvangen."}],"actor":{"text":"Initiator of a work larger than 50 m², or its designee.","evidenceIds":["e1"]},"action":{"text":"File a project request in GIPOD at least 60 days before the start, or hold an early coordination meeting.","evidenceIds":["e1","e2"]},"exceptions":[{"text":"Coordination meeting with the listed parties at least six months before the start.","evidenceIds":["e2","e3"]}],"timing":[{"text":"60 days before the planned start; answer at least 20 days; linking at least 55 days.","evidenceIds":["e1","e4","e5"]}],"quantities":[{"text":"More than 50 m².","evidenceIds":["e1"]}],"limitations":["Archived Codex Vlaanderen open-data version of the GIPOD decree of 4 April 2014 (SHA-256 fd37a1c0…); the quoted article version is dated as shown in the archive. Later amendments after the archive date were not checked.","Art. 11/1 as archived (version from 23 July 2026); whether project requests under art. 11/1 are already mandatory, or need a government start date as in art. 11, § 4, was not verified.","Flie does not connect to GIPOD; a site record could remind the office of these GIPOD and permit deadlines as the company's own planning aid, never as confirmation that the entry or permit exists.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-bdd45df2-ea08-4526-b7cf-d81c1f85b14e

- inputSha256: `fec0646e656114c6fd73576ca07d1dd94305e504c00d5ce4cd2309339dcb7c4d`
- dependencyDigests: `{}`
- passages: flemish-gipod-decree-2014/p-4ff74b44b45e4c0915ce7a94 (context), flemish-gipod-decree-2014/p-99f3481021252dffe47169d6 (cited), flemish-gipod-decree-2014/p-6db8908ee5b05f887ebb5b51 (cited), flemish-gipod-decree-2014/p-c07249f3d02846aeb6bb196c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-bdd45df2-ea08-4526-b7cf-d81c1f85b14e","kind":"definition","title":"GIPOD decree of 4 April 2014, art. 3 (version from 23 July 2026): definitions of earthwork (grondwerk, a planned occupation breaking open the public road), urgent earthwork, work (werk, any other planned occupation except earthworks or events), occupation (inname), initiator (the person who carries out or has an occupation carried out), hindrance, detour, project, site zone (werfzone) and signalisation permit","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-gipod-decree-2014","passageId":"p-99f3481021252dffe47169d6","versionId":"1546589","versionStart":"2026-07-23","quote":"2° /1/1 dringend grondwerk: een niet-geplande inname waarbij de openbare weg wordt opengebroken en die, onafhankelijk van de grootte, onmiddellijk moet worden uitgevoerd voor de veiligheid of voor de continuïteit van de nutsfunctie of dienstverlening, of om verdere schade te voorkomen;"},{"id":"e2","sourceId":"flemish-gipod-decree-2014","passageId":"p-99f3481021252dffe47169d6","versionId":"1546589","versionStart":"2026-07-23","quote":"5° /2 grondwerk: een geplande inname waarbij de openbare weg wordt opengebroken;"},{"id":"e3","sourceId":"flemish-gipod-decree-2014","passageId":"p-99f3481021252dffe47169d6","versionId":"1546589","versionStart":"2026-07-23","quote":"6° /1 hinder: gevolgen van een inname voor de normale mobiliteit van een bepaalde doelgroep;\n7° initiatiefnemer: de natuurlijke persoon of rechtspersoon die een inname uitvoert of laat uitvoeren;\n7° /0/1 inname: een activiteit waardoor voor bepaalde of onbepaalde duur een bepaalde zone van de openbare weg wordt ingenomen om grondwerken, dringende grondwerken, werken of evenementen te realiseren;"},{"id":"e4","sourceId":"flemish-gipod-decree-2014","passageId":"p-6db8908ee5b05f887ebb5b51","versionId":"1546589","versionStart":"2026-07-23","quote":"8° omleiding: een alternatieve route die de weggebruikers kunnen volgen in geval van een inname;"},{"id":"e5","sourceId":"flemish-gipod-decree-2014","passageId":"p-6db8908ee5b05f887ebb5b51","versionId":"1546589","versionStart":"2026-07-23","quote":"8° /3 signalisatievergunning: de vergunning van de bevoegde overheid om voor de uitvoering van grondwerken, werken of evenementen signalisatie te plaatsen"},{"id":"e6","sourceId":"flemish-gipod-decree-2014","passageId":"p-6db8908ee5b05f887ebb5b51","versionId":"1546589","versionStart":"2026-07-23","quote":"12° werfzone: een zone die de plaats aangeeft van de geplande inname die nodig is voor de uitvoering van de grondwerken of werken, de stockage of doorgang van materiaal, werfvoertuigen en toestellen en de veilige doorgang van voetgangers en fietsers;\n13° werk: een geplande inname, met uitzondering van een inname voor grondwerken of evenementen;"},{"id":"e7","sourceId":"flemish-gipod-decree-2014","passageId":"p-6db8908ee5b05f887ebb5b51","versionId":"1546589","versionStart":"2026-07-23","quote":"8° /1 project: een groepering van geplande innames, hinder en omleidingen die gecoördineerd worden uitgevoerd;"}],"actor":{"text":"Initiators of occupations of the public road, including construction companies carrying out or commissioning works.","evidenceIds":["e3"]},"action":{"text":"Apply the definitions to decide which GIPOD obligations (earthwork, urgent earthwork, work) apply to a site.","evidenceIds":["e1","e2","e3","e6"]},"conditions":[{"text":"Detour, project, signalisation permit and site zone as defined.","evidenceIds":["e4","e5","e6","e7"]}],"limitations":["Archived Codex Vlaanderen open-data version of the GIPOD decree of 4 April 2014 (SHA-256 fd37a1c0…); the quoted article version is dated as shown in the archive. Later amendments after the archive date were not checked.","Art. 3 version from 23 July 2026 in the archive. Whether a contractor or its client is the 'initiator' depends on who carries out or has the occupation carried out; not decided here.","Flie does not connect to GIPOD; a site record could remind the office of these GIPOD and permit deadlines as the company's own planning aid, never as confirmation that the entry or permit exists.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-d1fb5818-d502-4872-a729-d0bbbb8e375d

- inputSha256: `082951a4779bbbe4b23fc4ac024d5219b66de679e96641774658b4546e11e338`
- dependencyDigests: `{}`
- passages: flemish-gipod-decree-2014/p-637e88b80fe6509ef83608e6 (context), flemish-gipod-decree-2014/p-6bdefe5c205b6cb1332d6ee7 (cited), flemish-gipod-decree-2014/p-5a0088b205c73ffa4369029c (cited), flemish-gipod-decree-2014/p-508e044db9705bea92bc08aa (cited), flemish-gipod-decree-2014/p-7d579b744db4614b87bbfe93 (context), flemish-gipod-decree-2014/p-88e9e00094e7dfd85d4a4eb2 (cited), flemish-gipod-decree-2014/p-8c6e08ff955c74c8fffb07a2 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-d1fb5818-d502-4872-a729-d0bbbb8e375d","kind":"deadline","title":"GIPOD decree of 4 April 2014, art. 11, §§ 1-3 (version from 23 July 2026): a category 1 earthwork breaks open more than 50 m², more than 100 running metres or involves a boring of more than 50 m; for each category 1 earthwork the initiator files a trench-synergy or project request, and where it intends utility works in a common trench and no relevant trench synergy exists, a trench-synergy request at least two months before the planned start; recipients answer within 15 days (silence is a refusal) and those answering yes link an earthwork within 45 days","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-gipod-decree-2014","passageId":"p-6bdefe5c205b6cb1332d6ee7","versionId":"1546594","versionStart":"2026-07-23","quote":"In dit artikel wordt verstaan onder grondwerk van categorie 1: een grondwerk waarbij een oppervlak van meer dan 50 m2, of een lengte van meer dan 100 lopende meter wordt opengebroken, of waarbij een boring van meer dan 50 lopende meter wordt uitgevoerd."},{"id":"e2","sourceId":"flemish-gipod-decree-2014","passageId":"p-5a0088b205c73ffa4369029c","versionId":"1546594","versionStart":"2026-07-23","quote":"Voor elk grondwerk van categorie 1 geeft de initiatiefnemer een sleufsynergieaanvraag of een projectaanvraag in het GIPOD in conform paragraaf 3 en 4."},{"id":"e3","sourceId":"flemish-gipod-decree-2014","passageId":"p-508e044db9705bea92bc08aa","versionId":"1546594","versionStart":"2026-07-23","quote":"geeft de initiatiefnemer, of de natuurlijke persoon of rechtspersoon die de initiatiefnemer heeft aangewezen, een sleufsynergieaanvraag in het GIPOD in, uiterlijk twee maanden voor de geplande aanvang van het grondwerk."},{"id":"e4","sourceId":"flemish-gipod-decree-2014","passageId":"p-508e044db9705bea92bc08aa","versionId":"1546594","versionStart":"2026-07-23","quote":"Als het grondwerk wordt ingegeven als antwoord op een sleufsynergieaanvraag die voor een ander grondwerk is aangemaakt, is de initiatiefnemer vrijgesteld van de verplichting, vermeld in het eerste lid."},{"id":"e5","sourceId":"flemish-gipod-decree-2014","passageId":"p-508e044db9705bea92bc08aa","versionId":"1546594","versionStart":"2026-07-23","quote":"De ontvangers van de sleufsynergieaanvraag geven binnen vijftien dagen na de ontvangst van de aanvraag een antwoord op de sleufsynergieaanvraag"},{"id":"e6","sourceId":"flemish-gipod-decree-2014","passageId":"p-508e044db9705bea92bc08aa","versionId":"1546594","versionStart":"2026-07-23","quote":"koppelen binnen vijfenveertig dagen na de ontvangst van de aanvraag minstens één grondwerk aan de aanvraag."},{"id":"e7","sourceId":"flemish-gipod-decree-2014","passageId":"p-88e9e00094e7dfd85d4a4eb2","versionId":"1546594","versionStart":"2026-07-23","quote":"Er is geen verplichting om in te gaan op de sleufsynergieaanvraag, vermeld in paragraaf 3, als de zone van de sleufsynergieaanvraag kritieke nationale of Vlaamse kritieke infrastructuur omvat."},{"id":"e8","sourceId":"flemish-gipod-decree-2014","passageId":"p-508e044db9705bea92bc08aa","versionId":"1546594","versionStart":"2026-07-23","quote":"Als de ontvanger van die sleufsynergieaanvraag binnen de voormelde antwoordtermijn geen antwoord heeft verstrekt, geldt dat als een negatief antwoord van die ontvanger."}],"actor":{"text":"Initiator of a category 1 earthwork (or its designee); recipients of the trench-synergy request.","evidenceIds":["e2","e3"]},"action":{"text":"File a trench-synergy request in time; recipients answer and link earthworks within the periods.","evidenceIds":["e3","e5","e6"]},"conditions":[{"text":"Category 1 thresholds: over 50 m², over 100 running metres or boring over 50 m.","evidenceIds":["e1"]},{"text":"Intention to lay utilities in a common trench and no relevant trench synergy yet.","evidenceIds":["e3"]},{"text":"A recipient that does not answer within the answer period is treated as having answered no.","evidenceIds":["e8"]}],"exceptions":[{"text":"No request needed if the earthwork answers another initiator's trench-synergy request.","evidenceIds":["e4"]},{"text":"No obligation to join where the zone includes critical infrastructure.","evidenceIds":["e7"]}],"timing":[{"text":"At least two months before the planned start; answers within 15 days; linking within 45 days.","evidenceIds":["e3","e5","e6"]}],"quantities":[{"text":"50 m²; 100 m; 50 m boring.","evidenceIds":["e1"]}],"limitations":["Archived Codex Vlaanderen open-data version of the GIPOD decree of 4 April 2014 (SHA-256 fd37a1c0…); the quoted article version is dated as shown in the archive. Later amendments after the archive date were not checked.","Silence counting as refusal is quoted (e8). The exception for critical infrastructure (e7) is in art. 11, § 5, although the title names §§ 1-3. Relevant mainly to utility contractors and their clients.","Flie does not connect to GIPOD; a site record could remind the office of these GIPOD and permit deadlines as the company's own planning aid, never as confirmation that the entry or permit exists.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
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

### flemish-gipod-decree-2014 p-637e88b80fe6509ef83608e6 (context by lk-45f735c6-af76-4a60-a176-79aa2fbbd574, lk-d1fb5818-d502-4872-a729-d0bbbb8e375d)

```text
§ 3. Bij het ingeven van een dringend grondwerk als vermeld in paragraaf 1 wordt in het GIPOD minstens de informatie, vermeld in artikel 6, lid 1, van de Gigabitinfrastructuurverordening, ingegeven van de aard van het dringende grondwerk, rekening houdend met de informatie die op dat moment beschikbaar is. Die informatie wordt zo nauwkeurig mogelijk ingetekend op basis van het GRB.
```

### flemish-gipod-decree-2014 p-6bdefe5c205b6cb1332d6ee7 (cited by lk-45f735c6-af76-4a60-a176-79aa2fbbd574, lk-d1fb5818-d502-4872-a729-d0bbbb8e375d)

```text
§ 1. In dit artikel wordt verstaan onder grondwerk van categorie 1: een grondwerk waarbij een oppervlak van meer dan 50 m2, of een lengte van meer dan 100 lopende meter wordt opengebroken, of waarbij een boring van meer dan 50 lopende meter wordt uitgevoerd.
```

### flemish-gipod-decree-2014 p-5a0088b205c73ffa4369029c (cited by lk-45f735c6-af76-4a60-a176-79aa2fbbd574, lk-d1fb5818-d502-4872-a729-d0bbbb8e375d)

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

### flemish-gipod-decree-2014 p-1c8c431b2d38c28b946ed7bd (cited by lk-546f4fe4-b448-45c3-ada6-41668862b60f, lk-72c24059-7615-4b25-bf23-d6aafedfb9d7, lk-851009b9-9a36-4878-bf2f-1eefddcf8097)

```text
§ 5. De initiatiefnemer, of een natuurlijk persoon of rechtspersoon die de initiatiefnemer heeft aangewezen, dient alle aanvragen tot signalisatievergunning of jaarvergunning signalisatie, met uitzondering van de aanvragen voor signalisatie op autosnelwegen, bij de gemeente in via het e-loket van de gemeente of via het e-loket van het GIPOD als de gemeente zelf niet over een e-loket beschikt.
De Vlaamse Regering bepaalt de volgende elementen voor de aanvraag, vermeld in het eerste lid, die via het e-loket van de gemeente of via het e-loket van GIPOD gebeurt:
1° de minimale informatie die moet worden geregistreerd over de aanvraag en het antwoord in het GIPOD;
2° de manier waarop de informatie, vermeld in punt 1°, in het GIPOD moet worden geregistreerd;
3° de termijnen waarin de gegevens vanuit het e-loket naar het GIPOD moeten worden doorgestuurd.
```

### flemish-gipod-decree-2014 p-1dcd9118e5e22edf62c2ff7a (cited by lk-546f4fe4-b448-45c3-ada6-41668862b60f, lk-72c24059-7615-4b25-bf23-d6aafedfb9d7)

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

### flemish-gipod-decree-2014 p-6121509de0c8de09fc835661 (context by lk-546f4fe4-b448-45c3-ada6-41668862b60f, lk-72c24059-7615-4b25-bf23-d6aafedfb9d7)

```text
§ 2. Bij een werk wordt in het GIPOD minstens de informatie, vermeld in artikel 6, lid 1, van de Gigabitinfrastructuurverordening ingegeven van het werk en van de werfzone, rekening houdend met de informatie die op dat moment beschikbaar is. Die informatie wordt zo nauwkeurig mogelijk ingetekend op basis van het GRB.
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

### flemish-gipod-decree-2014 p-508e044db9705bea92bc08aa (cited by lk-92ef3d3d-ea53-4dc9-89df-c923224c7a00, lk-d1fb5818-d502-4872-a729-d0bbbb8e375d)

```text
§ 3. Voor elk grondwerk van categorie 1 waarbij de initiatiefnemer de intentie heeft om nutswerken in een gemeenschappelijke sleuf uit te voeren, en waarvoor binnen de zone in kwestie nog geen relevante sleufsynergie of sleufsynergieaanvraag bestaat, geeft de initiatiefnemer, of de natuurlijke persoon of rechtspersoon die de initiatiefnemer heeft aangewezen, een sleufsynergieaanvraag in het GIPOD in, uiterlijk twee maanden voor de geplande aanvang van het grondwerk.
Als het grondwerk wordt ingegeven als antwoord op een sleufsynergieaanvraag die voor een ander grondwerk is aangemaakt, is de initiatiefnemer vrijgesteld van de verplichting, vermeld in het eerste lid.
De ontvangers van de sleufsynergieaanvraag geven binnen vijftien dagen na de ontvangst van de aanvraag een antwoord op de sleufsynergieaanvraag, vermeld in het eerste lid. Als de ontvanger van die sleufsynergieaanvraag binnen de voormelde antwoordtermijn geen antwoord heeft verstrekt, geldt dat als een negatief antwoord van die ontvanger.
De ontvangers van de sleufsynergieaanvraag die een positief antwoord hebben verstrekt binnen vijftien dagen na de ontvangst van de aanvraag, koppelen binnen vijfenveertig dagen na de ontvangst van de aanvraag minstens één grondwerk aan de aanvraag.
Als de ontvangers van de sleufsynergieaanvraag die een positief antwoord hebben verstrekt binnen vijftien dagen na de ontvangst van de aanvraag, geen grondwerk koppelen binnen vijfenveertig kalenderdagen na de ontvangst van de aanvraag, geldt dat als een negatief antwoord.
```

### flemish-gipod-decree-2014 p-7d579b744db4614b87bbfe93 (cited by lk-92ef3d3d-ea53-4dc9-89df-c923224c7a00, lk-d1fb5818-d502-4872-a729-d0bbbb8e375d)

```text
§ 4. Voor elk grondwerk van categorie 1 waarbij de initiatiefnemer niet de intentie heeft om nutswerken in een gemeenschappelijke sleuf uit te voeren, geeft de initiatiefnemer, of de natuurlijke persoon of rechtspersoon die de initiatiefnemer heeft aangewezen, een projectaanvraag in het GIPOD in, uiterlijk twee maanden voor de geplande aanvang van het grondwerk.
Als uiterlijk zes maanden voor de geplande aanvang van de werkzaamheden een coördinatievergadering heeft plaatsgevonden, is de initiatiefnemer vrijgesteld van de verplichting, vermeld in het eerste lid. Die coördinatievergadering wordt georganiseerd door de initiatiefnemer met als doel werkzaamheden in de grondwerkzone op elkaar af te stemmen. De initiatiefnemer nodigt voor de coördinatievergadering ten minste de betrokken gemeente, de domeinbeheerders, de maatschappijen voor geregeld vervoer en de beheerders van kabels en leidingen uit als de samenwerkingszone van die partijen overlapt met de grondwerkzone.
De initiatiefnemer die de projectaanvraag, vermeld in het eerste lid, ingeeft in het GIPOD, bepaalt de termijn waarin de ontvangers van de projectaanvraag op de projectaanvraag moeten antwoorden.
Deze termijn bedraagt minstens twintig dagen na de ontvangst van de aanvraag. Als de ontvanger van de projectaanvraag binnen die antwoordtermijn geen antwoord heeft verstrekt, geldt dat als een negatief antwoord van die ontvanger.
De initiatiefnemer die de projectvraag, vermeld in het eerste lid, ingeeft in het GIPOD, bepaalt de termijn waarin de ontvangers van de projectaanvraag die een positief antwoord hebben verstrekt binnen de termijn, vermeld in het vierde lid, een grondwerk moeten koppelen. Deze termijn bedraagt minstens vijfenvijftig dagen vanaf ontvangst van de projectaanvraag.
Als de ontvangers van de projectaanvraag die een positief antwoord hebben verstrekt binnen de termijn, vermeld in het vierde lid, geen grondwerk koppelen binnen de termijn, vermeld in het vijfde lid, geldt dat als een negatief antwoord.
De Vlaamse Regering bepaalt vanaf wanneer projectvragen verplicht zijn.
```

### flemish-gipod-decree-2014 p-88e9e00094e7dfd85d4a4eb2 (cited by lk-92ef3d3d-ea53-4dc9-89df-c923224c7a00, lk-bd9ab673-f35a-4d9b-8c72-15862cc4ad9f, lk-d1fb5818-d502-4872-a729-d0bbbb8e375d)

```text
§5. Er is geen verplichting om in te gaan op de sleufsynergieaanvraag, vermeld in paragraaf 3, als de zone van de sleufsynergieaanvraag kritieke nationale of Vlaamse kritieke infrastructuur omvat. De Vlaamse Regering kan een lijst van Vlaamse kritieke infrastructuur opstellen.
```

### flemish-gipod-government-decree-2016 p-45121a5109f35855d9d13502 (context by lk-92ef3d3d-ea53-4dc9-89df-c923224c7a00)

```text
Elk dringend grondwerk wordt uiterlijk de eerste werkdag na de start van het dringend grondwerk in het GIPOD ingegeven ter uitvoering van artikel 9/2, § 2, van het GIPOD-decreet van 4 april 2014.
```

### flemish-gipod-decree-2014 p-8c6e08ff955c74c8fffb07a2 (cited by lk-bd9ab673-f35a-4d9b-8c72-15862cc4ad9f, lk-d1fb5818-d502-4872-a729-d0bbbb8e375d)

```text
§1. Voor elk werk dat groter is dan 50 m², geeft de initiatiefnemer, of de natuurlijke persoon of rechtspersoon die de initiatiefnemer heeft aangewezen, een projectaanvraag in het GIPOD in, uiterlijk zestig dagen voor de geplande start van het werk.
Als uiterlijk zes maanden voor de geplande start van de werkzaamheden een coördinatievergadering heeft plaatsgevonden, is de initiatiefnemer vrijgesteld van de verplichting, vermeld in het eerste lid. De coördinatievergadering wordt georganiseerd door de initiatiefnemer met als doel werkzaamheden in de grondwerkzone op elkaar af te stemmen. Als de samenwerkingszone van de volgende partijen overlapt met de grondwerkzone, nodigt de initiatiefnemer al de volgende partijen uit voor de coördinatievergadering:
1° de gemeente in kwestie;
2° de domeinbeheerders;
3° de maatschappijen voor geregeld vervoer;
4° de beheerders van kabels en leidingen.
De initiatiefnemer die de projectaanvraag, vermeld in het eerste lid, ingeeft in het GIPOD, bepaalt de termijn waarin de ontvangers van de projectaanvraag op de projectaanvraag moeten antwoorden. De termijn bedraagt minstens twintig dagen na de dag waarop de ontvangers van de projectaanvraag de projectaanvraag hebben ontvangen. Als de ontvanger van de projectaanvraag binnen die antwoordtermijn geen antwoord heeft verstrekt, geldt dat als een negatief antwoord van die ontvanger.
De initiatiefnemer die de projectvraag, vermeld in het eerste lid, ingeeft in het GIPOD, bepaalt de termijn waarin de ontvangers van de projectaanvraag die een positief antwoord hebben verstrekt binnen de termijn, vermeld in het derde lid, een grondwerk moeten koppelen. De termijn bedraagt minstens vijfenvijftig dagen na de dag waarop de ontvangers van de projectaanvraag de projectaanvraag hebben ontvangen.
Als de ontvangers van de projectaanvraag die een positief antwoord hebben verstrekt binnen de termijn, vermeld in het derde lid, geen grondwerk koppelen binnen de termijn, vermeld in het vierde lid, geldt dat als een negatief antwoord.
```

### flemish-gipod-decree-2014 p-13b9fe3b0d9c112a2507b9a2 (context by lk-bd9ab673-f35a-4d9b-8c72-15862cc4ad9f)

```text
§2. Er is geen verplichting om in te gaan op de projectaanvraag, vermeld in paragraaf 1, als de zone van de synergieaanvraag kritieke nationale of Vlaamse infrastructuur omvat. De Vlaamse Regering kan een lijst van Vlaamse kritieke infrastructuur opstellen.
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

