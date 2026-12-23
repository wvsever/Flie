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
  "seconds": 13.9,
  "detail": "run by the remote factory executor at 139066c3ebfbeb4de67296d5b8b9b3cf631b372f"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.6,
  "detail": "run by the remote factory executor at 139066c3ebfbeb4de67296d5b8b9b3cf631b372f"
 }
]
```

## lk-2e8a6068-877a-4b31-9d1f-92be269b39e1

- inputSha256: `08980f0f6bf06b7f7a59a4c31174e291b2d48a6c7bb4cd828bfe4304b2dd39bc`
- dependencyDigests: `{}`
- passages: flemish-permit-free-acts-decree-2010-07-16/p-c05ab76186f3e24bedc530ce (context), flemish-permit-free-acts-decree-2010-07-16/p-236bb62c07b42eac8ea5d508 (cited), flemish-permit-free-acts-decree-2010-07-16/p-8d9f5c361efa5e4b5b131b6d (context), flemish-permit-free-acts-decree-2010-07-16/p-f9d51ed3810aca06b209473a (cited), flemish-permit-free-acts-decree-2010-07-16/p-e586142a503bf3c9bab36661 (cited), flemish-permit-free-acts-decree-2010-07-16/p-999d1597d3f5001aec0d828a (context), flemish-permit-free-acts-decree-2010-07-16/p-8480e827bb4a07e1d8e9a372 (cited), flemish-permit-free-acts-decree-2010-07-16/p-9ea61b9b53b4a54371e22903 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-2e8a6068-877a-4b31-9d1f-92be269b39e1","kind":"exception","title":"Permit-free acts decree arts. 4.1 to 4.4 (Justel text updated to 26 November 2026): in industrial areas in the broad sense, outside port areas, no urban-development permit is needed for constructions (not buildings or pavements) serving the existing industry, within 30 m of a mainly permitted building, at most 10 m high and 200 m² per project zone, at least 30 m from residential areas and from spatially vulnerable areas other than park areas and 5 m from all plot boundaries; for pavements serving the existing industry where a special plan of aanleg or spatial implementation plan exists, within 30 m of a permitted building, a ground area of at most 100 % of the already permitted ground area of the paving and 200 m² per project zone, at least 10 m from residential areas and from spatially vulnerable areas other than park areas and 3 m from boundaries; and for single-storey buildings of the function industry where such a plan exists, within 30 m of a permitted building, at least 30 m from residential areas and from spatially vulnerable areas other than park areas and 5 m from boundaries, at most 10 m high and 100 m² per project zone (and a ground area of at most 100 % of the already permitted ground area of the buildings), with a fire load below 350 MJ/m², fire compartmentation kept or 5 m from other buildings, and emergency access not reduced; all only if not in front of the building line, not in ecological network zones, without deforestation, not contrary to planning rules and with rainwater kept on the property","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-236bb62c07b42eac8ea5d508","quote":"1� het betreft geen gebouwen of verhardingen;\n2� de constructies staan in functie van de bestaande industrie en bedrijvigheid;"},{"id":"e2","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-236bb62c07b42eac8ea5d508","quote":"b) dertig meter van [3 de betrokken hoofdzakelijk]3 vergund of vergund geacht gebouw in overige gebieden;"},{"id":"e3","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-236bb62c07b42eac8ea5d508","quote":"b) tien meter in overige gebieden;"},{"id":"e4","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-236bb62c07b42eac8ea5d508","quote":"b) 200 vierkante meter per projectzone in andere gebieden dan de gebieden vermeld in punt a)]4;\n6� de constructies liggen op minstens:\na) dertig meter van een woongebied in de ruime zin en van een ruimtelijk kwetsbaar gebied, niet zijnde parkgebied;\nb) vijf meter van alle perceelsgrenzen;\n7� de bereikbaarheid voor hulpdienstvoertuigen met inbegrip van brandweerwagens mag niet verminderd worden;"},{"id":"e5","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-f9d51ed3810aca06b209473a","quote":"2� voor de plaats waar de verhardingen worden aangelegd bestaat een bijzonder plan van aanleg of ruimtelijk uitvoeringsplan;"},{"id":"e6","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-f9d51ed3810aca06b209473a","quote":"4� [3 de grondoppervlakte van de van vergunning vrijgestelde verharding is beperkt tot maximaal 100% van de al vergunde grondoppervlakte van de verharding en is niet groter dan:"},{"id":"e7","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-f9d51ed3810aca06b209473a","quote":"b) 200 vierkante meter per projectzone in andere gebieden dan de gebieden vermeld in punt a)]3;\n5� de verhardingen liggen op minstens:\na) tien meter van een woongebied in de ruime zin en van een ruimtelijk kwetsbaar gebied, niet zijnde parkgebied;\nb) drie meter van alle perceelsgrenzen;"},{"id":"e8","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-e586142a503bf3c9bab36661","quote":"1� het gebouw heeft de functie industrie en bedrijvigheid, staat in relatie tot de bestaande industrie en bedrijvigheid en betreft geen bedrijfswoning;"},{"id":"e9","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-e586142a503bf3c9bab36661","quote":"4� in het geval het gebouw aangebouwd wordt aan een bestaand, vergund geacht of vergund gebouw, blijven de voorwaarden met betrekking tot brandcompartimentering van toepassing; zoniet bedraagt de afstand tussen het gebouw en andere gebouwen minstens vijf meter;"},{"id":"e10","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-e586142a503bf3c9bab36661","quote":"b) 100 vierkante meter per projectzone in andere gebieden dan de gebieden vermeld in punt a)]3;"},{"id":"e11","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-e586142a503bf3c9bab36661","quote":"b) ��n bouwlaag en tien meter in overige gebieden;\n8� de bereikbaarheid voor hulpdienstvoertuigen met inbegrip van brandweerwagens mag niet verminderd worden;\n9� de brandbelasting van het gebouw bedraagt minder dan 350 MJ/m2;"},{"id":"e12","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-8480e827bb4a07e1d8e9a372","quote":"1� ze zijn gelegen in een industriegebied in de ruime zin;\n2� ze liggen niet voor de rooilijn;"},{"id":"e13","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-8480e827bb4a07e1d8e9a372","quote":"4� ze gaan niet gepaard met een ontbossing;\n5� ze zijn niet strijdig met stedenbouwkundige voorschriften.]1\n[2 \"6� het hemelwater dat op de constructies valt, [3 wordt niet afgevoerd van het eigen terrein]3.]2"},{"id":"e14","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-f9d51ed3810aca06b209473a","quote":"1� de verhardingen staan in functie van de bestaande industrie en bedrijvigheid;"},{"id":"e15","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-f9d51ed3810aca06b209473a","quote":"b) dertig meter van een hoofdzakelijk vergund of vergund geacht gebouw in overige gebieden;"},{"id":"e16","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-e586142a503bf3c9bab36661","quote":"2� voor de plaats waar het gebouw wordt opgericht bestaat een bijzonder plan van aanleg of ruimtelijk uitvoeringsplan;"},{"id":"e17","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-e586142a503bf3c9bab36661","quote":"b) dertig meter van een hoofdzakelijk vergund of vergund geacht gebouw in overige gebieden;"},{"id":"e18","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-e586142a503bf3c9bab36661","quote":"5� [3 de grondoppervlakte van de van vergunning vrijgestelde gebouwen is beperkt tot maximaal 100% van de al vergunde grondoppervlakte van de gebouwen en is niet groter dan:"},{"id":"e19","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-e586142a503bf3c9bab36661","quote":"6� het gebouw ligt op minstens:\na) dertig meter van een woongebied in de ruime zin en van een ruimtelijk kwetsbaar gebied, niet zijnde parkgebied;\nb) vijf meter van alle perceelsgrenzen;"},{"id":"e20","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-8480e827bb4a07e1d8e9a372","quote":"3� ze liggen niet in een zone uit het netwerk voor ecologische infrastructuur zoals aangeduid in een managementplan of soortenbeschermingsprogramma opgesteld ter uitvoering van de artikelen 50septies of 51 van het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu;"},{"id":"e21","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-236bb62c07b42eac8ea5d508","quote":"a) dertig meter van een woongebied in de ruime zin en van een ruimtelijk kwetsbaar gebied, niet zijnde parkgebied;\nb) vijf meter van alle perceelsgrenzen;\n7° de bereikbaarheid voor hulpdienstvoertuigen met inbegrip van brandweerwagens mag niet verminderd worden;"}],"actor":{"text":"Company operating in an industrial area in the broad sense (for example a contractor's own yard or workshop) and the builder it hires.","evidenceIds":["e1","e9","e13"]},"action":{"text":"May place constructions, lay pavements or erect small industrial buildings without an environmental permit for urban-development acts, within the limits.","evidenceIds":["e1","e6","e9"]},"conditions":[{"text":"Constructions: not buildings or pavements, serving the existing industry, within 30 m of the mainly permitted or deemed-permitted building, at least 30 m from residential areas in the broad sense and from spatially vulnerable areas other than park areas and 5 m from all plot boundaries, emergency access not reduced.","evidenceIds":["e1","e2","e4","e21"]},{"text":"Pavements: serving the existing industry, a special plan of aanleg or spatial implementation plan exists for the place, within 30 m of a mainly permitted or deemed-permitted building, at least 10 m from residential and spatially vulnerable areas (other than park areas) and 3 m from all plot boundaries.","evidenceIds":["e5","e7","e14","e15"]},{"text":"Buildings: function industry and business related to the existing activity, not an operator's dwelling; a special plan of aanleg or spatial implementation plan exists for the place; within 30 m of a mainly permitted or deemed-permitted building; at least 30 m from residential and spatially vulnerable areas (other than park areas) and 5 m from all plot boundaries; ground area (grondoppervlakte) at most 100 % of the already permitted ground area of the buildings; fire compartmentation rules stay applicable when attached, otherwise at least 5 m from other buildings; emergency access not reduced.","evidenceIds":["e8","e9","e11","e16","e17","e18","e19"]},{"text":"All: in an industrial area in the broad sense, not in front of the building line, not in a zone of the ecological infrastructure network designated in a management plan or species protection programme, without deforestation, not contrary to planning rules, rainwater not drained off the property (art. 4.4).","evidenceIds":["e12","e13","e20"]}],"quantities":[{"text":"Outside port areas: constructions at most 10 m high and 200 m² per project zone; pavements a ground area of at most 100 % of the already permitted ground area of the paving and 200 m² per project zone; buildings one storey and at most 10 m, at most 100 m² per project zone, fire load below 350 MJ/m².","evidenceIds":["e3","e4","e6","e7","e10","e11"]}],"limitations":["Archived Justel consolidation of the Flemish Government decree of 16 July 2010 on urban-development acts for which no environmental permit is needed (vrijstellingsbesluit, SHA-256 6a35a78a…); its header states text updates up to 26 November 2026. The passages carry no version dates and the extraction replaces the degree sign and accented letters with a replacement character. Whether the quoted text is the one in force on 9 December 2026 was not verified.","Port-area values (delineated sea-port areas: 50 m radius, 20 m height, 300 or 500 m²) were read but are not detailed. 'Project zone' is defined in art. 1.1 (p-5e852954790032a399c3d2f7, outside this batch, read as context).","Whether a contractor's yard activities are classified installations needing an environmental permit for operation is a separate question not researched.","The general limits of arts. 1.2 to 1.6 apply to every exemption in this decree (other legislation such as heritage and archaeology, conflicting permit conditions, plans and recent subdivision permits, acts needing an EIA, appropriate assessment or mobility study, watercourse strips); see the companion proposition on those articles.","For Flie: whether a job is permit-free depends on facts Flie cannot verify (zoning, whether the building is mainly permitted or deemed permitted, heritage status, distances, plans). Flie may at most record the company's own assessment for a site as unvalidated office data; it must not decide that no permit is needed.","LR5 improvement 2026-12-23: two blind Opus initial reviews (claude-w25-rev-a and -b, package lp-ca91c0268c28903f02d8033c) found this record a duplicate of the ACTIVE atomic records lk-c17b50d2-b4b1-440b-9288-16437ee1fc81 (art. 4.1), lk-4c39e6ff-56bd-426d-91a1-82819e4a0ff6 (art. 4.2) and lk-31630df3-35b1-4391-8b50-b49eca2651cb (art. 4.3), which state the same exemptions with art. 4.4 and also the delimited seaport values; use those records. It was not marked MERGED because the surviving records lie outside this improvement package and would need MERGED_FROM back-edges; the merge is left to a session that may edit them. Corrected here against the archived text: the 100 % limits of arts. 4.2, 4°, and 4.3, 5°, concern ground area (grondoppervlakte), not floor area, and the 30 m and 10 m setbacks of arts. 4.1, 6°, a), and 4.2, 5°, a), apply to residential areas and to spatially vulnerable areas other than park areas.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-37ec7331-aac5-499d-ab99-462f926bdc99

- inputSha256: `8b96822fc29e8f5c6ec9a30501f6e083556c0faa7ec4062a9b36ccb21d6f2cb4`
- dependencyDigests: `{}`
- passages: flemish-gipod-decree-2014/p-fa0ae0fafc468d2499bd6c48 (context), flemish-gipod-decree-2014/p-06f83c8ee913496b1538646d (cited), flemish-gipod-decree-2014/p-a2b0b16fbbbc1179e8356b10 (cited), flemish-gipod-decree-2014/p-29a04919abea69b89f1778e9 (context), flemish-gipod-government-decree-2016/p-ce8f9b9236a6225b330dcae6 (context), flemish-gipod-government-decree-2016/p-f7ea911ef6c876803c389bd2 (cited), flemish-gipod-government-decree-2016/p-5ba41ae5ca58bcb867915458 (context), flemish-gipod-government-decree-2016/p-220effd103562ed007ae41cc (context), flemish-gipod-government-decree-2016/p-9ecd975e8673189c934d48e0 (cited), flemish-gipod-government-decree-2016/p-7d887c9cd3ff24e849571945 (context), flemish-gipod-government-decree-2016/p-ffbc8ce116323716dfd7c969 (context), flemish-gipod-government-decree-2016/p-9124e3d03ffe1aaa5b927841 (cited), flemish-gipod-government-decree-2016/p-f45ac8d16b95d36e5603d47f (context), flemish-gipod-government-decree-2016/p-911b23bc18cecff24535c2fb (context), flemish-gipod-government-decree-2016/p-cb7df2ba234f5c50c9c3969c (cited), flemish-gipod-government-decree-2016/p-7508b6b71c7fb2c750d6f1c8 (context), flemish-gipod-government-decree-2016/p-0b319cc7cf0416d53eb20f55 (context), flemish-gipod-government-decree-2016/p-f4485e513dc3cafe28391e6d (cited), flemish-gipod-government-decree-2016/p-45121a5109f35855d9d13502 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-37ec7331-aac5-499d-ab99-462f926bdc99","kind":"financial","title":"GIPOD decree of 4 April 2014, art. 16, §§ 1-2 (version from 10 May 2021), with implementing decree of 9 December 2016, art. 5 (in force 1 January 2017): an administrative fine of EUR 100 to 10,000 may be imposed on a natural or legal person who breaches the obligations of GIPOD decree arts. 8 to 13 six times, if cumulatively it committed five breaches and then received a written reminder, committed the sixth breach within one year of the first and was given the opportunity to be heard, with or without counsel; the fine can only be imposed within one year of the day of the sixth breach and the decision is notified by registered letter or letter against receipt stating the amount, how and within what period to pay and how and within what period to appeal; missed GIPOD entry periods cannot lead to this fine where the required permits allow an earlier start (implementing arts. 3/1, 3/4 and 3/6); on each established breach designated agency staff send a registered notice of default with a period to comply insofar as still possible; the amount takes account of the seriousness of the breach, mitigating circumstances, the hindrance for road users, the size of the occupied zone and its duration; the fine is paid within thirty days after the decision becomes final (without appeal from the posting of the registered letter or the date of the letter against receipt; after a confirming appeal decision from its receipt)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-gipod-decree-2014","passageId":"p-06f83c8ee913496b1538646d","versionId":"1423526","versionStart":"2021-05-10","quote":"Een administratieve geldboete van 100 tot 10.000 euro kan worden opgelegd aan iedere natuurlijke persoon of rechtspersoon die zes keer een inbreuk pleegt op de verplichtingen, vermeld in artikel 8 tot en met 13, als aan de volgende cumulatieve voorwaarden is voldaan:"},{"id":"e2","sourceId":"flemish-gipod-decree-2014","passageId":"p-06f83c8ee913496b1538646d","versionId":"1423526","versionStart":"2021-05-10","quote":"2° de betrokken persoon pleegt een zesde inbreuk binnen een termijn van één jaar na de eerste inbreuk;"},{"id":"e3","sourceId":"flemish-gipod-decree-2014","passageId":"p-a2b0b16fbbbc1179e8356b10","versionId":"1423526","versionStart":"2021-05-10","quote":"De administratieve geldboete kan alleen worden opgelegd binnen een termijn van één jaar na de dag van de zesde inbreuk."},{"id":"e4","sourceId":"flemish-gipod-decree-2014","passageId":"p-a2b0b16fbbbc1179e8356b10","versionId":"1423526","versionStart":"2021-05-10","quote":"De betrokken natuurlijke persoon of rechtspersoon wordt van de beslissing tot het opleggen van de administratieve geldboete op de hoogte gebracht met een ter post aangetekende brief of met een brief tegen ontvangstbewijs."},{"id":"e5","sourceId":"flemish-gipod-government-decree-2016","passageId":"p-f7ea911ef6c876803c389bd2","versionId":"1305666","versionStart":"2017-01-01","quote":"stelt het de betrokkene met een aangetekende brief in gebreke door vermelding van de feiten en de inbreuken, en maant het hem aan om, voor zover dat nog mogelijk is, binnen een door het agentschap te bepalen termijn die loopt vanaf de datum van de afgifte op de post van de aangetekende brief, zijn verplichtingen alsnog na te komen."},{"id":"e6","sourceId":"flemish-gipod-government-decree-2016","passageId":"p-f7ea911ef6c876803c389bd2","versionId":"1305666","versionStart":"2017-01-01","quote":"1° de ernst van de hinder voor de weggebruikers;\n2° de grootte van de zone die is ingenomen;\n3° de periode van de inname van de openbare weg."},{"id":"e7","sourceId":"flemish-gipod-government-decree-2016","passageId":"p-f7ea911ef6c876803c389bd2","versionId":"1305666","versionStart":"2017-01-01","quote":"De administratieve geldboete moet worden betaald binnen dertig dagen nadat de beslissing definitief is geworden."},{"id":"e8","sourceId":"flemish-gipod-government-decree-2016","passageId":"p-9ecd975e8673189c934d48e0","versionId":"1367567","versionStart":"2019-03-24","quote":"Dit besluit treedt in werking op 1 januari 2017 met uitzondering van artikel 1, 2 en 4, die in werking treden op 1 juni 2021."},{"id":"e9","sourceId":"flemish-gipod-decree-2014","passageId":"p-06f83c8ee913496b1538646d","versionId":"1423526","versionStart":"2021-05-10","quote":"1° de betrokken persoon heeft vijf inbreuken gepleegd op de verplichtingen, vermeld in artikel 8 tot en met 13, en heeft vervolgens een schriftelijke aanmaning ontvangen om die verplichtingen na te leven;"},{"id":"e10","sourceId":"flemish-gipod-decree-2014","passageId":"p-06f83c8ee913496b1538646d","versionId":"1423526","versionStart":"2021-05-10","quote":"3° de betrokken persoon heeft, al dan niet bijgestaan door een raadsman, de kans gekregen om gehoord te worden."},{"id":"e11","sourceId":"flemish-gipod-decree-2014","passageId":"p-06f83c8ee913496b1538646d","versionId":"1423526","versionStart":"2021-05-10","quote":"Bij het bepalen van het bedrag van de administratieve geldboete wordt rekening gehouden met de ernst van de inbreuk en, in voorkomend geval, met verzachtende omstandigheden."},{"id":"e12","sourceId":"flemish-gipod-government-decree-2016","passageId":"p-9124e3d03ffe1aaa5b927841","versionId":"1457852","versionStart":"2022-11-13","quote":"Als de vereiste vergunningen sneller starten toelaten dan kan het niet respecteren van de termijnen, vermeld in het eerste lid, 1° tot en met 4°, geen aanleiding geven tot een administratieve boete, vermeld in artikel 16, § 1, eerste lid van het voormelde decreet."},{"id":"e13","sourceId":"flemish-gipod-government-decree-2016","passageId":"p-cb7df2ba234f5c50c9c3969c","versionId":"1457855","versionStart":"2022-11-13","quote":"Als de vereiste vergunningen sneller starten toelaten dan kan het niet respecteren van de termijn, vermeld in het eerste lid, geen aanleiding geven tot een administratieve boete, vermeld in artikel 16, § 1, eerste lid van het voormelde decreet."},{"id":"e14","sourceId":"flemish-gipod-government-decree-2016","passageId":"p-f4485e513dc3cafe28391e6d","versionId":"1457857","versionStart":"2022-11-13","quote":"Als de vereiste vergunningen sneller starten toelaten dan kan het niet respecteren van de termijn, vermeld in het eerste lid, geen aanleiding geven tot een administratieve boete, vermeld in artikel 16, § 1, eerste lid van het voormelde decreet."},{"id":"e15","sourceId":"flemish-gipod-decree-2014","passageId":"p-a2b0b16fbbbc1179e8356b10","versionId":"1423526","versionStart":"2021-05-10","quote":"De kennisgeving van de beslissing vermeldt het bedrag, de wijze waarop en de termijn waarbinnen de boete moet worden betaald alsook de wijze waarop en de termijn waarbinnen beroep tegen de beslissing ingesteld kan worden."},{"id":"e16","sourceId":"flemish-gipod-government-decree-2016","passageId":"p-f7ea911ef6c876803c389bd2","versionId":"1305666","versionStart":"2017-01-01","quote":"Als de betrokkene niet in beroep gaat, is dat binnen de termijn van dertig dagen vanaf de datum van de afgifte op de post van de aangetekende brief of vanaf de datum van de brief tegen ontvangstbewijs, vermeld in artikel 16, § 2, derde lid. In geval van een bevestigende beslissing door de beroepsinstantie moet de betrokkene de administratieve geldboete betalen binnen dertig dagen na ontvangst van de beslissing van de beroepsinstantie."},{"id":"e17","sourceId":"flemish-gipod-government-decree-2016","passageId":"p-f7ea911ef6c876803c389bd2","versionId":"1305666","versionStart":"2017-01-01","quote":"Als het bevoegde personeelslid van het agentschap, vermeld in het eerste lid, een inbreuk vaststelt op de verplichtingen, vermeld in artikel 8 tot en met 13 van het GIPOD-decreet van 4 april 2014, stelt het de betrokkene met een aangetekende brief in gebreke"}],"actor":{"text":"Any natural or legal person bound by GIPOD decree arts. 8 to 13, such as an initiator of earthworks or works.","evidenceIds":["e1"]},"action":{"text":"May receive an administrative fine of EUR 100 to 10,000 after six breaches of the obligations of arts. 8 to 13 that meet the cumulative conditions.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Cumulative: five breaches of the obligations of arts. 8 to 13 followed by a written reminder to comply; a sixth breach within one year of the first; and the person was given the opportunity to be heard ('de kans gekregen om gehoord te worden'), with or without counsel.","evidenceIds":["e1","e9","e2","e10"]},{"text":"Implementing art. 5: when designated agency staff establish a breach of arts. 8 to 13, they put the person on notice by registered letter stating the facts and breaches and order it to comply, insofar as still possible, within a period set by the agency running from the posting of the letter.","evidenceIds":["e17","e5"]}],"exceptions":[{"text":"Implementing arts. 3/1, last paragraph (earthworks), 3/4, second paragraph (works) and 3/6, second paragraph (events): where the required permits allow a faster start, not respecting the GIPOD entry periods cannot give rise to the administrative fine of art. 16, § 1, first paragraph.","evidenceIds":["e12","e13","e14"]}],"timing":[{"text":"The fine can only be imposed within one year after the day of the sixth breach.","evidenceIds":["e3"]},{"text":"The decision is notified by registered letter or letter against receipt; the notice states the amount, how and within what period the fine must be paid, and how and within what period an appeal can be lodged.","evidenceIds":["e4","e15"]},{"text":"Payment within thirty days after the decision becomes final: without appeal, within thirty days from the posting of the registered letter or from the date of the letter against receipt; after a confirming decision of the appeal body, within thirty days after its receipt.","evidenceIds":["e7","e16"]},{"text":"Implementing art. 5 in force since 1 January 2017 (implementing art. 9).","evidenceIds":["e8"]}],"quantities":[{"text":"EUR 100 to 10,000; under the decree the amount takes account of the seriousness of the breach and any mitigating circumstances, and under the implementing decree of the hindrance severity, zone size and duration.","evidenceIds":["e1","e11","e6"]}],"limitations":["Archived Codex Vlaanderen open-data consolidation of the GIPOD decree of 4 April 2014 (SHA-256 fd37a1c0…). Art. 16 version 1423526 (from 10 May 2021) is the latest version of that article in the archived text, which already contains versions from 23 July 2026 of other articles; no later or future version of art. 16 is listed. Amendments after the archive date were not checked.","Archived Codex Vlaanderen open-data consolidation of the GIPOD implementing decree of 9 December 2016 (SHA-256 4c24587d…). Art. 5 version 1305666 (from 1 January 2017) is the only version of that article in the archive; arts. 3/1, 3/4 and 3/6 are in their versions from 13 November 2022. Amendments after the archive date were not checked.","Not covered: art. 16, § 2, first paragraph (the government designates who establishes breaches, imposes the fine and sends reminders; the findings hold until proof to the contrary) and § 3 (collection, writ of execution, five-year limitation of the claim). Art. 16/8 applies art. 16, § 2, except its second paragraph, to another fine of the decree, which this record does not cover. The Flemish enforcement framework of 2023-2026 was not checked for changes to GIPOD sanctions.","The record still joins the decree's fine rule, the implementing decree's notice of default for each established breach (other actor and trigger) and the payment term (other actor and trigger); read them as separate rules. Separate successor records for the notice of default and the payment term are still to be made.","Flie does not connect to GIPOD; a site record could remind the office of these GIPOD and permit deadlines as the company's own planning aid, never as confirmation that the entry or permit exists.","LR5 improvement 2026-12-23: the third condition now states the opportunity to be heard rather than a hearing; added the content of the notice of the decision, both start points of the thirty-day payment period, the no-fine rules of implementing arts. 3/1, 3/4 and 3/6 as an exception, and the archived version facts. Quotations re-checked against the archived texts.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-7822fcd6-6d80-4f87-a320-30860391c93d

- inputSha256: `2143af694a9406a5769cdc4dd47766a16703672e7f9717f5e863d2a657a15e4e`
- dependencyDigests: `{}`
- passages: flemish-environmental-enforcement-government-decree-2025-05-23/p-3f835b318c6f78e5c1cc394f (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-50262597b9939577d1552427 (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-a1cda132b27b724c7d918d11 (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-76aea3365bdd8ad7183fccf9 (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-12346bfad00a80e84e5d5947 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-719608b09d9c15d0d8e33506 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-7a3b7d9c4ceabaf187d71e15 (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-4c9897f575ba170c8670cff4 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7822fcd6-6d80-4f87-a320-30860391c93d","kind":"obligation","title":"Omgevingshandhavingsbesluit art. 17: goods removed and stored during ex officio execution of a restoration or security decision (art. 71 Kaderdecreet) are recorded in a custody report, a copy of which goes to the person who controlled them and the known right holder; return may be withheld until execution and storage costs are paid; goods not claimed within ninety days of removal may be sold or, only if sale is not possible, transferred free of charge to a third party or destroyed, with reasonable efforts to identify and inform the right holder of an intended transfer or destruction, and never within fourteen days of the copy unless hazardous or perishable","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-50262597b9939577d1552427","versionStart":"2026-04-01","quote":"Als zaken op grond van de bevoegdheid, vermeld in artikel 71, §1, tweede lid, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, worden meegevoerd en opgeslagen, meldt de gerechtsdeurwaarder, de toezichthouder of de herstelinstanties, vermeld in artikel 16.1.3, §1, eerste lid, van het decreet van 5 april 1995, of artikel 1.4.9, §1, van de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009, dat in een verslag van bewaring."},{"id":"e2","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-50262597b9939577d1552427","versionStart":"2026-04-01","quote":"Een afschrift van het verslag van bewaring wordt verstrekt aan degene die de zaken onder beheer had en, als dat een andere persoon is en als die bekend is, aan de rechthebbende."},{"id":"e3","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-a1cda132b27b724c7d918d11","versionStart":"2026-04-01","quote":"zijn bevoegd om de afgifte op te schorten tot de kosten die verbonden zijn aan de ambtshalve uitvoering van de bestuurlijke herstel- of beveiligingsbeslissing, met inbegrip van de kosten voor de voorbereiding ervan, en de kosten van bewaring, zijn voldaan."},{"id":"e4","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-a1cda132b27b724c7d918d11","versionStart":"2026-04-01","quote":"kan de afgifte alleen afhankelijk worden gesteld van de betaling van de kosten van bewaring."},{"id":"e5","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-76aea3365bdd8ad7183fccf9","versionStart":"2026-04-01","quote":"Als de meegevoerde en opgeslagen zaken niet binnen negentig dagen na het meevoeren worden opgeëist door de rechthebbende, is de gerechtsdeurwaarder, de toezichthouder of de herstelinstantie gerechtigd ze te verkopen of, als verkoop niet mogelijk is, de zaak om niet aan een derde in eigendom over te dragen of te laten vernietigen."},{"id":"e6","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-76aea3365bdd8ad7183fccf9","versionStart":"2026-04-01","quote":"Verkoop, eigendomsoverdracht om niet of vernietiging kan nooit plaatsvinden binnen veertien dagen na de verstrekking van het afschrift, vermeld in paragraaf 1, tenzij het gevaarlijke stoffen of eerder aan bederf onderhevige stoffen betreft."},{"id":"e7","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-7a3b7d9c4ceabaf187d71e15","versionStart":"2026-04-01","quote":"3° dit besluit, met uitzondering van artikel 18, dat in werking treedt op de dag die volgt op de bekendmaking ervan in het Belgisch Staatsblad."},{"id":"e8","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-76aea3365bdd8ad7183fccf9","versionStart":"2026-04-01","quote":"De termijn van negentig dagen, vermeld in het eerste lid, hoeft niet te worden afgewacht zodra de kosten van bewaring, vermeerderd met de kosten die geraamd zijn voor de verkoop, de eigendomsoverdracht om niet of de vernietiging, in verhouding tot de waarde van de zaak onevenredig hoog worden."},{"id":"e9","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-a1cda132b27b724c7d918d11","versionStart":"2026-04-01","quote":"zorgen voor de bewaring van de opgeslagen zaken en geven die zaken terug aan de rechthebbende."},{"id":"e10","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-76aea3365bdd8ad7183fccf9","versionStart":"2026-04-01","quote":"In voorkomend geval worden redelijke inspanningen geleverd om de rechthebbende te identificeren en tijdig op de hoogte te brengen van de voorgenomen eigendomsoverdracht of vernietiging."}],"actor":{"text":"The bailiff, supervisor or restoration authority that removes and stores goods, and the person who controlled them or the right holder (for example a contractor whose equipment or materials are removed from a site).","evidenceIds":["e1","e2"]},"action":{"text":"The goods are recorded in a custody report with a copy to the person who controlled them and the known right holder; they are kept and returned to the right holder. Where goods are to be transferred free of charge or destroyed, reasonable efforts are made to identify the right holder and inform that person in time of the intended transfer or destruction.","evidenceIds":["e1","e2","e9","e10"]},"conditions":[{"text":"Return can be suspended until the costs of the ex officio execution (including preparation) and of storage are paid; if no right holder is a liable offender or holder of rights under art. 71 § 2, only storage costs can be required.","evidenceIds":["e3","e4"]}],"exceptions":[{"text":"The ninety days need not be awaited when storage and disposal costs become disproportionate to the value; sale, transfer or destruction never within fourteen days of the copy, except hazardous or perishable substances.","evidenceIds":["e8","e6"]}],"timing":[{"text":"Unclaimed by the right holder within ninety days of removal: the custodian may sell the goods or, if sale is not possible, transfer them free of charge to a third party or have them destroyed; never within fourteen days of the copy of the custody report.","evidenceIds":["e5","e6"]},{"text":"The decree applies from 1 April 2026.","evidenceIds":["e7"]}],"quantities":[{"text":"Ninety days; fourteen days.","evidenceIds":["e5","e6"]}],"limitations":["Implements art. 71 § 1, second paragraph of the Kaderdecreet (sealing and removal during ex officio execution; see lk-02b118c4, lk-07e4f292). The archived Codex consolidation of the Kaderdecreet (flemish-enforcement-framework-decree-2023-codex) holds that paragraph in the version from 8 September 2026, as amended by art. 79 of the decree of 5 June 2026 (flemish-enforcement-second-implementation-decree-2026): 'De Vlaamse Regering kan de nadere regels bepalen voor de bewaring, teruggave en, indien noodzakelijk, eigendomsoverdracht om niet of vernietiging van de meegevoerde zaken aan de rechthebbenden.' Art. 17 itself has one archived version (from 1 April 2026).","A Flie equipment or vehicle record could note a custody report and its date as company-entered data so the ninety-day claim period is visible; Flie should not compute legal consequences.","Source: Flemish Government decree of 23 May 2025 on environmental enforcement (Omgevingshandhavingsbesluit, Belgian Official Gazette 28 July 2025, numac 2025005435) as archived from Codex Vlaanderen open data, consolidated plain text without version IDs (SHA-256 243711fd…78a87b). The archived text holds several versions of the annexes side by side (unheaded, '(vanaf )', '(vanaf 2026-04-01)', '(vanaf 2026-07-23)', '(vanaf 2026-11-03)', '(vanaf 2026-12-11)'); this proposition cites articles of the decree itself, which have one version each in the archive. The authentic Gazette text, corrections and amendments after the archive date were not verified.","LR5 improvement 2026-12-23: sale-first order of art. 17 § 3 restored (free transfer or destruction only if sale is not possible); the reasonable-efforts duty of art. 17 § 3 is now part of the action (new evidence e10); the limitation cites the version of Kaderdecreet art. 71 § 1, second paragraph from 8 September 2026. The record still joins §§ 1, 2 and 3 of art. 17; reviewers asked for a split, which was not made in this improvement and remains open.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; it does not establish that a company, site, installation or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."]}
```

