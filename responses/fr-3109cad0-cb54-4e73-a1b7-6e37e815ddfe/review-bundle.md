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
  "seconds": 16.3,
  "detail": "run by the remote factory executor at 5799fa08152963ca262f0f36f023683f9c7cf215"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 9.9,
  "detail": "run by the remote factory executor at 5799fa08152963ca262f0f36f023683f9c7cf215"
 }
]
```

## lk-2e8a6068-877a-4b31-9d1f-92be269b39e1

- inputSha256: `71fd0b706c40f4612bc891871286f86adec84eca05a077ffbe22ac990989ba35`
- dependencyDigests: `{}`
- passages: flemish-permit-free-acts-decree-2010-07-16/p-c05ab76186f3e24bedc530ce (context), flemish-permit-free-acts-decree-2010-07-16/p-236bb62c07b42eac8ea5d508 (cited), flemish-permit-free-acts-decree-2010-07-16/p-8d9f5c361efa5e4b5b131b6d (context), flemish-permit-free-acts-decree-2010-07-16/p-f9d51ed3810aca06b209473a (cited), flemish-permit-free-acts-decree-2010-07-16/p-e586142a503bf3c9bab36661 (cited), flemish-permit-free-acts-decree-2010-07-16/p-999d1597d3f5001aec0d828a (context), flemish-permit-free-acts-decree-2010-07-16/p-8480e827bb4a07e1d8e9a372 (cited), flemish-permit-free-acts-decree-2010-07-16/p-9ea61b9b53b4a54371e22903 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-2e8a6068-877a-4b31-9d1f-92be269b39e1","kind":"exception","title":"Permit-free acts decree arts. 4.1 to 4.4 (Justel text updated to 26 November 2026): in industrial areas in the broad sense, outside port areas, no urban-development permit is needed for constructions (not buildings or pavements) serving the existing industry, within 30 m of a mainly permitted building, at most 10 m high and 200 m² per project zone, at least 30 m from residential areas and from spatially vulnerable areas other than park areas and 5 m from all plot boundaries; for pavements serving the existing industry where a special plan of aanleg or spatial implementation plan exists, within 30 m of a permitted building, a ground area of at most 100 % of the already permitted ground area of the paving and 200 m² per project zone, at least 10 m from residential areas and from spatially vulnerable areas other than park areas and 3 m from boundaries; and for single-storey buildings of the function industry where such a plan exists, within 30 m of a permitted building, at least 30 m from residential areas and from spatially vulnerable areas other than park areas and 5 m from boundaries, at most 10 m high and 100 m² per project zone (and a ground area of at most 100 % of the already permitted ground area of the buildings), with a fire load below 350 MJ/m², fire compartmentation kept or 5 m from other buildings, and emergency access not reduced; all only if not in front of the building line, not in ecological network zones, without deforestation, not contrary to planning rules and with rainwater kept on the property","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-236bb62c07b42eac8ea5d508","quote":"1� het betreft geen gebouwen of verhardingen;\n2� de constructies staan in functie van de bestaande industrie en bedrijvigheid;"},{"id":"e2","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-236bb62c07b42eac8ea5d508","quote":"b) dertig meter van [3 de betrokken hoofdzakelijk]3 vergund of vergund geacht gebouw in overige gebieden;"},{"id":"e3","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-236bb62c07b42eac8ea5d508","quote":"b) tien meter in overige gebieden;"},{"id":"e4","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-236bb62c07b42eac8ea5d508","quote":"b) 200 vierkante meter per projectzone in andere gebieden dan de gebieden vermeld in punt a)]4;\n6� de constructies liggen op minstens:\na) dertig meter van een woongebied in de ruime zin en van een ruimtelijk kwetsbaar gebied, niet zijnde parkgebied;\nb) vijf meter van alle perceelsgrenzen;\n7� de bereikbaarheid voor hulpdienstvoertuigen met inbegrip van brandweerwagens mag niet verminderd worden;"},{"id":"e5","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-f9d51ed3810aca06b209473a","quote":"2� voor de plaats waar de verhardingen worden aangelegd bestaat een bijzonder plan van aanleg of ruimtelijk uitvoeringsplan;"},{"id":"e6","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-f9d51ed3810aca06b209473a","quote":"4� [3 de grondoppervlakte van de van vergunning vrijgestelde verharding is beperkt tot maximaal 100% van de al vergunde grondoppervlakte van de verharding en is niet groter dan:"},{"id":"e7","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-f9d51ed3810aca06b209473a","quote":"b) 200 vierkante meter per projectzone in andere gebieden dan de gebieden vermeld in punt a)]3;\n5� de verhardingen liggen op minstens:\na) tien meter van een woongebied in de ruime zin en van een ruimtelijk kwetsbaar gebied, niet zijnde parkgebied;\nb) drie meter van alle perceelsgrenzen;"},{"id":"e8","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-e586142a503bf3c9bab36661","quote":"1� het gebouw heeft de functie industrie en bedrijvigheid, staat in relatie tot de bestaande industrie en bedrijvigheid en betreft geen bedrijfswoning;"},{"id":"e9","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-e586142a503bf3c9bab36661","quote":"4� in het geval het gebouw aangebouwd wordt aan een bestaand, vergund geacht of vergund gebouw, blijven de voorwaarden met betrekking tot brandcompartimentering van toepassing; zoniet bedraagt de afstand tussen het gebouw en andere gebouwen minstens vijf meter;"},{"id":"e10","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-e586142a503bf3c9bab36661","quote":"b) 100 vierkante meter per projectzone in andere gebieden dan de gebieden vermeld in punt a)]3;"},{"id":"e11","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-e586142a503bf3c9bab36661","quote":"b) ��n bouwlaag en tien meter in overige gebieden;\n8� de bereikbaarheid voor hulpdienstvoertuigen met inbegrip van brandweerwagens mag niet verminderd worden;\n9� de brandbelasting van het gebouw bedraagt minder dan 350 MJ/m2;"},{"id":"e12","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-8480e827bb4a07e1d8e9a372","quote":"1� ze zijn gelegen in een industriegebied in de ruime zin;\n2� ze liggen niet voor de rooilijn;"},{"id":"e13","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-8480e827bb4a07e1d8e9a372","quote":"4� ze gaan niet gepaard met een ontbossing;\n5� ze zijn niet strijdig met stedenbouwkundige voorschriften.]1\n[2 \"6� het hemelwater dat op de constructies valt, [3 wordt niet afgevoerd van het eigen terrein]3.]2"},{"id":"e14","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-f9d51ed3810aca06b209473a","quote":"1� de verhardingen staan in functie van de bestaande industrie en bedrijvigheid;"},{"id":"e15","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-f9d51ed3810aca06b209473a","quote":"b) dertig meter van een hoofdzakelijk vergund of vergund geacht gebouw in overige gebieden;"},{"id":"e16","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-e586142a503bf3c9bab36661","quote":"2� voor de plaats waar het gebouw wordt opgericht bestaat een bijzonder plan van aanleg of ruimtelijk uitvoeringsplan;"},{"id":"e17","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-e586142a503bf3c9bab36661","quote":"b) dertig meter van een hoofdzakelijk vergund of vergund geacht gebouw in overige gebieden;"},{"id":"e18","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-e586142a503bf3c9bab36661","quote":"5� [3 de grondoppervlakte van de van vergunning vrijgestelde gebouwen is beperkt tot maximaal 100% van de al vergunde grondoppervlakte van de gebouwen en is niet groter dan:"},{"id":"e19","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-e586142a503bf3c9bab36661","quote":"6� het gebouw ligt op minstens:\na) dertig meter van een woongebied in de ruime zin en van een ruimtelijk kwetsbaar gebied, niet zijnde parkgebied;\nb) vijf meter van alle perceelsgrenzen;"},{"id":"e20","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-8480e827bb4a07e1d8e9a372","quote":"3� ze liggen niet in een zone uit het netwerk voor ecologische infrastructuur zoals aangeduid in een managementplan of soortenbeschermingsprogramma opgesteld ter uitvoering van de artikelen 50septies of 51 van het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu;"},{"id":"e21","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-236bb62c07b42eac8ea5d508","quote":"a) dertig meter van een woongebied in de ruime zin en van een ruimtelijk kwetsbaar gebied, niet zijnde parkgebied;\nb) vijf meter van alle perceelsgrenzen;\n7° de bereikbaarheid voor hulpdienstvoertuigen met inbegrip van brandweerwagens mag niet verminderd worden;"}],"actor":{"text":"Company operating in an industrial area in the broad sense (for example a contractor's own yard or workshop) and the builder it hires.","evidenceIds":["e1","e9","e13"]},"action":{"text":"May place constructions, lay pavements or erect small industrial buildings without an environmental permit for urban-development acts, within the limits.","evidenceIds":["e1","e6","e9"]},"conditions":[{"text":"Constructions: not buildings or pavements, serving the existing industry, within 30 m of the mainly permitted or deemed-permitted building, at least 30 m from residential areas in the broad sense and from spatially vulnerable areas other than park areas and 5 m from all plot boundaries, emergency access not reduced.","evidenceIds":["e1","e2","e4","e21"]},{"text":"Pavements: serving the existing industry, a special plan of aanleg or spatial implementation plan exists for the place, within 30 m of a mainly permitted or deemed-permitted building, at least 10 m from residential and spatially vulnerable areas (other than park areas) and 3 m from all plot boundaries.","evidenceIds":["e5","e7","e14","e15"]},{"text":"Buildings: function industry and business related to the existing activity, not an operator's dwelling; a special plan of aanleg or spatial implementation plan exists for the place; within 30 m of a mainly permitted or deemed-permitted building; at least 30 m from residential and spatially vulnerable areas (other than park areas) and 5 m from all plot boundaries; ground area (grondoppervlakte) at most 100 % of the already permitted ground area of the buildings; fire compartmentation rules stay applicable when attached, otherwise at least 5 m from other buildings; emergency access not reduced.","evidenceIds":["e8","e9","e11","e16","e17","e18","e19"]},{"text":"All: in an industrial area in the broad sense, not in front of the building line, not in a zone of the ecological infrastructure network designated in a management plan or species protection programme, without deforestation, not contrary to planning rules, rainwater not drained off the property (art. 4.4).","evidenceIds":["e12","e13","e20"]}],"quantities":[{"text":"Outside port areas: constructions at most 10 m high and 200 m² per project zone; pavements a ground area of at most 100 % of the already permitted ground area of the paving and 200 m² per project zone; buildings one storey and at most 10 m, at most 100 m² per project zone, fire load below 350 MJ/m².","evidenceIds":["e3","e4","e6","e7","e10","e11"]}],"limitations":["Archived Justel consolidation of the Flemish Government decree of 16 July 2010 on urban-development acts for which no environmental permit is needed (vrijstellingsbesluit, SHA-256 6a35a78a…); its header states text updates up to 26 November 2026. The passages carry no version dates and the extraction replaces the degree sign and accented letters with a replacement character. Whether the quoted text is the one in force on 9 December 2026 was not verified.","Port-area values (delineated sea-port areas: 50 m radius, 20 m height, 300 or 500 m²) were read but are not detailed. 'Project zone' is defined in art. 1.1 (p-5e852954790032a399c3d2f7, outside this batch, read as context).","Whether a contractor's yard activities are classified installations needing an environmental permit for operation is a separate question not researched.","The general limits of arts. 1.2 to 1.6 apply to every exemption in this decree (other legislation such as heritage and archaeology, conflicting permit conditions, plans and recent subdivision permits, acts needing an EIA, appropriate assessment or mobility study, watercourse strips); see the companion proposition on those articles.","For Flie: whether a job is permit-free depends on facts Flie cannot verify (zoning, whether the building is mainly permitted or deemed permitted, heritage status, distances, plans). Flie may at most record the company's own assessment for a site as unvalidated office data; it must not decide that no permit is needed.","LR5 improvement 2026-12-23: arts. 4.1, 4.2 and 4.3, each read with art. 4.4, are also stated in the ACTIVE atomic records lk-c17b50d2-b4b1-440b-9288-16437ee1fc81 (art. 4.1), lk-4c39e6ff-56bd-426d-91a1-82819e4a0ff6 (art. 4.2) and lk-31630df3-35b1-4391-8b50-b49eca2651cb (art. 4.3), which also give the delimited seaport values; use those records. Corrected against the archived text: the 100 % limits of arts. 4.2, 4°, and 4.3, 5°, concern ground area (grondoppervlakte), not floor area, and the 30 m and 10 m setbacks of arts. 4.1, 6°, a), and 4.2, 5°, a), apply to residential areas and to spatially vulnerable areas other than park areas.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-409a84c2-8771-48a0-abe4-1012f1839c5d

- inputSha256: `fe9e434e4788df0c0da50d6b3a2de31155617b81324121545d94e6340bd17ae8`
- dependencyDigests: `{"lk-03196a07-9781-4d3d-aa8d-6c8b854a20e4": "21819d9528987ca27617e027b14c199afd8d80c253bdc17943b72f13779d03db", "lk-f3d8d795-30e2-4864-9cbd-37810a49e1e6": "507826e14ba04a448fcf0fe135754eeffc674d80d5fb6e52047f63fbabb83415"}`
- passages: flemish-permit-government-decree-2015/p-69895b3f44ba44374f4103b1 (cited), flemish-permit-government-decree-2015/p-f3c4c9293170448c0da47777 (cited), flemish-permit-government-decree-2015/p-64ee1fc6d2c7fc15b63a0f65 (cited), flemish-permit-government-decree-2015/p-b447d78815d982366734fd74 (context), flemish-permit-government-decree-2015/p-2a39630564231c3c48a68b3d (context), flemish-permit-decree-2014/p-ce3621ff4b2c0a36eec7c686 (context), flemish-permit-decree-2014/p-20818f5d529b7a4d6e4fe6bc (cited), flemish-permit-decree-2014/p-d404a2c2e05d2279ac855364 (cited), flemish-permit-decree-2014/p-2c38e20ce50ebd8c9651c9ae (context), flemish-permit-government-decree-2015/p-8671cdd393691dcf5bedd2f9 (context), flemish-permit-government-decree-2015/p-b2b305f72801aa9e877a501e (cited), flemish-permit-government-decree-2015/p-953d71056089535ed79a5b0e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-409a84c2-8771-48a0-abe4-1012f1839c5d","kind":"threshold","title":"Flemish Environmental Permit Government Decree 2015, art. 13, first paragraph, 1°, read with art. 11, 2° (versions from 23 October 2020): for a project that exclusively concerns permit-requiring urban-planning works, parcelling or the adjustment of a parcelling permit, the simplified permit procedure applies to urban-planning works that either conform to a municipal or provincial spatial implementation plan, special zoning plan (BPA) or unexpired parcelling permit, or do not involve erecting buildings or constructions above 20 m, converting lower ones so that they exceed 20 m or raising those above 20 m by more than 5 m, infrastructure works longer than 500 m, function changes over 500 m² gross ground area (bruto grondoppervlakte), deviations from parcelling rules or listed VCRO derogations, and, only outside industrial areas in the broad sense, buildings over 500 m² gross ground area or 3000 m³ gross volume, or deforestation, significant relief changes, land use or recreational grounds over more than 1000 m²; it does not apply where the application must include an environmental impact report, a safety report or an appropriate assessment, or where a municipal council decision on a municipal road is required (art. 17, §§ 3 and 4, of the decree of 25 April 2014)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-permit-government-decree-2015","passageId":"p-f3c4c9293170448c0da47777","versionId":"1406271","versionStart":"2020-10-23","quote":"1° aanvragen voor projecten die stedenbouwkundige handelingen omvatten, de vergunningsaanvragen voor projecten of voor veranderingen daaraan, waarbij de aangevraagde stedenbouwkundige handelingen voldoen aan een van de volgende voorwaarden :"},{"id":"e2","sourceId":"flemish-permit-government-decree-2015","passageId":"p-f3c4c9293170448c0da47777","versionId":"1406271","versionStart":"2020-10-23","quote":"a) de handelingen worden uitgevoerd in een gebied waarvoor een gemeentelijk of provinciaal ruimtelijk uitvoeringsplan, een bijzonder plan van aanleg of een niet-vervallen verkaveling bestaat, en het aangevraagde is in overeenstemming met de bepalingen van het gemeentelijk of provinciaal ruimtelijk uitvoeringsplan, het bijzonder plan van aanleg of de niet-vervallen verkaveling;"},{"id":"e3","sourceId":"flemish-permit-government-decree-2015","passageId":"p-f3c4c9293170448c0da47777","versionId":"1406271","versionStart":"2020-10-23","quote":"1) i) het oprichten van gebouwen of constructies met een hoogte van meer dan twintig meter;\nii) het verbouwen van lagere gebouwen of constructies waardoor die een hoogte van meer dan twintig meter bereiken;\niii) het verhogen van gebouwen of constructies die hoger zijn dan twintig meter met meer dan vijf meter;\n2) het oprichten of wijzigen van infrastructuurwerken met een lengte van meer dan 500 meter;"},{"id":"e4","sourceId":"flemish-permit-government-decree-2015","passageId":"p-f3c4c9293170448c0da47777","versionId":"1406271","versionStart":"2020-10-23","quote":"i) het oprichten van gebouwen of constructies met een bruto grondoppervlakte van meer dan 500 vierkante meter;"},{"id":"e5","sourceId":"flemish-permit-government-decree-2015","passageId":"p-f3c4c9293170448c0da47777","versionId":"1406271","versionStart":"2020-10-23","quote":"i) het oprichten van gebouwen of constructies met een brutovolume van meer dan 3000 kubieke meter;"},{"id":"e6","sourceId":"flemish-permit-government-decree-2015","passageId":"p-f3c4c9293170448c0da47777","versionId":"1406271","versionStart":"2020-10-23","quote":"5) uitgevoerd buiten een industriegebied in de ruime zin en telkens met een grondoppervlakte van meer dan 1000 vierkante meter :\ni) het ontbossen;\nii) het aanmerkelijk wijzigen van het reliëf van de bodem;\niii) het gewoonlijk gebruiken, aanleggen of inrichten van een grond;"},{"id":"e7","sourceId":"flemish-permit-government-decree-2015","passageId":"p-64ee1fc6d2c7fc15b63a0f65","versionId":"1406271","versionStart":"2020-10-23","quote":"6) het geheel of gedeeltelijk wijzigen van de hoofdfunctie van een bebouwd onroerend goed met het oog op een nieuwe functie, met een bruto grondoppervlakte van meer dan 500 vierkante meter;\n7) aanvragen die afwijken van verkavelingsvoorschriften;"},{"id":"e8","sourceId":"flemish-permit-government-decree-2015","passageId":"p-64ee1fc6d2c7fc15b63a0f65","versionId":"1406271","versionStart":"2020-10-23","quote":"9) aanvragen waarvoor de toepassing is vereist van artikel 4.4.1, 4.4.3, 4.4.6, 4.4.7, 4.4.9/1, 4.4.16 tot en met 4.4.23 en 4.4.26, § 2, van de VCRO;"},{"id":"e9","sourceId":"flemish-permit-government-decree-2015","passageId":"p-64ee1fc6d2c7fc15b63a0f65","versionId":"1406271","versionStart":"2020-10-23","quote":"In het eerste lid wordt verstaan onder industriegebied in de ruime zin : elk gebied dat hoofdzakelijk bestemd is voor industrie en bedrijvigheid, zoals gebied voor vervuilende industrie, gebied voor milieubelastende industrie, gebied voor ambachtelijke bedrijven en kleine en middelgrote ondernemingen, regionaal bedrijventerrein of lokaal bedrijventerrein."},{"id":"e10","sourceId":"flemish-permit-government-decree-2015","passageId":"p-64ee1fc6d2c7fc15b63a0f65","versionId":"1406271","versionStart":"2020-10-23","quote":"iv) het aanleggen of wijzigen van recreatieve terreinen;"},{"id":"e11","sourceId":"flemish-permit-government-decree-2015","passageId":"p-f3c4c9293170448c0da47777","versionId":"1406271","versionStart":"2020-10-23","quote":"De vereenvoudigde vergunningsprocedure is van toepassing op :"},{"id":"e12","sourceId":"flemish-permit-government-decree-2015","passageId":"p-f3c4c9293170448c0da47777","versionId":"1406271","versionStart":"2020-10-23","quote":"b) de handelingen hebben geen betrekking op :"},{"id":"e13","sourceId":"flemish-permit-government-decree-2015","passageId":"p-69895b3f44ba44374f4103b1","versionId":"1406270","versionStart":"2020-10-23","quote":"Conform artikel 17, § 2, van het decreet van 25 april 2014 en met behoud van de toepassing van artikel 17, § 3 en § 4, van het decreet van 25 april 2014 is de vereenvoudigde vergunningsprocedure van toepassing op een vergunningsaanvraag voor :"},{"id":"e14","sourceId":"flemish-permit-government-decree-2015","passageId":"p-69895b3f44ba44374f4103b1","versionId":"1406270","versionStart":"2020-10-23","quote":"2° in geval van een project dat uitsluitend betrekking heeft op vergunningsplichtige stedenbouwkundige handelingen, het verkavelen van gronden of de bijstelling van een omgevingsvergunning voor het verkavelen van gronden : de projecten, vermeld in artikel 13 van dit besluit, of veranderingen daaraan;"},{"id":"e15","sourceId":"flemish-permit-government-decree-2015","passageId":"p-69895b3f44ba44374f4103b1","versionId":"1406270","versionStart":"2020-10-23","quote":"5° in geval van een project dat betrekking heeft op minstens twee van de vergunningsplichten, vermeld in artikel 5, 1°, van het decreet van 25 april 2014 : de projecten, vermeld in artikel 14 van dit besluit, of veranderingen eraan."},{"id":"e16","sourceId":"flemish-permit-decree-2014","passageId":"p-20818f5d529b7a4d6e4fe6bc","versionId":"1382418","versionStart":"2019-09-01","versionEnd":"2999-12-31","quote":"§ 3. De vereenvoudigde vergunningsprocedure is niet van toepassing voor projecten waarvoor de vergunningsaanvraag minstens een van de volgende bijlagen moet omvatten:\n1° een milieueffectrapport;\n2° een veiligheidsrapport;\n3° een passende beoordeling als vermeld in artikel 36ter, § 3, van het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu."},{"id":"e17","sourceId":"flemish-permit-decree-2014","passageId":"p-d404a2c2e05d2279ac855364","versionId":"1382418","versionStart":"2019-09-01","versionEnd":"2999-12-31","quote":"§ 4. De vereenvoudigde vergunningsprocedure is niet van toepassing voor projecten waarvoor met toepassing van artikel 31 een beslissing van de gemeenteraad vereist is over de aanleg, wijziging, verplaatsing of opheffing van een gemeenteweg."},{"id":"e18","sourceId":"flemish-permit-government-decree-2015","passageId":"p-b2b305f72801aa9e877a501e","versionId":"1336762","versionStart":"2018-08-01","quote":"Voor vergunningsaanvragen voor projecten of voor veranderingen aan projecten die minstens twee van de vergunningsplichten, vermeld in artikel 5, 1°, van het decreet van 25 april 2014, omvatten, is de vereenvoudigde vergunningsprocedure van toepassing als voldaan is aan al de volgende voorwaarden :"},{"id":"e19","sourceId":"flemish-permit-government-decree-2015","passageId":"p-b2b305f72801aa9e877a501e","versionId":"1336762","versionStart":"2018-08-01","quote":"2° de stedenbouwkundige handelingen vallen onder de toepassing van artikel 13."}],"actor":{"text":"Applicant for an environmental permit for urban-planning works (stedenbouwkundige handelingen) and the competent authority.","evidenceIds":["e1"]},"action":{"text":"The application follows the simplified permit procedure when the requested works meet one of the two alternative conditions a) or b), unless art. 17, § 3 or § 4, of the decree of 25 April 2014 excludes it.","evidenceIds":["e11","e1","e13","e16","e17"]},"conditions":[{"text":"Through art. 11, 2°, the art. 13 cases apply to a project that exclusively concerns permit-requiring urban-planning works, the parcelling of land or the adjustment of a parcelling permit; a project concerning at least two of the permit duties of art. 5, 1°, of the decree of 25 April 2014 falls under art. 11, 5°, and art. 14 instead; art. 14 (version from 1 August 2018) applies the simplified procedure to such a project only if all its conditions are met, among them that the urban-planning works fall under art. 13.","evidenceIds":["e13","e14","e15","e18","e19"]},{"text":"Condition a): the works are in an area covered by a municipal or provincial spatial implementation plan, a special zoning plan (BPA) or an unexpired parcelling permit and conform to it.","evidenceIds":["e2"]},{"text":"Condition b): the works do not involve any of the listed larger categories (height, length, area, volume, land use, function change, deviations from parcelling rules, listed VCRO derogations).","evidenceIds":["e12","e3","e4","e5","e6","e10","e7","e8"]},{"text":"The area, volume and land-use limits in b) 3) to 5) apply only outside an industrial area in the broad sense, which covers areas mainly intended for industry and business, including areas for crafts and SMEs and regional or local business parks.","evidenceIds":["e4","e5","e6","e9"]}],"exceptions":[{"text":"Art. 11 applies the simplified procedure 'met behoud van de toepassing van artikel 17, § 3 en § 4' of the decree of 25 April 2014: it does not apply to projects whose application must include at least one of an environmental impact report, a safety report or an appropriate assessment under art. 36ter, § 3, of the decree of 21 October 1997 (§ 3), nor to projects for which a decision of the municipal council on the construction, change, relocation or abolition of a municipal road is required under art. 31 (§ 4).","evidenceIds":["e13","e16","e17"]}],"quantities":[{"text":"Height: erecting buildings or constructions above 20 m, converting lower ones so they exceed 20 m, or raising those above 20 m by more than 5 m; infrastructure works longer than 500 m.","evidenceIds":["e3"]},{"text":"Outside industrial areas: erecting buildings or constructions over 500 m² gross ground area (bruto grondoppervlakte) or over 3000 m³ gross volume; converting smaller ones so that they reach that area or exceed that volume; extending them by more than 500 m² or by more than 3000 m³.","evidenceIds":["e4","e5"]},{"text":"Only outside industrial areas, each over more than 1000 m²: deforestation, significant relief changes, habitual use or laying out of land, and creating or changing recreational grounds. Wherever the works are: function changes of a built property over 500 m² gross ground area (bruto grondoppervlakte).","evidenceIds":["e6","e10","e7"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Flemish Government decree of 27 November 2015 implementing the Environmental Permit Decree of 25 April 2014 (SHA-256 e59bf004…); art. 13 is shown in a single version (1406271), from 23 October 2020 with no end date, and the copy lists no future article version. Any amendment after the copy was taken was not verified.","The 'simplified procedure' reading for urban-planning works rests on art. 11, 2°, which refers to this article; art. 13, 1°, b), 1) ii), 3) ii)-iii) and 4) ii)-iii) are only summarised. VCRO articles referred to in point 9) and the parcelling, plan and zoning status of any site were not checked. Points 2° (parcelling) and 3° (military installations) are not covered.","The archive lists a future version of art. 17 of the decree of 25 April 2014 without a fixed start date (shown as 3000-01-01), whose text concerns the competent authorities rather than the simplified procedure; when and in what form that renumbered text enters into force is unknown, and it was not applied here.","LR5 improvement 2026-12-23: added the scope of art. 11, 2° (only projects exclusively concerning urban-planning works, parcelling or parcelling adjustments; mixed projects under art. 11, 5°, and art. 14) and the exclusions of art. 17, §§ 3 and 4, of the decree of 25 April 2014, quoted from the archived version of 1 September 2019, after the INITIAL_REVIEW findings of claude-w25-rev-a, claude-w25-rev-b and chatgpt-20261220-1724-lr7c-f93b; 'bruto grondoppervlakte' is now rendered as gross ground area with the Dutch term, and the conversion and extension limbs of points 3) and 4) are stated separately.","LR5 improvement 2026-12-23: the title's height limb now also names converting lower buildings or constructions so that they exceed 20 m (art. 13, 1°, b), 1) ii)); art. 14 (version from 1 August 2018) is now quoted for mixed projects; the currency limitation states what the archived copy shows; after the FINAL_REVIEW findings of claude-w25-rev-a and claude-w25-rev-b.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"DEPENDS_ON","target":"lk-03196a07-9781-4d3d-aa8d-6c8b854a20e4","evidenceIds":["e13","e16","e17"],"note":"Art. 11 applies the simplified procedure subject to art. 17, §§ 3 and 4, of the decree of 25 April 2014, recorded in the target."},{"type":"DEPENDS_ON","target":"lk-f3d8d795-30e2-4864-9cbd-37810a49e1e6","evidenceIds":["e13","e14"],"note":"Art. 11, 2°, recorded in the target, makes the art. 13 projects subject to the simplified procedure only for projects exclusively concerning urban-planning works, parcelling or parcelling adjustments."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2020-10-23","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12","e13","e14","e15"],"note":"Start of the archived Codex Vlaanderen version of Art. 13, Art. 11, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-5a2ee198-8081-4ea2-93ae-644f897e872d

- inputSha256: `3bb0d15f68ff31becef75f685e2ae6b9c46e13a8b97cc4bae6d3c4cf3f9040b9`
- dependencyDigests: `{}`
- passages: flemish-permit-government-decree-2015/p-bd9ae08de058341ce75ba672 (cited), flemish-permit-government-decree-2015/p-b29784a2079ea17dd06c4703 (cited), flemish-permit-government-decree-2015/p-a54633c5e41619ccf46c035d (context), flemish-permit-government-decree-2015/p-dc6660a88973b1c7f5d8e525 (context), flemish-permit-government-decree-2015/p-62c3ff1f37a2288a7c3088a0 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-5a2ee198-8081-4ea2-93ae-644f897e872d","kind":"deadline","title":"Flemish Environmental Permit Government Decree 2015, art. 162/3, second paragraph, read with arts. 162/1 and 162/2 (versions from 1 June 2017): if, on one or more days in the fourteen days before a mandatory digital application, request or notification is filed, a general technical failure occurred (a failure, established by the department, of the omgevingsloket or the exchange platform making it unavailable or insufficiently available for more than four hours of the day), and the filing date is relevant for determining the applicable rules, the filing is deemed made, for those rules, on the filing day minus the number of failure days; the department keeps and publishes a list of failure days","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-permit-government-decree-2015","passageId":"p-b29784a2079ea17dd06c4703","versionId":"1317613","versionStart":"2017-06-01","quote":"Als in de veertien dagen voor het indienen van een verplicht digitaal in te dienen aanvraag, verzoek of melding zich gedurende een of meer al dan niet opeenvolgende dagen een algemene technische storing heeft voorgedaan en de indieningsdatum relevant is voor de bepaling van de toepasselijke regelgeving, wordt de aanvraag, het verzoek of de melding voor die regelgeving geacht te zijn ingediend op de dag die berekend is door van de dag van indiening het aantal dagen van de algemene technische storing af te trekken."},{"id":"e2","sourceId":"flemish-permit-government-decree-2015","passageId":"p-62c3ff1f37a2288a7c3088a0","versionId":"1317611","versionStart":"2017-06-01","quote":"In dit hoofdstuk wordt verstaan onder algemene technische storing: een door het departement vastgestelde storing van het omgevingsloket, vermeld in artikel 147, derde lid, of het uitwisselingsplatform, vermeld in artikel 147, eerste lid, waardoor dat loket of dat uitwisselingsplatform niet of onvoldoende beschikbaar is gedurende meer dan vier uur van de dag."},{"id":"e3","sourceId":"flemish-permit-government-decree-2015","passageId":"p-62c3ff1f37a2288a7c3088a0","versionId":"1317611","versionStart":"2017-06-01","quote":"De dag of de dagen van de algemene technische storing wordt of worden geacht aan te vangen om middernacht voorafgaand aan het begin van de algemene technische storing en wordt of worden geacht te eindigen om middernacht na het einde van de algemene technische storing."},{"id":"e4","sourceId":"flemish-permit-government-decree-2015","passageId":"p-bd9ae08de058341ce75ba672","versionId":"1317612","versionStart":"2017-06-01","quote":"Het departement houdt een lijst bij van de dagen waarop zich een algemene technische storing voordoet."},{"id":"e5","sourceId":"flemish-permit-government-decree-2015","passageId":"p-bd9ae08de058341ce75ba672","versionId":"1317612","versionStart":"2017-06-01","quote":"Het departement publiceert onmiddellijk en uiterlijk de eerste werkdag nadat de storing zich voordoet de geactualiseerde lijst op zijn website en stelt de lijst ter beschikking op eenvoudig verzoek."}],"actor":{"text":"A person filing an application, request or notification that must be filed digitally under the environmental permit rules.","evidenceIds":["e1"]},"action":{"text":"The filing is deemed made on the filing day minus the number of days of general technical failure in the preceding fourteen days, but only for determining the applicable rules.","evidenceIds":["e1"]},"conditions":[{"text":"One or more days, consecutive or not, of general technical failure occurred in the fourteen days before the filing, the filing had to be made digitally, and the filing date is relevant for determining the applicable rules.","evidenceIds":["e1"]},{"text":"General technical failure (art. 162/1, first paragraph, which defines the term for chapter 4 on technical failures): a failure, established by the department, of the omgevingsloket (art. 147, third paragraph) or of the exchange platform (art. 147, first paragraph) that makes that portal or platform unavailable or insufficiently available for more than four hours of the day. A failure of other systems, or one the department has not established, does not meet this definition.","evidenceIds":["e2"]},{"text":"Failure days are deemed to begin at midnight before the start of the failure and to end at midnight after its end (art. 162/1, second paragraph).","evidenceIds":["e3"]},{"text":"Art. 162/2: the department keeps a list of the days on which a general technical failure occurs, publishes the updated list on its website immediately and at the latest on the first working day after the failure, and makes the list available on simple request.","evidenceIds":["e4","e5"]}],"quantities":[{"text":"Look-back of fourteen days before filing; a failure counts only if the portal or platform is unavailable or insufficiently available for more than four hours of the day.","evidenceIds":["e1","e2"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Flemish Government decree of 27 November 2015 implementing the Environmental Permit Decree of 25 April 2014 (SHA-256 e59bf004…); arts. 162/1 to 162/4 (chapter 4, rules for technical failures) are shown in their versions from 1 June 2017. Later amendments were not verified.","Art. 162/3 does not say whether a day missing from the art. 162/2 list can still count as a failure day. The text deems the filing made earlier only 'voor die regelgeving' (for determining the applicable rules). Art. 162/4 (passage p-a54633c5…) separately suspends advice and decision periods and the public-inquiry period on failure days during the handling of an application, request, notification or appeal and keeps the period for lodging appeals running; it is not stated here. The reduction of the twelve- and thirty-six-month periods (art. 162/3, first paragraph) is in lk-5ed6752f-4bf0-4b34-8b82-9120832922f3. Art. 162/5 (failures of at least fourteen days) is not covered.","LR5 improvement 2026-12-25: split from lk-aa9d66ab-4b3b-401e-9a72-f9e53e965275 by paragraph, because art. 162/3, first and second paragraphs, have separate triggers and effects; this successor holds the second paragraph and adds the art. 162/1 definition and the art. 162/2 list.","Research proposition checked against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-aa9d66ab-4b3b-401e-9a72-f9e53e965275","evidenceIds":["e1"],"note":"Atomic successor: art. 162/3, second paragraph (deemed earlier filing date for determining the applicable rules)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-01","evidenceIds":["e1","e2","e3","e4","e5"],"note":"Start of the archived versions of arts. 162/1, 162/2 and 162/3 of the Flemish government decree of 27 November 2015. Which filings must be digital is set elsewhere (art. 14/1 of the decree of 25 April 2014; art. 153/1 of the government decree) and has changed since."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-5af706ec-9856-4523-a1bf-4cf1ef270479

- inputSha256: `0d0128161263c192e0dbf5983341717d097163d53d93775d25548f0bd918f439`
- dependencyDigests: `{"lk-97f0e961-a06a-4460-ac0a-540746bf9270": "38d2ead6af5a7211c48996b2dba0699c8a21b10f3c3720ec2815948bc41320c3"}`
- passages: flemish-permit-government-decree-2015/p-ea88ce358a89afbddf8f88a2 (context), flemish-permit-government-decree-2015/p-b033d1d21b53676655cc739a (cited), flemish-permit-government-decree-2015/p-e66cd6e0167741ef6015116b (context), flemish-permit-decree-2014/p-319ec940cf677ae41494fea4 (context), flemish-permit-decree-2014/p-0ac10a81ee6d0f7df915f403 (cited), flemish-permit-decree-2014/p-75a23442e2d54ae00cf79261 (context), flemish-permit-government-decree-2015/p-9e1a160f714581b77db80b9a (context), flemish-permit-government-decree-2015/p-229b4b0566810472f3d7fdc1 (cited), flemish-permit-government-decree-2015/p-d69ec717258dcd9637287594 (context), flemish-permit-government-decree-2015/p-825fd0b2601c75e4fd8f2f5d (context), flemish-permit-government-decree-2015/p-b6677041dea1428e79672609 (cited), flemish-permit-government-decree-2015/p-dc6660a88973b1c7f5d8e525 (context), flemish-permit-government-decree-2015/p-6c6a36b30db567d42a2e1770 (context), flemish-permit-government-decree-2015/p-2931f830d6ad47f466890cc0 (cited), flemish-permit-government-decree-2015/p-210790d469a8215ad33e1a72 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5af706ec-9856-4523-a1bf-4cf1ef270479","kind":"obligation","title":"Flemish Environmental Permit Government Decree 2015, art. 153/1 (version from 3 November 2020): applying art. 14/1, fifth paragraph, and by way of derogation from art. 14/1, second paragraph, of the decree of 25 April 2014, notifications (meldingen) are filed digitally; art. 14/1, third paragraph, of that decree lets dossiers that may be filed in French under the language legislation be filed on paper or digitally, and notification form OV-07 states that exception for notifications","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-permit-government-decree-2015","passageId":"p-b033d1d21b53676655cc739a","versionId":"1406315","versionStart":"2020-11-03","quote":"Met toepassing van artikel 14/1, vijfde lid, en in afwijking van artikel 14/1, tweede lid, van het decreet van 25 april 2014, worden meldingen digitaal ingediend."},{"id":"e2","sourceId":"flemish-permit-decree-2014","passageId":"p-0ac10a81ee6d0f7df915f403","versionId":"1479317","versionStart":"2023-08-18","versionEnd":"2999-12-31","quote":"De volgende aanvragen, verzoeken of ambtshalve initiatieven of meldingen worden digitaal ingediend: aanvragen, verzoeken of ambtshalve initiatieven of meldingen met betrekking tot:\n1° Vlaamse projecten;\n2° provinciale projecten;\n3° projecten die niet zijn vrijgesteld van de medewerking van een architect;\n4° de exploitatie van een ingedeelde inrichting of activiteit;\n5° het verkavelen van gronden;\n6° het bijstellen van een omgevingsvergunning voor het verkavelen van gronden, als deze bijstelling een wijziging van de kavelgrenzen inhoudt."},{"id":"e3","sourceId":"flemish-permit-decree-2014","passageId":"p-0ac10a81ee6d0f7df915f403","versionId":"1479317","versionStart":"2023-08-18","versionEnd":"2999-12-31","quote":"In afwijking van het tweede lid mogen deze dossiers analoog of digitaal worden ingediend als deze met toepassing van de geldende taalwetgeving in het Frans mogen worden ingediend."},{"id":"e4","sourceId":"flemish-permit-decree-2014","passageId":"p-0ac10a81ee6d0f7df915f403","versionId":"1479317","versionStart":"2023-08-18","versionEnd":"2999-12-31","quote":"De Vlaamse Regering kan de lijst, opgenomen in het tweede lid, wijzigen."},{"id":"e5","sourceId":"flemish-permit-government-decree-2015","passageId":"p-229b4b0566810472f3d7fdc1","versionId":"1534556","versionStart":"2025-12-01","quote":"De regelgeving bepaalt dat alle meldingen digitaal moeten worden ingediend."},{"id":"e6","sourceId":"flemish-permit-government-decree-2015","passageId":"p-229b4b0566810472f3d7fdc1","versionId":"1534556","versionStart":"2025-12-01","quote":"In afwijking hierop mogen deze meldingen analoog of digitaal worden ingediend als deze met toepassing van de geldende taalwetgeving in het Frans mogen worden ingediend (in faciliteitengemeenten)."},{"id":"e7","sourceId":"flemish-permit-government-decree-2015","passageId":"p-b6677041dea1428e79672609","versionId":"1313490","versionStart":"2017-04-01","quote":"Een aanvraag, verzoek, melding of beroep in het kader van de procedures, vermeld in artikel 147, kan digitaal ingediend worden via het omgevingsloket."},{"id":"e8","sourceId":"flemish-permit-government-decree-2015","passageId":"p-2931f830d6ad47f466890cc0","versionId":"1283763","versionStart":"2017-02-23","quote":"De procedures, vermeld in het eerste lid, betreffen :\n1° ...;\n2° de vergunningsprocedure, in eerste en laatste administratieve aanleg, vermeld in hoofdstuk 2 en 3 van het voormelde decreet;\n3° de meldingsprocedure, vermeld in hoofdstuk 10 van het voormelde decreet;"},{"id":"e9","sourceId":"flemish-permit-government-decree-2015","passageId":"p-2931f830d6ad47f466890cc0","versionId":"1283763","versionStart":"2017-02-23","quote":"7° de meldingsprocedure, vermeld in artikel 97 en 98."},{"id":"e10","sourceId":"flemish-permit-government-decree-2015","passageId":"p-2931f830d6ad47f466890cc0","versionId":"1283763","versionStart":"2017-02-23","quote":"De Vlaamse overheid stelt het omgevingsloket ter beschikking dat toegang geeft tot het uitwisselingsplatform."}],"actor":{"text":"A person filing a notification (melding) under the decree of 25 April 2014.","evidenceIds":["e1"]},"action":{"text":"Files the notification digitally.","evidenceIds":["e1"]},"conditions":[{"text":"Art. 14/1, second paragraph, of the decree of 25 April 2014 lists the applications, requests, initiatives and notifications that are filed digitally; the fifth paragraph lets the Flemish Government change that list, and art. 153/1 uses that power for all notifications.","evidenceIds":["e1","e2","e4"]},{"text":"Art. 154: an application, request, notification or appeal in the procedures listed in art. 147 can be filed digitally through the omgevingsloket; art. 147 lists among them the notification procedure 'vermeld in hoofdstuk 10 van het voormelde decreet' and that of arts. 97 and 98, and the omgevingsloket gives access to the exchange platform.","evidenceIds":["e7","e8","e9","e10"]}],"exceptions":[{"text":"Art. 14/1, third paragraph, of the decree of 25 April 2014: by way of derogation from the second paragraph, these dossiers may be filed on paper or digitally when they may be filed in French under the applicable language legislation. Art. 153/1 derogates only from the second paragraph; notification form OV-07 (annexed to this decree, version from 1 December 2025) states that notifications that may be filed in French (facility municipalities) may be filed on paper or digitally.","evidenceIds":["e3","e5","e6"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Flemish Government decree of 27 November 2015 implementing the Environmental Permit Decree of 25 April 2014 (SHA-256 e59bf004…); art. 153/1 is shown in its version from 3 November 2020. Whether that text is still the version in force on 9 December 2026, and any later amendment, was not verified.","Art. 14/1 of the decree of 25 April 2014 was read in its version from 18 August 2023 (passage p-0ac10a81…). That its third paragraph also covers the notifications that art. 153/1 adds to the second-paragraph list is how form OV-07 reads it; art. 153/1 does not say so itself. The archive also lists a future version of art. 14/1 without a fixed start date (shown as 3000-01-01) under which all applications and notifications regulated in that decree are filed digitally and the French-language derogation does not appear; its commencement is unknown. Which works or installations require a notification was not examined.","LR5 improvement 2026-12-23: added the French-language derogation of art. 14/1, third paragraph, of the decree of 25 April 2014, the list power of its fifth paragraph, arts. 147 and 154 and the future version of art. 14/1, after the INITIAL_REVIEW findings of claude-w25-rev-a, claude-w25-rev-b and chatgpt-20261220-1724-lr7c-f93b. Merged lk-865e9157-4875-415e-835c-46423b671297 (the same rule taken from the text of form OV-07) into this record and carried over its quotations of the form's digital-filing sentence and French-language exception as form text. The form's structured-fields instruction was not carried over: it is a general form instruction, not part of art. 153/1.","LR5 improvement 2026-12-25: the DEPENDS_ON relationship now points to lk-97f0e961-a06a-4460-ac0a-540746bf9270, the active record holding art. 14/1, second, third, fifth and sixth paragraphs, instead of lk-c4bc925b-7c05-44fb-bc5a-5a78f7ea177e, which was split.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"DEPENDS_ON","target":"lk-97f0e961-a06a-4460-ac0a-540746bf9270","evidenceIds":["e1","e2","e3","e4"],"note":"Art. 153/1 applies art. 14/1, fifth paragraph, and derogates from its second paragraph; art. 14/1, second, third and fifth paragraphs (the list, the French-language derogation and the list power), recorded in the target, hold that content."},{"type":"MERGED_FROM","target":"lk-865e9157-4875-415e-835c-46423b671297","evidenceIds":["e5","e6"],"note":"lk-865e9157-4875-415e-835c-46423b671297 stated the same digital-filing rule and the French-language exception from the text of notification form OV-07 (version from 1 December 2025); its two form quotations are carried over as e5 and e6 and the record is merged into this one."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-12-01","evidenceIds":["e1","e2","e3","e5","e6"],"note":"Later than strictly necessary. Latest start among the quoted parts: notification form OV-07, which states the exception for notifications in French, is archived in the version from 1 December 2025. Art. 153/1 itself, digital filing of all notifications, starts on 3 November 2020, and the quoted version of art. 14/1 of the decree of 25 April 2014 on 18 August 2023. In a technical failure of at least fourteen days the ministers can allow or require filing on paper (art. 162/5); the record does not state that."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text. The archive lists a future version of art. 14/1 of the decree of 25 April 2014 without a real start date (shown as 3000-01-01); later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-5ed6752f-4bf0-4b34-8b82-9120832922f3

- inputSha256: `a4511ae330616fa651eb24aa13138160cc5519fad7e936105211404744c0d456`
- dependencyDigests: `{}`
- passages: flemish-permit-government-decree-2015/p-bd9ae08de058341ce75ba672 (cited), flemish-permit-government-decree-2015/p-b29784a2079ea17dd06c4703 (cited), flemish-permit-government-decree-2015/p-a54633c5e41619ccf46c035d (context), flemish-permit-government-decree-2015/p-dc6660a88973b1c7f5d8e525 (context), flemish-permit-government-decree-2015/p-62c3ff1f37a2288a7c3088a0 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-5ed6752f-4bf0-4b34-8b82-9120832922f3","kind":"deadline","title":"Flemish Environmental Permit Government Decree 2015, art. 162/3, first paragraph, read with arts. 162/1 and 162/2 (versions from 1 June 2017): a general technical failure (a failure, established by the department, of the omgevingsloket or the exchange platform making it unavailable or insufficiently available for more than four hours of the day) during the fourteen days before the start of the twelve-month period of art. 70, § 1, second paragraph, or of the thirty-six-month period of art. 390, § 1, first paragraph, 1°, of the decree of 25 April 2014 reduces that period by the number of failure days; the department keeps and publishes a list of failure days","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-permit-government-decree-2015","passageId":"p-b29784a2079ea17dd06c4703","versionId":"1317613","versionStart":"2017-06-01","quote":"In geval van een algemene technische storing tijdens een termijn van veertien dagen voor het begin van de volgende termijnen, worden die termijnen van twaalf respectievelijk zesendertig maanden verminderd met het aantal dagen van de algemene technische storing:\n1° de termijn van twaalf maanden, vermeld in artikel 70, § 1, tweede lid, van het decreet van 25 april 2014;\n2° de termijn van zesendertig maanden, vermeld in artikel 390, § 1, eerste lid, 1°, van het decreet van 25 april 2014."},{"id":"e2","sourceId":"flemish-permit-government-decree-2015","passageId":"p-62c3ff1f37a2288a7c3088a0","versionId":"1317611","versionStart":"2017-06-01","quote":"In dit hoofdstuk wordt verstaan onder algemene technische storing: een door het departement vastgestelde storing van het omgevingsloket, vermeld in artikel 147, derde lid, of het uitwisselingsplatform, vermeld in artikel 147, eerste lid, waardoor dat loket of dat uitwisselingsplatform niet of onvoldoende beschikbaar is gedurende meer dan vier uur van de dag."},{"id":"e3","sourceId":"flemish-permit-government-decree-2015","passageId":"p-62c3ff1f37a2288a7c3088a0","versionId":"1317611","versionStart":"2017-06-01","quote":"De dag of de dagen van de algemene technische storing wordt of worden geacht aan te vangen om middernacht voorafgaand aan het begin van de algemene technische storing en wordt of worden geacht te eindigen om middernacht na het einde van de algemene technische storing."},{"id":"e4","sourceId":"flemish-permit-government-decree-2015","passageId":"p-bd9ae08de058341ce75ba672","versionId":"1317612","versionStart":"2017-06-01","quote":"Het departement houdt een lijst bij van de dagen waarop zich een algemene technische storing voordoet."},{"id":"e5","sourceId":"flemish-permit-government-decree-2015","passageId":"p-bd9ae08de058341ce75ba672","versionId":"1317612","versionStart":"2017-06-01","quote":"Het departement publiceert onmiddellijk en uiterlijk de eerste werkdag nadat de storing zich voordoet de geactualiseerde lijst op zijn website en stelt de lijst ter beschikking op eenvoudig verzoek."}],"actor":{"text":"Anyone to whom the twelve-month period of art. 70, § 1, second paragraph, or the thirty-six-month period of art. 390, § 1, first paragraph, 1°, of the decree of 25 April 2014 applies.","evidenceIds":["e1"]},"action":{"text":"The twelve-month or thirty-six-month period is reduced by the number of days of general technical failure that occurred in the fourteen days before the start of that period.","evidenceIds":["e1"]},"conditions":[{"text":"A general technical failure occurred during the fourteen days before the start of the twelve-month period of art. 70, § 1, second paragraph, or the thirty-six-month period of art. 390, § 1, first paragraph, 1°, of the decree of 25 April 2014.","evidenceIds":["e1"]},{"text":"General technical failure (art. 162/1, first paragraph, which defines the term for chapter 4 on technical failures): a failure, established by the department, of the omgevingsloket (art. 147, third paragraph) or of the exchange platform (art. 147, first paragraph) that makes that portal or platform unavailable or insufficiently available for more than four hours of the day. A failure of other systems, or one the department has not established, does not meet this definition.","evidenceIds":["e2"]},{"text":"Failure days are deemed to begin at midnight before the start of the failure and to end at midnight after its end (art. 162/1, second paragraph).","evidenceIds":["e3"]},{"text":"Art. 162/2: the department keeps a list of the days on which a general technical failure occurs, publishes the updated list on its website immediately and at the latest on the first working day after the failure, and makes the list available on simple request.","evidenceIds":["e4","e5"]}],"quantities":[{"text":"Fourteen days before the start of the period; periods of twelve and thirty-six months; a failure counts only if the portal or platform is unavailable or insufficiently available for more than four hours of the day.","evidenceIds":["e1","e2"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Flemish Government decree of 27 November 2015 implementing the Environmental Permit Decree of 25 April 2014 (SHA-256 e59bf004…); arts. 162/1 to 162/4 (chapter 4, rules for technical failures) are shown in their versions from 1 June 2017. Later amendments were not verified.","Arts. 70 and 390 of the decree of 25 April 2014 were not read; what those periods govern is not stated here. Art. 162/3 does not say whether a day missing from the art. 162/2 list can still count as a failure day. Art. 162/4 (passage p-a54633c5…) separately suspends advice and decision periods and the public-inquiry period on failure days and keeps the period for lodging appeals running; it is not stated here. The deemed earlier filing date (art. 162/3, second paragraph) is in lk-5a2ee198-8081-4ea2-93ae-644f897e872d. Art. 162/5 (failures of at least fourteen days) is not covered.","LR5 improvement 2026-12-25: split from lk-aa9d66ab-4b3b-401e-9a72-f9e53e965275 by paragraph, because art. 162/3, first and second paragraphs, have separate triggers and effects; this successor holds the first paragraph and adds the art. 162/1 definition and the art. 162/2 list.","Research proposition checked against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-aa9d66ab-4b3b-401e-9a72-f9e53e965275","evidenceIds":["e1"],"note":"Atomic successor: art. 162/3, first paragraph (reduction of the twelve- and thirty-six-month periods)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-01","evidenceIds":["e1","e2","e3","e4","e5"],"note":"Start of the archived versions of arts. 162/1, 162/2 and 162/3 of the Flemish government decree of 27 November 2015. The archived arts. 70, § 1 (renewal of a permit of limited duration) and 390, § 1 (conversion of a twenty-year environmental licence) of the decree of 25 April 2014 still contain the twelve-month and thirty-six-month periods; they carry later version dates."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-802f18eb-caa4-450d-919f-5556e628aee2

- inputSha256: `ee3e43040439238f0e5b0962408988134c4a1790bb56a6ca0ca7782717644c7f`
- dependencyDigests: `{}`
- passages: flemish-permit-government-decree-2015/p-a18d6d13d01672b3aead957f (context), flemish-permit-government-decree-2015/p-8e49e2fdd7189641472349cd (cited), flemish-permit-government-decree-2015/p-b6561b7c92b9a03e699f2d70 (cited), flemish-permit-government-decree-2015/p-e256c483881efc18fcf677f8 (cited), flemish-permit-government-decree-2015/p-9fa2d95477bbc858edeb0161 (cited), flemish-permit-government-decree-2015/p-0cc569bcb54a1e445965f012 (context), flemish-permit-decree-2014/p-7b92e0b1fcd183b54212b75d (context), flemish-permit-decree-2014/p-516d783deee75cd5865ea7a7 (cited), flemish-permit-decree-2014/p-16d2c2f27dca92e43d4f91c3 (cited), flemish-permit-decree-2014/p-3f5632c1a861164362d93bde (context)

```json
{"schemaVersion":"1.2.0","id":"lk-802f18eb-caa4-450d-919f-5556e628aee2","kind":"obligation","title":"Flemish Environmental Permit Government Decree 2015, art. 134 (version from 23 February 2017): when the competent authority takes the initiative under art. 92 of the decree of 25 April 2014 to suspend or revoke an environmental permit for the operation of a classified installation or activity, it informs the permit holder or operator by secure delivery and hears them on request; on the same day it asks the advising municipal college (unless the college of mayor and aldermen is itself the competent authority) and the environmental supervisor for advice, given within a sixty-day lapse period with certified copies of the official reports of infringements (art. 29 of the decree of 25 April 2014 applies mutatis mutandis); it decides within 120 days after sending the notice and informs the holder or operator, the supervisor and the college of mayor and aldermen (unless that college decided) by secure delivery within ten days of the decision","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-permit-government-decree-2015","passageId":"p-8e49e2fdd7189641472349cd","versionId":"1283750","versionStart":"2017-02-23","quote":"§ 1. Als de bevoegde overheid, vermeld in artikel 15 van het decreet van 25 april 2014, conform artikel 92 van het voormelde decreet het initiatief neemt om de omgevingsvergunning te schorsen of op te heffen wat betreft de exploitatie van een ingedeelde inrichting of activiteit, brengt het bevoegde bestuur de vergunninghouder of exploitant daarvan met een beveiligde zending op de hoogte.\nDe vergunninghouder of exploitant wordt gehoord op zijn verzoek."},{"id":"e2","sourceId":"flemish-permit-government-decree-2015","passageId":"p-b6561b7c92b9a03e699f2d70","versionId":"1283750","versionStart":"2017-02-23","quote":"§ 2. Op dezelfde dag als de verzending van de kennisgeving, vermeld in paragraaf 1, vraagt het bevoegde bestuur het advies van het adviserend schepencollege en de toezichthouder die conform titel XVI van het DABM bevoegd is, over het voornemen om de omgevingsvergunning volledig of gedeeltelijk te schorsen of op te heffen wat betreft de exploitatie van een ingedeelde inrichting of activiteit."},{"id":"e3","sourceId":"flemish-permit-government-decree-2015","passageId":"p-b6561b7c92b9a03e699f2d70","versionId":"1283750","versionStart":"2017-02-23","quote":"In afwijking van het eerste lid wordt het adviserend schepencollege niet om advies gevraagd als het betrokken college van burgemeester en schepenen conform artikel 15 van het decreet van 25 april 2014 de bevoegde overheid is."},{"id":"e4","sourceId":"flemish-permit-government-decree-2015","passageId":"p-b6561b7c92b9a03e699f2d70","versionId":"1283750","versionStart":"2017-02-23","quote":"Het adviserend schepencollege en de toezichthouder, vermeld in het eerste lid, verlenen hun advies over het voornemen om de omgevingsvergunning volledig of gedeeltelijk te schorsen of op te heffen binnen een vervaltermijn van zestig dagen, samen met een eensluidend verklaard afschrift van de processen-verbaal van vaststelling van de overtredingen die door hen of in hun opdracht zijn opgesteld."},{"id":"e5","sourceId":"flemish-permit-government-decree-2015","passageId":"p-b6561b7c92b9a03e699f2d70","versionId":"1283750","versionStart":"2017-02-23","quote":"Artikel 29 van het decreet van 25 april 2014 is van overeenkomstige toepassing."},{"id":"e6","sourceId":"flemish-permit-government-decree-2015","passageId":"p-e256c483881efc18fcf677f8","versionId":"1283750","versionStart":"2017-02-23","quote":"§ 3. De bevoegde overheid neemt binnen honderdtwintig dagen na de verzending van de kennisgeving, vermeld in paragraaf 1, een beslissing over de al dan niet volledige of gedeeltelijke opheffing of schorsing van de omgevingsvergunning."},{"id":"e7","sourceId":"flemish-permit-government-decree-2015","passageId":"p-9fa2d95477bbc858edeb0161","versionId":"1283750","versionStart":"2017-02-23","quote":"§ 4. Het bevoegde bestuur brengt met een beveiligde zending uiterlijk tien dagen na de datum waarop de beslissing is genomen, de volgende personen en instanties op de hoogte van de beslissing :\n1° de vergunninghouder of exploitant;\n2° de toezichthouder, vermeld in paragraaf 2, eerste lid;\n3° het betrokken college van burgemeester en schepenen, tenzij het zelf de beslissing heeft genomen."},{"id":"e8","sourceId":"flemish-permit-decree-2014","passageId":"p-516d783deee75cd5865ea7a7","versionId":"1318937","versionStart":"2017-06-01","quote":"§ 1. Dit decreet treedt in werking op 23 februari 2017, met uitzondering van:"},{"id":"e9","sourceId":"flemish-permit-decree-2014","passageId":"p-16d2c2f27dca92e43d4f91c3","versionId":"1318937","versionStart":"2017-06-01","quote":"De bepalingen van het eerste en tweede lid gelden ook voor de procedures tot bijstelling of afwijking van de milieuvoorwaarden, schorsing of opheffing van de vergunning en inzake genetisch gemodificeerde of pathogene organismen."}],"actor":{"text":"The competent authority (art. 15 of the decree of 25 April 2014) that takes the initiative to suspend or revoke an environmental permit for the operation of a classified installation or activity, acting through the competent administration (bevoegde bestuur).","evidenceIds":["e1","e2"]},"action":{"text":"Informs the permit holder or operator of the initiative by secure delivery and hears them on request, asks for advice on the intention, decides on full or partial suspension or revocation, and informs the listed persons and bodies of the decision by secure delivery.","evidenceIds":["e1","e2","e6","e7"]},"conditions":[{"text":"The procedure applies when the competent authority takes the initiative under art. 92 of the decree of 25 April 2014 to suspend or revoke the permit as regards the operation of a classified installation or activity.","evidenceIds":["e1"]},{"text":"The advising municipal college and the environmental supervisor competent under title XVI of the DABM are asked for advice on the intention; they give it together with a certified copy of the official reports of infringements drawn up by them or on their instructions. Art. 29 of the decree of 25 April 2014 applies mutatis mutandis; its content is not restated here.","evidenceIds":["e2","e4","e5"]},{"text":"The decision is notified to the permit holder or operator, to the supervisor named in § 2, first paragraph, and to the college of mayor and aldermen concerned, unless that college took the decision itself.","evidenceIds":["e7"]}],"exceptions":[{"text":"The advising municipal college is not asked for advice when the college of mayor and aldermen concerned is itself the competent authority under art. 15 of the decree of 25 April 2014.","evidenceIds":["e3"]}],"timing":[{"text":"Advice is requested on the day the notice of the initiative (§ 1) is sent and given within a lapse period of sixty days.","evidenceIds":["e2","e4"]},{"text":"The competent authority decides within 120 days after sending the notice of § 1 (§ 3).","evidenceIds":["e6"]},{"text":"The decision is notified by secure delivery at the latest ten days after the date on which it was taken (§ 4).","evidenceIds":["e7"]}],"quantities":[{"text":"Sixty-day lapse period for advice; decision within 120 days; notification within ten days.","evidenceIds":["e4","e6","e7"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Flemish Government decree of 27 November 2015 implementing the Environmental Permit Decree of 25 April 2014 (SHA-256 e59bf004…); arts. 134 and 135 are shown in their version from 23 February 2017. Later amendments were not verified.","Arts. 15, 29 and 92 of the decree of 25 April 2014 were not restated; what follows when the sixty-day or 120-day period passes without advice or decision is not stated in art. 134 and is not inferred here. The holder's or operator's appeal against the decision (art. 135) is in lk-bc8aa3e7-789e-4313-bf72-1db62e1f9437.","LR5 improvement 2026-12-25: split from lk-ebfae28d-403c-4852-811e-d870e1d36c90 by article, because the authority's procedure of art. 134 and the holder's or operator's appeal of art. 135 have different actors, triggers and periods; this successor holds art. 134 and adds the art. 29 cross-reference and the other recipients of § 4.","Research proposition checked against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-ebfae28d-403c-4852-811e-d870e1d36c90","evidenceIds":["e1","e2","e7"],"note":"Atomic successor: art. 134 (authority's suspension or revocation procedure and notification of the decision)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-02-23","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9"],"note":"Start of the archived version of art. 134 of the Flemish government decree of 27 November 2015, the day on which the decree of 25 April 2014 entered into force (its art. 397, § 1). Transitional rule, art. 397, §§ 2 to 4, of the decree of 25 April 2014: where the college of mayor and aldermen was the competent authority and had chosen this in time, procedures started before 1 June 2017, or in some cases up to 31 December 2017, still followed the procedural rules of 22 February 2017, also for suspension and revocation."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text. The archive lists a future version of art. 92 of the decree of 25 April 2014 without text and without a real start date (shown as 3000-01-01); later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-b04fef4f-f70a-4ce9-b617-947f75d47a9f

- inputSha256: `0bb8043a3f21c8b7e9a987842ea73d07764739bae3fb418c7b05d1f89d5aae8d`
- dependencyDigests: `{}`
- passages: flemish-permit-government-decree-2015/p-d4ae9971ef48fb225f0c9888 (context), flemish-permit-government-decree-2015/p-860da2b5703d0d37a7f32299 (cited), flemish-permit-government-decree-2015/p-9e47b445e92103a209ba90d0 (cited), flemish-permit-government-decree-2015/p-7fd52e77b1a47c3c4c993261 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b04fef4f-f70a-4ce9-b617-947f75d47a9f","kind":"obligation","title":"Flemish Environmental Permit Government Decree 2015, art. 62 (version from 1 December 2025): the competent authority makes the decision available by secure delivery within ten days of the decision (or of the expiry of the decision period) to the applicant, any appellant and, on request, the supervising architect for urban-planning works, digitally to listed authorities, and sends it to further bodies, including the operator of the public water distribution network and the sewer manager when the permit concerns demolition of buildings (VCRO art. 4.2.1, 1°, c))","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-permit-government-decree-2015","passageId":"p-860da2b5703d0d37a7f32299","versionId":"1533857","versionStart":"2025-12-01","quote":"Het bevoegde bestuur stelt de beslissing met een beveiligde zending uiterlijk tien dagen na de datum waarop de beslissing is genomen of de beslissingstermijn is verstreken, ter beschikking van de volgende personen of instanties :\n1° de vergunningsaanvrager;\n2° in voorkomend geval, de beroepsindiener;"},{"id":"e2","sourceId":"flemish-permit-government-decree-2015","passageId":"p-860da2b5703d0d37a7f32299","versionId":"1533857","versionStart":"2025-12-01","quote":"4° in voorkomend geval, de toezichthoudende architect als de vergunningsaanvraag betrekking heeft op stedenbouwkundige handelingen en als hij daarom verzoekt."},{"id":"e3","sourceId":"flemish-permit-government-decree-2015","passageId":"p-860da2b5703d0d37a7f32299","versionId":"1533857","versionStart":"2025-12-01","quote":"Het bevoegde bestuur bezorgt de beslissing uiterlijk tien dagen na de datum waarop de beslissing is genomen of de beslissingstermijn is verstreken, aan de volgende instanties :"},{"id":"e4","sourceId":"flemish-permit-government-decree-2015","passageId":"p-9e47b445e92103a209ba90d0","versionId":"1533857","versionStart":"2025-12-01","quote":"4° de exploitant van het openbaar waterdistributienetwerk en de rioolbeheerder als de vergunningsaanvraag betrekking heeft op het afbreken van gebouwen zoals bedoeld in artikel 4.2.1., 1°, c) van de VCRO."},{"id":"e5","sourceId":"flemish-permit-government-decree-2015","passageId":"p-9e47b445e92103a209ba90d0","versionId":"1533857","versionStart":"2025-12-01","quote":"1° de toezichthouder die conform titel XVI van het DABM bevoegd is als de vergunningsaanvraag betrekking heeft op de exploitatie van een ingedeelde inrichting of activiteit;"},{"id":"e6","sourceId":"flemish-permit-government-decree-2015","passageId":"p-860da2b5703d0d37a7f32299","versionId":"1533857","versionStart":"2025-12-01","quote":"Het bevoegde bestuur stelt de beslissing met een digitale zending uiterlijk tien dagen na de datum waarop de beslissing is genomen of de beslissingstermijn is verstreken, ter beschikking van de volgende instanties :\n1° het college van burgemeester en schepenen;"},{"id":"e7","sourceId":"flemish-permit-government-decree-2015","passageId":"p-9e47b445e92103a209ba90d0","versionId":"1533857","versionStart":"2025-12-01","quote":"Onder rioolbeheerder moet worden verstaan de exploitant van een openbaar waterdistributienetwerk wanneer hij de sanering, zoals bedoeld in artikel 2.1.2, 23° van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018, zelf organiseert of de derde entiteit waarop de exploitant van het openbaar waterdistributienetwerk beroep doet om de sanering uit te voeren;"}],"actor":{"text":"The competent authority (bevoegde bestuur) that decided on the permit application.","evidenceIds":["e1","e3"]},"action":{"text":"Makes the decision available by secure delivery to the applicant, any appellant and, on request, the supervising architect; makes it available digitally to listed authorities, the college of mayor and aldermen among them; and sends it to further listed bodies, including the water distribution operator and sewer manager for demolition permits and the environmental supervisor for classified installations.","evidenceIds":["e1","e2","e6","e3","e4","e5"]},"conditions":[{"text":"The supervising architect receives the decision only for urban-planning works and only on request.","evidenceIds":["e2"]},{"text":"The water distribution operator and the sewer manager receive the decision when the application concerns demolition of buildings within VCRO art. 4.2.1, 1°, c). 'Sewer manager' means the operator of a public water distribution network where it organises the sanitation of art. 2.1.2, 23°, of the integrated water policy decree itself, or the third entity on which that operator relies to carry out the sanitation.","evidenceIds":["e4","e7"]}],"timing":[{"text":"At the latest ten days after the date on which the decision was taken or on which the decision period expired.","evidenceIds":["e1","e6","e3"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Flemish Government decree of 27 November 2015 implementing the Environmental Permit Decree of 25 April 2014 (SHA-256 e59bf004…); art. 62 is shown in its version from 1 December 2025. Whether that text is still the version in force on 9 December 2026, and any later amendment, was not verified.","The first part of art. 62 (passage p-860da2b5…) was read as context outside the assigned passages. VCRO art. 4.2.1 was not checked, nor what the water and sewer operators do with the decision; nothing here creates a duty for the contractor.","LR5 improvement 2026-12-25: the recipient list is selective, not complete: of the digital recipients (second paragraph, 2° to 8°) only the college of mayor and aldermen is named, and of the bodies of the third paragraph only 1° and 4° are named; the others (for example OVAM, the VMM divisions, Aquafin and the VLM for listed classification rubrics) are in passages p-860da2b5… and p-9e47b445…. Art. 62 sets only when the decision is made available; the legal effect of the expiry of the decision period is not stated here (the earlier wording 'tacit decision' was removed). Added the definition of sewer manager from the fourth point of the third paragraph. The notification duty is the authority's; nothing here creates a duty for the applicant or a contractor.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-12-01","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"],"note":"Start of the archived version of art. 62 of the Flemish government decree of 27 November 2015. An earlier wording may have applied before this date. A decision here is an express or tacit decision on a permit application (art. 55)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-bc8aa3e7-789e-4313-bf72-1db62e1f9437

