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
  "seconds": 13.3,
  "detail": "run by the remote factory executor at 56a5c23ed92ccc2aa02ac7e5b3a6c6eea587f048"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.5,
  "detail": "run by the remote factory executor at 56a5c23ed92ccc2aa02ac7e5b3a6c6eea587f048"
 }
]
```

## lk-37ec7331-aac5-499d-ab99-462f926bdc99

- inputSha256: `8b96822fc29e8f5c6ec9a30501f6e083556c0faa7ec4062a9b36ccb21d6f2cb4`
- dependencyDigests: `{}`
- passages: flemish-gipod-decree-2014/p-fa0ae0fafc468d2499bd6c48 (context), flemish-gipod-decree-2014/p-06f83c8ee913496b1538646d (cited), flemish-gipod-decree-2014/p-a2b0b16fbbbc1179e8356b10 (cited), flemish-gipod-decree-2014/p-29a04919abea69b89f1778e9 (context), flemish-gipod-government-decree-2016/p-ce8f9b9236a6225b330dcae6 (context), flemish-gipod-government-decree-2016/p-f7ea911ef6c876803c389bd2 (cited), flemish-gipod-government-decree-2016/p-5ba41ae5ca58bcb867915458 (context), flemish-gipod-government-decree-2016/p-220effd103562ed007ae41cc (context), flemish-gipod-government-decree-2016/p-9ecd975e8673189c934d48e0 (cited), flemish-gipod-government-decree-2016/p-7d887c9cd3ff24e849571945 (context), flemish-gipod-government-decree-2016/p-ffbc8ce116323716dfd7c969 (context), flemish-gipod-government-decree-2016/p-9124e3d03ffe1aaa5b927841 (cited), flemish-gipod-government-decree-2016/p-f45ac8d16b95d36e5603d47f (context), flemish-gipod-government-decree-2016/p-911b23bc18cecff24535c2fb (context), flemish-gipod-government-decree-2016/p-cb7df2ba234f5c50c9c3969c (cited), flemish-gipod-government-decree-2016/p-7508b6b71c7fb2c750d6f1c8 (context), flemish-gipod-government-decree-2016/p-0b319cc7cf0416d53eb20f55 (context), flemish-gipod-government-decree-2016/p-f4485e513dc3cafe28391e6d (cited), flemish-gipod-government-decree-2016/p-45121a5109f35855d9d13502 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-37ec7331-aac5-499d-ab99-462f926bdc99","kind":"financial","title":"GIPOD decree of 4 April 2014, art. 16, §§ 1-2 (version from 10 May 2021), with implementing decree of 9 December 2016, art. 5 (in force 1 January 2017): an administrative fine of EUR 100 to 10,000 may be imposed on a natural or legal person who breaches the obligations of GIPOD decree arts. 8 to 13 six times, if cumulatively it committed five breaches and then received a written reminder, committed the sixth breach within one year of the first and was given the opportunity to be heard, with or without counsel; the fine can only be imposed within one year of the day of the sixth breach and the decision is notified by registered letter or letter against receipt stating the amount, how and within what period to pay and how and within what period to appeal; missed GIPOD entry periods cannot lead to this fine where the required permits allow an earlier start (implementing arts. 3/1, 3/4 and 3/6); on each established breach designated agency staff send a registered notice of default with a period to comply insofar as still possible; the amount takes account of the seriousness of the breach, mitigating circumstances, the hindrance for road users, the size of the occupied zone and its duration; the fine is paid within thirty days after the decision becomes final (without appeal from the posting of the registered letter or the date of the letter against receipt; after a confirming appeal decision from its receipt)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-gipod-decree-2014","passageId":"p-06f83c8ee913496b1538646d","versionId":"1423526","versionStart":"2021-05-10","quote":"Een administratieve geldboete van 100 tot 10.000 euro kan worden opgelegd aan iedere natuurlijke persoon of rechtspersoon die zes keer een inbreuk pleegt op de verplichtingen, vermeld in artikel 8 tot en met 13, als aan de volgende cumulatieve voorwaarden is voldaan:"},{"id":"e2","sourceId":"flemish-gipod-decree-2014","passageId":"p-06f83c8ee913496b1538646d","versionId":"1423526","versionStart":"2021-05-10","quote":"2° de betrokken persoon pleegt een zesde inbreuk binnen een termijn van één jaar na de eerste inbreuk;"},{"id":"e3","sourceId":"flemish-gipod-decree-2014","passageId":"p-a2b0b16fbbbc1179e8356b10","versionId":"1423526","versionStart":"2021-05-10","quote":"De administratieve geldboete kan alleen worden opgelegd binnen een termijn van één jaar na de dag van de zesde inbreuk."},{"id":"e4","sourceId":"flemish-gipod-decree-2014","passageId":"p-a2b0b16fbbbc1179e8356b10","versionId":"1423526","versionStart":"2021-05-10","quote":"De betrokken natuurlijke persoon of rechtspersoon wordt van de beslissing tot het opleggen van de administratieve geldboete op de hoogte gebracht met een ter post aangetekende brief of met een brief tegen ontvangstbewijs."},{"id":"e5","sourceId":"flemish-gipod-government-decree-2016","passageId":"p-f7ea911ef6c876803c389bd2","versionId":"1305666","versionStart":"2017-01-01","quote":"stelt het de betrokkene met een aangetekende brief in gebreke door vermelding van de feiten en de inbreuken, en maant het hem aan om, voor zover dat nog mogelijk is, binnen een door het agentschap te bepalen termijn die loopt vanaf de datum van de afgifte op de post van de aangetekende brief, zijn verplichtingen alsnog na te komen."},{"id":"e6","sourceId":"flemish-gipod-government-decree-2016","passageId":"p-f7ea911ef6c876803c389bd2","versionId":"1305666","versionStart":"2017-01-01","quote":"1° de ernst van de hinder voor de weggebruikers;\n2° de grootte van de zone die is ingenomen;\n3° de periode van de inname van de openbare weg."},{"id":"e7","sourceId":"flemish-gipod-government-decree-2016","passageId":"p-f7ea911ef6c876803c389bd2","versionId":"1305666","versionStart":"2017-01-01","quote":"De administratieve geldboete moet worden betaald binnen dertig dagen nadat de beslissing definitief is geworden."},{"id":"e8","sourceId":"flemish-gipod-government-decree-2016","passageId":"p-9ecd975e8673189c934d48e0","versionId":"1367567","versionStart":"2019-03-24","quote":"Dit besluit treedt in werking op 1 januari 2017 met uitzondering van artikel 1, 2 en 4, die in werking treden op 1 juni 2021."},{"id":"e9","sourceId":"flemish-gipod-decree-2014","passageId":"p-06f83c8ee913496b1538646d","versionId":"1423526","versionStart":"2021-05-10","quote":"1° de betrokken persoon heeft vijf inbreuken gepleegd op de verplichtingen, vermeld in artikel 8 tot en met 13, en heeft vervolgens een schriftelijke aanmaning ontvangen om die verplichtingen na te leven;"},{"id":"e10","sourceId":"flemish-gipod-decree-2014","passageId":"p-06f83c8ee913496b1538646d","versionId":"1423526","versionStart":"2021-05-10","quote":"3° de betrokken persoon heeft, al dan niet bijgestaan door een raadsman, de kans gekregen om gehoord te worden."},{"id":"e11","sourceId":"flemish-gipod-decree-2014","passageId":"p-06f83c8ee913496b1538646d","versionId":"1423526","versionStart":"2021-05-10","quote":"Bij het bepalen van het bedrag van de administratieve geldboete wordt rekening gehouden met de ernst van de inbreuk en, in voorkomend geval, met verzachtende omstandigheden."},{"id":"e12","sourceId":"flemish-gipod-government-decree-2016","passageId":"p-9124e3d03ffe1aaa5b927841","versionId":"1457852","versionStart":"2022-11-13","quote":"Als de vereiste vergunningen sneller starten toelaten dan kan het niet respecteren van de termijnen, vermeld in het eerste lid, 1° tot en met 4°, geen aanleiding geven tot een administratieve boete, vermeld in artikel 16, § 1, eerste lid van het voormelde decreet."},{"id":"e13","sourceId":"flemish-gipod-government-decree-2016","passageId":"p-cb7df2ba234f5c50c9c3969c","versionId":"1457855","versionStart":"2022-11-13","quote":"Als de vereiste vergunningen sneller starten toelaten dan kan het niet respecteren van de termijn, vermeld in het eerste lid, geen aanleiding geven tot een administratieve boete, vermeld in artikel 16, § 1, eerste lid van het voormelde decreet."},{"id":"e14","sourceId":"flemish-gipod-government-decree-2016","passageId":"p-f4485e513dc3cafe28391e6d","versionId":"1457857","versionStart":"2022-11-13","quote":"Als de vereiste vergunningen sneller starten toelaten dan kan het niet respecteren van de termijn, vermeld in het eerste lid, geen aanleiding geven tot een administratieve boete, vermeld in artikel 16, § 1, eerste lid van het voormelde decreet."},{"id":"e15","sourceId":"flemish-gipod-decree-2014","passageId":"p-a2b0b16fbbbc1179e8356b10","versionId":"1423526","versionStart":"2021-05-10","quote":"De kennisgeving van de beslissing vermeldt het bedrag, de wijze waarop en de termijn waarbinnen de boete moet worden betaald alsook de wijze waarop en de termijn waarbinnen beroep tegen de beslissing ingesteld kan worden."},{"id":"e16","sourceId":"flemish-gipod-government-decree-2016","passageId":"p-f7ea911ef6c876803c389bd2","versionId":"1305666","versionStart":"2017-01-01","quote":"Als de betrokkene niet in beroep gaat, is dat binnen de termijn van dertig dagen vanaf de datum van de afgifte op de post van de aangetekende brief of vanaf de datum van de brief tegen ontvangstbewijs, vermeld in artikel 16, § 2, derde lid. In geval van een bevestigende beslissing door de beroepsinstantie moet de betrokkene de administratieve geldboete betalen binnen dertig dagen na ontvangst van de beslissing van de beroepsinstantie."},{"id":"e17","sourceId":"flemish-gipod-government-decree-2016","passageId":"p-f7ea911ef6c876803c389bd2","versionId":"1305666","versionStart":"2017-01-01","quote":"Als het bevoegde personeelslid van het agentschap, vermeld in het eerste lid, een inbreuk vaststelt op de verplichtingen, vermeld in artikel 8 tot en met 13 van het GIPOD-decreet van 4 april 2014, stelt het de betrokkene met een aangetekende brief in gebreke"}],"actor":{"text":"Any natural or legal person bound by GIPOD decree arts. 8 to 13, such as an initiator of earthworks or works.","evidenceIds":["e1"]},"action":{"text":"May receive an administrative fine of EUR 100 to 10,000 after six breaches of the obligations of arts. 8 to 13 that meet the cumulative conditions.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Cumulative: five breaches of the obligations of arts. 8 to 13 followed by a written reminder to comply; a sixth breach within one year of the first; and the person was given the opportunity to be heard ('de kans gekregen om gehoord te worden'), with or without counsel.","evidenceIds":["e1","e9","e2","e10"]},{"text":"Implementing art. 5: when designated agency staff establish a breach of arts. 8 to 13, they put the person on notice by registered letter stating the facts and breaches and order it to comply, insofar as still possible, within a period set by the agency running from the posting of the letter.","evidenceIds":["e17","e5"]}],"exceptions":[{"text":"Implementing arts. 3/1, last paragraph (earthworks), 3/4, second paragraph (works) and 3/6, second paragraph (events): where the required permits allow a faster start, not respecting the GIPOD entry periods cannot give rise to the administrative fine of art. 16, § 1, first paragraph.","evidenceIds":["e12","e13","e14"]}],"timing":[{"text":"The fine can only be imposed within one year after the day of the sixth breach.","evidenceIds":["e3"]},{"text":"The decision is notified by registered letter or letter against receipt; the notice states the amount, how and within what period the fine must be paid, and how and within what period an appeal can be lodged.","evidenceIds":["e4","e15"]},{"text":"Payment within thirty days after the decision becomes final: without appeal, within thirty days from the posting of the registered letter or from the date of the letter against receipt; after a confirming decision of the appeal body, within thirty days after its receipt.","evidenceIds":["e7","e16"]},{"text":"Implementing art. 5 in force since 1 January 2017 (implementing art. 9).","evidenceIds":["e8"]}],"quantities":[{"text":"EUR 100 to 10,000; under the decree the amount takes account of the seriousness of the breach and any mitigating circumstances, and under the implementing decree of the hindrance severity, zone size and duration.","evidenceIds":["e1","e11","e6"]}],"limitations":["Archived Codex Vlaanderen open-data consolidation of the GIPOD decree of 4 April 2014 (SHA-256 fd37a1c0…). Art. 16 version 1423526 (from 10 May 2021) is the latest version of that article in the archived text, which already contains versions from 23 July 2026 of other articles; no later or future version of art. 16 is listed. Amendments after the archive date were not checked.","Archived Codex Vlaanderen open-data consolidation of the GIPOD implementing decree of 9 December 2016 (SHA-256 4c24587d…). Art. 5 version 1305666 (from 1 January 2017) is the only version of that article in the archive; arts. 3/1, 3/4 and 3/6 are in their versions from 13 November 2022. Amendments after the archive date were not checked.","Not covered: art. 16, § 2, first paragraph (the government designates who establishes breaches, imposes the fine and sends reminders; the findings hold until proof to the contrary) and § 3 (collection, writ of execution, five-year limitation of the claim). Art. 16/8 applies art. 16, § 2, except its second paragraph, to another fine of the decree, which this record does not cover. The Flemish enforcement framework of 2023-2026 was not checked for changes to GIPOD sanctions.","The record still joins the decree's fine rule, the implementing decree's notice of default for each established breach (other actor and trigger) and the payment term (other actor and trigger); read them as separate rules. Separate successor records for the notice of default and the payment term are still to be made.","Flie does not connect to GIPOD; a site record could remind the office of these GIPOD and permit deadlines as the company's own planning aid, never as confirmation that the entry or permit exists.","LR5 improvement 2026-12-23: the third condition now states the opportunity to be heard rather than a hearing; added the content of the notice of the decision, both start points of the thirty-day payment period, the no-fine rules of implementing arts. 3/1, 3/4 and 3/6 as an exception, and the archived version facts. Quotations re-checked against the archived texts.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-3b5cec43-c050-4ad6-8a2c-227ff9b0941c

- inputSha256: `e6a5d5b4304e03917695f2e2a06b6cce7a35a7e64697f8440d8492218a2a8745`
- dependencyDigests: `{}`
- passages: vcro-codex/p-746cd607c17cbc81827eb641 (context), vcro-codex/p-11d49a63d4fdb15149236381 (cited), vcro-codex/p-60d43bc6973bd5f55f1a3a30 (context), flemish-permit-decree-2014/p-43343d23affdb9b797fbb430 (context), flemish-permit-decree-2014/p-466b5661d4f240a22e99577d (cited), flemish-permit-decree-2014/p-4e624530517ca42e65285ee2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3b5cec43-c050-4ad6-8a2c-227ff9b0941c","kind":"reference","title":"Flemish Spatial Planning Code (VCRO) art. 4.2.2, § 2 (version from 1 March 2026): an acknowledgement of a notification (meldingsakte) counts as an environmental permit for urban-development acts for the application of rules in other policy fields than spatial planning, and is equated with a prior authorisation to build for art. 4 of the Architect Act of 20 February 1939, unless the acknowledgement concerns only acts that are not built","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"vcro-codex","passageId":"p-11d49a63d4fdb15149236381","versionId":"1510517","versionStart":"2026-03-01","quote":"§ 2. Een meldingsakte wordt als een omgevingsvergunning voor stedenbouwkundige handelingen beschouwd voor de toepassing van regelgeving binnen andere beleidsvelden dan de ruimtelijke ordening. Een meldingsakte wordt ook gelijkgesteld met een voorafgaande toelating om te bouwen wat betreft de toepassing van artikel 4 van de wet van 20 februari 1939 op de bescherming van de titel en van het beroep van architect, tenzij de meldingsakte alleen betrekking heeft op handelingen die niet gebouwd worden."},{"id":"e2","sourceId":"flemish-permit-decree-2014","passageId":"p-466b5661d4f240a22e99577d","versionId":"1254837","versionStart":"2017-02-23","quote":"§ 2. Een melding wordt als een omgevingsvergunning voor stedenbouwkundige handelingen beschouwd voor de toepassing van regelgeving binnen andere beleidsvelden dan de ruimtelijke ordening."}],"actor":{"text":"Person whose notification of urban-development acts has been acknowledged (meldingsakte), and the authorities applying rules of other policy fields or the Architect Act.","evidenceIds":["e1"]},"action":{"text":"The acknowledgement (meldingsakte) counts as an environmental permit for urban-development acts for rules in other policy fields than spatial planning, and as a prior authorisation to build for art. 4 of the Architect Act of 20 February 1939.","evidenceIds":["e1"]},"conditions":[{"text":"The effect attaches to the acknowledgement (meldingsakte), not to the filing of the notification.","evidenceIds":["e1"]}],"exceptions":[{"text":"The equivalence with a prior authorisation to build does not apply where the acknowledgement concerns only acts that are not built.","evidenceIds":["e1"]}],"timing":[{"text":"Historical context: in the wording of art. 297 of the Environmental Permit Decree (text from 23 February 2017) the same effects attached to the notification (melding) itself; the versions between 2017 and 1 March 2026 were not compared.","evidenceIds":["e2"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Flemish Spatial Planning Code (vcro-codex, SHA-256 ef1c1d24…); art. 4.2.2 is shown in its version from 1 March 2026 (Codex version 1510517, no end date), the only version of that article in the archive. The amending provision behind that version was not identified in the archived texts. Whether it is still the version in force on 23 December 2026 was not verified.","Read with art. 4 of the Architect Act (architect duty for works for which a prior authorisation to build is imposed), this equivalence can bring notified works that are built under that duty; that consequence and the rules exempting works from an architect's cooperation were not researched here.","When a notification counts as acknowledged (including a deemed acknowledgement) is set by arts. 111 and 112 of the Environmental Permit Decree (lk-d00297ce-8b00-49bd-b636-0989a40a2161).","LR5 improvement 2026-12-23: split from the compound record lk-b6ffdd19-469d-4501-bd5e-ad3b4c505c15, which a GPT-6.2 initial review (gpt62-lr7c-20261220-1724-6f9c) and a blind Opus initial review (claude-w25-rev-b) found joined the Government's power under § 1 with the legal effect of § 2 and mixed the 2017 amending text with the version from 1 March 2026; this record states § 2 (the legal effect of an acknowledgement) on the consolidated VCRO text, with the 2017 wording of art. 297 of the Environmental Permit Decree only as historical context. The original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-b6ffdd19-469d-4501-bd5e-ad3b4c505c15","evidenceIds":["e1"],"note":"Atomic successor: VCRO art. 4.2.2, § 2 (version from 1 March 2026)."}]}
```

