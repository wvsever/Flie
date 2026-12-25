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
  "seconds": 11.9,
  "detail": "run by the remote factory executor at 5799fa08152963ca262f0f36f023683f9c7cf215"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 6.8,
  "detail": "run by the remote factory executor at 5799fa08152963ca262f0f36f023683f9c7cf215"
 }
]
```

## lk-19fe197a-73fa-4052-b2f2-6faf6cd24217

- inputSha256: `6cc9ce238a2f87189702573d7050887581131b2575d7f4d7b42022075fb794d1`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-93aa58bf82172f74882bb71d (context), flemish-vlarem-ii-1995/p-e0aef514b6026299a0c0026b (cited), flemish-vlarem-ii-1995/p-5af6cfb3d03e79ae17c7e034 (context), flemish-vlarem-ii-1995/p-6d8fa7bc6ab0389cdf071752 (context), flemish-vlarem-ii-1995/p-d25580ed3c8f07b72ee4ba64 (cited), flemish-vlarem-ii-1995/p-a6e1e05f5b24ba14551f84e4 (cited), flemish-vlarem-ii-1995/p-4caf786bf97270becf1ac12d (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-945987c178061e6f5023bffc (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-3f4dac1c096c19567b1e9141 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-1ee20e5ed501a245ef32253b (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-9a7b82c57e34332381c34067 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-e3d8ec3d1a1e46e654697d0f (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-3da4e42ba44ebed6afd165d0 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-5f94ecf74dfc42f2e39a0f6a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-19fe197a-73fa-4052-b2f2-6faf6cd24217","kind":"obligation","title":"VLAREM II art. 5.39.0.2, 1° (classified steam installations, rubric 39): steam equipment and its accessories are built to a code of good practice and withstand the mechanical, thermal or chemical influences of use, confirmed by a certificate from a recognised environmental expert, a competent person or the manufacturer stating that they can be used safely within the operating conditions set by the operator","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e0aef514b6026299a0c0026b","quote":"Onverminderd de voorschriften van het Koninklijk Besluit van 18 oktober 1991 betreffende de stoomtoestellen met betrekking tot de arbeidsveiligheid dienen de stoomtoestellen te beantwoorden aan de volgende voorschriften:"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e0aef514b6026299a0c0026b","quote":"1° de toestellen en hun toebehoren zijn gebouwd volgens een code van goede praktijk, en weerstaan aan de mechani-sche, thermische of chemische invloeden die zij bij het gebruik kunnen ondergaan; dit wordt bevestigd door een attest afgeleverd door een milieudeskundige erkend in de discipline toestellen en installaties onder druk, een bevoegd persoon of door de constructeur; in deze attesten wordt ondubbelzinnig verklaard dat de toestellen veilig kunnen gebruikt worden binnen de door de exploitant vooropgestelde bedrijfsomstandigheden;"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d25580ed3c8f07b72ee4ba64","versionStart":"2014-10-04","quote":"§ 1. De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in ru-briek 39 van de indelingslijst."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a6e1e05f5b24ba14551f84e4","versionStart":"2014-10-04","quote":"§ 2. ..."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-3f4dac1c096c19567b1e9141","quote":"HOOFDSTUK 5.39. STOOMTOESTELLEN"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-3f4dac1c096c19567b1e9141","quote":"5.39.0.2. (... - ...)"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-e3d8ec3d1a1e46e654697d0f","versionStart":"2026-11-03","quote":"39. | Stoomtoestellen en warmwatertoestellen (vastgeplaatste) (begrippen overeenkomstig het koninklijk besluit van 18 oktober 1991 betreffende de stoomtoestellen)"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-e3d8ec3d1a1e46e654697d0f","versionStart":"2026-11-03","quote":"39.1. | andere stoomgeneratoren dan lagedrukstoomgeneratoren, met een individuele inhoud van:\n1° | 25 l tot en met 500 l"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-e3d8ec3d1a1e46e654697d0f","versionStart":"2026-11-03","quote":"39.2. | stoomvaten, met inbegrip van warmtewisselaars waarvan de primaire ruimte als stoomvat wordt beschouwd, met een individuele inhoud van:\n1° | 300 l tot en met 5000 l"},{"id":"e10","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-e3d8ec3d1a1e46e654697d0f","versionStart":"2026-11-03","quote":"39.3. | lagedrukstoomgeneratoren, met een individuele inhoud van 300 l of meer"},{"id":"e11","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-e3d8ec3d1a1e46e654697d0f","versionStart":"2026-11-03","quote":"39.4. | andere warmtewisselaars dan de warmtewisselaars, vermeld in rubriek 39.2, en de warmtewisselaars voor op een stoomdistributienet aangesloten woningen, met een individuele inhoud van de secundaire ruimte van:\n1° | 25 l tot en met 5000 l"},{"id":"e12","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-e3d8ec3d1a1e46e654697d0f","versionStart":"2026-11-03","quote":"39.5. | overige stoomtoestellen stoommachines (zuigermachines, turbines) met een totaal vermogen (het vermogen van de brander valt onder rubriek 43) van:"},{"id":"e13","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-3da4e42ba44ebed6afd165d0","versionStart":"2026-11-03","quote":"1° | 1 tot en met 100 MW | 2"},{"id":"e14","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-3da4e42ba44ebed6afd165d0","versionStart":"2026-11-03","quote":"39.6. | industriële installaties voor de productie van warm water met een totaal vermogen (het vermogen van de brander valt onder rubriek 43) van:\n1° | 1 tot en met 50 MW"},{"id":"e15","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-3da4e42ba44ebed6afd165d0","versionStart":"2026-11-03","quote":"39.7. | industriële installaties voor het transport van stoom of warm water (uitgezonderd de transportleidingen) met een totaal vermogen van:\n1° | 10 tot en met 200 kW"}],"actor":{"text":"Operator of a classified installation of rubric 39 (chapter 5.39, steam equipment). The article names no addressee; the operator is inferred from the nature of VLAREM II operating conditions.","evidenceIds":["e1","e3"]},"action":{"text":"Ensure that the equipment and its accessories are built to a code of good practice and withstand the mechanical, thermal or chemical influences they may undergo in use, and that this is confirmed by a certificate issued by an environmental expert recognised in the discipline of pressure equipment and installations (toestellen en installaties onder druk), by a competent person (bevoegd persoon) or by the manufacturer (constructeur); the certificate states unambiguously that the equipment can be used safely within the operating conditions laid down by the operator.","evidenceIds":["e2"]},"conditions":[{"text":"Chapter 5.39 applies to the installations of rubric 39 of the classification list (art. 5.39.0.1 § 1, version from 4 October 2014); the chapter is headed steam equipment (stoomtoestellen). § 2 of art. 5.39.0.1 is archived only as '...', so its content is unknown. Rubric 39 (annex 1, version from 3 November 2026) covers fixed steam and hot-water equipment, its terms following the royal decree of 18 October 1991 on steam equipment, in subrubrics 39.1 to 39.7, each with its own content or power thresholds.","evidenceIds":["e3","e4","e5","e7"]},{"text":"Lower limits of rubric 39 (version from 3 November 2026): steam generators other than low-pressure ones from 25 l each (39.1); steam vessels from 300 l each (39.2); low-pressure steam generators from 300 l each (39.3); other heat exchangers with a secondary space from 25 l each, not those for dwellings connected to a steam distribution network (39.4); steam engines from 1 MW in total (39.5); industrial installations for producing hot water from 1 MW in total (39.6) and for transporting steam or hot water, transport pipelines excepted, from 10 kW in total (39.7). Equipment below these limits, or that is not fixed, is not classified under rubric 39.","evidenceIds":["e7","e8","e9","e10","e11","e12","e13","e14","e15"]},{"text":"The requirement applies without prejudice to the royal decree of 18 October 1991 on steam equipment with regard to occupational safety.","evidenceIds":["e1"]}],"timing":[{"text":"The archived Codex lists art. 5.39.0.2 as one version without a recorded start or end date ('(... - ...)'), still listed in the copy with the versions in force on 13 December 2026. So the start of the article itself is not recorded; legalValidity gives the day from which all quoted parts are proven to apply together.","evidenceIds":["e1","e6"]}],"limitations":["Source: archived Codex Vlaanderen consolidation of VLAREM II (Flemish government decree of 1 June 1995). The text of art. 5.39.0.2 is identical in the archived copy with the versions in force on 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13). The Belgian Official Gazette text was not archived and not compared, so wording and dates rest on the publisher.","Art. 5.39.0.1 § 2 (version from 4 October 2014) is archived only as '...'; a possible exclusion or limit of the chapter scope is unknown.","Only the lower limits of subrubrics 39.1 to 39.7 are stated; the classes are not.","The royal decree of 18 October 1991 on steam equipment, to which art. 5.39.0.2 and rubric 39 refer, is not archived; its content and current status are unknown.","The article names no code of good practice and does not define 'competent person'; neither was read.","The other points of art. 5.39.0.2 are separate records: the siting requirement (lk-393727c5-5856-4a5a-8f89-1f8a4ef2bad0) and the use requirement (lk-d1755266-21f6-430e-b7cc-ba24f0f50168).","The register link (water management and groundwater extraction) is inherited from the original research and does not describe this subject; no better register entry was chosen.","Research proposition only; empty arrays do not establish the absence of conditions. Whether an installation is classified, its permit conditions and later changes must be checked before use. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-7016b71a-2f4a-42a2-af92-000000000077","evidenceIds":["e1"],"note":"Atomic successor: art. 5.39.0.2, point 1° (construction and certificate)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e7","e3","e8","e9","e10","e11","e12","e13","e14","e15"],"note":"Latest start among the quoted parts: rubric 39 of the classification list (annex 1 of VLAREM II) is archived in its version from 3 November 2026. The scope article 5.39.0.1 stands in its version from 4 October 2014. The archived text gives art. 5.39.0.2 no start date. There, articles amended after 2005 carry a dated version, so this wording appears to be older. That is an inference, not a recorded date. For the main rule the date is therefore later than strictly necessary."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex text shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-393727c5-5856-4a5a-8f89-1f8a4ef2bad0

- inputSha256: `7e7be2ea3cd7b37b19f1b16423c98923124509db1b8c4b900a77885bb041c06f`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-93aa58bf82172f74882bb71d (context), flemish-vlarem-ii-1995/p-e0aef514b6026299a0c0026b (cited), flemish-vlarem-ii-1995/p-5af6cfb3d03e79ae17c7e034 (context), flemish-vlarem-ii-1995/p-6d8fa7bc6ab0389cdf071752 (context), flemish-vlarem-ii-1995/p-d25580ed3c8f07b72ee4ba64 (cited), flemish-vlarem-ii-1995/p-a6e1e05f5b24ba14551f84e4 (cited), flemish-vlarem-ii-1995/p-4caf786bf97270becf1ac12d (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-945987c178061e6f5023bffc (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-3f4dac1c096c19567b1e9141 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-1ee20e5ed501a245ef32253b (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-9a7b82c57e34332381c34067 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-e3d8ec3d1a1e46e654697d0f (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-3da4e42ba44ebed6afd165d0 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-5f94ecf74dfc42f2e39a0f6a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-393727c5-5856-4a5a-8f89-1f8a4ef2bad0","kind":"obligation","title":"VLAREM II art. 5.39.0.2, 2° (classified steam installations, rubric 39): steam equipment is set up so that the danger to the neighbourhood is kept to a minimum","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e0aef514b6026299a0c0026b","quote":"Onverminderd de voorschriften van het Koninklijk Besluit van 18 oktober 1991 betreffende de stoomtoestellen met betrekking tot de arbeidsveiligheid dienen de stoomtoestellen te beantwoorden aan de volgende voorschriften:"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e0aef514b6026299a0c0026b","quote":"2° de stoomtoestellen dienen derwijze opgesteld dat het gevaar voor de buurt tot een minimum wordt beperkt;"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d25580ed3c8f07b72ee4ba64","versionStart":"2014-10-04","quote":"§ 1. De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in ru-briek 39 van de indelingslijst."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a6e1e05f5b24ba14551f84e4","versionStart":"2014-10-04","quote":"§ 2. ..."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-3f4dac1c096c19567b1e9141","quote":"HOOFDSTUK 5.39. STOOMTOESTELLEN"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-3f4dac1c096c19567b1e9141","quote":"5.39.0.2. (... - ...)"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-e3d8ec3d1a1e46e654697d0f","versionStart":"2026-11-03","quote":"39. | Stoomtoestellen en warmwatertoestellen (vastgeplaatste) (begrippen overeenkomstig het koninklijk besluit van 18 oktober 1991 betreffende de stoomtoestellen)"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-e3d8ec3d1a1e46e654697d0f","versionStart":"2026-11-03","quote":"39.1. | andere stoomgeneratoren dan lagedrukstoomgeneratoren, met een individuele inhoud van:\n1° | 25 l tot en met 500 l"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-e3d8ec3d1a1e46e654697d0f","versionStart":"2026-11-03","quote":"39.2. | stoomvaten, met inbegrip van warmtewisselaars waarvan de primaire ruimte als stoomvat wordt beschouwd, met een individuele inhoud van:\n1° | 300 l tot en met 5000 l"},{"id":"e10","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-e3d8ec3d1a1e46e654697d0f","versionStart":"2026-11-03","quote":"39.3. | lagedrukstoomgeneratoren, met een individuele inhoud van 300 l of meer"},{"id":"e11","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-e3d8ec3d1a1e46e654697d0f","versionStart":"2026-11-03","quote":"39.4. | andere warmtewisselaars dan de warmtewisselaars, vermeld in rubriek 39.2, en de warmtewisselaars voor op een stoomdistributienet aangesloten woningen, met een individuele inhoud van de secundaire ruimte van:\n1° | 25 l tot en met 5000 l"},{"id":"e12","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-e3d8ec3d1a1e46e654697d0f","versionStart":"2026-11-03","quote":"39.5. | overige stoomtoestellen stoommachines (zuigermachines, turbines) met een totaal vermogen (het vermogen van de brander valt onder rubriek 43) van:"},{"id":"e13","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-3da4e42ba44ebed6afd165d0","versionStart":"2026-11-03","quote":"1° | 1 tot en met 100 MW | 2"},{"id":"e14","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-3da4e42ba44ebed6afd165d0","versionStart":"2026-11-03","quote":"39.6. | industriële installaties voor de productie van warm water met een totaal vermogen (het vermogen van de brander valt onder rubriek 43) van:\n1° | 1 tot en met 50 MW"},{"id":"e15","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-3da4e42ba44ebed6afd165d0","versionStart":"2026-11-03","quote":"39.7. | industriële installaties voor het transport van stoom of warm water (uitgezonderd de transportleidingen) met een totaal vermogen van:\n1° | 10 tot en met 200 kW"}],"actor":{"text":"Operator of a classified installation of rubric 39 (chapter 5.39, steam equipment). The article names no addressee; the operator is inferred from the nature of VLAREM II operating conditions.","evidenceIds":["e1","e3"]},"action":{"text":"Set up the steam equipment in such a way that the danger to the neighbourhood is kept to a minimum.","evidenceIds":["e2"]},"conditions":[{"text":"Chapter 5.39 applies to the installations of rubric 39 of the classification list (art. 5.39.0.1 § 1, version from 4 October 2014); the chapter is headed steam equipment (stoomtoestellen). § 2 of art. 5.39.0.1 is archived only as '...', so its content is unknown. Rubric 39 (annex 1, version from 3 November 2026) covers fixed steam and hot-water equipment, its terms following the royal decree of 18 October 1991 on steam equipment, in subrubrics 39.1 to 39.7, each with its own content or power thresholds.","evidenceIds":["e3","e4","e5","e7"]},{"text":"Lower limits of rubric 39 (version from 3 November 2026): steam generators other than low-pressure ones from 25 l each (39.1); steam vessels from 300 l each (39.2); low-pressure steam generators from 300 l each (39.3); other heat exchangers with a secondary space from 25 l each, not those for dwellings connected to a steam distribution network (39.4); steam engines from 1 MW in total (39.5); industrial installations for producing hot water from 1 MW in total (39.6) and for transporting steam or hot water, transport pipelines excepted, from 10 kW in total (39.7). Equipment below these limits, or that is not fixed, is not classified under rubric 39.","evidenceIds":["e7","e8","e9","e10","e11","e12","e13","e14","e15"]},{"text":"The requirement applies without prejudice to the royal decree of 18 October 1991 on steam equipment with regard to occupational safety.","evidenceIds":["e1"]}],"timing":[{"text":"The archived Codex lists art. 5.39.0.2 as one version without a recorded start or end date ('(... - ...)'), still listed in the copy with the versions in force on 13 December 2026. So the start of the article itself is not recorded; legalValidity gives the day from which all quoted parts are proven to apply together.","evidenceIds":["e1","e6"]}],"limitations":["Source: archived Codex Vlaanderen consolidation of VLAREM II (Flemish government decree of 1 June 1995). The text of art. 5.39.0.2 is identical in the archived copy with the versions in force on 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13). The Belgian Official Gazette text was not archived and not compared, so wording and dates rest on the publisher.","Art. 5.39.0.1 § 2 (version from 4 October 2014) is archived only as '...'; a possible exclusion or limit of the chapter scope is unknown.","Only the lower limits of subrubrics 39.1 to 39.7 are stated; the classes are not.","The royal decree of 18 October 1991 on steam equipment, to which art. 5.39.0.2 and rubric 39 refer, is not archived; its content and current status are unknown.","The article sets no distance or other measure for the siting.","The other points of art. 5.39.0.2 are separate records: the construction and certificate requirement (lk-19fe197a-73fa-4052-b2f2-6faf6cd24217) and the use requirement (lk-d1755266-21f6-430e-b7cc-ba24f0f50168).","The register link (water management and groundwater extraction) is inherited from the original research and does not describe this subject; no better register entry was chosen.","Research proposition only; empty arrays do not establish the absence of conditions. Whether an installation is classified, its permit conditions and later changes must be checked before use. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-7016b71a-2f4a-42a2-af92-000000000077","evidenceIds":["e1"],"note":"Atomic successor: art. 5.39.0.2, point 2° (siting)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e7","e3","e8","e9","e10","e11","e12","e13","e14","e15"],"note":"Latest start among the quoted parts: rubric 39 of the classification list (annex 1 of VLAREM II) is archived in its version from 3 November 2026. The scope article 5.39.0.1 stands in its version from 4 October 2014. The archived text gives art. 5.39.0.2 no start date. There, articles amended after 2005 carry a dated version, so this wording appears to be older. That is an inference, not a recorded date. For the main rule the date is therefore later than strictly necessary."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex text shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-39a18eb7-bd0d-47df-bf9e-370cb8d51c17

- inputSha256: `43ffeb4035f6208c268200ac4dc4029759b7fb9706b0f413fe69ba1282743e6b`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-6d7defa094e03fc58186a852 (context), flemish-vlarem-ii-1995/p-39a18eb7bd0d77dfff9e370c (cited), flemish-vlarem-ii-1995/p-9de2a19ac784b853f319af85 (context), flemish-vlarem-ii-1995/p-ddf2acf31cd476ccdc04d058 (context), flemish-vlarem-ii-1995/p-1991621b8bbbadb164d30096 (cited), flemish-vlarem-ii-1995/p-06bc6914fb616f546c4d46ce (context), flemish-vlarem-ii-1995/p-67fbec7900d5186c672d2cd9 (context), flemish-vlarem-ii-1995/p-16a809f212b3d35a4fe16c72 (cited), flemish-vlarem-ii-1995/p-955c4ae9f76315cbd948e178 (cited), flemish-vlarem-ii-1995/p-e2bda0b5ecc44a133874b14b (cited), flemish-vlarem-ii-1995/p-6c5e2a5a45a94fd15d9c439f (context), flemish-vlarem-ii-1995/p-0ea7cff5a3afff391dca60bd (context), flemish-vlarem-ii-1995/p-e3b259889d8b41eb4b62671d (cited), flemish-vlarem-ii-1995/p-7d34be821ce8d29350b201c6 (cited), flemish-vlarem-ii-1995/p-852f8f42f3baea0ce0d8755e (context), flemish-vlarem-ii-1995/p-fcebffe9350b082143817be9 (cited), flemish-vlarem-ii-1995/p-8e17f33505cf159ab6990cfa (context), flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03/p-4bc47cd66237cba60e49a3bd (context), flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03/p-f37a045ffd60f80f30ffa8c5 (cited), flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03/p-1ecd083a4a2928bc193ca3b2 (context), flemish-vlarem-ii-1995/p-73e99e509109228d03df1c06 (context), flemish-vlarem-ii-1995/p-3fd39da858d4c052495ee8b5 (cited), flemish-vlarem-ii-1995/p-fb07b75d63add8055124b2e7 (cited), flemish-vlarem-ii-1995/p-7cf6a7aff8539eb6f486a972 (cited), flemish-vlarem-ii-1995/p-3213d60add37bf625fed6ff5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-39a18eb7-bd0d-47df-bf9e-370cb8d51c17","kind":"exception","title":"VLAREM II art. 5.2.6.8.1, § 5 (section 5.2.6, extractive-waste facilities of rubric 2.3.11, version from 25 August 2008): when the divisions for environmental enforcement and for natural resources consent to the closure, they give OVAM a written declaration that must allow OVAM to release the operator from the financial guarantee of § 1, except the obligations for the after-closure phase (art. 5.2.6.6.1, § 3); art. 5.2.6.8.1 does not apply to inert waste, peat waste or non-hazardous non-inert waste unless deposited in a category A facility","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-39a18eb7bd0d77dfff9e370c","versionStart":"2008-08-25","quote":"§ 5. Als de in artikel 5.2.6.6.1, § 2, vermelde instanties instemmen met de sluiting, dan verstrekken ze aan de Openbare Vlaamse Afvalstoffenmaatschappij een schriftelijke verklaring die de Openbare Vlaamse Afvalstoffenmaatschappij moet toelaten de exploitant te ontslaan van de verplichting tot financiële zekerheid, vermeld in § 1, met uitzondering van de verplichtingen die betrekking hebben op de fase na de sluiting van de afvalvoorziening, overeenkomstig artikel 5.2.6.6.1, § 3."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1991621b8bbbadb164d30096","versionStart":"2008-08-25","quote":"ART. 5.2.6.8.1. (vanaf 2008-08-25)"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-16a809f212b3d35a4fe16c72","versionStart":"2008-08-25","quote":"§ 1. De bepalingen van deze afdeling zijn van toepassing op de inrichtingen, vermeld in rubriek 2.3.11 van de indelingslijst."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-955c4ae9f76315cbd948e178","versionStart":"2008-08-25","quote":"§ 2. Artikel 5.2.1.6, artikel 5.2.6.5.1, § 3, artikel 5.2.6.6.1, artikel 5.2.6.7.1, § 4, en artikel 5.2.6.8.1 zijn niet van toepassing op inert afval en afval uit de winning, de behandeling en de opslag van turf, tenzij deze worden gestort in een afvalvoorziening van categorie A."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e2bda0b5ecc44a133874b14b","versionStart":"2008-08-25","quote":"Artikel 5.2.6.5.1, § 3, artikel 5.2.6.6.1, § 3 en § 4, artikel 5.2.6.7.1, § 4 en artikel 5.2.6.8.1 zijn niet van toepassing op niet-gevaarlijk niet-inert afval, tenzij deze worden gestort in een afvalvoorziening van catergorie A."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e3b259889d8b41eb4b62671d","versionStart":"2019-01-01","quote":"§ 2. Een afvalvoorziening mag pas als definitief gesloten worden beschouwd nadat zowel de afdeling, bevoegd voor milieuhandhaving, als de afdeling bevoegd, voor natuurlijke rijkdommen, zonder onnodig uitstel een eindinspectie heeft uitgevoerd op het terrein dat door de afvalvoorziening wordt aangetast, alle rapporten heeft beoordeeld die door de exploitant zijn ingediend, officieel heeft verklaard dat het terrein is gerehabiliteerd en aan de exploitant heeft medegedeeld dat ze de sluiting goedkeurt."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-fcebffe9350b082143817be9","versionStart":"2019-01-01","quote":"ART. 5.2.6.6.1. (vanaf 2019-01-01)"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-7d34be821ce8d29350b201c6","versionStart":"2019-01-01","quote":"§ 3. De exploitant is verantwoordelijk voor het onderhoud, de monitoring, de controle en corrigerende maatregelen van de afvalvoorziening in de fase na de sluiting. Die periode bedraagt ten minste dertig jaar."},{"id":"e9","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-f37a045ffd60f80f30ffa8c5","versionId":"1553162","versionStart":"2026-11-03","quote":"2.3.11. | Het verzamelen of storten van winningsafval op een terrein, ongeacht of dat afval zich in vaste vorm, in een oplossing, in een suspensie, of in vloeibare toestand bevindt, gedurende de volgende termijnen:"},{"id":"e10","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-f37a045ffd60f80f30ffa8c5","versionId":"1553162","versionStart":"2026-11-03","quote":"2.3.11. | a) | | geen termijn voor afvalvoorzieningen van categorie A en voorzieningen voor in het afvalbeheersplan als gevaarlijk gekarakteriseerd afval | | | | | 1 | G,M,N,O | B | M2 | A"},{"id":"e11","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-f37a045ffd60f80f30ffa8c5","versionId":"1553162","versionStart":"2026-11-03","quote":"2.3.11. | b) | | een termijn van meer dan zes maanden voor voorzieningen voor gevaarlijk afval dat onverwacht wordt gegenereerd | | | | | 1 | G,M,N,O | B | M2 | A"},{"id":"e12","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-f37a045ffd60f80f30ffa8c5","versionId":"1553162","versionStart":"2026-11-03","quote":"2.3.11. | c) | | een termijn van meer dan één jaar voor voorzieningen voor niet-gevaarlijk niet-inert afval | | | | | 2 | G,M,N,O"},{"id":"e13","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-f37a045ffd60f80f30ffa8c5","versionId":"1553162","versionStart":"2026-11-03","quote":"2.3.11. | d) | | een termijn van meer dan drie jaar voor voorzieningen voor niet-gevaarlijk afval uit prospectie, afval uit de winning, de behandeling en de opslag van turf en inert afval | | | | | 2 | G,M,N,O"},{"id":"e14","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-f37a045ffd60f80f30ffa8c5","versionId":"1553162","versionStart":"2026-11-03","quote":"2.3.11. | uitzondering: Het volgende valt niet onder subrubriek 2.3.11:"},{"id":"e15","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-f37a045ffd60f80f30ffa8c5","versionId":"1553162","versionStart":"2026-11-03","quote":"2.3.11. | 1° | | afval dat wordt gegenereerd door de prospectie, winning en behandeling van mineralen en de exploitatie van groeven, maar dat niet rechtstreeks afkomstig is van die activiteiten"},{"id":"e16","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-f37a045ffd60f80f30ffa8c5","versionId":"1553162","versionStart":"2026-11-03","quote":"2.3.11. | 2° | | afval dat afkomstig is van de offshoreprospectie, -winning en behandeling van mineralen"},{"id":"e17","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-f37a045ffd60f80f30ffa8c5","versionId":"1553162","versionStart":"2026-11-03","quote":"2.3.11. | 3° | | de volgende handelingen voor zover ze niet verboden zijn en als ze vergund zijn, overeenkomstig dit besluit:"},{"id":"e18","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-f37a045ffd60f80f30ffa8c5","versionId":"1553162","versionStart":"2026-11-03","quote":"2.3.11. | 3° | | a) | | | injectie van water dat stoffen bevat ingevolge exploratie- en winningsactiviteiten van koolwaterstoffen of mijnbouw, en injectie van water om technische redenen, in geologische formaties waaruit koolwaterstoffen of andere stoffen zijn gewonnen, of in geologische formaties die van nature blijvend ongeschikt zijn voor andere doeleinden. Dergelijke injecties mogen geen andere stoffen bevatten dan die welke het gevolg zijn van de hierboven vermelde activiteiten"},{"id":"e19","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-f37a045ffd60f80f30ffa8c5","versionId":"1553162","versionStart":"2026-11-03","quote":"2.3.11. | 3° | | b) | | | herinjectie van uit mijnen en steengroeven gepompt grondwater of met civieltechnische bouw- of onderhoudswerkzaamheden geassocieerd grondwater"},{"id":"e20","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-f37a045ffd60f80f30ffa8c5","versionId":"1553162","versionStart":"2026-11-03","quote":"2.3.11. | 4° | | niet-verontreinigde bodem en niet-commercialiseerbare fracties oppervlaktedelfstoffen"},{"id":"e21","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-f37a045ffd60f80f30ffa8c5","versionId":"1553162","versionStart":"2026-11-03","quote":"maar met uitzondering van uitgravingen waarin afval wordt teruggeplaatst na extractie van het mineraal met het oog op rehabilitatie- en bouwdoeleinden."},{"id":"e22","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3fd39da858d4c052495ee8b5","versionStart":"2008-08-25","quote":"§ 1. Een afvalvoorziening waaraan een vergunning is verleend of die al in bedrijf is op 1 mei 2008, moet uiterlijk op 1 mei 2012 aan de bepalingen van deze afdeling voldoen, behalve de afvalvoorzieningen, vermeld in artikel 5.2.6.8.1, § 1, die uiterlijk op 1 mei 2014 aan de bepalingen van deze afdeling moeten voldoen, en de voorzieningen, vermeld in artikel 5.2.6.7.1, § 4, die binnen de daar aangegeven termijnen aan de bepalingen van deze afdeling moeten voldoen."},{"id":"e23","sourceId":"flemish-vlarem-ii-1995","passageId":"p-fb07b75d63add8055124b2e7","versionStart":"2008-08-25","quote":"§ 2. § 1 is niet van toepassing op afvalvoorzieningen die op 1 mei 2008 gesloten zijn."},{"id":"e24","sourceId":"flemish-vlarem-ii-1995","passageId":"p-7cf6a7aff8539eb6f486a972","versionStart":"2008-08-25","quote":"§ 3. Artikel 5.2.6.2.1, artikel 5.2.6.3.2, § 2, § 3 en § 4, artikel 5.2.6.6.1, § 1, en artikel 5.2.6.8, § 1, § 3 en § 4, zijn niet van toepassing op afvalvoorzieningen die voor 1 mei 2006 zijn gestopt met het aanvaarden van afval of die de sluitingsprocedures afronden in overeenstemming met de toepasselijke communautaire of nationale wetgeving of met door de Openbare Vlaamse Afvalstoffenmaatschappij goedgekeurde programma's, en die uiterlijk op 31 december 2010 daadwerkelijk gesloten zijn."}],"actor":{"text":"The division competent for environmental enforcement and the division competent for natural resources (the bodies named in art. 5.2.6.6.1, § 2), towards OVAM (Openbare Vlaamse Afvalstoffenmaatschappij); the operator of the extractive-waste facility is the party released.","evidenceIds":["e1","e6"]},"action":{"text":"When they consent to the closure, give OVAM a written declaration that must allow OVAM to release the operator from the financial-guarantee obligation of art. 5.2.6.8.1, § 1.","evidenceIds":["e1"]},"conditions":[{"text":"The installation falls under rubric 2.3.11 of the classification list (art. 5.2.6.0.1 § 1): collecting or depositing extractive waste on a site for the periods of the rubric (annex 1, version from 3 November 2026). There is no minimum period for category A facilities and for facilities for waste that the waste management plan characterises as hazardous. The period is more than six months for hazardous waste that is generated unexpectedly, more than one year for non-hazardous non-inert waste, and more than three years for non-hazardous prospecting waste, waste from the extraction, treatment and storage of peat, and inert waste.","evidenceIds":["e3","e9","e10","e11","e12","e13"]},{"text":"The two divisions consent to the closure; under art. 5.2.6.6.1, § 2 (version from 1 January 2019) a facility is only considered definitively closed after both divisions have carried out a final inspection, assessed the operator's reports, officially declared the site rehabilitated and told the operator that they approve the closure.","evidenceIds":["e1","e6","e7"]}],"exceptions":[{"text":"Not under rubric 2.3.11: 1° waste generated by prospecting, extracting and treating minerals and working quarries that does not come directly from those activities; 2° waste from offshore prospecting, extraction and treatment; 3° as far as not prohibited and if permitted, certain injections of water into geological formations, and re-injection of groundwater pumped from mines and quarries or associated with civil engineering construction or maintenance works; 4° unpolluted soil and non-marketable fractions of surface minerals. Excavation voids in which waste is put back after extraction for rehabilitation and construction purposes are not among the facilities either (annex 1, version from 3 November 2026).","evidenceIds":["e14","e15","e16","e17","e18","e19","e20","e21"]},{"text":"The release does not cover the obligations relating to the after-closure phase of art. 5.2.6.6.1, § 3 (maintenance, monitoring, control and corrective measures by the operator for at least thirty years).","evidenceIds":["e1","e8"]},{"text":"Art. 5.2.6.8.1 as a whole, and so this paragraph, does not apply to inert waste and waste from the extraction, treatment and storage of peat, nor to non-hazardous non-inert waste, unless that waste is deposited in a category A facility (art. 5.2.6.0.1, § 2, first and second subparagraphs).","evidenceIds":["e4","e5"]},{"text":"No financial security under § 1, and so nothing to be released from, for facilities that stopped accepting waste before 1 May 2006 or that complete closure under the applicable Community or national legislation or programmes approved by OVAM, and that were effectively closed by 31 December 2010: art. 5.2.6.10.1 § 3 sets aside 'artikel 5.2.6.8, § 1, § 3 en § 4' for them. It does not name § 5.","evidenceIds":["e24"]},{"text":"Transition (art. 5.2.6.10.1 §§ 1 and 2): a facility that was permitted or already operating on 1 May 2008 had to comply with the section by 1 May 2012, a facility of art. 5.2.6.8.1 § 1 by 1 May 2014 and a facility of art. 5.2.6.7.1 § 4 within the periods set there. The dates of 2012 and 2014 have passed. § 1 does not apply to facilities that were closed on 1 May 2008; the text does not say whether the section otherwise applies to them.","evidenceIds":["e22","e23"]}],"timing":[{"text":"Art. 5.2.6.8.1 in its version from 25 August 2008; art. 5.2.6.6.1 in its version from 1 January 2019.","evidenceIds":["e2","e7"]}],"limitations":["Art. 5.2.6.10.1 § 3 prints 'artikel 5.2.6.8'. Subsection 5.2.6.8 holds only art. 5.2.6.8.1, so the reference is read as that article; the text does not say so.","Archived Codex Vlaanderen consolidation of VLAREM II (flemish-vlarem-ii-1995, SHA-256 1acee144…): arts. 5.2.6.0.1 and 5.2.6.8.1 in their versions from 25 August 2008 and art. 5.2.6.6.1 in its version from 1 January 2019; the Codex copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) lists the same versions as current with the same wording. The Belgian Official Gazette text was not read.","The exclusions of art. 5.2.6.0.1, § 2 are also recorded in lk-955c4ae9-f763-45cb-b948-e178b8d51c15 and lk-e2bda0b5-ecc4-4a13-b874-b14bb8d51c16.","Research proposition only; empty arrays do not establish the absence of conditions or exceptions. Permit conditions were not read. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e9","e2","e3","e7"],"note":"Latest start among the quoted parts: rubric 2.3.11 of the classification list (annex 1 of VLAREM II) is archived in its version from 3 November 2026. Later than strictly necessary: arts. 5.2.6.0.1, 5.2.6.8.1 and 5.2.6.10.1 stand in their versions from 25 August 2008, and art. 5.2.6.6.1 in that from 1 January 2019."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex text shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-6c5e2a5a-45a9-4fd1-ad9c-439fa7c49b0f

- inputSha256: `9ba88fc26aeeaa83c7cbf7317a540ac539a4e68856049bea157e44d6ff67c72a`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-e2bda0b5ecc44a133874b14b (context), flemish-vlarem-ii-1995/p-6c5e2a5a45a94fd15d9c439f (cited), flemish-vlarem-ii-1995/p-947e30ebf4b0082cb93a782a (context), flemish-vlarem-ii-1995/p-67fbec7900d5186c672d2cd9 (context), flemish-vlarem-ii-1995/p-16a809f212b3d35a4fe16c72 (cited), flemish-vlarem-ii-1995/p-955c4ae9f76315cbd948e178 (context), flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03/p-4bc47cd66237cba60e49a3bd (context), flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03/p-f37a045ffd60f80f30ffa8c5 (cited), flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03/p-1ecd083a4a2928bc193ca3b2 (context), flemish-vlarem-ii-1995/p-73e99e509109228d03df1c06 (context), flemish-vlarem-ii-1995/p-3fd39da858d4c052495ee8b5 (cited), flemish-vlarem-ii-1995/p-fb07b75d63add8055124b2e7 (cited), flemish-vlarem-ii-1995/p-7cf6a7aff8539eb6f486a972 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6c5e2a5a-45a9-4fd1-ad9c-439fa7c49b0f","kind":"obligation","title":"VLAREM II art. 5.2.6.1.1 (section 5.2.6, installations of rubric 2.3.11 collecting or depositing extractive waste): the necessary measures are taken so that extractive waste is managed without danger to human health and without processes or methods that could harm the environment, and to prohibit the abandonment and the uncontrolled discharge or disposal of extractive waste","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6c5e2a5a45a94fd15d9c439f","versionStart":"2008-08-25","quote":"De nodige maatregelen moeten worden getroffen opdat winningsafval wordt beheerd zonder gevaar voor de menselijke gezondheid en zonder dat procédés of methoden worden aangewend die het milieu kunnen schaden, en met name zonder risico voor water, lucht, bodem, fauna en flora, zonder geluids- of stankhinder te veroorzaken, en zonder schade te berokkenen aan het landschap of aan waardevolle gebieden. De nodige maatregelen moeten ook worden genomen om het onbeheerd achterlaten of het ongecontroleerd lozen of verwijderen van winningsafval te verbieden."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-16a809f212b3d35a4fe16c72","versionStart":"2008-08-25","quote":"§ 1. De bepalingen van deze afdeling zijn van toepassing op de inrichtingen, vermeld in rubriek 2.3.11 van de indelingslijst."},{"id":"e3","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-f37a045ffd60f80f30ffa8c5","versionId":"1553162","versionStart":"2026-11-03","quote":"Het verzamelen of storten van winningsafval op een terrein, ongeacht of dat afval zich in vaste vorm, in een oplossing, in een suspensie, of in vloeibare toestand bevindt, gedurende de volgende termijnen:"},{"id":"e4","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-f37a045ffd60f80f30ffa8c5","versionId":"1553162","versionStart":"2026-11-03","quote":"2.3.11. | a) | | geen termijn voor afvalvoorzieningen van categorie A en voorzieningen voor in het afvalbeheersplan als gevaarlijk gekarakteriseerd afval | | | | | 1 | G,M,N,O | B | M2 | A"},{"id":"e5","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-f37a045ffd60f80f30ffa8c5","versionId":"1553162","versionStart":"2026-11-03","quote":"2.3.11. | b) | | een termijn van meer dan zes maanden voor voorzieningen voor gevaarlijk afval dat onverwacht wordt gegenereerd | | | | | 1 | G,M,N,O | B | M2 | A"},{"id":"e6","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-f37a045ffd60f80f30ffa8c5","versionId":"1553162","versionStart":"2026-11-03","quote":"2.3.11. | c) | | een termijn van meer dan één jaar voor voorzieningen voor niet-gevaarlijk niet-inert afval | | | | | 2 | G,M,N,O"},{"id":"e7","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-f37a045ffd60f80f30ffa8c5","versionId":"1553162","versionStart":"2026-11-03","quote":"2.3.11. | d) | | een termijn van meer dan drie jaar voor voorzieningen voor niet-gevaarlijk afval uit prospectie, afval uit de winning, de behandeling en de opslag van turf en inert afval | | | | | 2 | G,M,N,O"},{"id":"e8","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-f37a045ffd60f80f30ffa8c5","versionId":"1553162","versionStart":"2026-11-03","quote":"2.3.11. | uitzondering: Het volgende valt niet onder subrubriek 2.3.11:"},{"id":"e9","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-f37a045ffd60f80f30ffa8c5","versionId":"1553162","versionStart":"2026-11-03","quote":"2.3.11. | 1° | | afval dat wordt gegenereerd door de prospectie, winning en behandeling van mineralen en de exploitatie van groeven, maar dat niet rechtstreeks afkomstig is van die activiteiten"},{"id":"e10","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-f37a045ffd60f80f30ffa8c5","versionId":"1553162","versionStart":"2026-11-03","quote":"2.3.11. | 2° | | afval dat afkomstig is van de offshoreprospectie, -winning en behandeling van mineralen"},{"id":"e11","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-f37a045ffd60f80f30ffa8c5","versionId":"1553162","versionStart":"2026-11-03","quote":"2.3.11. | 3° | | de volgende handelingen voor zover ze niet verboden zijn en als ze vergund zijn, overeenkomstig dit besluit:"},{"id":"e12","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-f37a045ffd60f80f30ffa8c5","versionId":"1553162","versionStart":"2026-11-03","quote":"2.3.11. | 3° | | a) | | | injectie van water dat stoffen bevat ingevolge exploratie- en winningsactiviteiten van koolwaterstoffen of mijnbouw, en injectie van water om technische redenen, in geologische formaties waaruit koolwaterstoffen of andere stoffen zijn gewonnen, of in geologische formaties die van nature blijvend ongeschikt zijn voor andere doeleinden. Dergelijke injecties mogen geen andere stoffen bevatten dan die welke het gevolg zijn van de hierboven vermelde activiteiten"},{"id":"e13","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-f37a045ffd60f80f30ffa8c5","versionId":"1553162","versionStart":"2026-11-03","quote":"2.3.11. | 3° | | b) | | | herinjectie van uit mijnen en steengroeven gepompt grondwater of met civieltechnische bouw- of onderhoudswerkzaamheden geassocieerd grondwater"},{"id":"e14","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-f37a045ffd60f80f30ffa8c5","versionId":"1553162","versionStart":"2026-11-03","quote":"2.3.11. | 4° | | niet-verontreinigde bodem en niet-commercialiseerbare fracties oppervlaktedelfstoffen"},{"id":"e15","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-f37a045ffd60f80f30ffa8c5","versionId":"1553162","versionStart":"2026-11-03","quote":"maar met uitzondering van uitgravingen waarin afval wordt teruggeplaatst na extractie van het mineraal met het oog op rehabilitatie- en bouwdoeleinden."},{"id":"e16","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3fd39da858d4c052495ee8b5","versionStart":"2008-08-25","quote":"§ 1. Een afvalvoorziening waaraan een vergunning is verleend of die al in bedrijf is op 1 mei 2008, moet uiterlijk op 1 mei 2012 aan de bepalingen van deze afdeling voldoen, behalve de afvalvoorzieningen, vermeld in artikel 5.2.6.8.1, § 1, die uiterlijk op 1 mei 2014 aan de bepalingen van deze afdeling moeten voldoen, en de voorzieningen, vermeld in artikel 5.2.6.7.1, § 4, die binnen de daar aangegeven termijnen aan de bepalingen van deze afdeling moeten voldoen."},{"id":"e17","sourceId":"flemish-vlarem-ii-1995","passageId":"p-fb07b75d63add8055124b2e7","versionStart":"2008-08-25","quote":"§ 2. § 1 is niet van toepassing op afvalvoorzieningen die op 1 mei 2008 gesloten zijn."}],"actor":{"text":"Operator of an installation of rubric 2.3.11 of the classification list, to which section 5.2.6 applies (art. 5.2.6.0.1 § 1). The article is worded passively ('De nodige maatregelen moeten worden getroffen') and names no party.","evidenceIds":["e1","e2"]},"action":{"text":"Takes the necessary measures so that extractive waste is managed without danger to human health and without using processes or methods that could harm the environment, in particular without risk to water, air, soil, fauna and flora, without causing noise or odour nuisance and without damaging the landscape or valuable areas; also takes the necessary measures to prohibit the abandonment and the uncontrolled discharge or disposal of extractive waste.","evidenceIds":["e1"]},"conditions":[{"text":"The installation falls under rubric 2.3.11 of the classification list (art. 5.2.6.0.1 § 1): collecting or depositing extractive waste on a site for the periods of the rubric (annex 1, version from 3 November 2026). There is no minimum period for category A facilities and for facilities for waste that the waste management plan characterises as hazardous. The period is more than six months for hazardous waste that is generated unexpectedly, more than one year for non-hazardous non-inert waste, and more than three years for non-hazardous prospecting waste, waste from the extraction, treatment and storage of peat, and inert waste.","evidenceIds":["e2","e3","e4","e5","e6","e7"]}],"exceptions":[{"text":"Not under rubric 2.3.11: 1° waste generated by prospecting, extracting and treating minerals and working quarries that does not come directly from those activities; 2° waste from offshore prospecting, extraction and treatment; 3° as far as not prohibited and if permitted, certain injections of water into geological formations, and re-injection of groundwater pumped from mines and quarries or associated with civil engineering construction or maintenance works; 4° unpolluted soil and non-marketable fractions of surface minerals. Excavation voids in which waste is put back after extraction for rehabilitation and construction purposes are not among the facilities either (annex 1, version from 3 November 2026).","evidenceIds":["e8","e9","e10","e11","e12","e13","e14","e15"]},{"text":"Transition (art. 5.2.6.10.1 §§ 1 and 2): a facility that was permitted or already operating on 1 May 2008 had to comply with the section by 1 May 2012, a facility of art. 5.2.6.8.1 § 1 by 1 May 2014 and a facility of art. 5.2.6.7.1 § 4 within the periods set there. The dates of 2012 and 2014 have passed. § 1 does not apply to facilities that were closed on 1 May 2008; the text does not say whether the section otherwise applies to them.","evidenceIds":["e16","e17"]}],"limitations":["Text read in the archived Codex Vlaanderen consolidation of VLAREM II (flemish-vlarem-ii-1995), version from 25 August 2008. The archived Codex copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13, p-a8a22a22b85641ae2b2e1a99) shows the same text and lists that version as current ('25/08/2008 - ...'). The Belgian Official Gazette text was not compared.","Art. 5.2.6.0.1 § 2 and the transitional art. 5.2.6.10.1 § 3 do not list art. 5.2.6.1.1 among the provisions they disapply, so this general duty is not set aside by them for inert waste, peat waste or facilities closed by 31 December 2010.","Actor may be implicit: the article names no party.","Research proposition only; empty arrays do not establish the absence of conditions or exceptions. Permit conditions may add to or deviate from these rules and were not read. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e3","e1","e2"],"note":"Latest start among the quoted parts: rubric 2.3.11 of the classification list (annex 1 of VLAREM II) is archived in its version from 3 November 2026. Later than strictly necessary: arts. 5.2.6.1.1, 5.2.6.0.1 and 5.2.6.10.1 stand in their versions from 25 August 2008."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex text shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-6d7defa0-94e0-4fc5-a186-a852a7c49b11

- inputSha256: `da4adeae08ed939530c64b4c1cb1921644a46735211db2ec6e5a64554eaef4f3`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-88d50218094b45b687def22d (context), flemish-vlarem-ii-1995/p-6d7defa094e03fc58186a852 (cited), flemish-vlarem-ii-1995/p-39a18eb7bd0d77dfff9e370c (context), flemish-vlarem-ii-1995/p-67fbec7900d5186c672d2cd9 (context), flemish-vlarem-ii-1995/p-16a809f212b3d35a4fe16c72 (cited), flemish-vlarem-ii-1995/p-955c4ae9f76315cbd948e178 (cited), flemish-vlarem-ii-1995/p-1991621b8bbbadb164d30096 (context), flemish-vlarem-ii-1995/p-06bc6914fb616f546c4d46ce (cited), flemish-vlarem-ii-1995/p-977d0bb92564b6a656f2c82c (context), flemish-vlarem-ii-1995/p-e2bda0b5ecc44a133874b14b (cited), flemish-vlarem-ii-1995/p-fb07b75d63add8055124b2e7 (cited), flemish-vlarem-ii-1995/p-7cf6a7aff8539eb6f486a972 (cited), flemish-vlarem-ii-1995/p-3213d60add37bf625fed6ff5 (context), flemish-vlarem-ii-1995/p-6c5e2a5a45a94fd15d9c439f (context), flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03/p-4bc47cd66237cba60e49a3bd (context), flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03/p-f37a045ffd60f80f30ffa8c5 (cited), flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03/p-1ecd083a4a2928bc193ca3b2 (context), flemish-vlarem-ii-1995/p-73e99e509109228d03df1c06 (context), flemish-vlarem-ii-1995/p-3fd39da858d4c052495ee8b5 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-6d7defa0-94e0-4fc5-a186-a852a7c49b11","kind":"obligation","title":"VLAREM II art. 5.2.6.8.1 § 4 (section 5.2.6, extractive waste facilities of rubric 2.3.11): the amount of the financial security provided in favour of OVAM is adjusted periodically according to each rehabilitation work to be carried out on the land affected by the waste facility, as described in the waste management plan drawn up under subsection 5.2.6.2 and required by the permit; not for inert waste, peat waste or non-hazardous non-inert waste unless deposited in a category A facility, nor for facilities closed under the transitional rule of art. 5.2.6.10.1 § 3","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6d7defa094e03fc58186a852","versionStart":"2008-08-25","quote":"§ 4. De omvang van de garantie wordt periodiek aangepast, afhankelijk van elke rehabilitatiewerkzaamheid die op het door de afvalvoorziening aangetaste terrein moet worden uitgevoerd, zoals beschreven in het afvalbeheersplan, opgesteld conform subafdeling 5.2.6.2 en vereist door de vergunning."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-16a809f212b3d35a4fe16c72","versionStart":"2008-08-25","quote":"§ 1. De bepalingen van deze afdeling zijn van toepassing op de inrichtingen, vermeld in rubriek 2.3.11 van de indelingslijst."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-06bc6914fb616f546c4d46ce","versionStart":"2008-08-25","quote":"§ 1. Voor wordt begonnen met werkzaamheden waarbij afval in een afvalvoorziening wordt opgestapeld of gestort, wordt verlangd dat ten voordele van de Openbare Vlaamse Afvalstoffenmaatschappij een financiële zekerheid wordt gesteld zoals als vermeld in artikel 5.2.4.7.1, zodat :"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-955c4ae9f76315cbd948e178","versionStart":"2008-08-25","quote":"§ 2. Artikel 5.2.1.6, artikel 5.2.6.5.1, § 3, artikel 5.2.6.6.1, artikel 5.2.6.7.1, § 4, en artikel 5.2.6.8.1 zijn niet van toepassing op inert afval en afval uit de winning, de behandeling en de opslag van turf, tenzij deze worden gestort in een afvalvoorziening van categorie A."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-7cf6a7aff8539eb6f486a972","versionStart":"2008-08-25","quote":"§ 3. Artikel 5.2.6.2.1, artikel 5.2.6.3.2, § 2, § 3 en § 4, artikel 5.2.6.6.1, § 1, en artikel 5.2.6.8, § 1, § 3 en § 4, zijn niet van toepassing op afvalvoorzieningen die voor 1 mei 2006 zijn gestopt met het aanvaarden van afval of die de sluitingsprocedures afronden in overeenstemming met de toepasselijke communautaire of nationale wetgeving of met door de Openbare Vlaamse Afvalstoffenmaatschappij goedgekeurde programma's, en die uiterlijk op 31 december 2010 daadwerkelijk gesloten zijn."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e2bda0b5ecc44a133874b14b","versionStart":"2008-08-25","quote":"Artikel 5.2.6.5.1, § 3, artikel 5.2.6.6.1, § 3 en § 4, artikel 5.2.6.7.1, § 4 en artikel 5.2.6.8.1 zijn niet van toepassing op niet-gevaarlijk niet-inert afval, tenzij deze worden gestort in een afvalvoorziening van catergorie A."},{"id":"e7","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-f37a045ffd60f80f30ffa8c5","versionId":"1553162","versionStart":"2026-11-03","quote":"2.3.11. | Het verzamelen of storten van winningsafval op een terrein, ongeacht of dat afval zich in vaste vorm, in een oplossing, in een suspensie, of in vloeibare toestand bevindt, gedurende de volgende termijnen:"},{"id":"e8","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-f37a045ffd60f80f30ffa8c5","versionId":"1553162","versionStart":"2026-11-03","quote":"2.3.11. | a) | | geen termijn voor afvalvoorzieningen van categorie A en voorzieningen voor in het afvalbeheersplan als gevaarlijk gekarakteriseerd afval | | | | | 1 | G,M,N,O | B | M2 | A"},{"id":"e9","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-f37a045ffd60f80f30ffa8c5","versionId":"1553162","versionStart":"2026-11-03","quote":"2.3.11. | b) | | een termijn van meer dan zes maanden voor voorzieningen voor gevaarlijk afval dat onverwacht wordt gegenereerd | | | | | 1 | G,M,N,O | B | M2 | A"},{"id":"e10","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-f37a045ffd60f80f30ffa8c5","versionId":"1553162","versionStart":"2026-11-03","quote":"2.3.11. | c) | | een termijn van meer dan één jaar voor voorzieningen voor niet-gevaarlijk niet-inert afval | | | | | 2 | G,M,N,O"},{"id":"e11","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-f37a045ffd60f80f30ffa8c5","versionId":"1553162","versionStart":"2026-11-03","quote":"2.3.11. | d) | | een termijn van meer dan drie jaar voor voorzieningen voor niet-gevaarlijk afval uit prospectie, afval uit de winning, de behandeling en de opslag van turf en inert afval | | | | | 2 | G,M,N,O"},{"id":"e12","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-f37a045ffd60f80f30ffa8c5","versionId":"1553162","versionStart":"2026-11-03","quote":"2.3.11. | uitzondering: Het volgende valt niet onder subrubriek 2.3.11:"},{"id":"e13","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-f37a045ffd60f80f30ffa8c5","versionId":"1553162","versionStart":"2026-11-03","quote":"2.3.11. | 1° | | afval dat wordt gegenereerd door de prospectie, winning en behandeling van mineralen en de exploitatie van groeven, maar dat niet rechtstreeks afkomstig is van die activiteiten"},{"id":"e14","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-f37a045ffd60f80f30ffa8c5","versionId":"1553162","versionStart":"2026-11-03","quote":"2.3.11. | 2° | | afval dat afkomstig is van de offshoreprospectie, -winning en behandeling van mineralen"},{"id":"e15","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-f37a045ffd60f80f30ffa8c5","versionId":"1553162","versionStart":"2026-11-03","quote":"2.3.11. | 3° | | de volgende handelingen voor zover ze niet verboden zijn en als ze vergund zijn, overeenkomstig dit besluit:"},{"id":"e16","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-f37a045ffd60f80f30ffa8c5","versionId":"1553162","versionStart":"2026-11-03","quote":"2.3.11. | 3° | | a) | | | injectie van water dat stoffen bevat ingevolge exploratie- en winningsactiviteiten van koolwaterstoffen of mijnbouw, en injectie van water om technische redenen, in geologische formaties waaruit koolwaterstoffen of andere stoffen zijn gewonnen, of in geologische formaties die van nature blijvend ongeschikt zijn voor andere doeleinden. Dergelijke injecties mogen geen andere stoffen bevatten dan die welke het gevolg zijn van de hierboven vermelde activiteiten"},{"id":"e17","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-f37a045ffd60f80f30ffa8c5","versionId":"1553162","versionStart":"2026-11-03","quote":"2.3.11. | 3° | | b) | | | herinjectie van uit mijnen en steengroeven gepompt grondwater of met civieltechnische bouw- of onderhoudswerkzaamheden geassocieerd grondwater"},{"id":"e18","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-f37a045ffd60f80f30ffa8c5","versionId":"1553162","versionStart":"2026-11-03","quote":"2.3.11. | 4° | | niet-verontreinigde bodem en niet-commercialiseerbare fracties oppervlaktedelfstoffen"},{"id":"e19","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-f37a045ffd60f80f30ffa8c5","versionId":"1553162","versionStart":"2026-11-03","quote":"maar met uitzondering van uitgravingen waarin afval wordt teruggeplaatst na extractie van het mineraal met het oog op rehabilitatie- en bouwdoeleinden."},{"id":"e20","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3fd39da858d4c052495ee8b5","versionStart":"2008-08-25","quote":"§ 1. Een afvalvoorziening waaraan een vergunning is verleend of die al in bedrijf is op 1 mei 2008, moet uiterlijk op 1 mei 2012 aan de bepalingen van deze afdeling voldoen, behalve de afvalvoorzieningen, vermeld in artikel 5.2.6.8.1, § 1, die uiterlijk op 1 mei 2014 aan de bepalingen van deze afdeling moeten voldoen, en de voorzieningen, vermeld in artikel 5.2.6.7.1, § 4, die binnen de daar aangegeven termijnen aan de bepalingen van deze afdeling moeten voldoen."},{"id":"e21","sourceId":"flemish-vlarem-ii-1995","passageId":"p-fb07b75d63add8055124b2e7","versionStart":"2008-08-25","quote":"§ 2. § 1 is niet van toepassing op afvalvoorzieningen die op 1 mei 2008 gesloten zijn."}],"actor":{"text":"Not named by the text: § 4 is passive ('wordt periodiek aangepast') and § 1 only requires that a financial security be provided in favour of OVAM. Section 5.2.6 governs installations of rubric 2.3.11 (art. 5.2.6.0.1 § 1); that the adjustment falls on their operator is a reading, not a statement of the text.","evidenceIds":["e1","e2","e3"]},"action":{"text":"The amount of the guarantee is adjusted periodically according to each rehabilitation work to be carried out on the land affected by the waste facility, as described in the waste management plan drawn up under subsection 5.2.6.2 and required by the permit.","evidenceIds":["e1"]},"conditions":[{"text":"The installation falls under rubric 2.3.11 of the classification list (art. 5.2.6.0.1 § 1): collecting or depositing extractive waste on a site for the periods of the rubric (annex 1, version from 3 November 2026). There is no minimum period for category A facilities and for facilities for waste that the waste management plan characterises as hazardous. The period is more than six months for hazardous waste that is generated unexpectedly, more than one year for non-hazardous non-inert waste, and more than three years for non-hazardous prospecting waste, waste from the extraction, treatment and storage of peat, and inert waste.","evidenceIds":["e2","e7","e8","e9","e10","e11"]},{"text":"The guarantee is the financial security that § 1 requires in favour of OVAM, as referred to in art. 5.2.4.7.1, before work starts in which waste is stacked or deposited in a waste facility.","evidenceIds":["e3"]}],"exceptions":[{"text":"Not under rubric 2.3.11: 1° waste generated by prospecting, extracting and treating minerals and working quarries that does not come directly from those activities; 2° waste from offshore prospecting, extraction and treatment; 3° as far as not prohibited and if permitted, certain injections of water into geological formations, and re-injection of groundwater pumped from mines and quarries or associated with civil engineering construction or maintenance works; 4° unpolluted soil and non-marketable fractions of surface minerals. Excavation voids in which waste is put back after extraction for rehabilitation and construction purposes are not among the facilities either (annex 1, version from 3 November 2026).","evidenceIds":["e12","e13","e14","e15","e16","e17","e18","e19"]},{"text":"Art. 5.2.6.8.1 does not apply to inert waste and to waste from the extraction, treatment and storage of peat (art. 5.2.6.0.1 § 2, first paragraph), nor to non-hazardous non-inert waste (second paragraph), unless the waste is deposited in a category A waste facility.","evidenceIds":["e4","e6"]},{"text":"Transitional rule (art. 5.2.6.10.1 § 3): 'artikel 5.2.6.8, § 1, § 3 en § 4' does not apply to waste facilities that stopped accepting waste before 1 May 2006, or that are completing closure procedures in accordance with the applicable Community or national legislation or with programmes approved by OVAM, and that were effectively closed by 31 December 2010.","evidenceIds":["e5"]},{"text":"Transition (art. 5.2.6.10.1 §§ 1 and 2): a facility that was permitted or already operating on 1 May 2008 had to comply with the section by 1 May 2012, a facility of art. 5.2.6.8.1 § 1 by 1 May 2014 and a facility of art. 5.2.6.7.1 § 4 within the periods set there. The dates of 2012 and 2014 have passed. § 1 does not apply to facilities that were closed on 1 May 2008; the text does not say whether the section otherwise applies to them.","evidenceIds":["e20","e21"]}],"timing":[{"text":"Periodically.","evidenceIds":["e1"]}],"limitations":["Text read in the archived Codex Vlaanderen consolidation of VLAREM II (flemish-vlarem-ii-1995), version from 25 August 2008. The archived Codex copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13, p-8e251c5ab9734f1e54b103ff) shows the same text of § 4 and lists art. 5.2.6.8.1 in that version as current ('25/08/2008 - ...'); arts. 5.2.6.0.1 and 5.2.6.10.1 are likewise listed from 25 August 2008. The Belgian Official Gazette text was not compared.","Art. 5.2.6.10.1 § 3 refers to 'artikel 5.2.6.8, § 1, § 3 en § 4'. Subsection 5.2.6.8 (financial security) contains only art. 5.2.6.8.1 in the archived copies, so the reference is read as art. 5.2.6.8.1; the text does not say so. Whether the 31 December 2010 closure date also qualifies the first alternative (stopped accepting waste before 1 May 2006) is not settled by the wording.","The exclusions are also stated in the exception records lk-955c4ae9-f763-45cb-b948-e178b8d51c15 (art. 5.2.6.0.1 § 2, first paragraph), lk-e2bda0b5-ecc4-4a13-b874-b14bb8d51c16 (second paragraph) and lk-7cf6a7af-f853-4eb6-a486-a972c9e62d0a (art. 5.2.6.10.1 § 3). The amount of the security (art. 5.2.4.7.1) and how often 'periodiek' means were not worked out here. The passage index labels the second paragraph of art. 5.2.6.0.1 § 2 (p-e2bda0b5ecc44a133874b14b) as art. 5.2.6.5.1; in the archived text it follows the first paragraph of § 2 directly, before art. 5.2.6.1.1.","Research proposition only; empty arrays do not establish the absence of conditions or exceptions. Permit conditions may add to or deviate from these rules and were not read. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e7","e1","e2","e4","e5"],"note":"Latest start among the quoted parts: rubric 2.3.11 of the classification list (annex 1 of VLAREM II) is archived in its version from 3 November 2026. Later than strictly necessary: arts. 5.2.6.0.1, 5.2.6.8.1 and 5.2.6.10.1 stand in their versions from 25 August 2008."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex text shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-d1755266-21f6-430e-b7cc-ba24f0f50168

- inputSha256: `fd298aa3eb36bb71aa03b4201944dafa8eef90f90b80bde7bee610781b8b2eff`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-93aa58bf82172f74882bb71d (context), flemish-vlarem-ii-1995/p-e0aef514b6026299a0c0026b (cited), flemish-vlarem-ii-1995/p-5af6cfb3d03e79ae17c7e034 (context), flemish-vlarem-ii-1995/p-6d8fa7bc6ab0389cdf071752 (context), flemish-vlarem-ii-1995/p-d25580ed3c8f07b72ee4ba64 (cited), flemish-vlarem-ii-1995/p-a6e1e05f5b24ba14551f84e4 (cited), flemish-vlarem-ii-1995/p-4caf786bf97270becf1ac12d (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-945987c178061e6f5023bffc (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-3f4dac1c096c19567b1e9141 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-1ee20e5ed501a245ef32253b (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-9a7b82c57e34332381c34067 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-e3d8ec3d1a1e46e654697d0f (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-3da4e42ba44ebed6afd165d0 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-5f94ecf74dfc42f2e39a0f6a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d1755266-21f6-430e-b7cc-ba24f0f50168","kind":"obligation","title":"VLAREM II art. 5.39.0.2, 3° (classified steam installations, rubric 39): steam equipment and its accessories are used so that no danger or excessive nuisance from fumes, dust, odour, noise or vibrations arises","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e0aef514b6026299a0c0026b","quote":"Onverminderd de voorschriften van het Koninklijk Besluit van 18 oktober 1991 betreffende de stoomtoestellen met betrekking tot de arbeidsveiligheid dienen de stoomtoestellen te beantwoorden aan de volgende voorschriften:"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e0aef514b6026299a0c0026b","quote":"3° het gebruik van de toestellen en hun toebehoren gebeurt op een wijze dat geen gevaar of overdreven hinder door uitwasemingen, stof, reuk, geluid of trillingen ontstaat."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d25580ed3c8f07b72ee4ba64","versionStart":"2014-10-04","quote":"§ 1. De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in ru-briek 39 van de indelingslijst."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a6e1e05f5b24ba14551f84e4","versionStart":"2014-10-04","quote":"§ 2. ..."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-3f4dac1c096c19567b1e9141","quote":"HOOFDSTUK 5.39. STOOMTOESTELLEN"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-3f4dac1c096c19567b1e9141","quote":"5.39.0.2. (... - ...)"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-e3d8ec3d1a1e46e654697d0f","versionStart":"2026-11-03","quote":"39. | Stoomtoestellen en warmwatertoestellen (vastgeplaatste) (begrippen overeenkomstig het koninklijk besluit van 18 oktober 1991 betreffende de stoomtoestellen)"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-e3d8ec3d1a1e46e654697d0f","versionStart":"2026-11-03","quote":"39.1. | andere stoomgeneratoren dan lagedrukstoomgeneratoren, met een individuele inhoud van:\n1° | 25 l tot en met 500 l"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-e3d8ec3d1a1e46e654697d0f","versionStart":"2026-11-03","quote":"39.2. | stoomvaten, met inbegrip van warmtewisselaars waarvan de primaire ruimte als stoomvat wordt beschouwd, met een individuele inhoud van:\n1° | 300 l tot en met 5000 l"},{"id":"e10","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-e3d8ec3d1a1e46e654697d0f","versionStart":"2026-11-03","quote":"39.3. | lagedrukstoomgeneratoren, met een individuele inhoud van 300 l of meer"},{"id":"e11","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-e3d8ec3d1a1e46e654697d0f","versionStart":"2026-11-03","quote":"39.4. | andere warmtewisselaars dan de warmtewisselaars, vermeld in rubriek 39.2, en de warmtewisselaars voor op een stoomdistributienet aangesloten woningen, met een individuele inhoud van de secundaire ruimte van:\n1° | 25 l tot en met 5000 l"},{"id":"e12","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-e3d8ec3d1a1e46e654697d0f","versionStart":"2026-11-03","quote":"39.5. | overige stoomtoestellen stoommachines (zuigermachines, turbines) met een totaal vermogen (het vermogen van de brander valt onder rubriek 43) van:"},{"id":"e13","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-3da4e42ba44ebed6afd165d0","versionStart":"2026-11-03","quote":"1° | 1 tot en met 100 MW | 2"},{"id":"e14","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-3da4e42ba44ebed6afd165d0","versionStart":"2026-11-03","quote":"39.6. | industriële installaties voor de productie van warm water met een totaal vermogen (het vermogen van de brander valt onder rubriek 43) van:\n1° | 1 tot en met 50 MW"},{"id":"e15","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-3da4e42ba44ebed6afd165d0","versionStart":"2026-11-03","quote":"39.7. | industriële installaties voor het transport van stoom of warm water (uitgezonderd de transportleidingen) met een totaal vermogen van:\n1° | 10 tot en met 200 kW"}],"actor":{"text":"Operator of a classified installation of rubric 39 (chapter 5.39, steam equipment). The article names no addressee; the operator is inferred from the nature of VLAREM II operating conditions.","evidenceIds":["e1","e3"]},"action":{"text":"Use the equipment and its accessories in such a way that no danger or excessive nuisance from fumes (uitwasemingen), dust, odour, noise or vibrations arises.","evidenceIds":["e2"]},"conditions":[{"text":"Chapter 5.39 applies to the installations of rubric 39 of the classification list (art. 5.39.0.1 § 1, version from 4 October 2014); the chapter is headed steam equipment (stoomtoestellen). § 2 of art. 5.39.0.1 is archived only as '...', so its content is unknown. Rubric 39 (annex 1, version from 3 November 2026) covers fixed steam and hot-water equipment, its terms following the royal decree of 18 October 1991 on steam equipment, in subrubrics 39.1 to 39.7, each with its own content or power thresholds.","evidenceIds":["e3","e4","e5","e7"]},{"text":"Lower limits of rubric 39 (version from 3 November 2026): steam generators other than low-pressure ones from 25 l each (39.1); steam vessels from 300 l each (39.2); low-pressure steam generators from 300 l each (39.3); other heat exchangers with a secondary space from 25 l each, not those for dwellings connected to a steam distribution network (39.4); steam engines from 1 MW in total (39.5); industrial installations for producing hot water from 1 MW in total (39.6) and for transporting steam or hot water, transport pipelines excepted, from 10 kW in total (39.7). Equipment below these limits, or that is not fixed, is not classified under rubric 39.","evidenceIds":["e7","e8","e9","e10","e11","e12","e13","e14","e15"]},{"text":"The requirement applies without prejudice to the royal decree of 18 October 1991 on steam equipment with regard to occupational safety.","evidenceIds":["e1"]}],"timing":[{"text":"The archived Codex lists art. 5.39.0.2 as one version without a recorded start or end date ('(... - ...)'), still listed in the copy with the versions in force on 13 December 2026. So the start of the article itself is not recorded; legalValidity gives the day from which all quoted parts are proven to apply together.","evidenceIds":["e1","e6"]}],"limitations":["Source: archived Codex Vlaanderen consolidation of VLAREM II (Flemish government decree of 1 June 1995). The text of art. 5.39.0.2 is identical in the archived copy with the versions in force on 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13). The Belgian Official Gazette text was not archived and not compared, so wording and dates rest on the publisher.","Art. 5.39.0.1 § 2 (version from 4 October 2014) is archived only as '...'; a possible exclusion or limit of the chapter scope is unknown.","Only the lower limits of subrubrics 39.1 to 39.7 are stated; the classes are not.","The royal decree of 18 October 1991 on steam equipment, to which art. 5.39.0.2 and rubric 39 refer, is not archived; its content and current status are unknown.","The article sets no limit value; 'excessive nuisance' is not defined in it.","The other points of art. 5.39.0.2 are separate records: the construction and certificate requirement (lk-19fe197a-73fa-4052-b2f2-6faf6cd24217) and the siting requirement (lk-393727c5-5856-4a5a-8f89-1f8a4ef2bad0).","The register link (water management and groundwater extraction) is inherited from the original research and does not describe this subject; no better register entry was chosen.","Research proposition only; empty arrays do not establish the absence of conditions. Whether an installation is classified, its permit conditions and later changes must be checked before use. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-7016b71a-2f4a-42a2-af92-000000000077","evidenceIds":["e1"],"note":"Atomic successor: art. 5.39.0.2, point 3° (use)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e7","e3","e8","e9","e10","e11","e12","e13","e14","e15"],"note":"Latest start among the quoted parts: rubric 39 of the classification list (annex 1 of VLAREM II) is archived in its version from 3 November 2026. The scope article 5.39.0.1 stands in its version from 4 October 2014. The archived text gives art. 5.39.0.2 no start date. There, articles amended after 2005 carry a dated version, so this wording appears to be older. That is an inference, not a recorded date. For the main rule the date is therefore later than strictly necessary."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex text shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-f53da3fd-2497-4226-a29f-aaa6a7c49b14

- inputSha256: `d36410790fbe005ffd611319a0b98f028175f82285193189710ff88933357026`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-a7cb7e8966a0b862be6a544d (context), flemish-vlarem-ii-1995/p-f53da3fd24974226d29faaa6 (cited), flemish-vlarem-ii-1995/p-c4674998e6944cee176d40a0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f53da3fd-2497-4226-a29f-aaa6a7c49b14","kind":"obligation","title":"Archived asbestos removal exposure safeguards","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f53da3fd24974226d29faaa6","versionStart":"2009-03-01","quote":"§ 3. Bij de sloop en verwijdering van asbesthoudend materiaal als vermeld in § 2, 1°, 2° en 3°, moet vezelverspreiding en blootstelling van personen aan asbestvezels verhinderd worden door de volgende maatregelen te nemen :"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f53da3fd24974226d29faaa6","versionStart":"2009-03-01","quote":"1° bevochtigen of fixeren van het materiaal;"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f53da3fd24974226d29faaa6","versionStart":"2009-03-01","quote":"2° de elementen één voor één verwijderen, bij voorkeur manueel, gebruik makend van handwerktuigen of in laatste instantie traagdraaiend gereedschap;"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f53da3fd24974226d29faaa6","versionStart":"2009-03-01","quote":"3° de materialen niet gooien;"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f53da3fd24974226d29faaa6","versionStart":"2009-03-01","quote":"4° de materialen niet breken;"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f53da3fd24974226d29faaa6","versionStart":"2009-03-01","quote":"5° de materialen opslaan in gesloten verpakkingen."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f53da3fd24974226d29faaa6","versionStart":"2009-03-01","quote":"Bij de werkzaamheden mogen geen minderjarigen aanwezig zijn."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f53da3fd24974226d29faaa6","versionStart":"2009-03-01","quote":"Voor persoonlijke bescherming tegen blootstelling wordt gebruik gemaakt van een stofmasker type P3 of gelijkwaardig stofmasker."}],"actor":{"text":"Party undertaking removal of asbestos materials referred to in article 4.7.0.1 §2 items 1–3","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8"]},"action":{"text":"Prevent fibre spread and personal exposure using the stated safeguards; no minors may be present; use P3 or equivalent respiratory protection.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8"]},"conditions":[{"text":"Only the scope explicitly referred to in §2 items 1–3; does not establish authorisation to remove asbestos.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8"]}],"limitations":["Draft reading of the archived plain-text VLAREM II version; article scope, current consolidated and authentic publication, permit conditions, amendments, referenced annexes and transitional rules require verification. The role may be implicit in the passage; confirm the responsible actor. Empty arrays are not findings of absence. No executable rule.","Not authorisation to remove or handle asbestos: occupational health, waste transport, contractor certification and current rules must be verified separately."]}
```

