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
  "seconds": 13.6,
  "detail": "run by the remote factory executor at 1d035a24fa1671eda5893490c31375f70af9b6a3"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 6.9,
  "detail": "run by the remote factory executor at 1d035a24fa1671eda5893490c31375f70af9b6a3"
 }
]
```

## lk-a8c97d0c-df30-4dcf-bb6f-52bbaef1fe88

- inputSha256: `7148de6aa828d6dde480e41ade7988b3ca200d83ed54fe798546744642708db3`
- dependencyDigests: `{}`
- passages: flemish-heritage-decree-2013/p-42aa173faa968871440d7e45 (context), flemish-heritage-decree-2013/p-22bf7b174dcee510fb97a0a9 (cited), flemish-heritage-decree-2013/p-1b566d6c40db3b1ec5fca8f6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a8c97d0c-df30-4dcf-bb6f-52bbaef1fe88","kind":"prohibition","title":"Protected monument demolition prohibition and limited authorisations","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-decree-2013","passageId":"p-22bf7b174dcee510fb97a0a9","versionId":"1349502","versionStart":"2018-09-06","quote":"De sloop van een beschermd monument is verboden."},{"id":"e2","sourceId":"flemish-heritage-decree-2013","passageId":"p-22bf7b174dcee510fb97a0a9","versionId":"1349502","versionStart":"2018-09-06","quote":"De Vlaamse Regering kan een toelating verlenen voor de gedeeltelijke sloop van een beschermd monument"},{"id":"e3","sourceId":"flemish-heritage-decree-2013","passageId":"p-22bf7b174dcee510fb97a0a9","versionId":"1349502","versionStart":"2018-09-06","quote":"na de vaststelling van het besluit tot voorlopige wijziging een toelating verlenen voor de gehele sloop van een beschermd goed."},{"id":"e4","sourceId":"flemish-heritage-decree-2013","passageId":"p-22bf7b174dcee510fb97a0a9","versionId":"1349502","versionStart":"2018-09-06","quote":"als dat de erfgoedwaarde ervan niet wezenlijk aantast."},{"id":"e5","sourceId":"flemish-heritage-decree-2013","passageId":"p-22bf7b174dcee510fb97a0a9","versionId":"1349502","versionStart":"2018-09-06","quote":"De Vlaamse Regering kan bij een wijziging van het besluit tot definitieve bescherming wegens een verplaatsing als vermeld in artikel 6.2.1, 2°"}],"actor":{"text":"Persons proposing demolition of a protected monument","evidenceIds":["e1","e2","e3"]},"action":{"text":"Do not demolish a protected monument, subject to the specific authorisation routes in article 6.4.7.","evidenceIds":["e1","e2","e3"]},"exceptions":[{"text":"The Flemish Government may authorise partial demolition only if it does not substantially impair the heritage value.","evidenceIds":["e2","e4"]},{"text":"Whole demolition may be authorised by the Flemish Government in a modification of definitive protection due to relocation under article 6.2.1, 2°, after the preliminary modification decision.","evidenceIds":["e3","e5"]}],"limitations":["Unreviewed research from archived Art. 6.4.7; version 1349502 (2018-09-06T00:00:00 to ?); batch P1-015 package rq-662d19409f7ba5adf5b9fa4c7367f369. Verify the complete article, exceptions, applicable date, authentic publication, amendments, transitional measures and referenced provisions before use.","The recorded publisher version is not a verified effective period. Empty claim arrays are not proof of absence. No executable rule or entitlement determination."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2018-09-06","evidenceIds":["e1","e2","e3","e4","e5"],"note":"Start of the archived Codex Vlaanderen version of Art. 6.4.7, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-ba52a2e8-9673-4380-bd36-1b38c7ea20e4

- inputSha256: `9f0d4467d23fc4acb5cea440007d584a429fde7db9a828c3c2c63a128139997b`
- dependencyDigests: `{}`
- passages: flemish-heritage-decree-2013/p-f41e4ae7704834e9f958d4db (context), flemish-heritage-decree-2013/p-999e24ab6265775d3dc191cd (cited), flemish-heritage-decree-2013/p-dc1210efccb8aeeacebd08c8 (context), flemish-heritage-government-decree-2014/p-0d68e0e2db77fe9ba2e41293 (context), flemish-heritage-government-decree-2014/p-8e33d7f64b9de0cd057f9a03 (cited), flemish-heritage-government-decree-2014/p-33f5711c42b4b1332dc0958f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ba52a2e8-9673-4380-bd36-1b38c7ea20e4","kind":"deadline","title":"Archaeological artefact or ensemble: intended removal from Flemish Region","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-decree-2013","passageId":"p-999e24ab6265775d3dc191cd","versionId":"1298299","versionStart":"2017-01-01","quote":"De zakelijkrechthouder of de gebruiker van een archeologisch artefact of van een archeologisch ensemble, dat afkomstig is uit het Vlaamse Gewest, meldt minstens dertig dagen voorafgaand aan het buiten het Vlaamse Gewest brengen ervan zijn voornemen daartoe aan het agentschap."},{"id":"e2","sourceId":"flemish-heritage-decree-2013","passageId":"p-999e24ab6265775d3dc191cd","versionId":"1298299","versionStart":"2017-01-01","quote":"als het buiten het Vlaamse Gewest brengen maximaal vijf jaar duurt en gebeurt wegens educatieve, wetenschappelijke of conservatiedoeleinden en als daarvoor een schriftelijke overeenkomst wordt gesloten."},{"id":"e3","sourceId":"flemish-heritage-decree-2013","passageId":"p-999e24ab6265775d3dc191cd","versionId":"1298299","versionStart":"2017-01-01","quote":"De schriftelijke overeenkomst kan meermaals voor een periode van maximaal vijf jaar worden hernieuwd. Bij hernieuwing van de overeenkomst is evenmin een melding nodig."},{"id":"e4","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-8e33d7f64b9de0cd057f9a03","versionId":"1278802","versionStart":"2016-04-01","quote":"Met behoud van de toepassing van de verplichtingen, vermeld in artikel 5.1.1 en 5.2.1 van het Onroerenderfgoeddecreet van 12 juli 2013, is de zakelijkrechthouder of de gebruiker van een archeologisch artefact of een archeologisch ensemble dat tot stand is gekomen voor 1 januari 2016, vrijgesteld van de verplichtingen, vermeld in artikel 5.2.2 en 5.2.3 van het voormelde decreet."},{"id":"e5","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-8e33d7f64b9de0cd057f9a03","versionId":"1278802","versionStart":"2016-04-01","quote":"In afwijking van het eerste lid moeten erkende onroerenderfgoeddepots waaraan het beheer van archeologische artefacten en archeologische ensembles is toevertrouwd, ook voor archeologische artefacten en archeologische ensembles die tot stand zijn gekomen voor 1 januari 2016, maar in het depot opgenomen werden na deze datum, de nodige meldingen doen overeenkomstig artikel 5.2.2 en 5.2.3 van dit besluit."}],"actor":{"text":"Rights holder or user of a Flemish-origin archaeological artefact or ensemble","evidenceIds":["e1","e2","e3"]},"action":{"text":"Notify the agency before taking the artefact or ensemble outside the Flemish Region.","evidenceIds":["e1","e2","e3"]},"exceptions":[{"text":"Temporary removal for educational, scientific or conservation purposes of at most five years under written agreement; repeat renewals of at most five years exempt from notice.","evidenceIds":["e1","e2","e3"]},{"text":"The rights holder or user of an artefact or ensemble that came into being before 1 January 2016 is exempt from this notification (Government decree Article 5.2.4, first paragraph). The duties of Articles 5.1.1 and 5.2.1 of the decree continue to apply to it.","evidenceIds":["e4"]},{"text":"That exemption does not cover recognised immovable heritage depots entrusted with the management: they must also make the necessary notifications for artefacts and ensembles that came into being before 1 January 2016 but were taken into the depot after that date.","evidenceIds":["e5"]}],"timing":[{"text":"At least thirty days before removal.","evidenceIds":["e1","e2","e3"]}],"limitations":["Unreviewed research from archived Art. 5.2.3; version 1298299 (2017-01-01T00:00:00 to ?); batch P1-015 package rq-b805ead88cd2b27fb6742c4abec1cea5. Verify the complete article, exceptions, applicable date, authentic publication, amendments, transitional measures and referenced provisions before use.","The recorded publisher version is not a verified effective period. Empty claim arrays are not proof of absence. No executable rule or entitlement determination.","Article 5.2.4 of the Government decree is read in Codex version 1278802 (publisher start 1 April 2016). It does not explain when an artefact or ensemble \"came into being\" (tot stand is gekomen), for example the making of the object or its recovery; for a single artefact this is UNKNOWN.","LR5 improvement 2026-12-23: exemption for items from before 1 January 2016 and its depot exception added to the Article 5.2.3 duty after review claude-20261223-rv2d, package lp-28bb47730e0eca583acd6d39."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-01-01","evidenceIds":["e1","e2","e3"],"note":"Start of the archived Codex Vlaanderen version of Art. 5.2.3, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-bc275fe3-93fd-4853-ada6-d93d8f7a382e

- inputSha256: `562194338592a3e4ea5c43ab394c10803c4fe0083308190b07572c66633e0ab2`
- dependencyDigests: `{}`
- passages: flemish-heritage-decree-2013/p-599a55e7444aeb15099e0677 (context), flemish-heritage-decree-2013/p-f41e4ae7704834e9f958d4db (cited), flemish-heritage-decree-2013/p-999e24ab6265775d3dc191cd (context), flemish-heritage-government-decree-2014/p-0d68e0e2db77fe9ba2e41293 (context), flemish-heritage-government-decree-2014/p-8e33d7f64b9de0cd057f9a03 (cited), flemish-heritage-government-decree-2014/p-33f5711c42b4b1332dc0958f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-bc275fe3-93fd-4853-ada6-d93d8f7a382e","kind":"deadline","title":"Archaeological artefact or ensemble: change of storage or rights holder","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-decree-2013","passageId":"p-f41e4ae7704834e9f958d4db","versionId":"1298297","versionStart":"2017-01-01","quote":"De zakelijkrechthouder of de gebruiker van een archeologisch artefact of van een archeologisch ensemble, dat afkomstig is uit het Vlaamse Gewest, meldt binnen dertig dagen elke wijziging van bewaarplaats of zakelijkrechthouder aan het agentschap."},{"id":"e2","sourceId":"flemish-heritage-decree-2013","passageId":"p-f41e4ae7704834e9f958d4db","versionId":"1298297","versionStart":"2017-01-01","quote":"als de wijziging van bewaarplaats maximaal vijf jaar duurt en gebeurt wegens educatieve, wetenschappelijke of conservatiedoeleinden en als daarvoor een schriftelijke overeenkomst wordt gesloten."},{"id":"e3","sourceId":"flemish-heritage-decree-2013","passageId":"p-f41e4ae7704834e9f958d4db","versionId":"1298297","versionStart":"2017-01-01","quote":"De schriftelijke overeenkomst kan meermaals voor een periode van maximaal vijf jaar worden hernieuwd. Bij hernieuwing van de overeenkomst is evenmin een melding nodig."},{"id":"e4","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-8e33d7f64b9de0cd057f9a03","versionId":"1278802","versionStart":"2016-04-01","quote":"Met behoud van de toepassing van de verplichtingen, vermeld in artikel 5.1.1 en 5.2.1 van het Onroerenderfgoeddecreet van 12 juli 2013, is de zakelijkrechthouder of de gebruiker van een archeologisch artefact of een archeologisch ensemble dat tot stand is gekomen voor 1 januari 2016, vrijgesteld van de verplichtingen, vermeld in artikel 5.2.2 en 5.2.3 van het voormelde decreet."},{"id":"e5","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-8e33d7f64b9de0cd057f9a03","versionId":"1278802","versionStart":"2016-04-01","quote":"In afwijking van het eerste lid moeten erkende onroerenderfgoeddepots waaraan het beheer van archeologische artefacten en archeologische ensembles is toevertrouwd, ook voor archeologische artefacten en archeologische ensembles die tot stand zijn gekomen voor 1 januari 2016, maar in het depot opgenomen werden na deze datum, de nodige meldingen doen overeenkomstig artikel 5.2.2 en 5.2.3 van dit besluit."}],"actor":{"text":"Rights holder or user of a Flemish-origin archaeological artefact or ensemble","evidenceIds":["e1","e2","e3"]},"action":{"text":"Notify the agency of each change in storage location or rights holder.","evidenceIds":["e1","e2","e3"]},"exceptions":[{"text":"Storage-location change (not rights-holder change) lasting at most five years for educational, scientific or conservation purposes under written agreement is exempt; agreement renewable in periods of at most five years without notice.","evidenceIds":["e1","e2","e3"]},{"text":"The rights holder or user of an artefact or ensemble that came into being before 1 January 2016 is exempt from this notification (Government decree Article 5.2.4, first paragraph). The duties of Articles 5.1.1 and 5.2.1 of the decree continue to apply to it.","evidenceIds":["e4"]},{"text":"That exemption does not cover recognised immovable heritage depots entrusted with the management: they must also make the necessary notifications for artefacts and ensembles that came into being before 1 January 2016 but were taken into the depot after that date.","evidenceIds":["e5"]}],"timing":[{"text":"Within thirty days.","evidenceIds":["e1","e2","e3"]}],"limitations":["Unreviewed research from archived Art. 5.2.2; version 1298297 (2017-01-01T00:00:00 to ?); batch P1-015 package rq-b805ead88cd2b27fb6742c4abec1cea5. Verify the complete article, exceptions, applicable date, authentic publication, amendments, transitional measures and referenced provisions before use.","The recorded publisher version is not a verified effective period. Empty claim arrays are not proof of absence. No executable rule or entitlement determination.","Article 5.2.4 of the Government decree is read in Codex version 1278802 (publisher start 1 April 2016). It does not explain when an artefact or ensemble \"came into being\" (tot stand is gekomen), for example the making of the object or its recovery; for a single artefact this is UNKNOWN.","LR5 improvement 2026-12-23: exemption for items from before 1 January 2016 and its depot exception added to the Article 5.2.2 duty after review claude-20261223-rv2d, package lp-28bb47730e0eca583acd6d39."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-01-01","evidenceIds":["e1","e2","e3"],"note":"Start of the archived Codex Vlaanderen version of Art. 5.2.2, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-ccc7cbcf-d4bc-49c5-81ae-5df2ebd13732

- inputSha256: `8f5696c5b672f6b8a4265bab19343361df66280643e6e83beb8b7317344267ab`
- dependencyDigests: `{}`
- passages: flemish-heritage-decree-2013/p-653437b95bd7e0368a502bd9 (context), flemish-heritage-decree-2013/p-c76b200a7d9d339d7e7a9254 (cited), flemish-heritage-decree-2013/p-0a639378f8bb2ff0bd4f7a21 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ccc7cbcf-d4bc-49c5-81ae-5df2ebd13732","kind":"obligation","title":"Archaeological investigation and excavation costs","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-decree-2013","passageId":"p-c76b200a7d9d339d7e7a9254","versionId":"1257152","versionStart":"2017-02-23","quote":"Tenzij het anders overeengekomen is, worden de kosten van het archeologisch vooronderzoek en de archeologische opgraving gedragen door de aanvrager van de omgevingsvergunning voor stedenbouwkundige handelingen of het verkavelen van gronden zoals bedoeld in artikel 5.4.1 en 5.4.2."}],"actor":{"text":"Applicant for the environmental permit described in articles 5.4.1 and 5.4.2","evidenceIds":["e1"]},"action":{"text":"Bear preliminary archaeological investigation and excavation costs by default.","evidenceIds":["e1"]},"conditions":[{"text":"Permit for urban development works or land subdivision as described in those articles.","evidenceIds":["e1"]}],"exceptions":[{"text":"Parties may agree otherwise.","evidenceIds":["e1"]}],"limitations":["Unreviewed research from archived Art. 10.3.1; version 1257152 (2017-02-23T00:00:00 to ?); batch P1-015 package rq-b805ead88cd2b27fb6742c4abec1cea5. Verify the complete article, exceptions, applicable date, authentic publication, amendments, transitional measures and referenced provisions before use.","The recorded publisher version is not a verified effective period. Empty claim arrays are not proof of absence. No executable rule or entitlement determination."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-02-23","evidenceIds":["e1"],"note":"Start of the archived Codex Vlaanderen version of Art. 10.3.1, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-d017b83c-bdfe-4b3f-8452-fc2c00a00bf3

- inputSha256: `b5ccbe3c40c71d85ad21a7fc693376ff2997c05944decb41004dc0402d262a22`
- dependencyDigests: `{}`
- passages: flemish-heritage-decree-2013/p-64a05b61f35f712f41fc4c7b (context), flemish-heritage-decree-2013/p-aa34c82f470db31d95918690 (cited), flemish-heritage-decree-2013/p-599a55e7444aeb15099e0677 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d017b83c-bdfe-4b3f-8452-fc2c00a00bf3","kind":"deadline","title":"Chance archaeological find: reporting within three days","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-decree-2013","passageId":"p-aa34c82f470db31d95918690","versionId":"1298294","versionStart":"2017-01-01","quote":"Iedereen die, op een ander moment dan bij het uitvoeren van een archeologisch vooronderzoek, een archeologische opgraving of het gebruik van een metaaldetector, een roerend of onroerend goed vindt waarvan hij weet of redelijkerwijs moet vermoeden dat het archeologische erfgoedwaarde heeft, is verplicht daarvan binnen drie dagen aangifte te doen bij het agentschap."}],"actor":{"text":"Finder outside preliminary archaeological investigation, archaeological excavation or metal detector use","evidenceIds":["e1"]},"action":{"text":"Notify the heritage agency of a find known or reasonably suspected to have archaeological heritage value.","evidenceIds":["e1"]},"timing":[{"text":"Within three days.","evidenceIds":["e1"]}],"limitations":["Unreviewed research from archived Art. 5.1.4; version 1298294 (2017-01-01T00:00:00 to ?); batch P1-015 package rq-b805ead88cd2b27fb6742c4abec1cea5. Verify the complete article, exceptions, applicable date, authentic publication, amendments, transitional measures and referenced provisions before use.","The recorded publisher version is not a verified effective period. Empty claim arrays are not proof of absence. No executable rule or entitlement determination."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-01-01","evidenceIds":["e1"],"note":"Start of the archived Codex Vlaanderen version of Art. 5.1.4, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-d29c1a7d-ca66-41bd-9c57-61958c5a0ce6

- inputSha256: `6a8a2d107a5b99ec9b772aa79800d3f2a292a0c78ff640155dfb8c02f10c7ea9`
- dependencyDigests: `{}`
- passages: flemish-heritage-decree-2013/p-bb84cc4a554a6b08d51e4faa (context), flemish-heritage-decree-2013/p-1d887400c37a314050e1a07d (cited), flemish-heritage-decree-2013/p-e262affa7c0a5adcb7319a23 (context), flemish-heritage-government-decree-2014/p-3cbfb509860fc3fa49aebb6b (context), flemish-heritage-government-decree-2014/p-949e318595c906f4f5fefea2 (cited), flemish-heritage-government-decree-2014/p-3265583087cc27982e4b2f8c (cited), flemish-heritage-government-decree-2014/p-95941c6eabb820cc45d941a7 (context), flemish-heritage-government-decree-2014/p-c9270579c13eed2df6674696 (context), flemish-heritage-government-decree-2014/p-855eb990a7ed614d6472ab4f (cited), flemish-heritage-government-decree-2014/p-15112970e2b09bb85b733f6c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d29c1a7d-ca66-41bd-9c57-61958c5a0ce6","kind":"obligation","title":"Immovable Heritage Decree art. 5.4.1, first to third paragraphs (version from 1 January 2023): before an environmental permit for urban-planning acts is applied for, an archaeology note must be drawn up and notified when the application concerns parcels in a provisionally or definitively protected archaeological site, or when the permit-bound soil intervention totals 100 m² or more and the cadastral parcels 300 m² or more with the parcels wholly or partly in an inventoried archaeological zone, or when the intervention totals 1000 m² or more and the parcels 3000 m² or more with the parcels wholly outside such zones; the applicant is exempted in nine listed cases","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-decree-2013","passageId":"p-1d887400c37a314050e1a07d","versionId":"1455665","versionStart":"2023-01-01","versionEnd":"2999-12-31","quote":"Voorafgaand aan het aanvragen van een omgevingsvergunning voor stedenbouwkundige handelingen moet een archeologienota zoals vermeld in artikel 5.4.8 en artikel 5.4.12 opgesteld en gemeld worden in volgende situaties:"},{"id":"e2","sourceId":"flemish-heritage-decree-2013","passageId":"p-1d887400c37a314050e1a07d","versionId":"1455665","versionStart":"2023-01-01","versionEnd":"2999-12-31","quote":"1° aanvragen met betrekking tot percelen die gelegen zijn in een voorlopig of definitief beschermde archeologische site;"},{"id":"e3","sourceId":"flemish-heritage-decree-2013","passageId":"p-1d887400c37a314050e1a07d","versionId":"1455665","versionStart":"2023-01-01","versionEnd":"2999-12-31","quote":"2° aanvragen waarbij de totale oppervlakte van de vergunningsplichtige ingreep in de bodem 100 m² of meer beslaat en de totale oppervlakte van de kadastrale percelen waarop de vergunning betrekking heeft 300 m² of meer bedraagt en waarbij de betrokken percelen geheel of gedeeltelijk gelegen zijn in archeologische zones, opgenomen in de vastgestelde inventaris van archeologische zones;"},{"id":"e4","sourceId":"flemish-heritage-decree-2013","passageId":"p-1d887400c37a314050e1a07d","versionId":"1455665","versionStart":"2023-01-01","versionEnd":"2999-12-31","quote":"3° aanvragen waarbij de totale oppervlakte van de vergunningsplichtige ingreep in de bodem 1000 m² of meer beslaat en de totale oppervlakte van de kadastrale percelen waarop de vergunning betrekking heeft 3000 m² of meer bedraagt en waarbij de percelen volledig gelegen zijn buiten archeologische zones, opgenomen in de vastgestelde inventaris van archeologische zones."},{"id":"e5","sourceId":"flemish-heritage-decree-2013","passageId":"p-1d887400c37a314050e1a07d","versionId":"1455665","versionStart":"2023-01-01","versionEnd":"2999-12-31","quote":"Voor de toepassing van dit artikel op terreinen zonder kadastraal nummer geldt de totale oppervlakte van de hele werf van het te vergunnen werk."},{"id":"e6","sourceId":"flemish-heritage-decree-2013","passageId":"p-1d887400c37a314050e1a07d","versionId":"1455665","versionStart":"2023-01-01","versionEnd":"2999-12-31","quote":"De aanvrager van een omgevingsvergunning voor stedenbouwkundige handelingen wordt van die verplichting vrijgesteld:"},{"id":"e7","sourceId":"flemish-heritage-decree-2013","passageId":"p-1d887400c37a314050e1a07d","versionId":"1455665","versionStart":"2023-01-01","versionEnd":"2999-12-31","quote":"1° indien de aanvraag volledig betrekking heeft op een gebied waar geen archeologisch erfgoed te verwachten valt of waar onderzoek van het archeologisch erfgoed geen relevante kenniswinst oplevert, zoals vastgesteld door de Vlaamse Regering;"},{"id":"e8","sourceId":"flemish-heritage-decree-2013","passageId":"p-1d887400c37a314050e1a07d","versionId":"1455665","versionStart":"2023-01-01","versionEnd":"2999-12-31","quote":"2° indien de aanvraag betrekking heeft op werkzaamheden aan bestaande lijninfrastructuur en haar aanhorigheden binnen een archeologische zone, opgenomen in de vastgestelde inventaris van archeologische zones, waarbij de oppervlakte van de vergunningsplichtige ingreep in de bodem buiten het gabarit van de bestaande lijninfrastructuur en haar aanhorigheden minder dan 100 m² beslaat;"},{"id":"e9","sourceId":"flemish-heritage-decree-2013","passageId":"p-1d887400c37a314050e1a07d","versionId":"1455665","versionStart":"2023-01-01","versionEnd":"2999-12-31","quote":"3° indien de aanvraag betrekking heeft op werkzaamheden aan bestaande lijninfrastructuur en haar aanhorigheden buiten een archeologische zone, opgenomen in de vastgestelde inventaris van archeologische zones en buiten een voorlopig of definitief beschermde archeologische site, waarbij de oppervlakte van de vergunningsplichtige ingreep in de bodem buiten het gabarit van de bestaande lijninfrastructuur en haar aanhorigheden minder dan 1000 m² beslaat, wanneer de lijninfrastructuur waarvoor de omgevingsvergunning wordt aangevraagd meer dan 1000 meter bedraagt;"},{"id":"e10","sourceId":"flemish-heritage-decree-2013","passageId":"p-1d887400c37a314050e1a07d","versionId":"1455665","versionStart":"2023-01-01","versionEnd":"2999-12-31","quote":"4° indien de aanvrager een natuurlijke persoon of privaatrechtelijke rechtspersoon is, de totale oppervlakte van de vergunningsplichtige ingreep in de bodem minder dan 5000 m² beslaat, en de betrokken percelen volledig gelegen zijn buiten woongebied of recreatiegebied en buiten archeologische zones opgenomen in de vastgestelde inventaris van archeologische zones en buiten beschermde archeologische sites;"},{"id":"e11","sourceId":"flemish-heritage-decree-2013","passageId":"p-1d887400c37a314050e1a07d","versionId":"1455665","versionStart":"2023-01-01","versionEnd":"2999-12-31","quote":"5° indien de handelingen louter betrekking hebben op verbouwingswerken of vernieuwbouw, zonder bijkomende vergunningsplichtige ingreep in de bodem;"},{"id":"e12","sourceId":"flemish-heritage-decree-2013","passageId":"p-1d887400c37a314050e1a07d","versionId":"1455665","versionStart":"2023-01-01","versionEnd":"2999-12-31","quote":"6° indien de handelingen louter betrekking hebben op de regularisatie van vergunningsplichtige projecten, overeenkomstig artikel 81 van het decreet van 25 april 2014 betreffende de omgevingsvergunning en alle vergunningsplichtige ingrepen in de bodem al zijn uitgevoerd;"},{"id":"e13","sourceId":"flemish-heritage-decree-2013","passageId":"p-1d887400c37a314050e1a07d","versionId":"1455665","versionStart":"2023-01-01","versionEnd":"2999-12-31","quote":"7° indien de stedenbouwkundige aanvraag kadert in verbeterd bodembeheer en uitsluitend betrekking heeft op een reliëfwijziging in agrarisch gebied, niet gelegen in een archeologische zone zoals opgenomen in de vastgestelde inventaris van archeologische zones of een voorlopig of definitief beschermde archeologische site, als gevolg van een afgraving van teelaarde tot 40 cm en de latere toevoeging met dezelfde teelaarde."},{"id":"e14","sourceId":"flemish-heritage-decree-2013","passageId":"p-1d887400c37a314050e1a07d","versionId":"1455665","versionStart":"2023-01-01","versionEnd":"2999-12-31","quote":"8° indien de aanvraag betrekking heeft op werkzaamheden binnen het gabarit van bestaande lijninfrastructuur en haar aanhorigheden;"},{"id":"e15","sourceId":"flemish-heritage-decree-2013","passageId":"p-1d887400c37a314050e1a07d","versionId":"1455665","versionStart":"2023-01-01","versionEnd":"2999-12-31","quote":"9° indien de aanvraag geheel betrekking heeft op percelen binnen het grondgebied van een erkende onroerenderfgoedgemeente waarvoor de gemeenteraad in een gemeentelijk reglement een vrijstelling heeft voorzien. De vrijstellingen in het gemeentelijk reglement zijn gebaseerd op onderzoek naar de archeologische situatie in de betrokken gemeente door een erkende archeoloog in dienst van de erkende onroerenderfgoedgemeente."},{"id":"e16","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-949e318595c906f4f5fefea2","versionId":"1455971","versionStart":"2023-01-01","quote":"De gebieden waar geen archeologisch erfgoed te verwachten valt of waar onderzoek van het archeologisch erfgoed geen relevante kenniswinst oplevert, worden vastgesteld als een plan waarop die gebieden nauwkeurig worden aangeduid. Dat plan wordt publiek toegankelijk gemaakt op een GIS-laag op een website van het agentschap."},{"id":"e17","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-3265583087cc27982e4b2f8c","versionId":"1455972","versionStart":"2023-01-01","quote":"De gemeentelijke vrijstellingen gelden zodra ze publiek toegankelijk gemaakt zijn op een GIS-laag op de website van het agentschap."},{"id":"e18","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-855eb990a7ed614d6472ab4f","versionId":"1278883","versionStart":"2016-04-01","quote":"De aanvragen van een stedenbouwkundige vergunning of verkavelingsvergunning waarin ook moet geoordeeld worden over archeologisch vooronderzoek of een archeologische opgraving, die ingediend zijn vóór de inwerkingtreding van artikel 5.4.1, 5.4.2, 5.4.3 en 5.4.4 van het Onroerenderfgoeddecreet van 12 juli 2013, worden behandeld overeenkomstig de regels die golden voorafgaand aan die datum."},{"id":"e19","sourceId":"flemish-heritage-decree-2013","passageId":"p-1d887400c37a314050e1a07d","versionId":"1455665","versionStart":"2023-01-01","versionEnd":"2999-12-31","quote":"In het derde lid wordt verstaan onder gebieden waar geen archeologisch erfgoed te verwachten valt of waar onderzoek van archeologisch erfgoed geen relevante kenniswinst oplevert: de gebieden waar op basis van waarnemingen en wetenschappelijke argumenten onderbouwd kan worden dat ze met hoge waarschijnlijkheid geen archeologische waarde hebben, of waar op basis van waarnemingen en wetenschappelijke argumenten onderbouwd kan worden dat verder onderzoek van de aanwezige archeologische site en artefacten geen relevante kenniswinst oplevert."}],"actor":{"text":"The applicant for an environmental permit for urban-planning acts (aanvrager van een omgevingsvergunning voor stedenbouwkundige handelingen): the first paragraph states the duty in the passive voice, and the third paragraph names this applicant as the one exempted from 'die verplichting'. Applications for a subdivision permit fall under art. 5.4.2, not under this record.","evidenceIds":["e1","e6"]},"action":{"text":"Before applying for the permit, has an archaeology note as referred to in arts. 5.4.8 and 5.4.12 drawn up and notified ('opgesteld en gemeld') in any one of the three situations listed.","evidenceIds":["e1"]},"conditions":[{"text":"Situation 1°: the application concerns parcels located in a provisionally or definitively protected archaeological site (no surface threshold is stated for this situation).","evidenceIds":["e2"]},{"text":"Situation 2°: the permit-bound soil intervention totals 100 m² or more AND the cadastral parcels the permit concerns total 300 m² or more AND the parcels lie wholly or partly in archaeological zones included in the established inventory of archaeological zones.","evidenceIds":["e3"]},{"text":"Situation 3°: the permit-bound soil intervention totals 1000 m² or more AND the cadastral parcels total 3000 m² or more AND the parcels lie wholly outside archaeological zones included in the established inventory.","evidenceIds":["e4"]},{"text":"For land without a cadastral number, the total surface of the whole site (werf) of the work to be permitted applies.","evidenceIds":["e5"]}],"exceptions":[{"text":"Exemption 1°: the application relates entirely to an area where no archaeological heritage is to be expected or where research yields no relevant gain in knowledge, as established by the Flemish Government. Art. 5.4.1, sixth paragraph defines these as areas for which observations and scientific arguments substantiate that they very probably have no archaeological value, or that further research of the archaeological site and artefacts present yields no relevant gain in knowledge. Under art. 5.4.1 of the Government Decree of 16 May 2014 (version from 1 January 2023) those areas are established as a plan published on a GIS layer on the agency's website.","evidenceIds":["e6","e7","e19","e16"]},{"text":"Exemption 2°: works on existing line infrastructure and its appurtenances inside an inventoried archaeological zone where the permit-bound soil intervention outside the gauge (gabarit) of the existing line infrastructure is less than 100 m².","evidenceIds":["e8"]},{"text":"Exemption 3°: works on existing line infrastructure and its appurtenances outside an inventoried archaeological zone and outside a protected archaeological site, where the soil intervention outside the gauge is less than 1000 m², when the line infrastructure for which the permit is sought is more than 1000 metres long.","evidenceIds":["e9"]},{"text":"Exemption 4°: the applicant is a natural person or a legal person governed by private law, the permit-bound soil intervention totals less than 5000 m², and the parcels lie wholly outside residential or recreational areas, outside inventoried archaeological zones and outside protected archaeological sites (all conditions together).","evidenceIds":["e10"]},{"text":"Exemption 5°: the acts relate solely to alteration works or renovation-rebuild works (verbouwingswerken of vernieuwbouw; the Decree does not define 'vernieuwbouw', and its exact reach was not researched) without an additional permit-bound soil intervention.","evidenceIds":["e11"]},{"text":"Exemption 6°: the acts relate solely to the regularisation of permit-bound projects under art. 81 of the Environmental Permit Decree of 25 April 2014 and all permit-bound soil interventions have already been carried out.","evidenceIds":["e12"]},{"text":"Exemption 7°: improved soil management consisting solely of a relief change in agricultural area, not in an inventoried archaeological zone or protected archaeological site, by removing topsoil up to 40 cm and later adding the same topsoil.","evidenceIds":["e13"]},{"text":"Exemption 8°: works within the gauge of existing line infrastructure and its appurtenances.","evidenceIds":["e14"]},{"text":"Exemption 9°: the application relates entirely to parcels in the territory of a recognised immovable-heritage municipality whose municipal council provided an exemption in a municipal regulation; the exemptions in that regulation are based on research into the archaeological situation in the municipality by a recognised archaeologist employed by the recognised immovable-heritage municipality. Under art. 5.4.1/1 of the Government Decree (version from 1 January 2023) the municipal exemptions apply once they are made publicly accessible on a GIS layer on the agency's website.","evidenceIds":["e15","e17"]},{"text":"Transitional rule (Government Decree art. 13.3.10, version from 1 April 2016): applications for an urban-planning or subdivision permit submitted before the entry into force of arts. 5.4.1 to 5.4.4 of the Decree are handled under the rules that applied before that date.","evidenceIds":["e18"]}],"timing":[{"text":"The note must be drawn up and notified before the permit application is made ('Voorafgaand aan het aanvragen').","evidenceIds":["e1"]}],"quantities":[{"text":"Situation 2°: soil intervention 100 m² or more and cadastral parcels 300 m² or more (both inclusive).","evidenceIds":["e3"]},{"text":"Situation 3°: soil intervention 1000 m² or more and cadastral parcels 3000 m² or more (both inclusive).","evidenceIds":["e4"]},{"text":"Exemptions: less than 100 m² outside the gauge (2°); less than 1000 m² outside the gauge with line infrastructure of more than 1000 metres (3°); less than 5000 m² of soil intervention (4°); topsoil removal up to 40 cm (7°).","evidenceIds":["e8","e9","e10","e13"]}],"limitations":["Version dates are publisher metadata, not verified legal applicability: the Codex Vlaanderen version dates of each quoted passage were added by legal-review.py fill; whether the quoted version is the one in force on a given date, and any later amendment, was not verified.","Version read: art. 5.4.1 in the Codex version from 1 January 2023 (version 1455665, publisher end 2999-12-31). A future version with publisher start 3000-01-01 (p-cf818ff501e3fafd31dd7e68, version 1513604) was compared line by line: it is identical except that exemption 6° refers to art. 87 instead of art. 81 of the Environmental Permit Decree; that change is recorded separately in lk-102a9f81-895e-4602-84de-ee6d79426188.","Negative scenario: a company's client applies for a permit for a renovation (verbouwing) without any additional permit-bound soil intervention; exemption 5° applies and no archaeology note is required under this article. Likewise, a permit-bound soil intervention of 900 m² on 5000 m² of cadastral parcels wholly outside inventoried archaeological zones and outside a protected site meets none of the three situations (situation 3° needs 1000 m² or more).","Not read or not archived: the established inventory of archaeological zones and the list of protected archaeological sites; the GIS layers of areas without expected heritage and of municipal exemptions; municipal regulations under exemption 9°; the date on which art. 5.4.1 first entered into force (needed for the transitional rule of Government Decree art. 13.3.10, whose companion arts. 13.3.11 to 13.3.13 cover appeals and older written permits). Whether a given parcel or project falls in a situation or an exemption is a fact the applicant must establish; unknown facts are not negative results.","Related provisions not covered by this record: art. 5.4.2 (the parallel duty for subdivision permits); art. 5.4.3 (the applicant appoints a recognised archaeologist and adds the note to the application); arts. 5.4.8 and 5.4.12 (who notifies the note and its contents); art. 5.4.1, fourth paragraph (the Flemish Government may set further rules for these exemptions) and fifth paragraph (reuse of an already acknowledged note, lk-f8f2ee0f-bfc9-46d6-ad1c-09fd3e149665); art. 10.3.1 (unless otherwise agreed, the costs of the archaeological preliminary research and excavation are borne by the permit applicant) and the premiums of Government Decree arts. 11.7.1, 11.10.1 and 11.10.3; and lk-9a679cc0-65bd-4581-98f5-96e2351f7695 (permit refused if the acknowledged note is not delivered in time).","Relevance (inference, not stated in the text): a construction company is bound when it is itself the permit applicant (for example as developer or in a design-and-build project); otherwise the applicant is its client, and the company may record on a site, as company-entered data, whether a note was required and acknowledged. Flie does not decide whether a note is required.","Exceptions checked in arts. 5.4.1 to 5.4.4, 5.4.8, 5.4.12 and 10.3.1 of the Decree and arts. 5.4.1, 5.4.1/1 and 13.3.10 to 13.3.14 of the Government Decree: those found are listed; the delegation 'De Vlaamse Regering kan de nadere regels voor deze vrijstellingen bepalen' may have produced further detail not found in the archived Government Decree.","LR5 improvement 2026-12-11: the reuse rule is now located in art. 5.4.1, fifth paragraph (the fourth paragraph is the delegation to the Flemish Government for the exemptions), as the blank-line paragraph breaks of the archived text show; 'vernieuwbouw' in exemption 5° is no longer glossed as new construction replacing existing buildings, because the Decree does not define it. The nine exemptions and the transitional rule stay in this record because they qualify the same duty of the same actor with one consequence (no note required); the future change to 6° (lk-102a9f81-895e-4602-84de-ee6d79426188) and the reuse rule (lk-f8f2ee0f-bfc9-46d6-ad1c-09fd3e149665) are separate records.","LR5 improvement 2026-12-11: exemption 9° now carries its second sentence (the municipal exemptions are based on research by a recognised archaeologist employed by the recognised immovable-heritage municipality), and exemption 1° summarises the definition in art. 5.4.1, sixth paragraph (version 1455665). Neither changes the duty, its conditions or its thresholds; whether a given area or municipal exemption meets these requirements is not verified here and is taken from the published GIS layers.","No executable rule, eligibility determination or government submission. Research proposition, not reviewed; not legal advice. Empty arrays do not establish the absence of further conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12","e13","e14","e15","e16","e17","e19"],"note":"Start of the archived Codex Vlaanderen version of Art. 5.4.1, Art. 5.4.1/1, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-d2ea9027-e2dd-4cac-a4e5-08f7773a5b2e

- inputSha256: `537ab0e4b8560824959ed76aa7592d8aab5ecd409fa0c117a7ee3f0c256e8532`
- dependencyDigests: `{"lk-90ee2c92-823b-4c11-9432-62dcd65c0d29": "1c95ff9790578f8eedb02d3a7809eb35531fc5bde5c7e9219f96ed82348a5147"}`
- passages: flemish-heritage-decree-2013/p-35145607195754f14c1e5fb1 (context), flemish-heritage-decree-2013/p-affa44fe3469e4c0331bfe43 (cited), flemish-heritage-decree-2013/p-3434fff2be2b2e8ef3b20641 (context), flemish-heritage-decree-2013/p-64a05b61f35f712f41fc4c7b (context), flemish-heritage-decree-2013/p-aa34c82f470db31d95918690 (cited), flemish-heritage-decree-2013/p-599a55e7444aeb15099e0677 (context), flemish-heritage-decree-2013/p-35c39c53e68ac92827b60d9c (context), flemish-heritage-decree-2013/p-8fd25ec3267118b87469e61f (cited), flemish-heritage-decree-2013/p-a686fc647b28f16490b3203a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d2ea9027-e2dd-4cac-a4e5-08f7773a5b2e","kind":"prohibition","title":"Archaeological artefacts, sites and ensembles: damage prohibition","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-decree-2013","passageId":"p-affa44fe3469e4c0331bfe43","versionId":"1223510","versionStart":"2016-04-01","quote":"Het is verboden archeologische artefacten, archeologische sites en archeologische ensembles te ontsieren, te beschadigen of te vernielen."},{"id":"e2","sourceId":"flemish-heritage-decree-2013","passageId":"p-aa34c82f470db31d95918690","versionId":"1298294","versionStart":"2017-01-01","quote":"Na het verstrijken van de termijn zijn de zakelijkrechthouder, de gebruiker en de vinder niet langer onderworpen aan het passief-behoudsbeginsel voor archeologisch erfgoed voor wat betreft de gemelde vondst."},{"id":"e3","sourceId":"flemish-heritage-decree-2013","passageId":"p-aa34c82f470db31d95918690","versionId":"1298294","versionStart":"2017-01-01","quote":"De zakelijkrechthouder, de gebruiker en de vinder moeten tot de tiende dag na de aangifte de gevonden goederen, vermeld in het eerste lid, en hun context:"},{"id":"e4","sourceId":"flemish-heritage-decree-2013","passageId":"p-aa34c82f470db31d95918690","versionId":"1298294","versionStart":"2017-01-01","quote":"In functie van het onderzoek, vermeld in het derde lid, 3°, kan het agentschap de termijn van tien dagen inkorten of verlengen."},{"id":"e5","sourceId":"flemish-heritage-decree-2013","passageId":"p-8fd25ec3267118b87469e61f","versionId":"1507139","versionStart":"2026-04-01","quote":"7° het niet naleven van het passiefbehoudsbeginsel, vermeld in artikel 5.1.1 en 6.4.3;"}],"actor":{"text":"Anyone","evidenceIds":["e1"]},"action":{"text":"Do not disfigure, damage or destroy them.","evidenceIds":["e1"]},"exceptions":[{"text":"Reported chance find: once the period of Article 5.1.4 has expired (until the tenth day after the report, unless the agency shortens or extends it), the rights holder, the user and the finder are no longer subject to the passive-conservation principle for that find. Article 11.2.2, first paragraph, 7°, identifies that principle with Article 5.1.1.","evidenceIds":["e2","e3","e4","e5"]}],"limitations":["Unreviewed research from archived Art. 5.1.1; version 1223510 (2016-04-01T00:00:00 to ?); batch P1-015 package rq-b805ead88cd2b27fb6742c4abec1cea5. Verify the complete article, exceptions, applicable date, authentic publication, amendments, transitional measures and referenced provisions before use.","The recorded publisher version is not a verified effective period. Empty claim arrays are not proof of absence. No executable rule or entitlement determination.","The exception covers only the reported find and only the rights holder, the user and the finder. It does not cover an unreported find, and it does not show that other restrictions on the works end.","Preliminary investigation with ground disturbance and excavation change a site and are lawful only with an authorisation (Article 5.1.3) or an acknowledged archaeology note that counts as one (Article 5.4.9). The decree does not state in words how this relates to Article 5.1.1; that authorised investigation within its conditions is not a breach is an inference from the system of the decree.","LR5 improvement 2026-12-23: actor corrected to anyone, and the end of the passive-conservation duty for a reported chance find added, after review claude-20261223-rv2d, package lp-28bb47730e0eca583acd6d39."],"relationships":[{"type":"DEPENDS_ON","target":"lk-90ee2c92-823b-4c11-9432-62dcd65c0d29","evidenceIds":["e2","e3","e4"],"note":"That record states the preservation period after a reported chance find; the exception starts when that period ends."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-04-01","evidenceIds":["e5"],"note":"Start of the archived Codex Vlaanderen version of Art. 11.2.2, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-d32678bd-2572-42d5-a603-1fb05b0a8662

- inputSha256: `1ad6b9b8804b67921b239dd48b3815a5de6121abcef7cefa654ad3dadbb8a246`
- dependencyDigests: `{}`
- passages: flemish-heritage-decree-2013/p-1fa3d34a6c0cf57977360e8d (context), flemish-heritage-decree-2013/p-d0b4bff087e168931329fbce (cited), flemish-heritage-decree-2013/p-195bf4a666d85a9101e82877 (context), flemish-heritage-decree-2013/p-77efab05f3a9ad6abad53142 (cited), flemish-heritage-decree-2013/p-096b4426d63c78a1329f4601 (context), flemish-heritage-government-decree-2014/p-1630428b25bdd5e30024f680 (context), flemish-heritage-government-decree-2014/p-fd3df827c718ed3bbcfbb248 (cited), flemish-heritage-government-decree-2014/p-80c3fbcd1070b220773e85f6 (context), flemish-heritage-decree-2013/p-dd1e8ee285a00447388ea706 (context), flemish-heritage-decree-2013/p-19d077540184f88d01393560 (cited), flemish-heritage-decree-2013/p-58ea3c205f885b4950db4dc7 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d32678bd-2572-42d5-a603-1fb05b0a8662","kind":"prohibition","title":"Movement of immovable-by-destination heritage elements","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-decree-2013","passageId":"p-d0b4bff087e168931329fbce","versionId":"1501691","versionStart":"2024-06-01","quote":"De cultuurgoederen en erfgoedelementen, onroerend door bestemming in een beschermd monument, mogen niet worden verplaatst zonder toelating van het agentschap."},{"id":"e2","sourceId":"flemish-heritage-decree-2013","passageId":"p-77efab05f3a9ad6abad53142","versionId":"1507131","versionStart":"2026-04-01","quote":"Voor beschermde onroerende goederen in eigendom van privépersonen of -rechtspersonen moeten de cultuurgoederen opgenomen zijn in een beschermingsbesluit of een goedgekeurd beheersplan, of er moet voorheen voor het beheer ervan een premie verleend zijn, opdat ze als cultuurgoederen beschouwd kunnen worden;"},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-fd3df827c718ed3bbcfbb248","versionId":"1538245","versionStart":"2026-02-06","quote":"Er is geen toelating vereist voor het onmiddellijk nemen van passende consolidatie- en beveiligingsmaatregelen in geval van nood."},{"id":"e4","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-fd3df827c718ed3bbcfbb248","versionId":"1538245","versionStart":"2026-02-06","quote":"Er is geen toelating vereist voor de handelingen die zijn opgelegd in een waarschuwing als vermeld in artikel 10, §2, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, als voldaan is aan al de volgende voorwaarden:"},{"id":"e5","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-fd3df827c718ed3bbcfbb248","versionId":"1538245","versionStart":"2026-02-06","quote":"1° de waarschuwing wordt gegeven door een toezichthouder van het agentschap, door een inspecteur Onroerend Erfgoed of door een toezichthouder van een erkende onroerenderfgoedgemeente, voor het grondgebied van die gemeente;"},{"id":"e6","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-fd3df827c718ed3bbcfbb248","versionId":"1538245","versionStart":"2026-02-06","quote":"2° de handelingen worden uitgevoerd volgens de voorwaarden en termijnen die zijn bepaald in de waarschuwing;"},{"id":"e7","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-fd3df827c718ed3bbcfbb248","versionId":"1538245","versionStart":"2026-02-06","quote":"3° de waarschuwing is nog niet ingetrokken en het voorwerp ervan is niet strijdig met publieke herstelmaatregelen als vermeld in artikel 2, 23°, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, of beveiligingsmaatregelen als vermeld in artikel 2, 10°, van het voormelde decreet."},{"id":"e8","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-fd3df827c718ed3bbcfbb248","versionId":"1538245","versionStart":"2026-02-06","quote":"Er is geen toelating vereist voor de handelingen die zijn opgelegd in een aanmaning als vermeld in artikel 49 van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, als voldaan is aan al de volgende voorwaarden:"},{"id":"e9","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-fd3df827c718ed3bbcfbb248","versionId":"1538245","versionStart":"2026-02-06","quote":"1° de aanmaning wordt gegeven door een inspecteur Onroerend Erfgoed of een andere bevoegde herstelinstantie;"},{"id":"e10","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-fd3df827c718ed3bbcfbb248","versionId":"1538245","versionStart":"2026-02-06","quote":"2° de handelingen worden uitgevoerd volgens de voorwaarden en termijnen die zijn bepaald in de aanmaning;"},{"id":"e11","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-fd3df827c718ed3bbcfbb248","versionId":"1538245","versionStart":"2026-02-06","quote":"3° de aanmaning is nog niet ingetrokken en het voorwerp ervan is niet strijdig met publieke herstelmaatregelen als vermeld in artikel 2, 23°, van het voormelde decreet, of beveiligingsmaatregelen als vermeld in artikel 2, 10°, van het voormelde decreet."},{"id":"e12","sourceId":"flemish-heritage-decree-2013","passageId":"p-19d077540184f88d01393560","versionId":"1507133","versionStart":"2026-04-01","quote":"In aanvulling van artikel 71, §2, derde lid, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023 is de uitvoering van publieke herstel- en beveiligings-maatregelen vrijgesteld van de vergunningen, toelatingen of machtigingen die zijn ingesteld door dit decreet of de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009."}],"actor":{"text":"Persons moving cultural goods and heritage elements immovable by destination in a protected monument","evidenceIds":["e1"]},"action":{"text":"Obtain agency authorisation before moving such goods.","evidenceIds":["e1"]},"conditions":[{"text":"Only for cultural goods (cultuurgoederen) in a protected monument owned by a private person or a private legal person: the goods are included in a protection decision or an approved management plan, or a premium was granted earlier for their management (Article 2.1, 21°/1). This condition does not apply to heritage elements (erfgoedelementen).","evidenceIds":["e2"]}],"exceptions":[{"text":"Emergency: no authorisation is required for immediately taking suitable consolidation and safety measures (Government decree Article 6.1.3, first paragraph).","evidenceIds":["e3"]},{"text":"Acts imposed in a warning (waarschuwing) under Article 10, § 2, of the Flemish Enforcement Framework Decree of 14 July 2023 need no authorisation if all conditions are met: an agency supervisor, a heritage inspector or, for its territory, a supervisor of a recognised heritage municipality gave it; the acts follow its conditions and periods; it is not withdrawn; and its object does not conflict with public restoration or safety measures.","evidenceIds":["e4","e5","e6","e7"]},{"text":"Acts imposed in a formal notice (aanmaning) under Article 49 of that Framework Decree need no authorisation if all conditions are met: a heritage inspector or another competent restoration authority gave it; the acts follow its conditions and periods; it is not withdrawn; and its object does not conflict with public restoration or safety measures.","evidenceIds":["e8","e9","e10","e11"]},{"text":"The execution of public restoration and safety measures is exempt from the authorisations created by the Immovable Heritage Decree (Article 11.1.1, § 1, second paragraph).","evidenceIds":["e12"]}],"limitations":["Unreviewed research from archived Art. 6.4.5; version 1501691 (2024-06-01T00:00:00 to ?); batch P1-015 package rq-b393637ee9b3060dd9c6dd5e9594f0bd. Verify the complete article, exceptions, applicable date, authentic publication, amendments, transitional measures and referenced provisions before use.","The recorded publisher version is not a verified effective period. Empty claim arrays are not proof of absence. No executable rule or entitlement determination.","Article 6.1.3 of the Government decree says in general terms that no authorisation is required and stands among the generic rules for protected property; it does not name Article 6.4.5. That it also covers this authorisation is read from that general wording. The decree of 12 December 2025 that amended it cites both Articles 6.4.4 and 6.4.5 of the decree as legal basis.","After emergency measures the rights holder or user must notify the damage and the measures without delay (Government decree Article 6.4.1); that duty is outside this record.","Whether a management-plan exemption under Article 6.2.2 of the Government decree also covers this authorisation is UNKNOWN. For goods also protected as a masterpiece (topstuk) the authorisation to move stays required (Article 6.4.5, second paragraph, 2°). Whether the owner is private and whether the goods are listed must be established; unknown facts do not mean that no authorisation is needed.","LR5 improvement 2026-12-23: definition limit for cultural goods in private ownership and the exemptions of Article 6.1.3 of the Government decree and Article 11.1.1 of the decree added after review claude-20261223-rv2d, package lp-28bb47730e0eca583acd6d39."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-04-01","evidenceIds":["e2","e12"],"note":"Start of the archived Codex Vlaanderen version of Art. 2.1, Art. 11.1.1, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-df949b75-ce32-4c92-a549-4d69ebc50011

- inputSha256: `02130d4c8e0eb8f85a2fa52a3ff86cd6decca152df5bd20c153f37b32f7a180c`
- dependencyDigests: `{}`
- passages: flemish-heritage-decree-2013/p-c346ea6f00868d0223edb87c (context), flemish-heritage-decree-2013/p-807c5b5f940d34543805490c (cited), flemish-heritage-decree-2013/p-78768a8689465dd99a200a69 (context), flemish-heritage-decree-2013/p-bb84cc4a554a6b08d51e4faa (context), flemish-heritage-decree-2013/p-1d887400c37a314050e1a07d (cited), flemish-heritage-decree-2013/p-e262affa7c0a5adcb7319a23 (cited), flemish-heritage-decree-2013/p-ef9588df22ca4bfffe325d9b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-df949b75-ce32-4c92-a549-4d69ebc50011","kind":"obligation","title":"Immovable Heritage Decree art. 5.4.4, first paragraph, first sentence (version from 1 April 2019): the authority granting an environmental permit for urban-planning acts or for subdividing land includes compliance with the acknowledged archaeology note and with the Decree as a condition in the permit, except in the exemption cases of art. 5.4.1, third paragraph, and art. 5.4.2, fourth and fifth paragraphs","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-decree-2013","passageId":"p-807c5b5f940d34543805490c","versionId":"1349469","versionStart":"2019-04-01","versionEnd":"2999-12-31","quote":"De verlener van de omgevingsvergunning voor stedenbouwkundige handelingen of voor het verkavelen van gronden neemt, behoudens in de gevallen omschreven in artikel 5.4.1, derde lid, en artikel 5.4.2, vierde en vijfde lid, het naleven van de archeologienota waarvan akte is genomen en van dit decreet op als voorwaarde in de vergunning."},{"id":"e2","sourceId":"flemish-heritage-decree-2013","passageId":"p-1d887400c37a314050e1a07d","versionId":"1455665","versionStart":"2023-01-01","versionEnd":"2999-12-31","quote":"De aanvrager van een omgevingsvergunning voor stedenbouwkundige handelingen wordt van die verplichting vrijgesteld:"},{"id":"e3","sourceId":"flemish-heritage-decree-2013","passageId":"p-e262affa7c0a5adcb7319a23","versionId":"1455666","versionStart":"2023-01-01","quote":"In de volgende gevallen wordt de aanvrager van een omgevingsvergunning voor het verkavelen van gronden van de verplichting, vermeld in het eerste lid, vrijgesteld:"},{"id":"e4","sourceId":"flemish-heritage-decree-2013","passageId":"p-e262affa7c0a5adcb7319a23","versionId":"1455666","versionStart":"2023-01-01","quote":"Bij de aanvraag voor het bijstellen van een omgevingsvergunning voor het verkavelen van gronden overeenkomstig artikel 85 en 86 van het decreet van 25 april 2014 betreffende de omgevingsvergunning moet geen gemelde archeologienota worden toegevoegd, voor zover dit niet gepaard gaat met bijkomende ingrepen in de bodem."}],"actor":{"text":"The authority granting the environmental permit for urban-planning acts or for subdividing land (de verlener van de omgevingsvergunning).","evidenceIds":["e1"]},"action":{"text":"Includes, as a condition in the permit, compliance with the acknowledged archaeology note (archeologienota waarvan akte is genomen) and with the Decree.","evidenceIds":["e1"]},"conditions":[{"text":"An acknowledged archaeology note exists for the application: the sentence speaks of 'de archeologienota waarvan akte is genomen'. The sentence does not expressly address an application for which no note was required because none of the situations of art. 5.4.1, first paragraph, or of art. 5.4.2 applies; it names only the exemption cases as exceptions.","evidenceIds":["e1"]}],"exceptions":[{"text":"Not in the cases described in art. 5.4.1, third paragraph: in the current text that paragraph is the list of nine cases in which the applicant for a permit for urban-planning acts is exempted from the archaeology note (see lk-d29c1a7d-ca66-41bd-9c57-61958c5a0ce6).","evidenceIds":["e1","e2"]},{"text":"Not in the cases described in art. 5.4.2, fourth paragraph (the exemptions for subdivision permits) and fifth paragraph (no notified note needs to be added to an application to adjust a subdivision permit under arts. 85 and 86 of the Environmental Permit Decree, insofar as it involves no additional soil interventions).","evidenceIds":["e1","e3","e4"]}],"limitations":["Version dates are publisher metadata, not verified legal applicability: the Codex Vlaanderen version dates of each quoted passage were added by legal-review.py fill; whether the quoted version is the one in force on a given date, and any later amendment, was not verified.","Version read: art. 5.4.4 in the Codex version from 1 April 2019 (version 1349469, publisher end 2999-12-31). The future version with publisher start 3000-01-01 (p-512517ad10fca0575061b2f2, version 1513606) has the same first and second paragraphs word for word; only its third paragraph differs (lk-f82ea037-9697-4344-ae9c-89892ed720d8).","The paragraph numbers of arts. 5.4.1 and 5.4.2 were counted in their current versions (from 1 January 2023), which are later than this version of art. 5.4.4; the definition paragraph of art. 5.4.1 ('In het derde lid wordt verstaan onder gebieden waar geen archeologisch erfgoed te verwachten valt …') confirms that its third paragraph is the exemption list. Whether earlier amendments changed the paragraph numbering was not verified.","Relevance (inference, not stated in this article): no construction-company obligation; this is a duty of the permit-granting authority only. Its indirect effect is that the condition binds the permit holder, so a company carrying out the works under such a permit works under a permit whose conditions include compliance with the acknowledged note; the note's own content (phasing, excavation zones, conditions of the acknowledgement) was not read. Flie could record the condition with the site's other permit conditions as company-entered data.","Negative scenario: a permit for renovation works without additional soil intervention (exemption 5° of art. 5.4.1) falls under the stated exception, so this article does not require the condition to be included. Likewise, a permit for works below the thresholds of art. 5.4.1, first paragraph (no note was required and none was acknowledged), has no acknowledged note whose compliance could be made a condition; the text does not say so expressly.","The second paragraph (the grantor sends a copy of the permit to the agency in writing within a ten-day term of order) binds only the authority and is not recorded as a separate claim. Exceptions checked in arts. 5.4.1 to 5.4.4 of the Decree: those found are listed.","LR5 improvement 2026-12-11: added the condition, presupposed by the text, that an acknowledged archaeology note exists for the application, a negative scenario for a permit below the thresholds without a note, and an explicit statement that the duty binds only the authority.","No executable rule, eligibility determination or government submission. Research proposition, not reviewed; not legal advice. Empty arrays do not establish the absence of further conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e2","e3","e4"],"note":"Start of the archived Codex Vlaanderen version of Art. 5.4.1, Art. 5.4.2, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-e0c76551-7c7b-4dd1-9c14-01a05f4fc731

- inputSha256: `023e32146eb16c505f906c650d63f5170f4ca779242ceeb836b09cd1fa0db89c`
- dependencyDigests: `{"lk-d29c1a7d-ca66-41bd-9c57-61958c5a0ce6": "6a8a2d107a5b99ec9b772aa79800d3f2a292a0c78ff640155dfb8c02f10c7ea9"}`
- passages: flemish-heritage-decree-2013/p-fa4777b5085532e6885425d3 (context), flemish-heritage-decree-2013/p-1ec706e0c4d6ad30dbc56401 (cited), flemish-heritage-decree-2013/p-935a8ae7415825bc013c553e (context), flemish-heritage-decree-2013/p-bb84cc4a554a6b08d51e4faa (context), flemish-heritage-decree-2013/p-1d887400c37a314050e1a07d (cited), flemish-heritage-decree-2013/p-e262affa7c0a5adcb7319a23 (cited), flemish-heritage-decree-2013/p-ef9588df22ca4bfffe325d9b (context), flemish-heritage-decree-2013/p-807c5b5f940d34543805490c (context), flemish-heritage-decree-2013/p-78768a8689465dd99a200a69 (cited), flemish-heritage-decree-2013/p-5851df158ca50db84d3e2603 (context), flemish-heritage-decree-2013/p-5f334df279dbd3f3f7469f33 (cited), flemish-heritage-decree-2013/p-c935197ffa0a20ffb6494412 (context), flemish-heritage-decree-2013/p-96448493b6489d8db891761d (context), flemish-heritage-decree-2013/p-70b3f0e8061fcfaeee8fbce1 (cited), flemish-heritage-decree-2013/p-405918af06522bc8afe20dc7 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e0c76551-7c7b-4dd1-9c14-01a05f4fc731","kind":"obligation","title":"Archaeology note submission following preliminary investigation","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-decree-2013","passageId":"p-1ec706e0c4d6ad30dbc56401","versionId":"1349473","versionStart":"2019-04-01","quote":"Na het beëindigen van het archeologisch vooronderzoek meldt de door de initiatiefnemer gemachtigde archeoloog een archeologienota aan het agentschap of in voorkomend geval aan de erkende onroerenderfgoedgemeente via het digitale platform dat het agentschap daarvoor beschikbaar stelt."},{"id":"e2","sourceId":"flemish-heritage-decree-2013","passageId":"p-1ec706e0c4d6ad30dbc56401","versionId":"1349473","versionStart":"2019-04-01","quote":"Als de archeologienota betrekking heeft op percelen die op het grondgebied van meerdere gemeenten liggen, meldt de erkende archeoloog de archeologienota aan het agentschap."},{"id":"e3","sourceId":"flemish-heritage-decree-2013","passageId":"p-1d887400c37a314050e1a07d","versionId":"1455665","versionStart":"2023-01-01","versionEnd":"2999-12-31","quote":"Voorafgaand aan het aanvragen van een omgevingsvergunning voor stedenbouwkundige handelingen moet een archeologienota zoals vermeld in artikel 5.4.8 en artikel 5.4.12 opgesteld en gemeld worden in volgende situaties:"},{"id":"e4","sourceId":"flemish-heritage-decree-2013","passageId":"p-e262affa7c0a5adcb7319a23","versionId":"1455666","versionStart":"2023-01-01","quote":"Voorafgaand aan het aanvragen van een omgevingsvergunning voor het verkavelen van gronden moet een archeologienota als vermeld in artikel 5.4.8 en artikel 5.4.12 opgesteld en gemeld worden in volgende situaties:"},{"id":"e5","sourceId":"flemish-heritage-decree-2013","passageId":"p-78768a8689465dd99a200a69","versionId":"1349470","versionStart":"2019-04-01","quote":"Als het onmogelijk of juridisch, economisch of maatschappelijk onwenselijk is om voorafgaand aan het aanvragen van de omgevingsvergunning voor stedenbouwkundige handelingen of voor het verkavelen van gronden een archeologisch vooronderzoek met ingreep in de bodem uit te voeren, meldt de erkende archeoloog de resultaten van het archeologisch vooronderzoek zonder ingreep in de bodem bij het agentschap of in voorkomend geval bij de erkende onroerenderfgoedgemeente in de vorm van een archeologienota overeenkomstig onderafdeling 7 en volgt verder de procedure omschreven in die onderafdeling."},{"id":"e6","sourceId":"flemish-heritage-decree-2013","passageId":"p-5f334df279dbd3f3f7469f33","versionId":"1349480","versionStart":"2019-04-01","quote":"Na het beëindigen van het archeologisch vooronderzoek met ingreep in de bodem meldt de erkende archeoloog een nota aan het agentschap of in voorkomend geval aan de erkende onroerenderfgoedgemeente."},{"id":"e7","sourceId":"flemish-heritage-decree-2013","passageId":"p-70b3f0e8061fcfaeee8fbce1","versionId":"1349486","versionStart":"2019-04-01","quote":"Als het digitale platform, vermeld in de artikelen 5.4.6, 5.4.8, 5.4.12, 5.4.20, 5.4.21 en 5.5.4 omwille van technische redenen onbeschikbaar is, kan de erkende archeoloog of het agentschap indienen of verzenden per beveiligde zending."}],"actor":{"text":"Archaeologist authorised by project initiator","evidenceIds":["e1","e2"]},"action":{"text":"Notify an archaeology note (archeologienota) to the agency or, where competent, the recognised heritage municipality via the digital platform of the agency after completing the preliminary archaeological investigation.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The preliminary investigation was completed before the application for an environmental permit for urban-planning acts or for subdividing land, in one of the situations of Article 5.4.1 or 5.4.2 in which an archaeology note is required.","evidenceIds":["e3","e4"]}],"exceptions":[{"text":"For parcels across multiple municipalities, submit to agency.","evidenceIds":["e1","e2"]},{"text":"Postponed route: if a preliminary investigation with ground disturbance before the permit application is impossible or legally, economically or socially undesirable, the archaeologist follows subdivision 7 instead: an archaeology note under Article 5.4.12 on the investigation without ground disturbance and, after the later investigation with ground disturbance, a separate document called a \"nota\" (Article 5.4.16).","evidenceIds":["e5","e6"]},{"text":"If the digital platform is unavailable for technical reasons, the recognised archaeologist may submit by secured delivery (beveiligde zending).","evidenceIds":["e7"]}],"timing":[{"text":"After completion of preliminary investigation.","evidenceIds":["e1","e2"]}],"limitations":["Unreviewed research from archived Art. 5.4.8; version 1349473 (2019-04-01T00:00:00 to ?); batch P1-015 package rq-b805ead88cd2b27fb6742c4abec1cea5. Verify the complete article, exceptions, applicable date, authentic publication, amendments, transitional measures and referenced provisions before use.","The recorded publisher version is not a verified effective period. Empty claim arrays are not proof of absence. No executable rule or entitlement determination.","Investigation for scientific questions is not covered: it ends in an archaeology report and a final report (Article 5.5.4). The applicant exemptions of Articles 5.4.1 and 5.4.2 are not repeated here.","The minimum content of the archaeology note (Article 5.4.8, second paragraph, and implementing rules) is outside this record.","LR5 improvement 2026-12-23: link to the permit application, postponed route and secured delivery added, and the archaeology note named in the action, after review claude-20261223-rv2d, package lp-28bb47730e0eca583acd6d39."],"relationships":[{"type":"DEPENDS_ON","target":"lk-d29c1a7d-ca66-41bd-9c57-61958c5a0ce6","evidenceIds":["e3"],"note":"That record states when an archaeology note under Articles 5.4.8 and 5.4.12 is required before an application for urban-planning acts."}],"unresolvedReferences":[{"type":"DEPENDS_ON","citation":"Immovable Heritage Decree Article 5.4.2 (archaeology note before an application for a permit to subdivide land)","sourceId":"flemish-heritage-decree-2013","evidenceIds":["e4"],"note":"No proposition on this obligation was found."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e3","e4"],"note":"Start of the archived Codex Vlaanderen version of Art. 5.4.1, Art. 5.4.2, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-f82ea037-9697-4344-ae9c-89892ed720d8

- inputSha256: `0ffba28bed684404b9d25f3423716edf28b8e9992a6541732575411894d72721`
- dependencyDigests: `{}`
- passages: flemish-heritage-decree-2013/p-f4c6929ca011b4ef39afadf6 (context), flemish-heritage-decree-2013/p-512517ad10fca0575061b2f2 (cited), flemish-heritage-decree-2013/p-58bf64f399030bf743c535d0 (context), flemish-permit-decree-2014/p-4e5298d1066d0bf71a7927ce (context), flemish-permit-decree-2014/p-8272a3f5438c0494b1c7ab2f (cited), flemish-permit-decree-2014/p-a678cfcebd14c953e7fb94f9 (context), flemish-permit-decree-2014/p-5f4c07a122b6062643a89a44 (context), flemish-permit-decree-2014/p-1a31a067aac3eccf5e125fa3 (cited), flemish-permit-decree-2014/p-30734181c74f29637e8abf3f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f82ea037-9697-4344-ae9c-89892ed720d8","kind":"deadline","title":"Immovable Heritage Decree art. 5.4.4, third paragraph (future version, commencement unknown; publisher start 3000-01-01): for an application under art. 5.4.1 or 5.4.2 to which a notified archaeology note was added, the permit-granting authority in first or last administrative instance may decide within the expiry periods of articles 34 and 62 (instead of the current arts. 32, 46 and 66) of the Environmental Permit Decree only if the applicant delivered the acknowledgement of the note before the permit is granted","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-decree-2013","passageId":"p-512517ad10fca0575061b2f2","versionId":"1513606","versionStart":"3000-01-01","quote":"De verlener in eerste of laatste administratieve aanleg van de omgevingsvergunning voor stedenbouwkundige handelingen of de omgevingsvergunning voor het verkavelen van gronden kan over een vergunningsaanvraag als vermeld in artikel 5.4.1 en 5.4.2 van dit decreet, waarbij een gemelde archeologienota toegevoegd is, alleen maar een beslissing nemen binnen de vervaltermijnen, vermeld in artikel 34 en 62, van het decreet van 25 april 2014 betreffende de omgevingsvergunning, als de aktename van de gemelde archeologienota bezorgd is door de vergunningsaanvrager voorafgaand aan het verlenen van de vergunning."},{"id":"e2","sourceId":"flemish-permit-decree-2014","passageId":"p-8272a3f5438c0494b1c7ab2f","versionId":"1513478","versionStart":"3000-01-01","quote":"Als er geen archeologienota, waarvan akte is genomen, is bezorgd voor het verstrijken van de beslissingstermijn, vermeld in artikel 34, wordt de omgevingsvergunning geweigerd."},{"id":"e3","sourceId":"flemish-permit-decree-2014","passageId":"p-1a31a067aac3eccf5e125fa3","versionId":"1513508","versionStart":"3000-01-01","quote":"Artikel 34, §2, 36 en 37 zijn van overeenkomstige toepassing op de beslissing over de aanvraag in de procedure in beroep."}],"actor":{"text":"The authority granting the environmental permit for urban-planning acts or for subdividing land, in first or last administrative instance (de verlener in eerste of laatste administratieve aanleg), for an application under art. 5.4.1 or 5.4.2 to which a notified archaeology note was added.","evidenceIds":["e1"]},"action":{"text":"May decide on such an application within the expiry periods of arts. 34 and 62 of the Environmental Permit Decree only if the applicant (vergunningsaanvrager) has delivered the acknowledgement (aktename) of the notified archaeology note before the permit is granted ('kan ... alleen maar een beslissing nemen ... als de aktename ... bezorgd is').","evidenceIds":["e1"]},"conditions":[{"text":"The application falls under art. 5.4.1 or 5.4.2 and a notified archaeology note was added to it (rather than an already acknowledged note).","evidenceIds":["e1"]},{"text":"The applicant delivered the acknowledgement of the notified note before the permit is granted. In this paragraph the delivery is a condition of the authority's power to decide, not a duty imposed on the applicant; the applicant's own duty to deliver is in art. 5.4.3 (not assigned here).","evidenceIds":["e1"]}],"timing":[{"text":"The acknowledgement must have been delivered before the permit is granted; the authority's decision falls within the expiry periods of arts. 34 (first instance) and 62 (appeal) of the Environmental Permit Decree, both in their future versions.","evidenceIds":["e1"]},{"text":"In the future version of the Environmental Permit Decree (also publisher start 3000-01-01), art. 37, § 2, provides that the permit is refused if no acknowledged note is delivered before the decision period of art. 34 expires, and art. 62 applies art. 37 mutatis mutandis in the appeal procedure.","evidenceIds":["e2","e3"]}],"limitations":["Version dates are publisher metadata, not verified legal applicability: the Codex Vlaanderen version dates of each quoted passage were added by legal-review.py fill; whether the quoted version is the one in force on a given date, and any later amendment, was not verified.","The future version carries the publisher start date 3000-01-01 (Codex ToekomstigeArtikelVersies). The source notes explain 2900-01-01 as a placeholder for a date still to be set but do not explain 3000-01-01; its meaning is not guessed here and the commencement is treated as unknown. The current version of the same article ends on 2999-12-31 in the publisher metadata.","What differs from the current version: the current art. 5.4.4 (version from 1 April 2019, p-807c5b5f940d34543805490c, version 1349469) was compared line by line with this future version (version 1513606). The first and second paragraphs are identical; in the third paragraph the current text refers to the expiry periods of 'artikel 32, § 1, § 2 en § 3, artikel 46, § 1, en artikel 66, § 1, § 2, § 2/1 en § 3' of the Environmental Permit Decree, the future text to 'artikel 34 en 62'. The amending act behind the future versions of both decrees is not archived and was not read; the length of the future decision periods (art. 34 and art. 62 refer to sixty days with extensions) was not researched here.","Not current law: the current rule (refusal if the acknowledged note is not delivered before the decision period of arts. 32, 46 or 66 ends) is recorded from the Environmental Permit Decree side in lk-9a679cc0-65bd-4581-98f5-96e2351f7695; until this future version commences, that record and the current art. 5.4.4 apply.","Negative scenario: an application to which an already acknowledged archaeology note was added, or an application exempted under art. 5.4.1, third paragraph, is not an application 'waarbij een gemelde archeologienota toegevoegd is', so this paragraph does not apply to it.","Related: art. 5.4.3 (current version from 1 April 2019 and a future version with publisher start 3000-01-01, p-f4c6929ca011b4ef39afadf6, not assigned and not researched here) states the applicant's duty to deliver the acknowledged note before the same periods expire. Exceptions checked in the future versions of arts. 5.4.1, 5.4.3 and 5.4.4 of the Decree and arts. 34, 37 and 62 of the Environmental Permit Decree: none found.","LR5 improvement 2026-12-11: the actor and action were changed from the applicant to the permit-granting authority in first or last administrative instance, the grammatical and legal subject of the third paragraph ('De verlener ... kan ... alleen maar een beslissing nemen'); the applicant's delivery of the acknowledgement is now recorded as a condition of the authority's power to decide. For the applicant, the consequence of a late delivery is the refusal under the future art. 37, § 2 of the Environmental Permit Decree (e2, e3).","No executable rule, eligibility determination or government submission. Research proposition, not reviewed; not legal advice. Empty arrays do not establish the absence of further conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"3000-01-01","evidenceIds":["e1","e2","e3"],"note":"Start of the archived Codex Vlaanderen version of Art. 5.4.4, Art. 37, Art. 62, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-f8f2ee0f-bfc9-46d6-ad1c-09fd3e149665

- inputSha256: `2085a4439d4223dc21dbb57edda1d8a52c6e22c4d1165759538a8f75ddbae4f9`
- dependencyDigests: `{"lk-d29c1a7d-ca66-41bd-9c57-61958c5a0ce6": "6a8a2d107a5b99ec9b772aa79800d3f2a292a0c78ff640155dfb8c02f10c7ea9"}`
- passages: flemish-heritage-decree-2013/p-bb84cc4a554a6b08d51e4faa (context), flemish-heritage-decree-2013/p-1d887400c37a314050e1a07d (cited), flemish-heritage-decree-2013/p-e262affa7c0a5adcb7319a23 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f8f2ee0f-bfc9-46d6-ad1c-09fd3e149665","kind":"exception","title":"Immovable Heritage Decree art. 5.4.1, fifth paragraph (version from 1 January 2023): the applicant for an environmental permit for urban-planning acts may submit an archaeology note that was already acknowledged if the application concerns the same parcel or parcels and the soil intervention of the works matches the one described in that note; if that note imposed an archaeological excavation, it must have been carried out and an archaeology report delivered to the agency","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-decree-2013","passageId":"p-1d887400c37a314050e1a07d","versionId":"1455665","versionStart":"2023-01-01","versionEnd":"2999-12-31","quote":"De aanvrager van een omgevingsvergunning voor stedenbouwkundige handelingen kan een archeologienota waarvan al akte is genomen indienen als de aanvraag betrekking heeft op hetzelfde perceel of dezelfde percelen en als de ingreep in de bodem van de te vergunnen werken overeenkomt met de ingreep in de bodem van de vergunningsplichtige werkzaamheden die in de archeologienota waarvan akte is genomen zijn omschreven."},{"id":"e2","sourceId":"flemish-heritage-decree-2013","passageId":"p-1d887400c37a314050e1a07d","versionId":"1455665","versionStart":"2023-01-01","versionEnd":"2999-12-31","quote":"Als er in de archeologienota een archeologische opgraving werd opgelegd, moet deze zijn uitgevoerd en moet daarover een archeologierapport aan het agentschap zijn bezorgd."},{"id":"e3","sourceId":"flemish-heritage-decree-2013","passageId":"p-1d887400c37a314050e1a07d","versionId":"1455665","versionStart":"2023-01-01","versionEnd":"2999-12-31","quote":"In het geval dat er gebruik is gemaakt van onderafdeling 7 van deze afdeling, moet de nota waarvan akte is genomen zijn uitgevoerd. Als er in de nota een archeologische opgraving wordt opgelegd, moet daarover een archeologierapport aan het agentschap zijn bezorgd."}],"actor":{"text":"The applicant for an environmental permit for urban-planning acts (aanvrager van een omgevingsvergunning voor stedenbouwkundige handelingen).","evidenceIds":["e1"]},"action":{"text":"May submit an archaeology note of which acknowledgement has already been taken (archeologienota waarvan al akte is genomen) instead of a new one.","evidenceIds":["e1"]},"conditions":[{"text":"The application concerns the same parcel or the same parcels AND the soil intervention of the works to be permitted corresponds to the soil intervention of the permit-bound works described in the acknowledged note.","evidenceIds":["e1"]},{"text":"If the acknowledged note imposed an archaeological excavation, the excavation must have been carried out and an archaeology report on it must have been delivered to the agency.","evidenceIds":["e2"]},{"text":"If subsection 7 of this section was used, the acknowledged 'nota' must have been carried out, and if that nota imposes an archaeological excavation, an archaeology report on it must have been delivered to the agency.","evidenceIds":["e3"]}],"limitations":["Version dates are publisher metadata, not verified legal applicability: the Codex Vlaanderen version dates of each quoted passage were added by legal-review.py fill; whether the quoted version is the one in force on a given date, and any later amendment, was not verified.","Version read: art. 5.4.1 in the Codex version from 1 January 2023 (version 1455665, publisher end 2999-12-31). The future version with publisher start 3000-01-01 (p-cf818ff501e3fafd31dd7e68) has the same fifth paragraph word for word (checked line by line); its commencement is unknown.","Negative scenario: the earlier acknowledged note covered a smaller soil intervention than the works now applied for, or other parcels; the condition of the first sentence is not met and this paragraph does not allow its reuse.","In the archived Codex structure (legal-sources/flemish-heritage-decree-2013.json, table of contents of Hoofdstuk 5, Afdeling 4) 'onderafdeling 7 van deze afdeling' is 'Onderafdeling 7 Procedure bij de onmogelijkheid of de onwenselijkheid om voorafgaand aan het aanvragen van de vergunning een archeologisch vooronderzoek met ingreep in de bodem uit te voeren' and comprises arts. 5.4.12 to 5.4.19 (the 'nota' procedure where preliminary research with soil intervention before the application is impossible or undesirable). The text sets no time limit on how old the acknowledged note may be.","Exceptions checked in arts. 5.4.1 to 5.4.4, 5.4.9 and 5.4.17 of the Decree: none found that limit this possibility. The parallel rule for subdivision permits is in art. 5.4.2 and is not covered here. The duty to draw up a note in the first place, and its exemptions, are in lk-d29c1a7d-ca66-41bd-9c57-61958c5a0ce6.","Relevance (inference): a contractor working for a client on a phased project may see a note reused; Flie could record the acknowledged note's reference per site as company-entered data.","LR5 improvement 2026-12-11: the paragraph locator was corrected from the fourth to the fifth paragraph of art. 5.4.1 (the paragraphs are separated by blank lines in the archived text: third = the nine exemptions, as 'In het derde lid wordt verstaan' confirms; fourth = 'De Vlaamse Regering kan de nadere regels voor deze vrijstellingen bepalen.'; fifth = this reuse rule; sixth = the definition); the composition of subsection 7 (arts. 5.4.12 to 5.4.19) was confirmed from the archived Codex structure; an EXCEPTION_TO relationship to the duty in lk-d29c1a7d-ca66-41bd-9c57-61958c5a0ce6 (same article and version) was added.","No executable rule, eligibility determination or government submission. Research proposition, not reviewed; not legal advice. Empty arrays do not establish the absence of further conditions or exceptions."],"relationships":[{"type":"EXCEPTION_TO","target":"lk-d29c1a7d-ca66-41bd-9c57-61958c5a0ce6","evidenceIds":["e1"],"note":"Art. 5.4.1, fifth paragraph (same version 1455665) lets the applicant submit an archaeology note 'waarvan al akte is genomen' instead of drawing up and notifying a new note under the first paragraph, when the parcels and the soil intervention match."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e1","e2","e3"],"note":"Start of the archived Codex Vlaanderen version of Art. 5.4.1, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-01771a42-fcc9-46d1-9ba7-5a7153d732f2

- inputSha256: `a5d41299c81e33e73c142927f08ea098464da6ba32a85f5c20c46a155dd0b2b4`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-c365593bfe7aae58948ea4f0 (context), flemish-heritage-government-decree-2014/p-d546517aea8fa571e25eedca (cited), flemish-heritage-government-decree-2014/p-36899770fff8194f9e5f44dc (context)

```json
{"schemaVersion":"1.2.0","id":"lk-01771a42-fcc9-46d1-9ba7-5a7153d732f2","kind":"prohibition","title":"Research premium work must await commitment of premium","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-d546517aea8fa571e25eedca","versionId":"1413711","versionStart":"2020-12-15","quote":"De werken of diensten waarvoor een onderzoekspremie wordt gevraagd, mogen pas worden gestart na de vastlegging van de premie."}],"actor":{"text":"Party seeking a research premium","evidenceIds":["e1"]},"action":{"text":"Do not start the relevant work or services before the premium is committed.","evidenceIds":["e1"]},"limitations":["Unreviewed research from archived Art. 11.3.7/1; version 1413711 (2020-12-15T00:00:00 to ?); batch P1-015 package rq-20c98630f5e8c42b5c9dd62109c0a5ff. Verify the complete article, exceptions, applicable date, authentic publication, amendments, transitional measures and referenced provisions before use.","The recorded publisher version is not a verified effective period. Empty claim arrays are not proof of absence. No executable rule or entitlement determination."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2020-12-15","evidenceIds":["e1"],"note":"Start of the archived Codex Vlaanderen version of Art. 11.3.7/1, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-051e04bf-b00b-4802-880d-e3e43179a5ed

- inputSha256: `9d74051ea6e0c8efbef99af192134913ae0abf4729c8a0c757a2b322cc86e89a`
- dependencyDigests: `{"lk-a9024538-00ac-4e4a-aa52-385e1a52e4d6": "577ed615483b95afd4933e625755b0c35c61e7e97b6b22774c9c2ff5b2775de8"}`
- passages: flemish-heritage-government-decree-2014/p-6fb5d991a06f3a0e0451095f (context), flemish-heritage-government-decree-2014/p-05a3d3bf92be270be885e6b8 (cited), flemish-heritage-government-decree-2014/p-88d1ea528aeab3aa6e4a394b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-051e04bf-b00b-4802-880d-e3e43179a5ed","kind":"obligation","title":"Recognised heritage depot subsidy under a cooperation agreement (Government decree Article 10.1.22, second paragraph): the heritage agency notifies the applicant in writing of the decision of the minister","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-05a3d3bf92be270be885e6b8","versionId":"1455991","versionStart":"2023-01-01","quote":"Het agentschap brengt het erkende onroerenderfgoeddepot schriftelijk op de hoogte van de beslissing, vermeld in het eerste lid."}],"actor":{"text":"The heritage agency (agentschap).","evidenceIds":["e1"]},"action":{"text":"Inform the recognised heritage depot in writing of the decision of the minister on the subsidy.","evidenceIds":["e1"]},"conditions":[{"text":"The minister has taken the decision meant in the first paragraph of the article.","evidenceIds":["e1"]}],"limitations":["Read in the archived Codex Vlaanderen consolidation: Article 10.1.22, version 1455991 (publisher start 1 January 2023, no end date). The publisher dates are not a verified effective period; the Official Gazette text was not compared.","The article sets no period for this notice: 30 April is the date for the decision of the minister (lk-a9024538-00ac-4e4a-aa52-385e1a52e4d6), not for the notice.","The article does not mention a digital platform or a secured dispatch for this notice; whether another rule allows or requires one was not determined.","Negative scenario: a notice sent after 30 April is not late under this article.","LR5 improvement 2026-12-23: split from lk-d3702778-5526-4513-b5be-9372d30c352a (review claude-20261223-rv2b, package lp-3def5074889707b34fdc1415).","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-d3702778-5526-4513-b5be-9372d30c352a","evidenceIds":["e1"],"note":"Notice by the agency; e1 repeats e2 of the compound record."},{"type":"DEPENDS_ON","target":"lk-a9024538-00ac-4e4a-aa52-385e1a52e4d6","evidenceIds":["e1"],"note":"The notice communicates the decision of the first paragraph."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e1"],"note":"Start of the archived Codex Vlaanderen version of Art. 10.1.22, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-055dccd8-5b74-462d-8a48-962287120239

