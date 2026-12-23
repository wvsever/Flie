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
  "seconds": 13.5,
  "detail": "run by the remote factory executor at ce29bdb9cd11a2a745613fac34d7a5d2a1d1378c"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 3.6,
  "detail": "run by the remote factory executor at ce29bdb9cd11a2a745613fac34d7a5d2a1d1378c"
 }
]
```

## lk-0b160003-a110-4e16-8016-00000000ccb1

- inputSha256: `f351c83bb01cf59e18401272c0579bc4f857755f37aab91d28d5999235ec997b`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-c8860d0190905c1e2f89a303 (context), flemish-heritage-government-decree-2014/p-1c5fe1719a41a30b19368126 (cited), flemish-heritage-government-decree-2014/p-ebe6ac59d8d20add35b3bfae (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0b160003-a110-4e16-8016-00000000ccb1","kind":"obligation","title":"Heritage research premium (Government decree Article 11.3.8): minimum content of the application file","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-1c5fe1719a41a30b19368126","versionId":"1497987","versionStart":"2025-01-01","quote":"De premienemer dient de aanvraag van de onderzoekspremie in bij het agentschap. Het aanvraagdossier bevat minstens al de volgende elementen:"},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-1c5fe1719a41a30b19368126","versionId":"1497987","versionStart":"2025-01-01","quote":"1° een volledig ingevuld en ondertekend aanvraagformulier dat ter beschikking wordt gesteld op de website van het agentschap;"},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-1c5fe1719a41a30b19368126","versionId":"1497987","versionStart":"2025-01-01","quote":"2° een beschrijving van de geplande handelingen;"},{"id":"e4","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-1c5fe1719a41a30b19368126","versionId":"1497987","versionStart":"2025-01-01","quote":"3° een motivering van de geplande handelingen;"},{"id":"e5","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-1c5fe1719a41a30b19368126","versionId":"1497987","versionStart":"2025-01-01","quote":"4° een kostenraming;"},{"id":"e6","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-1c5fe1719a41a30b19368126","versionId":"1497987","versionStart":"2025-01-01","quote":"5° een voorstel van toewijzing van de opdracht, dat rekening houdt met de maatregelen ter bevordering van de kwaliteit, vermeld in afdeling 5;"},{"id":"e7","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-1c5fe1719a41a30b19368126","versionId":"1497987","versionStart":"2025-01-01","quote":"6° bij gebouwen van de rooms-katholieke eredienst, met uitzondering van de kathedralen: het actuele kerkenbeleidsplan van de gemeente in kwestie."},{"id":"e8","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-1c5fe1719a41a30b19368126","versionId":"1497987","versionStart":"2025-01-01","quote":"De minister kan de nadere regels voor de inhoud van het aanvraagdossier bepalen."}],"actor":{"text":"Research premium applicant (premienemer)","evidenceIds":["e1"]},"action":{"text":"Submits the application to the agency with a file that contains at least: 1° the completed and signed application form from the agency website; 2° a description of the planned acts; 3° a justification of the planned acts; 4° a cost estimate; 5° a proposal for awarding the assignment that takes account of the quality measures of section 5.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"conditions":[{"text":"For buildings of Roman Catholic worship other than cathedrals, the file also contains 6° the current church policy plan of the municipality concerned.","evidenceIds":["e7"]},{"text":"The minister may set further rules on the content of the file; where such rules exist, the file must also meet them.","evidenceIds":["e8"]}],"limitations":["Draft reading of archived Article 11.3.8. (Codex version 1497987; publisher start 2025-01-01T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required.","The list is a minimum (\"minstens\"). No ministerial decree with further rules on the file is archived, so further required elements are UNKNOWN.","LR5 improvement 2026-12-23: elements 4° and 5° added as required, 6° as conditional, and the power of the minister recorded, after review claude-20261223-rv2d, package lp-28bb47730e0eca583acd6d39."]}
```

## lk-0b160003-a110-4e16-8016-00000000d5ad

- inputSha256: `5c1d2e808512852164b71983302e32b0297ec2ee9a07ea5cb35db67bfa09846a`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-7e02fb5b4a1c6816165d255c (context), flemish-heritage-government-decree-2014/p-f711f36dd8a991feffb13f01 (cited), flemish-heritage-government-decree-2014/p-6494cb0507b74b5a1c9b1320 (context), flemish-heritage-government-decree-2014/p-41a1f0bd522afebc50b1dc80 (context), flemish-heritage-government-decree-2014/p-9eab03632a41c60c0d8d7f41 (cited), flemish-heritage-government-decree-2014/p-5e6a61260ee2c3beed4d76ce (context), flemish-heritage-subsidy-amendment-2026-04-03/p-576f7b8ec00a882e8d499a04 (context), flemish-heritage-subsidy-amendment-2026-04-03/p-7dd6385670316275e32659bc (cited), flemish-heritage-subsidy-amendment-2026-04-03/p-c21912fa6039338795468ed4 (context), flemish-heritage-subsidy-amendment-2026-04-03/p-d371d3dc3db90efbb37f2f9c (cited), flemish-heritage-subsidy-amendment-2026-04-03/p-5227b720824589aaaee1f0bc (context), flemish-heritage-subsidy-amendment-2026-04-03/p-259e6fad83d32a0dd0b69d22 (context), flemish-heritage-subsidy-amendment-2026-04-03/p-996f5890128302222f49aea6 (cited), flemish-heritage-subsidy-amendment-2026-04-03/p-418cf816393d93ea2e779dd6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0b160003-a110-4e16-8016-00000000d5ad","kind":"exception","title":"Heritage project subsidy after a call (Government decree Article 10.3.1): the Belgian State, federal institutions, federated entities and Flemish public authorities are excluded","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-f711f36dd8a991feffb13f01","versionId":"1542441","versionStart":"2026-04-15","quote":"De minister kan overeenkomstig de bepalingen van dit besluit en binnen de perken van de daarvoor bestemde kredieten op de begroting van de Vlaamse Gemeenschap een projectsubsidie na een oproep toekennen."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-f711f36dd8a991feffb13f01","versionId":"1542441","versionStart":"2026-04-15","quote":"De Belgische staat, federale instellingen, deelstaten en de Vlaamse Overheid, met uitzondering van de onderwijsinstellingen, komen niet aanmerking voor een projectsubsidie."},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-9eab03632a41c60c0d8d7f41","versionId":"1497978","versionStart":"2025-01-01","quote":"27° /1 Vlaamse overheid: de Vlaamse overheid vermeld in artikel I.3, 1°, van het Bestuursdecreet van 7 december 2018;"},{"id":"e4","sourceId":"flemish-heritage-subsidy-amendment-2026-04-03","passageId":"p-7dd6385670316275e32659bc","quote":"Op projectoproepen voor een projectsubsidie als vermeld in artikel 10.3.6 van het Onroerenderfgoedbesluit van 16 mei 2014, die gelanceerd zijn vóór de datum van inwerkingtreding van dit besluit, zijn de regels die golden voorafgaand aan die datum van toepassing."},{"id":"e5","sourceId":"flemish-heritage-subsidy-amendment-2026-04-03","passageId":"p-d371d3dc3db90efbb37f2f9c","quote":"Dit besluit treedt in werking op 15 april 2026."},{"id":"e6","sourceId":"flemish-heritage-subsidy-amendment-2026-04-03","passageId":"p-996f5890128302222f49aea6","quote":"2° in het tweede lid worden de woorden \"en deelstaten\" vervangen door de zinsnede \", deelstaten en de Vlaamse Overheid\"."}],"actor":{"text":"The Belgian State, federal institutions, federated entities and the Flemish public authorities (Vlaamse overheid, as defined in Article 2, 27°/1)","evidenceIds":["e2","e3"]},"action":{"text":"Are not eligible for a project subsidy.","evidenceIds":["e2"]},"conditions":[{"text":"The subsidy is the project subsidy after a call, which the minister may grant within the budget credits.","evidenceIds":["e1"]},{"text":"The project call was launched on or after 15 April 2026.","evidenceIds":["e4","e5"]}],"exceptions":[{"text":"Educational institutions (onderwijsinstellingen) are not excluded.","evidenceIds":["e2"]},{"text":"Calls launched before 15 April 2026 stay under the rules that applied before that date. The express exclusion of the Flemish public authorities was added on that date and does not come from the earlier text.","evidenceIds":["e4","e5","e6"]}],"limitations":["Draft reading of archived Article 10.3.1. (Codex version 1542441; publisher start 2026-04-15T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required.","The version of Article 10.3.1 before 15 April 2026 is not archived. Article 2, 2°, of the decree of 3 April 2026 shows only that its second paragraph then read \"en deelstaten\" without naming the Flemish public authorities; whether they were excluded in another way for older calls is UNKNOWN.","Article I.3 of the Bestuursdecreet of 7 December 2018 is not read, so which bodies belong to the Flemish public authorities is UNKNOWN here.","That the minister may grant the subsidy is a discretion, not an entitlement; it is recorded here only as context for the exclusion.","LR5 improvement 2026-12-23: \"Flemish Government\" corrected to the Flemish public authorities, the transitional rule of Article 30 added, and the excluded bodies made the only actor, after review claude-20261223-rv2d, package lp-28bb47730e0eca583acd6d39."]}
```

## lk-ba52a2e8-9673-4380-bd36-1b38c7ea20e4

- inputSha256: `e1d9676ffe5a7909d754d0993199602c372928fd0534538f584c048ca7c3b794`
- dependencyDigests: `{}`
- passages: flemish-heritage-decree-2013/p-f41e4ae7704834e9f958d4db (context), flemish-heritage-decree-2013/p-999e24ab6265775d3dc191cd (cited), flemish-heritage-decree-2013/p-dc1210efccb8aeeacebd08c8 (context), flemish-heritage-government-decree-2014/p-0d68e0e2db77fe9ba2e41293 (context), flemish-heritage-government-decree-2014/p-8e33d7f64b9de0cd057f9a03 (cited), flemish-heritage-government-decree-2014/p-33f5711c42b4b1332dc0958f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ba52a2e8-9673-4380-bd36-1b38c7ea20e4","kind":"deadline","title":"Archaeological artefact or ensemble: intended removal from Flemish Region","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-decree-2013","passageId":"p-999e24ab6265775d3dc191cd","versionId":"1298299","versionStart":"2017-01-01","quote":"De zakelijkrechthouder of de gebruiker van een archeologisch artefact of van een archeologisch ensemble, dat afkomstig is uit het Vlaamse Gewest, meldt minstens dertig dagen voorafgaand aan het buiten het Vlaamse Gewest brengen ervan zijn voornemen daartoe aan het agentschap."},{"id":"e2","sourceId":"flemish-heritage-decree-2013","passageId":"p-999e24ab6265775d3dc191cd","versionId":"1298299","versionStart":"2017-01-01","quote":"als het buiten het Vlaamse Gewest brengen maximaal vijf jaar duurt en gebeurt wegens educatieve, wetenschappelijke of conservatiedoeleinden en als daarvoor een schriftelijke overeenkomst wordt gesloten."},{"id":"e3","sourceId":"flemish-heritage-decree-2013","passageId":"p-999e24ab6265775d3dc191cd","versionId":"1298299","versionStart":"2017-01-01","quote":"De schriftelijke overeenkomst kan meermaals voor een periode van maximaal vijf jaar worden hernieuwd. Bij hernieuwing van de overeenkomst is evenmin een melding nodig."},{"id":"e4","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-8e33d7f64b9de0cd057f9a03","versionId":"1278802","versionStart":"2016-04-01","quote":"Met behoud van de toepassing van de verplichtingen, vermeld in artikel 5.1.1 en 5.2.1 van het Onroerenderfgoeddecreet van 12 juli 2013, is de zakelijkrechthouder of de gebruiker van een archeologisch artefact of een archeologisch ensemble dat tot stand is gekomen voor 1 januari 2016, vrijgesteld van de verplichtingen, vermeld in artikel 5.2.2 en 5.2.3 van het voormelde decreet."},{"id":"e5","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-8e33d7f64b9de0cd057f9a03","versionId":"1278802","versionStart":"2016-04-01","quote":"In afwijking van het eerste lid moeten erkende onroerenderfgoeddepots waaraan het beheer van archeologische artefacten en archeologische ensembles is toevertrouwd, ook voor archeologische artefacten en archeologische ensembles die tot stand zijn gekomen voor 1 januari 2016, maar in het depot opgenomen werden na deze datum, de nodige meldingen doen overeenkomstig artikel 5.2.2 en 5.2.3 van dit besluit."}],"actor":{"text":"Rights holder or user of a Flemish-origin archaeological artefact or ensemble","evidenceIds":["e1","e2","e3"]},"action":{"text":"Notify the agency before taking the artefact or ensemble outside the Flemish Region.","evidenceIds":["e1","e2","e3"]},"exceptions":[{"text":"Temporary removal for educational, scientific or conservation purposes of at most five years under written agreement; repeat renewals of at most five years exempt from notice.","evidenceIds":["e1","e2","e3"]},{"text":"The rights holder or user of an artefact or ensemble that came into being before 1 January 2016 is exempt from this notification (Government decree Article 5.2.4, first paragraph). The duties of Articles 5.1.1 and 5.2.1 of the decree continue to apply to it.","evidenceIds":["e4"]},{"text":"That exemption does not cover recognised immovable heritage depots entrusted with the management: they must also make the necessary notifications for artefacts and ensembles that came into being before 1 January 2016 but were taken into the depot after that date.","evidenceIds":["e5"]}],"timing":[{"text":"At least thirty days before removal.","evidenceIds":["e1","e2","e3"]}],"limitations":["Unreviewed research from archived Art. 5.2.3; version 1298299 (2017-01-01T00:00:00 to ?); batch P1-015 package rq-b805ead88cd2b27fb6742c4abec1cea5. Verify the complete article, exceptions, applicable date, authentic publication, amendments, transitional measures and referenced provisions before use.","The recorded publisher version is not a verified effective period. Empty claim arrays are not proof of absence. No executable rule or entitlement determination.","Article 5.2.4 of the Government decree is read in Codex version 1278802 (publisher start 1 April 2016). It does not explain when an artefact or ensemble \"came into being\" (tot stand is gekomen), for example the making of the object or its recovery; for a single artefact this is UNKNOWN.","LR5 improvement 2026-12-23: exemption for items from before 1 January 2016 and its depot exception added to the Article 5.2.3 duty after review claude-20261223-rv2d, package lp-28bb47730e0eca583acd6d39."]}
```

## lk-bc275fe3-93fd-4853-ada6-d93d8f7a382e

- inputSha256: `455ba0125a6993cc4909413fce7cc97bff97af84a7467127cb4de1d5bda8ae68`
- dependencyDigests: `{}`
- passages: flemish-heritage-decree-2013/p-599a55e7444aeb15099e0677 (context), flemish-heritage-decree-2013/p-f41e4ae7704834e9f958d4db (cited), flemish-heritage-decree-2013/p-999e24ab6265775d3dc191cd (context), flemish-heritage-government-decree-2014/p-0d68e0e2db77fe9ba2e41293 (context), flemish-heritage-government-decree-2014/p-8e33d7f64b9de0cd057f9a03 (cited), flemish-heritage-government-decree-2014/p-33f5711c42b4b1332dc0958f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-bc275fe3-93fd-4853-ada6-d93d8f7a382e","kind":"deadline","title":"Archaeological artefact or ensemble: change of storage or rights holder","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-decree-2013","passageId":"p-f41e4ae7704834e9f958d4db","versionId":"1298297","versionStart":"2017-01-01","quote":"De zakelijkrechthouder of de gebruiker van een archeologisch artefact of van een archeologisch ensemble, dat afkomstig is uit het Vlaamse Gewest, meldt binnen dertig dagen elke wijziging van bewaarplaats of zakelijkrechthouder aan het agentschap."},{"id":"e2","sourceId":"flemish-heritage-decree-2013","passageId":"p-f41e4ae7704834e9f958d4db","versionId":"1298297","versionStart":"2017-01-01","quote":"als de wijziging van bewaarplaats maximaal vijf jaar duurt en gebeurt wegens educatieve, wetenschappelijke of conservatiedoeleinden en als daarvoor een schriftelijke overeenkomst wordt gesloten."},{"id":"e3","sourceId":"flemish-heritage-decree-2013","passageId":"p-f41e4ae7704834e9f958d4db","versionId":"1298297","versionStart":"2017-01-01","quote":"De schriftelijke overeenkomst kan meermaals voor een periode van maximaal vijf jaar worden hernieuwd. Bij hernieuwing van de overeenkomst is evenmin een melding nodig."},{"id":"e4","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-8e33d7f64b9de0cd057f9a03","versionId":"1278802","versionStart":"2016-04-01","quote":"Met behoud van de toepassing van de verplichtingen, vermeld in artikel 5.1.1 en 5.2.1 van het Onroerenderfgoeddecreet van 12 juli 2013, is de zakelijkrechthouder of de gebruiker van een archeologisch artefact of een archeologisch ensemble dat tot stand is gekomen voor 1 januari 2016, vrijgesteld van de verplichtingen, vermeld in artikel 5.2.2 en 5.2.3 van het voormelde decreet."},{"id":"e5","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-8e33d7f64b9de0cd057f9a03","versionId":"1278802","versionStart":"2016-04-01","quote":"In afwijking van het eerste lid moeten erkende onroerenderfgoeddepots waaraan het beheer van archeologische artefacten en archeologische ensembles is toevertrouwd, ook voor archeologische artefacten en archeologische ensembles die tot stand zijn gekomen voor 1 januari 2016, maar in het depot opgenomen werden na deze datum, de nodige meldingen doen overeenkomstig artikel 5.2.2 en 5.2.3 van dit besluit."}],"actor":{"text":"Rights holder or user of a Flemish-origin archaeological artefact or ensemble","evidenceIds":["e1","e2","e3"]},"action":{"text":"Notify the agency of each change in storage location or rights holder.","evidenceIds":["e1","e2","e3"]},"exceptions":[{"text":"Storage-location change (not rights-holder change) lasting at most five years for educational, scientific or conservation purposes under written agreement is exempt; agreement renewable in periods of at most five years without notice.","evidenceIds":["e1","e2","e3"]},{"text":"The rights holder or user of an artefact or ensemble that came into being before 1 January 2016 is exempt from this notification (Government decree Article 5.2.4, first paragraph). The duties of Articles 5.1.1 and 5.2.1 of the decree continue to apply to it.","evidenceIds":["e4"]},{"text":"That exemption does not cover recognised immovable heritage depots entrusted with the management: they must also make the necessary notifications for artefacts and ensembles that came into being before 1 January 2016 but were taken into the depot after that date.","evidenceIds":["e5"]}],"timing":[{"text":"Within thirty days.","evidenceIds":["e1","e2","e3"]}],"limitations":["Unreviewed research from archived Art. 5.2.2; version 1298297 (2017-01-01T00:00:00 to ?); batch P1-015 package rq-b805ead88cd2b27fb6742c4abec1cea5. Verify the complete article, exceptions, applicable date, authentic publication, amendments, transitional measures and referenced provisions before use.","The recorded publisher version is not a verified effective period. Empty claim arrays are not proof of absence. No executable rule or entitlement determination.","Article 5.2.4 of the Government decree is read in Codex version 1278802 (publisher start 1 April 2016). It does not explain when an artefact or ensemble \"came into being\" (tot stand is gekomen), for example the making of the object or its recovery; for a single artefact this is UNKNOWN.","LR5 improvement 2026-12-23: exemption for items from before 1 January 2016 and its depot exception added to the Article 5.2.2 duty after review claude-20261223-rv2d, package lp-28bb47730e0eca583acd6d39."]}
```

## lk-c6f284f3-f5f6-4d47-bd83-be86e8ea91fb

- inputSha256: `e6f00b5b8eadcfade979db55d1541e03293742dd11116fd58fef257421128b3a`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-74b10038dce24cfd9db04557 (context), flemish-heritage-government-decree-2014/p-798bdbf3d81c48168e9818bb (cited), flemish-heritage-government-decree-2014/p-703e5af54f6932e46926809c (context), flemish-heritage-local-policy-amendment-2022-09-02/p-31655195145a0f4e0b2e61b2 (context), flemish-heritage-local-policy-amendment-2022-09-02/p-3cf81165dfd58070517cc72a (cited), flemish-heritage-local-policy-amendment-2022-09-02/p-ef22941f26e87e0ccd86ac9a (context), flemish-heritage-local-policy-amendment-2022-09-02/p-f0e19be061680559dd408790 (context), flemish-heritage-local-policy-amendment-2022-09-02/p-b44c23cdf510e2307dde0886 (cited), flemish-heritage-local-policy-amendment-2022-09-02/p-f8829b57b2e8fdae18d88b65 (context), flemish-heritage-local-policy-amendment-2022-09-02/p-4307bba4e6b3180e441d2cee (cited), flemish-heritage-local-policy-amendment-2022-09-02/p-d4e0a5aac38050c91ea89027 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c6f284f3-f5f6-4d47-bd83-be86e8ea91fb","kind":"deadline","title":"Intermunicipal heritage cooperation signature","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-798bdbf3d81c48168e9818bb","versionId":"1455984","versionStart":"2026-01-01","quote":"Uiterlijk op 1 november van het jaar waarin de subsidieaanvraag is goedgekeurd, ondertekenen het agentschap en de erkende intergemeentelijke onroerenderfgoeddienst waaraan de subsidie is toegekend een samenwerkingsovereenkomst."},{"id":"e2","sourceId":"flemish-heritage-local-policy-amendment-2022-09-02","passageId":"p-3cf81165dfd58070517cc72a","quote":"Tot 1 januari 2027 zijn op erkende intergemeentelijke onroerenderfgoeddiensten die zijn erkend vóór 1 januari 2026 of een lopende samenwerkingsovereenkomst hebben afgesloten vóór 1 januari 2026, de bepalingen met betrekking tot de erkenning en subsidiëring van intergemeentelijke onroerenderfgoeddiensten van toepassing zoals die golden op het moment van de erkenning of het afsluiten van de samenwerkingsovereenkomst."},{"id":"e3","sourceId":"flemish-heritage-local-policy-amendment-2022-09-02","passageId":"p-b44c23cdf510e2307dde0886","quote":"in het eerste lid wordt de datum \"15 oktober\" vervangen door de datum \"1 november\""},{"id":"e4","sourceId":"flemish-heritage-local-policy-amendment-2022-09-02","passageId":"p-4307bba4e6b3180e441d2cee","quote":"artikel 11 tot en met 18 en artikel 46 tot en met 54 die in werking treden op 1 januari 2026;"}],"actor":{"text":"The heritage agency and the recognised intermunicipal heritage service to which the subsidy has been granted","evidenceIds":["e1"]},"action":{"text":"Sign a cooperation agreement.","evidenceIds":["e1"]},"conditions":[{"text":"The subsidy application of the service was approved and the subsidy was granted to it.","evidenceIds":["e1"]}],"exceptions":[{"text":"Transitional rule (Article 92 of the Flemish Government decree of 2 September 2022): until 1 January 2027, a recognised intermunicipal heritage service that was recognised before 1 January 2026, or that concluded a still running cooperation agreement before 1 January 2026, stays under the recognition and subsidy provisions that applied when it was recognised or when the agreement was concluded. The date that 1 November replaced in this article was 15 October.","evidenceIds":["e2","e3"]}],"timing":[{"text":"By 1 November at the latest of the year in which the subsidy application was approved. This date applies from 1 January 2026.","evidenceIds":["e1","e3","e4"]}],"limitations":["Draft reading of archived Article 10.1.9. (Codex version 1455984; publisher start 2026-01-01T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required.","The earlier version of the recognition and subsidy provisions is not archived here, so its content is UNKNOWN beyond the replaced date of 15 October. Whether 15 October already applied to a service whose recognition or agreement dates from before the amendment of 14 December 2018 is not established.","Article 92 does not say which moment counts for a service recognised before 2026 that concluded a new agreement in 2026; this is unresolved. The minimum contents of the agreement (Article 10.1.9, second paragraph) are not stated in this record.","Negative scenario: a service recognised before 1 January 2026 cannot rely on 1 November as the signature date during the transitional period on the basis of this record.","LR5 improvement 2026-12-23: transitional rule, replaced date, start of the new date and the granted subsidy as a condition added (review claude-20261223-rv2b, package lp-3def5074889707b34fdc1415)."]}
```