## lk-7c49be52-b2ac-41c1-a4ea-802e398bcdc5

- inputSha256: `285ccf032e003f809a56fcade75d0a0e370d593ce486cab2279b4a6254810cb7`
- dependencyDigests: `{}`
- passages: flemish-permit-free-acts-decree-2010-07-16/p-a3775510372d460760d7d5e1 (context), flemish-permit-free-acts-decree-2010-07-16/p-efc534bfca2b33939fbe954b (cited), flemish-permit-free-acts-decree-2010-07-16/p-0887e8391b47c67ebce7d3c6 (cited), flemish-permit-free-acts-decree-2010-07-16/p-b71a12493a95ced571d2f1a6 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7c49be52-b2ac-41c1-a4ea-802e398bcdc5","kind":"exception","title":"Permit-free acts decree arts. 13.1 and 13.2 (Justel text updated to 26 November 2026): no urban-development permit is needed for demolishing installations or constructions that are themselves exempt under the decree, nor for the complete demolition of free-standing structures or constructions, unless they are small elements of value for the living environment or local identity (fountains, wayside chapels, enclosure walls, bake houses, ice cellars and the like), buildings or constructions in the inventory of architectural heritage or in areas designated on the regional plans or in comparable urban-development prescriptions as of cultural, historical or aesthetic value, non-residential buildings with a total building volume greater than 1,000 m³ or mainly residential buildings greater than 5,000 m³ (single-family houses excepted from this volume limit only), or demolition in the context of infrastructure works with a volume greater than 250 m³; under a separate sentence of art. 13.2 with its own condition, the complete or partial demolition of pavements not in the heritage inventory is also permit-free","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-efc534bfca2b33939fbe954b","quote":"is niet nodig voor het slopen of verwijderen van installaties of constructies die vallen onder de bepalingen van dit besluit."},{"id":"e2","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-0887e8391b47c67ebce7d3c6","quote":"is niet nodig voor de volledige afbraak van vrijstaande bouwwerken of constructies, op voorwaarde dat aan al de volgende vereisten voldaan is :"},{"id":"e3","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-0887e8391b47c67ebce7d3c6","quote":"1� het betreft geen kleine elementen en constructies, ge�soleerd of deel uitmakend van een geheel, die van belang zijn voor de kwaliteit van de leefomgeving, een volkskundige, historische of esthetische waarde hebben, als referentie dienen voor de bevolking van een buurt of wijk, of bijdragen tot het gevoel van een plaatselijke bevolking tot een bepaalde plek te behoren, zoals fonteinen, kiosken, pompen, putten, kruisen, calvaries, veldkapellen, standbeelden, wegwijzers, schandpalen, grenspalen, mijlpalen, lantaarnpalen, uurwerken, klokkenspelen, zonnewijzers, hekkens, omheiningsmuren, luifels, graven, herkenningstekens van merkwaardige gebeurtenissen uit het verleden, balies, straatmeubilair, waterkunstwerkjes, bakhuizen, houtskeletbouw, koetshuizen, oranjerie�n, pri�len, ijskelders;"},{"id":"e4","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-0887e8391b47c67ebce7d3c6","quote":"2� het betreft geen gebouwen of constructies die opgenomen zijn in de inventaris van het bouwkundig erfgoed, [2 vastgesteld]2 met toepassing van artikel [1 4.1.1 van het decreet van 12 juli 2013 betreffende het onroerend erfgoed]1 [5 of die liggen in gebieden die op de gewestplannen of in vergelijkbare stedenbouwkundige voorschriften aangewezen zijn als gebieden met culturele, historische of esthetische waarde]5 ;"},{"id":"e5","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-0887e8391b47c67ebce7d3c6","quote":"3� [4 het betreft geen afbraak van gebouwen waarvan het totale bouwvolume groter is dan 1000 kubieke meter voor alle niet-residenti�le gebouwen, of groter dan 5000 kubieke meter voor alle in hoofdzaak residenti�le gebouwen, met uitzondering van eengezinswoningen;]4\n[4 4� het betreft geen afbraak in het kader van infrastructuurwerken waarvan het volume groter is dan 250 kubieke meter.]4"},{"id":"e6","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-0887e8391b47c67ebce7d3c6","quote":"[4 Een omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor de volledige of gedeeltelijke afbraak van verhardingen op voorwaarde dat de verhardingen niet zijn opgenomen in de inventaris van het bouwkundig erfgoed"},{"id":"e7","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-0887e8391b47c67ebce7d3c6","quote":"(4)<BVR 2022-11-25/07, art. 22, 018; Inwerkingtreding : 01-01-2023>\n(5)<BVR 2024-06-07/26, art. 21, 021; Inwerkingtreding : 24-08-2024>"},{"id":"e8","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-0887e8391b47c67ebce7d3c6","quote":"[4 Een omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor de volledige of gedeeltelijke afbraak van verhardingen op voorwaarde dat de verhardingen niet zijn opgenomen in de inventaris van het bouwkundig erfgoed, vastgesteld met toepassing van artikel 4.1.1 van het decreet van 12 juli 2013 betreffende het onroerend erfgoed.]4"}],"actor":{"text":"Demolition contractor and the owner ordering the demolition.","evidenceIds":["e2"]},"action":{"text":"May completely demolish free-standing structures, and demolish exempt installations and pavements, without an environmental permit for urban-development acts, within the limits.","evidenceIds":["e1","e2","e6"]},"conditions":[{"text":"Complete demolition of a free-standing structure or construction (partial demolition of buildings is not covered by this item); the four requirements of art. 13.2, first paragraph (the exceptions below on small elements, heritage, volumes and infrastructure works), apply to this exemption only. Art. 13.1 (demolition or removal of installations or constructions that fall under the provisions of the decree) sets no condition of its own, and the pavement sentence of art. 13.2 sets only its own heritage-inventory condition.","evidenceIds":["e1","e2","e8"]}],"exceptions":[{"text":"Not for small elements of value for the living environment or local identity (fountains, kiosks, pumps, crosses, wayside chapels, enclosure walls, bake houses and similar).","evidenceIds":["e3"]},{"text":"Not for buildings or constructions in the established inventory of architectural heritage, or in areas designated on the regional plans or similar rules as of cultural, historical or aesthetic value.","evidenceIds":["e4"]},{"text":"Not for demolition of non-residential buildings with a total building volume greater than 1,000 m³ or of mainly residential buildings greater than 5,000 m³ (the 5,000 m³ limit does not apply to single-family houses; the other requirements still do), nor for demolition in the context of infrastructure works with a volume greater than 250 m³.","evidenceIds":["e5"]},{"text":"Pavements in the inventory of architectural heritage established under art. 4.1.1 of the Immovable Heritage Decree are not covered by the pavement-demolition exemption.","evidenceIds":["e6","e8"]}],"timing":[{"text":"The volume thresholds date from an amendment in force on 1 January 2023; the regional-plan heritage-area exclusion from 24 August 2024.","evidenceIds":["e7"]}],"quantities":[{"text":"Greater than 1,000 m³ for non-residential buildings; greater than 5,000 m³ for mainly residential buildings other than single-family houses; greater than 250 m³ for demolition in infrastructure works (the text excludes only volumes greater than these values).","evidenceIds":["e5"]}],"limitations":["Archived Justel consolidation of the Flemish Government decree of 16 July 2010 on urban-development acts for which no environmental permit is needed (vrijstellingsbesluit, SHA-256 6a35a78a…); its header states text updates up to 26 November 2026. The passages carry no version dates and the extraction replaces the degree sign and accented letters with a replacement character. Whether the quoted text is the one in force on 9 December 2026 was not verified.","Art. 13.1 (p-efc534bfca2b33939fbe954b) is outside this batch's assigned passages and is cited as context. A demolition can still require other steps not researched here: asbestos inventory and removal rules, a demolition-waste management plan or tracking (Materials Decree, VLAREMA), a notification of works to the social-security services, archaeology and road-occupation permits. Whether a building is 'free-standing' (vrijstaand) was not researched.","The general limits of arts. 1.2 to 1.6 apply to every exemption in this decree (other legislation such as heritage and archaeology, conflicting permit conditions, plans and recent subdivision permits, acts needing an EIA, appropriate assessment or mobility study, watercourse strips); see the companion proposition on those articles.","For Flie: whether a job is permit-free depends on facts Flie cannot verify (zoning, whether the building is mainly permitted or deemed permitted, heritage status, distances, plans). Flie may at most record the company's own assessment for a site as unvalidated office data; it must not decide that no permit is needed.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-23: after a GPT-6.2 review (gpt62-lr7c-20261220-1723), verified against arts. 13.1 to 13.3: the title and the exceptions now name comparable urban-development prescriptions beside the regional plans, state the volume limits as 'greater than' with the single-family exception limited to the residential volume limit, and say which requirements belong to which of the three exemptions (art. 13.1, art. 13.2 first paragraph, pavement sentence). Art. 13.3 (pylons and masts) is a separate exemption not stated here. These exemptions from the urban-development permit are not a permission under heritage, waste or asbestos rules. The split into three records that the review proposed is prepared but not made in this improvement (see the improvement result)."]}
```

## lk-8a055ea1-2ee8-48ae-8c96-f060c69b3ba8

- inputSha256: `8734073521e3af2c4ba9b95f01eac4a7c15eea470277bbe770aae648136c0c8c`
- dependencyDigests: `{}`
- passages: flemish-permit-government-decree-2015/p-2049b53d8cd3f5477dfc1d31 (context), flemish-permit-government-decree-2015/p-05e9afb5583136f27dcc912b (cited), flemish-permit-government-decree-2015/p-550ecbbf195299025ac43477 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-8a055ea1-2ee8-48ae-8c96-f060c69b3ba8","kind":"obligation","title":"Omgevingsvergunningsbesluit addendum B25 (rainwater and surface water, version from 1 December 2025): an application or notification states whether the project lies in a flood-prone area and how that is taken into account, and whether it concerns works in a watercourse bed without authorisation or within the five-metre easement zone along an unnavigable watercourse; detailed plans are then added to obtain the watercourse manager's authorisation or advice, and under the notification procedure no authorisation can be obtained, so a separate request to the watercourse manager is needed","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-permit-government-decree-2015","passageId":"p-05e9afb5583136f27dcc912b","versionId":"1534814","versionStart":"2025-12-01","quote":"1 Ligt het project in een overstromingsgevoelig gebied?\nU kunt dit nagaan op www.waterinfo.be/informatieplicht.\nja. Motiveer op welke wijze daarmee rekening is gehouden.\nMogelijke maatregelen zijn overstromingsveilig bouwen en het gebruiken van aangepaste machines en opslaglocaties."},{"id":"e2","sourceId":"flemish-permit-government-decree-2015","passageId":"p-05e9afb5583136f27dcc912b","versionId":"1534814","versionStart":"2025-12-01","quote":"2 Heeft de aanvraag betrekking op werken aan de bedding van de waterloop waarvoor nog geen machtiging is verkregen of op werken binnen de vijf meter erfdienstbaarheidszone langs een onbevaarbare waterloop?"},{"id":"e3","sourceId":"flemish-permit-government-decree-2015","passageId":"p-05e9afb5583136f27dcc912b","versionId":"1534814","versionStart":"2025-12-01","quote":"ja. Voeg bij dit formulier detailplannen van de werken om de noodzakelijke machtiging of het advies van de waterloopbeheerder te verkrijgen. U kan geen machtiging verkrijgen als de meldingsprocedure wordt gevolgd. In dat geval dient u bijkomend een aparte vraag tot machtiging te stellen aan de waterloopbeheerder."}],"actor":{"text":"Applicant or notifier of urban-development works or a classified activity near a watercourse or in a flood-prone area.","evidenceIds":["e1","e2"]},"action":{"text":"States the flood-prone status with the measures taken, and for works in a watercourse bed or within 5 m of an unnavigable watercourse adds detailed plans for the watercourse manager's authorisation or advice.","evidenceIds":["e1","e3"]},"conditions":[{"text":"Works in the bed of a watercourse without authorisation yet, or within the 5 m easement zone along an unnavigable watercourse.","evidenceIds":["e2"]},{"text":"The form adds that no authorisation can be obtained when the notification procedure is followed; a separate request for authorisation must then be made to the watercourse manager.","evidenceIds":["e3"]}],"quantities":[{"text":"5 m easement zone along unnavigable watercourses.","evidenceIds":["e2"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Flemish Government decree of 27 November 2015 implementing the Environmental Permit Decree (Omgevingsvergunningsbesluit, SHA-256 e59bf004…); the quoted text is form text (application or notification form and addenda) included in that consolidation, mechanically labelled by the index, in the version dated from 1 December 2025. Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","The quoted text is part of an official form and its addenda; it states what an application or notification must contain and summarises other rules. The underlying obligations sit in the Environmental Permit Decree, VLAREM, the notification and exemption decrees and other instruments that were not checked here.","The Act of 28 December 1967 on unnavigable watercourses is archived (flemish-unnavigable-watercourses-act-1967-12-28) and was read in part, not quoted: art. 12, § 1 (version from 20 July 2024) requires persons other than the competent water manager to obtain the water manager's authorisation before carrying out works on, over or under the watercourse, and a favourable advice of the water manager on an application for an environmental permit for urban-planning works or parcelling counts as authorisation if its conditions are imposed in the permit; art. 17 (version from 29 June 2019) refers to a strip of five metres from the end of the bank zone within which no compensation is due for passage and for depositing cuttings and harmless dredgings. Whether the form's 'five-metre easement zone' rests on art. 17 or on other provisions (including the Water Code) was not established.","For Flie, a site flag 'works within 5 m of a watercourse' could remind the office to check that the client holds the authorisation; Flie must not treat that flag as proof that one exists.","LR5 improvement 2026-12-23: the notification-procedure statement moved from exceptions to conditions, as it adds a separate request rather than excepting the duty (finding of claude-w25-rev-a), and the limitation on the 1967 Act now says what its arts. 12 and 17 provide (finding of claude-w25-rev-b). The record still joins two form questions with different triggers (flood-prone area; watercourse works); the split proposed by claude-w25-rev-b was not made in this improvement.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-9236a9be-0aee-4a11-bfcf-5517816ea5ce

- inputSha256: `2da513a3753be69861615891e61c944b7f8af01fd1671e6782307ec282405f71`
- dependencyDigests: `{}`
- passages: flemish-environmental-enforcement-government-decree-2025-05-23/p-7a3b7d9c4ceabaf187d71e15 (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-4c9897f575ba170c8670cff4 (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-9821ac0879adc3b2676e99bd (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-719608b09d9c15d0d8e33506 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-76aea3365bdd8ad7183fccf9 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-12346bfad00a80e84e5d5947 (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-2a64b06cce5c7f02009f9a9b (context)

```json
{"schemaVersion":"1.1.0","id":"lk-9236a9be-0aee-4a11-bfcf-5517816ea5ce","kind":"amendment","title":"Omgevingshandhavingsbesluit arts. 20 and 25: the decree applies from 1 April 2026 (art. 18 from the day after publication in the Belgian Official Gazette) and from that date repeals the decree of 28 April 2000 on the administrative fine for breaching a stop order (stakingsbevel), the Milieuhandhavingsbesluit of 12 December 2008 implementing title XVI DABM, and the Handhavingsbesluit Ruimtelijke Ordening of 9 February 2018","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-4c9897f575ba170c8670cff4","versionStart":"2026-04-01","quote":"1° het besluit van de Vlaamse regering van 28 april 2000 betreffende de administratieve geldboete voor het overtreden van een stakingsbevel, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 7 juli 2023;\n2° het besluit van de Vlaamse Regering van 12 december 2008 tot uitvoering van titel XVI van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, het laatst gewijzigd bij besluit van de Vlaamse Regering van 31 januari 2025;"},{"id":"e2","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-4c9897f575ba170c8670cff4","versionStart":"2026-04-01","quote":"4° het Handhavingsbesluit Ruimtelijke Ordening van 9 februari 2018, gewijzigd bij het besluit van 7 juli 2023;"},{"id":"e3","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-7a3b7d9c4ceabaf187d71e15","versionStart":"2026-04-01","quote":"De volgende regelgevende teksten treden in werking op 1 april 2026:"},{"id":"e4","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-7a3b7d9c4ceabaf187d71e15","versionStart":"2026-04-01","quote":"3° dit besluit, met uitzondering van artikel 18, dat in werking treedt op de dag die volgt op de bekendmaking ervan in het Belgisch Staatsblad."},{"id":"e5","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-7a3b7d9c4ceabaf187d71e15","versionStart":"2026-04-01","quote":"1° hoofdstuk 2 tot en met 10, 12 tot en met 14, 16 tot en met 22, 24, 28 en 29 van het decreet van 26 april 2024 tot wijziging van diverse decreten, wat betreft de implementatie van het kaderdecreet Vlaamse Handhaving van 14 juli 2023;"},{"id":"e6","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-12346bfad00a80e84e5d5947","versionStart":"2025-07-29","quote":"ART 18. (vanaf 2025-07-29)"}],"actor":{"text":"The Flemish Government.","evidenceIds":["e3"]},"action":{"text":"Brings the decree (and most chapters of the decree of 26 April 2024 implementing the Kaderdecreet in sectoral decrees) into force on 1 April 2026 and repeals the earlier environmental and spatial-planning enforcement decrees, including the decree on the administrative fine for breaching a stop order.","evidenceIds":["e1","e2","e3","e4","e5"]},"timing":[{"text":"1 April 2026; art. 18 (allocation of enforcement proceeds to municipalities) from the day after publication, shown in Codex as 29 July 2025.","evidenceIds":["e3","e4","e6"]}],"limitations":["Stop orders on construction sites and fines for ignoring them now follow the Kaderdecreet (security measures, lk-d8904653; penalties, lk-ecf981d1) and the amended Spatial Planning Code, not the repealed 2000 decree; the replacement rules for spatial planning were not researched here.","Facts before 1 April 2026 may still be handled under transitional rules of the Kaderdecreet (lk-0b6f571f); not re-examined.","Points 3°, 5° and 6° of art. 20 (High Council members' fees; ministerial model forms for spatial-planning settlements and restoration certificates) were read and not restated.","Source: Flemish Government decree of 23 May 2025 on environmental enforcement (Omgevingshandhavingsbesluit, Belgian Official Gazette 28 July 2025, numac 2025005435) as archived from Codex Vlaanderen open data, consolidated plain text without version IDs (SHA-256 243711fd…78a87b). The archived text holds several versions of the annexes side by side (unheaded, '(vanaf )', '(vanaf 2026-04-01)', '(vanaf 2026-07-23)', '(vanaf 2026-11-03)', '(vanaf 2026-12-11)'); this proposition cites articles of the decree itself, which have one version each in the archive. The authentic Gazette text, corrections and amendments after the archive date were not verified.","Art. 25, 2° also brings art. 57ter of the decree of 21 October 1997 on nature conservation (inserted by the decree of 26 April 2019) into force on 1 April 2026; not restated as a claim.","The decree's own transitional articles accompanying the repeals were read and are not restated: art. 21 (until the Vlaamse herstelraad is composed under art. 16 § 4, its powers are exercised by the Hoge Raad voor de Handhavingsuitvoering, members' mandates extended at most until 1 April 2027), art. 22 (the omgevingshandhavingsprogramma of 16 December 2022 is equated with an enforcement programme and continues until replaced, in so far as not contrary to Flemish rules or the art. 19 policy lines), art. 23 (institutions recognised and training begun under the repealed decree of 12 December 2008 are equated; the equation of institutions lapses on 31 December 2027 unless approved amended curricula exist) and art. 24 (reading of art. 6 § 5 until 8 April 2026).","Arts. 20 and 25 have one archived version each (from 1 April 2026); the authentic Belgian Official Gazette text and corrections were not verified. Nothing here states how facts before 1 April 2026 are dealt with.","LR5 improvement 2026-12-23: limitations now name art. 25, 2° and the transitional arts. 21 to 24; the text of the claims is unchanged. Reviewers asked to split the commencement (art. 25) from the repeals (art. 20); that split was not made in this improvement and remains open.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; it does not establish that a company, site, installation or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."]}
```

## lk-db306c74-cdbd-4750-8bbd-c4eb36f7c7b2

- inputSha256: `02e967ef9657adaf38c583c0a583a68e2ac45d8a5cb734f4d94ff851230705d5`
- dependencyDigests: `{}`
- passages: flemish-permit-free-acts-decree-2010-07-16/p-413f6dff82de3eb96e2d2524 (context), flemish-permit-free-acts-decree-2010-07-16/p-db62df27f549c3d1595f9a97 (cited), flemish-permit-free-acts-decree-2010-07-16/p-198352833445d4dccfdc8429 (cited), flemish-permit-free-acts-decree-2010-07-16/p-2c42d51a7592efffe0efb834 (cited), flemish-permit-free-acts-decree-2010-07-16/p-38265b790236627d547b1344 (context), flemish-permit-free-acts-architect-amendment-decree-2026-07-10/p-f00e2a788c2e6ac134a12140 (context), flemish-permit-free-acts-architect-amendment-decree-2026-07-10/p-6ec7e2272857d66f9ddc5c96 (cited), flemish-permit-free-acts-architect-amendment-decree-2026-07-10/p-d54638ea71939790ebb0e894 (context), flemish-permit-free-acts-architect-amendment-decree-2026-07-10/p-f1ceaf5104b91dd7644a623a (context), flemish-permit-free-acts-architect-amendment-decree-2026-07-10/p-71edb344e542537ab763445b (cited), flemish-permit-free-acts-architect-amendment-decree-2026-07-10/p-da2dda6a8509d14dfed9e7f7 (context), flemish-permit-free-acts-amendment-decree-2026-02-06/p-c3f15c4b9fc86725c1d9fe40 (context), flemish-permit-free-acts-amendment-decree-2026-02-06/p-241d78e420519f38a6642a94 (cited), flemish-permit-free-acts-amendment-decree-2026-02-06/p-c31a0b43a5a54e9b870430c0 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-db306c74-cdbd-4750-8bbd-c4eb36f7c7b2","kind":"exception","title":"Permit-free acts decree art. 2.1, 1° to 4°, with art. 2.2 (Justel text updated to 26 November 2026): at mainly permitted or deemed-permitted dwellings no urban-development permit is needed for customary underground constructions (unless contrary to an approved building-line or expropriation plan), works on façades and roofs that do not worsen the energy performance or change the physical building volume, external insulation of façades and roofs up to 26 cm with its usual finish without crossing the building line, solar panels or solar water heaters on a flat roof (up to 1 m above the roof edge), integrated in or on a pitched roof, on a façade (up to 4 m² per façade) or on a balcony railing, and interior renovations; where façade, roof or interior works involve stability works the exemption applies only if an architect is appointed for design and supervision; the works must be within 30 m of the dwelling, without a permit-bound change of function or of the number of dwelling units, and façade works, insulation and façade or balcony solar panels are excluded in World Heritage areas and their buffer zones and on inventoried but unprotected buildings","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-db62df27f549c3d1595f9a97","quote":"is niet nodig voor de volgende handelingen [6 in, aan en bij hoofdzakelijk vergunde of vergund geachte woningen]6 :"},{"id":"e2","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-db62df27f549c3d1595f9a97","quote":"1� [6 gebruikelijke ondergrondse constructies, tenzij die strijdig zijn met een goedgekeurd rooilijnplan, een in een goedgekeurd rooilijnplan opgenomen achteruitbouwstrook of een goedgekeurd onteigeningsplan]6;"},{"id":"e3","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-db62df27f549c3d1595f9a97","quote":"2� [7 handelingen aan gevels en daken, zonder de energieprestatie van het gebouw te verslechteren en zonder het fysieke bouwvolume te wijzigen.]7 [8 Als de handelingen gepaard gaan met stabiliteitswerken geldt de vrijstelling alleen als een architect wordt aangesteld voor het ontwerp en de controle van de handelingen]8;"},{"id":"e4","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-db62df27f549c3d1595f9a97","quote":"2/1� [7 het aanbrengen van isolatie, met inbegrip van de gebruikelijke afwerking ervan, aan de buitenzijde van gevels en daken tot een maximum van 26 centimeter, voor zover de rooilijn niet overschreden wordt]7;"},{"id":"e5","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-db62df27f549c3d1595f9a97","quote":"3� [7 zonnepanelen of zonneboilers die aan een van volgende voorwaarden voldoen:\na) ze zijn geplaatst op een plat dak, tot maximaal 1 meter boven de dakrand;\nb) ze zijn ge�ntegreerd in of op het hellende dakvlak;\nc) ze zijn bevestigd op een gevel, met een totale maximale oppervlakte van vier vierkante meter per gevel;\nd) ze zijn bevestigd aan een balkonafsluiting]7;"},{"id":"e6","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-db62df27f549c3d1595f9a97","quote":"4� [7 binnenverbouwingen.]7 [8 Als de handelingen gepaard gaan met stabiliteitswerken geldt de vrijstelling alleen als een architect wordt aangesteld voor het ontwerp en de controle van de handelingen]8;"},{"id":"e7","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-198352833445d4dccfdc8429","quote":"(7)<BVR 2026-02-06/03, art. 2, 023; Inwerkingtreding : 01-03-2026>\n(8)<BVR 2026-07-10/20, art. 14, 024; Inwerkingtreding : 05-09-2026>"},{"id":"e8","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-2c42d51a7592efffe0efb834","quote":"worden volledig uitgevoerd binnen een straal van 30 meter van [4 de betrokken hoofdzakelijk]4 vergunde of vergund geachte residenti�le woning of bedrijfswoning;]3\n2� er wordt geen vergunningsplichtige functiewijziging doorgevoerd;\n3� het aantal woongelegenheden blijft ongewijzigd;"},{"id":"e9","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-2c42d51a7592efffe0efb834","quote":"6� de handelingen, vermeld in artikel 2.1, 2�, 2/1�, 3�, c) en d), van dit besluit, worden niet uitgevoerd:\na) in gebieden die erkend zijn als werelderfgoed of die in de bufferzone van het werelderfgoed liggen"},{"id":"e10","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-2c42d51a7592efffe0efb834","quote":"b) aan gebouwen die opgenomen zijn in de vastgestelde inventaris van bouwkundig erfgoed, vermeld in artikel 4.1.1. van het Onroerenderfgoedbesluit van 16 mei 2014, maar die niet beschermd zijn]5."},{"id":"e11","sourceId":"flemish-permit-free-acts-architect-amendment-decree-2026-07-10","passageId":"p-6ec7e2272857d66f9ddc5c96","versionId":"1549450","versionStart":"2026-09-05","quote":"Aan artikel 2.1, 2° en 4°, van het besluit van de Vlaamse Regering van 16 juli 2010 tot bepaling van stedenbouwkundige handelingen waarvoor geen omgevingsvergunning nodig is, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 6 februari 2026, wordt telkens de zin “Als de handelingen gepaard gaan met stabiliteitswerken geldt de vrijstelling alleen als een architect wordt aangesteld voor het ontwerp en de controle van de handelingen;” toegevoegd."},{"id":"e12","sourceId":"flemish-permit-free-acts-architect-amendment-decree-2026-07-10","passageId":"p-71edb344e542537ab763445b","versionId":"1549372","versionStart":"2026-09-05","quote":"Artikel 1, 11, 12, 13 en 16, 2°, van dit besluit hebben uitwerking met ingang van 1 januari 2025."},{"id":"e13","sourceId":"flemish-permit-free-acts-amendment-decree-2026-02-06","passageId":"p-241d78e420519f38a6642a94","versionId":"1539327","versionStart":"2026-03-01","quote":"“2° handelingen aan gevels en daken, zonder de energieprestatie van het gebouw te verslechteren en zonder het fysieke bouwvolume te wijzigen;”;"},{"id":"e14","sourceId":"flemish-permit-free-acts-amendment-decree-2026-02-06","passageId":"p-241d78e420519f38a6642a94","versionId":"1539327","versionStart":"2026-03-01","quote":"“4° binnenverbouwingen;”;"}],"actor":{"text":"Owner of a mainly permitted or deemed-permitted dwelling and the contractor carrying out renovation, insulation or solar works there.","evidenceIds":["e1"]},"action":{"text":"May carry out the listed works without an environmental permit for urban-development acts, within the conditions.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"conditions":[{"text":"Façade and roof works must not worsen the building's energy performance or change its physical volume.","evidenceIds":["e3"]},{"text":"If façade, roof or interior works involve stability works, an architect must be appointed for design and supervision for the exemption to apply.","evidenceIds":["e3","e6"]},{"text":"External insulation may not cross the building line (rooilijn).","evidenceIds":["e4"]},{"text":"Solar panels or solar water heaters: on a flat roof up to 1 m above the roof edge, integrated in or on a pitched roof, on a façade up to 4 m² per façade, or on a balcony railing.","evidenceIds":["e5"]},{"text":"The works are carried out entirely within 30 m of the mainly permitted or deemed-permitted dwelling, without a permit-bound change of function and without changing the number of dwelling units.","evidenceIds":["e8"]}],"exceptions":[{"text":"Underground constructions contrary to an approved building-line plan, its setback zone or an approved expropriation plan are not exempt.","evidenceIds":["e2"]},{"text":"Façade and roof works, external insulation and façade or balcony solar panels are not exempt in World Heritage areas or their buffer zones, or on buildings in the established inventory of architectural heritage that are not protected.","evidenceIds":["e9","e10"]}],"timing":[{"text":"The current wording of 2°, 2/1°, 3° and 4° dates from amendments in force on 1 March 2026: art. 2 of the decree of 6 February 2026 replaced points 2° and 4° by wording without an architect condition. The architect condition for stability works was added to points 2° and 4° by art. 14 of the decree of 10 July 2026, in the version dated from 5 September 2026; art. 19 of that decree gives earlier effect only to arts. 1, 11, 12, 13 and 16, 2°, not to art. 14. From 1 March to 4 September 2026 points 2° and 4° therefore carried no architect condition of their own (see lk-4018dec9-f071-4e15-bf37-1a3b89e1edb3); whether other rules required an architect for given works in that period was not checked.","evidenceIds":["e7","e11","e12","e13","e14"]}],"quantities":[{"text":"External insulation at most 26 cm; flat-roof solar at most 1 m above the roof edge; façade solar at most 4 m² per façade; radius of 30 m from the dwelling.","evidenceIds":["e4","e5","e8"]}],"limitations":["Archived Justel consolidation of the Flemish Government decree of 16 July 2010 on urban-development acts for which no environmental permit is needed (vrijstellingsbesluit, SHA-256 6a35a78a…); its header states text updates up to 26 November 2026. The passages carry no version dates and the extraction replaces the degree sign and accented letters with a replacement character. Whether the quoted text is the one in force on 9 December 2026 was not verified.","Footnotes (7) and (8) are in the passage after the article's list (p-198352833445d4dccfdc8429); the link between footnote numbers and items follows the bracket markers in the Justel text. The decree of 10 July 2026 states no entry-into-force date for art. 14; 5 September 2026 is the date this Justel footnote and Codex Vlaanderen give (Gazette of 26 August 2026), not a quoted rule.","Whether the building is 'mainly permitted' (hoofdzakelijk vergund) or deemed permitted is a separate legal question not researched. EPB obligations and the architect-exemption decree were not checked; the architect condition here concerns only this exemption.","The general limits of arts. 1.2 to 1.6 apply to every exemption in this decree (other legislation such as heritage and archaeology, conflicting permit conditions, plans and recent subdivision permits, acts needing an EIA, appropriate assessment or mobility study, watercourse strips); see the companion proposition on those articles.","For Flie: whether a job is permit-free depends on facts Flie cannot verify (zoning, whether the building is mainly permitted or deemed permitted, heritage status, distances, plans). Flie may at most record the company's own assessment for a site as unvalidated office data; it must not decide that no permit is needed.","Codex Vlaanderen's note on the decree of 10 July 2026 (the document's commentary field in flemish-permit-free-acts-architect-amendment-decree-2026-07-10, not an indexed passage) says that several actions for annulment of arts. 14 and 15 are pending before the administrative litigation section of the Council of State (roll numbers G/A 249.568/X-19.424 and G/A 249.573/X-19.423). Their outcome and its effect on the architect condition were not researched. The pending actions are recorded only as reported there; they are not evidence that the provisions were annulled.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-23: after a GPT-6.2 review (gpt62-lr7c-20261220-1723), verified against arts. 2.1 and 2.2, art. 2 of the decree of 6 February 2026 and arts. 14 and 19 of the decree of 10 July 2026: the timing now says that the absence of an architect condition from 1 March to 4 September 2026 concerns these exemptions only, and the annulment note says that pending actions are not proof of annulment. The art. 2.2, 6° exclusion is already limited to points 2°, 2/1° and 3°, c) and d). The split into one record per point (1°, 2°, 2/1°, 3°, 4°) that the review proposed is prepared but not made in this improvement (see the improvement result)."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-permit-free-acts-decree-2010-07-16 p-c05ab76186f3e24bedc530ce (context by lk-2e8a6068-877a-4b31-9d1f-92be269b39e1)

```text
Art. 3.2.De vrijstelling, vermeld in artikel 3.1, geldt enkel als de handelingen voldoen aan de volgende voorwaarden :
1° [2 de handelingen, vermeld in [4 artikel 3.1, 1° tot en met 5°]4 en [3 7° /2 tot en met 13°]3, worden volledig uitgevoerd binnen een straal van 30 meter van [3 het betrokken hoofdzakelijk]3 vergund of vergund geacht gebouw;]2
2° er wordt geen vergunningsplichtige functiewijziging uitgevoerd.
3° [2 ...]2;
[4 4° de handelingen, vermeld in artikel 3.1, 2°, 2/1°, 3°, c) en d), van dit besluit, worden niet uitgevoerd:
a) in gebieden die erkend zijn als werelderfgoed of die in de bufferzone van het werelderfgoed liggen conform artikel 11 van de overeenkomst inzake de bescherming van het cultureel en natuurlijk erfgoed van de wereld, opgemaakt in Parijs op 16 november 1972;
b) voor gebouwen die opgenomen zijn in de vastgestelde inventaris van bouwkundig erfgoed, vermeld in artikel 4.1.1. van het Onroerenderfgoedbesluit van 16 mei 2014, maar niet beschermd zijn]4.
----------
(1)<BVR 2015-02-27/14, art. 7, 006; Inwerkingtreding : 01-05-2015>
(2)<BVR 2016-07-15/42, art. 9, 008; Inwerkingtreding : 29-09-2016>
(3)<BVR 2024-06-07/26, art. 6, 021; Inwerkingtreding : 24-08-2024>
(4)<BVR 2026-02-06/03, art. 5, 023; Inwerkingtreding : 01-03-2026>
HOOFDSTUK 4. - Handelingen in industriegebied
```

### flemish-permit-free-acts-decree-2010-07-16 p-236bb62c07b42eac8ea5d508 (cited by lk-2e8a6068-877a-4b31-9d1f-92be269b39e1)

```text
Art. 4.1.[1 [2 Een omgevingsvergunning voor stedenbouwkundige handelingen]2 is niet nodig voor de plaatsing van constructies als aan al de volgende voorwaarden voldaan is:
1° het betreft geen gebouwen of verhardingen;
2° de constructies staan in functie van de bestaande industrie en bedrijvigheid;
3° de constructies worden opgericht binnen een straal van:
a) vijftig meter van [3 het betrokken hoofdzakelijk]3 vergund of vergund geacht gebouw [3 of de betrokken hoofdzakelijk]3 vergund of vergund geachte verharding als ze liggen binnen een afgebakend zeehavengebied;
b) dertig meter van [3 de betrokken hoofdzakelijk]3 vergund of vergund geacht gebouw in overige gebieden;
4° de constructies zijn niet hoger dan:
a) twintig meter als ze liggen binnen een afgebakend zeehavengebied;
b) tien meter in overige gebieden;
5° [4 de totale oppervlakte van de van vergunning vrijgestelde constructies is niet groter dan:
a) 300 vierkante meter per projectzone als de constructies binnen een afgebakend zeehavengebied liggen;
b) 200 vierkante meter per projectzone in andere gebieden dan de gebieden vermeld in punt a)]4;
6° de constructies liggen op minstens:
a) dertig meter van een woongebied in de ruime zin en van een ruimtelijk kwetsbaar gebied, niet zijnde parkgebied;
b) vijf meter van alle perceelsgrenzen;
7° de bereikbaarheid voor hulpdienstvoertuigen met inbegrip van brandweerwagens mag niet verminderd worden;
8° er is voldaan aan de bepalingen van artikel 4.4.]1
----------
(1)<BVR 2016-07-15/42, art. 10, 008; Inwerkingtreding : 29-09-2016>
(2)<BVR 2015-11-27/29, art. 668, 009; Inwerkingtreding : 23-02-2017>
```

### flemish-permit-free-acts-decree-2010-07-16 p-8d9f5c361efa5e4b5b131b6d (context by lk-2e8a6068-877a-4b31-9d1f-92be269b39e1)

```text
(3)<BVR 2024-06-07/26, art. 7, 021; Inwerkingtreding : 24-08-2024>
(4)<BVR 2026-02-06/03, art. 6, 023; Inwerkingtreding : 01-03-2026>
```

### flemish-permit-free-acts-decree-2010-07-16 p-f9d51ed3810aca06b209473a (cited by lk-2e8a6068-877a-4b31-9d1f-92be269b39e1)

```text
Art. 4.2.[1 Een [2 ...]2 omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor het aanleggen van verhardingen als aan al de volgende voorwaarden voldaan is:
1° de verhardingen staan in functie van de bestaande industrie en bedrijvigheid;
2° voor de plaats waar de verhardingen worden aangelegd bestaat een bijzonder plan van aanleg of ruimtelijk uitvoeringsplan;
3° de verhardingen worden aangelegd binnen een straal van:
a) vijftig meter van een hoofdzakelijk vergund of vergund geacht gebouw of hoofdzakelijk vergund of vergund geachte verharding als ze liggen binnen een afgebakend zeehavengebied;
b) dertig meter van een hoofdzakelijk vergund of vergund geacht gebouw in overige gebieden;
4° [3 de grondoppervlakte van de van vergunning vrijgestelde verharding is beperkt tot maximaal 100% van de al vergunde grondoppervlakte van de verharding en is niet groter dan:
a) 500 vierkante meter per projectzone als de verhardingen binnen een afgebakend zeehavengebied liggen;
b) 200 vierkante meter per projectzone in andere gebieden dan de gebieden vermeld in punt a)]3;
5° de verhardingen liggen op minstens:
a) tien meter van een woongebied in de ruime zin en van een ruimtelijk kwetsbaar gebied, niet zijnde parkgebied;
b) drie meter van alle perceelsgrenzen;.
6° er is voldaan aan de bepalingen van artikel 4.4.]1
----------
(1)<BVR 2017-07-15/42, art. 12, 008; Inwerkingtreding : 29-09-2016>
(2)<BVR 2018-09-28/07, art. 10, 012; Inwerkingtreding : 22-11-2018>
(3)<BVR 2026-02-06/03, art. 7, 023; Inwerkingtreding : 01-03-2026>
```

### flemish-permit-free-acts-decree-2010-07-16 p-e586142a503bf3c9bab36661 (cited by lk-2e8a6068-877a-4b31-9d1f-92be269b39e1)

```text
Art. 4.3.[1 Een [2 ...]2 omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor het oprichten van gebouwen als aan al de volgende voorwaarden voldaan is:
1° het gebouw heeft de functie industrie en bedrijvigheid, staat in relatie tot de bestaande industrie en bedrijvigheid en betreft geen bedrijfswoning;
2° voor de plaats waar het gebouw wordt opgericht bestaat een bijzonder plan van aanleg of ruimtelijk uitvoeringsplan;
3° het gebouw wordt opgericht binnen een straal van:
a) vijftig meter van een hoofdzakelijk vergund of vergund geacht gebouw als het ligt binnen een afgebakend zeehavengebied;
b) dertig meter van een hoofdzakelijk vergund of vergund geacht gebouw in overige gebieden;
4° in het geval het gebouw aangebouwd wordt aan een bestaand, vergund geacht of vergund gebouw, blijven de voorwaarden met betrekking tot brandcompartimentering van toepassing; zoniet bedraagt de afstand tussen het gebouw en andere gebouwen minstens vijf meter;
5° [3 de grondoppervlakte van de van vergunning vrijgestelde gebouwen is beperkt tot maximaal 100% van de al vergunde grondoppervlakte van de gebouwen en is niet groter dan:
a) 500 vierkante meter per projectzone als de gebouwen liggen binnen een afgebakend zeehavengebied;
b) 100 vierkante meter per projectzone in andere gebieden dan de gebieden vermeld in punt a)]3;
6° het gebouw ligt op minstens:
a) dertig meter van een woongebied in de ruime zin en van een ruimtelijk kwetsbaar gebied, niet zijnde parkgebied;
b) vijf meter van alle perceelsgrenzen;
7° het gebouw is niet hoger dan:
a) één bouwlaag en twintig meter als het ligt binnen een afgebakend zeehavengebied;
b) één bouwlaag en tien meter in overige gebieden;
8° de bereikbaarheid voor hulpdienstvoertuigen met inbegrip van brandweerwagens mag niet verminderd worden;
9° de brandbelasting van het gebouw bedraagt minder dan 350 MJ/m2;
10° er is voldaan aan de bepalingen van artikel 4.4.]1
----------
```

### flemish-permit-free-acts-decree-2010-07-16 p-999d1597d3f5001aec0d828a (context by lk-2e8a6068-877a-4b31-9d1f-92be269b39e1)

```text
(1)<Ingevoegd bij BVR 2016-07-15/42, art. 12, 008; Inwerkingtreding : 29-09-2016>
(2)<BVR 2018-09-28/07, art. 11, 012; Inwerkingtreding : 22-11-2018>
(3)<BVR 2026-02-06/03, art. 8, 023; Inwerkingtreding : 01-03-2026>
```

### flemish-permit-free-acts-decree-2010-07-16 p-8480e827bb4a07e1d8e9a372 (cited by lk-2e8a6068-877a-4b31-9d1f-92be269b39e1)

```text
Art. 4.4.[1 De vrijstellingen, vermeld in de artikelen 4.1, 4.2, en 4.3, gelden alleen als de handelingen voldoen aan al de volgende voorwaarden:
1° ze zijn gelegen in een industriegebied in de ruime zin;
2° ze liggen niet voor de rooilijn;
3° ze liggen niet in een zone uit het netwerk voor ecologische infrastructuur zoals aangeduid in een managementplan of soortenbeschermingsprogramma opgesteld ter uitvoering van de artikelen 50septies of 51 van het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu;
4° ze gaan niet gepaard met een ontbossing;
5° ze zijn niet strijdig met stedenbouwkundige voorschriften.]1
[2 "6° het hemelwater dat op de constructies valt, [3 wordt niet afgevoerd van het eigen terrein]3.]2
----------
(1)<Ingevoegd bij BVR 2016-07-15/42, art. 13, 008; Inwerkingtreding : 29-09-2016>
(2)<BVR 2023-02-10/14, art. 15, 019; Inwerkingtreding : 02-10-2023>
(3)<BVR 2024-06-07/26, art. 8, 021; Inwerkingtreding : 24-08-2024>
HOOFDSTUK 5. [1 - Land- en tuinbouw]1
----------
(1)<BVR 2014-01-17/15, art. 4, 004; Inwerkingtreding : 28-02-2014>
[1 Art. 5.1.][1 Een [3 omgevingsvergunning voor stedenbouwkundige handelingen]3 is niet nodig voor de plaatsing van de volgende zaken, voor zover ze niet liggen in ruimtelijk kwetsbaar gebied, met uitzondering van parkgebied :
1° constructies met een maximale hoogte van 3,5 meter, als ze dienen voor de teelt of bescherming van landbouwgewassen en na de oogst worden verwijderd;
[2 1/1° constructies, met uitzondering van hagelkanonnen, glasconstructies en gebouwen, met een maximale hoogte van 3,5 meter of tot maximaal 1,5 meter boven de teelt, als aan al de volgende voorwaarden is voldaan:
a) ze dienen voor de teelt of bescherming van landbouwgewassen;
b) het hemelwater wordt opgevangen en hergebruikt of [5 wordt niet afgevoerd van het eigen terrein]5;
c) de constructies zijn niet gelegen in [4 een van de volgende gebieden:
```

### flemish-permit-free-acts-decree-2010-07-16 p-9ea61b9b53b4a54371e22903 (context by lk-2e8a6068-877a-4b31-9d1f-92be269b39e1)

```text
1) [5 ...]5 ;
2) een gebied dat erosiegevoelig is;
3) een gebied met middelgrote kans op overstromingen]4;]2
2° open afsluitingen of open afsluitingen met dwarslatten met een maximale hoogte van 2 meter;
3° [6 schuilhokken voor weidedieren. De schuilhokken hebben een maximale hoogte van drie meter. De totale oppervlakte per aaneengesloten groep van percelen in één eigendom is beperkt tot 80 vierkante meter. Als gedurende een periode van vijf opeenvolgende jaren geen weidedieren worden gehouden op de weide, wordt het schuilhok, dat na 1 januari 2026 met toepassing van deze vrijstelling wordt geplaatst, verwijderd]6]1;
[2 4° het aanleggen van een dam uit plantaardige materialen langs de stroomafwaartse perceelsgrens van een erosiegevoelig perceel, op voorwaarde dat de hoogte van de dam beperkt is tot een meter boven het maaiveld.]2
----------
(1)<BVR 2014-01-17/15, art. 5, 004; Inwerkingtreding : 28-02-2014>
(2)<BVR 2016-07-15/42, art. 14, 008; Inwerkingtreding : 29-09-2016>
(3)<BVR 2015-11-27/29, art. 669, 009; Inwerkingtreding : 23-02-2017>
(4)<BVR 2022-11-25/07, art. 19, 018; Inwerkingtreding : 01-01-2023>
(5)<BVR 2024-06-07/26, art. 9, 021; Inwerkingtreding : 24-08-2024>
(6)<BVR 2026-02-06/03, art. 11, 023; Inwerkingtreding : 01-03-2026>
```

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

### flemish-gipod-government-decree-2016 p-ffbc8ce116323716dfd7c969 (context by lk-37ec7331-aac5-499d-ab99-462f926bdc99)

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

### flemish-gipod-government-decree-2016 p-9124e3d03ffe1aaa5b927841 (cited by lk-37ec7331-aac5-499d-ab99-462f926bdc99)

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

### flemish-gipod-government-decree-2016 p-f45ac8d16b95d36e5603d47f (context by lk-37ec7331-aac5-499d-ab99-462f926bdc99)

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

### flemish-environmental-enforcement-government-decree-2025-05-23 p-3f835b318c6f78e5c1cc394f (context by lk-7822fcd6-6d80-4f87-a320-30860391c93d)

```text
ART 17. (vanaf 2026-04-01)
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-50262597b9939577d1552427 (cited by lk-7822fcd6-6d80-4f87-a320-30860391c93d)