- inputSha256: `ef77d163f43f146591a586a4b6b03dafabc0e5f5ba9672b941ec477417270f2c`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-8b83b95e7963ac2c938c4ffa (context), flemish-heritage-government-decree-2014/p-e48568e1fc3795054c9f1cbb (cited), flemish-heritage-government-decree-2014/p-d8de9272c119e2af27b3cfbc (context), flemish-heritage-government-decree-2014/p-9c48b2235859a31d683b88d8 (context), flemish-heritage-government-decree-2014/p-292410884955fab14f0c7f0c (cited), flemish-heritage-government-decree-2014/p-8206755bd00c21209306e2af (context), flemish-heritage-government-decree-2014/p-8fb9997e0e0af8f4e4428df2 (context), flemish-heritage-government-decree-2014/p-6e303573950ab09ff9096e27 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-055dccd8-5b74-462d-8a48-962287120239","kind":"deadline","title":"Recognised heritage municipality subsidy under a cooperation agreement (Government decree Article 10.1.36, first paragraph): the minister decides on the award by 30 April","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-e48568e1fc3795054c9f1cbb","versionId":"1456004","versionStart":"2023-01-01","quote":"Uiterlijk op 30 april van het jaar waarin de ontvankelijke subsidieaanvraag is ingediend, beslist de minister over de toekenning van de subsidie."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-292410884955fab14f0c7f0c","versionId":"1455997","versionStart":"2023-01-01","quote":"een subsidie toekennen aan een erkende onroerenderfgoedgemeente in het kader van een samenwerkingsovereenkomst."},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-6e303573950ab09ff9096e27","versionId":"1456002","versionStart":"2023-01-01","quote":"De subsidieaanvraag is ontvankelijk als ze tijdig wordt ingediend en volledig is."}],"actor":{"text":"The minister.","evidenceIds":["e1"]},"action":{"text":"Decide on the award of the subsidy for the recognised heritage municipality under a cooperation agreement.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The subsidy application is admissible: filed in time and complete.","evidenceIds":["e1","e3"]}],"timing":[{"text":"By 30 April at the latest of the year in which the admissible subsidy application was filed.","evidenceIds":["e1"]}],"limitations":["Read in the archived Codex Vlaanderen consolidation: Article 10.1.36, version 1456004 (publisher start 1 January 2023, no end date). The publisher dates are not a verified effective period; the Official Gazette text was not compared.","The article gives no consequence if the minister decides later or not at all; do not assume a tacit award or refusal. The notice of the decision is in lk-cd0315b0-0db0-48e4-8cac-220c44013513.","The rules on filing and completing the application (Article 10.1.34) are not stated in this record.","Negative scenario: for an application declared inadmissible, this article requires no decision on the award.","LR5 improvement 2026-12-23: split from lk-d231b7e9-9643-422f-b246-e4b31a0b4164 (review claude-20261223-rv2b, package lp-3def5074889707b34fdc1415).","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-d231b7e9-9643-422f-b246-e4b31a0b4164","evidenceIds":["e1"],"note":"Decision of the minister; e1 repeats e1 of the compound record."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e1","e2","e3"],"note":"Start of the archived Codex Vlaanderen version of Art. 10.1.36, Art. 10.1.29, Art. 10.1.34, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-0a0c8b0e-3b10-476e-b52d-2e79027ae9cd