## lk-c7a8b27b-5dcd-42e5-b10d-285c86ed75db

- inputSha256: `82e618055ad8152a463d9f08b4c8b01518b9f85b75958413f2e9d76d57cdb744`
- dependencyDigests: `{"lk-439c97e0-9b51-4f52-b673-c04092ea8e1b": "601c401e888ff2a52e9f055341110d7c76087760e1971a9e41d0a6bc41621648"}`
- passages: flemish-heritage-government-decree-2014/p-4bfb23d3c2d746b86d67265e (context), flemish-heritage-government-decree-2014/p-0ac0c9d5859e2ebfe4c8210b (cited), flemish-heritage-government-decree-2014/p-3528b61912dac75c02e06467 (context), flemish-heritage-government-decree-2014/p-d9c2c16004c48336cd251d0d (context), flemish-heritage-government-decree-2014/p-3641d4eee29f1692eb6fa4f5 (cited), flemish-heritage-government-decree-2014/p-f31a7d404c83790e195858ed (context), flemish-heritage-government-decree-2014/p-f4a8fd9f820797d657e666aa (context), flemish-heritage-government-decree-2014/p-1215e3a1308454601fa32964 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-c7a8b27b-5dcd-42e5-b10d-285c86ed75db","kind":"deadline","title":"Heritage premium call dossier deadline","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-0ac0c9d5859e2ebfe4c8210b","versionId":"1553518","versionStart":"2026-12-03","quote":"De premienemer dient een premiedossier voor de erfgoedpremie via oproep schriftelijk of via het daarvoor voorziene digitale platform in bij het agentschap voor de uiterste indieningsdatum vermeld in de oproep."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-3641d4eee29f1692eb6fa4f5","versionId":"1456018","versionStart":"2022-09-15","quote":"Projecten worden geselecteerd via een preselectieronde met een jury waarna de geselecteerden een premiedossier kunnen indienen."},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-1215e3a1308454601fa32964","versionId":"1553532","versionStart":"2026-12-03","quote":"De minister beslist op basis van het juryadvies welke projecten geselecteerd zijn om een premiedossier overeenkomstig artikel 11.2.28 in te dienen."},{"id":"e4","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-0ac0c9d5859e2ebfe4c8210b","versionId":"1553518","versionStart":"2026-12-03","quote":"In de oproep bepaalt de minister de nadere regels voor de inhoud en de uiterste indieningsdatum voor het premiedossier."}],"actor":{"text":"Premium applicant whose project was selected under the call procedure","evidenceIds":["e1","e2","e3"]},"action":{"text":"Submit the premium dossier before the deadline in the call in writing or through the designated digital platform.","evidenceIds":["e1"]},"conditions":[{"text":"The minister selected the project, on the advice of the jury after the preselection round, to file a premium dossier (Articles 11.2.27 and 11.2.27/5).","evidenceIds":["e2","e3"]}],"timing":[{"text":"Before the final filing date stated in the call. The minister sets that date in the call.","evidenceIds":["e1","e4"]}],"limitations":["Draft reading of archived Article 11.2.28. (Codex version 1553518; publisher start 2026-12-03T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required.","The preselection dossier and its own deadline are in lk-439c97e0-9b51-4f52-b673-c04092ea8e1b. The contents of the premium dossier (Article 11.2.28, second paragraph) and any further rules in the call are not stated in this record.","The amending decree behind the version of 3 December 2026 is not archived. Whether calls launched before that date keep the earlier rules is UNKNOWN.","Negative scenario: an applicant whose project was not selected in the preselection round cannot open this step by filing a premium dossier on time.","LR5 improvement 2026-12-23: selection after the preselection round added as a condition, with the preselection record linked (review claude-20261223-rv2b, package lp-3def5074889707b34fdc1415)."],"relationships":[{"type":"DEPENDS_ON","target":"lk-439c97e0-9b51-4f52-b673-c04092ea8e1b","evidenceIds":["e2","e3"],"note":"Only a project selected after the preselection dossier of Article 11.2.27/5 may file this premium dossier."}]}
```

## lk-d2ea9027-e2dd-4cac-a4e5-08f7773a5b2e

- inputSha256: `c8621c569e71015408f841f74bc37a821362cd2121b3d6b04a62ee481d892312`
- dependencyDigests: `{"lk-90ee2c92-823b-4c11-9432-62dcd65c0d29": "00c4f0ccc2cf81804ab9b7a1f784fa34b5635558dbe3e1518e0179c02b402771"}`
- passages: flemish-heritage-decree-2013/p-35145607195754f14c1e5fb1 (context), flemish-heritage-decree-2013/p-affa44fe3469e4c0331bfe43 (cited), flemish-heritage-decree-2013/p-3434fff2be2b2e8ef3b20641 (context), flemish-heritage-decree-2013/p-64a05b61f35f712f41fc4c7b (context), flemish-heritage-decree-2013/p-aa34c82f470db31d95918690 (cited), flemish-heritage-decree-2013/p-599a55e7444aeb15099e0677 (context), flemish-heritage-decree-2013/p-35c39c53e68ac92827b60d9c (context), flemish-heritage-decree-2013/p-8fd25ec3267118b87469e61f (cited), flemish-heritage-decree-2013/p-a686fc647b28f16490b3203a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d2ea9027-e2dd-4cac-a4e5-08f7773a5b2e","kind":"prohibition","title":"Archaeological artefacts, sites and ensembles: damage prohibition","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-decree-2013","passageId":"p-affa44fe3469e4c0331bfe43","versionId":"1223510","versionStart":"2016-04-01","quote":"Het is verboden archeologische artefacten, archeologische sites en archeologische ensembles te ontsieren, te beschadigen of te vernielen."},{"id":"e2","sourceId":"flemish-heritage-decree-2013","passageId":"p-aa34c82f470db31d95918690","versionId":"1298294","versionStart":"2017-01-01","quote":"Na het verstrijken van de termijn zijn de zakelijkrechthouder, de gebruiker en de vinder niet langer onderworpen aan het passief-behoudsbeginsel voor archeologisch erfgoed voor wat betreft de gemelde vondst."},{"id":"e3","sourceId":"flemish-heritage-decree-2013","passageId":"p-aa34c82f470db31d95918690","versionId":"1298294","versionStart":"2017-01-01","quote":"De zakelijkrechthouder, de gebruiker en de vinder moeten tot de tiende dag na de aangifte de gevonden goederen, vermeld in het eerste lid, en hun context:"},{"id":"e4","sourceId":"flemish-heritage-decree-2013","passageId":"p-aa34c82f470db31d95918690","versionId":"1298294","versionStart":"2017-01-01","quote":"In functie van het onderzoek, vermeld in het derde lid, 3°, kan het agentschap de termijn van tien dagen inkorten of verlengen."},{"id":"e5","sourceId":"flemish-heritage-decree-2013","passageId":"p-8fd25ec3267118b87469e61f","versionId":"1507139","versionStart":"2026-04-01","quote":"7° het niet naleven van het passiefbehoudsbeginsel, vermeld in artikel 5.1.1 en 6.4.3;"}],"actor":{"text":"Anyone","evidenceIds":["e1"]},"action":{"text":"Do not disfigure, damage or destroy them.","evidenceIds":["e1"]},"exceptions":[{"text":"Reported chance find: once the period of Article 5.1.4 has expired (until the tenth day after the report, unless the agency shortens or extends it), the rights holder, the user and the finder are no longer subject to the passive-conservation principle for that find. Article 11.2.2, first paragraph, 7°, identifies that principle with Article 5.1.1.","evidenceIds":["e2","e3","e4","e5"]}],"limitations":["Unreviewed research from archived Art. 5.1.1; version 1223510 (2016-04-01T00:00:00 to ?); batch P1-015 package rq-b805ead88cd2b27fb6742c4abec1cea5. Verify the complete article, exceptions, applicable date, authentic publication, amendments, transitional measures and referenced provisions before use.","The recorded publisher version is not a verified effective period. Empty claim arrays are not proof of absence. No executable rule or entitlement determination.","The exception covers only the reported find and only the rights holder, the user and the finder. It does not cover an unreported find, and it does not show that other restrictions on the works end.","Preliminary investigation with ground disturbance and excavation change a site and are lawful only with an authorisation (Article 5.1.3) or an acknowledged archaeology note that counts as one (Article 5.4.9). The decree does not state in words how this relates to Article 5.1.1; that authorised investigation within its conditions is not a breach is an inference from the system of the decree.","LR5 improvement 2026-12-23: actor corrected to anyone, and the end of the passive-conservation duty for a reported chance find added, after review claude-20261223-rv2d, package lp-28bb47730e0eca583acd6d39."],"relationships":[{"type":"DEPENDS_ON","target":"lk-90ee2c92-823b-4c11-9432-62dcd65c0d29","evidenceIds":["e2","e3","e4"],"note":"That record states the preservation period after a reported chance find; the exception starts when that period ends."}]}
```

## lk-d32678bd-2572-42d5-a603-1fb05b0a8662

- inputSha256: `dbcc15e96721c80884d75d5fb62c11356282a7fbeb37b9ab5c39325de94d8715`
- dependencyDigests: `{}`
- passages: flemish-heritage-decree-2013/p-1fa3d34a6c0cf57977360e8d (context), flemish-heritage-decree-2013/p-d0b4bff087e168931329fbce (cited), flemish-heritage-decree-2013/p-195bf4a666d85a9101e82877 (context), flemish-heritage-decree-2013/p-77efab05f3a9ad6abad53142 (cited), flemish-heritage-decree-2013/p-096b4426d63c78a1329f4601 (context), flemish-heritage-government-decree-2014/p-1630428b25bdd5e30024f680 (context), flemish-heritage-government-decree-2014/p-fd3df827c718ed3bbcfbb248 (cited), flemish-heritage-government-decree-2014/p-80c3fbcd1070b220773e85f6 (context), flemish-heritage-decree-2013/p-dd1e8ee285a00447388ea706 (context), flemish-heritage-decree-2013/p-19d077540184f88d01393560 (cited), flemish-heritage-decree-2013/p-58ea3c205f885b4950db4dc7 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d32678bd-2572-42d5-a603-1fb05b0a8662","kind":"prohibition","title":"Movement of immovable-by-destination heritage elements","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-decree-2013","passageId":"p-d0b4bff087e168931329fbce","versionId":"1501691","versionStart":"2024-06-01","quote":"De cultuurgoederen en erfgoedelementen, onroerend door bestemming in een beschermd monument, mogen niet worden verplaatst zonder toelating van het agentschap."},{"id":"e2","sourceId":"flemish-heritage-decree-2013","passageId":"p-77efab05f3a9ad6abad53142","versionId":"1507131","versionStart":"2026-04-01","quote":"Voor beschermde onroerende goederen in eigendom van privépersonen of -rechtspersonen moeten de cultuurgoederen opgenomen zijn in een beschermingsbesluit of een goedgekeurd beheersplan, of er moet voorheen voor het beheer ervan een premie verleend zijn, opdat ze als cultuurgoederen beschouwd kunnen worden;"},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-fd3df827c718ed3bbcfbb248","versionId":"1538245","versionStart":"2026-02-06","quote":"Er is geen toelating vereist voor het onmiddellijk nemen van passende consolidatie- en beveiligingsmaatregelen in geval van nood."},{"id":"e4","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-fd3df827c718ed3bbcfbb248","versionId":"1538245","versionStart":"2026-02-06","quote":"Er is geen toelating vereist voor de handelingen die zijn opgelegd in een waarschuwing als vermeld in artikel 10, §2, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, als voldaan is aan al de volgende voorwaarden:"},{"id":"e5","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-fd3df827c718ed3bbcfbb248","versionId":"1538245","versionStart":"2026-02-06","quote":"1° de waarschuwing wordt gegeven door een toezichthouder van het agentschap, door een inspecteur Onroerend Erfgoed of door een toezichthouder van een erkende onroerenderfgoedgemeente, voor het grondgebied van die gemeente;"},{"id":"e6","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-fd3df827c718ed3bbcfbb248","versionId":"1538245","versionStart":"2026-02-06","quote":"2° de handelingen worden uitgevoerd volgens de voorwaarden en termijnen die zijn bepaald in de waarschuwing;"},{"id":"e7","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-fd3df827c718ed3bbcfbb248","versionId":"1538245","versionStart":"2026-02-06","quote":"3° de waarschuwing is nog niet ingetrokken en het voorwerp ervan is niet strijdig met publieke herstelmaatregelen als vermeld in artikel 2, 23°, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, of beveiligingsmaatregelen als vermeld in artikel 2, 10°, van het voormelde decreet."},{"id":"e8","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-fd3df827c718ed3bbcfbb248","versionId":"1538245","versionStart":"2026-02-06","quote":"Er is geen toelating vereist voor de handelingen die zijn opgelegd in een aanmaning als vermeld in artikel 49 van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, als voldaan is aan al de volgende voorwaarden:"},{"id":"e9","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-fd3df827c718ed3bbcfbb248","versionId":"1538245","versionStart":"2026-02-06","quote":"1° de aanmaning wordt gegeven door een inspecteur Onroerend Erfgoed of een andere bevoegde herstelinstantie;"},{"id":"e10","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-fd3df827c718ed3bbcfbb248","versionId":"1538245","versionStart":"2026-02-06","quote":"2° de handelingen worden uitgevoerd volgens de voorwaarden en termijnen die zijn bepaald in de aanmaning;"},{"id":"e11","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-fd3df827c718ed3bbcfbb248","versionId":"1538245","versionStart":"2026-02-06","quote":"3° de aanmaning is nog niet ingetrokken en het voorwerp ervan is niet strijdig met publieke herstelmaatregelen als vermeld in artikel 2, 23°, van het voormelde decreet, of beveiligingsmaatregelen als vermeld in artikel 2, 10°, van het voormelde decreet."},{"id":"e12","sourceId":"flemish-heritage-decree-2013","passageId":"p-19d077540184f88d01393560","versionId":"1507133","versionStart":"2026-04-01","quote":"In aanvulling van artikel 71, §2, derde lid, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023 is de uitvoering van publieke herstel- en beveiligings-maatregelen vrijgesteld van de vergunningen, toelatingen of machtigingen die zijn ingesteld door dit decreet of de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009."}],"actor":{"text":"Persons moving cultural goods and heritage elements immovable by destination in a protected monument","evidenceIds":["e1"]},"action":{"text":"Obtain agency authorisation before moving such goods.","evidenceIds":["e1"]},"conditions":[{"text":"Only for cultural goods (cultuurgoederen) in a protected monument owned by a private person or a private legal person: the goods are included in a protection decision or an approved management plan, or a premium was granted earlier for their management (Article 2.1, 21°/1). This condition does not apply to heritage elements (erfgoedelementen).","evidenceIds":["e2"]}],"exceptions":[{"text":"Emergency: no authorisation is required for immediately taking suitable consolidation and safety measures (Government decree Article 6.1.3, first paragraph).","evidenceIds":["e3"]},{"text":"Acts imposed in a warning (waarschuwing) under Article 10, § 2, of the Flemish Enforcement Framework Decree of 14 July 2023 need no authorisation if all conditions are met: an agency supervisor, a heritage inspector or, for its territory, a supervisor of a recognised heritage municipality gave it; the acts follow its conditions and periods; it is not withdrawn; and its object does not conflict with public restoration or safety measures.","evidenceIds":["e4","e5","e6","e7"]},{"text":"Acts imposed in a formal notice (aanmaning) under Article 49 of that Framework Decree need no authorisation if all conditions are met: a heritage inspector or another competent restoration authority gave it; the acts follow its conditions and periods; it is not withdrawn; and its object does not conflict with public restoration or safety measures.","evidenceIds":["e8","e9","e10","e11"]},{"text":"The execution of public restoration and safety measures is exempt from the authorisations created by the Immovable Heritage Decree (Article 11.1.1, § 1, second paragraph).","evidenceIds":["e12"]}],"limitations":["Unreviewed research from archived Art. 6.4.5; version 1501691 (2024-06-01T00:00:00 to ?); batch P1-015 package rq-b393637ee9b3060dd9c6dd5e9594f0bd. Verify the complete article, exceptions, applicable date, authentic publication, amendments, transitional measures and referenced provisions before use.","The recorded publisher version is not a verified effective period. Empty claim arrays are not proof of absence. No executable rule or entitlement determination.","Article 6.1.3 of the Government decree says in general terms that no authorisation is required and stands among the generic rules for protected property; it does not name Article 6.4.5. That it also covers this authorisation is read from that general wording. The decree of 12 December 2025 that amended it cites both Articles 6.4.4 and 6.4.5 of the decree as legal basis.","After emergency measures the rights holder or user must notify the damage and the measures without delay (Government decree Article 6.4.1); that duty is outside this record.","Whether a management-plan exemption under Article 6.2.2 of the Government decree also covers this authorisation is UNKNOWN. For goods also protected as a masterpiece (topstuk) the authorisation to move stays required (Article 6.4.5, second paragraph, 2°). Whether the owner is private and whether the goods are listed must be established; unknown facts do not mean that no authorisation is needed.","LR5 improvement 2026-12-23: definition limit for cultural goods in private ownership and the exemptions of Article 6.1.3 of the Government decree and Article 11.1.1 of the decree added after review claude-20261223-rv2d, package lp-28bb47730e0eca583acd6d39."]}
```

## lk-d834f2a6-17e0-4623-90e7-124a3cdadfc5

- inputSha256: `403b7bd311ae74d1ab4ab5878c66b46714fb43cea09d5a31e434b823cd333bb8`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-bdd17017c1f2f5d86bccb926 (context), flemish-heritage-government-decree-2014/p-4ae70e6a17960a6029a6dd71 (cited), flemish-heritage-government-decree-2014/p-805fbfb4f46c6145ebb86833 (context), flemish-heritage-government-decree-2014/p-e60c57b5c54c6146e56e8d18 (context), flemish-heritage-government-decree-2014/p-0e5a990d3a474372ddb8b232 (cited), flemish-heritage-government-decree-2014/p-366c27092409ec55fde17112 (context), flemish-heritage-government-decree-2014/p-77f01e3be6e73ec8d363d6ec (context), flemish-heritage-government-decree-2014/p-e4e7c7b945e986d367a33cf4 (cited), flemish-heritage-government-decree-2014/p-f111b6cde5f7ee1fe48ea4be (context), flemish-heritage-decree-2013/p-c8a4a3d264a87226098f1907 (context), flemish-heritage-decree-2013/p-17d70a887ea9bba5ba202708 (cited), flemish-heritage-decree-2013/p-100455ed9a8bc7a3a0d9da3e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d834f2a6-17e0-4623-90e7-124a3cdadfc5","kind":"obligation","title":"Protected works under the separate heritage authorisation procedure: minimum dossier contents","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-4ae70e6a17960a6029a6dd71","versionId":"1413695","versionStart":"2020-12-15","quote":"De aanvraag bevat minstens al de volgende elementen:"},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-4ae70e6a17960a6029a6dd71","versionId":"1413695","versionStart":"2020-12-15","quote":"een volledig ingevuld en ondertekend aanvraagformulier dat ter beschikking wordt gesteld op de website van het agentschap;"},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-4ae70e6a17960a6029a6dd71","versionId":"1413695","versionStart":"2020-12-15","quote":"een beschrijving van de huidige staat van het goed;"},{"id":"e4","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-4ae70e6a17960a6029a6dd71","versionId":"1413695","versionStart":"2020-12-15","quote":"een beschrijving van de geplande handelingen;"},{"id":"e5","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-4ae70e6a17960a6029a6dd71","versionId":"1413695","versionStart":"2020-12-15","quote":"een motivering van de geplande handelingen, die in voorkomend geval uitlegt hoe die handelingen voortbouwen op het goedgekeurde beheersplan;"},{"id":"e6","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-4ae70e6a17960a6029a6dd71","versionId":"1413695","versionStart":"2020-12-15","quote":"de vermelding van de vermoedelijke datum van het begin en het einde van de handelingen."},{"id":"e7","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-4ae70e6a17960a6029a6dd71","versionId":"1413695","versionStart":"2020-12-15","quote":"De aanvraag van een toelating voor handelingen aan of in beschermde goederen, vermeld in artikel 6.3.1, tweede lid, wordt schriftelijk of via het daarvoor voorziene digitale platform ingediend"},{"id":"e8","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-0e5a990d3a474372ddb8b232","versionId":"1361343","versionStart":"2019-01-01","quote":"Als voor de handelingen aan of in beschermde goederen geen omgevingsvergunning, geen vergunning, geen toelating, geen machtiging, geen ontheffing of geen afwijking zoals vermeld in het eerste lid vereist is, wordt de aanvraag van een toelating voor handelingen aan of in beschermde monumenten, beschermde cultuurhistorische landschappen of beschermde archeologische sites ingediend en behandeld volgens de procedure vermeld in artikel 6.3.2 tot en met 6.3.11 van dit besluit."},{"id":"e9","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-0e5a990d3a474372ddb8b232","versionId":"1361343","versionStart":"2019-01-01","quote":"wordt de aanvraag van een toelating ingediend en behandeld volgens de procedure vermeld in artikel 6.4.4, § 2 en § 3, van het Onroerenderfgoeddecreet van 12 juli 2013."},{"id":"e10","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-e4e7c7b945e986d367a33cf4","versionId":"1455978","versionStart":"2023-01-01","quote":"Om een gebouw of een constructie in een beschermd stads- of dorpsgezicht volledig of gedeeltelijk te slopen, op te trekken, te plaatsen of te herbouwen wordt een toelating gevraagd conform artikel 6.3.2 tot en met 6.3.11."},{"id":"e11","sourceId":"flemish-heritage-decree-2013","passageId":"p-17d70a887ea9bba5ba202708","versionId":"1546587","versionStart":"2026-07-23","quote":"wint de vergunningverlenende overheid in eerste aanleg advies in bij het agentschap"}],"actor":{"text":"Applicant for a separate heritage authorisation for acts on or in protected property","evidenceIds":["e1","e7","e8"]},"action":{"text":"Provide signed complete form, current condition description, planned acts description and justification, and expected start and end dates; justify alignment with approved management plan when applicable.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"conditions":[{"text":"The acts require no environmental permit and no permit, authorisation, exemption or derogation as listed in Article 6.3.1, first paragraph (including those under the Forest Decree and the Nature Decree).","evidenceIds":["e7","e8"]},{"text":"The acts concern a protected monument, a protected cultural-historical landscape or a protected archaeological site, or are the demolition, erection, placement or rebuilding of a building or construction in a protected town or village view (Article 6.3.12, last paragraph).","evidenceIds":["e8","e10"]}],"exceptions":[{"text":"Where a permit listed in Article 6.3.1, first paragraph, is required, this dossier does not apply: the application follows Article 6.4.4, §§ 2 and 3, of the Heritage Decree, under which the permit authority asks the heritage agency for advice.","evidenceIds":["e9","e11"]}],"limitations":["Unreviewed research from archived Art. 6.3.2; version 1413695 (2020-12-15T00:00:00 to ?); batch P1-015 package rq-dc985dbce79ae57f42da44e361a8c919. Verify the complete article, exceptions, applicable date, authentic publication, amendments, transitional measures and referenced provisions before use.","The recorded publisher version is not a verified effective period. Empty claim arrays are not proof of absence. No executable rule or entitlement determination.","Where and how the application is filed is in lk-269e9259-c5dd-404d-9151-02b7cc6e8bbe. \"At least\" in the text means that these five elements are a minimum; the authority can ask for missing data under Article 6.3.3.","The amending decree behind the version of 15 December 2020 is not archived; whether applications filed before that date follow earlier rules is UNKNOWN.","Negative scenario: works on a protected monument that need an environmental permit for urban-planning acts are not applied for with this dossier.","LR5 improvement 2026-12-23: scope limited to the separate authorisation of Article 6.3.1, second paragraph, with the permit route as the other route (review claude-20261223-rv2b, package lp-3def5074889707b34fdc1415)."]}
```

## lk-d89b9b77-59d6-4b76-bafc-5b9423ab9d2d