## lk-f8974110-ec62-46e8-80b9-dbe599716ce6

- inputSha256: `514108e17d5d0c0df43201523d23276a6d1f096f3451634896b1396b5302156e`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-d39c921b1966fad187a5c447 (context), flemish-vlarem-ii-1995/p-284b0a5087c1acc8ee9a0d63 (cited), flemish-vlarem-ii-1995/p-052c41a519fa0dac1bcb47a5 (context), flemish-vlarem-ii-1995/p-4159ba1181a172f86de7bf39 (context), flemish-vlarem-ii-1995/p-1c2759759b4315dd5594c710 (cited), flemish-vlarem-ii-1995/p-2cafc00278df0126aa3c5101 (context), flemish-vlarem-ii-1995/p-fb9904cf6cac8210dfd71c00 (cited), flemish-vlarem-ii-1995/p-086976b085a6314103af797c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f8974110-ec62-46e8-80b9-dbe599716ce6","kind":"obligation","title":"VLAREM II art. 5.53.6.1.3 § 2, first to fourth subparagraphs (construction dewatering): the net volume of dewatering water extracted is limited as far as possible or returned underground with best available techniques, through return wells in the same aquifer or infiltration (well, basin or ditch) without causing flooding for third parties; unless the permit states otherwise, returned water meets the groundwater quality standards for undesirable and toxic substances and pH, otherwise the VLAREBO groundwater guide values or the reporting limit, and water above 1600 µS/cm or 250 mg/l chloride may only be returned into groundwater with the same or a higher value","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-284b0a5087c1acc8ee9a0d63","versionStart":"2025-04-08","quote":"De bepalingen van deze onderafdeling zijn van toepassing op de activiteiten, vermeld in subrubriek 53.2 van de indelingslijst."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1c2759759b4315dd5594c710","versionStart":"2025-04-08","quote":"ART 5.53.6.1.3. (vanaf 2025-04-08)"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-fb9904cf6cac8210dfd71c00","versionStart":"2025-04-08","quote":"§2. Het netto onttrokken volume bemalingswater wordt maximaal beperkt of maximaal weer in de ondergrond gebracht, telkens door gebruik te maken van de beste beschikbare technieken. Bemalingswater weer in de ondergrond brengen is mogelijk door te retourneren via retourputten in de watervoerende laag waaruit het is onttrokken, of door het bemalingswater te infiltreren via een infiltratievoorziening zoals een infiltratieput, een infiltratiebekken of een infiltratiegracht. Het weer in de ondergrond brengen veroorzaakt geen wateroverlast voor derden."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-fb9904cf6cac8210dfd71c00","versionStart":"2025-04-08","quote":"Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, voldoet het bemalingswater dat weer in de ondergrond wordt ingebracht, aan:\n1° de milieukwaliteitsnormen voor grondwater voor ongewenste stoffen, voor toxische stoffen en voor de pH, vermeld in artikel 2.4.1.1, §2, eerste lid, van dit besluit;\n2° de richtwaarde voor grondwater, vermeld in bijlage II van het VLAREBO-besluit van 14 december 2007, als er voor de stof geen milieukwaliteitsnorm gedefinieerd is conform artikel 2.4.1.1, §2, eerste lid, van dit besluit;\n3° voor gevaarlijke stoffen, als een waarde voor de stof ontbreekt als vermeld in punt 1° en 2°: de rapportagegrens voor grondwater volgens de referentiemeetmethode."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-fb9904cf6cac8210dfd71c00","versionStart":"2025-04-08","quote":"1° bemalingswater met een geleidbaarheid bij 20 °C hoger dan 1600 μS/cm alleen weer in de ondergrond gebracht worden als het ontvangende grondwater dezelfde of een hogere geleidbaarheid heeft;\n2° bemalingswater met een chlorideconcentratie hoger dan 250 mg/l alleen weer in de ondergrond gebracht worden als het ontvangende grondwater dezelfde of een hogere chlorideconcentratie heeft."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-fb9904cf6cac8210dfd71c00","versionStart":"2025-04-08","quote":"Voor bestaande ingedeelde inrichtingen of activiteiten geldt een nieuwe, strengere waarde als vermeld in het tweede lid, na achttien maanden. Die termijn begint te lopen vanaf de datum van de publicatie van de nieuwe waarden. Onder bestaande ingedeelde inrichtingen of activiteiten worden de ingedeelde inrichtingen of activiteiten verstaan die vergund zijn, waarvan akte genomen is, waarvoor een melding is gedaan, of waarvoor een aanvraag van een omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit is ingediend voor de publicatie van de nieuwe waarde."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-fb9904cf6cac8210dfd71c00","versionStart":"2025-04-08","quote":"Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, mag:"}],"actor":{"text":"Operator of a construction dewatering (subrubric 53.2).","evidenceIds":["e1","e3"]},"action":{"text":"Limits the net extracted volume as far as possible or returns it underground using best available techniques, via return wells in the aquifer it came from or an infiltration facility, without causing flooding for third parties.","evidenceIds":["e3"]},"conditions":[{"text":"Returned water meets (1) the groundwater quality standards of art. 2.4.1.1 § 2 for undesirable and toxic substances and pH, (2) otherwise the guide value of annex II of the VLAREBO decree of 14 December 2007, (3) for hazardous substances without such values, the reporting limit of the reference method (unless the permit states otherwise).","evidenceIds":["e4"]}],"exceptions":[{"text":"The environmental permit may state otherwise, both for the quality standards of returned water and for the conductivity and chloride rule.","evidenceIds":["e4","e7"]}],"timing":[{"text":"New, stricter values apply to existing installations or activities 18 months after their publication.","evidenceIds":["e6"]},{"text":"Article version from 8 April 2025.","evidenceIds":["e2"]}],"quantities":[{"text":"Conductivity above 1600 µS/cm at 20 °C or chloride above 250 mg/l: return only if the receiving groundwater has the same or a higher value.","evidenceIds":["e5"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); art. 5.53.6.1.3 is shown in its version 'vanaf 2025-04-08'. Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","Subsection 5.53.6.1 applies to activities of subrubric 53.2 of the classification list (art. 5.53.6.1.1); the text of rubric 53.2 (understood as dewatering for construction works) is in VLAREM I and was not checked, nor were the permit or notification conditions that may override these rules.","The step order of the cascade is in art. 5.53.6.1.3 § 1 (p-2cafc00278df0126aa3c5101), outside this batch and read as context only.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-fa2203a8-e794-4053-a26e-e5adc9e62d0d

