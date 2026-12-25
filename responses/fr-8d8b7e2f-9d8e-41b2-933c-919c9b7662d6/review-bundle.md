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
  "detail": "run by the remote factory executor at 2e2b3e5ec43de28cb9d24b4bd2b230f57edf676b"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 7.2,
  "detail": "run by the remote factory executor at 2e2b3e5ec43de28cb9d24b4bd2b230f57edf676b"
 }
]
```

## lk-409a84c2-8771-48a0-abe4-1012f1839c5d

- inputSha256: `fe9e434e4788df0c0da50d6b3a2de31155617b81324121545d94e6340bd17ae8`
- dependencyDigests: `{"lk-03196a07-9781-4d3d-aa8d-6c8b854a20e4": "21819d9528987ca27617e027b14c199afd8d80c253bdc17943b72f13779d03db", "lk-f3d8d795-30e2-4864-9cbd-37810a49e1e6": "7cb5a9976b5ea76405f127c48737f9fcc21e808accda6bae05753c9291bba51f"}`
- passages: flemish-permit-government-decree-2015/p-69895b3f44ba44374f4103b1 (cited), flemish-permit-government-decree-2015/p-f3c4c9293170448c0da47777 (cited), flemish-permit-government-decree-2015/p-64ee1fc6d2c7fc15b63a0f65 (cited), flemish-permit-government-decree-2015/p-b447d78815d982366734fd74 (context), flemish-permit-government-decree-2015/p-2a39630564231c3c48a68b3d (context), flemish-permit-decree-2014/p-ce3621ff4b2c0a36eec7c686 (context), flemish-permit-decree-2014/p-20818f5d529b7a4d6e4fe6bc (cited), flemish-permit-decree-2014/p-d404a2c2e05d2279ac855364 (cited), flemish-permit-decree-2014/p-2c38e20ce50ebd8c9651c9ae (context), flemish-permit-government-decree-2015/p-8671cdd393691dcf5bedd2f9 (context), flemish-permit-government-decree-2015/p-b2b305f72801aa9e877a501e (cited), flemish-permit-government-decree-2015/p-953d71056089535ed79a5b0e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-409a84c2-8771-48a0-abe4-1012f1839c5d","kind":"threshold","title":"Flemish Environmental Permit Government Decree 2015, art. 13, first paragraph, 1°, read with art. 11, 2° (versions from 23 October 2020): for a project that exclusively concerns permit-requiring urban-planning works, parcelling or the adjustment of a parcelling permit, the simplified permit procedure applies to urban-planning works that either conform to a municipal or provincial spatial implementation plan, special zoning plan (BPA) or unexpired parcelling permit, or do not involve erecting buildings or constructions above 20 m, converting lower ones so that they exceed 20 m or raising those above 20 m by more than 5 m, infrastructure works longer than 500 m, function changes over 500 m² gross ground area (bruto grondoppervlakte), deviations from parcelling rules or listed VCRO derogations, and, only outside industrial areas in the broad sense, buildings over 500 m² gross ground area or 3000 m³ gross volume, or deforestation, significant relief changes, land use or recreational grounds over more than 1000 m²; it does not apply where the application must include an environmental impact report, a safety report or an appropriate assessment, or where a municipal council decision on a municipal road is required (art. 17, §§ 3 and 4, of the decree of 25 April 2014)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-permit-government-decree-2015","passageId":"p-f3c4c9293170448c0da47777","versionId":"1406271","versionStart":"2020-10-23","quote":"1° aanvragen voor projecten die stedenbouwkundige handelingen omvatten, de vergunningsaanvragen voor projecten of voor veranderingen daaraan, waarbij de aangevraagde stedenbouwkundige handelingen voldoen aan een van de volgende voorwaarden :"},{"id":"e2","sourceId":"flemish-permit-government-decree-2015","passageId":"p-f3c4c9293170448c0da47777","versionId":"1406271","versionStart":"2020-10-23","quote":"a) de handelingen worden uitgevoerd in een gebied waarvoor een gemeentelijk of provinciaal ruimtelijk uitvoeringsplan, een bijzonder plan van aanleg of een niet-vervallen verkaveling bestaat, en het aangevraagde is in overeenstemming met de bepalingen van het gemeentelijk of provinciaal ruimtelijk uitvoeringsplan, het bijzonder plan van aanleg of de niet-vervallen verkaveling;"},{"id":"e3","sourceId":"flemish-permit-government-decree-2015","passageId":"p-f3c4c9293170448c0da47777","versionId":"1406271","versionStart":"2020-10-23","quote":"1) i) het oprichten van gebouwen of constructies met een hoogte van meer dan twintig meter;\nii) het verbouwen van lagere gebouwen of constructies waardoor die een hoogte van meer dan twintig meter bereiken;\niii) het verhogen van gebouwen of constructies die hoger zijn dan twintig meter met meer dan vijf meter;\n2) het oprichten of wijzigen van infrastructuurwerken met een lengte van meer dan 500 meter;"},{"id":"e4","sourceId":"flemish-permit-government-decree-2015","passageId":"p-f3c4c9293170448c0da47777","versionId":"1406271","versionStart":"2020-10-23","quote":"i) het oprichten van gebouwen of constructies met een bruto grondoppervlakte van meer dan 500 vierkante meter;"},{"id":"e5","sourceId":"flemish-permit-government-decree-2015","passageId":"p-f3c4c9293170448c0da47777","versionId":"1406271","versionStart":"2020-10-23","quote":"i) het oprichten van gebouwen of constructies met een brutovolume van meer dan 3000 kubieke meter;"},{"id":"e6","sourceId":"flemish-permit-government-decree-2015","passageId":"p-f3c4c9293170448c0da47777","versionId":"1406271","versionStart":"2020-10-23","quote":"5) uitgevoerd buiten een industriegebied in de ruime zin en telkens met een grondoppervlakte van meer dan 1000 vierkante meter :\ni) het ontbossen;\nii) het aanmerkelijk wijzigen van het reliëf van de bodem;\niii) het gewoonlijk gebruiken, aanleggen of inrichten van een grond;"},{"id":"e7","sourceId":"flemish-permit-government-decree-2015","passageId":"p-64ee1fc6d2c7fc15b63a0f65","versionId":"1406271","versionStart":"2020-10-23","quote":"6) het geheel of gedeeltelijk wijzigen van de hoofdfunctie van een bebouwd onroerend goed met het oog op een nieuwe functie, met een bruto grondoppervlakte van meer dan 500 vierkante meter;\n7) aanvragen die afwijken van verkavelingsvoorschriften;"},{"id":"e8","sourceId":"flemish-permit-government-decree-2015","passageId":"p-64ee1fc6d2c7fc15b63a0f65","versionId":"1406271","versionStart":"2020-10-23","quote":"9) aanvragen waarvoor de toepassing is vereist van artikel 4.4.1, 4.4.3, 4.4.6, 4.4.7, 4.4.9/1, 4.4.16 tot en met 4.4.23 en 4.4.26, § 2, van de VCRO;"},{"id":"e9","sourceId":"flemish-permit-government-decree-2015","passageId":"p-64ee1fc6d2c7fc15b63a0f65","versionId":"1406271","versionStart":"2020-10-23","quote":"In het eerste lid wordt verstaan onder industriegebied in de ruime zin : elk gebied dat hoofdzakelijk bestemd is voor industrie en bedrijvigheid, zoals gebied voor vervuilende industrie, gebied voor milieubelastende industrie, gebied voor ambachtelijke bedrijven en kleine en middelgrote ondernemingen, regionaal bedrijventerrein of lokaal bedrijventerrein."},{"id":"e10","sourceId":"flemish-permit-government-decree-2015","passageId":"p-64ee1fc6d2c7fc15b63a0f65","versionId":"1406271","versionStart":"2020-10-23","quote":"iv) het aanleggen of wijzigen van recreatieve terreinen;"},{"id":"e11","sourceId":"flemish-permit-government-decree-2015","passageId":"p-f3c4c9293170448c0da47777","versionId":"1406271","versionStart":"2020-10-23","quote":"De vereenvoudigde vergunningsprocedure is van toepassing op :"},{"id":"e12","sourceId":"flemish-permit-government-decree-2015","passageId":"p-f3c4c9293170448c0da47777","versionId":"1406271","versionStart":"2020-10-23","quote":"b) de handelingen hebben geen betrekking op :"},{"id":"e13","sourceId":"flemish-permit-government-decree-2015","passageId":"p-69895b3f44ba44374f4103b1","versionId":"1406270","versionStart":"2020-10-23","quote":"Conform artikel 17, § 2, van het decreet van 25 april 2014 en met behoud van de toepassing van artikel 17, § 3 en § 4, van het decreet van 25 april 2014 is de vereenvoudigde vergunningsprocedure van toepassing op een vergunningsaanvraag voor :"},{"id":"e14","sourceId":"flemish-permit-government-decree-2015","passageId":"p-69895b3f44ba44374f4103b1","versionId":"1406270","versionStart":"2020-10-23","quote":"2° in geval van een project dat uitsluitend betrekking heeft op vergunningsplichtige stedenbouwkundige handelingen, het verkavelen van gronden of de bijstelling van een omgevingsvergunning voor het verkavelen van gronden : de projecten, vermeld in artikel 13 van dit besluit, of veranderingen daaraan;"},{"id":"e15","sourceId":"flemish-permit-government-decree-2015","passageId":"p-69895b3f44ba44374f4103b1","versionId":"1406270","versionStart":"2020-10-23","quote":"5° in geval van een project dat betrekking heeft op minstens twee van de vergunningsplichten, vermeld in artikel 5, 1°, van het decreet van 25 april 2014 : de projecten, vermeld in artikel 14 van dit besluit, of veranderingen eraan."},{"id":"e16","sourceId":"flemish-permit-decree-2014","passageId":"p-20818f5d529b7a4d6e4fe6bc","versionId":"1382418","versionStart":"2019-09-01","versionEnd":"2999-12-31","quote":"§ 3. De vereenvoudigde vergunningsprocedure is niet van toepassing voor projecten waarvoor de vergunningsaanvraag minstens een van de volgende bijlagen moet omvatten:\n1° een milieueffectrapport;\n2° een veiligheidsrapport;\n3° een passende beoordeling als vermeld in artikel 36ter, § 3, van het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu."},{"id":"e17","sourceId":"flemish-permit-decree-2014","passageId":"p-d404a2c2e05d2279ac855364","versionId":"1382418","versionStart":"2019-09-01","versionEnd":"2999-12-31","quote":"§ 4. De vereenvoudigde vergunningsprocedure is niet van toepassing voor projecten waarvoor met toepassing van artikel 31 een beslissing van de gemeenteraad vereist is over de aanleg, wijziging, verplaatsing of opheffing van een gemeenteweg."},{"id":"e18","sourceId":"flemish-permit-government-decree-2015","passageId":"p-b2b305f72801aa9e877a501e","versionId":"1336762","versionStart":"2018-08-01","quote":"Voor vergunningsaanvragen voor projecten of voor veranderingen aan projecten die minstens twee van de vergunningsplichten, vermeld in artikel 5, 1°, van het decreet van 25 april 2014, omvatten, is de vereenvoudigde vergunningsprocedure van toepassing als voldaan is aan al de volgende voorwaarden :"},{"id":"e19","sourceId":"flemish-permit-government-decree-2015","passageId":"p-b2b305f72801aa9e877a501e","versionId":"1336762","versionStart":"2018-08-01","quote":"2° de stedenbouwkundige handelingen vallen onder de toepassing van artikel 13."}],"actor":{"text":"Applicant for an environmental permit for urban-planning works (stedenbouwkundige handelingen) and the competent authority.","evidenceIds":["e1"]},"action":{"text":"The application follows the simplified permit procedure when the requested works meet one of the two alternative conditions a) or b), unless art. 17, § 3 or § 4, of the decree of 25 April 2014 excludes it.","evidenceIds":["e11","e1","e13","e16","e17"]},"conditions":[{"text":"Through art. 11, 2°, the art. 13 cases apply to a project that exclusively concerns permit-requiring urban-planning works, the parcelling of land or the adjustment of a parcelling permit; a project concerning at least two of the permit duties of art. 5, 1°, of the decree of 25 April 2014 falls under art. 11, 5°, and art. 14 instead; art. 14 (version from 1 August 2018) applies the simplified procedure to such a project only if all its conditions are met, among them that the urban-planning works fall under art. 13.","evidenceIds":["e13","e14","e15","e18","e19"]},{"text":"Condition a): the works are in an area covered by a municipal or provincial spatial implementation plan, a special zoning plan (BPA) or an unexpired parcelling permit and conform to it.","evidenceIds":["e2"]},{"text":"Condition b): the works do not involve any of the listed larger categories (height, length, area, volume, land use, function change, deviations from parcelling rules, listed VCRO derogations).","evidenceIds":["e12","e3","e4","e5","e6","e10","e7","e8"]},{"text":"The area, volume and land-use limits in b) 3) to 5) apply only outside an industrial area in the broad sense, which covers areas mainly intended for industry and business, including areas for crafts and SMEs and regional or local business parks.","evidenceIds":["e4","e5","e6","e9"]}],"exceptions":[{"text":"Art. 11 applies the simplified procedure 'met behoud van de toepassing van artikel 17, § 3 en § 4' of the decree of 25 April 2014: it does not apply to projects whose application must include at least one of an environmental impact report, a safety report or an appropriate assessment under art. 36ter, § 3, of the decree of 21 October 1997 (§ 3), nor to projects for which a decision of the municipal council on the construction, change, relocation or abolition of a municipal road is required under art. 31 (§ 4).","evidenceIds":["e13","e16","e17"]}],"quantities":[{"text":"Height: erecting buildings or constructions above 20 m, converting lower ones so they exceed 20 m, or raising those above 20 m by more than 5 m; infrastructure works longer than 500 m.","evidenceIds":["e3"]},{"text":"Outside industrial areas: erecting buildings or constructions over 500 m² gross ground area (bruto grondoppervlakte) or over 3000 m³ gross volume; converting smaller ones so that they reach that area or exceed that volume; extending them by more than 500 m² or by more than 3000 m³.","evidenceIds":["e4","e5"]},{"text":"Only outside industrial areas, each over more than 1000 m²: deforestation, significant relief changes, habitual use or laying out of land, and creating or changing recreational grounds. Wherever the works are: function changes of a built property over 500 m² gross ground area (bruto grondoppervlakte).","evidenceIds":["e6","e10","e7"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Flemish Government decree of 27 November 2015 implementing the Environmental Permit Decree of 25 April 2014 (SHA-256 e59bf004…); art. 13 is shown in a single version (1406271), from 23 October 2020 with no end date, and the copy lists no future article version. Any amendment after the copy was taken was not verified.","The 'simplified procedure' reading for urban-planning works rests on art. 11, 2°, which refers to this article; art. 13, 1°, b), 1) ii), 3) ii)-iii) and 4) ii)-iii) are only summarised. VCRO articles referred to in point 9) and the parcelling, plan and zoning status of any site were not checked. Points 2° (parcelling) and 3° (military installations) are not covered.","The archive lists a future version of art. 17 of the decree of 25 April 2014 without a fixed start date (shown as 3000-01-01), whose text concerns the competent authorities rather than the simplified procedure; when and in what form that renumbered text enters into force is unknown, and it was not applied here.","LR5 improvement 2026-12-23: added the scope of art. 11, 2° (only projects exclusively concerning urban-planning works, parcelling or parcelling adjustments; mixed projects under art. 11, 5°, and art. 14) and the exclusions of art. 17, §§ 3 and 4, of the decree of 25 April 2014, quoted from the archived version of 1 September 2019, after the INITIAL_REVIEW findings of claude-w25-rev-a, claude-w25-rev-b and chatgpt-20261220-1724-lr7c-f93b; 'bruto grondoppervlakte' is now rendered as gross ground area with the Dutch term, and the conversion and extension limbs of points 3) and 4) are stated separately.","LR5 improvement 2026-12-23: the title's height limb now also names converting lower buildings or constructions so that they exceed 20 m (art. 13, 1°, b), 1) ii)); art. 14 (version from 1 August 2018) is now quoted for mixed projects; the currency limitation states what the archived copy shows; after the FINAL_REVIEW findings of claude-w25-rev-a and claude-w25-rev-b.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"DEPENDS_ON","target":"lk-03196a07-9781-4d3d-aa8d-6c8b854a20e4","evidenceIds":["e13","e16","e17"],"note":"Art. 11 applies the simplified procedure subject to art. 17, §§ 3 and 4, of the decree of 25 April 2014, recorded in the target."},{"type":"DEPENDS_ON","target":"lk-f3d8d795-30e2-4864-9cbd-37810a49e1e6","evidenceIds":["e13","e14"],"note":"Art. 11, 2°, recorded in the target, makes the art. 13 projects subject to the simplified procedure only for projects exclusively concerning urban-planning works, parcelling or parcelling adjustments."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2020-10-23","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12","e13","e14","e15"],"note":"Start of the archived Codex Vlaanderen version of Art. 13, Art. 11, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-5af706ec-9856-4523-a1bf-4cf1ef270479

- inputSha256: `24801f72f4aed03e47a25886c22d51e9af5bc3b081d79caa7c07bf869cbf46ca`
- dependencyDigests: `{"lk-c4bc925b-7c05-44fb-bc5a-5a78f7ea177e": "ba869acb89ff69f909719bc73d6b5352296b35c4dd25a8e349c59e7d4ca179f8"}`
- passages: flemish-permit-government-decree-2015/p-ea88ce358a89afbddf8f88a2 (context), flemish-permit-government-decree-2015/p-b033d1d21b53676655cc739a (cited), flemish-permit-government-decree-2015/p-e66cd6e0167741ef6015116b (context), flemish-permit-decree-2014/p-319ec940cf677ae41494fea4 (context), flemish-permit-decree-2014/p-0ac10a81ee6d0f7df915f403 (cited), flemish-permit-decree-2014/p-75a23442e2d54ae00cf79261 (context), flemish-permit-government-decree-2015/p-9e1a160f714581b77db80b9a (context), flemish-permit-government-decree-2015/p-229b4b0566810472f3d7fdc1 (cited), flemish-permit-government-decree-2015/p-d69ec717258dcd9637287594 (context), flemish-permit-government-decree-2015/p-825fd0b2601c75e4fd8f2f5d (context), flemish-permit-government-decree-2015/p-b6677041dea1428e79672609 (cited), flemish-permit-government-decree-2015/p-dc6660a88973b1c7f5d8e525 (context), flemish-permit-government-decree-2015/p-6c6a36b30db567d42a2e1770 (context), flemish-permit-government-decree-2015/p-2931f830d6ad47f466890cc0 (cited), flemish-permit-government-decree-2015/p-210790d469a8215ad33e1a72 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5af706ec-9856-4523-a1bf-4cf1ef270479","kind":"obligation","title":"Flemish Environmental Permit Government Decree 2015, art. 153/1 (version from 3 November 2020): applying art. 14/1, fifth paragraph, and by way of derogation from art. 14/1, second paragraph, of the decree of 25 April 2014, notifications (meldingen) are filed digitally; art. 14/1, third paragraph, of that decree lets dossiers that may be filed in French under the language legislation be filed on paper or digitally, and notification form OV-07 states that exception for notifications","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-permit-government-decree-2015","passageId":"p-b033d1d21b53676655cc739a","versionId":"1406315","versionStart":"2020-11-03","quote":"Met toepassing van artikel 14/1, vijfde lid, en in afwijking van artikel 14/1, tweede lid, van het decreet van 25 april 2014, worden meldingen digitaal ingediend."},{"id":"e2","sourceId":"flemish-permit-decree-2014","passageId":"p-0ac10a81ee6d0f7df915f403","versionId":"1479317","versionStart":"2023-08-18","versionEnd":"2999-12-31","quote":"De volgende aanvragen, verzoeken of ambtshalve initiatieven of meldingen worden digitaal ingediend: aanvragen, verzoeken of ambtshalve initiatieven of meldingen met betrekking tot:\n1° Vlaamse projecten;\n2° provinciale projecten;\n3° projecten die niet zijn vrijgesteld van de medewerking van een architect;\n4° de exploitatie van een ingedeelde inrichting of activiteit;\n5° het verkavelen van gronden;\n6° het bijstellen van een omgevingsvergunning voor het verkavelen van gronden, als deze bijstelling een wijziging van de kavelgrenzen inhoudt."},{"id":"e3","sourceId":"flemish-permit-decree-2014","passageId":"p-0ac10a81ee6d0f7df915f403","versionId":"1479317","versionStart":"2023-08-18","versionEnd":"2999-12-31","quote":"In afwijking van het tweede lid mogen deze dossiers analoog of digitaal worden ingediend als deze met toepassing van de geldende taalwetgeving in het Frans mogen worden ingediend."},{"id":"e4","sourceId":"flemish-permit-decree-2014","passageId":"p-0ac10a81ee6d0f7df915f403","versionId":"1479317","versionStart":"2023-08-18","versionEnd":"2999-12-31","quote":"De Vlaamse Regering kan de lijst, opgenomen in het tweede lid, wijzigen."},{"id":"e5","sourceId":"flemish-permit-government-decree-2015","passageId":"p-229b4b0566810472f3d7fdc1","versionId":"1534556","versionStart":"2025-12-01","quote":"De regelgeving bepaalt dat alle meldingen digitaal moeten worden ingediend."},{"id":"e6","sourceId":"flemish-permit-government-decree-2015","passageId":"p-229b4b0566810472f3d7fdc1","versionId":"1534556","versionStart":"2025-12-01","quote":"In afwijking hierop mogen deze meldingen analoog of digitaal worden ingediend als deze met toepassing van de geldende taalwetgeving in het Frans mogen worden ingediend (in faciliteitengemeenten)."},{"id":"e7","sourceId":"flemish-permit-government-decree-2015","passageId":"p-b6677041dea1428e79672609","versionId":"1313490","versionStart":"2017-04-01","quote":"Een aanvraag, verzoek, melding of beroep in het kader van de procedures, vermeld in artikel 147, kan digitaal ingediend worden via het omgevingsloket."},{"id":"e8","sourceId":"flemish-permit-government-decree-2015","passageId":"p-2931f830d6ad47f466890cc0","versionId":"1283763","versionStart":"2017-02-23","quote":"De procedures, vermeld in het eerste lid, betreffen :\n1° ...;\n2° de vergunningsprocedure, in eerste en laatste administratieve aanleg, vermeld in hoofdstuk 2 en 3 van het voormelde decreet;\n3° de meldingsprocedure, vermeld in hoofdstuk 10 van het voormelde decreet;"},{"id":"e9","sourceId":"flemish-permit-government-decree-2015","passageId":"p-2931f830d6ad47f466890cc0","versionId":"1283763","versionStart":"2017-02-23","quote":"7° de meldingsprocedure, vermeld in artikel 97 en 98."},{"id":"e10","sourceId":"flemish-permit-government-decree-2015","passageId":"p-2931f830d6ad47f466890cc0","versionId":"1283763","versionStart":"2017-02-23","quote":"De Vlaamse overheid stelt het omgevingsloket ter beschikking dat toegang geeft tot het uitwisselingsplatform."}],"actor":{"text":"A person filing a notification (melding) under the decree of 25 April 2014.","evidenceIds":["e1"]},"action":{"text":"Files the notification digitally.","evidenceIds":["e1"]},"conditions":[{"text":"Art. 14/1, second paragraph, of the decree of 25 April 2014 lists the applications, requests, initiatives and notifications that are filed digitally; the fifth paragraph lets the Flemish Government change that list, and art. 153/1 uses that power for all notifications.","evidenceIds":["e1","e2","e4"]},{"text":"Art. 154: an application, request, notification or appeal in the procedures listed in art. 147 can be filed digitally through the omgevingsloket; art. 147 lists among them the notification procedure 'vermeld in hoofdstuk 10 van het voormelde decreet' and that of arts. 97 and 98, and the omgevingsloket gives access to the exchange platform.","evidenceIds":["e7","e8","e9","e10"]}],"exceptions":[{"text":"Art. 14/1, third paragraph, of the decree of 25 April 2014: by way of derogation from the second paragraph, these dossiers may be filed on paper or digitally when they may be filed in French under the applicable language legislation. Art. 153/1 derogates only from the second paragraph; notification form OV-07 (annexed to this decree, version from 1 December 2025) states that notifications that may be filed in French (facility municipalities) may be filed on paper or digitally.","evidenceIds":["e3","e5","e6"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Flemish Government decree of 27 November 2015 implementing the Environmental Permit Decree of 25 April 2014 (SHA-256 e59bf004…); art. 153/1 is shown in its version from 3 November 2020. Whether that text is still the version in force on 9 December 2026, and any later amendment, was not verified.","Art. 14/1 of the decree of 25 April 2014 was read in its version from 18 August 2023 (passage p-0ac10a81…). That its third paragraph also covers the notifications that art. 153/1 adds to the second-paragraph list is how form OV-07 reads it; art. 153/1 does not say so itself. The archive also lists a future version of art. 14/1 without a fixed start date (shown as 3000-01-01) under which all applications and notifications regulated in that decree are filed digitally and the French-language derogation does not appear; its commencement is unknown. Which works or installations require a notification was not examined.","LR5 improvement 2026-12-23: added the French-language derogation of art. 14/1, third paragraph, of the decree of 25 April 2014, the list power of its fifth paragraph, arts. 147 and 154 and the future version of art. 14/1, after the INITIAL_REVIEW findings of claude-w25-rev-a, claude-w25-rev-b and chatgpt-20261220-1724-lr7c-f93b. Merged lk-865e9157-4875-415e-835c-46423b671297 (the same rule taken from the text of form OV-07) into this record and carried over its quotations of the form's digital-filing sentence and French-language exception as form text. The form's structured-fields instruction was not carried over: it is a general form instruction, not part of art. 153/1.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"DEPENDS_ON","target":"lk-c4bc925b-7c05-44fb-bc5a-5a78f7ea177e","evidenceIds":["e1","e2","e3","e4"],"note":"Art. 153/1 applies art. 14/1, fifth paragraph, and derogates from its second paragraph; art. 14/1, recorded in the target, holds the list and the French-language derogation."},{"type":"MERGED_FROM","target":"lk-865e9157-4875-415e-835c-46423b671297","evidenceIds":["e5","e6"],"note":"lk-865e9157-4875-415e-835c-46423b671297 stated the same digital-filing rule and the French-language exception from the text of notification form OV-07 (version from 1 December 2025); its two form quotations are carried over as e5 and e6 and the record is merged into this one."}]}
```