```text
§1. Als zaken op grond van de bevoegdheid, vermeld in artikel 71, §1, tweede lid, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, worden meegevoerd en opgeslagen, meldt de gerechtsdeurwaarder, de toezichthouder of de herstelinstanties, vermeld in artikel 16.1.3, §1, eerste lid, van het decreet van 5 april 1995, of artikel 1.4.9, §1, van de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009, dat in een verslag van bewaring. Een afschrift van het verslag van bewaring wordt verstrekt aan degene die de zaken onder beheer had en, als dat een andere persoon is en als die bekend is, aan de rechthebbende.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-a1cda132b27b724c7d918d11 (cited by lk-7822fcd6-6d80-4f87-a320-30860391c93d)

```text
§2. De gerechtsdeurwaarder, de toezichthouder of de herstelinstanties, vermeld in artikel 16.1.3, §1, eerste lid, van het decreet van 5 april 1995, of artikel 1.4.9, §1, van de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009, zorgen voor de bewaring van de opgeslagen zaken en geven die zaken terug aan de rechthebbende.
De gerechtsdeurwaarder, de toezichthouder of de herstelinstanties, vermeld in het eerste lid, zijn bevoegd om de afgifte op te schorten tot de kosten die verbonden zijn aan de ambtshalve uitvoering van de bestuurlijke herstel- of beveiligingsbeslissing, met inbegrip van de kosten voor de voorbereiding ervan, en de kosten van bewaring, zijn voldaan. Als geen van de rechthebbenden als herstelplichtige overtreder of een houder van rechten als vermeld in artikel 71 §2, tweede lid, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, kan worden beschouwd, kan de afgifte alleen afhankelijk worden gesteld van de betaling van de kosten van bewaring.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-76aea3365bdd8ad7183fccf9 (cited by lk-7822fcd6-6d80-4f87-a320-30860391c93d, lk-9236a9be-0aee-4a11-bfcf-5517816ea5ce)