- inputSha256: `7bdc3bb1b5bd527e30e136caa5e32af771023d2b7822fe2787f86a86ec2ee131`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-cf34630773a7a366b970c3f7 (context), flemish-heritage-government-decree-2014/p-094aa5d3b1d12073fa2f9e18 (cited), flemish-heritage-government-decree-2014/p-1b1d244964c072d9c121ce92 (context), flemish-heritage-government-decree-2014/p-0ac0c9d5859e2ebfe4c8210b (context), flemish-heritage-government-decree-2014/p-3528b61912dac75c02e06467 (cited), flemish-heritage-government-decree-2014/p-372eff048513144bfb73cd84 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0a0c8b0e-3b10-476e-b52d-2e79027ae9cd","kind":"financial","title":"Heritage operating subsidy (article 10.1.44): no payment and recovery for a part that the beneficiary cannot account for","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-094aa5d3b1d12073fa2f9e18","versionId":"1553529","versionStart":"2026-12-03","quote":"Als de begunstigde van de werkingssubsidie, vermeld in artikel 10.1.44, eerste lid, geen verantwoording kan geven over een deel van die subsidie, betaalt het agentschap dat deel niet uit en vordert het agentschap de te veel uitbetaalde bedragen terug."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-3528b61912dac75c02e06467","versionId":"1553519","versionStart":"2026-12-03","quote":"kan de minister op eigen initiatief een werkingssubsidie toekennen aan een stichting of vereniging met rechtspersoonlijkheid waarvan de structurele werking onder meer tot doel heeft om bij te dragen aan het Vlaamse onroerenderfgoedbeleid."}],"actor":{"text":"The heritage agency","evidenceIds":["e1"]},"action":{"text":"Does not pay the part of the operating subsidy that the beneficiary cannot account for, and recovers the amounts paid in excess.","evidenceIds":["e1"]},"conditions":[{"text":"The subsidy is the operating subsidy of article 10.1.44, which the minister may grant on their own initiative to a foundation or association with legal personality whose regular work contributes to Flemish heritage policy.","evidenceIds":["e2"]},{"text":"The beneficiary cannot account for a part of the subsidy.","evidenceIds":["e1"]}],"limitations":["Read in the archived Codex Vlaanderen text of the heritage government decree of 16 May 2014, article 10.1.54, third paragraph (version 1553529, publisher start 2026-12-03, no end date). The publisher dates are not a verified effective period.","The text sets no period for the recovery and does not say how the beneficiary must account for the use in this paragraph; the reports are in article 10.1.52. The act that inserted articles 10.1.44 to 10.1.55 with publisher start 3 December 2026 is not archived. Its entry into force and any transitional rule for subsidies already granted are UNKNOWN.","LR5 improvement 2026-12-23: split from the compound record lk-0b160003-a110-4e16-8016-00000000e167, which the Opus review claude-20261223-rv16a found to join separately amendable rules. This record states only the part that the beneficiary cannot account for (article 10.1.54, third paragraph). Quotations were checked against the archived text. The original keeps its text and history.","Research proposition, not validated. Empty claim arrays do not establish the absence of further conditions, exceptions or thresholds. Not legal advice and not an executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-0b160003-a110-4e16-8016-00000000e167","evidenceIds":["e1"],"note":"One-rule successor: the part that the beneficiary cannot account for (article 10.1.54, third paragraph)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-12-03","evidenceIds":["e1","e2"],"note":"Start of the archived Codex Vlaanderen version of Art. 10.1.54, Art. 10.1.44, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-0b160003-a110-4e16-8016-00000000ccb1

- inputSha256: `198dbb12ed9b991d5154e0f22e9278047711a75ea31f4dffca1e63b7c104c7be`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-c8860d0190905c1e2f89a303 (context), flemish-heritage-government-decree-2014/p-1c5fe1719a41a30b19368126 (cited), flemish-heritage-government-decree-2014/p-ebe6ac59d8d20add35b3bfae (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0b160003-a110-4e16-8016-00000000ccb1","kind":"obligation","title":"Heritage research premium (Government decree Article 11.3.8): minimum content of the application file","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-1c5fe1719a41a30b19368126","versionId":"1497987","versionStart":"2025-01-01","quote":"De premienemer dient de aanvraag van de onderzoekspremie in bij het agentschap. Het aanvraagdossier bevat minstens al de volgende elementen:"},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-1c5fe1719a41a30b19368126","versionId":"1497987","versionStart":"2025-01-01","quote":"1° een volledig ingevuld en ondertekend aanvraagformulier dat ter beschikking wordt gesteld op de website van het agentschap;"},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-1c5fe1719a41a30b19368126","versionId":"1497987","versionStart":"2025-01-01","quote":"2° een beschrijving van de geplande handelingen;"},{"id":"e4","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-1c5fe1719a41a30b19368126","versionId":"1497987","versionStart":"2025-01-01","quote":"3° een motivering van de geplande handelingen;"},{"id":"e5","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-1c5fe1719a41a30b19368126","versionId":"1497987","versionStart":"2025-01-01","quote":"4° een kostenraming;"},{"id":"e6","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-1c5fe1719a41a30b19368126","versionId":"1497987","versionStart":"2025-01-01","quote":"5° een voorstel van toewijzing van de opdracht, dat rekening houdt met de maatregelen ter bevordering van de kwaliteit, vermeld in afdeling 5;"},{"id":"e7","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-1c5fe1719a41a30b19368126","versionId":"1497987","versionStart":"2025-01-01","quote":"6° bij gebouwen van de rooms-katholieke eredienst, met uitzondering van de kathedralen: het actuele kerkenbeleidsplan van de gemeente in kwestie."},{"id":"e8","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-1c5fe1719a41a30b19368126","versionId":"1497987","versionStart":"2025-01-01","quote":"De minister kan de nadere regels voor de inhoud van het aanvraagdossier bepalen."}],"actor":{"text":"Research premium applicant (premienemer)","evidenceIds":["e1"]},"action":{"text":"Submits the application to the agency with a file that contains at least: 1° the completed and signed application form from the agency website; 2° a description of the planned acts; 3° a justification of the planned acts; 4° a cost estimate; 5° a proposal for awarding the assignment that takes account of the quality measures of section 5.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"conditions":[{"text":"For buildings of Roman Catholic worship other than cathedrals, the file also contains 6° the current church policy plan of the municipality concerned.","evidenceIds":["e7"]},{"text":"The minister may set further rules on the content of the file; where such rules exist, the file must also meet them.","evidenceIds":["e8"]}],"limitations":["Draft reading of archived Article 11.3.8. (Codex version 1497987; publisher start 2025-01-01T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required.","The list is a minimum (\"minstens\"). No ministerial decree with further rules on the file is archived, so further required elements are UNKNOWN.","LR5 improvement 2026-12-23: elements 4° and 5° added as required, 6° as conditional, and the power of the minister recorded, after review claude-20261223-rv2d, package lp-28bb47730e0eca583acd6d39."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8"],"note":"Start of the archived Codex Vlaanderen version of Art. 11.3.8, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-0b160003-a110-4e16-8016-00000000e039

- inputSha256: `e8c61a6c4c42c196e5d378fc69aedc22efbd9ce04a23a711a3927d89a74e035a`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-8ea11c1604ad00e674658a09 (context), flemish-heritage-government-decree-2014/p-24edd3d08255af35aa6b27c8 (cited), flemish-heritage-government-decree-2014/p-b798339e976fafd3154c55f9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0b160003-a110-4e16-8016-00000000e039","kind":"financial","title":"Heritage operating subsidy payment schedule","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-24edd3d08255af35aa6b27c8","versionId":"1553526","versionStart":"2026-12-03","quote":"De werkingssubsidie, vermeld in artikel 10.1.44, wordt uitbetaald op de momenten die zijn vastgelegd in het toekenningsbesluit conform artikel 10.1.48, eerste lid, 8°, en de subsidie wordt beschikbaar gesteld in de vorm van:"},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-24edd3d08255af35aa6b27c8","versionId":"1553526","versionStart":"2026-12-03","quote":"1° een of meer voorschotten;"},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-24edd3d08255af35aa6b27c8","versionId":"1553526","versionStart":"2026-12-03","quote":"2° een saldo na de uitvoering van het toezicht op het gebruik van de subsidie, vermeld in artikel 10.1.55."},{"id":"e4","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-24edd3d08255af35aa6b27c8","versionId":"1553526","versionStart":"2026-12-03","quote":"De minister kan in het toekenningsbesluit, vermeld in artikel 10.1.48, specifieke modaliteiten voor de uitbetaling bepalen."}],"actor":{"text":"Subsidy awarding authority","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"Pay at dates fixed in award decision in one or more advances and balance after supervision; minister may prescribe specific payment modalities.","evidenceIds":["e1","e2","e3","e4"]},"limitations":["Draft reading of archived Article 10.1.51. (Codex version 1553526; publisher start 2026-12-03T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-12-03","evidenceIds":["e1","e2","e3","e4"],"note":"Start of the archived Codex Vlaanderen version of Art. 10.1.51, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-0f393d6f-36b7-4d03-85be-537160d11ef9

- inputSha256: `3e75d7b464b3fdf524147a3217c461fa49fbbf70a917b43d3227fc86e8b5edd9`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-d1c40e98803deaf7add4df47 (context), flemish-heritage-government-decree-2014/p-75b805081738a7dd016d9f15 (cited), flemish-heritage-government-decree-2014/p-9c48b2235859a31d683b88d8 (context), flemish-heritage-government-decree-2014/p-92786868a0052424e84000c9 (context), flemish-heritage-government-decree-2014/p-85d41d0c735a9dffb9b88126 (cited), flemish-heritage-government-decree-2014/p-9a35cbd4771ae8af9758125d (context), flemish-heritage-government-decree-2014/p-f08b50d4fb362637d64f88e5 (context), flemish-heritage-government-decree-2014/p-20eeee870f79c3af01914d7e (cited), flemish-heritage-government-decree-2014/p-6fb5d991a06f3a0e0451095f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0f393d6f-36b7-4d03-85be-537160d11ef9","kind":"deadline","title":"Heritage depot subsidised under a cooperation agreement: yearly financial report on the subsidy by 30 April","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-75b805081738a7dd016d9f15","versionId":"1455995","versionStart":"2023-01-01","quote":"Het agentschap oefent het jaarlijkse toezicht uit op de aanwending van de subsidie en kan hiervoor alle initiatieven nemen die het nodig acht."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-75b805081738a7dd016d9f15","versionId":"1455995","versionStart":"2023-01-01","quote":"Met het oog op het toezicht, vermeld in het eerste lid, dient het erkende onroerenderfgoeddepot een financiële rapportering in bij het agentschap uiterlijk op 30 april."},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-85d41d0c735a9dffb9b88126","versionId":"1255548","versionStart":"2015-01-01","quote":"een subsidie toekennen aan een erkend onroerenderfgoeddepot in het kader van een samenwerkingsovereenkomst."},{"id":"e4","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-20eeee870f79c3af01914d7e","versionId":"1455989","versionStart":"2023-01-01","quote":"Om gesubsidieerd te worden in het kader van een samenwerkingsovereenkomst moet een onroerenderfgoeddepot voldoen aan de volgende voorwaarden:"},{"id":"e5","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-20eeee870f79c3af01914d7e","versionId":"1455989","versionStart":"2023-01-01","quote":"1° het depot is erkend overeenkomstig artikel 3.4.7;"}],"actor":{"text":"Recognised heritage depot that receives a subsidy under a cooperation agreement","evidenceIds":["e1","e2","e3","e4","e5"]},"action":{"text":"Submits a financial report to the heritage agency by 30 April, for the agency's yearly supervision of the use of the subsidy.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The depot receives the subsidy for recognised heritage depots under a cooperation agreement (articles 10.1.15 and 10.1.17).","evidenceIds":["e1","e3","e4","e5"]}],"timing":[{"text":"No later than 30 April.","evidenceIds":["e2"]}],"limitations":["Draft reading of archived Article 10.1.26. (Codex version 1455995; publisher start 2023-01-01T00:00:00, end unspecified). The publisher dates are not a verified effective period.","The article does not say which period the report covers. A recognised depot without this subsidy does not owe this financial report under article 10.1.26; the yearly substantive report of article 3.4.11, 3°, is a separate duty of every recognised depot.","LR5 improvement 2026-12-23: after the Opus review claude-20261223-rv16a, the title, actor and conditions were limited to depots subsidised under a cooperation agreement, with articles 10.1.15 and 10.1.17 as evidence.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e1","e2","e4","e5"],"note":"Start of the archived Codex Vlaanderen version of Art. 10.1.26, Art. 10.1.17, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-1bdb5fef-51dd-4210-ba18-4e7bd280e494