## lk-aa9d66ab-4b3b-401e-9a72-f9e53e965275

- inputSha256: `165785b3ebd9776c0d9035e0f702d50a0f4de490b243a52ae2704790146fed3f`
- dependencyDigests: `{}`
- passages: flemish-permit-government-decree-2015/p-bd9ae08de058341ce75ba672 (context), flemish-permit-government-decree-2015/p-b29784a2079ea17dd06c4703 (cited), flemish-permit-government-decree-2015/p-a54633c5e41619ccf46c035d (context)

```json
{"schemaVersion":"1.1.0","id":"lk-aa9d66ab-4b3b-401e-9a72-f9e53e965275","kind":"deadline","title":"Flemish Environmental Permit Government Decree 2015, art. 162/3 (version from 1 June 2017): if a general technical failure occurred in the fourteen days before a mandatory digital application, request or notification is filed, and the filing date determines the applicable rules, the filing is deemed made on the filing day minus the number of days of the failure; a failure in the fourteen days before the start of the twelve-month period of art. 70, § 1, and the thirty-six-month period of art. 390, § 1, of the decree of 25 April 2014 reduces those periods by the days of failure","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-permit-government-decree-2015","passageId":"p-b29784a2079ea17dd06c4703","versionId":"1317613","versionStart":"2017-06-01","quote":"Als in de veertien dagen voor het indienen van een verplicht digitaal in te dienen aanvraag, verzoek of melding zich gedurende een of meer al dan niet opeenvolgende dagen een algemene technische storing heeft voorgedaan en de indieningsdatum relevant is voor de bepaling van de toepasselijke regelgeving, wordt de aanvraag, het verzoek of de melding voor die regelgeving geacht te zijn ingediend op de dag die berekend is door van de dag van indiening het aantal dagen van de algemene technische storing af te trekken."},{"id":"e2","sourceId":"flemish-permit-government-decree-2015","passageId":"p-b29784a2079ea17dd06c4703","versionId":"1317613","versionStart":"2017-06-01","quote":"In geval van een algemene technische storing tijdens een termijn van veertien dagen voor het begin van de volgende termijnen, worden die termijnen van twaalf respectievelijk zesendertig maanden verminderd met het aantal dagen van de algemene technische storing:\n1° de termijn van twaalf maanden, vermeld in artikel 70, § 1, tweede lid, van het decreet van 25 april 2014;\n2° de termijn van zesendertig maanden, vermeld in artikel 390, § 1, eerste lid, 1°, van het decreet van 25 april 2014."}],"actor":{"text":"A person filing a mandatory digital application, request or notification under the environmental permit rules.","evidenceIds":["e1"]},"action":{"text":"The filing is deemed made earlier, on the filing day minus the number of days of general technical failure in the preceding fourteen days, for determining the applicable rules.","evidenceIds":["e1"]},"conditions":[{"text":"Only where one or more (consecutive or not) days of general technical failure occurred in the fourteen days before filing, and the filing date matters for which rules apply.","evidenceIds":["e1"]}],"timing":[{"text":"A general technical failure in the fourteen days before the start of the twelve-month period (art. 70, § 1, second paragraph, of the decree of 25 April 2014) or the thirty-six-month period (art. 390, § 1, first paragraph, 1°) reduces that period by the number of failure days.","evidenceIds":["e2"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Flemish Government decree of 27 November 2015 implementing the Environmental Permit Decree of 25 April 2014 (SHA-256 e59bf004…); art. 162/3 is shown in its version from 1 June 2017. Whether that text is still the version in force on 9 December 2026, and any later amendment, was not verified.","What counts as a 'general technical failure' and how it is established or announced was not found in the assigned text. Arts. 70 and 390 of the decree of 25 April 2014 were not read.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-b04fef4f-f70a-4ce9-b617-947f75d47a9f

- inputSha256: `3000c57eb51ff8730d21793ee28aecb097158ebee06bb23afa9f368b76697e5b`
- dependencyDigests: `{}`
- passages: flemish-permit-government-decree-2015/p-d4ae9971ef48fb225f0c9888 (context), flemish-permit-government-decree-2015/p-860da2b5703d0d37a7f32299 (cited), flemish-permit-government-decree-2015/p-9e47b445e92103a209ba90d0 (cited), flemish-permit-government-decree-2015/p-7fd52e77b1a47c3c4c993261 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b04fef4f-f70a-4ce9-b617-947f75d47a9f","kind":"obligation","title":"Flemish Environmental Permit Government Decree 2015, art. 62 (version from 1 December 2025): the competent authority makes the decision available by secure delivery within ten days of the decision (or of the expiry of the decision period) to the applicant, any appellant and, on request, the supervising architect for urban-planning works, digitally to listed authorities, and sends it to further bodies, including the operator of the public water distribution network and the sewer manager when the permit concerns demolition of buildings (VCRO art. 4.2.1, 1°, c))","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-permit-government-decree-2015","passageId":"p-860da2b5703d0d37a7f32299","versionId":"1533857","versionStart":"2025-12-01","quote":"Het bevoegde bestuur stelt de beslissing met een beveiligde zending uiterlijk tien dagen na de datum waarop de beslissing is genomen of de beslissingstermijn is verstreken, ter beschikking van de volgende personen of instanties :\n1° de vergunningsaanvrager;\n2° in voorkomend geval, de beroepsindiener;"},{"id":"e2","sourceId":"flemish-permit-government-decree-2015","passageId":"p-860da2b5703d0d37a7f32299","versionId":"1533857","versionStart":"2025-12-01","quote":"4° in voorkomend geval, de toezichthoudende architect als de vergunningsaanvraag betrekking heeft op stedenbouwkundige handelingen en als hij daarom verzoekt."},{"id":"e3","sourceId":"flemish-permit-government-decree-2015","passageId":"p-860da2b5703d0d37a7f32299","versionId":"1533857","versionStart":"2025-12-01","quote":"Het bevoegde bestuur bezorgt de beslissing uiterlijk tien dagen na de datum waarop de beslissing is genomen of de beslissingstermijn is verstreken, aan de volgende instanties :"},{"id":"e4","sourceId":"flemish-permit-government-decree-2015","passageId":"p-9e47b445e92103a209ba90d0","versionId":"1533857","versionStart":"2025-12-01","quote":"4° de exploitant van het openbaar waterdistributienetwerk en de rioolbeheerder als de vergunningsaanvraag betrekking heeft op het afbreken van gebouwen zoals bedoeld in artikel 4.2.1., 1°, c) van de VCRO."},{"id":"e5","sourceId":"flemish-permit-government-decree-2015","passageId":"p-9e47b445e92103a209ba90d0","versionId":"1533857","versionStart":"2025-12-01","quote":"1° de toezichthouder die conform titel XVI van het DABM bevoegd is als de vergunningsaanvraag betrekking heeft op de exploitatie van een ingedeelde inrichting of activiteit;"},{"id":"e6","sourceId":"flemish-permit-government-decree-2015","passageId":"p-860da2b5703d0d37a7f32299","versionId":"1533857","versionStart":"2025-12-01","quote":"Het bevoegde bestuur stelt de beslissing met een digitale zending uiterlijk tien dagen na de datum waarop de beslissing is genomen of de beslissingstermijn is verstreken, ter beschikking van de volgende instanties :\n1° het college van burgemeester en schepenen;"}],"actor":{"text":"The competent authority (bevoegde bestuur) that decided on the permit application.","evidenceIds":["e1","e3"]},"action":{"text":"Makes the decision available by secure delivery to the applicant, any appellant and, on request, the supervising architect; makes it available digitally to listed authorities, the college of mayor and aldermen among them; and sends it to further listed bodies, including the water distribution operator and sewer manager for demolition permits and the environmental supervisor for classified installations.","evidenceIds":["e1","e2","e6","e3","e4","e5"]},"conditions":[{"text":"The supervising architect receives the decision only for urban-planning works and only on request.","evidenceIds":["e2"]},{"text":"The water distribution operator and the sewer manager receive the decision when the application concerns demolition of buildings within VCRO art. 4.2.1, 1°, c).","evidenceIds":["e4"]}],"timing":[{"text":"At the latest ten days after the date of the decision or the expiry of the decision period (tacit decision).","evidenceIds":["e1","e6","e3"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Flemish Government decree of 27 November 2015 implementing the Environmental Permit Decree of 25 April 2014 (SHA-256 e59bf004…); art. 62 is shown in its version from 1 December 2025. Whether that text is still the version in force on 9 December 2026, and any later amendment, was not verified.","The first part of art. 62 (passage p-860da2b5…) was read as context outside the assigned passages. VCRO art. 4.2.1 was not checked, nor what the water and sewer operators do with the decision; nothing here creates a duty for the contractor.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-ebfae28d-403c-4852-811e-d870e1d36c90

- inputSha256: `161b3a74d8d14fcc67a02b50e53ac9c20664acf73f26ffa5c7fe8d71609998d5`
- dependencyDigests: `{}`
- passages: flemish-permit-government-decree-2015/p-8e49e2fdd7189641472349cd (cited), flemish-permit-government-decree-2015/p-b6561b7c92b9a03e699f2d70 (cited), flemish-permit-government-decree-2015/p-e256c483881efc18fcf677f8 (cited), flemish-permit-government-decree-2015/p-9fa2d95477bbc858edeb0161 (cited), flemish-permit-government-decree-2015/p-0cc569bcb54a1e445965f012 (cited), flemish-permit-government-decree-2015/p-4f23ea3a9853dc35f18ea663 (cited), flemish-permit-government-decree-2015/p-a18d6d13d01672b3aead957f (context), flemish-permit-government-decree-2015/p-b0f919ad534ef7c1f2d75367 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-ebfae28d-403c-4852-811e-d870e1d36c90","kind":"obligation","title":"Flemish Environmental Permit Government Decree 2015, arts. 134 and 135, §§ 1-2 (version from 23 February 2017): when the competent authority intends to suspend or revoke an operating permit, it asks the advising municipal college (unless that college decides itself) and the environmental supervisor for advice within a sixty-day lapse period, with certified copies of the official reports of infringements; the holder or operator is informed of the decision by secure delivery within ten days; unless the Flemish Government decided, the holder or operator may appeal to the Flemish Government by secure delivery within thirty days from the day after the notification, and the appeal suspends the decision","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-permit-government-decree-2015","passageId":"p-b6561b7c92b9a03e699f2d70","versionId":"1283750","versionStart":"2017-02-23","quote":"§ 2. Op dezelfde dag als de verzending van de kennisgeving, vermeld in paragraaf 1, vraagt het bevoegde bestuur het advies van het adviserend schepencollege en de toezichthouder die conform titel XVI van het DABM bevoegd is, over het voornemen om de omgevingsvergunning volledig of gedeeltelijk te schorsen of op te heffen wat betreft de exploitatie van een ingedeelde inrichting of activiteit."},{"id":"e2","sourceId":"flemish-permit-government-decree-2015","passageId":"p-b6561b7c92b9a03e699f2d70","versionId":"1283750","versionStart":"2017-02-23","quote":"In afwijking van het eerste lid wordt het adviserend schepencollege niet om advies gevraagd als het betrokken college van burgemeester en schepenen conform artikel 15 van het decreet van 25 april 2014 de bevoegde overheid is."},{"id":"e3","sourceId":"flemish-permit-government-decree-2015","passageId":"p-b6561b7c92b9a03e699f2d70","versionId":"1283750","versionStart":"2017-02-23","quote":"Het adviserend schepencollege en de toezichthouder, vermeld in het eerste lid, verlenen hun advies over het voornemen om de omgevingsvergunning volledig of gedeeltelijk te schorsen of op te heffen binnen een vervaltermijn van zestig dagen, samen met een eensluidend verklaard afschrift van de processen-verbaal van vaststelling van de overtredingen die door hen of in hun opdracht zijn opgesteld."},{"id":"e4","sourceId":"flemish-permit-government-decree-2015","passageId":"p-9fa2d95477bbc858edeb0161","versionId":"1283750","versionStart":"2017-02-23","quote":"§ 4. Het bevoegde bestuur brengt met een beveiligde zending uiterlijk tien dagen na de datum waarop de beslissing is genomen, de volgende personen en instanties op de hoogte van de beslissing :\n1° de vergunninghouder of exploitant;"},{"id":"e5","sourceId":"flemish-permit-government-decree-2015","passageId":"p-0cc569bcb54a1e445965f012","versionId":"1283751","versionStart":"2017-02-23","quote":"§ 1. Tenzij de beslissing tot schorsing of opheffing van de omgevingsvergunning door de Vlaamse Regering is genomen, kan de vergunninghouder of exploitant tegen de beslissing beroep instellen bij de Vlaamse Regering.\nHet beroep schorst de beslissing."},{"id":"e6","sourceId":"flemish-permit-government-decree-2015","passageId":"p-8e49e2fdd7189641472349cd","versionId":"1283750","versionStart":"2017-02-23","quote":"§ 1. Als de bevoegde overheid, vermeld in artikel 15 van het decreet van 25 april 2014, conform artikel 92 van het voormelde decreet het initiatief neemt om de omgevingsvergunning te schorsen of op te heffen wat betreft de exploitatie van een ingedeelde inrichting of activiteit, brengt het bevoegde bestuur de vergunninghouder of exploitant daarvan met een beveiligde zending op de hoogte.\nDe vergunninghouder of exploitant wordt gehoord op zijn verzoek."},{"id":"e7","sourceId":"flemish-permit-government-decree-2015","passageId":"p-e256c483881efc18fcf677f8","versionId":"1283750","versionStart":"2017-02-23","quote":"§ 3. De bevoegde overheid neemt binnen honderdtwintig dagen na de verzending van de kennisgeving, vermeld in paragraaf 1, een beslissing over de al dan niet volledige of gedeeltelijke opheffing of schorsing van de omgevingsvergunning."},{"id":"e8","sourceId":"flemish-permit-government-decree-2015","passageId":"p-4f23ea3a9853dc35f18ea663","versionId":"1283751","versionStart":"2017-02-23","quote":"§ 2. Het beroep, vermeld in paragraaf 1, wordt met een beveiligde zending bij de Vlaamse Regering, vertegenwoordigd door de Vlaamse minister, bevoegd voor het leefmilieu, ingediend binnen een vervaltermijn van dertig dagen, die ingaat op de dag na de dag van kennisgeving, vermeld in artikel 134, § 4."}],"actor":{"text":"Competent authority suspending or revoking an environmental permit for the operation of a classified installation or activity; the permit holder or operator.","evidenceIds":["e1","e4","e5"]},"action":{"text":"The authority tells the holder or operator of its initiative by secure delivery, seeks advice on its intention, decides and informs the holder or operator by secure delivery; the holder or operator may ask to be heard and may appeal to the Flemish Government.","evidenceIds":["e6","e1","e7","e4","e5","e8"]},"conditions":[{"text":"The holder or operator is told of the initiative to suspend or revoke by secure delivery and is heard on request (art. 134, § 1).","evidenceIds":["e6"]},{"text":"The appeal suspends the suspension or revocation decision.","evidenceIds":["e5"]}],"exceptions":[{"text":"The advising municipal college is not asked for advice when the college of mayor and aldermen is itself the competent authority.","evidenceIds":["e2"]},{"text":"No appeal to the Flemish Government when the Flemish Government itself took the suspension or revocation decision.","evidenceIds":["e5"]}],"timing":[{"text":"Advice is requested on the day the notice of intention (§ 1) is sent and given within a sixty-day lapse period, together with certified copies of the official reports of infringements.","evidenceIds":["e1","e3"]},{"text":"The holder or operator is informed of the decision at the latest ten days after it is taken.","evidenceIds":["e4"]},{"text":"The authority decides within 120 days after sending the notice of its initiative (art. 134, § 3).","evidenceIds":["e7"]},{"text":"The appeal is filed by secure delivery with the Flemish Government, represented by the Flemish minister for the environment, within a lapse period of thirty days that starts on the day after the day of the notification of art. 134, § 4 (art. 135, § 2).","evidenceIds":["e8"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Flemish Government decree of 27 November 2015 implementing the Environmental Permit Decree of 25 April 2014 (SHA-256 e59bf004…); arts. 134 and 135 are shown in their version from 23 February 2017. Whether that text is still the version in force on 9 December 2026, and any later amendment, was not verified.","Art. 134, §§ 1 and 3, and art. 135, § 2, were outside the assigned passages; they were read at review and are quoted from the same archived version of 23 February 2017. Art. 135, § 3 (handling of the appeal under arts. 110 to 114 of this decree) was read but is not restated; arts. 15, 29 and 92 of the decree of 25 April 2014 were not read.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-ed8ae202-ff5c-4f9e-9767-262677b59fc7

- inputSha256: `c61699cb41cc686bc220187e15ac0742439d8fc41e4793c3bd4af30a1028a221`
- dependencyDigests: `{}`
- passages: flemish-permit-government-decree-2015/p-6e3e9fa2ff25eccdc9acf570 (context), flemish-permit-government-decree-2015/p-c93b136aacede46842d8cb1f (cited), flemish-permit-government-decree-2015/p-d1622ac9c89d841b30daeb5f (cited), flemish-permit-government-decree-2015/p-56635c8b4898ed410d004b82 (context), flemish-notification-acts-amendment-decree-2026-02-06/p-5f68d6e509e12ec7bbdb15f5 (context), flemish-notification-acts-amendment-decree-2026-02-06/p-afd5d0d1695cfe9152320d03 (cited), flemish-notification-acts-amendment-decree-2026-02-06/p-da3d76fae107b527d3539c12 (cited), flemish-notification-acts-amendment-decree-2026-02-06/p-c3d01c53412c531904c2cdf5 (cited), flemish-notification-acts-amendment-decree-2026-02-06/p-fdaea196e15016d3124e004a (context)

```json
{"schemaVersion":"1.1.0","id":"lk-ed8ae202-ff5c-4f9e-9767-262677b59fc7","kind":"reference","title":"Omgevingsvergunningsbesluit notification form OV-07, part 2.1 (version from 1 December 2025): the form summarises urban-development acts that can be notified instead of permitted under the notification decree of 16 July 2010 (whose arts. 2 to 5 were repealed from 1 March 2026 by the government decree of 6 February 2026, so the form's parts c), d) and e) are outdated), including stability works inside buildings and on side and rear facades and roofs without a permit-requiring change of use, change in the number of dwellings or change of volume and floor area, and outbuildings attached to a dwelling up to 40 m² in total, 3 m from the boundaries in a side garden or 2 m in a rear garden and at most 4 m high","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-permit-government-decree-2015","passageId":"p-c93b136aacede46842d8cb1f","versionId":"1534556","versionStart":"2025-12-01","quote":"De stedenbouwkundige handelingen die gemeld kunnen worden zijn opgesomd in enerzijds de Vlaamse Codex Ruimtelijke Ordening en anderzijds het besluit van de Vlaamse Regering (BVR) van 16 juli 2010."},{"id":"e2","sourceId":"flemish-permit-government-decree-2015","passageId":"p-c93b136aacede46842d8cb1f","versionId":"1534556","versionStart":"2025-12-01","quote":"c) handelingen met stabiliteitswerken, waarbij\nnoch een vergunningsplichtige functiewijziging wordt doorgevoerd, noch het aantal woongelegenheden wordt gewijzigd,\nen het fysiek bouwvolume en bouwoppervlakte ongewijzigd blijven.\nbinnen in gebouwen (BVR artikel 2)."},{"id":"e3","sourceId":"flemish-permit-government-decree-2015","passageId":"p-c93b136aacede46842d8cb1f","versionId":"1534556","versionStart":"2025-12-01","quote":"aan zijgevels, achtergevels en daken van gebouwen (BVR artikel 3)."},{"id":"e4","sourceId":"flemish-permit-government-decree-2015","passageId":"p-d1622ac9c89d841b30daeb5f","versionId":"1534556","versionStart":"2025-12-01","quote":"d) de oprichting van bijgebouwen die aangebouwd zijn aan de woning, waarbij\nnoch een vergunningsplichtige functiewijziging wordt doorgevoerd, noch het aantal woongelegenheden wordt gewijzigd,\nen de totale oppervlakte van de bestaande en de op te richten aangebouwde bijgebouwen maximaal 40 vierkante meter bedraagt\nen de gebouwen geplaatst worden in de zijtuin tot op 3 meter van de perceelsgrenzen of in de achtertuin tot op 2 meter van de perceelsgrenzen\nen de hoogte beperkt is tot 4 meter."},{"id":"e5","sourceId":"flemish-permit-government-decree-2015","passageId":"p-d1622ac9c89d841b30daeb5f","versionId":"1534556","versionStart":"2025-12-01","quote":"g) andere handelingen, die enkel meldingsplichtig zijn op grond van een gemeentelijke stedenbouwkundige verordening"},{"id":"e6","sourceId":"flemish-permit-government-decree-2015","passageId":"p-d1622ac9c89d841b30daeb5f","versionId":"1534556","versionStart":"2025-12-01","quote":"Ook mag, als het hoofdgebouw is opgetrokken op of tegen de perceelsgrens, het aangebouwde bijgebouw opgetrokken worden op of tegen de perceelsgrens, tegen een bestaand aanpalend gebouw, als de bestaande scheidingsmuur niet gewijzigd wordt. De bouwdiepte van het nieuw op te richten aangebouwde bijgebouw overschrijdt de bouwdiepte van het aanpalende gebouw niet. (BVR artikel 4)."},{"id":"e7","sourceId":"flemish-notification-acts-amendment-decree-2026-02-06","passageId":"p-afd5d0d1695cfe9152320d03","versionId":"1539361","versionStart":"2026-03-01","quote":"1° artikel 2 tot en met 4;\n2° artikel 5, vervangen bij het besluit van de Vlaamse Regering van 15 juli 2016."},{"id":"e8","sourceId":"flemish-notification-acts-amendment-decree-2026-02-06","passageId":"p-da3d76fae107b527d3539c12","versionId":"1539362","versionStart":"2026-03-01","quote":"Handelingen die gemeld zijn vóór de datum van inwerkingtreding van dit besluit, worden behandeld op grond van de procedureregels die geldig waren op de datum van de melding van die handelingen."},{"id":"e9","sourceId":"flemish-notification-acts-amendment-decree-2026-02-06","passageId":"p-c3d01c53412c531904c2cdf5","versionId":"1539363","versionStart":"2026-03-01","quote":"Dit besluit treedt in werking op 1 maart 2026."}],"actor":{"text":"Person (building owner or the party carrying out the works for them) notifying urban-development acts.","evidenceIds":["e1"]},"action":{"text":"Uses the notification route, with the indicated addendum per building, for the listed acts instead of a permit application.","evidenceIds":["e1","e2","e4"]},"conditions":[{"text":"Stability works: no permit-requiring change of use, no change in the number of dwellings, physical building volume and floor area unchanged; inside buildings (BVR art. 2) or on side facades, rear facades and roofs (BVR art. 3).","evidenceIds":["e2","e3"]},{"text":"Attached outbuildings: existing plus new attached outbuildings at most 40 m² in total, in the side garden up to 3 m or the rear garden up to 2 m from the boundaries, height at most 4 m.","evidenceIds":["e4"]},{"text":"Other acts (part g) are notifiable only where a municipal urban-development regulation requires it.","evidenceIds":["e5"]}],"exceptions":[{"text":"Attached outbuildings: where the main building stands on or against the parcel boundary, the outbuilding may also be built on or against that boundary, against an existing adjoining building, if the existing party wall is not changed and its building depth does not exceed that of the adjoining building (the form refers to BVR art. 4).","evidenceIds":["e6"]},{"text":"Arts. 2 to 5 of the notification decree, on which parts c), d) and e) of the form rest, were repealed by art. 2 of the Flemish Government decree of 6 February 2026, in force 1 March 2026, so the notification route printed by the form no longer exists for notifications from that date; acts notified before 1 March 2026 are handled under the procedural rules valid on the date of notification. The form text is kept here as the history of those conditions.","evidenceIds":["e7","e8","e9"]}],"quantities":[{"text":"40 m² total, 3 m (side garden) or 2 m (rear garden) from boundaries, 4 m height.","evidenceIds":["e4"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Flemish Government decree of 27 November 2015 implementing the Environmental Permit Decree (Omgevingsvergunningsbesluit, SHA-256 e59bf004…); the quoted text is form text (application or notification form and addenda) included in that consolidation, mechanically labelled by the index, in the version dated from 1 December 2025. Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","The quoted text is part of an official form and its addenda; it states what an application or notification must contain and summarises other rules. The underlying obligations sit in the Environmental Permit Decree, VLAREM, the notification and exemption decrees and other instruments that were not checked here.","The form calls itself a brief summary ('bondig samengevat') of the notification decree of 16 July 2010 and the VCRO; the VCRO and the conditions not repeated in the form (for example the ban on notification in certain areas, art. 6 of the decree) were not read here. In the archived Justel text of the notification decree of 16 July 2010 (flemish-notification-acts-decree-2010-07-16, text updated to 26 February 2026) arts. 2 to 5 are marked repealed by the Flemish Government decree of 6 February 2026 with effect from 1 March 2026 (see lk-72979cee-72b3-41bc-a522-72c4120461fc). The stability works of parts c) (BVR arts. 2 and 3), the attached outbuildings of part d) (BVR art. 4) and the seaport acts of part e) (BVR art. 5) rest on those repealed articles; arts. 5/1 and 5/2 (parts a) and f)) remain in the archived text. This form version is dated from 1 December 2025, before the repeal, and the archive holds no later version of the form. Since 10 December 2026 the repealing decree is archived (flemish-notification-acts-amendment-decree-2026-02-06) and summarised in lk-72979cee-72b3-41bc-a522-72c4120461fc: arts. 2 to 5 of the notification decree are repealed from 1 March 2026 (acts notified before that date are handled under the procedural rules valid on the date of notification). Per that decree's report and the permit-free acts decree, the stability works of part c) (old arts. 2 and 3) became permit-free under arts. 2.1 and 3.1, 2° and 4° (with an architect required for stability works in the Codex version from 5 September 2026), the attached outbuildings of part d) (old art. 4) are no longer notifiable and stay subject to a permit, and the seaport acts of part e) (old art. 5) are only exempt, under arts. 4.1 to 4.4. For part g), the decree of 6 February 2026 on the limitative list of municipal permit duties (lk-2172a676-6e1f-4525-a76d-5d17552973bf) lets a municipal regulation impose only a permit duty and only for the acts on that list; per its report, older municipal regulations with other permit or notification duties lapse by law on 1 March 2028 unless adapted, while art. 4.2.6 of the VCRO (vcro-codex) counts the two years from the date on which the Flemish Government established the list (the decree is dated 6 February 2026), so the date of the lapse is not settled here. The archive holds no form version after 1 December 2025, so the form text is outdated for notifications from 1 March 2026. Acts listed under g) are notifiable only where a municipal regulation requires it.","Whether specific works of a company need a permit, a notification or nothing is a question for the client and its architect; Flie should not decide it.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-f3d8d795-30e2-4864-9cbd-37810a49e1e6