- inputSha256: `0172549b858db51ba0da81eecbe85fd863bef65587823dc5c0ed254f9407dc7c`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-1e20de527da9e06bf4572687 (context), flemish-vlarem-ii-1995/p-fa2203a8e7942053626ee5ad (cited), flemish-vlarem-ii-1995/p-f771d7c29977bd6ad86e3028 (context), flemish-vlarem-ii-1995/p-7cf6a7aff8539eb6f486a972 (context), flemish-vlarem-ii-1995/p-3213d60add37bf625fed6ff5 (cited), flemish-vlarem-ii-1995/p-0b8820aec7f0019b8e77124b (context), flemish-vlarem-ii-1995/p-16f0a978c65455df75aa2af3 (context), flemish-vlarem-ii-1995/p-188d8e25c16e6961d869ba1a (cited), flemish-vlarem-ii-1995/p-7f590c72c314921548115c99 (context), flemish-vlarem-ii-1995/p-bd79acb8b16ec50968d6c9bf (context), flemish-vlarem-ii-1995/p-e8b83401d97fa00c81dfe5af (cited), flemish-vlarem-ii-1995/p-a0649d6b6fa10acd6ef4d3a1 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-b20980a93014b5f8f4fc5fb2 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-54e94804663eee940dbd52ce (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-85f15a1b9dfec46a8858fadb (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-44df85eeb306fe6a877bf2c2 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-80b387df831c6b424da133d3 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-cd6601a53e231a4e6047da7c (context), flemish-permit-government-decree-2015/p-59740c9f67410e84af050ef4 (context), flemish-permit-government-decree-2015/p-6d10800f956e060dda4fbf82 (cited), flemish-permit-government-decree-2015/p-2ad1f47a5dd1d423a942ac5a (context), flemish-permit-government-decree-2015/p-b9a945997945e87050914a05 (context), flemish-permit-government-decree-2015/p-be8f8f533b4e45a3610d7337 (cited), flemish-permit-government-decree-2015/p-7ebf1380a80dfd92b7d97ffd (context)

```json
{"schemaVersion":"1.2.0","id":"lk-fa2203a8-e794-4053-a26e-e5adc9e62d0d","kind":"obligation","title":"VLAREM II annex 5.2.4.1, appendix A, point 2.3 (permanent storage of waste in a deep underground space such as a salt mine, under the landfill rules for rubrics 2.3.6 and 2.4.4): waste is accepted only after a risk assessment specific to that storage site","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-fa2203a8e7942053626ee5ad","versionStart":"2006-08-01","quote":"Aanvaarding van afval op een bepaalde opslagplaats moet worden onderworpen aan een voor die opslagplaats specifieke risicobeoordeling."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3213d60add37bf625fed6ff5","versionStart":"2006-08-01","quote":"BIJLAGE 5.2.4.1. (vanaf 2006-08-01)\nBijlage A\nVEILIGHEIDSBEOORDELING VOOR HET AANVAARDEN VAN AFVAL IN ONDERGRONDSE OPSLAGPLAATSEN"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-188d8e25c16e6961d869ba1a","versionStart":"2014-10-04","quote":"Voor het aanvaarden van afvalstoffen in ondergrondse opslagplaatsen dient een veiligheidsbeoordeling van elke specifieke opslagplaats plaats te vinden, zoals deze is gedefinieerd in bijlage 5.2.4.1 bij dit besluit. Aanvaarding van afvalstoffen is alleen toegestaan als ze in overeenstemming zijn met de specifieke veiligheidsbeoordeling."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e8b83401d97fa00c81dfe5af","versionStart":"2013-09-20","quote":"De afdeling is van toepassing op de inrichtingen, vermeld in rubriek 2.3.6 en rubriek 2.4.4 van de indelingslijst."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-54e94804663eee940dbd52ce","quote":"Afdeling 5.2.4. [Stortplaatsen van afvalstoffen in of op de bodem]"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-80b387df831c6b424da133d3","versionStart":"2026-12-12","quote":"\"ondergrondse opslag van afvalstoffen\" : een permanente afvalopslagvoorziening in een diepe onderaardse ruimte zoals een zout- of kaliummijn;"},{"id":"e7","sourceId":"flemish-permit-government-decree-2015","passageId":"p-6d10800f956e060dda4fbf82","versionId":"1283782","versionStart":"2017-02-23","quote":"- ondergrondse opslag van afvalstoffen : een permanente afvalopslagvoorziening in een diepe onderaardse ruimte zoals een zout- of kaliummijn;"},{"id":"e8","sourceId":"flemish-permit-government-decree-2015","passageId":"p-be8f8f533b4e45a3610d7337","versionId":"1284577","versionStart":"2017-02-23","quote":"Dit besluit treedt in werking op 23 februari 2017, met uitzondering van :"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-fa2203a8e7942053626ee5ad","versionStart":"2006-08-01","quote":"De in punt 1.2 beschreven beoordelingen voor de op een ondergrondse opslagplaats te aanvaarden afvalstoffen dienen aan te tonen dat de mate van isolering van de biosfeer aanvaardbaar is."}],"actor":{"text":"Operator of a permanent deep underground storage for waste that falls under the landfill section 5.2.4; the annex does not name the addressee.","evidenceIds":["e2","e3","e4","e6"]},"action":{"text":"Subject the acceptance of waste to a risk assessment specific to that storage site, and accept waste only in line with it. The assessment must show that the isolation from the biosphere is acceptable.","evidenceIds":["e1","e3","e9"]},"conditions":[{"text":"The rule is about underground storage of waste as VLAREM II defines it: a permanent waste storage facility in a deep underground space such as a salt or potash mine (art. 1.1.2). A buried container or tank, or temporary storage of waste on a site, is not such a facility.","evidenceIds":["e6"]},{"text":"Section 5.2.4 (landfills), to which art. 5.2.4.1.11 belongs, applies to the installations of rubrics 2.3.6 and 2.4.4 of the classification list (art. 5.2.4.0.1).","evidenceIds":["e4","e5"]}],"limitations":["Source: archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…). The archived copy with the versions in force on 13 December 2026 shows the same wording. Later amendments and the Belgian Official Gazette text were not checked.","The passage index files this text under \"Art. 5.2.6.10.1\", which is not the provision; it is annex 5.2.4.1, appendix A, point 2.3. The content of the assessment is in point 1.2; its phases are in lk-0b8820ae-c7f0-419b-ae77-124bc9e62d0b.","Whether such a storage exists or is permitted in Flanders was not checked. Acceptance bans of points 1.2.9 and 2.1 are not stated here.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-02-23","evidenceIds":["e1","e3","e4","e7","e8"],"note":"Later than strictly necessary. The annex is archived in its version from 1 August 2006, art. 5.2.4.0.1 from 20 September 2013 and art. 5.2.4.1.11 from 4 October 2014. The youngest part is the definition of underground storage in art. 1.1.2, which art. 165 of the Flemish government decree of 27 November 2015 added from 23 February 2017; the version of art. 1.1.2 from 12 December 2026 repeats it. The rule itself applied earlier, without that definition."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex text shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-fb07b75d-63ad-4805-b124-b2e7b8d51c19

- inputSha256: `b74103a434d32c4230af00e99f4758eb6417369883f1a0a1e2a0a120ec01e3bb`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-3fd39da858d4c052495ee8b5 (cited), flemish-vlarem-ii-1995/p-fb07b75d63add8055124b2e7 (cited), flemish-vlarem-ii-1995/p-7cf6a7aff8539eb6f486a972 (context), flemish-vlarem-ii-1995/p-350ba6c96e8c7f9c43be0ff0 (context), flemish-vlarem-ii-1995/p-73e99e509109228d03df1c06 (cited), flemish-vlarem-ii-1995/p-a1820375cd9eb915e1228ce4 (context), flemish-vlarem-ii-1995/p-bafafebf4adb1e49a3e2e706 (cited), flemish-vlarem-ii-1995/p-45d850d575a5309bdf13ea51 (context), flemish-vlarem-ii-1995/p-67fbec7900d5186c672d2cd9 (context), flemish-vlarem-ii-1995/p-16a809f212b3d35a4fe16c72 (cited), flemish-vlarem-ii-1995/p-955c4ae9f76315cbd948e178 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-fb07b75d-63ad-4805-b124-b2e7b8d51c19","kind":"exception","title":"VLAREM II art. 5.2.6.10.1 § 2 (extractive waste, transitional rule): the transition periods of § 1 do not apply to extractive waste facilities that were closed on 1 May 2008","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-fb07b75d63add8055124b2e7","versionStart":"2008-08-25","quote":"§ 2. § 1 is niet van toepassing op afvalvoorzieningen die op 1 mei 2008 gesloten zijn."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-73e99e509109228d03df1c06","versionStart":"2008-08-25","quote":"ART. 5.2.6.10.1. (vanaf 2008-08-25)"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3fd39da858d4c052495ee8b5","versionStart":"2008-08-25","quote":"§ 1. Een afvalvoorziening waaraan een vergunning is verleend of die al in bedrijf is op 1 mei 2008, moet uiterlijk op 1 mei 2012 aan de bepalingen van deze afdeling voldoen, behalve de afvalvoorzieningen, vermeld in artikel 5.2.6.8.1, § 1, die uiterlijk op 1 mei 2014 aan de bepalingen van deze afdeling moeten voldoen, en de voorzieningen, vermeld in artikel 5.2.6.7.1, § 4, die binnen de daar aangegeven termijnen aan de bepalingen van deze afdeling moeten voldoen."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-bafafebf4adb1e49a3e2e706","quote":"Afdeling 5.2.6. Afval van winningsindustrieën]"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-16a809f212b3d35a4fe16c72","versionStart":"2008-08-25","quote":"§ 1. De bepalingen van deze afdeling zijn van toepassing op de inrichtingen, vermeld in rubriek 2.3.11 van de indelingslijst."}],"actor":{"text":"Operator of an extractive waste facility (section 5.2.6, rubric 2.3.11) that was closed on 1 May 2008.","evidenceIds":["e1","e4","e5"]},"action":{"text":"Art. 5.2.6.10.1, § 1 does not apply to these facilities. That paragraph obliged facilities that were permitted or in operation on 1 May 2008 to comply with section 5.2.6 by 1 May 2012, those of art. 5.2.6.8.1, § 1 by 1 May 2014, and those of art. 5.2.6.7.1, § 4 within the periods set there.","evidenceIds":["e1","e3"]},"conditions":[{"text":"Section 5.2.6 covers waste from the extractive industries, the installations of rubric 2.3.11 of the classification list (art. 5.2.6.0.1, § 1). It does not cover other waste facilities or landfills.","evidenceIds":["e4","e5"]},{"text":"The facility was closed on 1 May 2008. A facility that closed later does not fall under § 2; for some of these, § 3 sets aside certain provisions (lk-7cf6a7af-f853-4eb6-a486-a972c9e62d0a).","evidenceIds":["e1"]}],"timing":[{"text":"The reference date, 1 May 2008, and the periods of 1 May 2012 and 1 May 2014 have passed. No facility can come under this rule any more by closing now.","evidenceIds":["e1","e3"]}],"limitations":["Source: archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…). The archived copy with the versions in force on 13 December 2026 shows the same wording. Later amendments and the Belgian Official Gazette text were not checked.","Historical date or transition, not a new future compliance deadline.","§ 2 sets aside only § 1. It does not say whether other rules, such as permit conditions or aftercare, still apply to a closed facility. The text does not define here when a facility counts as closed.","The transition periods themselves are in lk-3fd39da8-58d4-4052-b95e-e8b5b8d51c18.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2008-08-25","evidenceIds":["e2","e1"],"note":"Start of the archived version of VLAREM II art. 5.2.6.10.1. The reference date in the text, 1 May 2008, is earlier than this version."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived text shows no end date. The reference date has passed, but the exclusion keeps its effect for facilities that met it. Later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-vlarem-ii-1995 p-93aa58bf82172f74882bb71d (context by lk-19fe197a-73fa-4052-b2f2-6faf6cd24217, lk-393727c5-5856-4a5a-8f89-1f8a4ef2bad0, lk-d1755266-21f6-430e-b7cc-ba24f0f50168)

```text
ART. 5.37.0.1. (vanaf )
Voor de uitbating van sloperijen gelden, benevens de algemene en eventuele bijzondere voor-waarden, de sectorale voorwaarden van hoofdstuk 5.2.
```

### flemish-vlarem-ii-1995 p-e0aef514b6026299a0c0026b (cited by lk-19fe197a-73fa-4052-b2f2-6faf6cd24217, lk-393727c5-5856-4a5a-8f89-1f8a4ef2bad0, lk-d1755266-21f6-430e-b7cc-ba24f0f50168)

```text
ART. 5.39.0.2. (vanaf )
Onverminderd de voorschriften van het Koninklijk Besluit van 18 oktober 1991 betreffende de stoomtoestellen met betrekking tot de arbeidsveiligheid dienen de stoomtoestellen te beantwoorden aan de volgende voorschriften:
1° de toestellen en hun toebehoren zijn gebouwd volgens een code van goede praktijk, en weerstaan aan de mechani-sche, thermische of chemische invloeden die zij bij het gebruik kunnen ondergaan; dit wordt bevestigd door een attest afgeleverd door een milieudeskundige erkend in de discipline toestellen en installaties onder druk, een bevoegd persoon of door de constructeur; in deze attesten wordt ondubbelzinnig verklaard dat de toestellen veilig kunnen gebruikt worden binnen de door de exploitant vooropgestelde bedrijfsomstandigheden;
2° de stoomtoestellen dienen derwijze opgesteld dat het gevaar voor de buurt tot een minimum wordt beperkt;
3° het gebruik van de toestellen en hun toebehoren gebeurt op een wijze dat geen gevaar of overdreven hinder door uitwasemingen, stof, reuk, geluid of trillingen ontstaat.
```

### flemish-vlarem-ii-1995 p-5af6cfb3d03e79ae17c7e034 (context by lk-19fe197a-73fa-4052-b2f2-6faf6cd24217, lk-393727c5-5856-4a5a-8f89-1f8a4ef2bad0, lk-d1755266-21f6-430e-b7cc-ba24f0f50168)

```text
ART. 5.41.1.1. (vanaf )
De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in rubriek 41 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-6d8fa7bc6ab0389cdf071752 (context by lk-19fe197a-73fa-4052-b2f2-6faf6cd24217, lk-393727c5-5856-4a5a-8f89-1f8a4ef2bad0, lk-d1755266-21f6-430e-b7cc-ba24f0f50168)

```text
ART. 5.39.0.1. (vanaf 2014-10-04)
```

### flemish-vlarem-ii-1995 p-d25580ed3c8f07b72ee4ba64 (cited by lk-19fe197a-73fa-4052-b2f2-6faf6cd24217, lk-393727c5-5856-4a5a-8f89-1f8a4ef2bad0, lk-d1755266-21f6-430e-b7cc-ba24f0f50168)

```text
§ 1. De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in ru-briek 39 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-a6e1e05f5b24ba14551f84e4 (cited by lk-19fe197a-73fa-4052-b2f2-6faf6cd24217, lk-393727c5-5856-4a5a-8f89-1f8a4ef2bad0, lk-d1755266-21f6-430e-b7cc-ba24f0f50168)

```text
§ 2. ...
```

### flemish-vlarem-ii-1995 p-4caf786bf97270becf1ac12d (context by lk-19fe197a-73fa-4052-b2f2-6faf6cd24217, lk-393727c5-5856-4a5a-8f89-1f8a4ef2bad0, lk-d1755266-21f6-430e-b7cc-ba24f0f50168)

```text
ART. 5.41.1.2. (vanaf 2014-10-04)
Afgassen worden op de plaats waar ze ontstaan opgevangen en zo nodig naar een afgasbehandelingsinstallatie geleid.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-945987c178061e6f5023bffc (context by lk-19fe197a-73fa-4052-b2f2-6faf6cd24217, lk-393727c5-5856-4a5a-8f89-1f8a4ef2bad0, lk-d1755266-21f6-430e-b7cc-ba24f0f50168)

```text
5.35.2.2.
5.35.2.2. (04/10/2014 - ...)
Afdeling 5.35.3. Rouwkamers waar balseming wordt toegepast
5.35.3.1.
5.35.3.1. (... - ...)
5.35.3.2.
5.35.3.2. (04/10/2014 - ...)
HOOFDSTUK 5.36. RUBBER
5.36.0.1.
5.36.0.1. (... - ...)
5.36.0.2.
5.36.0.2. (... - ...)
5.36.0.3.
5.36.0.3. (01/06/2015 - ...)
5.36.0.4.
5.36.0.4. (04/10/2014 - ...)
HOOFDSTUK 5.37. SLOPERIJEN
5.37.0.1.
5.37.0.1. (... - ...)
HOOFDSTUK 5.38. SPRINGSTOFFEN
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-3f4dac1c096c19567b1e9141 (cited by lk-19fe197a-73fa-4052-b2f2-6faf6cd24217, lk-393727c5-5856-4a5a-8f89-1f8a4ef2bad0, lk-d1755266-21f6-430e-b7cc-ba24f0f50168)

```text
5.38.0.1.
5.38.0.1. (... - ...)
5.38.0.2.
5.38.0.2. (26/11/2022 - ...)
5.38.0.3.
5.38.0.3. (01/10/2019 - ...)
HOOFDSTUK 5.39. STOOMTOESTELLEN
5.39.0.1.
5.39.0.1. (04/10/2014 - ...)
5.39.0.2.
5.39.0.2. (... - ...)
HOOFDSTUK 5.40. TABAK
5.40.0.1.
5.40.0.1. (... - ...)
HOOFDSTUK 5.41. TEXTIEL
[Afdeling 5.41.1. Algemene bepalingen]
5.41.1.1.
5.41.1.1. (... - ...)
5.41.1.2.
5.41.1.2. (04/10/2014 - ...)
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-1ee20e5ed501a245ef32253b (context by lk-19fe197a-73fa-4052-b2f2-6faf6cd24217, lk-393727c5-5856-4a5a-8f89-1f8a4ef2bad0, lk-d1755266-21f6-430e-b7cc-ba24f0f50168)

```text
5.41.1.3.
5.41.1.3. (01/06/2015 - ...)
5.41.1.4.
5.41.1.4. (23/02/2017 - ...)
5.41.1.5.
5.41.1.5. (01/03/2009 - ...)
[Afdeling 5.41.2. Inrichtingen voor het chemisch reinigen van textiel]
5.41.2.1.
5.41.2.1. (04/10/2014 - ...)
5.41.2.2.
5.41.2.2. (23/02/2017 - ...)
5.41.2.3.
5.41.2.3. (... - ...)
5.41.2.4.
5.41.2.4. (... - ...)
5.41.2.5.
5.41.2.5. (01/06/2015 - ...)
5.41.2.6.
5.41.2.6. (... - ...)
HOOFDSTUK 5.42. TRANSPORTMIDDELENFABRIEKEN
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-9a7b82c57e34332381c34067 (context by lk-19fe197a-73fa-4052-b2f2-6faf6cd24217, lk-393727c5-5856-4a5a-8f89-1f8a4ef2bad0, lk-d1755266-21f6-430e-b7cc-ba24f0f50168)

```text
ART 2.17.1. (vanaf 2026-08-17)
Er wordt een onafhankelijk Wetenschappelijk Comité Luchtemissies Veeteelt opgericht, dat altijd opereert vanuit wetenschappelijke integriteit en dat bestaat uit deskundigen in materies die verband houden met:
1° het meten en karakteriseren (inclusief risico-evaluatie) van luchtemissies door veehouderijen en mestverwerking, inclusief risico-evaluatie;
2° het beoordelen van relevante technieken voor emissiereductie en remediëring.
Het Wetenschappelijk Comité Luchtemissies Veeteelt adviseert over en onderzoekt alle aangelegenheden inzake luchtemissies door veehouderijen en mestverwerking, inclusief de volgende luchtemissies: ammoniak, fijn stof, geur, biologische agentia en broeikasgassen. Dat gebeurt zowel op verzoek van de minister, als op eigen initiatief.
Het Wetenschappelijk Comité Luchtemissies Veeteelt kan worden geïnformeerd en voor advies geraadpleegd over de ontwerpen van Vlaamse decreten en uitvoeringsbesluiten, de ontwerpen van ministeriële besluiten en andere beleidsdocumenten over luchtemissies door veehouderijen en mestverwerking.
De advisering van het Wetenschappelijk Comité Luchtemissies Veeteelt is steeds facultatief en niet-bindend.
Het Comité bestaat uit ten hoogste 15 leden. De minister benoemt de leden van het Wetenschappelijk Comité Luchtemissies Veeteelt op grond van hun bijzondere wetenschappelijke en technische bekwaamheid inzake de betreffende materies, voor een periode van vier jaar. De leden van het Comité zijn actieve personeelsleden van een onderzoeksentiteit van de Vlaamse Overheid, van een universiteit of van een organisatie actief in het praktijkonderzoek en erkend op basis van artikel 17 van het decreet van 28 juni 2013 betreffende het landbouw- en visserijbeleid.
Het mandaat van de benoemde leden is hernieuwbaar voor een periode van telkens vier jaar. De minister bepaalt de onverenigbaarheden met betrekking tot de beroepsuitoefening van de leden en eventuele externe experten.
De leden van het Wetenschappelijk Comité Luchtemissies Veeteelt ontvangen de volgende vergoedingen en terugbetalingen:
1° een vaste vergoeding op jaarbasis;
2° een presentiegeld per plenaire vergadering, werkgroepvergadering van het Wetenschappelijk Comité Luchtemissies Veeteelt, of vergadering tussen de voorzitter van het Wetenschappelijk Comité Luchtemissies Veeteelt en de voorzitter van het Administratief Team Luchtemissies Veeteelt;
3° de terugbetaling van de gemaakte reiskosten in het kader van de vergaderingen van het Wetenschappelijk Comité Luchtemissies Veeteelt.
Het Wetenschappelijk Comité Luchtemissies Veeteelt kan voor één of meerdere taken als vermeld in het tweede lid, tijdelijk een beroep doen op externe experten die geen lid zijn van het Wetenschappelijk Comité Luchtemissies Veeteelt. De experten waarop het Wetenschappelijk Comité Luchtemissies Veeteelt een beroep doet, ontvangen eveneens presentiegelden en een terugbetaling van de gemaakte reiskosten.
De minister bepaalt de hoogte van de vaste jaarlijkse vergoeding, van de presentiegelden per vergadering van het Wetenschappelijk Comité Luchtemissies Veeteelt, evenals het maximum aan presentiegelden dat een lid van het Wetenschappelijk Comité Luchtemissies Veeteelt of een externe expert jaarlijks kan ontvangen. De terugbetaling van de reiskosten gebeurt overeenkomstig de regels die van toepassing zijn op de personeelsleden van de Vlaamse overheid.
De leden van het Wetenschappelijk Comité Luchtemissies Veeteelt die desgevallend personeelsleden zijn van de Vlaamse overheid, het Instituut voor Landbouw-, Visserij- of Voedingsonderzoek, de Vlaamse Instelling voor Technologisch Onderzoek, of van een organisatie actief in het praktijkonderzoek en erkend op basis van artikel 17 van het decreet van 28 juni 2013 betreffende het landbouw- en visserijbeleid, ontvangen geen presentiegelden of jaarlijkse vergoeding.
Het Wetenschappelijk Comité Luchtemissies Veeteelt stelt een huishoudelijk reglement op. Er zal een secretariaat worden opgericht voor dossierbeheer en adviesvoorbereiding.
De minister kan nadere regels bepalen betreffende de samenstelling en de werking van het Wetenschappelijk Comité Luchtemissies Veeteelt.
Art. Rubriek 37 tot 45.18. (vanaf 2026-11-03)
37. | […]
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-e3d8ec3d1a1e46e654697d0f (cited by lk-19fe197a-73fa-4052-b2f2-6faf6cd24217, lk-393727c5-5856-4a5a-8f89-1f8a4ef2bad0, lk-d1755266-21f6-430e-b7cc-ba24f0f50168)

```text
38. | Springstoffen
38.1. | inrichtingen voor de bereiding, behandeling of verwerking van springstof, met inbegrip van de inrichtingen voor de terugwinning of vernietiging van explosieve stoffen, met uitzondering van: 1° de werkplaatsen voor het laden van jachtpatronen bij wapensmeden en andere kleinhandelaars; 2° de ruimtes voor het maken en herladen van munitie voor: a) eigen gebruik; b) traditionele of historische schietactiviteiten | 1 | M | A | M2 | B
38.2. | werkplaatsen voor het laden van jachtpatronen bij wapensmeden en andere kleinhandelaars | 2
38.3. | opslagplaatsen voor springstoffen waarvan de inhoud:
uitzondering: vallen niet onder deze indelingsrubriek: producten die iedereen zonder vergunning onder zich kan houden overeenkomstig het koninklijk besluit van 23 september 1958 houdende algemeen reglement betreffende het fabriceren, opslaan, onder zich houden, verkopen, vervoeren en gebruik van springstoffen, inzonderheid artikel 265.
1° | beperkt is tot de hoeveelheden die voor 24 uur arbeid worden uitgereikt, of beperkt is tot het verbruik van drie arbeidsdagen of in winkelruimten, voor het publiek toegankelijk, beperkt is tot maximaal 4 kg in feest- en seinvuurwerk vervat pyrotechnisch sas | 3
2° | meer bedraagt dan de hoeveelheden, vermeld in 1° | 2
39. | Stoomtoestellen en warmwatertoestellen (vastgeplaatste) (begrippen overeenkomstig het koninklijk besluit van 18 oktober 1991 betreffende de stoomtoestellen)
39.1. | andere stoomgeneratoren dan lagedrukstoomgeneratoren, met een individuele inhoud van:
1° | 25 l tot en met 500 l | 3
2° | meer dan 500 l tot en met 5000 l | 2 | T | N
3° | meer dan 5000 l | 2 | | N
39.2. | stoomvaten, met inbegrip van warmtewisselaars waarvan de primaire ruimte als stoomvat wordt beschouwd, met een individuele inhoud van:
1° | 300 l tot en met 5000 l | 3
2° | meer dan 5000 l | 2 | T
39.3. | lagedrukstoomgeneratoren, met een individuele inhoud van 300 l of meer | 3
39.4. | andere warmtewisselaars dan de warmtewisselaars, vermeld in rubriek 39.2, en de warmtewisselaars voor op een stoomdistributienet aangesloten woningen, met een individuele inhoud van de secundaire ruimte van:
1° | 25 l tot en met 5000 l | 3
2° | meer dan 5000 l | 2 | T
39.5. | overige stoomtoestellen stoommachines (zuigermachines, turbines) met een totaal vermogen (het vermogen van de brander valt onder rubriek 43) van:
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-3da4e42ba44ebed6afd165d0 (cited by lk-19fe197a-73fa-4052-b2f2-6faf6cd24217, lk-393727c5-5856-4a5a-8f89-1f8a4ef2bad0, lk-d1755266-21f6-430e-b7cc-ba24f0f50168)

```text
1° | 1 tot en met 100 MW | 2
2° | meer dan 100 MW | 1 | | B | M2
39.6. | industriële installaties voor de productie van warm water met een totaal vermogen (het vermogen van de brander valt onder rubriek 43) van:
1° | 1 tot en met 50 MW | 2
2° | meer dan 50 MW | 1 | | N
39.7. | industriële installaties voor het transport van stoom of warm water (uitgezonderd de transportleidingen) met een totaal vermogen van:
1° | 10 tot en met 200 kW | 2
2° | meer dan 200 kW | 1 | | N
40. | Tabak
40.1. | inrichtingen voor het behandelen van tabak of het vervaardigen van tabakswaren met een geïnstalleerde totale drijfkracht van:
1° | a) | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | 3
b) | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3
2° | a) | meer dan 200 kW, als de inrichting volledig is gelegen in een industriegebied | 2 | | | | O
b) | meer dan 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied ander dan industriegebied | 2 | | | | O
40.2. | opslagplaatsen voor tabak of tabakswaren met een capaciteit van meer dan 10 ton, met uitzondering van de opslagplaatsen, vermeld in rubriek 48. | 2
41. | Textiel (vezels, garen, wol, weefsels, breiwerk, vlechtwerk, textielwaren, kunststoffen en soortgelijke producten)
41.1. | inrichtingen voor het mechanisch behandelen van textiel met een geïnstalleerde totale drijfkracht van:
1° | a) | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | 3
b) | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3
2° | a) | meer dan 200 kW, als de inrichting volledig is gelegen in een industriegebied | 2
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-5f94ecf74dfc42f2e39a0f6a (context by lk-19fe197a-73fa-4052-b2f2-6faf6cd24217, lk-393727c5-5856-4a5a-8f89-1f8a4ef2bad0, lk-d1755266-21f6-430e-b7cc-ba24f0f50168)