```text
§3. Als de meegevoerde en opgeslagen zaken niet binnen negentig dagen na het meevoeren worden opgeëist door de rechthebbende, is de gerechtsdeurwaarder, de toezichthouder of de herstelinstantie gerechtigd ze te verkopen of, als verkoop niet mogelijk is, de zaak om niet aan een derde in eigendom over te dragen of te laten vernietigen.
De termijn van negentig dagen, vermeld in het eerste lid, hoeft niet te worden afgewacht zodra de kosten van bewaring, vermeerderd met de kosten die geraamd zijn voor de verkoop, de eigendomsoverdracht om niet of de vernietiging, in verhouding tot de waarde van de zaak onevenredig hoog worden.
In voorkomend geval worden redelijke inspanningen geleverd om de rechthebbende te identificeren en tijdig op de hoogte te brengen van de voorgenomen eigendomsoverdracht of vernietiging.
Verkoop, eigendomsoverdracht om niet of vernietiging kan nooit plaatsvinden binnen veertien dagen na de verstrekking van het afschrift, vermeld in paragraaf 1, tenzij het gevaarlijke stoffen of eerder aan bederf onderhevige stoffen betreft.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-12346bfad00a80e84e5d5947 (cited by lk-7822fcd6-6d80-4f87-a320-30860391c93d, lk-9236a9be-0aee-4a11-bfcf-5517816ea5ce)

```text
ART 18. (vanaf 2025-07-29)
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-719608b09d9c15d0d8e33506 (context by lk-7822fcd6-6d80-4f87-a320-30860391c93d, lk-9236a9be-0aee-4a11-bfcf-5517816ea5ce)

