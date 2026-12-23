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
  "detail": "run by the remote factory executor at 3a6d87cce5b1e75de37cf7f04702ef0f1a07565b"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.2,
  "detail": "run by the remote factory executor at 3a6d87cce5b1e75de37cf7f04702ef0f1a07565b"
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

## lk-3b5cec43-c050-4ad6-8a2c-227ff9b0941c

- inputSha256: `e6a5d5b4304e03917695f2e2a06b6cce7a35a7e64697f8440d8492218a2a8745`
- dependencyDigests: `{}`
- passages: vcro-codex/p-746cd607c17cbc81827eb641 (context), vcro-codex/p-11d49a63d4fdb15149236381 (cited), vcro-codex/p-60d43bc6973bd5f55f1a3a30 (context), flemish-permit-decree-2014/p-43343d23affdb9b797fbb430 (context), flemish-permit-decree-2014/p-466b5661d4f240a22e99577d (cited), flemish-permit-decree-2014/p-4e624530517ca42e65285ee2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3b5cec43-c050-4ad6-8a2c-227ff9b0941c","kind":"reference","title":"Flemish Spatial Planning Code (VCRO) art. 4.2.2, § 2 (version from 1 March 2026): an acknowledgement of a notification (meldingsakte) counts as an environmental permit for urban-development acts for the application of rules in other policy fields than spatial planning, and is equated with a prior authorisation to build for art. 4 of the Architect Act of 20 February 1939, unless the acknowledgement concerns only acts that are not built","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"vcro-codex","passageId":"p-11d49a63d4fdb15149236381","versionId":"1510517","versionStart":"2026-03-01","quote":"§ 2. Een meldingsakte wordt als een omgevingsvergunning voor stedenbouwkundige handelingen beschouwd voor de toepassing van regelgeving binnen andere beleidsvelden dan de ruimtelijke ordening. Een meldingsakte wordt ook gelijkgesteld met een voorafgaande toelating om te bouwen wat betreft de toepassing van artikel 4 van de wet van 20 februari 1939 op de bescherming van de titel en van het beroep van architect, tenzij de meldingsakte alleen betrekking heeft op handelingen die niet gebouwd worden."},{"id":"e2","sourceId":"flemish-permit-decree-2014","passageId":"p-466b5661d4f240a22e99577d","versionId":"1254837","versionStart":"2017-02-23","quote":"§ 2. Een melding wordt als een omgevingsvergunning voor stedenbouwkundige handelingen beschouwd voor de toepassing van regelgeving binnen andere beleidsvelden dan de ruimtelijke ordening."}],"actor":{"text":"Person whose notification of urban-development acts has been acknowledged (meldingsakte), and the authorities applying rules of other policy fields or the Architect Act.","evidenceIds":["e1"]},"action":{"text":"The acknowledgement (meldingsakte) counts as an environmental permit for urban-development acts for rules in other policy fields than spatial planning, and as a prior authorisation to build for art. 4 of the Architect Act of 20 February 1939.","evidenceIds":["e1"]},"conditions":[{"text":"The effect attaches to the acknowledgement (meldingsakte), not to the filing of the notification.","evidenceIds":["e1"]}],"exceptions":[{"text":"The equivalence with a prior authorisation to build does not apply where the acknowledgement concerns only acts that are not built.","evidenceIds":["e1"]}],"timing":[{"text":"Historical context: in the wording of art. 297 of the Environmental Permit Decree (text from 23 February 2017) the same effects attached to the notification (melding) itself; the versions between 2017 and 1 March 2026 were not compared.","evidenceIds":["e2"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Flemish Spatial Planning Code (vcro-codex, SHA-256 ef1c1d24…); art. 4.2.2 is shown in its version from 1 March 2026 (Codex version 1510517, no end date), the only version of that article in the archive. The amending provision behind that version was not identified in the archived texts. Whether it is still the version in force on 23 December 2026 was not verified.","Read with art. 4 of the Architect Act (architect duty for works for which a prior authorisation to build is imposed), this equivalence can bring notified works that are built under that duty; that consequence and the rules exempting works from an architect's cooperation were not researched here.","When a notification counts as acknowledged (including a deemed acknowledgement) is set by arts. 111 and 112 of the Environmental Permit Decree (lk-d00297ce-8b00-49bd-b636-0989a40a2161).","LR5 improvement 2026-12-23: split from the compound record lk-b6ffdd19-469d-4501-bd5e-ad3b4c505c15, which a GPT-6.2 initial review (gpt62-lr7c-20261220-1724-6f9c) and a blind Opus initial review (claude-w25-rev-b) found joined the Government's power under § 1 with the legal effect of § 2 and mixed the 2017 amending text with the version from 1 March 2026; this record states § 2 (the legal effect of an acknowledgement) on the consolidated VCRO text, with the 2017 wording of art. 297 of the Environmental Permit Decree only as historical context. The original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-b6ffdd19-469d-4501-bd5e-ad3b4c505c15","evidenceIds":["e1"],"note":"Atomic successor: VCRO art. 4.2.2, § 2 (version from 1 March 2026)."}]}
```

## lk-7c49be52-b2ac-41c1-a4ea-802e398bcdc5

- inputSha256: `285ccf032e003f809a56fcade75d0a0e370d593ce486cab2279b4a6254810cb7`
- dependencyDigests: `{}`
- passages: flemish-permit-free-acts-decree-2010-07-16/p-a3775510372d460760d7d5e1 (context), flemish-permit-free-acts-decree-2010-07-16/p-efc534bfca2b33939fbe954b (cited), flemish-permit-free-acts-decree-2010-07-16/p-0887e8391b47c67ebce7d3c6 (cited), flemish-permit-free-acts-decree-2010-07-16/p-b71a12493a95ced571d2f1a6 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7c49be52-b2ac-41c1-a4ea-802e398bcdc5","kind":"exception","title":"Permit-free acts decree arts. 13.1 and 13.2 (Justel text updated to 26 November 2026): no urban-development permit is needed for demolishing installations or constructions that are themselves exempt under the decree, nor for the complete demolition of free-standing structures or constructions, unless they are small elements of value for the living environment or local identity (fountains, wayside chapels, enclosure walls, bake houses, ice cellars and the like), buildings or constructions in the inventory of architectural heritage or in areas designated on the regional plans or in comparable urban-development prescriptions as of cultural, historical or aesthetic value, non-residential buildings with a total building volume greater than 1,000 m³ or mainly residential buildings greater than 5,000 m³ (single-family houses excepted from this volume limit only), or demolition in the context of infrastructure works with a volume greater than 250 m³; under a separate sentence of art. 13.2 with its own condition, the complete or partial demolition of pavements not in the heritage inventory is also permit-free","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-efc534bfca2b33939fbe954b","quote":"is niet nodig voor het slopen of verwijderen van installaties of constructies die vallen onder de bepalingen van dit besluit."},{"id":"e2","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-0887e8391b47c67ebce7d3c6","quote":"is niet nodig voor de volledige afbraak van vrijstaande bouwwerken of constructies, op voorwaarde dat aan al de volgende vereisten voldaan is :"},{"id":"e3","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-0887e8391b47c67ebce7d3c6","quote":"1� het betreft geen kleine elementen en constructies, ge�soleerd of deel uitmakend van een geheel, die van belang zijn voor de kwaliteit van de leefomgeving, een volkskundige, historische of esthetische waarde hebben, als referentie dienen voor de bevolking van een buurt of wijk, of bijdragen tot het gevoel van een plaatselijke bevolking tot een bepaalde plek te behoren, zoals fonteinen, kiosken, pompen, putten, kruisen, calvaries, veldkapellen, standbeelden, wegwijzers, schandpalen, grenspalen, mijlpalen, lantaarnpalen, uurwerken, klokkenspelen, zonnewijzers, hekkens, omheiningsmuren, luifels, graven, herkenningstekens van merkwaardige gebeurtenissen uit het verleden, balies, straatmeubilair, waterkunstwerkjes, bakhuizen, houtskeletbouw, koetshuizen, oranjerie�n, pri�len, ijskelders;"},{"id":"e4","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-0887e8391b47c67ebce7d3c6","quote":"2� het betreft geen gebouwen of constructies die opgenomen zijn in de inventaris van het bouwkundig erfgoed, [2 vastgesteld]2 met toepassing van artikel [1 4.1.1 van het decreet van 12 juli 2013 betreffende het onroerend erfgoed]1 [5 of die liggen in gebieden die op de gewestplannen of in vergelijkbare stedenbouwkundige voorschriften aangewezen zijn als gebieden met culturele, historische of esthetische waarde]5 ;"},{"id":"e5","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-0887e8391b47c67ebce7d3c6","quote":"3� [4 het betreft geen afbraak van gebouwen waarvan het totale bouwvolume groter is dan 1000 kubieke meter voor alle niet-residenti�le gebouwen, of groter dan 5000 kubieke meter voor alle in hoofdzaak residenti�le gebouwen, met uitzondering van eengezinswoningen;]4\n[4 4� het betreft geen afbraak in het kader van infrastructuurwerken waarvan het volume groter is dan 250 kubieke meter.]4"},{"id":"e6","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-0887e8391b47c67ebce7d3c6","quote":"[4 Een omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor de volledige of gedeeltelijke afbraak van verhardingen op voorwaarde dat de verhardingen niet zijn opgenomen in de inventaris van het bouwkundig erfgoed"},{"id":"e7","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-0887e8391b47c67ebce7d3c6","quote":"(4)<BVR 2022-11-25/07, art. 22, 018; Inwerkingtreding : 01-01-2023>\n(5)<BVR 2024-06-07/26, art. 21, 021; Inwerkingtreding : 24-08-2024>"},{"id":"e8","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-0887e8391b47c67ebce7d3c6","quote":"[4 Een omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor de volledige of gedeeltelijke afbraak van verhardingen op voorwaarde dat de verhardingen niet zijn opgenomen in de inventaris van het bouwkundig erfgoed, vastgesteld met toepassing van artikel 4.1.1 van het decreet van 12 juli 2013 betreffende het onroerend erfgoed.]4"}],"actor":{"text":"Demolition contractor and the owner ordering the demolition.","evidenceIds":["e2"]},"action":{"text":"May completely demolish free-standing structures, and demolish exempt installations and pavements, without an environmental permit for urban-development acts, within the limits.","evidenceIds":["e1","e2","e6"]},"conditions":[{"text":"Complete demolition of a free-standing structure or construction (partial demolition of buildings is not covered by this item); the four requirements of art. 13.2, first paragraph (the exceptions below on small elements, heritage, volumes and infrastructure works), apply to this exemption only. Art. 13.1 (demolition or removal of installations or constructions that fall under the provisions of the decree) sets no condition of its own, and the pavement sentence of art. 13.2 sets only its own heritage-inventory condition.","evidenceIds":["e1","e2","e8"]}],"exceptions":[{"text":"Not for small elements of value for the living environment or local identity (fountains, kiosks, pumps, crosses, wayside chapels, enclosure walls, bake houses and similar).","evidenceIds":["e3"]},{"text":"Not for buildings or constructions in the established inventory of architectural heritage, or in areas designated on the regional plans or similar rules as of cultural, historical or aesthetic value.","evidenceIds":["e4"]},{"text":"Not for demolition of non-residential buildings with a total building volume greater than 1,000 m³ or of mainly residential buildings greater than 5,000 m³ (the 5,000 m³ limit does not apply to single-family houses; the other requirements still do), nor for demolition in the context of infrastructure works with a volume greater than 250 m³.","evidenceIds":["e5"]},{"text":"Pavements in the inventory of architectural heritage established under art. 4.1.1 of the Immovable Heritage Decree are not covered by the pavement-demolition exemption.","evidenceIds":["e6","e8"]}],"timing":[{"text":"The volume thresholds date from an amendment in force on 1 January 2023; the regional-plan heritage-area exclusion from 24 August 2024.","evidenceIds":["e7"]}],"quantities":[{"text":"Greater than 1,000 m³ for non-residential buildings; greater than 5,000 m³ for mainly residential buildings other than single-family houses; greater than 250 m³ for demolition in infrastructure works (the text excludes only volumes greater than these values).","evidenceIds":["e5"]}],"limitations":["Archived Justel consolidation of the Flemish Government decree of 16 July 2010 on urban-development acts for which no environmental permit is needed (vrijstellingsbesluit, SHA-256 6a35a78a…); its header states text updates up to 26 November 2026. The passages carry no version dates and the extraction replaces the degree sign and accented letters with a replacement character. Whether the quoted text is the one in force on 9 December 2026 was not verified.","Art. 13.1 (p-efc534bfca2b33939fbe954b) is outside this batch's assigned passages and is cited as context. A demolition can still require other steps not researched here: asbestos inventory and removal rules, a demolition-waste management plan or tracking (Materials Decree, VLAREMA), a notification of works to the social-security services, archaeology and road-occupation permits. Whether a building is 'free-standing' (vrijstaand) was not researched.","The general limits of arts. 1.2 to 1.6 apply to every exemption in this decree (other legislation such as heritage and archaeology, conflicting permit conditions, plans and recent subdivision permits, acts needing an EIA, appropriate assessment or mobility study, watercourse strips); see the companion proposition on those articles.","For Flie: whether a job is permit-free depends on facts Flie cannot verify (zoning, whether the building is mainly permitted or deemed permitted, heritage status, distances, plans). Flie may at most record the company's own assessment for a site as unvalidated office data; it must not decide that no permit is needed.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-23: after a GPT-6.2 review (gpt62-lr7c-20261220-1723), verified against arts. 13.1 to 13.3: the title and the exceptions now name comparable urban-development prescriptions beside the regional plans, state the volume limits as 'greater than' with the single-family exception limited to the residential volume limit, and say which requirements belong to which of the three exemptions (art. 13.1, art. 13.2 first paragraph, pavement sentence). Art. 13.3 (pylons and masts) is a separate exemption not stated here. These exemptions from the urban-development permit are not a permission under heritage, waste or asbestos rules. The split into three records that the review proposed is prepared but not made in this improvement (see the improvement result)."]}
```

## lk-9236a9be-0aee-4a11-bfcf-5517816ea5ce

- inputSha256: `2da513a3753be69861615891e61c944b7f8af01fd1671e6782307ec282405f71`
- dependencyDigests: `{}`
- passages: flemish-environmental-enforcement-government-decree-2025-05-23/p-7a3b7d9c4ceabaf187d71e15 (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-4c9897f575ba170c8670cff4 (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-9821ac0879adc3b2676e99bd (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-719608b09d9c15d0d8e33506 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-76aea3365bdd8ad7183fccf9 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-12346bfad00a80e84e5d5947 (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-2a64b06cce5c7f02009f9a9b (context)

```json
{"schemaVersion":"1.1.0","id":"lk-9236a9be-0aee-4a11-bfcf-5517816ea5ce","kind":"amendment","title":"Omgevingshandhavingsbesluit arts. 20 and 25: the decree applies from 1 April 2026 (art. 18 from the day after publication in the Belgian Official Gazette) and from that date repeals the decree of 28 April 2000 on the administrative fine for breaching a stop order (stakingsbevel), the Milieuhandhavingsbesluit of 12 December 2008 implementing title XVI DABM, and the Handhavingsbesluit Ruimtelijke Ordening of 9 February 2018","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-4c9897f575ba170c8670cff4","versionStart":"2026-04-01","quote":"1° het besluit van de Vlaamse regering van 28 april 2000 betreffende de administratieve geldboete voor het overtreden van een stakingsbevel, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 7 juli 2023;\n2° het besluit van de Vlaamse Regering van 12 december 2008 tot uitvoering van titel XVI van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, het laatst gewijzigd bij besluit van de Vlaamse Regering van 31 januari 2025;"},{"id":"e2","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-4c9897f575ba170c8670cff4","versionStart":"2026-04-01","quote":"4° het Handhavingsbesluit Ruimtelijke Ordening van 9 februari 2018, gewijzigd bij het besluit van 7 juli 2023;"},{"id":"e3","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-7a3b7d9c4ceabaf187d71e15","versionStart":"2026-04-01","quote":"De volgende regelgevende teksten treden in werking op 1 april 2026:"},{"id":"e4","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-7a3b7d9c4ceabaf187d71e15","versionStart":"2026-04-01","quote":"3° dit besluit, met uitzondering van artikel 18, dat in werking treedt op de dag die volgt op de bekendmaking ervan in het Belgisch Staatsblad."},{"id":"e5","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-7a3b7d9c4ceabaf187d71e15","versionStart":"2026-04-01","quote":"1° hoofdstuk 2 tot en met 10, 12 tot en met 14, 16 tot en met 22, 24, 28 en 29 van het decreet van 26 april 2024 tot wijziging van diverse decreten, wat betreft de implementatie van het kaderdecreet Vlaamse Handhaving van 14 juli 2023;"},{"id":"e6","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-12346bfad00a80e84e5d5947","versionStart":"2025-07-29","quote":"ART 18. (vanaf 2025-07-29)"}],"actor":{"text":"The Flemish Government.","evidenceIds":["e3"]},"action":{"text":"Brings the decree (and most chapters of the decree of 26 April 2024 implementing the Kaderdecreet in sectoral decrees) into force on 1 April 2026 and repeals the earlier environmental and spatial-planning enforcement decrees, including the decree on the administrative fine for breaching a stop order.","evidenceIds":["e1","e2","e3","e4","e5"]},"timing":[{"text":"1 April 2026; art. 18 (allocation of enforcement proceeds to municipalities) from the day after publication, shown in Codex as 29 July 2025.","evidenceIds":["e3","e4","e6"]}],"limitations":["Stop orders on construction sites and fines for ignoring them now follow the Kaderdecreet (security measures, lk-d8904653; penalties, lk-ecf981d1) and the amended Spatial Planning Code, not the repealed 2000 decree; the replacement rules for spatial planning were not researched here.","Facts before 1 April 2026 may still be handled under transitional rules of the Kaderdecreet (lk-0b6f571f); not re-examined.","Points 3°, 5° and 6° of art. 20 (High Council members' fees; ministerial model forms for spatial-planning settlements and restoration certificates) were read and not restated.","Source: Flemish Government decree of 23 May 2025 on environmental enforcement (Omgevingshandhavingsbesluit, Belgian Official Gazette 28 July 2025, numac 2025005435) as archived from Codex Vlaanderen open data, consolidated plain text without version IDs (SHA-256 243711fd…78a87b). The archived text holds several versions of the annexes side by side (unheaded, '(vanaf )', '(vanaf 2026-04-01)', '(vanaf 2026-07-23)', '(vanaf 2026-11-03)', '(vanaf 2026-12-11)'); this proposition cites articles of the decree itself, which have one version each in the archive. The authentic Gazette text, corrections and amendments after the archive date were not verified.","Art. 25, 2° also brings art. 57ter of the decree of 21 October 1997 on nature conservation (inserted by the decree of 26 April 2019) into force on 1 April 2026; not restated as a claim.","The decree's own transitional articles accompanying the repeals were read and are not restated: art. 21 (until the Vlaamse herstelraad is composed under art. 16 § 4, its powers are exercised by the Hoge Raad voor de Handhavingsuitvoering, members' mandates extended at most until 1 April 2027), art. 22 (the omgevingshandhavingsprogramma of 16 December 2022 is equated with an enforcement programme and continues until replaced, in so far as not contrary to Flemish rules or the art. 19 policy lines), art. 23 (institutions recognised and training begun under the repealed decree of 12 December 2008 are equated; the equation of institutions lapses on 31 December 2027 unless approved amended curricula exist) and art. 24 (reading of art. 6 § 5 until 8 April 2026).","Arts. 20 and 25 have one archived version each (from 1 April 2026); the authentic Belgian Official Gazette text and corrections were not verified. Nothing here states how facts before 1 April 2026 are dealt with.","LR5 improvement 2026-12-23: limitations now name art. 25, 2° and the transitional arts. 21 to 24; the text of the claims is unchanged. Reviewers asked to split the commencement (art. 25) from the repeals (art. 20); that split was not made in this improvement and remains open.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; it does not establish that a company, site, installation or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."]}
```

## lk-9cd1b785-5be6-4ed6-afdf-52a53bd8a46e

- inputSha256: `d2602d2c1aeb0aacf6f251e2a0173dcc0f696939adf0c64d3db3e887a9458b43`
- dependencyDigests: `{}`
- passages: flemish-permit-free-acts-decree-2010-07-16/p-db62df27f549c3d1595f9a97 (cited), flemish-permit-free-acts-decree-2010-07-16/p-198352833445d4dccfdc8429 (cited), flemish-permit-free-acts-decree-2010-07-16/p-2c42d51a7592efffe0efb834 (cited), flemish-permit-free-acts-decree-2010-07-16/p-413f6dff82de3eb96e2d2524 (context), flemish-permit-free-acts-decree-2010-07-16/p-38265b790236627d547b1344 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9cd1b785-5be6-4ed6-afdf-52a53bd8a46e","kind":"exception","title":"Permit-free acts decree art. 2.1, 14°, with art. 2.2 (Justel text updated to 26 November 2026): at mainly permitted or deemed-permitted dwellings no environmental permit for urban-development acts is needed for customary technical constructions on or at the dwelling that do not rise more than three metres above the ridge, carried out wholly within 30 m of the dwelling, provided no permit-bound change of function is made and the number of dwelling units stays unchanged; the item does not cover solar panels and solar water heaters or above-ground parts of heat pumps and air conditioners","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-198352833445d4dccfdc8429","quote":"14° [6 gebruikelijke technische constructies aan of op een woning, op voorwaarde dat ze niet meer dan drie meter boven de nok van de woning uitsteken]6. [7 Deze vrijstelling geldt niet voor de plaatsing van zonnepanelen en zonneboilers, bovengrondse onderdelen van warmtepompen en airco's]7;"},{"id":"e2","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-db62df27f549c3d1595f9a97","quote":"is niet nodig voor de volgende handelingen [6 in, aan en bij hoofdzakelijk vergunde of vergund geachte woningen]6 :"},{"id":"e3","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-2c42d51a7592efffe0efb834","quote":"[4 8° tot en met 9°]4, [5 11° tot en met 14°]5 en 16°, worden volledig uitgevoerd binnen een straal van 30 meter van [4 de betrokken hoofdzakelijk]4 vergunde of vergund geachte residentiële woning of bedrijfswoning;]3"},{"id":"e4","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-2c42d51a7592efffe0efb834","quote":"2° er wordt geen vergunningsplichtige functiewijziging doorgevoerd;\n3° het aantal woongelegenheden blijft ongewijzigd;"},{"id":"e5","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-198352833445d4dccfdc8429","quote":"(6)<BVR 2024-06-07/26, art. 3, 021; Inwerkingtreding : 24-08-2024>\n(7)<BVR 2026-02-06/03, art. 2, 023; Inwerkingtreding : 01-03-2026>"}],"actor":{"text":"Owner of a mainly permitted or deemed-permitted dwelling and the contractor placing a customary technical construction on or at it.","evidenceIds":["e2"]},"action":{"text":"May place customary technical constructions on or at the dwelling without an environmental permit for urban-development acts, within the conditions.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The construction does not rise more than three metres above the ridge of the dwelling.","evidenceIds":["e1"]},{"text":"The acts are carried out wholly within a radius of 30 m of the mainly permitted or deemed-permitted residential dwelling or company dwelling (art. 2.2, 1°, which names items 11° to 14°).","evidenceIds":["e3"]},{"text":"No permit-bound change of function is made and the number of dwelling units stays unchanged (art. 2.2, 2° and 3°).","evidenceIds":["e4"]}],"exceptions":[{"text":"The exemption does not apply to placing solar panels and solar water heaters or above-ground parts of heat pumps and air conditioners; those have their own items (3° and 8°/1).","evidenceIds":["e1"]}],"timing":[{"text":"The present wording of item 14° and its exclusion sentence date from amendments in force on 24 August 2024 and 1 March 2026, according to the Justel amendment notes.","evidenceIds":["e1","e5"]}],"quantities":[{"text":"At most three metres above the ridge; 30 m radius.","evidenceIds":["e1","e3"]}],"limitations":["Archived Justel consolidation of the Flemish Government decree of 16 July 2010 on urban-development acts for which no environmental permit is needed (vrijstellingsbesluit, SHA-256 6a35a78a…); its header states text updates up to 26 November 2026. The passages carry no version dates. Whether the quoted text is the one in force on 23 December 2026 was not verified.","'Customary technical constructions' (gebruikelijke technische constructies) is not defined in the passages read.","The general limits of arts. 1.2 to 1.6 apply to every exemption in this decree (other legislation such as heritage and archaeology, conflicting permit conditions, plans and recent subdivision permits, acts needing an EIA, appropriate assessment or mobility study, watercourse strips); see the companion proposition on those articles.","For Flie: whether a job is permit-free depends on facts Flie cannot verify (zoning, whether the building is mainly permitted or deemed permitted, heritage status, distances, plans). Flie may at most record the company's own assessment for a site as unvalidated office data; it must not decide that no permit is needed.","LR5 improvement 2026-12-23: split from the compound record lk-35b1e930-5f1d-48d5-9bd7-472391689055, which a GPT-6.2 initial review (gpt62-lr7c-20261220-1724-6f9c) and a blind Opus initial review (claude-w25-rev-b) found joined three independently amendable exemptions of art. 2.1 with different conditions; this record states item 14° (customary technical constructions). Quotations re-checked against the archived Justel text. The original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-35b1e930-5f1d-48d5-9bd7-472391689055","evidenceIds":["e1"],"note":"Atomic successor: art. 2.1, 14° (customary technical constructions up to three metres above the ridge)."}]}
```

## lk-a2369e6b-9d01-4427-9ec1-55d158c03fc2

- inputSha256: `60dcd01934470d2bc4fd5ccac3172d608ed81734f1cfbaf2c51d1304d8fef5e5`
- dependencyDigests: `{}`
- passages: flemish-permit-free-acts-decree-2010-07-16/p-d8980cd901f08830c10c119d (context), flemish-permit-free-acts-decree-2010-07-16/p-5b36c2d9b6f1ccd35642071a (cited), flemish-permit-free-acts-decree-2010-07-16/p-455822b4f5ba35909e6d3c0c (context), flemish-permit-free-acts-decree-2010-07-16/p-832f8972fd17603d4384827f (context), flemish-permit-free-acts-decree-2010-07-16/p-b3a030b9950e11441a623c65 (cited), flemish-permit-free-acts-decree-2010-07-16/p-605c949c5f9e5c928b77d09d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a2369e6b-9d01-4427-9ec1-55d158c03fc2","kind":"exception","title":"Permit-free acts decree art. 11.1, first subparagraph, with art. 11.9 (Justel text updated to 26 November 2026): no environmental permit for urban-development acts is needed for small-scale technical infrastructure placed by or on behalf of the government to collect or publish data on health, environmental or safety aspects, insofar as the acts are not listed in annex 1 of the Flemish Government decree of 24 October 2025 on environmental impact assessment","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-5b36c2d9b6f1ccd35642071a","quote":"is niet nodig voor door de overheid of in opdracht van de overheid geplaatste kleinschalige technische infrastructuur, om gegevens over gezondheids-, milieu- of veiligheidsaspecten te verzamelen of bekend te maken."},{"id":"e2","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-b3a030b9950e11441a623c65","quote":"Art. 11.9.De vrijstelling, vermeld in artikel 11.1, tot en met artikel 11.8. geldt enkel voor zover deze [1 handelingen niet voor komen]1 op [2 bijlage 1 van het besluit van de Vlaamse Regering van 24 oktober 2025 tot uitvoering van titel IV van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, wat betreft de milieueffectrapportage]2."}],"actor":{"text":"The government, or a contractor placing the infrastructure on its behalf (in opdracht van de overheid).","evidenceIds":["e1"]},"action":{"text":"May place small-scale technical infrastructure for collecting or publishing health, environmental or safety data without an environmental permit for urban-development acts.","evidenceIds":["e1"]},"conditions":[{"text":"The infrastructure is placed by or on behalf of the government and serves to collect or publish data on health, environmental or safety aspects.","evidenceIds":["e1"]},{"text":"The acts are not listed in annex 1 of the EIA decree of 24 October 2025 (art. 11.9, which applies to arts. 11.1 to 11.8).","evidenceIds":["e2"]}],"limitations":["Archived Justel consolidation of the Flemish Government decree of 16 July 2010 on urban-development acts for which no environmental permit is needed (vrijstellingsbesluit, SHA-256 6a35a78a…); its header states text updates up to 26 November 2026. The passages carry no version dates. Whether the quoted text is the one in force on 23 December 2026 was not verified.","'Small-scale technical infrastructure' is not defined in the passages read; the Council of State advice of 2010 (same source, non-normative) called the term vague. Annex 1 of the EIA decree of 24 October 2025 was not read.","The general limits of arts. 1.2 to 1.6 apply to every exemption in this decree (other legislation such as heritage and archaeology, conflicting permit conditions, plans and recent subdivision permits, acts needing an EIA, appropriate assessment or mobility study, watercourse strips); see the companion proposition on those articles.","For Flie: whether a job is permit-free depends on facts Flie cannot verify (zoning, whether the building is mainly permitted or deemed permitted, heritage status, distances, plans). Flie may at most record the company's own assessment for a site as unvalidated office data; it must not decide that no permit is needed.","LR5 improvement 2026-12-23: split from the compound record lk-37918b28-150f-45ba-89e1-b637527bc4bf, which a GPT-6.2 initial review (gpt62-lr7c-20261220-1723) and a blind Opus initial review (claude-w25-rev-b) found joined the two distinct exemptions of the first and second subparagraphs of art. 11.1; this record states the first subparagraph (government data infrastructure). Quotations re-checked against the archived Justel text. The original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-37918b28-150f-45ba-89e1-b637527bc4bf","evidenceIds":["e1"],"note":"Atomic successor: art. 11.1, first subparagraph (government data infrastructure)."}]}
```

## lk-a2b25caf-1c17-476f-ae31-63c92a21fe03

- inputSha256: `c3c6587ff9f8481da56e0545a1401c2926225c602e496773440be5aea6674f82`
- dependencyDigests: `{}`
- passages: flemish-permit-free-acts-decree-2010-07-16/p-d8980cd901f08830c10c119d (context), flemish-permit-free-acts-decree-2010-07-16/p-5b36c2d9b6f1ccd35642071a (cited), flemish-permit-free-acts-decree-2010-07-16/p-455822b4f5ba35909e6d3c0c (context), flemish-permit-free-acts-decree-2010-07-16/p-832f8972fd17603d4384827f (context), flemish-permit-free-acts-decree-2010-07-16/p-b3a030b9950e11441a623c65 (cited), flemish-permit-free-acts-decree-2010-07-16/p-605c949c5f9e5c928b77d09d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a2b25caf-1c17-476f-ae31-63c92a21fe03","kind":"exception","title":"Permit-free acts decree art. 11.1, second subparagraph (inserted from 1 March 2026), with art. 11.9 (Justel text updated to 26 November 2026): no environmental permit for urban-development acts is needed for technical constructions of general interest at most five metres above ground level and with an above-ground volume of at most 30 m³ on private domain or 60 m³ on public domain, insofar as the acts are not listed in annex 1 of the EIA decree of 24 October 2025; point 2°, a), adds that 'the exemption' does not apply in World Heritage areas or their buffer zones 'en wanneer' the construction is less than 30 m from inventoried, unprotected buildings, a sentence whose reach and Boolean reading are not settled by the text","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-5b36c2d9b6f1ccd35642071a","quote":"[2 Een omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor technische constructies van algemeen belang als aan al de volgende voorwaarden voldaan is:\n1° de maximale hoogte is beperkt tot vijf meter boven het maaiveld;\n2° het maximale bovengrondse volume is beperkt tot:\na) dertig kubieke meter op privaat domein."},{"id":"e2","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-5b36c2d9b6f1ccd35642071a","quote":"De vrijstelling geldt niet in gebieden die erkend zijn als werelderfgoed of die in de bufferzone van het werelderfgoed liggen conform artikel 11 van de overeenkomst inzake de bescherming van het cultureel en natuurlijk erfgoed van de wereld, opgemaakt in Parijs op 16 november 1972 en wanneer de constructie zich op minder dan 30 meter bevindt van gebouwen die opgenomen zijn in de vastgestelde inventaris van bouwkundig erfgoed, vermeld in artikel 4.1.1. van het Onroerenderfgoedbesluit van 16 mei 2014, maar die niet beschermd zijn;"},{"id":"e3","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-5b36c2d9b6f1ccd35642071a","quote":"b) zestig kubieke meter op openbaar domein.]2"},{"id":"e4","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-5b36c2d9b6f1ccd35642071a","quote":"(2)<BVR 2026-02-06/03, art. 21, 023; Inwerkingtreding : 01-03-2026>"},{"id":"e5","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-b3a030b9950e11441a623c65","quote":"Art. 11.9.De vrijstelling, vermeld in artikel 11.1, tot en met artikel 11.8. geldt enkel voor zover deze [1 handelingen niet voor komen]1 op [2 bijlage 1 van het besluit van de Vlaamse Regering van 24 oktober 2025 tot uitvoering van titel IV van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, wat betreft de milieueffectrapportage]2."}],"actor":{"text":"The person placing a technical construction of general interest (the text names no particular actor).","evidenceIds":["e1"]},"action":{"text":"May place a technical construction of general interest without an environmental permit for urban-development acts, within the conditions.","evidenceIds":["e1"]},"conditions":[{"text":"Height at most five metres above ground level.","evidenceIds":["e1"]},{"text":"Above-ground volume at most 30 m³ on private domain (point 2°, a)) or at most 60 m³ on public domain (point 2°, b)).","evidenceIds":["e1","e3"]},{"text":"The acts are not listed in annex 1 of the EIA decree of 24 October 2025 (art. 11.9, which applies to arts. 11.1 to 11.8).","evidenceIds":["e5"]}],"exceptions":[{"text":"Within point 2°, a) (private domain), the text says: 'De vrijstelling geldt niet in gebieden die erkend zijn als werelderfgoed of die in de bufferzone van het werelderfgoed liggen ... en wanneer de constructie zich op minder dan 30 meter bevindt van gebouwen die opgenomen zijn in de vastgestelde inventaris van bouwkundig erfgoed ... maar die niet beschermd zijn'. Its placement in point a) supports a reading limited to the 30 m³ private-domain case, but it speaks of 'the exemption' and could be read as covering the whole second-subparagraph exemption; whether 'en wanneer' excludes each situation separately or only both together is also not settled by the text.","evidenceIds":["e2"]}],"timing":[{"text":"The second subparagraph was inserted by art. 21 of the Flemish Government decree of 6 February 2026 with effect from 1 March 2026, according to the Justel amendment note.","evidenceIds":["e4"]}],"quantities":[{"text":"Height 5 m; above-ground volume 30 m³ (private domain) or 60 m³ (public domain); 30 m from inventoried unprotected buildings.","evidenceIds":["e1","e2","e3"]}],"limitations":["Archived Justel consolidation of the Flemish Government decree of 16 July 2010 on urban-development acts for which no environmental permit is needed (vrijstellingsbesluit, SHA-256 6a35a78a…); its header states text updates up to 26 November 2026. The passages carry no version dates. Whether the quoted text is the one in force on 23 December 2026 was not verified.","'Technical constructions of general interest' (technische constructies van algemeen belang) is not defined in the passages read. Annex 1 of the EIA decree of 24 October 2025 was not read. No authoritative interpretation of the heritage sentence of point 2°, a) is archived.","The general limits of arts. 1.2 to 1.6 apply to every exemption in this decree (other legislation such as heritage and archaeology, conflicting permit conditions, plans and recent subdivision permits, acts needing an EIA, appropriate assessment or mobility study, watercourse strips); see the companion proposition on those articles.","For Flie: whether a job is permit-free depends on facts Flie cannot verify (zoning, whether the building is mainly permitted or deemed permitted, heritage status, distances, plans). Flie may at most record the company's own assessment for a site as unvalidated office data; it must not decide that no permit is needed.","LR5 improvement 2026-12-23: split from the compound record lk-37918b28-150f-45ba-89e1-b637527bc4bf, which a GPT-6.2 initial review (gpt62-lr7c-20261220-1723) and a blind Opus initial review (claude-w25-rev-b) found joined the two distinct exemptions of the first and second subparagraphs of art. 11.1; this record states the second subparagraph (technical constructions of general interest). Quotations re-checked against the archived Justel text. The original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-37918b28-150f-45ba-89e1-b637527bc4bf","evidenceIds":["e1"],"note":"Atomic successor: art. 11.1, second subparagraph (technical constructions of general interest)."}]}
```

## lk-e73145bd-8fe0-4d7b-9c44-3a22b20687c2

- inputSha256: `354e835e95d35bf2fe1b540cc5b096bd32f3df8fb17c7b31d06b47971909e8c3`
- dependencyDigests: `{"lk-72c24059-7615-4b25-bf23-d6aafedfb9d7": "445bffd7a7bf5af14cc9ea0620823d4bb2949f662e4cf6b06afce6f5c661fa6c"}`
- passages: flemish-gipod-decree-2014/p-0c1b6cdf958fe2ecf13fcf13 (context), flemish-gipod-decree-2014/p-1f5ea6647be7806e4b7bd2a9 (cited), flemish-gipod-decree-2014/p-0d424b20f8ea420e5675c2cf (context), flemish-gipod-decree-2014/p-4ff74b44b45e4c0915ce7a94 (context), flemish-gipod-decree-2014/p-99f3481021252dffe47169d6 (cited), flemish-gipod-decree-2014/p-6db8908ee5b05f887ebb5b51 (cited), flemish-gipod-decree-2014/p-c07249f3d02846aeb6bb196c (context), flemish-gipod-decree-2014/p-76e0ae58501d3e2733aef2a9 (context), flemish-gipod-decree-2014/p-1c8c431b2d38c28b946ed7bd (cited), flemish-gipod-decree-2014/p-1dcd9118e5e22edf62c2ff7a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e73145bd-8fe0-4d7b-9c44-3a22b20687c2","kind":"obligation","title":"GIPOD decree of 4 April 2014, art. 9/3, fourth paragraph (version from 1 January 2022): the initiator (the natural or legal person who carries out an occupation of the public road or has it carried out) or a person it has designated applies for the signalisation permit with the data required under arts. 8, § 5 and 9, § 3","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-gipod-decree-2014","passageId":"p-1f5ea6647be7806e4b7bd2a9","versionId":"1440060","versionStart":"2022-01-01","quote":"De initiatiefnemer of een natuurlijk of rechtspersoon die de initiatiefnemer heeft aangewezen, dient de aanvraag tot een signalisatievergunning in met de vereiste gegevens conform artikel 8, § 5, en artikel 9, § 3."},{"id":"e2","sourceId":"flemish-gipod-decree-2014","passageId":"p-99f3481021252dffe47169d6","versionId":"1546589","versionStart":"2026-07-23","quote":"7° initiatiefnemer: de natuurlijke persoon of rechtspersoon die een inname uitvoert of laat uitvoeren;"},{"id":"e3","sourceId":"flemish-gipod-decree-2014","passageId":"p-6db8908ee5b05f887ebb5b51","versionId":"1546589","versionStart":"2026-07-23","quote":"8° /3 signalisatievergunning: de vergunning van de bevoegde overheid om voor de uitvoering van grondwerken, werken of evenementen signalisatie te plaatsen, conform artikel 78.1.1 van het koninklijk besluit van 1 december 1975 houdende algemeen reglement op de politie van het wegverkeer en van het gebruik van de openbare weg."},{"id":"e4","sourceId":"flemish-gipod-decree-2014","passageId":"p-1c8c431b2d38c28b946ed7bd","versionId":"1546591","versionStart":"2026-07-23","quote":"§ 5. De initiatiefnemer, of een natuurlijk persoon of rechtspersoon die de initiatiefnemer heeft aangewezen, dient alle aanvragen tot signalisatievergunning of jaarvergunning signalisatie, met uitzondering van de aanvragen voor signalisatie op autosnelwegen, bij de gemeente in via het e-loket van de gemeente of via het e-loket van het GIPOD als de gemeente zelf niet over een e-loket beschikt."}],"actor":{"text":"The initiator (the natural or legal person who carries out an occupation or has it carried out), or a natural or legal person the initiator has designated.","evidenceIds":["e1","e2"]},"action":{"text":"Apply for the signalisation permit (the competent authority's permit to place signalisation for earthworks, works or events under art. 78.1.1 of the Road Code) with the data required under arts. 8, § 5 and 9, § 3.","evidenceIds":["e1","e3"]},"timing":[{"text":"Art. 9/3, fourth paragraph sets no period of its own; article version from 1 January 2022.","evidenceIds":["e1"]}],"limitations":["Archived Codex Vlaanderen open-data version of the GIPOD decree of 4 April 2014 (SHA-256 fd37a1c0…). Art. 9/3 version 1440060 (from 1 January 2022) is the latest version of that article in the archived consolidated text, which already contains the versions from 23 July 2026 of other articles (among them arts. 2, 3, 8 and 9); no later or future version of art. 9/3 is listed there. Amendments after the archive date were not checked.","The fourth paragraph has no condition in its wording: the five hindrance situations of the first paragraph are written as the condition of the municipality's hindrance entry (lk-c71b1526-db98-4da5-8584-916ec62a9a33), not of this application.","The filing route (municipal e-desk, or the GIPOD e-desk if the municipality has none) and the exclusion of signalisation on motorways are set by arts. 8, § 5 and 9, § 3 (versions from 23 July 2026), stated in lk-72c24059-7615-4b25-bf23-d6aafedfb9d7; this record does not repeat them as its own rule.","A contractor that carries out the occupation fits the definition of initiator, and so does a client that has it carried out; the text does not say which of them must apply when both fit, and a designated person may apply for the initiator.","Flie does not connect to GIPOD or to municipal e-desks; a site record could remind the office to apply for the signalisation permit as the company's own planning aid, never as confirmation that a permit was applied for or granted.","Split in LR5 from lk-03a2dea2-e1d6-402f-b749-d5a4366d9eac; passages: p-1f5ea6647be7806e4b7bd2a9, p-99f3481021252dffe47169d6, p-6db8908ee5b05f887ebb5b51, p-1c8c431b2d38c28b946ed7bd.","LR5 improvement 2026-12-17: split from the compound record lk-03a2dea2-e1d6-402f-b749-d5a4366d9eac, which two blind Opus initial reviews (run-lr5-opus-w24-36f6-a and -b, package lp-36f6a23b7b0194829ef02e47) found joined separate duties with different actors or triggers; this record states the initiator's signalisation-permit application of art. 9/3, fourth paragraph, linked to the art. 8, § 5 and art. 9, § 3 record lk-72c24059 it refers to. Quotations re-checked against the archived texts. The original keeps its text and history.","Research proposition only, not legal advice and not an executable rule; it does not establish that a company, site, installation or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-03a2dea2-e1d6-402f-b749-d5a4366d9eac","evidenceIds":["e1"],"note":"Atomic successor: art. 9/3, fourth paragraph (initiator applies for the signalisation permit)."},{"type":"DEPENDS_ON","target":"lk-72c24059-7615-4b25-bf23-d6aafedfb9d7","evidenceIds":["e1","e4"],"note":"Art. 9/3, fourth paragraph requires the data 'conform artikel 8, § 5, en artikel 9, § 3', the provisions stated in lk-72c24059."}]}
```