```text
b) | meer dan 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 2
41.2. | inrichtingen voor het vervaardigen van weefsels, breiwerk, vlechtwerk, textielwaren en soortgelijke producten met een geïnstalleerde totale drijfkracht van:
1° | a) | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | 3
b) | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3
2° | a) | meer dan 200 kW tot en met 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 2
b) | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 2
3° | a) | meer dan 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 2 | | B
b) | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 2 | | B
41.3. | wolontvettingsfabrieken, wolwasserijen, alsook het kammen of carboniseren van wol met een geïnstalleerde totale drijfkracht van:
1° | a) | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | 3 | | | | O
b) | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3 | | | | O
2° | a) | meer dan 200 kW tot en met 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 2 | M | | | A
b) | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 2 | M | | | A
3° | a) | meer dan 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 1 | M | B | M2 | A
b) | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 1 | M | B | M2 | A
41.4. | inrichtingen voor het chemisch reinigen, voorbehandelen en behandelen van textiel, alsook textielveredeling (uitgezonderd de inrichtingen, vermeld in rubriek 41.9 en 46), met een geïnstalleerde totale drijfkracht van:
1° | a) | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | 3 | | | | B
b) | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3 | | | | B
2° | a) | meer dan 200 kW tot en met 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 2 | M | | | B
b) | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 2 | M | | | B
```

### flemish-vlarem-ii-1995 p-6d7defa094e03fc58186a852 (cited by lk-39a18eb7-bd0d-47df-bf9e-370cb8d51c17, lk-6d7defa0-94e0-4fc5-a186-a852a7c49b11)

```text
§ 4. De omvang van de garantie wordt periodiek aangepast, afhankelijk van elke rehabilitatiewerkzaamheid die op het door de afvalvoorziening aangetaste terrein moet worden uitgevoerd, zoals beschreven in het afvalbeheersplan, opgesteld conform subafdeling 5.2.6.2 en vereist door de vergunning.
```

### flemish-vlarem-ii-1995 p-39a18eb7bd0d77dfff9e370c (cited by lk-39a18eb7-bd0d-47df-bf9e-370cb8d51c17, lk-6d7defa0-94e0-4fc5-a186-a852a7c49b11)

```text
§ 5. Als de in artikel 5.2.6.6.1, § 2, vermelde instanties instemmen met de sluiting, dan verstrekken ze aan de Openbare Vlaamse Afvalstoffenmaatschappij een schriftelijke verklaring die de Openbare Vlaamse Afvalstoffenmaatschappij moet toelaten de exploitant te ontslaan van de verplichting tot financiële zekerheid, vermeld in § 1, met uitzondering van de verplichtingen die betrekking hebben op de fase na de sluiting van de afvalvoorziening, overeenkomstig artikel 5.2.6.6.1, § 3.
```

### flemish-vlarem-ii-1995 p-9de2a19ac784b853f319af85 (context by lk-39a18eb7-bd0d-47df-bf9e-370cb8d51c17)