- inputSha256: `e8f57ef046b3527b68570b68f61cd0bccfb486c1cfddaff609428f3246bd694a`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-e852d30840138a812c833e22 (context), flemish-heritage-government-decree-2014/p-c8860d0190905c1e2f89a303 (cited), flemish-heritage-government-decree-2014/p-1c5fe1719a41a30b19368126 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d89b9b77-59d6-4b76-bafc-5b9423ab9d2d","kind":"threshold","title":"Research premium annual category limit","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-c8860d0190905c1e2f89a303","versionId":"1497986","versionStart":"2025-01-01","quote":"Een premienemer kan in hetzelfde kalenderjaar voor hetzelfde beschermde goed, een erfgoedlandschap, of een deel ervan dat een opzichzelfstaand geheel vormt in aanmerking komen voor hoogstens één onderzoekspremie binnen elk van de volgende categorieën:"},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-c8860d0190905c1e2f89a303","versionId":"1497986","versionStart":"2025-01-01","quote":"2° historisch en historisch-archivalisch, bouwtechnisch, materiaaltechnisch, of stabiliteitstechnisch voorafgaand onderzoek, of archeologisch vooronderzoek;"},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-c8860d0190905c1e2f89a303","versionId":"1497986","versionStart":"2025-01-01","quote":"3° voorafgaand onderzoek naar de kwaliteit van houtige beplanting met erfgoedwaarde en de groeiplaats ervan, met inbegrip van de analyse van de impact van geplande ingrepen;"},{"id":"e4","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-c8860d0190905c1e2f89a303","versionId":"1497986","versionStart":"2025-01-01","quote":"4° bestemmings- en herbestemmingsonderzoek."},{"id":"e5","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-c8860d0190905c1e2f89a303","versionId":"1497986","versionStart":"2025-01-01","quote":"Voor gebouwen van de rooms-katholieke eredienst, met uitzondering van de kathedralen, kan alleen een onderzoekspremie toegekend worden als ze in een actueel kerkenbeleidsplan aangewezen zijn voor ander gebruik dan de eredienst in de vorm van neven- of herbestemming;"},{"id":"e6","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-c8860d0190905c1e2f89a303","versionId":"1497986","versionStart":"2025-01-01","quote":"5° het laten uitvoeren van een energieaudit van een beschermd monument."},{"id":"e7","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-c8860d0190905c1e2f89a303","versionId":"1497986","versionStart":"2025-01-01","quote":"De minister kan de nadere regels daarvoor bepalen."}],"actor":{"text":"Premium applicant","evidenceIds":["e1"]},"action":{"text":"At most one research premium per category per calendar year for the same protected property, heritage landscape or self-contained part thereof. The four categories are listed under quantities.","evidenceIds":["e1","e2","e3","e4","e6"]},"conditions":[{"text":"Category 4 (use and new-use research), for a building of Roman Catholic worship: a research premium can be granted only if a current church policy plan designates the building for use other than worship, as secondary use or conversion.","evidenceIds":["e4","e5"]},{"text":"Any further rules that the minister sets for this limit also apply.","evidenceIds":["e7"]}],"exceptions":[{"text":"The church policy plan condition of category 4 does not apply to cathedrals.","evidenceIds":["e5"]}],"timing":[{"text":"Counted per calendar year.","evidenceIds":["e1"]}],"quantities":[{"text":"At most one research premium within each category.","evidenceIds":["e1"]},{"text":"Category of point 2: prior historical and historical-archival, structural, material or stability research, or archaeological pre-investigation.","evidenceIds":["e2"]},{"text":"Category of point 3: prior research into the quality of woody planting with heritage value and its growing site, including analysis of the impact of planned interventions.","evidenceIds":["e3"]},{"text":"Category of point 4: research into use and new use.","evidenceIds":["e4"]},{"text":"Category of point 5: having an energy audit of a protected monument carried out.","evidenceIds":["e6"]}],"limitations":["Draft reading of archived Article 11.3.5. (Codex version 1497986; publisher start 2025-01-01T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required.","Point 1 of the list is empty in this version. The minister can set further rules; none are archived here, so their existence and content are UNKNOWN.","The church condition stands in point 4. Whether it also reaches research of the other categories for the same church is not stated; this record limits it to point 4 because of its place in the text.","The amending decree behind the version of 1 January 2025 is not archived; which version governs applications filed before that date is UNKNOWN.","Negative scenario: in one calendar year, a stability study (point 2) and an energy audit (point 5) of the same protected monument do not exclude each other under this limit; separate premiums for a stability study and an archival study would exceed it, because both fall in the category of point 2.","LR5 improvement 2026-12-23: the four categories and the church building condition added with quotations (review claude-20261223-rv2b, package lp-3def5074889707b34fdc1415)."]}
```

## lk-db025104-4dc2-417c-93c0-69111e7fc95d

- inputSha256: `40cee511aecd6eddc83f74dc78877df0c48f9cdb8b20dad4b128c9b2ee2d9841`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-d77919e2dd92b0c4e63bd22f (context), flemish-heritage-government-decree-2014/p-e852d30840138a812c833e22 (cited), flemish-heritage-government-decree-2014/p-c8860d0190905c1e2f89a303 (context), flemish-heritage-government-decree-2014/p-642c44062755c9113d630f8b (context), flemish-heritage-government-decree-2014/p-7325e8e5d016e5634481ffb2 (cited), flemish-heritage-government-decree-2014/p-01d03c028596980b0e05e7b0 (cited), flemish-heritage-government-decree-2014/p-24554707c56825446098b599 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-db025104-4dc2-417c-93c0-69111e7fc95d","kind":"obligation","title":"Standard heritage premium application dossier","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-e852d30840138a812c833e22","versionId":"1497984","versionStart":"2025-01-01","quote":"De premienemer dient de aanvraag voor de erfgoedpremie volgens de standaardprocedure schriftelijk of via het daarvoor voorziene digitale platform in bij het agentschap."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-e852d30840138a812c833e22","versionId":"1497984","versionStart":"2025-01-01","quote":"Het premiedossier bevat de volgende elementen, als die van toepassing zijn:"},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-e852d30840138a812c833e22","versionId":"1497984","versionStart":"2025-01-01","quote":"1° een volledig ingevuld en ondertekend aanvraagformulier dat ter beschikking wordt gesteld op de website van het agentschap;"},{"id":"e4","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-e852d30840138a812c833e22","versionId":"1497984","versionStart":"2025-01-01","quote":"2° een beschrijving van de huidige staat van het goed;"},{"id":"e5","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-e852d30840138a812c833e22","versionId":"1497984","versionStart":"2025-01-01","quote":"3° een beschrijving van de geplande handelingen;"},{"id":"e6","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-e852d30840138a812c833e22","versionId":"1497984","versionStart":"2025-01-01","quote":"4° een motivering van de geplande handelingen, in voorkomend geval met duidelijke verwijzing naar de relevante bepalingen van het goedgekeurde beheersplan of de motivatie waarom een beheersplan niet nodig is;"},{"id":"e7","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-e852d30840138a812c833e22","versionId":"1497984","versionStart":"2025-01-01","quote":"5° een kostenraming met uitsplitsing per post of een gedetailleerde verwijzing naar de door de minister vastgestelde lijst met forfaitaire werken;"},{"id":"e8","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-e852d30840138a812c833e22","versionId":"1497984","versionStart":"2025-01-01","quote":"6° bij beschermde monumenten die bestemd zijn voor de rooms-katholieke eredienst: het actuele kerkenbeleidsplan van de gemeente in kwestie;"},{"id":"e9","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-e852d30840138a812c833e22","versionId":"1497984","versionStart":"2025-01-01","quote":"7° in voorkomend geval, een uittreksel van het onderhoudslogboek, vermeld in artikel 11.2.12, § 1, tweede lid;"},{"id":"e10","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-e852d30840138a812c833e22","versionId":"1497984","versionStart":"2025-01-01","quote":"8° in het geval, vermeld in artikel 11.2.12, § 2, de statuten van de stichting of de vereniging, een bewijs dat het beheer van het onroerend goed in kwestie schriftelijk eraan is toegewezen voor een periode van minstens vijf jaar en een overzicht van de onroerende goederen in het beheer van de stichting of vereniging."},{"id":"e11","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-e852d30840138a812c833e22","versionId":"1497984","versionStart":"2025-01-01","quote":"De minister kan de nadere regels voor de inhoud van het premiedossier bepalen."},{"id":"e12","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-7325e8e5d016e5634481ffb2","versionId":"1413709","versionStart":"2020-12-15","quote":"De premienemer voegt daarvoor bij de aanvraag een uittreksel van een onderhoudslogboek dat betrekking heeft op de periode van zes jaar die voorafgaat aan de aanvraag."},{"id":"e13","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-01d03c028596980b0e05e7b0","versionId":"1413709","versionStart":"2020-12-15","quote":"die uitgevoerd worden door of in opdracht van een stichting of vereniging met rechtspersoonlijkheid die het herstel en beheer van beschermde goederen of erfgoedlandschappen tot doel heeft;"}],"actor":{"text":"Premium applicant","evidenceIds":["e1","e2","e3","e4","e5"]},"action":{"text":"Submit the application to the agency in writing or via the designated digital platform, with a premium dossier that contains, as far as applicable: (1) the completed and signed application form from the website of the agency; (2) a description of the current condition of the property; (3) a description of the planned acts; (4) the reasons for the planned acts; (5) a cost estimate itemised per post, or a detailed reference to the list of flat-rate works set by the minister; and the documents of points 6 to 8 in the cases listed under conditions.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10"]},"conditions":[{"text":"Every element is required only if it applies.","evidenceIds":["e2"]},{"text":"Point 4: where applicable, the reasons refer clearly to the relevant provisions of the approved management plan, or explain why a management plan is not needed.","evidenceIds":["e6"]},{"text":"Point 6, for a protected monument intended for Roman Catholic worship: the current church policy plan of the municipality.","evidenceIds":["e8"]},{"text":"Point 7, where applicable (supplementary premium for consistent maintenance, Article 11.2.12, § 1): an extract of the maintenance log for the six years before the application.","evidenceIds":["e9","e12"]},{"text":"Point 8, in the case of Article 11.2.12, § 2 (works by or for a foundation or association with legal personality that has the restoration and management of protected property or heritage landscapes as its purpose): its statutes, proof that the management of the property was assigned to it in writing for at least five years, and an overview of the immovable property that it manages.","evidenceIds":["e10","e13"]},{"text":"Any further rules that the minister sets on the contents of the premium dossier also apply.","evidenceIds":["e11"]}],"limitations":["Draft reading of archived Article 11.2.18. (Codex version 1497984; publisher start 2025-01-01T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required.","The minister can set further rules on the contents of the dossier (Article 11.2.18, last paragraph); none are archived here, so their existence and content are UNKNOWN. The list of flat-rate works is not archived here.","The amending decree behind the version of 1 January 2025 is not archived; which version governs applications filed before that date is UNKNOWN.","Negative scenario: this list is for the standard procedure; the premium dossier after a call has its own list in Article 11.2.28.","LR5 improvement 2026-12-23: points 4 to 8 of the list and the power of the minister to set further rules added with quotations (review claude-20261223-rv2b, package lp-3def5074889707b34fdc1415)."]}
```

## lk-dc16ba8a-3379-49a5-aab3-a087a5915ce6

- inputSha256: `a11b1efb300e3670570e300911c0b237f389be527f30076287dae7045e4abc10`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-d5d00cf930189d65e9caa435 (context), flemish-heritage-government-decree-2014/p-3ff5b0d8b5b23158c49edce9 (cited), flemish-heritage-government-decree-2014/p-e0b4caf58b19318f49cd0a8f (context), flemish-heritage-local-policy-amendment-2022-09-02/p-ce46be4facd1c609f4b68412 (context), flemish-heritage-local-policy-amendment-2022-09-02/p-60af0d4f696b2d05997e535a (cited), flemish-heritage-local-policy-amendment-2022-09-02/p-8d3fc0bc3a7ad6aa5254d4c0 (context), flemish-heritage-decree-2013/p-9041a7f8773f3425b1fdf8e0 (context), flemish-heritage-decree-2013/p-c5c0161bffb97475ff4daa88 (cited), flemish-heritage-decree-2013/p-96448493b6489d8db891761d (context), flemish-heritage-government-decree-2014/p-7eceecaddcf1ae61c5292ef5 (context), flemish-heritage-government-decree-2014/p-d9a2cba640566331b10c008a (cited), flemish-heritage-government-decree-2014/p-4cc720d16bdf288ec3e83d65 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-dc16ba8a-3379-49a5-aab3-a087a5915ce6","kind":"deadline","title":"Human inhumation remains research premium application window","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-3ff5b0d8b5b23158c49edce9","versionId":"1456031","versionStart":"2023-01-01","quote":"De premie voor archeologisch onderzoek van menselijke inhumatieresten kan aangevraagd worden vanaf de indiening van het eindverslag tot 120 dagen erna."},{"id":"e2","sourceId":"flemish-heritage-local-policy-amendment-2022-09-02","passageId":"p-60af0d4f696b2d05997e535a","quote":"Archeologisch onderzoek van menselijke inhumatieresten komt alleen in aanmerking voor de premie vermeld in artikel 11.11.1 van het Onroerenderfgoedbesluit van 16 mei 2014 als het veldwerk van dat onderzoek aanvangt na 1 januari 2023."},{"id":"e3","sourceId":"flemish-heritage-decree-2013","passageId":"p-c5c0161bffb97475ff4daa88","versionId":"1349484","versionStart":"2019-04-01","quote":"De erkende archeoloog bezorgt binnen twee jaar na het beëindigen van de archeologische opgraving via het digitale platform dat het agentschap daarvoor beschikbaar stelt, een eindverslag aan het agentschap"},{"id":"e4","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-d9a2cba640566331b10c008a","versionId":"1456026","versionStart":"2023-01-01","quote":"Voor archeologische opgravingen bij projecten die vallen onder het toepassingsgebied van artikel 5.4.1 van het Onroerenderfgoeddecreet kan een premie voor archeologisch onderzoek van menselijke inhumatieresten worden toegekend als aan al de volgende voorwaarden is voldaan:"},{"id":"e5","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-d9a2cba640566331b10c008a","versionId":"1456026","versionStart":"2023-01-01","quote":"de archeologische opgraving moet uitgevoerd zijn overeenkomstig het Onroerenderfgoeddecreet van 12 juli 2013, dit besluit, de code van goede praktijk en de omschrijving in de archeologienota of nota waarvan akte genomen is;"},{"id":"e6","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-d9a2cba640566331b10c008a","versionId":"1456026","versionStart":"2023-01-01","quote":"de premienemer mag de laatste tien jaar bij definitieve gerechtelijke of bestuurlijke beslissing niet schuldig bevonden zijn aan deelname aan een inbreuk of een misdrijf"},{"id":"e7","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-d9a2cba640566331b10c008a","versionId":"1456026","versionStart":"2023-01-01","quote":"bedraagt minstens 25.000 euro."}],"actor":{"text":"Premium applicant","evidenceIds":["e1"]},"action":{"text":"Apply for the premium from the submission of the final report by the recognised archaeologist to the agency until 120 days thereafter.","evidenceIds":["e1","e3"]},"conditions":[{"text":"The fieldwork of the research into the human inhumation remains starts after 1 January 2023 (Article 88 of the Flemish Government decree of 2 September 2022).","evidenceIds":["e2"]},{"text":"The eligibility conditions of Article 11.11.2 are met: an archaeological excavation for a project within the scope of Article 5.4.1 of the Heritage Decree, carried out in accordance with the Heritage Decree, the Government decree, the code of good practice and the archaeology note or note of which record was taken; no final finding in the last ten years that the applicant took part in a listed heritage infringement or offence; and a calculated premium of at least EUR 25,000.","evidenceIds":["e4","e5","e6","e7"]}],"timing":[{"text":"Opens when the final report is submitted and closes 120 days after that. The report itself is due within two years after the end of the excavation.","evidenceIds":["e1","e3"]}],"quantities":[{"text":"Application window: 120 days. Minimum calculated premium: EUR 25,000.","evidenceIds":["e1","e7"]}],"limitations":["Draft reading of archived Article 11.11.7. (Codex version 1456031; publisher start 2023-01-01T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required.","The text of Article 88 says \"after 1 January 2023\"; fieldwork that started on 1 January 2023 itself is not covered by its wording. Article 11.11.7 does not say whether the day of submission counts as the first of the 120 days, and states no consequence for a late application.","Article 11.11.2, point 3, refers to Article 11.11.4 for the calculation, but in the archived text the calculation is in Article 11.11.3 and Article 11.11.4 deals with other public contributions; the reference is noted as it stands. The full list of heritage legislation in point 2 is not repeated here.","Ministerial rules on the application file (Article 11.11.6) are not archived, so further file requirements are UNKNOWN.","Negative scenario: for an excavation whose fieldwork started in December 2022, a final report submitted later does not open an application window for this premium.","LR5 improvement 2026-12-23: fieldwork condition of Article 88, eligibility conditions of Article 11.11.2 and the recognised archaeologist as the one who submits the final report added (review claude-20261223-rv2b, package lp-3def5074889707b34fdc1415)."]}
```

## lk-e0c76551-7c7b-4dd1-9c14-01a05f4fc731

- inputSha256: `4a170c380f1673cf3fd47c78ecbab052f81580832beaafddfa60e29d9b4800e2`
- dependencyDigests: `{"lk-d29c1a7d-ca66-41bd-9c57-61958c5a0ce6": "d543d2267d2b117d58c52a32efb024d67fa31950be46252af4c85389b6bbe841"}`
- passages: flemish-heritage-decree-2013/p-fa4777b5085532e6885425d3 (context), flemish-heritage-decree-2013/p-1ec706e0c4d6ad30dbc56401 (cited), flemish-heritage-decree-2013/p-935a8ae7415825bc013c553e (context), flemish-heritage-decree-2013/p-bb84cc4a554a6b08d51e4faa (context), flemish-heritage-decree-2013/p-1d887400c37a314050e1a07d (cited), flemish-heritage-decree-2013/p-e262affa7c0a5adcb7319a23 (cited), flemish-heritage-decree-2013/p-ef9588df22ca4bfffe325d9b (context), flemish-heritage-decree-2013/p-807c5b5f940d34543805490c (context), flemish-heritage-decree-2013/p-78768a8689465dd99a200a69 (cited), flemish-heritage-decree-2013/p-5851df158ca50db84d3e2603 (context), flemish-heritage-decree-2013/p-5f334df279dbd3f3f7469f33 (cited), flemish-heritage-decree-2013/p-c935197ffa0a20ffb6494412 (context), flemish-heritage-decree-2013/p-96448493b6489d8db891761d (context), flemish-heritage-decree-2013/p-70b3f0e8061fcfaeee8fbce1 (cited), flemish-heritage-decree-2013/p-405918af06522bc8afe20dc7 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e0c76551-7c7b-4dd1-9c14-01a05f4fc731","kind":"obligation","title":"Archaeology note submission following preliminary investigation","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-decree-2013","passageId":"p-1ec706e0c4d6ad30dbc56401","versionId":"1349473","versionStart":"2019-04-01","quote":"Na het beëindigen van het archeologisch vooronderzoek meldt de door de initiatiefnemer gemachtigde archeoloog een archeologienota aan het agentschap of in voorkomend geval aan de erkende onroerenderfgoedgemeente via het digitale platform dat het agentschap daarvoor beschikbaar stelt."},{"id":"e2","sourceId":"flemish-heritage-decree-2013","passageId":"p-1ec706e0c4d6ad30dbc56401","versionId":"1349473","versionStart":"2019-04-01","quote":"Als de archeologienota betrekking heeft op percelen die op het grondgebied van meerdere gemeenten liggen, meldt de erkende archeoloog de archeologienota aan het agentschap."},{"id":"e3","sourceId":"flemish-heritage-decree-2013","passageId":"p-1d887400c37a314050e1a07d","versionId":"1455665","versionStart":"2023-01-01","versionEnd":"2999-12-31","quote":"Voorafgaand aan het aanvragen van een omgevingsvergunning voor stedenbouwkundige handelingen moet een archeologienota zoals vermeld in artikel 5.4.8 en artikel 5.4.12 opgesteld en gemeld worden in volgende situaties:"},{"id":"e4","sourceId":"flemish-heritage-decree-2013","passageId":"p-e262affa7c0a5adcb7319a23","versionId":"1455666","versionStart":"2023-01-01","quote":"Voorafgaand aan het aanvragen van een omgevingsvergunning voor het verkavelen van gronden moet een archeologienota als vermeld in artikel 5.4.8 en artikel 5.4.12 opgesteld en gemeld worden in volgende situaties:"},{"id":"e5","sourceId":"flemish-heritage-decree-2013","passageId":"p-78768a8689465dd99a200a69","versionId":"1349470","versionStart":"2019-04-01","quote":"Als het onmogelijk of juridisch, economisch of maatschappelijk onwenselijk is om voorafgaand aan het aanvragen van de omgevingsvergunning voor stedenbouwkundige handelingen of voor het verkavelen van gronden een archeologisch vooronderzoek met ingreep in de bodem uit te voeren, meldt de erkende archeoloog de resultaten van het archeologisch vooronderzoek zonder ingreep in de bodem bij het agentschap of in voorkomend geval bij de erkende onroerenderfgoedgemeente in de vorm van een archeologienota overeenkomstig onderafdeling 7 en volgt verder de procedure omschreven in die onderafdeling."},{"id":"e6","sourceId":"flemish-heritage-decree-2013","passageId":"p-5f334df279dbd3f3f7469f33","versionId":"1349480","versionStart":"2019-04-01","quote":"Na het beëindigen van het archeologisch vooronderzoek met ingreep in de bodem meldt de erkende archeoloog een nota aan het agentschap of in voorkomend geval aan de erkende onroerenderfgoedgemeente."},{"id":"e7","sourceId":"flemish-heritage-decree-2013","passageId":"p-70b3f0e8061fcfaeee8fbce1","versionId":"1349486","versionStart":"2019-04-01","quote":"Als het digitale platform, vermeld in de artikelen 5.4.6, 5.4.8, 5.4.12, 5.4.20, 5.4.21 en 5.5.4 omwille van technische redenen onbeschikbaar is, kan de erkende archeoloog of het agentschap indienen of verzenden per beveiligde zending."}],"actor":{"text":"Archaeologist authorised by project initiator","evidenceIds":["e1","e2"]},"action":{"text":"Notify an archaeology note (archeologienota) to the agency or, where competent, the recognised heritage municipality via the digital platform of the agency after completing the preliminary archaeological investigation.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The preliminary investigation was completed before the application for an environmental permit for urban-planning acts or for subdividing land, in one of the situations of Article 5.4.1 or 5.4.2 in which an archaeology note is required.","evidenceIds":["e3","e4"]}],"exceptions":[{"text":"For parcels across multiple municipalities, submit to agency.","evidenceIds":["e1","e2"]},{"text":"Postponed route: if a preliminary investigation with ground disturbance before the permit application is impossible or legally, economically or socially undesirable, the archaeologist follows subdivision 7 instead: an archaeology note under Article 5.4.12 on the investigation without ground disturbance and, after the later investigation with ground disturbance, a separate document called a \"nota\" (Article 5.4.16).","evidenceIds":["e5","e6"]},{"text":"If the digital platform is unavailable for technical reasons, the recognised archaeologist may submit by secured delivery (beveiligde zending).","evidenceIds":["e7"]}],"timing":[{"text":"After completion of preliminary investigation.","evidenceIds":["e1","e2"]}],"limitations":["Unreviewed research from archived Art. 5.4.8; version 1349473 (2019-04-01T00:00:00 to ?); batch P1-015 package rq-b805ead88cd2b27fb6742c4abec1cea5. Verify the complete article, exceptions, applicable date, authentic publication, amendments, transitional measures and referenced provisions before use.","The recorded publisher version is not a verified effective period. Empty claim arrays are not proof of absence. No executable rule or entitlement determination.","Investigation for scientific questions is not covered: it ends in an archaeology report and a final report (Article 5.5.4). The applicant exemptions of Articles 5.4.1 and 5.4.2 are not repeated here.","The minimum content of the archaeology note (Article 5.4.8, second paragraph, and implementing rules) is outside this record.","LR5 improvement 2026-12-23: link to the permit application, postponed route and secured delivery added, and the archaeology note named in the action, after review claude-20261223-rv2d, package lp-28bb47730e0eca583acd6d39."],"relationships":[{"type":"DEPENDS_ON","target":"lk-d29c1a7d-ca66-41bd-9c57-61958c5a0ce6","evidenceIds":["e3"],"note":"That record states when an archaeology note under Articles 5.4.8 and 5.4.12 is required before an application for urban-planning acts."}],"unresolvedReferences":[{"type":"DEPENDS_ON","citation":"Immovable Heritage Decree Article 5.4.2 (archaeology note before an application for a permit to subdivide land)","sourceId":"flemish-heritage-decree-2013","evidenceIds":["e4"],"note":"No proposition on this obligation was found."}]}
```