- inputSha256: `f68c26f6bc6c3f33d79dbe0332ca370d87d0b6789f0e1f8f8fda4b94800b1455`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-b8fa338279a7a83515644b12 (cited), flemish-heritage-government-decree-2014/p-e400b4feb485097dc06fd806 (cited), flemish-heritage-government-decree-2014/p-00f9810c74fc1742a3ef2d40 (context), flemish-heritage-government-decree-2014/p-be734c063d02f2506550a9ae (context), flemish-heritage-government-decree-2014/p-1ab3c055b908df02664e0955 (cited), flemish-heritage-government-decree-2014/p-9a60d94269add89c9e541fa6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1bdb5fef-51dd-4210-ba18-4e7bd280e494","kind":"financial","title":"Special heritage project subsidy (article 10.3.19, exceptional, unforeseen or urgent projects): eligible costs","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-e400b4feb485097dc06fd806","versionId":"1542462","versionStart":"2026-04-15","quote":"§2. Alleen kosten die direct en uitsluitend verbonden zijn aan de projecten vermeld in paragraaf 1, komen in aanmerking voor subsidiëring."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-b8fa338279a7a83515644b12","versionId":"1542462","versionStart":"2026-04-15","quote":"§1. Binnen de perken van de kredieten die daarvoor bestemd op de begroting van de Vlaamse Gemeenschap kan de minister op zijn initiatief een projectsubsidie toekennen aan projecten met een uitzonderlijk, onvoorzien of urgent karakter die passen binnen de beleidsdoelstellingen, vermeld in de beleidsnota Onroerend Erfgoed."},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-1ab3c055b908df02664e0955","versionId":"1542462","versionStart":"2026-04-15","quote":"4° de subsidiabele en niet-subsidiabele projectkosten;"}],"actor":{"text":"Beneficiary of a project subsidy under article 10.3.19","evidenceIds":["e1","e2"]},"action":{"text":"Can have only those costs subsidised that are directly and exclusively connected to the subsidised project.","evidenceIds":["e1"]},"conditions":[{"text":"The subsidy is the project subsidy of article 10.3.19, which the minister may grant on their own initiative and within the budget credits to projects of an exceptional, unforeseen or urgent nature that fit the policy goals of the heritage policy note.","evidenceIds":["e2"]},{"text":"The ministerial decision that grants the subsidy states the eligible and non-eligible project costs.","evidenceIds":["e3"]}],"limitations":["Read in the archived Codex Vlaanderen text of the heritage government decree of 16 May 2014, article 10.3.19, § 2, first paragraph (version 1542462, publisher start 2026-04-15, no end date). The publisher dates are not a verified effective period.","Article 10.3.19 was added by article 16 of the decree of 3 April 2026, in force since 15 April 2026. The ordinary project subsidy after a call has its own rules in articles 10.3.1 to 10.3.13.","LR5 improvement 2026-12-23: split from the compound record lk-0b160003-a110-4e16-8016-00000000dbee, which the Opus review claude-20261223-rv16a found to join separately amendable rules. This record states only which costs qualify (article 10.3.19, § 2, first paragraph). Quotations were checked against the archived text. The original keeps its text and history.","Research proposition, not validated. Empty claim arrays do not establish the absence of further conditions, exceptions or thresholds. Not legal advice and not an executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-0b160003-a110-4e16-8016-00000000dbee","evidenceIds":["e1"],"note":"One-rule successor: which costs qualify (article 10.3.19, § 2, first paragraph)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-04-15","evidenceIds":["e1","e2","e3"],"note":"Start of the archived Codex Vlaanderen version of Art. 10.3.19, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-heritage-decree-2013 p-42aa173faa968871440d7e45 (context by lk-a8c97d0c-df30-4dcf-bb6f-52bbaef1fe88)

```text
§ 2. Het besluit tot voorlopige wijziging vervalt van rechtswege als:
1° er geen toelating of vergunning voor de ontmanteling, de verplaatsing en de heroprichting van het onroerend goed verleend is binnen de termijn, vermeld in artikel 6.1.9 en eventueel verlengd overeenkomstig paragraaf 1, tweede lid;
2° de verwezenlijking van de toegelaten of vergunde handelingen niet wordt gestart binnen de twee jaar na het verlenen van de toelating of vergunning.
De termijn van twee jaar, vermeld in het eerste lid, 2°, wordt geschorst in de gevallen, vermeld in artikel 101 van het decreet van 25 april 2014 betreffende de omgevingsvergunning.
```

### flemish-heritage-decree-2013 p-22bf7b174dcee510fb97a0a9 (cited by lk-a8c97d0c-df30-4dcf-bb6f-52bbaef1fe88)

```text
De sloop van een beschermd monument is verboden.
De Vlaamse Regering kan een toelating verlenen voor de gedeeltelijke sloop van een beschermd monument en voor de gehele of gedeeltelijke sloop of voor het optrekken, plaatsen of herbouwen van een gebouw of constructie in een beschermd stads- en dorpsgezicht als dat de erfgoedwaarde ervan niet wezenlijk aantast. De toelating vermeldt de voorwaarden waaronder de sloop en het optrekken, plaatsen of herbouwen van het gebouw of de constructie worden toegelaten.
De Vlaamse Regering kan bij een wijziging van het besluit tot definitieve bescherming wegens een verplaatsing als vermeld in artikel 6.2.1, 2°, na de vaststelling van het besluit tot voorlopige wijziging een toelating verlenen voor de gehele sloop van een beschermd goed. De toelating vermeldt de voorwaarden waaronder de ontmanteling, de verplaatsing en de heroprichting worden toegelaten.
De Vlaamse Regering kan de nadere regels daarvoor bepalen.
```

### flemish-heritage-decree-2013 p-1b566d6c40db3b1ec5fca8f6 (context by lk-a8c97d0c-df30-4dcf-bb6f-52bbaef1fe88)

```text
Iedereen die voor eigen rekening of als tussenpersoon een beschermd goed verkoopt, verhuurt voor meer dan negen jaar, inbrengt in een vennootschap, een erfpacht of een opstalrecht vestigt of overdraagt of op andere wijze de eigendomsoverdracht met een vergeldend karakter van het goed bewerkstelligt, vermeldt in de hieraan verbonden publiciteit dat het onroerend goed beschermd is en de rechtsgevolgen die aan de bescherming verbonden zijn.
De Vlaamse Regering kan de nadere regels vaststellen voor de vorm en de modaliteiten van de vermeldingen in de publiciteit en voor de vrijstelling van deze bepalingen voor bepaalde vormen van publiciteit.
```

### flemish-heritage-decree-2013 p-f41e4ae7704834e9f958d4db (cited by lk-ba52a2e8-9673-4380-bd36-1b38c7ea20e4, lk-bc275fe3-93fd-4853-ada6-d93d8f7a382e)

```text
De zakelijkrechthouder of de gebruiker van een archeologisch artefact of van een archeologisch ensemble, dat afkomstig is uit het Vlaamse Gewest, meldt binnen dertig dagen elke wijziging van bewaarplaats of zakelijkrechthouder aan het agentschap. De Vlaamse Regering kan daarvoor de nadere regels bepalen.
De zakelijkrechthouder of de gebruiker van een archeologisch artefact of een archeologisch ensemble wordt vrijgesteld van de melding van de wijziging van bewaarplaats, vermeld in het eerste lid, als de wijziging van bewaarplaats maximaal vijf jaar duurt en gebeurt wegens educatieve, wetenschappelijke of conservatiedoeleinden en als daarvoor een schriftelijke overeenkomst wordt gesloten. De schriftelijke overeenkomst kan meermaals voor een periode van maximaal vijf jaar worden hernieuwd. Bij hernieuwing van de overeenkomst is evenmin een melding nodig.
```

### flemish-heritage-decree-2013 p-999e24ab6265775d3dc191cd (cited by lk-ba52a2e8-9673-4380-bd36-1b38c7ea20e4, lk-bc275fe3-93fd-4853-ada6-d93d8f7a382e)

```text
De zakelijkrechthouder of de gebruiker van een archeologisch artefact of van een archeologisch ensemble, dat afkomstig is uit het Vlaamse Gewest, meldt minstens dertig dagen voorafgaand aan het buiten het Vlaamse Gewest brengen ervan zijn voornemen daartoe aan het agentschap. De Vlaamse Regering kan daarvoor de nadere regels bepalen.
De zakelijkrechthouder of de gebruiker van een archeologisch artefact of een archeologisch ensemble wordt vrijgesteld van de melding van zijn voornemen om het buiten het Vlaamse Gewest te brengen, vermeld in het eerste lid, als het buiten het Vlaamse Gewest brengen maximaal vijf jaar duurt en gebeurt wegens educatieve, wetenschappelijke of conservatiedoeleinden en als daarvoor een schriftelijke overeenkomst wordt gesloten. De schriftelijke overeenkomst kan meermaals voor een periode van maximaal vijf jaar worden hernieuwd. Bij hernieuwing van de overeenkomst is evenmin een melding nodig.
```

### flemish-heritage-decree-2013 p-dc1210efccb8aeeacebd08c8 (context by lk-ba52a2e8-9673-4380-bd36-1b38c7ea20e4)

```text
De erkende archeoloog sluit met de zakelijkrechthouders van de betrokken onroerende goederen een overeenkomst die de vergoeding voor eventuele schade, de bestemming van het archeologisch ensemble en de verwachte duur van het onderzoek regelt behalve als het onderzoek in het kader van een toevalsvondst gebeurt.
```

### flemish-heritage-government-decree-2014 p-0d68e0e2db77fe9ba2e41293 (context by lk-ba52a2e8-9673-4380-bd36-1b38c7ea20e4, lk-bc275fe3-93fd-4853-ada6-d93d8f7a382e)

```text
Het agentschap stelt op zijn website een formulier ter beschikking om de wijziging van de bewaarplaats van een archeologisch artefact of een archeologisch ensemble te melden.
```

### flemish-heritage-government-decree-2014 p-8e33d7f64b9de0cd057f9a03 (cited by lk-ba52a2e8-9673-4380-bd36-1b38c7ea20e4, lk-bc275fe3-93fd-4853-ada6-d93d8f7a382e)

```text
Met behoud van de toepassing van de verplichtingen, vermeld in artikel 5.1.1 en 5.2.1 van het Onroerenderfgoeddecreet van 12 juli 2013, is de zakelijkrechthouder of de gebruiker van een archeologisch artefact of een archeologisch ensemble dat tot stand is gekomen voor 1 januari 2016, vrijgesteld van de verplichtingen, vermeld in artikel 5.2.2 en 5.2.3 van het voormelde decreet.
In afwijking van het eerste lid moeten erkende onroerenderfgoeddepots waaraan het beheer van archeologische artefacten en archeologische ensembles is toevertrouwd, ook voor archeologische artefacten en archeologische ensembles die tot stand zijn gekomen voor 1 januari 2016, maar in het depot opgenomen werden na deze datum, de nodige meldingen doen overeenkomstig artikel 5.2.2 en 5.2.3 van dit besluit.
```

### flemish-heritage-government-decree-2014 p-33f5711c42b4b1332dc0958f (context by lk-ba52a2e8-9673-4380-bd36-1b38c7ea20e4, lk-bc275fe3-93fd-4853-ada6-d93d8f7a382e)

```text
Na vooronderzoek zonder ingreep in de bodem moet geen vooronderzoek met ingreep in de bodem volgen, indien het vooronderzoek zonder ingreep in de bodem voldoende informatie genereert om een archeologienota of nota op te maken die voldoet aan de bepalingen daarover in het Onroerenderfgoeddecreet van 12 juli 2013, dit besluit en de code van goede praktijk.
```