```text
- De Vereniging van Vlaamse Provincies heeft een advies gegeven op 1 juli 2024.
- De Vereniging van Vlaamse Steden en Gemeenten heeft advies gegeven op 3 juli 2024.
- De Raad van State heeft advies nr. 77.080/16 gegeven op 25 november 2024.
Initiatiefnemer
Dit besluit wordt voorgesteld door de Vlaamse minister van Onderwijs, Justitie en Werk en de Vlaamse minister van Omgeving en Landbouw.
Na beraadslaging,
DE VLAAMSE REGERING BESLUIT:
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-7a3b7d9c4ceabaf187d71e15 (cited by lk-7822fcd6-6d80-4f87-a320-30860391c93d, lk-9236a9be-0aee-4a11-bfcf-5517816ea5ce)

```text
ART 25. (vanaf 2026-04-01)
De volgende regelgevende teksten treden in werking op 1 april 2026:
1° hoofdstuk 2 tot en met 10, 12 tot en met 14, 16 tot en met 22, 24, 28 en 29 van het decreet van 26 april 2024 tot wijziging van diverse decreten, wat betreft de implementatie van het kaderdecreet Vlaamse Handhaving van 14 juli 2023;
2° artikel 57ter van het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu, ingevoegd bij decreet van 26 april 2019;
3° dit besluit, met uitzondering van artikel 18, dat in werking treedt op de dag die volgt op de bekendmaking ervan in het Belgisch Staatsblad.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-4c9897f575ba170c8670cff4 (cited by lk-7822fcd6-6d80-4f87-a320-30860391c93d, lk-9236a9be-0aee-4a11-bfcf-5517816ea5ce)