## lk-e1a89dfb-b2c4-4d3a-a587-014436391b5b

- inputSha256: `5111c221facfe60f20448afab132ec4e2bc1e3e8120e2308c206f001eb6b6749`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-9ddc6951825e94bc7e019cdb (context), flemish-heritage-government-decree-2014/p-c287c84370d725990e92141d (cited), flemish-heritage-government-decree-2014/p-b31cb4cab469d51deb5f5793 (cited), flemish-heritage-government-decree-2014/p-9c82bf749c3857115034677b (context), flemish-heritage-government-decree-2014/p-77f01e3be6e73ec8d363d6ec (context), flemish-heritage-government-decree-2014/p-e4e7c7b945e986d367a33cf4 (cited), flemish-heritage-government-decree-2014/p-f111b6cde5f7ee1fe48ea4be (context), flemish-heritage-decree-2013/p-7e283504d6da9fccb48f70a7 (context), flemish-heritage-decree-2013/p-c8a4a3d264a87226098f1907 (cited), flemish-heritage-decree-2013/p-17d70a887ea9bba5ba202708 (context), flemish-heritage-decree-2013/p-42aa173faa968871440d7e45 (context), flemish-heritage-decree-2013/p-22bf7b174dcee510fb97a0a9 (cited), flemish-heritage-decree-2013/p-1b566d6c40db3b1ec5fca8f6 (context), flemish-heritage-government-decree-2014/p-365b2b3df60c98bd525e365a (context), flemish-heritage-government-decree-2014/p-35603d55157c07652413cd83 (cited), flemish-heritage-government-decree-2014/p-bbfab584d3e0c34ec645c751 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e1a89dfb-b2c4-4d3a-a587-014436391b5b","kind":"reference","title":"Protected townscape structural work notification procedure","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-c287c84370d725990e92141d","versionId":"1455974","versionStart":"2023-01-01","quote":"Voor de volgende handelingen aan of in beschermde stads- en dorpsgezichten geldt de procedure van artikel 6.3.12 van dit besluit:"},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-c287c84370d725990e92141d","versionId":"1455974","versionStart":"2023-01-01","quote":"2° het verwijderen, vervangen, wijzigen of verstevigen van constructieve elementen;"},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-b31cb4cab469d51deb5f5793","versionId":"1455974","versionStart":"2023-01-01","quote":"Als voor de handelingen, vermeld in het eerste lid, ook een toelating vereist is omwille van een bescherming als monument, cultuurhistorisch landschap of archeologische site, geldt de meldingsprocedure, vermeld in artikel 6.3.12, niet."},{"id":"e4","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-e4e7c7b945e986d367a33cf4","versionId":"1455978","versionStart":"2023-01-01","quote":"Voor handelingen aan of in beschermde stads- of dorpsgezichten, als vermeld in artikel 6.2.5 of het beschermingsbesluit die zichtbaar zijn vanaf de openbare weg en niet zijn vrijgesteld van toelating of melding in een goedgekeurd beheersplan als vermeld in artikel 8.1.4, § 1, eerste lid, 9° wordt schriftelijk of via het daartoe voorziene digitale platform een melding ingediend bij het college van burgemeester en schepenen."},{"id":"e5","sourceId":"flemish-heritage-decree-2013","passageId":"p-c8a4a3d264a87226098f1907","versionId":"1546587","versionStart":"2026-07-23","quote":"Handelingen aan of in beschermde goederen die door de Vlaamse Regering opgelijst zijn of die zijn opgenomen in het beschermingsbesluit waarvoor geen omgevingsvergunning of geen vergunning, geen toelating, geen machtiging, geen ontheffing of geen afwijking is vereist overeenkomstig het Bosdecreet van 13 juni 1990 of het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu, kunnen niet worden aangevat:"},{"id":"e6","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-e4e7c7b945e986d367a33cf4","versionId":"1455978","versionStart":"2023-01-01","quote":"Om een gebouw of een constructie in een beschermd stads- of dorpsgezicht volledig of gedeeltelijk te slopen, op te trekken, te plaatsen of te herbouwen wordt een toelating gevraagd conform artikel 6.3.2 tot en met 6.3.11."},{"id":"e7","sourceId":"flemish-heritage-decree-2013","passageId":"p-22bf7b174dcee510fb97a0a9","versionId":"1349502","versionStart":"2018-09-06","quote":"De Vlaamse Regering kan een toelating verlenen voor de gedeeltelijke sloop van een beschermd monument en voor de gehele of gedeeltelijke sloop of voor het optrekken, plaatsen of herbouwen van een gebouw of constructie in een beschermd stads- en dorpsgezicht als dat de erfgoedwaarde ervan niet wezenlijk aantast."},{"id":"e8","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-35603d55157c07652413cd83","versionId":"1255258","versionStart":"2015-01-01","quote":"een lijst met toelatingsplichtige handelingen opgenomen."},{"id":"e9","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-35603d55157c07652413cd83","versionId":"1255258","versionStart":"2015-01-01","quote":"Onderafdeling 2 tot en met 7 van dit hoofdstuk zijn niet van toepassing op deze beschermde goederen."}],"actor":{"text":"Person planning structural works in a protected townscape or village view","evidenceIds":["e1","e2"]},"action":{"text":"Apply the Article 6.3.12 notification procedure to the listed structural-element works only where its scope conditions hold.","evidenceIds":["e1","e2","e4","e5"]},"conditions":[{"text":"Removal, replacement, alteration or strengthening of structural elements in a protected townscape or village view is visible from the public road.","evidenceIds":["e1","e2","e4"]},{"text":"No other permit or authorization listed in Heritage Decree Article 6.4.4 paragraph 1 is required.","evidenceIds":["e5"]}],"exceptions":[{"text":"The works are exempt from authorization or notification under the approved management plan specified in Article 6.3.12.","evidenceIds":["e4"]},{"text":"The notification procedure does not apply when authorization is also required because of protection as a monument, cultural-historical landscape or archaeological site.","evidenceIds":["e3"]},{"text":"If the intervention constitutes full or partial demolition, erection, placement or rebuilding of a building or construction, use the separate Article 6.3.12 authorization procedure, subject to the statutory heritage-value condition in Article 6.4.7; not every removal or replacement of a structural element necessarily constitutes demolition.","evidenceIds":["e2","e6","e7"]},{"text":"Article 6.2.5 and its list, including \"structural elements\", do not apply to a town or village view whose provisional or final protection order was made under the Heritage Decree and contains its own list of acts (Article 6.2.1). The list in that order then decides which acts are covered, and the Article 6.3.12 procedure applies to the acts in the order that are visible from the public road and not exempt.","evidenceIds":["e4","e8","e9"]}],"limitations":["Draft reading of archived Article 6.2.5. (Codex version 1455974; publisher start 2023-01-01T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required.","Consult Article 6.3.12 for the procedure and the separate authorization route for demolition, erection, placement or rebuilding; do not infer a general exemption from other permits.","Which list applies depends on the individual protection order, which was not read. Check the order of the townscape concerned first; until then the applicability of Article 6.2.5 is UNKNOWN.","Article 6.2.5 is in subdivision 4 of chapter 6, section 2, and so falls under the exclusion of subdivisions 2 to 7 in Article 6.2.1.","Negative scenario: if the order has its own list and that list does not name works on structural elements, this record does not require a notification for them.","LR5 improvement 2026-12-23: exception for protection orders with their own list of acts (Article 6.2.1) added (review claude-20261223-rv2b, package lp-3def5074889707b34fdc1415)."]}
```

## lk-fc4916c8-bd92-4987-a25d-79b6e3f1aa4e

- inputSha256: `4354c8d68ab8b234b2174bc215f490a2a30ff13881d4e76a611192dcaca5e3bb`
- dependencyDigests: `{"lk-381c19f8-e092-4d90-8f78-8058529949c4": "e91715b1fd924ad97919fc1c06cc8664cfe88df2d1d1ed6553071b27b73430f9", "lk-a8c97d0c-df30-4dcf-bb6f-52bbaef1fe88": "6671362155184e5ce32dfde0018225ac916e48cbf554d977c2e4c3c4f4352396"}`
- passages: flemish-heritage-government-decree-2014/p-3265583087cc27982e4b2f8c (context), flemish-heritage-government-decree-2014/p-95941c6eabb820cc45d941a7 (cited), flemish-heritage-government-decree-2014/p-9ddc6951825e94bc7e019cdb (context), flemish-heritage-decree-2013/p-7e283504d6da9fccb48f70a7 (context), flemish-heritage-decree-2013/p-c8a4a3d264a87226098f1907 (cited), flemish-heritage-decree-2013/p-17d70a887ea9bba5ba202708 (context), flemish-heritage-government-decree-2014/p-25031aee02581756effd238e (context), flemish-heritage-government-decree-2014/p-49750c41df18e486690dea3e (cited), flemish-heritage-government-decree-2014/p-7286bd402b1b79438f205a89 (context), flemish-heritage-decree-2013/p-42aa173faa968871440d7e45 (context), flemish-heritage-decree-2013/p-22bf7b174dcee510fb97a0a9 (cited), flemish-heritage-decree-2013/p-1b566d6c40db3b1ec5fca8f6 (context), flemish-heritage-government-decree-2014/p-365b2b3df60c98bd525e365a (context), flemish-heritage-government-decree-2014/p-35603d55157c07652413cd83 (cited), flemish-heritage-government-decree-2014/p-bbfab584d3e0c34ec645c751 (context), flemish-heritage-government-decree-2014/p-1630428b25bdd5e30024f680 (context), flemish-heritage-government-decree-2014/p-fd3df827c718ed3bbcfbb248 (cited), flemish-heritage-government-decree-2014/p-80c3fbcd1070b220773e85f6 (context), flemish-heritage-decree-2013/p-dd1e8ee285a00447388ea706 (context), flemish-heritage-decree-2013/p-19d077540184f88d01393560 (cited), flemish-heritage-decree-2013/p-58ea3c205f885b4950db4dc7 (context), flemish-heritage-government-decree-2014/p-a00944a7b917bb42dc35ae62 (context), flemish-heritage-government-decree-2014/p-108654efafecca40f6170072 (cited), flemish-heritage-government-decree-2014/p-7b4cc0b156fd1fcdc9231c0c (context), flemish-heritage-government-decree-2014/p-e0e66d658ac1d467a329734f (context), flemish-heritage-government-decree-2014/p-41a1f0bd522afebc50b1dc80 (cited), flemish-heritage-government-decree-2014/p-9eab03632a41c60c0d8d7f41 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-fc4916c8-bd92-4987-a25d-79b6e3f1aa4e","kind":"prohibition","title":"Standalone heritage authorization for listed structural works on protected monuments","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-95941c6eabb820cc45d941a7","versionId":"1455973","versionStart":"2023-01-01","quote":"De volgende handelingen aan of in beschermde monumenten kunnen niet worden aangevat zonder toelating van het agentschap of, zoals vermeld in artikel 6.4.4, § 1, eerste lid, van het Onroerenderfgoeddecreet van 12 juli 2013, van de erkende onroerenderfgoedgemeente:"},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-95941c6eabb820cc45d941a7","versionId":"1455973","versionStart":"2023-01-01","quote":"1° het plaatsen, slopen, verbouwen of heropbouwen van een constructie;"},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-95941c6eabb820cc45d941a7","versionId":"1455973","versionStart":"2023-01-01","quote":"2° het verwijderen, vervangen, wijzigen of verstevigen van constructieve elementen;"},{"id":"e4","sourceId":"flemish-heritage-decree-2013","passageId":"p-c8a4a3d264a87226098f1907","versionId":"1546587","versionStart":"2026-07-23","quote":"Handelingen aan of in beschermde goederen die door de Vlaamse Regering opgelijst zijn of die zijn opgenomen in het beschermingsbesluit waarvoor geen omgevingsvergunning of geen vergunning, geen toelating, geen machtiging, geen ontheffing of geen afwijking is vereist overeenkomstig het Bosdecreet van 13 juni 1990 of het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu, kunnen niet worden aangevat:"},{"id":"e5","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-49750c41df18e486690dea3e","versionId":"1303348","versionStart":"2017-01-01","quote":"Er is geen toelating vereist voor de uitvoering van handelingen aan of in beschermde goederen, als die handelingen uitdrukkelijk van toelating zijn vrijgesteld in een daarvoor opgestelde lijst die bij een overeenkomstig artikel 8.1.1 van het Onroerenderfgoeddecreet van 12 juli 2013 goedgekeurd beheersplan hoort."},{"id":"e6","sourceId":"flemish-heritage-decree-2013","passageId":"p-22bf7b174dcee510fb97a0a9","versionId":"1349502","versionStart":"2018-09-06","quote":"De sloop van een beschermd monument is verboden."},{"id":"e7","sourceId":"flemish-heritage-decree-2013","passageId":"p-22bf7b174dcee510fb97a0a9","versionId":"1349502","versionStart":"2018-09-06","quote":"De Vlaamse Regering kan een toelating verlenen voor de gedeeltelijke sloop van een beschermd monument en voor de gehele of gedeeltelijke sloop of voor het optrekken, plaatsen of herbouwen van een gebouw of constructie in een beschermd stads- en dorpsgezicht als dat de erfgoedwaarde ervan niet wezenlijk aantast."},{"id":"e8","sourceId":"flemish-heritage-decree-2013","passageId":"p-22bf7b174dcee510fb97a0a9","versionId":"1349502","versionStart":"2018-09-06","quote":"De Vlaamse Regering kan bij een wijziging van het besluit tot definitieve bescherming wegens een verplaatsing als vermeld in artikel 6.2.1, 2°, na de vaststelling van het besluit tot voorlopige wijziging een toelating verlenen voor de gehele sloop van een beschermd goed."},{"id":"e9","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-35603d55157c07652413cd83","versionId":"1255258","versionStart":"2015-01-01","quote":"In de voorlopige en definitieve beschermingsbesluiten voor monumenten, cultuurhistorische landschappen, archeologische sites en stads- en dorpsgezichten, wordt bij de gegevens zoals bepaald in artikel 6.1.4, § 2, 8° en 9° en art. 6.1.14, 8° en 9°, van het Onroerenderfgoeddecreet van 12 juli 2013, een lijst met toelatingsplichtige handelingen opgenomen. Onderafdeling 2 tot en met 7 van dit hoofdstuk zijn niet van toepassing op deze beschermde goederen."},{"id":"e10","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-fd3df827c718ed3bbcfbb248","versionId":"1538245","versionStart":"2026-02-06","quote":"Er is geen toelating vereist voor het onmiddellijk nemen van passende consolidatie- en beveiligingsmaatregelen in geval van nood."},{"id":"e11","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-fd3df827c718ed3bbcfbb248","versionId":"1538245","versionStart":"2026-02-06","quote":"Er is geen toelating vereist voor de handelingen die zijn opgelegd in een waarschuwing als vermeld in artikel 10, §2, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, als voldaan is aan al de volgende voorwaarden:"},{"id":"e12","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-fd3df827c718ed3bbcfbb248","versionId":"1538245","versionStart":"2026-02-06","quote":"1° de waarschuwing wordt gegeven door een toezichthouder van het agentschap, door een inspecteur Onroerend Erfgoed of door een toezichthouder van een erkende onroerenderfgoedgemeente, voor het grondgebied van die gemeente;"},{"id":"e13","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-fd3df827c718ed3bbcfbb248","versionId":"1538245","versionStart":"2026-02-06","quote":"2° de handelingen worden uitgevoerd volgens de voorwaarden en termijnen die zijn bepaald in de waarschuwing;"},{"id":"e14","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-fd3df827c718ed3bbcfbb248","versionId":"1538245","versionStart":"2026-02-06","quote":"3° de waarschuwing is nog niet ingetrokken en het voorwerp ervan is niet strijdig met publieke herstelmaatregelen als vermeld in artikel 2, 23°, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, of beveiligingsmaatregelen als vermeld in artikel 2, 10°, van het voormelde decreet."},{"id":"e15","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-fd3df827c718ed3bbcfbb248","versionId":"1538245","versionStart":"2026-02-06","quote":"Er is geen toelating vereist voor de handelingen die zijn opgelegd in een aanmaning als vermeld in artikel 49 van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, als voldaan is aan al de volgende voorwaarden:"},{"id":"e16","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-fd3df827c718ed3bbcfbb248","versionId":"1538245","versionStart":"2026-02-06","quote":"1° de aanmaning wordt gegeven door een inspecteur Onroerend Erfgoed of een andere bevoegde herstelinstantie;"},{"id":"e17","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-fd3df827c718ed3bbcfbb248","versionId":"1538245","versionStart":"2026-02-06","quote":"2° de handelingen worden uitgevoerd volgens de voorwaarden en termijnen die zijn bepaald in de aanmaning;"},{"id":"e18","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-fd3df827c718ed3bbcfbb248","versionId":"1538245","versionStart":"2026-02-06","quote":"3° de aanmaning is nog niet ingetrokken en het voorwerp ervan is niet strijdig met publieke herstelmaatregelen als vermeld in artikel 2, 23°, van het voormelde decreet, of beveiligingsmaatregelen als vermeld in artikel 2, 10°, van het voormelde decreet."},{"id":"e19","sourceId":"flemish-heritage-decree-2013","passageId":"p-19d077540184f88d01393560","versionId":"1507133","versionStart":"2026-04-01","quote":"In aanvulling van artikel 71, §2, derde lid, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023 is de uitvoering van publieke herstel- en beveiligings-maatregelen vrijgesteld van de vergunningen, toelatingen of machtigingen die zijn ingesteld door dit decreet of de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009."},{"id":"e20","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-108654efafecca40f6170072","versionId":"1255254","versionStart":"2015-01-01","quote":"Er is geen toelating vereist voor de uitvoering van regulier onderhoud van beschermde goederen."},{"id":"e21","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-41a1f0bd522afebc50b1dc80","versionId":"1497978","versionStart":"2025-01-01","quote":"24° regulier onderhoud: de preventieve en periodieke onderhoudswerken, gericht op het duurzaam in goede staat houden van een goed, die geen vervanging of wijziging van materiaal en uitvoeringstechniek impliceren en die geen negatieve impact op de erfgoedwaarde en geen impact op de bodem hebben;"}],"actor":{"text":"Person carrying out works on a protected monument","evidenceIds":["e1","e2","e3"]},"action":{"text":"Do not start the listed construction and structural works without authorization from the agency or the competent recognized heritage municipality, subject to the conditions and exemptions below. For demolition this authorization does not replace or override the stricter regime of Article 6.4.7 of the Heritage Decree.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"conditions":[{"text":"The intervention concerns a protected monument and falls within Article 6.2.4, first paragraph, point 1 (placing, demolishing, altering or rebuilding a construction) or point 2 (removing, replacing, changing or reinforcing structural elements). Demolition is listed in point 1; Article 6.4.7 adds stricter conditions to it.","evidenceIds":["e1","e2","e3","e6"]},{"text":"The protection decision for the monument does not contain its own list of acts that need authorization under Article 6.2.1 of the Government decree. If it does, subdivisions 2 to 7, which include Article 6.2.4, do not apply, and the list in that decision determines which acts need authorization (Heritage Decree Article 6.4.4, § 1).","evidenceIds":["e9","e4"]},{"text":"No environmental permit or separate permit, authorization, consent, exemption or derogation under the cited forest or nature-conservation legislation is required for the intervention.","evidenceIds":["e4"]}],"exceptions":[{"text":"No standalone heritage authorization is required where the specific intervention is expressly exempted in the list attached to an approved Article 8.1.1 management plan.","evidenceIds":["e5"]},{"text":"Regular maintenance (regulier onderhoud) of protected property needs no authorization (Government decree Article 6.1.4). It is limited to preventive and periodic works without replacement or change of material and execution technique, without negative impact on the heritage value and without impact on the soil.","evidenceIds":["e20","e21"]},{"text":"Emergency: no authorisation is required for immediately taking suitable consolidation and safety measures (Government decree Article 6.1.3, first paragraph).","evidenceIds":["e10"]},{"text":"Acts imposed in a warning (waarschuwing) under Article 10, § 2, of the Flemish Enforcement Framework Decree of 14 July 2023 need no authorisation if all conditions are met: an agency supervisor, a heritage inspector or, for its territory, a supervisor of a recognised heritage municipality gave it; the acts follow its conditions and periods; it is not withdrawn; and its object does not conflict with public restoration or safety measures.","evidenceIds":["e11","e12","e13","e14"]},{"text":"Acts imposed in a formal notice (aanmaning) under Article 49 of that Framework Decree need no authorisation if all conditions are met: a heritage inspector or another competent restoration authority gave it; the acts follow its conditions and periods; it is not withdrawn; and its object does not conflict with public restoration or safety measures.","evidenceIds":["e15","e16","e17","e18"]},{"text":"The execution of public restoration and safety measures is exempt from the authorisations created by the Immovable Heritage Decree (Article 11.1.1, § 1, second paragraph).","evidenceIds":["e19"]},{"text":"The separate Article 6.4.7 demolition regime remains applicable: partial demolition may be authorized if heritage value is not substantially impaired; whole demolition of protected property may be authorized in the specified definitive-protection modification for relocation after the preliminary modification decision. The statutory text identifies the Flemish Government; an ordinary authorization or management-plan exemption alone cannot displace this regime. Verify applicable delegation and permit procedure.","evidenceIds":["e6","e7","e8"]}],"timing":[{"text":"Obtain the applicable authorization before commencing the intervention.","evidenceIds":["e1"]}],"limitations":["Draft reading of archived Article 6.2.4. (Codex version 1455973; publisher start 2023-01-01T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required.","If another permit is required, apply the integrated heritage advice procedure under Heritage Decree Article 6.4.4 paragraphs 2–3 and Heritage Government Decree Article 6.3.1; the absence of a standalone authorization requirement does not remove heritage controls. This record covers only points 1 and 2, not the rest of Article 6.2.4.","For the specific demolition prohibition and statutory exceptions see existing proposition lk-a8c97d0c-df30-4dcf-bb6f-52bbaef1fe88. The identity of any delegated decision-maker must be checked before use.","Place of Article 6.2.4 in the subdivisions: the table of contents (Inhoudstafel) in the archived Codex file puts Article 6.2.1 and 6.2.2 in subdivision 1, Article 6.2.3 in subdivision 2, Article 6.2.4 in subdivision 3 and Articles 6.2.5 to 6.2.8 in subdivisions 4 to 7 of Chapter 6, section 2. Article 6.2.1 says \"of this chapter\"; section 2 is the only section of Chapter 6 with subdivisions numbered up to 7. The table of contents is not an indexed passage and is therefore not quoted as evidence.","Older protection decisions keep their legal force (Heritage Decree Article 12.3.2). That Article 6.2.4 applies to a monument whose decision has no list of its own follows from Article 6.2.1 by inference. Whether a list in a decision from before 1 January 2015 counts as a list under Article 6.2.1 is UNKNOWN. Read the protection decision first.","After emergency measures the rights holder or user must notify the damage and the measures without delay (Government decree Article 6.4.1); that duty is outside this record. Whether the general exemptions of Articles 6.1.3 and 6.1.4 also set aside the demolition regime of Article 6.4.7 is not settled by the text.","LR5 improvement 2026-12-23: condition on the protection decision with its own list (Article 6.2.1) and the exemptions of Articles 6.1.3 and 6.1.4 of the Government decree and Article 11.1.1 of the decree added, demolition no longer excluded from point 1, and links to the demolition and regular maintenance records added, after review claude-20261223-rv2d, package lp-28bb47730e0eca583acd6d39."],"relationships":[{"type":"DEPENDS_ON","target":"lk-a8c97d0c-df30-4dcf-bb6f-52bbaef1fe88","evidenceIds":["e6"],"note":"Demolition of a protected monument is prohibited save the authorisation routes of Article 6.4.7 stated in that record."},{"type":"DEPENDS_ON","target":"lk-381c19f8-e092-4d90-8f78-8058529949c4","evidenceIds":["e20"],"note":"That record states the scope of the regular maintenance exemption of Article 6.1.4."}]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-heritage-government-decree-2014 p-c8860d0190905c1e2f89a303 (cited by lk-0b160003-a110-4e16-8016-00000000ccb1, lk-d89b9b77-59d6-4b76-bafc-5b9423ab9d2d, lk-db025104-4dc2-417c-93c0-69111e7fc95d)

```text
Een premienemer kan in hetzelfde kalenderjaar voor hetzelfde beschermde goed, een erfgoedlandschap, of een deel ervan dat een opzichzelfstaand geheel vormt in aanmerking komen voor hoogstens één onderzoekspremie binnen elk van de volgende categorieën:
1° ...
2° historisch en historisch-archivalisch, bouwtechnisch, materiaaltechnisch, of stabiliteitstechnisch voorafgaand onderzoek, of archeologisch vooronderzoek;
3° voorafgaand onderzoek naar de kwaliteit van houtige beplanting met erfgoedwaarde en de groeiplaats ervan, met inbegrip van de analyse van de impact van geplande ingrepen;
4° bestemmings- en herbestemmingsonderzoek. Voor gebouwen van de rooms-katholieke eredienst, met uitzondering van de kathedralen, kan alleen een onderzoekspremie toegekend worden als ze in een actueel kerkenbeleidsplan aangewezen zijn voor ander gebruik dan de eredienst in de vorm van neven- of herbestemming;
5° het laten uitvoeren van een energieaudit van een beschermd monument.
De minister kan de nadere regels daarvoor bepalen.
```

### flemish-heritage-government-decree-2014 p-1c5fe1719a41a30b19368126 (cited by lk-0b160003-a110-4e16-8016-00000000ccb1, lk-d89b9b77-59d6-4b76-bafc-5b9423ab9d2d)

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

### flemish-heritage-government-decree-2014 p-7e02fb5b4a1c6816165d255c (context by lk-0b160003-a110-4e16-8016-00000000d5ad)

```text
Het ensemble is licht verstoord en het interieur is licht verstoord. OF
Het ensemble is volledig bewaard, maar het interieur van de meeste onderdelen van de site is verdwenen. OF
Het interieur van de meeste onderdelen van de site is bewaard, maar het ensemble is verdwenen.
4 Het ensemble is heel licht verstoord. De ingrepen in het interieur brengen het ensemble niet in het gedrang.
Het ensemble van de site is volledig bewaard met een deels verstoord interieur. OF
Het interieur van de meeste onderdelen van de site is bewaard, maar het ensemble is beperkt verstoord.
5 Het ensemble is volledig bewaard Het volledige interieur is bewaard.
Alle onderdelen van de site zijn bewaard én het interieur van de meeste gebouwen is behouden.
5° contextwaarde
Contextwaarde geeft aan in welke mate er tussen het onroerend goed en zijn directe of ruimere omgeving een sterke relatie is op landschappelijk, stedenbouwkundig of esthetisch vlak. Er wordt daarvoor gekeken naar de huidige context van het beschermde goed.
1 Ruimere omgeving heeft geen contextwaarde: de historische context is volledig verstoord.
2 De ruimere omgeving is deels aangetast.
3 De ruimere omgeving is niet aangetast, maar is ook niet uitgesproken waardeversterkend.
4 De ruimere omgeving ondersteunt de erfgoedwaarden van het beschermde goed.
5 De ruimere omgeving is waardeversterkend, heeft zelf erfgoedwaarden en is dus beschermd of beschermingswaardig.
```

### flemish-heritage-government-decree-2014 p-f711f36dd8a991feffb13f01 (cited by lk-0b160003-a110-4e16-8016-00000000d5ad)

```text
De minister kan overeenkomstig de bepalingen van dit besluit en binnen de perken van de daarvoor bestemde kredieten op de begroting van de Vlaamse Gemeenschap een projectsubsidie na een oproep toekennen.
De Belgische staat, federale instellingen, deelstaten en de Vlaamse Overheid, met uitzondering van de onderwijsinstellingen, komen niet aanmerking voor een projectsubsidie.
```

### flemish-heritage-government-decree-2014 p-6494cb0507b74b5a1c9b1320 (context by lk-0b160003-a110-4e16-8016-00000000d5ad)

```text
De minister kan na een projectoproep een projectsubsidie toekennen voor participatieve of sensibiliserende projecten, onderzoeksprojecten of projecten die passen binnen de beleidsdoelstellingen, vermeld in de beleidsnota Onroerend Erfgoed.
Een project heeft het Vlaamse Gewest als toepassingsgebied en heeft betrekking op het beleidsveld Onroerend Erfgoed.
Een subsidieaanvraag wordt ingediend bij het agentschap.
```

### flemish-heritage-government-decree-2014 p-41a1f0bd522afebc50b1dc80 (cited by lk-0b160003-a110-4e16-8016-00000000d5ad, lk-fc4916c8-bd92-4987-a25d-79b6e3f1aa4e)

```text
16° /1 natuurdomein: een terrein als vermeld in artikel 2, punt 55°, van het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu;
16° /2 onderhoudslogboek: een overzicht van de maatregelen die zijn genomen om onroerend erfgoed of erfgoedlandschappen in goede staat te behouden, te verbeteren of te ontwikkelen. Het onderhoudslogboek toont aan dat het consequent wordt beheerd, fysisch gezond blijft of gunstig evolueert. Het onderhoudslogboek:
a) bevat regelmatige toestandsrapporten;
b) interageert, in voorkomend geval, met de beheersdoelstellingen geformuleerd in een goedgekeurd beheersplan, en de richtlijnen, eenmalige en terugkerende maatregelen en werkzaamheden die met het oog daarop zijn voorzien;
c) is, als er geen goedgekeurd beheersplan voorhanden is, het referentiedocument en bevat altijd een toestandsrapport dat is opgemaakt aan het begin van de periode waarover wordt gerapporteerd, en een actueel toestandsrapport;
d) omvat, in het geval van open erfgoed, indicatoren die specifiek inspelen op de erkenningsvoorwaarden voor open erfgoed;
17° onderwijsgebouw: een onroerend goed dat op grond van zijn onderwijsbestemming vrijgesteld is van de onroerende voorheffing;
18° onroerenderfgoedactoren: de betrokkenen en belanghebbenden bij de zorg voor het onroerend erfgoed op het grondgebied van de gemeente;
19° ontwerper: de natuurlijke persoon of rechtspersoon die het ontwerp maakt van de werkzaamheden of diensten aan of in beschermde goederen of in erfgoedlandschappen, en ze begeleidt en controleert of het beheersplan opmaakt;
20° open erfgoed: een beschermd goed of een erfgoedlandschap, dat geheel of gedeeltelijk opengesteld wordt en als zodanig is erkend door het agentschap;
21° post: een gedetailleerde omschrijving per onderdeel van de te leveren goederen, diensten en te verrichten werkzaamheden;
22° premienemer: elkeen die opdrachtgever is van de werken of diensten, voorafgaande onderzoeken of de opmaak van het beheersplan en die de kosten ervan draagt;
22° /1 premie voor buitensporige opgravingskosten: een premie ter financiering van de buitensporige directe kosten van de verplichte en al uitgevoerde archeologische opgraving, zoals opgenomen in de archeologienota of de nota waarvan akte is genomen ter uitvoering van artikel 5.4.1 van het Onroerenderfgoeddecreet van 12 juli 2013;
23° premie voor archeologisch vooronderzoek met ingreep in de bodem: een premie ter financiering van verplicht uitgevoerd archeologisch vooronderzoek met ingreep in de bodem bij vergunningsplichtige ingrepen in de bodem zoals opgenomen in de toelating of in de archeologienota waarvan akte is genomen ter uitvoering van artikel 5.4.1 van het Onroerenderfgoeddecreet van 12 juli 2013;
24° regulier onderhoud: de preventieve en periodieke onderhoudswerken, gericht op het duurzaam in goede staat houden van een goed, die geen vervanging of wijziging van materiaal en uitvoeringstechniek impliceren en die geen negatieve impact op de erfgoedwaarde en geen impact op de bodem hebben;
24° /1 terrein beheerd ten behoeve van het natuurbehoud: een terrein dat beheerd wordt conform de bepalingen van hoofdstuk IIIbis van het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu;
25° toekenning: de officiële kennisgeving aan de premienemer van het ministerieel besluit waarbij het bedrag van de erfgoedpremie via oproep wordt vastgesteld;
25° /1 toestandsrapport: een rapport over de fysische staat van onroerend erfgoed of erfgoedlandschappen waaruit de vereiste beheersmaatregelen kunnen worden afgelezen. Een toestandsrapport kan evaluaties en beheersaanbevelingen bevatten. Het rapport wordt gestaafd met duidelijk beeldmateriaal;
26° uitvoerder: de natuurlijke persoon of rechtspersoon, die het beheer van of de werkzaamheden aan onroerend erfgoed en erfgoedlandschappen uitvoert;
27° voorafgaand onderzoek: elke vorm van voorbereidend onderzoek dat noodzakelijk is voor het kwaliteitsvolle beheer of de herwaardering van een beschermd goed of een erfgoedlandschap en waarvan verondersteld mag worden dat het buiten de gebruikelijke opdracht van een eventuele ontwerper valt, met inbegrip van de werkzaamheden die nodig zijn om dat onderzoek uit te voeren;
```

### flemish-heritage-government-decree-2014 p-9eab03632a41c60c0d8d7f41 (cited by lk-0b160003-a110-4e16-8016-00000000d5ad, lk-fc4916c8-bd92-4987-a25d-79b6e3f1aa4e)

```text
27° /1 Vlaamse overheid: de Vlaamse overheid vermeld in artikel I.3, 1°, van het Bestuursdecreet van 7 december 2018;
28° ZEN-erfgoed: beschermde onroerende goederen, erfgoedlandschappen of zelfstandige onderdelen ervan, die geen doorslaggevend economisch nut kunnen hebben of waarvan het beheer geen doorslaggevend economisch nut genereert.
```

### flemish-heritage-government-decree-2014 p-5e6a61260ee2c3beed4d76ce (context by lk-0b160003-a110-4e16-8016-00000000d5ad)

```text
De minister stelt de modellen van het herkenningsteken voor beschermde archeologische sites, beschermde monumenten, beschermde cultuurhistorische landschappen en beschermde stads- en dorpsgezichten vast.
De minister bepaalt de modaliteiten voor het verplicht aanbrengen van het herkenningsteken.
```

### flemish-heritage-subsidy-amendment-2026-04-03 p-576f7b8ec00a882e8d499a04 (context by lk-0b160003-a110-4e16-8016-00000000d5ad)

```text
Art. 29. Aan artikel 9 van hetzelfde besluit wordt een zesde lid toegevoegd, dat luidt als volgt:
"In afwijking van het eerste en tweede lid kan de samenwerkingsovereenkomst voor bijzondere opdrachten als vermeld in artikel 6, tweede lid van het decreet van 23 november 2023 specifieke subsidiepercentages en subsidiabele en niet-subsidiabele kosten bepalen.".
HOOFDSTUK 4. - Slotbepalingen
```

### flemish-heritage-subsidy-amendment-2026-04-03 p-7dd6385670316275e32659bc (cited by lk-0b160003-a110-4e16-8016-00000000d5ad)

```text
Art. 30. Op projectoproepen voor een projectsubsidie als vermeld in artikel 10.3.6 van het Onroerenderfgoedbesluit van 16 mei 2014, die gelanceerd zijn vóór de datum van inwerkingtreding van dit besluit, zijn de regels die golden voorafgaand aan die datum van toepassing.
```

### flemish-heritage-subsidy-amendment-2026-04-03 p-c21912fa6039338795468ed4 (context by lk-0b160003-a110-4e16-8016-00000000d5ad)

```text
Art. 31. Ontvankelijke premieaanvragen op basis van het Varenderfgoedbesluit van 27 november 2015, ingediend vóór de datum van inwerkingtreding van dit besluit, worden behandeld conform de regels die golden voorafgaand aan die datum.
```

### flemish-heritage-subsidy-amendment-2026-04-03 p-d371d3dc3db90efbb37f2f9c (cited by lk-0b160003-a110-4e16-8016-00000000d5ad)

```text
Art. 32. Dit besluit treedt in werking op 15 april 2026.
```

### flemish-heritage-subsidy-amendment-2026-04-03 p-5227b720824589aaaee1f0bc (context by lk-0b160003-a110-4e16-8016-00000000d5ad)

```text
Art. 33. De Vlaamse minister, bevoegd voor het onroerend erfgoed, is belast met de uitvoering van dit besluit.
```

### flemish-heritage-subsidy-amendment-2026-04-03 p-259e6fad83d32a0dd0b69d22 (context by lk-0b160003-a110-4e16-8016-00000000d5ad)

```text
Artikel 1. In hoofdstuk 10 van het Onroerenderfgoedbesluit van 16 mei 2014, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 2 september 2022, wordt het opschrift van afdeling 3 vervangen door wat volgt:
"Afdeling 3. Projectsubsidies via een oproep".
```

### flemish-heritage-subsidy-amendment-2026-04-03 p-996f5890128302222f49aea6 (cited by lk-0b160003-a110-4e16-8016-00000000d5ad)

```text
Art. 2. In artikel 10.3.1 van hetzelfde besluit worden de volgende wijzigingen aangebracht:
1° in het eerste lid worden tussen het woord "projectsubsidie" en het woord "toekennen" de woorden "na een oproep" ingevoegd;
2° in het tweede lid worden de woorden "en deelstaten" vervangen door de zinsnede ", deelstaten en de Vlaamse Overheid".
```

### flemish-heritage-subsidy-amendment-2026-04-03 p-418cf816393d93ea2e779dd6 (context by lk-0b160003-a110-4e16-8016-00000000d5ad)

```text
Art. 3. Artikel 10.3.2 van hetzelfde besluit, gewijzigd bij het besluit van de Vlaamse Regering van 20 april 2018, wordt vervangen door wat volgt:
"Art. 10.3.2. De minister kan na een projectoproep een projectsubsidie toekennen voor participatieve of sensibiliserende projecten, onderzoeksprojecten of projecten die passen binnen de beleidsdoelstellingen, vermeld in de beleidsnota Onroerend Erfgoed.
Een project heeft het Vlaamse Gewest als toepassingsgebied en heeft betrekking op het beleidsveld Onroerend Erfgoed.
Een subsidieaanvraag wordt ingediend bij het agentschap.".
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