- inputSha256: `7cb5a9976b5ea76405f127c48737f9fcc21e808accda6bae05753c9291bba51f`
- dependencyDigests: `{}`
- passages: flemish-permit-government-decree-2015/p-2a39630564231c3c48a68b3d (context), flemish-permit-government-decree-2015/p-69895b3f44ba44374f4103b1 (cited), flemish-permit-government-decree-2015/p-f3c4c9293170448c0da47777 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f3d8d795-30e2-4864-9cbd-37810a49e1e6","kind":"reference","title":"Flemish Environmental Permit Government Decree 2015, art. 11 (version from 23 October 2020): the simplified permit procedure applies, among other cases, to limited changes of classified installations (art. 12), to classified installations consisting only of temporary installations or activities (DABM art. 5.1.1, 11°) and extensions consisting only of such temporary installations, to changes adding only class 3 rubrics, to projects of urban-planning works listed in art. 13, and to mixed projects listed in art. 14, without prejudice to art. 17, §§ 3 and 4, of the Environmental Permit Decree","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-permit-government-decree-2015","passageId":"p-69895b3f44ba44374f4103b1","versionId":"1406270","versionStart":"2020-10-23","quote":"Conform artikel 17, § 2, van het decreet van 25 april 2014 en met behoud van de toepassing van artikel 17, § 3 en § 4, van het decreet van 25 april 2014 is de vereenvoudigde vergunningsprocedure van toepassing op een vergunningsaanvraag voor :"},{"id":"e2","sourceId":"flemish-permit-government-decree-2015","passageId":"p-69895b3f44ba44374f4103b1","versionId":"1406270","versionStart":"2020-10-23","quote":"a) een beperkte verandering van een ingedeelde inrichting of activiteit als vermeld in artikel 12 van dit besluit;\nb) een ingedeelde inrichting of activiteit die uitsluitend tijdelijke inrichtingen of activiteiten omvat als vermeld in artikel 5.1.1, 11°, van het DABM, of de veranderingen daaraan;\nc) een ingedeelde inrichting of activiteit die vergunningsplichtig is geworden door aanvulling of wijziging van de indelingslijst;\nd) een verandering door wijziging of uitbreiding van een vergunningsplichtige ingedeelde inrichting of activiteit waarbij de aangevraagde verandering uitsluitend een indelingsrubriek van de derde klasse omvat;\ne) een verandering door uitbreiding van een vergunningsplichtige ingedeelde inrichting of activiteit waarbij de aangevraagde verandering uitsluitend tijdelijke inrichtingen of activiteiten omvat als vermeld in artikel 5.1.1, 11°, van het DABM."},{"id":"e3","sourceId":"flemish-permit-government-decree-2015","passageId":"p-69895b3f44ba44374f4103b1","versionId":"1406270","versionStart":"2020-10-23","quote":"2° in geval van een project dat uitsluitend betrekking heeft op vergunningsplichtige stedenbouwkundige handelingen, het verkavelen van gronden of de bijstelling van een omgevingsvergunning voor het verkavelen van gronden : de projecten, vermeld in artikel 13 van dit besluit, of veranderingen daaraan;"},{"id":"e4","sourceId":"flemish-permit-government-decree-2015","passageId":"p-69895b3f44ba44374f4103b1","versionId":"1406270","versionStart":"2020-10-23","quote":"5° in geval van een project dat betrekking heeft op minstens twee van de vergunningsplichten, vermeld in artikel 5, 1°, van het decreet van 25 april 2014 : de projecten, vermeld in artikel 14 van dit besluit, of veranderingen eraan."}],"actor":{"text":"Permit applicant and competent authority for an environmental permit application in Flanders.","evidenceIds":["e1"]},"action":{"text":"Apply the simplified permit procedure to the listed categories of applications instead of the ordinary procedure.","evidenceIds":["e1"]},"conditions":[{"text":"For projects only about the operation of classified installations: limited changes (art. 12), installations consisting only of temporary installations or activities and changes to them, installations that became subject to a permit through a change of the classification list, changes adding only a class 3 rubric, and extensions consisting only of temporary installations.","evidenceIds":["e2"]},{"text":"For projects only about urban-planning works, parcelling of land or adjusting a parcelling permit: the projects listed in art. 13 or changes to them.","evidenceIds":["e3"]},{"text":"For projects combining at least two permit duties of art. 5, 1°, of the decree of 25 April 2014: the projects listed in art. 14 or changes to them.","evidenceIds":["e4"]}],"exceptions":[{"text":"The application of art. 17, §§ 3 and 4, of the decree of 25 April 2014 is preserved; those paragraphs were not read for this proposition.","evidenceIds":["e1"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Flemish Government decree of 27 November 2015 implementing the Environmental Permit Decree of 25 April 2014 (SHA-256 e59bf004…); art. 11 is shown in its version from 23 October 2020. Whether that text is still the version in force on 9 December 2026, and any later amendment, was not verified.","Points 3° (retail of at most 20,000 m²) and 4° (vegetation changes) of the article are not restated here. Art. 14 (mixed projects) and art. 17 of the decree of 25 April 2014 were not read; DABM art. 5.1.1, 11° (definition of temporary installations) was not checked.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-fda7d3ee-533a-48b4-973b-f492ba8f0040