```text
ART. 5.2.6.9.1. (vanaf 2008-08-25)
```

### flemish-vlarem-ii-1995 p-ddf2acf31cd476ccdc04d058 (context by lk-39a18eb7-bd0d-47df-bf9e-370cb8d51c17)

```text
ART. 5.2.6.4.1. (vanaf 2008-08-25)
Als met het oog op rehabilitatie- en bouwdoeleinden winningsafval wordt teruggeplaatst in de door bovengrondse of ondergrondse winning ontstane uitgegraven ruimten, moeten passende maatregelen genomen te worden om :
1° de stabiliteit van het winningsafval veilig te stellen overeenkomstig, mutatis mutandis, artikel 5.2.6.5.1, § 1 en § 2;
2° de verontreiniging van bodem, oppervlaktewater en grondwater te voorkomen overeenkomstig, mutatis mutandis, artikel 5.2.6.7.1, § 1 en § 3;
3° te zorgen voor de monitoring van het winningsafval en de uitgegraven ruimte overeenkomstig, mutatis mutandis, artikel 5.2.6.6.1, § 3.
```

### flemish-vlarem-ii-1995 p-1991621b8bbbadb164d30096 (cited by lk-39a18eb7-bd0d-47df-bf9e-370cb8d51c17, lk-6d7defa0-94e0-4fc5-a186-a852a7c49b11)

```text
ART. 5.2.6.8.1. (vanaf 2008-08-25)
```

### flemish-vlarem-ii-1995 p-06bc6914fb616f546c4d46ce (cited by lk-39a18eb7-bd0d-47df-bf9e-370cb8d51c17, lk-6d7defa0-94e0-4fc5-a186-a852a7c49b11)

```text
§ 1. Voor wordt begonnen met werkzaamheden waarbij afval in een afvalvoorziening wordt opgestapeld of gestort, wordt verlangd dat ten voordele van de Openbare Vlaamse Afvalstoffenmaatschappij een financiële zekerheid wordt gesteld zoals als vermeld in artikel 5.2.4.7.1, zodat :
1° alle verplichtingen die voortvloeien uit de vergunning, inclusief bepalingen voor na de sluiting, worden nagekomen;
2° op elk moment middelen beschikbaar zijn voor de rehabilitatie van het terrein dat door de afvalvoorziening is aangetast, zoals beschreven in het afvalbeheersplan, opgesteld conform subafdeling 5.2.6.2 en vereist volgens de vergunning.
```

### flemish-vlarem-ii-1995 p-67fbec7900d5186c672d2cd9 (context by lk-39a18eb7-bd0d-47df-bf9e-370cb8d51c17, lk-6c5e2a5a-45a9-4fd1-ad9c-439fa7c49b0f, lk-6d7defa0-94e0-4fc5-a186-a852a7c49b11, lk-fb07b75d-63ad-4805-b124-b2e7b8d51c19)

```text
ART. 5.2.6.0.1. (vanaf 2008-08-25)
```

### flemish-vlarem-ii-1995 p-16a809f212b3d35a4fe16c72 (cited by lk-39a18eb7-bd0d-47df-bf9e-370cb8d51c17, lk-6c5e2a5a-45a9-4fd1-ad9c-439fa7c49b0f, lk-6d7defa0-94e0-4fc5-a186-a852a7c49b11, lk-fb07b75d-63ad-4805-b124-b2e7b8d51c19)

```text
§ 1. De bepalingen van deze afdeling zijn van toepassing op de inrichtingen, vermeld in rubriek 2.3.11 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-955c4ae9f76315cbd948e178 (cited by lk-39a18eb7-bd0d-47df-bf9e-370cb8d51c17, lk-6c5e2a5a-45a9-4fd1-ad9c-439fa7c49b0f, lk-6d7defa0-94e0-4fc5-a186-a852a7c49b11, lk-fb07b75d-63ad-4805-b124-b2e7b8d51c19)

```text
§ 2. Artikel 5.2.1.6, artikel 5.2.6.5.1, § 3, artikel 5.2.6.6.1, artikel 5.2.6.7.1, § 4, en artikel 5.2.6.8.1 zijn niet van toepassing op inert afval en afval uit de winning, de behandeling en de opslag van turf, tenzij deze worden gestort in een afvalvoorziening van categorie A.
```

### flemish-vlarem-ii-1995 p-e2bda0b5ecc44a133874b14b (cited by lk-39a18eb7-bd0d-47df-bf9e-370cb8d51c17, lk-6c5e2a5a-45a9-4fd1-ad9c-439fa7c49b0f, lk-6d7defa0-94e0-4fc5-a186-a852a7c49b11)

```text
Artikel 5.2.6.5.1, § 3, artikel 5.2.6.6.1, § 3 en § 4, artikel 5.2.6.7.1, § 4 en artikel 5.2.6.8.1 zijn niet van toepassing op niet-gevaarlijk niet-inert afval, tenzij deze worden gestort in een afvalvoorziening van catergorie A.
```

### flemish-vlarem-ii-1995 p-6c5e2a5a45a94fd15d9c439f (cited by lk-39a18eb7-bd0d-47df-bf9e-370cb8d51c17, lk-6c5e2a5a-45a9-4fd1-ad9c-439fa7c49b0f, lk-6d7defa0-94e0-4fc5-a186-a852a7c49b11)

```text
ART. 5.2.6.1.1. (vanaf 2008-08-25)
De nodige maatregelen moeten worden getroffen opdat winningsafval wordt beheerd zonder gevaar voor de menselijke gezondheid en zonder dat procédés of methoden worden aangewend die het milieu kunnen schaden, en met name zonder risico voor water, lucht, bodem, fauna en flora, zonder geluids- of stankhinder te veroorzaken, en zonder schade te berokkenen aan het landschap of aan waardevolle gebieden. De nodige maatregelen moeten ook worden genomen om het onbeheerd achterlaten of het ongecontroleerd lozen of verwijderen van winningsafval te verbieden.
```

### flemish-vlarem-ii-1995 p-0ea7cff5a3afff391dca60bd (context by lk-39a18eb7-bd0d-47df-bf9e-370cb8d51c17)

```text
§ 1. De sluitingsprocedure mag pas aanvangen als voldaan is aan één van de volgende voorwaarden :
1° de toepasselijke voorwaarden, vermeld in de vergunning, zijn vervuld;
2° zowel de afdeling, bevoegd voor milieuhandhaving, als de afdeling, bevoegd voor natuurlijke rijkdommen, heeft op verzoek van de exploitant toestemming verleend;
3° zowel de afdeling, bevoegd voor milieuhandhaving, als de afdeling, bevoegd voor natuurlijke rijkdommen, heeft daartoe een gemotiveerd besluit genomen.
```

### flemish-vlarem-ii-1995 p-e3b259889d8b41eb4b62671d (cited by lk-39a18eb7-bd0d-47df-bf9e-370cb8d51c17)

```text
§ 2. Een afvalvoorziening mag pas als definitief gesloten worden beschouwd nadat zowel de afdeling, bevoegd voor milieuhandhaving, als de afdeling bevoegd, voor natuurlijke rijkdommen, zonder onnodig uitstel een eindinspectie heeft uitgevoerd op het terrein dat door de afvalvoorziening wordt aangetast, alle rapporten heeft beoordeeld die door de exploitant zijn ingediend, officieel heeft verklaard dat het terrein is gerehabiliteerd en aan de exploitant heeft medegedeeld dat ze de sluiting goedkeurt.
Die goedkeuring doet niets af aan de verplichtingen van de exploitant die volgen uit de vergunningsvoorwaarden of andere wettelijke bepalingen.
```

### flemish-vlarem-ii-1995 p-7d34be821ce8d29350b201c6 (cited by lk-39a18eb7-bd0d-47df-bf9e-370cb8d51c17)

```text
§ 3. De exploitant is verantwoordelijk voor het onderhoud, de monitoring, de controle en corrigerende maatregelen van de afvalvoorziening in de fase na de sluiting. Die periode bedraagt ten minste dertig jaar.
Om te voldoen aan de relevante milieuvoorwaarden, vermeld in dit besluit en het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018 en de uitvoeringsbesluiten ervan, zal de exploitant onder meer de fysische en chemische stabiliteit van de voorziening onder controle houden en eventuele negatieve milieueffecten tot een minimum beperken, in het bijzonder met betrekking tot het oppervlaktewater en grondwater, door te verzekeren dat :
1° alle structuren die deel uitmaken van de voorziening, worden gemonitord en in stand gehouden, met controle en meetapparatuur die altijd gebruiksklaar is;
2° als dat van toepassing is, overloopkanalen en afvoerkanalen schoon en vrij worden gehouden.
```

### flemish-vlarem-ii-1995 p-852f8f42f3baea0ce0d8755e (context by lk-39a18eb7-bd0d-47df-bf9e-370cb8d51c17)

```text
§ 3. De exploitant brengt de afdeling, bevoegd voor milieuhandhaving, en de afdeling, bevoegd voor natuurlijke rijkdommen, zonder onnodig uitstel en in elk geval binnen 48 uur op de hoogte van alle gebeurtenissen die van invloed kunnen zijn op de stabiliteit van de voorziening, alsook van alle belangrijke nadelige milieueffecten die bij de controle- en monitoringsprocedures van de afvalvoorziening aan het licht komen. De exploitant voert het interne noodplan, indien van toepassing, uit en volgt alle overige instructies van de toezichthoudende overheid voor de te treffen correctieve maatregelen.
De exploitant betaalt de kosten van de te treffen maatregelen.
De exploitant brengt jaarlijks op basis van verzamelde gegevens aan de afdeling, bevoegd voor milieuhandhaving, en ook aan de afdeling, bevoegd voor natuurlijke rijkdommen, verslag uit van alle monitoringsresultaten om aan te tonen dat wordt voldaan aan de voorschriften van de vergunning, en om de kennis van het gedrag van afval en afvalvoorziening te vergroten. Op basis van dat rapport kan de bevoegde autoriteit besluiten dat validering door een onafhankelijke deskundige noodzakelijk is.
```

### flemish-vlarem-ii-1995 p-fcebffe9350b082143817be9 (cited by lk-39a18eb7-bd0d-47df-bf9e-370cb8d51c17)

```text
ART. 5.2.6.6.1. (vanaf 2019-01-01)
```

### flemish-vlarem-ii-1995 p-8e17f33505cf159ab6990cfa (context by lk-39a18eb7-bd0d-47df-bf9e-370cb8d51c17)

```text
§ 4. Na de sluiting van de afvalvoorziening brengt de exploitant zowel de afdeling, bevoegd voor milieuhandhaving, als de afdeling, bevoegd voor natuurlijke rijkdommen, onmiddellijk op de hoogte van alle gebeurtenissen of ontwikkelingen die van invloed kunnen zijn op de stabiliteit van een voorziening, alsook van alle belangrijke nadelige milieueffecten die bij de relevante controle- en monitoringsprocedures aan het licht komen. De exploitant voert het interne noodplan, indien van toepassing, uit en volgt alle overige instructies van de toezichthoudende overheid voor de te treffen correctieve maatregelen.
De exploitant betaalt de kosten van de te treffen maatregelen.
Alle monitoringsresultaten die zijn opgesteld op basis van verzamelde gegevens, moeten met een frequentie die is opgelegd in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, gerapporteerd worden aan de afdeling, bevoegd voor milieuhandhaving, en de afdeling, bevoegd voor natuurlijke rijkdommen, dit om aan te tonen dat wordt voldaan aan de voorschriften van de vergunning en om de kennis van het gedrag van afval en afvalvoorzieningen te vergroten.
```

### flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03 p-4bc47cd66237cba60e49a3bd (context by lk-39a18eb7-bd0d-47df-bf9e-370cb8d51c17, lk-6c5e2a5a-45a9-4fd1-ad9c-439fa7c49b0f, lk-6d7defa0-94e0-4fc5-a186-a852a7c49b11)

```text
2.3.6. | a) | 2° | | monostortplaats voor inerte afvalstoffen | | | | 1 | O,W | B | M2 | A
2.3.6. | b) | categorie 2: stortplaats voor niet-gevaarlijke afvalstoffen
2.3.6. | b) | 1° | | stortplaats voor gemengde niet-gevaarlijke huishoudelijke vaste afvalstoffen met hoog gehalte aan organisch/bioafbreekbaar en anorganisch afval | | | | 1 | G,O,W | A | M2 | B
2.3.6. | b) | 2° | | stortplaats voor voornamelijk organisch niet-gevaarlijke afvalstoffen | | | | 1 | G,O,W | A | M2 | B
2.3.6. | b) | 3° | | stortplaats voor anorganische niet-gevaarlijke afvalstoffen met laag organisch/bioafbreekbaar gehalte | | | | 1 | G,O,W | A | M2 | B
2.3.6. | b) | 4° | | monostortplaats voor andere niet-gevaarlijke afvalstoffen dan inerte afvalstoffen | | | | 1 | G,O,W | A | M2 | B
2.3.6. | b) | 5° | | stortplaats voor niet-gevaarlijke afvalstoffen van iedere andere oorsprong die voldoen aan de criteria voor de aanvaarding van afvalstoffen op stortplaatsen voor niet-gevaarlijk afval (criteria: zie afdeling 5.2.4 van dit besluit) | | | | 1 | G,O,W | A | M2 | B
2.3.6. | b) | 6° | | stortplaats voor stabiele, niet-reactieve gevaarlijke afvalstoffen (bijvoorbeeld verharde of verglaasde afvalstoffen) met een uitlooggedrag dat gelijkwaardig is aan dat van de niet-gevaarlijke afvalstoffen, vermeld in 5°, die voldoen aan de relevante aanvaardingscriteria (criteria: zie afdeling 5.2.4 van dit besluit) Die gevaarlijke afvalstoffen worden niet gestort in cellen die voor biologisch afbreekbare niet-gevaarlijke afvalstoffen bestemd zijn. | | | | 1 | G,O,W | A | M2 | B
2.3.6. | c) | categorie 1: stortplaats voor gevaarlijke afvalstoffen
2.3.6. | c) | 1° | | stortplaats voor gevaarlijke afvalstoffen die voldoen aan de criteria voor de aanvaarding van afvalstoffen op stortplaatsen voor gevaarlijke afvalstoffen (criteria: zie afdeling 5.2.4 van dit besluit) | | | | 1 | G,O,W | A | M2 | B
2.3.6. | c) | 2° | | monostortplaats voor gevaarlijke afvalstoffen | | | | 1 | G,O,W | A | M2 | B
2.3.6. | c) | 3° | | monostortplaatsen voor gevaarlijke afvalstoffen die bestaan uit asbestcement of andere asbesthoudende bouwmaterialen waarin asbest in gebonden vorm aanwezig is | | | | 1 | G,O,W | B | M2 | B
2.3.6. | c) | 4° | | ondergrondse opslagplaats voor gevaarlijke afvalstoffen | | | | 1 | N,G,O,W | B | M2 | B
2.3.7. | opslag en behandeling van bagger- of ruimingsspecie die niet voldoet aan de bepalingen voor het gebruik van bodemmaterialen, vermeld in het Bodemdecreet van 27 oktober 2006 en het VLAREBO-besluit van 14 december 2007 Uitzondering : De tijdelijke oeverdeponie bij de ontwatering van bagger- of ruimingsspecie of bij noodruiming die wordt uitgevoerd overeenkomstig de procedure voor tijdelijke oeverdeponie bij de ontwatering van bagger- of ruimingsspecie, respectievelijk de procedure voor tijdelijke oeverdeponie bij noodruiming van bagger- of ruimingsspecie, vermeld in het VLAREBO-besluit van 14 december 2007, is niet vergunningsplichtig en is dus niet ingedeeld in deze rubriek.
2.3.7. | a) | monostortplaatsen voor bagger- of ruimingsspecie | | | | | | 1 | N,O,W | B | M2 | A
2.3.7. | b) | terugstorten van bagger- of ruimingsspecie in de waterloop waaruit ze afkomstig is | | | | | | 2 | O,T
2.3.7. | c) | opslag van bagger- of ruimingsspecie in afwachting van behandeling | | | | | | 2 | O,T | | | A
2.3.7. | d) | mechanische, fysisch-chemische of biologische behandeling van bagger- of ruimingsspecie | | | | | | 2 | O,T | | | A
2.3.8. | […]
2.3.9. | ...
```

### flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03 p-f37a045ffd60f80f30ffa8c5 (cited by lk-39a18eb7-bd0d-47df-bf9e-370cb8d51c17, lk-6c5e2a5a-45a9-4fd1-ad9c-439fa7c49b0f, lk-6d7defa0-94e0-4fc5-a186-a852a7c49b11)

```text
2.3.10. | […]
2.3.11. | Het verzamelen of storten van winningsafval op een terrein, ongeacht of dat afval zich in vaste vorm, in een oplossing, in een suspensie, of in vloeibare toestand bevindt, gedurende de volgende termijnen:
2.3.11. | uitzondering: Het volgende valt niet onder subrubriek 2.3.11:
2.3.11. | 1° | | afval dat wordt gegenereerd door de prospectie, winning en behandeling van mineralen en de exploitatie van groeven, maar dat niet rechtstreeks afkomstig is van die activiteiten
2.3.11. | 2° | | afval dat afkomstig is van de offshoreprospectie, -winning en behandeling van mineralen
2.3.11. | 3° | | de volgende handelingen voor zover ze niet verboden zijn en als ze vergund zijn, overeenkomstig dit besluit:
2.3.11. | 3° | | a) | | | injectie van water dat stoffen bevat ingevolge exploratie- en winningsactiviteiten van koolwaterstoffen of mijnbouw, en injectie van water om technische redenen, in geologische formaties waaruit koolwaterstoffen of andere stoffen zijn gewonnen, of in geologische formaties die van nature blijvend ongeschikt zijn voor andere doeleinden. Dergelijke injecties mogen geen andere stoffen bevatten dan die welke het gevolg zijn van de hierboven vermelde activiteiten
2.3.11. | 3° | | b) | | | herinjectie van uit mijnen en steengroeven gepompt grondwater of met civieltechnische bouw- of onderhoudswerkzaamheden geassocieerd grondwater
2.3.11. | 4° | | niet-verontreinigde bodem en niet-commercialiseerbare fracties oppervlaktedelfstoffen
2.3.11. | opmerking: De definities, vermeld in dit besluit onder “Afval van winningsindustrieën”, zijn ook van toepassing. Tot de hieronder vermelde voorzieningen worden dammen of andere structuren gerekend voor het bevatten, vasthouden, beperken of anderszins ondersteunen van een dergelijke voorziening, alsook, maar niet uitsluitend, afvalbergen en bekkens, maar met uitzondering van uitgravingen waarin afval wordt teruggeplaatst na extractie van het mineraal met het oog op rehabilitatie- en bouwdoeleinden.
2.3.11. | a) | | geen termijn voor afvalvoorzieningen van categorie A en voorzieningen voor in het afvalbeheersplan als gevaarlijk gekarakteriseerd afval | | | | | 1 | G,M,N,O | B | M2 | A
2.3.11. | b) | | een termijn van meer dan zes maanden voor voorzieningen voor gevaarlijk afval dat onverwacht wordt gegenereerd | | | | | 1 | G,M,N,O | B | M2 | A
2.3.11. | c) | | een termijn van meer dan één jaar voor voorzieningen voor niet-gevaarlijk niet-inert afval | | | | | 2 | G,M,N,O
2.3.11. | d) | | een termijn van meer dan drie jaar voor voorzieningen voor niet-gevaarlijk afval uit prospectie, afval uit de winning, de behandeling en de opslag van turf en inert afval | | | | | 2 | G,M,N,O
2.3.12. | dierenbegraafplaatsen | | | | | | | 2 | O,W | N
2.3.13. | opslag en behandeling met vochtige hitte en mechanische verkleining van infectieuze afvalstoffen met uitzondering van dierlijke bijproducten | | | | | | | 1 | G,O,M,T | A | M2 | O
2.3.14. | Andere dan onder rubriek 2.2.9, 2.3.6, 2.3.7 en 2.3.11 vallende ingrepen in een stortplaats | | | | | | | 1 | G,O,M | A | M2
2.4. | afvalbeheer in het kader van industriële emissies Voor rubriek 2.4.1 en 2.4.3, a) en b), wordt de capaciteit bepaald op dit rubrieksniveau en niet op het niveau van de onderliggende opsplitsing van die rubrieken. (Er kan een overlapping zijn met andere subrubrieken van rubriek 2.)
2.4.1. | de verwijdering of nuttige toepassing van gevaarlijke afvalstoffen met een capaciteit van meer dan 10 ton per dag door middel van een of meer van de volgende activiteiten:
| a) | biologische behandeling | | | | | | 1 | G,M,O,T,X | A | M1 | B,S
```

### flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03 p-1ecd083a4a2928bc193ca3b2 (context by lk-39a18eb7-bd0d-47df-bf9e-370cb8d51c17, lk-6c5e2a5a-45a9-4fd1-ad9c-439fa7c49b0f, lk-6d7defa0-94e0-4fc5-a186-a852a7c49b11)

```text
| b) | fysisch-chemische behandeling | | | | | | 1 | G,M,O,T,X | A | M1 | B,S
| c) | mengen of vermengen voorafgaand aan een van de behandelingen, vermeld in rubriek 2.4.1 en 2.4.2
| d) | herverpakking, voorafgaand aan een van de behandelingen, vermeld in rubriek 2.4.1 en 2.4.2 | | | | | | 1 | G,M,O,T,X | A | M1 | B,S
| e) | terugwinning/regeneratie van oplosmiddelen | | | | | | 1 | G,M,O,T,X | A | M1 | B,S
| f) | recycling/terugwinning van andere anorganische materialen dan metalen of metaalverbindingen | | | | | | 1 | G,M,O,T,X | A | M1 | B,S
| g) | regeneratie van zuren of basen | | | | | | 1 | G,M,O,T,X | A | M1 | B,S
| h) | terugwinning van bestanddelen die worden gebruikt om vervuiling tegen te gaan | | | | | | 1 | G,M,O,T,X | A | M1 | B,S
| i) | terugwinning van bestanddelen uit katalysatoren | | | | | | 1 | G,M,O,T,X | A | M1 | B,S
| j) | herraffinage van olie en ander hergebruik van olie | | | | | | 1 | G,M,O,T,X | A | M1 | B,S
| k) | opslag in waterbekkens | | | | | | 1 | G,M,O,T,X | A | M1 | B,S
2.4.2. | de verwijdering of nuttige toepassing van afvalstoffen in afvalverbrandings- of afvalmeeverbrandingsinstallaties voor:
| a) | niet-gevaarlijke afvalstoffen met een capaciteit van meer dan 3 ton per uur | | | | | | 1 | E,G,O,M,T,X | A | M1 | A,S
| b) | gevaarlijke afvalstoffen met een capaciteit van meer dan 10 ton per dag | | | | | | 1 | E,G,O,M,T,X | A | M1 | B,S
2.4.3. | a) | de verwijdering van niet-gevaarlijke afvalstoffen met een capaciteit van meer dan 50 ton per dag door middel van een of meer van de volgende activiteiten, met uitzondering van de activiteiten, vermeld in rubriek 3.6.4:
| | 1° | | | biologische behandeling, , zoals anaerobe vergisting of covergisting | | | 1 | G,M,O,T,X | A | M1 | A,S
| | 2° | | | fysisch-chemische behandeling | | | 1 | G,M,O,T,X | A | M1 | A,S
| | 3° | | | voorbehandeling van afval voor verbranding of meeverbranding | | | 1 | G,M,O,T,X | A | M1 | A,S
| | 4° | | | behandeling van slakken en as | | | 1 | G,M,O,T,X | A | M1 | A,S
| | 5° | | | behandeling in shredders van metaalafval, met inbegrip van afgedankte elektrische en elektronische apparatuur en voertuigwrakken en de onderdelen daarvan | | | 1 | G,M,O,T,X | A | M1 | A,S
| b) | nuttige toepassing, of een combinatie van nuttige toepassing en verwijdering, van niet-gevaarlijke afvalstoffen met een capaciteit van meer dan 75 ton per dag, door middel van een of meer van de volgende activiteiten, met uitzondering van de activiteiten, vermeld in rubriek 3.6.4: (Als de behandeling van het afval beperkt blijft tot anaerobe vergisting, bedraagt de capaciteitsdrempelwaarde voor die activiteit 100 ton per dag.)
```

### flemish-vlarem-ii-1995 p-73e99e509109228d03df1c06 (cited by lk-39a18eb7-bd0d-47df-bf9e-370cb8d51c17, lk-6c5e2a5a-45a9-4fd1-ad9c-439fa7c49b0f, lk-6d7defa0-94e0-4fc5-a186-a852a7c49b11, lk-fb07b75d-63ad-4805-b124-b2e7b8d51c19)

```text
ART. 5.2.6.10.1. (vanaf 2008-08-25)
```

### flemish-vlarem-ii-1995 p-3fd39da858d4c052495ee8b5 (cited by lk-39a18eb7-bd0d-47df-bf9e-370cb8d51c17, lk-6c5e2a5a-45a9-4fd1-ad9c-439fa7c49b0f, lk-6d7defa0-94e0-4fc5-a186-a852a7c49b11, lk-fb07b75d-63ad-4805-b124-b2e7b8d51c19)

```text
§ 1. Een afvalvoorziening waaraan een vergunning is verleend of die al in bedrijf is op 1 mei 2008, moet uiterlijk op 1 mei 2012 aan de bepalingen van deze afdeling voldoen, behalve de afvalvoorzieningen, vermeld in artikel 5.2.6.8.1, § 1, die uiterlijk op 1 mei 2014 aan de bepalingen van deze afdeling moeten voldoen, en de voorzieningen, vermeld in artikel 5.2.6.7.1, § 4, die binnen de daar aangegeven termijnen aan de bepalingen van deze afdeling moeten voldoen.
```

### flemish-vlarem-ii-1995 p-fb07b75d63add8055124b2e7 (cited by lk-39a18eb7-bd0d-47df-bf9e-370cb8d51c17, lk-6c5e2a5a-45a9-4fd1-ad9c-439fa7c49b0f, lk-6d7defa0-94e0-4fc5-a186-a852a7c49b11, lk-fb07b75d-63ad-4805-b124-b2e7b8d51c19)

```text
§ 2. § 1 is niet van toepassing op afvalvoorzieningen die op 1 mei 2008 gesloten zijn.
```

### flemish-vlarem-ii-1995 p-7cf6a7aff8539eb6f486a972 (cited by lk-39a18eb7-bd0d-47df-bf9e-370cb8d51c17, lk-6c5e2a5a-45a9-4fd1-ad9c-439fa7c49b0f, lk-6d7defa0-94e0-4fc5-a186-a852a7c49b11, lk-fa2203a8-e794-4053-a26e-e5adc9e62d0d, lk-fb07b75d-63ad-4805-b124-b2e7b8d51c19)

```text
§ 3. Artikel 5.2.6.2.1, artikel 5.2.6.3.2, § 2, § 3 en § 4, artikel 5.2.6.6.1, § 1, en artikel 5.2.6.8, § 1, § 3 en § 4, zijn niet van toepassing op afvalvoorzieningen die voor 1 mei 2006 zijn gestopt met het aanvaarden van afval of die de sluitingsprocedures afronden in overeenstemming met de toepasselijke communautaire of nationale wetgeving of met door de Openbare Vlaamse Afvalstoffenmaatschappij goedgekeurde programma's, en die uiterlijk op 31 december 2010 daadwerkelijk gesloten zijn.
BIJLAGE 5.2.6.2. (vanaf 2008-08-25)
1. Beleid ter voorkoming van zware ongevallen
Het beleid ter voorkoming van zware ongevallen en het veiligheidsbeheersysteem van de exploitant moeten in verhouding staan tot de gevaren voor zware ongevallen die de afvalvoorziening oplevert. Bij de uitvoering daarvan zal met de volgende elementen rekening worden gehouden :
1° het preventiebeleid voor zware ongevallen moet de algemene doelen en handelingsbeginselen van de exploitant bevatten met betrekking tot de beheersing van de gevaren voor zware ongevallen;
2° het veiligheidsbeheersysteem moet het deel van het algemene beheersysteem omvatten dat betrekking heeft op de organisatiestructuur, de verantwoordelijkheden, de praktijken, de procedures, de processen en de middelen voor de vaststelling en de uitvoering van het beleid ter voorkoming van zware ongevallen;
3° het veiligheidsbeheersysteem moet ingaan op de volgende zaken :
a) organisatie en personeel - de taken en verantwoordelijkheden van het personeel dat betrokken is bij het beheer van grote gevaren, op alle niveaus van de organisatie; de opleidingsbehoeften van het personeel bepalen en het aanbieden van de noodzakelijke opleidingen, en zorgen voor betrokkenheid van werknemers en, als dat van toepassing is, toeleveringsbedrijven;
b) in kaart brengen en evalueren van grote gevaren - de goedkeuring en uitvoering van procedures voor het systematisch in kaart brengen van grote gevaren die voortkomen uit normale of bijzondere werkzaamheden, en beoordeling van de waarschijnlijkheid en ernst ervan;
c) operationele controle - de goedkeuring en uitvoering van procedures en instructies voor een veilige exploitatie, met inbegrip van het onderhoud, van de inrichting, processen, apparatuur en tijdelijke stilleggingen;
d) management van verandering - de goedkeuring en toepassing van procedures voor de planning van aanpassingen aan of het ontwerp van nieuwe afvalvoorzieningen;
e) planning voor noodsituaties - de goedkeuring en toepassing van procedures voor het in kaart brengen van voorzienbare noodsituaties door middel van systematische analyse, en voor het opstellen, testen en beoordelen van noodplannen om op dergelijke noodsituaties te reageren;
f) monitoring van de prestaties - de goedkeuring en toepassing van procedures voor de doorlopende beoordeling van de overeenstemming met de doelstellingen van het preventiebeleid voor zware ongevallen en het veiligheidsbeheersysteem van de exploitant, en de mechanismen voor het onderzoeken en het treffen van corrigerende maatregelen in gevallen van niet-naleving. De procedures moeten het systeem van de exploitant voor de rapportage van zware ongevallen of bijna-ongevallen bestrijken, in het bijzonder de voorvallen die te maken hebben met het falen van beschermende maatregelen, alsook het onderzoek daarnaar en de follow-up op basis van de verworven kennis;
g) audit en toetsing - de goedkeuring en toepassing van procedures voor de periodieke systematische toetsing van het preventiebeleid voor zware ongevallen en de effectiviteit en geschiktheid van het veiligheidsbeheersysteem; de gedocumenteerde toetsing van de prestaties van het beleid en het veiligheidsbeheersysteem en de bijstelling daarvan door het hoger kader. »
2. Informatie die aan de door de federale overheid aangewezen instantie bevoegd voor civiele veiligheid moet worden bezorgd met oog op de kosteloze en automatische verstrekking van deze informatie aan het betrokken publiek.
1. De naam van de exploitant en het adres van de afvalvoorziening;
2. De identiteit, met vermelding van de beklede functie, van de persoon die de informatie verstrekt;
3. Een bevestiging dat de afvalvoorziening is onderworpen aan de afdeling 5.2.6 en bijlagen 5.2.6.1 tot 5.2.6.3 van het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne en, indien van toepassing, dat de informatie met betrekking tot de in artikel 5.2.6.3.2. bedoelde elementen bij de bevoegde autoriteit is ingediend;
4. Een uitleg in duidelijke en begrijpelijke woorden van de werkzaamheid of werkzaamheden die op het terrein worden verricht;
5. De gangbare namen of de generieke namen of de algemene gevarenclassificatie van de stoffen en preparaten die bij de afvalvoorziening zijn betrokken, alsook van het afval dat tot een zwaar ongeval zou kunnen leiden, met een indicatie van hun belangrijkste gevaarskenmerken;
```

### flemish-vlarem-ii-1995 p-3213d60add37bf625fed6ff5 (cited by lk-39a18eb7-bd0d-47df-bf9e-370cb8d51c17, lk-6d7defa0-94e0-4fc5-a186-a852a7c49b11, lk-fa2203a8-e794-4053-a26e-e5adc9e62d0d)

```text
6. Algemene informatie over de aard van de gevaren voor zware ongevallen, met inbegrip van de potentiële effecten daarvan op de omwonende bevolking en het omliggende milieu;
7. In zoverre beschikbaar, adequate informatie over de maatregelen die de betrokken bevolking moet nemen en over de manier waarop ze zich moeten gedragen in het geval van een zwaar ongeval;
8. Een bevestiging dat de exploitant, in samenwerking met de nooddiensten, verplicht is adequate regelingen te treffen op het terrein om zware ongevallen aan te pakken en de effecten ervan tot een minimum te beperken;
9. Gegevens van de plaats waar verdere relevante informatie kan worden verkregen, behoudens de geheimhoudingsverplichtingen die overeenkomstig de wettelijke openbaarheidregels kunnen ingeroepen worden.
BIJLAGE 5.2.4.1. (vanaf 2006-08-01)
Bijlage A
VEILIGHEIDSBEOORDELING VOOR HET AANVAARDEN VAN AFVAL IN ONDERGRONDSE OPSLAGPLAATSEN
1. VEILIGHEIDSFILOSOFIE VOOR ONDERGRONDSE OPSLAGPLAATSEN : ALLE TYPEN
1.1. Het belang van de geologische barrière
Isolering van afvalstoffen van de biosfeer is het einddoel voor de definitieve verwijdering van afvalstoffen in ondergrondse opslagplaatsen. De afvalstoffen, de geologische barrière en de onderaardse ruimten, met inbegrip van aangelegde structuren, vormen een systeem dat samen met alle andere technische aspecten aan de desbetreffende eisen moet voldoen.
Aan de eisen van de waterkaderrichtlijn (2000/60/EG) kan alleen worden voldaan door aan te tonen dat de installatie op lange termijn veilig is (zie punt 1.2.7). Artikel 11, lid 3, onder j), van die richtlijn verbiedt in het algemeen de rechtstreekse lozing van verontreinigende stoffen in het grondwater.
Krachtens artikel 4, lid 1, onder b), punt i), van diezelfde richtlijn dienen de lidstaten maatregelen te nemen ter voorkoming van de achteruitgang van de toestand van alle grondwaterlichamen.
1.2. Risicobeoordeling voor elke specifieke opslagplaats
De risicobeoordeling vereist de vaststelling van :
- het gevaar (in dit geval de gestorte afvalstoffen),
- de receptoren (in dit geval de biosfeer en mogelijk het grondwater),
- de wegen waarlangs uit het afval afkomstige stoffen de biosfeer kunnen bereiken, en
- de beoordeling van het effect van stoffen die de biosfeer kunnen bereiken.
Aanvaardingscriteria voor ondergrondse opslagplaatsen dienen te worden afgeleid van onder meer een analyse van het opberggesteente, dus er dient te worden aangetoond dat geen van de in bijlage I van de richtlijn afvalstoffen genoemde voorwaarden (met uitzondering van de punten 2, 3, 4 en 5 van die bijlage I) van toepassing zijn.
De aanvaardingscriteria voor ondergrondse opslagplaatsen kunnen alleen met inachtneming van de plaatselijke omstandigheden worden bepaald. Daartoe is het nodig de geschiktheid van de lagen voor de aanleg van een opslagplaats aan te tonen, d.w.z. te beoordelen wat de risico's voor insluiting zijn,
```

### flemish-vlarem-ii-1995 p-947e30ebf4b0082cb93a782a (context by lk-6c5e2a5a-45a9-4fd1-ad9c-439fa7c49b0f)

```text
ART. 5.2.6.3.1. (vanaf 2008-08-25)
De bepalingen van deze subafdeling zijn enkel van toepassing op afvalvoorzieningen van categorie A, met uitzondering van de inrichtingen die vallen onder het toepassingsgebied van het samenwerkingsakkoord van 21 juni 1999, gewijzigd bij het samenwerkingsakkoord van 1 juni 2006, tussen de Federale Staat, het Vlaams Gewest, het Waals Gewest en het Brussels Hoofdstedelijk Gewest betreffende de beheersing van de gevaren van zware ongevallen waarbij gevaarlijke stoffen zijn betrokken.
```

### flemish-vlarem-ii-1995 p-88d50218094b45b687def22d (context by lk-6d7defa0-94e0-4fc5-a186-a852a7c49b11)

```text
§ 3. De berekening van de financiële zekerheid, vermeld in § 1, wordt gemaakt op basis van :
1° de waarschijnlijke invloed van de afvalvoorziening op het milieu. Daarbij wordt in het bijzonder rekening gehouden met de categorie van de voorziening, de kenmerken van het afval en het toekomstige gebruik van het gerehabiliteerde terrein;
2° de veronderstelling dat onafhankelijke en deugdelijk gekwalificeerde derde partijen de noodzakelijke rehabilitatiewerkzaamheden zullen beoordelen en uitvoeren.
```

### flemish-vlarem-ii-1995 p-977d0bb92564b6a656f2c82c (context by lk-6d7defa0-94e0-4fc5-a186-a852a7c49b11)

```text
§ 2. De Openbare Vlaamse Afvalstoffenmaatschappij kan overeenkomstig artikel 5.2.4.7.2 aanspraak maken op de financiële zekerheid, vermeld in § 1.
```

### flemish-vlarem-ii-1995 p-a7cb7e8966a0b862be6a544d (context by lk-f53da3fd-2497-4226-a29f-aaa6a7c49b14)

```text
§ 2. De volgende asbesthoudende toepassingen kunnen zelf worden verwijderd voor zover deze via eenvoudige handelingen (bvb. vlot losschroeven) kunnen worden weggenomen :
1° hechtgebonden asbest die niet beschadigd is of waarbij er geen vrije vezels zichtbaar zijn en waarbij verwijdering geen aanleiding geeft tot een wijziging van de toestand;
2° hechtgebonden asbest die beschadigd is of waarbij er vrije vezels zichtbaar zijn en die verwerkt is in een buitentoepassing waarbij geen derden aanwezig zijn, voor zover de verwijdering geen aanleiding geeft tot een wijziging van de toestand;
3° asbesthoudende koorden, dichtingen of pakkingen, remvoeringen en analoge materialen.
Andere toepassingen mogen alleen verwijderd worden door gespecialiseerde bedrijven.
```

### flemish-vlarem-ii-1995 p-f53da3fd24974226d29faaa6 (cited by lk-f53da3fd-2497-4226-a29f-aaa6a7c49b14)

```text
§ 3. Bij de sloop en verwijdering van asbesthoudend materiaal als vermeld in § 2, 1°, 2° en 3°, moet vezelverspreiding en blootstelling van personen aan asbestvezels verhinderd worden door de volgende maatregelen te nemen :
1° bevochtigen of fixeren van het materiaal;
2° de elementen één voor één verwijderen, bij voorkeur manueel, gebruik makend van handwerktuigen of in laatste instantie traagdraaiend gereedschap;
3° de materialen niet gooien;
4° de materialen niet breken;
5° de materialen opslaan in gesloten verpakkingen.
Bij de werkzaamheden mogen geen minderjarigen aanwezig zijn.
Voor persoonlijke bescherming tegen blootstelling wordt gebruik gemaakt van een stofmasker type P3 of gelijkwaardig stofmasker.
```

### flemish-vlarem-ii-1995 p-c4674998e6944cee176d40a0 (context by lk-f53da3fd-2497-4226-a29f-aaa6a7c49b14)

```text
§ 4. De asbesthoudende toepassingen worden afzonderlijk opgeslagen en niet gemengd met het andere sloopafval;
```

### flemish-vlarem-ii-1995 p-d39c921b1966fad187a5c447 (context by lk-f8974110-ec62-46e8-80b9-dbe599716ce6)

```text
§2 ...
```

### flemish-vlarem-ii-1995 p-284b0a5087c1acc8ee9a0d63 (cited by lk-f8974110-ec62-46e8-80b9-dbe599716ce6)

```text
ART. 5.53.6.1.1. (vanaf 2025-04-08)
De bepalingen van deze onderafdeling zijn van toepassing op de activiteiten, vermeld in subrubriek 53.2 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-052c41a519fa0dac1bcb47a5 (context by lk-f8974110-ec62-46e8-80b9-dbe599716ce6)