### flemish-heritage-decree-2013 p-599a55e7444aeb15099e0677 (context by lk-bc275fe3-93fd-4853-ada6-d93d8f7a382e, lk-d2ea9027-e2dd-4cac-a4e5-08f7773a5b2e)

```text
De zakelijkrechthouders en de gebruikers van een archeologisch ensemble moeten het :
1° als een geheel bewaren;
2° in goede staat behouden;
3° beschikbaar houden voor wetenschappelijk onderzoek.
In afwijking van het eerste lid, 1°, mogen onderdelen van een archeologisch ensemble gedurende een periode van maximaal vijf jaar uit het archeologisch ensemble worden gelicht voor educatieve, wetenschappelijke of conservatiedoeleinden als daarvoor een schriftelijke overeenkomst is gesloten. De schriftelijke overeenkomst kan meermaals voor een periode van maximaal vijf jaar hernieuwd worden.
De zakelijkrechthouder die het beheer van een archeologisch ensemble toevertrouwt aan een erkend onroerenderfgoeddepot voldoet aan de verplichtingen, vermeld in het eerste lid.
De Vlaamse Regering kan de nadere regels daarvoor bepalen.
```

### flemish-heritage-government-decree-2014 p-74b10038dce24cfd9db04557 (context by lk-c6f284f3-f5f6-4d47-bd83-be86e8ea91fb)

```text
Uiterlijk op 30 april van het jaar waarin de ontvankelijke subsidieaanvraag is ingediend, beslist de minister over de toekenning van de subsidie.
Het agentschap brengt de erkende intergemeentelijke onroerenderfgoeddienst schriftelijk op de hoogte van de beslissing, vermeld in het eerste lid.
```

### flemish-heritage-government-decree-2014 p-798bdbf3d81c48168e9818bb (cited by lk-c6f284f3-f5f6-4d47-bd83-be86e8ea91fb)

```text
Uiterlijk op 1 november van het jaar waarin de subsidieaanvraag is goedgekeurd, ondertekenen het agentschap en de erkende intergemeentelijke onroerenderfgoeddienst waaraan de subsidie is toegekend een samenwerkingsovereenkomst.
De samenwerkingsovereenkomst bevat minstens de volgende elementen:
1° het bedrag van de jaarlijkse subsidie;
2° de looptijd;
3° de rapporteringsverplichtingen met het oog op het jaarlijkse toezicht, vermeld in artikel 10.1.12;
4° de rapporteringsverplichtingen met het oog op de driejaarlijkse evaluatie, vermeld in artikel 10.1.13;
5° een afsprakennota met de te bereiken doelstellingen;
6° de uiterste indieningsdata voor het tussentijds inhoudelijk rapport en het inhoudelijk eindrapport vermeld in artikel 10.1.13.
```

### flemish-heritage-government-decree-2014 p-703e5af54f6932e46926809c (context by lk-c6f284f3-f5f6-4d47-bd83-be86e8ea91fb)

```text
De jaarlijkse subsidie bedraagt 120.000 euro en omvat personeelsmiddelen voor eigen personeel.
```

### flemish-heritage-local-policy-amendment-2022-09-02 p-31655195145a0f4e0b2e61b2 (context by lk-c6f284f3-f5f6-4d47-bd83-be86e8ea91fb)

```text
Artikel 91. ( 01/01/2023 - ... )
De bijkomende subsidiëring voor een intergemeentelijke onroerenderfgoeddienst vermeld in artikel 10.1.10, tweede lid, 3° van het Onroerenderfgoedbesluit van 16 mei 2014, zoals gewijzigd door het besluit van de Vlaamse Regering van 14 december 2018, vervalt vanaf het werkingsjaar dat een of meer onroerenderfgoedgemeenten binnen het werkingsgebied van de intergemeentelijke onroerenderfgoeddienst een subsidie ontvangen op basis van een samenwerkingsovereenkomst zoals vermeld in artikel 10.1.1, eerste lid, 1° van het Onroerenderfgoeddecreet van 12 juli 2013.
```

### flemish-heritage-local-policy-amendment-2022-09-02 p-3cf81165dfd58070517cc72a (cited by lk-c6f284f3-f5f6-4d47-bd83-be86e8ea91fb)

```text
Artikel 92. ( 01/01/2023 - ... )
Tot 1 januari 2027 zijn op erkende intergemeentelijke onroerenderfgoeddiensten die zijn erkend vóór 1 januari 2026 of een lopende samenwerkingsovereenkomst hebben afgesloten vóór 1 januari 2026, de bepalingen met betrekking tot de erkenning en subsidiëring van intergemeentelijke onroerenderfgoeddiensten van toepassing zoals die golden op het moment van de erkenning of het afsluiten van de samenwerkingsovereenkomst.
```

### flemish-heritage-local-policy-amendment-2022-09-02 p-ef22941f26e87e0ccd86ac9a (context by lk-c6f284f3-f5f6-4d47-bd83-be86e8ea91fb)

```text
Artikel 93. ( 01/01/2023 - ... )
Het decreet van 10 juni 2022 tot wijziging van het Onroerenderfgoeddecreet van 12 juli 2013, wat betreft de uitvoering van de visienota lokaal erfgoedbeleid en de toekenning van beboetingsbevoegdheid aan de gewestelijke beboetingsentiteit treedt in werking op 1 januari 2023, met uitzondering van artikel 2, 2°, artikel 41, 42, 44, 2°, artikel 45, 46, 2°, 47, 48, 49, 50, 51 en 52 die in werking treden tien dagen na de dag van de bekendmaking van dit besluit in het Belgisch Staatsblad.
```

### flemish-heritage-local-policy-amendment-2022-09-02 p-f0e19be061680559dd408790 (context by lk-c6f284f3-f5f6-4d47-bd83-be86e8ea91fb)

```text
Artikel 49. ( 01/01/2026 - ... )
In artikel 10.1.8 van hetzelfde besluit, gewijzigd bij besluit van de Vlaamse Regering van 14 december 2018 wordt het eerste lid vervangen door wat volgt:
"Uiterlijk op 30 april van het jaar waarin de ontvankelijke subsidieaanvraag is ingediend, beslist de minister over de toekenning van de subsidie.".
```

### flemish-heritage-local-policy-amendment-2022-09-02 p-b44c23cdf510e2307dde0886 (cited by lk-c6f284f3-f5f6-4d47-bd83-be86e8ea91fb)

```text
Artikel 50. ( 01/01/2026 - ... )
In artikel 10.1.9 van hetzelfde besluit, gewijzigd bij het besluit van de Vlaamse Regering van 14 december 2018, worden de volgende wijzigingen aangebracht:
1° in het eerste lid wordt de datum "15 oktober" vervangen door de datum "1 november";
2° in het tweede lid wordt een punt 6° toegevoegd, dat luidt als volgt:
"6° de uiterste indieningsdata voor het tussentijds inhoudelijk rapport en het inhoudelijk eindrapport vermeld in artikel 10.1.13".
```

### flemish-heritage-local-policy-amendment-2022-09-02 p-f8829b57b2e8fdae18d88b65 (context by lk-c6f284f3-f5f6-4d47-bd83-be86e8ea91fb)

```text
Artikel 51. ( 01/01/2026 - ... )
```

### flemish-heritage-local-policy-amendment-2022-09-02 p-4307bba4e6b3180e441d2cee (cited by lk-c6f284f3-f5f6-4d47-bd83-be86e8ea91fb)

```text
Artikel 94. ( 01/01/2023 - ... )
Dit besluit treedt in werking op 1 januari 2023, met uitzondering van:
a) artikel 11 tot en met 18 en artikel 46 tot en met 54 die in werking treden op 1 januari 2026;
b) artikel 80 tot en met 84 die in werking treden tien dagen na de dag van de bekendmaking van dit besluit in het Belgisch Staatsblad.
```

### flemish-heritage-local-policy-amendment-2022-09-02 p-d4e0a5aac38050c91ea89027 (context by lk-c6f284f3-f5f6-4d47-bd83-be86e8ea91fb)

```text
Artikel 95. ( 01/01/2023 - ... )
```

### flemish-heritage-government-decree-2014 p-4bfb23d3c2d746b86d67265e (context by lk-c7a8b27b-5dcd-42e5-b10d-285c86ed75db)

```text
§12. Toezichthouders, met inbegrip van de toezichthouders vermeld in artikel 107, eerste lid, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, volgen bijscholing voor de onderwerpen, vermeld in paragraaf 2, eerste lid, 1° tot en met 6°, als ze daarvoor worden opgeroepen door het Agentschap Justitie en Handhaving of het agentschap.
Deze paragraaf is niet van toepassing op de personeelsleden van het operationele kader van de politiediensten, vermeld in artikel 2 van de wet op het politieambt van 5 augustus 1992.
```

### flemish-heritage-government-decree-2014 p-0ac0c9d5859e2ebfe4c8210b (cited by lk-c7a8b27b-5dcd-42e5-b10d-285c86ed75db)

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

### flemish-heritage-government-decree-2014 p-3528b61912dac75c02e06467 (context by lk-c7a8b27b-5dcd-42e5-b10d-285c86ed75db)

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

### flemish-heritage-government-decree-2014 p-d9c2c16004c48336cd251d0d (context by lk-c7a8b27b-5dcd-42e5-b10d-285c86ed75db)