- inputSha256: `fa19d761550cfc9d6357113580c84e5d11854ec468918ae81104820117e0c695`
- dependencyDigests: `{}`
- passages: flemish-permit-government-decree-2015/p-5dacc4afd2541b163b4e696f (context), flemish-permit-government-decree-2015/p-88a64c4a9ca61c7bc4baa5e4 (cited), flemish-permit-government-decree-2015/p-a4e8f44ff7cf038b07219e43 (cited), flemish-permit-government-decree-2015/p-3251a060db8bd37f70862c11 (cited), flemish-permit-government-decree-2015/p-de682da48f662371f2f96359 (cited), flemish-permit-government-decree-2015/p-7ee9afad90facb1f3318e1bd (cited), flemish-permit-government-decree-2015/p-c0dc845b480bb675770c833f (cited), flemish-permit-government-decree-2015/p-e85be1157b0ea4657f16c6c1 (context), flemish-notification-acts-amendment-decree-2026-02-06/p-5f68d6e509e12ec7bbdb15f5 (context), flemish-notification-acts-amendment-decree-2026-02-06/p-afd5d0d1695cfe9152320d03 (cited), flemish-notification-acts-amendment-decree-2026-02-06/p-da3d76fae107b527d3539c12 (cited), flemish-notification-acts-amendment-decree-2026-02-06/p-c3d01c53412c531904c2cdf5 (cited), flemish-notification-acts-amendment-decree-2026-02-06/p-fdaea196e15016d3124e004a (context)

