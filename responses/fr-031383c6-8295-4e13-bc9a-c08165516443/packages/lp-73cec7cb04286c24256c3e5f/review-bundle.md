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
  "seconds": 9.4,
  "detail": "run by the remote factory executor at 139066c3ebfbeb4de67296d5b8b9b3cf631b372f"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 3.9,
  "detail": "run by the remote factory executor at 139066c3ebfbeb4de67296d5b8b9b3cf631b372f"
 }
]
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

## lk-5af706ec-9856-4523-a1bf-4cf1ef270479

- inputSha256: `24801f72f4aed03e47a25886c22d51e9af5bc3b081d79caa7c07bf869cbf46ca`
- dependencyDigests: `{"lk-c4bc925b-7c05-44fb-bc5a-5a78f7ea177e": "7ac71cc125bd883dc731433568bd6366912dd29c6f3f2ce41278f37ce2893132"}`
- passages: flemish-permit-government-decree-2015/p-ea88ce358a89afbddf8f88a2 (context), flemish-permit-government-decree-2015/p-b033d1d21b53676655cc739a (cited), flemish-permit-government-decree-2015/p-e66cd6e0167741ef6015116b (context), flemish-permit-decree-2014/p-319ec940cf677ae41494fea4 (context), flemish-permit-decree-2014/p-0ac10a81ee6d0f7df915f403 (cited), flemish-permit-decree-2014/p-75a23442e2d54ae00cf79261 (context), flemish-permit-government-decree-2015/p-9e1a160f714581b77db80b9a (context), flemish-permit-government-decree-2015/p-229b4b0566810472f3d7fdc1 (cited), flemish-permit-government-decree-2015/p-d69ec717258dcd9637287594 (context), flemish-permit-government-decree-2015/p-825fd0b2601c75e4fd8f2f5d (context), flemish-permit-government-decree-2015/p-b6677041dea1428e79672609 (cited), flemish-permit-government-decree-2015/p-dc6660a88973b1c7f5d8e525 (context), flemish-permit-government-decree-2015/p-6c6a36b30db567d42a2e1770 (context), flemish-permit-government-decree-2015/p-2931f830d6ad47f466890cc0 (cited), flemish-permit-government-decree-2015/p-210790d469a8215ad33e1a72 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5af706ec-9856-4523-a1bf-4cf1ef270479","kind":"obligation","title":"Flemish Environmental Permit Government Decree 2015, art. 153/1 (version from 3 November 2020): applying art. 14/1, fifth paragraph, and by way of derogation from art. 14/1, second paragraph, of the decree of 25 April 2014, notifications (meldingen) are filed digitally; art. 14/1, third paragraph, of that decree lets dossiers that may be filed in French under the language legislation be filed on paper or digitally, and notification form OV-07 states that exception for notifications","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-permit-government-decree-2015","passageId":"p-b033d1d21b53676655cc739a","versionId":"1406315","versionStart":"2020-11-03","quote":"Met toepassing van artikel 14/1, vijfde lid, en in afwijking van artikel 14/1, tweede lid, van het decreet van 25 april 2014, worden meldingen digitaal ingediend."},{"id":"e2","sourceId":"flemish-permit-decree-2014","passageId":"p-0ac10a81ee6d0f7df915f403","versionId":"1479317","versionStart":"2023-08-18","versionEnd":"2999-12-31","quote":"De volgende aanvragen, verzoeken of ambtshalve initiatieven of meldingen worden digitaal ingediend: aanvragen, verzoeken of ambtshalve initiatieven of meldingen met betrekking tot:\n1° Vlaamse projecten;\n2° provinciale projecten;\n3° projecten die niet zijn vrijgesteld van de medewerking van een architect;\n4° de exploitatie van een ingedeelde inrichting of activiteit;\n5° het verkavelen van gronden;\n6° het bijstellen van een omgevingsvergunning voor het verkavelen van gronden, als deze bijstelling een wijziging van de kavelgrenzen inhoudt."},{"id":"e3","sourceId":"flemish-permit-decree-2014","passageId":"p-0ac10a81ee6d0f7df915f403","versionId":"1479317","versionStart":"2023-08-18","versionEnd":"2999-12-31","quote":"In afwijking van het tweede lid mogen deze dossiers analoog of digitaal worden ingediend als deze met toepassing van de geldende taalwetgeving in het Frans mogen worden ingediend."},{"id":"e4","sourceId":"flemish-permit-decree-2014","passageId":"p-0ac10a81ee6d0f7df915f403","versionId":"1479317","versionStart":"2023-08-18","versionEnd":"2999-12-31","quote":"De Vlaamse Regering kan de lijst, opgenomen in het tweede lid, wijzigen."},{"id":"e5","sourceId":"flemish-permit-government-decree-2015","passageId":"p-229b4b0566810472f3d7fdc1","versionId":"1534556","versionStart":"2025-12-01","quote":"De regelgeving bepaalt dat alle meldingen digitaal moeten worden ingediend."},{"id":"e6","sourceId":"flemish-permit-government-decree-2015","passageId":"p-229b4b0566810472f3d7fdc1","versionId":"1534556","versionStart":"2025-12-01","quote":"In afwijking hierop mogen deze meldingen analoog of digitaal worden ingediend als deze met toepassing van de geldende taalwetgeving in het Frans mogen worden ingediend (in faciliteitengemeenten)."},{"id":"e7","sourceId":"flemish-permit-government-decree-2015","passageId":"p-b6677041dea1428e79672609","versionId":"1313490","versionStart":"2017-04-01","quote":"Een aanvraag, verzoek, melding of beroep in het kader van de procedures, vermeld in artikel 147, kan digitaal ingediend worden via het omgevingsloket."},{"id":"e8","sourceId":"flemish-permit-government-decree-2015","passageId":"p-2931f830d6ad47f466890cc0","versionId":"1283763","versionStart":"2017-02-23","quote":"De procedures, vermeld in het eerste lid, betreffen :\n1° ...;\n2° de vergunningsprocedure, in eerste en laatste administratieve aanleg, vermeld in hoofdstuk 2 en 3 van het voormelde decreet;\n3° de meldingsprocedure, vermeld in hoofdstuk 10 van het voormelde decreet;"},{"id":"e9","sourceId":"flemish-permit-government-decree-2015","passageId":"p-2931f830d6ad47f466890cc0","versionId":"1283763","versionStart":"2017-02-23","quote":"7° de meldingsprocedure, vermeld in artikel 97 en 98."},{"id":"e10","sourceId":"flemish-permit-government-decree-2015","passageId":"p-2931f830d6ad47f466890cc0","versionId":"1283763","versionStart":"2017-02-23","quote":"De Vlaamse overheid stelt het omgevingsloket ter beschikking dat toegang geeft tot het uitwisselingsplatform."}],"actor":{"text":"A person filing a notification (melding) under the decree of 25 April 2014.","evidenceIds":["e1"]},"action":{"text":"Files the notification digitally.","evidenceIds":["e1"]},"conditions":[{"text":"Art. 14/1, second paragraph, of the decree of 25 April 2014 lists the applications, requests, initiatives and notifications that are filed digitally; the fifth paragraph lets the Flemish Government change that list, and art. 153/1 uses that power for all notifications.","evidenceIds":["e1","e2","e4"]},{"text":"Art. 154: an application, request, notification or appeal in the procedures listed in art. 147 can be filed digitally through the omgevingsloket; art. 147 lists among them the notification procedure 'vermeld in hoofdstuk 10 van het voormelde decreet' and that of arts. 97 and 98, and the omgevingsloket gives access to the exchange platform.","evidenceIds":["e7","e8","e9","e10"]}],"exceptions":[{"text":"Art. 14/1, third paragraph, of the decree of 25 April 2014: by way of derogation from the second paragraph, these dossiers may be filed on paper or digitally when they may be filed in French under the applicable language legislation. Art. 153/1 derogates only from the second paragraph; notification form OV-07 (annexed to this decree, version from 1 December 2025) states that notifications that may be filed in French (facility municipalities) may be filed on paper or digitally.","evidenceIds":["e3","e5","e6"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Flemish Government decree of 27 November 2015 implementing the Environmental Permit Decree of 25 April 2014 (SHA-256 e59bf004…); art. 153/1 is shown in its version from 3 November 2020. Whether that text is still the version in force on 9 December 2026, and any later amendment, was not verified.","Art. 14/1 of the decree of 25 April 2014 was read in its version from 18 August 2023 (passage p-0ac10a81…). That its third paragraph also covers the notifications that art. 153/1 adds to the second-paragraph list is how form OV-07 reads it; art. 153/1 does not say so itself. The archive also lists a future version of art. 14/1 without a fixed start date (shown as 3000-01-01) under which all applications and notifications regulated in that decree are filed digitally and the French-language derogation does not appear; its commencement is unknown. Which works or installations require a notification was not examined.","LR5 improvement 2026-12-23: added the French-language derogation of art. 14/1, third paragraph, of the decree of 25 April 2014, the list power of its fifth paragraph, arts. 147 and 154 and the future version of art. 14/1, after the INITIAL_REVIEW findings of claude-w25-rev-a, claude-w25-rev-b and chatgpt-20261220-1724-lr7c-f93b. Merged lk-865e9157-4875-415e-835c-46423b671297 (the same rule taken from the text of form OV-07) into this record and carried over its quotations of the form's digital-filing sentence and French-language exception as form text. The form's structured-fields instruction was not carried over: it is a general form instruction, not part of art. 153/1.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"DEPENDS_ON","target":"lk-c4bc925b-7c05-44fb-bc5a-5a78f7ea177e","evidenceIds":["e1","e2","e3","e4"],"note":"Art. 153/1 applies art. 14/1, fifth paragraph, and derogates from its second paragraph; art. 14/1, recorded in the target, holds the list and the French-language derogation."},{"type":"MERGED_FROM","target":"lk-865e9157-4875-415e-835c-46423b671297","evidenceIds":["e5","e6"],"note":"lk-865e9157-4875-415e-835c-46423b671297 stated the same digital-filing rule and the French-language exception from the text of notification form OV-07 (version from 1 December 2025); its two form quotations are carried over as e5 and e6 and the record is merged into this one."}]}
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