```text
Na afloop van de werken of diensten bezorgt de premienemer het agentschap een gedocumenteerd overzicht van de uitgevoerde werken of diensten en vraagt hij schriftelijk of via het daarvoor voorziene digitale platform de uitbetaling van de premie. De premienemer voegt bij de aanvraag in voorkomend geval de nodige betalingsbewijzen die aantonen dat de werken of diensten die in aanmerking komen voor de premie, volledig betaald zijn.
Na controle van de ingediende stukken en van de uitgevoerde werken of diensten door het agentschap wordt de erfgoedpremie uitbetaald.
Als de aanvraag tot uitbetaling onvolledig is of geen onderzoek ten gronde toelaat, kan het agentschap binnen een termijn van 60 dagen, die ingaat op de dag na de dag waarop de aanvraag tot uitbetaling is ingediend, de aanvrager schriftelijk of via het daarvoor voorziene digitale platform vragen om de ontbrekende gegevens of documenten bij de aanvraag te voegen, en de termijn bepalen waarbinnen dat moet gebeuren. Als de aanvrager nalaat binnen deze termijn de ontbrekende gegevens of documenten bij te voegen, wordt de aanvraag geacht te zijn geweigerd. Het agentschap brengt de aanvrager hiervan schriftelijk of via het daarvoor voorziene digitale platform op de hoogte.
Als de uitgevoerde werken of diensten niet worden aanvaard, wordt gemeld waarom de uitbetaling wordt geweigerd. Het agentschap brengt de aanvrager schriftelijk of via het daarvoor voorziene digitale platform op de hoogte van de beslissing.
```

### flemish-heritage-government-decree-2014 p-3641d4eee29f1692eb6fa4f5 (cited by lk-c7a8b27b-5dcd-42e5-b10d-285c86ed75db)

```text
De minister kan een erfgoedpremie via oproep toekennen. Projecten worden geselecteerd via een preselectieronde met een jury waarna de geselecteerden een premiedossier kunnen indienen.
Enkel onroerend erfgoed dat in zijn totaliteit beschermd is, komt hiervoor in aanmerking.
De erfgoedpremie via oproep wordt berekend op de aanvaardbare kostenraming met toepassing van de premiepercentages, vermeld in onderafdeling 5.
In afwijking van artikel 11.2.1, eerste lid, kunnen energiebesparende maatregelen, beveiligingswerkzaamheden en werken of diensten die opgelegd zijn door andere regelgeving of bijdragen aan de doelstelling, vermeld in de oproep ook in aanmerking komen voor een erfgoedpremie via oproep als dit bepaald is in de oproep en als voldaan is aan de voorwaarden daarin.
```

### flemish-heritage-government-decree-2014 p-f31a7d404c83790e195858ed (context by lk-c7a8b27b-5dcd-42e5-b10d-285c86ed75db)

```text
Het saldo van de erfgoedpremie kan, nadat de premienemer daar schriftelijk of via het daarvoor voorziene digitale platform toe verzoekt, worden uitbetaald nadat hij het agentschap in het bezit heeft gesteld van:
1° een eindverslag dat, als dat van toepassing is, de volgende documenten bevat:
a) de werfverslagen;
b) het proces-verbaal van de oplevering, aangevuld met een evaluatief relaas van de wijze waarop de aannemers de werken of diensten hebben uitgevoerd;
c) de resultaten of verslagen van onderzoeken, analyses en controles, uitgevoerd tijdens en na de werken;
d) een vergelijkend fotografisch verslag;
e) een opgave van de ontwerper(s), de hoofdaannemer en de onderaannemers met vermelding van de uitgevoerde werken of diensten en contactgegevens;
f) de richtlijnen voor verder beheer en onderhoud met het oog op de opgelegde toestandsrapporten;
g) de as-builtattesten, vermeld in artikel 4.2.9 van de Vlaamse Codex Ruimtelijke Ordening;
h) een beknopte toelichting bij de uitgevoerde werken of diensten en de verwerkte materialen die niet in het premiedossier opgenomen waren;
i) productfiches van de aangewende materialen die niet in het premiedossier vermeld waren;
2° een afrekening, die volgens post gerelateerd is aan de kostenraming;
3° betalingsbewijzen die aantonen dat de werken of diensten die in aanmerking komen voor de erfgoedpremie volledig betaald zijn.
4° als een aanvullende premie van 10%, als vermeld in artikel 11.2.12, § 1, werd toegekend, een uittreksel van een onderhoudslogboek dat betrekking heeft op de periode tussen de aanvraag en de toekenning van de premie.
In de oproep kan de minister de nadere regels voor de inhoud van de in te dienen documenten bepalen.
Na controle van de ingediende stukken en de uitgevoerde werken of diensten door het agentschap wordt de erfgoedpremie, in geval van akkoord, uitbetaald.
Als de aanvraag tot uitbetaling onvolledig is of geen onderzoek ten gronde toelaat, kan het agentschap binnen een termijn van 60 dagen, die ingaat op de dag na de dag waarop de aanvraag tot uitbetaling is ingediend, de aanvrager schriftelijk of via het daarvoor voorziene digitale platform vragen om de ontbrekende gegevens of documenten bij de aanvraag te voegen, en de termijn bepalen waarbinnen dat moet gebeuren. Als de aanvrager nalaat binnen deze termijn de ontbrekende gegevens of documenten bij te voegen, wordt de aanvraag geacht te zijn geweigerd. Het agentschap brengt de aanvrager hiervan schriftelijk of via het daarvoor voorziene digitale platform op de hoogte.
Als de uitgevoerde werken of diensten niet worden aanvaard, wordt gemeld waarom de uitbetaling wordt geweigerd. Het agentschap brengt de aanvrager schriftelijk of via het daarvoor voorziene digitale platform op de hoogte van de beslissing.
```

### flemish-heritage-government-decree-2014 p-f4a8fd9f820797d657e666aa (context by lk-c7a8b27b-5dcd-42e5-b10d-285c86ed75db)

```text
Overeenkomstig de door de Vlaamse Regering vastgelegde oproepenkalender en thema's lanceert de minister oproepen als vermeld in artikel 11.2.27. De oproep wordt minstens bekendgemaakt op de website van het agentschap.
De oproep bevat de volgende elementen:
1° het thema, de doelstelling en de doelgroep van de oproep;
2° het totaalbudget en in voorkomend geval, afwijkende premiepercentages;
3° de verdeelwijze van het totaalbudget onder de geselecteerde projecten;
4° de volgende elementen van de aanvraag- en selectieprocedure:
a) de indieningstermijnen voor het preselectie- en premiedossier;
b) de maximale uitvoeringstermijn van het project;
c) het minimumbedrag van de aanvaardbare kostenraming en, in voorkomend geval, het maximumbedrag van de aanvaardbare kostenraming;
d) de deelnemingsvoorwaarden, eventueel aangevuld met bijkomende voorwaarden;
e) de beoordelingscriteria, eventueel aangevuld met bijkomende criteria;
f) de dossiersamenstelling van het preselectiedossier, het premiedossier en de uitbetalingsaanvraag;
g) de selectieprocedure, de samenstelling en de nadere regels over de werking en organisatie van de jury.
```

### flemish-heritage-government-decree-2014 p-1215e3a1308454601fa32964 (cited by lk-c7a8b27b-5dcd-42e5-b10d-285c86ed75db)