```text
ART. 5.53.6.1.2. (vanaf 2025-04-08)
```

### flemish-vlarem-ii-1995 p-4159ba1181a172f86de7bf39 (context by lk-f8974110-ec62-46e8-80b9-dbe599716ce6)

```text
§5. De pompen van een bemaling worden zodanig automatisch gestuurd dat het grondwaterpeil niet verder wordt verlaagd dan nodig is om de noodzakelijke verlaging van het grondwaterpeil te bereiken.
Er wordt gestuurd op het grondwaterpeil in de pompput of verzamelput, of op het grondwaterpeil in aparte peilputten.
Bij retourbemalingen mag het technisch minimaal noodzakelijke debiet voor de werking van de retour opgepompt worden.
Om vorstschade te vermijden, mag het hiervoor technisch noodzakelijke minimale debiet verpompt worden.
De noodzakelijke verlaging wordt per bouwfase bepaald en de regeling van de peilsturing wordt bijgesteld naargelang van de vordering van de bouwwerken.
Voor activiteiten die voor 1 juli 2025 zijn vergund of waarvan akte genomen is, gelden de bepalingen van deze paragraaf vanaf 1 juli 2026.
```

### flemish-vlarem-ii-1995 p-1c2759759b4315dd5594c710 (cited by lk-f8974110-ec62-46e8-80b9-dbe599716ce6)

```text
ART 5.53.6.1.3. (vanaf 2025-04-08)
```

### flemish-vlarem-ii-1995 p-2cafc00278df0126aa3c5101 (context by lk-f8974110-ec62-46e8-80b9-dbe599716ce6)

```text
§1. Om het effect van de bemaling op de grondwatervoorraad zo veel mogelijk te beperken, wordt een bemalingscascade toegepast waarin in volgorde van prioritering de volgende stappen worden toegepast:
1° stap 1: het beperken van het onttrokken volume bemalingswater als vermeld in paragraaf 2;
2° stap 2: het nuttige gebruik van bemalingswater als vermeld in paragraaf 3;
3° stap 3: het lozen van bemalingswater in oppervlaktewater, in een kunstmatige afvoerweg voor hemelwater of in het gedeelte van de gescheiden riolering dat bestemd is voor de afvoer van hemelwater, vermeld in paragraaf 4;
4° stap 4: het lozen van bemalingswater in de openbare riolering, vermeld in paragraaf 5.
```

### flemish-vlarem-ii-1995 p-fb9904cf6cac8210dfd71c00 (cited by lk-f8974110-ec62-46e8-80b9-dbe599716ce6)

```text
§2. Het netto onttrokken volume bemalingswater wordt maximaal beperkt of maximaal weer in de ondergrond gebracht, telkens door gebruik te maken van de beste beschikbare technieken. Bemalingswater weer in de ondergrond brengen is mogelijk door te retourneren via retourputten in de watervoerende laag waaruit het is onttrokken, of door het bemalingswater te infiltreren via een infiltratievoorziening zoals een infiltratieput, een infiltratiebekken of een infiltratiegracht. Het weer in de ondergrond brengen veroorzaakt geen wateroverlast voor derden.
Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, voldoet het bemalingswater dat weer in de ondergrond wordt ingebracht, aan:
1° de milieukwaliteitsnormen voor grondwater voor ongewenste stoffen, voor toxische stoffen en voor de pH, vermeld in artikel 2.4.1.1, §2, eerste lid, van dit besluit;
2° de richtwaarde voor grondwater, vermeld in bijlage II van het VLAREBO-besluit van 14 december 2007, als er voor de stof geen milieukwaliteitsnorm gedefinieerd is conform artikel 2.4.1.1, §2, eerste lid, van dit besluit;
3° voor gevaarlijke stoffen, als een waarde voor de stof ontbreekt als vermeld in punt 1° en 2°: de rapportagegrens voor grondwater volgens de referentiemeetmethode.
Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, mag:
1° bemalingswater met een geleidbaarheid bij 20 °C hoger dan 1600 μS/cm alleen weer in de ondergrond gebracht worden als het ontvangende grondwater dezelfde of een hogere geleidbaarheid heeft;
2° bemalingswater met een chlorideconcentratie hoger dan 250 mg/l alleen weer in de ondergrond gebracht worden als het ontvangende grondwater dezelfde of een hogere chlorideconcentratie heeft.
Voor bestaande ingedeelde inrichtingen of activiteiten geldt een nieuwe, strengere waarde als vermeld in het tweede lid, na achttien maanden. Die termijn begint te lopen vanaf de datum van de publicatie van de nieuwe waarden. Onder bestaande ingedeelde inrichtingen of activiteiten worden de ingedeelde inrichtingen of activiteiten verstaan die vergund zijn, waarvan akte genomen is, waarvoor een melding is gedaan, of waarvoor een aanvraag van een omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit is ingediend voor de publicatie van de nieuwe waarde.
Tenzij het anders vermeld is in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, wordt, als het bemalingswater voldoet aan de kwaliteitsvereisten, vermeld in het tweede en derde lid, minstens een gedeelte van het bemalingswater, afkomstig van bemalingen die gekoppeld zijn aan een bouwput die langer actief zijn dan dertig dagen, weer in de ondergrond gebracht als er een infiltratievoorziening aangebracht kan worden, op openbaar domein of op terreinen van de werf, die bereikt kan worden via openbaar domein of via terrein van de werf met een leiding van maximaal 200 meter vanaf de locatie waar de bemalingspomp staat.
Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, wordt de afstand, vermeld in het vijfde lid, verhoogd tot 500 meter voor bemalingen die gekoppeld zijn aan een bouwput die in klasse 1 ingedeeld zijn en die langer dan zes maanden actief zijn.
Tenzij het anders bepaald is in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, wordt, als het bemalingswater voldoet aan de kwaliteitsvereisten, vermeld in het tweede en derde lid, bij de delen van de bemalingsinstallatie voor een bouwput die langer actief is dan dertig dagen waarbij de maximale verlaging van het grondwaterpeil meer dan zes meter onder het maaiveld bedraagt, het bemalingswater voor minimaal 75% van het onttrokken debiet weer in de ondergrond gebracht.
Het vijfde, zesde en zevende lid zijn niet van toepassing op activiteiten die voor 1 juli 2025 vergund zijn of waarvan akte genomen is, en die uiterlijk zijn opgestart op 31 december 2026.
```

### flemish-vlarem-ii-1995 p-086976b085a6314103af797c (context by lk-f8974110-ec62-46e8-80b9-dbe599716ce6)

```text
§3. Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, kan het gedeelte van het bemalingswater dat niet opnieuw in de ondergrond gebracht wordt, nuttig gebruikt worden, behalve het deel van het bemalingswater dat afkomstig is van bemalingsfilters of onttrekkingspunten die hetzij volledig of gedeeltelijk liggen op, hetzij op een afstand van minder dan 20 meter liggen van een perceel dat aan minstens een van de volgende voorwaarden voldoet:
1° het perceel behoort tot een risicogrond als vermeld in het Bodemdecreet van 27 oktober 2006, tenzij er voor de betreffende risicoactiviteit een decretaal bodemonderzoek conform het VLAREBO-besluit van 14 december 2007 is uitgevoerd;
2° voor het perceel is een decretaal bodemonderzoek conform het VLAREBO-besluit van 14 december 2007 uitgevoerd;
3° op het perceel heeft zich een schadegeval voorgedaan als vermeld in het VLAREBO-besluit van 27 oktober 2006;
4° op minstens een deel van het perceel zijn door de overheid voorwaarden of beperkende maatregelen voor het gebruik van grondwater afgekondigd vanwege de vermoedelijke of aangetoonde aanwezigheid van verontreinigende stoffen.
Tenzij de bepalingen van het besluit van de Vlaamse regering van 13 december 2002 houdende reglementering inzake de kwaliteit en levering van water, bestemd voor menselijke consumptie, worden nageleefd, voorziet de exploitant aan elk aftappunt in duidelijke signalisatie dat het water niet bestemd is voor menselijke consumptie.
De exploitant neemt bij het beschikbaar stellen van bemalingswater alle mogelijke maatregelen om bijkomende hinder te voorkomen. Er wordt in aftappunten voorzien op veilig bereikbare plaatsen. Als een motorvoertuig wordt gebruikt om bemalingswater te transporteren, gebeurt het aftappen niet voor 7 uur en niet na 19 uur, en ook niet op zon- en feestdagen, tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit. De uren waarop bemalingswater beschikbaar gesteld wordt, worden duidelijk geafficheerd bij het aftappunt.
```

### flemish-vlarem-ii-1995 p-1e20de527da9e06bf4572687 (context by lk-fa2203a8-e794-4053-a26e-e5adc9e62d0d)

```text
1.2.8. Milieueffectbeoordeling van de oppervlakte-ontvangstfaciliteiten
Hoewel de op de opslaglocatie aanvaarde afvalstoffen wellicht bestemd zijn voor ondergrondse verwijdering, dienen ze alvorens hun eindbestemming te bereiken aan het oppervlak te worden gelost, getest en mogelijk opgeslagen. De ontvangstfaciliteiten dienen zodanig te worden ontworpen en geëxploiteerd dat schade aan de gezondheid van de mens en het plaatselijke milieu wordt voorkomen. Ze moeten aan dezelfde eisen voldoen als alle andere ontvangstfaciliteiten voor afvalstoffen.
1.2.9. Beoordeling van overige risico's
Ter bescherming van werknemers mogen afvalstoffen alleen in een ondergrondse opslagplaats worden opgeborgen die volledig is gescheiden van mijnbouwactiviteiten. Aanvaarding van afvalstoffen is niet toegestaan als deze gevaarlijke stoffen bevatten of kunnen doen ontstaan die de gezondheid van de mens kunnen schaden, zoals ziektekiemen van besmettelijke ziekten.
2. AANVAARDINGSCRITERIA VOOR ONDERGRONDSE OPSLAGPLAATSEN : ALLE TYPEN
2.1. Uitgesloten afvalstoffen
In het licht van de punten 1.2.1-1.2.8 is het niet toegestaan afvalstoffen die na storting ongewenste fysische, chemische of biologische veranderingen kunnen ondergaan, in ondergrondse opslagplaatsen te aanvaarden. Hierbij gaat het om de volgende afvalstoffen :
a) afvalstoffen, genoemd in artikel 5, lid 3, van de richtlijn afvalstoffen;
b) afvalstoffen en houders die onder de opslagomstandigheden met water of met het opberggesteente kunnen reageren, wat kan leiden tot :
- een verandering in het volume;
- het ontstaan van ontvlambare of toxische of explosieve stoffen of gassen; of
- andere reacties die de operationele veiligheid en/of de integriteit van de geologische barrière kunnen aantasten.
Afvalstoffen die met elkaar kunnen reageren, moeten worden gedefinieerd en in verenigbaarheidsgroepen worden ingedeeld; de verschillende groepen moeten in de opslagplaats fysiek gescheiden blijven.
c) afvalstoffen die biologisch afbreekbaar zijn;
d) afvalstoffen die een penetrante geur hebben;
e) afvalstoffen die een gas-luchtmengsel kunnen voortbrengen dat toxisch of explosief is; dit geldt in het bijzonder voor afvalstoffen die :
- toxische gasconcentraties teweegbrengen vanwege de partiële druk van hun bestanddelen;
- bij verzadiging binnen een houder concentraties vormen die hoger zijn dan 10 % van de concentratie die met de onderste explosiegrens overeenkomt;
f) afvalstoffen met onvoldoende stabiliteit om aan de geomechanische omstandigheden te beantwoorden;
g) afvalstoffen die onder de opslagomstandigheden ontvlambaar zijn of ontvankelijk zijn voor zelfontbranding, gasvormige producten, vluchtige afvalstoffen en afvalstoffen die afkomstig zijn van inzameling in de vorm van ongeïdentificeerde mengsels;
```

### flemish-vlarem-ii-1995 p-fa2203a8e7942053626ee5ad (cited by lk-fa2203a8-e794-4053-a26e-e5adc9e62d0d)

```text
h) afvalstoffen die ziektekiemen van besmettelijke ziekten bevatten of kunnen doen ontstaan (reeds bepaald in artikel 5, lid 3, onder c), van de richtlijn afvalstoffen).
2.2. Lijsten van afvalstoffen die geschikt zijn voor ondergrondse opslagplaatsen
Inerte afvalstoffen, gevaarlijke en niet gevaarlijke afvalstoffen, die niet krachtens 2.1 en 2.2 zijn uitgesloten, kunnen geschikt zijn voor ondergrondse opslagplaatsen.
De lidstaten kunnen lijsten opstellen van afvalstoffen die aanvaardbaar zijn in ondergrondse opslaginstallaties in overeenstemming met de klassen, vermeld in artikel 4 van de richtlijn afvalstoffen.
2.3. Risicobeoordeling van specifieke opslagplaatsen
Aanvaarding van afval op een bepaalde opslagplaats moet worden onderworpen aan een voor die opslagplaats specifieke risicobeoordeling.
De in punt 1.2 beschreven beoordelingen voor de op een ondergrondse opslagplaats te aanvaarden afvalstoffen dienen aan te tonen dat de mate van isolering van de biosfeer aanvaardbaar is. Aan de criteria dient onder opslagomstandigheden te worden voldaan.
2.4. Aanvaardbaarheidsvoorwaarden
Afvalstoffen mogen alleen worden opgeborgen in een ondergrondse opslagplaats die volledig is gescheiden van mijnbouwactiviteiten.
Afvalstoffen die met elkaar kunnen reageren, moeten worden gedefinieerd en in categorieën worden ingedeeld; de verschillende categorieën moeten in de opslagplaats fysiek gescheiden blijven.
3. AANVULLENDE OVERWEGINGEN : ZOUTMIJNEN
3.1. Belang van de geologische barrière
In de veiligheidsfilosofie voor zoutmijnen vervult het gesteente dat de afvalstoffen omgeeft, een dubbele rol :
- het fungeert als opberggesteente waarin de afvalstoffen worden ingekapseld.
- samen met de boven- en onderliggende ondoordringbare gesteentelagen (bijvoorbeeld anhydriet) werkt het gesteente als een geologische barrière, die is bedoeld om te voorkomen dat grondwater in de stortplaats binnendringt en om waar nodig te voorkomen dat vloeistoffen of gassen uit het opslaggebied ontsnappen. Schachten of boorgaten die door de geologische barrière heen gaan, moeten tijdens de exploitatie zijn afgedicht om binnendringing van water te voorkomen en moeten na beëindiging van de exploitatie van de stortplaats hermetisch worden afgesloten. Als de winning van mineralen langer doorgaat dan de exploitatie van de stortplaats, moet het stortgebied na beëindiging van de exploitatie worden afgedicht met een hydraulisch ondoordringbare dam die dient te worden gebouwd aan de hand van de berekende hydraulische bedrijfsdruk die met de diepte overeenkomt, zodat water dat in de nog geëxploiteerde mijn sijpelt, niet in het stortgebied kan doordringen.
- bij opslag in zoutmijnen wordt ervan uitgegaan dat het zout volledige insluiting biedt. De afvalstoffen zullen alleen met de biosfeer in contact komen bij een calamiteit of een gebeurtenis in de geologische tijd, zoals een aardverschuiving of erosie (bijvoorbeeld ten gevolge van het stijgen van de zeespiegel).
De kans dat de afvalstoffen tijdens de opslag veranderen, moet gering zijn. De gevolgen van dergelijke rampscenario's moeten in aanmerking worden genomen.
3.2. Langetermijnbeoordeling
Het aantonen van de veiligheid op lange termijn van de ondergrondse opslag in zoutgesteente dient voornamelijk te geschieden door het aanwijzen van zoutgesteente als de barrière. Zoutgesteente voldoet aan de eis dat het ondoordringbaar is voor gassen en vloeistoffen, dat het in staat is de afvalstoffen vanwege zijn convergente gedrag te omsluiten en dat het de afvalstoffen aan het einde van het transformatieproces geheel afsluit.
Het convergente gedrag van het zoutgesteente is derhalve niet in tegenspraak met de eis dat de onderaardse ruimten tijdens de exploitatiefase stabiel moeten zijn. De stabiliteit is van belang om de operationele veiligheid te waarborgen en de integriteit van de geologische barrière voor onbepaalde tijd te handhaven, zodat de biosfeer blijvend wordt beschermd. De afvalstoffen moeten permanent van de biosfeer worden geïsoleerd. Gecontroleerde verzakking van de deklaag of andere defecten die na verloop van lange tijd optreden, zijn alleen aanvaardbaar als kan worden aangetoond dat zich uitsluitend breukvrije transformaties zullen voordoen, dat de integriteit van de geologische barrière gehandhaafd blijft en dat er geen routes ontstaan waarlangs water in contact kan komen met de afvalstoffen of waarlangs afvalstoffen of bestanddelen ervan naar de biosfeer kunnen migreren.
```