## lk-feffdfbb-7ec8-4a0a-9106-19cd653c4d56

- inputSha256: `1983d47a25656b49b32455562ec0d33994681455120422eab3a4a7453469f403`
- dependencyDigests: `{"lk-b35272e3-2f28-42e6-9992-e1d41796d4b3": "19767e4ac62d0f281c2cce629a540f6c681edcc078cb647e6e3001bcea94b1d4", "lk-f5f2c746-fa6a-48d0-97b0-02ea5da6f597": "00aeb6beb337e94d82fe2a7e30ffd481f853569f2c902c7eff0533c14e0cbbf1"}`
- passages: flemish-environmental-enforcement-government-decree-2025-05-23/p-34fc72a794ef32b0eb20e226 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-7f3ee4ef34cf42ca67fcc971 (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-4cb2de3a3e14936a67e2471e (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-a2544eca13cd09b72fab724f (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-3f4ff264ea5735b07ab2361b (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-5997df877459836bd079ce46 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-ae9918abe3a303bb68aa618a (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-b3f67cdee910d8691a07e614 (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-39779a8500c38b2897914121 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-2d464084862f2c296fc92d1b (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-eca84831ece0a920659eb2c4 (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-57adbe842b691d31d3ebb11a (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-9b814a6366796b4627e7fb4f (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-03288790f59fac47d915894f (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-85cf009726543395cffa4a18 (context), flemish-dabm-decree-1995/p-e928c9f19b3a897496966bce (context), flemish-dabm-decree-1995/p-77dfa1b9752c21bcd7357a64 (cited), flemish-dabm-decree-1995/p-e4a4d481b0eb47d8cf9f8d15 (context), flemish-vlarema-2012/p-2f2263cf8b0863d7091434ac (context), flemish-vlarema-2012/p-887ef9ee5f3af76f8174bb5e (cited), flemish-vlarema-2012/p-5ce9bb5596f7135d25bb54a3 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-feffdfbb-7ec8-4a0a-9106-19cd653c4d56","kind":"obligation","title":"Omgevingshandhavingsbesluit annex 1, art. 24 (versions from 1 April and 23 July 2026): it is an administrative infringement for a waste producer included in OVAM's annual selection (VLAREMA art. 7.3.1.1) not to report on the waste produced in the previous calendar year, or for a raw-material producer that does not operate a licensed waste-processing installation not to report on the raw materials produced in the previous calendar year (VLAREMA art. 7.3.1.2, § 1)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-7f3ee4ef34cf42ca67fcc971","versionStart":"2026-07-23","quote":"ART 24. (vanaf 2026-07-23)"},{"id":"e2","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-7f3ee4ef34cf42ca67fcc971","versionStart":"2026-07-23","quote":"Het niet voldoen aan de volgende wettelijke verplichtingen, vermeld in het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen, wordt beschouwd als een inbreuk:"},{"id":"e3","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-3f4ff264ea5735b07ab2361b","versionStart":"2026-07-23","quote":"7.3.1.2, § 1 | De afvalstoffenproducenten die zijn opgenomen in de selectie, vermeld in artikel 7.3.1.1, eerste lid, brengen verslag uit over de afvalstoffen die in het vorige kalenderjaar geproduceerd zijn. De grondstoffenproducenten die geen vergunde inrichting uitbaten voor de verwerking van afvalstoffen, brengen verslag uit over de grondstoffen die in het vorige kalenderjaar geproduceerd zijn."},{"id":"e4","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-b3f67cdee910d8691a07e614","versionStart":"2026-04-01","quote":"Art. 24. Het niet voldoen aan de volgende wettelijke verplichtingen, vermeld in het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen, wordt beschouwd als een inbreuk:"},{"id":"e5","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-eca84831ece0a920659eb2c4","versionStart":"2026-04-01","quote":"7.3.1.2, § 1 | De afvalstoffenproducenten die zijn opgenomen in de selectie, vermeld in artikel 7.3.1.1, eerste lid, brengen verslag uit over de afvalstoffen die in het vorige kalenderjaar geproduceerd zijn. De grondstoffenproducenten die geen vergunde inrichting uitbaten voor de verwerking van afvalstoffen, brengen verslag uit over de grondstoffen die in het vorige kalenderjaar geproduceerd zijn."},{"id":"e6","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-03288790f59fac47d915894f","versionStart":"2026-04-01","quote":"De lijst van inbreuken in het kader van milieuhandhaving, vermeld in artikel 16.6.6, §1, van het decreet van 5 april 1995, is opgenomen in bijlage 1, die bij dit besluit is gevoegd."},{"id":"e7","sourceId":"flemish-dabm-decree-1995","passageId":"p-77dfa1b9752c21bcd7357a64","versionStart":"2026-04-01","quote":"§2. De inbreuken, vermeld in paragraaf 1, eerste lid, worden gesanctioneerd met een bestuurlijke geldboete van 50 euro tot 400.000 euro."},{"id":"e8","sourceId":"flemish-vlarema-2012","passageId":"p-887ef9ee5f3af76f8174bb5e","versionId":"1191504","versionStart":"2012-06-01","quote":"De OVAM maakt jaarlijks op basis van statistische criteria een selectie van afvalstoffenproducenten van bedrijfsafvalstoffen en van grondstoffenproducenten om gegevens te verzamelen over de productie van bedrijfsafvalstoffen en grondstoffen."},{"id":"e9","sourceId":"flemish-vlarema-2012","passageId":"p-887ef9ee5f3af76f8174bb5e","versionId":"1191504","versionStart":"2012-06-01","quote":"De OVAM publiceert de lijst van de selectie, vermeld in het eerste lid, op haar website uiterlijk op 31 december van het jaar dat voorafgaat aan het jaar waarin de rapporteringsplicht van toepassing is."}],"actor":{"text":"Producers of business waste included in OVAM's selection under VLAREMA art. 7.3.1.1, first paragraph; raw-material producers that do not operate a licensed waste-processing installation.","evidenceIds":["e3","e8"]},"action":{"text":"Failing to report on the waste (or, for those raw-material producers, the raw materials) produced in the previous calendar year, as required by VLAREMA art. 7.3.1.2, § 1, is listed as an administrative infringement.","evidenceIds":["e2","e3","e5","e6"]},"conditions":[{"text":"For waste producers: inclusion in the selection that OVAM makes each year on statistical criteria and publishes on its website by 31 December of the year before the reporting year.","evidenceIds":["e3","e8","e9"]}],"timing":[{"text":"The report covers the previous calendar year.","evidenceIds":["e3"]},{"text":"The row has the same wording in the annex 1, art. 24 version from 1 April 2026 and in the version from 23 July 2026.","evidenceIds":["e1","e3","e4","e5"]}],"quantities":[{"text":"Listed infringements are sanctioned with an administrative fine of EUR 50 to 400,000 (DABM art. 16.6.6, § 2).","evidenceIds":["e6","e7"]}],"limitations":["Successor of lk-32b7c52c-c59e-4f59-8800-471756cac39b (split in LR5 improvement 2026-12-17): covers only the annex 1, art. 24 row for VLAREMA art. 7.3.1.2, § 1.. Data on simple request (art. 7.1.3) is in lk-2bc9e849-2d4b-4925-ba68-f8aaf4a91d4c; change notices of registered actors in lk-0b6b381a-d7d0-4f1b-99f1-1fb2aabe2be9.","The second sentence of the row (raw-material producers) does not itself refer to the selection; VLAREMA art. 7.3.1.1 says OVAM selects producers of business waste and of raw materials, so whether a raw-material producer outside the selection must report is not settled by the row and was not analysed. The reporting date and the content of the report (VLAREMA art. 7.3.1.2, §§ 2-3 and following articles) are not part of the listed row; see lk-f5f2c746-fa6a-48d0-97b0-02ea5da6f597. VLAREMA arts. 7.3.1.1 (version from 1 June 2012) and 7.3.1.2 (version from 8 April 2024) are the archived versions and are not mentioned in the VLAREMA amending decree of 5 June 2026.","Annex 1 lists provisions whose breach 'wordt beschouwd als een inbreuk' (an administrative infringement under DABM art. 16.6.6, with Omgevingshandhavingsbesluit art. 5); DABM art. 16.6.6, § 2 sets the administrative fine range of EUR 50 to 400,000 (record lk-b35272e3-2f28-42e6-9992-e1d41796d4b3). The annex sets no amount per row. A provision that is not on the list is not thereby lawful or unpunished: other breaches of environmental rules can be offences (misdrijven) under DABM title XVI, which were not researched here.","Source: Flemish Government decree of 23 May 2025 on environmental enforcement (Omgevingshandhavingsbesluit, Belgian Official Gazette 28 July 2025, numac 2025005435) as archived from Codex Vlaanderen open data, consolidated plain text without version IDs (SHA-256 243711fd…78a87b). Annex 1, art. 24 is archived in a version from 1 April 2026 (inside 'BIJLAGE 1 (vanaf 2026-04-01)') and in a version headed 'ART 24. (vanaf 2026-07-23)'; the cited row has the same wording in both. The later annex versions in the archive (from 3 November and 11 December 2026) do not contain art. 24. The authentic Gazette text, corrections and amendments after the archive date were not verified.","LR5 improvement 2026-12-17: created as an atomic successor of lk-32b7c52c-c59e-4f59-8800-471756cac39b after two blind Opus initial reviews (run-lr5-opus-w24-85c2-a and -b) found the original compound; both annex versions are now cited and the raw-material sentence of the row, omitted before, is stated.","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that a company, site, installation or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-32b7c52c-c59e-4f59-8800-471756cac39b","evidenceIds":["e2","e3"],"note":"Atomic successor: annex 1, art. 24 row for VLAREMA art. 7.3.1.2, § 1."},{"type":"DEPENDS_ON","target":"lk-b35272e3-2f28-42e6-9992-e1d41796d4b3","evidenceIds":["e6","e7"],"note":"Infringement regime and fine range of DABM art. 16.6.6, §§ 1-2 (EUR 50 to 400,000) with Omgevingshandhavingsbesluit art. 5, recorded in that record."},{"type":"DEPENDS_ON","target":"lk-f5f2c746-fa6a-48d0-97b0-02ea5da6f597","evidenceIds":["e8","e9"],"note":"OVAM selection (VLAREMA art. 7.3.1.1) and report content recorded in that record."}]}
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

### flemish-environmental-enforcement-government-decree-2025-05-23 p-7a3b7d9c4ceabaf187d71e15 (cited by lk-9236a9be-0aee-4a11-bfcf-5517816ea5ce)

```text
ART 25. (vanaf 2026-04-01)
De volgende regelgevende teksten treden in werking op 1 april 2026:
1° hoofdstuk 2 tot en met 10, 12 tot en met 14, 16 tot en met 22, 24, 28 en 29 van het decreet van 26 april 2024 tot wijziging van diverse decreten, wat betreft de implementatie van het kaderdecreet Vlaamse Handhaving van 14 juli 2023;
2° artikel 57ter van het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu, ingevoegd bij decreet van 26 april 2019;
3° dit besluit, met uitzondering van artikel 18, dat in werking treedt op de dag die volgt op de bekendmaking ervan in het Belgisch Staatsblad.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-4c9897f575ba170c8670cff4 (cited by lk-9236a9be-0aee-4a11-bfcf-5517816ea5ce)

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

### flemish-environmental-enforcement-government-decree-2025-05-23 p-9821ac0879adc3b2676e99bd (context by lk-9236a9be-0aee-4a11-bfcf-5517816ea5ce)

```text
ART 1. (vanaf 2026-04-01)
Dit besluit wordt aangehaald als: het Omgevingshandhavingsbesluit van 23 mei 2025.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-719608b09d9c15d0d8e33506 (context by lk-9236a9be-0aee-4a11-bfcf-5517816ea5ce)

```text
- De Vereniging van Vlaamse Provincies heeft een advies gegeven op 1 juli 2024.
- De Vereniging van Vlaamse Steden en Gemeenten heeft advies gegeven op 3 juli 2024.
- De Raad van State heeft advies nr. 77.080/16 gegeven op 25 november 2024.
Initiatiefnemer
Dit besluit wordt voorgesteld door de Vlaamse minister van Onderwijs, Justitie en Werk en de Vlaamse minister van Omgeving en Landbouw.
Na beraadslaging,
DE VLAAMSE REGERING BESLUIT:
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-76aea3365bdd8ad7183fccf9 (context by lk-9236a9be-0aee-4a11-bfcf-5517816ea5ce)

```text
§3. Als de meegevoerde en opgeslagen zaken niet binnen negentig dagen na het meevoeren worden opgeëist door de rechthebbende, is de gerechtsdeurwaarder, de toezichthouder of de herstelinstantie gerechtigd ze te verkopen of, als verkoop niet mogelijk is, de zaak om niet aan een derde in eigendom over te dragen of te laten vernietigen.
De termijn van negentig dagen, vermeld in het eerste lid, hoeft niet te worden afgewacht zodra de kosten van bewaring, vermeerderd met de kosten die geraamd zijn voor de verkoop, de eigendomsoverdracht om niet of de vernietiging, in verhouding tot de waarde van de zaak onevenredig hoog worden.
In voorkomend geval worden redelijke inspanningen geleverd om de rechthebbende te identificeren en tijdig op de hoogte te brengen van de voorgenomen eigendomsoverdracht of vernietiging.
Verkoop, eigendomsoverdracht om niet of vernietiging kan nooit plaatsvinden binnen veertien dagen na de verstrekking van het afschrift, vermeld in paragraaf 1, tenzij het gevaarlijke stoffen of eerder aan bederf onderhevige stoffen betreft.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-12346bfad00a80e84e5d5947 (cited by lk-9236a9be-0aee-4a11-bfcf-5517816ea5ce)

```text
ART 18. (vanaf 2025-07-29)
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-2a64b06cce5c7f02009f9a9b (context by lk-9236a9be-0aee-4a11-bfcf-5517816ea5ce)

```text
§1. Een deel van de opbrengst van de bestuurlijke vervolging van een misdrijf of een inbreuk als vermeld in titel XVI, van het decreet van 5 april 1995, titel VI van de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009, en artikel 103 en 104 van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, die op jaarbasis wordt geïnd door de Vlaamse overheid, komt toe aan de gemeente waarin de vaststelling gebeurde, op voorwaarde dat gemeentelijke personeelsleden, personeelsleden van een intergemeentelijk samenwerkingsverband of personeelsleden van de lokale politie het proces-verbaal of verslag van vaststelling waarop de bestuurlijke vervolging is gebaseerd, hebben opgesteld.
Het deel, vermeld in het eerste lid, wordt vastgesteld op 60% van de opbrengst die op jaarbasis wordt geïnd.
In het tweede lid wordt verstaan onder opbrengst: de geïnde gelden na aftrek van de kosten, gemaakt voor de gedwongen invordering van deze gelden.
```

### flemish-permit-free-acts-decree-2010-07-16 p-db62df27f549c3d1595f9a97 (cited by lk-9cd1b785-5be6-4ed6-afdf-52a53bd8a46e)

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

### flemish-permit-free-acts-decree-2010-07-16 p-198352833445d4dccfdc8429 (cited by lk-9cd1b785-5be6-4ed6-afdf-52a53bd8a46e)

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

### flemish-permit-free-acts-decree-2010-07-16 p-2c42d51a7592efffe0efb834 (cited by lk-9cd1b785-5be6-4ed6-afdf-52a53bd8a46e)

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

### flemish-permit-free-acts-decree-2010-07-16 p-413f6dff82de3eb96e2d2524 (context by lk-9cd1b785-5be6-4ed6-afdf-52a53bd8a46e)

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

### flemish-permit-free-acts-decree-2010-07-16 p-38265b790236627d547b1344 (context by lk-9cd1b785-5be6-4ed6-afdf-52a53bd8a46e)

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

### flemish-permit-free-acts-decree-2010-07-16 p-d8980cd901f08830c10c119d (context by lk-a2369e6b-9d01-4427-9ec1-55d158c03fc2, lk-a2b25caf-1c17-476f-ae31-63c92a21fe03)

```text
(3)<BVR 2015-11-27/29, art. 682, 009; Inwerkingtreding : 23-02-2017>
(4)<BVR 2018-09-28/07, art. 21, 012; Inwerkingtreding : 22-11-2018>
(5)<BVR 2024-06-07/26, art. 17, 021; Inwerkingtreding : 01-01-2025>
(6)<BVR 2026-02-06/03, art. 20, 023; Inwerkingtreding : 01-03-2026>
HOOFDSTUK 11. - Algemeen belang
```

### flemish-permit-free-acts-decree-2010-07-16 p-5b36c2d9b6f1ccd35642071a (cited by lk-a2369e6b-9d01-4427-9ec1-55d158c03fc2, lk-a2b25caf-1c17-476f-ae31-63c92a21fe03)

```text
Art. 11.1.Een [1 omgevingsvergunning voor stedenbouwkundige handelingen]1 is niet nodig voor door de overheid of in opdracht van de overheid geplaatste kleinschalige technische infrastructuur, om gegevens over gezondheids-, milieu- of veiligheidsaspecten te verzamelen of bekend te maken.
[2 Een omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor technische constructies van algemeen belang als aan al de volgende voorwaarden voldaan is:
1° de maximale hoogte is beperkt tot vijf meter boven het maaiveld;
2° het maximale bovengrondse volume is beperkt tot:
a) dertig kubieke meter op privaat domein. De vrijstelling geldt niet in gebieden die erkend zijn als werelderfgoed of die in de bufferzone van het werelderfgoed liggen conform artikel 11 van de overeenkomst inzake de bescherming van het cultureel en natuurlijk erfgoed van de wereld, opgemaakt in Parijs op 16 november 1972 en wanneer de constructie zich op minder dan 30 meter bevindt van gebouwen die opgenomen zijn in de vastgestelde inventaris van bouwkundig erfgoed, vermeld in artikel 4.1.1. van het Onroerenderfgoedbesluit van 16 mei 2014, maar die niet beschermd zijn;
b) zestig kubieke meter op openbaar domein.]2
----------
(1)<BVR 2015-11-27/29, art. 683, 009; Inwerkingtreding : 23-02-2017>
(2)<BVR 2026-02-06/03, art. 21, 023; Inwerkingtreding : 01-03-2026>
```

### flemish-permit-free-acts-decree-2010-07-16 p-455822b4f5ba35909e6d3c0c (context by lk-a2369e6b-9d01-4427-9ec1-55d158c03fc2, lk-a2b25caf-1c17-476f-ae31-63c92a21fe03)

```text
Art. 11.2.Een [1 omgevingsvergunning voor stedenbouwkundige handelingen]1 is niet nodig voor door de overheid of in opdracht van de overheid geplaatste standbeelden, gedenktekens en andere artistieke werken. Een stedenbouwkundige vergunning is ook niet nodig voor de plaatsing of verbouwing van alleenstaande veldkapelletjes of andere gebruikelijke uitingen van volksdevotie met een maximale oppervlakte van 6 vierkante meter en een maximale hoogte van 6 meter.
----------
(1)<BVR 2015-11-27/29, art. 683, 009; Inwerkingtreding : 23-02-2017>
```

### flemish-permit-free-acts-decree-2010-07-16 p-832f8972fd17603d4384827f (context by lk-a2369e6b-9d01-4427-9ec1-55d158c03fc2, lk-a2b25caf-1c17-476f-ae31-63c92a21fe03)

```text
Art. 11.8.Een [1 omgevingsvergunning voor stedenbouwkundige handelingen]1 is niet nodig voor de volgende handelingen die betrekking hebben op de bodemsanering, als ze opgenomen zijn in een conform verklaard bodemsaneringsproject en als er geen verhardingen worden aangelegd :
1° het plaatsen, veranderen of verwijderen van ondergrondse constructies of installaties;
2° het verwijderen en aanvullen van grond tot op de hoogte van het oorspronkelijke maaiveld;
3° het gedurende een periode van minder dan 6 maanden plaatsen van bovengrondse constructies of installaties.
----------
(1)<BVR 2015-11-27/29, art. 683, 009; Inwerkingtreding : 23-02-2017>
```

### flemish-permit-free-acts-decree-2010-07-16 p-b3a030b9950e11441a623c65 (cited by lk-a2369e6b-9d01-4427-9ec1-55d158c03fc2, lk-a2b25caf-1c17-476f-ae31-63c92a21fe03)

```text
Art. 11.9.De vrijstelling, vermeld in artikel 11.1, tot en met artikel 11.8. geldt enkel voor zover deze [1 handelingen niet voor komen]1 op [2 bijlage 1 van het besluit van de Vlaamse Regering van 24 oktober 2025 tot uitvoering van titel IV van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, wat betreft de milieueffectrapportage]2.
----------
(1)<BVR 2018-09-28/07, art. 23, 012; Inwerkingtreding : 22-11-2018>
(2)<BVR 2025-10-24/24, art. 84, 022; Inwerkingtreding : 01-12-2025>
HOOFDSTUK 12. - Telecommunicatie
```

### flemish-permit-free-acts-decree-2010-07-16 p-605c949c5f9e5c928b77d09d (context by lk-a2369e6b-9d01-4427-9ec1-55d158c03fc2, lk-a2b25caf-1c17-476f-ae31-63c92a21fe03)

```text
Art. 12.1 Een [2 omgevingsvergunning voor stedenbouwkundige handelingen]2 is niet nodig voor de volgende handelingen met betrekking tot zend- en ontvangstinstallaties voor telecommunicatie :
1° de plaatsing van de volledige installatie, binnen in bestaande gebouwen of constructies. In voorkomend geval wordt de zend- en ontvangstinstallatie geplaatst achter materialen die er hetzelfde uitzien als de bestaande materialen, maar die radiogolven doorlaten;
2° [1 de plaatsing van een installatie voor telecommunicatie aan de buitenkant van bestaande gebouwen of constructies, in de kleur van de gevel of de constructie, of in een neutrale, onopvallende kleur, als de installatie niet boven het gebouw of de constructie uitsteekt;]1
3 de plaatsing van een installatie op een bestaand gebouw gelegen in een industriegebied in de ruime zin. De totale hoogte van de dragende structuur bedraagt maximaal 5 meter boven het gebouw. De bijbehorende technische installatie wordt ondergebracht in het gebouw, ondergronds of op het dak;
4° de plaatsing van een installatie op een [3 ...]3 vergunde pyloon of mast op voorwaarde dat de hoogte niet toeneemt [3 ...]3;
5° de plaatsing van een installatie aan een bestaande vergunde hoogspanningspyloon, op voorwaarde dat de hoogte met maximaal vijf meter toeneemt en de bijbehorende technische installatie ondergronds geplaatst wordt of onmiddellijk aansluit bij de pyloon [3 , met een maximaal volume van dertig kubieke meter per openbare telecommunicatie-operator]3;
6° de plaatsing van installaties op bestaande verlichtingspalen, met inbegrip van de vervanging ervan, op openbaar domein, op voorwaarde dat de installatie niet meer dan vijf meter boven de verlichtingsarmatuur of boven de bestaande infrastructuur uitsteekt;
7° de plaatsing van installaties en constructies ter verzekering van de stabiliteit en veiligheid bij bestaande installaties;
[1 8° [3 de plaatsing op de grond van installaties met een maximale hoogte van vijf meter, en de bij deze installaties horende ondergrondse constructies waarbij het maximaal bovengronds volume per openbare telecommunicatie-operator als volgt bedraagt :
a) drie kubieke meter als het hoogste punt van de hoogste antenne lager is dan 15 meter boven het maaiveld;
b) vijf kubieke meter als het hoogste punt van de hoogste antenne lager is dan 25 meter boven het maaiveld;
c) tien kubieke meter als het hoogste punt van de hoogste antenne lager is dan 35 meter boven het maaiveld;
d) dertig kubieke meter als het hoogste punt van de hoogste antenne hoger is dan 35 meter boven het maaiveld;]3]1
[3 9° de plaatsing op openbaar domein van installaties met een maximaal volume van dertig kubieke meter per openbare telecommunicatie-operator en met een maximale hoogte van vijf meter.]3
----------
(1)<BVR 2016-07-15/42, art. 29, 008; Inwerkingtreding : 29-09-2016>
(2)<BVR 2015-11-27/29, art. 683, 009; Inwerkingtreding : 23-02-2017>
(3)<BVR 2018-09-28/07, art. 24, 012; Inwerkingtreding : 22-11-2018>
```

### flemish-gipod-decree-2014 p-0c1b6cdf958fe2ecf13fcf13 (context by lk-e73145bd-8fe0-4d7b-9c44-3a22b20687c2)

```text
§ 2. Bij een evenement wordt in het GIPOD minstens een duidelijke beschrijving ingegeven van het evenement en van de evenementenzone, rekening houdend met de informatie die op dat moment beschikbaar is. Die informatie wordt zo nauwkeurig mogelijk ingetekend op basis van het GRB.
```

### flemish-gipod-decree-2014 p-1f5ea6647be7806e4b7bd2a9 (cited by lk-e73145bd-8fe0-4d7b-9c44-3a22b20687c2)

```text
De gemeente, of een natuurlijk persoon of rechtspersoon die de gemeente heeft aangewezen, geeft de hinder die de inname veroorzaakt in het GIPOD in als een geplande inname leidt tot minstens een van de volgende situaties:
1° er wordt een rijstrook ingenomen, inclusief de inname van de rijstrook door de verplichte gang voor fietsers of voetgangers;
2° er wordt een deel van een rijstrook ingenomen, inclusief de inname van de rijstrook door de verplichte gang voor fietsers of voetgangers, waardoor er een beurtelingse voorrangsregeling moet worden ingesteld of het gebruik van tijdelijke verkeerslichten;
3° eenrichtingsverkeer wordt opgeheven of ingesteld;
4° een straat wordt afgesloten;
5° er wordt een omleiding ingesteld.
Bij hinder wordt minstens een duidelijke beschrijving ingegeven van de hinder en van de hinderzone waarin de hinder zich bevindt en ook van de gevolgen van de hinder, rekening houdend met de informatie die op dat moment beschikbaar is. Die informatie wordt zo nauwkeurig mogelijk ingetekend op basis van het GRB.
In het tweede lid wordt verstaan onder hinderzone: de plaats op de openbare weg waar de gevolgen van een inname zich voordoen.
De initiatiefnemer of een natuurlijk of rechtspersoon die de initiatiefnemer heeft aangewezen, dient de aanvraag tot een signalisatievergunning in met de vereiste gegevens conform artikel 8, § 5, en artikel 9, § 3.
```

### flemish-gipod-decree-2014 p-0d424b20f8ea420e5675c2cf (context by lk-e73145bd-8fe0-4d7b-9c44-3a22b20687c2)

```text
Om samenwerkingsaanvragen van andere initiatiefnemers te kunnen ontvangen en beantwoorden, geeft elke initiatiefnemer in het GIPOD een samenwerkingszone in die minstens zijn bestaande werkingsgebied dekt. Die ingegeven zone bepaalt het gebied waarvoor de initiatiefnemer samenwerkingsaanvragen ontvangt.
De samenwerkingsaanvraag, vermeld in het eerste lid, kan bestaan uit een sleufsynergieaanvraag of een projectaanvraag.
```

### flemish-gipod-decree-2014 p-4ff74b44b45e4c0915ce7a94 (context by lk-e73145bd-8fe0-4d7b-9c44-3a22b20687c2)

```text
Dit decreet wordt aangehaald als: GIPOD-decreet van 4 april 2014.
```

### flemish-gipod-decree-2014 p-99f3481021252dffe47169d6 (cited by lk-e73145bd-8fe0-4d7b-9c44-3a22b20687c2)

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

### flemish-gipod-decree-2014 p-6db8908ee5b05f887ebb5b51 (cited by lk-e73145bd-8fe0-4d7b-9c44-3a22b20687c2)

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

### flemish-gipod-decree-2014 p-c07249f3d02846aeb6bb196c (context by lk-e73145bd-8fe0-4d7b-9c44-3a22b20687c2)

```text
Het GIPOD is het unieke uitwisselingsplatform dat de volgende doelstellingen heeft:
1° hinder door geplande innames op openbaar domein minimaliseren, in het bijzonder door de afstemming tussen grondwerken te faciliteren en conflicten tussen geplande innames te vermijden;
2° een overzicht bieden van de locatie en de initiatiefnemer van de geregistreerde innames op het openbaar domein;
3° de informatiestromen en administratieve processen die gerelateerd zijn aan innames op het openbaar domein optimaliseren en vereenvoudigen;
4° toegang geven tot informatie in het GIPOD aan de diensten die het algemeen belang behartigen zodat ze hun dienstverlening kunnen verzekeren;
5° het principe van unieke gegevensinzameling realiseren door data en systemen te linken.
Naast de doelstellingen, vermeld in het eerste lid, voert het GIPOD de doelstelling, vermeld in artikel 1, lid 1, van de Gigabitinfrastructuurverordening, uit.
```

### flemish-gipod-decree-2014 p-76e0ae58501d3e2733aef2a9 (context by lk-e73145bd-8fe0-4d7b-9c44-3a22b20687c2)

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

### flemish-gipod-decree-2014 p-1c8c431b2d38c28b946ed7bd (cited by lk-e73145bd-8fe0-4d7b-9c44-3a22b20687c2)

```text
§ 5. De initiatiefnemer, of een natuurlijk persoon of rechtspersoon die de initiatiefnemer heeft aangewezen, dient alle aanvragen tot signalisatievergunning of jaarvergunning signalisatie, met uitzondering van de aanvragen voor signalisatie op autosnelwegen, bij de gemeente in via het e-loket van de gemeente of via het e-loket van het GIPOD als de gemeente zelf niet over een e-loket beschikt.
De Vlaamse Regering bepaalt de volgende elementen voor de aanvraag, vermeld in het eerste lid, die via het e-loket van de gemeente of via het e-loket van GIPOD gebeurt:
1° de minimale informatie die moet worden geregistreerd over de aanvraag en het antwoord in het GIPOD;
2° de manier waarop de informatie, vermeld in punt 1°, in het GIPOD moet worden geregistreerd;
3° de termijnen waarin de gegevens vanuit het e-loket naar het GIPOD moeten worden doorgestuurd.
```

### flemish-gipod-decree-2014 p-1dcd9118e5e22edf62c2ff7a (context by lk-e73145bd-8fe0-4d7b-9c44-3a22b20687c2)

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

### flemish-environmental-enforcement-government-decree-2025-05-23 p-34fc72a794ef32b0eb20e226 (context by lk-feffdfbb-7ec8-4a0a-9106-19cd653c4d56)

```text
19° verordening (EU) nr. 1179/2012 van de Commissie van 10 december 2012 tot vaststelling van criteria die bepalen wanneer kringloopglas overeenkomstig Richtlijn 2008/98/EG van het Europees Parlement en de Raad niet langer als afval wordt aangemerkt;
20° verordening (EU) nr. 715/2013 van de Commissie van 25 juli 2013 tot vaststelling van criteria die bepalen wanneer koperschroot overeenkomstig Richtlijn 2008/98/EG van het Europees Parlement en de Raad niet langer als afval wordt aangemerkt;
21° verordening (EU) nr. 1257/2013 van het Europees Parlement en de Raad van 20 november 2013 inzake scheepsrecycling, en tot wijziging van Verordening (EG) nr. 1013/2006 en van Richtlijn 2009/16/EG;
22° verordening (EU) nr. 511/2014 van het Europees Parlement en de Raad van 16 april 2014 betreffende voor gebruikers bestemde nalevingsmaatregelen uit het Protocol van Nagoya inzake toegang tot genetische rijkdommen en de eerlijke en billijke verdeling van voordelen voortvloeiende uit hun gebruik in de Unie;
23° verordening (EU) nr. 517/2014 van het Europees Parlement en de Raad van 16 april 2014 betreffende gefluoreerde broeikasgassen en tot intrekking van Verordening (EG) nr. 842/2006;
24° verordening (EU) nr. 1143/2014 van het Europees Parlement en de Raad van 22 oktober 2014 betreffende de preventie en beheersing van de introductie en verspreiding van invasieve uitheemse soorten;
25° verordening (EU) nr. 1357/2014 van de Commissie van 18 december 2014 ter vervanging van bijlage III bij Richtlijn 2008/98/EG van het Europees Parlement en de Raad betreffende afvalstoffen en tot intrekking van een aantal richtlijnen;
26° verordening (EU) 2017/852 van het Europees Parlement en de Raad van 17 mei 2017 betreffende kwik, en tot intrekking van Verordening (EG) nr. 1102/2008;
27° uitvoeringsverordening (EU) 2018/2066 van de Commissie van 19 december 2018 inzake de monitoring en rapportage van de emissies van broeikasgassen overeenkomstig Richtlijn 2003/87/EG van het Europees Parlement en de Raad en tot wijziging van Verordening (EU) nr. 601/2012 van de Commissie;
28° verordening (EU) 2019/1021 van het Europees Parlement en de Raad van 20 juni 2019 betreffende persistente organische verontreinigende stoffen;
29° gedelegeerde verordening (EU) 2019/1666 van de Commissie van 24 juni 2019 tot aanvulling van Verordening (EU) 2017/625 van het Europees Parlement en de Raad wat betreft de voorwaarden voor de monitoring van het vervoer en de aankomst van zendingen van bepaalde goederen van de grenscontrolepost van aankomst tot de inrichting op de plaats van bestemming in de Unie;
30° verordening (EU) 2024/573 van het Europees Parlement en de Raad van 7 februari 2024 betreffende gefluoreerde broeikasgassen, tot wijziging van Richtlijn (EU) 2019/1937 en tot intrekking van Verordening (EU) nr. 517/2014;
31° verordening (EU) 2024/590 van het Europees Parlement en de Raad van 7 februari 2024 betreffende stoffen die de ozonlaag afbreken, en tot intrekking van Verordening (EG) nr. 1005/2009;
32° verordening (EU) 2024/1157 van het Europees Parlement en de Raad van 11 april 2024 betreffende de overbrenging van afvalstoffen, tot wijziging van de Verordeningen (EU) nr. 1257/2013 en (EU) 2020/1056 en tot intrekking van Verordening (EG) nr. 1013/2006;
33° verordening (EU) 2023/1542 van het Europees Parlement en de Raad van 12 juli 2023 inzake batterijen en afgedankte batterijen, tot wijziging van Richtlijn 2008/98/EG en Verordening (EU) 2019/1020 en tot intrekking van Richtlijn 2006/66/EG;
34° verordening (EU) 2024/1781 van het Europees Parlement en de Raad van 13 juni 2024 betreffende de totstandbrenging van een kader voor het vaststellen van vereisten inzake ecologisch ontwerp voor duurzame producten, tot wijziging van Richtlijn (EU) 2020/1828 en Verordening (EU) 2023/1542, en tot intrekking van Richtlijn 2009/125/EG.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-7f3ee4ef34cf42ca67fcc971 (cited by lk-feffdfbb-7ec8-4a0a-9106-19cd653c4d56; excerpt; retrieve the complete passage with source.passages)

```text
ART 24. (vanaf 2026-07-23)
Het niet voldoen aan de volgende wettelijke verplichtingen, vermeld in het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen, wordt beschouwd als een inbreuk:
Artikel | Wettelijke verplichting
3.2.1.1, § 6 | Het gedeelte van de kostprijs van een product dat wordt doorgerekend om de kosten te dekken die verbonden zijn aan de uitvoering van de aanvaardingsplicht, moet zichtbaar worden vermeld op de factuur, tenzij het anders is bepaald in dit besluit, in de aanvaardingsplichtconvenant of in het individuele aanvaardingsplichtplan.
3.2.1.1, § 7 | De eindverkoper van producten waarvoor de aanvaardingsplicht geldt, moet op een duidelijk zichtbare plaats in elk van zijn verkooppunten een bericht aanbrengen waarop is aangegeven op welke wijze hij voldoet aan de bepalingen van dit besluit en op welke wijze de koper het product kan laten herstellen of zich kan ontdoen van zijn afgedankte product. Ook bij verkoop buiten een verkoopsruimte moet de consument daarover geïnformeerd worden.
3.2.1.2, § 1 | De wijze waarop aan de aanvaardingsplicht wordt voldaan, wordt vastgelegd in een van de volgende documenten: 1° een individueel aanvaardingsplichtplan als vermeld in paragraaf 2 en onderafdeling 3.2.3; 2° een aanvaardingsplichtconvenant als vermeld in paragraaf 2 en artikel 3.2.2.1/1.
3.2.1.2, § 1/1 | De producent waarvoor de aanvaardingsplicht geldt, kan aan de aanvaardingsplicht voldoen door: 1° te beschikken over een door de OVAM goedgekeurd individueel aanvaardingsplichtplan; 2° rechtstreeks of onrechtstreeks, via hun organisatie, door een toetredingsovereenkomst, aangesloten te zijn bij een beheersorganisme als vermeld in artikel 3.2.2.1, o
[... 8766 characters after]
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-4cb2de3a3e14936a67e2471e (context by lk-feffdfbb-7ec8-4a0a-9106-19cd653c4d56; excerpt; retrieve the complete passage with source.passages)

```text
3.2.2.1/1, § 3 | Een aanvaardingsplichtconvenant is verbindend voor de partijen. Naargelang van wat bepaald is in de aanvaardingsplichtconvenant, is ze ook verbindend voor al de leden van de organisaties van ondernemingen die conform paragraaf 1, tweede lid, een mandaat hebben gegeven, tenzij een producent via een individueel aanvaardingsplichtplan of een andere aanvaardingsplichtconvenant aan zijn aanvaardingsplicht voldoet.
3.2.2.2, § 1, eerste lid | Alle documenten die in het kader van de uitvoering van een aanvaardingsplichtconvenant moeten worden opgesteld en die van strategisch belang zijn, worden ter goedkeuring voorgelegd aan de OVAM. Dat zijn ten minste het beheersplan, de lastenboeken en het communicatieplan.
3.2.2.2, § 2, eerste lid | In afwijking van paragraaf 1 worden het financieel plan en de toetredingsovereenkomst voor advies voorgelegd.
3.2.3.4 | De houder van de goedkeuring, vermeld in artikel 3.2.3.2, 3°, is verplicht om, wijzigingen van de volgende gegevens in zijn dossier onmiddellijk mee te delen aan de OVAM met een beveiligde zending: 1° naam, rechtsvorm, zetel en nummer van het handelsregister of een overeenstemmend registratie- en ondernemingsnummer; 2° zijn woonplaats, adres of fax- en telefoonnummer en, in voorkomend geval, adres, fax- en telefoonnummer van de maatschappelijke zetels, de administratieve zetels en de exploitatiezetels of van de standplaats binnen het Vlaamse Gewest; 3° het voorwerp van het goedgekeurde individuele aanvaardingsplichtplan; 4° de verbintenissen in het goedgekeurde individuele aanvaardingsplichtplan.
3.3.1, eerste lid, tweede zin | Elke individuele producent die gevat wordt door deze uitgebreide producentenverantwoordelijkheid moet toetreden tot een collectief plan.
3.3.2, eerste en tweede zin | Ter uitvoering van het collectieve plan stellen de producenten jaarlijks een actieplan op. Het actieplan wordt jaarlijks ingediend voor 1 oktober van het jaar voorafgaand aan het jaar waarop het actieplan betrekking heeft.
3.3.3, eerste lid | Het collectieve plan en het jaarlijks actieplan moeten ter goedkeuring worden voorgelegd aan de OVAM.
3.3.5 | Jaarlijks wordt voor 1 april gerapporteerd over de uitvoering van het collectieve plan gedurende het voorgaande kalenderjaar.
3.4.1.2, eerste lid | De sector van de uitgevers van gratis regionale pers: 1° stelt gratis stickers ter beschikking van de mensen die dat willen ter beperking van de verspreiding van ongewenst reclamedrukwerk en gratis regionale pers; 2° rapporteert aan de OVAM over het aantal verdeelde stickers en het gebruik van de stickers.
3.4.2.5, eerste lid | De voertuigproducenten verschaffen aan de erkende centra voor het depollueren, ontmantelen en vernietigen van afgedankte voertuigen binnen zes maanden nadat een nieuw voertuigtype in de handel is gebracht, alle demontage-informatie. In die informatie worden de verschillende voertuigonderdelen en -materialen en de plaats van alle gevaarlijke stoffen in de voertuigen aangegeven.
3.4.2.5, tweede lid | De producenten van voertuigonderdelen verschaffen op verzoek van de erkende centra voor het depollueren, ontmantelen en vernietigen van afgedankte voertuigen, rekening houdend met de vertrouwelijkheid van commerciële en industriële gegevens, ook demontage-informatie, informatie over de opslag en informatie over het testen van onderdelen die opnieuw kunnen worden gebruikt.
3.4.3.4, eerste lid | De eindverkoper van banden of de organisatie die hiervoor is aangeduid, bezorgt de OVAM voor 1 juli van elk jaar een overzicht van de totale hoeveelheid afvalbanden uitgedrukt in kilogram en soorten, die in het kader van de uitoefening van de aanvaardingsplicht in ontvangst werd genomen gedurende het voorgaande kalenderjaar.
3.4.3.4, tweede lid | De tussenhandelaar in banden of de organisatie die hiervoor is aangeduid, bezorgt de OVAM voor 1 juli van elk jaar een overzicht van de totale hoeveelheid afvalbanden, inclusief die welke in aanmerking komen voor hergebruik, uitgedrukt in kilogram en soorten die in het kader van de uitoefening van de aanvaardingsplicht in ontvangst werd genomen gedurende het voorgaande kalenderjaar.
3.4.3.4, derde lid | De producent van banden of de organisatie die hiervoor is aangeduid, stelt voor 1 juli van elk jaar de volgende gegevens over het voorgaande kalenderjaar ter beschikking van de OVAM : 1° de totale hoeveelheid banden, uitgedrukt in kilogram, soorten en aantallen, die in het Vlaamse Gewest in omloop werd gebracht; 2° de totale hoeveelheid afvalbanden, inclusief die welke in aanmerking komen voor hergebruik, uitgedrukt in kilogram en soorten, die in het kader van de uitoefening van de aanvaardingsplicht werd ingezameld; 3° de inrichtingen waar en de wijze waarop de ingezamelde afvalbanden werden verwerkt; 4° de totale hoeveelheid afvalbanden, uitgedrukt in kilogram, die: a) werd uitgesorteerd voor hergebruik; b) een nieuw loopvlak kreeg; c) werd gebruikt voor materiaalrecyclage; d) energetisch werd gevaloriseerd; 5° de totale hoeveelheden rubber, staal en textiel afkomstig van de recyclage van afvalbanden die gebruikt zijn, opgedeeld per toepassing.
3.4.4.7, derde lid | De doelstellingen, vermeld in het eerste en het tweede lid, gelden voor elk van de categorieën, vermeld in artikel 3.4.4.2, en worden jaarlijks gerapporteerd aan de OVAM voor 1 juli overeenkomstig artikel 3.4.4.12 en 5.2.5.4.
3.4.4.9 | De producenten van EEA zorgen ervoor, in het bijzonder met voorlichtingscampagnes, dat de eindgebruikers volledig worden geïnformeerd over: 1° de verplichting om EEA selectief aan te bieden; 2° de voor hen beschikbare inzamelings- en recyclagesystemen; 3° hun rol bij de bevordering van hergebruik, recyclage en andere nuttige toepassing van afgedankte EEA; 4° de mogelijke gevolgen voor het milieu en de volksgezondheid van de aanwezigheid van gevaarlijke bestanddelen in EEA; 5° de betekenis van het symbool van de doorgestreepte vuilnisbak op wieltjes.
3.4.4.10 | De producenten van EEA, of de organisatie die ze
[... 4420 more characters]
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-a2544eca13cd09b72fab724f (context by lk-feffdfbb-7ec8-4a0a-9106-19cd653c4d56; excerpt; retrieve the complete passage with source.passages)

```text
3.4.4.14 | De producenten van EEA of de organisatie die ze daarvoor hebben aangewezen, organiseren minimaal tweemaal per jaar een overleg met de verwerkers en hergebruikcentra met het oog op hergebruik en een betere recycleerbaarheid van de EEA.
3.4.5.5 | De producenten van batterijen en accu's zorgen ervoor, in het bijzonder door middel van voorlichtingscampagnes, dat de eindgebruikers volledig worden geïnformeerd over: 1° de potentiële effecten van in batterijen en accu's gebruikte stoffen op het milieu en de menselijke gezondheid; 2° de wenselijkheid dat afgedankte batterijen en accu's niet als ongesorteerd huishoudelijk en vergelijkbaar afval worden weggegooid, en dat wordt deelgenomen aan de gescheiden inzameling ervan, om de verwerking en recycling te vergemakkelijken; 3° de voor hen beschikbare inzamelings- en recyclingsystemen; 4° hun rol bij de recycling van afgedankte batterijen en accu's; 5° de betekenis van het symbool van de doorgestreepte vuilnisbak op wieltjes en van de chemische symbolen Hg, Cd en Pb.
3.4.5.5/1, eerste lid | De producenten van batterijen en accu's worden eenmalig geregistreerd en krijgen bij registratie een registratienummer toegekend. Voor de registratie stellen de producenten de volgende gegevens ter beschikking van de OVAM of van de organisatie die ze daarvoor hebben aangewezen: 1° de naam van de producent en, in voorkomend geval, de commerciële benamingen waaronder hij zijn activiteiten ontplooit; 2° de adres(sen) van de producent: postcode en plaats, straatnaam en huisnummer, land, URL en telefoonnummer, alsook, in voorkomend geval, de contactpersoon, het fax en het e-mailadres van de producent; 3° de vermelding van het type batterijen of accu's dat door de producent op de markt wordt gebracht: draagbare batterijen en accu's, industriële batterijen en accu's of autobatterijen en -accu's; 4° de informatie over de wijze waarop de producent zijn verantwoordelijkheden nakomt: met een individuele of een collectieve regeling; 5° de datum van de registratieaanvraag; 6° de nationale identificatiecode van de producent, inclusief Europees belastingnummer of nationaal belastingnummer van de producent (facultatief); 7° de verklaring dat de verstrekte informatie waarheidsgetrouw is.
3.4.5.5/1, tweede lid | Bij wijziging van de geregistreerde gegevens moeten de producenten van batterijen en accu's de OVAM of de organisatie die is aangewezen voor de uitvoering van de registratie, daarvan uiterlijk een maand na de wijziging op de hoogte brengen. Als producenten niet langer actief zijn, moeten ze zich uitschrijven uit het register met een kennisgeving aan de OVAM of aan de organisatie die is aangewezen om van de registratie uit te voeren.
3.4.5.6 | De producenten van batterijen en accu's of de organisatie die zij hiervoor hebben aangeduid, stellen voor 1 april van elk jaar de volgende gegevens over het voorgaande kalenderjaar ter beschikking van de OVAM: 1° de totale hoeveelheid batterijen en accu's, uitgedrukt in kilogram, die in het Vlaamse Gewest op de markt werd gebracht, opgesplitst in de categorieën draagbare, industriële en autobatterijen en -accu's en de volgende soorten: a) zink-bruinsteenbatterijen en -accu's; b) alkali-mangaanbatterijen en -accu's; c) zilveroxidebatterijen en -accu's; d) zink-luchtbatterijen en -accu's; e) primaire lithiumbatterijen en -accu's; f) nikkel-cadmiumbatterijen en -accu's; g) loodhoudende batterijen en -accu's; h) nikkelmetaalhydride batterijen en -accu's; i) herlaadbare lithiumbatterijen en -accu's; j) overige batterijen en -accu's; 2° de totale hoeveelheid afgedankte batterijen en accu's, uitgedrukt in kilogram, die in het kader van de uitoefening van de aanvaardingsplicht werd ingezameld, opgesplitst in de volgende soorten: a) afgedankte knoopcellen; b) afgedankte alkali-mangaan- en zink-bruinsteenbatterijen en -accu's en andere vergelijkbare afgedankte batterijen en accu's; c) afgedankte primaire lithiumbatterijen en -accu's; d) afgedankte nikkel-cadmiumbatterijen en -accu's; e) afgedankte loodbatterijen en accu's; f) afgedankte nikkel-metaalhydridebatterijen en -accu's; g) afgedankte herlaadbare lithiumbatterijen en -accu's; h) andere afgedankte batterijen en accu's. i) het inzamelpercentage voor draagbare batterijen en accu's, met vermelding van de berekeningswijze en de wijze waarop de benodigde gegevens voor de berekening van het inzamelpercentage zijn verkregen; 3° de inrichtingen en de wijze waarop de ingezamelde batterijen en accu's werden verwerkt of werden voorbereid voor hergebruik of opnieuw werden gebruikt als batterij of accu in eenzelfde of een andere toepassing; 4° het gehaalde recyclageniveau voor loodzuurbatterijen en accu's, nikkel-cadmiumbatterijen en -accu's, en andere afgedankte batterijen en accu's : hoeveelheid ingezamelde batterijen waarop recycling is toegepast; 5° het recyclagepercentage voor loodzuurbatterijen en -accu's, nikkel-cadmiumbatterijen en -accu's, en andere afgedankte batterijen en accu's, berekend overeenkomstig Verordening (EG) 493/2012 van 11 juni 2012 houdende nadere bepalingen voor de berekening van de recyclingrendementen van de recyclingprocessen van afgedankte batterijen en accu's overeenkomstig Richtlijn 2006/66/EG van het Europees Parlement en de Raad; 6° een overzicht van de acties voor preventie en de acties om gebruikte batterijen in eenzelfde of andere toepassing opnieuw op de markt te brengen.
3.4.6.4, eerste lid | De eindverkoper en de tussenhandelaar van olie of de organisatie die hiervoor is aangeduid, bezorgen de OVAM voor 1 juli van elk jaar een overzicht van de totale hoeveelheid afvalolie, uitgedrukt in liter, die in het kader van de uitoefening van de aanvaardingsplicht in ontvangst werd genomen gedurende het voorgaande kalenderjaar.
3.4.6.4, tweede lid | De producent van olie of de organisatie die hij hiervoor heeft aangeduid, stelt voor 1 juli van elk jaar de volgende gegevens over het voorgaande kalenderjaar ter beschikking van de OVAM: 1° de totale hoeveelheid 
[... 9828 more characters]
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-3f4ff264ea5735b07ab2361b (cited by lk-feffdfbb-7ec8-4a0a-9106-19cd653c4d56; excerpt; retrieve the complete passage with source.passages)

```text
[... 6130 characters before]
teit tussen het centrale systeem voor de elektronische indiening en uitwisseling van informatie en documenten met betrekking tot de overbrenging van afvalstoffen en andere systemen of software, evenals andere technische en organisatorische vereisten die nodig zijn voor de praktische uitvoering van dergelijke elektronische indiening en uitwisseling van informatie en documenten. Wanneer de kennisgever geen zetel heeft in het land waar de afvalstoffen vertrekken, verloopt de indiening van een kennisgevingsdossier, de uitwisseling van informatie voor overbrengingen die vallen onder de voorafgaande schriftelijke kennisgeving en toestemming en het invullen van de vervoersdocumenten, vermeld in artikel 4 van verordening (EU) 2024/1157, via de systemen die de Europese Commissie aanbiedt. Voor overbrengingen die vallen onder de algemene informatieverplichtingen, vermeld in artikel 4 van verordening (EU) 2024/1157, wordt de informatie uitgewisseld via de systemen die de Europese Commissie aanbiedt.
7.1.3, eerste lid | Tenzij het anders bepaald is in dit hoofdstuk, zijn de volgende actoren ertoe gehouden afvalstoffen- en materiaalgegevens te verschaffen op eenvoudig verzoek van de OVAM: 1° de inzamelaar, afvalstoffenhandelaar of -makelaar; 2° de inrichtingen voor het verwerken van afvalstoffen; 3° de afvalstoffenproducenten van bedrijfsafvalstoffen; 4° de gemeenten en de verenigingen van gemeenten, belast met afvalstoffenbeheer; 5° de grondstoffenproducent; 6° de grondstoffengebruiker.
7.3.1.2, § 1 | De afvalstoffenproducenten die zijn opgenomen in de selectie, vermeld in artikel 7.3.1.1, eerste lid, brengen verslag uit over de afvalstoffen die in het vorige kalenderjaar geproduceerd zijn. De grondstoffenproducenten die geen vergunde inrichting uitbaten voor de verwerking van afvalstoffen, brengen verslag uit over de grondstoffen die in het vorige kalenderjaar geproduceerd zijn.
7.3.1.2, § 2 | De verslaggeving heeft betrekking op alle bedrijfsafvalstoffen, met uitzondering van de met huishoudelijke afvalstoffen vergelijkbare bedrijfsafvalstoffen die door of in opdracht van de gemeente zijn ingezameld of opgehaald. De verslaggeving bevat jaartotalen uit het register van geproduceerde afvalstoffen, vermeld in artikel 7.2.1.1. Voor bedrijfsafvalstoffen die in aard, samenstelling, verwerkingswijze, afvalstoffeninzamelaar, afvalstoffenhandelaar of -makelaar of afvalstoffenverwerker verschillen, moeten per exploitatiezetel afzonderlijke totalen worden ingevuld.
7.3.1.2, § 3 | De verslaggeving heeft betrekking op alle geproduceerde grondstoffen. De verslaggeving bevat de jaartotalen uit het uitgaande materialenregister, vermeld in artikel 7.2.2.2. Voor materialen die in aard, samenstelling, toepassingswijze of bestemming verschillen, moeten afzonderlijke totalen worden ingevuld.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-5997df877459836bd079ce46 (context by lk-feffdfbb-7ec8-4a0a-9106-19cd653c4d56; excerpt; retrieve the complete passage with source.passages)

```text
7.3.1.3 | De verslaggeving over de productie van bedrijfsafvalstoffen kan verlopen overeenkomstig artikel 2 en 3 van het besluit van de Vlaamse Regering van 2 april 2004 tot invoering van het integrale milieujaarverslag, voor de datum die daarin wordt bepaald, en door middel van het deelformulier "Identificatiegegevens" en, het deelformulier "Afvalstoffenmelding voor producenten" van het integrale milieujaarverslag, waarvan het model als bijlage I bij het besluit van de Vlaamse Regering van 2 april 2004 tot invoering van het integrale milieujaarverslag is gevoegd. De verslaggeving over de productie van grondstoffen kan gebeuren via het webloket van het integrale milieujaarverslag voor de datum die wordt bepaald in artikel 2 en 3 van het besluit van de Vlaamse Regering van 2 april 2004 tot invoering van het integrale milieujaarverslag.
7.3.2.1 | De gemeentelijke overheden of de verenigingen van gemeenten, belast met het afvalstoffenbeheer, melden driemaandelijks aan de OVAM gegevens over de door hen of in hun opdracht ingezamelde huishoudelijke afvalstoffen en daarmee vergelijkbare bedrijfsafvalstoffen en de inzameling van huishoudelijk restafval door privaatrechtelijke inzamelaars op het grondgebied van de gemeente. De gemeentelijke overheden of de verenigingen van gemeenten, belast met het afvalstoffenbeheer, kunnen de uitvoering van die meldingen geheel of gedeeltelijk delegeren aan andere instanties. Ze brengen de OVAM voor het begin van elk kwartaal op de hoogte van de wijzigingen in die delegaties. Ze blijven wel verantwoordelijk voor de correcte en tijdige melding van de gegevens. Een kwartaal is een periode van drie opeenvolgende kalendermaanden. Het eerste kwartaal van een jaar start op 1 januari van dat jaar, het tweede kwartaal start op 1 april, het derde kwartaal start op 1 juli en het vierde kwartaal start op 1 oktober. De meldingen van inzamelingen die plaats vonden in een hierboven gespecificeerd kwartaal, moeten uiterlijk gedaan worden op de laatste dag van de tweede maand volgend op dat kwartaal.
7.3.2.2, eerste en tweede lid | De driemaandelijkse meldingen, vermeld in artikel 7.3.2.1, worden elektronisch bezorgd aan de OVAM en bevatten kwartaaltotalen of meer gedetailleerde gegevens die samen de kwartaaltotalen vormen, uit het afvalstoffenregister van de afvalstoffen die de gemeente ingezameld heeft of die in opdracht van de gemeente ingezameld zijn, vermeld in artikel 7.2.1.3, en kwartaaltotalen of meer gedetailleerde gegevens die samen de kwartaaltotalen vormen, van het ingezamelde huishoudelijk restafval door privaatrechtelijke inzamelaars op het grondgebied van de gemeente. De driemaandelijkse meldingen van gegevens, vermeld in artikel 7.3.2.1, hebben betrekking op de oorsprong, de aard, de hoeveelheid, de inzamelwijze, de verwerkingswijze en de bestemming van de afvalstoffen. Verder hebben ze betrekking op de identificatie van de melding, de periode waarin de afvalstoffen zijn ingezameld, en, als dat van toepassing is, de identificatie van de inzamelaar, afvalstoffenhandelaar of makelaar.
7.3.3.1 | De geregistreerde inzamelaars, afvalstoffenhandelaars of -makelaars van afvalstoffen melden driemaandelijks aan de OVAM gegevens over de andere afvalstoffen dan huishoudelijke afvalstoffen en met huishoudelijke afvalstoffen vergelijkbare afvalstoffen die ze in het Vlaamse Gewest ingezameld hebben. Ze kunnen de uitvoering van de meldingen delegeren aan een derde partij, maar ze blijven zelf verantwoordelijk voor de tijdige uitvoering van alle meldingen. Een kwartaal is een periode van drie opeenvolgende kalendermaanden. Het eerste kwartaal van een jaar start op 1 januari van dat jaar, het tweede kwartaal start op 1 april, het derde kwartaal start op 1 juli en het vierde kwartaal start op 1 oktober. De meldingen van inzamelingen van afvalstoffen die plaats vonden in een hierboven gespecificeerd kwartaal, moeten uiterlijk gebeuren op de laatste dag van de tweede maand volgend op dat kwartaal.
7.3.3.2, eerste en tweede lid | De driemaandelijkse meldingen, vermeld in artikel 7.3.3.1, worden elektronisch bezorgd aan de OVAM en bevatten kwartaaltotalen of meer gedetailleerde gegevens die samen de kwartaaltotalen vormen, uit de afvalstoffenregisters, vermeld in artikel 7.2.1.2. De driemaandelijkse meldingen van gegevens, vermeld in artikel 7.3.3.1, hebben betrekking op de oorsprong, de aard, de hoeveelheid, de geregistreerde vervoerder, de verwerkingswijze en de bestemming van de ingezamelde afvalstoffen. Verder hebben ze betrekking op de identificatie van de melding en de periode waarin de afvalstoffen zijn ingezameld.
7.3.4.1 | De exploitanten van een vergunde inrichting voor het verwerken van afvalstoffen melden driemaandelijks aan de OVAM gegevens over de door hen geproduceerde grondstoffen. Ze kunnen de uitvoering van de meldingen delegeren aan een derde partij, maar ze blijven zelf verantwoordelijk voor de tijdige uitvoering van alle meldingen. Een kwartaal is een periode van drie opeenvolgende kalendermaanden. Het eerste kwartaal van een jaar start op 1 januari van dat jaar, het tweede kwartaal start op 1 april, het derde kwartaal start op 1 juli en het vierde kwartaal start op 1 oktober. De meldingen van de geproduceerde grondstoffen die afgevoerd werden in een hierboven gespecificeerd kwartaal moeten uiterlijk gebeuren op de laatste dag van de tweede maand volgend op dat kwartaal.
7.3.4.2, eerste en tweede lid | De driemaandelijkse meldingen, vermeld in artikel 7.3.5.1, worden elektronisch bezorgd aan de OVAM en bevatten kwartaaltotalen of meer gedetailleerde gegevens die samen de kwartaaltotalen vormen, uit het materialenregister, vermeld in artikel 7.2.2.2. De driemaandelijkse meldingen van gegevens, vermeld in artikel 7.3.5.1, hebben betrekking op de aard, de hoeveelheid, de toepassingswijze en de bestemming van de geproduceerde grondstoffen. Verder hebben ze betrekking op de identificatie van de melding, de periode waarin de grondstoffen afgevoerd werden, en, als dat
[... 2555 more characters]
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-ae9918abe3a303bb68aa618a (context by lk-feffdfbb-7ec8-4a0a-9106-19cd653c4d56)

```text
Art. 23. Het niet voldoen aan de volgende wettelijke verplichtingen, vermeld in het besluit van de Vlaamse Regering van 15 juli 2011 tot uitvoering van het decreet van 8 mei 2009 betreffende de diepe ondergrond en tot wijziging van diverse besluiten, wordt beschouwd als een inbreuk:
artikel | wettelijke verplichting
11, § 4, eerste en tweede volzin | Tijdens de duur van de winningsvergunning voor koolwaterstoffen en de eerste vijf jaar na het beëindigen van de winning wordt het meetplan jaarlijks geactualiseerd, en daarna vijfjaarlijks. Die actualiseringen worden met een beveiligde zending aan de minister gemeld.
11, § 5, tweede lid | De resultaten van de metingen worden jaarlijks met een beveiligde zending aan de minister gerapporteerd.
14, § 1, eerste lid | De houder van een winningsvergunning voor koolwaterstoffen dient jaarlijks voor het einde van de derde maand na het aflopen van een winningsperiode per beveiligde zending een aangifte in bij de minister met daarin een opgave van de in de voorbije winningsperiode gewonnen hoeveelheid koolwaterstoffen, in voorkomend geval onverdeeld per type koolwaterstof.
14, § 1, tweede lid | De vergunninghouder noteert maandelijks de gewonnen hoeveelheid koolwaterstoffen, in voorkomend geval onderverdeeld per type koolwaterstof, in een daartoe bijgehouden register. Als hij daar om verzocht wordt, legt de vergunninghouder alle documenten en gegevens voor die nodig zijn om de juistheid van de aangegeven gewonnen hoeveelheid koolwaterstoffen te controleren.
14/38, § 4, eerste en tweede volzin | Tijdens de duur van de opsporingsvergunning voor aardwarmte wordt het meetplan tweejaarlijks geactualiseerd, en tijdens de duur van de winningsvergunning voor aardwarmte wordt het meetplan vijfjaarlijks geactualiseerd. Die actualiseringen worden met een beveiligde zending aan de minister gemeld.
14/38, § 5, tweede lid | De resultaten van de metingen worden jaarlijks aan de minister gerapporteerd.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-b3f67cdee910d8691a07e614 (cited by lk-feffdfbb-7ec8-4a0a-9106-19cd653c4d56; excerpt; retrieve the complete passage with source.passages)

```text
Art. 24. Het niet voldoen aan de volgende wettelijke verplichtingen, vermeld in het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen, wordt beschouwd als een inbreuk:
Artikel | Wettelijke verplichting
3.2.1.1, § 6 | Het gedeelte van de kostprijs van een product dat wordt doorgerekend om de kosten te dekken die verbonden zijn aan de uitvoering van de aanvaardingsplicht, moet zichtbaar worden vermeld op de factuur, tenzij het anders is bepaald in dit besluit, in de aanvaardingsplichtconvenant of in het individuele aanvaardingsplichtplan.
3.2.1.1, § 7 | De eindverkoper van producten waarvoor de aanvaardingsplicht geldt, moet op een duidelijk zichtbare plaats in elk van zijn verkooppunten een bericht aanbrengen waarop is aangegeven op welke wijze hij voldoet aan de bepalingen van dit besluit en op welke wijze de koper het product kan laten herstellen of zich kan ontdoen van zijn afgedankte product. Ook bij verkoop buiten een verkoopsruimte moet de consument daarover geïnformeerd worden.
3.2.1.2, § 1 | De wijze waarop aan de aanvaardingsplicht wordt voldaan, wordt vastgelegd in een van de volgende documenten: 1° een individueel aanvaardingsplichtplan als vermeld in paragraaf 2 en onderafdeling 3.2.3; 2° een aanvaardingsplichtconvenant als vermeld in paragraaf 2 en artikel 3.2.2.1/1.
3.2.1.2, § 1/1 | De producent waarvoor de aanvaardingsplicht geldt, kan aan de aanvaardingsplicht voldoen door: 1° te beschikken over een door de OVAM goedgekeurd individueel aanvaardingsplichtplan; 2° rechtstreeks of onrechtstreeks, via hun organisatie, door een toetredingsovereenkomst, aangesloten te zijn bij een beheersorganisme als vermeld in artikel 3.2.2.1, o
[... 9196 characters after]
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-39779a8500c38b2897914121 (context by lk-feffdfbb-7ec8-4a0a-9106-19cd653c4d56; excerpt; retrieve the complete passage with source.passages)

```text
3.2.2.2, § 1, eerste lid | Alle documenten die in het kader van de uitvoering van een aanvaardingsplichtconvenant moeten worden opgesteld en die van strategisch belang zijn, worden ter goedkeuring voorgelegd aan de OVAM. Dat zijn ten minste het beheersplan, de lastenboeken en het communicatieplan.
3.2.2.2, § 2, eerste lid | In afwijking van paragraaf 1 worden het financieel plan en de toetredingsovereenkomst voor advies voorgelegd.
3.2.3.4 | De houder van de goedkeuring, vermeld in artikel 3.2.3.2, 3°, is verplicht om, wijzigingen van de volgende gegevens in zijn dossier onmiddellijk mee te delen aan de OVAM met een beveiligde zending: 1° naam, rechtsvorm, zetel en nummer van het handelsregister of een overeenstemmend registratie- en ondernemingsnummer; 2° zijn woonplaats, adres of fax- en telefoonnummer en, in voorkomend geval, adres, fax- en telefoonnummer van de maatschappelijke zetels, de administratieve zetels en de exploitatiezetels of van de standplaats binnen het Vlaamse Gewest; 3° het voorwerp van het goedgekeurde individuele aanvaardingsplichtplan; 4° de verbintenissen in het goedgekeurde individuele aanvaardingsplichtplan.
3.3.1, eerste lid, tweede zin | Elke individuele producent die gevat wordt door deze uitgebreide producentenverantwoordelijkheid moet toetreden tot een collectief plan.
3.3.2, eerste en tweede zin | Ter uitvoering van het collectieve plan stellen de producenten jaarlijks een actieplan op. Het actieplan wordt jaarlijks ingediend voor 1 oktober van het jaar voorafgaand aan het jaar waarop het actieplan betrekking heeft.
3.3.3, eerste lid | Het collectieve plan en het jaarlijks actieplan moeten ter goedkeuring worden voorgelegd aan de OVAM.
3.3.5 | Jaarlijks wordt voor 1 april gerapporteerd over de uitvoering van het collectieve plan gedurende het voorgaande kalenderjaar.
3.4.1.2, eerste lid | De sector van de uitgevers van gratis regionale pers: 1° stelt gratis stickers ter beschikking van de mensen die dat willen ter beperking van de verspreiding van ongewenst reclamedrukwerk en gratis regionale pers; 2° rapporteert aan de OVAM over het aantal verdeelde stickers en het gebruik van de stickers.
3.4.2.5, eerste lid | De voertuigproducenten verschaffen aan de erkende centra voor het depollueren, ontmantelen en vernietigen van afgedankte voertuigen binnen zes maanden nadat een nieuw voertuigtype in de handel is gebracht, alle demontage-informatie. In die informatie worden de verschillende voertuigonderdelen en -materialen en de plaats van alle gevaarlijke stoffen in de voertuigen aangegeven.
3.4.2.5, tweede lid | De producenten van voertuigonderdelen verschaffen op verzoek van de erkende centra voor het depollueren, ontmantelen en vernietigen van afgedankte voertuigen, rekening houdend met de vertrouwelijkheid van commerciële en industriële gegevens, ook demontage-informatie, informatie over de opslag en informatie over het testen van onderdelen die opnieuw kunnen worden gebruikt.
3.4.3.4, eerste lid | De eindverkoper van banden of de organisatie die hiervoor is aangeduid, bezorgt de OVAM voor 1 juli van elk jaar een overzicht van de totale hoeveelheid afvalbanden uitgedrukt in kilogram en soorten, die in het kader van de uitoefening van de aanvaardingsplicht in ontvangst werd genomen gedurende het voorgaande kalenderjaar.
3.4.3.4, tweede lid | De tussenhandelaar in banden of de organisatie die hiervoor is aangeduid, bezorgt de OVAM voor 1 juli van elk jaar een overzicht van de totale hoeveelheid afvalbanden, inclusief die welke in aanmerking komen voor hergebruik, uitgedrukt in kilogram en soorten die in het kader van de uitoefening van de aanvaardingsplicht in ontvangst werd genomen gedurende het voorgaande kalenderjaar.
3.4.3.4, derde lid | De producent van banden of de organisatie die hiervoor is aangeduid, stelt voor 1 juli van elk jaar de volgende gegevens over het voorgaande kalenderjaar ter beschikking van de OVAM : 1° de totale hoeveelheid banden, uitgedrukt in kilogram, soorten en aantallen, die in het Vlaamse Gewest in omloop werd gebracht; 2° de totale hoeveelheid afvalbanden, inclusief die welke in aanmerking komen voor hergebruik, uitgedrukt in kilogram en soorten, die in het kader van de uitoefening van de aanvaardingsplicht werd ingezameld; 3° de inrichtingen waar en de wijze waarop de ingezamelde afvalbanden werden verwerkt; 4° de totale hoeveelheid afvalbanden, uitgedrukt in kilogram, die: a) werd uitgesorteerd voor hergebruik; b) een nieuw loopvlak kreeg; c) werd gebruikt voor materiaalrecyclage; d) energetisch werd gevaloriseerd; 5° de totale hoeveelheden rubber, staal en textiel afkomstig van de recyclage van afvalbanden die gebruikt zijn, opgedeeld per toepassing.
3.4.4.7, derde lid | De doelstellingen, vermeld in het eerste en het tweede lid, gelden voor elk van de categorieën, vermeld in artikel 3.4.4.2, en worden jaarlijks gerapporteerd aan de OVAM voor 1 juli overeenkomstig artikel 3.4.4.12 en 5.2.5.4.
3.4.4.9 | De producenten van EEA zorgen ervoor, in het bijzonder met voorlichtingscampagnes, dat de eindgebruikers volledig worden geïnformeerd over: 1° de verplichting om EEA selectief aan te bieden; 2° de voor hen beschikbare inzamelings- en recyclagesystemen; 3° hun rol bij de bevordering van hergebruik, recyclage en andere nuttige toepassing van afgedankte EEA; 4° de mogelijke gevolgen voor het milieu en de volksgezondheid van de aanwezigheid van gevaarlijke bestanddelen in EEA; 5° de betekenis van het symbool van de doorgestreepte vuilnisbak op wieltjes.
3.4.4.10 | De producenten van EEA, of de organisatie die ze daarvoor hebben aangewezen, registreren zich. Daarvoor stellen ze de volgende gegevens ter beschikking van de OVAM of van de organisatie die ze daarvoor hebben aangewezen: 1° de naam van de producent of gevolmachtigde, het postnummer en de plaats, de straatnaam en het nummer, het land, het telefoon- en faxnummer, het e-mailadres en de voor- en achternaam van een contactpersoon. In geval van een gevolmachtigde als vermeld in a
[... 4236 more characters]
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-2d464084862f2c296fc92d1b (context by lk-feffdfbb-7ec8-4a0a-9106-19cd653c4d56; excerpt; retrieve the complete passage with source.passages)