## lk-45f735c6-af76-4a60-a176-79aa2fbbd574

- inputSha256: `a1e659dfc43b6b60cc2bcb7eb429758da611897abff75175627870ecfe80e3e1`
- dependencyDigests: `{}`
- passages: flemish-gipod-government-decree-2016/p-ffbc8ce116323716dfd7c969 (cited), flemish-gipod-government-decree-2016/p-9124e3d03ffe1aaa5b927841 (cited), flemish-gipod-government-decree-2016/p-f45ac8d16b95d36e5603d47f (context), flemish-gipod-decree-2014/p-637e88b80fe6509ef83608e6 (context), flemish-gipod-decree-2014/p-6bdefe5c205b6cb1332d6ee7 (cited), flemish-gipod-decree-2014/p-5a0088b205c73ffa4369029c (context), flemish-gipod-decree-2014/p-c07249f3d02846aeb6bb196c (context), flemish-gipod-decree-2014/p-775847e36d4e8cef08f5f9f0 (cited), flemish-gipod-decree-2014/p-53d6113cb56f9f3b074c4b48 (context), flemish-gipod-government-decree-2016/p-7d887c9cd3ff24e849571945 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-45f735c6-af76-4a60-a176-79aa2fbbd574","kind":"deadline","title":"GIPOD implementing decree of 9 December 2016, art. 3/1 (version from 13 November 2022): earthworks occupying the public road are entered in GIPOD before the start: category 1 (over 50 m², over 100 m or boring over 50 m) at least two months before, or six months if it may cause utility relocation works; category 2 (over 3 m², over 10 running metres or boring over 10 m) at least four weeks before; category 3 (neither category 1 nor 2, and at most 3 m², at most 10 running metres or a boring of at most 10 m) at the latest the working day before; the category 2 period does not apply to individual utility customer connections that must start faster, local or sector rules remain, and missing these periods cannot lead to a fine where the required permits allow an earlier start; the earthworks on the limitative exemption list of implementing art. 3 are not entered at all","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-gipod-government-decree-2016","passageId":"p-9124e3d03ffe1aaa5b927841","versionId":"1457852","versionStart":"2022-11-13","quote":"1° een grondwerk van categorie 1 dat geen aanleiding kan geven tot een verplaatsingswerk: uiterlijk twee maanden voor de start van de grondwerken;\n2° een grondwerk van categorie 1 dat aanleiding kan geven tot een verplaatsingswerk: uiterlijk zes maanden voor de start van de grondwerken;\n3° een grondwerk van categorie 2: uiterlijk vier weken voor de start van de grondwerken;\n4° een grondwerk van categorie 3: uiterlijk de werkdag voor de start van de grondwerken."},{"id":"e2","sourceId":"flemish-gipod-government-decree-2016","passageId":"p-9124e3d03ffe1aaa5b927841","versionId":"1457852","versionStart":"2022-11-13","quote":"a) een oppervlak, al dan niet een sleuf, dat groter is dan 3 m2, wordt opengebroken;\nb) meer dan tien lopende meter wordt opengebroken;\nc) een boring van meer dan tien lopende meter wordt uitgevoerd;"},{"id":"e3","sourceId":"flemish-gipod-government-decree-2016","passageId":"p-9124e3d03ffe1aaa5b927841","versionId":"1457852","versionStart":"2022-11-13","quote":"De termijn, vermeld in het eerste lid, 3°, is niet van toepassing als de werken betrekking hebben op individuele klantaansluitingen van nutsvoorzieningen die sneller moeten starten."},{"id":"e4","sourceId":"flemish-gipod-government-decree-2016","passageId":"p-9124e3d03ffe1aaa5b927841","versionId":"1457852","versionStart":"2022-11-13","quote":"De termijnen, vermeld in het eerste lid, 1° tot en met 4°, doen geen afbreuk aan de bepalingen uit de toepasselijke lokale of sectorreglementering."},{"id":"e5","sourceId":"flemish-gipod-government-decree-2016","passageId":"p-9124e3d03ffe1aaa5b927841","versionId":"1457852","versionStart":"2022-11-13","quote":"Als de vereiste vergunningen sneller starten toelaten dan kan het niet respecteren van de termijnen, vermeld in het eerste lid, 1° tot en met 4°, geen aanleiding geven tot een administratieve boete"},{"id":"e6","sourceId":"flemish-gipod-decree-2014","passageId":"p-6bdefe5c205b6cb1332d6ee7","versionId":"1546594","versionStart":"2026-07-23","quote":"een grondwerk waarbij een oppervlak van meer dan 50 m2, of een lengte van meer dan 100 lopende meter wordt opengebroken, of waarbij een boring van meer dan 50 lopende meter wordt uitgevoerd."},{"id":"e7","sourceId":"flemish-gipod-decree-2014","passageId":"p-775847e36d4e8cef08f5f9f0","versionId":"1546591","versionStart":"2026-07-23","quote":"Elk grondwerk wordt in het GIPOD ingegeven door de initiatiefnemer of door een natuurlijk persoon of rechtspersoon die de initiatiefnemer heeft aangewezen."},{"id":"e8","sourceId":"flemish-gipod-government-decree-2016","passageId":"p-ffbc8ce116323716dfd7c969","versionId":"1457851","versionStart":"2022-11-13","quote":"Ter uitvoering van artikel 8, § 1, tweede lid, van het GIPOD-decreet van 4 april 2014 wordt de volgende limitatieve lijst van uitzonderingen op de verplichting tot registratie in het GIPOD vastgesteld met behoud van de toepassing van artikel 8, § 4, vijfde lid, van het voormelde decreet:"},{"id":"e9","sourceId":"flemish-gipod-government-decree-2016","passageId":"p-ffbc8ce116323716dfd7c969","versionId":"1457851","versionStart":"2022-11-13","quote":"1° boringen in het kader van geotechnisch, infiltratie- of milieuhygiënisch onderzoek ter voorbereiding van een project;\n2° peilfilters in het kader van geotechnisch, infiltratie- of milieuhygiënisch onderzoek ter voorbereiding van een project;\n3° diepsonderingen in het kader van geotechnisch onderzoek ter voorbereiding van een project;\n4° verkenningssleuven om de ligging van nutsleidingen exact te bepalen ter voorbereiding van een project;\n5° sleuven voor de opmaak van een sloopopvolgingsplan;\n6° herbestrating na een eerder uitgevoerd en geregistreerd grondwerk;\n7° plaatsing van straatmeubilair."},{"id":"e10","sourceId":"flemish-gipod-government-decree-2016","passageId":"p-ffbc8ce116323716dfd7c969","versionId":"1457851","versionStart":"2022-11-13","quote":"De uitzonderingen, vermeld in het eerste lid, 4° en 5°, gelden alleen voor grondwerken als die geen hinder als vermeld in artikel 9/1, § 1, eerste lid, 1°, van het GIPOD-decreet van 4 april 2014, veroorzaken en er geen signalisatievergunning als vermeld in artikel 3, 8° /3, van het voormelde decreet, vereist is."},{"id":"e11","sourceId":"flemish-gipod-government-decree-2016","passageId":"p-9124e3d03ffe1aaa5b927841","versionId":"1457852","versionStart":"2022-11-13","quote":"3° grondwerk van categorie 3: een grondwerk dat geen grondwerk van categorie 1 of 2 is en dat voldoet aan een van de volgende voorwaarden:\na) een oppervlak, al dan niet een sleuf, dat kleiner is dan of dat gelijk is aan 3 m2, wordt opengebroken;\nb) tien lopende meter of minder dan tien lopende meter wordt opengebroken;\nc) een boring van tien lopende meter of minder dan tien lopende meter wordt uitgevoerd."},{"id":"e12","sourceId":"flemish-gipod-government-decree-2016","passageId":"p-9124e3d03ffe1aaa5b927841","versionId":"1457852","versionStart":"2022-11-13","quote":"2° grondwerk van categorie 2: een grondwerk dat geen grondwerk van categorie 1 is en dat voldoet aan een van de volgende voorwaarden:"}],"actor":{"text":"Initiator of earthworks on the public road, or its designee (GIPOD decree art. 8, § 1).","evidenceIds":["e1","e7"]},"action":{"text":"Enter each earthwork in GIPOD within the category deadline before work starts.","evidenceIds":["e1"]},"conditions":[{"text":"Category 1 as defined in GIPOD decree art. 11, § 1 (more than 50 m², more than 100 running metres or a boring of more than 50 m); category 2: not category 1 and more than 3 m², more than 10 running metres or a boring of more than 10 m; category 3: neither category 1 nor 2 and at most 3 m², at most 10 running metres or a boring of at most 10 m.","evidenceIds":["e6","e12","e2","e11"]}],"exceptions":[{"text":"No GIPOD entry at all (implementing art. 3, limitative list under decree art. 8, § 1, second paragraph, without prejudice to art. 8, § 4, fifth paragraph): borings, piezometers and cone penetration tests for geotechnical, infiltration or environmental research preparing a project; survey trenches to locate utility lines exactly preparing a project and trenches for a demolition follow-up plan, these two only if they cause no hindrance as meant in decree art. 9/1, § 1, first paragraph, 1° and need no signalisation permit; re-paving after an earthwork carried out and registered earlier; placing street furniture.","evidenceIds":["e8","e9","e10"]},{"text":"Category 2 period not applicable to individual utility customer connections that must start faster.","evidenceIds":["e3"]},{"text":"Local or sector regulations remain applicable.","evidenceIds":["e4"]},{"text":"No fine for missed periods where the required permits allow an earlier start; the entry itself remains required.","evidenceIds":["e5"]}],"timing":[{"text":"Two months / six months / four weeks / the working day before the start.","evidenceIds":["e1"]}],"quantities":[{"text":"3 m², 10 m, 10 m boring; 50 m², 100 m, 50 m boring.","evidenceIds":["e2","e6"]}],"limitations":["Archived Codex Vlaanderen open-data consolidation of the GIPOD implementing decree of 9 December 2016 (SHA-256 4c24587d…). Arts. 3 and 3/1 are in their only archived versions (from 13 November 2022); the archive already holds the version of art. 1 from 15 February 2026. Amendments after the archive date were not checked.","Category 1 is read with GIPOD decree art. 11, § 1 in its version from 23 July 2026; the wording that applied before that date was not checked.","Urgent earthworks (dringend grondwerk, an unplanned opening) are not 'grondwerk' as defined in decree art. 3 and follow implementing art. 3/7 (entry at the latest the first working day after the start), not this record.","A contractor executing earthworks for a utility or a municipality may be the initiator's designee; who enters the data is a contractual question.","Flie does not connect to GIPOD; a site record could remind the office of these GIPOD and permit deadlines as the company's own planning aid, never as confirmation that the entry or permit exists.","LR5 improvement 2026-12-23: added the limitative exemption list of implementing art. 3 (with the no-hindrance and no-signalisation-permit condition for items 4° and 5°) as an exception, the category 2 and 3 definitions in full, the point that the no-fine rule leaves the entry duty in place, and the version facts.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-5c91b920-3b2f-4e8e-89d9-40d31676e733