### flemish-heritage-decree-2013 p-599a55e7444aeb15099e0677 (context by lk-bc275fe3-93fd-4853-ada6-d93d8f7a382e, lk-d017b83c-bdfe-4b3f-8452-fc2c00a00bf3, lk-d2ea9027-e2dd-4cac-a4e5-08f7773a5b2e)

```text
De zakelijkrechthouders en de gebruikers van een archeologisch ensemble moeten het :
1° als een geheel bewaren;
2° in goede staat behouden;
3° beschikbaar houden voor wetenschappelijk onderzoek.
In afwijking van het eerste lid, 1°, mogen onderdelen van een archeologisch ensemble gedurende een periode van maximaal vijf jaar uit het archeologisch ensemble worden gelicht voor educatieve, wetenschappelijke of conservatiedoeleinden als daarvoor een schriftelijke overeenkomst is gesloten. De schriftelijke overeenkomst kan meermaals voor een periode van maximaal vijf jaar hernieuwd worden.
De zakelijkrechthouder die het beheer van een archeologisch ensemble toevertrouwt aan een erkend onroerenderfgoeddepot voldoet aan de verplichtingen, vermeld in het eerste lid.
De Vlaamse Regering kan de nadere regels daarvoor bepalen.
```

### flemish-heritage-decree-2013 p-653437b95bd7e0368a502bd9 (context by lk-ccc7cbcf-d4bc-49c5-81ae-5df2ebd13732)

```text
Als het agentschap of de erkende onroerenderfgoedgemeente de toelating toekent, weigert of er voorwaarden aan koppelt, kan de aanvrager, het agentschap of iedere belanghebbende een georganiseerd administratief beroep instellen bij de Vlaamse Regering. De Vlaamse Regering kan over het beroepschrift advies inwinnen bij de Vlaamse Commissie Onroerend Erfgoed.
Elke instantie die een administratief beroep behandelt over een beslissing tot toekenning of weigering van een omgevingsvergunning; een vergunning, toelating, machtiging, ontheffing of afwijking overeenkomstig het Bosdecreet van 13 juli 1990 of het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu, wint advies in bij de Vlaamse Commissie Onroerend Erfgoed in zoverre het verzoekschrift middelen opwerpt over het advies van het agentschap, vermeld in artikel 6.4.4, § 2 en § 3, of de behandeling van dat advies door de vergunningverlenende overheid. De Vlaamse Commissie Onroerend Erfgoed bezorgt het advies overeenkomstig de procedurebepalingen van de betreffende decreten aan de Vlaamse Regering of de instantie die het administratief beroep behandelt. Als het uitvoeren van de vergunning ernstige schade kan toebrengen aan een beschermd goed, kan de Vlaamse Regering het advies van de Vlaamse Commissie Onroerend Erfgoed bindend verklaren.
Het administratief rechtscollege dat jurisdictionele beroepen behandelt over beslissingen tot toekenning of weigering van een omgevingsvergunning; een vergunning, toelating, machtiging, ontheffing of afwijking overeenkomstig het Bosdecreet van 13 juli 1990 of het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu kan advies inwinnen bij de Vlaamse Commissie Onroerend Erfgoed als het verzoekschrift middelen opwerpt over de toekenning of weigering van een toelating van handelingen aan of in beschermde goederen.
De Vlaamse Regering regelt de administratieve beroepsprocedure en adviesprocedure, vermeld in het eerste, tweede en derde lid.
```

### flemish-heritage-decree-2013 p-c76b200a7d9d339d7e7a9254 (cited by lk-ccc7cbcf-d4bc-49c5-81ae-5df2ebd13732)

```text
Tenzij het anders overeengekomen is, worden de kosten van het archeologisch vooronderzoek en de archeologische opgraving gedragen door de aanvrager van de omgevingsvergunning voor stedenbouwkundige handelingen of het verkavelen van gronden zoals bedoeld in artikel 5.4.1 en 5.4.2.
```

### flemish-heritage-decree-2013 p-0a639378f8bb2ff0bd4f7a21 (context by lk-ccc7cbcf-d4bc-49c5-81ae-5df2ebd13732)

```text
Behoudens andersluidende bepalingen is dit decreet vanaf de datum van inwerkingtreding van toepassing op alle toelatings-, vergunnings- en beroepsprocedures, vermeld in dit decreet, in de stand waarin zij zich bevinden.
Beslissingen van het agentschap tot toekenning of weigering van een machtiging of schriftelijke vergunning voor werken waarvoor geen stedenbouwkundige vergunning of omgevingsvergunning voor stedenbouwkundige handelingen vereist is betreffende beschermde monumenten, constructies binnen beschermde stads- en dorpsgezichten, beschermde landschappen, beschermde archeologische monumenten en beschermde archeologische zones, genomen voor de inwerkingtreding van hoofdstuk 6 van dit decreet, worden bekendgemaakt en kunnen worden uitgevoerd en bestreden overeenkomstig de regels die golden voorafgaand aan die datum.
Als er in de in het tweede lid omschreven gevallen voor beschermde monumenten en constructies binnen beschermde stads- en dorpsgezichten bij het instellen van het georganiseerd administratief beroep bij de Vlaamse Regering overeenkomstig artikel 11, § 4/1, van het decreet van 3 maart 1976 tot bescherming van monumenten en stads- en dorpsgezichten nog geen advies van de expertencommissie is verleend en hoofdstuk 3, afdeling 1, is al in werking getreden, wint de Vlaamse Regering het advies in van de Vlaamse Commissie Onroerend Erfgoed. Dit advies heeft de gevolgen als omschreven in artikel 11, § 4/1, van het decreet van 3 maart 1976 tot bescherming van monumenten en stads- en dorpsgezichten en de bijhorende uitvoeringsbesluiten.
Aanvragen voor de in het tweede lid opgesomde machtigingen en vergunningen die bij het agentschap werden betekend voor de inwerkingtreding van hoofdstuk 6 van dit decreet, maar waarover het agentschap nog niet heeft beslist als het hoofdstuk 6 in werking treedt, worden behandeld overeenkomstig de regels die golden voorafgaand aan die datum. De beslissingen worden bekendgemaakt en kunnen worden uitgevoerd overeenkomstig de regels die golden voorafgaand aan die datum. Die genomen beslissingen kunnen worden bestreden overeenkomstig artikel 6.4.6, eerste lid.
Meldingen van werken betreffende niet als monument beschermde constructies binnen beschermde stads- of dorpsgezichten waarvoor geen stedenbouwkundige vergunning of omgevingsvergunning voor stedenbouwkundige handelingen vereist is, overeenkomstig artikel 11, § 4, derde lid, van het decreet van 3 maart 1976 tot bescherming van monumenten en stads- en dorpsgezichten, voor de inwerkingtreding van hoofdstuk 6 van dit decreet, worden behandeld overeenkomstig de procedureregels die golden voorafgaand aan die datum. Als het college van burgemeester en schepenen van oordeel is dat er voor de aangemelde werken een machtiging vereist is, gelden de regels overeenkomstig het tweede, derde en vierde lid van dit artikel.
Beslissingen tot toekenning of weigering van een omgevingsvergunning, een stedenbouwkundige vergunning of verkavelingsvergunning waarin een machtiging of vergunning geweigerd of verleend wordt voor werken betreffende beschermde monumenten, constructies binnen beschermde stads- en dorpsgezichten, beschermde landschappen en beschermde archeologische monumenten en beschermde archeologische zones, genomen voor de inwerkingtreding van hoofdstuk 6 van dit decreet, worden wat die werken betreft bekendgemaakt en kunnen uitgevoerd en bestreden worden overeenkomstig de regels die golden voorafgaand aan die datum.
Aanvragen voor een omgevingsvergunning, stedenbouwkundige vergunning of verkavelingsvergunning waarin ook moet geoordeeld worden over werken betreffende beschermde monumenten, constructies binnen beschermde stads- en dorpsgezichten, beschermde landschappen, beschermde archeologische monumenten en beschermde archeologische zones en die betekend werden voor de inwerkingtreding van hoofdstuk 6 van dit decreet, maar waarover de vergunningverlenende overheid nog niet heeft beslist bij de inwerkingtreding van hoofdstuk 6 van dit decreet, worden behandeld overeenkomstig de procedureregels die golden voorafgaand aan die datum. De beslissingen worden bekendgemaakt en kunnen worden uitgevoerd overeenkomstig de regels die golden voorafgaand aan die datum. Die genomen beslissingen kunnen worden bestreden overeenkomstig artikel 6.4.6, tweede lid.
Als er voor beschermde monumenten en constructies binnen stads- en dorpsgezichten bij het instellen van het beroep nog geen advies van de expertencommissie is verleend en hoofdstuk 3, afdeling 1, is al in werking getreden, wint de Vlaamse Regering het advies in van de Vlaamse Commissie Onroerend Erfgoed. Dit advies heeft de gevolgen als omschreven in artikel 11, § 4/2, van het decreet van 3 maart 1976 tot bescherming van monumenten en stads- en dorpsgezichten en de bijhorende uitvoeringsbesluiten.
Beslissingen over schriftelijke vergunningen om archeologische opgravingen, prospecties met ingrepen in de bodem en graafwerken uit te voeren en om detectoren te gebruiken met de bedoeling onroerende archeologische monumenten op te sporen en vrij te leggen en roerende archeologische monumenten te verzamelen of uit hun originele context te verwijderen, genomen overeenkomstig het decreet van 30 juni 1993 houdende bescherming van het archeologisch patrimonium voor de inwerkingtreding van hoofdstuk 5 van dit decreet, worden bekendgemaakt en kunnen worden uitgevoerd en bestreden overeenkomstig de regels die golden voorafgaand aan die datum.
Aanvragen voor schriftelijke vergunningen voor de in het vorige lid omschreven ingrepen die werden betekend voor de inwerkingtreding van hoofdstuk 5 van dit decreet worden behandeld, bekendgemaakt en kunnen worden uitgevoerd en bestreden overeenkomstig de regels die golden voorafgaand aan die datum.
```

### flemish-heritage-decree-2013 p-64a05b61f35f712f41fc4c7b (context by lk-d017b83c-bdfe-4b3f-8452-fc2c00a00bf3, lk-d2ea9027-e2dd-4cac-a4e5-08f7773a5b2e)

```text
Meerjarige subsidiëringsovereenkomsten als vermeld in artikel 11, § 8, tweede lid, van het decreet van 3 maart 1976 tot bescherming van monumenten en stads- en dorpsgezichten en gesloten uiterlijk op 31 december 2014 overeenkomstig afdeling VI/1 van het besluit van de Vlaamse Regering van 14 december 2001 houdende vaststelling van het premiestelsel voor restauratiewerkzaamheden aan beschermde monumenten, kunnen in onderlinge overeenstemming gewijzigd worden door middel van addenda en dit overeenkomstig de regels die golden voor de inwerkingtreding van het Onroerenderfgoeddecreet van 12 juli 2013.
```

### flemish-heritage-decree-2013 p-aa34c82f470db31d95918690 (cited by lk-d017b83c-bdfe-4b3f-8452-fc2c00a00bf3, lk-d2ea9027-e2dd-4cac-a4e5-08f7773a5b2e)

```text
Iedereen die, op een ander moment dan bij het uitvoeren van een archeologisch vooronderzoek, een archeologische opgraving of het gebruik van een metaaldetector, een roerend of onroerend goed vindt waarvan hij weet of redelijkerwijs moet vermoeden dat het archeologische erfgoedwaarde heeft, is verplicht daarvan binnen drie dagen aangifte te doen bij het agentschap. De Vlaamse Regering kan de nadere regels daarvoor bepalen.
In voorkomend geval brengt het agentschap de zakelijkrechthouder en de gebruiker van de betrokken percelen, als ze niet de vinder zijn, en de gemeenten waar de vondsten worden gedaan ervan op de hoogte dat er vondsten zijn gedaan die vermoedelijk archeologische erfgoedwaarde hebben en wat de rechtsgevolgen daarvan zijn.
De zakelijkrechthouder, de gebruiker en de vinder moeten tot de tiende dag na de aangifte de gevonden goederen, vermeld in het eerste lid, en hun context:
1° in onveranderde toestand bewaren;
2° tegen beschadiging of vernieling beschermen;
3° toegankelijk maken voor archeologisch onderzoek door het agentschap..
De Vlaamse Regering kan de nadere regels daarvoor bepalen.
In functie van het onderzoek, vermeld in het derde lid, 3°, kan het agentschap de termijn van tien dagen inkorten of verlengen. Het agentschap brengt de zakelijkrechthouder en de gebruiker daarvan per beveiligde zending op de hoogte. Na het verstrijken van de termijn zijn de zakelijkrechthouder, de gebruiker en de vinder niet langer onderworpen aan het passief-behoudsbeginsel voor archeologisch erfgoed voor wat betreft de gemelde vondst.
```

### flemish-heritage-decree-2013 p-bb84cc4a554a6b08d51e4faa (context by lk-d29c1a7d-ca66-41bd-9c57-61958c5a0ce6, lk-df949b75-ce32-4c92-a549-4d69ebc50011, lk-e0c76551-7c7b-4dd1-9c14-01a05f4fc731, lk-f8f2ee0f-bfc9-46d6-ad1c-09fd3e149665)

```text
§ 2. Als voor handelingen aan een onroerend goed dat is opgenomen in een vastgestelde inventaris als vermeld artikel 4.1.1, eerste lid, 3° of 4°, van dit decreet, waarvoor de onroerenderfgoedgemeente een toelatingsplicht als vermeld in artikel 4.1.1, derde lid, van dit decreet, heeft opgelegd, ook een omgevingsvergunning, een vergunning, een toelating, een machtiging, een ontheffing of een afwijking is vereist overeenkomstig het Bosdecreet van 13 juni 1990 of het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu, gaat de vergunningverlenende overheid na of de aangevraagde handelingen rekening houden met de erfgoedwaarden en -kenmerken van het onroerend goed in kwestie.
De Vlaamse Regering bepaalt de nadere regels over de betrokkenheid van de erkende onroerenderfgoedgemeente als die niet de vergunningverlenende overheid, vermeld in paragraaf 2, eerste lid, is.
```

### flemish-heritage-decree-2013 p-1d887400c37a314050e1a07d (cited by lk-d29c1a7d-ca66-41bd-9c57-61958c5a0ce6, lk-df949b75-ce32-4c92-a549-4d69ebc50011, lk-e0c76551-7c7b-4dd1-9c14-01a05f4fc731, lk-f8f2ee0f-bfc9-46d6-ad1c-09fd3e149665)

```text
Voorafgaand aan het aanvragen van een omgevingsvergunning voor stedenbouwkundige handelingen moet een archeologienota zoals vermeld in artikel 5.4.8 en artikel 5.4.12 opgesteld en gemeld worden in volgende situaties:
1° aanvragen met betrekking tot percelen die gelegen zijn in een voorlopig of definitief beschermde archeologische site;
2° aanvragen waarbij de totale oppervlakte van de vergunningsplichtige ingreep in de bodem 100 m² of meer beslaat en de totale oppervlakte van de kadastrale percelen waarop de vergunning betrekking heeft 300 m² of meer bedraagt en waarbij de betrokken percelen geheel of gedeeltelijk gelegen zijn in archeologische zones, opgenomen in de vastgestelde inventaris van archeologische zones;
3° aanvragen waarbij de totale oppervlakte van de vergunningsplichtige ingreep in de bodem 1000 m² of meer beslaat en de totale oppervlakte van de kadastrale percelen waarop de vergunning betrekking heeft 3000 m² of meer bedraagt en waarbij de percelen volledig gelegen zijn buiten archeologische zones, opgenomen in de vastgestelde inventaris van archeologische zones.
Voor de toepassing van dit artikel op terreinen zonder kadastraal nummer geldt de totale oppervlakte van de hele werf van het te vergunnen werk.
De aanvrager van een omgevingsvergunning voor stedenbouwkundige handelingen wordt van die verplichting vrijgesteld:
1° indien de aanvraag volledig betrekking heeft op een gebied waar geen archeologisch erfgoed te verwachten valt of waar onderzoek van het archeologisch erfgoed geen relevante kenniswinst oplevert, zoals vastgesteld door de Vlaamse Regering;
2° indien de aanvraag betrekking heeft op werkzaamheden aan bestaande lijninfrastructuur en haar aanhorigheden binnen een archeologische zone, opgenomen in de vastgestelde inventaris van archeologische zones, waarbij de oppervlakte van de vergunningsplichtige ingreep in de bodem buiten het gabarit van de bestaande lijninfrastructuur en haar aanhorigheden minder dan 100 m² beslaat;
3° indien de aanvraag betrekking heeft op werkzaamheden aan bestaande lijninfrastructuur en haar aanhorigheden buiten een archeologische zone, opgenomen in de vastgestelde inventaris van archeologische zones en buiten een voorlopig of definitief beschermde archeologische site, waarbij de oppervlakte van de vergunningsplichtige ingreep in de bodem buiten het gabarit van de bestaande lijninfrastructuur en haar aanhorigheden minder dan 1000 m² beslaat, wanneer de lijninfrastructuur waarvoor de omgevingsvergunning wordt aangevraagd meer dan 1000 meter bedraagt;
4° indien de aanvrager een natuurlijke persoon of privaatrechtelijke rechtspersoon is, de totale oppervlakte van de vergunningsplichtige ingreep in de bodem minder dan 5000 m² beslaat, en de betrokken percelen volledig gelegen zijn buiten woongebied of recreatiegebied en buiten archeologische zones opgenomen in de vastgestelde inventaris van archeologische zones en buiten beschermde archeologische sites;
5° indien de handelingen louter betrekking hebben op verbouwingswerken of vernieuwbouw, zonder bijkomende vergunningsplichtige ingreep in de bodem;
6° indien de handelingen louter betrekking hebben op de regularisatie van vergunningsplichtige projecten, overeenkomstig artikel 81 van het decreet van 25 april 2014 betreffende de omgevingsvergunning en alle vergunningsplichtige ingrepen in de bodem al zijn uitgevoerd;
7° indien de stedenbouwkundige aanvraag kadert in verbeterd bodembeheer en uitsluitend betrekking heeft op een reliëfwijziging in agrarisch gebied, niet gelegen in een archeologische zone zoals opgenomen in de vastgestelde inventaris van archeologische zones of een voorlopig of definitief beschermde archeologische site, als gevolg van een afgraving van teelaarde tot 40 cm en de latere toevoeging met dezelfde teelaarde.
8° indien de aanvraag betrekking heeft op werkzaamheden binnen het gabarit van bestaande lijninfrastructuur en haar aanhorigheden;
9° indien de aanvraag geheel betrekking heeft op percelen binnen het grondgebied van een erkende onroerenderfgoedgemeente waarvoor de gemeenteraad in een gemeentelijk reglement een vrijstelling heeft voorzien. De vrijstellingen in het gemeentelijk reglement zijn gebaseerd op onderzoek naar de archeologische situatie in de betrokken gemeente door een erkende archeoloog in dienst van de erkende onroerenderfgoedgemeente.
De Vlaamse Regering kan de nadere regels voor deze vrijstellingen bepalen.
De aanvrager van een omgevingsvergunning voor stedenbouwkundige handelingen kan een archeologienota waarvan al akte is genomen indienen als de aanvraag betrekking heeft op hetzelfde perceel of dezelfde percelen en als de ingreep in de bodem van de te vergunnen werken overeenkomt met de ingreep in de bodem van de vergunningsplichtige werkzaamheden die in de archeologienota waarvan akte is genomen zijn omschreven. Als er in de archeologienota een archeologische opgraving werd opgelegd, moet deze zijn uitgevoerd en moet daarover een archeologierapport aan het agentschap zijn bezorgd. In het geval dat er gebruik is gemaakt van onderafdeling 7 van deze afdeling, moet de nota waarvan akte is genomen zijn uitgevoerd. Als er in de nota een archeologische opgraving wordt opgelegd, moet daarover een archeologierapport aan het agentschap zijn bezorgd.
In het derde lid wordt verstaan onder gebieden waar geen archeologisch erfgoed te verwachten valt of waar onderzoek van archeologisch erfgoed geen relevante kenniswinst oplevert: de gebieden waar op basis van waarnemingen en wetenschappelijke argumenten onderbouwd kan worden dat ze met hoge waarschijnlijkheid geen archeologische waarde hebben, of waar op basis van waarnemingen en wetenschappelijke argumenten onderbouwd kan worden dat verder onderzoek van de aanwezige archeologische site en artefacten geen relevante kenniswinst oplevert.
```

### flemish-heritage-decree-2013 p-e262affa7c0a5adcb7319a23 (cited by lk-d29c1a7d-ca66-41bd-9c57-61958c5a0ce6, lk-df949b75-ce32-4c92-a549-4d69ebc50011, lk-e0c76551-7c7b-4dd1-9c14-01a05f4fc731, lk-f8f2ee0f-bfc9-46d6-ad1c-09fd3e149665)

```text
Voorafgaand aan het aanvragen van een omgevingsvergunning voor het verkavelen van gronden moet een archeologienota als vermeld in artikel 5.4.8 en artikel 5.4.12 opgesteld en gemeld worden in volgende situaties:
1° aanvragen met betrekking tot percelen die gelegen zijn in een voorlopig of definitief beschermde archeologische site;
2° aanvragen waarbij de totale oppervlakte van de kadastrale percelen waarop de vergunning betrekking heeft 300 m² of meer bedraagt en waarbij de betrokken kadastrale percelen geheel of gedeeltelijk gelegen zijn in archeologische zones, opgenomen in de vastgestelde inventaris van archeologische zones;
3° aanvragen waarbij de totale oppervlakte van de kadastrale percelen waarop de vergunning betrekking heeft 3000 m² of meer bedraagt en waarbij de betrokken kadastrale percelen helemaal buiten de archeologische zones, opgenomen in de vastgestelde inventaris van archeologische zones, liggen.
Voor de toepassing van het eerste lid, 2° en 3°, op terreinen zonder kadastraal nummer geldt de totale oppervlakte van de werf van de te vergunnen verkaveling.
Voor de toepassing van het eerste lid, 2° en 3°, dient enkel rekening gehouden te worden met de terreinen waarop werken uitgevoerd worden met het oog op het bouwrijp maken van de verkaveling en met de oppervlakte van de kavels die verkocht en verhuurd zullen worden voor meer dan negen jaar, waarop een recht van erfpacht of opstal gevestigd zal worden of waarvoor een van die overdrachtsvormen aangeboden zal worden, zulks met het oog op woningbouw of de oprichting van constructies.
In de volgende gevallen wordt de aanvrager van een omgevingsvergunning voor het verkavelen van gronden van de verplichting, vermeld in het eerste lid, vrijgesteld:
1° de aanvraag heeft betrekking op een gebied waar geen archeologisch erfgoed te verwachten valt of waar onderzoek van archeologisch erfgoed geen relevante kenniswinst oplevert, zoals vastgesteld door de Vlaamse Regering;
2° de aanvraag heeft geheel betrekking op percelen binnen het grondgebied van een erkende onroerenderfgoedgemeente waarvoor de gemeenteraad in een gemeentelijk reglement in een vrijstelling heeft voorzien. De vrijstellingen in het gemeentelijk reglement zijn gebaseerd op onderzoek naar de archeologische situatie in de gemeente in kwestie door een erkende archeoloog in dienst van de erkende onroerenderfgoedgemeente.
Bij de aanvraag voor het bijstellen van een omgevingsvergunning voor het verkavelen van gronden overeenkomstig artikel 85 en 86 van het decreet van 25 april 2014 betreffende de omgevingsvergunning moet geen gemelde archeologienota worden toegevoegd, voor zover dit niet gepaard gaat met bijkomende ingrepen in de bodem.
De aanvrager van een omgevingsvergunning voor het verkavelen van gronden kan een archeologienota waarvan al akte is genomen indienen, als de aanvraag betrekking heeft op dezelfde percelen en als de ingreep in de bodem van de te vergunnen werken overeenkomt met de ingreep in de bodem van de werken omschreven in de archeologienota waarvan akte is genomen. Als er in de archeologienota een archeologische opgraving werd opgelegd, moet deze zijn uitgevoerd en moet hierover een archeologierapport aan het agentschap zijn bezorgd. In het geval dat er gebruik is gemaakt van onderafdeling 7 van deze afdeling moet de nota waarvan akte is genomen zijn uitgevoerd. Als er in de nota een archeologische opgraving wordt opgelegd, moet daarover een archeologierapport aan het agentschap zijn bezorgd.
In het vierde lid, 1°, wordt verstaan onder gebieden waar geen archeologisch erfgoed te verwachten valt of waar onderzoek van archeologisch erfgoed geen relevante kenniswinst oplevert: de gebieden waar op basis van waarnemingen en wetenschappelijke argumenten onderbouwd kan worden dat ze met hoge waarschijnlijkheid geen archeologische waarde hebben, of waar op basis van waarnemingen en wetenschappelijke argumenten onderbouwd kan worden dat verder onderzoek van de aanwezige archeologische site en artefacten geen relevante kenniswinst oplevert.
De Vlaamse Regering kan de nadere regels voor deze vrijstellingen bepalen.
```

### flemish-heritage-government-decree-2014 p-3cbfb509860fc3fa49aebb6b (context by lk-d29c1a7d-ca66-41bd-9c57-61958c5a0ce6)

```text
Als voor handelingen aan een onroerend goed dat is opgenomen in een vastgestelde inventaris als vermeld in artikel 4.1.1, eerste lid, 3° of 4°, van het Onroerenderfgoeddecreet van 12 juli 2013, waarvoor de onroerenderfgoedgemeente een toelatingsplicht als vermeld in artikel 4.1.1, derde lid, van voormelde decreet, heeft opgelegd, ook een omgevingsvergunning, een vergunning, een toelating, een machtiging, een ontheffing of een afwijking is vereist overeenkomstig het Bosdecreet van 13 juni 1990 of het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu, wint de overheid die een beslissing neemt over de aanvraag het advies in van de betrokken erkende onroerenderfgoedgemeente.
De adviesplicht vermeld in het eerste lid geldt niet als overeenkomstig artikel 4.1.10/1 § 1, vierde lid van het Onroerenderfgoeddecreet van 12 juli 2013 alleen een toelatingsplicht of meldingsplicht vanuit de bescherming geldt.
```

### flemish-heritage-government-decree-2014 p-949e318595c906f4f5fefea2 (cited by lk-d29c1a7d-ca66-41bd-9c57-61958c5a0ce6)

```text
De gebieden waar geen archeologisch erfgoed te verwachten valt of waar onderzoek van het archeologisch erfgoed geen relevante kenniswinst oplevert, worden vastgesteld als een plan waarop die gebieden nauwkeurig worden aangeduid. Dat plan wordt publiek toegankelijk gemaakt op een GIS-laag op een website van het agentschap.
Over de vaststelling van de gebieden waar geen archeologisch erfgoed te verwachten valt of waar onderzoek van het archeologisch erfgoed geen relevante kenniswinst oplevert wordt zesmaandelijks gerapporteerd aan de Vlaamse Regering.
```

### flemish-heritage-government-decree-2014 p-3265583087cc27982e4b2f8c (cited by lk-d29c1a7d-ca66-41bd-9c57-61958c5a0ce6)

```text
De erkende onroerenderfgoedgemeente kan in een gemeentelijk reglement in vrijstellingen voorzien zoals vermeld in artikel 5.4.1, derde lid, 9° en artikel 5.4.2, vierde lid, 2°, van het Onroerenderfgoeddecreet van 12 juli 2013. Dat gemeentelijk reglement motiveert in het voormelde geval op basis van waarnemingen en wetenschappelijke argumenten welke percelen vrijgesteld worden omdat ze met hoge waarschijnlijkheid geen archeologische waarde hebben of waar op basis van waarnemingen en wetenschappelijke argumenten onderbouwd kan worden dat verder onderzoek van de aanwezige archeologische site en artefacten geen relevante kenniswinst oplevert. Het gemeentelijk reglement bevat in het voormelde geval ook een plan waarop die percelen nauwkeurig worden aangeduid.
De erkende onroerenderfgoedgemeente bezorgt aan het agentschap na de goedkeuring door de gemeenteraad:
1° het gemeentelijk reglement, vermeld in artikel 5.4.1, derde lid, 9°, van het Onroerenderfgoeddecreet van 12 juli 2013;
2° een geactualiseerde GIS-laag met een nauwkeurige aanduiding van alle vrijgestelde percelen binnen haar grondgebied.
Het agentschap maakt de geactualiseerde GIS-laag publiek toegankelijk op zijn website.
De gemeentelijke vrijstellingen gelden zodra ze publiek toegankelijk gemaakt zijn op een GIS-laag op de website van het agentschap.
```