### flemish-vlarem-ii-1995 p-f771d7c29977bd6ad86e3028 (context by lk-fa2203a8-e794-4053-a26e-e5adc9e62d0d; excerpt; retrieve the complete passage with source.passages)

```text
4. AANVULLENDE OVERWEGINGEN : HARD GESTEENTE
Diepe opslag in hard gesteente wordt hier gedefinieerd als ondergrondse opslag op een diepte van enkele honderden meters, waarbij hard gesteente verschillende soorten stollingsgesteenten omvat zoals graniet of gneis, en ook sedimentgesteente zoals kalksteen en zandsteen kan omvatten.
4.1. Veiligheidsfilosofie
Diepe opslag in hard gesteente is een geschikte manier om te voorkomen dat toekomstige generaties met de verantwoordelijkheid voor de afvalstoffen worden belast, aangezien de opslagplaats een zodanige constructie dient te hebben dat deze passief is en geen onderhoud behoeft. Bovendien mag de constructie terugwinning van de afvalstoffen of de mogelijkheid tot het nemen van corrigerende maatregelen in de toekomst niet in de weg staan. Voorts dient de opslagplaats zo te zijn ontworpen, dat negatieve milieueffecten of mogelijke problemen die het resultaat zijn van de activiteiten van de huidige generatie, niet op toekomstige generaties worden afgewenteld.
Het hoofduitgangspunt van de veiligheidsfilosofie ten aanzien van de ondergrondse opslag van afvalstoffen is isolatie van de afvalstoffen van de biosfeer, alsmede natuurlijke binding aan de grond van verontreinigende stoffen die uit het afval weglekken. Voor sommige typen gevaarlijke stoffen en afvalstoffen is de noodzaak gebleken om de samenleving en het milieu te beschermen tegen voortdurende blootstelling gedurende lange perioden. Een lange periode betekent enkele duizenden jaren. Diepe opslag van afvalstoffen in hard gesteente kan inderdaad zulk een beschermingsniveau bieden. Deze opslag kan plaatsvinden in een voormalige mijn, waar de mijnbouwactiviteiten zijn beëindigd, of in een nieuwe opslaginstallatie.
In geval van opslag in hard gesteente is totale insluiting niet mogelijk. In dat geval moet een ondergrondse opslagplaats zodanig worden geconstrueerd, dat natuurlijke binding aan de grond in de omringende lagen de effecten van verontreinigende stoffen dermate opvangt, dat deze geenonomkeerbare negatieve effecten hebben op het milieu. Dit betekent dat het vermogen van de directe omgeving om verontreinigende stoffen af te zwakken en af te breken de aanvaardbaarheid van het vrijkomen van stoffen uit een dergelijke installatie zal bepalen.
Aan de eisen van de waterkaderrichtlijn van de EU (2000/60/EG) kan alleen worden voldaan door aan te tonen dat de installatie op lange termijn veilig is (zie punt 1.2.7). De beoordeling van een systeem voor diepe opslag dient op holistische wijze te geschieden, rekening houdend met de coherente functie van verschillende onderdelen van het systeem. Bij diepe opslag in hard gesteente zullen de afvalstoffen onder de grondwaterspiegel liggen. Artikel 11, lid 3, onder j), van de richtlijn verbiedt in het algemeen de rechtstreekse lozing van verontreinigende stoffen in het grondwater.
Krachtens artikel 4, lid 1, onder b), punt i), van diezelfde richtlijn dienen de lidstaten maatregelen te nemen ter voorkoming van de achteruitgang van de toestand van alle grondwaterlichamen. Voor diepe opslag in hard gesteente wordt aan deze eis voldaan door te voorkomen dat lozingen van gevaarlijke stoffen uit de opslagplaats de biosfeer en de voor de biosfeer toegankelijke bovenste delen van het grondwatersysteem bereiken in hoeveelheden of concentraties die schadelijke effecten zullen hebben. Daarom is een beoordeling van de waterstroombanen naar en in de biosfeer nodig.
Het effect van variabiliteit op het geohydraulische systeem dient te worden beoordeeld.
Bij diepe opslag in hard gesteente kan gasvorming optreden ten gevolge van aantasting van afvalstoffen, verpakking en aangelegde structuren op lange termijn. Hiermee dient rekening te worden gehouden bij het ontwerpen van locaties voor diepe opslag in hard gesteente.
Bijlage B
OVERZICHT VAN DE OPTIESVOOR STORTPLAATSEN WAARIN DE RICHTLIJN STORTEN VAN AFVALSTOFFEN VOORZIET
(Subafdeling 5.2.4.1)
Inleiding
Figuur 1 geeft een overzicht van de opties voor stortplaatsen voor afvalstoffen zoals die in de richtlijn betreffende het storten van afvalstoffen zijn opgenomen, samen met enkele voorbeelden van subcategorieën van de voornaamste stortplaatsklassen. Het uitgangspunt (linkerbovenhoek) is een afvalstof die moet worden gestort. Overeenkomstig artikel 6, onder a), van de richtlijn afvalstoffen is vóór het storten van de meeste afvalstoffen enige vorm van behandeling vereist. De algemene definitie van « behandeling « is vrij ruim en de invulling ervan wordt grotendeels aan de bevoegde instanties in de lidstaten overgelaten. Er wordt van uitgegaan dat de afvalstoffen niet tot een van de in artikel 5, lid 3, van de richtlijn afvalstoffen genoemde categorieën behoren.
Stortplaats voor inerte afvalstoffen
De eerste vraag die een antwoord behoeft, zou kunnen zijn of de afvalstoffen al dan niet als gevaarlijk zijn ingedeeld. Als de afvalstoffen niet gevaarlijk zijn (overeenkomstig de richtlijn betreffende gevaarlijke afvalstoffen (91/689/EG) en de huidige lijst van afvalstoffen), zou de volgende vraag kunnen zijn of de afvalstoffen al dan niet inert zijn. Als de afvalstoffen aan de criteria voor op een inerte stortplaats te storten afvalstoffen voldoen (klasse A, zie figuur 1 en tabel 1), is het toegestaan ze op een stortplaats voor inerte afvalstoffen te storten.
Inerte afvalstoffen kunnen ook op stortplaatsen voor niet gevaarlijke afvalstoffen worden gestort, mits ze voldoen aan de daarvoor geldende criteria (wat in het algemeen het geval zal zijn).
Stortplaats voor niet gevaarlijke afvalstoffen, met inbegrip van subcategorieën
Als de afvalstoffen noch gevaarlijk noch inert zijn, zijn ze niet gevaarlijk en moeten ze op een stortplaats voor niet gevaarlijke afvalstoffen worden gestort. De lidstaten kunnen in overeenstemming met hun nationale afvalbeheersstrategieën subcategorieën van stortplaatsen voor niet gevaarlijke afvalstoffen definiëren, zolang aan de eisen van de richtlijn afvalstoffen wordt voldaan. In figuur 1 worden de dr
[... 1670 more characters]
```

### flemish-vlarem-ii-1995 p-0b8820aec7f0019b8e77124b (context by lk-fa2203a8-e794-4053-a26e-e5adc9e62d0d)

```text
rekening houdend met het totaalsysteem van de afvalstoffen, de aangelegde structuren en onderaardse ruimten en het opberggesteente.
Uitvoering van de risicobeoordeling van de installatie dient te geschieden voor zowel de operationele als de postoperationele fase. Op grond van deze beoordelingen is het mogelijk de vereiste beheersings- en veiligheidsmaatregelen vast te stellen en de aanvaardingscriteria te formuleren.
Er wordt een geïntegreerde prestatiebeoordelingsanalyse gemaakt, bestaande uit de volgende onderdelen :
1. geologische beoordeling,
2. geomechanische beoordeling,
3. hydrogeologische beoordeling,
4. geochemische beoordeling,
5. beoordeling van het effect op de biosfeer,
6. beoordeling van de operationele fase,
7. langetermijnbeoordeling,
8. beoordeling van het effect van alle oppervlaktevoorzieningen ter plaatse.
1.2.1. Geologische beoordeling
Een diepgaand onderzoek naar of grondige kennis van de geologische gesteldheid van een stortplaats is vereist. Dit houdt in onderzoek naar en analyse van de soorten gesteenten, de bodem en de topografie. De geologische beoordeling dient aan te tonen of de stortplaats geschikt is voor ondergrondse opslag. De beoordeling dient ook de locatie, frequentie en structuur van breuken of scheuren in omringende geologische lagen en het mogelijke effect van seismische activiteit op deze structuren te betreffen. Ook dient onderzoek te worden gedaan naar alternatieve locaties voor ondergrondse opslag.
1.2.2. Geomechanische beoordeling
De stabiliteit van de onderaardse ruimten moet worden aangetoond door middel van passende onderzoeken en prognoses. Het gestorte afval dient deel uit te maken van deze beoordeling. De processen dienen op systematische wijze te worden geanalyseerd en gedocumenteerd.
Aangetoond dient te worden :
1. dat tijdens en na de vorming van de onderaardse ruimten geen vervorming in de ruimte zelf of aan het aardoppervlak is te verwachten die afbreuk kan doen aan de exploitatie van de ondergrondse opslagplaats of een weg naar de biosfeer kan verschaffen;
2. dat het draagvermogen van de onderaardse ruimte voldoende is om instorting ervan tijdens de exploitatie te voorkomen;
3. dat het gestorte materiaal de noodzakelijke stabiliteit moet hebben die verenigbaar is met de geomechanische eigenschappen van het opberggesteente.
1.2.3. Hydrogeologische beoordeling
```

### flemish-vlarem-ii-1995 p-16f0a978c65455df75aa2af3 (context by lk-fa2203a8-e794-4053-a26e-e5adc9e62d0d)

```text
§ 2. In bepaalde gevallen zijn maximaal driemaal zo hoge grenswaarden voor in dit punt vermelde specifieke parameters
(behalve opgeloste organische koolstof ( « Dissolved Organic Carbon « of « DOC « ) in artikel 5.2.4.1.7, § 4, 1°, artikel 5.2.4.1.8, § 5, artikel 5.2.4.1.9, § 3 en artikel 5.2.4.1.10, § 4, BTEX, PCB's en minerale olie in artikel 5.2.4.1.7, § 4, 2°, totaal organische koolstof ( « Total Organic Carbon « of « TOC « ) en pH in artikel 5.2.4.1.9, § 4 en gewichtsverlies bij gloeien ( « Loss on Ignition « « LOI « ) en/of TOC in artikel 5.2.4.1.10, § 5, en met beperking van de mogelijke verhoging van de grenswaarde voor TOC in artikel 5.2.4.1.7, § 4, 2° tot twee maal de grenswaarde) aanvaardbaar, indien :
1° dit is bepaald in de afvalspecifieke vergunning voor de ontvangende stortplaats, waarbij rekening wordt gehouden met de kenmerken van de stortplaats en haar omgeving, en
2° de emissies (inclusief percolaat) van de stortplaats, rekening houdend met de in dit punt voor die specifieke parameters genoemde grenswaarden, op basis van een risicoanalyse geen extra risico voor het milieu zullen opleveren.
```

### flemish-vlarem-ii-1995 p-188d8e25c16e6961d869ba1a (cited by lk-fa2203a8-e794-4053-a26e-e5adc9e62d0d)

```text
ART. 5.2.4.1.11. (vanaf 2014-10-04)
Criteria voor ondergrondse opslagplaatsen
Voor het aanvaarden van afvalstoffen in ondergrondse opslagplaatsen dient een veiligheidsbeoordeling van elke specifieke opslagplaats plaats te vinden, zoals deze is gedefinieerd in bijlage 5.2.4.1 bij dit besluit. Aanvaarding van afvalstoffen is alleen toegestaan als ze in overeenstemming zijn met de specifieke veiligheidsbeoordeling.
Op ondergrondse opslagplaatsen voor inerte afvalstoffen is alleen aanvaarding toegestaan van afvalstoffen die aan de onder artikel 5.2.4.1.7 vermelde criteria voldoen.
Op ondergrondse opslagplaatsen voor niet gevaarlijke afvalstoffen is alleen aanvaarding toegestaan van afvalstoffen die aan de onder artikel 5.2.4.1.8 en artikel 5.2.4.1.9 vermelde criteria voldoen.
Op ondergrondse opslagplaatsen voor gevaarlijke afvalstoffen is aanvaarding van afvalstoffen alleen toegestaan als ze in overeenstemming zijn met de veiligheidsbeoordeling voor deze specifieke opslagplaatsen. In dit geval zijn de onder artikel 5.2.4.1.10 vermelde criteria niet van toepassing. Wel dienen de afvalstoffen te worden onderworpen aan de in punt A beschreven aanvaardingsprocedure.
```

### flemish-vlarem-ii-1995 p-7f590c72c314921548115c99 (context by lk-fa2203a8-e794-4053-a26e-e5adc9e62d0d)

```text
ART. 5.2.4.6.2. (vanaf 2014-10-04)
Water-, percolaat- en gascontrole
Monsters van percolaat en eventueel aanwezig opper­vlaktewater worden op representatieve plaatsen ver­gaard. Het bemonsteren en meten (volume en samen­stelling) van het percolaat gebeurt afzonderlijk op elk punt waar percolaat uit de stortplaats vrijkomt. De controle van het eventueel aanwezige oppervlakte­water wordt uitgevoerd op ten minste twee punten, één stroomopwaarts en één stroom­af­waarts van de stort­plaats.
De gascontrole moet representatief zijn voor elk gedeel­te van de stortplaats.
Voor percolaat en water wordt voor controle een mon­ster genomen dat representatief is voor de ge­middelde samenstelling.
Voor categorie 1 en 2 stortplaatsen wordt het perco­laatwater volgens de frequentie aangegeven in onder­staande tabel bemonsterd en geanalyseerd door een erkend laboratorium in de discipline water, deeldomein afvalwater als vermeld in artikel 6, 5°, a), van het VLAREL. Het gezuiverde percolaat dat wordt geloosd wordt minstens maandelijks bemon­sterd en geanalyseerd. Deze controle (bemonstering en ana­lyse) worden voortgezet gedurende de periode van nazorg tot zolang percolaatwater wordt gevormd. De te analyseren stoffen omvatten ten minste de algemene kwaliteitsparameters (temperatuur, pH, geleidbaarheid, normale kationen en anionen) aange­vuld met de rele­vante verontreinigingsparameters (zware metalen, orga­nische stoffen) die worden vast­gelegd op basis van de samenstelling van de gestorte afvalstoffen. De lijst van parameters die bij de ana­lyses bepaald worden, draagt de goedkeuring van de Openbare Vlaamse Afvalstoffenmaat­schappij .
Op stortplaatsen met een actieve ontgassing wordt de samenstelling van het stortgas bepaald volgens de fre­quentie aangegeven in onderstaande tabel:
| Exploitatiefase | Nazorgfase
1.1 Hoeveelheid percolaat | Maandelijks 1,3 | Halfjaarlijks 3
1.2 Samenstelling percolaat 2 | Driemaandelijks 3 | Halfjaarlijks
1.3 Hoeveelheid en samenstelling van het oppervlaktewater 7 | Driemaandelijks 3 | Halfjaarlijks
2.4 Potentiële gasuitstoot en atmosferische druk 4 (CH4, CO2, O2, H2S, H2 enz...) | Maandelijks 1, 5 | Halfjaarlijks 6
Nota's: (1) De frequentie kan worden aangepast aan de hand van de mofologie van het gestorte afval in tumulusvorm, bedolven, enz. Dit moet in de vergunning worden vermeld. (2) De te meten parameters en te analyseren stoffen variëren naargelang van de samenstelling van het gestorte afval. Ze worden vermeld in de vergunning en weerspiegelen de uitloogkenmerken van de afvalstoffen. (3) Als de evaluatie van de gegevens aangeeft dat langere tussenpozen even effectief zijn, kunnen deze tussenpozen worden aangepast. Voor percolaten wordt de geleidbaarheid minstens eenmaal per jaar bepaald. (4) Deze metingen hebben hoofdzakelijk betrekking op het gehalte organisch materiaal in de afvalstoffen. (5) Ch4, CO2, O2 regelmatig, andere gassen naar behoefte, afhankelijk van de samenstelling van de gestorte afvalstoffen, waarbij ernaar gestreefd wordt de uitloogeigenschappen te weerspiegelen. (6) De doelmatigheid van het gasopvangsysteem wordt regelmatig gecontroleerd. (7) Op grond van de kenmerken van het stortterrein mag de bevoegde instantie bepalen dat deze metingen niet vereist zijn.
| Exploitatiefase | Nazorgfase
1.1 Neerslaghoeveelheid | Dagelijks | Dagelijkse waarden, opgeteld tot maandwaarden
1.2 Temperatuur min. max., 14.00 h MET) | Dagelijks | Maandgemiddelde
1.3 Heersende windrichting en -kracht | Dagelijks | Niet vereist
1.4 Verdamping lysimeter (1) | Dagelijks | Dagelijkse waarden, opgeteld tot maandwaarden
1.5 Luchtvochtigheid 14.00 h MET | Dagelijks | Maandgemiddelde
(1) of met een ander geschikte methode
```

### flemish-vlarem-ii-1995 p-bd79acb8b16ec50968d6c9bf (context by lk-fa2203a8-e794-4053-a26e-e5adc9e62d0d)

```text
ART. 5.2.3bis.4.22. (vanaf 2013-09-20)
...
```

### flemish-vlarem-ii-1995 p-e8b83401d97fa00c81dfe5af (cited by lk-fa2203a8-e794-4053-a26e-e5adc9e62d0d)

```text
ART. 5.2.4.0.1. (vanaf 2013-09-20)
De afdeling is van toepassing op de inrichtingen, vermeld in rubriek 2.3.6 en rubriek 2.4.4 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-a0649d6b6fa10acd6ef4d3a1 (context by lk-fa2203a8-e794-4053-a26e-e5adc9e62d0d)

```text
ART. 5.2.4.1.11/1. (vanaf 2013-09-20)
Criteria voor de tijdelijke opslag van metallisch kwik gedurende meer dan een jaar
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-b20980a93014b5f8f4fc5fb2 (context by lk-fa2203a8-e794-4053-a26e-e5adc9e62d0d)

```text
5.2.3bis.4.13. (20/09/2013 - ...)
5.2.3bis.4.14.
5.2.3bis.4.14. (20/09/2013 - ...)
5.2.3bis.4.15.
5.2.3bis.4.15. (20/09/2013 - ...)
5.2.3bis.4.16.
5.2.3bis.4.16. (20/09/2013 - ...)
5.2.3bis.4.17.
5.2.3bis.4.17. (20/09/2013 - ...)
5.2.3bis.4.18.
5.2.3bis.4.18. (20/09/2013 - ...)
5.2.3bis.4.18bis.
5.2.3bis.4.18bis. (20/09/2013 - ...)
5.2.3bis.4.19.
5.2.3bis.4.19. (20/09/2013 - ...)
5.2.3bis.4.19bis.
5.2.3bis.4.19bis. (20/09/2013 - ...)
5.2.3bis.4.20.
5.2.3bis.4.20. (20/09/2013 - ...)
5.2.3bis.4.20bis.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-54e94804663eee940dbd52ce (cited by lk-fa2203a8-e794-4053-a26e-e5adc9e62d0d)

```text
5.2.3bis.4.20bis. (20/09/2013 - ...)
5.2.3bis.4.21.
5.2.3bis.4.21. (20/09/2013 - ...)
5.2.3bis.4.22.
5.2.3bis.4.22. (20/09/2013 - ...)
Afdeling 5.2.4. [Stortplaatsen van afvalstoffen in of op de bodem]
5.2.4.0.1.
5.2.4.0.1. (20/09/2013 - ...)
5.2.4.0.2.
5.2.4.0.2. (... - ...)
5.2.4.0.3.
5.2.4.0.3. (23/02/2017 - ...)
Subafdeling 5.2.4.1. [De aanvaarding van afvalstoffen op de stortplaats]
5.2.4.1.1.
5.2.4.1.1. (01/08/2006 - ...)
5.2.4.1.2.
5.2.4.1.2. (23/02/2017 - ...)
A. Procedure voor het aanvaarden van afvalstoffen op stortplaatsen
5.2.4.1.3.
5.2.4.1.3. (04/10/2014 - ...)
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-85f15a1b9dfec46a8858fadb (context by lk-fa2203a8-e794-4053-a26e-e5adc9e62d0d)

```text
5.2.4.1.4.
5.2.4.1.4. (04/10/2014 - ...)
5.2.4.1.5.
5.2.4.1.5. (04/10/2014 - ...)
B. Criteria voor de aanvaarding van afvalstoffen
5.2.4.1.6.
5.2.4.1.6. (04/10/2014 - ...)
5.2.4.1.7.
5.2.4.1.7. (08/04/2024 - ...)
5.2.4.1.8.
5.2.4.1.8. (08/04/2024 - ...)
5.2.4.1.9.
5.2.4.1.9. (01/10/2019 - ...)
5.2.4.1.10.
5.2.4.1.10. (01/10/2019 - ...)
5.2.4.1.11.
5.2.4.1.11. (04/10/2014 - ...)
5.2.4.1.11/1.
5.2.4.1.11/1. (20/09/2013 - ...)
C. Bemonsterings- en testmethoden
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-44df85eeb306fe6a877bf2c2 (context by lk-fa2203a8-e794-4053-a26e-e5adc9e62d0d)

```text
b) beschikbare : op zodanige schaal ontwikkeld dat de betrokken technieken, kosten en baten die in aanmerking worden genomen, economisch en technisch haalbaar in de industriële context kunnen worden toegepast, mits ze voor de exploitant onder redelijke voorwaarden toegankelijk zijn;
c) beste : het meest doeltreffend om een hoog algemeen niveau van bescherming van het milieu in zijn geheel te bereiken, waaronder de menselijke gezondheid en klimaatbescherming;
4° met BBT geassocieerde emissieniveaus, afgekort BBT-GEN : de bandbreedte van emissieniveaus, verkregen in normale bedrijfsomstandigheden met gebruikmaking van een beste beschikbare techniek of een combinatie van BBT als omschreven in de BBT-conclusies, uitgedrukt als een gemiddelde over een bepaalde periode, in specifieke referentieomstandigheden;
5° techniek in opkomst : een nieuwe techniek voor een industriële activiteit die, als ze commercieel wordt ontwikkeld, hetzij een hoger algemeen beschermingsniveau voor de menselijke gezondheid en het milieu, hetzij ten minste hetzelfde beschermingsniveau voor de menselijke gezondheid en het milieu en grotere kostenbesparingen kan opleveren dan de bestaande BBT;
6° milieuprestaties: de prestaties met betrekking tot verbruiksniveaus, hulpbronnenefficiëntie ten aanzien van materialen, water en energiebronnen, het hergebruik van materialen en water, en tot afvalproductie;
7° met BBT geassocieerde milieuprestatieniveaus, afgekort BBT-GMPN: de bandbreedte van milieuprestatieniveaus die onder normale bedrijfsomstandigheden worden verkregen door gebruik te maken van een BBT of een combinatie van BBT’s, zoals beschreven in de BBT-conclusies;
8° benchmark: de indicatieve bandbreedte van de BBT-GMPN, die als referentie wordt gebruikt in het milieubeheersysteem;
9° emissieniveaus die met technieken in opkomst geassocieerd worden: het bereik van emissieniveaus die verkregen worden onder normale bedrijfsomstandigheden door gebruik te maken van een techniek in opkomst of een combinatie van dergelijke technieken, zoals beschreven in de BBT-conclusies, uitgedrukt als een gemiddelde over een bepaalde periode, onder specifieke referentieomstandigheden;
10° met technieken in opkomst geassocieerde milieuprestatieniveaus: de bandbreedte van milieuprestatieniveaus die onder normale bedrijfsomstandigheden worden verkregen door gebruik te maken van een techniek in opkomst of een combinatie van dergelijke technieken, zoals beschreven in de BBT-conclusies;
11° milieuprestatiegrenswaarde: een prestatiewaarde die in een vergunning opgenomen is, uitgedrukt voor specifieke voorwaarden die gerelateerd zijn aan bepaalde specifieke parameters;
12° ingrijpende industriële transformatie: de toepassing door industriële exploitanten van technieken in opkomst of de BBT die een ingrijpende wijziging in het ontwerp of de technologie van een installatie of een deel daarvan met zich meebrengt of de vervanging van een bestaande installatie door een nieuwe installatie, die een substantiële vermindering van broeikasgasemissies mogelijk maakt die strookt met de doelstelling van klimaatneutraliteit en bijkomende voordelen voor het milieu optimaliseert, ten minste tot het niveau dat kan worden bereikt met de technieken die in de toepasselijke BBT-conclusies vastgesteld zijn, rekening houdend met de effecten op andere milieucompartimenten.
DEFINITIES RISICOBEHEERSING (afdeling 4.1.12)
- « voorval » : gebeurtenis zoals brand, explosie of accidentele emissie, die wordt veroorzaakt door ongecontroleerde ontwikkelingen tijdens de exploitatie van een inrichting, die hetzij onmiddellijk, hetzij na verloop van tijd gevolgen kan hebben voor de mens of voor het leefmilieu;
- « gevolg » : verontreiniging of aantasting van de gezondheid van de mens.
DEFINITIES AFVALSTOFFENVERWERKING (Hoofdstuk 5.2.)
ALGEMEEN
- "werkplan": het geheel van plannen, maatregelen en richtlijnen noodzakelijk voor de organisatie van de uitbating;
- "register": boek met genummerde bladzijden of de dagelijkse uitprint van een genformatiseerd systeem met de gegevens die de exploitant moet noteren overeenkomstig de bepalingen van dit reglement;
- "zwerfvuil": vaste afvalstoffen die ingevolge het verwaaien of een andere ongewilde verspreiding worden aangetroffen op een niet daarvoor bestemde, willekeurige plaats;
- "inerte afvalstoffen": afvalstoffen die geen significante fysische, chemische of biologische veranderingen ondergaan. Inerte afvalstoffen lossen niet op, verbranden niet en vertonen ook geen andere fysische of chemische reacties, worden niet biologisch afgebroken en hebben geen zodanige negatieve effecten op andere stoffen waarmee zij in contact komen dat milieuverontreiniging of schade aan de volksgezondheid dreigt te ontstaan. De totale uitloogbaarheid en het gehalte aan verontreinigende componenten van de afvalstoffen, en de ecotoxiciteit van het percolaat mogen niet significant zijn en met name de kwaliteit van het oppervlaktewater en/of grondwater niet in gevaar brengen;
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-80b387df831c6b424da133d3 (cited by lk-fa2203a8-e794-4053-a26e-e5adc9e62d0d)