```json
{"schemaVersion":"1.1.0","id":"lk-fda7d3ee-533a-48b4-973b-f492ba8f0040","kind":"threshold","title":"Omgevingsvergunningsbesluit addenda B35 and B36 (notification in seaport areas, version from 3 November 2026), quoting art. 5 §§ 1, 2 and 4 of the notification decree (an article repealed from 1 March 2026 by the government decree of 6 February 2026; the same acts are now permit-free under arts. 4.1, 4.2 and 4.4 of the permit-free acts decree): in the seaports of Ostend, Zeebrugge, Ghent and Antwerp, constructions other than buildings or paving serving existing industry may be notified instead of permitted if within 50 m of a permitted building or paving, at most 20 m high, at most 300 m² together with other exempt and notified constructions, at least 30 m from residential and spatially vulnerable areas and 5 m from all boundaries, without reducing access for emergency vehicles; paving may be notified within 50 m, with a special or spatial implementation plan, at most 500 m² and 100% of the permitted paving area, at least 10 m from residential and spatially vulnerable areas and 3 m from boundaries","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-permit-government-decree-2015","passageId":"p-88a64c4a9ca61c7bc4baa5e4","versionId":"1552757","versionStart":"2026-11-03","quote":"ART. 5. §1. Voor de plaatsing van constructies wordt de vergunningsplicht vervangen door een verplichte melding als aan al de volgende voorwaarden voldaan is:\n1° het betreft geen gebouwen of verhardingen;\n2° de constructies staan in functie van de bestaande industrie en bedrijvigheid;\n3° de constructies worden opgericht binnen een straal van vijftig meter van een hoofdzakelijk vergund of vergund geacht gebouw of hoofdzakelijk vergund of vergund geachte verharding;\n4° de constructies zijn niet hoger dan twintig meter;\n5° de van vergunning vrijgestelde en gemelde constructies samen zijn niet groter dan 300 vierkante meter;"},{"id":"e2","sourceId":"flemish-permit-government-decree-2015","passageId":"p-88a64c4a9ca61c7bc4baa5e4","versionId":"1552757","versionStart":"2026-11-03","quote":"a) dertig meter van een woongebied in de ruime zin en van een ruimtelijk kwetsbaar gebied, niet zijnde parkgebied;\nb) vijf meter van alle perceelsgrenzen;\n7° de bereikbaarheid voor hulpdienstvoertuigen met inbegrip van brandweerwagens mag niet verminderd worden."},{"id":"e3","sourceId":"flemish-permit-government-decree-2015","passageId":"p-a4e8f44ff7cf038b07219e43","versionId":"1552757","versionStart":"2026-11-03","quote":"1° ze liggen binnen de grenzen van de zeehavens van Oostende, Zeebrugge, Gent en Antwerpen, zoals afgebakend in een ruimtelijk uitvoeringsplan of bij gebrek daaraan, afgebakend conform artikel 3 van het decreet van 2 maart 1999 houdende het beleid en het beheer van de zeehavens;\n2° ze liggen niet voor de rooilijn;\n3° ze gaan niet gepaard met een ontbossing;\n4° ze zijn niet strijdig met stedenbouwkundige voorschriften."},{"id":"e4","sourceId":"flemish-permit-government-decree-2015","passageId":"p-de682da48f662371f2f96359","versionId":"1552757","versionStart":"2026-11-03","quote":"ART. 5. §2. Voor het aanleggen of uitbreiden van verhardingen wordt de vergunningsplicht vervangen door een verplichte melding als aan al de volgende voorwaarden voldaan is:\n1° de verhardingen staan in functie van de bestaande industrie en bedrijvigheid;\n2° voor de plaats waar de verhardingen worden aangelegd bestaat een bijzonder plan van aanleg of ruimtelijk uitvoeringsplan;\n3° de verhardingen worden opgericht binnen een straal van vijftig meter van een hoofdzakelijk vergund of vergund geacht gebouw of hoofdzakelijk vergund of vergund geachte verharding;"},{"id":"e5","sourceId":"flemish-permit-government-decree-2015","passageId":"p-de682da48f662371f2f96359","versionId":"1552757","versionStart":"2026-11-03","quote":"4° de grondoppervlakte van de van vergunning vrijgestelde en gemelde verhardingen samen is niet groter dan 500 vierkante meter en maximaal 100 percent van de reeds vergunde grondoppervlakte van de verharding;\n5° de verhardingen liggen op minstens:\na) tien meter van een woongebied in de ruime zin en van een ruimtelijk kwetsbaar gebied, niet zijnde parkgebied;\nb) drie meter van alle perceelsgrenzen"},{"id":"e6","sourceId":"flemish-permit-government-decree-2015","passageId":"p-3251a060db8bd37f70862c11","versionId":"1552757","versionStart":"2026-11-03","quote":"Nee. De constructie mag niet gemeld worden."},{"id":"e7","sourceId":"flemish-permit-government-decree-2015","passageId":"p-c0dc845b480bb675770c833f","versionId":"1552757","versionStart":"2026-11-03","quote":"Deze afstand moet minstens 10 meter bedragen."},{"id":"e8","sourceId":"flemish-permit-government-decree-2015","passageId":"p-7ee9afad90facb1f3318e1bd","versionId":"1552757","versionStart":"2026-11-03","quote":"De grondoppervlakte van de vergunningsvrije en gemelde verhardingen samen is maximaal 100 percent van de reeds vergunde grondoppervlakte van de verhardingen."},{"id":"e9","sourceId":"flemish-notification-acts-amendment-decree-2026-02-06","passageId":"p-afd5d0d1695cfe9152320d03","versionId":"1539361","versionStart":"2026-03-01","quote":"2° artikel 5, vervangen bij het besluit van de Vlaamse Regering van 15 juli 2016."},{"id":"e10","sourceId":"flemish-notification-acts-amendment-decree-2026-02-06","passageId":"p-da3d76fae107b527d3539c12","versionId":"1539362","versionStart":"2026-03-01","quote":"Handelingen die gemeld zijn vóór de datum van inwerkingtreding van dit besluit, worden behandeld op grond van de procedureregels die geldig waren op de datum van de melding van die handelingen."},{"id":"e11","sourceId":"flemish-notification-acts-amendment-decree-2026-02-06","passageId":"p-c3d01c53412c531904c2cdf5","versionId":"1539363","versionStart":"2026-03-01","quote":"Dit besluit treedt in werking op 1 maart 2026."}],"actor":{"text":"Person notifying constructions or paving serving existing industry in a seaport area.","evidenceIds":["e1","e4"]},"action":{"text":"Uses the notification route instead of a permit only if all listed conditions are met.","evidenceIds":["e1","e4","e6"]},"conditions":[{"text":"Location inside the seaport boundaries of Ostend, Zeebrugge, Ghent or Antwerp, not in front of the building line, no deforestation, not contrary to planning rules.","evidenceIds":["e3"]},{"text":"Constructions: not buildings or paving, within 50 m of a permitted building or paving, at most 20 m high, at most 300 m² with other exempt and notified constructions, 30 m from residential and vulnerable areas and 5 m from boundaries, access for emergency vehicles maintained.","evidenceIds":["e1","e2","e6"]},{"text":"Paving: special or spatial implementation plan exists, within 50 m, at most 500 m² and 100% of the permitted paving area, 10 m from residential and vulnerable areas, 3 m from boundaries.","evidenceIds":["e4","e5","e7","e8"]}],"exceptions":[{"text":"Art. 5 of the notification decree was repealed by art. 2 of the Flemish Government decree of 6 February 2026, in force 1 March 2026, so the notification route printed by the form no longer exists for notifications from that date; acts notified before 1 March 2026 are handled under the procedural rules valid on the date of notification. The form text is kept here as the history of those conditions.","evidenceIds":["e9","e10","e11"]}],"quantities":[{"text":"Constructions: 50 m, 20 m, 300 m², 30 m, 5 m. Paving: 50 m, 500 m², 100%, 10 m, 3 m.","evidenceIds":["e1","e2","e5"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Flemish Government decree of 27 November 2015 implementing the Environmental Permit Decree (Omgevingsvergunningsbesluit, SHA-256 e59bf004…); the quoted text is form text (application or notification form and addenda) included in that consolidation, mechanically labelled by the index, in the version dated from 3 November 2026. Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","The quoted text is part of an official form and its addenda; it states what an application or notification must contain and summarises other rules. The underlying obligations sit in the Environmental Permit Decree, VLAREM, the notification and exemption decrees and other instruments that were not checked here.","The form quotes art. 5 §§ 1, 2 and 4 of the notification decree ('meldingsbesluit'). In the archived Justel text of the notification decree of 16 July 2010 (flemish-notification-acts-decree-2010-07-16, text updated to 26 February 2026) arts. 2 to 5 are marked repealed by the Flemish Government decree of 6 February 2026 with effect from 1 March 2026 (see lk-72979cee-72b3-41bc-a522-72c4120461fc). These form versions, dated from 3 November 2026, still print the article as an extract from that decree. Since 10 December 2026 the repealing decree is archived (flemish-notification-acts-amendment-decree-2026-02-06) and summarised in lk-72979cee-72b3-41bc-a522-72c4120461fc: arts. 2 to 5 of the notification decree are repealed from 1 March 2026 (acts notified before that date are handled under the procedural rules valid on the date of notification). The seaport acts of old art. 5 are now only exempt, under arts. 4.1, 4.2 and 4.4 of the permit-free acts decree (Codex Vlaanderen version from 1 March 2026), whose seaport limits for constructions (50 m, 20 m, 300 m² per project zone, 30 m and 5 m) and paving (50 m, 500 m² per project zone and 100%, 10 m and 3 m) match the figures of these forms; the forms' notification route is outdated and these conditions now matter only as exemption conditions, under the wording of arts. 4.1 to 4.4, not of the form. Art. 4.4 of the permit-free acts decree (Codex Vlaanderen version from 24 August 2024) sets general conditions that differ from old art. 5, § 4 as printed by the form: the acts lie in an industrial area in the broad sense, not in front of the building line and not in a zone of the ecological infrastructure network, involve no deforestation, do not conflict with planning prescriptions, and the rainwater falling on them is not drained off the site. The limits of arts. 4.1 to 4.4 outside seaport areas are in lk-2e8a6068-877a-4b31-9d1f-92be269b39e1.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-permit-government-decree-2015 p-69895b3f44ba44374f4103b1 (cited by lk-409a84c2-8771-48a0-abe4-1012f1839c5d, lk-f3d8d795-30e2-4864-9cbd-37810a49e1e6)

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

### flemish-permit-government-decree-2015 p-f3c4c9293170448c0da47777 (cited by lk-409a84c2-8771-48a0-abe4-1012f1839c5d, lk-f3d8d795-30e2-4864-9cbd-37810a49e1e6)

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

### flemish-permit-government-decree-2015 p-2a39630564231c3c48a68b3d (context by lk-409a84c2-8771-48a0-abe4-1012f1839c5d, lk-f3d8d795-30e2-4864-9cbd-37810a49e1e6)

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

### flemish-permit-government-decree-2015 p-8671cdd393691dcf5bedd2f9 (context by lk-409a84c2-8771-48a0-abe4-1012f1839c5d)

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

### flemish-permit-government-decree-2015 p-bd9ae08de058341ce75ba672 (context by lk-aa9d66ab-4b3b-401e-9a72-f9e53e965275)

```text
Het departement houdt een lijst bij van de dagen waarop zich een algemene technische storing voordoet.
Het departement publiceert onmiddellijk en uiterlijk de eerste werkdag nadat de storing zich voordoet de geactualiseerde lijst op zijn website en stelt de lijst ter beschikking op eenvoudig verzoek.
```

### flemish-permit-government-decree-2015 p-b29784a2079ea17dd06c4703 (cited by lk-aa9d66ab-4b3b-401e-9a72-f9e53e965275)

```text
In geval van een algemene technische storing tijdens een termijn van veertien dagen voor het begin van de volgende termijnen, worden die termijnen van twaalf respectievelijk zesendertig maanden verminderd met het aantal dagen van de algemene technische storing:
1° de termijn van twaalf maanden, vermeld in artikel 70, § 1, tweede lid, van het decreet van 25 april 2014;
2° de termijn van zesendertig maanden, vermeld in artikel 390, § 1, eerste lid, 1°, van het decreet van 25 april 2014.
Als in de veertien dagen voor het indienen van een verplicht digitaal in te dienen aanvraag, verzoek of melding zich gedurende een of meer al dan niet opeenvolgende dagen een algemene technische storing heeft voorgedaan en de indieningsdatum relevant is voor de bepaling van de toepasselijke regelgeving, wordt de aanvraag, het verzoek of de melding voor die regelgeving geacht te zijn ingediend op de dag die berekend is door van de dag van indiening het aantal dagen van de algemene technische storing af te trekken.
```

### flemish-permit-government-decree-2015 p-a54633c5e41619ccf46c035d (context by lk-aa9d66ab-4b3b-401e-9a72-f9e53e965275)

```text
Als zich tijdens het behandelen van een aanvraag, een verzoek, een melding of een beroep gedurende een of meer dagen een algemene technische storing heeft voorgedaan, worden alle advies- en beslissingstermijnen, vermeld in het decreet van 25 april 2014 en dit besluit, opgeschort op de dag of de dagen van de algemene technische storing.
De termijn van het openbaar onderzoek wordt ook opgeschort op de dag of de dagen van de algemene technische storing.
De termijn voor het indienen van beroepen wordt niet opgeschort.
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