```text
3.4.5.5 | De producenten van batterijen en accu's zorgen ervoor, in het bijzonder door middel van voorlichtingscampagnes, dat de eindgebruikers volledig worden geïnformeerd over: 1° de potentiële effecten van in batterijen en accu's gebruikte stoffen op het milieu en de menselijke gezondheid; 2° de wenselijkheid dat afgedankte batterijen en accu's niet als ongesorteerd huishoudelijk en vergelijkbaar afval worden weggegooid, en dat wordt deelgenomen aan de gescheiden inzameling ervan, om de verwerking en recycling te vergemakkelijken; 3° de voor hen beschikbare inzamelings- en recyclingsystemen; 4° hun rol bij de recycling van afgedankte batterijen en accu's; 5° de betekenis van het symbool van de doorgestreepte vuilnisbak op wieltjes en van de chemische symbolen Hg, Cd en Pb.
3.4.5.5/1, eerste lid | De producenten van batterijen en accu's worden eenmalig geregistreerd en krijgen bij registratie een registratienummer toegekend. Voor de registratie stellen de producenten de volgende gegevens ter beschikking van de OVAM of van de organisatie die ze daarvoor hebben aangewezen: 1° de naam van de producent en, in voorkomend geval, de commerciële benamingen waaronder hij zijn activiteiten ontplooit; 2° de adres(sen) van de producent: postcode en plaats, straatnaam en huisnummer, land, URL en telefoonnummer, alsook, in voorkomend geval, de contactpersoon, het fax en het e-mailadres van de producent; 3° de vermelding van het type batterijen of accu's dat door de producent op de markt wordt gebracht: draagbare batterijen en accu's, industriële batterijen en accu's of autobatterijen en -accu's; 4° de informatie over de wijze waarop de producent zijn verantwoordelijkheden nakomt: met een individuele of een collectieve regeling; 5° de datum van de registratieaanvraag; 6° de nationale identificatiecode van de producent, inclusief Europees belastingnummer of nationaal belastingnummer van de producent (facultatief); 7° de verklaring dat de verstrekte informatie waarheidsgetrouw is.
3.4.5.5/1, tweede lid | Bij wijziging van de geregistreerde gegevens moeten de producenten van batterijen en accu's de OVAM of de organisatie die is aangewezen voor de uitvoering van de registratie, daarvan uiterlijk een maand na de wijziging op de hoogte brengen. Als producenten niet langer actief zijn, moeten ze zich uitschrijven uit het register met een kennisgeving aan de OVAM of aan de organisatie die is aangewezen om van de registratie uit te voeren.
3.4.5.6 | De producenten van batterijen en accu's of de organisatie die zij hiervoor hebben aangeduid, stellen voor 1 april van elk jaar de volgende gegevens over het voorgaande kalenderjaar ter beschikking van de OVAM: 1° de totale hoeveelheid batterijen en accu's, uitgedrukt in kilogram, die in het Vlaamse Gewest op de markt werd gebracht, opgesplitst in de categorieën draagbare, industriële en autobatterijen en -accu's en de volgende soorten: a) zink-bruinsteenbatterijen en -accu's; b) alkali-mangaanbatterijen en -accu's; c) zilveroxidebatterijen en -accu's; d) zink-luchtbatterijen en -accu's; e) primaire lithiumbatterijen en -accu's; f) nikkel-cadmiumbatterijen en -accu's; g) loodhoudende batterijen en -accu's; h) nikkelmetaalhydride batterijen en -accu's; i) herlaadbare lithiumbatterijen en -accu's; j) overige batterijen en -accu's; 2° de totale hoeveelheid afgedankte batterijen en accu's, uitgedrukt in kilogram, die in het kader van de uitoefening van de aanvaardingsplicht werd ingezameld, opgesplitst in de volgende soorten: a) afgedankte knoopcellen; b) afgedankte alkali-mangaan- en zink-bruinsteenbatterijen en -accu's en andere vergelijkbare afgedankte batterijen en accu's; c) afgedankte primaire lithiumbatterijen en -accu's; d) afgedankte nikkel-cadmiumbatterijen en -accu's; e) afgedankte loodbatterijen en accu's; f) afgedankte nikkel-metaalhydridebatterijen en -accu's; g) afgedankte herlaadbare lithiumbatterijen en -accu's; h) andere afgedankte batterijen en accu's. i) het inzamelpercentage voor draagbare batterijen en accu's, met vermelding van de berekeningswijze en de wijze waarop de benodigde gegevens voor de berekening van het inzamelpercentage zijn verkregen; 3° de inrichtingen en de wijze waarop de ingezamelde batterijen en accu's werden verwerkt of werden voorbereid voor hergebruik of opnieuw werden gebruikt als batterij of accu in eenzelfde of een andere toepassing; 4° het gehaalde recyclageniveau voor loodzuurbatterijen en accu's, nikkel-cadmiumbatterijen en -accu's, en andere afgedankte batterijen en accu's : hoeveelheid ingezamelde batterijen waarop recycling is toegepast; 5° het recyclagepercentage voor loodzuurbatterijen en -accu's, nikkel-cadmiumbatterijen en -accu's, en andere afgedankte batterijen en accu's, berekend overeenkomstig Verordening (EG) 493/2012 van 11 juni 2012 houdende nadere bepalingen voor de berekening van de recyclingrendementen van de recyclingprocessen van afgedankte batterijen en accu's overeenkomstig Richtlijn 2006/66/EG van het Europees Parlement en de Raad; 6° een overzicht van de acties voor preventie en de acties om gebruikte batterijen in eenzelfde of andere toepassing opnieuw op de markt te brengen.
3.4.6.4, eerste lid | De eindverkoper en de tussenhandelaar van olie of de organisatie die hiervoor is aangeduid, bezorgen de OVAM voor 1 juli van elk jaar een overzicht van de totale hoeveelheid afvalolie, uitgedrukt in liter, die in het kader van de uitoefening van de aanvaardingsplicht in ontvangst werd genomen gedurende het voorgaande kalenderjaar.
3.4.6.4, tweede lid | De producent van olie of de organisatie die hij hiervoor heeft aangeduid, stelt voor 1 juli van elk jaar de volgende gegevens over het voorgaande kalenderjaar ter beschikking van de OVAM: 1° de totale hoeveelheid olie, uitgedrukt in liter, die in het Vlaamse Gewest op de markt is gebracht; 2° de totale hoeveelheid afvalolie, uitgedrukt in liter, die in het kader van de uitoefening van de aanvaardingsplicht werd ingezameld. Hij geeft daarbij op een gemotiv
[... 10251 more characters]
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-eca84831ece0a920659eb2c4 (cited by lk-feffdfbb-7ec8-4a0a-9106-19cd653c4d56; excerpt; retrieve the complete passage with source.passages)

```text
[... 4710 characters before]
iginele vervoersdocument en het originele attest van de bankgarantie, de borgsom of de gelijkwaardige verzekering per post naar de OVAM en laadt de andere bijlagen bij het kennisgevingsformulier op in het webloket. De kennisgever voegt dan geen afschrift en geen extra exemplaar voor elk doorvoerland toe. Elke informatie-uitwisseling tussen de kennisgever en de OVAM in het kader van de behandeling van de kennisgeving gebeurt dan via het webloket; 3° de kennisgever kan, als hij akkoord gaat met de digitale indiening en behandeling van zijn dossier, gebruikmaken van het webloket dat de OVAM via haar website aanbiedt. Het kennisgevingsdocument, het transportdocument, een door de financiële instelling digitaal ondertekende bankgarantie, borgsom of gelijkwaardige verzekering en de nodige bijlagen kunnen dan via het webloket bij de OVAM worden ingediend. Elke informatie-uitwisseling tussen de kennisgever en de OVAM in het kader van de behandeling van de kennisgeving gebeurt dan via het webloket.
7.1.3, eerste lid | Tenzij het anders bepaald is in dit hoofdstuk, zijn de volgende actoren ertoe gehouden afvalstoffen- en materiaalgegevens te verschaffen op eenvoudig verzoek van de OVAM: 1° de inzamelaar, afvalstoffenhandelaar of -makelaar; 2° de inrichtingen voor het verwerken van afvalstoffen; 3° de afvalstoffenproducenten van bedrijfsafvalstoffen; 4° de gemeenten en de verenigingen van gemeenten, belast met afvalstoffenbeheer; 5° de grondstoffenproducent; 6° de grondstoffengebruiker.
7.3.1.2, § 1 | De afvalstoffenproducenten die zijn opgenomen in de selectie, vermeld in artikel 7.3.1.1, eerste lid, brengen verslag uit over de afvalstoffen die in het vorige kalenderjaar geproduceerd zijn. De grondstoffenproducenten die geen vergunde inrichting uitbaten voor de verwerking van afvalstoffen, brengen verslag uit over de grondstoffen die in het vorige kalenderjaar geproduceerd zijn.
7.3.1.2, § 2 | De verslaggeving heeft betrekking op alle bedrijfsafvalstoffen, met uitzondering van de met huishoudelijke afvalstoffen vergelijkbare bedrijfsafvalstoffen die door of in opdracht van de gemeente zijn ingezameld of opgehaald. De verslaggeving bevat jaartotalen uit het register van geproduceerde afvalstoffen, vermeld in artikel 7.2.1.1. Voor bedrijfsafvalstoffen die in aard, samenstelling, verwerkingswijze, afvalstoffeninzamelaar, afvalstoffenhandelaar of -makelaar of afvalstoffenverwerker verschillen, moeten per exploitatiezetel afzonderlijke totalen worden ingevuld.
7.3.1.2, § 3 | De verslaggeving heeft betrekking op alle geproduceerde grondstoffen. De verslaggeving bevat de jaartotalen uit het uitgaande materialenregister, vermeld in artikel 7.2.2.2. Voor materialen die in aard, samenstelling, toepassingswijze of bestemming verschillen, moeten afzonderlijke totalen worden ingevuld.
7.3.1.3 | De verslaggeving over de productie van bedrijfsafvalstoffen kan verlopen overeenkomstig artikel 2 en 3 van het besluit van de Vlaamse Regering van 2 april 2004 tot invoering van het integrale milieujaarverslag, voor de datum die daarin wordt bepaald, en door middel van het deelformulier "Identificatiegegevens" en, het deelformulier "Afvalstoffenmelding voor producenten" van het integrale milieujaarverslag, waarvan het model als bijlage I bij het besluit van de Vlaamse Regering van 2 april 2004 tot invoering van het integrale milieujaarverslag is gevoegd. De verslaggeving 
[... 258 characters after]
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-57adbe842b691d31d3ebb11a (context by lk-feffdfbb-7ec8-4a0a-9106-19cd653c4d56; excerpt; retrieve the complete passage with source.passages)