```text
- "stortplaatsgas": alle gassen die door de gestorte afvalstoffen worden gevormd;
- "eluaat": de oplossing die wordt verkregen door een doorsijpelingstest in het laboratorium;
- "afvalstoffen" : de afvalstoffen, vermeld in artikel 3, 1°, van het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen, en de uitvoeringsbesluiten ervan. De definities, vermeld in het voormelde decreet en de uitvoeringsbesluiten ervan, gelden ook voor de toepassing van dit besluit;
- "collectief begraven van krengen van gezelschapsdieren" : alle andere begravingen van krengen van gezelschapsdieren dan de individuele begraving in de eigen tuin door de eigenaar van het kreng;
- "dierenbegraafplaats" : een plaats waar collectief krengen van gezelschapsdieren worden begraven;
- "ondergrondse opslag van afvalstoffen" : een permanente afvalopslagvoorziening in een diepe onderaardse ruimte zoals een zout- of kaliummijn;
- voertuigwrak: elk motorvoertuig dat een afvalstof is als vermeld in artikel 3, 1°, van het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen;
- geaccidenteerd motorvoertuig: elk motorvoertuig dat ten gevolge van een ongeval ernstige schade vertoont waardoor er een risico bestaat dat vloeistoffen lekken;
- afgedankt voertuig: elk voertuig als vermeld in artikel 1.2.1, § 3, 7°, van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen (VLAREMA), dat een afvalstof is als vermeld in artikel 3, 1°, van het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen, en elk voertuig als vermeld in artikel 5.2.4.2 van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen (VLAREMA);
- recyclagepark: historisch gekend als containerpark. Een inrichting waar particulieren en eventueel ook bedrijven onder toezicht op vastgestelde dagen en uren bepaalde huishoudelijke afvalstoffen en eventueel met huishoudelijke afvalstoffen vergelijkbare bedrijfsafvalstoffen kunnen deponeren;
- minirecyclagepark: een vast recyclagepark waar kleine hoeveelheden huishoudelijke afvalstoffen of met huishoudelijke afvalstoffen vergelijkbare bedrijfsafvalstoffen aangebracht, ingezameld en opgeslagen worden;
VERBRANDINGSINRICHTINGEN VOOR AFVALSTOFFEN
- "as": de as van de verbranding van afvalstoffen, o.m. opgevangen als bodemas, roosteras, met uitzondering van vliegas;
- "vliegas": de fijne as van de verbranding van de afvalstoffen die wordt opgevangen bij de ontstoffing of een andere be-handeling van de afgassen.
VERBRANDINGS- EN MEEVERBRANDINGSINSTALLATIES VOOR AFVALSTOFFEN
- verbrandingsinstallatie: een vaste of mobiele technische eenheid of inrichting die specifiek bestemd is voor de thermische behandeling van afval, al dan niet met terugwinning van de geproduceerde verbrandingswarmte. Dit bevat onder meer de verbranding door oxidatie van afval alsmede andere thermische behandelingsprocessen zoals pyrolyse, vergassing en plasmaproces, voorzover de producten van de behandeling vervolgens worden verbrand.
- meeverbrandingsinstallatie: een vaste of mobiele installatie die in hoofdzaak bestemd is voor de opwekking van energie of de fabricage van materiële producten waarin afval als normale of aanvullende brandstof wordt gebruikt, of waarin afval thermisch wordt behandeld voor verwijdering door de verbranding door oxidatie van afval alsmede andere thermische behandelingsprocessen zoals pyrolyse, vergassing en plasmaproces voor zover de producten van de behandeling vervolgens worden verbrand .
- experimentele verbrandings- of meeverbrandingsinstallatie: een installatie die voor onderzoek, ontwikkeling en beproeving ter verbetering van het verbrandings- of meeverbrandingsproces van afvalstoffen wordt gebruikt. Het kan zowel een installatie betreffen die uitsluitend geëxploiteerd wordt voor experimenten, als een bestaande verbrandings- of meeverbrandingsinstallatie die gebruikt wordt voor één of meer experimenten;
- bestaande verbrandings-of meeverbrandingsinstallatie: een verbrandings- of meeverbrandingsinstallatie die vóór 28 december 2002 over een omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit beschikt en vóór 28 december 2002 in werking werd gesteld voor de verbranding of meeverbranding van afvalstoffen;
- nieuwe verbrandings- of meeverbrandingsinstallatie: een verbrandings- of meeverbrandingsinstallatie die op of na 28 december 2002 in werking wordt gesteld en over een omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit beschikt voor de verbranding of meeverbranding van afvalstoffen;
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-cd6601a53e231a4e6047da7c (context by lk-fa2203a8-e794-4053-a26e-e5adc9e62d0d)

```text
- nominale capaciteit: de gezamenlijke verbrandingscapaciteit van de ovens waaruit de installatie bestaat, zoals berekend door de fabrikant en bevestigd door de exploitant, met inachtneming van in het bijzonder de calorische waarde van de afvalstoffen, uitgedrukt als de hoeveelheid afvalstoffen die per uur kan worden verbrand of meeverbrand;
- totale capaciteit: de nominale capaciteit per jaar berekend, rekening houdend met de calorische waarde van de afvalstoffen en de gemiddelde beschikbaarheid van de installatie. Deze totale capaciteit wordt bij voorkeur afgeleid uit het stookdiagram;
- residu: een vloeibaar of vast materiaal (met inbegrip van bodemas, slakken, vliegas en ketelas, vaste reactieproducten die ontstaan bij de gasreiniging, zuiveringsslib van de zuivering van afvalwater, afgewerkte katalysatoren en afgewerkte actieve kool) dat valt onder de omschrijving van afvalstoffen, zoals gedefinieerd in artikel 2 van het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen en dat wordt geproduceerd bij het verbrandings- of meeverbrandingsproces, de zuivering van afgassen of afvalwater of andere processen in de verbrandings- of meeverbrandingsinstallatie.
VERBRANDINGS- EN MEEVERBRANDINGSINSTALLATIES VOOR BIOMASSA-AFVAL
- bestaande verbrandings-of meeverbrandingsinstallatie voor biomassa-afval: een verbrandings- of meeverbrandings-installatie die vóór 28 december 2002 over een omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit beschikt en in werking werd gesteld voor de verbranding of meeverbranding van biomassa-afval;
- nieuwe verbrandings- of meeverbrandingsinstallatie voor biomassa-afval: een verbrandings- of meever-brandingsinstallatie die op of na 28 december 2002 in werking wordt gesteld en over een omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit beschikt voor de verbranding of meeverbranding van biomassa-afval;
- nominaal thermisch vermogen: de warmte-inhoud van de nominale hoeveelheid brandstof die per tijdseenheid kan worden toegevoerd aan een verbrandingsinstallatie of meeverbrandingsinstallatie, uitgedrukt in MW, en die is vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit voor de installatie in kwestie;
- « biomassa » : producten die bestaan uit plantaardig landbouw- of bosbouwmateriaal dat gebruikt kan worden als brandstof om de energetische inhoud ervan te benutten alsook biomassa-afval;
- « biomassa-afval » : de volgende afvalstoffen :
a) plantaardig afval van land- en bosbouw;
b) plantaardig afval van de levensmiddelenindustrie, als de opgewekte warmte wordt teruggewonnen;
c) vezelachtig plantaardig afval afkomstig van de productie van ruwe pulp en van de productie van papier uit pulp, als het op de plaats van productie wordt meeverbrand en de opgewekte warmte wordt teruggewonnen;
d) kurkafval;
e) onbehandeld of louter mechanisch behandeld houtafval;
f) niet-verontreinigd behandeld houtafval, dus uitgezonderd houtmateriaal dat ten gevolge van een behandeling met houtbeschermingsmiddelen of door het aanbrengen van een beschermingslaag, gehalogeneerde organische verbindingen of zware metalen kan bevatten. Dat is in het bijzonder het geval voor houtafval, afkomstig van bouw- en sloopafval;
-“verontreinigd behandeld houtafval”: houtafval dat ten gevolge van een behandeling met houtbeschermingsmiddelen of door het aanbrengen van een beschermingslaag, gehalogeneerde organische verbindingen of zware metalen kan bevatten. Dat is in het bijzonder het geval voor houtafval, afkomstig van bouw- en sloopafval;
DIERLIJK AFVAL
- "meelproduktie": hierbij wordt meestal het gescheiden materiaal geperst tot een perskoek, tenzij dit reeds vooraf is gebeurd; vervolgens wordt de perskoek/het meel gemalen en wordt voor distributie geschikt meel verkregen.
STORTPLAATSEN
- "stortplaats": een afvalverwijderingsterrein voor het storten van afvalstoffen op of in de bodem, met inbegrip van:
```

### flemish-permit-government-decree-2015 p-59740c9f67410e84af050ef4 (context by lk-fa2203a8-e794-4053-a26e-e5adc9e62d0d)

```text
- toezichthouder : de persoon die krachtens titel XVI van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid als toezichthouder is aangesteld;
- voertuig : een gemotoriseerd transportmiddel, met uitzondering van vaartuigen.";
3° tussen "DEFINITIES ALGEMEEN" en "DEFINITIES BEDRIJFSINTERNE MILIEUZORG" worden de volgende definities ingevoegd :
"DEFINITIES AQUACULTUUR (Hoofdstuk 5.62)
1° aquacultuur : de kweek of teelt van aquatische organismen, waarbij technieken worden gebruikt om de aangroei van de betrokken organismen te verhogen tot boven de natuurlijke capaciteiten van het milieu. De organismen blijven in de hele fase van de kweek of de teelt, tot en met de oogst, eigendom van een natuurlijke persoon of rechtspersoon;
2° gesloten aquacultuurvoorziening : een op het land gelegen voorziening waar :
a) aquacultuur wordt bedreven in een aquatisch systeem met waterrecirculatie;
b) de lozingen pas na zeving en filtering of percolatie en behandeling in contact komen met open water om te voorkomen dat vaste afvalstoffen in de aquatische omgeving terechtkomen en dat gekweekte soorten en niet-doelsoorten die kans maken op overleving en reproductie, uit de voorziening ontsnappen;
c) verliezen van gekweekte exemplaren of niet-doelsoorten en ander biologisch materiaal, met inbegrip van pathogenen, als gevolg van factoren zoals roofdieren en overstroming worden voorkomen; zo moet de voorziening zich overeenkomstig een adequate beoordeling door de bevoegde autoriteiten op een veilige afstand van open water bevinden;
d) verliezen van gekweekte exemplaren of niet-doelsoorten en ander biologisch materiaal, met inbegrip van pathogenen, als gevolg van diefstal en vandalisme binnen de grenzen van de redelijkheid worden voorkomen;
e) de adequate verwijdering van dode organismen wordt gegarandeerd;
3° open aquacultuurvoorziening : een voorziening waar aquacultuur wordt bedreven in een aquatisch systeem dat niet van het natuurlijke watermilieu is gescheiden door barrières die de ontsnapping voorkomen van gekweekte exemplaren die kans maken op overleving en reproductie of van biologisch materiaal dat kans maakt op overleving en reproductie;
4° verordening aquacultuur : verordening nr. 708/2007 van de Raad van 11 juni 2007 inzake het gebruik van uitheemse en plaatselijk niet-voorkomende soorten in de aquacultuur.";
4° tussen "DEFINITIES BEDRIJFSINTERNE MILIEUZORG" en "DEFINITIES RISICOBEHEERSING" worden de volgende definities ingevoegd :
"DEFINITIES BESTE BESCHIKBARE TECHNIEKEN
1° BBT-conclusies : een document dat bestaat uit de delen van een BREF met de conclusies over BBT, de beschrijving ervan, gegevens ter beoordeling van de toepasselijkheid ervan, de met de beste beschikbare technieken geassocieerde emissieniveaus, de daarmee verbonden monitoring, de daarmee verbonden consumptieniveaus en, in voorkomend geval, de toepasselijke terreinsaneringsmaatregelen;
2° BBT-referentiedocument, afgekort BREF : een document dat het resultaat is van de overeenkomstig artikel 13 van de richtlijn 2010/75/EU van het Europees Parlement en de Raad van 24 november 2010 inzake industriële emissies (geïntegreerde preventie en bestrijding van verontreiniging) georganiseerde uitwisseling van informatie, dat opgesteld is voor welomschreven activiteiten en dat met name een beschrijving geeft van toegepaste technieken, huidige emissies en consumptieniveaus, technieken die in overweging worden genomen voor de bepaling van BBT, alsook BBT-conclusies en eventuele technieken in opkomst, met bijzondere aandacht voor de criteria, vermeld in bijlage 3.3 bij dit besluit;
3° beste beschikbare technieken, afgekort BBT : het meest doeltreffende en geavanceerde ontwikkelingsstadium van de activiteiten en exploitatiemethoden, waarbij de praktische bruikbaarheid van speciale technieken om in beginsel het uitgangspunt voor de emissiegrenswaarden en andere vergunningsvoorwaarden te vormen, is aangetoond, met het doel emissies en effecten op het milieu in zijn geheel te voorkomen, of als dat niet mogelijk blijkt, algemeen te beperken;
a) technieken : zowel de toegepaste technieken als de wijze waarop de installatie wordt ontworpen, gebouwd, onderhouden, geëxploiteerd en ontmanteld;
b) beschikbare : op zodanige schaal ontwikkeld dat de betrokken technieken, kosten en baten die in aanmerking worden genomen, economisch en technisch haalbaar in de industriële context kunnen worden toegepast, onafhankelijk van de vraag of die technieken al dan niet op het grondgebied van het Vlaamse Gewest worden toegepast of geproduceerd, mits ze voor de exploitant onder redelijke voorwaarden toegankelijk zijn;
```

### flemish-permit-government-decree-2015 p-6d10800f956e060dda4fbf82 (cited by lk-fa2203a8-e794-4053-a26e-e5adc9e62d0d)

```text
c) beste : het meest doeltreffend om een hoog algemeen niveau van bescherming van het milieu in zijn geheel te bereiken;
4° met BBT geassocieerde emissieniveaus, afgekort BBT-GEN : de bandbreedte van emissieniveaus, verkregen in normale bedrijfsomstandigheden met gebruikmaking van een beste beschikbare techniek of een combinatie van BBT als omschreven in de BBT-conclusies, uitgedrukt als een gemiddelde over een bepaalde periode, in specifieke referentieomstandigheden;
5° techniek in opkomst : een nieuwe techniek voor een industriële activiteit die, als ze commercieel wordt ontwikkeld, hetzij een hoger algemeen beschermingsniveau voor het milieu, hetzij ten minste hetzelfde beschermingsniveau voor het milieu en grotere kostenbesparingen kan opleveren dan de bestaande BBT.";
5° in "DEFINITIES AFVALSTOFFENVERWERKING (Hoofdstuk 5.2.)" wordt het woord "milieuvergunning" telkens vervangen door de woorden "omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit";
6° aan "DEFINITIES AFVALSTOFFENVERWERKING (Hoofdstuk 5.2.) ALGEMEEN" worden de volgende definities toegevoegd :
"- afvalstoffen : de afvalstoffen, vermeld in artikel 3, 1°, van het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen, en de uitvoeringsbesluiten ervan. De definities, vermeld in het voormelde decreet en de uitvoeringsbesluiten ervan, gelden ook voor de toepassing van dit besluit;
- collectief begraven van krengen van gezelschapsdieren : alle andere begravingen van krengen van gezelschapsdieren dan de individuele begraving in de eigen tuin door de eigenaar van het kreng;
- dierenbegraafplaats : een plaats waar collectief krengen van gezelschapsdieren worden begraven;
- ondergrondse opslag van afvalstoffen : een permanente afvalopslagvoorziening in een diepe onderaardse ruimte zoals een zout- of kaliummijn;
- voertuigwrak : een voertuig dat een afvalstof is.";
7° in "DEFINITIES AFVALSTOFFENVERWERKING (hoofdstuk 5.2)" wordt aan subtitel "Decontaminatie van infectieus afval (subafdeling 5.2.2.13)" een punt 10° toegevoegd, dat luidt als volgt :
"10° infectieus : de stoffen en preparaten die levensvatbare micro-organismen of hun toxinen bevatten, waarvan bekend is of waarvan sterk wordt vermoed dat ze ziekten bij de mens of bij andere levende organismen veroorzaken.";
8° tussen "DEFINITIES BEDEKKINGSMIDDELEN" en "DEFINITIES PESTICIDEN" worden de volgende definities ingevoegd :
"DEFINITIES BODEM
1° bodem : de bovenste laag van de aardkorst die begrensd is door het vaste gesteente en het aardoppervlak. De bodem bestaat uit minerale deeltjes, organisch materiaal, water, lucht en levende organismen;
2° ondergrond : het gedeelte van de aardkorst dat onder de bodem ligt.";
9° in "DEFINITIES DIEREN/OPSLAG MEST (hoofdstukken 5.9. en 5.28)" worden de volgende wijzigingen aangebracht :
a) tussen de definitie "zeug" en de definitie "inheemse grote zoogdieren" wordt de volgende definitie ingevoegd :
"- gedekte jonge zeug : een gedekt vrouwelijk varken, ongeacht de leeftijd, tot het moment van de eerste worp;";
b) de volgende definitie wordt toegevoegd :
```

### flemish-permit-government-decree-2015 p-2ad1f47a5dd1d423a942ac5a (context by lk-fa2203a8-e794-4053-a26e-e5adc9e62d0d)

```text
"- gezelschapsdieren : alle dieren van soorten die gewoonlijk door de mens worden gevoed en gehouden, maar die niet gegeten worden, en die niet voor veeteelt gehouden worden.";
10° tussen "DEFINITIES DIEREN/OPSLAG MEST (hoofdstukken 5.9 en 5.28)" en "DEFINITIES EMISSIEJAARVERSLAG (hoofdstuk 4.1 en bijlage 4.1.8)" worden de volgende definities ingevoegd :
"DEFINITIES DIERLIJKE BIJPRODUCTEN (Hoofdstuk 5.2, Afdeling 5.2.1)
1° dierlijke bijproducten : de niet voor menselijke consumptie bestemde dierlijke bijproducten en afgeleide producten, vermeld in de verordening Dierlijke Bijproducten (EG) nr. 1069/2009 en haar uitvoerende verordening (EU) nr. 142/2011;
2° verordening Dierlijke Bijproducten (EG) nr. 1069/2009 : verordening (EG) nr. 1069/2009 van het Europees Parlement en de Raad van 21 oktober 2009 tot vaststelling van gezondheidsvoorschriften inzake niet voor menselijke consumptie bestemde dierlijke bijproducten en afgeleide producten en tot intrekking van Verordening (EG) nr. 1774/2002;
3° verordening (EG) nr. 142/2011 : verordening (EG) nr. 142/2011 van de Commissie van 25 februari 2011 tot uitvoering van Verordening (EG) nr. 1069/2009 van het Europees Parlement en de Raad tot vaststelling van gezondheidsvoorschriften inzake niet voor menselijke consumptie bestemde dierlijke bijproducten en afgeleide producten en tot uitvoering van Richtlijn 97/78/EG van de Raad wat betreft bepaalde monsters en producten die vrijgesteld zijn van veterinaire controles aan de grens krachtens die richtlijn.";
11° aan "DEFINITIES BEHANDELEN VAN GASSEN (Hoofdstuk 5.16)" worden de volgende definities toegevoegd :
"AARDGASAFLEVERINSTALLATIES (Hoofdstuk 5.16)
1° aardgasopslag : de vaste drukhouders die dienst doen als buffer voor de opslag van aardgas of tot aardgaskwaliteit opgewaardeerd biogas, alsook de vaste drukhouders die dienst doen als aflaatreservoirs voor het aardgas of tot aardgaskwaliteit opgewaardeerd biogas bij aardgasafleverinstallaties;
2° aardgasaflevereenheden (homecompressors) : de traagvullende inrichtingen voor de bevoorrading van motorvoertuigen met samengeperst aardgas of tot aardgaskwaliteit opgewaardeerd biogas, zonder aardgasopslag, bestaande uit één compressor en een of meer afleverslangen;
3° aardgasafleverinstallaties : de inrichtingen voor de bevoorrading van andere motorvoertuigen met samengeperst aardgas of tot aardgaskwaliteit opgewaardeerd biogas dan aardgasaflevereenheden, bestaande uit een of meer compressoren, een eventuele aardgasopslag, en eenn of meer aflevertoestellen.";
12° tussen "DEFINITIES BEHANDELEN VAN GASSEN (Hoofdstuk 5.16)" en "DEFINITIES GELUID (Hoofdstukken 2.2., 4.5., 5.32 en 6.7)" worden de volgende definities ingevoegd :
"DEFINITIES GENTEGREERDE PREVENTIE EN BESTRIJDING VAN VERONTREINIGING
1° belangrijke wijziging van een GPBV-installatie : een wijziging van de aard of de werking, of een uitbreiding van de installatie die gevolgen voor het milieu kan hebben en die volgens de vergunningverlenende overheid significante negatieve effecten kan hebben op mens of milieu. In de zin van deze definitie wordt elke wijziging of uitbreiding van een exploitatie geacht belangrijk te zijn, als de wijziging of uitbreiding op zich voldoet aan de drempelwaarden, voor zover deze bestaan, van een rubriek of subrubriek uit de indelingslijst die in de indelingslijst is aangeduid met het symbool X, voor zover deze indelingscriteria bestaan;
2° gevaarlijke stoffen : gevaarlijke stoffen : stoffen of mengsels als vermeld in artikel 3 van verordening (EG) nr. 1272/2008 van het Europees Parlement en de Raad van 16 december 2008 inzake de indeling, etikettering en verpakking van stoffen en mengsels tot wijziging en intrekking van de Richtlijnen 67/548/EEG en 1999/45/EG en tot wijziging van Verordening (EG) nr. 1907/2006, met toepassing van artikel 3.3.0.2, 12°, van dit besluit, en ter uitvoering van de voormelde verordening (EG) nr. 1272/2008;
3° GPBV-installatie : een vaste technische eenheid waarin een of meer van de activiteiten en processen, vermeld in de indelingslijst, en aangeduid met de letter X in de vierde kolom van de indelingslijst, alsook andere op dezelfde locatie ten uitvoer gebrachte en daarmee rechtstreeks samenhangende activiteiten plaatsvinden die technisch in verband staan met de voormelde activiteiten en die gevolgen kunnen hebben voor de emissies en de verontreiniging.";
13° in Beleidstaken betreffende de evaluatie en de beheersing van omgevingslawaai (afdeling 2.2.4), "omgevingslawaai", wordt de zinsnede "zoals omschreven in artikel 1,16° van titel I van het VLAREM" opgeheven;
14° aan "DEFINITIES GENETISCH GEMODIFICEERDE EN/OF PATHOGENE ORGANISMEN" worden de volgende definities toegevoegd :
"- gebruiker : elke natuurlijke of rechtspersoon die verantwoordelijk is voor het ingeperkte gebruik van GGO's of pathogene organismen;
- genetisch gemodificeerd micro-organisme (GGM) of organisme (GGO) : een micro-organisme of een organisme waarvan het genetische materiaal gewijzigd is op een wijze die van nature of door voortplanting of natuurlijke recombinatie niet mogelijk is. Volgens deze definitie vindt genetische modificatie plaats als een van de technieken, vermeld in bijlage 1.5.1.1. A, deel 1, wordt toegepast, met uitzondering van de technieken, opgesomd in bijlage 1.5.1.1. A, deel 2;
```

### flemish-permit-government-decree-2015 p-b9a945997945e87050914a05 (context by lk-fa2203a8-e794-4053-a26e-e5adc9e62d0d)

```text
...
```

### flemish-permit-government-decree-2015 p-be8f8f533b4e45a3610d7337 (cited by lk-fa2203a8-e794-4053-a26e-e5adc9e62d0d)

```text
Dit besluit treedt in werking op 23 februari 2017, met uitzondering van :
1° artikel 3, 4, 5, 39, 40, 141 tot en met 146, die uitwerking hebben vanaf 28 november 2016;
2° artikel 24, § 4, dat in werking treedt op 15 mei 2017;
3° artikel 173, dat in werking treedt op 1 januari 2018.
```

### flemish-permit-government-decree-2015 p-7ebf1380a80dfd92b7d97ffd (context by lk-fa2203a8-e794-4053-a26e-e5adc9e62d0d)

```text
De Vlaamse minister, bevoegd voor de ruimtelijke ordening, en de Vlaamse minister, bevoegd voor het leefmilieu, zijn, ieder wat hem of haar betreft, belast met de uitvoering van dit besluit.
```

### flemish-vlarem-ii-1995 p-350ba6c96e8c7f9c43be0ff0 (context by lk-fb07b75d-63ad-4805-b124-b2e7b8d51c19)

```text
§ 2. De exploitant moet van alle afvalbeheersactiviteiten actuele dossiers beschikbaar en gereed houden voor inspectie door de toezichthoudende overheid. In geval van wijziging van exploitant tijdens het beheer van een afvalvoorziening moeten de relevante actuele informatie en dossiers over de voorziening op passende wijze worden overgedragen.
```

### flemish-vlarem-ii-1995 p-a1820375cd9eb915e1228ce4 (context by lk-fb07b75d-63ad-4805-b124-b2e7b8d51c19)

```text
5.2.5.5.2.
5.2.5.5.2. (23/02/2017 - ...)
5.2.5.5.3.
5.2.5.5.3. (23/02/2017 - ...)
5.2.5.5.4.
5.2.5.5.4. (23/02/2017 - ...)
5.2.5.5.5.
5.2.5.5.5. (23/02/2017 - ...)
Subafdeling 5.2.5.6. De exploitatie, afwerking en nazorg
5.2.5.6.1.
5.2.5.6.1. (23/02/2017 - ...)
5.2.5.6.2.
5.2.5.6.2. (23/02/2017 - ...)
5.2.5.6.3.
5.2.5.6.3. (01/03/2009 - ...)
5.2.5.6.4.
5.2.5.6.4. (05/09/2016 - ...)
5.2.5.6.5.
5.2.5.6.5. (01/10/2019 - ...)
5.2.5.6.6.
```

### flemish-vlarem-ii-1995 p-bafafebf4adb1e49a3e2e706 (cited by lk-fb07b75d-63ad-4805-b124-b2e7b8d51c19)

```text
5.2.5.6.6. (01/10/2019 - ...)
5.2.5.6.7.
5.2.5.6.7. (01/10/2019 - ...)
[Subafdeling 5.2.5.7. Financiële zekerheid (ing. BVR 23 december 2011, art. 63, I: 31 maart 2012)]
5.2.5.7.1.
5.2.5.7.1. (23/02/2017 - ...)
5.2.5.7.2.
5.2.5.7.2. (31/03/2012 - ...)
[Afdeling 5.2.6. Afval van winningsindustrieën]
5.2.6.0.1.
5.2.6.0.1. (25/08/2008 - ...)
[Subafdeling 5.2.6.1. Algemene voorschriften]
5.2.6.1.1.
5.2.6.1.1. (25/08/2008 - ...)
[Subafdeling 5.2.6.2. Afvalbeheersplan]
5.2.6.2.1.
5.2.6.2.1. (01/01/2019 - ...)
[Subafdeling 5.2.6.3. Preventie van zware ongevallen]
5.2.6.3.1.
5.2.6.3.1. (25/08/2008 - ...)
```

### flemish-vlarem-ii-1995 p-45d850d575a5309bdf13ea51 (context by lk-fb07b75d-63ad-4805-b124-b2e7b8d51c19)

```text
5.2.6.3.2.
5.2.6.3.2. (03/11/2026 - ...)
[Subafdeling 5.2.6.4. Uitgegraven ruimten]
5.2.6.4.1.
5.2.6.4.1. (25/08/2008 - ...)
[Subafdeling 5.2.6.5. Bouw en beheer van afvalvoorzieningen]
5.2.6.5.1.
5.2.6.5.1. (01/01/2019 - ...)
[Subafdeling 5.2.6.6. Procedures voor de sluiting van de afvalvoorzieningen en de fase na de sluiting]
5.2.6.6.1.
5.2.6.6.1. (01/01/2019 - ...)
[Subafdeling 5.2.6.7. Preventie van de verslechtering van de toestand van het water, van lucht- en bodemverontreiniging]
5.2.6.7.1.
5.2.6.7.1. (01/01/2019 - ...)
[Subafdeling 5.2.6.8. Financiële zekerheid]
5.2.6.8.1.
5.2.6.8.1. (25/08/2008 - ...)
[Subafdeling 5.2.6.9. Inspecties door de bevoegde autoriteit]
5.2.6.9.1.
5.2.6.9.1. (25/08/2008 - ...)
```