### flemish-permit-government-decree-2015 p-8e49e2fdd7189641472349cd (cited by lk-ebfae28d-403c-4852-811e-d870e1d36c90)

```text
§ 1. Als de bevoegde overheid, vermeld in artikel 15 van het decreet van 25 april 2014, conform artikel 92 van het voormelde decreet het initiatief neemt om de omgevingsvergunning te schorsen of op te heffen wat betreft de exploitatie van een ingedeelde inrichting of activiteit, brengt het bevoegde bestuur de vergunninghouder of exploitant daarvan met een beveiligde zending op de hoogte.
De vergunninghouder of exploitant wordt gehoord op zijn verzoek.
```

### flemish-permit-government-decree-2015 p-b6561b7c92b9a03e699f2d70 (cited by lk-ebfae28d-403c-4852-811e-d870e1d36c90)

```text
§ 2. Op dezelfde dag als de verzending van de kennisgeving, vermeld in paragraaf 1, vraagt het bevoegde bestuur het advies van het adviserend schepencollege en de toezichthouder die conform titel XVI van het DABM bevoegd is, over het voornemen om de omgevingsvergunning volledig of gedeeltelijk te schorsen of op te heffen wat betreft de exploitatie van een ingedeelde inrichting of activiteit.
In afwijking van het eerste lid wordt het adviserend schepencollege niet om advies gevraagd als het betrokken college van burgemeester en schepenen conform artikel 15 van het decreet van 25 april 2014 de bevoegde overheid is.
Het adviserend schepencollege en de toezichthouder, vermeld in het eerste lid, verlenen hun advies over het voornemen om de omgevingsvergunning volledig of gedeeltelijk te schorsen of op te heffen binnen een vervaltermijn van zestig dagen, samen met een eensluidend verklaard afschrift van de processen-verbaal van vaststelling van de overtredingen die door hen of in hun opdracht zijn opgesteld.
Artikel 29 van het decreet van 25 april 2014 is van overeenkomstige toepassing.
```