```text
7.3.2.1 | De gemeentelijke overheden of de verenigingen van gemeenten, belast met het afvalstoffenbeheer, melden driemaandelijks aan de OVAM gegevens over de door hen of in hun opdracht ingezamelde huishoudelijke afvalstoffen en daarmee vergelijkbare bedrijfsafvalstoffen en de inzameling van huishoudelijk restafval door privaatrechtelijke inzamelaars op het grondgebied van de gemeente. De gemeentelijke overheden of de verenigingen van gemeenten, belast met het afvalstoffenbeheer, kunnen de uitvoering van die meldingen geheel of gedeeltelijk delegeren aan andere instanties. Ze brengen de OVAM voor het begin van elk kwartaal op de hoogte van de wijzigingen in die delegaties. Ze blijven wel verantwoordelijk voor de correcte en tijdige melding van de gegevens. Een kwartaal is een periode van drie opeenvolgende kalendermaanden. Het eerste kwartaal van een jaar start op 1 januari van dat jaar, het tweede kwartaal start op 1 april, het derde kwartaal start op 1 juli en het vierde kwartaal start op 1 oktober. De meldingen van inzamelingen die plaats vonden in een hierboven gespecificeerd kwartaal, moeten uiterlijk gedaan worden op de laatste dag van de tweede maand volgend op dat kwartaal.
7.3.2.2, eerste en tweede lid | De driemaandelijkse meldingen, vermeld in artikel 7.3.2.1, worden elektronisch bezorgd aan de OVAM en bevatten kwartaaltotalen of meer gedetailleerde gegevens die samen de kwartaaltotalen vormen, uit het afvalstoffenregister van de afvalstoffen die de gemeente ingezameld heeft of die in opdracht van de gemeente ingezameld zijn, vermeld in artikel 7.2.1.3, en kwartaaltotalen of meer gedetailleerde gegevens die samen de kwartaaltotalen vormen, van het ingezamelde huishoudelijk restafval door privaatrechtelijke inzamelaars op het grondgebied van de gemeente. De driemaandelijkse meldingen van gegevens, vermeld in artikel 7.3.2.1, hebben betrekking op de oorsprong, de aard, de hoeveelheid, de inzamelwijze, de verwerkingswijze en de bestemming van de afvalstoffen. Verder hebben ze betrekking op de identificatie van de melding, de periode waarin de afvalstoffen zijn ingezameld, en, als dat van toepassing is, de identificatie van de inzamelaar, afvalstoffenhandelaar of makelaar.
7.3.3.1 | De geregistreerde inzamelaars, afvalstoffenhandelaars of -makelaars van afvalstoffen melden driemaandelijks aan de OVAM gegevens over de andere afvalstoffen dan huishoudelijke afvalstoffen en met huishoudelijke afvalstoffen vergelijkbare afvalstoffen die ze in het Vlaamse Gewest ingezameld hebben. Ze kunnen de uitvoering van de meldingen delegeren aan een derde partij, maar ze blijven zelf verantwoordelijk voor de tijdige uitvoering van alle meldingen. Een kwartaal is een periode van drie opeenvolgende kalendermaanden. Het eerste kwartaal van een jaar start op 1 januari van dat jaar, het tweede kwartaal start op 1 april, het derde kwartaal start op 1 juli en het vierde kwartaal start op 1 oktober. De meldingen van inzamelingen van afvalstoffen die plaats vonden in een hierboven gespecificeerd kwartaal, moeten uiterlijk gebeuren op de laatste dag van de tweede maand volgend op dat kwartaal.
7.3.3.2, eerste en tweede lid | De driemaandelijkse meldingen, vermeld in artikel 7.3.3.1, worden elektronisch bezorgd aan de OVAM en bevatten kwartaaltotalen of meer gedetailleerde gegevens die samen de kwartaaltotalen vormen, uit de afvalstoffenregisters, vermeld in artikel 7.2.1.2. De driemaandelijkse meldingen van gegevens, vermeld in artikel 7.3.3.1, hebben betrekking op de oorsprong, de aard, de hoeveelheid, de geregistreerde vervoerder, de verwerkingswijze en de bestemming van de ingezamelde afvalstoffen. Verder hebben ze betrekking op de identificatie van de melding en de periode waarin de afvalstoffen zijn ingezameld.
7.3.4.1 | De exploitanten van een vergunde inrichting voor het verwerken van afvalstoffen melden driemaandelijks aan de OVAM gegevens over de door hen geproduceerde grondstoffen. Ze kunnen de uitvoering van de meldingen delegeren aan een derde partij, maar ze blijven zelf verantwoordelijk voor de tijdige uitvoering van alle meldingen. Een kwartaal is een periode van drie opeenvolgende kalendermaanden. Het eerste kwartaal van een jaar start op 1 januari van dat jaar, het tweede kwartaal start op 1 april, het derde kwartaal start op 1 juli en het vierde kwartaal start op 1 oktober. De meldingen van de geproduceerde grondstoffen die afgevoerd werden in een hierboven gespecificeerd kwartaal moeten uiterlijk gebeuren op de laatste dag van de tweede maand volgend op dat kwartaal.
7.3.4.2, eerste en tweede lid | De driemaandelijkse meldingen, vermeld in artikel 7.3.5.1, worden elektronisch bezorgd aan de OVAM en bevatten kwartaaltotalen of meer gedetailleerde gegevens die samen de kwartaaltotalen vormen, uit het materialenregister, vermeld in artikel 7.2.2.2. De driemaandelijkse meldingen van gegevens, vermeld in artikel 7.3.5.1, hebben betrekking op de aard, de hoeveelheid, de toepassingswijze en de bestemming van de geproduceerde grondstoffen. Verder hebben ze betrekking op de identificatie van de melding, de periode waarin de grondstoffen afgevoerd werden, en, als dat van toepassing is, de identificatie van de gebruiker van de grondstoffen.
7.4.2, § 1 | De grondstoffengebruikers die zijn opgenomen in de selectie, vermeld in artikel 7.4.1, eerste lid, brengen respectievelijk verslag uit over de in het vorige kalenderjaar gebruikte grondstoffen.
7.4.2, § 3 | De verslaggeving heeft betrekking op alle gebruikte grondstoffen die zijn opgenomen in de selectie, vermeld in artikel 7.4.1, eerste lid. De verslaggeving bevat de jaartotalen uit het inkomende materialenregister, vermeld in artikel 7.2.2.3. Voor grondstoffen die in aard, samenstelling, toepassingswijze of plaats van herkomst (binnen België het gewest, buiten België het land) verschillen, moeten afzonderlijke totalen worden ingevuld.
7.5.1 | De exploitanten van een vergunde inrichting voor het verwerken van afvalstoffen melden driemaandelijks aan
[... 1708 more characters]
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-9b814a6366796b4627e7fb4f (context by lk-feffdfbb-7ec8-4a0a-9106-19cd653c4d56)

```text
ART 4. (vanaf 2026-04-01)
Het verdrag inzake de verzameling, afgifte en inname van afval in de Rijn- en binnenvaart, ondertekend in Straatsburg op 9 september 1996 behoort tot de internationale milieuregelgeving, vermeld in artikel 16.1.1, §1, tweede lid, van het decreet van 5 april 1995.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-03288790f59fac47d915894f (cited by lk-feffdfbb-7ec8-4a0a-9106-19cd653c4d56)