### flemish-heritage-government-decree-2014 p-95941c6eabb820cc45d941a7 (context by lk-d29c1a7d-ca66-41bd-9c57-61958c5a0ce6)

```text
De volgende handelingen aan of in beschermde monumenten kunnen niet worden aangevat zonder toelating van het agentschap of, zoals vermeld in artikel 6.4.4, § 1, eerste lid, van het Onroerenderfgoeddecreet van 12 juli 2013, van de erkende onroerenderfgoedgemeente:
1° het plaatsen, slopen, verbouwen of heropbouwen van een constructie;
2° het verwijderen, vervangen, wijzigen of verstevigen van constructieve elementen;
3° het verwijderen, vervangen of wijzigen van historische materialen en het toepassen van behandelingen met als doel de historische materialen te reinigen, te herstellen, te verduurzamen of te beschermen tegen verweer en aantasting;
4° het uitvoeren van de volgende werken aan het dak en de buitenmuren van constructies:
a) het verwijderen, vervangen of wijzigen van dakbedekking en gootconstructies;
b) het verwijderen van voegen en het hervoegen;
c) het aanbrengen, verwijderen, vervangen of wijzigen van de kleur, textuur of samenstelling van de afwerkingslagen;
d) het aanbrengen, verwijderen, vervangen of wijzigen van buitenschrijnwerken, deuren, ramen, luiken, poorten, inclusief de al dan niet figuratieve beglazing, beslag, hang- en sluitwerk;
e) het aanbrengen, verwijderen, vervangen of wijzigen van aard- en nagelvaste elementen, smeedijzer en beeldhouwwerk, inclusief nieuwe toevoegingen;
f) het aanbrengen, vervangen of wijzigen van opschriften, publiciteitsinrichtingen of uithangborden, met uitzondering van verkiezingspubliciteit en met uitzondering van publiciteitsinrichtingen, waarbij wordt bekendgemaakt dat het goed te koop of te huur is, op voorwaarde dat de totale maximale oppervlakte niet meer bedraagt dan 4 m²;
5° het uitvoeren van de volgende omgevingswerken:
a) het plaatsen of wijzigen van bovengrondse nutsvoorzieningen en leidingen;
b) het plaatsen of wijzigen van afsluitingen, met uitzondering van gladde schrikdraad en prikkeldraad ten behoeve van veekering;
c) het aanleggen, structureel en fundamenteel wijzigen of verwijderen van wegen en paden;
d) het vellen of beschadigen van bomen en struiken die opgenomen zijn in het beschermingsbesluit of in een goedgekeurd beheersplan, en elke handeling die een wijziging van de groeiplaats en groeivorm van de bomen en de struiken die opgenomen zijn in het beschermingsbesluit of in een goedgekeurd beheersplan tot gevolg kan hebben;
e) het aanleggen of wijzigen van verharding met een minimale gezamenlijke grondoppervlakte van 30 m² of het uitbreiden van bestaande verhardingen met minimaal 30 m², met uitzondering van verhardingen geplaatst binnen een straal van 30 meter rond een vergund of een vergund geacht gebouw;
f) het plaatsen of wijzigen van straatmeubilair, met uitzondering van niet-aard- en niet-nagelvaste elementen en verkeersborden vermeld in artikel 65 van het Koninklijk Besluit van 1 december 1975 houdende algemeen reglement op de politie van het wegverkeer en van het gebruik van de openbare weg;
g) het aanleggen van sport- en spelinfrastructuur of parkeerplaatsen;
h) het structureel en fundamenteel wijzigen van de aanleg van tuinen of parken met erfgoedwaarde en begraafplaatsen.
```

### flemish-heritage-government-decree-2014 p-c9270579c13eed2df6674696 (context by lk-d29c1a7d-ca66-41bd-9c57-61958c5a0ce6)

```text
Open monumenten worden, zolang de geldigheidsduur van tien jaar van de goedkeuring van het beleidsplan niet is verstreken en op voorwaarde dat tijdens deze periode blijvend wordt voldaan aan de voorwaarden van de artikelen 18 en 19 van het besluit van de Vlaamse Regering van 14 december 2001 houdende vaststelling van het premiestelsel voor restauratiewerkzaamheden aan beschermde monumenten, beschouwd als open erfgoed en de betrokken vereniging als open-monumentenvereniging. Na verstrijken van de geldigheidsduur van de goedkeuring van het beleidsplan, vervalt de erkenning als open erfgoed en moet, om in aanmerking te komen voor een verhoogde premie van tachtig procent, worden voldaan aan de voorwaarden vermeld in dit besluit.
```

### flemish-heritage-government-decree-2014 p-855eb990a7ed614d6472ab4f (cited by lk-d29c1a7d-ca66-41bd-9c57-61958c5a0ce6)

```text
De aanvragen van een stedenbouwkundige vergunning of verkavelingsvergunning waarin ook moet geoordeeld worden over archeologisch vooronderzoek of een archeologische opgraving, die ingediend zijn vóór de inwerkingtreding van artikel 5.4.1, 5.4.2, 5.4.3 en 5.4.4 van het Onroerenderfgoeddecreet van 12 juli 2013, worden behandeld overeenkomstig de regels die golden voorafgaand aan die datum. De beslissingen worden, wat het archeologisch vooronderzoek of de archeologische opgraving betreft, bekendgemaakt, uitgevoerd en bestreden overeenkomstig de regels die golden voorafgaand aan die datum.
```

### flemish-heritage-government-decree-2014 p-15112970e2b09bb85b733f6c (context by lk-d29c1a7d-ca66-41bd-9c57-61958c5a0ce6)

```text
De beroepen bij de deputatie over de toekenning of weigering van een stedenbouwkundige vergunning of verkavelingsvergunning waarin ook geoordeeld wordt over archeologisch vooronderzoek of een archeologische opgraving waarvan de aanvraag bij het college van burgemeester en schepenen ingediend is vóór de inwerkingtreding van artikel 5.4.1, 5.4.2, 5.4.3 en 5.4.4 van het Onroerenderfgoeddecreet van 12 juli 2013, worden, wat het archeologisch vooronderzoek of de archeologische opgraving betreft, behandeld overeenkomstig de regels die golden voorafgaand aan die datum. De beslissingen worden, wat het archeologisch vooronderzoek of de archeologische opgraving betreft, bekendgemaakt, uitgevoerd en bestreden overeenkomstig de regels die golden voorafgaand aan die datum.
```

### flemish-heritage-decree-2013 p-35145607195754f14c1e5fb1 (context by lk-d2ea9027-e2dd-4cac-a4e5-08f7773a5b2e)

```text
De Vlaamse Regering bepaalt de criteria voor het opnemen en schrappen van een onroerend goed in een in artikel 4.1.1 vermelde inventaris.
```

### flemish-heritage-decree-2013 p-affa44fe3469e4c0331bfe43 (cited by lk-d2ea9027-e2dd-4cac-a4e5-08f7773a5b2e)

```text
Het is verboden archeologische artefacten, archeologische sites en archeologische ensembles te ontsieren, te beschadigen of te vernielen.
```

### flemish-heritage-decree-2013 p-3434fff2be2b2e8ef3b20641 (context by lk-d2ea9027-e2dd-4cac-a4e5-08f7773a5b2e)

```text
Het is verboden zonder erkenning als metaaldetectorist of in afwijking van de code van goede praktijk met metaaldetectoren archeologische artefacten en archeologische sites op te sporen.
```

### flemish-heritage-decree-2013 p-35c39c53e68ac92827b60d9c (context by lk-d2ea9027-e2dd-4cac-a4e5-08f7773a5b2e)

```text
...
```

### flemish-heritage-decree-2013 p-8fd25ec3267118b87469e61f (cited by lk-d2ea9027-e2dd-4cac-a4e5-08f7773a5b2e)

```text
De volgende handelingen of nalatigheden worden bestraft met een gevangenisstraf van acht dagen tot vijf jaar en met een geldboete van 26 euro tot 400.000 euro of met een van die straffen alleen :
1° het slopen van een in de vastgestelde inventaris bouwkundig erfgoed opgenomen onroerend goed zonder over de daartoe vereiste uitvoerbare stedenbouwkundige vergunning of omgevingsvergunning voor stedenbouwkundige handelingen te beschikken;
2° het niet naleven van de bijzondere voorschriften voor de instandhouding en het onderhoud van een voorlopige of definitieve bescherming of het niet naleven van de verplichtingen, vermeld in artikel 6.1.4, § 2, eerste lid, 8° en 9°, artikel 6.1.14, eerste lid, 8° en 9°, artikel 6.2.5, eerste lid, 7° en 8°, en artikel 6.2.6, eerste lid, 7°;
3° het uitvoeren van overeenkomstig artikel 6.4.4, 6.4.5 of 6.4.7 aan een toelating, stedenbouwkundige vergunning, verkavelingsvergunning, milieuvergunning, omgevingsvergunning, machtiging, ontheffing of afwijking onderworpen handeling zonder of in strijd met de toelating, stedenbouwkundige vergunning, verkavelingsvergunning, milieuvergunning, omgevingsvergunning, machtiging, ontheffing of afwijking;
4° het uitvoeren van de handelingen, vermeld in artikel 5.1.3, zonder uitvoerbare toelating of in strijd met de code van goede praktijk, de voorwaarden of maatregelen van de toelating, de bekrachtigde archeologienota, de archeologienota waarvan akte is genomen, de bekrachtigde nota of de nota waarvan akte is genomen;
5° het niet aangeven van een toevalsvondst overeenkomstig de bepalingen van artikel 5.1.4 of het niet naleven van de verplichtingen bepaald in dit artikel;
6° het niet naleven van het actiefbehoudsbeginsel, vermeld in artikel 5.2.1, 6.4.1 en 6.4.2;
7° het niet naleven van het passiefbehoudsbeginsel, vermeld in artikel 5.1.1 en 6.4.3;
8° het in stand houden van schade aan erfgoedwaarden, veroorzaakt door de misdrijven, vermeld in dit lid;
9° handelingen voortzetten in strijd met een niet-vervallen en niet-opgeheven stakingsbevel dat regelmatig is gegeven conform deze titel vóór de datum van de inwerkingtreding van artikel 92 van het decreet van 26 april 2024 tot wijziging van diverse decreten, wat betreft de implementatie van het Kaderdecreet Vlaam-se Handhaving van 14 juli 2023;
10° het gebruiken van detectoren in strijd met de bepalingen van artikel 5.1.2;
11° het toestaan of aanvaarden door de zakelijkrechthouder dat een van de misdrijven, vermeld in dit lid, wordt gepleegd of in stand gehouden;
12° het niet naleven van de meldingsplicht, vermeld in artikel 6.4.4.
De minimumstraffen zijn een gevangenisstraf van vijftien dagen en een geldboete van 2.000 euro of een van die straffen alleen als een misdrijf als vermeld in het eerste lid wordt begaan binnen een termijn van twee jaar na de uitspraak van een in kracht van gewijsde gegaan vonnis of arrest houdende veroordeling wegens een van de misdrijven, vermeld in het eerste lid.
```

### flemish-heritage-decree-2013 p-a686fc647b28f16490b3203a (context by lk-d2ea9027-e2dd-4cac-a4e5-08f7773a5b2e)

```text
Als de misdrijven, vermeld in artikel 11.2.2, bestuurlijk worden vervolgd, worden ze gesanctioneerd met een alternatieve bestuurlijke geldboete van 6 euro tot 50.000 euro, vermeerderd met de opdeciemen die van toepassing zijn voor de strafrechtelijke geldboeten.
```

### flemish-heritage-decree-2013 p-1fa3d34a6c0cf57977360e8d (context by lk-d32678bd-2572-42d5-a603-1fb05b0a8662)

```text
De Vlaamse Regering kan binnen de perken van de daartoe op de begroting van de Vlaamse Gemeenschap beschikbare kredieten :
1° premies toekennen voor werkzaamheden aan of in beschermde goederen en in erfgoedlandschappen;
2° meerjarenpremieovereenkomsten sluiten voor grote en langdurige werken aan of in beschermd onroerend erfgoed en erfgoedlandschappen;
3° ...
4° premies toekennen voor beheer van beschermd onroerend erfgoed en erfgoedlandschappen;
5° premies toekennen voor het beheer van onroerend erfgoed waarvoor een beheersplan is goedgekeurd overeenkomstig artikel 8.1.1;
6° premies toekennen voor maatregelen ten behoeve van de cultuurhistorische landschapszorg, opgenomen in een goedgekeurd actieprogramma onroerend erfgoed;
7° premies toekennen voor archeologisch vooronderzoek met ingreep in de bodem bij vergunningsplichtige ingrepen in de bodem;
8° premies toekennen bij een buitensporige directe kost van de verplicht uit te voeren archeologische opgraving zoals opgenomen in de archeologienota of de nota waarvan akte is genomen;
9° premies toekennen bij een buitensporige directe kost van het verplicht uit te voeren archeologisch onderzoek van menselijke inhumatieresten.
De Vlaamse Regering bepaalt de nadere regels daarvoor.
```

### flemish-heritage-decree-2013 p-d0b4bff087e168931329fbce (cited by lk-d32678bd-2572-42d5-a603-1fb05b0a8662)

```text
De cultuurgoederen en erfgoedelementen, onroerend door bestemming in een beschermd monument, mogen niet worden verplaatst zonder toelating van het agentschap. De Vlaamse Regering kan de nadere regels daarvoor bepalen.
Voor de goederen, vermeld in het eerste lid, die ook beschermd zijn als topstuk op basis van het decreet van 24 januari 2003 houdende bescherming van het roerend cultureel erfgoed van uitzonderlijk belang:
1° is er voor handelingen aan die goederen geen toelating of advies als vermeld in artikel 6.4.4 van dit decreet vereist;
2° is er een toelating voor het verplaatsen als vermeld in het eerste lid vereist;
3° kunnen voor handelingen aan die goederen geen premies of subsidies op basis van hoofdstuk 10 van dit decreet worden toegekend en kan geen belasting-vermindering worden verleend als vermeld in artikel 145/36 van het Wetboek van de inkomstenbelastingen 1992.
```

### flemish-heritage-decree-2013 p-195bf4a666d85a9101e82877 (context by lk-d32678bd-2572-42d5-a603-1fb05b0a8662)

```text
In dit decreet wordt verstaan onder :
1° administratieve overheid : de federale overheidsbedrijven, het Vlaamse Gewest, de openbare instellingen die ervan afhangen, de publiekrechtelijke en privaatrechtelijke instellingen die belast zijn met taken van openbaar nut en de andere besturen die onderworpen zijn aan het administratief toezicht van het Vlaamse Gewest;
2° agentschap : de entiteit die door de Vlaamse Regering belast is met de beleidsvoorbereiding, de beleidsuitvoering, de beleidsmonitoring en de beleidsevaluatie inzake onroerend erfgoed;
3° ...;
4° archeologie : het bestuderen van overblijfselen en voorwerpen of een ander spoor van menselijk bestaan in het verleden, alsook de bestaansomgeving van de mens, waarvan het behoud en de bestudering bijdragen tot het reconstrueren van de bestaansgeschiedenis van de mensheid en haar relatie tot de natuurlijke omgeving en ten aanzien waarvan opgravingen, ontdekkingen en andere methoden van onderzoek betreffende de mensheid en haar omgeving betekenisvolle bronnen van informatie zijn;
5° archeologisch artefact : een roerend goed dat van algemeen belang is wegens de archeologische erfgoedwaarde;
6° archeologisch ensemble : het geheel van archeologische artefacten en onderzoeksdocumenten afkomstig van een archeologisch onderzoek;
7° archeologisch onderzoek : het gebruik van technieken en methoden waarmee archeologische sites, archeologische zones of delen ervan worden opgespoord en onderzocht met inbegrip van archeologisch vooronderzoek en archeologische opgravingen;
8° archeologisch vooronderzoek : het gebruik van wetenschappelijke methoden en technieken waarmee doelbewust archeologische artefacten en archeologische sites worden opgespoord en gewaardeerd zonder de erfgoedwaarden in situ wezenlijk aan te tasten, te onderscheiden in archeologisch vooronderzoek met ingreep in de bodem met mogelijks enig effect op de erfgoedwaarden in situ zoals de aanleg van proefsleuven, proefputten, vlakken of andere intrusieve methoden met grondverzet en archeologisch vooronderzoek zonder ingreep in de bodem zonder aanwending van grondwerkzaamheden of activiteiten die enig effect hebben op de erfgoedwaarden in situ. Voorbeelden van archeologisch vooronderzoek zonder ingreep in de bodem zijn veldprospectie, luchtfotografische prospectie, geofysische prospectie en archivalisch onderzoek;
9° archeologische opgraving : het gebruik van wetenschappelijke methoden en technieken waarmee doelbewust de ondergrondse, aan de oppervlakte of onder water aanwezige archeologische artefacten en archeologische sites worden opgespoord, vrijgelegd en door opgraving worden onderzocht en waarbij de archeologische artefacten en onderzoeksdocumenten archeologische ensembles vormen;
10° archeologische site : een onroerend goed dat ondergronds, aan de oppervlakte of onder water aanwezig is, met inbegrip van de archeologische artefacten die er integrerend deel van uitmaken, van algemeen belang wegens de archeologische erfgoedwaarde;
11° archeologische zone : zone waar op basis van waarnemingen en wetenschappelijke argumenten onderbouwd kan worden dat ze met hoge waarschijnlijkheid archeologische waarde heeft;
12° archeoloog : een natuurlijke persoon of rechtspersoon die archeologisch vooronderzoek of archeologische opgravingen uitvoert;
13° beheer : het geheel van maatregelen, werkzaamheden en handelingen die erop gericht zijn de erfgoedwaarden van een onroerend goed in stand te houden of te herstellen;
14° beschermd cultuurhistorisch landschap : een cultuurhistorisch landschap dat voorlopig of definitief beschermd is overeenkomstig hoofdstuk 6;
15° beschermd goed : een beschermde archeologische site, een beschermd monument, een beschermd cultuurhistorisch landschap of een beschermd stads- of dorpsgezicht;
16° beschermd monument : een monument dat voorlopig of definitief beschermd is overeenkomstig hoofdstuk 6;
17° beschermd stads- of dorpsgezicht : een stads- of dorpsgezicht dat voorlopig of definitief beschermd is overeenkomstig hoofdstuk 6;
18° beschermde archeologische site : een archeologische site die voorlopig of definitief beschermd is overeenkomstig hoofdstuk 6;
19° ...;
```

### flemish-heritage-decree-2013 p-77efab05f3a9ad6abad53142 (cited by lk-d32678bd-2572-42d5-a603-1fb05b0a8662)

```text
20° beveiligde zending : een van de volgende betekeningswijzen :
a) een aangetekende brief;
b) een afgifte tegen ontvangstbewijs;
c) elke andere door de Vlaamse Regering toegelaten betekeningswijze, waarbij de datum van kennisgeving met zekerheid kan worden vastgesteld;
20°/1 bufferzone: de zone, vastgelegd door het werelderfgoedcomité, rond of naast het werelderfgoed;
21° code van goede praktijk : geschreven en publiek toegankelijke regels met betrekking tot de uitvoering van en de rapportering over archeologisch vooronderzoek en archeologische opgravingen en met betrekking tot het gebruik van detectoren en de bij de betrokken beroepscategorieën algemeen aanvaarde regels van goed vakmanschap;
21° /1 cultuurgoederen: roerende goederen die omwille van hun erfgoedwaarde van algemeen belang zijn, waarvan het samen voorkomen met het gebouw een bijzondere waarde heeft en die ofwel ontworpen zijn voor of vervaardigd met het beschermd goed ofwel gerelateerd zijn aan de functie van het beschermd goed en waarvoor historische verbondenheid met het beschermd goed aangetoond kan worden. Voor beschermde onroerende goederen in eigendom van privépersonen of -rechtspersonen moeten de cultuurgoederen opgenomen zijn in een beschermingsbesluit of een goedgekeurd beheersplan, of er moet voorheen voor het beheer ervan een premie verleend zijn, opdat ze als cultuurgoederen beschouwd kunnen worden;
21°/2 cultuurhistorische landschapszorg: het stimuleren van het behoud, het herstel en de ontwikkeling van cultuurhistorische, fysisch-geografische en esthetische landschapswaarden en van typische landschapskenmerken waaronder kleine landschapselementen;
22° cultuurhistorisch landschap : een begrensde grondoppervlakte met een geringe dichtheid van bebouwing en een onderlinge samenhang waarvan de verschijningsvorm en de samenhang het resultaat zijn van natuurlijke processen en van maatschappelijke ontwikkelingen van algemeen belang wegens de erfgoedwaarde;
22° /1 datum van kennisgeving: tenzij een kennisgeving is gedaan met een beveiligde zending, worden ten aanzien van de geadresseerde de termijnen die beginnen te lopen vanaf een kennisgeving berekend:
a) als de kennisgeving is gedaan met een gewone brief: vanaf de derde werkdag die volgt op de dag waarop de brief aan de postdiensten overhandigd werd, tenzij de geadresseerde het tegendeel bewijst;
b) als de kennisgeving is gebeurd per e-mail: vanaf de datum van de verzending, tenzij de geadresseerde het tegendeel bewijst;
23° erfgoedelementen : de structurele en visuele componenten die de eigenheid van het onroerend erfgoed bepalen en die de waarden vormen die aan de grondslag liggen van een bescherming;
24° erfgoedkenmerk : typologie, stijl, cultuur, datering, materiaal, biologische soort, thema of ander kenmerk;
25° erfgoedlandschap : een gebied dat wegens de erfgoedwaarde overeenkomstig de geldende regelgeving opgenomen is in een ruimtelijk uitvoeringsplan op basis van een onroerenderfgoedrichtplan of vastgestelde inventaris;
26° erfgoedwaarde : de archeologische, architecturale, artistieke, culturele, esthetische, historische, industrieel-archeologische, technische waarde, ruimtelijk-structurerende, sociale, stedenbouwkundige, volkskundige of wetenschappelijke waarde waaraan onroerende goederen en de cultuurgoederen die er integrerend deel van uitmaken hun huidige of toekomstige maatschappelijke betekenis ontlenen;
27° gebruiker : de natuurlijke persoon of rechtspersoon die houder is van een zakelijk of persoonlijk recht, met uitsluiting van de eigenaar, blote eigenaar, erfpachthouder, opstalhouder of leasinggever;
27° /1 ...;
28° handelingen : werkzaamheden, wijzigingen of activiteiten met gevolgen voor erfgoedwaarden;
28° /1 ingreep in de bodem: elke wijziging van de eigenschappen van de ondergrond door de verwijdering of toevoeging van materie, de verhoging of verlaging van de grondwatertafel, of het samendrukken van de materialen waaruit de ondergrond bestaat. Voor de berekening van de totale oppervlakte van de ingreep in de bodem wordt rekening gehouden met de oppervlakte van de vergunningsplichtige werken of handelingen zoals opgenomen in de vergunningsaanvraag;
```

### flemish-heritage-decree-2013 p-096b4426d63c78a1329f4601 (context by lk-d32678bd-2572-42d5-a603-1fb05b0a8662)

```text
29° inspecteur Onroerend Erfgoed: de personeelsleden, vermeld in artikel 11.1.2;
30° intergemeentelijke onroerenderfgoeddienst : een intergemeentelijke dienst die ter uitvoering van dit decreet met betrekking tot het onroerend erfgoed beleidsuitvoerende taken opneemt;
31° inventaris : een oplijsting van onroerende goederen en gehelen van onroerende goederen met erfgoedwaarde;
31° /1 ...;
32° kleine landschapselementen : lijn- of puntvormige elementen, met inbegrip van de bijbehorende vegetaties, waarvan het uitzicht, de structuur of de aard al dan niet het resultaat zijn van menselijk handelen en die deel uitmaken van het landschap zoals bermen, bomen, bronnen, dijken, grachten, houtkanten, hagen, holle wegen, hoogstamboomgaarden, perceelsrandbegroeiingen, sloten, struwelen, poelen, veedrinkputten en waterlopen;
33° landschap : een deel van het grondgebied, zoals dat door de menselijke bevolking wordt waargenomen en waarvan het karakter bepaald wordt door natuurlijke of menselijke factoren en de wisselwerking daartussen;
34° landschapsatlas: de inventaris van de landschappelijke gehelen met erfgoedwaarde;
35° ...;
36° lijninfrastructuur en haar aanhorigheden : het geheel van infrastructuur en haar omgeving bedoeld voor verkeer en vervoer van mensen, zaken en goederen en berichten. De lijninfrastructuur omvat autowegen, waterwegen en waterlopen, spoorwegen, luchthavens, havens, pijpleidingen, elektriciteitsleidingen, infrastructuur ten behoeve van telecommunicatie, leidingen voor het vervoer en de verdeling van aardgas, drinkwater en brandstoffen en leidingen voor het verzamelen en vervoeren van afval- en hemelwater. Onder aanhorigheden worden alle uitrusting, voorzieningen en infrastructuur verstaan die nodig of nuttig zijn voor het beheer en de exploitatie van de lijninfrastructuur;
37° metaaldetectorist : een natuurlijke persoon of rechtspersoon die met behulp van een metaaldetector archeologische artefacten of archeologische sites opspoort;
38° monument : een onroerend goed, werk van de mens of van de natuur of van beide samen, met inbegrip van de cultuurgoederen die er integrerend deel van uitmaken, inzonderheid de bijhorende uitrusting en de decoratieve elementen van algemeen belang wegens de erfgoedwaarde(n);
38° /1 monument, bestemd voor een erkende eredienst: de gebouwen vermeld in artikel 4, 81, 117, 153, 189 en 232 van het decreet van 7 mei 2004 betreffende de materiële organisatie en werking van de erkende erediensten, voor zover ze bestemd zijn voor de eredienst en ook als dusdanig worden gebruikt;
39° onroerend erfgoed : het geheel van archeologische sites, monumenten, cultuurhistorische landschappen en stads- en dorpsgezichten;
40° onroerenderfgoeddepot : een bewaarplaats met een onderzoeksruimte waar in gecontroleerde omstandigheden archeologische ensembles, archeologische artefacten of onderdelen van beschermd erfgoed, afkomstig uit het Vlaamse Gewest, worden bewaard en beheerd;
41° onroerenderfgoedgemeente : een gemeente die ter uitvoering van dit decreet met betrekking tot het onroerend erfgoed beleidsuitvoerende taken opneemt;
42° onroerenderfgoedondernemer : een natuurlijke persoon of rechtspersoon die een of meer disciplines uitoefent in of diensten levert aan de onroerenderfgoedsector;
43° overgangszone : een begrensde grondoppervlakte die de erfgoedwaarde van een archeologische site, monument, cultuurhistorisch landschap of stads- en dorpsgezicht ondersteunt;
44° SARO : de strategische adviesraad opgericht bij het decreet van 10 maart 2006 houdende de oprichting van de Strategische Adviesraad Ruimtelijke Ordening - Onroerend Erfgoed;
45° stads- of dorpsgezicht : een geheel van een of meer monumenten of onroerende goederen met omgevende bestanddelen zoals beplantingen, omheiningen, waterlopen, bruggen, wegen, straten en pleinen, van algemeen belang wegens de erfgoedwaarde;
46° VCRO : Vlaamse Codex Ruimtelijke Ordening;
```

### flemish-heritage-government-decree-2014 p-1630428b25bdd5e30024f680 (context by lk-d32678bd-2572-42d5-a603-1fb05b0a8662)

```text
...
```

### flemish-heritage-government-decree-2014 p-fd3df827c718ed3bbcfbb248 (cited by lk-d32678bd-2572-42d5-a603-1fb05b0a8662)