### flemish-permit-government-decree-2015 p-e256c483881efc18fcf677f8 (cited by lk-ebfae28d-403c-4852-811e-d870e1d36c90)

```text
§ 3. De bevoegde overheid neemt binnen honderdtwintig dagen na de verzending van de kennisgeving, vermeld in paragraaf 1, een beslissing over de al dan niet volledige of gedeeltelijke opheffing of schorsing van de omgevingsvergunning.
```

### flemish-permit-government-decree-2015 p-9fa2d95477bbc858edeb0161 (cited by lk-ebfae28d-403c-4852-811e-d870e1d36c90)

```text
§ 4. Het bevoegde bestuur brengt met een beveiligde zending uiterlijk tien dagen na de datum waarop de beslissing is genomen, de volgende personen en instanties op de hoogte van de beslissing :
1° de vergunninghouder of exploitant;
2° de toezichthouder, vermeld in paragraaf 2, eerste lid;
3° het betrokken college van burgemeester en schepenen, tenzij het zelf de beslissing heeft genomen.
```

### flemish-permit-government-decree-2015 p-0cc569bcb54a1e445965f012 (cited by lk-ebfae28d-403c-4852-811e-d870e1d36c90)

```text
§ 1. Tenzij de beslissing tot schorsing of opheffing van de omgevingsvergunning door de Vlaamse Regering is genomen, kan de vergunninghouder of exploitant tegen de beslissing beroep instellen bij de Vlaamse Regering.
Het beroep schorst de beslissing.
```

### flemish-permit-government-decree-2015 p-4f23ea3a9853dc35f18ea663 (cited by lk-ebfae28d-403c-4852-811e-d870e1d36c90)

```text
§ 2. Het beroep, vermeld in paragraaf 1, wordt met een beveiligde zending bij de Vlaamse Regering, vertegenwoordigd door de Vlaamse minister, bevoegd voor het leefmilieu, ingediend binnen een vervaltermijn van dertig dagen, die ingaat op de dag na de dag van kennisgeving, vermeld in artikel 134, § 4.
```

### flemish-permit-government-decree-2015 p-a18d6d13d01672b3aead957f (context by lk-ebfae28d-403c-4852-811e-d870e1d36c90)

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

### flemish-permit-government-decree-2015 p-b0f919ad534ef7c1f2d75367 (context by lk-ebfae28d-403c-4852-811e-d870e1d36c90)

```text
§ 3. Voor de behandeling, de beslissing en de bekendmaking van de beslissing over het beroep zijn de bepalingen van artikel 110 tot en met artikel 114 van overeenkomstige toepassing.
```

### flemish-permit-government-decree-2015 p-6e3e9fa2ff25eccdc9acf570 (context by lk-ed8ae202-ff5c-4f9e-9767-262677b59fc7)

```text
1. Algemene projectgegevens
1.1 Vul de identificatiegegevens van het project in.
projectnaam
eigen referentie
1.2 Waarop heeft het project betrekking?
U kunt een of meer hokjes aankruisen. Als het project elementen bevat die onderworpen zijn aan verschillende meldingsplichten en die aspecten onlosmakelijk met elkaar verbonden zijn, wordt de melding ingediend voor de aspecten in kwestie gezamenlijk
de uitvoering van stedenbouwkundige handelingen. Vul hiervoor onderdeel 2 in.
de exploitatie van een ingedeelde inrichting of activiteit. Vul hiervoor onderdeel 3 in.
1.3 Teken het situeringsplan volgens de richtlijnen, vermeld in addendum A1, en voeg het als bijlage A1 bij dit formulier.
```

### flemish-permit-government-decree-2015 p-c93b136aacede46842d8cb1f (cited by lk-ed8ae202-ff5c-4f9e-9767-262677b59fc7)

```text
2. Gegevens van de stedenbouwkundige handelingen
U vult dit onderdeel in als uw aanvraag betrekking heeft op de uitvoering van stedenbouwkundige handelingen.
2.1 Welke stedenbouwkundige handelingen wil u melden?
De stedenbouwkundige handelingen die gemeld kunnen worden zijn opgesomd in enerzijds de Vlaamse Codex Ruimtelijke Ordening en anderzijds het besluit van de Vlaamse Regering (BVR) van 16 juli 2010. De mogelijkheden worden hieronder bondig samengevat.
a) ondergeschikte wooneenheid: het maken van een ondergeschikte wooneenheid in of bij een woning
zorgwonen: het maken van een ondergeschikte wooneenheid in of bij een woning. Zorgwonen betreft een vorm van wonen met het oog op:
1) de huisvesting van ten hoogste twee personen, waarvan ten minste één persoon 65 jaar of ouder is;
2) de huisvesting van ten hoogste twee personen, waarvan ten minste één persoon die zorgbehoevend is. Een zorgbehoevende persoon is een persoon met een handicap, een persoon die in aanmerking komt voor een zorgbudget voor zwaar zorgbehoevenden, een zorgbudget voor ouderen met een zorgnood of een basisondersteuningsbudget als vermeld in artikel 4, eerste lid, 1°, 2° en 3°, van het decreet van 18 mei 2018 houdende de Vlaamse sociale bescherming, of een persoon die behoefte heeft aan ondersteuning om zich in zijn thuismilieu te kunnen handhaven. De kinderen ten laste van de zorgbehoevende persoon worden niet meegerekend bij het bepalen van het maximum van twee personen;
3) de huisvesting van de zorgverlener als de personen, vermeld in punt 1) of 2), gehuisvest blijven in de hoofdwooneenheid;
De eigendom, of ten minste de blote eigendom, op enerzijds de hoofdwooneenheid en anderzijds de ondergeschikte wooneenheid, of de grond waarop die ondergeschikte wooneenheid tijdelijk wordt geplaatst, berust bij dezelfde titularis of titularissen.
Vul voor elk gebouw addendum B39 in en voeg het als bijlage B39 bij dit formulier.
de tijdelijke (maximaal 3 jaar per goed) creatie van een ondergeschikte wooneenheid met het oog op het huisvesten van hetzij asielzoekers en vluchtelingen, hetzij burgers wiens woning onbewoonbaar is geworden door onvoorziene omstandigheden (BVR artikel 5/1, §1).
Vul voor elk gebouw addendum B39 in en voeg het als bijlage B39 bij dit formulier.
b) de beëindiging van het maken van een ondergeschikte wooneenheid
c) handelingen met stabiliteitswerken, waarbij
noch een vergunningsplichtige functiewijziging wordt doorgevoerd, noch het aantal woongelegenheden wordt gewijzigd,
en het fysiek bouwvolume en bouwoppervlakte ongewijzigd blijven.
binnen in gebouwen (BVR artikel 2).
Vul voor elk gebouw addendum B17 in en voeg het als bijlage B17 bij dit formulier.
aan zijgevels, achtergevels en daken van gebouwen (BVR artikel 3).
```

### flemish-permit-government-decree-2015 p-d1622ac9c89d841b30daeb5f (cited by lk-ed8ae202-ff5c-4f9e-9767-262677b59fc7)

```text
Vul voor elk gebouw addendum B17 in en voeg het als bijlage B17 bij dit formulier.
d) de oprichting van bijgebouwen die aangebouwd zijn aan de woning, waarbij
noch een vergunningsplichtige functiewijziging wordt doorgevoerd, noch het aantal woongelegenheden wordt gewijzigd,
en de totale oppervlakte van de bestaande en de op te richten aangebouwde bijgebouwen maximaal 40 vierkante meter bedraagt
en de gebouwen geplaatst worden in de zijtuin tot op 3 meter van de perceelsgrenzen of in de achtertuin tot op 2 meter van de perceelsgrenzen
en de hoogte beperkt is tot 4 meter.
Ook mag, als het hoofdgebouw is opgetrokken op of tegen de perceelsgrens, het aangebouwde bijgebouw opgetrokken worden op of tegen de perceelsgrens, tegen een bestaand aanpalend gebouw, als de bestaande scheidingsmuur niet gewijzigd wordt. De bouwdiepte van het nieuw op te richten aangebouwde bijgebouw overschrijdt de bouwdiepte van het aanpalende gebouw niet. (BVR artikel 4).
Vul voor elk bijgebouw addendum B38 in en voeg het als bijlage B38 bij dit formulier.
e) handelingen in zeehavengebied.
constructies (niet zijnde verhardingen of gebouwen) in zeehavengebied (BVR artikel 5, §1). Vul voor elke constructie addendum B35 in en voeg het als bijlage B35 bij dit formulier.
verhardingen in zeehavengebied (BVR artikel 5, §2). Vul voor elke verharding addendum B36 in en voeg het als bijlage B36 bij dit formulier.
gebouwen in zeehavengebied (BVR artikel 5, §3). Vul voor voor elk gebouw addendum B37 in en voeg het als bijlage B37 bij dit formulier.
f) het tijdelijk plaatsen van verplaatsbare constructies die voor bewoning kunnen worden gebruikt en het tijdelijk plaatsen van verplaatsbare constructies die aan deze bewoning aanverwante functies herbergen, door of in opdracht van de overheid, met het oog op het huisvesten van hetzij asielzoekers en vluchtelingen hetzij burgers wiens woning onbewoonbaar is geworden door onvoorziene omstandigheden (BVR artikel 5/2). Vul de volgende gegevens in.
m2 totale oppervlakte van de verplaatsbare constructies
aantal verplaatsbare constructies
g) andere handelingen, die enkel meldingsplichtig zijn op grond van een gemeentelijke stedenbouwkundige verordening
handelingen aan bijgebouwen. Vul addendum B18 in en voeg het als bijlage B18 bij dit formulier
niet overdekte lage constructies. Vul addendum B19 in en voeg het als bijlage B19 bij dit formulier
andere handelingen op en rond het gebouw. Dit kunnen onder meer zijn: de plaatsing van zonnepanelen of zonneboilers, schotelantennes, kleine windturbines, airco's, stacaravans of kleine tuinconstructies, of de opslag van materialen.Vul addendum B21 in en voeg het als bijlage B21 bij dit formulier
handelingen aan gevels en daken van gebouwen. Vul addendum B17 in en voeg het als bijlage B17 bij dit formulier
```

### flemish-permit-government-decree-2015 p-56635c8b4898ed410d004b82 (context by lk-ed8ae202-ff5c-4f9e-9767-262677b59fc7)

```text
handelingen binnen in gebouwen. Vul addendum B17 in en voeg het als bijlage B17 bij dit formulier
vellen van bomen of reliëfwijzigingen. Vul addendum B20 in en voeg het als bijlage B20 bij dit formulier
2.2 Bent u al begonnen met de uitvoering van de stedenbouwkundige handelingen die u nu meldt?
Ja, er is geen proces-verbaal opgesteld.
Ja, er is een proces-verbaal opgesteld. Vul de gegevens in van het proces-verbaal.
datum dag maand jaar
opsteller
Ja, er is een rechterlijke uitspraak gedaan. Vul de gegevens in van de rechterlijke uitspraak.
datum dag maand jaar
opsteller
nee
2.3 Ga na of de voorziene stedenbouwkundige handelingen geen problemen met zich meebrengen op het vlak van waterhuishouding.
Vul hiertoe addendum B25 in en voeg het als bijlage B25 bij dit formulier.
"
2.4 Voeg de plannen en de documenten over de stedenbouwkundige handelingen bij dit formulier. Maak het dossier op volgens het van toepassing zijnde normenboek, dat de Vlaamse administratie ter beschikking stelt. Voeg de plannen en documenten als bijlage B27.X bij dit formulier, waarbij u de X invult overeenkomstig het normenboek.
```