- inputSha256: `d3ae2715b037a6ebb4d7d0f157244b2ddde26d97fc42925bc3a5daf137d238aa`
- dependencyDigests: `{"lk-802f18eb-caa4-450d-919f-5556e628aee2": "ee3e43040439238f0e5b0962408988134c4a1790bb56a6ca0ca7782717644c7f"}`
- passages: flemish-permit-government-decree-2015/p-9fa2d95477bbc858edeb0161 (context), flemish-permit-government-decree-2015/p-0cc569bcb54a1e445965f012 (cited), flemish-permit-government-decree-2015/p-4f23ea3a9853dc35f18ea663 (cited), flemish-permit-government-decree-2015/p-b0f919ad534ef7c1f2d75367 (cited), flemish-permit-government-decree-2015/p-f48a748deb9f364fe44d4f57 (context), flemish-permit-government-decree-2015/p-b29784a2079ea17dd06c4703 (context), flemish-permit-government-decree-2015/p-a54633c5e41619ccf46c035d (cited), flemish-permit-government-decree-2015/p-8671cdd393691dcf5bedd2f9 (context), flemish-permit-decree-2014/p-516d783deee75cd5865ea7a7 (context), flemish-permit-decree-2014/p-16d2c2f27dca92e43d4f91c3 (cited), flemish-permit-decree-2014/p-3f5632c1a861164362d93bde (context)