- inputSha256: `e45666dd5211285064004f128fbd8b933b8637ae4f8a9cf60d23eed961950e7e`
- dependencyDigests: `{}`
- passages: flemish-gipod-decree-2014/p-0d424b20f8ea420e5675c2cf (context), flemish-gipod-decree-2014/p-2a9564610d4a8904a9140f25 (cited), flemish-gipod-decree-2014/p-39e4dd71f316a1404c0b9fe1 (context), flemish-gipod-government-decree-2016/p-79e408298b51b6f511c1ecc7 (context), flemish-gipod-government-decree-2016/p-d21383a276a182f1536792c4 (cited), flemish-gipod-government-decree-2016/p-83dd6c56ad4adf702ec6bb70 (cited), flemish-gipod-government-decree-2016/p-e98c04c1c63addbd576945fe (context), flemish-gipod-government-decree-2016/p-3524607125b380017c78be96 (context), flemish-gipod-government-decree-2016/p-220effd103562ed007ae41cc (cited), flemish-gipod-government-decree-2016/p-9ecd975e8673189c934d48e0 (cited), flemish-gipod-government-decree-2016/p-7d887c9cd3ff24e849571945 (context), flemish-gipod-decree-2014/p-db8fec3208386eec5d2b4907 (context), flemish-gipod-decree-2014/p-03e012237f82195197df33f0 (cited), flemish-gipod-decree-2014/p-8ea53b399b54bdf998f1431d (context)