```text
ART 20. (vanaf 2026-04-01)
De volgende regelingen worden opgeheven:
1° het besluit van de Vlaamse regering van 28 april 2000 betreffende de administratieve geldboete voor het overtreden van een stakingsbevel, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 7 juli 2023;
2° het besluit van de Vlaamse Regering van 12 december 2008 tot uitvoering van titel XVI van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, het laatst gewijzigd bij besluit van de Vlaamse Regering van 31 januari 2025;
3° het besluit van de Vlaamse Regering van 4 september 2009 betreffende de selectiecriteria en de vergoedings-, presentie- en reiskostenregeling van de leden van de Hoge Raad voor de Handhavingsuitvoering, gewijzigd bij het besluit van de Vlaamse Regering van 9 februari 2018;
4° het Handhavingsbesluit Ruimtelijke Ordening van 9 februari 2018, gewijzigd bij het besluit van 7 juli 2023;
5° het ministerieel besluit van 23 juli 2020 over het model tot aanvraag van een minnelijke schikking inzake ruimtelijke ordening;
6° het ministerieel besluit van 11 februari 2022 over het model tot aanvraagformulier en herstelattest inzake ruimtelijke ordening.
```

### flemish-permit-free-acts-decree-2010-07-16 p-a3775510372d460760d7d5e1 (context by lk-7c49be52-b2ac-41c1-a4ea-802e398bcdc5)

```text
Art. 12/1.6. [1 Een omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor de plaatsing van volgende infrastructuur ter inrichting van een vrije zwemzone als vermeld in hoofdstuk 5.32, subafdeling 5.32.8.5 van het besluit van de Vlaamse regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne:
1° voorzieningen die voortvloeien uit de verplichtingen of maatregelen opgelegd bij titel II van het besluit van de Vlaamse regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, of uit een risicobeoordeling als vereist door die regelgeving;
2° installaties voor het afbakenen, beveiligen en toegankelijk maken van de zwemzone, zoals steigers, infoborden, toegangsvoorzieningen, drijvende constructies, boeien en signalisatie;
3° basisvoorzieningen inzake hygiëne en afvalbeheer.
De vrijstelling, vermeld in het eerste lid, geldt wanneer aan al de volgende voorwaarden is voldaan:
1° het gaat om een vrije zwemzone die toegankelijk is of openbaar voor iedereen om te zwemmen, al dan niet binnen bepaalde openingstijden en al dan niet tegen betaling van een toegangsprijs;
2° de vrije zwemzone beschikt over een goedgekeurde risicoanalyse van het Departement Zorg en een akte name voor een melding van een vrije zwemzone;
3° het betreft geen gebouwen.]1
----------
(1)<Ingevoegd bij BVR 2026-10-16/09, art. 34, 025; Inwerkingtreding : 06-12-2026>
HOOFDSTUK 13. - Afbraak
```

### flemish-permit-free-acts-decree-2010-07-16 p-efc534bfca2b33939fbe954b (cited by lk-7c49be52-b2ac-41c1-a4ea-802e398bcdc5)

```text
Art. 13.1.Een [1 omgevingsvergunning voor stedenbouwkundige handelingen]1 is niet nodig voor het slopen of verwijderen van installaties of constructies die vallen onder de bepalingen van dit besluit.
----------
(1)<BVR 2015-11-27/29, art. 683, 009; Inwerkingtreding : 23-02-2017>
```

### flemish-permit-free-acts-decree-2010-07-16 p-0887e8391b47c67ebce7d3c6 (cited by lk-7c49be52-b2ac-41c1-a4ea-802e398bcdc5)

```text
Art. 13.2.Een [3 omgevingsvergunning voor stedenbouwkundige handelingen]3 is niet nodig voor de volledige afbraak van vrijstaande bouwwerken of constructies, op voorwaarde dat aan al de volgende vereisten voldaan is :
1° het betreft geen kleine elementen en constructies, geïsoleerd of deel uitmakend van een geheel, die van belang zijn voor de kwaliteit van de leefomgeving, een volkskundige, historische of esthetische waarde hebben, als referentie dienen voor de bevolking van een buurt of wijk, of bijdragen tot het gevoel van een plaatselijke bevolking tot een bepaalde plek te behoren, zoals fonteinen, kiosken, pompen, putten, kruisen, calvaries, veldkapellen, standbeelden, wegwijzers, schandpalen, grenspalen, mijlpalen, lantaarnpalen, uurwerken, klokkenspelen, zonnewijzers, hekkens, omheiningsmuren, luifels, graven, herkenningstekens van merkwaardige gebeurtenissen uit het verleden, balies, straatmeubilair, waterkunstwerkjes, bakhuizen, houtskeletbouw, koetshuizen, oranjerieën, priëlen, ijskelders;
2° het betreft geen gebouwen of constructies die opgenomen zijn in de inventaris van het bouwkundig erfgoed, [2 vastgesteld]2 met toepassing van artikel [1 4.1.1 van het decreet van 12 juli 2013 betreffende het onroerend erfgoed]1 [5 of die liggen in gebieden die op de gewestplannen of in vergelijkbare stedenbouwkundige voorschriften aangewezen zijn als gebieden met culturele, historische of esthetische waarde]5 ;
3° [4 het betreft geen afbraak van gebouwen waarvan het totale bouwvolume groter is dan 1000 kubieke meter voor alle niet-residentiële gebouwen, of groter dan 5000 kubieke meter voor alle in hoofdzaak residentiële gebouwen, met uitzondering van eengezinswoningen;]4
[4 4° het betreft geen afbraak in het kader van infrastructuurwerken waarvan het volume groter is dan 250 kubieke meter.]4
[4 Een omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor de volledige of gedeeltelijke afbraak van verhardingen op voorwaarde dat de verhardingen niet zijn opgenomen in de inventaris van het bouwkundig erfgoed, vastgesteld met toepassing van artikel 4.1.1 van het decreet van 12 juli 2013 betreffende het onroerend erfgoed.]4
----------
(1)<BVR 2014-01-17/15, art. 11, 004; Inwerkingtreding : onbepaald >
(2)<BVR 2015-12-04/12, art. 64, 007; Inwerkingtreding : 01-01-2016>
(3)<BVR 2015-11-27/29, art. 684, 009; Inwerkingtreding : 23-02-2017>
(4)<BVR 2022-11-25/07, art. 22, 018; Inwerkingtreding : 01-01-2023>
(5)<BVR 2024-06-07/26, art. 21, 021; Inwerkingtreding : 24-08-2024>
```

### flemish-permit-free-acts-decree-2010-07-16 p-b71a12493a95ced571d2f1a6 (context by lk-7c49be52-b2ac-41c1-a4ea-802e398bcdc5)