## lk-c4bc925b-7c05-44fb-bc5a-5a78f7ea177e

- inputSha256: `7ac71cc125bd883dc731433568bd6366912dd29c6f3f2ce41278f37ce2893132`
- dependencyDigests: `{}`
- passages: flemish-permit-decree-2014/p-319ec940cf677ae41494fea4 (context), flemish-permit-decree-2014/p-0ac10a81ee6d0f7df915f403 (cited), flemish-permit-decree-2014/p-75a23442e2d54ae00cf79261 (context), flemish-permit-government-decree-2015/p-ea88ce358a89afbddf8f88a2 (context), flemish-permit-government-decree-2015/p-b033d1d21b53676655cc739a (cited), flemish-permit-government-decree-2015/p-e66cd6e0167741ef6015116b (context)

```json
{"schemaVersion":"1.1.0","id":"lk-c4bc925b-7c05-44fb-bc5a-5a78f7ea177e","kind":"obligation","title":"Environmental Permit Decree art. 14/1 (version from 18 August 2023), with art. 153/1 of the Flemish Government decree of 27 November 2015 (version from 3 November 2020): applications, requests, ex officio initiatives and notifications concerning Flemish or provincial projects, projects not exempt from an architect's cooperation, the operation of a classified installation or activity, the subdivision of land and subdivision changes that alter plot boundaries are filed digitally, and art. 153/1 makes all notifications digital; dossiers that may be filed in French under the language legislation may be filed on paper or digitally; when the authority finds that parts of a paper application, request, notification or administrative appeal were drafted digitally, it may ask the applicant, requester, notifier or appellant to provide them digitally, and they comply without delay","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-permit-decree-2014","passageId":"p-0ac10a81ee6d0f7df915f403","versionId":"1479317","versionStart":"2023-08-18","versionEnd":"2999-12-31","quote":"De volgende aanvragen, verzoeken of ambtshalve initiatieven of meldingen worden digitaal ingediend: aanvragen, verzoeken of ambtshalve initiatieven of meldingen met betrekking tot:\n1° Vlaamse projecten;\n2° provinciale projecten;\n3° projecten die niet zijn vrijgesteld van de medewerking van een architect;\n4° de exploitatie van een ingedeelde inrichting of activiteit;\n5° het verkavelen van gronden;\n6° het bijstellen van een omgevingsvergunning voor het verkavelen van gronden, als deze bijstelling een wijziging van de kavelgrenzen inhoudt."},{"id":"e2","sourceId":"flemish-permit-decree-2014","passageId":"p-0ac10a81ee6d0f7df915f403","versionId":"1479317","versionStart":"2023-08-18","versionEnd":"2999-12-31","quote":"In afwijking van het tweede lid mogen deze dossiers analoog of digitaal worden ingediend als deze met toepassing van de geldende taalwetgeving in het Frans mogen worden ingediend."},{"id":"e3","sourceId":"flemish-permit-decree-2014","passageId":"p-0ac10a81ee6d0f7df915f403","versionId":"1479317","versionStart":"2023-08-18","versionEnd":"2999-12-31","quote":"Als de bevoegde overheid vaststelt dat bepaalde stukken van een analoog ingediende aanvraag, verzoek, melding of administratief beroep digitaal zijn opgesteld, dan kan zij de aanvrager, verzoeker, melder of beroepsindiener verzoeken deze stukken digitaal te bezorgen. Dezen gaan onverwijld op een dergelijk verzoek in."},{"id":"e4","sourceId":"flemish-permit-government-decree-2015","passageId":"p-b033d1d21b53676655cc739a","versionId":"1406315","versionStart":"2020-11-03","quote":"Met toepassing van artikel 14/1, vijfde lid, en in afwijking van artikel 14/1, tweede lid, van het decreet van 25 april 2014, worden meldingen digitaal ingediend."},{"id":"e5","sourceId":"flemish-permit-decree-2014","passageId":"p-0ac10a81ee6d0f7df915f403","versionId":"1479317","versionStart":"2023-08-18","versionEnd":"2999-12-31","quote":"De Vlaamse Regering kan de lijst, opgenomen in het tweede lid, wijzigen. Zij kan ook nadere regels uitwerken in geval van onbeschikbaarheid wegens technische storingen van het door Vlaanderen ter beschikking gestelde digitaal systeem, en hierbij de termijnen van de procedures, vermeld in dit decreet, opschorten of verlengen voor de duur van de technische storingen."}],"actor":{"text":"Applicant, requester or notifier in an environmental permit procedure, the authority for ex officio initiatives, and, for the request to provide digitally drafted documents, also a person who filed an administrative appeal on paper.","evidenceIds":["e1","e3"]},"action":{"text":"Files the listed applications, requests, ex officio initiatives and notifications digitally; notifications are filed digitally in all cases under art. 153/1 of the Government decree of 27 November 2015.","evidenceIds":["e1","e4"]},"conditions":[{"text":"Art. 153/1 of the Flemish Government decree of 27 November 2015 (version from 3 November 2020), applying art. 14/1, fifth paragraph, and by way of derogation from its second paragraph, requires notifications (meldingen) to be filed digitally, beyond the categories of the list; see lk-5af706ec-9856-4523-a1bf-4cf1ef270479.","evidenceIds":["e4"]},{"text":"The Flemish Government may change the list of the second paragraph (fifth paragraph of art. 14/1), and may set further rules for outages of the digital system, suspending or extending procedural periods for their duration; these are enabling powers, not automatic effects.","evidenceIds":["e5"]}],"exceptions":[{"text":"Dossiers that may be filed in French under the language legislation may be filed on paper or digitally.","evidenceIds":["e2"]}],"timing":[{"text":"When the authority asks, the applicant, requester, notifier or appellant who filed on paper provides the digitally drafted documents digitally without delay (onverwijld).","evidenceIds":["e3"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Environmental Permit Decree of 25 April 2014 (omgevingsvergunningsdecreet, SHA-256 1871f4e8…). Art. 14/1 is shown in its version from 18 August 2023 (Codex version 1479317). Whether these versions are still the ones in force on 9 December 2026, and any later amendment, was not verified.","Art. 153/1 refers to the fifth paragraph of art. 14/1, which in the version from 18 August 2023 is read as the Government's power to change the list (e5); whether the French-language paper option of the third paragraph still applies to notifications made digital by art. 153/1 is not settled by the texts read. The Government may also set rules for outages of the digital system and then suspend or extend procedural periods; this is an enabling power, not an automatic extension, and the implementing rules were not researched.","The archive also holds a future version of art. 14/1 (Codex version 1513320) with start date 3000-01-01, the publisher's placeholder for a date still to be set, under which all applications and notifications regulated by the decree are filed digitally; it is not covered here.","The digital system (the Omgevingsloket) and the Flemish Government's further rules were not researched; the Government may change the list. Which projects are exempt from an architect's cooperation is set by other rules (architect-exemption decree).","For Flie: Flie does not file permit applications; a project may hold the company's reference to an Omgevingsloket dossier as office data.","LR5 improvement 2026-12-23: after a GPT-6.2 initial review (gpt62-lr7c-20261220-1724-6f9c) and two blind Opus initial reviews (claude-w25-rev-a and -b), the actor now includes ex officio initiatives and the appellant named in the fourth paragraph, art. 153/1 of the Government decree (all notifications digital) is added with a cross-reference, the outage power is stated as enabling only, and the future placeholder version is named.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-d00297ce-8b00-49bd-b636-0989a40a2161

- inputSha256: `2a7914bf3ce09927e33b109f35dd2c50854d035be5aecb5b6ef3c8dbc1d97b90`
- dependencyDigests: `{}`
- passages: flemish-permit-decree-2014/p-91bef2037fdc781c4c7f8a9b (context), flemish-permit-decree-2014/p-aaf7a43a8c67347255d1795a (cited), flemish-permit-decree-2014/p-6013a581d810fb30d3308212 (cited), flemish-permit-decree-2014/p-46771a9dc3f2b05ce4723aa3 (context), flemish-permit-decree-2014/p-486431e605800772d58b67e5 (context), flemish-permit-decree-2014/p-61b929ef99b3b85b3066adb3 (cited), flemish-permit-decree-2014/p-2fee2248ac7d0e19526ef05a (context)

```json
{"schemaVersion":"1.1.0","id":"lk-d00297ce-8b00-49bd-b636-0989a40a2161","kind":"deadline","title":"Environmental Permit Decree arts. 111 (version from 3 November 2020) and 112: the competent authority checks whether notified acts or an operation are subject to notification and not prohibited, and decides within twenty days if the notification concerns only a third-class operation and within thirty days in other cases, counted from the day after the notification; if no decision is taken and notified in time, the notification is deemed acknowledged; the project may be carried out from the day after service of the acknowledgement (meldingsakte) or after the decision period expires, and the lapse rules of arts. 99 and 101 apply to the acknowledgement","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-permit-decree-2014","passageId":"p-aaf7a43a8c67347255d1795a","versionId":"1376588","versionStart":"2020-11-03","versionEnd":"2999-12-31","quote":"De bevoegde overheid, vermeld in artikel 107, gaat na of de gemelde handelingen of exploitatie meldingsplichtig zijn of niet verboden zijn bij of krachtens:\n1° artikel 5.4.3, § 3, van het DABM;\n2° artikel 4.2.2, § 1, en artikel 4.2.4 van de VCRO."},{"id":"e2","sourceId":"flemish-permit-decree-2014","passageId":"p-aaf7a43a8c67347255d1795a","versionId":"1376588","versionStart":"2020-11-03","versionEnd":"2999-12-31","quote":"De bevoegde overheid, vermeld in artikel 107, neemt een beslissing over de melding binnen een termijn van:\n1° twintig dagen als de melding louter betrekking heeft op de exploitatie van een ingedeelde inrichting of activiteit van de derde klasse;\n2° dertig dagen in alle andere gevallen."},{"id":"e3","sourceId":"flemish-permit-decree-2014","passageId":"p-aaf7a43a8c67347255d1795a","versionId":"1376588","versionStart":"2020-11-03","versionEnd":"2999-12-31","quote":"De termijnen, vermeld in het tweede lid, gaan in op de dag na de datum van de melding."},{"id":"e4","sourceId":"flemish-permit-decree-2014","passageId":"p-aaf7a43a8c67347255d1795a","versionId":"1376588","versionStart":"2020-11-03","versionEnd":"2999-12-31","quote":"Als geen beslissing is genomen en ter kennis gebracht aan de persoon die de melding heeft verricht binnen de termijn, vermeld in het tweede lid, wordt de melding geacht te zijn geakteerd."},{"id":"e5","sourceId":"flemish-permit-decree-2014","passageId":"p-6013a581d810fb30d3308212","versionId":"1376589","versionStart":"2020-11-03","quote":"Het project mag worden uitgevoerd of geëxploiteerd de dag na de datum van de betekening van de meldingsakte dan wel de dag na het verstrijken van de beslissingstermijn als de melding geacht wordt te zijn geakteerd."},{"id":"e6","sourceId":"flemish-permit-decree-2014","passageId":"p-6013a581d810fb30d3308212","versionId":"1376589","versionStart":"2020-11-03","quote":"De vervalregeling, vermeld in artikel 99 en 101, is van overeenkomstige toepassing op de meldingsakte."},{"id":"e7","sourceId":"flemish-permit-decree-2014","passageId":"p-61b929ef99b3b85b3066adb3","versionId":"1254650","versionStart":"2017-02-23","versionEnd":"2999-12-31","quote":"De exploitant van een ingedeelde inrichting of activiteit die meldingsplichtig is geworden door aanvulling of wijziging van de indelingslijst, deelt binnen een termijn van zes maanden te rekenen vanaf de dag na de datum van de inwerkingtreding van die aanvulling of wijziging het bestaan van de exploitatie mee aan de bevoegde overheid, vermeld in artikel 107.\nIn afwijking van artikel 112 mag de exploitatie worden voortgezet."},{"id":"e8","sourceId":"flemish-permit-decree-2014","passageId":"p-aaf7a43a8c67347255d1795a","versionId":"1376588","versionStart":"2020-11-03","versionEnd":"2999-12-31","quote":"Deze overheid stelt de persoon die de melding heeft verricht binnen dezelfde termijn daarvan in kennis."}],"actor":{"text":"Person who made a notification (melding) of urban-development acts or of the operation of a classified installation or activity.","evidenceIds":["e4","e5"]},"action":{"text":"May carry out or operate the notified project only from the day after service of the acknowledgement, or from the day after the decision period expired if the notification is deemed acknowledged.","evidenceIds":["e5"]},"conditions":[{"text":"The competent authority mentioned in art. 107 checks whether the notified acts or operation 'meldingsplichtig zijn of niet verboden zijn' (are subject to notification or are not prohibited) under or by virtue of DABM art. 5.4.3, § 3, or VCRO arts. 4.2.2, § 1, and 4.2.4.","evidenceIds":["e1"]}],"exceptions":[{"text":"An operator whose classified installation or activity became notifiable through an addition to or change of the classification list informs the competent authority mentioned in art. 107 of the existing operation within six months counted from the day after the date of entry into force of that addition or change and, by way of derogation from art. 112, may continue it (art. 110).","evidenceIds":["e7"]}],"timing":[{"text":"Decision within twenty days for a notification concerning only a third-class classified installation or activity, thirty days in all other cases, counted from the day after the notification; the authority informs the notifier within the same period.","evidenceIds":["e2","e3","e8"]},{"text":"Without a decision taken and notified within that period, the notification is deemed acknowledged (geacht te zijn geakteerd).","evidenceIds":["e4"]},{"text":"The lapse rules of arts. 99 and 101 apply to the acknowledgement by analogy (art. 112, second paragraph); this covers the whole lapse regime of those articles, and how each lapse ground and suspension applies to a notification was not researched.","evidenceIds":["e6"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Environmental Permit Decree of 25 April 2014 (omgevingsvergunningsdecreet, SHA-256 1871f4e8…). Art. 111 is shown in its version from 3 November 2020 (Codex version 1376588) and art. 112 in its version from 3 November 2020 (Codex version 1376589, no end date given); art. 112 (p-6013a581d810fb30d3308212) is outside this batch and cited as context. Whether these versions are still the ones in force on 9 December 2026, and any later amendment, was not verified.","Art. 110 (p-61b929ef99b3b85b3066adb3, version from 23 February 2017, with a placeholder future version not covered here) is cited for the one derogation from art. 112 found in the chapter on notifications.","The archive also holds future versions of art. 110 (Codex version 1513573) and art. 111 (Codex version 1513574) with start date 3000-01-01, the publisher's placeholder for a date still to be set. The future art. 111 sets a single thirty-day decision period (no twenty-day period for third-class operations); the future art. 110 lets the operation continue, where applicable, until the notification is acknowledged instead of the present derogation from art. 112. They are not covered here.","Which urban-development acts require a notification instead of a permit is set by the Flemish Government (VCRO art. 4.2.2 as replaced by art. 297 of this decree) and was not researched here (the consolidated VCRO art. 4.2.2, version from 1 March 2026, is stated in lk-d693286c-20be-4ac9-8075-12d1a990b289); the notification-acts decree of 16 July 2010 is in another research batch.","For Flie: a site record could keep the notification date, the acknowledgement date or the computed end of the decision period as company-entered data; Flie must not treat a notification as acknowledged by itself.","LR5 improvement 2026-12-23: after a GPT-6.2 initial review (gpt62-lr7c-20261220-1724-6f9c) and two blind Opus initial reviews (claude-w25-rev-a and -b), the art. 110 exception now states its trigger (six months from the day after entry into force of the change of the classification list) and authority, the check of art. 111 keeps the text's 'or', the duty to inform within the same period is added, the art. 112 analogy is no longer reduced to the two-year start period, and the main differences of the future placeholder versions are stated.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-f25f2a8b-9b57-4754-989c-35c95b09a9ad

- inputSha256: `fc9a4c32c0060ba1d8fe84586062ae6aeacc08bbf7ab4183c845153f5312e361`
- dependencyDigests: `{}`
- passages: flemish-permit-decree-2014/p-988dc4c72408495f3856d134 (context), flemish-permit-decree-2014/p-e94f33cee78e11eff55837ee (cited), flemish-permit-decree-2014/p-09737c60d8985ff9d9cdce5a (context), flemish-permit-decree-2014/p-b61ad2b39abea164f53e6f87 (context), flemish-permit-decree-2014/p-07e8b00b06f43ccf494c63df (cited), flemish-permit-decree-2014/p-5d23a5c972c481915d0e78b4 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f25f2a8b-9b57-4754-989c-35c95b09a9ad","kind":"prohibition","title":"Environmental Permit Decree art. 55 (version from 23 February 2017): an organised administrative appeal suspends the execution of the contested decision until the day after service of the decision in last administrative instance; it does not suspend a permit for continued operation of a classified installation or activity applied for at least twelve months before the end date of the permit, a permit for operation after a trial period (art. 69), or a permit for an operation that became permit-bound through a change of the classification list","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-permit-decree-2014","passageId":"p-e94f33cee78e11eff55837ee","versionId":"1254580","versionStart":"2017-02-23","versionEnd":"2999-12-31","quote":"Het beroep schorst de uitvoering van de bestreden beslissing tot de dag na de datum van de betekening van de beslissing in laatste administratieve aanleg."},{"id":"e2","sourceId":"flemish-permit-decree-2014","passageId":"p-e94f33cee78e11eff55837ee","versionId":"1254580","versionStart":"2017-02-23","versionEnd":"2999-12-31","quote":"In afwijking van het eerste lid werkt het beroep niet schorsend ten aanzien van:\n1° de vergunning voor de verdere exploitatie van een ingedeelde inrichting of activiteit waarvoor ten minste twaalf maanden voor de einddatum van de omgevingsvergunning een vergunningsaanvraag is ingediend;\n2° de vergunning voor de exploitatie na een proefperiode als vermeld in artikel 69;\n3° de vergunning voor de exploitatie van een ingedeelde inrichting of activiteit die vergunningsplichtig is geworden door aanvulling of wijziging van de indelingslijst."},{"id":"e3","sourceId":"flemish-permit-decree-2014","passageId":"p-07e8b00b06f43ccf494c63df","versionId":"1254595","versionStart":"2017-02-23","versionEnd":"2999-12-31","quote":"§ 1. De bevoegde overheid kan voor de exploitatie van een ingedeelde inrichting of activiteit van een project waarvoor geen vergunningsplichtige stedenbouwkundige handeling is vereist, een omgevingsvergunning op proef verlenen voor minimaal zes maanden en ten hoogste twee jaar om na te gaan of de exploitatie na de proefperiode verder aanvaardbaar is voor de mens en het milieu."}],"actor":{"text":"Permit holder (or anyone relying on the contested decision) whose permit decision is contested by an organised administrative appeal.","evidenceIds":["e1"]},"action":{"text":"The contested decision cannot be executed while the appeal suspends it: the appeal suspends its execution until the day after the date of service of the decision in last administrative instance. Framing this as a prohibition addressed to the holder is a consequence of the suspensive effect, not the text's own wording.","evidenceIds":["e1"]},"conditions":[{"text":"The trial-period case refers to art. 69: a trial permit for the operation of a classified installation or activity of a project needing no permit-bound urban-development act, for at least six months and at most two years.","evidenceIds":["e3"]}],"exceptions":[{"text":"The appeal does not suspend a permit for continued operation applied for at least twelve months before the permit's end date, a permit for operation after a trial period, or a permit for an operation that became permit-bound through a change of the classification list.","evidenceIds":["e2"]}],"timing":[{"text":"Suspension lasts until the day after the date of service (betekening) of the decision in last administrative instance.","evidenceIds":["e1"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Environmental Permit Decree of 25 April 2014 (omgevingsvergunningsdecreet, SHA-256 1871f4e8…). Art. 55 is shown in its version from 23 February 2017 (Codex version 1254580). Whether these versions are still the ones in force on 9 December 2026, and any later amendment, was not verified.","The archive also holds a future version of art. 55 (Codex version 1513497) with start date 3000-01-01, the publisher's placeholder for a date still to be set; it keeps only the sentence that the administrative appeal suspends execution and no longer lists the three non-suspensive cases. The placeholder dates (start 3000-01-01, end 2999-12-31 of the present version) are not operative dates. The future text is not covered here.","The rule concerns only the execution of the decision contested by the appeal; it is not a general ban on other works. Who may appeal, the appeal period, effective filing and service (arts. 52 to 54 and the procedural rules) and any other legal constraint on starting works were not established here.","The appeal period and the persons who may appeal (arts. 52 to 54, among them the applicant, the concerned public and advisory bodies) were read as context but not cited; an annulment appeal to the Council for Permit Disputes is not covered by this article.","For Flie: a project may record that an appeal is pending, as company-entered information; Flie must not decide whether works may start.","LR5 improvement 2026-12-23: after a GPT-6.2 initial review (gpt62-lr7c-20261220-1724-6f9c) and two blind Opus initial reviews (claude-w25-rev-a and -b), the action now states the suspensive effect in the text's terms, the art. 69 trial permit is bound with evidence, the narrow scope is stated, and the future placeholder version's omission of the three derogations is named.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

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

### flemish-gipod-government-decree-2016 p-ffbc8ce116323716dfd7c969 (cited by lk-45f735c6-af76-4a60-a176-79aa2fbbd574)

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

### flemish-gipod-decree-2014 p-c07249f3d02846aeb6bb196c (context by lk-45f735c6-af76-4a60-a176-79aa2fbbd574)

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

### flemish-gipod-government-decree-2016 p-7d887c9cd3ff24e849571945 (context by lk-45f735c6-af76-4a60-a176-79aa2fbbd574, lk-5c91b920-3b2f-4e8e-89d9-40d31676e733)

```text
In dit artikel wordt verstaan onder Eigen Vermogen Digitaal Vlaanderen: het Eigen Vermogen Digitaal Vlaanderen, vermeld in artikel 7 van het decreet van 15 januari 2016 houdende de oprichting van het Eigen Vermogen Vlaanderen.
De leidend ambtenaar van het agentschap is belast, voor rekening van het Eigen Vermogen Digitaal Vlaanderen, met de vestiging en de uitvoerbaarverklaring van de bijdragen, vermeld in artikel 6, § 3, vijfde lid, van het GIPOD-decreet van 4 april 2014, en ook met de controle op de naleving van de verplichtingen voor de bijdragen.
Als de bijdrage, de verhoging, de interesten en het toebehoren niet binnen zestig dagen vanaf de datum van ontvangst zijn betaald, kan de leidend ambtenaar van het agentschap het dwangbevel dat de financieel verantwoordelijke heeft uitgevaardigd, viseren en uitvoerbaar verklaren.
De financieel verantwoordelijke is belast, voor rekening van het Eigen Vermogen Digitaal Vlaanderen, met de inning en de invordering van de bijdragen, vermeld in artikel 6, § 3, vijfde lid, van het voormelde decreet, en met de uitvaardiging van dwangbevelen, vermeld in artikel 6, § 3, achtste lid, van het voormelde decreet. De financieel verantwoordelijke kan de procedure in kortgeding inleiden als vermeld in artikel 6, § 3, elfde lid, van het voormelde decreet.
```

### flemish-permit-government-decree-2015 p-ea88ce358a89afbddf8f88a2 (context by lk-5af706ec-9856-4523-a1bf-4cf1ef270479, lk-c4bc925b-7c05-44fb-bc5a-5a78f7ea177e)

```text
De algemeen directeur kan alleen personen als waarnemende gemeentelijke omgevingsambtenaar aanwijzen die houder zijn van een diploma dat toegang geeft tot niveau A of B.
Daarnaast kan de algemeen directeur ook personen die houder zijn van een diploma dat toegang geeft tot niveau C, als waarnemende gemeentelijke omgevingsambtenaar aanwijzen. Deze personen moeten op het ogenblik van hun aanwijzing wel betrokken zijn bij de uitvoering van de gemeentelijke taken inzake ruimtelijke ordening of leefmilieu.
Een aanwijzing als waarnemend gemeentelijk omgevingsambtenaar kan maximaal achttien maanden duren.
```

### flemish-permit-government-decree-2015 p-b033d1d21b53676655cc739a (cited by lk-5af706ec-9856-4523-a1bf-4cf1ef270479, lk-c4bc925b-7c05-44fb-bc5a-5a78f7ea177e)

```text
Met toepassing van artikel 14/1, vijfde lid, en in afwijking van artikel 14/1, tweede lid, van het decreet van 25 april 2014, worden meldingen digitaal ingediend.
```

### flemish-permit-government-decree-2015 p-e66cd6e0167741ef6015116b (context by lk-5af706ec-9856-4523-a1bf-4cf1ef270479, lk-c4bc925b-7c05-44fb-bc5a-5a78f7ea177e)

```text
Melding van de overdracht van een vergunning voor de exploitatie van een ingedeelde inrichting of activiteit
OV-04-191001
/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
Waarvoor dient dit formulier?
U kunt met dit formulier een melding indienen van:
- de overdracht van een milieuvergunning;
- de overdracht van een omgevingsvergunning voor de exploitatie van een ingedeelde inrichting of activiteit.
Een loutere naamsverandering van een exploitant is geen overdracht en moet dus niet gemeld worden.
Hoe vult u dit formulier in?
De aanvraag bestaat uit:
een hoofdformulier: dit aanvraagformulier;
een nevenformulier: de addenda.
Bij sommige vragen wordt u doorverwezen naar addenda waar u een vraag moet beantwoorden of waar u gedetailleerde informatie krijgt over documenten die u bij uw aanvraag moet voegen. Als het omgevingsloket bij specifieke vragen alleen de mogelijkheid biedt om gestructureerde velden in te vullen, bent u verplicht die velden in te vullen. U mag die informatie niet elders opladen.
```

### flemish-permit-decree-2014 p-319ec940cf677ae41494fea4 (context by lk-5af706ec-9856-4523-a1bf-4cf1ef270479, lk-c4bc925b-7c05-44fb-bc5a-5a78f7ea177e)

```text
...
```

### flemish-permit-decree-2014 p-0ac10a81ee6d0f7df915f403 (cited by lk-5af706ec-9856-4523-a1bf-4cf1ef270479, lk-c4bc925b-7c05-44fb-bc5a-5a78f7ea177e)

```text
De procedures, vermeld in dit decreet, en de procedures die door dit decreet in andere decreten gewijzigd of ingevoerd worden, kunnen geheel of gedeeltelijk digitaal verlopen, conform de regels die de Vlaamse Regering bepaalt.
De volgende aanvragen, verzoeken of ambtshalve initiatieven of meldingen worden digitaal ingediend: aanvragen, verzoeken of ambtshalve initiatieven of meldingen met betrekking tot:
1° Vlaamse projecten;
2° provinciale projecten;
3° projecten die niet zijn vrijgesteld van de medewerking van een architect;
4° de exploitatie van een ingedeelde inrichting of activiteit;
5° het verkavelen van gronden;
6° het bijstellen van een omgevingsvergunning voor het verkavelen van gronden, als deze bijstelling een wijziging van de kavelgrenzen inhoudt.
In afwijking van het tweede lid mogen deze dossiers analoog of digitaal worden ingediend als deze met toepassing van de geldende taalwetgeving in het Frans mogen worden ingediend.
Als de bevoegde overheid vaststelt dat bepaalde stukken van een analoog ingediende aanvraag, verzoek, melding of administratief beroep digitaal zijn opgesteld, dan kan zij de aanvrager, verzoeker, melder of beroepsindiener verzoeken deze stukken digitaal te bezorgen. Dezen gaan onverwijld op een dergelijk verzoek in.
De Vlaamse Regering kan de lijst, opgenomen in het tweede lid, wijzigen. Zij kan ook nadere regels uitwerken in geval van onbeschikbaarheid wegens technische storingen van het door Vlaanderen ter beschikking gestelde digitaal systeem, en hierbij de termijnen van de procedures, vermeld in dit decreet, opschorten of verlengen voor de duur van de technische storingen.
De Vlaamse Regering kan nadere regels uitwerken in geval van onbeschikbaarheid wegens technische storingen van het interne digitale dossierbehandelingssysteem van een gemeente, een provincie of het Vlaamse Gewest, en hierbij de termijnen van de procedures, vermeld in dit decreet, opschorten of verlengen voor de duur van de technische storingen, voor een of meer gemeenten, voor een of meer provincies of voor het Vlaamse Gewest.
In dit artikel wordt onder intern digitaal dossierbehandelingssysteem ve staan: het digitale systeem waarmee de beslissingen van de bevoegde overheid worden voorbereid, genomen en afgehandeld.
```

### flemish-permit-decree-2014 p-75a23442e2d54ae00cf79261 (context by lk-5af706ec-9856-4523-a1bf-4cf1ef270479, lk-c4bc925b-7c05-44fb-bc5a-5a78f7ea177e)

```text
§1. De vergunningstermijn van een milieuvergunning of een omgevingsvergunning die werd verleend voor de exploitatie van een ingedeelde inrichting of activiteit, wordt verlengd tot en met 31 december 2024 als voldaan is aan de volgende voorwaarden:
1° de vergunning heeft betrekking op een ingedeelde inrichting of activiteit die stikstofemissies veroorzaakt;
2° de vergunningstermijn is:
a) verstreken in 2021 of 2022 en er werd ten minste vóór de einddatum van de vergunning een hernieuwingsaanvraag ingediend waarover nog geen definitieve beslissing werd genomen;
b) verstreken of verstrijkt in de loop van 2023 of 2024;
3° er wordt een verzoek tot verlenging van de vergunningstermijn bij de bevoegde overheid, vermeld in paragraaf 2, ingediend, die daar uitdrukkelijk akte van neemt conform paragraaf 2, eerste lid;
4° het verzoek tot verlenging van de vergunningstermijn wordt ingediend uiterlijk op de dag voor het verstrijken van de lopende vergunningstermijn.
Voor de vergunningen waarvan de vergunningstermijn is verstreken voor de inwerkingtreding van dit artikel of waarvan de vergunningstermijn verstrijkt uiter¬lijk op 31 januari 2024, kan het verzoek, in afwijking van het eerste lid, alsnog ingediend worden tot uiterlijk 1 maart 2024.
In afwijking van het eerste lid wordt de vergunningstermijn van een milieu-vergunning of een omgevingsvergunning die werd verleend voor de exploitatie van een ingedeelde inrichting of activiteit die stikstofemissies veroorzaakt en waarvan de vergunningstermijn al werd verlengd tot 31 december 2023, overeenkomstig artikel 394/2, zoals dat gold op de dag vóór de inwerkingtreding van het decreet van 22 december 2023 tot wijziging van het decreet van 25 april 2014 betreffende de omgevings¬vergunning, wat het invoeren van overgangsmaatregelen voor vergunningen in het kader van de Programmatische Aanpak Stikstof betreft, van rechtswege verlengd tot en met 31 december 2024.
```

### flemish-permit-government-decree-2015 p-9e1a160f714581b77db80b9a (context by lk-5af706ec-9856-4523-a1bf-4cf1ef270479)

```text
Het bevoegde bestuur onderzoekt de ontvankelijkheid en volledigheid van de vergunningsaanvraag.
De vergunningsaanvraag wordt onontvankelijk bevonden als het bevoegde bestuur bij het ontvankelijkheids- en volledigheidsonderzoek vaststelt dat de aanvraag strijdig is met de verplichtingen, vermeld in artikel 7, § 2, van het decreet van 25 april 2014.
Indien er een project-m.e.r.-screening is gevoegd bij de vergunningsaanvraag zijn de bepalingen van titel 3, hoofdstuk 2, van het m.e.r.-besluit van toepassing.
Het resultaat van het ontvankelijkheids- en volledigheidsonderzoek wordt conform artikel 40 van het decreet van 25 april 2014 meegedeeld.
```

### flemish-permit-government-decree-2015 p-229b4b0566810472f3d7fdc1 (cited by lk-5af706ec-9856-4523-a1bf-4cf1ef270479)

```text
Melding van stedenbouwkundige handelingen of de exploitatie van een ingedeelde inrichting of activiteit OV-07-20251201
///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
Waarvoor dient dit formulier?
Met dit formulier kunt u een melding verrichten voor de uitvoering van stedenbouwkundige handelingen.
Bij de exploitatie van een ingedeelde inrichting of activiteit kunt u met dit formulier een melding verrichten voor:
de exploitatie van een nieuwe ingedeelde inrichting of activiteit van klasse 3;
een verandering van een al eerder gemelde ingedeelde inrichting of activiteit die na de verandering een ingedeelde inrichting of activiteit van klasse 3 blijft;
de exploitatie van een niet-ingedeelde inrichting of activiteit die meldingsplichtig is geworden door een aanvulling of wijziging van de indelingslijst.
U kunt met dit formulier ook een melding verrichten voor combinaties van de bovenstaande mogelijkheden.
De regelgeving bepaalt dat alle meldingen digitaal moeten worden ingediend.
In afwijking hierop mogen deze meldingen analoog of digitaal worden ingediend als deze met toepassing van de geldende taalwetgeving in het Frans mogen worden ingediend (in faciliteitengemeenten).
Als een melding digitaal moet worden ingediend (via www.omgevingsloket.be) dan moet het analoog formulier niet worden ingevuld.
Hoe vult u dit formulier in?
De melding bestaat uit:
een hoofdformulier: dit meldingsformulier;
een nevenformulier: de addenda.
Als de melding betrekking heeft op stedenbouwkundige handelingen op verschillende locaties, beantwoordt u de vragen van onderdeel 2, 5, 6, 8, 9 en 10 voor elke locatie.
Als de melding betrekking heeft op verschillende ingedeelde inrichtingen of activiteiten, beantwoordt u de vragen van onderdeel 3, 4, 5, 7, 8 en 11 voor elke ingedeelde inrichting of activiteit.
Bij sommige vragen wordt u doorverwezen naar addenda waar u een vraag moet beantwoorden of waar u gedetailleerde informatie krijgt over documenten die u bij het formulier moet voegen. Als het omgevingsloket bij specifieke vragen alleen de mogelijkheid biedt om gestructureerde velden in te vullen, bent u verplicht die velden in te vullen. U mag die informatie niet elders opladen.
Waar vindt u meer informatie over dit formulier?
```

### flemish-permit-government-decree-2015 p-d69ec717258dcd9637287594 (context by lk-5af706ec-9856-4523-a1bf-4cf1ef270479)

```text
Meer informatie over dit formulier vindt u in de toelichtingsbijlage. U kunt de toelichtingsbijlage downloaden op www.omgevingsloket.be.
Deze gegevens kunnen worden opgeslagen in een of meer bestanden. Die bestanden kunnen zich bevinden bij de gemeente, bij de provincie, en ook bij de Vlaamse overheid. Ze worden gebruikt voor de behandeling van uw dossier. Ze kunnen ook gebruikt worden voor het opmaken van statistieken en voor wetenschappelijke doeleinden. U hebt het recht om uw gegevens in deze bestanden in te kijken en zo nodig de verbetering ervan aan te vragen.
```

### flemish-permit-government-decree-2015 p-825fd0b2601c75e4fd8f2f5d (context by lk-5af706ec-9856-4523-a1bf-4cf1ef270479)

```text
De elektronische gegevensuitwisseling via het omgevingsloket of het uitwisselingsplatform wordt beschouwd als een beveiligde zending als vermeld in artikel 2, eerste lid, 2°, c), van het decreet van 25 april 2014, op voorwaarde dat de gegevensuitwisseling verloopt conform deze titel.
Het departement kan de toegelaten formaten en de vereisten van de tekstdocumenten, bestanden, foto's en plannen bepalen.
```

### flemish-permit-government-decree-2015 p-b6677041dea1428e79672609 (cited by lk-5af706ec-9856-4523-a1bf-4cf1ef270479)

```text
Een aanvraag, verzoek, melding of beroep in het kader van de procedures, vermeld in artikel 147, kan digitaal ingediend worden via het omgevingsloket.
Op straffe van onvolledigheid van de aanvraag, het verzoek, de melding of het beroepschrift voldoen alle bestanden die verzonden worden, aan de vormelijke en technische vereisten, bepaald door het departement.
De statusvermelding op het omgevingsloket, met vermelding van datum en uur, geldt in voorkomend geval als :
1° de datum van indiening en ontvangst van de aanvragen, verzoeken of meldingen;
2° de datum van mededeling en ontvangst van de beslissing over aanvragen of verzoeken, vermeld in punt 1° ;
3° de datum van mededeling en ontvangst van de meldingsakte;
4° de datum van indiening van het administratieve beroep tegen beslissingen, vermeld in punt 2° ;
5° de datum van mededeling en ontvangst van de beslissing over beroepen, vermeld in punt 4°.
```

### flemish-permit-government-decree-2015 p-dc6660a88973b1c7f5d8e525 (context by lk-5af706ec-9856-4523-a1bf-4cf1ef270479)

```text
De bevoegde overheid neemt rechtsgeldig een digitale beslissing.
De bevoegde overheid ondertekent een digitale beslissing rechtsgeldig conform de technische richtlijnen die het departement ter beschikking stelt.
```

### flemish-permit-government-decree-2015 p-6c6a36b30db567d42a2e1770 (context by lk-5af706ec-9856-4523-a1bf-4cf1ef270479)

```text
De kwaliteitseisen waaruit voldoende kennis van de ruimtelijke ordening blijkt en waarover de aangestelde omgevingsambtenaar of omgevingsambtenaren gezamenlijk moeten beschikken, zijn :
1° cursussen stedenbouw, ruimtelijke ordening of ruimtelijke planning gevolgd hebben, wat aangetoond wordt met het betrokken master- of bachelordiploma, of;
2° een relevante beroepservaring inzake ruimtelijke ordening hebben van minstens twee jaar.
De kwaliteitseisen waaruit voldoende kennis van het milieu blijkt en waarover de aangestelde omgevingsambtenaar of omgevingsambtenaren gezamenlijk moeten beschikken, zijn :
1° cursussen milieu gevolgd hebben, wat aangetoond wordt met het betrokken master- of bachelordiploma, of;
2° een relevante beroepservaring inzake milieu hebben van minstens twee jaar.
```

### flemish-permit-government-decree-2015 p-2931f830d6ad47f466890cc0 (cited by lk-5af706ec-9856-4523-a1bf-4cf1ef270479)

```text
De Vlaamse overheid stelt het uitwisselingsplatform ter beschikking waarop de stukken en gegevens over de procedures, vermeld in het tweede lid, die conform dit besluit worden gestart, elektronisch uitgewisseld worden.
De procedures, vermeld in het eerste lid, betreffen :
1° ...;
2° de vergunningsprocedure, in eerste en laatste administratieve aanleg, vermeld in hoofdstuk 2 en 3 van het voormelde decreet;
3° de meldingsprocedure, vermeld in hoofdstuk 10 van het voormelde decreet;
4° de procedure tot bijstelling van de omgevingsvergunning in eerste en laatste aanleg, vermeld in artikel 82, 83, 85 en 86 van het voormelde decreet;
5° de procedure tot afwijking van de algemene en sectorale milieuvoorwaarden, vermeld in titel V, hoofdstuk IV, afdeling 3, van het DABM;
6° de procedure tot omzetting van de milieuvergunning van bepaalde duur in een omgevingsvergunning van onbepaalde duur, vermeld in artikel 390 van het decreet van 25 april 2014;
7° de meldingsprocedure, vermeld in artikel 97 en 98.
8° de procedure tot schorsing en opheffing van de omgevingsvergunning voor de exploitatie van een ingedeelde inrichting of activiteit, vermeld in artikel 134 en 135
De Vlaamse overheid stelt het omgevingsloket ter beschikking dat toegang geeft tot het uitwisselingsplatform.
```

### flemish-permit-government-decree-2015 p-210790d469a8215ad33e1a72 (context by lk-5af706ec-9856-4523-a1bf-4cf1ef270479)

```text
De Vlaamse overheid stelt een omgevingsvergunningenregister ter beschikking waarin het digitale dossier wordt opgeslagen.
Het omgevingsvergunningenregister, vermeld in het eerste lid, omvat de databank van de omgevingsvergunningen die toelating verlenen voor de exploitatie van ingedeelde inrichtingen en activiteiten, vermeld in artikel 5.2.2 van het DABM.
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

### flemish-gipod-government-decree-2016 p-220effd103562ed007ae41cc (cited by lk-5c91b920-3b2f-4e8e-89d9-40d31676e733)

```text
Artikel 8, § 1, tweede en derde lid, artikel 8, § 2, 3°, artikel 9 en artikel 12 van het GIPOD-decreet van 4 april 2014 treden in werking op 1 juni 2021.
```

### flemish-gipod-government-decree-2016 p-9ecd975e8673189c934d48e0 (cited by lk-5c91b920-3b2f-4e8e-89d9-40d31676e733)

```text
Dit besluit treedt in werking op 1 januari 2017 met uitzondering van artikel 1, 2 en 4, die in werking treden op 1 juni 2021.
```

### flemish-gipod-decree-2014 p-db8fec3208386eec5d2b4907 (context by lk-5c91b920-3b2f-4e8e-89d9-40d31676e733)

```text
Elke natuurlijke of rechtspersoon is verantwoordelijk voor de juistheid van de informatie die hij invoert of aanpast in het GIPOD en voor de informatie die hij verstrekt aan het agentschap in verband met het GIPOD. De voormelde personen zijn evenwel niet verantwoordelijk voor rechtstreekse of onrechtstreekse schade die voortvloeit uit het oneigenlijk gebruik door derden van die informatie in het GIPOD.
Het agentschap is niet verantwoordelijk voor de informatie die door andere natuurlijke personen of rechtspersonen in het GIPOD wordt ingegeven, en evenmin voor rechtstreekse of onrechtstreekse schade die voortvloeit uit het gebruik door derden van die informatie in het GIPOD.
```

### flemish-gipod-decree-2014 p-03e012237f82195197df33f0 (cited by lk-5c91b920-3b2f-4e8e-89d9-40d31676e733)

```text
Dit decreet treedt in werking op de eerste dag van de vierentwintigste maand die volgt op de maand waarin het in het Belgisch Staatsblad is bekendgemaakt, met uitzondering van artikel 8, § 1, tweede en derde lid, artikel 8, § 2, 3°, en artikel 9 en 12.
Artikel 8, § 1, tweede en derde lid, artikel 8, § 2, 3°, en artikel 9 en 12, treden in werking op een door de Vlaamse Regering vast te stellen datum en ten vroegste op de datum, vermeld in het eerste lid.
```

### flemish-gipod-decree-2014 p-8ea53b399b54bdf998f1431d (context by lk-5c91b920-3b2f-4e8e-89d9-40d31676e733)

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

### flemish-permit-decree-2014 p-91bef2037fdc781c4c7f8a9b (context by lk-d00297ce-8b00-49bd-b636-0989a40a2161)

```text
Het college van burgemeester en schepenen of zijn omgevingsambtenaar is bevoegd voor de aktename van meldingsplichtige handelingen en de meldingsplichtige exploitatie of de weigering ervan.
Onverminderd artikel 5.2.1 van het DABM geldt de omgevingsvergunning als aktename voor dat deel van het project dat meldingsplichtig is als tegelijkertijd uitspraak wordt gedaan over de vergunningsaanvraag en de melding. In het geval de vergunning wordt geweigerd, wordt aan de melding geen verder gevolg gegeven.
```

### flemish-permit-decree-2014 p-aaf7a43a8c67347255d1795a (cited by lk-d00297ce-8b00-49bd-b636-0989a40a2161)

```text
De bevoegde overheid, vermeld in artikel 107, gaat na of de gemelde handelingen of exploitatie meldingsplichtig zijn of niet verboden zijn bij of krachtens:
1° artikel 5.4.3, § 3, van het DABM;
2° artikel 4.2.2, § 1, en artikel 4.2.4 van de VCRO.
De bevoegde overheid, vermeld in artikel 107, neemt een beslissing over de melding binnen een termijn van:
1° twintig dagen als de melding louter betrekking heeft op de exploitatie van een ingedeelde inrichting of activiteit van de derde klasse;
2° dertig dagen in alle andere gevallen.
Deze overheid stelt de persoon die de melding heeft verricht binnen dezelfde termijn daarvan in kennis. De termijnen, vermeld in het tweede lid, gaan in op de dag na de datum van de melding.
Als geen beslissing is genomen en ter kennis gebracht aan de persoon die de melding heeft verricht binnen de termijn, vermeld in het tweede lid, wordt de melding geacht te zijn geakteerd.
```

### flemish-permit-decree-2014 p-6013a581d810fb30d3308212 (cited by lk-d00297ce-8b00-49bd-b636-0989a40a2161)

```text
Het project mag worden uitgevoerd of geëxploiteerd de dag na de datum van de betekening van de meldingsakte dan wel de dag na het verstrijken van de beslissingstermijn als de melding geacht wordt te zijn geakteerd.
De vervalregeling, vermeld in artikel 99 en 101, is van overeenkomstige toepassing op de meldingsakte.
```

### flemish-permit-decree-2014 p-46771a9dc3f2b05ce4723aa3 (context by lk-d00297ce-8b00-49bd-b636-0989a40a2161)

```text
§ 1. Er bestaan twee onderscheiden procedures voor het verlenen van de omgevingsvergunning in eerste administratieve aanleg, namelijk:
1° de gewone vergunningsprocedure, vermeld in afdeling 2;
2° de vereenvoudigde vergunningsprocedure, vermeld in afdeling 3.
```

### flemish-permit-decree-2014 p-486431e605800772d58b67e5 (context by lk-d00297ce-8b00-49bd-b636-0989a40a2161)

```text
De melding wordt per beveiligde zending bezorgd aan de bevoegde overheid, vermeld in artikel 107.
```

### flemish-permit-decree-2014 p-61b929ef99b3b85b3066adb3 (cited by lk-d00297ce-8b00-49bd-b636-0989a40a2161)

```text
De exploitant van een ingedeelde inrichting of activiteit die meldingsplichtig is geworden door aanvulling of wijziging van de indelingslijst, deelt binnen een termijn van zes maanden te rekenen vanaf de dag na de datum van de inwerkingtreding van die aanvulling of wijziging het bestaan van de exploitatie mee aan de bevoegde overheid, vermeld in artikel 107.
In afwijking van artikel 112 mag de exploitatie worden voortgezet.
```

### flemish-permit-decree-2014 p-2fee2248ac7d0e19526ef05a (context by lk-d00297ce-8b00-49bd-b636-0989a40a2161)

```text
§ 1. De bevoegde overheid, vermeld in artikel 107, kan in de meldingsakte voorwaarden, met inbegrip van bijzondere milieuvoorwaarden, opleggen.
De bevoegde overheid, vermeld in artikel 107, kan ook tijdens de exploitatie bijzondere milieuvoorwaarden opleggen aan de exploitatie van de ingedeelde inrichting of activiteit. In dat geval bezorgt de bevoegde overheid haar beslissing daartoe per beveiligde zending aan de persoon die de melding heeft verricht.
```

### flemish-permit-decree-2014 p-988dc4c72408495f3856d134 (context by lk-f25f2a8b-9b57-4754-989c-35c95b09a9ad)

```text
Het beroep wordt op straffe van onontvankelijkheid ingesteld binnen een termijn van dertig dagen die ingaat:
1° de dag na de datum van de betekening van de bestreden beslissing voor die personen of instanties aan wie de beslissing betekend wordt;
2° de dag na het verstrijken van de beslissingstermijn als de omgevingsvergunning in eerste administratieve aanleg stilzwijgend geweigerd wordt;
3° de dag na de eerste dag van de aanplakking van de bestreden beslissing in de overige gevallen.
```

### flemish-permit-decree-2014 p-e94f33cee78e11eff55837ee (cited by lk-f25f2a8b-9b57-4754-989c-35c95b09a9ad)

```text
Het beroep schorst de uitvoering van de bestreden beslissing tot de dag na de datum van de betekening van de beslissing in laatste administratieve aanleg.
In afwijking van het eerste lid werkt het beroep niet schorsend ten aanzien van:
1° de vergunning voor de verdere exploitatie van een ingedeelde inrichting of activiteit waarvoor ten minste twaalf maanden voor de einddatum van de omgevingsvergunning een vergunningsaanvraag is ingediend;
2° de vergunning voor de exploitatie na een proefperiode als vermeld in artikel 69;
3° de vergunning voor de exploitatie van een ingedeelde inrichting of activiteit die vergunningsplichtig is geworden door aanvulling of wijziging van de indelingslijst.
```

### flemish-permit-decree-2014 p-09737c60d8985ff9d9cdce5a (context by lk-f25f2a8b-9b57-4754-989c-35c95b09a9ad)

```text
Het resultaat van het onderzoek, vermeld in artikel 57, wordt aan de beroepsindiener binnen een termijn van dertig dagen die ingaat de dag na de datum van de verzending van het beroepschrift per beveiligde zending meegedeeld.
De onvolledigheid of onontvankelijkheid heeft van rechtswege de stopzetting van de beroepsprocedure tot gevolg. De beslissing wordt ter kennis gebracht van:
1° de beroepsindiener;
2° de vergunningsaanvrager;
3° de deputatie als die in eerste administratieve aanleg de beslissing heeft genomen;
4° het college van burgemeester en schepenen.
```

### flemish-permit-decree-2014 p-b61ad2b39abea164f53e6f87 (context by lk-f25f2a8b-9b57-4754-989c-35c95b09a9ad)

```text
De Vlaamse Regering bepaalt de nadere regels voor de procedure in laatste administratieve aanleg.
```

### flemish-permit-decree-2014 p-07e8b00b06f43ccf494c63df (cited by lk-f25f2a8b-9b57-4754-989c-35c95b09a9ad)

```text
§ 1. De bevoegde overheid kan voor de exploitatie van een ingedeelde inrichting of activiteit van een project waarvoor geen vergunningsplichtige stedenbouwkundige handeling is vereist, een omgevingsvergunning op proef verlenen voor minimaal zes maanden en ten hoogste twee jaar om na te gaan of de exploitatie na de proefperiode verder aanvaardbaar is voor de mens en het milieu.
```

### flemish-permit-decree-2014 p-5d23a5c972c481915d0e78b4 (context by lk-f25f2a8b-9b57-4754-989c-35c95b09a9ad)

```text
§ 2. Voor het verstrijken van de proefperiode neemt de vergunningverlenende overheid een beslissing over de verdere exploitatie van de ingedeelde inrichting of activiteit.
Als de bevoegde overheid, vermeld in artikel 15, geen beslissing neemt voor het verstrijken van de proefperiode, wordt de omgevingsvergunning geacht te zijn geweigerd.
Als de bevoegde overheid, vermeld in artikel 52, geen beslissing neemt voor het verstrijken van de proefperiode van een door haar verleende omgevingsvergunning op proef, wordt de bestreden beslissing uit eerste administratieve aanleg als definitief beschouwd.
```