```json
{"schemaVersion":"1.1.0","id":"lk-5c91b920-3b2f-4e8e-89d9-40d31676e733","kind":"deadline","title":"GIPOD decree of 4 April 2014, art. 12 (version from 1 January 2022), with implementing decree of 9 December 2016, art. 4 (version from 13 November 2022), both in force since 1 June 2021: every detour set up for an earthwork, work or event is entered in GIPOD by the municipality or its designee, with the initial proposal at least three weeks before the detour starts (or immediately once the causing occupation becomes known later), stating at least the route, direction, period, description and the road users who must follow it","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-gipod-decree-2014","passageId":"p-2a9564610d4a8904a9140f25","versionId":"1440063","versionStart":"2022-01-01","quote":"Als een omleiding wordt ingesteld voor een grondwerk, een werk of een evenement, wordt die in het GIPOD ingegeven."},{"id":"e2","sourceId":"flemish-gipod-government-decree-2016","passageId":"p-d21383a276a182f1536792c4","versionId":"1457860","versionStart":"2022-11-13","quote":"Elke omleiding als vermeld in artikel 12 van het GIPOD-decreet van 4 april 2014 wordt ofwel door de gemeente, ofwel door de natuurlijke persoon of rechtspersoon die de gemeente heeft aangewezen, ingegeven in het GIPOD. Het initiële voorstel van omleiding wordt uiterlijk drie weken vóór de geplande aanvang van de omleiding ingegeven."},{"id":"e3","sourceId":"flemish-gipod-government-decree-2016","passageId":"p-d21383a276a182f1536792c4","versionId":"1457860","versionStart":"2022-11-13","quote":"In dat geval moet de omleiding onmiddellijk bij kennisneming van de veroorzakende geplande werkopdracht of andere inname worden ingegeven in het GIPOD."},{"id":"e4","sourceId":"flemish-gipod-government-decree-2016","passageId":"p-83dd6c56ad4adf702ec6bb70","versionId":"1457860","versionStart":"2022-11-13","quote":"1° het traject;\n2° de richting;\n3° de periode;\n4° een beschrijving;\n5° de weggebruikers die de omleiding moeten volgen."},{"id":"e5","sourceId":"flemish-gipod-government-decree-2016","passageId":"p-220effd103562ed007ae41cc","versionId":"1367566","versionStart":"2019-03-24","quote":"Artikel 8, § 1, tweede en derde lid, artikel 8, § 2, 3°, artikel 9 en artikel 12 van het GIPOD-decreet van 4 april 2014 treden in werking op 1 juni 2021."},{"id":"e6","sourceId":"flemish-gipod-government-decree-2016","passageId":"p-9ecd975e8673189c934d48e0","versionId":"1367567","versionStart":"2019-03-24","quote":"Dit besluit treedt in werking op 1 januari 2017 met uitzondering van artikel 1, 2 en 4, die in werking treden op 1 juni 2021."},{"id":"e7","sourceId":"flemish-gipod-decree-2014","passageId":"p-03e012237f82195197df33f0","versionId":"1243464","versionStart":"2016-07-01","quote":"Artikel 8, § 1, tweede en derde lid, artikel 8, § 2, 3°, en artikel 9 en 12, treden in werking op een door de Vlaamse Regering vast te stellen datum en ten vroegste op de datum, vermeld in het eerste lid."},{"id":"e8","sourceId":"flemish-gipod-government-decree-2016","passageId":"p-d21383a276a182f1536792c4","versionId":"1457860","versionStart":"2022-11-13","quote":"De termijn, vermeld in het eerste lid, is niet van toepassing als het grondwerk, het werk of het evenement die de omleiding veroorzaakt, niet bekend is binnen die termijn."}],"actor":{"text":"Municipality or the person it designates (possibly the contractor).","evidenceIds":["e2"]},"action":{"text":"Enter the detour in GIPOD with the minimum information.","evidenceIds":["e1","e2","e4"]},"exceptions":[{"text":"The three-week period does not apply if the earthwork, work or event causing the detour is not known within that period; the detour must then be entered immediately on becoming aware of the causing occupation.","evidenceIds":["e8","e3"]}],"timing":[{"text":"Initial proposal at least three weeks before the detour starts.","evidenceIds":["e2"]},{"text":"Art. 12 and implementing art. 4 in force since 1 June 2021 (decree art. 17, second paragraph; implementing arts. 8 and 9).","evidenceIds":["e7","e5","e6"]}],"limitations":["Archived Codex Vlaanderen open-data consolidations of the GIPOD decree of 4 April 2014 (SHA-256 fd37a1c0…) and of the implementing decree of 9 December 2016 (SHA-256 4c24587d…). Art. 12 is in its version from 1 January 2022 and implementing art. 4 in its version from 13 November 2022, the latest versions in archives that already contain versions from 23 July 2026 (decree) and 15 February 2026 (implementing decree) of other articles. The wording that applied from 1 June 2021 until those dates is not archived and stays unknown. Amendments after the archive dates were not checked.","Later changes to an entered detour fall under decree art. 13 (update within three working days of becoming aware), stated in lk-e2d3f586-9f82-42cc-b9fc-51af705c78ac.","A contractor only has this duty if the municipality designates it.","Flie does not connect to GIPOD; a site record could remind the office of these GIPOD and permit deadlines as the company's own planning aid, never as confirmation that the entry or permit exists.","LR5 improvement 2026-12-23: added the entry-into-force chain (decree art. 17, second paragraph; implementing arts. 8 and 9: 1 June 2021), the archived version facts, the first sentence of the late-knowledge exception and the pointer to the art. 13 update duty.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-90cdd325-093e-4b7a-8cfa-1b8933cbe28c

- inputSha256: `d15ed66d63c9bf7ea6e93cdf5323278487a9d8334ef2aec0812860506b1414b1`
- dependencyDigests: `{}`
- passages: flemish-permit-decree-2014/p-68dc43fc54eb7879ec94127b (context), flemish-permit-decree-2014/p-6f46bbba925346795895dd90 (cited), flemish-permit-decree-2014/p-2cf5ce0b2338df0fb7bf02f0 (context), flemish-permit-decree-2014/p-b2c06420749bd1db6615ee92 (context), flemish-permit-decree-2014/p-ee5bdd5c2b1652da4e1b9e70 (cited), flemish-permit-decree-2014/p-2b4c22afa9172f5baf77c1bc (context), flemish-permit-decree-2014/p-d91ce628abcbcabaf9203a23 (cited)

```json
{"schemaVersion":"1.1.0","id":"lk-90cdd325-093e-4b7a-8cfa-1b8933cbe28c","kind":"deadline","title":"Environmental Permit Decree art. 99, § 1, first subparagraph, and § 3, first and second subparagraphs (version from 20 August 2026): an environmental permit lapses by law if the permitted urban-development works are not started within two years of the final permit, are interrupted for more than three consecutive years, or the permitted buildings are not wind-tight within five years; it also lapses if a permitted operation does not start, or imposed charges are not carried out, within five years (the charges ground applies to applications filed from 1 January 2024); where only part of a building project is concerned, only the unfinished part lapses, and where only part of the operation of a classified installation or activity is concerned, only that part lapses; the periods can be extended, counted per phase or suspended under other rules","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-permit-decree-2014","passageId":"p-6f46bbba925346795895dd90","versionId":"1548810","versionStart":"2026-08-20","quote":"§ 1. De omgevingsvergunning vervalt van rechtswege in elk van de volgende gevallen:"},{"id":"e2","sourceId":"flemish-permit-decree-2014","passageId":"p-6f46bbba925346795895dd90","versionId":"1548810","versionStart":"2026-08-20","quote":"1° als de verwezenlijking van de vergunde stedenbouwkundige handelingen niet wordt gestart binnen de twee jaar na het verlenen van de definitieve omgevingsvergunning;"},{"id":"e3","sourceId":"flemish-permit-decree-2014","passageId":"p-6f46bbba925346795895dd90","versionId":"1548810","versionStart":"2026-08-20","quote":"2° als het uitvoeren van de vergunde stedenbouwkundige handelingen meer dan drie opeenvolgende jaren wordt onderbroken;"},{"id":"e4","sourceId":"flemish-permit-decree-2014","passageId":"p-6f46bbba925346795895dd90","versionId":"1548810","versionStart":"2026-08-20","quote":"3° als de vergunde gebouwen niet winddicht zijn binnen vijf jaar na het verlenen van de definitieve omgevingsvergunning;"},{"id":"e5","sourceId":"flemish-permit-decree-2014","passageId":"p-6f46bbba925346795895dd90","versionId":"1548810","versionStart":"2026-08-20","quote":"4° als de exploitatie van de vergunde activiteit of inrichting niet binnen vijf jaar na het verlenen van de definitieve omgevingsvergunning aanvangt;"},{"id":"e6","sourceId":"flemish-permit-decree-2014","passageId":"p-6f46bbba925346795895dd90","versionId":"1548810","versionStart":"2026-08-20","quote":"6° als de lasten die in de omgevingsvergunning zijn opgelegd niet zijn uitgevoerd binnen vijf jaar na het verlenen van de definitieve omgevingsvergunning voor stedenbouwkundige handelingen."},{"id":"e7","sourceId":"flemish-permit-decree-2014","passageId":"p-ee5bdd5c2b1652da4e1b9e70","versionId":"1548812","versionStart":"2026-08-20","quote":"Artikel 99, § 1, 6°, en artikel 102, § 1, eerste lid, 3°, en § 2, eerste lid, 4°, zijn van toepassing op vergunningsaanvragen die ingediend zijn vanaf 1 januari 2024."},{"id":"e8","sourceId":"flemish-permit-decree-2014","passageId":"p-d91ce628abcbcabaf9203a23","versionId":"1548810","versionStart":"2026-08-20","quote":"§ 3. Als de gevallen, vermeld in paragraaf 1, betrekking hebben op een gedeelte van het bouwproject, vervalt de omgevingsvergunning alleen voor het niet-afgewerkte gedeelte van een bouwproject. Een gedeelte is eerst afgewerkt als het, in voorkomend geval na de sloping van de niet-afgewerkte gedeelten, kan worden beschouwd als een afzonderlijke constructie die voldoet aan de bouwfysische vereisten."},{"id":"e9","sourceId":"flemish-permit-decree-2014","passageId":"p-d91ce628abcbcabaf9203a23","versionId":"1548810","versionStart":"2026-08-20","quote":"Als de gevallen, vermeld in paragraaf 1 of 2, alleen betrekking hebben op een gedeelte van de exploitatie van de ingedeelde inrichting of activiteit, vervalt de omgevingsvergunning alleen voor dat gedeelte."}],"actor":{"text":"Holder of an environmental permit (omgevingsvergunning) for urban-development acts or for the operation of a classified installation or activity.","evidenceIds":["e1","e2","e5"]},"action":{"text":"The permit lapses by operation of law (van rechtswege) in each listed case, without a decision by the authority.","evidenceIds":["e1"]},"conditions":[{"text":"Where a lapse case concerns only part of the building project, the permit lapses only for the unfinished part; a part counts as finished only if, after demolition of unfinished parts where needed, it can be seen as a separate construction meeting the building-physics requirements.","evidenceIds":["e8"]},{"text":"Where a lapse case of § 1 or § 2 concerns only part of the operation of the classified installation or activity, the permit lapses only for that part.","evidenceIds":["e9"]}],"timing":[{"text":"Start of the permitted urban-development works: within two years of the grant of the final environmental permit.","evidenceIds":["e2"]},{"text":"Execution must not be interrupted for more than three consecutive years.","evidenceIds":["e3"]},{"text":"Permitted buildings must be wind-tight (winddicht) within five years of the final permit.","evidenceIds":["e4"]},{"text":"The operation of a permitted activity or installation must start within five years of the final permit.","evidenceIds":["e5"]},{"text":"Charges (lasten) imposed in the permit must be carried out within five years of the final permit for urban-development acts; this ground applies to permit applications filed from 1 January 2024.","evidenceIds":["e6","e7"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Environmental Permit Decree of 25 April 2014 (omgevingsvergunningsdecreet, SHA-256 1871f4e8…). Art. 99 is shown in its version from 20 August 2026 (Codex version 1548810, no end date given) and art. 393/1 in its version from 20 August 2026 (Codex version 1548812). Whether these versions are still the ones in force on 9 December 2026, and any later amendment, was not verified.","Not cited: § 1, 5° (retail activities within five years) and the matching third subparagraph of § 3, § 2 (lapse of an operating permit after more than five consecutive years of interruption, destruction by fire or explosion, voluntary manure-production stop), §§ 2/1 and 2/2 (retail, vegetation); art. 112 applies this lapse regime to notifications (meldingsakte). The extension of the two-year start period (which also extends the periods of 3° to 6°) and the counting per phase are in lk-b9f100f9-527d-4020-9add-1587b770eb6b (art. 99, § 1, second to fifth subparagraphs); the suspension of the periods is in lk-1540ffdd-bf51-4d78-8f1a-af465ebbf1c7 (art. 101). A lapse date cannot be derived from the permit date alone without those rules.","The decree does not define in this passage when works count as 'started' or a building as 'wind-tight'; case law and practice on those notions were not researched.","For Flie: a project or site may hold the date of the final permit and reminder dates the company derives from it, as the company's own unvalidated planning data; Flie must not state that a permit is valid or has lapsed.","LR5 improvement 2026-12-23: added the second subparagraph of art. 99, § 3 (lapse limited to the affected part of an operation) and named the records on extension, phases and suspension that change when lapse occurs.","Research proposition checked against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-9a679cc0-65bd-4581-98f5-96e2351f7695

- inputSha256: `696d31b4de4bd2a95b0948d4d8e3f67678a649fdda91d545c7f629bc9d61518d`
- dependencyDigests: `{}`
- passages: flemish-permit-decree-2014/p-9856e452169670efc4733eea (context), flemish-permit-decree-2014/p-72c994614513dcb9b281b3f4 (cited), flemish-permit-decree-2014/p-76e4c6d4c5ae51654ebc23b9 (context), flemish-permit-decree-2014/p-8c9c0d4eed013ddfb5ec081b (context), flemish-permit-decree-2014/p-a77a479231826045aa2c6cc5 (cited), flemish-permit-decree-2014/p-a3e48f4ba13b6778a0ebb9ff (context), flemish-permit-decree-2014/p-6c370962acb60aab9b1f43be (context), flemish-permit-decree-2014/p-5fa12f6fa730a830228e15f3 (cited), flemish-permit-decree-2014/p-9d6194507b1bd2ca50552488 (context), flemish-permit-decree-2014/p-f0046b67956f7b92789e26e3 (context), flemish-permit-decree-2014/p-1dd1060a16d434ee26a4d8d2 (cited), flemish-permit-decree-2014/p-0c200269f70319e1d1e85938 (cited), flemish-permit-decree-2014/p-d1588154ee4060d3068365af (context), flemish-permit-decree-2014/p-3188a82876cc4636881d9417 (context), flemish-permit-decree-2014/p-f9274dbbcf961708418b994e (cited), flemish-permit-decree-2014/p-0ed72058c13c007c47c4b1c8 (context), flemish-permit-decree-2014/p-2390d1505751b65120a93aa3 (cited), flemish-permit-decree-2014/p-fa6f21db0e855a01bb7fcdb2 (cited), flemish-permit-decree-2014/p-0f77dcbe07519063462cf1d1 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-9a679cc0-65bd-4581-98f5-96e2351f7695","kind":"obligation","title":"Environmental Permit Decree arts. 32, § 5, 46, § 3, and 66, § 5 (versions from 23 February 2024): for a permit application referred to in arts. 5.4.1 and 5.4.2 of the Immovable Heritage Decree to which a notified archaeology note was added, the competent authority may decide only once the acknowledged archaeology note has been delivered; if it is not delivered before the decision period ends, the environmental permit must be refused","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-permit-decree-2014","passageId":"p-72c994614513dcb9b281b3f4","versionId":"1495836","versionStart":"2024-02-23","versionEnd":"2999-12-31","quote":"§5. De bevoegde overheid kan over een vergunningsaanvraag als vermeld in artikel 5.4.1 en 5.4.2 van het Onroerenderfgoeddecreet van 12 juli 2013, waarbij een gemelde archeologienota werd toegevoegd bij de aanvraag, maar een beslissing nemen als de archeologienota waarvan akte is genomen is bezorgd."},{"id":"e2","sourceId":"flemish-permit-decree-2014","passageId":"p-72c994614513dcb9b281b3f4","versionId":"1495836","versionStart":"2024-02-23","versionEnd":"2999-12-31","quote":"Als er geen archeologienota waarvan akte is genomen is bezorgd voor het verstrijken van de termijn, vermeld in paragraaf 1 tot en met 3, dan moet de omgevingsvergunning worden geweigerd."},{"id":"e3","sourceId":"flemish-permit-decree-2014","passageId":"p-a77a479231826045aa2c6cc5","versionId":"1495837","versionStart":"2024-02-23","versionEnd":"2999-12-31","quote":"Als er geen archeologienota waarvan akte is genomen is bezorgd voor het verstrijken van de termijn, vermeld in paragraaf 1, dan moet de omgevingsvergunning worden geweigerd."},{"id":"e4","sourceId":"flemish-permit-decree-2014","passageId":"p-5fa12f6fa730a830228e15f3","versionId":"1495840","versionStart":"2024-02-23","versionEnd":"2999-12-31","quote":"Als er geen archeologienota waarvan akte is genomen is bezorgd voor het verstrijken van de termijn, vermeld in paragraaf 1 tot en met 3, dan moet de omgevingsvergunning worden geweigerd."},{"id":"e5","sourceId":"flemish-permit-decree-2014","passageId":"p-1dd1060a16d434ee26a4d8d2","versionId":"1495836","versionStart":"2024-02-23","versionEnd":"2999-12-31","quote":"§1. De bevoegde overheid, vermeld in artikel 15, neemt een beslissing over een vergunningsaanvraag binnen een termijn van:\n1° honderdenvijf dagen als geen advies van een omgevingsvergunningscommissie vereist is;\n2° honderdtwintig dagen als een advies van een omgevingsvergunningscommissie vereist is."},{"id":"e6","sourceId":"flemish-permit-decree-2014","passageId":"p-0c200269f70319e1d1e85938","versionId":"1495836","versionStart":"2024-02-23","versionEnd":"2999-12-31","quote":"§2. De termijnen, vermeld in paragraaf 1, worden van rechtswege eenmalig met zestig dagen verlengd in de volgende gevallen:"},{"id":"e7","sourceId":"flemish-permit-decree-2014","passageId":"p-f9274dbbcf961708418b994e","versionId":"1495837","versionStart":"2024-02-23","versionEnd":"2999-12-31","quote":"§1. De bevoegde overheid, vermeld in artikel 15, neemt een beslissing over een vergunningsaanvraag binnen een termijn van zestig dagen."},{"id":"e8","sourceId":"flemish-permit-decree-2014","passageId":"p-2390d1505751b65120a93aa3","versionId":"1495840","versionStart":"2024-02-23","versionEnd":"2999-12-31","quote":"§1. De bevoegde overheid, vermeld in artikel 52, neemt een definitieve beslissing over de vergunningsaanvraag binnen een termijn van:\n1° honderdtwintig dagen als de aanvraag in eerste administratieve aanleg overeenkomstig de gewone vergunningsprocedure behandeld werd;\n2° zestig dagen als de aanvraag in eerste administratieve aanleg overeenkomstig de vereenvoudigde vergunningsprocedure behandeld werd."},{"id":"e9","sourceId":"flemish-permit-decree-2014","passageId":"p-fa6f21db0e855a01bb7fcdb2","versionId":"1495840","versionStart":"2024-02-23","versionEnd":"2999-12-31","quote":"§2. Met behoud van de toepassing van paragraaf 2/1 wordt de beslissingstermijn van rechtswege eenmalig met zestig dagen verlengd in de volgende gevallen:"}],"actor":{"text":"The competent authority deciding on an environmental permit application covered by arts. 5.4.1 and 5.4.2 of the Immovable Heritage Decree to which a notified archaeology note was added (in the ordinary procedure, the simplified procedure or on appeal).","evidenceIds":["e1"]},"action":{"text":"May decide on the application only once the acknowledged archaeology note (archeologienota waarvan akte is genomen) has been delivered, and must refuse the permit if it has not been delivered before the decision period ends. The text uses the passive 'is bezorgd' and does not say who delivers the note; that the applicant has an interest in its timely delivery is a consequence, not a stated duty.","evidenceIds":["e1","e2","e3","e4"]},"timing":[{"text":"If the acknowledged note is not delivered before the period ends, the permit must be refused; the same rule appears in art. 46, § 3 (simplified procedure, period of § 1) and art. 66, § 5 (appeal, periods of §§ 1 to 3).","evidenceIds":["e2","e3","e4"]},{"text":"Ordinary procedure (art. 32, §§ 1 to 3): decision within 105 days, or 120 days when an advice of an environmental permit commission is required, extended once by 60 days by operation of law in the cases of § 2; the start of the period is set in § 3.","evidenceIds":["e5","e6"]},{"text":"Simplified procedure (art. 46, § 1): decision within 60 days.","evidenceIds":["e7"]},{"text":"Appeal (art. 66, §§ 1 to 3): final decision within 120 days when the first instance followed the ordinary procedure, 60 days when it followed the simplified procedure, with the extensions and suspension of §§ 2 to 2/2; the start is set in § 3.","evidenceIds":["e8","e9"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Environmental Permit Decree of 25 April 2014 (omgevingsvergunningsdecreet, SHA-256 1871f4e8…). Arts. 32, 46 and 66 are shown in versions from 23 February 2024 (Codex versions 1495836, 1495837 and 1495840). Whether these versions are still the ones in force on 9 December 2026, and any later amendment, was not verified.","Art. 46 stands in the section on the simplified permit procedure (decision on a permit application) and art. 66 in the section on the appeal procedure (decision on the appeal), according to the table of contents of the archived decree. Which applications arts. 5.4.1 and 5.4.2 of the Immovable Heritage Decree cover (thresholds, zones) was not read.","Which applications need a notified archaeology note (arts. 5.4.1 and 5.4.2 of the Immovable Heritage Decree, with their thresholds and exemptions) is stated in other records, for example lk-d29c1a7d-ca66-41bd-9c57-61958c5a0ce6 (art. 5.4.1, first to third paragraphs); this record covers only the limit on deciding and the refusal consequence. The periods named in the timing entries are given for orientation; their start rules, extension cases and the effect of procedural incidents were not analysed here.","The archive also holds future versions of arts. 32, 46 and 66 (Codex versions 1513472, 1513473, 1513488 and 1513499) with start date 3000-01-01, the publisher's placeholder for a date still to be set; the versions of arts. 46 and 66 are shown only as '...' and the two art. 32 fragments read concern the decision on an environmental impact or safety report. They are not covered here. A future version of Immovable Heritage Decree art. 5.4.4 on deciding such applications, also with an unset date, is stated in lk-f82ea037-9697-4344-ae9c-89892ed720d8.","For Flie: a project may record that an archaeology note is needed and when it was acknowledged, as company-entered data; Flie does not decide whether a note is required.","LR5 improvement 2026-12-23: after a GPT-6.2 initial review (gpt62-lr7c-20261220-1724-6f9c) and two blind Opus initial reviews (claude-w25-rev-a and -b), the actor is now the competent authority (the text does not say who delivers the note), the decision periods of each procedure are bound to arts. 32, 46 and 66, and the future placeholder versions are named.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-b9f100f9-527d-4020-9add-1587b770eb6b

- inputSha256: `faa2e594a82ebc1fd9d5646747be6f7dfe8a362aeeacee322a93880d47d554b9`
- dependencyDigests: `{}`
- passages: flemish-permit-decree-2014/p-68dc43fc54eb7879ec94127b (context), flemish-permit-decree-2014/p-6f46bbba925346795895dd90 (cited), flemish-permit-decree-2014/p-2cf5ce0b2338df0fb7bf02f0 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b9f100f9-527d-4020-9add-1587b770eb6b","kind":"deadline","title":"Environmental Permit Decree art. 99, § 1, second to fifth subparagraphs (version from 20 August 2026): at the holder's request the two-year start period can be extended by two years if the holder shows that non-execution results from an external cause not attributable to him; the request must be sent by secured mail at least three months before the original two-year period ends, on pain of lapse; the authority refuses only for lack of such a cause or conflict with since-changed planning or subdivision rules, and a missing decision by the end of the original period counts as approval; an approved extension also extends the periods of the first subparagraph, points 3° to 6° (the five-year periods), by two years, but the text does not list the three-year interruption period of point 2°; where the permit expressly mentions phases, the two-, three- and five-year periods are counted per phase, those of the second and later phases from the start date of the phase concerned","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-permit-decree-2014","passageId":"p-6f46bbba925346795895dd90","versionId":"1548810","versionStart":"2026-08-20","quote":"De termijn, vermeld in het eerste lid, 1°, kan evenwel, op verzoek van de vergunninghouder, voor een periode van twee jaar verlengd worden als hij aantoont dat de niet-verwezenlijking het gevolg is van een vreemde oorzaak die hem niet kan worden toegerekend."},{"id":"e2","sourceId":"flemish-permit-decree-2014","passageId":"p-6f46bbba925346795895dd90","versionId":"1548810","versionStart":"2026-08-20","quote":"De vergunninghouder dient de aanvraag van de verlenging, op straffe van verval, met een beveiligde zending en minstens drie maanden vóór het verstrijken van de oorspronkelijke vervaltermijn van twee jaar in bij de overheid die de vergunning heeft verleend."},{"id":"e3","sourceId":"flemish-permit-decree-2014","passageId":"p-6f46bbba925346795895dd90","versionId":"1548810","versionStart":"2026-08-20","quote":"Die overheid weigert de aanvraag van de verlenging alleen als:\n1° er geen sprake is van een vreemde oorzaak die niet aan de vergunninghouder kan worden toegerekend;\n2° de aangevraagde en vergunde handelingen strijdig zijn met inmiddels gewijzigde stedenbouwkundige voorschriften of verkavelingsvoorschriften."},{"id":"e4","sourceId":"flemish-permit-decree-2014","passageId":"p-6f46bbba925346795895dd90","versionId":"1548810","versionStart":"2026-08-20","quote":"De overheid bezorgt haar beslissing uiterlijk de dag van het verstrijken van de oorspronkelijke vervaltermijn van twee jaar. Bij ontstentenis van een beslissing wordt de verlenging geacht te zijn goedgekeurd. Als de verlenging wordt goedgekeurd, worden de termijnen, vermeld in het eerste lid, 3°, 4°, 5° en 6°, ook met twee jaar verlengd."},{"id":"e5","sourceId":"flemish-permit-decree-2014","passageId":"p-6f46bbba925346795895dd90","versionId":"1548810","versionStart":"2026-08-20","quote":"Als de omgevingsvergunning uitdrukkelijk melding maakt van de verschillende fasen van het bouwproject, worden de termijnen van twee, drie of vijf jaar, vermeld in het eerste lid, gerekend per fase. Voor de tweede fase en de volgende fasen worden de termijnen van verval bijgevolg gerekend vanaf de aanvangsdatum van de fase in kwestie."},{"id":"e6","sourceId":"flemish-permit-decree-2014","passageId":"p-6f46bbba925346795895dd90","versionId":"1548810","versionStart":"2026-08-20","quote":"2° als het uitvoeren van de vergunde stedenbouwkundige handelingen meer dan drie opeenvolgende jaren wordt onderbroken;"}],"actor":{"text":"Holder of the environmental permit (vergunninghouder), who files the request with the authority that granted the permit.","evidenceIds":["e1","e2"]},"action":{"text":"May request a two-year extension of the period for starting the permitted urban-development works.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The holder shows that the works were not carried out because of an external cause (vreemde oorzaak) not attributable to him.","evidenceIds":["e1"]}],"exceptions":[{"text":"The authority refuses only if there is no such external cause or if the requested and permitted acts conflict with planning or subdivision rules that have since changed.","evidenceIds":["e3"]}],"timing":[{"text":"The request is filed by secured mail (beveiligde zending) at least three months before the original two-year period ends, on pain of lapse.","evidenceIds":["e2"]},{"text":"The authority sends its decision at the latest on the day the original two-year period ends; without a decision the extension is deemed approved.","evidenceIds":["e4"]},{"text":"Separate rule of the fifth subparagraph, not a condition of the extension: if the permit expressly mentions the phases of the building project, the two-, three- and five-year lapse periods of the first subparagraph are counted per phase, and for the second and later phases from the start date of the phase concerned; the text says nothing more on the first phase.","evidenceIds":["e5"]}],"quantities":[{"text":"Extension of two years; an approved extension also extends the periods of § 1, first subparagraph, 3° to 6° (wind-tight, operation, retail, charges) by two years; point 2° (interruption for more than three consecutive years) is not among the listed periods.","evidenceIds":["e1","e4","e6"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Environmental Permit Decree of 25 April 2014 (omgevingsvergunningsdecreet, SHA-256 1871f4e8…). Art. 99 is shown in its version from 20 August 2026 (Codex version 1548810, no end date given). Whether these versions are still the ones in force on 9 December 2026, and any later amendment, was not verified.","The lapse grounds themselves are in the companion proposition on art. 99, § 1, first subparagraph; the suspension grounds of art. 101 are separate. What counts as an external cause was not researched.","No extension follows from delay alone: the holder must request it in time and show an external cause not attributable to him. Whether the suspension grounds of art. 101 affect the calculation was not researched.","For Flie: an office reminder could be derived from the final permit date (two years minus three months), shown as the company's own planning aid; Flie must not file the request or claim that an extension was granted or deemed granted.","LR5 improvement 2026-12-23: after a GPT-6.2 initial review (gpt62-lr7c-20261220-1724-6f9c) and two blind Opus initial reviews (claude-w25-rev-a and -b), the extension consequence is bound to points 3° to 6° (not the interruption period of 2°), and the per-phase counting rule is moved from the conditions to a separate timing entry with the first and later phases distinguished.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-bdd45df2-ea08-4526-b7cf-d81c1f85b14e

- inputSha256: `a6e955eccfc1f63acd392f9ca0c0feb418be9fd9723a969c7794cf583e16ea3d`
- dependencyDigests: `{}`
- passages: flemish-gipod-decree-2014/p-4ff74b44b45e4c0915ce7a94 (context), flemish-gipod-decree-2014/p-99f3481021252dffe47169d6 (cited), flemish-gipod-decree-2014/p-6db8908ee5b05f887ebb5b51 (cited), flemish-gipod-decree-2014/p-c07249f3d02846aeb6bb196c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-bdd45df2-ea08-4526-b7cf-d81c1f85b14e","kind":"definition","title":"GIPOD decree of 4 April 2014, art. 3 (version from 23 July 2026): definitions of earthwork (grondwerk, a planned occupation breaking open the public road), urgent earthwork (an unplanned opening of the public road that, regardless of size, must be carried out immediately for safety, for the continuity of the utility function or service, or to prevent further damage), work (werk, any other planned occupation except earthworks or events), occupation (inname), initiator (the person who carries out or has an occupation carried out), hindrance, detour, project, site zone (werfzone), signalisation permit (with reference to art. 78.1.1 of the Royal Decree of 1 December 1975 on road traffic), and of project request, trench synergy and trench-synergy request, relocation work (verplaatsingswerk), annual signalisation authorisation and earthwork zone","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-gipod-decree-2014","passageId":"p-99f3481021252dffe47169d6","versionId":"1546589","versionStart":"2026-07-23","quote":"2° /1/1 dringend grondwerk: een niet-geplande inname waarbij de openbare weg wordt opengebroken en die, onafhankelijk van de grootte, onmiddellijk moet worden uitgevoerd voor de veiligheid of voor de continuïteit van de nutsfunctie of dienstverlening, of om verdere schade te voorkomen;"},{"id":"e2","sourceId":"flemish-gipod-decree-2014","passageId":"p-99f3481021252dffe47169d6","versionId":"1546589","versionStart":"2026-07-23","quote":"5° /2 grondwerk: een geplande inname waarbij de openbare weg wordt opengebroken;"},{"id":"e3","sourceId":"flemish-gipod-decree-2014","passageId":"p-99f3481021252dffe47169d6","versionId":"1546589","versionStart":"2026-07-23","quote":"6° /1 hinder: gevolgen van een inname voor de normale mobiliteit van een bepaalde doelgroep;\n7° initiatiefnemer: de natuurlijke persoon of rechtspersoon die een inname uitvoert of laat uitvoeren;\n7° /0/1 inname: een activiteit waardoor voor bepaalde of onbepaalde duur een bepaalde zone van de openbare weg wordt ingenomen om grondwerken, dringende grondwerken, werken of evenementen te realiseren;"},{"id":"e4","sourceId":"flemish-gipod-decree-2014","passageId":"p-6db8908ee5b05f887ebb5b51","versionId":"1546589","versionStart":"2026-07-23","quote":"8° omleiding: een alternatieve route die de weggebruikers kunnen volgen in geval van een inname;"},{"id":"e5","sourceId":"flemish-gipod-decree-2014","passageId":"p-6db8908ee5b05f887ebb5b51","versionId":"1546589","versionStart":"2026-07-23","quote":"8° /3 signalisatievergunning: de vergunning van de bevoegde overheid om voor de uitvoering van grondwerken, werken of evenementen signalisatie te plaatsen, conform artikel 78.1.1 van het koninklijk besluit van 1 december 1975 houdende algemeen reglement op de politie van het wegverkeer en van het gebruik van de openbare weg. De signalisatievergunning kan in voorkomend geval ook de werfzone of evenementenzone aanduiden;"},{"id":"e6","sourceId":"flemish-gipod-decree-2014","passageId":"p-6db8908ee5b05f887ebb5b51","versionId":"1546589","versionStart":"2026-07-23","quote":"12° werfzone: een zone die de plaats aangeeft van de geplande inname die nodig is voor de uitvoering van de grondwerken of werken, de stockage of doorgang van materiaal, werfvoertuigen en toestellen en de veilige doorgang van voetgangers en fietsers;\n13° werk: een geplande inname, met uitzondering van een inname voor grondwerken of evenementen;"},{"id":"e7","sourceId":"flemish-gipod-decree-2014","passageId":"p-6db8908ee5b05f887ebb5b51","versionId":"1546589","versionStart":"2026-07-23","quote":"8° /1 project: een groepering van geplande innames, hinder en omleidingen die gecoördineerd worden uitgevoerd;"},{"id":"e8","sourceId":"flemish-gipod-decree-2014","passageId":"p-6db8908ee5b05f887ebb5b51","versionId":"1546589","versionStart":"2026-07-23","quote":"8° /2 projectaanvraag: een aanvraag van een initiatiefnemer tot samenwerking met andere initiatiefnemers, met als doel het creëren van een project om grondwerken, werken, of de combinatie van beide gecoördineerd uit te voeren;"},{"id":"e9","sourceId":"flemish-gipod-decree-2014","passageId":"p-6db8908ee5b05f887ebb5b51","versionId":"1546589","versionStart":"2026-07-23","quote":"8° /4 sleufsynergie: de registratie van een samenwerking tussen initiatiefnemers om nutswerken in dezelfde sleuf gecoördineerd uit te voeren;\n8° /5 sleufsynergieaanvraag: een aanvraag van een initiatiefnemer tot samenwerking met andere initiatiefnemers, met als doel het creëren van een sleufsynergie;"},{"id":"e10","sourceId":"flemish-gipod-decree-2014","passageId":"p-6db8908ee5b05f887ebb5b51","versionId":"1546589","versionStart":"2026-07-23","quote":"11° verplaatsingswerk: een grondwerk voor de verplaatsing of de heraanleg van nutsleidingen, dat veroorzaakt wordt door een ander grondwerk;"},{"id":"e11","sourceId":"flemish-gipod-decree-2014","passageId":"p-6db8908ee5b05f887ebb5b51","versionId":"1546589","versionStart":"2026-07-23","quote":"7° /0/2 jaartoelating signalisatie: een toelating op jaarbasis om signalisatie te plaatsen;"},{"id":"e12","sourceId":"flemish-gipod-decree-2014","passageId":"p-99f3481021252dffe47169d6","versionId":"1546589","versionStart":"2026-07-23","quote":"5° /3 grondwerkzone: een zone, een adres, of de x/y-coördinaten die de plaats aangeven waar de openbare weg wordt opengebroken voor de uitvoering van grondwerken;"},{"id":"e13","sourceId":"flemish-gipod-decree-2014","passageId":"p-99f3481021252dffe47169d6","versionId":"1546589","versionStart":"2026-07-23","quote":"In dit decreet wordt verstaan onder:"}],"actor":{"text":"Initiators of occupations of the public road, including construction companies carrying out or commissioning works.","evidenceIds":["e3"]},"action":{"text":"Glossary for reading the GIPOD decree: the terms have the quoted meanings throughout the decree; the definitions impose no duty by themselves but decide which GIPOD obligation (earthwork, urgent earthwork, work) applies to an occupation.","evidenceIds":["e13","e1","e2","e3","e6"]},"conditions":[{"text":"Detour, project, signalisation permit (the competent authority's permit to place signalisation for earthworks, works or events in accordance with art. 78.1.1 of the Royal Decree of 1 December 1975; it can also indicate the site zone or event zone) and site zone (a zone indicating the place of the planned occupation needed for carrying out the earthworks or works, storage or passage of material, site vehicles and equipment, and safe passage of pedestrians and cyclists) as defined.","evidenceIds":["e4","e5","e6","e7"]},{"text":"Further terms used by the neighbouring obligations: project request, trench synergy and trench-synergy request, relocation work (an earthwork to move or re-lay utility lines caused by another earthwork), annual signalisation authorisation (jaartoelating signalisatie) and earthwork zone (grondwerkzone).","evidenceIds":["e8","e9","e10","e11","e12"]}],"limitations":["Archived Codex Vlaanderen open-data consolidation of the GIPOD decree of 4 April 2014 (SHA-256 fd37a1c0…). Amendments after the archive date were not checked.","Art. 3 version 1546589 (from 23 July 2026) is the latest version in the archive; several points are shown only as '...' in the consolidation. Whether a contractor or its client is the 'initiator' depends on who carries out or has the occupation carried out; not decided here, and a designated person can act for the initiator where an obligation says so.","Flie does not connect to GIPOD; a site record could remind the office of these GIPOD and permit deadlines as the company's own planning aid, never as confirmation that the entry or permit exists.","LR5 improvement 2026-12-23: the signalisation-permit definition is now quoted in full (reference to art. 78.1.1 of the Royal Decree of 1 December 1975 and the indication of the site or event zone); added the definitions of project request, trench synergy, trench-synergy request, relocation work, annual signalisation authorisation and earthwork zone; the action is stated as a glossary that imposes no duty itself.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-e2d3f586-9f82-42cc-b9fc-51af705c78ac

- inputSha256: `4ee9f4f78e2a26cd58d6210dddecf4f24d88d48ca4419d21615107fe61a9bc14`
- dependencyDigests: `{}`
- passages: flemish-gipod-decree-2014/p-4f3c8da72c4bc8b20e8464df (context), flemish-gipod-decree-2014/p-f665f22f236c0893616f7b7c (cited), flemish-gipod-decree-2014/p-db8fec3208386eec5d2b4907 (context), flemish-gipod-decree-2014/p-03e012237f82195197df33f0 (cited), flemish-gipod-decree-2014/p-8ea53b399b54bdf998f1431d (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e2d3f586-9f82-42cc-b9fc-51af705c78ac","kind":"obligation","title":"GIPOD decree of 4 April 2014, art. 13 (version from 1 July 2016, the only archived version): when information entered in GIPOD under arts. 8 to 12 changes, the responsible natural or legal persons update it in GIPOD as soon as possible and at the latest within three working days after becoming aware of the change","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-gipod-decree-2014","passageId":"p-f665f22f236c0893616f7b7c","versionId":"1243460","versionStart":"2016-07-01","quote":"Als de informatie, vermeld in artikel 8 tot en met 12, verandert na ingave in het GIPOD, passen de verantwoordelijke natuurlijke personen of rechtspersonen die informatie zo snel mogelijk en uiterlijk binnen drie werkdagen nadat ze kennis van die wijzigingen hebben gekregen, aan in het GIPOD."},{"id":"e2","sourceId":"flemish-gipod-decree-2014","passageId":"p-03e012237f82195197df33f0","versionId":"1243464","versionStart":"2016-07-01","quote":"Dit decreet treedt in werking op de eerste dag van de vierentwintigste maand die volgt op de maand waarin het in het Belgisch Staatsblad is bekendgemaakt, met uitzondering van artikel 8, § 1, tweede en derde lid, artikel 8, § 2, 3°, en artikel 9 en 12."}],"actor":{"text":"The natural or legal persons responsible for the information entered under arts. 8 to 12 (art. 13 does not name them further).","evidenceIds":["e1"]},"action":{"text":"Update the changed information in GIPOD.","evidenceIds":["e1"]},"conditions":[{"text":"Information covered by articles 8 to 12 changes after entry in GIPOD.","evidenceIds":["e1"]}],"timing":[{"text":"As soon as possible and no later than three working days after becoming aware of the changes.","evidenceIds":["e1"]},{"text":"In force since 1 July 2016: the decree enters into force on the first day of the twenty-fourth month after the month of its publication in the Belgian Official Gazette, with exceptions that do not include art. 13; the archive dates art. 13 from 1 July 2016.","evidenceIds":["e2","e1"]}],"limitations":["Archived Codex Vlaanderen open-data consolidation of the GIPOD decree of 4 April 2014 (SHA-256 fd37a1c0…). Art. 13 version 1243460 (from 1 July 2016) is the only version of that article in the archived text, which already contains versions from 23 July 2026 of other articles. Amendments after the archive date were not checked.","The information of arts. 8 to 12 follows their current wording; the range is read as also covering the inserted arts. 9/1, 9/2, 9/3 and 11/1, numbered within it.","Who is responsible: arts. 8 to 12 and implementing art. 4 assign the entries to the initiator or its designee (earthworks, urgent earthworks, works, events, cooperation zones and requests) and to the municipality or its designee (hindrance, art. 9/3; detours, implementing art. 4); art. 14 makes each person responsible for the accuracy of the information it enters or changes.","'Working days' (werkdagen) is not defined in the decree text read; how they are counted is not decided here.","A breach of art. 13 counts among the breaches of arts. 8 to 13 that can lead to the administrative fine of art. 16 (lk-37ec7331-aac5-499d-ab99-462f926bdc99).","Flie does not connect to GIPOD; a site record could remind the office of these GIPOD and permit deadlines as the company's own planning aid, never as confirmation that the entry or permit exists.","LR5 improvement 2026-12-23: title now names the instrument, article, version and three-working-day limit; added the entry into force (art. 17, first paragraph), the version facts, who the responsible persons are under arts. 8 to 12, the undefined working days and the art. 16 sanction link; the stale draft notes were replaced.","Research proposition only, not legal advice and not an executable rule; empty exceptions do not establish that none exist."]}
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

### flemish-gipod-government-decree-2016 p-220effd103562ed007ae41cc (cited by lk-37ec7331-aac5-499d-ab99-462f926bdc99, lk-5c91b920-3b2f-4e8e-89d9-40d31676e733)

```text
Artikel 8, § 1, tweede en derde lid, artikel 8, § 2, 3°, artikel 9 en artikel 12 van het GIPOD-decreet van 4 april 2014 treden in werking op 1 juni 2021.
```

### flemish-gipod-government-decree-2016 p-9ecd975e8673189c934d48e0 (cited by lk-37ec7331-aac5-499d-ab99-462f926bdc99, lk-5c91b920-3b2f-4e8e-89d9-40d31676e733)

```text
Dit besluit treedt in werking op 1 januari 2017 met uitzondering van artikel 1, 2 en 4, die in werking treden op 1 juni 2021.
```

### flemish-gipod-government-decree-2016 p-7d887c9cd3ff24e849571945 (context by lk-37ec7331-aac5-499d-ab99-462f926bdc99, lk-45f735c6-af76-4a60-a176-79aa2fbbd574, lk-5c91b920-3b2f-4e8e-89d9-40d31676e733)

```text
In dit artikel wordt verstaan onder Eigen Vermogen Digitaal Vlaanderen: het Eigen Vermogen Digitaal Vlaanderen, vermeld in artikel 7 van het decreet van 15 januari 2016 houdende de oprichting van het Eigen Vermogen Vlaanderen.
De leidend ambtenaar van het agentschap is belast, voor rekening van het Eigen Vermogen Digitaal Vlaanderen, met de vestiging en de uitvoerbaarverklaring van de bijdragen, vermeld in artikel 6, § 3, vijfde lid, van het GIPOD-decreet van 4 april 2014, en ook met de controle op de naleving van de verplichtingen voor de bijdragen.
Als de bijdrage, de verhoging, de interesten en het toebehoren niet binnen zestig dagen vanaf de datum van ontvangst zijn betaald, kan de leidend ambtenaar van het agentschap het dwangbevel dat de financieel verantwoordelijke heeft uitgevaardigd, viseren en uitvoerbaar verklaren.
De financieel verantwoordelijke is belast, voor rekening van het Eigen Vermogen Digitaal Vlaanderen, met de inning en de invordering van de bijdragen, vermeld in artikel 6, § 3, vijfde lid, van het voormelde decreet, en met de uitvaardiging van dwangbevelen, vermeld in artikel 6, § 3, achtste lid, van het voormelde decreet. De financieel verantwoordelijke kan de procedure in kortgeding inleiden als vermeld in artikel 6, § 3, elfde lid, van het voormelde decreet.
```

### flemish-gipod-government-decree-2016 p-ffbc8ce116323716dfd7c969 (cited by lk-37ec7331-aac5-499d-ab99-462f926bdc99, lk-45f735c6-af76-4a60-a176-79aa2fbbd574)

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

### flemish-gipod-government-decree-2016 p-9124e3d03ffe1aaa5b927841 (cited by lk-37ec7331-aac5-499d-ab99-462f926bdc99, lk-45f735c6-af76-4a60-a176-79aa2fbbd574)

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

### flemish-gipod-government-decree-2016 p-f45ac8d16b95d36e5603d47f (context by lk-37ec7331-aac5-499d-ab99-462f926bdc99, lk-45f735c6-af76-4a60-a176-79aa2fbbd574)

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

### flemish-gipod-government-decree-2016 p-911b23bc18cecff24535c2fb (context by lk-37ec7331-aac5-499d-ab99-462f926bdc99)

```text
§ 3. De gegevens, vermeld in § 1 en § 2, worden binnen twee werkdagen naar het GIPOD doorgestuurd, ter uitvoering van artikel 8, § 5, tweede lid, 3°, van het voormelde decreet.
```

### flemish-gipod-government-decree-2016 p-cb7df2ba234f5c50c9c3969c (cited by lk-37ec7331-aac5-499d-ab99-462f926bdc99)

```text
Elk werk dat voldoet aan de voorwaarden, vermeld in artikel 9, § 1, eerste lid, van het GIPOD-decreet van 4 april 2014, wordt uiterlijk vier weken voor de geplande start in het GIPOD ingegeven ter uitvoering van artikel 9, § 1, tweede lid, van het voormelde decreet.
Als de vereiste vergunningen sneller starten toelaten dan kan het niet respecteren van de termijn, vermeld in het eerste lid, geen aanleiding geven tot een administratieve boete, vermeld in artikel 16, § 1, eerste lid van het voormelde decreet.
De termijn, vermeld in het eerste lid, doet geen afbreuk aan de bepalingen uit de toepasselijke lokale of sectorreglementering.
```

### flemish-gipod-government-decree-2016 p-7508b6b71c7fb2c750d6f1c8 (context by lk-37ec7331-aac5-499d-ab99-462f926bdc99)

```text
§ 1. De volgende minimale informatie over de aanvraag van een signalisatievergunning voor werken wordt ter uitvoering van artikel 9, § 3, vierde lid, 1° en 2°, van het GIPOD-decreet van 4 april 2014 in het GIPOD geregistreerd:
1° de identificatie van de initiatiefnemer of van een natuurlijk persoon of rechtspersoon die de initiatiefnemer heeft aangewezen;
2° het signalisatieplan of de werfsignalisatieschema's die als bijlage bij de aanvraag zijn gevoegd;
3° de werfzone die zo nauwkeurig mogelijk wordt ingetekend op basis van het Grootschalig Referentiebestand, vermeld in artikel 2, 3°, van het decreet van 16 april 2004 houdende het Grootschalig Referentie Bestand (GRB);
4° de koppeling met het werk dat het onderwerp is van de aanvraag;
5° de periode van de werfzone.
Over het antwoord op de aanvraag, vermeld in het eerste lid, wordt de volgende minimale informatie in het GIPOD geregistreerd ter uitvoering van artikel 9, § 3, vierde lid, 1° en 2°, van het GIPOD-decreet van 4 april 2014:
1° de behandelingsstatus van de aanvraag;
2° de periode waarvoor de vergunning is verleend;
3° de gemeente die de vergunning aflevert;
4° de hinder en de periode van de hinder die het gevolg is van het signalisatieplan of werfsignalisatieschema, en van de werfzone;
5° de link naar de vergunning of de vergunning zelf.
```

### flemish-gipod-government-decree-2016 p-0b319cc7cf0416d53eb20f55 (context by lk-37ec7331-aac5-499d-ab99-462f926bdc99)

```text
§ 3. De gegevens worden binnen twee werkdagen naar het GIPOD doorgestuurd ter uitvoering van artikel 9, § 3, vierde lid, 3°, van het GIPOD-decreet van 4 april 2014.
```

### flemish-gipod-government-decree-2016 p-f4485e513dc3cafe28391e6d (cited by lk-37ec7331-aac5-499d-ab99-462f926bdc99)

```text
Elk evenement dat voldoet aan de voorwaarden, vermeld in artikel 9/1, § 1, eerste lid, van het GIPOD-decreet van 4 april 2014, wordt uiterlijk vier weken voor de geplande start in het GIPOD ingegeven ter uitvoering van artikel 9/1, § 1, tweede lid, van het GIPOD-decreet van 4 april 2014.
Als de vereiste vergunningen sneller starten toelaten dan kan het niet respecteren van de termijn, vermeld in het eerste lid, geen aanleiding geven tot een administratieve boete, vermeld in artikel 16, § 1, eerste lid van het voormelde decreet.
De termijn, vermeld in het eerste lid, doet geen afbreuk aan de bepalingen uit de toepasselijke lokale of sectorreglementering.
```

### flemish-gipod-government-decree-2016 p-45121a5109f35855d9d13502 (context by lk-37ec7331-aac5-499d-ab99-462f926bdc99)

```text
Elk dringend grondwerk wordt uiterlijk de eerste werkdag na de start van het dringend grondwerk in het GIPOD ingegeven ter uitvoering van artikel 9/2, § 2, van het GIPOD-decreet van 4 april 2014.
```

### vcro-codex p-746cd607c17cbc81827eb641 (context by lk-3b5cec43-c050-4ad6-8a2c-227ff9b0941c)

```text
§ 1. De Vlaamse Regering bepaalt de gevallen waarin de vergunningsplicht voor stedenbouwkundige handelingen vervangen wordt door een verplichte melding van de handelingen. De meldingsplicht kan alleen ingevoerd worden voor vergunningsplichtige stedenbouwkundige handelingen met een tijdelijk karakter.
De meldingsplicht, vermeld in het eerste lid, kan nooit worden ingevoerd voor handelingen in ruimtelijk kwetsbaar gebied, met uitzondering van parkgebied.
```

### vcro-codex p-11d49a63d4fdb15149236381 (cited by lk-3b5cec43-c050-4ad6-8a2c-227ff9b0941c)

```text
§ 2. Een meldingsakte wordt als een omgevingsvergunning voor stedenbouwkundige handelingen beschouwd voor de toepassing van regelgeving binnen andere beleidsvelden dan de ruimtelijke ordening. Een meldingsakte wordt ook gelijkgesteld met een voorafgaande toelating om te bouwen wat betreft de toepassing van artikel 4 van de wet van 20 februari 1939 op de bescherming van de titel en van het beroep van architect, tenzij de meldingsakte alleen betrekking heeft op handelingen die niet gebouwd worden.
```

### vcro-codex p-60d43bc6973bd5f55f1a3a30 (context by lk-3b5cec43-c050-4ad6-8a2c-227ff9b0941c)

```text
§ 3. Regulariserende meldingen kunnen worden verricht onverminderd de strafbaarstelling van inbreuken op de meldingsplicht.
```

### flemish-permit-decree-2014 p-43343d23affdb9b797fbb430 (context by lk-3b5cec43-c050-4ad6-8a2c-227ff9b0941c)

```text
Artikel 4.2.2 van dezelfde codex wordt vervangen door wat volgt:
"Art. 4.2.2. § 1. De Vlaamse Regering bepaalt de gevallen waarin de vergunningsplicht voor stedenbouwkundige handelingen vervangen wordt door een verplichte melding van de handelingen. De meldingsplicht betreft gevallen waarin de beoordelingsruimte van het bestuur minimaal is vanwege het eenvoudige en gangbare karakter van de handelingen in kwestie, of de onderworpenheid van de handelingen aan nauwkeurige stedenbouwkundige voorschriften, verkavelingsvoorschriften of integrale ruimtelijke voorwaarden als vermeld in artikel 4.3.1, § 2, tweede lid.
De Vlaamse Regering kan de werken die vrijgesteld zijn van de vergunningsplicht, vermeld in artikel 4.2.1, 5°, c), ook aan de meldingsplicht onderwerpen.
De meldingsplichten, vermeld in het eerste en het tweede lid, kunnen nooit worden ingevoerd voor handelingen die in een ruimtelijk kwetsbaar gebied liggen.
```

### flemish-permit-decree-2014 p-466b5661d4f240a22e99577d (cited by lk-3b5cec43-c050-4ad6-8a2c-227ff9b0941c)

```text
§ 2. Een melding wordt als een omgevingsvergunning voor stedenbouwkundige handelingen beschouwd voor de toepassing van regelgeving binnen andere beleidsvelden dan de ruimtelijke ordening. Een melding wordt ook gelijkgesteld met een voorafgaande toelating om te bouwen wat betreft de toepassing van artikel 4 van de wet van 20 februari 1939 op de bescherming van de titel en van het beroep van architect, tenzij de melding alleen betrekking heeft op handelingen die niet gebouwd worden.".
```

### flemish-permit-decree-2014 p-4e624530517ca42e65285ee2 (context by lk-3b5cec43-c050-4ad6-8a2c-227ff9b0941c)

```text
In artikel 4.2.3 van dezelfde codex worden de woorden "stedenbouwkundige vergunning" vervangen door de woorden "omgevingsvergunning voor stedenbouwkundige handelingen".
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

### flemish-gipod-decree-2014 p-c07249f3d02846aeb6bb196c (context by lk-45f735c6-af76-4a60-a176-79aa2fbbd574, lk-bdd45df2-ea08-4526-b7cf-d81c1f85b14e)

```text
Het GIPOD is het unieke uitwisselingsplatform dat de volgende doelstellingen heeft:
1° hinder door geplande innames op openbaar domein minimaliseren, in het bijzonder door de afstemming tussen grondwerken te faciliteren en conflicten tussen geplande innames te vermijden;
2° een overzicht bieden van de locatie en de initiatiefnemer van de geregistreerde innames op het openbaar domein;
3° de informatiestromen en administratieve processen die gerelateerd zijn aan innames op het openbaar domein optimaliseren en vereenvoudigen;
4° toegang geven tot informatie in het GIPOD aan de diensten die het algemeen belang behartigen zodat ze hun dienstverlening kunnen verzekeren;
5° het principe van unieke gegevensinzameling realiseren door data en systemen te linken.
Naast de doelstellingen, vermeld in het eerste lid, voert het GIPOD de doelstelling, vermeld in artikel 1, lid 1, van de Gigabitinfrastructuurverordening, uit.
```

### flemish-gipod-decree-2014 p-775847e36d4e8cef08f5f9f0 (cited by lk-45f735c6-af76-4a60-a176-79aa2fbbd574)

```text
§ 1. Elk grondwerk wordt in het GIPOD ingegeven door de initiatiefnemer of door een natuurlijk persoon of rechtspersoon die de initiatiefnemer heeft aangewezen.
De Vlaamse Regering kan een limitatieve lijst van uitzonderingen op de verplichting, vermeld in het eerste lid, vastleggen. De lijst bevat grondwerken die een beperkte oppervlakte en impact hebben, of grondwerken aan kritieke nationale of Vlaamse kritieke infrastructuur. De Vlaamse Regering kan een lijst van Vlaamse kritieke infrastructuur opstellen.
```

### flemish-gipod-decree-2014 p-53d6113cb56f9f3b074c4b48 (context by lk-45f735c6-af76-4a60-a176-79aa2fbbd574)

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

### flemish-gipod-government-decree-2016 p-79e408298b51b6f511c1ecc7 (context by lk-5c91b920-3b2f-4e8e-89d9-40d31676e733)

```text
De projectaanvragen zijn verplicht vanaf 1 juni 2023 ter uitvoering van artikel 11, § 4, zevende lid, van het GIPOD-decreet van 4 april 2014.
```

### flemish-gipod-government-decree-2016 p-d21383a276a182f1536792c4 (cited by lk-5c91b920-3b2f-4e8e-89d9-40d31676e733)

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

### flemish-gipod-government-decree-2016 p-3524607125b380017c78be96 (context by lk-5c91b920-3b2f-4e8e-89d9-40d31676e733)

```text
De Vlaamse minister, bevoegd voor de uitbouw van een geografische informatie-infrastructuur, is belast met de uitvoering van dit besluit.
```

### flemish-gipod-decree-2014 p-db8fec3208386eec5d2b4907 (context by lk-5c91b920-3b2f-4e8e-89d9-40d31676e733, lk-e2d3f586-9f82-42cc-b9fc-51af705c78ac)

```text
Elke natuurlijke of rechtspersoon is verantwoordelijk voor de juistheid van de informatie die hij invoert of aanpast in het GIPOD en voor de informatie die hij verstrekt aan het agentschap in verband met het GIPOD. De voormelde personen zijn evenwel niet verantwoordelijk voor rechtstreekse of onrechtstreekse schade die voortvloeit uit het oneigenlijk gebruik door derden van die informatie in het GIPOD.
Het agentschap is niet verantwoordelijk voor de informatie die door andere natuurlijke personen of rechtspersonen in het GIPOD wordt ingegeven, en evenmin voor rechtstreekse of onrechtstreekse schade die voortvloeit uit het gebruik door derden van die informatie in het GIPOD.
```

### flemish-gipod-decree-2014 p-03e012237f82195197df33f0 (cited by lk-5c91b920-3b2f-4e8e-89d9-40d31676e733, lk-e2d3f586-9f82-42cc-b9fc-51af705c78ac)

```text
Dit decreet treedt in werking op de eerste dag van de vierentwintigste maand die volgt op de maand waarin het in het Belgisch Staatsblad is bekendgemaakt, met uitzondering van artikel 8, § 1, tweede en derde lid, artikel 8, § 2, 3°, en artikel 9 en 12.
Artikel 8, § 1, tweede en derde lid, artikel 8, § 2, 3°, en artikel 9 en 12, treden in werking op een door de Vlaamse Regering vast te stellen datum en ten vroegste op de datum, vermeld in het eerste lid.
```

### flemish-gipod-decree-2014 p-8ea53b399b54bdf998f1431d (context by lk-5c91b920-3b2f-4e8e-89d9-40d31676e733, lk-e2d3f586-9f82-42cc-b9fc-51af705c78ac)

```text
§ 1. De verzoekende partij bezorgt het verzoek, vermeld in artikel 16/4, § 1, aan de geschillencommissie, op straffe van onontvankelijkheid op een van de volgende wijzen:
1° met een aangetekend schrijven;
2° een afgifte tegen ontvangstbewijs;
3° elke andere door de Vlaamse Regering toegestane betekeningswijze waarbij de datum van kennisgeving met zekerheid kan worden vastgesteld.
Het verzoekschrift vermeldt:
1° de benaming en maatschappelijk zetel van de verzoeker, alsook de naam, voornaam, woonplaats en hoedanigheid van de wettelijke vertegenwoordiger;
2° de naam, en voornaam of benaming van de tegenpartij;
3° het exacte voorwerp van het geschil en een toelichting van de middelen.
De geschillencommissie bevestigt binnen vijf werkdagen aan de indiener van de klacht de volledigheid van zijn verzoek of verduidelijkt welke elementen ontbreken. De verzoeker levert ontbrekende stukken ten laatste aan binnen acht werkdagen.
Een verzoek dat niet, onvolledig of laattijdig is geregulariseerd, wordt geacht niet te zijn ingediend.
```

### flemish-permit-decree-2014 p-68dc43fc54eb7879ec94127b (context by lk-90cdd325-093e-4b7a-8cfa-1b8933cbe28c, lk-b9f100f9-527d-4020-9add-1587b770eb6b)

```text
§ 3. Het bijstellen van de omgevingsvergunning, vermeld in dit artikel, verloopt overeenkomstig de bepalingen van afdeling 4 en 5.
```

### flemish-permit-decree-2014 p-6f46bbba925346795895dd90 (cited by lk-90cdd325-093e-4b7a-8cfa-1b8933cbe28c, lk-b9f100f9-527d-4020-9add-1587b770eb6b)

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

### flemish-permit-decree-2014 p-2cf5ce0b2338df0fb7bf02f0 (context by lk-90cdd325-093e-4b7a-8cfa-1b8933cbe28c, lk-b9f100f9-527d-4020-9add-1587b770eb6b)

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

### flemish-permit-decree-2014 p-9856e452169670efc4733eea (context by lk-9a679cc0-65bd-4581-98f5-96e2351f7695)

```text
§4. Als geen beslissing is genomen binnen de vastgestelde of in voorkomend geval verlengde termijn, wordt de omgevingsvergunning geacht te zijn geweigerd.
In afwijking van het eerste lid, worden de termijnen, vermeld in paragraaf 1, als termijnen van orde beschouwd als de vergunningsaanvraag het gevolg is van een wijziging of aanvulling van de indelingslijst waardoor een milieueffectrapport of een omgevingsveiligheidsrapport moet worden opgesteld of een passende beoordeling moet worden uitgevoerd. In voorkomend geval mag de exploitatie worden voortgezet tot een definitieve beslissing wordt genomen over de vergunningsaanvraag.
```

### flemish-permit-decree-2014 p-72c994614513dcb9b281b3f4 (cited by lk-9a679cc0-65bd-4581-98f5-96e2351f7695)

```text
§5. De bevoegde overheid kan over een vergunningsaanvraag als vermeld in artikel 5.4.1 en 5.4.2 van het Onroerenderfgoeddecreet van 12 juli 2013, waarbij een gemelde archeologienota werd toegevoegd bij de aanvraag, maar een beslissing nemen als de archeologienota waarvan akte is genomen is bezorgd. Als er geen archeologienota waarvan akte is genomen is bezorgd voor het verstrijken van de termijn, vermeld in paragraaf 1 tot en met 3, dan moet de omgevingsvergunning worden geweigerd.
```

### flemish-permit-decree-2014 p-76e4c6d4c5ae51654ebc23b9 (context by lk-9a679cc0-65bd-4581-98f5-96e2351f7695)

```text
§6. Een vergunning voor aanvragen met aanleg, wijziging, verplaatsing of opheffing van een gemeenteweg kan pas verleend worden na goedkeuring over de aanleg, wijziging, verplaatsing of opheffing van de gemeenteweg door de gemeenteraad overeenkomstig artikel 31.
Als de gemeenteraad de aanleg, wijziging, verplaatsing of opheffing niet heeft goedgekeurd, dan wordt de omgevingsvergunning geweigerd.
```

### flemish-permit-decree-2014 p-8c9c0d4eed013ddfb5ec081b (context by lk-9a679cc0-65bd-4581-98f5-96e2351f7695)

```text
§2. Als geen beslissing is genomen binnen de vastgestelde termijn, wordt de omgevingsvergunning geacht te zijn geweigerd.
```

### flemish-permit-decree-2014 p-a77a479231826045aa2c6cc5 (cited by lk-9a679cc0-65bd-4581-98f5-96e2351f7695)

```text
§3. De bevoegde overheid kan over een vergunningsaanvraag als vermeld in artikel 5.4.1 en 5.4.2 van het Onroerenderfgoeddecreet van 12 juli 2013, waarbij een gemelde archeologienota werd toegevoegd bij de aanvraag, maar een beslissing nemen als de archeologienota waarvan akte is genomen is bezorgd. Als er geen archeologienota waarvan akte is genomen is bezorgd voor het verstrijken van de termijn, vermeld in paragraaf 1, dan moet de omgevingsvergunning worden geweigerd.
```

### flemish-permit-decree-2014 p-a3e48f4ba13b6778a0ebb9ff (context by lk-9a679cc0-65bd-4581-98f5-96e2351f7695)

```text
§4. Als de exploitatie van een IIOA stopgezet is of wordt overeenkomstig artikel 39, derde lid, van het decreet van 26 januari 2024 over de programmatische aanpak stikstof, wordt een vergunningsaanvraag voor de exploitatie van een veehouderij die betrekking heeft op een of meer van de percelen van de IIOA waarvoor de stopzetting geldt en die leidt tot een verhoging van de stikstofemissies na de stopzetting, geweigerd.
Een veehouderij als vermeld in het eerste lid is een vergunningsplichtige IIOA als vermeld in rubriek 9 van de indelingslijst van bijlage 1 bij titel II van het VLAREM, voor zover er dieren worden gehouden die behoren tot een diersoort die opgenomen is in de lijst, vermeld in artikel 27, §1, van het Mestdecreet van 22 december 2006.
```

### flemish-permit-decree-2014 p-6c370962acb60aab9b1f43be (context by lk-9a679cc0-65bd-4581-98f5-96e2351f7695)

```text
§4. Artikel 33, 34, 47 en 48 zijn van overeenkomstige toepassing op de beslissing.
```

### flemish-permit-decree-2014 p-5fa12f6fa730a830228e15f3 (cited by lk-9a679cc0-65bd-4581-98f5-96e2351f7695)

```text
§5. De bevoegde overheid kan over een vergunningsaanvraag als vermeld in artikel 5.4.1 en 5.4.2 van het Onroerenderfgoeddecreet van 12 juli 2013, waarbij een gemelde archeologienota werd toegevoegd bij de aanvraag, maar een beslissing nemen als de archeologienota waarvan akte is genomen is bezorgd. Als er geen archeologienota waarvan akte is genomen is bezorgd voor het verstrijken van de termijn, vermeld in paragraaf 1 tot en met 3, dan moet de omgevingsvergunning worden geweigerd.
```

### flemish-permit-decree-2014 p-9d6194507b1bd2ca50552488 (context by lk-9a679cc0-65bd-4581-98f5-96e2351f7695)

```text
§6. Een vergunning voor aanvragen met aanleg, wijziging, verplaatsing of opheffing van een gemeenteweg kan in beroep pas verleend worden na de goedkeuring van de aanleg, wijziging, verplaatsing of opheffing van de gemeenteweg door de gemeenteraad, met toepassing van artikel 31.
Als de gemeenteraad de aanleg, wijziging, verplaatsing of opheffing niet heeft goedgekeurd, of als de Vlaamse Regering de beslissing heeft vernietigd met toepassing van artikel 31/1, wordt de omgevingsvergunning in beroep geweigerd.
```

### flemish-permit-decree-2014 p-f0046b67956f7b92789e26e3 (context by lk-9a679cc0-65bd-4581-98f5-96e2351f7695)

```text
Als de bevoegde overheid, vermeld in artikel 15 of artikel 52, vaststelt dat een onregelmatigheid die kan leiden tot een vernietiging van de beslissing, is begaan, kan ze de onregelmatigheid herstellen. De bevoegde overheid, vermeld in artikel 52, kan ook van die mogelijkheid gebruikmaken om onregelmatigheden te herstellen die de bevoegde overheid, vermeld in artikel 15, heeft begaan.
De bevoegde overheid kan in voorkomend geval:
1° een nieuw openbaar onderzoek organiseren;
2° het advies van de omgevingsvergunningscommissie, vermeld in artikel 16, § 1, of de adviezen, vermeld in artikel 24, artikel 42 of artikel 59, alsnog, dan wel een tweede keer inwinnen.
```

### flemish-permit-decree-2014 p-1dd1060a16d434ee26a4d8d2 (cited by lk-9a679cc0-65bd-4581-98f5-96e2351f7695)

```text
§1. De bevoegde overheid, vermeld in artikel 15, neemt een beslissing over een vergunningsaanvraag binnen een termijn van:
1° honderdenvijf dagen als geen advies van een omgevingsvergunningscommissie vereist is;
2° honderdtwintig dagen als een advies van een omgevingsvergunningscommissie vereist is.
```

### flemish-permit-decree-2014 p-0c200269f70319e1d1e85938 (cited by lk-9a679cc0-65bd-4581-98f5-96e2351f7695)

```text
§2. De termijnen, vermeld in paragraaf 1, worden van rechtswege eenmalig met zestig dagen verlengd in de volgende gevallen:
1° als met toepassing van artikel 30, derde lid, een openbaar onderzoek georganiseerd wordt;
2° als toepassing wordt gemaakt van de administratieve lus, vermeld in artikel 13;
3° als de vergunningsaanvraag de aanleg, wijziging, verplaatsing of opheffing van een gemeenteweg omvat waarover de gemeenteraad beslissingsbevoegdheid heeft.
De mededeling van de termijnverlenging wordt aan de aanvrager verzonden vóór de einddatum van de normale beslissingstermijn.
```

### flemish-permit-decree-2014 p-d1588154ee4060d3068365af (context by lk-9a679cc0-65bd-4581-98f5-96e2351f7695)

```text
§3. De termijnen, vermeld in paragraaf 1, gaan altijd in op de dag na de datum dat de vergunningsaanvraag ontvankelijk en volledig wordt verklaard of, bij ontstentenis van een beslissing daarover, de dertigste dag na de datum waarop de aanvraag is ingediend hetzij na de ontvangst van de ontbrekende gegevens of documenten.
```

### flemish-permit-decree-2014 p-3188a82876cc4636881d9417 (context by lk-9a679cc0-65bd-4581-98f5-96e2351f7695)

```text
§8. Als de exploitatie van een IIOA stopgezet is of wordt overeenkomstig artikel 39, derde lid, van het decreet van 26 januari 2024 over de programmatische aanpak stikstof, wordt een vergunning voor de exploitatie van een veehouderij die betrekking heeft op een of meer van de percelen van de IIOA waarvoor de stopzetting geldt en die leidt tot een verhoging van de stikstofemissies, na de stopzetting geweigerd.
Een veehouderij als vermeld in het eerste lid is een vergunningsplichtige IIOA als vermeld in rubriek 9 van de indelingslijst van bijlage 1 bij titel II van het VLAREM, voor zover er dieren worden gehouden die behoren tot een diersoort die opgenomen is in de lijst, vermeld in artikel 27, §1, van het Mestdecreet van 22 december 2006.
```

### flemish-permit-decree-2014 p-f9274dbbcf961708418b994e (cited by lk-9a679cc0-65bd-4581-98f5-96e2351f7695)

```text
§1. De bevoegde overheid, vermeld in artikel 15, neemt een beslissing over een vergunningsaanvraag binnen een termijn van zestig dagen.
De termijn gaat altijd in op de dag na de datum dat de vergunningsaanvraag ontvankelijk en volledig wordt verklaard of, bij ontstentenis van een beslissing daarover, de dertigste dag na de datum waarop de aanvraag is ingediend hetzij na de ontvangst van de ontbrekende gegevens of documenten.
```

### flemish-permit-decree-2014 p-0ed72058c13c007c47c4b1c8 (context by lk-9a679cc0-65bd-4581-98f5-96e2351f7695)

```text
In beroep kunnen wijzigingen aan de vergunningsaanvraag worden aangebracht. Daarbij kunnen ook gegevens of documenten aan het aanvraagdossier worden toegevoegd, of kunnen gegevens of documenten van het aanvraagdossier worden gewijzigd of vervangen.
Het openbaar onderzoek over de gewijzigde vergunningsaanvraag is niet vereist als aan de volgende voorwaarden is voldaan:
1° de wijzigingen doen geen afbreuk aan de bescherming van de mens of het milieu of de goede ruimtelijke ordening;
2° de wijzigingen komen tegemoet aan de adviezen of aan de standpunten, opmerkingen en bezwaren die tijdens het openbaar onderzoek zijn ingediend;
3° de wijzigingen brengen kennelijk geen schending van de rechten van derden met zich mee.
Als niet voldaan is aan de voorwaarden, vermeld in het tweede lid, kan de bevoegde overheid, vermeld in artikel 52, beslissen om over de gewijzigde vergunningsaanvraag een openbaar onderzoek te organiseren. In voorkomend geval wint ze het advies van de omgevingsvergunningscommissie, vermeld in artikel 16, § 1, of de adviezen, vermeld in artikel 59, alsnog, dan wel een tweede keer in.
Als niet voldaan is aan de voorwaarden, vermeld in het tweede lid, en de bevoegde overheid geen openbaar onderzoek heeft georganiseerd over de gewijzigde vergunningsaanvraag, houdt deze overheid bij haar beslissing geen rekening met de wijzigingen aan de vergunningsaanvraag.
```

### flemish-permit-decree-2014 p-2390d1505751b65120a93aa3 (cited by lk-9a679cc0-65bd-4581-98f5-96e2351f7695)

```text
§1. De bevoegde overheid, vermeld in artikel 52, neemt een definitieve beslissing over de vergunningsaanvraag binnen een termijn van:
1° honderdtwintig dagen als de aanvraag in eerste administratieve aanleg overeenkomstig de gewone vergunningsprocedure behandeld werd;
2° zestig dagen als de aanvraag in eerste administratieve aanleg overeenkomstig de vereenvoudigde vergunningsprocedure behandeld werd.
```

### flemish-permit-decree-2014 p-fa6f21db0e855a01bb7fcdb2 (cited by lk-9a679cc0-65bd-4581-98f5-96e2351f7695)

```text
§2. Met behoud van de toepassing van paragraaf 2/1 wordt de beslissingstermijn van rechtswege eenmalig met zestig dagen verlengd in de volgende gevallen:
1° als met toepassing van artikel 64, derde lid, een openbaar onderzoek georganiseerd wordt;
2° als toepassing wordt gemaakt van de administratieve lus, vermeld in artikel 13;
3° als de vergunningsaanvraag de aanleg, wijziging, verplaatsing of opheffing van een gemeenteweg omvat waarover de gemeenteraad beslissingsbevoegdheid heeft en de gemeenteraad in de loop van de beroepsprocedure samengeroepen wordt met toepassing van artikel 65.
De mededeling van de termijnverlenging wordt aan de aanvrager en de beroepsindiener verzonden vóór de einddatum van de beslissingstermijn.
§2/1. Met behoud van de toepassing van paragraaf 2 wordt de beslissingstermijn op gemotiveerd verzoek van de vergunningsaanvrager eenmalig met zestig dagen verlengd.
De mededeling van de termijnverlenging wordt aan de aanvrager en de beroepsindiener verzonden vóór de einddatum van de beslissingstermijn.
§2/2. Met behoud van de toepassing van paragraaf 2 of paragraaf 2/1 wordt de beslissingstermijn van rechtswege opgeschort zolang de Vlaamse Regering geen beslissing heeft genomen over het georganiseerde administratieve beroep tegen de beslissing van de gemeenteraad, vermeld in artikel 31/1.
```

### flemish-permit-decree-2014 p-0f77dcbe07519063462cf1d1 (context by lk-9a679cc0-65bd-4581-98f5-96e2351f7695)

```text
§3. De termijnen, vermeld in paragraaf 1, gaan altijd in op de dag na de datum dat het laatste beroep ontvankelijk en volledig wordt verklaard of, bij ontstentenis van een beslissing daarover, de dertigste dag na de datum waarop het laatste beroep is ingediend hetzij na de ontvangst van de ontbrekende gegevens of documenten, waarbij de meest recente datum geldt.
Als geen beslissing is genomen binnen de vastgestelde of in voorkomend geval verlengde termijn, wordt het beroep of worden de beroepen geacht te zijn afgewezen en wordt de bestreden beslissing als definitief aanzien.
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