```text
Art. 13.3. [1 Een omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor de volledige afbraak of volledige bovengrondse afbraak van een bestaande pyloon of mast en aanhorigheden zoals leidingen en omvormingsstations.]1
----------
(1)<Ingevoegd bij BVR 2018-09-28/07, art. 28, 012; Inwerkingtreding : 22-11-2018>
HOOFDSTUK 13/1.
<Opgeheven bij BVR 2021-04-02/34, art. 2, 017; Inwerkingtreding : 01-05-2022>
```

### flemish-permit-government-decree-2015 p-2049b53d8cd3f5477dfc1d31 (context by lk-8a055ea1-2ee8-48ae-8c96-f060c69b3ba8)

```text
21
Hoe is de vrijstaande publiciteit bevestigd?
op een nieuwe constructie
op een te wijzigen constructie
op een bestaande constructie
22
Vul de gegevens over de vrijstaande publiciteit in.
grootste hoogte ten opzichte van het maaiveld
m
aantal vlakken met publiciteit
```

### flemish-permit-government-decree-2015 p-05e9afb5583136f27dcc912b (cited by lk-8a055ea1-2ee8-48ae-8c96-f060c69b3ba8)

```text
Addendum B25 Hemelwater en oppervlaktewater
1 Ligt het project in een overstromingsgevoelig gebied?
U kunt dit nagaan op www.waterinfo.be/informatieplicht.
ja. Motiveer op welke wijze daarmee rekening is gehouden.
Mogelijke maatregelen zijn overstromingsveilig bouwen en het gebruiken van aangepaste machines en opslaglocaties.
nee
2 Heeft de aanvraag betrekking op werken aan de bedding van de waterloop waarvoor nog geen machtiging is verkregen of op werken binnen de vijf meter erfdienstbaarheidszone langs een onbevaarbare waterloop?
ja. Voeg bij dit formulier detailplannen van de werken om de noodzakelijke machtiging of het advies van de waterloopbeheerder te verkrijgen. U kan geen machtiging verkrijgen als de meldingsprocedure wordt gevolgd. In dat geval dient u bijkomend een aparte vraag tot machtiging te stellen aan de waterloopbeheerder.
nee
3 Waarop heeft deze aanvraag betrekking?
stedenbouwkundige handelingen. Ga naar vraag 4.
de verkaveling van gronden. Ga naar vraag 5.
4 Waarop heeft uw dossier betrekking?
Op basis van uw antwoord op deze vraag wordt bepaald of de Hemelwaterverordening van 2023 van toepassing is. U kunt een of meer hokjes aankruisen.
overdekte constructies bouwen of herbouwen, bestaande overdekte constructies verbouwen met werken aan de afwatering, of uitbreiden. Werken aan de afwatering zijn werken aan een bestaand gebouw of bestaande overdekte constructie waarbij de afvoer van zowel afval- en hemelwater ingrijpend wordt aangepast. Vul addendum B25a in en voeg het als bijlage B25a bij dit formulier. Ga naar vraag 6.
verhardingen aanleggen, heraanleggen of uitbreiden.
Vul addendum B25a in en voeg het als bijlage B25a bij dit formulier. Ga naar vraag 6.
het aanleggen van een afwatering voor de constructies of de verhardingen, vermeld bij de twee bovenstaande aankruishokjes, waarvan het hemelwater voorheen op natuurlijke wijze in de bodem infiltreerde.
Vul addendum B25a in en voeg het als bijlage B25a bij dit formulier. Ga naar vraag 6
geen van de bovenstaande mogelijkheden. U hoeft geen verdere vragen in dit addendum in te vullen.
```

### flemish-permit-government-decree-2015 p-550ecbbf195299025ac43477 (context by lk-8a055ea1-2ee8-48ae-8c96-f060c69b3ba8)

```text
5 Waarop heeft uw dossier betrekking?
Op basis van uw antwoord op deze vraag wordt bepaald of de Hemelwaterverordening van 2023 van toepassing is. U kunt een of meer hokjes aankruisen.
verhardingen aanleggen, heraanleggen of uitbreiden.
Vul addendum B25b in en voeg het als bijlage B25b bij dit formulier. Ga naar vraag 8.
het aanleggen van een afwatering voor de verhardingen, vermeld in het bovenstaande hokje, waarvan het hemelwater voorheen op natuurlijke wijze in de bodem infiltreerde.
Vul addendum B25b in en voeg het als bijlage B25b bij dit formulier Ga naar vraag 8.
geen van de bovenstaande mogelijkheden. U hoeft geen verdere vragen in dit addendum in te vullen.
6 Betreffen het deels bestaande constructies of verhardingen en bedraagt de som van de totale verharde oppervlakte van de site meer dan 1000 m²?
Onder verharde oppervlakte worden verhardingen en overdekte constructies verstaan.
ja. Ga naar vraag 7.
nee. Ga naar vraag 8.
7 Geef een omschrijving van de situatie zoals die uiteindelijk voor de volledige site zal gelden:
de bronbeperkende maatregelen (bijvoorbeeld waterdoorlatende verhardingen, vegetatiedaken);
de totale verharde oppervlakte van afstromend hemelwater dat niet verontreinigd is (m²);
het totale volume aan hemelwaterputten (l);
het aandeel hemelwater dat wordt geïnfiltreerd (m² oppervlakte afstromend hemelwater);
de aard en de beschrijving van de infiltratievoorziening;
het volume van de infiltratievoorziening (l);
de oppervlakte van de infiltratievoorziening (m²);
het aandeel hemelwater dat wordt gebufferd (m² oppervlakte afstromend hemelwater);
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-9821ac0879adc3b2676e99bd (context by lk-9236a9be-0aee-4a11-bfcf-5517816ea5ce)

```text
ART 1. (vanaf 2026-04-01)
Dit besluit wordt aangehaald als: het Omgevingshandhavingsbesluit van 23 mei 2025.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-2a64b06cce5c7f02009f9a9b (context by lk-9236a9be-0aee-4a11-bfcf-5517816ea5ce)

```text
§1. Een deel van de opbrengst van de bestuurlijke vervolging van een misdrijf of een inbreuk als vermeld in titel XVI, van het decreet van 5 april 1995, titel VI van de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009, en artikel 103 en 104 van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, die op jaarbasis wordt geïnd door de Vlaamse overheid, komt toe aan de gemeente waarin de vaststelling gebeurde, op voorwaarde dat gemeentelijke personeelsleden, personeelsleden van een intergemeentelijk samenwerkingsverband of personeelsleden van de lokale politie het proces-verbaal of verslag van vaststelling waarop de bestuurlijke vervolging is gebaseerd, hebben opgesteld.
Het deel, vermeld in het eerste lid, wordt vastgesteld op 60% van de opbrengst die op jaarbasis wordt geïnd.
In het tweede lid wordt verstaan onder opbrengst: de geïnde gelden na aftrek van de kosten, gemaakt voor de gedwongen invordering van deze gelden.
```

### flemish-permit-free-acts-decree-2010-07-16 p-413f6dff82de3eb96e2d2524 (context by lk-db306c74-cdbd-4750-8bbd-c4eb36f7c7b2)

```text
Art. 1.6.[1 De bepalingen van dit besluit zijn niet van toepassing op handelingen [5 die volledig of gedeeltelijk zijn]5 gelegen in:
1° een vijf meter brede strook, te rekenen vanaf de bovenste rand van het talud van ingedeelde onbevaarbare en bevaarbare waterlopen [2 , alsook in de bedding van deze waterlopen]2;
2° de erfdienstbaarheidszone langs grachten van algemeen belang, opgelegd in toepassing van [5 artikel 23 ter van de wet van 28 december 1967 betreffende de onbevaarbare waterlopen]5;
3° een afgebakende oeverzone als vermeld in [3 artikel 1.1.3., § 2, 46°, van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018]3.
[4 [5 In afwijking van het eerste lid, is dit besluit]5 van toepassing op handelingen, uitgevoerd door [5 , in opdracht van of na goedkeuring of machtiging van]5 de beheerder van de waterloop of gracht, of op stedenbouwkundige handelingen met betrekking tot afbraak, vermeld in hoofdstuk 13]4.]1
----------
(1)<Ingevoegd bij BVR 2016-07-15/42, art. 5, 008; Inwerkingtreding : 29-09-2016>
(2)<BVR 2018-09-28/07, art. 9, 012; Inwerkingtreding : 22-11-2018>
(3)<BVR 2019-04-26/48, art. 96, 014; Inwerkingtreding : 01-01-2019>
(4)<BVR 2022-11-25/07, art. 18, 018; Inwerkingtreding : 01-01-2023>
(5)<BVR 2024-06-07/26, art. 2, 021; Inwerkingtreding : 01-01-2025>
HOOFDSTUK 2. - Handelingen in, aan en bij woningen
```

### flemish-permit-free-acts-decree-2010-07-16 p-db62df27f549c3d1595f9a97 (cited by lk-db306c74-cdbd-4750-8bbd-c4eb36f7c7b2)

```text
Art. 2.1.[3 Een omgevingsvergunning voor stedenbouwkundige handelingen]3 is niet nodig voor de volgende handelingen [6 in, aan en bij hoofdzakelijk vergunde of vergund geachte woningen]6 :
1° [6 gebruikelijke ondergrondse constructies, tenzij die strijdig zijn met een goedgekeurd rooilijnplan, een in een goedgekeurd rooilijnplan opgenomen achteruitbouwstrook of een goedgekeurd onteigeningsplan]6;
2° [7 handelingen aan gevels en daken, zonder de energieprestatie van het gebouw te verslechteren en zonder het fysieke bouwvolume te wijzigen.]7 [8 Als de handelingen gepaard gaan met stabiliteitswerken geldt de vrijstelling alleen als een architect wordt aangesteld voor het ontwerp en de controle van de handelingen]8;
2/1° [7 het aanbrengen van isolatie, met inbegrip van de gebruikelijke afwerking ervan, aan de buitenzijde van gevels en daken tot een maximum van 26 centimeter, voor zover de rooilijn niet overschreden wordt]7;
3° [7 zonnepanelen of zonneboilers die aan een van volgende voorwaarden voldoen:
a) ze zijn geplaatst op een plat dak, tot maximaal 1 meter boven de dakrand;
b) ze zijn geïntegreerd in of op het hellende dakvlak;
c) ze zijn bevestigd op een gevel, met een totale maximale oppervlakte van vier vierkante meter per gevel;
d) ze zijn bevestigd aan een balkonafsluiting]7;
4° [7 binnenverbouwingen.]7 [8 Als de handelingen gepaard gaan met stabiliteitswerken geldt de vrijstelling alleen als een architect wordt aangesteld voor het ontwerp en de controle van de handelingen]8;
5° afsluitingen tot een hoogte van twee meter in de zijtuin en achtertuin;
6° [2 toegangspoorten en open afsluitingen tot een hoogte van twee meter;]2
7° gesloten afsluitingen tot een hoogte van 1 meter in de voortuin;
8° [2 de plaatsing van niet-overdekte constructies in zijtuin en achtertuin, ingeplant tot op 1 meter van de perceelsgrens of tot tegen een bestaande scheidingsmuur, voor zover de gezamenlijke oppervlakte van dergelijke constructies, met inbegrip van alle bestaande niet-overdekte constructies in zijtuin en achtertuin, 80 vierkante meter niet overschrijdt [5 en voor zover het hemelwater dat op de niet-overdekte constructies valt, [6 niet wordt afgevoerd van het eigen terrein]6 ]5]2. [6 De overloop van een zwembad mag worden aangesloten op de riolering]6. [7 Deze vrijstelling geldt niet voor de plaatsing van bovengrondse onderdelen van warmtepompen en airco's]7;
[6 8° /1 de plaatsing van bovengrondse onderdelen van warmtepompen en airco's [7 in de tuin, op een gevel of op een plat dak]7, ingeplant tot op twee meter van de perceelsgrens of tot tegen een bestaande scheidingsmuur;]6
9° [6 de plaatsing in de voortuin van de strikt noodzakelijke toegang tot en oprit naar het gebouw, voor zover het hemelwater dat erop valt, niet wordt afgevoerd van het eigen terrein. Deze vrijstelling van vergunningsplicht geldt niet voor het overwelven of inbuizen van grachten en waterlopen, behalve de overwelving of inbuizing van een baangracht, [7 vermeld in artikel 12/1.3]7]6]4;
9° /1 [7 ...]7;
10° de plaatsing van allerhande kleine tuinconstructies zoals tuinornamenten, brievenbussen, barbecues en speeltoestellen;
11° van het hoofdgebouw vrijstaande niet voor verblijf bestemde bijgebouwen, met inbegrip van carports, in de zijtuin tot op 3 meter van de perceelsgrenzen of in de achtertuin tot op 1 meter van de perceelsgrenzen. De vrijstaande bijgebouwen kunnen in de achtertuin ook op of tegen de perceelsgrens geplaatst worden als ze tegen een bestaande scheidingsmuur opgericht worden en als de bestaande scheidingsmuur niet gewijzigd wordt. De totale oppervlakte blijft beperkt tot maximaal 40 vierkante meter per goed, met inbegrip van alle bestaande vrijstaande bijgebouwen. [1 De maximale hoogte is beperkt tot 3,5 meter]1 [5 .Het hemelwater dat op de bijgebouwen valt, [6 wordt niet afgevoerd van het eigen terrein]6]5;
12° het opslaan van allerhande bij de woning horende materialen en materieel met een totaal maximaal volume van 10 kubieke meter, niet Het hemelwater dat op de bijgebouwen valt, infiltreert op natuurlijke wijze op het eigen goed in de bodemzichtbaar vanaf de openbare weg;
```

### flemish-permit-free-acts-decree-2010-07-16 p-198352833445d4dccfdc8429 (cited by lk-db306c74-cdbd-4750-8bbd-c4eb36f7c7b2)

```text
13° het plaatsen van één verplaatsbare inrichting die voor bewoning kan worden gebruikt, zoals één woonwagen, kampeerwagen of tent, niet zichtbaar vanaf de openbare weg, zonder er effectief te wonen;
[2 14° [6 gebruikelijke technische constructies aan of op een woning, op voorwaarde dat ze niet meer dan drie meter boven de nok van de woning uitsteken]6. [7 Deze vrijstelling geldt niet voor de plaatsing van zonnepanelen en zonneboilers, bovengrondse onderdelen van warmtepompen en airco's]7;
15° de plaatsing van elektrische laadpalen;
16° de plaatsing van glasbollen, kledingcontainers en andere boven- of ondergrondse houders voor de selectieve verzameling en ophaling van afval, voor zover de gezamenlijke oppervlakte kleiner is dan tien vierkante meter.]2
----------
(1)<BVR 2014-01-17/15, art. 2, 004; Inwerkingtreding : 28-02-2014>
(2)<BVR 2016-07-15/42, art. 6, 008; Inwerkingtreding : 29-09-2016>
(3)<BVR 2015-11-27/29, art. 666, 009; Inwerkingtreding : 23-02-2017>
(4)<BVR 2021-05-07/18, art. 38, 016; Inwerkingtreding : 08-07-2021>
(5)<BVR 2023-02-10/14, art. 13, 019; Inwerkingtreding : 02-10-2023>
(6)<BVR 2024-06-07/26, art. 3, 021; Inwerkingtreding : 24-08-2024>
(7)<BVR 2026-02-06/03, art. 2, 023; Inwerkingtreding : 01-03-2026>
(8)<BVR 2026-07-10/20, art. 14, 024; Inwerkingtreding : 05-09-2026>
```

### flemish-permit-free-acts-decree-2010-07-16 p-2c42d51a7592efffe0efb834 (cited by lk-db306c74-cdbd-4750-8bbd-c4eb36f7c7b2)