```json
{"schemaVersion":"1.2.0","id":"lk-bc8aa3e7-789e-4313-bf72-1db62e1f9437","kind":"obligation","title":"Flemish Environmental Permit Government Decree 2015, art. 135, §§ 1 and 2 (version from 23 February 2017): unless the Flemish Government itself took the decision to suspend or revoke the environmental permit, the permit holder or operator may appeal against it to the Flemish Government, represented by the Flemish minister for the environment, by secure delivery within a thirty-day lapse period starting on the day after the notification of art. 134, § 4; the appeal suspends the decision, and arts. 110 to 114 apply mutatis mutandis to its handling","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-permit-government-decree-2015","passageId":"p-0cc569bcb54a1e445965f012","versionId":"1283751","versionStart":"2017-02-23","quote":"§ 1. Tenzij de beslissing tot schorsing of opheffing van de omgevingsvergunning door de Vlaamse Regering is genomen, kan de vergunninghouder of exploitant tegen de beslissing beroep instellen bij de Vlaamse Regering.\nHet beroep schorst de beslissing."},{"id":"e2","sourceId":"flemish-permit-government-decree-2015","passageId":"p-4f23ea3a9853dc35f18ea663","versionId":"1283751","versionStart":"2017-02-23","quote":"§ 2. Het beroep, vermeld in paragraaf 1, wordt met een beveiligde zending bij de Vlaamse Regering, vertegenwoordigd door de Vlaamse minister, bevoegd voor het leefmilieu, ingediend binnen een vervaltermijn van dertig dagen, die ingaat op de dag na de dag van kennisgeving, vermeld in artikel 134, § 4."},{"id":"e3","sourceId":"flemish-permit-government-decree-2015","passageId":"p-b0f919ad534ef7c1f2d75367","versionId":"1283751","versionStart":"2017-02-23","quote":"§ 3. Voor de behandeling, de beslissing en de bekendmaking van de beslissing over het beroep zijn de bepalingen van artikel 110 tot en met artikel 114 van overeenkomstige toepassing."},{"id":"e4","sourceId":"flemish-permit-government-decree-2015","passageId":"p-a54633c5e41619ccf46c035d","versionId":"1317614","versionStart":"2017-06-01","quote":"De termijn voor het indienen van beroepen wordt niet opgeschort."},{"id":"e5","sourceId":"flemish-permit-decree-2014","passageId":"p-16d2c2f27dca92e43d4f91c3","versionId":"1318937","versionStart":"2017-06-01","quote":"De bepalingen van het eerste en tweede lid gelden ook voor de procedures tot bijstelling of afwijking van de milieuvoorwaarden, schorsing of opheffing van de vergunning en inzake genetisch gemodificeerde of pathogene organismen."}],"actor":{"text":"The holder or operator of an environmental permit that was suspended or revoked.","evidenceIds":["e1"]},"action":{"text":"May lodge an appeal against the suspension or revocation decision with the Flemish Government by secure delivery; the appeal suspends the decision.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The appeal suspends the suspension or revocation decision.","evidenceIds":["e1"]},{"text":"The handling of the appeal, the decision on it and the publication of that decision follow arts. 110 to 114 of this decree mutatis mutandis (§ 3); those articles are not restated here.","evidenceIds":["e3"]}],"exceptions":[{"text":"No appeal lies to the Flemish Government when the Flemish Government itself took the suspension or revocation decision.","evidenceIds":["e1"]}],"timing":[{"text":"The appeal is lodged by secure delivery with the Flemish Government, represented by the Flemish minister for the environment, within a lapse period of thirty days that starts on the day after the day of the notification of art. 134, § 4 (§ 2).","evidenceIds":["e2"]},{"text":"Art. 162/4 (version from 1 June 2017) states that the period for lodging appeals is not suspended by a general technical failure.","evidenceIds":["e4"]}],"quantities":[{"text":"Thirty-day lapse period.","evidenceIds":["e2"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Flemish Government decree of 27 November 2015 implementing the Environmental Permit Decree of 25 April 2014 (SHA-256 e59bf004…); arts. 134 and 135 are shown in their version from 23 February 2017. Later amendments were not verified. Art. 162/4 is shown in its version from 1 June 2017.","Arts. 110 to 114 were not restated. The authority's procedure and the notification that starts the appeal period (art. 134) are in lk-802f18eb-caa4-450d-919f-5556e628aee2.","LR5 improvement 2026-12-25: split from lk-ebfae28d-403c-4852-811e-d870e1d36c90 by article, because the authority's procedure of art. 134 and the holder's or operator's appeal of art. 135 have different actors, triggers and periods; this successor holds art. 135, §§ 1 and 2, with the § 3 cross-reference and the art. 162/4 rule that appeal periods are not suspended.","Research proposition checked against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-ebfae28d-403c-4852-811e-d870e1d36c90","evidenceIds":["e1","e2"],"note":"Atomic successor: art. 135, §§ 1 and 2 (holder's or operator's appeal to the Flemish Government)."},{"type":"DEPENDS_ON","target":"lk-802f18eb-caa4-450d-919f-5556e628aee2","evidenceIds":["e2"],"note":"The thirty-day appeal period starts on the day after the notification of art. 134, § 4, stated in the target."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-01","evidenceIds":["e1","e2","e3","e4","e5"],"note":"Latest start among the quoted parts: art. 162/4 of the Flemish government decree of 27 November 2015 (a technical failure does not suspend the appeal period) starts on 1 June 2017. The right of appeal in art. 135 is older; its archived version starts on 23 February 2017. Transitional rule, art. 397, §§ 2 to 4, of the decree of 25 April 2014: where the college of mayor and aldermen was the competent authority and had chosen this in time, procedures started before 1 June 2017, or in some cases up to 31 December 2017, still followed the procedural rules of 22 February 2017, also for suspension and revocation."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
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

### flemish-permit-government-decree-2015 p-69895b3f44ba44374f4103b1 (cited by lk-409a84c2-8771-48a0-abe4-1012f1839c5d)

```text
Conform artikel 17, § 2, van het decreet van 25 april 2014 en met behoud van de toepassing van artikel 17, § 3 en § 4, van het decreet van 25 april 2014 is de vereenvoudigde vergunningsprocedure van toepassing op een vergunningsaanvraag voor :
1° in geval van een project dat uitsluitend betrekking heeft op de vergunningsplichtige exploitatie van een ingedeelde inrichting of activiteit :
a) een beperkte verandering van een ingedeelde inrichting of activiteit als vermeld in artikel 12 van dit besluit;
b) een ingedeelde inrichting of activiteit die uitsluitend tijdelijke inrichtingen of activiteiten omvat als vermeld in artikel 5.1.1, 11°, van het DABM, of de veranderingen daaraan;
c) een ingedeelde inrichting of activiteit die vergunningsplichtig is geworden door aanvulling of wijziging van de indelingslijst;
d) een verandering door wijziging of uitbreiding van een vergunningsplichtige ingedeelde inrichting of activiteit waarbij de aangevraagde verandering uitsluitend een indelingsrubriek van de derde klasse omvat;
e) een verandering door uitbreiding van een vergunningsplichtige ingedeelde inrichting of activiteit waarbij de aangevraagde verandering uitsluitend tijdelijke inrichtingen of activiteiten omvat als vermeld in artikel 5.1.1, 11°, van het DABM.
2° in geval van een project dat uitsluitend betrekking heeft op vergunningsplichtige stedenbouwkundige handelingen, het verkavelen van gronden of de bijstelling van een omgevingsvergunning voor het verkavelen van gronden : de projecten, vermeld in artikel 13 van dit besluit, of veranderingen daaraan;
3° in geval van een project dat uitsluitend betrekking heeft op vergunningsplichtige kleinhandelsactiviteiten met een netto handelsoppervlakte van maximaal 20.000 vierkante meter;
4° in geval van een project dat uitsluitend betrekking heeft op vergunningsplichtige wijzigingen van de vegetatie als vermeld in artikel 9bis, § 7, en artikel 13, § 4 en § 5, van het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu;
5° in geval van een project dat betrekking heeft op minstens twee van de vergunningsplichten, vermeld in artikel 5, 1°, van het decreet van 25 april 2014 : de projecten, vermeld in artikel 14 van dit besluit, of veranderingen eraan.
```

### flemish-permit-government-decree-2015 p-f3c4c9293170448c0da47777 (cited by lk-409a84c2-8771-48a0-abe4-1012f1839c5d)

```text
De vereenvoudigde vergunningsprocedure is van toepassing op :
1° aanvragen voor projecten die stedenbouwkundige handelingen omvatten, de vergunningsaanvragen voor projecten of voor veranderingen daaraan, waarbij de aangevraagde stedenbouwkundige handelingen voldoen aan een van de volgende voorwaarden :
a) de handelingen worden uitgevoerd in een gebied waarvoor een gemeentelijk of provinciaal ruimtelijk uitvoeringsplan, een bijzonder plan van aanleg of een niet-vervallen verkaveling bestaat, en het aangevraagde is in overeenstemming met de bepalingen van het gemeentelijk of provinciaal ruimtelijk uitvoeringsplan, het bijzonder plan van aanleg of de niet-vervallen verkaveling;
b) de handelingen hebben geen betrekking op :
1) i) het oprichten van gebouwen of constructies met een hoogte van meer dan twintig meter;
ii) het verbouwen van lagere gebouwen of constructies waardoor die een hoogte van meer dan twintig meter bereiken;
iii) het verhogen van gebouwen of constructies die hoger zijn dan twintig meter met meer dan vijf meter;
2) het oprichten of wijzigen van infrastructuurwerken met een lengte van meer dan 500 meter;
3) uitgevoerd buiten industriegebied in de ruime zin :
i) het oprichten van gebouwen of constructies met een bruto grondoppervlakte van meer dan 500 vierkante meter;
ii) het verbouwen van kleinere gebouwen en constructies waardoor die dezelfde oppervlakte bereiken;
iii) het uitbreiden van gebouwen of constructies met meer dan 500 vierkante meter;
4) uitgevoerd buiten een industriegebied in de ruime zin :
i) het oprichten van gebouwen of constructies met een brutovolume van meer dan 3000 kubieke meter;
ii) het verbouwen van kleinere gebouwen of constructies waardoor die een brutovolume van meer dan 3000 kubieke meter bereiken;
iii) het uitbreiden van gebouwen of constructies met meer dan 3000 kubieke meter;
5) uitgevoerd buiten een industriegebied in de ruime zin en telkens met een grondoppervlakte van meer dan 1000 vierkante meter :
i) het ontbossen;
ii) het aanmerkelijk wijzigen van het reliëf van de bodem;
iii) het gewoonlijk gebruiken, aanleggen of inrichten van een grond;
```

### flemish-permit-government-decree-2015 p-64ee1fc6d2c7fc15b63a0f65 (cited by lk-409a84c2-8771-48a0-abe4-1012f1839c5d)

```text
iv) het aanleggen of wijzigen van recreatieve terreinen;
6) het geheel of gedeeltelijk wijzigen van de hoofdfunctie van een bebouwd onroerend goed met het oog op een nieuwe functie, met een bruto grondoppervlakte van meer dan 500 vierkante meter;
7) aanvragen die afwijken van verkavelingsvoorschriften;
8) ...;
9) aanvragen waarvoor de toepassing is vereist van artikel 4.4.1, 4.4.3, 4.4.6, 4.4.7, 4.4.9/1, 4.4.16 tot en met 4.4.23 en 4.4.26, § 2, van de VCRO;
2° aanvragen voor een omgevingsvergunning voor het verkavelen van gronden of voor de bijstelling van een dergelijke omgevingsvergunning als aan al de volgende voorwaarden is voldaan :
a) de kavels waarop de aanvraag betrekking heeft, liggen in een gebied waarvoor een goedgekeurd provinciaal of gemeentelijk ruimtelijk uitvoeringsplan of een goedgekeurd bijzonder plan van aanleg geldt;
b) de aanvraag is in overeenstemming met het voor de kavels geldende plan, vermeld in punt a);
c) het voor de kavels geldende plan, vermeld in punt a), bevat zowel bestemmingsvoorschriften als voorschriften voor de inplanting, de grootte en het uiterlijk van de constructies;
3° aanvragen van de militaire overheid tot oprichting van militaire installaties en gebouwen in gebieden die op de plannen van aanleg of op de ruimtelijke uitvoeringsplannen aangegeven zijn als militair domein als ze voorkomen op een lijst die gevoegd is bij een protocol, gesloten tussen de minister van Landsverdediging en de Vlaamse minister, bevoegd voor de ruimtelijke ordening, dat in het Belgisch Staatsblad is bekendgemaakt.
In het eerste lid wordt verstaan onder industriegebied in de ruime zin : elk gebied dat hoofdzakelijk bestemd is voor industrie en bedrijvigheid, zoals gebied voor vervuilende industrie, gebied voor milieubelastende industrie, gebied voor ambachtelijke bedrijven en kleine en middelgrote ondernemingen, regionaal bedrijventerrein of lokaal bedrijventerrein.
```

### flemish-permit-government-decree-2015 p-b447d78815d982366734fd74 (context by lk-409a84c2-8771-48a0-abe4-1012f1839c5d)

```text
§ 1. Als de vergunningsaanvraag betrekking heeft op de exploitatie van een ingedeelde inrichting of activiteit van de eerste klasse, brengt de gemeente de eigenaars van de percelen op de hoogte als hun gebouwen of percelen in een straal van 100 meter liggen rond :
1° de perceelsgrenzen van de ingedeelde inrichting of activiteit, als de vergunningsaanvraag betrekking heeft op een perceel met een kadastraal nummer;
2° de uiterste grenzen van de ingedeelde inrichting of activiteit, als de vergunningsaanvraag betrekking heeft op een perceel zonder kadastraal nummer.
Als de vergunningsaanvraag betrekking heeft op de exploitatie van een ingedeelde inrichting of activiteit van de tweede klasse, stelt de gemeente de eigenaars van de aanpalende percelen in kennis van het openbaar onderzoek.
Als de vergunningsaanvraag betrekking heeft op stedenbouwkundige handelingen op een perceel met een kadastraal nummer of het verkavelen van gronden met een kadastraal nummer of kleinhandelsactiviteiten, stelt de gemeente de eigenaars van de aanpalende percelen in kennis tenzij de vergunningsaanvraag betrekking heeft op :
1° lijninfrastructuren en aanhorigheden;
2° de bijstelling van de omgevingsvergunning voor het verkavelen van gronden. In dat geval gebeurt de individuele kennisgeving overeenkomstig artikel 85 of artikel 86 van het decreet van 25 april 2014.
De inkennisstelling, vermeld in het eerste, tweede en derde lid, gebeurt door de tekst, vermeld in artikel 18, voor de aanvang van het openbaar onderzoek te bezorgen op volgende wijze :
1° bij beveiligde zending voor wat betreft de eigenaars van aanpalende percelen;
2° bij gewone of beveiligde zending in de andere gevallen.
In het tweede, derde en vierde lid wordt verstaan onder aanpalend perceel : een perceel met kadastraal nummer dat op minstens één punt grenst aan de plaats waar het voorwerp van de vergunningsaanvraag zal worden uitgevoerd of aan percelen in eigendom van de vergunningsaanvrager, die palen aan die plaats.
Bij een combinatie van kennisgevingen als vermeld in het eerste, tweede of derde lid, geldt de ruimste kennisgeving.
```

### flemish-permit-government-decree-2015 p-2a39630564231c3c48a68b3d (context by lk-409a84c2-8771-48a0-abe4-1012f1839c5d)

```text
De gewestelijke omgevingsambtenaar is in eerste administratieve aanleg bevoegd om een beslissing te nemen over de volgende vergunningsaanvragen :
1° de vergunningsaanvragen, vermeld in artikel 15 van het decreet van 25 april 2014, waarvoor de Vlaamse Regering in eerste administratieve aanleg bevoegd is, als de aanvragen worden behandeld conform de vereenvoudigde vergunningsprocedure;
2° de vergunningsaanvragen, vermeld in artikel 15 van het decreet van 25 april 2014, waarvoor de Vlaamse Regering in eerste administratieve aanleg bevoegd is, als de aanvragen worden behandeld conform de gewone procedure en het advies van de gewestelijke omgevingsvergunningscommissie in de desbetreffende aanleg niet hoeft te worden gevraagd.
De gewestelijke omgevingsambtenaar is bevoegd om een beslissing te nemen over beroepen tegen beslissingen over vergunningsaanvragen, waarvoor de deputatie in eerste administratieve aanleg bevoegd is, als de aanvragen behandeld zijn conform de vereenvoudigde vergunningsprocedure.
In procedures waarvoor de beslissingsbevoegdheid zich op gewestelijk niveau situeert, is de gewestelijke omgevingsambtenaar gemachtigd om:
1° te beslissen over de toepassing van:
a) de administratieve lus, vermeld in artikel 13 van het decreet van 25 april 2014;
b) het toestaan van wijzigingen aan de vergunningsaanvraag, vermeld in artikel 30, 45 en 64 van het decreet van 25 april 2014;
2° het vergunningsbesluit aan te passen conform artikel 79 van het decreet van 25 april 2014.
De regeling, vermeld in het eerste, tweede en derde lid, houdt niet in dat de Vlaamse Regering de mogelijkheid om beslissingen te nemen, verliest.
```

### flemish-permit-decree-2014 p-ce3621ff4b2c0a36eec7c686 (context by lk-409a84c2-8771-48a0-abe4-1012f1839c5d)

```text
§ 2. De vereenvoudigde vergunningsprocedure is van toepassing voor:
1° een beperkte verandering van een vergund project;
2° een project dat uitsluitend tijdelijke inrichtingen of activiteiten omvat als vermeld in artikel 5.1.1, 11°, van het DABM;
3° de exploitatie van een ingedeelde inrichting of activiteit die vergunningsplichtig is geworden door aanvulling of wijziging van de indelingslijst, tenzij de wijziging of aanvulling van de indelingslijst tot gevolg heeft dat een milieueffectrapport of een omgevingsveiligheidsrapport moet worden opgesteld of een passende beoordeling moet worden uitgevoerd;
4° de types van projecten die door de Vlaamse Regering worden aangewezen.
De Vlaamse Regering bepaalt de criteria waaronder de vergunningverlenende overheid vaststelt dat een verandering van een vergund project beperkt is als vermeld in het eerste lid, 1°.
```

### flemish-permit-decree-2014 p-20818f5d529b7a4d6e4fe6bc (cited by lk-409a84c2-8771-48a0-abe4-1012f1839c5d)

```text
§ 3. De vereenvoudigde vergunningsprocedure is niet van toepassing voor projecten waarvoor de vergunningsaanvraag minstens een van de volgende bijlagen moet omvatten:
1° een milieueffectrapport;
2° een veiligheidsrapport;
3° een passende beoordeling als vermeld in artikel 36ter, § 3, van het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu.
```

### flemish-permit-decree-2014 p-d404a2c2e05d2279ac855364 (cited by lk-409a84c2-8771-48a0-abe4-1012f1839c5d)

```text
§ 4. De vereenvoudigde vergunningsprocedure is niet van toepassing voor projecten waarvoor met toepassing van artikel 31 een beslissing van de gemeenteraad vereist is over de aanleg, wijziging, verplaatsing of opheffing van een gemeenteweg.
```

### flemish-permit-decree-2014 p-2c38e20ce50ebd8c9651c9ae (context by lk-409a84c2-8771-48a0-abe4-1012f1839c5d)

```text
§ 1. Als de aanvraag de aanleg, wijziging, verplaatsing of opheffing van een gemeenteweg omvat, roept het college van burgemeester en schepenen, in voorkomend geval op verzoek van de bevoegde overheid, vermeld in artikel 15, de gemeenteraad samen om te beslissen over de aanleg, wijziging, verplaatsing of opheffing van de gemeenteweg.
De gemeenteraad spreekt zich uit over de ligging, de breedte en de uitrusting van de gemeenteweg, en over de eventuele opname in het openbaar domein. Hierbij wordt rekening gehouden met de doelstellingen en principes, vermeld in artikel 3 en 4 van het decreet van 3 mei 2019 houdende de gemeentewegen, en in voorkomend geval met het gemeentelijk beleidskader en afwegingskader, vermeld in artikel 6 van het decreet van 3 mei 2019 houdende de gemeentewegen. De gemeenteraad kan daarbij voorwaarden opleggen en lasten verbinden, die de bevoegde overheid in de eventuele vergunning opneemt.
```

### flemish-permit-government-decree-2015 p-8671cdd393691dcf5bedd2f9 (context by lk-409a84c2-8771-48a0-abe4-1012f1839c5d, lk-bc8aa3e7-789e-4313-bf72-1db62e1f9437)

```text
Als het departement vaststelt of op basis van technische indicaties verwacht dat een algemene technische storing minimaal veertien dagen de digitale indiening of behandeling van aanvragen, verzoeken, meldingen of beroepen in het gedrang brengt of zal brengen, brengt het de Vlaamse minister, bevoegd voor de ruimtelijke ordening, en de Vlaamse minister, bevoegd voor het leefmilieu en het waterbeleid, daarvan op de hoogte.
De Vlaamse minister, bevoegd voor de ruimtelijke ordening, en de Vlaamse minister, bevoegd voor het leefmilieu en het waterbeleid, worden gemachtigd om, na daarvan op de hoogte te zijn gebracht, tijdelijk de analoge indiening of indiening per digitale drager en analoge behandeling toe te laten of te verplichten. De voormelde ministers kunnen daarbij een onderscheid maken tussen de soorten aanvragen, verzoeken of ambtshalve initiatieven of meldingen, vermeld in artikel 14/1, tweede lid, van het decreet van 25 april 2014, de verschillende vergunningsplichten, vermeld in artikel 5 van het voormelde decreet, en het feit of het een aanvraag, een verzoek of een melding betreft. De voormelde ministers bepalen in één of meerdere beslissingen het begin en het einde van de langdurige technische storing.
Het bevoegd bestuur bepaalt in het geval van een tijdelijk toegelaten of verplichte analoge indiening of behandeling het aantal benodigde exemplaren van de aanvraag, het verzoek of de melding.
De beslissingstermijnen van de met toepassing van dit artikel met een analoge zending ingediende aanvragen, verzoeken of meldingen worden met veertien dagen verlengd.".
```

### flemish-permit-government-decree-2015 p-b2b305f72801aa9e877a501e (cited by lk-409a84c2-8771-48a0-abe4-1012f1839c5d)

```text
Voor vergunningsaanvragen voor projecten of voor veranderingen aan projecten die minstens twee van de vergunningsplichten, vermeld in artikel 5, 1°, van het decreet van 25 april 2014, omvatten, is de vereenvoudigde vergunningsprocedure van toepassing als voldaan is aan al de volgende voorwaarden :
1° de vergunningsplichtige exploitatie valt onder de toepassing van artikel 11, 1°, a), b) en d);
2° de stedenbouwkundige handelingen vallen onder de toepassing van artikel 13.
3° de kleinhandelsactiviteiten vallen onder de toepassing van artikel 11, 3° ;
4° de vegetatiewijzigingen vallen onder de toepassing van artikel 11, 4°.
```

### flemish-permit-government-decree-2015 p-953d71056089535ed79a5b0e (context by lk-409a84c2-8771-48a0-abe4-1012f1839c5d)

```text
Als een vergunningsaanvraag of een beroep uitgaat van een instantie die conform artikel 35, 37, 38/1 of 38/3 advies moet uitbrengen, verleent die instantie geen advies.
```

### flemish-permit-government-decree-2015 p-bd9ae08de058341ce75ba672 (cited by lk-5a2ee198-8081-4ea2-93ae-644f897e872d, lk-5ed6752f-4bf0-4b34-8b82-9120832922f3)

```text
Het departement houdt een lijst bij van de dagen waarop zich een algemene technische storing voordoet.
Het departement publiceert onmiddellijk en uiterlijk de eerste werkdag nadat de storing zich voordoet de geactualiseerde lijst op zijn website en stelt de lijst ter beschikking op eenvoudig verzoek.
```

### flemish-permit-government-decree-2015 p-b29784a2079ea17dd06c4703 (cited by lk-5a2ee198-8081-4ea2-93ae-644f897e872d, lk-5ed6752f-4bf0-4b34-8b82-9120832922f3, lk-bc8aa3e7-789e-4313-bf72-1db62e1f9437)

```text
In geval van een algemene technische storing tijdens een termijn van veertien dagen voor het begin van de volgende termijnen, worden die termijnen van twaalf respectievelijk zesendertig maanden verminderd met het aantal dagen van de algemene technische storing:
1° de termijn van twaalf maanden, vermeld in artikel 70, § 1, tweede lid, van het decreet van 25 april 2014;
2° de termijn van zesendertig maanden, vermeld in artikel 390, § 1, eerste lid, 1°, van het decreet van 25 april 2014.
Als in de veertien dagen voor het indienen van een verplicht digitaal in te dienen aanvraag, verzoek of melding zich gedurende een of meer al dan niet opeenvolgende dagen een algemene technische storing heeft voorgedaan en de indieningsdatum relevant is voor de bepaling van de toepasselijke regelgeving, wordt de aanvraag, het verzoek of de melding voor die regelgeving geacht te zijn ingediend op de dag die berekend is door van de dag van indiening het aantal dagen van de algemene technische storing af te trekken.
```

### flemish-permit-government-decree-2015 p-a54633c5e41619ccf46c035d (cited by lk-5a2ee198-8081-4ea2-93ae-644f897e872d, lk-5ed6752f-4bf0-4b34-8b82-9120832922f3, lk-bc8aa3e7-789e-4313-bf72-1db62e1f9437)

```text
Als zich tijdens het behandelen van een aanvraag, een verzoek, een melding of een beroep gedurende een of meer dagen een algemene technische storing heeft voorgedaan, worden alle advies- en beslissingstermijnen, vermeld in het decreet van 25 april 2014 en dit besluit, opgeschort op de dag of de dagen van de algemene technische storing.
De termijn van het openbaar onderzoek wordt ook opgeschort op de dag of de dagen van de algemene technische storing.
De termijn voor het indienen van beroepen wordt niet opgeschort.
```

### flemish-permit-government-decree-2015 p-dc6660a88973b1c7f5d8e525 (context by lk-5a2ee198-8081-4ea2-93ae-644f897e872d, lk-5af706ec-9856-4523-a1bf-4cf1ef270479, lk-5ed6752f-4bf0-4b34-8b82-9120832922f3)

```text
De bevoegde overheid neemt rechtsgeldig een digitale beslissing.
De bevoegde overheid ondertekent een digitale beslissing rechtsgeldig conform de technische richtlijnen die het departement ter beschikking stelt.
```

### flemish-permit-government-decree-2015 p-62c3ff1f37a2288a7c3088a0 (cited by lk-5a2ee198-8081-4ea2-93ae-644f897e872d, lk-5ed6752f-4bf0-4b34-8b82-9120832922f3)

```text
In dit hoofdstuk wordt verstaan onder algemene technische storing: een door het departement vastgestelde storing van het omgevingsloket, vermeld in artikel 147, derde lid, of het uitwisselingsplatform, vermeld in artikel 147, eerste lid, waardoor dat loket of dat uitwisselingsplatform niet of onvoldoende beschikbaar is gedurende meer dan vier uur van de dag.
De dag of de dagen van de algemene technische storing wordt of worden geacht aan te vangen om middernacht voorafgaand aan het begin van de algemene technische storing en wordt of worden geacht te eindigen om middernacht na het einde van de algemene technische storing.
```

### flemish-permit-government-decree-2015 p-ea88ce358a89afbddf8f88a2 (context by lk-5af706ec-9856-4523-a1bf-4cf1ef270479)

```text
De algemeen directeur kan alleen personen als waarnemende gemeentelijke omgevingsambtenaar aanwijzen die houder zijn van een diploma dat toegang geeft tot niveau A of B.
Daarnaast kan de algemeen directeur ook personen die houder zijn van een diploma dat toegang geeft tot niveau C, als waarnemende gemeentelijke omgevingsambtenaar aanwijzen. Deze personen moeten op het ogenblik van hun aanwijzing wel betrokken zijn bij de uitvoering van de gemeentelijke taken inzake ruimtelijke ordening of leefmilieu.
Een aanwijzing als waarnemend gemeentelijk omgevingsambtenaar kan maximaal achttien maanden duren.
```

### flemish-permit-government-decree-2015 p-b033d1d21b53676655cc739a (cited by lk-5af706ec-9856-4523-a1bf-4cf1ef270479)

```text
Met toepassing van artikel 14/1, vijfde lid, en in afwijking van artikel 14/1, tweede lid, van het decreet van 25 april 2014, worden meldingen digitaal ingediend.
```

### flemish-permit-government-decree-2015 p-e66cd6e0167741ef6015116b (context by lk-5af706ec-9856-4523-a1bf-4cf1ef270479)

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

### flemish-permit-decree-2014 p-319ec940cf677ae41494fea4 (context by lk-5af706ec-9856-4523-a1bf-4cf1ef270479)

```text
...
```

### flemish-permit-decree-2014 p-0ac10a81ee6d0f7df915f403 (cited by lk-5af706ec-9856-4523-a1bf-4cf1ef270479)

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

### flemish-permit-decree-2014 p-75a23442e2d54ae00cf79261 (context by lk-5af706ec-9856-4523-a1bf-4cf1ef270479)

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

### flemish-permit-government-decree-2015 p-a18d6d13d01672b3aead957f (context by lk-802f18eb-caa4-450d-919f-5556e628aee2)

```text
De aanvraag tot het bijstellen van de omgevingsvergunning voor het verkavelen van gronden, vermeld in artikel 86 van het decreet van 25 april 2014, wordt met een beveiligde zending ingediend bij de bevoegde overheid, vermeld in artikel 15 van het voormelde decreet.
De aanvrager gebruikt hiertoe :
1° het formulier, opgenomen in bijlage 6 die bij dit besluit is gevoegd;
2° de in het formulier aangewezen addenda uit de addenda-bibliotheek die is opgenomen in bijlage 2, die bij dit besluit is gevoegd.
De aanvraag omvat de gegevens die als verplicht in te vullen of bij te voegen voorgeschreven zijn in het formulier en de desbetreffende addenda.
De Vlaamse minister, bevoegd voor de ruimtelijke ordening, en de Vlaamse minister, bevoegd voor het leefmilieu, zijn gemachtigd gezamenlijk het formulier en de addenda-bibliotheek, vermeld in het tweede lid, en de dossiersamenstelling te wijzigen, waarbij minstens de volgende gegevens worden gevraagd :
1° het voorwerp van de bijstelling;
2° de identificatiegegevens van de plaats waar de bijstelling uitgevoerd zal worden;
3° in voorkomend geval, plannen;
4° in voorkomend geval, gegevens omtrent de milieueffectrapportage of de omgevingsveiligheidsrapportage;
5° in voorkomend geval, gegevens omtrent de passende beoordeling;
6° de identificatiegegevens van de aanvrager.
```

### flemish-permit-government-decree-2015 p-8e49e2fdd7189641472349cd (cited by lk-802f18eb-caa4-450d-919f-5556e628aee2)

```text
§ 1. Als de bevoegde overheid, vermeld in artikel 15 van het decreet van 25 april 2014, conform artikel 92 van het voormelde decreet het initiatief neemt om de omgevingsvergunning te schorsen of op te heffen wat betreft de exploitatie van een ingedeelde inrichting of activiteit, brengt het bevoegde bestuur de vergunninghouder of exploitant daarvan met een beveiligde zending op de hoogte.
De vergunninghouder of exploitant wordt gehoord op zijn verzoek.
```

### flemish-permit-government-decree-2015 p-b6561b7c92b9a03e699f2d70 (cited by lk-802f18eb-caa4-450d-919f-5556e628aee2)

```text
§ 2. Op dezelfde dag als de verzending van de kennisgeving, vermeld in paragraaf 1, vraagt het bevoegde bestuur het advies van het adviserend schepencollege en de toezichthouder die conform titel XVI van het DABM bevoegd is, over het voornemen om de omgevingsvergunning volledig of gedeeltelijk te schorsen of op te heffen wat betreft de exploitatie van een ingedeelde inrichting of activiteit.
In afwijking van het eerste lid wordt het adviserend schepencollege niet om advies gevraagd als het betrokken college van burgemeester en schepenen conform artikel 15 van het decreet van 25 april 2014 de bevoegde overheid is.
Het adviserend schepencollege en de toezichthouder, vermeld in het eerste lid, verlenen hun advies over het voornemen om de omgevingsvergunning volledig of gedeeltelijk te schorsen of op te heffen binnen een vervaltermijn van zestig dagen, samen met een eensluidend verklaard afschrift van de processen-verbaal van vaststelling van de overtredingen die door hen of in hun opdracht zijn opgesteld.
Artikel 29 van het decreet van 25 april 2014 is van overeenkomstige toepassing.
```

### flemish-permit-government-decree-2015 p-e256c483881efc18fcf677f8 (cited by lk-802f18eb-caa4-450d-919f-5556e628aee2)

```text
§ 3. De bevoegde overheid neemt binnen honderdtwintig dagen na de verzending van de kennisgeving, vermeld in paragraaf 1, een beslissing over de al dan niet volledige of gedeeltelijke opheffing of schorsing van de omgevingsvergunning.
```

### flemish-permit-government-decree-2015 p-9fa2d95477bbc858edeb0161 (cited by lk-802f18eb-caa4-450d-919f-5556e628aee2, lk-bc8aa3e7-789e-4313-bf72-1db62e1f9437)

```text
§ 4. Het bevoegde bestuur brengt met een beveiligde zending uiterlijk tien dagen na de datum waarop de beslissing is genomen, de volgende personen en instanties op de hoogte van de beslissing :
1° de vergunninghouder of exploitant;
2° de toezichthouder, vermeld in paragraaf 2, eerste lid;
3° het betrokken college van burgemeester en schepenen, tenzij het zelf de beslissing heeft genomen.
```

### flemish-permit-government-decree-2015 p-0cc569bcb54a1e445965f012 (cited by lk-802f18eb-caa4-450d-919f-5556e628aee2, lk-bc8aa3e7-789e-4313-bf72-1db62e1f9437)

```text
§ 1. Tenzij de beslissing tot schorsing of opheffing van de omgevingsvergunning door de Vlaamse Regering is genomen, kan de vergunninghouder of exploitant tegen de beslissing beroep instellen bij de Vlaamse Regering.
Het beroep schorst de beslissing.
```

### flemish-permit-decree-2014 p-7b92e0b1fcd183b54212b75d (context by lk-802f18eb-caa4-450d-919f-5556e628aee2)

```text
...
```

### flemish-permit-decree-2014 p-516d783deee75cd5865ea7a7 (cited by lk-802f18eb-caa4-450d-919f-5556e628aee2, lk-bc8aa3e7-789e-4313-bf72-1db62e1f9437)

```text
§ 1. Dit decreet treedt in werking op 23 februari 2017, met uitzondering van:
1° artikel 2, dat al in werking is getreden met toepassing van artikel 3 van het besluit van de Vlaamse Regering van 13 februari 2015 tot aanwijzing van de Vlaamse en provinciale projecten ter uitvoering van het decreet van 25 april 2014 betreffende de omgevingsvergunning;
2° artikel 9, 10 en 16 die uitwerking hebben vanaf 28 november 2016;
3° artikel 204 tot en met 206, die in werking treden op 1 januari 2018;
4° paragraaf 2 en 3 die in werking treden op 1 februari 2017.
```

### flemish-permit-decree-2014 p-16d2c2f27dca92e43d4f91c3 (cited by lk-802f18eb-caa4-450d-919f-5556e628aee2, lk-bc8aa3e7-789e-4313-bf72-1db62e1f9437)

```text
§ 2. Als het college van burgemeester en schepenen de bevoegde overheid is, worden aanvragen, meldingen, verzoeken of initiatieven, vermeld in dit decreet, ingediend of opgestart vanaf 23 februari 2017 behandeld op grond van de procedureregels die geldig waren op 22 februari 2017, op voorwaarde dat akte is genomen, overeenkomstig paragraaf 3.
Er wordt evenwel gebruikgemaakt van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het DABM, zoals deze zal gelden op 23 februari 2017.
De bepalingen van het eerste en tweede lid gelden ook voor de procedures tot bijstelling of afwijking van de milieuvoorwaarden, schorsing of opheffing van de vergunning en inzake genetisch gemodificeerde of pathogene organismen.
Vergunningen die worden verleend op basis van aanvragen gedaan vanaf 23 februari 2017 die behandeld worden op grond van de procedureregels die geldig waren op 22 februari 2017, gelden voor onbepaalde duur. In afwijking op de onbepaalde duur kan de bevoegde overheid beslissen een vergunning geheel of gedeeltelijk voor een bepaalde duur te verlenen in de gevallen, vermeld in artikel 68.
De verplichtingen, vermeld in artikel 387, derde lid, zijn van overeenkomstige toepassing. De Vlaamse Regering kan hierover verdere regels vaststellen.
Procedures in beroepen tegen uitdrukkelijke of stilzwijgende beslissingen worden behandeld op grond van de procedureregels die van toepassing waren in eerste administratieve aanleg.
```

### flemish-permit-decree-2014 p-3f5632c1a861164362d93bde (context by lk-802f18eb-caa4-450d-919f-5556e628aee2, lk-bc8aa3e7-789e-4313-bf72-1db62e1f9437)

```text
§ 3. Het college van burgemeester en schepenen kan slechts gebruikmaken van de mogelijkheid om aanvragen, meldingen, verzoeken of initiatieven te behandelen op grond van de bepalingen die geldig waren op 22 februari 2017, als vermeld in paragraaf 2, als de bevoegde ministers hiervan akte hebben genomen.
Het verzoek tot aktename, vermeld in het eerste lid, wordt behandeld als volgt:
1° het college van burgemeester en schepenen deelt, op straffe van onontvankelijkheid, uiterlijk op 14 februari 2017, haar beslissing tot toepassing van de mogelijkheid, vermeld in paragraaf 1, mee aan het Departement Ruimtelijke Ordening, Woonbeleid en Onroerend Erfgoed, met een aangetekend schrijven;
2° het college van burgemeester en schepenen vermeldt in haar beslissing tot wanneer zij de bepalingen die geldig waren op 22 februari 2017 wenst toe te passen, met als uiterste datum 1 juni 2017;
3° de Vlaamse minister, bevoegd voor Ruimtelijke Ordening, en de Vlaamse minister, bevoegd voor Leefmilieu, nemen gezamenlijk akte van deze mededeling.
```

### flemish-permit-government-decree-2015 p-d4ae9971ef48fb225f0c9888 (context by lk-b04fef4f-f70a-4ce9-b617-947f75d47a9f)

```text
§ 3. De Vlaamse minister, bevoegd voor de ruimtelijke ordening en de Vlaamse minister, bevoegd voor het leefmilieu, kunnen een of meer modelbesluiten vaststellen.
```

### flemish-permit-government-decree-2015 p-860da2b5703d0d37a7f32299 (cited by lk-b04fef4f-f70a-4ce9-b617-947f75d47a9f)

```text
Het bevoegde bestuur stelt de beslissing met een beveiligde zending uiterlijk tien dagen na de datum waarop de beslissing is genomen of de beslissingstermijn is verstreken, ter beschikking van de volgende personen of instanties :
1° de vergunningsaanvrager;
2° in voorkomend geval, de beroepsindiener;
3° ...;
4° in voorkomend geval, de toezichthoudende architect als de vergunningsaanvraag betrekking heeft op stedenbouwkundige handelingen en als hij daarom verzoekt.
Het bevoegde bestuur stelt de beslissing met een digitale zending uiterlijk tien dagen na de datum waarop de beslissing is genomen of de beslissingstermijn is verstreken, ter beschikking van de volgende instanties :
1° het college van burgemeester en schepenen;
2° de afdeling RO, bevoegd voor de omgevingsvergunning, als de vergunningsaanvraag betrekking heeft op stedenbouwkundige handelingen of het verkavelen van gronden;
3° de afdeling Milieu, bevoegd voor de omgevingsvergunning, als de vergunningsaanvraag betrekking heeft op de exploitatie van een ingedeelde inrichting of activiteit;
3° /1 het Agentschap Innoveren en Ondernemen, als de vergunningsaanvraag betrekking heeft op kleinhandelsactiviteiten;
3° /2 het Agentschap voor Natuur en Bos, als de vergunningsaanvraag betrekking heeft op wijzigingen van de vegetatie;
4° de adviesinstanties, vermeld in artikel 35, 37, 38/1 of 38/3, die advies verlenen in eerste, respectievelijk tweede aanleg;
5° in voorkomend geval, de POVC of de GOVC;
6° het VECM als de vergunningsaanvraag een project-MER omvat;
6°/1 de afdeling, bevoegd voor veiligheidsrapportage in de volgende gevallen:
a) als het gaat om een inrichting waarop indelingsrubriek 17.2 van toepassing is;
b) als de vergunningsaanvraag een OVR omvat;
7° de nv Aquafin als de vergunningsaanvraag betrekking heeft op de indelingsrubrieken 3, 53.1 tot en met 53.5, 53.9 en 53.11;
8° de VLM als de vergunningsaanvraag betrekking heeft op de exploitatie van een inrichting of activiteit die ingedeeld is in een of meer van de indelingsrubrieken 9.3 tot en met 9.8 of 28.2.
Het bevoegde bestuur bezorgt de beslissing uiterlijk tien dagen na de datum waarop de beslissing is genomen of de beslissingstermijn is verstreken, aan de volgende instanties :
```

### flemish-permit-government-decree-2015 p-9e47b445e92103a209ba90d0 (cited by lk-b04fef4f-f70a-4ce9-b617-947f75d47a9f)

```text
1° de toezichthouder die conform titel XVI van het DABM bevoegd is als de vergunningsaanvraag betrekking heeft op de exploitatie van een ingedeelde inrichting of activiteit;
2° OVAM als de vergunningsaanvraag betrekking heeft op de indelingsrubriek 2 en niet gevat is onder het tweede lid, 4° ;
3° de afdeling van de VMM bevoegd voor grondwater als de vergunningsaanvraag betrekking heeft op de indelingsrubrieken 52 tot en met 56 en niet gevat is onder het tweede lid, 4°;
4° de exploitant van het openbaar waterdistributienetwerk en de rioolbeheerder als de vergunningsaanvraag betrekking heeft op het afbreken van gebouwen zoals bedoeld in artikel 4.2.1., 1°, c) van de VCRO. Onder rioolbeheerder moet worden verstaan de exploitant van een openbaar waterdistributienetwerk wanneer hij de sanering, zoals bedoeld in artikel 2.1.2, 23° van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018, zelf organiseert of de derde entiteit waarop de exploitant van het openbaar waterdistributienetwerk beroep doet om de sanering uit te voeren;
5° de afdeling van de VMM, bevoegd voor het lozen van afvalwater en de emissie van afvalgassen in de atmosfeer, als de vergunningsaanvraag betrekking heeft op de indelingsrubriek 3 en niet onder de toepassing van het tweede lid, 4°, valt.
```

### flemish-permit-government-decree-2015 p-7fd52e77b1a47c3c4c993261 (context by lk-b04fef4f-f70a-4ce9-b617-947f75d47a9f)

```text
Elke beslissing over een vergunningsaanvraag waarop artikel 27 of artikel 28 van toepassing is, wordt door het bevoegde bestuur meegedeeld aan de bevoegde autoriteit. Het bevoegde bestuur stuurt daarvoor een kopie van de uitdrukkelijke beslissing of een notificatie van de stilzwijgende beslissing naar de voormelde bevoegde autoriteit op het tijdstip waarop het de beslissing aan de vergunningsaanvrager meedeelt.
Voor elke beslissing over een vergunningsaanvraag waarvoor een project-MER is opgesteld is artikel 57, §3, van het m.e.r.-besluit van toepassing.
```

### flemish-permit-government-decree-2015 p-4f23ea3a9853dc35f18ea663 (cited by lk-bc8aa3e7-789e-4313-bf72-1db62e1f9437)

```text
§ 2. Het beroep, vermeld in paragraaf 1, wordt met een beveiligde zending bij de Vlaamse Regering, vertegenwoordigd door de Vlaamse minister, bevoegd voor het leefmilieu, ingediend binnen een vervaltermijn van dertig dagen, die ingaat op de dag na de dag van kennisgeving, vermeld in artikel 134, § 4.
```

### flemish-permit-government-decree-2015 p-b0f919ad534ef7c1f2d75367 (cited by lk-bc8aa3e7-789e-4313-bf72-1db62e1f9437)

```text
§ 3. Voor de behandeling, de beslissing en de bekendmaking van de beslissing over het beroep zijn de bepalingen van artikel 110 tot en met artikel 114 van overeenkomstige toepassing.
```

### flemish-permit-government-decree-2015 p-f48a748deb9f364fe44d4f57 (context by lk-bc8aa3e7-789e-4313-bf72-1db62e1f9437)

```text
§ 1. Conform artikel 109 van het decreet van 25 april 2014 wordt de melding met een beveiligde zending ingediend bij de bevoegde overheid vermeld in artikel 107 van het voormelde decreet.
De persoon die de melding verricht, gebruikt hiertoe :
1° het formulier, opgenomen in bijlage 7, die bij dit besluit is gevoegd;
2° de in het formulier aangewezen addenda uit de addenda-bibliotheek die is opgenomen in bijlage 2, die bij dit besluit is gevoegd.
De melding omvat de gegevens die als verplicht in te vullen of bij te voegen voorgeschreven zijn in het formulier en de desbetreffende addenda.
De Vlaamse minister, bevoegd voor de ruimtelijke ordening, en de Vlaamse minister, bevoegd voor het leefmilieu, zijn gemachtigd gezamenlijk het formulier en de addenda-bibliotheek, vermeld in het tweede lid, en de dossiersamenstelling te wijzigen, waarbij minstens de volgende gegevens worden gevraagd :
1° het voorwerp van de melding;
2° de identificatiegegevens van de plaats waar het voorwerp van de melding uitgevoerd zal worden;
3° plannen;
4° de identificatiegegevens van de persoon die de melding verricht of de exploitant;
5° de identificatiegegevens van de architect als diens medewerking vereist is.
```