```text
Er is geen toelating vereist voor het onmiddellijk nemen van passende consolidatie- en beveiligingsmaatregelen in geval van nood.
Er is geen toelating vereist voor de handelingen die zijn opgelegd in een waarschuwing als vermeld in artikel 10, §2, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, als voldaan is aan al de volgende voorwaarden:
1° de waarschuwing wordt gegeven door een toezichthouder van het agentschap, door een inspecteur Onroerend Erfgoed of door een toezichthouder van een erkende onroerenderfgoedgemeente, voor het grondgebied van die gemeente;
2° de handelingen worden uitgevoerd volgens de voorwaarden en termijnen die zijn bepaald in de waarschuwing;
3° de waarschuwing is nog niet ingetrokken en het voorwerp ervan is niet strijdig met publieke herstelmaatregelen als vermeld in artikel 2, 23°, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, of beveiligingsmaatregelen als vermeld in artikel 2, 10°, van het voormelde decreet.
Er is geen toelating vereist voor de handelingen die zijn opgelegd in een aanmaning als vermeld in artikel 49 van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, als voldaan is aan al de volgende voorwaarden:
1° de aanmaning wordt gegeven door een inspecteur Onroerend Erfgoed of een andere bevoegde herstelinstantie;
2° de handelingen worden uitgevoerd volgens de voorwaarden en termijnen die zijn bepaald in de aanmaning;
3° de aanmaning is nog niet ingetrokken en het voorwerp ervan is niet strijdig met publieke herstelmaatregelen als vermeld in artikel 2, 23°, van het voormelde decreet, of beveiligingsmaatregelen als vermeld in artikel 2, 10°, van het voormelde decreet.
```

### flemish-heritage-government-decree-2014 p-80c3fbcd1070b220773e85f6 (context by lk-d32678bd-2572-42d5-a603-1fb05b0a8662)

```text
Toezichthouders sturen een afschrift van hun processen-verbaal en verslagen van vaststelling naar het agentschap en de gemeente op het grondgebied waarvan de vaststellingen betrekking hebben.
Toezichthouders sturen een afschrift van de waarschuwing, vermeld in artikel 10, §2, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, naar het agentschap en de bevoegde herstelinstanties.
```

### flemish-heritage-decree-2013 p-dd1e8ee285a00447388ea706 (context by lk-d32678bd-2572-42d5-a603-1fb05b0a8662)

```text
...
```

### flemish-heritage-decree-2013 p-19d077540184f88d01393560 (cited by lk-d32678bd-2572-42d5-a603-1fb05b0a8662)

```text
§1. Het Kaderdecreet Vlaamse Handhaving van 14 juli 2023 is, met inbegrip van hoofdstuk 10, afdeling 2, 3, 4, 6, 8, 9, 10, 11, 12 en 13, van toepassing op dit hoofdstuk.
In aanvulling van artikel 71, §2, derde lid, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023 is de uitvoering van publieke herstel- en beveiligings-maatregelen vrijgesteld van de vergunningen, toelatingen of machtigingen die zijn ingesteld door dit decreet of de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009.
```

### flemish-heritage-decree-2013 p-58ea3c205f885b4950db4dc7 (context by lk-d32678bd-2572-42d5-a603-1fb05b0a8662)

```text
§2. De uitvoering van handelingen conform de maatregelen die zijn besloten in een herstelschikking, kan nooit leiden tot het verval van het recht om voor de voormelde handelingen een premie aan te vragen volgens de normaal geldende regels.
```

### flemish-heritage-decree-2013 p-c346ea6f00868d0223edb87c (context by lk-df949b75-ce32-4c92-a549-4d69ebc50011)

```text
De aanvrager van een omgevingsvergunning voor stedenbouwkundige handelingen met ingreep in de bodem of van een omgevingsvergunning voor het verkavelen van gronden stelt een erkend archeoloog aan in de gevallen, vermeld in artikel 5.4.1 en 5.4.2 om een archeologienota waarvan akte is genomen te verkrijgen.
De archeologienota waarvan akte is genomen of de gemelde archeologienota wordt toegevoegd bij de aanvraag van omgevingsvergunning voor stedenbouwkundige handelingen of de omgevingsvergunning voor het verkavelen van gronden.
Als bij de aanvraag een gemelde archeologienota is toegevoegd, bezorgt de aanvrager de archeologienota waarvan akte is genomen aan de vergunningverlenende overheid voor het verstrijken van de vervaltermijnen, vermeld in artikel 32, § 1, § 2 en § 3, artikel 46, § 1, en artikel 66, § 1, § 2, § 2/1 en § 3, van het decreet van 25 april 2014 betreffende de omgevingsvergunning.
```

### flemish-heritage-decree-2013 p-807c5b5f940d34543805490c (cited by lk-df949b75-ce32-4c92-a549-4d69ebc50011, lk-e0c76551-7c7b-4dd1-9c14-01a05f4fc731)

```text
De verlener van de omgevingsvergunning voor stedenbouwkundige handelingen of voor het verkavelen van gronden neemt, behoudens in de gevallen omschreven in artikel 5.4.1, derde lid, en artikel 5.4.2, vierde en vijfde lid, het naleven van de archeologienota waarvan akte is genomen en van dit decreet op als voorwaarde in de vergunning. De werken in de archeologienota waarvan akte is genomen overeenkomstig artikel 5.4.9 en in de nota waarvan akte is genomen overeenkomstig artikel 5.4.17 worden geacht te zijn vergund.
Een afschrift van de stedenbouwkundige vergunning of verkavelingsvergunning of van de omgevingsvergunning voor stedenbouwkundige handelingen of voor het verkavelen van gronden waarin het naleven van de archeologienota waarvan akte is genomen als voorwaarde wordt opgenomen, wordt door de vergunningverlener binnen een ordetermijn van tien dagen en schriftelijk bezorgd aan het agentschap.
De verlener in eerste of laatste administratieve aanleg van de omgevingsvergunning voor stedenbouwkundige handelingen of de omgevingsvergunning voor het verkavelen van gronden kan over een vergunningsaanvraag als vermeld in artikel 5.4.1 en 5.4.2 van dit decreet, waarbij een gemelde archeologienota toegevoegd is, alleen maar een beslissing nemen binnen de vervaltermijnen, vermeld in artikel 32, § 1, § 2 en § 3, artikel 46, § 1, en artikel 66, § 1, § 2, § 2/1 en § 3, van het decreet van 25 april 2014 betreffende de omgevingsvergunning, als de aktename van de gemelde archeologienota bezorgd is door de vergunningsaanvrager voorafgaand aan het verlenen van de vergunning.
```

### flemish-heritage-decree-2013 p-78768a8689465dd99a200a69 (cited by lk-df949b75-ce32-4c92-a549-4d69ebc50011, lk-e0c76551-7c7b-4dd1-9c14-01a05f4fc731)

```text
Als het onmogelijk of juridisch, economisch of maatschappelijk onwenselijk is om voorafgaand aan het aanvragen van de omgevingsvergunning voor stedenbouwkundige handelingen of voor het verkavelen van gronden een archeologisch vooronderzoek met ingreep in de bodem uit te voeren, meldt de erkende archeoloog de resultaten van het archeologisch vooronderzoek zonder ingreep in de bodem bij het agentschap of in voorkomend geval bij de erkende onroerenderfgoedgemeente in de vorm van een archeologienota overeenkomstig onderafdeling 7 en volgt verder de procedure omschreven in die onderafdeling.
Als de archeologienota betrekking heeft op percelen die op het grondgebied van meerdere gemeenten liggen, meldt de erkende archeoloog de archeologienota aan het agentschap.
```

### flemish-heritage-decree-2013 p-ef9588df22ca4bfffe325d9b (context by lk-df949b75-ce32-4c92-a549-4d69ebc50011, lk-e0c76551-7c7b-4dd1-9c14-01a05f4fc731)

```text
§ 1. De door de initiatiefnemer aangestelde erkende archeoloog vraagt via het digitale platform dat het agentschap daarvoor beschikbaar stelt, aan het agentschap of in voorkomend geval aan de erkende onroerenderfgoedgemeente een toelating om een archeologisch vooronderzoek met ingreep in de bodem uit te voeren.
Als het archeologisch vooronderzoek met ingreep in de bodem betrekking heeft op percelen die op het grondgebied van meerdere gemeenten liggen, vraagt de erkende archeoloog een toelating tot het uitvoeren ervan aan het agentschap.
De aanvraag tot toelating bevat minstens de volgende gegevens:
1° de naam en het adres van de initiatiefnemer;
2° het erkenningsnummer van de erkende archeoloog;
3° de woonplaats of maatschappelijke zetel van de erkende archeoloog;
4° de locatie van het archeologisch vooronderzoek met in voorkomend geval de kadastrale gegevens van de betrokken percelen;
5° de aanleiding voor het archeologisch vooronderzoek;
6° de voorgestelde uitvoeringswijze.
De Vlaamse Regering kan de in de aanvraag tot toelating op te nemen gegevens nader omschrijven of uitbreiden.
```

### flemish-heritage-decree-2013 p-fa4777b5085532e6885425d3 (context by lk-e0c76551-7c7b-4dd1-9c14-01a05f4fc731)

```text
Het archeologisch vooronderzoek met ingreep in de bodem moet worden uitgevoerd overeenkomstig de voorgestelde uitvoeringswijze in de aanvraag tot toelating, de eventuele voorwaarden van het agentschap of de erkende onroerenderfgoedgemeente en de code van goede praktijk.
```

### flemish-heritage-decree-2013 p-1ec706e0c4d6ad30dbc56401 (cited by lk-e0c76551-7c7b-4dd1-9c14-01a05f4fc731)

```text
Na het beëindigen van het archeologisch vooronderzoek meldt de door de initiatiefnemer gemachtigde archeoloog een archeologienota aan het agentschap of in voorkomend geval aan de erkende onroerenderfgoedgemeente via het digitale platform dat het agentschap daarvoor beschikbaar stelt. Als de archeologienota betrekking heeft op percelen die op het grondgebied van meerdere gemeenten liggen, meldt de erkende archeoloog de archeologienota aan het agentschap.
Die archeologienota bevat minstens de volgende gegevens:
1° een plan waarop de betrokken percelen, de precieze plaats van het archeologisch vooronderzoek en de geplande werken nauwkeurig worden afgelijnd;
2° de resultaten van het archeologisch vooronderzoek;
3° een gemotiveerd advies over het al dan niet moeten nemen van maatregelen met in voorkomend geval een programma hierover;
4° in voorkomend geval de noodzakelijke competenties die de uitvoerders van de voorgestelde maatregelen moeten bezitten;
5° in voorkomend geval een kostenraming en de geschatte duur van de voorgestelde maatregelen;
6° in voorkomend geval een gemotiveerd voorstel over het bewaren of deponeren van het archeologisch ensemble dat het resultaat is van het archeologisch vooronderzoek en de archeologische opgraving.
De archeologienota kan:
1° voorzien in een fasering van de in voorkomend geval uit te voeren archeologische opgravingen;
2° voorzien dat delen van de kadastrale percelen waar de ingreep in de bodem is gepland van archeologische opgraving worden vrijgesteld.
De Vlaamse Regering kan de in de archeologienota op te nemen gegevens nader omschrijven of uitbreiden.
```

### flemish-heritage-decree-2013 p-935a8ae7415825bc013c553e (context by lk-e0c76551-7c7b-4dd1-9c14-01a05f4fc731)

```text
De archeologische opgraving, die beperkt is tot de zone die daadwerkelijk verstoord wordt door de geplande ingreep in de bodem, moet worden uitgevoerd overeenkomstig de voorwaarden van de aktename en de code van goede praktijk. Bij verkavelingsdossiers heeft de opgraving in voorkomend geval betrekking op de volledige zone die voor ontwikkeling in aanmerking komt en op het volledige projectgebied.
```

### flemish-heritage-decree-2013 p-5851df158ca50db84d3e2603 (context by lk-e0c76551-7c7b-4dd1-9c14-01a05f4fc731)

```text
Het archeologisch vooronderzoek met ingreep in de bodem moet worden uitgevoerd overeenkomstig de uitvoeringswijze in de archeologienota waarvan akte is genomen, de eventuele voorwaarden van het agentschap of de erkende onroerenderfgoedgemeente in de aktename en de code van goede praktijk.
```

### flemish-heritage-decree-2013 p-5f334df279dbd3f3f7469f33 (cited by lk-e0c76551-7c7b-4dd1-9c14-01a05f4fc731)

```text
Na het beëindigen van het archeologisch vooronderzoek met ingreep in de bodem meldt de erkende archeoloog een nota aan het agentschap of in voorkomend geval aan de erkende onroerenderfgoedgemeente. Als de nota betrekking heeft op percelen die op het grondgebied van meerdere gemeenten liggen, meldt de erkende archeoloog de nota aan het agentschap.
Die nota bevat minstens de volgende gegevens:
1° de resultaten van het archeologisch vooronderzoek met ingreep in de bodem;
2° een gemotiveerd advies over het al dan niet moeten nemen van maatregelen met in voorkomend geval een programma hierover;
3° in voorkomend geval de noodzakelijke competenties die de uitvoerders van de voorgestelde maatregelen moeten bezitten;
4° in voorkomend geval een kostenraming en de geschatte duur van de voorgestelde maatregelen;
5° in voorkomend geval een gemotiveerd voorstel over het bewaren of deponeren van het archeologisch ensemble dat het resultaat is van het archeologisch vooronderzoek met ingreep in de bodem en de archeologische opgraving.
De nota kan:
1° voorzien in een fasering van de in voorkomend geval uit te voeren archeologische opgravingen;
2° voorzien dat delen van de kadastrale percelen waar de ingreep in de bodem is gepland van archeologische opgraving worden vrijgesteld.
De Vlaamse Regering kan de in de nota op te nemen gegevens nader omschrijven of uitbreiden.
```

### flemish-heritage-decree-2013 p-c935197ffa0a20ffb6494412 (context by lk-e0c76551-7c7b-4dd1-9c14-01a05f4fc731)

```text
De archeologische opgraving, beperkt tot de zone die daadwerkelijk verstoord wordt door de geplande ingreep in de bodem, moet worden uitgevoerd overeenkomstig de voorwaarden van de aktename en de code van goede praktijk.
Bij verkavelingsdossiers heeft de opgraving in voorkomend geval betrekking op de volledige zone die voor ontwikkeling in aanmerking komt en op het volledige projectgebied.
```

### flemish-heritage-decree-2013 p-96448493b6489d8db891761d (context by lk-e0c76551-7c7b-4dd1-9c14-01a05f4fc731)

```text
Het agentschap stelt een databank van toelatingen en meldingen van vooronderzoek met ingreep in de bodem, archeologienota's en nota's digitaal beschikbaar. Die databank bevat:
1° de aanvragen tot toelating van een archeologisch vooronderzoek met ingreep in de bodem als vermeld in artikel 5.4.6, § 1, en de beslissing die daarover is genomen in eerste administratieve aanleg, vermeld in artikel 5.4.6, § 2;
2° de archeologienota's, vermeld in artikel 5.4.8, eerste lid, en artikel 5.4.12, eerste lid, en de beslissingen die daarover zijn genomen in eerste administratieve aanleg, vermeld in artikel 5.4.9, eerste lid, en artikel 5.4.13, eerste lid;
3° de nota's, vermeld in artikel 5.4.16, eerste lid, en de beslissingen die daarover zijn genomen in eerste administratieve aanleg, vermeld in artikel 5.4.17, eerste lid;
4° de in beroep genomen beslissingen over de aanvragen tot toelating van archeologisch vooronderzoek met ingreep in de bodem, vermeld in artikel 5.4.6, § 3;
5° de in beroep genomen beslissingen over de archeologienota's, vermeld in artikel 5.4.9, derde lid, en artikel 5.4.13, derde lid;
6° de in beroep genomen beslissingen over de nota's, vermeld in artikel 5.4.17, derde lid;
7° de adviezen van de Vlaamse Commissie Onroerend Erfgoed over de in beroep genomen beslissingen over de aanvragen tot toelating van archeologisch vooronderzoek met ingreep in de bodem, de archeologienota's en de nota's, vermeld in artikel 5.4.6, § 3, artikel 5.4.9, derde lid, artikel 5.4.13, derde lid, en artikel 5.4.17, derde lid.
De Vlaamse Regering kan de nadere regels over de vorm van de databank en de toegang ertoe bepalen.
```

### flemish-heritage-decree-2013 p-70b3f0e8061fcfaeee8fbce1 (cited by lk-e0c76551-7c7b-4dd1-9c14-01a05f4fc731)

```text
Als het digitale platform, vermeld in de artikelen 5.4.6, 5.4.8, 5.4.12, 5.4.20, 5.4.21 en 5.5.4 omwille van technische redenen onbeschikbaar is, kan de erkende archeoloog of het agentschap indienen of verzenden per beveiligde zending.
```

### flemish-heritage-decree-2013 p-405918af06522bc8afe20dc7 (context by lk-e0c76551-7c7b-4dd1-9c14-01a05f4fc731)

```text
De erkende archeoloog meldt aan het agentschap de aanvang van het archeologisch vooronderzoek met ingreep in de bodem en de archeologische opgraving met het oog op wetenschappelijke vraagstellingen. De Vlaamse Regering kan daarvoor de nadere regels bepalen.
De erkende archeoloog bezorgt binnen zestig dagen na het beëindigen van het archeologisch vooronderzoek met ingreep in de bodem of de archeologische opgraving een archeologierapport aan het agentschap via het digitale platform dat het agentschap daarvoor ter beschikking stelt. Dit archeologierapport omvat minstens :
1° een beknopte beschrijving van de uitgevoerde werken en de resultaten;
2° een beschrijving van de verdere aanpak.
De erkende archeoloog bezorgt binnen twee jaar na het beëindigen van het archeologisch vooronderzoek met ingreep in de bodem of de archeologische opgraving een eindverslag aan het agentschap via het digitale platform dat het agentschap daarvoor ter beschikking stelt overeenkomstig de vastgestelde code van goede praktijk.
De erkende archeoloog publiceert het eindverslag. De Vlaamse Regering bepaalt de nadere regels daarvoor.
De eindverslagen van het archeologisch vooronderzoek met ingreep in de bodem en de archeologische opgravingen met het oog op wetenschappelijke vraagstellingen worden digitaal ontsloten. De Vlaamse Regering bepaalt de nadere regels daarvoor.
```

### flemish-heritage-decree-2013 p-f4c6929ca011b4ef39afadf6 (context by lk-f82ea037-9697-4344-ae9c-89892ed720d8)

```text
De aanvrager van een omgevingsvergunning voor stedenbouwkundige handelingen met ingreep in de bodem of van een omgevingsvergunning voor het verkavelen van gronden stelt een erkend archeoloog aan in de gevallen, vermeld in artikel 5.4.1 en 5.4.2 om een archeologienota waarvan akte is genomen te verkrijgen.
De archeologienota waarvan akte is genomen of de gemelde archeologienota wordt toegevoegd bij de aanvraag van omgevingsvergunning voor stedenbouwkundige handelingen of de omgevingsvergunning voor het verkavelen van gronden.
Als bij de aanvraag een gemelde archeologienota is toegevoegd, bezorgt de aanvrager de archeologienota waarvan akte is genomen aan de vergunningverlenende overheid voor het verstrijken van de vervaltermijnen, vermeld in artikel 34 en 62, van het decreet van 25 april 2014 betreffende de omgevingsvergunning.
```

### flemish-heritage-decree-2013 p-512517ad10fca0575061b2f2 (cited by lk-f82ea037-9697-4344-ae9c-89892ed720d8)

```text
De verlener van de omgevingsvergunning voor stedenbouwkundige handelingen of voor het verkavelen van gronden neemt, behoudens in de gevallen omschreven in artikel 5.4.1, derde lid, en artikel 5.4.2, vierde en vijfde lid, het naleven van de archeologienota waarvan akte is genomen en van dit decreet op als voorwaarde in de vergunning. De werken in de archeologienota waarvan akte is genomen overeenkomstig artikel 5.4.9 en in de nota waarvan akte is genomen overeenkomstig artikel 5.4.17 worden geacht te zijn vergund.
Een afschrift van de stedenbouwkundige vergunning of verkavelingsvergunning of van de omgevingsvergunning voor stedenbouwkundige handelingen of voor het verkavelen van gronden waarin het naleven van de archeologienota waarvan akte is genomen als voorwaarde wordt opgenomen, wordt door de vergunningverlener binnen een ordetermijn van tien dagen en schriftelijk bezorgd aan het agentschap.
De verlener in eerste of laatste administratieve aanleg van de omgevingsvergunning voor stedenbouwkundige handelingen of de omgevingsvergunning voor het verkavelen van gronden kan over een vergunningsaanvraag als vermeld in artikel 5.4.1 en 5.4.2 van dit decreet, waarbij een gemelde archeologienota toegevoegd is, alleen maar een beslissing nemen binnen de vervaltermijnen, vermeld in artikel 34 en 62, van het decreet van 25 april 2014 betreffende de omgevingsvergunning, als de aktename van de gemelde archeologienota bezorgd is door de vergunningsaanvrager voorafgaand aan het verlenen van de vergunning.
```

### flemish-heritage-decree-2013 p-58bf64f399030bf743c535d0 (context by lk-f82ea037-9697-4344-ae9c-89892ed720d8)

```text
Er worden geen premies, subsidies, leningen of toelagen verleend aan ondernemingen die op de indieningsdatum:
1° achterstallige schulden hebben bij de Rijksdienst voor Sociale Zekerheid;
2° in moeilijkheden zijn als vermeld in artikel 2, 18, van de Verordening (EU) nr. 651/2014 van de Commissie van 17 juni 2014 waarbij bepaalde categorieën steun op grond van de artikelen 107 en 108 van het Verdrag met de interne markt verenigbaar worden verklaard of artikel 1, 6, van verordening (EU) nr. 702/2014 van de Commissie van 25 juni 2014 waarbij bepaalde categorieën steun in de landbouw- en de bosbouwsector en in plattelandsgebieden op grond van de artikelen 107 en 108 van het Verdrag betreffende de werking van de Europese Unie met de interne markt verenigbaar worden verklaard;
3° een procedure op basis van Europees of nationaal recht hebben lopen waarbij toegekende steun wordt teruggevorderd.
De premies, subsidies, leningen of toelagen die aan ondernemingen verleend zijn, voldoen aan de voorwaarden van de verordeningen, vermeld in het eerste lid, 2°.
```

### flemish-permit-decree-2014 p-4e5298d1066d0bf71a7927ce (context by lk-f82ea037-9697-4344-ae9c-89892ed720d8)

```text
§1. Als de afdeling, bevoegd voor milieueffectrapportage en veiligheidsrapportage, het MER of omgevingsveiligheidsrapport niet heeft goedgekeurd of geen uitspraak heeft gedaan, weigert de bevoegde overheid de aanvraag.
```

### flemish-permit-decree-2014 p-8272a3f5438c0494b1c7ab2f (cited by lk-f82ea037-9697-4344-ae9c-89892ed720d8)

```text
§2. De bevoegde overheid kan over een aanvraag als vermeld in artikel 5.4.1 en 5.4.2 van het Onroerenderfgoeddecreet van 12 juli 2013, waarbij een gemelde archeologienota aan de aanvraag werd toegevoegd, pas een beslissing nemen als de archeologienota, waarvan akte is genomen, is bezorgd.
Als er geen archeologienota, waarvan akte is genomen, is bezorgd voor het verstrijken van de beslissingstermijn, vermeld in artikel 34, wordt de omgevingsvergunning geweigerd.
```

### flemish-permit-decree-2014 p-a678cfcebd14c953e7fb94f9 (context by lk-f82ea037-9697-4344-ae9c-89892ed720d8)

```text
§3. Als de exploitatie van een IIOA stopgezet is of wordt overeenkomstig artikel 39, derde lid, van het decreet van 26 januari 2024 over de programmatische aanpak stikstof, wordt een vergunning voor de exploitatie van een veehouderij die betrekking heeft op een of meer van de percelen van de IIOA waarvoor de stopzetting geldt en die leidt tot een verhoging van de stikstofemissies na de stopzetting, geweigerd.
Een veehouderij als vermeld in het eerste lid is een vergunningsplichtige IIOA als vermeld in rubriek 9 van de indelingslijst van bijlage 1 bij titel II van het VLAREM, voor zover er dieren worden gehouden die behoren tot een diersoort die opgenomen is in de lijst, vermeld in artikel 27, §1, van het Mestdecreet van 22 december 2006.
```

### flemish-permit-decree-2014 p-5f4c07a122b6062643a89a44 (context by lk-f82ea037-9697-4344-ae9c-89892ed720d8)

```text
De bevoegde overheid of haar omgevingsambtenaar onderzoekt de aanvraag in haar totaliteit. Daarbij kan ze ook de ontvankelijkheid en volledigheid van het aanvraagdossier en de screening die in eerste administratieve aanleg beoordeeld zijn opnieuw onderzoeken, en vragen of toelaten om onvolledigheden te herstellen.
Artikel 33, §1, is van overeenkomstige toepassing op het onderzoek van de aanvraag in de procedure in beroep.
```

### flemish-permit-decree-2014 p-1a31a067aac3eccf5e125fa3 (cited by lk-f82ea037-9697-4344-ae9c-89892ed720d8)

```text
De bevoegde overheid weigert een vergunning indien de aanvraag volgens haar onontvankelijk of onvolledig is. In die weigeringsbeslissing kan ze in ondergeschikte orde wel de vergunbaarheid beoordelen van die onontvankelijke of onvolledige aanvraag. De bevoegde overheid weigert of verleent een vergunning naargelang een volgens haar ontvankelijke en volledige aanvraag volgens haar wel of niet vergunbaar is. Ze neemt hierover een beslissing binnen een termijn van zestig dagen, die altijd ingaat op de dag na de uiterste datum waarop de toepasselijke termijn, vermeld in artikel 57, derde of vierde lid, verstrijkt ten aanzien van het laatste beroep.
De beslissingstermijn wordt verlengd met zestig dagen in de mate en in de gevallen vermeld in artikel 34, §1, tweede lid, 2° tot en met 4°. Deze termijn wordt ook eenmalig verlengd met zestig dagen indien in eerste administratieve aanleg een of meer openbare onderzoeken georganiseerd werden.
Artikel 34, §2, 36 en 37 zijn van overeenkomstige toepassing op de beslissing over de aanvraag in de procedure in beroep.
Als er geen beslissing is genomen binnen de vastgestelde of, in voorkomend geval, verlengde beslissingstermijn, wordt het beroep of worden de beroepen geacht te zijn afgewezen en wordt de bestreden beslissing als definitief beschouwd. De motivering van de beslissing in eerste administratieve aanleg wordt in dat geval geacht te worden bevestigd.
```

### flemish-permit-decree-2014 p-30734181c74f29637e8abf3f (context by lk-f82ea037-9697-4344-ae9c-89892ed720d8)

```text
Artikel 39 is van overeenkomstige toepassing op de bekendmaking van de beslissing in de procedure in beroep.
```

### flemish-heritage-government-decree-2014 p-c365593bfe7aae58948ea4f0 (context by lk-01771a42-fcc9-46d1-9ba7-5a7153d732f2)

```text
De premienemer voert de werken of diensten volledig en volgens het goedgekeurde dossier uit. Eventuele wijzigingen moeten vooraf voorgelegd worden aan en goedgekeurd worden door het agentschap.
```

### flemish-heritage-government-decree-2014 p-d546517aea8fa571e25eedca (cited by lk-01771a42-fcc9-46d1-9ba7-5a7153d732f2)

```text
De werken of diensten waarvoor een onderzoekspremie wordt gevraagd, mogen pas worden gestart na de vastlegging van de premie.
```

### flemish-heritage-government-decree-2014 p-36899770fff8194f9e5f44dc (context by lk-01771a42-fcc9-46d1-9ba7-5a7153d732f2)

```text
Bij de uitbetaling van de onderzoekspremie wordt alleen rekening gehouden met de werken of diensten die werkelijk en volgens de regels van de kunst uitgevoerd zijn, die goedgekeurd zijn door het agentschap, en, die bewezen kunnen worden aan de hand van betalingsbewijzen.
```

### flemish-heritage-government-decree-2014 p-6fb5d991a06f3a0e0451095f (context by lk-051e04bf-b00b-4802-880d-e3e43179a5ed, lk-0f393d6f-36b7-4d03-85be-537160d11ef9)

```text
De aanvrager dient de subsidieaanvraag schriftelijk in bij het agentschap uiterlijk 15 januari van elk jaar.
De aanvrager kan de subsidieaanvraag gelijktijdig indienen met de aanvraag tot erkenning als onroerenderfgoeddepot, vermeld in artikel 3.4.3.
```

### flemish-heritage-government-decree-2014 p-05a3d3bf92be270be885e6b8 (cited by lk-051e04bf-b00b-4802-880d-e3e43179a5ed)