```text
Art. 2.2.De vrijstelling, vermeld in artikel 2.1, geldt alleen als de handelingen voldoen aan al de volgende voorwaarden :
1° [3 de handelingen, vermeld in [5 artikel 2.1, 1° tot en met 5°]5, [4 8° tot en met 9°]4, [5 11° tot en met 14°]5 en 16°, worden volledig uitgevoerd binnen een straal van 30 meter van [4 de betrokken hoofdzakelijk]4 vergunde of vergund geachte residentiële woning of bedrijfswoning;]3
2° er wordt geen vergunningsplichtige functiewijziging doorgevoerd;
3° het aantal woongelegenheden blijft ongewijzigd;
4° [3 ...]3
5° de handelingen, vermeld in art. 2.1, 8°, 11°, 12° en 13° zijn niet gesitueerd in ruimtelijk kwetsbaar gebied [1 , met uitzondering van parkgebied]1;
[5 6° de handelingen, vermeld in artikel 2.1, 2°, 2/1°, 3°, c) en d), van dit besluit, worden niet uitgevoerd:
a) in gebieden die erkend zijn als werelderfgoed of die in de bufferzone van het werelderfgoed liggen conform artikel 11 van de overeenkomst inzake de bescherming van het cultureel en natuurlijk erfgoed van de wereld, opgemaakt in Parijs op 16 november 1972;
b) aan gebouwen die opgenomen zijn in de vastgestelde inventaris van bouwkundig erfgoed, vermeld in artikel 4.1.1. van het Onroerenderfgoedbesluit van 16 mei 2014, maar die niet beschermd zijn]5.
----------
(1)<BVR 2014-01-17/15, art. 3, 004; Inwerkingtreding : 28-02-2014>
(2)<BVR 2015-02-27/14, art. 7, 006; Inwerkingtreding : 01-05-2015>
(3)<BVR 2016-07-15/42, art. 7, 008; Inwerkingtreding : 29-09-2016>
(4)<BVR 2024-06-07/26, art. 4, 021; Inwerkingtreding : 24-08-2024>
(5)<BVR 2026-02-06/03, art. 3, 023; Inwerkingtreding : 01-03-2026>
HOOFDSTUK 3. - Handelingen in, aan en bij andere gebouwen dan woningen
```

### flemish-permit-free-acts-decree-2010-07-16 p-38265b790236627d547b1344 (context by lk-db306c74-cdbd-4750-8bbd-c4eb36f7c7b2)

```text
Art. 3.1.[2 Een omgevingsvergunning voor stedenbouwkundige handelingen]2 is niet nodig voor de volgende handelingen [5 in, aan en bij hoofdzakelijk vergunde of vergund geachte gebouwen, die geen woningen zijn]5 :
1° [5 gebruikelijke ondergrondse constructies, tenzij die strijdig zijn met een goedgekeurd rooilijnplan, een in een goedgekeurd rooilijnplan opgenomen achteruitbouwstrook of een goedgekeurd onteigeningsplan]5;
2° [6 handelingen aan gevels en daken, zonder de energieprestatie van het gebouw te verslechteren en zonder het fysiek bouwvolume te wijzigen.]6 [7 Als de handelingen gepaard gaan met stabiliteitswerken geldt de vrijstelling alleen als een architect wordt aangesteld voor het ontwerp en de controle van de handelingen]7;
2/1° [6 het aanbrengen van isolatie, met inbegrip van de gebruikelijke afwerking ervan, aan de buitenzijde van gevels en daken tot een maximum van 26 centimeter, voor zover de rooilijn niet overschreden wordt]6;
3° [6 zonnepanelen of zonneboilers die aan een van de volgende voorwaarden voldoen:
a) ze zijn geplaatst op een plat dak, tot maximaal 1 meter boven de dakrand;
b) ze zijn geïntegreerd in of op het hellende dakvlak;
c) ze zijn bevestigd op een gevel, met een totale maximale oppervlakte van vier vierkante meter per gevel;
d) ze zijn bevestigd aan een balkonafsluiting]6;
4° [6 binnenverbouwingen.]6 [7 Als de handelingen gepaard gaan met stabiliteitswerken geldt de vrijstelling alleen als een architect wordt aangesteld voor het ontwerp en de controle van de handelingen]7;
5° afsluitingen tot een hoogte van twee meter in de zijtuin en achtertuin;
6° [1 toegangspoorten en open afsluitingen tot een hoogte van twee meter;]1
7° gesloten afsluitingen tot een hoogte van 1 meter in de voortuin;
[1 7° /1. open afsluitingen en toegangspoorten tot een hoogte van drie meter in een afgebakend zeehavengebied;]1
[5 7° /2 de plaatsing van bovengrondse onderdelen van warmtepompen en airco's [6 in de tuin, op een gevel of op een plat dak]6, ingeplant tot op twee meter van de perceelsgrens of tot tegen een bestaande scheidingsmuur;]5
8° [5 de plaatsing in de voortuin van de strikt noodzakelijke toegang tot en oprit naar het gebouw, voor zover het hemelwater dat erop valt, niet wordt afgevoerd van het eigen terrein. Deze vrijstelling van vergunningsplicht geldt niet voor het overwelven of inbuizen van grachten en waterlopen, behalve de overwelving of inbuizing van een baangracht, [6 vermeld in artikel 12/1.3 van dit besluit]6]5]3;
[5 8° /1 het aanbrengen van maximaal één overwelving of inbuizing van een baangracht per goed. De lengte van de overwelving of inbuizing bedraagt maximaal vijf meter. De overwelving of inbuizing heeft een minimale binnendiameter van 400 millimeter;]5
9° de plaatsing van seizoensgebonden, niet-overdekte terrassen bij horecazaken;
[1 10° [5 gebruikelijke technische constructies aan of op een gebouw, op voorwaarde dat ze niet meer dan drie meter boven de nok van het gebouw uitsteken]5. [6 Deze vrijstelling geldt niet voor de plaatsing van zonnepanelen en zonneboilers, bovengrondse onderdelen van warmtepompen en airco's]6;
11° de plaatsing van allerhande kleine tuinconstructies zoals tuinornamenten, brievenbussen en barbecues;
```

### flemish-permit-free-acts-architect-amendment-decree-2026-07-10 p-f00e2a788c2e6ac134a12140 (context by lk-db306c74-cdbd-4750-8bbd-c4eb36f7c7b2)

```text
In artikel 31 van hetzelfde besluit, gewijzigd bij de besluiten van de Vlaamse Regering van 20 december 2013, 17 januari 2014 en 24 september 2021, worden de volgende wijzigingen aangebracht:
1° in punt 1° wordt de zinsnede “of artikel 20” opgeheven;
2° in punt 2° wordt de zinsnede “de basisstudie voorzien in artikel 20” vervangen door de zinsnede “het vernieuwingsvoorstel, vermeld in artikel 2.6.7.0.1 van het besluit Vlaamse Codex Fiscaliteit van 20 december 2013”.
```

### flemish-permit-free-acts-architect-amendment-decree-2026-07-10 p-6ec7e2272857d66f9ddc5c96 (cited by lk-db306c74-cdbd-4750-8bbd-c4eb36f7c7b2)

```text
Aan artikel 2.1, 2° en 4°, van het besluit van de Vlaamse Regering van 16 juli 2010 tot bepaling van stedenbouwkundige handelingen waarvoor geen omgevingsvergunning nodig is, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 6 februari 2026, wordt telkens de zin “Als de handelingen gepaard gaan met stabiliteitswerken geldt de vrijstelling alleen als een architect wordt aangesteld voor het ontwerp en de controle van de handelingen;” toegevoegd.
```

### flemish-permit-free-acts-architect-amendment-decree-2026-07-10 p-d54638ea71939790ebb0e894 (context by lk-db306c74-cdbd-4750-8bbd-c4eb36f7c7b2)

```text
Aan artikel 3.1, 2° en 4°, van hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 6 februari 2026, wordt telkens de zin “Als de handelingen gepaard gaan met stabiliteitswerken geldt de vrijstelling alleen als een architect wordt aangesteld voor het ontwerp en de controle van de handelingen” toegevoegd.
```

### flemish-permit-free-acts-architect-amendment-decree-2026-07-10 p-f1ceaf5104b91dd7644a623a (context by lk-db306c74-cdbd-4750-8bbd-c4eb36f7c7b2)

```text
In artikel 2.6.7.0.3, eerste en tweede lid, en artikel 2.6.7.0.4, eerste en derde lid, van hetzelfde besluit worden de woorden “aangetekende brief” vervangen door de woorden “beveiligde zending”.
```

### flemish-permit-free-acts-architect-amendment-decree-2026-07-10 p-71edb344e542537ab763445b (cited by lk-db306c74-cdbd-4750-8bbd-c4eb36f7c7b2)

```text
Artikel 2, 2°, artikel 3, 5 en 6 van het decreet van 12 december 2025 tot wijziging van het decreet van 19 april 1995 houdende maatregelen ter bestrijding en voorkoming van leegstand en verwaarlozing van bedrijfsruimten en de Vlaamse Codex Fiscaliteit van 13 december 2013, wat de opheffing van de subsidie voor de sanering van leegstaande of verwaarloosde bedrijfsruimten betreft, treden in werking op de datum van de inwerkingtreding van artikel 4 van dit besluit.
Artikel 1, 11, 12, 13 en 16, 2°, van dit besluit hebben uitwerking met ingang van 1 januari 2025.
```

### flemish-permit-free-acts-architect-amendment-decree-2026-07-10 p-da2dda6a8509d14dfed9e7f7 (context by lk-db306c74-cdbd-4750-8bbd-c4eb36f7c7b2)

```text
De Vlaamse minister, bevoegd voor de omgeving en de natuur, is belast met de uitvoering van dit besluit.
```

### flemish-permit-free-acts-amendment-decree-2026-02-06 p-c3f15c4b9fc86725c1d9fe40 (context by lk-db306c74-cdbd-4750-8bbd-c4eb36f7c7b2)

```text
In artikel 1.1 van het besluit van de Vlaamse Regering van 16 juli 2010 tot bepaling van stedenbouwkundige handelingen waarvoor geen omgevingsvergunning nodig is, gewijzigd bij de besluiten van de Vlaamse Regering van 15 juli 2016, 25 november 2022 en 7 juni 2024, worden de volgende wijzigingen aangebracht:
1° in punt 3°/0 worden de woorden “en de aanpalende percelen” opgeheven;
2° punt 3°/1 wordt vervangen door wat volgt:
“3°/1. erosiegevoelig gebied: gebied met zeer hoge of hoge erosiegevoeligheid, zoals bepaald met toepassing van artikel 57 van het besluit van de Vlaamse Regering van 21 april 2023 tot vaststelling van de voorschriften voor de rechtstreekse betalingen aan landbouwers in het kader van het gemeenschappelijk landbouwbeleid;”;
3° in punt 5° wordt het woord “ambacht” vervangen door het woord “bedrijvigheid”;
4° een punt 8°/1 wordt ingevoegd, dat luidt als volgt:
“8°/1 peilgestuurde drainage: drainagesysteem waarbij de individuele waterdoorlatende drains uitmonden in een gesloten verzamelbuis of moerdrain, en tussen de moerdrain en het oppervlaktewater een regelput aanwezig is om het ontwateringsniveau van de drainage te beheren;”;
5° punt 11° wordt vervangen door wat volgt:
“11° voorgevel: elke gevel of alle gevels gericht op de voorliggende weg of wegen, met uitzondering van garagewegen of voetwegen, en met inbegrip van insprongen van deze gevels;”;
6° in punt 13° worden tussen de woorden “voor de voorgevellijn” en de woorden “van het hoofdgebouw” de zinsnede “of voorgevellijnen” ingevoegd;
7° punt 15° wordt vervangen door wat volgt:
“15° zijgevel: een gevel die niet gericht is op een voorliggende weg en die zich bevindt aan de zijkant van het hoofdgebouw;
8° er wordt een punt 16 ° toegevoegd dat luidt als volgt:
“16° projectzone: het ruimtelijk bepaalbare gebied dat, gelet op de aard en de omvang van de stedenbouwkundige handeling onder dit besluit vrijgesteld, functioneel en objectief noodzakelijk is voor het optrekken hiervan.“.
```

### flemish-permit-free-acts-amendment-decree-2026-02-06 p-241d78e420519f38a6642a94 (cited by lk-db306c74-cdbd-4750-8bbd-c4eb36f7c7b2)

```text
In artikel 2.1 van hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 7 juni 2024, worden de volgende wijzigingen aangebracht:
1° punt 2° wordt vervangen door wat volgt:
“2° handelingen aan gevels en daken, zonder de energieprestatie van het gebouw te verslechteren en zonder het fysieke bouwvolume te wijzigen;”;
2° punt 2/1° wordt vervangen door wat volgt:
“2/1° het aanbrengen van isolatie, met inbegrip van de gebruikelijke afwerking ervan, aan de buitenzijde van gevels en daken tot een maximum van 26 centimeter, voor zover de rooilijn niet overschreden wordt;”;
3° punt 3° wordt vervangen door wat volgt:
“3° zonnepanelen of zonneboilers die aan een van volgende voorwaarden voldoen:
a) ze zijn geplaatst op een plat dak, tot maximaal 1 meter boven de dakrand;
b) ze zijn geïntegreerd in of op het hellende dakvlak;
c) ze zijn bevestigd op een gevel, met een totale maximale oppervlakte van vier vierkante meter per gevel;
d) ze zijn bevestigd aan een balkonafsluiting;”;
4° punt 4° wordt vervangen door wat volgt:
“4° binnenverbouwingen;”;
5° aan punt 8° wordt de volgende zin toegevoegd: “Deze vrijstelling geldt niet voor de plaatsing van bovengrondse onderdelen van warmtepompen en airco’s;”;
6° in punt 8/1° wordt de zinsnede “in een voortuin, een zijtuin en een achtertuin of op een zij- en achtergevel” vervangen door de zinsnede “in de tuin, op een gevel of op een plat dak”;
7° in punt 9° wordt de zinsnede “vermeld in punt 9°/1” vervangen door de zinsnede “vermeld in artikel 12/1.3”;
8° punt 9°/1 wordt opgeheven;
9° aan punt 14° wordt de volgende zin toegevoegd: “Deze vrijstelling geldt niet voor de plaatsing van zonnepanelen en zonneboilers, bovengrondse onderdelen van warmtepompen en airco’s;”.
```

### flemish-permit-free-acts-amendment-decree-2026-02-06 p-c31a0b43a5a54e9b870430c0 (context by lk-db306c74-cdbd-4750-8bbd-c4eb36f7c7b2)

```text
In artikel 2.2 van hetzelfde besluit, gewijzigd bij de besluiten van de Vlaamse Regering van 17 januari 2014, 15 juli 2016 en 7 juni 2024, worden de volgende wijzigingen aangebracht:
1° in punt 1° wordt de zinsnede “artikel 2.1, 1° tot 5°” vervangen door de zinsnede “artikel 2.1, 1° tot en met 5°” en wordt de zinsnede “11° tot 14°” vervangen door de zinsnede “11° tot en met 14°”;
2° er wordt een punt 6° toegevoegd, dat luidt als volgt:
“6° de handelingen, vermeld in artikel 2.1, 2°, 2/1°, 3°, c) en d), van dit besluit, worden niet uitgevoerd:
a) in gebieden die erkend zijn als werelderfgoed of die in de bufferzone van het werelderfgoed liggen conform artikel 11 van de overeenkomst inzake de bescherming van het cultureel en natuurlijk erfgoed van de wereld, opgemaakt in Parijs op 16 november 1972;
b) aan gebouwen die opgenomen zijn in de vastgestelde inventaris van bouwkundig erfgoed, vermeld in artikel 4.1.1. van het Onroerenderfgoedbesluit van 16 mei 2014, maar die niet beschermd zijn.”.
```