### flemish-notification-acts-amendment-decree-2026-02-06 p-5f68d6e509e12ec7bbdb15f5 (context by lk-ed8ae202-ff5c-4f9e-9767-262677b59fc7, lk-fda7d3ee-533a-48b4-973b-f492ba8f0040)

```text
In artikel 1 van het besluit van de Vlaamse Regering van 16 juli 2010 betreffende de meldingsplichtige handelingen ter uitvoering van de Vlaamse Codex Ruimtelijke Ordening worden punt 1° en 2° en punt 4° tot en met 9° opgeheven.
```

### flemish-notification-acts-amendment-decree-2026-02-06 p-afd5d0d1695cfe9152320d03 (cited by lk-ed8ae202-ff5c-4f9e-9767-262677b59fc7, lk-fda7d3ee-533a-48b4-973b-f492ba8f0040)

```text
In hetzelfde besluit worden de volgende artikelen opgeheven:
1° artikel 2 tot en met 4;
2° artikel 5, vervangen bij het besluit van de Vlaamse Regering van 15 juli 2016.
```

### flemish-notification-acts-amendment-decree-2026-02-06 p-da3d76fae107b527d3539c12 (cited by lk-ed8ae202-ff5c-4f9e-9767-262677b59fc7, lk-fda7d3ee-533a-48b4-973b-f492ba8f0040)

```text
Handelingen die gemeld zijn vóór de datum van inwerkingtreding van dit besluit, worden behandeld op grond van de procedureregels die geldig waren op de datum van de melding van die handelingen.
```

### flemish-notification-acts-amendment-decree-2026-02-06 p-c3d01c53412c531904c2cdf5 (cited by lk-ed8ae202-ff5c-4f9e-9767-262677b59fc7, lk-fda7d3ee-533a-48b4-973b-f492ba8f0040)

```text
Artikel 71 en 79 van het decreet van 17 mei 2024 houdende diverse bepalingen over omgeving, leefmilieu en natuur en ruimtelijke ordening treden in werking op de datum van de inwerkingtreding van dit besluit.
Dit besluit treedt in werking op 1 maart 2026.
```

### flemish-notification-acts-amendment-decree-2026-02-06 p-fdaea196e15016d3124e004a (context by lk-ed8ae202-ff5c-4f9e-9767-262677b59fc7, lk-fda7d3ee-533a-48b4-973b-f492ba8f0040)

```text
De Vlaamse minister, bevoegd voor de omgeving en de natuur, is belast met de uitvoering van dit besluit.
```

### flemish-permit-government-decree-2015 p-5dacc4afd2541b163b4e696f (context by lk-fda7d3ee-533a-48b4-973b-f492ba8f0040)

```text
Addendum B34 Advies hulpverleningszone (brandweer)
1
Voeg het vooradvies van de hulpverleningszone toe, in voorkomend geval aangevuld met een beschrijving van de wijze waarop u met de geformuleerde opmerkingen bent omgegaan.
```

### flemish-permit-government-decree-2015 p-88a64c4a9ca61c7bc4baa5e4 (cited by lk-fda7d3ee-533a-48b4-973b-f492ba8f0040)

```text
Addendum B35 Melding constructies in zeehavengebied (niet zijnde gebouwen of verhardingen)
1
Vul dit addendum in voor elke constructie waarop de melding betrekking heeft.
Uittreksel uit het meldingsbesluit:
ART. 5. §1. Voor de plaatsing van constructies wordt de vergunningsplicht vervangen door een verplichte melding als aan al de volgende voorwaarden voldaan is:
1° het betreft geen gebouwen of verhardingen;
2° de constructies staan in functie van de bestaande industrie en bedrijvigheid;
3° de constructies worden opgericht binnen een straal van vijftig meter van een hoofdzakelijk vergund of vergund geacht gebouw of hoofdzakelijk vergund of vergund geachte verharding;
4° de constructies zijn niet hoger dan twintig meter;
5° de van vergunning vrijgestelde en gemelde constructies samen zijn niet groter dan 300 vierkante meter;
6° de constructies liggen op minstens:
a) dertig meter van een woongebied in de ruime zin en van een ruimtelijk kwetsbaar gebied, niet zijnde parkgebied;
b) vijf meter van alle perceelsgrenzen;
7° de bereikbaarheid voor hulpdienstvoertuigen met inbegrip van brandweerwagens mag niet verminderd worden.
```

### flemish-permit-government-decree-2015 p-a4e8f44ff7cf038b07219e43 (cited by lk-fda7d3ee-533a-48b4-973b-f492ba8f0040)

```text
§4. De regeling, vermeld in de paragrafen 1, 2 en 3, geldt alleen als de handelingen voldoen aan al de volgende voorwaarden:
1° ze liggen binnen de grenzen van de zeehavens van Oostende, Zeebrugge, Gent en Antwerpen, zoals afgebakend in een ruimtelijk uitvoeringsplan of bij gebrek daaraan, afgebakend conform artikel 3 van het decreet van 2 maart 1999 houdende het beleid en het beheer van de zeehavens;
2° ze liggen niet voor de rooilijn;
3° ze gaan niet gepaard met een ontbossing;
4° ze zijn niet strijdig met stedenbouwkundige voorschriften.
2
Wat is de grondoppervlakte van de nieuwe constructie?
m2
3
Wat is de grondoppervlakte van de bestaande vergunningsvrije en gemelde constructies?
De grondoppervlakte van de vergunningsvrije en gemelde constructies samen is niet groter dan 300 vierkante meter.
m2
4
Wat is de afstand van de nieuwe constructie tot de dichtstbijzijnde perceelsgrens?
Deze afstand moet minstens 5 meter bedragen.
m
5
Wat is de afstand van de nieuwe constructie tot het dichtstbijzijnde woongebied in de ruime zin en tot een ruimtelijk kwetsbaar gebied, niet zijnde parkgebied?
Deze afstand moet minstens 30 meter bedragen.
m
```

### flemish-permit-government-decree-2015 p-3251a060db8bd37f70862c11 (cited by lk-fda7d3ee-533a-48b4-973b-f492ba8f0040)

```text
6
Wat is de hoogte van de nieuwe constructie?
De constructie mag niet hoger zijn dan 20 meter.
m
7
Ligt de nieuwe constructie volledig binnen een straal van 50 meter van een hoofdzakelijk vergund of vergund geacht gebouw of verharding?
Nee. De constructie mag niet gemeld worden.
Ja
```

### flemish-permit-government-decree-2015 p-de682da48f662371f2f96359 (cited by lk-fda7d3ee-533a-48b4-973b-f492ba8f0040)

```text
Addendum B36 Melding verhardingen in zeehavengebied
1
Vul dit addendum in voor elke verharding waarop de melding betrekking heeft.
Uittreksel uit het meldingsbesluit:
ART. 5. §2. Voor het aanleggen of uitbreiden van verhardingen wordt de vergunningsplicht vervangen door een verplichte melding als aan al de volgende voorwaarden voldaan is:
1° de verhardingen staan in functie van de bestaande industrie en bedrijvigheid;
2° voor de plaats waar de verhardingen worden aangelegd bestaat een bijzonder plan van aanleg of ruimtelijk uitvoeringsplan;
3° de verhardingen worden opgericht binnen een straal van vijftig meter van een hoofdzakelijk vergund of vergund geacht gebouw of hoofdzakelijk vergund of vergund geachte verharding;
4° de grondoppervlakte van de van vergunning vrijgestelde en gemelde verhardingen samen is niet groter dan 500 vierkante meter en maximaal 100 percent van de reeds vergunde grondoppervlakte van de verharding;
5° de verhardingen liggen op minstens:
a) tien meter van een woongebied in de ruime zin en van een ruimtelijk kwetsbaar gebied, niet zijnde parkgebied;
b) drie meter van alle perceelsgrenzen
```

### flemish-permit-government-decree-2015 p-7ee9afad90facb1f3318e1bd (cited by lk-fda7d3ee-533a-48b4-973b-f492ba8f0040)

```text
§4. De regeling, vermeld in de paragrafen 1, 2 en 3, geldt alleen als de handelingen voldoen aan al de volgende voorwaarden:
1° ze liggen binnen de grenzen van de zeehavens van Oostende, Zeebrugge, Gent en Antwerpen, zoals afgebakend in een ruimtelijk uitvoeringsplan of bij gebrek daaraan, afgebakend conform artikel 3 van het decreet van 2 maart 1999 houdende het beleid en het beheer van de zeehavens;
2° ze liggen niet voor de rooilijn;
3° ze gaan niet gepaard met een ontbossing;
4° ze zijn niet strijdig met stedenbouwkundige voorschriften.
2
Wat is de grondoppervlakte van de nieuwe verharding?
m2
3
Wat is de grondoppervlakte van de bestaande vergunningsvrije en gemelde verharding?
De grondoppervlakte van de vergunningsvrije en gemelde verhardingen samen is niet groter dan 500 vierkante meter.
m2
4
Wat is de grondoppervlakte van de bestaande vergunde en vergund geachte verharding?
De grondoppervlakte van de vergunningsvrije en gemelde verhardingen samen is maximaal 100 percent van de reeds vergunde grondoppervlakte van de verhardingen.
m2
5
Wat is de afstand van de nieuwe verharding tot de dichtstbijzijnde perceelsgrens?
Deze afstand moet minstens 3 meter bedragen.
m
```

### flemish-permit-government-decree-2015 p-c0dc845b480bb675770c833f (cited by lk-fda7d3ee-533a-48b4-973b-f492ba8f0040)

```text
6
Wat is de afstand van de nieuwe verharding tot het dichtstbijzijnde woongebied in de ruime zin en tot een ruimtelijk kwetsbaar gebied, niet zijnde parkgebied?
Deze afstand moet minstens 10 meter bedragen.
m
7
Ligt de nieuwe verharding volledig binnen een straal van 50 meter van een hoofdzakelijk vergund of vergund geacht gebouw of verharding?
Nee. De constructie mag niet gemeld worden.
Ja
```

### flemish-permit-government-decree-2015 p-e85be1157b0ea4657f16c6c1 (context by lk-fda7d3ee-533a-48b4-973b-f492ba8f0040)

```text
Addendum B37 Melding gebouwen in zeehavengebied
1
Vul dit addendum in voor elk gebouw waarop de melding betrekking heeft.
Uittreksel uit het meldingsbesluit:
ART. 5 §3. Voor het oprichten van gebouwen wordt de vergunningsplicht vervangen door een verplichte melding als aan al de volgende voorwaarden voldaan is:
1° het gebouw heeft de functie industrie en bedrijvigheid, staat in relatie tot de bestaande industrie en bedrijvigheid en betreft geen bedrijfswoning;
2° voor de plaats waar het gebouw wordt opgericht bestaat een bijzonder plan van aanleg of ruimtelijk uitvoeringsplan;
3° het gebouw ligt binnen een straal van vijftig meter van een hoofdzakelijk vergund of vergund geacht gebouw;
4° in het geval het gebouw aangebouwd wordt aan een bestaand, vergund geacht of vergund gebouw, blijven de voorwaarden met betrekking tot brandcompartimentering van toepassing; zoniet bedraagt de afstand tussen het gebouw en andere gebouwen minstens vijf meter;
5° de grondoppervlakte van de vergunningsvrije en gemelde gebouwen samen is niet groter dan 500 vierkante meter en maximaal 100 percent van de reeds vergunde grondoppervlakte van de gebouwen;
6° het gebouw ligt op minstens:
a) dertig meter van een woongebied in de ruime zin en van een ruimtelijk kwetsbaar gebied, niet zijnde parkgebied;
b) vijf meter van alle perceelsgrenzen;
7° het gebouw is niet hoger dan één bouwlaag en dan twintig meter;
8° de bereikbaarheid voor hulpdienstvoertuigen met inbegrip van brandweerwagens mag niet verminderd worden;
9° de brandbelasting van het gebouw bedraagt minder dan 350 MJ/m2.
```