```text
ART 5. (vanaf 2026-04-01)
De lijst van inbreuken in het kader van milieuhandhaving, vermeld in artikel 16.6.6, §1, van het decreet van 5 april 1995, is opgenomen in bijlage 1, die bij dit besluit is gevoegd.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-85cf009726543395cffa4a18 (context by lk-feffdfbb-7ec8-4a0a-9106-19cd653c4d56)

```text
ART 6. (vanaf 2026-04-01)
```

### flemish-dabm-decree-1995 p-e928c9f19b3a897496966bce (context by lk-feffdfbb-7ec8-4a0a-9106-19cd653c4d56)

```text
§1. De Vlaamse Regering bepaalt de lijst van inbreuken voor de Vlaamse regelgeving waarop deze titel van toepassing is. De voormelde lijst bevat een omschrijving van de juridische basis en van de concrete wettelijke verplichting.
De inbreuken, vermeld in het eerste lid, kunnen alleen gedragingen zijn die in strijd zijn met een milieuvoorschrift en die aan al de volgende voorwaarden voldoen:
1° de gedraging betreft geen emissies als vermeld in artikel 16.6.2;
2° de gedraging betreft niet het achterlaten, beheren of overbrengen van afvalstoffen als vermeld in artikel 16.6.3;
3° de gedraging veroorzaakt geen gezondheidsschade of de dood;
4° de gedraging houdt geen schending in van de verplichting om te beschikken over een milieuvergunning, een omgevingsvergunning voor de exploitatie van een ingedeelde inrichting of activiteit, of een erkenning;
5° de gedraging houdt geen schending in van de verplichting om een veiligheids-rapport of een milieueffectrapport op te maken.
```

### flemish-dabm-decree-1995 p-77dfa1b9752c21bcd7357a64 (cited by lk-feffdfbb-7ec8-4a0a-9106-19cd653c4d56)

```text
§2. De inbreuken, vermeld in paragraaf 1, eerste lid, worden gesanctioneerd met een bestuurlijke geldboete van 50 euro tot 400.000 euro.
```

### flemish-dabm-decree-1995 p-e4a4d481b0eb47d8cf9f8d15 (context by lk-feffdfbb-7ec8-4a0a-9106-19cd653c4d56)

```text
ART. 16.6.7. (vanaf 2026-04-01)
...
```

### flemish-vlarema-2012 p-2f2263cf8b0863d7091434ac (context by lk-feffdfbb-7ec8-4a0a-9106-19cd653c4d56)

```text
De registers, opgemaakt overeenkomstig artikel 7.2.1.1, 7.2.1.2, 7.2.1.3, 7.2.1.4, 7.2.2.2 en 7.2.2.3, worden gedurende vijf jaar door de registerplichtige actor bijgehouden. Het register ligt ter inzage op de exploitatiezetel en, voor binnenschippers, op het schip.
```

### flemish-vlarema-2012 p-887ef9ee5f3af76f8174bb5e (cited by lk-feffdfbb-7ec8-4a0a-9106-19cd653c4d56)

```text
De OVAM maakt jaarlijks op basis van statistische criteria een selectie van afvalstoffenproducenten van bedrijfsafvalstoffen en van grondstoffenproducenten om gegevens te verzamelen over de productie van bedrijfsafvalstoffen en grondstoffen.
De OVAM publiceert de lijst van de selectie, vermeld in het eerste lid, op haar website uiterlijk op 31 december van het jaar dat voorafgaat aan het jaar waarin de rapporteringsplicht van toepassing is.
De OVAM publiceert samen met de lijst de statistische verantwoording voor de samenstelling ervan op haar website.
```

### flemish-vlarema-2012 p-5ce9bb5596f7135d25bb54a3 (context by lk-feffdfbb-7ec8-4a0a-9106-19cd653c4d56)

```text
De beroepen, vermeld in artikel 55 van het Materialendecreet, moeten ingesteld worden bij de minister.
De adviescommissie, vermeld in artikel 55 van het Materialendecreet, bestaat uit :
1° een voorzitter, aangesteld in onderling overleg tussen de Vlaamse minister, bevoegd voor de financiën en de begrotingen en de minister;
2° twee ambtenaren als effectieve leden en twee ambtenaren van de Vlaamse overheid als plaatsvervangende leden, aangesteld door de minister;
3° twee ambtenaren van de Vlaamse overheid als effectieve leden en twee ambtenaren als plaatsvervangende leden, aangesteld door de Vlaamse minister, bevoegd voor de financiën en de begrotingen.
De adviescommissie hoort de OVAM of de heffingsplichtige op eigen verzoek of op verzoek van de OVAM en de heffingsplichtige.
De minister kan nadere regels bepalen voor de werking van de adviescommissie.
```