```text
Uiterlijk op 30 april van het jaar waarin de ontvankelijke subsidieaanvraag is ingediend, beslist de minister over de toekenning en het bedrag van de subsidie.
Het agentschap brengt het erkende onroerenderfgoeddepot schriftelijk op de hoogte van de beslissing, vermeld in het eerste lid.
```

### flemish-heritage-government-decree-2014 p-88d1ea528aeab3aa6e4a394b (context by lk-051e04bf-b00b-4802-880d-e3e43179a5ed)

```text
Uiterlijk op 1 november van het jaar waarin de subsidieaanvraag is goedgekeurd, ondertekenen het agentschap en het erkende onroerenderfgoeddepot waaraan de subsidie is toegekend een samenwerkingsovereenkomst.
De samenwerkingsovereenkomst bevat minstens de volgende elementen:
1° het bedrag van de jaarlijkse subsidie;
2° de looptijd;
3° de rapporteringsverplichtingen met het oog op het jaarlijkse toezicht, vermeld in artikel 10.1.26;
4° de rapporteringsverplichtingen met het oog op de driejaarlijkse evaluatie, vermeld in artikel 10.1.27;
5° een afsprakennota met de te bereiken doelstellingen.
```

### flemish-heritage-government-decree-2014 p-8b83b95e7963ac2c938c4ffa (context by lk-055dccd8-5b74-462d-8a48-962287120239)

```text
Het agentschap beoordeelt de ontvankelijke subsidieaanvraag van de erkende onroerenderfgoedgemeente en brengt daarover advies uit aan de minister.
```

### flemish-heritage-government-decree-2014 p-e48568e1fc3795054c9f1cbb (cited by lk-055dccd8-5b74-462d-8a48-962287120239)

```text
Uiterlijk op 30 april van het jaar waarin de ontvankelijke subsidieaanvraag is ingediend, beslist de minister over de toekenning van de subsidie.
Het agentschap brengt de erkende onroerenderfgoedgemeente schriftelijk op de hoogte van de beslissing, vermeld in het eerste lid.
```

### flemish-heritage-government-decree-2014 p-d8de9272c119e2af27b3cfbc (context by lk-055dccd8-5b74-462d-8a48-962287120239)

```text
Uiterlijk op 1 november van het jaar waarin de subsidieaanvraag is goedgekeurd, ondertekenen het agentschap en de erkende onroerenderfgoedgemeente waaraan de subsidie is toegekend een samenwerkingsovereenkomst.
De samenwerkingsovereenkomst bevat minstens de volgende elementen:
1° het bedrag van de jaarlijkse subsidie;
2° de looptijd;
3° de rapporteringsverplichtingen met het oog op het jaarlijkse toezicht, vermeld in artikel 10.1.40;
4° de rapporteringsverplichtingen met het oog op de jaarlijkse evaluatie, vermeld in artikel 10.1.41;
5° een afsprakennota met de te bereiken doelstellingen.
```

### flemish-heritage-government-decree-2014 p-9c48b2235859a31d683b88d8 (context by lk-055dccd8-5b74-462d-8a48-962287120239, lk-0f393d6f-36b7-4d03-85be-537160d11ef9)

```text
Het agentschap evalueert driejaarlijks de naleving van de samenwerkingsoverkomst op basis van:
1° een tussentijdse evaluatie;
2° een eindevaluatie.
Het erkend onroerenderfgoeddepot bezorgt de volgende documenten aan het agentschap voor de evaluaties, vermeld in het eerste lid:
1° een tussentijds inhoudelijk rapport;
2° een inhoudelijk eindrapport.
Het agentschap kan voor de evaluatie, vermeld in het eerste lid, alle initiatieven nemen die het nodig acht.
Het agentschap brengt het erkende onroerenderfgoeddepot schriftelijk op de hoogte van de resultaten van de tussentijdse evaluatie, vermeld in het eerste lid, 1°, en van de eindevaluatie, vermeld in het eerste lid, 2°.
Als er bij de tussentijdse evaluatie ernstige tekortkomingen worden vastgesteld, kan de minister op voorstel van het agentschap beslissen om de samenwerkingsovereenkomst vervroegd te beëindigen. Die beslissing heeft dezelfde gevolgen als de beslissing over de intrekking van de erkenning.
```

### flemish-heritage-government-decree-2014 p-292410884955fab14f0c7f0c (cited by lk-055dccd8-5b74-462d-8a48-962287120239)

```text
De minister kan overeenkomstig de bepalingen van dit besluit en binnen de perken van de daarvoor bestemde kredieten op de begroting van de Vlaamse Gemeenschap een subsidie toekennen aan een erkende onroerenderfgoedgemeente in het kader van een samenwerkingsovereenkomst.
```

### flemish-heritage-government-decree-2014 p-8206755bd00c21209306e2af (context by lk-055dccd8-5b74-462d-8a48-962287120239)

```text
De samenwerkingsovereenkomst heeft een looptijd van drie jaar of zes jaar.
De aanvrager dient de subsidieaanvraag schriftelijk in bij het agentschap uiterlijk op 15 januari van het eerste of het vierde jaar van de lokale beleidscyclus. In het eerste geval heeft de samenwerkingsovereenkomst een looptijd van zes jaar. In het tweede geval heeft de samenwerkingsovereenkomst een looptijd van drie jaar. De samenwerkingsovereenkomst vangt aan op 1 januari van het jaar dat volgt op het jaar waarin de subsidieaanvraag is goedgekeurd.
```

### flemish-heritage-government-decree-2014 p-8fb9997e0e0af8f4e4428df2 (context by lk-055dccd8-5b74-462d-8a48-962287120239)

```text
De subsidieaanvraag bevat minstens een actueel onroerenderfgoedbeleidsplan.
Het agentschap stelt een modelformulier ter beschikking op zijn website om een subsidie aan te vragen.
```

### flemish-heritage-government-decree-2014 p-6e303573950ab09ff9096e27 (cited by lk-055dccd8-5b74-462d-8a48-962287120239)

```text
De subsidieaanvraag is ontvankelijk als ze tijdig wordt ingediend en volledig is.
Als het agentschap vaststelt dat de aanvraag niet alle vereiste elementen, vermeld in artikel 10.1.33 eerste lid, bevat, brengt het de aanvrager binnen een termijn van dertig dagen, die ingaat op de dag na de ontvangst van de subsidieaanvraag schriftelijk op de hoogte van de ontbrekende elementen.
Als de aanvrager het dossier niet aanvult binnen een termijn van veertien dagen, die ingaat op de dag na de kennisgeving van het verzoek tot aanvulling, wordt de subsidieaanvraag onontvankelijk verklaard. Het agentschap brengt de aanvrager schriftelijk op de hoogte van de beslissing.
```

### flemish-heritage-government-decree-2014 p-cf34630773a7a366b970c3f7 (context by lk-0a0c8b0e-3b10-476e-b52d-2e79027ae9cd)

```text
De begunstigde van de werkingssubsidie, vermeld in artikel 10.1.44, eerste lid, verbindt zich ertoe om op elk moment, op eigen initiatief, ook buiten de rapporteringsdata en rapporteringsverplichtingen, vermeld in artikel 10.1.54 de Vlaamse overheid te informeren over dreigende afwijkingen ten opzichte van het toekenningsbesluit.
```

### flemish-heritage-government-decree-2014 p-094aa5d3b1d12073fa2f9e18 (cited by lk-0a0c8b0e-3b10-476e-b52d-2e79027ae9cd)

```text
Het agentschap voert het toezicht uit op het gebruik van de werkingssubsidie, vermeld in artikel 10.1.44, en evalueert de subsidie op momenten die zijn vastgelegd in het toekenningsbesluit, vermeld in artikel 10.1.48.
Als het agentschap vaststelt dat de begunstigde de voorwaarden in de toekenningsbeslissing niet naleeft of de werkingssubsidie, vermeld in artikel 10.1.44, aanwendt voor andere doelstellingen dan waarvoor ze is toegekend conform het toekenningsbesluit, zal de subsidie integraal worden ingetrokken, worden nog niet uitbetaalde delen ingehouden en worden reeds uitbetaalde bedragen teruggevorderd.
Als de begunstigde van de werkingssubsidie, vermeld in artikel 10.1.44, eerste lid, geen verantwoording kan geven over een deel van die subsidie, betaalt het agentschap dat deel niet uit en vordert het agentschap de te veel uitbetaalde bedragen terug.
Als het totaal van de aangetoonde kosten in de stavingstukken lager is dan het totaal van de toegekende subsidies, wordt de werkingssubsidie, vermeld in artikel 10.1.44, met toepassing van dit besluit proportioneel verminderd ten opzichte van het totaal van de aangetoonde kosten, en worden te veel uitbetaalde bedragen teruggevorderd.
Het agentschap kan alle maatregelen nemen die het noodzakelijk acht om het toezicht en de evaluatie uit te voeren.
```

### flemish-heritage-government-decree-2014 p-1b1d244964c072d9c121ce92 (context by lk-0a0c8b0e-3b10-476e-b52d-2e79027ae9cd)

```text
De opbouw van reserve met de werkingssubsidie, vermeld in artikel 10.1.44 van dit besluit, gebeurt conform artikel 72 van het besluit Vlaamse Codex Overheidsfinanciën van 17 mei 2019.
```

### flemish-heritage-government-decree-2014 p-0ac0c9d5859e2ebfe4c8210b (context by lk-0a0c8b0e-3b10-476e-b52d-2e79027ae9cd)

```text
De premienemer dient een premiedossier voor de erfgoedpremie via oproep schriftelijk of via het daarvoor voorziene digitale platform in bij het agentschap voor de uiterste indieningsdatum vermeld in de oproep.
Het premiedossier bevat de volgende elementen, als die van toepassing zijn:
1° een volledig ingevuld en ondertekend aanvraagformulier, dat ter beschikking wordt gesteld op de website van het agentschap;
2° een beschrijving van de huidige staat van het goed;
3° een beschrijving van de geplande handelingen;
4° een motivering van de geplande handelingen, in voorkomend geval met duidelijke verwijzing naar de relevante bepalingen van het goedgekeurde beheersplan;
5° een kostenraming met uitsplitsing per post of een gedetailleerde verwijzing naar de door de minister vastgestelde lijst met forfaitaire werken;
6° bij beschermde monumenten die bestemd zijn voor de rooms-katholieke eredienst: het actuele kerkenbeleidsplan van de gemeente in kwestie;
7° in voorkomend geval, een uittreksel van het onderhoudslogboek, vermeld in artikel 11.2.12, § 1, tweede lid;
8° in het geval vermeld in artikel 11.2.12, § 2, de statuten van de stichting of de vereniging, een bewijs dat het beheer van het onroerend goed in kwestie schriftelijk eraan is toegewezen voor een periode van minstens vijf jaar en een overzicht van de onroerende goederen in het beheer van de stichting of de vereniging;
9° alle relevante documenten over de aanstelling van de ontwerper, of de motivatie waarom er geen ontwerper hoeft te worden aangesteld;
10° in voorkomend geval, de bijkomende documenten die zijn opgesomd in de dossiersamenstelling in de oproep;
In de oproep bepaalt de minister de nadere regels voor de inhoud en de uiterste indieningsdatum voor het premiedossier.
```

### flemish-heritage-government-decree-2014 p-3528b61912dac75c02e06467 (cited by lk-0a0c8b0e-3b10-476e-b52d-2e79027ae9cd)

```text
Binnen de perken van de kredieten die daarvoor ingeschreven zijn op de begroting van de Vlaamse Gemeenschap, kan de minister op eigen initiatief een werkingssubsidie toekennen aan een stichting of vereniging met rechtspersoonlijkheid waarvan de structurele werking onder meer tot doel heeft om bij te dragen aan het Vlaamse onroerenderfgoedbeleid.
De volgende rechtspersonen komen ongeacht hun rechtsvorm niet in aanmerking:
1° de Belgische staat, federale instellingen en andere deelstaten dan de Vlaamse overheid;
2° de Vlaamse overheid;
3° een provincie of een autonoom provinciebedrijf;
4° een gemeente;
5° de erkende Vlaamse Erfgoednetwerken die zijn erkend conform het decreet van 23 november 2023 over Vlaamse erfgoednetwerken;
6° de erkende onroerenderfgoedgemeenten, de erkende intergemeentelijke onroerenderfgoeddiensten en de erkende onroerenderfgoeddepots, die zijn erkend conform het Onroerenderfgoeddecreet van 12 juli 2013.
```

### flemish-heritage-government-decree-2014 p-372eff048513144bfb73cd84 (context by lk-0a0c8b0e-3b10-476e-b52d-2e79027ae9cd)

```text
De werkingssubsidie, vermeld in artikel 10.1.44, kan toegekend worden voor een periode van minimaal een jaar en maximaal vijf jaar.
```

### flemish-heritage-government-decree-2014 p-c8860d0190905c1e2f89a303 (context by lk-0b160003-a110-4e16-8016-00000000ccb1)

```text
Een premienemer kan in hetzelfde kalenderjaar voor hetzelfde beschermde goed, een erfgoedlandschap, of een deel ervan dat een opzichzelfstaand geheel vormt in aanmerking komen voor hoogstens één onderzoekspremie binnen elk van de volgende categorieën:
1° ...
2° historisch en historisch-archivalisch, bouwtechnisch, materiaaltechnisch, of stabiliteitstechnisch voorafgaand onderzoek, of archeologisch vooronderzoek;
3° voorafgaand onderzoek naar de kwaliteit van houtige beplanting met erfgoedwaarde en de groeiplaats ervan, met inbegrip van de analyse van de impact van geplande ingrepen;
4° bestemmings- en herbestemmingsonderzoek. Voor gebouwen van de rooms-katholieke eredienst, met uitzondering van de kathedralen, kan alleen een onderzoekspremie toegekend worden als ze in een actueel kerkenbeleidsplan aangewezen zijn voor ander gebruik dan de eredienst in de vorm van neven- of herbestemming;
5° het laten uitvoeren van een energieaudit van een beschermd monument.
De minister kan de nadere regels daarvoor bepalen.
```

### flemish-heritage-government-decree-2014 p-1c5fe1719a41a30b19368126 (cited by lk-0b160003-a110-4e16-8016-00000000ccb1)

```text
De premienemer dient de aanvraag van de onderzoekspremie in bij het agentschap. Het aanvraagdossier bevat minstens al de volgende elementen:
1° een volledig ingevuld en ondertekend aanvraagformulier dat ter beschikking wordt gesteld op de website van het agentschap;
2° een beschrijving van de geplande handelingen;
3° een motivering van de geplande handelingen;
4° een kostenraming;
5° een voorstel van toewijzing van de opdracht, dat rekening houdt met de maatregelen ter bevordering van de kwaliteit, vermeld in afdeling 5;
6° bij gebouwen van de rooms-katholieke eredienst, met uitzondering van de kathedralen: het actuele kerkenbeleidsplan van de gemeente in kwestie.
De minister kan de nadere regels voor de inhoud van het aanvraagdossier bepalen.
```

### flemish-heritage-government-decree-2014 p-ebe6ac59d8d20add35b3bfae (context by lk-0b160003-a110-4e16-8016-00000000ccb1)

```text
...
```

### flemish-heritage-government-decree-2014 p-8ea11c1604ad00e674658a09 (context by lk-0b160003-a110-4e16-8016-00000000e039)

```text
Dubbele subsidiëring is niet toegelaten. Als de begunstigde voor dezelfde activiteiten naast de werkingssubsidie, vermeld in artikel 10.1.44, ook nog andere financieringen van andere overheden ontvangt, met inbegrip van eventuele Europese middelen, kunnen de gezamenlijke overheidsbijdragen niet meer bedragen dan de totale en aangetoonde kosten.
Als blijkt dat de gezamenlijke overheidsbijdragen 100% overschrijden, wordt de subsidie verminderd tot de gezamenlijke overheidsbijdrage gelijk is aan 100% van de totale en aanvaarde kosten. Het agentschap brengt de aanvrager op de hoogte van de beslissing om die vermindering toe te passen.
Voor dezelfde activiteiten, werken of diensten is een cumulatie tussen premies, subsidies en fiscale voordelen op basis van het Onroerenderfgoeddecreet van 12 juli 2013 uitgesloten.
```

### flemish-heritage-government-decree-2014 p-24edd3d08255af35aa6b27c8 (cited by lk-0b160003-a110-4e16-8016-00000000e039)

```text
De werkingssubsidie, vermeld in artikel 10.1.44, wordt uitbetaald op de momenten die zijn vastgelegd in het toekenningsbesluit conform artikel 10.1.48, eerste lid, 8°, en de subsidie wordt beschikbaar gesteld in de vorm van:
1° een of meer voorschotten;
2° een saldo na de uitvoering van het toezicht op het gebruik van de subsidie, vermeld in artikel 10.1.55.
De minister kan in het toekenningsbesluit, vermeld in artikel 10.1.48, specifieke modaliteiten voor de uitbetaling bepalen.
```

### flemish-heritage-government-decree-2014 p-b798339e976fafd3154c55f9 (context by lk-0b160003-a110-4e16-8016-00000000e039)

```text
De begunstigde van de werkingssubsidie, vermeld in artikel 10.1.44, eerste lid, dient bij het opvragen van het subsidiesaldo, vermeld in artikel 10.1.51, de volgende rapporten in bij het agentschap over het gebruik van de subsidie:
1° een inhoudelijk rapport met daarin minstens de volgende elementen:
a) een overzicht van de gesubsidieerde activiteiten;
b) een verantwoording die aantoont dat de doelstellingen en de indicatoren die zijn opgenomen in het toekenningsbesluit, vermeld in 10.1.48, zijn behaald, met een duidelijke toelichting bij de doelstellingen en indicatoren die niet zijn behaald;
2° een financieel rapport met daarin minstens de volgende elementen:
a) een gedetailleerde financiële afrekening;
b) een staat van de werkelijke inkomsten die betrekking hebben op de gesubsidieerde activiteiten;
c) als de begunstigde voor dezelfde gesubsidieerde activiteiten ook subsidies van andere overheden ontvangt, worden die in dit rapport opgenomen;
d) bijkomende stavingstukkenstukken als het agentschap die opvraagt.
De minister kan in het toekenningsbesluit, vermeld in artikel 10.1.48, specifieke modaliteiten voor de rapportering, het toezicht en de evaluatie van de subsidie bepalen. De minister kan ook tussentijdse rapportering opvragen. De nadere modaliteiten voor tussentijdse rapportering worden bepaald in het toekenningsbesluit, vermeld in artikel 10.1.48.
```

### flemish-heritage-government-decree-2014 p-d1c40e98803deaf7add4df47 (context by lk-0f393d6f-36b7-4d03-85be-537160d11ef9)

```text
De subsidie wordt gedurende de looptijd van de samenwerkingsovereenkomst jaarlijks beschikbaar gesteld in de vorm van een voorschot en een saldo:
1° een voorschot van 80 % van het jaarlijkse subsidiebedrag wordt uitbetaald uiterlijk op 1 april van het lopende werkingsjaar;
2° een saldo van het jaarlijkse subsidiebedrag wordt uitbetaald na de uitvoering van het jaarlijks toezicht op de aanwending van de subsidie, vermeld in artikel 10.1.26, op basis van verantwoorde kosten.
```

### flemish-heritage-government-decree-2014 p-75b805081738a7dd016d9f15 (cited by lk-0f393d6f-36b7-4d03-85be-537160d11ef9)

```text
Het agentschap oefent het jaarlijkse toezicht uit op de aanwending van de subsidie en kan hiervoor alle initiatieven nemen die het nodig acht.
Met het oog op het toezicht, vermeld in het eerste lid, dient het erkende onroerenderfgoeddepot een financiële rapportering in bij het agentschap uiterlijk op 30 april.
Met het oog op het toezicht, vermeld in het eerste lid, kan de minister nader bepalen welke kosten al dan niet in aanmerking komen voor subsidiëring.
Het agentschap brengt het erkende onroerenderfgoeddepot schriftelijk op de hoogte van de resultaten van het jaarlijkse toezicht.
Als er bij het jaarlijkse toezicht ernstige tekortkomingen worden vastgesteld, wordt het saldo niet of slechts gedeeltelijk uitbetaald.
```

### flemish-heritage-government-decree-2014 p-92786868a0052424e84000c9 (context by lk-0f393d6f-36b7-4d03-85be-537160d11ef9)

```text
Het agentschap beoordeelt de ontvankelijke subsidieaanvraag van de erkende intergemeentelijke onroerenderfgoeddienst en brengt daarover advies uit aan de minister.
```

### flemish-heritage-government-decree-2014 p-85d41d0c735a9dffb9b88126 (cited by lk-0f393d6f-36b7-4d03-85be-537160d11ef9)

```text
De minister kan overeenkomstig de bepalingen van dit besluit en binnen de perken van de daarvoor bestemde kredieten op de begroting van de Vlaamse Gemeenschap een subsidie toekennen aan een erkend onroerenderfgoeddepot in het kader van een samenwerkingsovereenkomst.
```

### flemish-heritage-government-decree-2014 p-9a35cbd4771ae8af9758125d (context by lk-0f393d6f-36b7-4d03-85be-537160d11ef9)

```text
De samenwerkingsovereenkomst heeft een looptijd van zes jaar.
De samenwerkingsovereenkomst vangt aan op 1 januari van het jaar dat volgt op het jaar waarin de subsidieaanvraag is goedgekeurd.
```

### flemish-heritage-government-decree-2014 p-f08b50d4fb362637d64f88e5 (context by lk-0f393d6f-36b7-4d03-85be-537160d11ef9)

```text
Het agentschap voert driejaarlijks een evaluatie uit op de naleving van de samenwerkingsoverkomst
1° een tussentijdse evaluatie, tenzij de samenwerkingsovereenkomst een looptijd van drie jaar heeft;
2° een eindevaluatie.
De erkende intergemeentelijke onroerenderfgoeddienst bezorgt de volgende documenten aan het agentschap voor de evaluaties vermeld in het eerste lid:
1° een tussentijds inhoudelijk rapport;
2° een inhoudelijk eindrapport.
Het agentschap kan voor de evaluatie, vermeld in het eerste lid, alle initiatieven nemen die het nodig acht.
Het agentschap brengt de erkende intergemeentelijke onroerenderfgoeddienst schriftelijk op de hoogte van de resultaten van de, in voorkomend geval, tussentijdse evaluatie, vermeld in het eerste lid, 1°, en van de eindevaluatie, vermeld in het eerste lid, 2°.
Als er bij de tussentijdse evaluatie ernstige tekortkomingen worden vastgesteld, kan de minister op voorstel van het agentschap beslissen om de samenwerkingsovereenkomst vervroegd te beëindigen. Die beslissing heeft dezelfde gevolgen als de beslissing over de intrekking van de erkenning.
```

### flemish-heritage-government-decree-2014 p-20eeee870f79c3af01914d7e (cited by lk-0f393d6f-36b7-4d03-85be-537160d11ef9)

```text
Om gesubsidieerd te worden in het kader van een samenwerkingsovereenkomst moet een onroerenderfgoeddepot voldoen aan de volgende voorwaarden:
1° het depot is erkend overeenkomstig artikel 3.4.7;
2° het depot vervult een receptieve functie van gemeentegrensoverschrijdend belang;
3° het depot voldoet aan minstens een van de volgende voorwaarden:
a) het depot beschikt over een calamiteitennetwerk;
b) het depot heeft een interdisciplinaire werking;
c) het depot heeft een specifieke thematische werking.
Als de erkenning van een onroerenderfgoeddepot gedurende de looptijd van de samenwerkingsovereenkomst is ingetrokken overeenkomstig artikel 3.4.15 of 3.4.16, heeft het geen recht op een subsidie voor het jaar waarin de erkenning wordt ingetrokken en is het gehouden tot de onmiddellijke terugbetaling van de reeds uitbetaalde subsidie van het lopende jaar, overeenkomstig artikel 13, eerste lid, 1° , van de wet van 16 mei 2003 tot vaststelling van de algemene bepalingen die gelden voor de begrotingen, de controle op de subsidies en voor de boekhouding van de gemeenschappen en de gewesten, alsook voor de organisatie van de controle door het Rekenhof.
Als gedurende de looptijd van de samenwerkingsovereenkomst de receptieve functie van gemeentegrensoverschrijdend belang, vermeld in het eerste lid, 2°, vervalt door een fusie van de gemeente waar het erkende onroerenderfgoeddepot zich bevindt met een of meer gemeenten waarvoor het erkende onroerenderfgoeddepot een receptieve functie vervult, blijft de lopende samenwerkingsovereenkomst ongewijzigd gelden.
```

### flemish-heritage-government-decree-2014 p-b8fa338279a7a83515644b12 (cited by lk-1bdb5fef-51dd-4210-ba18-4e7bd280e494)

```text
§1. Binnen de perken van de kredieten die daarvoor bestemd op de begroting van de Vlaamse Gemeenschap kan de minister op zijn initiatief een projectsubsidie toekennen aan projecten met een uitzonderlijk, onvoorzien of urgent karakter die passen binnen de beleidsdoelstellingen, vermeld in de beleidsnota Onroerend Erfgoed.
```

### flemish-heritage-government-decree-2014 p-e400b4feb485097dc06fd806 (cited by lk-1bdb5fef-51dd-4210-ba18-4e7bd280e494)

```text
§2. Alleen kosten die direct en uitsluitend verbonden zijn aan de projecten vermeld in paragraaf 1, komen in aanmerking voor subsidiëring.
De projectsubsidie bedraagt minimaal 60% en maximaal 100% van de totale aanvaardbare projectkosten.
De projectsubsidie kan alleen toegekend worden voor het deel van de projectkosten dat niet gefinancierd wordt of zal worden door een andere Vlaamse overheidsinstantie dan het agentschap of door een andere nationale of internationale publiekrechtelijke rechtspersoon. De projectsubsidie wordt in voorkomend geval verminderd tot de gezamenlijke overheidsbijdrage gelijk is aan 100% van de totale en aangetoonde projectkosten.
De projectsubsidie wordt gebruikt voor het doel waarvoor ze is toegekend. Eventuele ontvangsten die voortvloeien uit het gesubsidieerde project, worden integraal gebruikt om het project uit te voeren.
```

### flemish-heritage-government-decree-2014 p-00f9810c74fc1742a3ef2d40 (context by lk-1bdb5fef-51dd-4210-ba18-4e7bd280e494)

```text
§3. De begunstigde van de projectsubsidie bezorgt voorafgaand aan de toekenning schriftelijk aan het agentschap een inhoudelijke beschrijving van het project, de omschrijving van de probleemstelling, vraagstelling, nood of opportuniteit die aanleiding geeft tot het project, een plan van aanpak en een financieel plan.
```

### flemish-heritage-government-decree-2014 p-be734c063d02f2506550a9ae (context by lk-1bdb5fef-51dd-4210-ba18-4e7bd280e494)

```text
...
```

### flemish-heritage-government-decree-2014 p-1ab3c055b908df02664e0955 (cited by lk-1bdb5fef-51dd-4210-ba18-4e7bd280e494)

```text
§4. Het ministerieel besluit tot toekenning van de projectsubsidie bevat al de volgende elementen:
1° de doelstellingen en doelgroep van de projectsubsidie;
2° het subsidiepercentage dat minstens 60% en maximaal 100% bedraagt;
3° het maximumbedrag van de projectsubsidie;
4° de subsidiabele en niet-subsidiabele projectkosten;
5° de maximale duurtijd en de uiterste startdatum van het project, en de eventuele modaliteiten voor verlenging;
6° de eventuele nadere regels voor de uitvoering en de rapportage over de voortgang van het project;
7° de termijn waarin de begunstigde een inhoudelijk eindrapport en een financieel eindrapport als vermeld in paragraaf 6 moet bezorgen aan het agentschap en de eventuele specifieke modaliteiten over het toezicht op de aanwending van de subsidie en de uitbetaling van de subsidie.
```

### flemish-heritage-government-decree-2014 p-9a60d94269add89c9e541fa6 (context by lk-1bdb5fef-51dd-4210-ba18-4e7bd280e494)

```text
§5. Voor de projectsubsidie vermeld in dit artikel is alleen voorafgaand aan de toekenning via ministerieel besluit het advies van Inspectie van Financiën vereist als het bedrag van de toegekende subsidie hoger is dan 500.000 euro.
```