```text
De premienemer dient uiterlijk op de indieningsdatum bepaald in de oproep een preselectiedossier schriftelijk of via het daarvoor voorziene digitale platform in bij het agentschap.
Het preselectiedossier bevat minstens al de volgende elementen:
1° een volledig ingevuld en ondertekend aanvraagformulier dat ter beschikking wordt gesteld op de website van het agentschap;
2° een conceptnota waaruit blijkt dat het aanvraagdossier voldoet aan de deelnemingsvoorwaarden en beoordelingscriteria in de oproep;
3° een globale kostenraming;
4° in voorkomend geval, de bijkomende documenten opgesomd in de dossiersamenstelling in de oproep.
Het agentschap gaat na of het preselectiedossier voldoet aan de deelnemingsvoorwaarden. Als niet is voldaan aan de deelnemingsvoorwaarden brengt het agentschap de aanvrager hiervan schriftelijk of via het daarvoor voorziene digitale platform op de hoogte.
De preselectiedossiers die voldoen aan de deelnemingsvoorwaarden worden conform artikel 11.2.27/4 voor advies voorgelegd aan een jury.
De minister beslist op basis van het juryadvies welke projecten geselecteerd zijn om een premiedossier overeenkomstig artikel 11.2.28 in te dienen. De beslissing vermeldt de eventuele aanbevelingen of opmerkingen per project. Het agentschap brengt, na mededeling door de minister aan de Vlaamse Regering, de aanvragers schriftelijk of via het daarvoor voorziene digitale platform op de hoogte van de beslissing.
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

### flemish-heritage-decree-2013 p-64a05b61f35f712f41fc4c7b (context by lk-d2ea9027-e2dd-4cac-a4e5-08f7773a5b2e)

```text
Meerjarige subsidiëringsovereenkomsten als vermeld in artikel 11, § 8, tweede lid, van het decreet van 3 maart 1976 tot bescherming van monumenten en stads- en dorpsgezichten en gesloten uiterlijk op 31 december 2014 overeenkomstig afdeling VI/1 van het besluit van de Vlaamse Regering van 14 december 2001 houdende vaststelling van het premiestelsel voor restauratiewerkzaamheden aan beschermde monumenten, kunnen in onderlinge overeenstemming gewijzigd worden door middel van addenda en dit overeenkomstig de regels die golden voor de inwerkingtreding van het Onroerenderfgoeddecreet van 12 juli 2013.
```

### flemish-heritage-decree-2013 p-aa34c82f470db31d95918690 (cited by lk-d2ea9027-e2dd-4cac-a4e5-08f7773a5b2e)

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

### flemish-heritage-government-decree-2014 p-1630428b25bdd5e30024f680 (context by lk-d32678bd-2572-42d5-a603-1fb05b0a8662, lk-fc4916c8-bd92-4987-a25d-79b6e3f1aa4e)

```text
...
```

### flemish-heritage-government-decree-2014 p-fd3df827c718ed3bbcfbb248 (cited by lk-d32678bd-2572-42d5-a603-1fb05b0a8662, lk-fc4916c8-bd92-4987-a25d-79b6e3f1aa4e)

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

### flemish-heritage-government-decree-2014 p-80c3fbcd1070b220773e85f6 (context by lk-d32678bd-2572-42d5-a603-1fb05b0a8662, lk-fc4916c8-bd92-4987-a25d-79b6e3f1aa4e)

```text
Toezichthouders sturen een afschrift van hun processen-verbaal en verslagen van vaststelling naar het agentschap en de gemeente op het grondgebied waarvan de vaststellingen betrekking hebben.
Toezichthouders sturen een afschrift van de waarschuwing, vermeld in artikel 10, §2, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, naar het agentschap en de bevoegde herstelinstanties.
```

### flemish-heritage-decree-2013 p-dd1e8ee285a00447388ea706 (context by lk-d32678bd-2572-42d5-a603-1fb05b0a8662, lk-fc4916c8-bd92-4987-a25d-79b6e3f1aa4e)

```text
...
```

### flemish-heritage-decree-2013 p-19d077540184f88d01393560 (cited by lk-d32678bd-2572-42d5-a603-1fb05b0a8662, lk-fc4916c8-bd92-4987-a25d-79b6e3f1aa4e)

```text
§1. Het Kaderdecreet Vlaamse Handhaving van 14 juli 2023 is, met inbegrip van hoofdstuk 10, afdeling 2, 3, 4, 6, 8, 9, 10, 11, 12 en 13, van toepassing op dit hoofdstuk.
In aanvulling van artikel 71, §2, derde lid, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023 is de uitvoering van publieke herstel- en beveiligings-maatregelen vrijgesteld van de vergunningen, toelatingen of machtigingen die zijn ingesteld door dit decreet of de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009.
```

### flemish-heritage-decree-2013 p-58ea3c205f885b4950db4dc7 (context by lk-d32678bd-2572-42d5-a603-1fb05b0a8662, lk-fc4916c8-bd92-4987-a25d-79b6e3f1aa4e)

```text
§2. De uitvoering van handelingen conform de maatregelen die zijn besloten in een herstelschikking, kan nooit leiden tot het verval van het recht om voor de voormelde handelingen een premie aan te vragen volgens de normaal geldende regels.
```

### flemish-heritage-government-decree-2014 p-bdd17017c1f2f5d86bccb926 (context by lk-d834f2a6-17e0-4623-90e7-124a3cdadfc5)

```text
...
```

### flemish-heritage-government-decree-2014 p-4ae70e6a17960a6029a6dd71 (cited by lk-d834f2a6-17e0-4623-90e7-124a3cdadfc5)

```text
De aanvraag van een toelating voor handelingen aan of in beschermde goederen, vermeld in artikel 6.3.1, tweede lid, wordt schriftelijk of via het daarvoor voorziene digitale platform ingediend bij het agentschap of, in voorkomend geval, bij het college van burgemeester en schepenen van de erkende onroerenderfgoedgemeente waar het beschermde goed ligt.
Als de aanvraag, vermeld in het eerste lid, betrekking heeft op handelingen aan of in beschermde goederen op percelen die op het grondgebied van verschillende gemeenten liggen, dient de aanvrager ze in bij het agentschap.
De aanvraag bevat minstens al de volgende elementen:
1° een volledig ingevuld en ondertekend aanvraagformulier dat ter beschikking wordt gesteld op de website van het agentschap;
2° een beschrijving van de huidige staat van het goed;
3° een beschrijving van de geplande handelingen;
4° een motivering van de geplande handelingen, die in voorkomend geval uitlegt hoe die handelingen voortbouwen op het goedgekeurde beheersplan;
5° de vermelding van de vermoedelijke datum van het begin en het einde van de handelingen.
```

### flemish-heritage-government-decree-2014 p-805fbfb4f46c6145ebb86833 (context by lk-d834f2a6-17e0-4623-90e7-124a3cdadfc5)

```text
Het agentschap of, in voorkomend geval, de erkende onroerenderfgoedgemeente gaat na of voldaan is aan alle voorwaarden, vermeld in artikel 6.3.2, en of de dossiergegevens een onderzoek ten gronde toelaten.
Als de aanvraag onvolledig is of geen onderzoek ten gronde toelaat, kan het agentschap of, in voorkomend geval, de erkende onroerenderfgoedgemeente binnen een termijn van twintig dagen, die ingaat op de dag na de dag waarop de aanvraag is ingediend, de aanvrager schriftelijk of via het daarvoor voorziene digitale platform vragen om de ontbrekende gegevens of documenten bij de aanvraag te voegen, en de termijn bepalen waarbinnen dat moet gebeuren. Als de aanvrager nalaat binnen deze termijn de ontbrekende gegevens of documenten bij te voegen, wordt de toelating geacht te zijn geweigerd. Het agentschap of, in voorkomend geval, de erkende onroerenderfgoedgemeente brengt de aanvrager hiervan schriftelijk of via het daarvoor voorziene digitale platform op de hoogte.
```

### flemish-heritage-government-decree-2014 p-e60c57b5c54c6146e56e8d18 (context by lk-d834f2a6-17e0-4623-90e7-124a3cdadfc5)

```text
Het beroepschrift wordt schriftelijk ingediend binnen een termijn van dertig dagen, die ingaat op de dag na de kennisgeving van de beslissing van het agentschap of, in voorkomend geval, van de erkende onroerenderfgoedgemeente over:
1° het weigeren van een toelating voor archeologisch vooronderzoek met ingreep in de bodem of het koppelen van voorwaarden daaraan;
2° het akte nemen van de archeologienota, het niet akte nemen daarvan of het koppelen van voorwaarden daaraan;
3° het akte nemen van de nota, het niet akte nemen daarvan of het koppelen van voorwaarden daaraan;
4° het weigeren van een toelating voor een archeologisch vooronderzoek met ingreep in de bodem of een archeologische opgraving met het oog op wetenschappelijke vraagstellingen of het koppelen van voorwaarden daaraan.
Het beroepschrift bestaat minstens uit een gemotiveerd verzoekschrift met vermelding van de datum en het referentienummer van de bestreden beslissing.
Het beroepschrift wordt gedagtekend en ondertekend door de indiener van het beroep of door zijn raadsman. Als de woonplaatskeuze wordt gedaan bij de raadsman van de indiener van het beroep, wordt dat ook in het beroepschrift aangegeven.
De indiener van het beroep kan bij het beroepschrift de bewijsstukken voegen die hij nodig acht. De bewijsstukken worden door de indiener van het beroep gebundeld en op een inventaris ingeschreven.
```

### flemish-heritage-government-decree-2014 p-0e5a990d3a474372ddb8b232 (cited by lk-d834f2a6-17e0-4623-90e7-124a3cdadfc5)

```text
Als voor de handelingen aan of in beschermde goederen een omgevingsvergunning voor stedenbouwkundige handelingen of voor het verkavelen van gronden, een omgevingsvergunning voor de exploitatie van een gedeelde inrichting of activiteit, een vergunning, toelating, machtiging, ontheffing of afwijking overeenkomstig de bepalingen van het Bosdecreet van 13 juni 1990, het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu of het decreet van 25 april 2014 betreffende de omgevingsvergunning vereist is, wordt de aanvraag van een toelating ingediend en behandeld volgens de procedure vermeld in artikel 6.4.4, § 2 en § 3, van het Onroerenderfgoeddecreet van 12 juli 2013.
Als voor de handelingen aan of in beschermde goederen geen omgevingsvergunning, geen vergunning, geen toelating, geen machtiging, geen ontheffing of geen afwijking zoals vermeld in het eerste lid vereist is, wordt de aanvraag van een toelating voor handelingen aan of in beschermde monumenten, beschermde cultuurhistorische landschappen of beschermde archeologische sites ingediend en behandeld volgens de procedure vermeld in artikel 6.3.2 tot en met 6.3.11 van dit besluit.
```

### flemish-heritage-government-decree-2014 p-366c27092409ec55fde17112 (context by lk-d834f2a6-17e0-4623-90e7-124a3cdadfc5)

```text
De aanvrager mag alleen gebruik maken van de toelating, als hij niet binnen een termijn van dertig dagen, die ingaat op de dag na de dag van aanplakking of op de dag na de dag waarop de laatste belanghebbende de mededeling, vermeld in artikel 6.3.7, 2°, heeft ontvangen, op de hoogte is gebracht van de instelling van een schorsend administratief beroep, als vermeld in artikel 6.3.14.
```

### flemish-heritage-government-decree-2014 p-77f01e3be6e73ec8d363d6ec (context by lk-d834f2a6-17e0-4623-90e7-124a3cdadfc5, lk-e1a89dfb-b2c4-4d3a-a587-014436391b5b)

```text
Binnen een ordetermijn van tien dagen, die ingaat op de dag na de datum van de beslissing of de dag na het verstrijken van de termijn, vermeld in artikel 6.3.20, bezorgt de minister een afschrift van de beslissing per beveiligde zending aan de indiener van het beroep en aan de aanvrager, als het beroep niet door hem is ingesteld, en neemt die beslissing op in de databank van toelatingen en adviezen, vermeld in artikel 6.5.1.
```

### flemish-heritage-government-decree-2014 p-e4e7c7b945e986d367a33cf4 (cited by lk-d834f2a6-17e0-4623-90e7-124a3cdadfc5, lk-e1a89dfb-b2c4-4d3a-a587-014436391b5b)

```text
Voor handelingen aan of in beschermde stads- of dorpsgezichten, als vermeld in artikel 6.2.5 of het beschermingsbesluit die zichtbaar zijn vanaf de openbare weg en niet zijn vrijgesteld van toelating of melding in een goedgekeurd beheersplan als vermeld in artikel 8.1.4, § 1, eerste lid, 9° wordt schriftelijk of via het daartoe voorziene digitale platform een melding ingediend bij het college van burgemeester en schepenen.
Die handelingen mogen worden aangevat vanaf de dertigste dag na de datum van de melding in het eerste lid, behalve als het college van burgemeester en schepenen de aanmelder voordien per beveiligde zending of via het daartoe voorziene digitale platform op de hoogte brengt dat de aangemelde handelingen van die aard zijn dat ze de wezenlijke eigenschappen van het beschermde stads- of dorpsgezicht verstoren.
Tenzij het gaat om een erkende onroerenderfgoedgemeente, bezorgt het college van burgemeester en schepenen onverwijld na de kennisgeving vermeld in het tweede lid de melding aan het agentschap. Het agentschap of de erkende onroerenderfgoedgemeente behandelt de melding als een toelating overeenkomstig artikel 6.3.2 tot en met 6.3.11. De termijn van behandeling vermeld in artikel 6.3.5, eerste lid gaat in op de dag waarop de melding, vermeld in het eerste lid, is doorgestuurd naar het agentschap, of in voorkomend geval, vanaf de dag waarop het college van burgemeester en schepenen van de erkende onroerenderfgoedgemeente de kennisgeving vermeld in het tweede lid heeft verstuurd aan de aanmelder. De handelingen kunnen slechts worden aangevat nadat het agentschap of in voorkomend geval de erkende onroerenderfgoedgemeente een toelating heeft verleend.
De melding, vermeld in het eerste lid, bestaat minstens uit al de volgende elementen:
1° een volledig ingevuld en ondertekend meldingsformulier dat ter beschikking wordt gesteld op de website van het agentschap of via het daartoe voorziene digitale platform;
2° een beschrijving van de huidige staat van het goed;
3° een beschrijving van de geplande handelingen;
4° een motivering van de geplande handelingen, die in voorkomend geval uitlegt hoe die handelingen voortbouwen op het goedgekeurde beheersplan;
5° de vermelding van de vermoedelijke datum van het begin en het einde van de handelingen.
De melding, vermeld in het eerste lid, wordt in voorkomend geval geïntegreerd in de stedenbouwkundige melding, vermeld in artikel 4.2.2 van de VCRO.
Om een gebouw of een constructie in een beschermd stads- of dorpsgezicht volledig of gedeeltelijk te slopen, op te trekken, te plaatsen of te herbouwen wordt een toelating gevraagd conform artikel 6.3.2 tot en met 6.3.11.
```

### flemish-heritage-government-decree-2014 p-f111b6cde5f7ee1fe48ea4be (context by lk-d834f2a6-17e0-4623-90e7-124a3cdadfc5, lk-e1a89dfb-b2c4-4d3a-a587-014436391b5b)

```text
Het agentschap stelt een databank van adviezen en beslissingen over aanvragen tot het verkrijgen van een toelating digitaal beschikbaar. Die databank bevat:
1° de adviezen van het agentschap over aanvragen tot het verkrijgen van een toelating voor handelingen aan of in beschermde goederen, waarvoor met toepassing van de VCRO, het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, het Bosdecreet van 13 juni 1990 of het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu ook een vergunning, toelating, machtiging, ontheffing of afwijking hoeft te worden aangevraagd, verleend in eerste administratieve aanleg;
2° de adviezen van de Commissie over aanvragen tot het verkrijgen van een toelating voor handelingen aan of in beschermde goederen, waarvoor met toepassing van de VCRO, het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, het Bosdecreet van 13 juni 1990 of het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu geen vergunning, toelating, machtiging, ontheffing of afwijking hoeft te worden aangevraagd, in voorkomend geval verleend in beroep;
3° de adviezen van de Commissie over aanvragen tot het verkrijgen van een toelating voor handelingen aan of in beschermde goederen, waarvoor met toepassing van de VCRO, het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, het Bosdecreet van 13 juni 1990 of het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu ook een vergunning, toelating, machtiging, ontheffing of afwijking hoeft te worden aangevraagd, in voorkomend geval verleend in beroep;
4° de beslissingen over aanvragen tot het verkrijgen van een toelating voor handelingen aan of in beschermde goederen waarvoor met toepassing van de VCRO, het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, het Bosdecreet van 13 juni 1990 of het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu geen vergunning, toelating, machtiging, ontheffing of afwijking hoeft te worden aangevraagd;
5° de in beroep genomen beslissingen over aanvragen tot het verkrijgen van een toelating voor handelingen aan of in beschermde goederen waarvoor met toepassing van de VCRO, het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, het Bosdecreet van 13 juni 1990 of het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu geen vergunning, toelating, machtiging, ontheffing of afwijking hoeft te worden aangevraagd;
6° de beslissingen over aanvragen tot het verkrijgen van een toelating voor handelingen aan een onroerend goed dat is opgenomen in een vastgestelde inventaris als vermeld in artikel 4.1.1, eerste lid, 3° of 4°, van het Onroerenderfgoeddecreet van 12 juli 2013;
7° de adviezen vermeld in artikel 4.2.14 van dit besluit over handelingen aan een onroerend goed dat is opgenomen in een vastgestelde inventaris als vermeld in artikel 4.1.1, eerste lid, 3° of 4°, van het Onroerenderfgoeddecreet van 12 juli 2013.
```

### flemish-heritage-decree-2013 p-c8a4a3d264a87226098f1907 (cited by lk-d834f2a6-17e0-4623-90e7-124a3cdadfc5, lk-e1a89dfb-b2c4-4d3a-a587-014436391b5b, lk-fc4916c8-bd92-4987-a25d-79b6e3f1aa4e)

```text
§ 1. Handelingen aan of in beschermde goederen die door de Vlaamse Regering opgelijst zijn of die zijn opgenomen in het beschermingsbesluit waarvoor geen omgevingsvergunning of geen vergunning, geen toelating, geen machtiging, geen ontheffing of geen afwijking is vereist overeenkomstig het Bosdecreet van 13 juni 1990 of het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu, kunnen niet worden aangevat:
1° zonder toelating van het agentschap of, in voorkomend geval, van de erkende onroerenderfgoedgemeente waar het beschermde goed ligt, tenzij ze zijn vrijgesteld in een beheersplan dat overeenkomstig artikel 8.1.1 van dit decreet is goedgekeurd;
2° in geval van handelingen aan of in beschermde stads- of dorpsgezichten, zonder een voorafgaande melding bij het college van burgemeester en schepenen van de gemeente waar het beschermde goed ligt tenzij zij zijn vrijgesteld in een beheersplan dat overeenkomstig artikel 8.1.1 van dit decreet is goedgekeurd.
De Vlaamse Regering bepaalt de nadere regels voor het aanvragen en afleveren van de toelating en melding.
```

### flemish-heritage-decree-2013 p-17d70a887ea9bba5ba202708 (cited by lk-d834f2a6-17e0-4623-90e7-124a3cdadfc5, lk-e1a89dfb-b2c4-4d3a-a587-014436391b5b, lk-fc4916c8-bd92-4987-a25d-79b6e3f1aa4e)

```text
§ 2. Als voor handelingen aan of in beschermde goederen een omgevingsvergunning voor stedenbouwkundige handelingen of voor het verkavelen van gronden vereist is, wint de vergunningverlenende overheid in eerste aanleg advies in bij het agentschap overeenkomstig de procedurebepalingen van het decreet van 25 april 2014 betreffende de omgevingsvergunning. Dit advies heeft de gevolgen als omschreven in artikel 4.3.3 en 4.3.4 van de VCRO. Het advies toetst de voorliggende handelingen aan het actief- en passiefbehoudsbeginsel alsook aan de bepalingen van het individuele beschermingsbesluit van het betrokken onroerend erfgoed en in voorkomend geval aan de beheersdoelstellingen die zijn opgenomen in het goedgekeurde beheersplan van het onroerend erfgoed in kwestie.
```

### flemish-heritage-decree-2013 p-100455ed9a8bc7a3a0d9da3e (context by lk-d834f2a6-17e0-4623-90e7-124a3cdadfc5)

```text
§ 3. Als voor handelingen aan of in beschermde goederen een omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit of voor een wijziging van de vegetatie vereist is, wint de vergunningverlenende overheid in eerste aanleg advies in bij het agentschap overeenkomstig de procedurebepalingen van het decreet van 25 april 2014 betreffende de omgevingsvergunning.
Als voor handelingen aan of in beschermde goederen een vergunning, toelating, machtiging, ontheffing of afwijking overeenkomstig het Bosdecreet van 13 juni 1990 of het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu vereist is, wint de overheid die de vergunning, toelating, machtiging, ontheffing of afwijking verleent in eerste aanleg advies in bij het agentschap overeenkomstig de procedurebepalingen van het Bosdecreet van 13 juni 1990 of het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu.
Het advies van het agentschap, vermeld in het eerste en tweede lid, toetst de voorliggende handelingen aan het actief- en passiefbehoudsbeginsel alsook aan de bepalingen van het individuele beschermingsbesluit en in voorkomend geval aan de beheersdoelstellingen, opgenomen in het goedgekeurde beheersplan van het betrokken onroerend erfgoed.
Het advies van het agentschap, vermeld in het eerste en tweede lid, heeft de volgende rechtsgevolgen :
1° als uit het advies blijkt dat het aangevraagde strijdig is met direct werkende normen binnen het beleidsveld onroerend erfgoed of als dergelijke strijdigheid manifest reeds uit het aanvraagdossier blijkt, wordt de vergunning, toelating, machtiging, ontheffing of afwijking geweigerd of worden in de aan de vergunning, toelating, machtiging, ontheffing of afwijking verbonden voorwaarden waarborgen opgenomen met betrekking tot de naleving van de regelgeving betreffende het onroerend erfgoed. Onder « direct werkende normen » wordt verstaan : supranationale, wetskrachtige, reglementaire of beschikkende bepalingen die op zichzelf volstaan om toepasbaar te zijn, zonder dat verdere reglementering met het oog op precisering of vervollediging noodzakelijk is;
2° als uit het advies blijkt dat het aangevraagde onwenselijk is in het licht van doelstellingen of zorgplichten die gehanteerd worden binnen het beleidsveld onroerend erfgoed kan de vergunning, toelating, machtiging, ontheffing of afwijking worden geweigerd. Onder « doelstellingen of zorgplichten » wordt verstaan : internationaalrechtelijke, Europeesrechtelijke, wetskrachtige, reglementaire of beschikkende bepalingen die de overheid bij de uitvoering of de interpretatie van de regelgeving of het voeren van een beleid verplichten tot de inachtneming van een bepaalde doelstelling of van bepaalde voorzorgen, zonder dat deze op zichzelf beschouwd voldoende juridisch duidelijk zijn om onmiddellijk te kunnen worden uitgevoerd.
```

### flemish-heritage-government-decree-2014 p-e852d30840138a812c833e22 (cited by lk-d89b9b77-59d6-4b76-bafc-5b9423ab9d2d, lk-db025104-4dc2-417c-93c0-69111e7fc95d)

```text
De premienemer dient de aanvraag voor de erfgoedpremie volgens de standaardprocedure schriftelijk of via het daarvoor voorziene digitale platform in bij het agentschap.
Het premiedossier bevat de volgende elementen, als die van toepassing zijn:
1° een volledig ingevuld en ondertekend aanvraagformulier dat ter beschikking wordt gesteld op de website van het agentschap;
2° een beschrijving van de huidige staat van het goed;
3° een beschrijving van de geplande handelingen;
4° een motivering van de geplande handelingen, in voorkomend geval met duidelijke verwijzing naar de relevante bepalingen van het goedgekeurde beheersplan of de motivatie waarom een beheersplan niet nodig is;
5° een kostenraming met uitsplitsing per post of een gedetailleerde verwijzing naar de door de minister vastgestelde lijst met forfaitaire werken;
6° bij beschermde monumenten die bestemd zijn voor de rooms-katholieke eredienst: het actuele kerkenbeleidsplan van de gemeente in kwestie;
7° in voorkomend geval, een uittreksel van het onderhoudslogboek, vermeld in artikel 11.2.12, § 1, tweede lid;
8° in het geval, vermeld in artikel 11.2.12, § 2, de statuten van de stichting of de vereniging, een bewijs dat het beheer van het onroerend goed in kwestie schriftelijk eraan is toegewezen voor een periode van minstens vijf jaar en een overzicht van de onroerende goederen in het beheer van de stichting of vereniging.
De minister kan de nadere regels voor de inhoud van het premiedossier bepalen.
```

### flemish-heritage-government-decree-2014 p-d77919e2dd92b0c4e63bd22f (context by lk-db025104-4dc2-417c-93c0-69111e7fc95d)

```text
Een verhoogde erfgoedpremie van 60% van de aanvaarde kostenraming, exclusief btw, wordt toegekend voor het beheer van of voor werkzaamheden of diensten aan of in:
1° beschermde monumenten die voor een erkende eredienst zijn bestemd. Voor gebouwen van de rooms-katholieke eredienst, met uitzondering van de kathedralen, kan alleen een verhoogde premie toegekend worden als ze in een actueel kerkenbeleidsplan aangewezen zijn voor ander gebruik dan de eredienst in de vorm van valorisatie, medegebruik, neven- of herbestemming;
2° beschermde goederen die eigendom zijn van een gemeente, autonoom gemeentebedrijf, OCMW, welzijnsvereniging of een woonmaatschappij, die een publieksfunctie hebben, tenzij ze in hoofdzaak een commerciële of andere bestemming hebben die economische opbrengsten genereert. Als het gebouw bestemd is voor de eredienst, moet ook voldaan worden aan de voorwaarden, vermeld in punt 1° ;
3° onderwijsgebouwen;
4° als monument beschermde, maalvaardige en voor het publiek ontsloten molens;
5° ZEN-erfgoed als vermeld in een goedgekeurd beheersplan;
6° erkend open erfgoed of onroerend erfgoed dat ontwikkeld wordt tot open erfgoed volgens het ontwikkelingstraject in het beheersplan, vermeld in artikel 8.1.4.
In het eerste lid, 2° wordt verstaan onder publieksfunctie: openstaan voor het publiek of bedoeld zijn voor gemeenschappelijk gebruik, ook al is de toegang beperkt tot een of meer welbepaalde categorieën van personen, met uitzondering van de zones die alleen toegankelijk zijn voor werknemers.
```

### flemish-heritage-government-decree-2014 p-642c44062755c9113d630f8b (context by lk-db025104-4dc2-417c-93c0-69111e7fc95d)

```text
Een premienemer kan voor werken of diensten waarvoor een erfgoedpremie wordt aangevraagd een beroep doen op gespecialiseerde opleidingscentra of instellingen die zorgen voor de opleiding of tewerkstelling van werkzoekenden. De erfgoedpremie wordt in dat geval bepaald op basis van de bedragen vermeld in de door de minister vastgestelde lijst met forfaitaire werkzaamheden, of wordt berekend op basis van de aankoopprijs van materialen of de huurprijs van toestellen en stellingen.
```

### flemish-heritage-government-decree-2014 p-7325e8e5d016e5634481ffb2 (cited by lk-db025104-4dc2-417c-93c0-69111e7fc95d)

```text
§ 1. Een aanvullende premie van 10% van de aanvaarde kostenraming, exclusief btw, wordt toegekend als het goed, waarvoor de premie wordt aangevraagd, gedurende de periode van zes jaar voor de aanvraag en de periode tussen de aanvraag en de toekenning van de premie, aantoonbaar consequent en kwaliteitsvol is onderhouden.
De premienemer voegt daarvoor bij de aanvraag een uittreksel van een onderhoudslogboek dat betrekking heeft op de periode van zes jaar die voorafgaat aan de aanvraag.
```

### flemish-heritage-government-decree-2014 p-01d03c028596980b0e05e7b0 (cited by lk-db025104-4dc2-417c-93c0-69111e7fc95d)

```text
§ 2. Een aanvullende premie van 10% van de aanvaarde kostenraming, exclusief btw, wordt toegekend voor werken of diensten aan beschermde goederen of erfgoedlandschappen:
1° die uitgevoerd worden door of in opdracht van een stichting of vereniging met rechtspersoonlijkheid die het herstel en beheer van beschermde goederen of erfgoedlandschappen tot doel heeft;
2° waarvan minstens de helft van de gebouwde onroerende goederen in het beheer van die stichting of vereniging met rechtspersoonlijkheid beschermd is;
3° en waarbij het beheer over de onroerende goederen in kwestie voor een periode van minstens vijf jaar schriftelijk is toegewezen aan die stichting of vereniging met rechtspersoonlijkheid .
```

### flemish-heritage-government-decree-2014 p-24554707c56825446098b599 (context by lk-db025104-4dc2-417c-93c0-69111e7fc95d)

```text
§ 3. Een premie van 20% van de aanvaarde kostenraming, exclusief btw, wordt toegekend voor werken of diensten die gericht zijn op een verbeterde inhoudelijke of fysieke ontsluiting van het erkende open erfgoed of het onroerend erfgoed dat ontwikkeld wordt tot open erfgoed, op voorwaarde dat het gaat om ingrepen aan de locatie zelf en in de mate dat het eindproduct een fysiek en permanent karakter heeft.
```

### flemish-heritage-government-decree-2014 p-d5d00cf930189d65e9caa435 (context by lk-dc16ba8a-3379-49a5-aab3-a087a5915ce6)

```text
Een premienemer dient de aanvraag voor een premie voor archeologisch onderzoek van menselijke inhumatieresten in bij het agentschap.
Het aanvraagdossier bevat een volledig ingevuld en ondertekend aanvraagformulier. Het agentschap stelt hiervoor een modelformulier ter beschikking op zijn website.
De minister kan de nadere regels voor de inhoud van het aanvraagdossier bepalen.
```

### flemish-heritage-government-decree-2014 p-3ff5b0d8b5b23158c49edce9 (cited by lk-dc16ba8a-3379-49a5-aab3-a087a5915ce6)

```text
De premie voor archeologisch onderzoek van menselijke inhumatieresten kan aangevraagd worden vanaf de indiening van het eindverslag tot 120 dagen erna.
```

### flemish-heritage-government-decree-2014 p-e0b4caf58b19318f49cd0a8f (context by lk-dc16ba8a-3379-49a5-aab3-a087a5915ce6)

```text
Het agentschap gaat na of de aanvraag voldoet aan de voorwaarden, vermeld in artikel 11.11.6. Als de aanvraag onvolledig is, kan het agentschap binnen een termijn van dertig dagen, die ingaat op de dag na de dag waarop de aanvraag is ingediend, de aanvrager schriftelijk vragen om de ontbrekende gegevens of documenten bij de aanvraag te voegen, en de termijn bepalen waarin dat moet gebeuren. Als de aanvrager nalaat binnen deze termijn de ontbrekende gegevens of documenten bij te voegen, wordt de aanvraag geacht te zijn geweigerd. Het agentschap brengt de aanvrager hiervan schriftelijk op de hoogte.
Het agentschap beslist over de aanvraag binnen een termijn van negentig dagen, die ingaat op de dag na de dag waarop de volledige aanvraag is ontvangen. De aanvrager wordt van de beslissing schriftelijk op de hoogte gesteld.
In geval van akkoord wordt de premie voor archeologisch onderzoek van menselijke inhumatieresten vastgelegd, waarna een afschrift van dit besluit schriftelijk aan de aanvrager wordt bezorgd en het agentschap overgaat tot de uitbetaling van de premie.
```

### flemish-heritage-local-policy-amendment-2022-09-02 p-ce46be4facd1c609f4b68412 (context by lk-dc16ba8a-3379-49a5-aab3-a087a5915ce6)

```text
Artikel 87. ( 01/01/2023 - ... )
Als de archeologienota of de nota vóór 1 januari 2023 werd gemeld voor aktename, wordt de aanvraag voor een premie voor archeologisch vooronderzoek met ingreep in de bodem vermeld in artikel 11.10.2 van het Onroerenderfgoedbesluit van 16 mei 2014 behandeld conform de regels die golden voorafgaand aan die datum.
```

### flemish-heritage-local-policy-amendment-2022-09-02 p-60af0d4f696b2d05997e535a (cited by lk-dc16ba8a-3379-49a5-aab3-a087a5915ce6)

```text
Artikel 88. ( 01/01/2023 - ... )
Archeologisch onderzoek van menselijke inhumatieresten komt alleen in aanmerking voor de premie vermeld in artikel 11.11.1 van het Onroerenderfgoedbesluit van 16 mei 2014 als het veldwerk van dat onderzoek aanvangt na 1 januari 2023.
```

### flemish-heritage-local-policy-amendment-2022-09-02 p-8d3fc0bc3a7ad6aa5254d4c0 (context by lk-dc16ba8a-3379-49a5-aab3-a087a5915ce6)

```text
Artikel 89. ( 01/01/2023 - ... )
Onroerenderfgoedgemeenten die erkend zijn voor de inwerkingtreding van dit besluit of een erkenning aanvragen in 2023, stellen in afwijking van artikel 3.2.1, eerste lid, 10° binnen een jaar na de inwerkingtreding van dit besluit een gemeentelijke verbalisant onroerend erfgoed aan.
```

### flemish-heritage-decree-2013 p-9041a7f8773f3425b1fdf8e0 (context by lk-dc16ba8a-3379-49a5-aab3-a087a5915ce6)

```text
De erkende archeoloog bezorgt binnen zestig dagen na het beëindigen van de opgraving een archeologierapport aan het agentschap via het digitale platform dat het agentschap daarvoor beschikbaar stelt. Het agentschap stelt het archeologierapport in voorkomend geval ter beschikking van de erkende onroerenderfgoedgemeente. Dat archeologierapport omvat minstens de volgende gegevens :
1° een beknopte beschrijving van de uitgevoerde werken en de resultaten;
2° een beschrijving van de verdere aanpak;
3° een gemotiveerd voorstel over het bewaren of deponeren van het archeologisch ensemble als dat de voorstellen die erover geformuleerd zijn in de archeologienota, wijzigt of aanvult.
```

### flemish-heritage-decree-2013 p-c5c0161bffb97475ff4daa88 (cited by lk-dc16ba8a-3379-49a5-aab3-a087a5915ce6)

```text
De erkende archeoloog bezorgt binnen twee jaar na het beëindigen van de archeologische opgraving via het digitale platform dat het agentschap daarvoor beschikbaar stelt, een eindverslag aan het agentschap overeenkomstig de code van goede praktijk, vermeld in artikel 5.3.1.
De erkende archeoloog publiceert het eindverslag. De Vlaamse Regering bepaalt de nadere regels daarvoor.
De eindverslagen van de archeologische opgravingen worden digitaal ontsloten. De Vlaamse Regering bepaalt de nadere regels daarvoor.
```

### flemish-heritage-decree-2013 p-96448493b6489d8db891761d (context by lk-dc16ba8a-3379-49a5-aab3-a087a5915ce6, lk-e0c76551-7c7b-4dd1-9c14-01a05f4fc731)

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

### flemish-heritage-government-decree-2014 p-7eceecaddcf1ae61c5292ef5 (context by lk-dc16ba8a-3379-49a5-aab3-a087a5915ce6)

```text
Binnen de perken van de daarvoor op de begroting van de Vlaamse Gemeenschap beschikbare kredieten kan een premie voor archeologisch onderzoek van menselijke inhumatieresten worden toegekend.
```

### flemish-heritage-government-decree-2014 p-d9a2cba640566331b10c008a (cited by lk-dc16ba8a-3379-49a5-aab3-a087a5915ce6)

```text
Voor archeologische opgravingen bij projecten die vallen onder het toepassingsgebied van artikel 5.4.1 van het Onroerenderfgoeddecreet kan een premie voor archeologisch onderzoek van menselijke inhumatieresten worden toegekend als aan al de volgende voorwaarden is voldaan:
1° de archeologische opgraving moet uitgevoerd zijn overeenkomstig het Onroerenderfgoeddecreet van 12 juli 2013, dit besluit, de code van goede praktijk en de omschrijving in de archeologienota of nota waarvan akte genomen is;
2° de premienemer mag de laatste tien jaar bij definitieve gerechtelijke of bestuurlijke beslissing niet schuldig bevonden zijn aan deelname aan een inbreuk of een misdrijf als vermeld in het decreet van 3 maart 1976 tot bescherming van monumenten en stads- en dorpsgezichten, het decreet van 30 juni 1993 houdende bescherming van het archeologisch patrimonium, het decreet van 16 april 1996 betreffende de landschapszorg, het Onroerenderfgoeddecreet van 12 juli 2013, dit besluit of erfgoedwetgeving van een lidstaat van de Europese Unie;
3° het bedrag van de premie dat is berekend conform artikel 11.11.4 van dit besluit, op basis van het uitgevoerde onderzoek van menselijke inhumatieresten, bedraagt minstens 25.000 euro.
```

### flemish-heritage-government-decree-2014 p-4cc720d16bdf288ec3e83d65 (context by lk-dc16ba8a-3379-49a5-aab3-a087a5915ce6)

```text
De premie voor archeologisch onderzoek van menselijke inhumatieresten wordt berekend door de variabelen die overeenstemmen met het uitgevoerde onderzoek van menselijke inhumatieresten, toe te passen en dat bedrag te vermenigvuldigen met 60%.
De minister stelt de variabelen, vermeld in het eerste lid, vast. Om de premie voor archeologisch onderzoek van menselijke inhumatieresten te berekenen, zijn de variabelen van toepassing die gelden op het moment van de aanvang van de archeologische opgraving.
De premie voor archeologisch onderzoek van menselijke inhumatieresten bedraagt maximaal 500.000 euro.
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

### flemish-heritage-decree-2013 p-bb84cc4a554a6b08d51e4faa (context by lk-e0c76551-7c7b-4dd1-9c14-01a05f4fc731)

```text
§ 2. Als voor handelingen aan een onroerend goed dat is opgenomen in een vastgestelde inventaris als vermeld artikel 4.1.1, eerste lid, 3° of 4°, van dit decreet, waarvoor de onroerenderfgoedgemeente een toelatingsplicht als vermeld in artikel 4.1.1, derde lid, van dit decreet, heeft opgelegd, ook een omgevingsvergunning, een vergunning, een toelating, een machtiging, een ontheffing of een afwijking is vereist overeenkomstig het Bosdecreet van 13 juni 1990 of het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu, gaat de vergunningverlenende overheid na of de aangevraagde handelingen rekening houden met de erfgoedwaarden en -kenmerken van het onroerend goed in kwestie.
De Vlaamse Regering bepaalt de nadere regels over de betrokkenheid van de erkende onroerenderfgoedgemeente als die niet de vergunningverlenende overheid, vermeld in paragraaf 2, eerste lid, is.
```

### flemish-heritage-decree-2013 p-1d887400c37a314050e1a07d (cited by lk-e0c76551-7c7b-4dd1-9c14-01a05f4fc731)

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

### flemish-heritage-decree-2013 p-e262affa7c0a5adcb7319a23 (cited by lk-e0c76551-7c7b-4dd1-9c14-01a05f4fc731)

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

### flemish-heritage-decree-2013 p-ef9588df22ca4bfffe325d9b (context by lk-e0c76551-7c7b-4dd1-9c14-01a05f4fc731)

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

### flemish-heritage-decree-2013 p-807c5b5f940d34543805490c (context by lk-e0c76551-7c7b-4dd1-9c14-01a05f4fc731)

```text
De verlener van de omgevingsvergunning voor stedenbouwkundige handelingen of voor het verkavelen van gronden neemt, behoudens in de gevallen omschreven in artikel 5.4.1, derde lid, en artikel 5.4.2, vierde en vijfde lid, het naleven van de archeologienota waarvan akte is genomen en van dit decreet op als voorwaarde in de vergunning. De werken in de archeologienota waarvan akte is genomen overeenkomstig artikel 5.4.9 en in de nota waarvan akte is genomen overeenkomstig artikel 5.4.17 worden geacht te zijn vergund.
Een afschrift van de stedenbouwkundige vergunning of verkavelingsvergunning of van de omgevingsvergunning voor stedenbouwkundige handelingen of voor het verkavelen van gronden waarin het naleven van de archeologienota waarvan akte is genomen als voorwaarde wordt opgenomen, wordt door de vergunningverlener binnen een ordetermijn van tien dagen en schriftelijk bezorgd aan het agentschap.
De verlener in eerste of laatste administratieve aanleg van de omgevingsvergunning voor stedenbouwkundige handelingen of de omgevingsvergunning voor het verkavelen van gronden kan over een vergunningsaanvraag als vermeld in artikel 5.4.1 en 5.4.2 van dit decreet, waarbij een gemelde archeologienota toegevoegd is, alleen maar een beslissing nemen binnen de vervaltermijnen, vermeld in artikel 32, § 1, § 2 en § 3, artikel 46, § 1, en artikel 66, § 1, § 2, § 2/1 en § 3, van het decreet van 25 april 2014 betreffende de omgevingsvergunning, als de aktename van de gemelde archeologienota bezorgd is door de vergunningsaanvrager voorafgaand aan het verlenen van de vergunning.
```

### flemish-heritage-decree-2013 p-78768a8689465dd99a200a69 (cited by lk-e0c76551-7c7b-4dd1-9c14-01a05f4fc731)

```text
Als het onmogelijk of juridisch, economisch of maatschappelijk onwenselijk is om voorafgaand aan het aanvragen van de omgevingsvergunning voor stedenbouwkundige handelingen of voor het verkavelen van gronden een archeologisch vooronderzoek met ingreep in de bodem uit te voeren, meldt de erkende archeoloog de resultaten van het archeologisch vooronderzoek zonder ingreep in de bodem bij het agentschap of in voorkomend geval bij de erkende onroerenderfgoedgemeente in de vorm van een archeologienota overeenkomstig onderafdeling 7 en volgt verder de procedure omschreven in die onderafdeling.
Als de archeologienota betrekking heeft op percelen die op het grondgebied van meerdere gemeenten liggen, meldt de erkende archeoloog de archeologienota aan het agentschap.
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

### flemish-heritage-government-decree-2014 p-9ddc6951825e94bc7e019cdb (context by lk-e1a89dfb-b2c4-4d3a-a587-014436391b5b, lk-fc4916c8-bd92-4987-a25d-79b6e3f1aa4e)

```text
In het eerste lid wordt verstaan onder aard- en nagelvast: duurzaam met de grond of met gebouwen of constructies verenigd.
```

### flemish-heritage-government-decree-2014 p-c287c84370d725990e92141d (cited by lk-e1a89dfb-b2c4-4d3a-a587-014436391b5b)

```text
Voor de volgende handelingen aan of in beschermde stads- en dorpsgezichten geldt de procedure van artikel 6.3.12 van dit besluit:
1° ...;
2° het verwijderen, vervangen, wijzigen of verstevigen van constructieve elementen;
3° het uitvoeren van de volgende werken aan het dak en de buitenmuren van constructies:
a) het verwijderen, vervangen of wijzigen van dakbedekking en gootconstructies;
b) het aanbrengen, verwijderen, vervangen of wijzigen van de kleur, textuur of samenstelling van de afwerkingslagen;
c) het aanbrengen, verwijderen, vervangen of wijzigen van buitenschrijnwerken, deuren, ramen, luiken, poorten, inclusief de al dan niet figuratieve beglazing, beslag, hang- en sluitwerk;
d) het aanbrengen, verwijderen, vervangen of wijzigen van aard- en nagelvaste elementen, smeedijzer en beeldhouwwerk, inclusief nieuwe toevoegingen;
e) het aanbrengen, vervangen of wijzigen van opschriften, publiciteitsinrichtingen of uithangborden, met uitzondering van verkiezingspubliciteit en met uitzondering van publiciteitsinrichtingen, waarbij wordt bekendgemaakt dat het goed te koop of te huur is, op voorwaarde dat de totale maximale oppervlakte niet meer bedraagt dan 4 m²;
4° het uitvoeren van de volgende omgevingswerken:
a) het plaatsen of wijzigen van bovengrondse nutsvoorzieningen en leidingen;
b) het plaatsen of wijzigen van afsluitingen, met uitzondering van gladde schrikdraad en prikkeldraad ten behoeve van veekering;
c) het aanleggen, wijzigen of verwijderen van wegen en paden;
d) het vellen of beschadigen van bomen en struiken die opgenomen zijn in het beschermingsbesluit of in een goedgekeurd beheersplan, en elke handeling die een wijziging van de groeiplaats en groeivorm van de bomen en de struiken die opgenomen zijn in het beschermingsbesluit of in een goedgekeurd beheersplan tot gevolg kan hebben;
e) het aanleggen of wijzigen van verharding met een minimale gezamenlijke grondoppervlakte van 30 m² of het uitbreiden van bestaande verhardingen met minimaal 30 m², met uitzondering van verhardingen geplaatst binnen een straal van 30 meter rond een vergund of een vergund geacht gebouw;
f) het plaatsen of wijzigen van straatmeubilair, met uitzondering van niet-aard- en niet-nagelvaste elementen en verkeersborden vermeld in artikel 65 van het Koninklijk Besluit van 1 december 1975 houdende algemeen reglement op de politie van het wegverkeer en van het gebruik van de openbare weg;
g) het aanleggen van sport- en spelinfrastructuur of parkeerplaatsen;
h) het fundamenteel en structureel wijzigen van de aanleg van tuinen of parken met erfgoedwaarde en begraafplaatsen;
5° de aanmerkelijke reliëfwijziging van de bodem;
6° elke handeling die een aanzienlijke wijziging van de landschapskenmerken tot gevolg heeft, met uitzondering van cultuurgewassen, onder meer voor de landbouw, en tuinbeplanting.
```

### flemish-heritage-government-decree-2014 p-b31cb4cab469d51deb5f5793 (cited by lk-e1a89dfb-b2c4-4d3a-a587-014436391b5b)

```text
In het eerste lid wordt verstaan onder aard- en nagelvast: duurzaam met de grond of met gebouwen of constructies verenigd.
Als voor de handelingen, vermeld in het eerste lid, ook een toelating vereist is omwille van een bescherming als monument, cultuurhistorisch landschap of archeologische site, geldt de meldingsprocedure, vermeld in artikel 6.3.12, niet.
```

### flemish-heritage-government-decree-2014 p-9c82bf749c3857115034677b (context by lk-e1a89dfb-b2c4-4d3a-a587-014436391b5b)

```text
De volgende handelingen aan of in beschermde cultuurhistorische landschappen kunnen niet worden aangevat zonder toelating van het agentschap of, zoals vermeld in artikel 6.4.4, § 1, eerste lid, van het Onroerenderfgoeddecreet van 12 juli 2013, van de erkende onroerenderfgoedgemeente:
1° het plaatsen van constructies met een minimale grondoppervlakte van 6 m² en een minimale hoogte van 4 meter, met uitzondering van niet-permanente en verplaatsbare constructies binnen een straal van 30 meter rond een vergund of vergund geacht gebouw;
2° het slopen, verbouwen of heropbouwen van constructies die als erfgoedelement zijn opgenomen of als karakteristiek gebouw zijn aangegeven in beschermingsbesluit;
3° het aanbrengen, vervangen of wijzigen van opschriften, publiciteitsinrichtingen of uithangborden, met uitzondering van verkiezingspubliciteit en met uitzondering van publiciteitsinrichtingen, waarbij wordt bekendgemaakt dat het goed te koop of te huur is, op voorwaarde dat de totale maximale oppervlakte niet meer bedraagt dan 4 m²;
4° het plaatsen of wijzigen van bovengrondse nutsvoorzieningen en leidingen;
5° het plaatsen of wijzigen van afsluitingen, met uitzondering van gladde schrikdraad en prikkeldraad ten behoeve van veekering;
6° het aanleggen, structureel en fundamenteel wijzigen of verwijderen van wegen en paden;
7° het vellen of beschadigen van bomen en struiken of kleine landschapselementen die opgenomen zijn in het beschermingsbesluit of in een goedgekeurd beheersplan, en elke handeling die een wijziging van de groeiplaats en groeivorm van de bomen en de struiken die opgenomen zijn in het beschermingsbesluit of in een goedgekeurd beheersplan tot gevolg kan hebben;
8° het aanleggen of wijzigen van verharding met een minimale gezamenlijke grondoppervlakte van 30 m² of het uitbreiden van bestaande verhardingen met minimaal 30 m²;
9° het plaatsen of wijzigen van straatmeubilair, met uitzondering van niet-aard- en niet-nagelvaste elementen en verkeersborden vermeld in artikel 65 van het Koninklijk Besluit van 1 december 1975 houdende algemeen reglement op de politie van het wegverkeer en van het gebruik van de openbare weg;
10° het aanleggen van sport- en spelinfrastructuur of parkeerplaatsen;
11° het fundamenteel en structureel wijzigen van de aanleg van tuinen of parken met erfgoedwaarde en begraafplaatsen;
12° het organiseren van grote evenementen, die het normaal gebruik van het beschermd cultuurhistorisch landschap overstijgen;
13° het scheuren van grasland of het omzetten van grasland in akkerland van:
1) historisch permanent grasland: een halfnatuurlijke vegetatie die bestaat uit grasland dat gekenmerkt wordt door het langdurig grondgebruik als graasweide, hooiland of wisselweide met cultuurhistorische waarde of met een soortenrijke vegetatie van kruiden en grassoorten waarbij het milieu meestal wordt gekenmerkt door de aanwezigheid van sloten, greppels, poelen, uitgesproken microreliëf, bronnen of kwelzones;
2) overig grasland in de groengebieden, parkgebieden, buffergebieden, bosgebieden, valleigebieden, brongebieden, agrarische gebieden met ecologisch belang, agrarische gebieden met bijzondere waarde, natuurontwikkelingsgebieden, gebieden voor gemeenschapsvoorzieningen en openbare nutsvoorzieningen met als overdruk overstromingsgebied, wachtbekkens en militaire domeinen, ontginningsgebieden die een van de bestemmingen, vermeld in dit artikel, als nabestemming hebben, op de plannen van aanleg en de ruimtelijke uitvoeringsplannen met toepassing van de VCRO;
3) overig grasland in de beschermde duingebieden, aangewezen met toepassing van het decreet van 14 juli 1993 houdende maatregelen tot bescherming van de kustduinen;
14° het plaatsen of wijzigen van oeverbeschoeiing.
```

### flemish-heritage-decree-2013 p-7e283504d6da9fccb48f70a7 (context by lk-e1a89dfb-b2c4-4d3a-a587-014436391b5b, lk-fc4916c8-bd92-4987-a25d-79b6e3f1aa4e)

```text
De Vlaamse Regering kan binnen de perken van de daartoe op de begroting van de Vlaamse Gemeenschap beschikbare kredieten :
1° subsidies toekennen aan erkende onroerenderfgoedgemeenten, erkende intergemeentelijke onroerenderfgoeddiensten, erkende onroerenderfgoeddepots en andere actoren die bijdragen aan het onroerenderfgoedbeleid;
2° beheersovereenkomsten sluiten met de zakelijkrechthouder of de beheerder van een archeologische site, monument, een of meer percelen in een cultuurhistorisch landschap, stads- of dorpsgezicht of erfgoedlandschap en in het kader van de beheersovereenkomst subsidies toekennen;
3° projectsubsidies toekennen.
De Vlaamse Regering bepaalt de nadere regels daarvoor.
```

### flemish-heritage-decree-2013 p-42aa173faa968871440d7e45 (context by lk-e1a89dfb-b2c4-4d3a-a587-014436391b5b, lk-fc4916c8-bd92-4987-a25d-79b6e3f1aa4e)

```text
§ 2. Het besluit tot voorlopige wijziging vervalt van rechtswege als:
1° er geen toelating of vergunning voor de ontmanteling, de verplaatsing en de heroprichting van het onroerend goed verleend is binnen de termijn, vermeld in artikel 6.1.9 en eventueel verlengd overeenkomstig paragraaf 1, tweede lid;
2° de verwezenlijking van de toegelaten of vergunde handelingen niet wordt gestart binnen de twee jaar na het verlenen van de toelating of vergunning.
De termijn van twee jaar, vermeld in het eerste lid, 2°, wordt geschorst in de gevallen, vermeld in artikel 101 van het decreet van 25 april 2014 betreffende de omgevingsvergunning.
```

### flemish-heritage-decree-2013 p-22bf7b174dcee510fb97a0a9 (cited by lk-e1a89dfb-b2c4-4d3a-a587-014436391b5b, lk-fc4916c8-bd92-4987-a25d-79b6e3f1aa4e)

```text
De sloop van een beschermd monument is verboden.
De Vlaamse Regering kan een toelating verlenen voor de gedeeltelijke sloop van een beschermd monument en voor de gehele of gedeeltelijke sloop of voor het optrekken, plaatsen of herbouwen van een gebouw of constructie in een beschermd stads- en dorpsgezicht als dat de erfgoedwaarde ervan niet wezenlijk aantast. De toelating vermeldt de voorwaarden waaronder de sloop en het optrekken, plaatsen of herbouwen van het gebouw of de constructie worden toegelaten.
De Vlaamse Regering kan bij een wijziging van het besluit tot definitieve bescherming wegens een verplaatsing als vermeld in artikel 6.2.1, 2°, na de vaststelling van het besluit tot voorlopige wijziging een toelating verlenen voor de gehele sloop van een beschermd goed. De toelating vermeldt de voorwaarden waaronder de ontmanteling, de verplaatsing en de heroprichting worden toegelaten.
De Vlaamse Regering kan de nadere regels daarvoor bepalen.
```

### flemish-heritage-decree-2013 p-1b566d6c40db3b1ec5fca8f6 (context by lk-e1a89dfb-b2c4-4d3a-a587-014436391b5b, lk-fc4916c8-bd92-4987-a25d-79b6e3f1aa4e)

```text
Iedereen die voor eigen rekening of als tussenpersoon een beschermd goed verkoopt, verhuurt voor meer dan negen jaar, inbrengt in een vennootschap, een erfpacht of een opstalrecht vestigt of overdraagt of op andere wijze de eigendomsoverdracht met een vergeldend karakter van het goed bewerkstelligt, vermeldt in de hieraan verbonden publiciteit dat het onroerend goed beschermd is en de rechtsgevolgen die aan de bescherming verbonden zijn.
De Vlaamse Regering kan de nadere regels vaststellen voor de vorm en de modaliteiten van de vermeldingen in de publiciteit en voor de vrijstelling van deze bepalingen voor bepaalde vormen van publiciteit.
```

### flemish-heritage-government-decree-2014 p-365b2b3df60c98bd525e365a (context by lk-e1a89dfb-b2c4-4d3a-a587-014436391b5b, lk-fc4916c8-bd92-4987-a25d-79b6e3f1aa4e)

```text
De zakelijkrechthouder en de gebruiker van als monument beschermde orgels, beiaarden, klokken, klokkenspelen en uurwerken zijn verplicht zorg te dragen voor de instandhouding en het onderhoud ervan, ondermeer door:
1° gerestaureerde, bespeelbare orgels regelmatig te bespelen;
2° gerestaureerde, bespeelbare beiaarden regelmatig te bespelen;
3° gerestaureerde klokken en klokkenspelen regelmatig in werking te stellen volgens de regels van de kunst;
4° gerestaureerde uurwerken regelmatig in werking stellen volgens de regels van de kunst.
```

### flemish-heritage-government-decree-2014 p-35603d55157c07652413cd83 (cited by lk-e1a89dfb-b2c4-4d3a-a587-014436391b5b, lk-fc4916c8-bd92-4987-a25d-79b6e3f1aa4e)

```text
In de voorlopige en definitieve beschermingsbesluiten voor monumenten, cultuurhistorische landschappen, archeologische sites en stads- en dorpsgezichten, wordt bij de gegevens zoals bepaald in artikel 6.1.4, § 2, 8° en 9° en art. 6.1.14, 8° en 9°, van het Onroerenderfgoeddecreet van 12 juli 2013, een lijst met toelatingsplichtige handelingen opgenomen. Onderafdeling 2 tot en met 7 van dit hoofdstuk zijn niet van toepassing op deze beschermde goederen.
```

### flemish-heritage-government-decree-2014 p-bbfab584d3e0c34ec645c751 (context by lk-e1a89dfb-b2c4-4d3a-a587-014436391b5b, lk-fc4916c8-bd92-4987-a25d-79b6e3f1aa4e)

```text
De volgende handelingen aan of in beschermde monumenten, beschermde cultuurhistorische landschappen en beschermde archeologische sites kunnen niet worden aangevat zonder toelating van het agentschap of, zoals vermeld in artikel 6.4.4, § 1, eerste lid, van het Onroerenderfgoeddecreet van 12 juli 2013, van de erkende onroerenderfgoedgemeente:
1° de aanmerkelijke reliëfwijziging van de bodem;
2° elke handeling die een aanzienlijke wijziging van de landschapskenmerken tot gevolg heeft, met uitzondering van cultuurgewassen, onder meer voor de landbouw, en tuinbeplanting.
```

### flemish-heritage-government-decree-2014 p-3265583087cc27982e4b2f8c (context by lk-fc4916c8-bd92-4987-a25d-79b6e3f1aa4e)

```text
De erkende onroerenderfgoedgemeente kan in een gemeentelijk reglement in vrijstellingen voorzien zoals vermeld in artikel 5.4.1, derde lid, 9° en artikel 5.4.2, vierde lid, 2°, van het Onroerenderfgoeddecreet van 12 juli 2013. Dat gemeentelijk reglement motiveert in het voormelde geval op basis van waarnemingen en wetenschappelijke argumenten welke percelen vrijgesteld worden omdat ze met hoge waarschijnlijkheid geen archeologische waarde hebben of waar op basis van waarnemingen en wetenschappelijke argumenten onderbouwd kan worden dat verder onderzoek van de aanwezige archeologische site en artefacten geen relevante kenniswinst oplevert. Het gemeentelijk reglement bevat in het voormelde geval ook een plan waarop die percelen nauwkeurig worden aangeduid.
De erkende onroerenderfgoedgemeente bezorgt aan het agentschap na de goedkeuring door de gemeenteraad:
1° het gemeentelijk reglement, vermeld in artikel 5.4.1, derde lid, 9°, van het Onroerenderfgoeddecreet van 12 juli 2013;
2° een geactualiseerde GIS-laag met een nauwkeurige aanduiding van alle vrijgestelde percelen binnen haar grondgebied.
Het agentschap maakt de geactualiseerde GIS-laag publiek toegankelijk op zijn website.
De gemeentelijke vrijstellingen gelden zodra ze publiek toegankelijk gemaakt zijn op een GIS-laag op de website van het agentschap.
```

### flemish-heritage-government-decree-2014 p-95941c6eabb820cc45d941a7 (cited by lk-fc4916c8-bd92-4987-a25d-79b6e3f1aa4e)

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

### flemish-heritage-government-decree-2014 p-25031aee02581756effd238e (context by lk-fc4916c8-bd92-4987-a25d-79b6e3f1aa4e)

```text
De nota, opgemaakt overeenkomstig artikel 5.4.16 van het Onroerenderfgoeddecreet van 12 juli 2013, bevat, naast de gegevens, vermeld in het voormelde artikel, de volgende bijkomende gegevens:
1° de naam en het adres van de initiatiefnemer;
2° het erkenningsnummer van de erkende archeoloog;
3° de woonplaats of maatschappelijke zetel van de erkende archeoloog;
4° een gegeorefereerd plan waarop de betrokken percelen, de precieze plaats van het archeologisch vooronderzoek en de geplande werken nauwkeurig worden afgelijnd;
5° de aanleiding voor het archeologisch vooronderzoek;
6° de doelstellingen en de te beantwoorden onderzoeksvragen van het archeologisch vooronderzoek;
7° de uitvoeringswijze van het archeologisch vooronderzoek;
8° de naam van de andere personen dan de erkende archeoloog die bij het archeologisch vooronderzoek betrokken zijn;
9° de resultaten van het archeologisch vooronderzoek, overeenkomstig de bepalingen daarover in de code van goede praktijk;
10° de volgende gegevens van de zakelijkrechthouder en de gebruiker van het archeologisch ensemble dat het resultaat is van het archeologisch vooronderzoek:
a) de naam;
b) het adres of de maatschappelijke zetel;
11° de bewaarplaats van het archeologisch ensemble dat het resultaat is van het archeologisch vooronderzoek;
12° plannen, kaarten, tekeningen, foto's, lijsten, formulieren en ander illustratief materiaal, noodzakelijk voor een goed begrip van de archeologienota.
```

### flemish-heritage-government-decree-2014 p-49750c41df18e486690dea3e (cited by lk-fc4916c8-bd92-4987-a25d-79b6e3f1aa4e)

```text
Er is geen toelating vereist voor de uitvoering van handelingen aan of in beschermde goederen, als die handelingen uitdrukkelijk van toelating zijn vrijgesteld in een daarvoor opgestelde lijst die bij een overeenkomstig artikel 8.1.1 van het Onroerenderfgoeddecreet van 12 juli 2013 goedgekeurd beheersplan hoort.
Als een toelating vereist is voor de uitvoering van handelingen aan of in beschermde goederen die niet uitdrukkelijk van toelating zijn vrijgesteld in een daarvoor opgestelde lijst die bij een overeenkomstig artikel 8.1.1 of artikel 8.1.3 van het Onroerenderfgoeddecreet van 12 juli 2013 goedgekeurd beheersplan hoort, is een motivering die voortbouwt op het goedgekeurde beheersplan verplicht.
```

### flemish-heritage-government-decree-2014 p-7286bd402b1b79438f205a89 (context by lk-fc4916c8-bd92-4987-a25d-79b6e3f1aa4e)

```text
...
```

### flemish-heritage-government-decree-2014 p-a00944a7b917bb42dc35ae62 (context by lk-fc4916c8-bd92-4987-a25d-79b6e3f1aa4e)

```text
De minister kan richtlijnen vaststellen voor de uitvoering van het onderhoud en het gebruik van beschermde goederen.
```

### flemish-heritage-government-decree-2014 p-108654efafecca40f6170072 (cited by lk-fc4916c8-bd92-4987-a25d-79b6e3f1aa4e)

```text
Er is geen toelating vereist voor de uitvoering van regulier onderhoud van beschermde goederen.
```

### flemish-heritage-government-decree-2014 p-7b4cc0b156fd1fcdc9231c0c (context by lk-fc4916c8-bd92-4987-a25d-79b6e3f1aa4e)

```text
De zakelijkrechthouder en de gebruiker van als monument beschermd werkend industrieel erfgoed zijn verplicht zorg te dragen voor de instandhouding en het onderhoud ervan, ondermeer door:
1° de nodige maatregelen te nemen om de werking als werktuig te verzekeren;
2° de windvang voor windmolens en de watertoevoer van watermolens te vrijwaren;
3° het regelmatig in werking te stellen volgens de regels van de kunst. Met de werking wordt bedoeld het functioneren van het totale productieproces waar dat mogelijk is.
In het eerste lid wordt verstaan onder als monument beschermd werkend industrieel erfgoed: een beschermd monument waar een (semi-)industriële activiteit of een productieproces wordt uitgevoerd, of actieve machines of toestellen die mee beschermd zijn met een monument, een stads- of dorpsgezicht of een cultuurhistorisch landschap.
```

### flemish-heritage-government-decree-2014 p-e0e66d658ac1d467a329734f (context by lk-fc4916c8-bd92-4987-a25d-79b6e3f1aa4e)

```text
5) muurbekledingen, textiel;
6) tuinen of parken met erfgoedwaarde en bomen;
7) meubilair, lambriseringen, tuin- en straatmeubilair;
8) heraldische wapens en symbolen;
9) glasramen;
10) smeedwerk;
11) archeologische ensembles of sites;
12) industrieel erfgoed met inbegrip van installaties, uitrustingsstukken en onderdelen;
13) cultuurgoederen;
b) beveiligingswerken tegen diefstal, brand en blikseminslag van beschermde monumenten en de cultuurgoederen die er integrerend deel van uitmaken;
11° /1 gezondheidsindex: het prijsindexcijfer dat berekend en benoemd wordt voor de toepassing van artikel 2, § 1, van het koninklijk besluit van 24 december 1993 ter uitvoering van de wet van 6 januari 1989 tot vrijwaring van 's lands concurrentievermogen, bekrachtigd bij de wet van 30 maart 1994;
11° /2 kerkenbeleidsplan: kerkenbeleidsplan vermeld in artikel 33/2 van het decreet van 7 mei 2004 betreffende de materiële organisatie en werking van de erkende erediensten;
12° kostenraming: een lijst met posten van de beoogde maatregelen, werkzaamheden en diensten, met aanduiding van de benodigde hoeveelheden en hun vermoedelijke kostprijs, al dan niet gebaseerd op de goedgekeurde lijst met forfaitaire werkzaamheden;
12° /1 ...;
12° /2 ...;
13° lokale beleidscyclus: de beleidscyclus van zes jaar die gekoppeld is aan de lokale bestuursperiode en die begint in het tweede jaar dat volgt op de lokale verkiezingen en eindigt op het einde van het jaar na de daaropvolgende verkiezingen;
14° meerwerken: de bijkomende werken of diensten die de vermoedelijke hoeveelheden die in de aanvaarde kostenraming worden vermeld, overschrijden;
14° /1 menselijke inhumatieresten: alle resten van personen die in de bodem of onder water worden aangetroffen, waarbij op de stoffelijke resten geen inwerking van vuur is opgetreden tussen het tijdstip van overlijden en de opname in de bodem of in het water;
15° minister: de Vlaamse minister, bevoegd voor het onroerend erfgoed;
16° ...;
```

