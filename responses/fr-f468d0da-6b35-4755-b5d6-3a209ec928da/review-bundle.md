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
  "seconds": 15.6,
  "detail": "run by the remote factory executor at 757ddfd45bb0301e9b1e6171706bfc9edaf294bc"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 9.5,
  "detail": "run by the remote factory executor at 757ddfd45bb0301e9b1e6171706bfc9edaf294bc"
 }
]
```

## lk-19fe197a-73fa-4052-b2f2-6faf6cd24217

- inputSha256: `36e4de736efcaf1a6c41b7f64497a7181834870cb01c74297e1f9778f4ff0a82`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-93aa58bf82172f74882bb71d (context), flemish-vlarem-ii-1995/p-e0aef514b6026299a0c0026b (cited), flemish-vlarem-ii-1995/p-5af6cfb3d03e79ae17c7e034 (context), flemish-vlarem-ii-1995/p-6d8fa7bc6ab0389cdf071752 (context), flemish-vlarem-ii-1995/p-d25580ed3c8f07b72ee4ba64 (cited), flemish-vlarem-ii-1995/p-a6e1e05f5b24ba14551f84e4 (cited), flemish-vlarem-ii-1995/p-4caf786bf97270becf1ac12d (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-945987c178061e6f5023bffc (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-3f4dac1c096c19567b1e9141 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-1ee20e5ed501a245ef32253b (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-9a7b82c57e34332381c34067 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-e3d8ec3d1a1e46e654697d0f (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-3da4e42ba44ebed6afd165d0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-19fe197a-73fa-4052-b2f2-6faf6cd24217","kind":"obligation","title":"VLAREM II art. 5.39.0.2, 1° (classified steam installations, rubric 39): steam equipment and its accessories are built to a code of good practice and withstand the mechanical, thermal or chemical influences of use, confirmed by a certificate from a recognised environmental expert, a competent person or the manufacturer stating that they can be used safely within the operating conditions set by the operator","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e0aef514b6026299a0c0026b","quote":"Onverminderd de voorschriften van het Koninklijk Besluit van 18 oktober 1991 betreffende de stoomtoestellen met betrekking tot de arbeidsveiligheid dienen de stoomtoestellen te beantwoorden aan de volgende voorschriften:"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e0aef514b6026299a0c0026b","quote":"1° de toestellen en hun toebehoren zijn gebouwd volgens een code van goede praktijk, en weerstaan aan de mechani-sche, thermische of chemische invloeden die zij bij het gebruik kunnen ondergaan; dit wordt bevestigd door een attest afgeleverd door een milieudeskundige erkend in de discipline toestellen en installaties onder druk, een bevoegd persoon of door de constructeur; in deze attesten wordt ondubbelzinnig verklaard dat de toestellen veilig kunnen gebruikt worden binnen de door de exploitant vooropgestelde bedrijfsomstandigheden;"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d25580ed3c8f07b72ee4ba64","versionStart":"2014-10-04","quote":"§ 1. De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in ru-briek 39 van de indelingslijst."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a6e1e05f5b24ba14551f84e4","versionStart":"2014-10-04","quote":"§ 2. ..."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-3f4dac1c096c19567b1e9141","quote":"HOOFDSTUK 5.39. STOOMTOESTELLEN"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-3f4dac1c096c19567b1e9141","quote":"5.39.0.2. (... - ...)"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-e3d8ec3d1a1e46e654697d0f","versionStart":"2026-11-03","quote":"39. | Stoomtoestellen en warmwatertoestellen (vastgeplaatste) (begrippen overeenkomstig het koninklijk besluit van 18 oktober 1991 betreffende de stoomtoestellen)"}],"actor":{"text":"Operator of a classified installation of rubric 39 (chapter 5.39, steam equipment). The article names no addressee; the operator is inferred from the nature of VLAREM II operating conditions.","evidenceIds":["e1","e3"]},"action":{"text":"Ensure that the equipment and its accessories are built to a code of good practice and withstand the mechanical, thermal or chemical influences they may undergo in use, and that this is confirmed by a certificate issued by an environmental expert recognised in the discipline of pressure equipment and installations (toestellen en installaties onder druk), by a competent person (bevoegd persoon) or by the manufacturer (constructeur); the certificate states unambiguously that the equipment can be used safely within the operating conditions laid down by the operator.","evidenceIds":["e2"]},"conditions":[{"text":"Chapter 5.39 applies to the installations of rubric 39 of the classification list (art. 5.39.0.1 § 1, version from 4 October 2014); the chapter is headed steam equipment (stoomtoestellen). § 2 of art. 5.39.0.1 is archived only as '...', so its content is unknown. Rubric 39 (annex 1, version from 3 November 2026) covers fixed steam and hot-water equipment, its terms following the royal decree of 18 October 1991 on steam equipment, in subrubrics 39.1 to 39.7, each with its own content or power thresholds.","evidenceIds":["e3","e4","e5","e7"]},{"text":"The requirement applies without prejudice to the royal decree of 18 October 1991 on steam equipment with regard to occupational safety.","evidenceIds":["e1"]}],"timing":[{"text":"The archived Codex lists art. 5.39.0.2 as one version without a recorded start or end date ('(... - ...)'), still listed in the copy with the versions in force on 13 December 2026. The start date is unknown.","evidenceIds":["e1","e6"]}],"limitations":["Source: archived Codex Vlaanderen consolidation of VLAREM II (Flemish government decree of 1 June 1995). The text of art. 5.39.0.2 is identical in the archived copy with the versions in force on 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13). The Belgian Official Gazette text was not archived and not compared, so wording and dates rest on the publisher.","Art. 5.39.0.1 § 2 (version from 4 October 2014) is archived only as '...'; a possible exclusion or limit of the chapter scope is unknown.","The thresholds of subrubrics 39.1 to 39.7 are not restated here and must be checked for the equipment concerned (annex 1 in the copy of 13 December 2026, p-e3d8ec3d1a1e46e654697d0f and p-3da4e42ba44ebed6afd165d0).","The royal decree of 18 October 1991 on steam equipment, to which art. 5.39.0.2 and rubric 39 refer, is not archived; its content and current status are unknown.","The article names no code of good practice and does not define 'competent person'; neither was read.","The other points of art. 5.39.0.2 are separate records: the siting requirement (lk-393727c5-5856-4a5a-8f89-1f8a4ef2bad0) and the use requirement (lk-d1755266-21f6-430e-b7cc-ba24f0f50168).","LR5 improvement 2026-12-25: split from lk-7016b71a-2f4a-42a2-af92-000000000077 by point; the rubric 39 scope, the occupational-safety reservation and the unread sources added.","The register link (water management and groundwater extraction) is inherited from the original research and does not describe this subject; no better register entry was chosen.","Research proposition only; empty arrays do not establish the absence of conditions. Whether an installation is classified, its permit conditions and later changes must be checked before use. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-7016b71a-2f4a-42a2-af92-000000000077","evidenceIds":["e1"],"note":"Atomic successor: art. 5.39.0.2, point 1° (construction and certificate)."}],"legalValidity":{"applicationFrom":{"status":"UNKNOWN","note":"The archived Codex gives art. 5.39.0.2 no start date ('(... - ...)')."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived copy with the versions in force on 13 December 2026; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-393727c5-5856-4a5a-8f89-1f8a4ef2bad0

- inputSha256: `02a17fb229ec3daa357cb3e4523a29bed60f9bcba198dc16ba81eeb4aa3122f3`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-93aa58bf82172f74882bb71d (context), flemish-vlarem-ii-1995/p-e0aef514b6026299a0c0026b (cited), flemish-vlarem-ii-1995/p-5af6cfb3d03e79ae17c7e034 (context), flemish-vlarem-ii-1995/p-6d8fa7bc6ab0389cdf071752 (context), flemish-vlarem-ii-1995/p-d25580ed3c8f07b72ee4ba64 (cited), flemish-vlarem-ii-1995/p-a6e1e05f5b24ba14551f84e4 (cited), flemish-vlarem-ii-1995/p-4caf786bf97270becf1ac12d (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-945987c178061e6f5023bffc (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-3f4dac1c096c19567b1e9141 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-1ee20e5ed501a245ef32253b (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-9a7b82c57e34332381c34067 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-e3d8ec3d1a1e46e654697d0f (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-3da4e42ba44ebed6afd165d0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-393727c5-5856-4a5a-8f89-1f8a4ef2bad0","kind":"obligation","title":"VLAREM II art. 5.39.0.2, 2° (classified steam installations, rubric 39): steam equipment is set up so that the danger to the neighbourhood is kept to a minimum","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e0aef514b6026299a0c0026b","quote":"Onverminderd de voorschriften van het Koninklijk Besluit van 18 oktober 1991 betreffende de stoomtoestellen met betrekking tot de arbeidsveiligheid dienen de stoomtoestellen te beantwoorden aan de volgende voorschriften:"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e0aef514b6026299a0c0026b","quote":"2° de stoomtoestellen dienen derwijze opgesteld dat het gevaar voor de buurt tot een minimum wordt beperkt;"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d25580ed3c8f07b72ee4ba64","versionStart":"2014-10-04","quote":"§ 1. De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in ru-briek 39 van de indelingslijst."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a6e1e05f5b24ba14551f84e4","versionStart":"2014-10-04","quote":"§ 2. ..."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-3f4dac1c096c19567b1e9141","quote":"HOOFDSTUK 5.39. STOOMTOESTELLEN"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-3f4dac1c096c19567b1e9141","quote":"5.39.0.2. (... - ...)"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-e3d8ec3d1a1e46e654697d0f","versionStart":"2026-11-03","quote":"39. | Stoomtoestellen en warmwatertoestellen (vastgeplaatste) (begrippen overeenkomstig het koninklijk besluit van 18 oktober 1991 betreffende de stoomtoestellen)"}],"actor":{"text":"Operator of a classified installation of rubric 39 (chapter 5.39, steam equipment). The article names no addressee; the operator is inferred from the nature of VLAREM II operating conditions.","evidenceIds":["e1","e3"]},"action":{"text":"Set up the steam equipment in such a way that the danger to the neighbourhood is kept to a minimum.","evidenceIds":["e2"]},"conditions":[{"text":"Chapter 5.39 applies to the installations of rubric 39 of the classification list (art. 5.39.0.1 § 1, version from 4 October 2014); the chapter is headed steam equipment (stoomtoestellen). § 2 of art. 5.39.0.1 is archived only as '...', so its content is unknown. Rubric 39 (annex 1, version from 3 November 2026) covers fixed steam and hot-water equipment, its terms following the royal decree of 18 October 1991 on steam equipment, in subrubrics 39.1 to 39.7, each with its own content or power thresholds.","evidenceIds":["e3","e4","e5","e7"]},{"text":"The requirement applies without prejudice to the royal decree of 18 October 1991 on steam equipment with regard to occupational safety.","evidenceIds":["e1"]}],"timing":[{"text":"The archived Codex lists art. 5.39.0.2 as one version without a recorded start or end date ('(... - ...)'), still listed in the copy with the versions in force on 13 December 2026. The start date is unknown.","evidenceIds":["e1","e6"]}],"limitations":["Source: archived Codex Vlaanderen consolidation of VLAREM II (Flemish government decree of 1 June 1995). The text of art. 5.39.0.2 is identical in the archived copy with the versions in force on 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13). The Belgian Official Gazette text was not archived and not compared, so wording and dates rest on the publisher.","Art. 5.39.0.1 § 2 (version from 4 October 2014) is archived only as '...'; a possible exclusion or limit of the chapter scope is unknown.","The thresholds of subrubrics 39.1 to 39.7 are not restated here and must be checked for the equipment concerned (annex 1 in the copy of 13 December 2026, p-e3d8ec3d1a1e46e654697d0f and p-3da4e42ba44ebed6afd165d0).","The royal decree of 18 October 1991 on steam equipment, to which art. 5.39.0.2 and rubric 39 refer, is not archived; its content and current status are unknown.","The article sets no distance or other measure for the siting.","The other points of art. 5.39.0.2 are separate records: the construction and certificate requirement (lk-19fe197a-73fa-4052-b2f2-6faf6cd24217) and the use requirement (lk-d1755266-21f6-430e-b7cc-ba24f0f50168).","LR5 improvement 2026-12-25: split from lk-7016b71a-2f4a-42a2-af92-000000000077 by point; the rubric 39 scope, the occupational-safety reservation and the unread sources added.","The register link (water management and groundwater extraction) is inherited from the original research and does not describe this subject; no better register entry was chosen.","Research proposition only; empty arrays do not establish the absence of conditions. Whether an installation is classified, its permit conditions and later changes must be checked before use. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-7016b71a-2f4a-42a2-af92-000000000077","evidenceIds":["e1"],"note":"Atomic successor: art. 5.39.0.2, point 2° (siting)."}],"legalValidity":{"applicationFrom":{"status":"UNKNOWN","note":"The archived Codex gives art. 5.39.0.2 no start date ('(... - ...)')."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived copy with the versions in force on 13 December 2026; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-7016b71a-2f4a-42a2-af92-000000000014

- inputSha256: `47461bac5e91251d72f1f129c70bed790b999e2e65dfb310c58d056753bc8580`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-01beb889e46389217186c73a (context), flemish-vlarem-ii-1995/p-dbb91123f49de3b3af9b78c6 (cited), flemish-vlarem-ii-1995/p-6b41eed069b5a47e27bb2daf (context), flemish-vlarem-ii-1995/p-337827fe9dae6d188f07784f (context), flemish-vlarem-ii-1995/p-01029e15d16140f16eb77eac (cited), flemish-vlarem-ii-1995/p-be04d3b20dba75e729fa86ff (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-66200e048a640e2254cbcc43 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-77c33c10ba9f06c961dc6a53 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-ee58551e5493dd62c3d3d24c (context), flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03/p-1ecd083a4a2928bc193ca3b2 (context), flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03/p-5a21df2a304171c44103cddb (cited), flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03/p-feb5ff32856e85da5a15671c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000014","kind":"obligation","title":"VLAREM II art. 5.3.2.2 (classified installations of rubric 3, chapter 5.3): industrial wastewater discharged into the public sewer is first pretreated at least as far as needed for the five listed purposes, without prejudice to the emission limit values of VLAREM II","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-dbb91123f49de3b3af9b78c6","quote":"Voor de lozingen van bedrijfsafval­wa­ters in openbare riolering dienen ze vóór de lozing in een opvang­sys­teem of in een afval­wa­ter­behan­delings­in­stal­latie voor stede­lijk afval­water tenmin­ste een zo­danige voorbe­hande­ling te hebben onder­gaan als nodig is om, on­verminderd de emissie­grens­waarden die door dit regle­ment zijn opgelegd:\n1° de gezondheid te beschermen van het personeel dat werkzaam is bij de opvangsystemen en de afval­water­behandelingsinstalla­ties;\n2° ervoor te zorgen dat het opvangsysteem, de afval­waterbehan­de­lingsinstalla­tie en de bijhorende appara­tuur niet worden beschadigd;\n3° ervoor te zorgen dat de werking van de afvalwa­ter­behande­lingsinstallatie en de zuivering van het slib niet worden gehinderd;\n4° ervoor te zorgen dat lozingen uit de afvalwater­zui­verings­installaties geen nadelige invloed op het milieu hebben of verhinderen dat de ontvangende wateren aan de door dit regle­ment voorgeschreven milieu­kwaliteits­doelstellin­gen voldoen;\n5° ervoor te zorgen dat slib op een uit milieu-oog­punt verant­woorde wijze veilig kan worden afge­voerd."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-01029e15d16140f16eb77eac","quote":"De bepalingen van dit hoofdstuk zijn van toepas­sing op de inrichtingen bedoeld in rubriek 3 van de inde­lings­lijst."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-77c33c10ba9f06c961dc6a53","quote":"5.3.2.2. (... - ...)"},{"id":"e4","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-5a21df2a304171c44103cddb","versionId":"1553162","versionStart":"2026-11-03","quote":"Lozen van afvalwater en koelwater, op een andere wijze dan de wijze, vermeld in rubriek 52 en 54"}],"actor":{"text":"Operator of a classified installation of rubric 3 (discharge of wastewater and cooling water) that discharges industrial wastewater (bedrijfsafvalwater) into the public sewer. The article names no addressee; the operator is inferred from the nature of VLAREM II operating conditions.","evidenceIds":["e1","e2","e4"]},"action":{"text":"Before the discharge into a collecting system or into a treatment plant for urban wastewater, give the industrial wastewater at least the pretreatment needed to: 1° protect the health of the staff working at the collecting systems and the treatment plants; 2° ensure that the collecting system, the treatment plant and the related equipment are not damaged; 3° ensure that the operation of the treatment plant and the treatment of the sludge are not hindered; 4° ensure that discharges from the treatment plants do not harm the environment and do not prevent the receiving waters from meeting the environmental quality objectives set by VLAREM II; 5° ensure that the sludge can be disposed of safely in an environmentally sound way.","evidenceIds":["e1"]},"conditions":[{"text":"Chapter 5.3 applies to the installations of rubric 3 of the classification list (art. 5.3.0.1). Rubric 3 covers the discharge of wastewater and cooling water other than in the ways referred to in rubrics 52 and 54 (annex 1, version from 3 November 2026).","evidenceIds":["e2","e4"]},{"text":"The duty concerns discharges of industrial wastewater into the public sewer.","evidenceIds":["e1"]},{"text":"The duty applies without prejudice to the emission limit values imposed by VLAREM II; meeting the pretreatment duty does not replace them.","evidenceIds":["e1"]}],"timing":[{"text":"The archived Codex lists art. 5.3.2.2 as one version without a recorded start or end date ('(... - ...)'), still listed in the copy with the versions in force on 13 December 2026. The start date is unknown.","evidenceIds":["e1","e3"]}],"limitations":["Source: archived Codex Vlaanderen consolidation of VLAREM II (Flemish government decree of 1 June 1995). The text of art. 5.3.2.2 is identical in the archived copy with the versions in force on 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13). The Belgian Official Gazette text was not archived and not compared, so wording and dates rest on the publisher.","Rubric 3 (annex 1, version from 3 November 2026) has its own subrubrics and thresholds and lists discharges that are not classified, such as domestic wastewater from dwellings; they are not restated here and must be checked for the installation concerned.","The emission limit values, the general discharge conditions for the public sewer (art. 5.3.1.1 refers to chapters 4.2 and 7.2) and permit conditions were not read for this record. The record does not establish that a discharge into the public sewer is permitted.","LR5 improvement 2026-12-25: actor and condition limited to chapter 5.3 (rubric 3), the five purposes and the emission-limit reservation stated in full, version note and title corrected.","Research proposition only; empty arrays do not establish the absence of conditions. Whether an installation is classified, its permit conditions and later changes must be checked before use. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"UNKNOWN","note":"The archived Codex gives art. 5.3.2.2 and art. 5.3.0.1 no start date ('(... - ...)')."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived copy with the versions in force on 13 December 2026; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-7016b71a-2f4a-42a2-af92-000000000015

- inputSha256: `248bd048cd6c7101ce6bb1b99ff95b92e3a0f6623656cc19f59c4bf56eaf5a6a`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-0b51862bac06df15f9cb9289 (context), flemish-vlarem-ii-1995/p-9706b9a81ae8469647d98d50 (cited), flemish-vlarem-ii-1995/p-9c51ab8e48cb5b0274cd3b25 (context), flemish-vlarem-ii-1995/p-149e0225adb13bd1ac71d973 (context), flemish-vlarem-ii-1995/p-e441ea997c66d07e30e989d8 (cited), flemish-vlarem-ii-1995/p-7bbafd93063866bf37a58586 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-fce077407baa88e74a356b08 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-0d72c7e08c0708f8aa9ff89c (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-b71f7b37dbcf6dd2d5f21a8f (context), flemish-vlarem-ii-1995/p-f0205d4e3a8188f227d0ee04 (context), flemish-vlarem-ii-1995/p-177ef3b38459a606f3451472 (cited), flemish-vlarem-ii-1995/p-d9bd884cb76ac9a5eb268ef8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000015","kind":"obligation","title":"VLAREM II art. 5.9.2.1 § 1 (classified animal installations, chapter 5.9): a stable is built of durable and sound materials to a code of good practice, or failing one to the rules of good workmanship, under the supervision of one of the listed qualified professionals, so that environmental nuisance is prevented or limited to the normal neighbourhood burden","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9706b9a81ae8469647d98d50","quote":"§ 1. Een stal dient gebouwd uit duurzame en degelijke materialen overeenkomstig een code van goede praktijk, of bij ontstentenis daarvan volgens de regels van goed vakmanschap, onder het toezicht van een architekt, een ingenieur-architect, een burgerlijk bouwkundig ingenieur, een industrieel ingenieur bouwkunde of een landbouwkundig ingenieur of een bio-ingenieur derwijze dat de hinder voor het leefmilieu wordt voorkomen of beperkt tot de normale burenlast."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e441ea997c66d07e30e989d8","versionStart":"2022-11-26","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in de sub-rubrieken 9.1, 9.2, 9.3, 9.4, 9.5, 9.6, 9.7, 9.8 en 9.9 van de indelingslijst alsmede op de opslagplaatsen van dierlijke mest bedoeld in subrubriek 28.2 van de indelingslijst die zijn gehecht aan voormelde inrichtingen."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-0d72c7e08c0708f8aa9ff89c","quote":"5.9.2.1. (... - ...)"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-177ef3b38459a606f3451472","versionStart":"2017-02-23","quote":"dienen de bestaande stallen en mestopslagplaatsen binnen een termijn van 1 jaar vanaf de datum van inwerkingtreding van dit besluit te voldoen aan de voorwaarden bepaald in artikel 5.9.2.1., § 3, 5.9.2.2. § 1, 2 en 4 en 5.9.2.3., § 1 en in de afdelingen 5.9.7. tot en met 5.9.9. van dit besluit."}],"actor":{"text":"Operator of a classified animal installation covered by chapter 5.9. The paragraph names no addressee; the operator is inferred from the nature of VLAREM II operating conditions. Builders and supervising professionals are not named as addressees.","evidenceIds":["e1","e2"]},"action":{"text":"Have a stable built of durable and sound materials in accordance with a code of good practice or, where there is none, the rules of good workmanship, under the supervision of an architect, an engineer-architect, a civil construction engineer (burgerlijk bouwkundig ingenieur), an industrial engineer in construction (industrieel ingenieur bouwkunde), an agricultural engineer (landbouwkundig ingenieur) or a bio-engineer, in such a way that nuisance to the environment is prevented or limited to the normal neighbourhood burden (normale burenlast).","evidenceIds":["e1"]},"conditions":[{"text":"Chapter 5.9 applies to installations of subrubrics 9.1 to 9.9 of the classification list and to stores of animal manure of subrubric 28.2 that are attached to them (art. 5.9.1.1, version from 26 November 2022).","evidenceIds":["e2"]}],"timing":[{"text":"The archived Codex lists art. 5.9.2.1 as one version without a recorded start or end date ('(... - ...)'), still listed in the copy with the versions in force on 13 December 2026. The start date is unknown.","evidenceIds":["e1","e3"]},{"text":"Art. 5.9.10.1 (version from 23 February 2017) gives existing stables and manure stores one year from the entry into force of the decree to meet art. 5.9.2.1 § 3 and other listed provisions; it does not list § 1. The archived text does not say how § 1 applies to stables built before it took effect.","evidenceIds":["e4"]}],"limitations":["Source: archived Codex Vlaanderen consolidation of VLAREM II (Flemish government decree of 1 June 1995). The text of art. 5.9.2.1 is identical in the archived copy with the versions in force on 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13). The Belgian Official Gazette text was not archived and not compared, so wording and dates rest on the publisher.","Art. 5.9.1.2 (version from 1 March 2009), in the scope section of chapter 5.9, is archived only as '...'; its content is unknown and may limit or extend the scope.","Not every stable is classified: rubric 9 sets its own animal numbers and rubric 28.2 excludes some storage of solid manure on farmland (annex 1 in the copy of 13 December 2026, p-0d454e3acd2dd706f556b876 and p-b5901fb5180ea7e05a06eb67). Rules for stables that are not classified were not checked.","The article names no code of good practice and does not say who must arrange the supervision; no code of good practice was read.","§§ 2 and 3 of the article (manure-tight solid floors; no overflows or diversion channels) are separate records: lk-7016b71a-2f4a-42a2-af92-000000000016 and lk-7016b71a-2f4a-42a2-af92-000000000017.","LR5 improvement 2026-12-25: actor and condition limited to chapter 5.9, the six supervising qualifications and the nuisance purpose stated, 'covered' stable removed, missing transition for existing stables noted, title and version note corrected.","The register link (water management and groundwater extraction) is inherited from the original research and does not describe this subject; no better register entry was chosen.","Research proposition only; empty arrays do not establish the absence of conditions. Whether an installation is classified, its permit conditions and later changes must be checked before use. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"UNKNOWN","note":"The archived Codex gives art. 5.9.2.1 no start date ('(... - ...)')."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived copy with the versions in force on 13 December 2026; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-7016b71a-2f4a-42a2-af92-000000000016

- inputSha256: `9d979f9ef77e8c1b6dd7c057607ee0c0d6e7123b591e9a4dfe2f44ad0da4ab6e`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-9706b9a81ae8469647d98d50 (context), flemish-vlarem-ii-1995/p-9c51ab8e48cb5b0274cd3b25 (cited), flemish-vlarem-ii-1995/p-d728504d920e414c530ce438 (context), flemish-vlarem-ii-1995/p-149e0225adb13bd1ac71d973 (context), flemish-vlarem-ii-1995/p-e441ea997c66d07e30e989d8 (cited), flemish-vlarem-ii-1995/p-7bbafd93063866bf37a58586 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-fce077407baa88e74a356b08 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-0d72c7e08c0708f8aa9ff89c (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-b71f7b37dbcf6dd2d5f21a8f (context), flemish-vlarem-ii-1995/p-f0205d4e3a8188f227d0ee04 (context), flemish-vlarem-ii-1995/p-177ef3b38459a606f3451472 (cited), flemish-vlarem-ii-1995/p-d9bd884cb76ac9a5eb268ef8 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-250105fbd372b82b61d3b7f1 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-2d8611463e548640f87050fb (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-2c8828b4eef2965779fa72f3 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-d5e59bf2a03207531bb665cd (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000016","kind":"obligation","title":"VLAREM II art. 5.9.2.1 § 2 (classified animal installations, chapter 5.9): the solid floors of a stable are of hardened material and manure-tight, with a manure-resistant sealing layer where needed, and slope so that manure, slurry or rinse water drains off easily","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9c51ab8e48cb5b0274cd3b25","quote":"§ 2. De volle vloeren van een stal zijn uitgevoerd in verhard materiaal. Ze moeten mestdicht zijn. Indien nodig dient de mestdichtheid verzekerd te worden door een mestbestendige afdichtingslaag. Deze vloeren hellen af teneinde een gemakkelijke afvoer van mest, mengmest of spoelwaters te verzekeren."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e441ea997c66d07e30e989d8","versionStart":"2022-11-26","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in de sub-rubrieken 9.1, 9.2, 9.3, 9.4, 9.5, 9.6, 9.7, 9.8 en 9.9 van de indelingslijst alsmede op de opslagplaatsen van dierlijke mest bedoeld in subrubriek 28.2 van de indelingslijst die zijn gehecht aan voormelde inrichtingen."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-0d72c7e08c0708f8aa9ff89c","quote":"5.9.2.1. (... - ...)"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-177ef3b38459a606f3451472","versionStart":"2017-02-23","quote":"dienen de bestaande stallen en mestopslagplaatsen binnen een termijn van 1 jaar vanaf de datum van inwerkingtreding van dit besluit te voldoen aan de voorwaarden bepaald in artikel 5.9.2.1., § 3, 5.9.2.2. § 1, 2 en 4 en 5.9.2.3., § 1 en in de afdelingen 5.9.7. tot en met 5.9.9. van dit besluit."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-2d8611463e548640f87050fb","versionStart":"2026-12-12","quote":"Definities dieren/opslag mest (hoofdstuk 5.9 en 5.28):"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-2c8828b4eef2965779fa72f3","versionStart":"2026-12-12","quote":"26° mestdicht: met een zodanig kleine doorlatendheid ten opzichte van dierlijke mest of andere meststoffen dat verontreiniging van bodem, grond- en oppervlaktewater is uitgesloten;"}],"actor":{"text":"Operator of a classified animal installation covered by chapter 5.9. The paragraph names no addressee; the operator is inferred from the nature of VLAREM II operating conditions. Builders and supervising professionals are not named as addressees.","evidenceIds":["e1","e2"]},"action":{"text":"Make the solid floors (volle vloeren) of a stable of hardened material and manure-tight; where needed, ensure the manure-tightness by a manure-resistant sealing layer; make these floors slope so that manure, slurry (mengmest) or rinse water drains off easily.","evidenceIds":["e1"]},"conditions":[{"text":"Chapter 5.9 applies to installations of subrubrics 9.1 to 9.9 of the classification list and to stores of animal manure of subrubric 28.2 that are attached to them (art. 5.9.1.1, version from 26 November 2022).","evidenceIds":["e2"]},{"text":"Manure-tight (mestdicht) is defined for chapters 5.9 and 5.28 as having so low a permeability to animal manure or other fertilisers that pollution of soil, groundwater and surface water is excluded (art. 1.1.2, definitions for animals and manure storage, 26°).","evidenceIds":["e5","e6"]}],"timing":[{"text":"The archived Codex lists art. 5.9.2.1 as one version without a recorded start or end date ('(... - ...)'), still listed in the copy with the versions in force on 13 December 2026. The start date is unknown.","evidenceIds":["e1","e3"]},{"text":"Art. 5.9.10.1 (version from 23 February 2017) gives existing stables and manure stores one year from the entry into force of the decree to meet art. 5.9.2.1 § 3 and other listed provisions; it does not list § 2. The archived text does not say how § 2 applies to stables built before it took effect.","evidenceIds":["e4"]}],"limitations":["Source: archived Codex Vlaanderen consolidation of VLAREM II (Flemish government decree of 1 June 1995). The text of art. 5.9.2.1 is identical in the archived copy with the versions in force on 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13). The Belgian Official Gazette text was not archived and not compared, so wording and dates rest on the publisher.","Art. 5.9.1.2 (version from 1 March 2009), in the scope section of chapter 5.9, is archived only as '...'; its content is unknown and may limit or extend the scope.","Not every stable is classified: rubric 9 sets its own animal numbers and rubric 28.2 excludes some storage of solid manure on farmland (annex 1 in the copy of 13 December 2026, p-0d454e3acd2dd706f556b876 and p-b5901fb5180ea7e05a06eb67). Rules for stables that are not classified were not checked.","The paragraph covers solid floors only; other floor types (such as slatted floors) are not addressed by it.","§§ 1 and 3 of the article (building materials and supervision; no overflows or diversion channels) are separate records: lk-7016b71a-2f4a-42a2-af92-000000000015 and lk-7016b71a-2f4a-42a2-af92-000000000017.","LR5 improvement 2026-12-25: actor and condition limited to chapter 5.9, the definition of manure-tight, the conditional sealing layer and the drained liquids stated, missing transition for existing stables noted, title and version note corrected.","The register link (water management and groundwater extraction) is inherited from the original research and does not describe this subject; no better register entry was chosen.","Research proposition only; empty arrays do not establish the absence of conditions. Whether an installation is classified, its permit conditions and later changes must be checked before use. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"UNKNOWN","note":"The archived Codex gives art. 5.9.2.1 no start date ('(... - ...)')."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived copy with the versions in force on 13 December 2026; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-7016b71a-2f4a-42a2-af92-000000000075

- inputSha256: `77e029cdd716dfb008c6328492f0fe60b99826112876dbe9410db3fc5dc22f35`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-2fb1eacb6bff603c5985f7e0 (context), flemish-vlarem-ii-1995/p-0ab495ceaf5ab55574f0a13b (cited), flemish-vlarem-ii-1995/p-bc6dae8361fd61befba03b54 (cited), flemish-vlarem-ii-1995/p-489432249a5562b9000b9e07 (context), flemish-vlarem-ii-1995/p-e9fa84675be197fc5334ccb5 (cited), flemish-vlarem-ii-1995/p-f6942fb1a66f21d939c13b5e (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-60c08c22d6f7ea1d47f31e3d (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-9cc7bd580decffd86f33ddef (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-7c8c3e4088f66bbb9c889cb8 (context), flemish-vlarem-ii-annex-1-rubrics-21-29-2026-11-03/p-85ed4066c947e53e8adb5d7c (context), flemish-vlarem-ii-annex-1-rubrics-21-29-2026-11-03/p-88669e4c6c96039907cee8b6 (cited), flemish-vlarem-ii-annex-1-rubrics-21-29-2026-11-03/p-b963a884e940e8a68df37c88 (cited), flemish-vlarem-ii-annex-1-rubrics-21-29-2026-11-03/p-e124f6fbafc4cc1bfc6c1c48 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-b795208b3df5d4c73e2e99c4 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-213af1c792fb42dbff335d6d (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-4ca6e91538f6df65f8d0892a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000075","kind":"prohibition","title":"VLAREM II art. 5.28.1.2 § 1 (mineral fertiliser installations of subrubric 28.1): an installation may not be operated if it lies wholly or partly in a water catchment area, protection zone I, II or III or residential area, or if its business buildings or stores lie less than 100 m from a residential area; existing installations and, outside water catchment areas and protection zones I and II, fertiliser stores of subrubric 28.1.f are excepted (§ 2)","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0ab495ceaf5ab55574f0a13b","quote":"§ 1. Het is verboden een inrichting als bedoeld in artikel 5.28.1.1. te exploiteren:\n1° die geheel of gedeeltelijk gelegen is in een waterwingebied en/of een beschermingszone I, II of III of in een woongebied;\n2° waarvan de bedrijfsgebouwen en/of opslagruimten gelegen zijn op minder dan 100 m afstand van een woongebied."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e9fa84675be197fc5334ccb5","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in subrubriek 28.1 van de indelingslijst."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-bc6dae8361fd61befba03b54","quote":"§ 2. De verbodsbepalingen van § 1 gelden niet voor de bestaande inrichtingen of gedeelten ervan, zoals bedoeld in artikel 1.1.2."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-bc6dae8361fd61befba03b54","quote":"Behalve voor wat betreft de waterwingebieden en de beschermingszones type I en II, gelden de verbodsbepalingen van § 1 evenmin voor opslagplaatsen van minerale meststoffen, bedoeld in subrubriek 28.1.f van de indelingslijst."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-9cc7bd580decffd86f33ddef","versionStart":"2026-12-12","quote":"- \"bestaande ingedeelde inrichting\": tenzij anders in de bepalingen (met inbegrip van de andere definities) van dit besluit vermeld, de ingedeelde inrichtingen of onderdelen van ingedeelde inrichtingen:\n- waarvoor de exploitatie op 1 januari 1993 was vergund, of waarvoor vóór 1 september 1991 een vergunningsaanvraag is ingedien;"},{"id":"e6","sourceId":"flemish-vlarem-ii-annex-1-rubrics-21-29-2026-11-03","passageId":"p-88669e4c6c96039907cee8b6","versionId":"1553168","versionStart":"2026-11-03","quote":"28.1. | kunstmest"},{"id":"e7","sourceId":"flemish-vlarem-ii-annex-1-rubrics-21-29-2026-11-03","passageId":"p-b963a884e940e8a68df37c88","versionId":"1553168","versionStart":"2026-11-03","quote":"28.1. | f) | andere opslagplaatsen van kunstmest dan de opslagplaatsen, vermeld in rubriek 17 en 48, met een opslagcapaciteit van:"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-213af1c792fb42dbff335d6d","quote":"5.28.1.2. (... - ...)"}],"actor":{"text":"Operator of an installation of subrubric 28.1 of the classification list (kunstmest, mineral fertilisers), as referred to in art. 5.28.1.1.","evidenceIds":["e1","e2","e6"]},"action":{"text":"Do not operate such an installation 1° if it lies wholly or partly in a water catchment area (waterwingebied) and/or a protection zone I, II or III, or in a residential area (woongebied); or 2° if its business buildings and/or storage spaces lie less than 100 m from a residential area.","evidenceIds":["e1"]},"conditions":[{"text":"Chapter 5.28 applies to the installations of subrubric 28.1 of the classification list (art. 5.28.1.1); in annex 1 (version from 3 November 2026) subrubric 28.1 is kunstmest, with production, treatment and packaging in points a) to e) and other stores of kunstmest in point f).","evidenceIds":["e2","e6","e7"]}],"exceptions":[{"text":"The prohibitions of § 1 do not apply to existing installations or parts of them as referred to in art. 1.1.2. Art. 1.1.2 defines an existing classified installation (bestaande ingedeelde inrichting), unless the decree provides otherwise, in the first place as one whose operation was permitted on 1 January 1993 or for which a permit application was filed before 1 September 1991; further cases are listed there.","evidenceIds":["e3","e5"]},{"text":"Except as regards water catchment areas and protection zones type I and II, the prohibitions of § 1 do not apply to stores of mineral fertilisers of subrubric 28.1.f either. Such stores remain barred from water catchment areas and protection zones I and II, but not from protection zone III, residential areas or the 100 m distance.","evidenceIds":["e4","e7"]}],"timing":[{"text":"The archived Codex lists art. 5.28.1.2 as one version without a recorded start or end date ('(... - ...)'), still listed in the copy with the versions in force on 13 December 2026. The start date is unknown.","evidenceIds":["e1","e8"]}],"quantities":[{"text":"Distance: business buildings or storage spaces less than 100 m from a residential area are caught; the text says 'less than' (minder dan) 100 m.","evidenceIds":["e1"]}],"limitations":["Source: archived Codex Vlaanderen consolidation of VLAREM II (Flemish government decree of 1 June 1995). The text of art. 5.28.1.2 is identical in the archived copy with the versions in force on 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13). The Belgian Official Gazette text was not archived and not compared, so wording and dates rest on the publisher.","Where the water catchment areas, protection zones and residential areas lie is set by other rules and plans, which were not read. The definition of existing classified installation in art. 1.1.2 is quoted from the archived copy of 13 December 2026, where art. 1.1.2 carries a version from 12 December 2026; only its first case is quoted.","LR5 improvement 2026-12-25: article number corrected to art. 5.28.1.2 § 1, subrubric 28.1 scope added, both prohibitions and the 100 m distance stated, the two § 2 exceptions added with the art. 1.1.2 definition.","Research proposition only; empty arrays do not establish the absence of conditions. Whether an installation is classified, its permit conditions and later changes must be checked before use. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"UNKNOWN","note":"The archived Codex gives art. 5.28.1.2 and art. 5.28.1.1 no start date ('(... - ...)')."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived copy with the versions in force on 13 December 2026; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-7016b71a-2f4a-42a2-af92-000000000076

- inputSha256: `22762e0e2b0a80ddba9bf68a9e1b5a18a32091cee6d35eaa373bc8cc556fec96`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-92279ebd0cde43d48ec0d600 (context), flemish-vlarem-ii-1995/p-7129ccafae14db76a2b47a44 (cited), flemish-vlarem-ii-1995/p-f4c6e7add427974e0a8752f5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000076","kind":"obligation","title":"VLAREM archived Rubber storage wall and ceiling fire safety","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-7129ccafae14db76a2b47a44","quote":"§ 1. In de lokalen waarin rubber of rub­beren voor­werpen worden opge­slagen is het ver­boden wand- en plafondbedekking uit te voeren in licht brandba­re materialen, of materialen die bij brand giftige gassen afgeven.\nHet gebruik van poreuze materialen is slechts toege­laten wanneer deze zelfdovend zijn (NBN S21 - 203 categorie AO). Een attest, afgeleverd door een des­kundige, de leverancier of de installateur, dient door de exploitant ter inzage gehouden van de toezicht­houden­de ambtenaar."}],"actor":{"text":"Rubber storage operator","evidenceIds":["e1"]},"action":{"text":"Use compliant wall and ceiling materials, meet stated self-extinguishing criteria for porous material, and keep the certificate accessible.","evidenceIds":["e1"]},"limitations":["Archived VLAREM II plain-text provision only; source includes historical versions with missing effective dates. Verify current consolidated provision, applicable classification, exemptions, permit conditions and authentic publication before use.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule."],"lifecycle":{"state":"SPLIT","reason":"Split by sentence: art. 5.36.0.2 § 1 holds a ban on easily flammable or toxic-gas-releasing wall and ceiling coverings, a self-extinguishing condition for porous materials and a certificate-keeping duty; each successor states one of them with the chapter 5.36 scope. The original text and history are kept unchanged.","successorIds":["lk-9015a31a-d351-4358-b66c-825f6ded6318","lk-7953be96-c2a1-4493-9fe3-1bf7d62ad7b9","lk-cfe8dc50-db35-4c86-9f4f-1ce421eb1975"]}}
```

## lk-7016b71a-2f4a-42a2-af92-000000000077

- inputSha256: `ae6f9827d1aa397d845486ba096d875406fea4ba8e9be5c8ecbb87db5df79138`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-93aa58bf82172f74882bb71d (context), flemish-vlarem-ii-1995/p-e0aef514b6026299a0c0026b (cited), flemish-vlarem-ii-1995/p-5af6cfb3d03e79ae17c7e034 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000077","kind":"obligation","title":"VLAREM archived Steam equipment construction and certification","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e0aef514b6026299a0c0026b","quote":"Onverminderd de voorschriften van het Koninklijk Besluit van 18 oktober 1991 betreffende de stoomtoestellen met betrekking tot de arbeidsveiligheid dienen de stoomtoestellen te beantwoorden aan de volgende voorschriften:\n1° de toestellen en hun toebehoren zijn gebouwd volgens een code van goede praktijk, en weerstaan aan de mechani-sche, thermische of chemische invloeden die zij bij het gebruik kunnen ondergaan; dit wordt bevestigd door een attest afgeleverd door een milieudeskundige erkend in de discipline toestellen en installaties onder druk, een bevoegd persoon of door de constructeur; in deze attesten wordt ondubbelzinnig verklaard dat de toestellen veilig kunnen gebruikt worden binnen de door de exploitant vooropgestelde bedrijfsomstandigheden;\n2° de stoomtoestellen dienen derwijze opgesteld dat het gevaar voor de buurt tot een minimum wordt beperkt;\n3° het gebruik van de toestellen en hun toebehoren gebeurt op een wijze dat geen gevaar of overdreven hinder door uitwasemingen, stof, reuk, geluid of trillingen ontstaat."}],"actor":{"text":"Steam equipment operator","evidenceIds":["e1"]},"action":{"text":"Meet the stated engineering and resistance criteria, obtain appropriate certification, and minimise surrounding hazards and nuisance.","evidenceIds":["e1"]},"limitations":["Archived VLAREM II plain-text provision only; source includes historical versions with missing effective dates. Verify current consolidated provision, applicable classification, exemptions, permit conditions and authentic publication before use.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule."],"lifecycle":{"state":"SPLIT","reason":"Split by point: art. 5.39.0.2 1°, 2° and 3° set separate requirements on construction with a certificate, on siting and on use; each successor states one of them with the chapter 5.39 scope. The original text and history are kept unchanged.","successorIds":["lk-19fe197a-73fa-4052-b2f2-6faf6cd24217","lk-393727c5-5856-4a5a-8f89-1f8a4ef2bad0","lk-d1755266-21f6-430e-b7cc-ba24f0f50168"]}}
```

## lk-7953be96-c2a1-4493-9fe3-1bf7d62ad7b9

- inputSha256: `e816a66e4791171c58249924673a6fa60ff01de7f18653462afbc538c43b430f`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-92279ebd0cde43d48ec0d600 (context), flemish-vlarem-ii-1995/p-7129ccafae14db76a2b47a44 (cited), flemish-vlarem-ii-1995/p-f4c6e7add427974e0a8752f5 (context), flemish-vlarem-ii-1995/p-440a23799222a08235b5ab85 (context), flemish-vlarem-ii-1995/p-03bb45cd283eda9c97502b53 (cited), flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03/p-a969a7b615e4aa654c03e17e (context), flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03/p-1d36e56dc9d1e611c8d8e99e (cited), flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03/p-8c8f4a37d3cee0bcfccd9a14 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-39b336b16847afda14b7141e (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-945987c178061e6f5023bffc (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-3f4dac1c096c19567b1e9141 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7953be96-c2a1-4493-9fe3-1bf7d62ad7b9","kind":"prohibition","title":"VLAREM II art. 5.36.0.2 § 1, second sentence (classified rubber installations, rubric 36): in rooms where rubber or rubber articles are stored, porous materials may be used only if they are self-extinguishing (NBN S21-203)","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-7129ccafae14db76a2b47a44","quote":"Het gebruik van poreuze materialen is slechts toege­laten wanneer deze zelfdovend zijn (NBN S21 - 203 categorie AO)."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-03bb45cd283eda9c97502b53","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in rubriek 36 van de indelingslijst."},{"id":"e3","sourceId":"flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03","passageId":"p-1d36e56dc9d1e611c8d8e99e","versionId":"1553169","versionStart":"2026-11-03","quote":"Rubber (rubber en andere elastomeren)"},{"id":"e4","sourceId":"flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03","passageId":"p-1d36e56dc9d1e611c8d8e99e","versionId":"1553169","versionStart":"2026-11-03","quote":"opslagplaatsen voor rubber en voor rubberen voorwerpen, met uitzondering van de opslagplaatsen, vermeld in rubriek 48, met een capaciteit van:"},{"id":"e5","sourceId":"flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03","passageId":"p-8c8f4a37d3cee0bcfccd9a14","versionId":"1553169","versionStart":"2026-11-03","quote":"36.4. | 1° meer dan 10 ton in een lokaal"},{"id":"e6","sourceId":"flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03","passageId":"p-8c8f4a37d3cee0bcfccd9a14","versionId":"1553169","versionStart":"2026-11-03","quote":"36.4. | 2° meer dan 100 ton in openlucht"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-945987c178061e6f5023bffc","quote":"5.36.0.2. (... - ...)"}],"actor":{"text":"Operator of a classified rubber installation (rubric 36) with rooms in which rubber or rubber articles are stored. The sentence names no addressee; the operator is inferred from the third sentence of the paragraph, which names the 'exploitant', and from the nature of VLAREM II operating conditions.","evidenceIds":["e1","e2"]},"action":{"text":"Do not use porous materials in rooms where rubber or rubber articles are stored unless they are self-extinguishing according to standard NBN S21-203 (the category is printed as 'AO' in the archived text).","evidenceIds":["e1"]},"conditions":[{"text":"Chapter 5.36 applies to the installations of rubric 36 of the classification list, rubber and other elastomers (art. 5.36.0.1). The rule concerns rooms in which rubber or rubber articles are stored; such storage is classified on its own as subrubric 36.4 above 10 tonnes in a room or 100 tonnes in the open air, except stores of rubric 48 (annex 1, version from 3 November 2026).","evidenceIds":["e1","e2","e3","e4","e5","e6"]}],"timing":[{"text":"The archived Codex lists art. 5.36.0.2 as one version without a recorded start or end date ('(... - ...)'), still listed in the copy with the versions in force on 13 December 2026. The start date is unknown.","evidenceIds":["e1","e7"]}],"limitations":["Source: archived Codex Vlaanderen consolidation of VLAREM II (Flemish government decree of 1 June 1995). The text of art. 5.36.0.2 is identical in the archived copy with the versions in force on 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13). The Belgian Official Gazette text was not archived and not compared, so wording and dates rest on the publisher.","The sentence follows the ban on wall and ceiling coverings in the same paragraph and does not itself say whether it is limited to coverings.","Standard NBN S21-203 is not archived; its categories were not read.","The other parts of art. 5.36.0.2 § 1 are separate records: the covering ban (lk-9015a31a-d351-4358-b66c-825f6ded6318) and the certificate (lk-cfe8dc50-db35-4c86-9f4f-1ce421eb1975). § 2 (electrical installations) is held in lk-5e15ae5c-27fd-4b32-bf04-beae1d834248 and lk-8e8f155e-d451-4942-ad8e-1d1913385c4b.","LR5 improvement 2026-12-25: split from lk-7016b71a-2f4a-42a2-af92-000000000076 by sentence; the rubric 36 scope and the subrubric 36.4 storage thresholds added.","The register link (water management and groundwater extraction) is inherited from the original research and does not describe this subject; no better register entry was chosen.","Research proposition only; empty arrays do not establish the absence of conditions. Whether an installation is classified, its permit conditions and later changes must be checked before use. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-7016b71a-2f4a-42a2-af92-000000000076","evidenceIds":["e1"],"note":"Atomic successor: art. 5.36.0.2 § 1, self-extinguishing condition for porous materials (second sentence)."}],"legalValidity":{"applicationFrom":{"status":"UNKNOWN","note":"The archived Codex gives art. 5.36.0.2 no start date ('(... - ...)')."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived copy with the versions in force on 13 December 2026; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-9015a31a-d351-4358-b66c-825f6ded6318

- inputSha256: `2291f1c04b6ffca0f1c62ac47939fe8129c6a7363638ce7a5cc40b2092a2ec25`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-92279ebd0cde43d48ec0d600 (context), flemish-vlarem-ii-1995/p-7129ccafae14db76a2b47a44 (cited), flemish-vlarem-ii-1995/p-f4c6e7add427974e0a8752f5 (context), flemish-vlarem-ii-1995/p-440a23799222a08235b5ab85 (context), flemish-vlarem-ii-1995/p-03bb45cd283eda9c97502b53 (cited), flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03/p-a969a7b615e4aa654c03e17e (context), flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03/p-1d36e56dc9d1e611c8d8e99e (cited), flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03/p-8c8f4a37d3cee0bcfccd9a14 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-39b336b16847afda14b7141e (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-945987c178061e6f5023bffc (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-3f4dac1c096c19567b1e9141 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9015a31a-d351-4358-b66c-825f6ded6318","kind":"prohibition","title":"VLAREM II art. 5.36.0.2 § 1, first sentence (classified rubber installations, rubric 36): in rooms where rubber or rubber articles are stored, wall and ceiling coverings of easily flammable materials or of materials that give off toxic gases in a fire are prohibited","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-7129ccafae14db76a2b47a44","quote":"§ 1. In de lokalen waarin rubber of rub­beren voor­werpen worden opge­slagen is het ver­boden wand- en plafondbedekking uit te voeren in licht brandba­re materialen, of materialen die bij brand giftige gassen afgeven."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-03bb45cd283eda9c97502b53","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in rubriek 36 van de indelingslijst."},{"id":"e3","sourceId":"flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03","passageId":"p-1d36e56dc9d1e611c8d8e99e","versionId":"1553169","versionStart":"2026-11-03","quote":"Rubber (rubber en andere elastomeren)"},{"id":"e4","sourceId":"flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03","passageId":"p-1d36e56dc9d1e611c8d8e99e","versionId":"1553169","versionStart":"2026-11-03","quote":"opslagplaatsen voor rubber en voor rubberen voorwerpen, met uitzondering van de opslagplaatsen, vermeld in rubriek 48, met een capaciteit van:"},{"id":"e5","sourceId":"flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03","passageId":"p-8c8f4a37d3cee0bcfccd9a14","versionId":"1553169","versionStart":"2026-11-03","quote":"36.4. | 1° meer dan 10 ton in een lokaal"},{"id":"e6","sourceId":"flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03","passageId":"p-8c8f4a37d3cee0bcfccd9a14","versionId":"1553169","versionStart":"2026-11-03","quote":"36.4. | 2° meer dan 100 ton in openlucht"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-945987c178061e6f5023bffc","quote":"5.36.0.2. (... - ...)"}],"actor":{"text":"Operator of a classified rubber installation (rubric 36) with rooms in which rubber or rubber articles are stored. The sentence names no addressee; the operator is inferred from the third sentence of the paragraph, which names the 'exploitant', and from the nature of VLAREM II operating conditions.","evidenceIds":["e1","e2"]},"action":{"text":"Do not make wall or ceiling coverings in rooms where rubber or rubber articles are stored of easily flammable materials or of materials that give off toxic gases in a fire.","evidenceIds":["e1"]},"conditions":[{"text":"Chapter 5.36 applies to the installations of rubric 36 of the classification list, rubber and other elastomers (art. 5.36.0.1). The rule concerns rooms in which rubber or rubber articles are stored; such storage is classified on its own as subrubric 36.4 above 10 tonnes in a room or 100 tonnes in the open air, except stores of rubric 48 (annex 1, version from 3 November 2026).","evidenceIds":["e1","e2","e3","e4","e5","e6"]}],"timing":[{"text":"The archived Codex lists art. 5.36.0.2 as one version without a recorded start or end date ('(... - ...)'), still listed in the copy with the versions in force on 13 December 2026. The start date is unknown.","evidenceIds":["e1","e7"]}],"limitations":["Source: archived Codex Vlaanderen consolidation of VLAREM II (Flemish government decree of 1 June 1995). The text of art. 5.36.0.2 is identical in the archived copy with the versions in force on 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13). The Belgian Official Gazette text was not archived and not compared, so wording and dates rest on the publisher.","The other parts of art. 5.36.0.2 § 1 are separate records: the self-extinguishing condition for porous materials (lk-7953be96-c2a1-4493-9fe3-1bf7d62ad7b9) and the certificate (lk-cfe8dc50-db35-4c86-9f4f-1ce421eb1975). § 2 (electrical installations) is held in lk-5e15ae5c-27fd-4b32-bf04-beae1d834248 and lk-8e8f155e-d451-4942-ad8e-1d1913385c4b.","LR5 improvement 2026-12-25: split from lk-7016b71a-2f4a-42a2-af92-000000000076 by sentence; the rubric 36 scope and the subrubric 36.4 storage thresholds added.","The register link (water management and groundwater extraction) is inherited from the original research and does not describe this subject; no better register entry was chosen.","Research proposition only; empty arrays do not establish the absence of conditions. Whether an installation is classified, its permit conditions and later changes must be checked before use. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-7016b71a-2f4a-42a2-af92-000000000076","evidenceIds":["e1"],"note":"Atomic successor: art. 5.36.0.2 § 1, covering ban (first sentence)."}],"legalValidity":{"applicationFrom":{"status":"UNKNOWN","note":"The archived Codex gives art. 5.36.0.2 no start date ('(... - ...)')."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived copy with the versions in force on 13 December 2026; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-cfe8dc50-db35-4c86-9f4f-1ce421eb1975

- inputSha256: `88ba3102018112496757f6affb91b80a5e95003c0894e468c938e8eaa229c51a`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-92279ebd0cde43d48ec0d600 (context), flemish-vlarem-ii-1995/p-7129ccafae14db76a2b47a44 (cited), flemish-vlarem-ii-1995/p-f4c6e7add427974e0a8752f5 (context), flemish-vlarem-ii-1995/p-440a23799222a08235b5ab85 (context), flemish-vlarem-ii-1995/p-03bb45cd283eda9c97502b53 (cited), flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03/p-a969a7b615e4aa654c03e17e (context), flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03/p-1d36e56dc9d1e611c8d8e99e (cited), flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03/p-8c8f4a37d3cee0bcfccd9a14 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-39b336b16847afda14b7141e (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-945987c178061e6f5023bffc (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-3f4dac1c096c19567b1e9141 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-cfe8dc50-db35-4c86-9f4f-1ce421eb1975","kind":"obligation","title":"VLAREM II art. 5.36.0.2 § 1, third sentence (classified rubber installations, rubric 36): the operator keeps a certificate issued by an expert, the supplier or the installer available for inspection by the supervising official","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-7129ccafae14db76a2b47a44","quote":"Een attest, afgeleverd door een des­kundige, de leverancier of de installateur, dient door de exploitant ter inzage gehouden van de toezicht­houden­de ambtenaar."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-03bb45cd283eda9c97502b53","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in rubriek 36 van de indelingslijst."},{"id":"e3","sourceId":"flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03","passageId":"p-1d36e56dc9d1e611c8d8e99e","versionId":"1553169","versionStart":"2026-11-03","quote":"Rubber (rubber en andere elastomeren)"},{"id":"e4","sourceId":"flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03","passageId":"p-1d36e56dc9d1e611c8d8e99e","versionId":"1553169","versionStart":"2026-11-03","quote":"opslagplaatsen voor rubber en voor rubberen voorwerpen, met uitzondering van de opslagplaatsen, vermeld in rubriek 48, met een capaciteit van:"},{"id":"e5","sourceId":"flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03","passageId":"p-8c8f4a37d3cee0bcfccd9a14","versionId":"1553169","versionStart":"2026-11-03","quote":"36.4. | 1° meer dan 10 ton in een lokaal"},{"id":"e6","sourceId":"flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03","passageId":"p-8c8f4a37d3cee0bcfccd9a14","versionId":"1553169","versionStart":"2026-11-03","quote":"36.4. | 2° meer dan 100 ton in openlucht"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-945987c178061e6f5023bffc","quote":"5.36.0.2. (... - ...)"}],"actor":{"text":"Operator (exploitant) of a classified rubber installation (rubric 36) with rooms in which rubber or rubber articles are stored.","evidenceIds":["e1","e2"]},"action":{"text":"Keep a certificate, issued by an expert, the supplier or the installer, available for inspection by the supervising official.","evidenceIds":["e1"]},"conditions":[{"text":"Chapter 5.36 applies to the installations of rubric 36 of the classification list, rubber and other elastomers (art. 5.36.0.1). The rule concerns rooms in which rubber or rubber articles are stored; such storage is classified on its own as subrubric 36.4 above 10 tonnes in a room or 100 tonnes in the open air, except stores of rubric 48 (annex 1, version from 3 November 2026).","evidenceIds":["e1","e2","e3","e4","e5","e6"]}],"timing":[{"text":"The archived Codex lists art. 5.36.0.2 as one version without a recorded start or end date ('(... - ...)'), still listed in the copy with the versions in force on 13 December 2026. The start date is unknown.","evidenceIds":["e1","e7"]}],"limitations":["Source: archived Codex Vlaanderen consolidation of VLAREM II (Flemish government decree of 1 June 1995). The text of art. 5.36.0.2 is identical in the archived copy with the versions in force on 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13). The Belgian Official Gazette text was not archived and not compared, so wording and dates rest on the publisher.","The sentence does not say what the certificate must attest. It follows the sentence on porous materials in the paragraph on wall and ceiling coverings, so it appears to concern those materials; that is a reading of the context, not a stated rule.","The other parts of art. 5.36.0.2 § 1 are separate records: the covering ban (lk-9015a31a-d351-4358-b66c-825f6ded6318) and the self-extinguishing condition for porous materials (lk-7953be96-c2a1-4493-9fe3-1bf7d62ad7b9). § 2 (electrical installations) is held in lk-5e15ae5c-27fd-4b32-bf04-beae1d834248 and lk-8e8f155e-d451-4942-ad8e-1d1913385c4b.","LR5 improvement 2026-12-25: split from lk-7016b71a-2f4a-42a2-af92-000000000076 by sentence; the rubric 36 scope and the subrubric 36.4 storage thresholds added.","The register link (water management and groundwater extraction) is inherited from the original research and does not describe this subject; no better register entry was chosen.","Research proposition only; empty arrays do not establish the absence of conditions. Whether an installation is classified, its permit conditions and later changes must be checked before use. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-7016b71a-2f4a-42a2-af92-000000000076","evidenceIds":["e1"],"note":"Atomic successor: art. 5.36.0.2 § 1, certificate-keeping duty (third sentence)."}],"legalValidity":{"applicationFrom":{"status":"UNKNOWN","note":"The archived Codex gives art. 5.36.0.2 no start date ('(... - ...)')."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived copy with the versions in force on 13 December 2026; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-d1755266-21f6-430e-b7cc-ba24f0f50168

- inputSha256: `7ced3fad0c0fdb68dd81c62b7ea65b9bc105893ca3924eccd97675e33c84d184`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-93aa58bf82172f74882bb71d (context), flemish-vlarem-ii-1995/p-e0aef514b6026299a0c0026b (cited), flemish-vlarem-ii-1995/p-5af6cfb3d03e79ae17c7e034 (context), flemish-vlarem-ii-1995/p-6d8fa7bc6ab0389cdf071752 (context), flemish-vlarem-ii-1995/p-d25580ed3c8f07b72ee4ba64 (cited), flemish-vlarem-ii-1995/p-a6e1e05f5b24ba14551f84e4 (cited), flemish-vlarem-ii-1995/p-4caf786bf97270becf1ac12d (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-945987c178061e6f5023bffc (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-3f4dac1c096c19567b1e9141 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-1ee20e5ed501a245ef32253b (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-9a7b82c57e34332381c34067 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-e3d8ec3d1a1e46e654697d0f (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-3da4e42ba44ebed6afd165d0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d1755266-21f6-430e-b7cc-ba24f0f50168","kind":"obligation","title":"VLAREM II art. 5.39.0.2, 3° (classified steam installations, rubric 39): steam equipment and its accessories are used so that no danger or excessive nuisance from fumes, dust, odour, noise or vibrations arises","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e0aef514b6026299a0c0026b","quote":"Onverminderd de voorschriften van het Koninklijk Besluit van 18 oktober 1991 betreffende de stoomtoestellen met betrekking tot de arbeidsveiligheid dienen de stoomtoestellen te beantwoorden aan de volgende voorschriften:"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e0aef514b6026299a0c0026b","quote":"3° het gebruik van de toestellen en hun toebehoren gebeurt op een wijze dat geen gevaar of overdreven hinder door uitwasemingen, stof, reuk, geluid of trillingen ontstaat."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d25580ed3c8f07b72ee4ba64","versionStart":"2014-10-04","quote":"§ 1. De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in ru-briek 39 van de indelingslijst."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a6e1e05f5b24ba14551f84e4","versionStart":"2014-10-04","quote":"§ 2. ..."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-3f4dac1c096c19567b1e9141","quote":"HOOFDSTUK 5.39. STOOMTOESTELLEN"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-3f4dac1c096c19567b1e9141","quote":"5.39.0.2. (... - ...)"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-e3d8ec3d1a1e46e654697d0f","versionStart":"2026-11-03","quote":"39. | Stoomtoestellen en warmwatertoestellen (vastgeplaatste) (begrippen overeenkomstig het koninklijk besluit van 18 oktober 1991 betreffende de stoomtoestellen)"}],"actor":{"text":"Operator of a classified installation of rubric 39 (chapter 5.39, steam equipment). The article names no addressee; the operator is inferred from the nature of VLAREM II operating conditions.","evidenceIds":["e1","e3"]},"action":{"text":"Use the equipment and its accessories in such a way that no danger or excessive nuisance from fumes (uitwasemingen), dust, odour, noise or vibrations arises.","evidenceIds":["e2"]},"conditions":[{"text":"Chapter 5.39 applies to the installations of rubric 39 of the classification list (art. 5.39.0.1 § 1, version from 4 October 2014); the chapter is headed steam equipment (stoomtoestellen). § 2 of art. 5.39.0.1 is archived only as '...', so its content is unknown. Rubric 39 (annex 1, version from 3 November 2026) covers fixed steam and hot-water equipment, its terms following the royal decree of 18 October 1991 on steam equipment, in subrubrics 39.1 to 39.7, each with its own content or power thresholds.","evidenceIds":["e3","e4","e5","e7"]},{"text":"The requirement applies without prejudice to the royal decree of 18 October 1991 on steam equipment with regard to occupational safety.","evidenceIds":["e1"]}],"timing":[{"text":"The archived Codex lists art. 5.39.0.2 as one version without a recorded start or end date ('(... - ...)'), still listed in the copy with the versions in force on 13 December 2026. The start date is unknown.","evidenceIds":["e1","e6"]}],"limitations":["Source: archived Codex Vlaanderen consolidation of VLAREM II (Flemish government decree of 1 June 1995). The text of art. 5.39.0.2 is identical in the archived copy with the versions in force on 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13). The Belgian Official Gazette text was not archived and not compared, so wording and dates rest on the publisher.","Art. 5.39.0.1 § 2 (version from 4 October 2014) is archived only as '...'; a possible exclusion or limit of the chapter scope is unknown.","The thresholds of subrubrics 39.1 to 39.7 are not restated here and must be checked for the equipment concerned (annex 1 in the copy of 13 December 2026, p-e3d8ec3d1a1e46e654697d0f and p-3da4e42ba44ebed6afd165d0).","The royal decree of 18 October 1991 on steam equipment, to which art. 5.39.0.2 and rubric 39 refer, is not archived; its content and current status are unknown.","The article sets no limit value; 'excessive nuisance' is not defined in it.","The other points of art. 5.39.0.2 are separate records: the construction and certificate requirement (lk-19fe197a-73fa-4052-b2f2-6faf6cd24217) and the siting requirement (lk-393727c5-5856-4a5a-8f89-1f8a4ef2bad0).","LR5 improvement 2026-12-25: split from lk-7016b71a-2f4a-42a2-af92-000000000077 by point; the rubric 39 scope, the occupational-safety reservation and the unread sources added.","The register link (water management and groundwater extraction) is inherited from the original research and does not describe this subject; no better register entry was chosen.","Research proposition only; empty arrays do not establish the absence of conditions. Whether an installation is classified, its permit conditions and later changes must be checked before use. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-7016b71a-2f4a-42a2-af92-000000000077","evidenceIds":["e1"],"note":"Atomic successor: art. 5.39.0.2, point 3° (use)."}],"legalValidity":{"applicationFrom":{"status":"UNKNOWN","note":"The archived Codex gives art. 5.39.0.2 no start date ('(... - ...)')."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived copy with the versions in force on 13 December 2026; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-vlarem-ii-1995 p-93aa58bf82172f74882bb71d (context by lk-19fe197a-73fa-4052-b2f2-6faf6cd24217, lk-393727c5-5856-4a5a-8f89-1f8a4ef2bad0, lk-7016b71a-2f4a-42a2-af92-000000000077, lk-d1755266-21f6-430e-b7cc-ba24f0f50168)

```text
ART. 5.37.0.1. (vanaf )
Voor de uitbating van sloperijen gelden, benevens de algemene en eventuele bijzondere voor-waarden, de sectorale voorwaarden van hoofdstuk 5.2.
```

### flemish-vlarem-ii-1995 p-e0aef514b6026299a0c0026b (cited by lk-19fe197a-73fa-4052-b2f2-6faf6cd24217, lk-393727c5-5856-4a5a-8f89-1f8a4ef2bad0, lk-7016b71a-2f4a-42a2-af92-000000000077, lk-d1755266-21f6-430e-b7cc-ba24f0f50168)

```text
ART. 5.39.0.2. (vanaf )
Onverminderd de voorschriften van het Koninklijk Besluit van 18 oktober 1991 betreffende de stoomtoestellen met betrekking tot de arbeidsveiligheid dienen de stoomtoestellen te beantwoorden aan de volgende voorschriften:
1° de toestellen en hun toebehoren zijn gebouwd volgens een code van goede praktijk, en weerstaan aan de mechani-sche, thermische of chemische invloeden die zij bij het gebruik kunnen ondergaan; dit wordt bevestigd door een attest afgeleverd door een milieudeskundige erkend in de discipline toestellen en installaties onder druk, een bevoegd persoon of door de constructeur; in deze attesten wordt ondubbelzinnig verklaard dat de toestellen veilig kunnen gebruikt worden binnen de door de exploitant vooropgestelde bedrijfsomstandigheden;
2° de stoomtoestellen dienen derwijze opgesteld dat het gevaar voor de buurt tot een minimum wordt beperkt;
3° het gebruik van de toestellen en hun toebehoren gebeurt op een wijze dat geen gevaar of overdreven hinder door uitwasemingen, stof, reuk, geluid of trillingen ontstaat.
```

### flemish-vlarem-ii-1995 p-5af6cfb3d03e79ae17c7e034 (context by lk-19fe197a-73fa-4052-b2f2-6faf6cd24217, lk-393727c5-5856-4a5a-8f89-1f8a4ef2bad0, lk-7016b71a-2f4a-42a2-af92-000000000077, lk-d1755266-21f6-430e-b7cc-ba24f0f50168)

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

### flemish-vlarem-ii-1995-codex-2026-12-13 p-945987c178061e6f5023bffc (cited by lk-19fe197a-73fa-4052-b2f2-6faf6cd24217, lk-393727c5-5856-4a5a-8f89-1f8a4ef2bad0, lk-7953be96-c2a1-4493-9fe3-1bf7d62ad7b9, lk-9015a31a-d351-4358-b66c-825f6ded6318, lk-cfe8dc50-db35-4c86-9f4f-1ce421eb1975, lk-d1755266-21f6-430e-b7cc-ba24f0f50168)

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

### flemish-vlarem-ii-1995-codex-2026-12-13 p-3f4dac1c096c19567b1e9141 (cited by lk-19fe197a-73fa-4052-b2f2-6faf6cd24217, lk-393727c5-5856-4a5a-8f89-1f8a4ef2bad0, lk-7953be96-c2a1-4493-9fe3-1bf7d62ad7b9, lk-9015a31a-d351-4358-b66c-825f6ded6318, lk-cfe8dc50-db35-4c86-9f4f-1ce421eb1975, lk-d1755266-21f6-430e-b7cc-ba24f0f50168)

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

### flemish-vlarem-ii-1995-codex-2026-12-13 p-3da4e42ba44ebed6afd165d0 (context by lk-19fe197a-73fa-4052-b2f2-6faf6cd24217, lk-393727c5-5856-4a5a-8f89-1f8a4ef2bad0, lk-d1755266-21f6-430e-b7cc-ba24f0f50168)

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

### flemish-vlarem-ii-1995 p-01beb889e46389217186c73a (context by lk-7016b71a-2f4a-42a2-af92-000000000014)

```text
ART. 5.3.1.2. (vanaf )
Een afvalwaterbehandelingsinstallatie als bedoeld in subru­brieknummer 3.6. van de inde­lings­lijst moet zodanig worden ontworpen, aangepast, gebouwd, geëxploiteerd en onder­houden:
1° dat zij onder alle normale plaatselijke weersom­stan­dighe­den op bevredi­gende wijze kan blijven func­tio­neren; bij het ont­werpen van de instal­laties dient met seizoenschom­melingen in de belasting rekening te worden gehouden;
2° dat representatieve monsters kunnen worden ver­kregen van het inkomende afvalwater en van het ef­fluent van het behandel­de afvalwater voordat dit in het ontvan­gende oppervlak­te­water wordt geloosd.
```

### flemish-vlarem-ii-1995 p-dbb91123f49de3b3af9b78c6 (cited by lk-7016b71a-2f4a-42a2-af92-000000000014)

```text
ART. 5.3.2.2. (vanaf )
Voor de lozingen van bedrijfsafval­wa­ters in openbare riolering dienen ze vóór de lozing in een opvang­sys­teem of in een afval­wa­ter­behan­delings­in­stal­latie voor stede­lijk afval­water tenmin­ste een zo­danige voorbe­hande­ling te hebben onder­gaan als nodig is om, on­verminderd de emissie­grens­waarden die door dit regle­ment zijn opgelegd:
1° de gezondheid te beschermen van het personeel dat werkzaam is bij de opvangsystemen en de afval­water­behandelingsinstalla­ties;
2° ervoor te zorgen dat het opvangsysteem, de afval­waterbehan­de­lingsinstalla­tie en de bijhorende appara­tuur niet worden beschadigd;
3° ervoor te zorgen dat de werking van de afvalwa­ter­behande­lingsinstallatie en de zuivering van het slib niet worden gehinderd;
4° ervoor te zorgen dat lozingen uit de afvalwater­zui­verings­installaties geen nadelige invloed op het milieu hebben of verhinderen dat de ontvangende wateren aan de door dit regle­ment voorgeschreven milieu­kwaliteits­doelstellin­gen voldoen;
5° ervoor te zorgen dat slib op een uit milieu-oog­punt verant­woorde wijze veilig kan worden afge­voerd.
```

### flemish-vlarem-ii-1995 p-6b41eed069b5a47e27bb2daf (context by lk-7016b71a-2f4a-42a2-af92-000000000014)

```text
ART. 5.4.1.1. (vanaf )
De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in de rubrieken 4 en 21 van de indelingslijst, zoals nader gepreciseerd in de hierna volgende afdelingen. De bepalingen van dit hoofdstuk zijn niet van toepassing op de drooginstallaties die een integrerend deel uitmaken van de spuitcabine met als enig doel het drogingsproces te activeren en waarvan de objecttemperatuur de 100°C niet overschrijdt.
```

### flemish-vlarem-ii-1995 p-337827fe9dae6d188f07784f (context by lk-7016b71a-2f4a-42a2-af92-000000000014)

```text
ART. 5.2.5.4.6. (vanaf )
[... (opgeh. B.V.R. 5 december 2003, art. 10.2.1, I: 1 juni 2004)]
```

### flemish-vlarem-ii-1995 p-01029e15d16140f16eb77eac (cited by lk-7016b71a-2f4a-42a2-af92-000000000014)

```text
ART. 5.3.0.1. (vanaf )
De bepalingen van dit hoofdstuk zijn van toepas­sing op de inrichtingen bedoeld in rubriek 3 van de inde­lings­lijst.
```

### flemish-vlarem-ii-1995 p-be04d3b20dba75e729fa86ff (context by lk-7016b71a-2f4a-42a2-af92-000000000014)

```text
ART. 5.3.1.1. (vanaf )
Onverminderd de algemene lozings­voor­waarden voor lozing van afvalwater in de open­bare riolering en kunstmatige afvoerwe­gen voor hemelwa­ter, bepaald in de hoofdstukken 4.2. en 7.2., zijn voor de lozin­gen van stedelijk afvalwater via een opvang­sys­teem dat niet is aangesloten op een afval­waterbe­hande­lingsin­stallatie, geen specifieke emis­siegrens­waarden van toe­passing.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-66200e048a640e2254cbcc43 (context by lk-7016b71a-2f4a-42a2-af92-000000000014)

```text
5.2.6.9.1.
5.2.6.9.1. (25/08/2008 - ...)
[Subafdeling 5.2.6.10. Overgangsbepalingen]
5.2.6.10.1.
5.2.6.10.1. (25/08/2008 - ...)
[Afdeling 5.2.7. Dierenbegraafplaatsen (ing. BVR 23 december 2011, art. 64, I: 31 maart 2012)]
5.2.7.1.
5.2.7.1. (20/09/2013 - ...)
5.2.7.2.
5.2.7.2. (31/03/2012 - ...)
5.2.7.3.
5.2.7.3. (31/03/2012 - ...)
HOOFDSTUK 5.3. HET LOZEN VAN AFVALWATER EN KOELWATER
5.3.0.1.
5.3.0.1. (... - ...)
Afdeling 5.3.1. Stedelijk afvalwater
5.3.1.1.
5.3.1.1. (... - ...)
5.3.1.2.
5.3.1.2. (... - ...)
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-77c33c10ba9f06c961dc6a53 (cited by lk-7016b71a-2f4a-42a2-af92-000000000014)

```text
5.3.1.3.
5.3.1.3. (23/02/2017 - ...)
5.3.1.4.
5.3.1.4. (01/06/2012 - ...)
Afdeling 5.3.2. Bedrijfsafvalwaters
5.3.2.1.
5.3.2.2.
5.3.2.2. (... - ...)
5.3.2.3.
5.3.2.3. (01/06/2012 - ...)
5.3.2.4.
5.3.2.4. (26/11/2022 - ...)
HOOFDSTUK 5.4. BEDEKKINGSMIDDELEN (VERVEN, VERNISSEN, INKTEN, EMAILS, METAALPOEDERS EN ANALOGE PRODUKTEN, AFBIJT- EN BEITSMIDDELEN), KLEURSTOFFEN EN PIGMENTEN
Afdeling 5.4.1. Algemene bepalingen
5.4.1.1.
5.4.1.1. (... - ...)
5.4.1.2.
5.4.1.2. (05/09/2016 - ...)
5.4.1.3.
5.4.1.3. (23/02/2017 - ...)
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-ee58551e5493dd62c3d3d24c (context by lk-7016b71a-2f4a-42a2-af92-000000000014)

```text
5.4.1.4.
5.4.1.4. (20/09/2013 - ...)
5.4.1.5.
5.4.1.5. (23/02/2017 - ...)
5.4.1.6.
5.4.1.6. (01/06/2015 - ...)
5.4.1.7.
5.4.1.7. (01/06/2015 - ...)
Afdeling 5.4.2. Produktie van lak, verf, drukinkten, kleur¬stof¬fen en/of pigmenten
5.4.2.1.
5.4.2.1. (... - ...)
5.4.2.2.
5.4.2.2. (01/06/2015 - ...)
5.4.2.3.
5.4.2.3. (05/09/2016 - ...)
5.4.2.3bis.
5.4.2.3bis. (23/02/2017 - ...)
5.4.2.4.
5.4.2.4. (... - ...)
5.4.2.5.
```

### flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03 p-1ecd083a4a2928bc193ca3b2 (context by lk-7016b71a-2f4a-42a2-af92-000000000014)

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

### flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03 p-5a21df2a304171c44103cddb (cited by lk-7016b71a-2f4a-42a2-af92-000000000014)

```text
| | 1° | | | | | biologische behandeling, , zoals anaerobe vergisting of covergisting | 1 | G,M,O,T,X | A | M1 | A,S
| | 2° | | | | | voorbehandeling van afval voor verbranding of meeverbranding | 1 | G,M,O,T,X | A | M1 | A,S
| | 3° | | | | | behandeling van slakken en as | 1 | G,M,O,T,X | A | M1 | B,S
| | 4° | | | | | behandeling in shredders van metaalafval, met inbegrip van afgedankte elektrische en elektronische apparatuur en voertuigwrakken en de onderdelen daarvan | 1 | G,M,O,T,X | A | M1 | B,S
2.4.4. | a) stortplaatsen die meer dan 10 ton per dag ontvangen met uitzondering van stortplaatsen voor inerte afvalstoffen | | | | | | | 1 | G,O,T,X | A | M1 | B,S
2.4.4. | b) stortplaatsen die een totale capaciteit van meer dan 25.000 ton hebben, met uitzondering van stortplaatsen voor inerte afvalstoffen | | | | | | | 1 | G,O,T,X | A | M1 | B,S
2.4.5. | tijdelijke opslag van gevaarlijke afvalstoffen die niet onder rubriek 2.4.4 vallen, in afwachting van de behandelingen, vermeld in rubriek 2.4.1, 2.4.2, 2.4.4 en 2.4.6, met een totale capaciteit van meer dan 50 ton, met uitsluiting van tijdelijke opslag op de plaats van de productie die aan de inzameling voorafgaat | | | | | | | 1 | G,O,T,X | A | M1 | B,S
2.4.6. | ondergrondse opslag van gevaarlijke afvalstoffen met een totale capaciteit van meer dan 50 ton | | | | | | | 1 | N,O,W,T,X | A | M1 | B,S
2.4.7. | de destructie of verwerking van kadavers of dierlijk afval met een verwerkingscapaciteit van meer dan 10 ton per dag | | | | | | | 1 | G,O,W,T,X | A | M1 | A,S
3. | Lozen van afvalwater en koelwater, op een andere wijze dan de wijze, vermeld in rubriek 52 en 54
3. | Opmerkingen:
3. | 1. | Als de lozing niet kan worden ingedeeld volgens de debietsafhankelijke criteria, kunnen de volgende omrekeningseenheden worden toegepast om de klasse te bepalen : - indelingscriterium x 10 = m3/dag - indelingscriterium x 200 = m3/maand - indelingscriterium x 2000 = m3/jaar
3. | 2. | De hierna vermelde inrichtingen zijn niet ingedeeld:
3. | 2. | a) | | het lozen van huishoudelijk afvalwater, met inbegrip van de eventueel bijbehorende afvalwaterzuiveringsinstallatie, voor zover dat afvalwater afkomstig is van woongelegenheden
3. | 2. | b) | | het lozen van ander huishoudelijk afvalwater dan huishoudelijk afvalwater dat afkomstig is van woongelegenheden, met inbegrip van de eventueel bijbehorende afvalwaterzuiveringsinstallatie, voor zover die niet meer bedraagt dan 600 m³/jaar
3. | 2. | c) | | het beheren van inrichtingsmaatregelen in een onbevaarbare waterloop of een kunstmatige afvoerweg voor hemelwater die tot doel hebben het zelfzuiverende vermogen van de waterloop te verbeteren
3. | 2. | d) | | het afscheiden van grove bestanddelen uit het waterige medium door middel van een zeef of een rooster
3. | 2. | e) | | het scheiden van bestanddelen die aanwezig zijn in het waterige medium, op basis van het verschil in dichtheid tussen de aanwezige vervuilde bestanddelen en het waterige medium (bijvoorbeeld KWS-afscheider, vetvanger), uitgezonderd centrifuges
3. | 2. | f) | | een septische put die hoort bij de lozing van huishoudelijk afvalwater
3. | 2. | g) | | het lozen van poriënwater in de waterloop vanwaaruit de te ontwateren specie afkomstig is, bij de tijdelijke oeverdeponie van bagger- of ruimingsspecie die wordt uitgevoerd conform de bepalingen van titel III, hoofdstuk XIII, van het VLAREBO-besluit van 14 december 2007, op voorwaarde dat dat poriënwater niet aangerijkt is met polluenten.
```

### flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03 p-feb5ff32856e85da5a15671c (context by lk-7016b71a-2f4a-42a2-af92-000000000014)

```text
3. | | h) | | de lozing van bemalingswater dat uitgezonderd is in rubriek 53;
3. | | i) | | het lozen van de spui van het mechanisch regenereren van de grondwaterwinningen voor thermische energieopslag;
3. | | j) | | het lozen van waswater, afkomstig van de reiniging van wanden van tunnels, op voorwaarde dat de gebruikte detergenten volledig biologisch afbreekbaar zijn conform verordening 648/2004 van het Europees Parlement en de Raad van 31 maart 2004 betreffende de detergentia.
3. | 3. | Voor de toepassing van deze rubriek wordt:
3. | 3. | a) | | onder “het gemeentelijk zoneringsplan” verstaan, het zoneringsplan, vermeld in artikel 1, 6°, van het besluit van de Vlaamse Regering van 10 maart 2006 houdende de vaststelling van de regels voor de scheiding tussen de gemeentelijke en bovengemeentelijke saneringsverplichting en de vaststelling van de zoneringsplannen
3. | 3. | b) | | voor de definitie van het begrip “inwonersequivalent” verwezen naar artikel 1.1.2 van dit besluit onder de subtitel “Stedelijk afvalwater”.
3.1. | […]
3.2. | het, zonder behandeling in een afvalwaterzuiveringsinstallatie, lozen van ander huishoudelijk afvalwater dan huishoudelijk afvalwater dat afkomstig is van woongelegenheden, met een debiet van meer dan 600 m³/jaar:
3.2. | 1° | […]
3.2. | 2° | als het lozingspunt is gelegen in een gemeente waarvoor het gemeentelijke zoneringsplan definitief is vastgesteld:
3.2. | 2° | a) | | het lozingspunt ligt in een centraal gebied of een collectief geoptimaliseerd en individueel te optimaliseren buitengebied of buiten het zoneringsplan | | | | 3
3.2. | 2° | b) | | het lozingspunt ligt in een collectief te optimaliseren buitengebied | | | | 2 | T
3.3. | […]
3.4. | het, zonder behandeling in een afvalwaterzuiveringsinstallatie, lozen van bedrijfsafvalwater dat al of niet een of meer van de gevaarlijke stoffen, vermeld in bijlage 2C, bevat in concentraties die hoger zijn dan de indelingscriteria, vermeld in de kolom “indelingscriterium GS (gevaarlijke stoffen)” van artikel 3 van bijlage 2.3.1 van dit besluit, met een debiet: Opmerking: Als het indelingscriterium GS voor een lozingsparameter lager ligt dan de rapportagegrens, vermeld in artikel 4 van bijlage 4.2.5.2 van dit besluit, wordt voor deze parameter de rapportagegrens gehanteerd.
3.4. | 1° | tot en met 2 m3/h:
3.4. | | a) | | als het bedrijfsafvalwater geen hogere concentratie van gevaarlijke stoffen dan de voormelde concentraties bevat | | | | 3
3.4. | | b) | | als het bedrijfsafvalwater een of meer gevaarlijke stoffen in een hogere concentratie dan de voormelde concentraties bevat | | | | 2 | M,T
3.4. | 2° | van meer dan 2 m³/h tot en met 100 m3/h | | | | | | 2 | M,T
3.4. | 3° | van meer dan 100 m3/h | | | | | | 1 | M | A | M2
3.5. | het lozen van koelwater, met een debiet: Opmerking: Als het indelingscriterium GS voor een lozingsparameter lager ligt dan de rapportagegrens, vermeld in artikel 4 van bijlage 4.2.5.2 van dit besluit, wordt voor deze parameter de rapportagegrens gehanteerd.
```

### flemish-vlarem-ii-1995 p-0b51862bac06df15f9cb9289 (context by lk-7016b71a-2f4a-42a2-af92-000000000015)

```text
ART. 5.9.2.1. (vanaf )
```

### flemish-vlarem-ii-1995 p-9706b9a81ae8469647d98d50 (cited by lk-7016b71a-2f4a-42a2-af92-000000000015, lk-7016b71a-2f4a-42a2-af92-000000000016)

```text
§ 1. Een stal dient gebouwd uit duurzame en degelijke materialen overeenkomstig een code van goede praktijk, of bij ontstentenis daarvan volgens de regels van goed vakmanschap, onder het toezicht van een architekt, een ingenieur-architect, een burgerlijk bouwkundig ingenieur, een industrieel ingenieur bouwkunde of een landbouwkundig ingenieur of een bio-ingenieur derwijze dat de hinder voor het leefmilieu wordt voorkomen of beperkt tot de normale burenlast.
```

### flemish-vlarem-ii-1995 p-9c51ab8e48cb5b0274cd3b25 (cited by lk-7016b71a-2f4a-42a2-af92-000000000015, lk-7016b71a-2f4a-42a2-af92-000000000016)

```text
§ 2. De volle vloeren van een stal zijn uitgevoerd in verhard materiaal. Ze moeten mestdicht zijn. Indien nodig dient de mestdichtheid verzekerd te worden door een mestbestendige afdichtingslaag. Deze vloeren hellen af teneinde een gemakkelijke afvoer van mest, mengmest of spoelwaters te verzekeren.
```

### flemish-vlarem-ii-1995 p-149e0225adb13bd1ac71d973 (context by lk-7016b71a-2f4a-42a2-af92-000000000015, lk-7016b71a-2f4a-42a2-af92-000000000016)

```text
§ 8. In de gevallen waarin de overwogen maatregelen op techni­sche gronden niet overeenstemmen met de beste beschikbare technieken dient voorafgaan­delijk een toelating tot afwij­king van de bepa­lingen van § 7 over­eenkomstig het bepaal­de in hoofdstuk 1.2. van dit besluit bekomen. Onge­acht de gekozen metho­de en voordat de toelating tot afwijking respec­tievelijk de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit ­wordt ver­leend, wordt de recht­vaar­diging van deze gron­den, via de geëigende kana­len aan de EU-Commis­sie medege­deeld.
```

### flemish-vlarem-ii-1995 p-e441ea997c66d07e30e989d8 (cited by lk-7016b71a-2f4a-42a2-af92-000000000015, lk-7016b71a-2f4a-42a2-af92-000000000016)

```text
ART. 5.9.1.1. (vanaf 2022-11-26)
De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in de sub-rubrieken 9.1, 9.2, 9.3, 9.4, 9.5, 9.6, 9.7, 9.8 en 9.9 van de indelingslijst alsmede op de opslagplaatsen van dierlijke mest bedoeld in subrubriek 28.2 van de indelingslijst die zijn gehecht aan voormelde inrichtingen.
```

### flemish-vlarem-ii-1995 p-7bbafd93063866bf37a58586 (context by lk-7016b71a-2f4a-42a2-af92-000000000015, lk-7016b71a-2f4a-42a2-af92-000000000016)

```text
ART 5.9.11.3. (vanaf 2022-11-26)
Het gebruik van bedrijfseigen kippenmest als brandstof is toegestaan als aan de bepalingen uit de EU-Verordening nr. 592/2014 is voldaan en de vrijkomende energie steeds nuttig kan worden toegepast. In afwijking van artikel 5.9.11.2 dient niet voldaan te worden aan de bepalingen vermeld in artikel 5.28.3.5.1.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-fce077407baa88e74a356b08 (context by lk-7016b71a-2f4a-42a2-af92-000000000015, lk-7016b71a-2f4a-42a2-af92-000000000016)

```text
5.7.15.2. (23/02/2017 - ...)
[Afdeling 5.7.16. Batchprocessen in de fijnchemie en de farmacie]
5.7.16.1.
5.7.16.1. (... - ...)
[Afdeling 5.7.17. Productie van soda (ing. BVR 16 mei 2014, art. 174, I: 4 oktober 2014)]
5.7.17.1.
5.7.17.1. (03/11/2026 - ...)
5.7.17.2.
5.7.17.2. (04/10/2014 - ...)
HOOFDSTUK 5.8. DIAMANTBEWERKING
5.8.0.1.
5.8.0.1. (04/10/2014 - ...)
HOOFDSTUK 5.9. DIEREN
Afdeling 5.9.1. Toepassingsgebied
5.9.1.1.
5.9.1.1. (26/11/2022 - ...)
5.9.1.2.
5.9.1.2. (01/03/2009 - ...)
Afdeling 5.9.2. [Bijkomende voorwaarden voor de beperking van ammoniakemissie (verv. BVR 18 maart 2016, art. 53, I: 5 september 2016)]
Stallen
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-0d72c7e08c0708f8aa9ff89c (cited by lk-7016b71a-2f4a-42a2-af92-000000000015, lk-7016b71a-2f4a-42a2-af92-000000000016)

```text
5.9.2.1.
5.9.2.1. (... - ...)
Bijkomende [constructie- en gebruiksvoorwaarden (verv. BVR 7 juni 2013, art. 133, I: 20 september 2013)] voor stallen met betrekking tot de beperking van ammoniakemissie
5.9.2.1bis.
5.9.2.1bis. (16/10/2023 - ...)
Opslagplaatsen voor vaste dierlijke mest buiten de stal
5.9.2.2.
5.9.2.2. (01/10/2019 - ...)
Opslagplaatsen voor mengmest
5.9.2.3.
5.9.2.3. (... - ...)
5.9.2.3. (23/02/2017 - ...)
[Plaatsen voorzien voor mestbewerkings of mestverwerkingsinstallaties]
5.9.2.4.
5.9.2.4. (... - ...)
Afdeling 5.9.3. Algemene voorwaarden met betrekking tot de ligging van stallen
5.9.3.1.
5.9.3.1. (01/03/2009 - ...)
Afdeling 5.9.4. Bijkomende voorwaarden met betrekking tot de ligging van varkensstallen
Waarderingspunten
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-b71f7b37dbcf6dd2d5f21a8f (context by lk-7016b71a-2f4a-42a2-af92-000000000015, lk-7016b71a-2f4a-42a2-af92-000000000016)

```text
5.9.4.1.
5.9.4.1. (23/02/2017 - ...)
Waarderingspunten per inrichting
5.9.4.2.
5.9.4.2. (... - ...)
Verbods- en afstandsregels
5.9.4.3.
5.9.4.3. (05/03/2010 - ...)
5.9.4.4.
5.9.4.4. (05/03/2010 - ...)
5.9.4.5.
5.9.4.5. (01/03/2009 - ...)
5.9.4.6.
5.9.4.6. (05/03/2010 - ...)
Afdeling 5.9.5. Bijkomende voorwaarden met betrekking tot de ligging van pluimveestallen
Waarderingspunten
5.9.5.1.
5.9.5.1. (23/02/2017 - ...)
Waarderingspunten per inrichting
5.9.5.2.
```

### flemish-vlarem-ii-1995 p-f0205d4e3a8188f227d0ee04 (context by lk-7016b71a-2f4a-42a2-af92-000000000015, lk-7016b71a-2f4a-42a2-af92-000000000016)

```text
Voor nieuwe systemen, die niet in deze tabel voor­ko­men, kan de aanvra­ger, steunend op een gelijk­waar­dige benadering als deze van voormelde tabel, een gemoti­veerd voorstel doen van bepa­ling van het aan­tal pun­ten. Dit voorstel kan gevoegd worden, hetzij bij het dossier voor een omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, hetzij bij een afwij­kingsaan­vraag op bepalin­gen van dit reglement.
```

### flemish-vlarem-ii-1995 p-177ef3b38459a606f3451472 (cited by lk-7016b71a-2f4a-42a2-af92-000000000015, lk-7016b71a-2f4a-42a2-af92-000000000016)

```text
ART. 5.9.10.1. (vanaf 2017-02-23)
Onverminderd de in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit opgelegde voorwaarden dienen de bestaande stallen en mestopslagplaatsen binnen een termijn van 1 jaar vanaf de datum van inwerkingtreding van dit besluit te voldoen aan de voorwaarden bepaald in artikel 5.9.2.1., § 3, 5.9.2.2. § 1, 2 en 4 en 5.9.2.3., § 1 en in de afdelingen 5.9.7. tot en met 5.9.9. van dit besluit.
```

### flemish-vlarem-ii-1995 p-d9bd884cb76ac9a5eb268ef8 (context by lk-7016b71a-2f4a-42a2-af92-000000000015, lk-7016b71a-2f4a-42a2-af92-000000000016)

```text
ART. 5.9.12.2. (vanaf 2017-02-23)
De inrichting is voorzien van een omheining die de dieren belet te ontsnappen. Aan de zijkanten die uitgeven op andermans woning en op de openbare weg, moet die omheining uit ondoorzichtige elementen met een minimale hoogte van twee meter bestaan. Er moet in een afsluitpoort voorzien worden zodat onbevoegden geen toegang hebben.
De hokken moeten een afdoende geluidsisolatie hebben en rond de hokken en de speelweiden moet er een beplanting worden aangebracht zodat de dieren niet gestoord worden door de omgeving.
Het is verboden inrichtingen waarin meer dan tien honden worden gehouden te exploiteren die geheel gelegen zijn in een woongebied, ander dan een woongebied met een landelijk karakter, of in een woonuitbreidingsgebied.
Alle rustverstorende activiteiten zijn verboden tussen 22 en 7 uur.
De honden worden tussen 22 en 7 uur binnengehouden, tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit.
Kadavers van honden moeten door een destructiebedrijf verwijderd worden. In afwachting van ophaling worden ze in een gesloten recipiënt bewaard.
```

### flemish-vlarem-ii-1995 p-d728504d920e414c530ce438 (context by lk-7016b71a-2f4a-42a2-af92-000000000016)

```text
§ 3. Het is verboden vloeren van stallen, mestkanalen en mestkelders te voorzien van overstorten of afleidingskanalen naar een oppervlaktewater, een openbare riolering, een kunstmatige afvoerweg voor regenwater of naar een verliesput.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-250105fbd372b82b61d3b7f1 (context by lk-7016b71a-2f4a-42a2-af92-000000000016)

```text
- "pneumatisch spuiten": het verstuiven van verf door een snelle luchtstroom;
- "warm spuiten": het spuiten van verf waarvan de viscositeit van de verf is verlaagd door het verhogen van de tempera-tuur van de verf;
- "airless spuiten": het verstuiven van de verf zonder luchtstroom door deze onder zeer hoge druk van circa 4.000 tot circa 20.000 kPa door een nauwe hardmetalen sproeier te spuiten;
- "elektrostatisch spuiten": het verstuiven van verf door middel van een elektrische hoogspanning van circa 90 tot circa 175 kV;
- "elektroforetisch lakken": het aanbrengen van lak door middel van een dompeltank waarin zich de met water verdunbare lak bevindt en waarbij tussen het voorwerp en de wand van de tank een elektrische gelijkspanning wordt aangelegd.
- "emailleren": het op voorwerpen tot smelten brengen van een glasachtige massa die vervolgens in een emailleeroven op hoge temperatuur (circa 800 tot circa 900° C) wordt gebrand met email als resultaat;
- "moffelen": het versneld laten drogen en doorharden van laklagen op voorwerpen door toepassing van objecttempera-turen boven 100 °C.
DEFINITIES BODEM
1° bodem : de bovenste laag van de aardkorst die begrensd is door het vaste gesteente en het aardoppervlak. De bodem bestaat uit minerale deeltjes, organisch materiaal, water, lucht en levende organismen;
2° ondergrond : het gedeelte van de aardkorst dat onder de bodem ligt;
3° bodemmaterialen : de bodemmaterialen, vermeld in artikel 2, 33°, van het Bodemdecreet van 27 oktober 2006.
DEFINITIES PESTICIDEN (hoofdstuk 5.5.)
1° « pesticide » :
a) een gewasbeschermingsmiddel : een gewasbeschermingsmiddel als vermeld in artikel 2 van Verordening (EG) nr. 1107/2009 van het Europees Parlement en de Raad van 21 oktober 2009 betreffende het op de markt brengen van gewasbeschermingsmiddelen en tot intrekking van de Richtlijnen 79/117/EEG en 91/414/EEG van de Raad;
b) een biocide : een biocide als vermeld in artikel 1, § 1, 1°, van het koninklijk besluit van 22 mei 2003 betreffende het op de markt brengen en het gebruiken van biociden;
2° « restvloeistoffen » :
met gewasbeschermingsmiddelen gecontamineerde vloeistoffen, namelijk :
a) de sterk verdunde tankmengsels die overblijven, na doeltreffende reiniging op het veld, van de apparatuur, voor de toepassing van gewasbeschermingsmiddelen;
b) vloeistoffen van het morsen tijdens het vullen van de apparatuur voor de toepassing van gewasbeschermingsmiddelen;
c) vloeistoffen, afkomstig van een inrichting voor het schoonmaken van apparatuur, met uitzondering van hand- en rugspuitapparatuur, voor de toepassing van gewasbeschermingsmiddelen, horende bij een inrichting voor de opslag en het behandelen van restvloeistoffen;
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-2d8611463e548640f87050fb (cited by lk-7016b71a-2f4a-42a2-af92-000000000016)

```text
d) vloeistoffen afkomstig van de reiniging van een inrichting voor het schoonmaken van apparatuur, met uitzondering van hand- en rugspuitapparatuur, voor de toepassing van gewasbeschermingsmiddelen, die horen bij een inrichting voor de opslag en het behandelen van restvloeistoffen.
Definities dieren/opslag mest (hoofdstuk 5.9 en 5.28):
1° vee: alle dieren die voor gebruiks- of winstdoeleinden worden gehouden;
2° gevogelte: alle vogels die ouder zijn dan één week en die in gevangenschap worden gehouden;
3° varkens: zeugen, beren of gebruiksvarkens die ouder zijn dan tien weken;
4° zeug: een vrouwelijk varken dat na de eerste worp in productie wordt gehouden;
5° gedekte jonge zeug: een gedekt vrouwelijk varken, ongeacht de leeftijd, tot het moment van de eerste worp;
6° grote zoogdieren: dieren zoals paarden, koeien en runderen die gespeend zijn;
7° kleine herkauwers: dieren zoals geiten, schapen, hertachtigen, alpaca's en lama's die gespeend zijn;
8° kleine zoogdieren: dieren zoals konijnen, knaagdieren en katten die gespeend zijn;
9° pelsdieren: dieren zoals vossen, marterachtigen, beverachtigen en chinchilla's die gespeend zijn;
10° honden: honden vanaf een leeftijd van zes maanden;
11° meststof: elke stof die een of meer stikstof- of fosforverbindingen bevat en die op het land wordt gebruikt ter bevordering van de gewasgroei, met inbegrip van dierlijke mest, afval van visteeltbedrijven en zuiveringsslib;
12° kunstmest: elke speciaal vervaardigde stof die een of meer mineralen bevat en die wordt aangebracht ter bevordering van de gewasgroei;
13° dierlijke mest: de excrementen van vee of een mengsel van strooisel en excrementen van vee, alsook producten daarvan, met inbegrip van champost en van afval van visteeltbedrijven;
14° andere meststoffen: alle meststoffen die noch kunstmest, noch dierlijke mest zijn;
15° mengmest: dierlijke mest in vloeibare vorm waarvan het gehalte aan droge stof lager dan 20% is;
16° vaste dierlijke mest: andere dierlijke mest dan mengmest;
17° andere vaste meststoffen: andere meststoffen met een droge stofgehalte van ten minste 20%;
18° andere vloeibare meststoffen: andere meststoffen die noch andere vaste meststoffen noch effluenten zijn;
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-2c8828b4eef2965779fa72f3 (cited by lk-7016b71a-2f4a-42a2-af92-000000000016)

```text
19° effluenten: de meststoffen die ontstaan zijn uit de biologische behandeling door middel van nitrificatie en denitrificatie van dierlijke mest of andere meststoffen, met uitzondering van het ontstane slib van de biologische verwerking;
20° opslagplaats voor vaste dierlijke mest: een permanente stapelplaats voor vaste dierlijke mest;
21° opslagplaats voor mengmest: een boven- of ondergronds reservoir voor de opslag van mengmest;
22° foliebassin: een opslagplaats voor mengmest of andere vloeibare meststoffen, uitgevoerd als een met folie beklede grondput;
23° mestzak: een opslagplaats voor mengmest of andere vloeibare meststoffen, die geheel of gedeeltelijk boven het maaiveld ligt, en die voornamelijk gebouwd is uit kunststoffolies waarvan de bodemafdichting en afdichting één geheel vormen;
24° mestkelder: een opslagplaats voor mengmest of andere vloeibare meststoffen, die geheel of gedeeltelijk ligt onder het maaiveld en voorzien is van een afdekking die als vloer kan fungeren;
25° mestsilo: een opslagplaats voor mengmest of andere vloeibare meststoffen, met uitzondering van een foliebassin, een mestzak of een mestkelder;
26° mestdicht: met een zodanig kleine doorlatendheid ten opzichte van dierlijke mest of andere meststoffen dat verontreiniging van bodem, grond- en oppervlaktewater is uitgesloten;
27° kwetsbare zones: de geografisch afgebakende zones die vanuit milieuoogpunt als uiterst bijzonder kwetsbaar, zeer bijzonder kwetsbaar of bijzonder kwetsbaar beschouwd moeten worden ten aanzien van verontreiniging uit organische bronnen;
28° ammoniakemissiearme stal: een stal die gebouwd is volgens een van de technieken zoals beschreven in de lijst vast te stellen bij besluit van de Vlaamse minister;
29° stalmest: een mengsel van stro en uitwerpselen van runderen, paarden, kleine herkauwers of varkens, met een drogestofgehalte van ten minste 20%, waarbij het mengsel als vaste mest is ontstaan door die dieren in ingestrooide stallen te huisvesten of door dierlijke mest met stro te bewerken. Mengsels met uitwerpselen van pluimvee worden niet beschouwd als stalmest, ongeacht het drogestofgehalte of de ontstaanswijze;
30° pluimvee: kippen, kalkoenen, parelhoenders, eenden, ganzen, kwartels, duiven, fazanten en patrijzen, die in gevangenschap worden opgefokt of gehouden voor de fokkerij, voor de productie van vlees of van consumptie-eieren of om in het wild te worden uitgezet;
31° dierentuin: elke inrichting die voor het publiek toegankelijk is gedurende zeven dagen of meer per jaar, met inbegrip van dierenparken, safariparken, dolfinaria, aquaria en gespecialiseerde verzamelingen, waar levende dieren van niet-gedomesticeerde soorten worden gehouden en tentoongesteld;
32° dierenasiel: een instelling, al dan niet openbaar, die beschikt over de gepaste inrichting om onderdak en de nodige verzorging te verschaffen aan dieren die verloren, achtergelaten, verwaarloosd, in beslag genomen of verbeurdverklaard zijn;
33° kinderboerderij: een boerderij die openbaar toegankelijk is en een educatieve functie heeft die erop gericht is kinderen te laten kennismaken met boerderijdieren, zijnde gedomesticeerde dieren (zie bijlage 1 bij het besluit van de Vlaamse Regering van 8 juni 2018 betreffende de erkenning van dierentuinen) aangevuld met de dieren, vermeld in bijlage 2 bij het besluit van de Vlaamse Regering van 8 juni 2018 betreffende de erkenning van dierentuinen.
Definities dierlijke bijproducten (hoofdstuk 5.2, afdeling 5.2.1 en hoofdstuk 5.43)
1° dierlijke bijproducten : de niet voor menselijke consumptie bestemde dierlijke bijproducten en afgeleide producten, vermeld in de verordening Dierlijke Bijproducten (EG) nr. 1069/2009 en haar uitvoerende verordening (EU) nr. 142/2011;
2° verordening Dierlijke Bijproducten (EG) nr. 1069/2009 : verordening (EG) nr. 1069/2009 van het Europees Parlement en de Raad van 21 oktober 2009 tot vaststelling van gezondheidsvoorschriften inzake niet voor menselijke consumptie bestemde dierlijke bijproducten en afgeleide producten en tot intrekking van Verordening (EG) nr. 1774/2002;
3° verordening (EG) nr. 142/2011 : verordening (EG) nr. 142/2011 van de Commissie van 25 februari 2011 tot uitvoering van Verordening (EG) nr. 1069/2009 van het Europees Parlement en de Raad tot vaststelling van gezondheidsvoorschriften inzake niet voor menselijke consumptie bestemde dierlijke bijproducten en afgeleide producten en tot uitvoering van Richtlijn 97/78/EG van de Raad wat betreft bepaalde monsters en producten die vrijgesteld zijn van veterinaire controles aan de grens krachtens die richtlijn;
4° verordening (EU) nr. 592/2014: verordening (EU) nr. 592/2014 van de Commissie van 3 juni 2014 tot wijziging van Verordening (EU) nr. 142/2011 voor wat betreft het gebruik van dierlijke bijproducten en afgeleide producten als brandstof in stookinstallaties.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-d5e59bf2a03207531bb665cd (context by lk-7016b71a-2f4a-42a2-af92-000000000016)

```text
DEFINITIES EMISSIEJAARVERSLAG (HOOFDSTUK 4.1)
- uitstoot: iedere handeling waarbij een verontreinigende stof in het milieu wordt gebracht als gevolg van een menselijke activiteit, ongeacht de vraag of dat opzettelijk of accidenteel, routinematig of anderszins gebeurt, met inbegrip van morsen, emitteren, lozen, injecteren, verwijderen of storten, dan wel via rioleringen zonder voorziening voor de eindbehandeling van afvalwater.
DEFINITIES BEHANDELEN VAN GASSEN (Hoofdstuk 5.16)
- « LPG-station » :
publiek toegankelijke verdeelinstallatie voor de bevoorrading van motorvoertuigen met vloeibaar gemaakte petroleumgassen (LPG);
- "kwetsbare locatie":
een gebied met kwetsbare locatie is een terrein waarop zich een school, een ziekenhuis of een rust- of verzorgingsinstelling bevindt. Met scholen worden de basisscholen (kleuter- en lager onderwijs) en de secundaire scholen bedoeld.;
- « potentiële woning » :
een woning die volgens de regelgeving inzake ruimtelijke ordening op een onbebouwd bouwperceel kan worden gebouwd.
-“lpg-reservoir”:
vaste houder voor de opslag van onder druk vloeibaar gemaakte petroleumgassen, zijnde gassen of mengsels van gassen die rechtstreeks kunnen gevormd worden uit de raffinage van ruwe olie
OZONLAAGAFBREKENDE STOFFEN EN GEFLUOREERDE BROEIKASGASSEN
- "ozonlaagafbrekende stoffen": de stoffen opgesomd in de tabel in bijlage I van verordening (EG) nr. 1005/2009 van het Europees Parlement en de Raad van 16 september 2009 betreffende de ozonlaag afbrekende stoffen en haar latere wijzigingen, met inbegrip van de isomeren ervan, afzonderlijk of in een mengsel, ongeacht of het nieuw geproduceerde, teruggewonnen, gerecycleerde of gegenereerde stoffen betreft;
- "chloorfluorkoolstoffen (CFK's)": de stoffen die zijn opgenomen in groep I van de tabel in bijlage I van verordening (EG) nr. 1005/2009 van het Europees Parlement en de Raad van 16 september 2009 betreffende de ozonlaag afbrekende stoffen en haar latere wijzigingen, met inbegrip van de isomeren ervan;
- "halonen": de stoffen die zijn opgenomen in groep III van de tabel in bijlage I van verordening (EG) nr. 1005/2009 van het Europees Parlement en de Raad van 16 september 2009 betreffende de ozonlaag afbrekende stoffen en haar latere wijzigingen, met inbegrip van de isomeren ervan;
- "gefluoreerde broeikasgassen" : fluorkoolwaterstoffen (HFK's), perfluorkoolstoffen (PFK's), zwavelhexafluoride en andere broeikasgassen die fluor bevatten, vermeld in bijlage I van verordening (EU) nr. 517/2014 van het Europees Parlement en de Raad van 16 april 2014 betreffende gefluoreerde broeikasgassen en tot intrekking van verordening (EG) nr. 842/2006, afzonderlijk of in een mengsel;
- "fluorkoolwaterstoffen (HFK's)" : de fluorkoolwaterstoffen (HFK's), vermeld in deel 1 van bijlage I van verordening (EU) nr. 517/2014 van het Europees Parlement en de Raad van 16 april 2014 betreffende gefluoreerde broeikasgassen en tot intrekking van verordening (EG) nr. 842/2006;
- "perfluorkoolstoffen (PFK's)" : de perfluorkoolstoffen (PFK's), vermeld in deel 2 van bijlage I van verordening (EU) nr. 517/2014 van het Europees Parlement en de Raad van 16 april 2014 betreffende gefluoreerde broeikasgassen en tot intrekking van verordening (EG) nr. 842/2006.
DEFINITIES KOELINSTALLATIES EN WARMTEPOMPEN
- "koelinstallaties": het geheel van de onderdelen en apparaten die nodig zijn voor de werking van een koelsysteem; het gaat hier ook om luchtconditioneringsinstallaties en warmtepompen die een koelsysteem bevatten;
```

### flemish-vlarem-ii-1995 p-2fb1eacb6bff603c5985f7e0 (context by lk-7016b71a-2f4a-42a2-af92-000000000075)

```text
ART. 5.28.1.2. (vanaf )
```

### flemish-vlarem-ii-1995 p-0ab495ceaf5ab55574f0a13b (cited by lk-7016b71a-2f4a-42a2-af92-000000000075)

```text
§ 1. Het is verboden een inrichting als bedoeld in artikel 5.28.1.1. te exploiteren:
1° die geheel of gedeeltelijk gelegen is in een waterwingebied en/of een beschermingszone I, II of III of in een woongebied;
2° waarvan de bedrijfsgebouwen en/of opslagruimten gelegen zijn op minder dan 100 m afstand van een woongebied.
```

### flemish-vlarem-ii-1995 p-bc6dae8361fd61befba03b54 (cited by lk-7016b71a-2f4a-42a2-af92-000000000075)

```text
§ 2. De verbodsbepalingen van § 1 gelden niet voor de bestaande inrichtingen of gedeelten ervan, zoals bedoeld in artikel 1.1.2.
Behalve voor wat betreft de waterwingebieden en de beschermingszones type I en II, gelden de verbodsbepalingen van § 1 evenmin voor opslagplaatsen van minerale meststoffen, bedoeld in subrubriek 28.1.f van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-489432249a5562b9000b9e07 (context by lk-7016b71a-2f4a-42a2-af92-000000000075)

```text
ART. 5.27.0.1. (vanaf )
Voor inrichtingen, bedoeld onder rubriek 27 van de indelingslijst, worden geen sectorale voorschriften bepaald. De algemene bepalingen en eventuele andere toepasselijke sectorale en bijzondere voorwaarden zijn onverminderd van toepassing.
```

### flemish-vlarem-ii-1995 p-e9fa84675be197fc5334ccb5 (cited by lk-7016b71a-2f4a-42a2-af92-000000000075)

```text
ART. 5.28.1.1. (vanaf )
De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in subrubriek 28.1 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-f6942fb1a66f21d939c13b5e (context by lk-7016b71a-2f4a-42a2-af92-000000000075)

```text
ART. 5.30.0.2. (vanaf )
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-60c08c22d6f7ea1d47f31e3d (context by lk-7016b71a-2f4a-42a2-af92-000000000075)

```text
ART. 1.1.2. (vanaf 2026-12-12)
Tenzij het in dit besluit andersluidend is bepaald, zijn de definities, vermeld in artikel 2 van het besluit van de Vlaamse Regering van 27 november 2015 tot uitvoering van het decreet van 25 april 2014 betreffende de omgevingsvergunning, ook van toepassing in dit besluit.
Voor de toepassing van dit besluit gelden bijkomend de hierna opgenomen definities. Deze zijn thematisch gerangschikt in functie van de betrokken tekstonderdelen, maar zijn - behoudens afwijkende bepaling - eveneens van toepassing op dezelfde termen en begrippen in andere tekstonderdelen.
DEFINITIES ALGEMEEN
- decreet van 25 april 2014 : het decreet van 25 april 2014 betreffende de omgevingsvergunning.
- "verontreinigingsfactoren": vaste stoffen, vloeistoffen, gassen, micro-organismen, energievormen zoals warmte, stralingen, licht, geluid en andere trillingen;
- "immissie": de wijziging van de aanwezigheid van verontreinigingsfactoren in atmosfeer, bodem of water rond één of meer bronnen van verontreiniging ten gevolge van emissie uit deze bron of bronnen;
- "waterwingebied" en "beschermingszone type I, II en III": het als dusdanig in toepassing van het decreet van 24 januari 1984 houdende maatregelen inzake het grondwaterbeheer afgebakende gebied, respectievelijk zone;
- "bijlage 2B": lijst 2B van bijlage 2 bij Titel I van het VLAREM
- "bijlage 2C": lijst 2C van bijlage 2 bij Titel I van het VLAREM
- "code van goede praktijk": geschreven en publiek toegankelijke regels met betrekking tot de bouw, het transport, het plaatsen, het uitbaten, het onderhouden en het eventueel ontmantelen van een inrichting of een onderdeel ervan, met inbegrip van de toepasselijke productnormen en de bij de betrokken beroepscategorieën algemeen aanvaarde regels van goed vakmanschap.
Worden in elk geval beschouwd als code van goede praktijk:
a. de toepasselijke bepalingen in de Belgische wetten, decreten en besluiten,
b. de Belgische normen,
c. de normen uitgegeven door het Comité Européen de Normalisation (C.E.N.),
d. de normen uitgegeven door de Vlaamse Instelling voor Technologisch Onderzoek (VITO),
e. de normen uitgegeven door de International Organisation for Standardisation (I.S.O.),
f. de regels uitgegeven door de erkende controle-instellingen of de milieudeskundigen, erkend in de toepasselijke disciplines,
g. de regels uitgegeven door de constructeurs of verdelers van installaties of onderdelen ervan;
in geval van onderlinge tegenstrijdigheden is bovenvermelde volgorde bepalend;
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-9cc7bd580decffd86f33ddef (cited by lk-7016b71a-2f4a-42a2-af92-000000000075)

```text
- "Milieutechnische eenheid": verschillende ingedeelde inrichtingen, met inbegrip van hun exploitatieterrein en de overige onroerende goederen waarmee zij verbonden zijn, die als een geheel moeten worden beschouwd met het oog op het beoordelen van het nadeel dat zij kunnen berokkenen aan mens of milieu.
Een gegeven dat kan wijzen op de aanwezigheid van een milieutechnische eenheid is de onderlinge geografische, materiële of operationele samenhang van inrichtingen, die gepaard gaat met een relatieve afscheiding van het geheel van deze inrichtingen ten opzichte van andere inrichtingen.
Het feit dat verschillende inrichtingen een verschillend eigendomsstatuut hebben, belet niet dat zij een milieutechnische eenheid kunnen vormen.
- "bestaande ingedeelde inrichting": tenzij anders in de bepalingen (met inbegrip van de andere definities) van dit besluit vermeld, de ingedeelde inrichtingen of onderdelen van ingedeelde inrichtingen:
- waarvoor de exploitatie op 1 januari 1993 was vergund, of waarvoor vóór 1 september 1991 een vergunningsaanvraag is ingedien;
- of, die op 1 januari 1993 in bedrijf zijn gesteld, vóór 1 september 1991 niet vergunningsplichtig waren, en waarvoor voor 1 maart 1993 een vergunningsaanvraag is ingediend;
- of, wanneer het in de derde klasse ingedeelde inrichtingen betreft, die op 1 januari 1993 in bedrijf zijn gesteld en waarvoor de melding gebeurde voor 1 maart 1993;
- of, die op 1 januari 1993 niet ingedeeld waren, en het tengevolge een wijziging van of aanvulling op de indelingslijst nadien wel werden of worden, en die op dat ogenblik reeds in uitbating of gebruik waren of zijn.
- "nieuwe ingedeelde inrichting":
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-7c8c3e4088f66bbb9c889cb8 (context by lk-7016b71a-2f4a-42a2-af92-000000000075)

```text
§ 1 ingedeelde inrichtingen die niet beantwoorden aan de criteria terzake "bestaande inrichtingen",
```

### flemish-vlarem-ii-annex-1-rubrics-21-29-2026-11-03 p-85ed4066c947e53e8adb5d7c (context by lk-7016b71a-2f4a-42a2-af92-000000000075)

```text
25.2. | 2° | a) | | | meer dan 200 kW tot en met 1000 kW, als de inrichting volledig is gelegen in een industriegebied | | | | | 2 | | | | B
25.2. | 2° | b) | | | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | | | 2 | | | | B
25.2. | 3° | a) | | | meer dan 1000 kW, als de inrichting volledig is gelegen in een industriegebied | | | | | 1 | | B | M2 | B
25.2. | 3° | b) | | | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | | | 1 | | B | M2 | B
25.3. | opslagplaatsen voor niet-gelooide huiden, met uitzondering van de opslagplaatsen, vermeld in rubriek 48, met een capaciteit van meer dan 10 ton | | | | | | | | | 2 | T
25.4. | opslagplaatsen van niet-behandelde haren, veren of dons, met uitzondering van de opslagplaatsen, vermeld in rubriek 48, met een capaciteit van meer dan 1 ton | | | | | | | | | 2 | T
25.5. | inrichtingen voor het mechanisch vervaardigen van artikelen uit leder met een geïnstalleerde totale drijfkracht van:
25.5. | 1° | a) | | | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | | | | | 3
25.5. | 1° | b) | | | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | | | 3
25.5. | 2° | a) | | | meer dan 200 kW, als de inrichting volledig is gelegen in een industriegebied | | | | | 2 | | N
25.5. | 2° | b) | | | meer dan 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | | | 2
26. | Lijmen en niet voor consumptie bestemde gelatine
26.1. | inrichtingen voor het bereiden van lijmen met een geïnstalleerde totale drijfkracht van:
26.1. | 1° | a) | | | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | | | | | 3 | | | | A
26.1. | 1° | b) | | | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | | | 3 | | | | A
26.1. | 2° | a) | | | meer dan 200 kW tot en met 1000 kW, als de inrichting volledig is gelegen in een industriegebied | | | | | 2 | | | | B
26.1. | 2° | b) | | | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | | | 2 | | | | B
26.1. | 3° | a) | | | meer dan 1000 kW, als de inrichting volledig is gelegen in een industriegebied | | | | | 1 | | A | M2 | B
26.1. | 3° | b) | | | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | | | 1 | | A | M2 | B
26.2. | opslagplaatsen voor lijmen en niet voor consumptie bestemde gelatine, met uitzondering van de opslagplaatsen, vermeld in rubriek 48, van meer dan 10 ton | | | | | | | | | 2 | T | | | A
```

### flemish-vlarem-ii-annex-1-rubrics-21-29-2026-11-03 p-88669e4c6c96039907cee8b6 (cited by lk-7016b71a-2f4a-42a2-af92-000000000075)

```text
26.3. | inrichtingen voor de productie van gelatine en osseïne met een geïnstalleerde totale drijfkracht van:
26.3. | 1° | a) | | | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | | | | | 3 | | | | A
26.3. | 1° | b) | | | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | | | 3 | | | | A
26.3. | 2° | a) | | | meer dan 200 kW tot en met 1000 kW, als de inrichting volledig is gelegen in een industriegebied | | | | | 2 | | | | B
26.3. | 2° | b) | | | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | | | 2 | | | | B
26.3. | 3° | a) | | | meer dan 1000 kW, als de inrichting volledig is gelegen in een industriegebied | | | | | 1 | M | A | M2 | B
26.3. | 3° | b) | | | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | | | 1 | M | A | M2 | B
27. | Lucifers, toortsen en analoge producten
27.1. | inrichtingen voor het vervaardigen van lucifers, toortsen en analoge producten | | | | | | | | | 2 | T | B | | O
27.2. | opslagplaatsen voor lucifers, toortsen en analoge producten, met uitzondering van de opslagplaatsen, vermeld in rubriek 48, vanaf 1 ton | | | | | | | | | 2
28. | Mest of meststoffen
28.1. | kunstmest
28.1. | a) | productie van fosfaatmeststoffen, superfosfaten, fosforzuren en technische fosfaten met een geïnstalleerde totale drijfkracht van:
28.1. | a) | 1° | | | 5 kW tot en met 200 kW | | | | | 2 | | | | A
28.1. | a) | 2° | | | meer dan 200 kW | | | | | 1 | M | A | M2 | B
28.1. | b) | productie van stikstofmeststoffen met een geïnstalleerde totale drijfkracht van:
28.1. | b) | 1° | | | 5 kW tot en met 200 kW | | | | | 2 | | | | A
28.1. | b) | 2° | | | meer dan 200 kW | | | | | 1 | M | A | M2 | B
28.1. | c) | productie van samengestelde meststoffen met een geïnstalleerde totale drijfkracht van:
28.1. | c) | 1° | | | 5 kW tot en met 200 kW | | | | | 2 | | | | A
```

### flemish-vlarem-ii-annex-1-rubrics-21-29-2026-11-03 p-b963a884e940e8a68df37c88 (cited by lk-7016b71a-2f4a-42a2-af92-000000000075)

```text
28.1. | c) | 2° | | | meer dan 200 kW | | | | | 1 | M | A | M2 | B
28.1. | d) | productie, verbonden aan of verwant met de productie, vermeld in subrubriek a), b) of c), die wegens haar speciale of afwijkende karakter er niet mee gelijkgesteld kan worden, met een geïnstalleerde totale drijfkracht van:
28.1. | d) | 1° | | | 5 kW tot en met 200 kW | | | | | 2 | | | | A
28.1. | d) | 2° | | | meer dan 200 kW | | | | | 1 | M | A | M2 | B
28.1. | e) | inrichtingen voor het behandelen en verpakken van kunstmest met een geïnstalleerde drijfkracht van meer dan 5 kW | | | | | | | | 2
28.1. | f) | andere opslagplaatsen van kunstmest dan de opslagplaatsen, vermeld in rubriek 17 en 48, met een opslagcapaciteit van:
28.1. | f) | 1° | | | meer dan 20 ton tot en met 100 ton | | | | | 3
28.1. | f) | 2° | | | meer dan 100 ton | | | | | 2
28.2. | opslagplaats van dierlijke mest Uitzondering: De opslag van vaste dierlijke mest of andere meststoffen op landbouwgrond in agrarisch gebied is niet ingedeeld, als voldaan is aan de volgende voorwaarden: • de meststof is opgeslagen om te worden uitgespreid op het perceel waarop de mest opgeslagen is; • de afstand tot de perceelsgrens en oppervlaktewater bedraagt ten minste 10 meter; • de afstand tot woningen van derden bedraagt ten minste 100 meter. De opslag van vaste dierlijke mest: 1) is verboden in de periode van 16 november tot en met 15 januari; 2) gebeurt maximaal gedurende twee maanden vóór het spreiden.
28.2. | a) | in een ander gebied dan woongebieden met landelijk karakter en agrarische gebieden:
28.2. | a) | 1° | | | van 2 m3 tot en met 10 m3 | | | | | 3
28.2. | a) | 2° | | | van meer dan 10 m3 tot en met 100 m3 | | | | | 2 | T | N
28.2. | a) | 3° | | | van meer dan 100 m3 tot en met 500 m3 | | | | | 2 | | N
28.2. | | 4° | | | van meer dan 500 m3 | | | | | 1 | | N
28.2. | b) | in een woongebied met een landelijk karakter:
28.2. | b) | 1° | | | van 5 m3 tot en met 100 m3 | | | | | 3
28.2. | b) | 2° | | | van meer dan 100 m3 tot en met 1000 m3 | | | | | 2 | T | N
28.2. | b) | 3° | | | van meer dan 1000 m3 | | | | | 1 | | N
28.2. | c) | in een agrarisch gebied:
28.2. | c) | 1° | | | van 10 m3 tot en met 5000 m3 | | | | | 3
```

### flemish-vlarem-ii-annex-1-rubrics-21-29-2026-11-03 p-e124f6fbafc4cc1bfc6c1c48 (context by lk-7016b71a-2f4a-42a2-af92-000000000075)

```text
28.2. | c) | 2° | | | van meer dan 5000 m3 | | | | | 2 | | N
28.3. | inrichtingen waar dierlijke mest bewerkt of verwerkt wordt, met uitzondering van de inrichtingen voor de bewerking of verwerking van dierlijke mest als vermeld in rubriek 9.3 tot en met 9.8, met een bewerkings- of verwerkingscapaciteit op jaarbasis van:
28.3. | a) | 2 ton tot en met 1000 ton mest | | | | | | | | 2
28.3. | b) | 1000 ton tot en met 25.000 ton mest | | | | | | | | 1 | | | | B
28.3. | c) | meer dan 25.000 ton mest | | | | | | | | 1 | | B | M2 | B
28.4 | Opslagplaats van andere meststoffen
28.4 | a) | in een gebied ander dan vermeld in b) en c):
28.4 | | 1° van 2 m3 tot en met 10 m3 | | | | | | | | 3
28.4 | | 2° van meer dan 10 m3 tot en met 100 m3 | | | | | | | | 2 | T | N
28.4 | | 3° van meer dan 100 m3 | | | | | | | | 1 | | N
28.4 | b) | In een woongebied met een landelijk karakter
28.4 | | 1° van 5 m3 tot en met 100 m3 | | | | | | | | 3
28.4 | | 2° van meer dan 100 m3 tot en met 1.000 m3 | | | | | | | | 2 | T | N
28.4 | | 3° van meer dan 1.000 m3 | | | | | | | | 1 | | N
28.4 | c) | In een agrarisch gebied of een industriegebied
28.4 | | 1° van 10 m3 tot en met 5.000 m3 | | | | | | | | 3
28.4 | | 2° van meer dan 5.000 m3 | | | | | | | | 2 | | N
28.5 | De biologische verwerking van mest met een verwerkingscapaciteit van meer dan 75 ton per dag | | | | | | | | | 1 | X | B | M1
29. | Metalen (zie ook rubriek 20.2) uitzondering: Het mechanisch, thermisch of fysisch bewerken van metaal, alsook het stralen met zand of andere producten, gekoppeld aan de uitvoering van eigenlijke bouw- of sloopwerken, is niet in deze rubriek ingedeeld.
29.1. | ertsen:
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-b795208b3df5d4c73e2e99c4 (context by lk-7016b71a-2f4a-42a2-af92-000000000075)

```text
5.23.0.1. (... - ...)
5.23.1.1.
5.23.1.1. (01/10/2019 - ...)
5.23.1.2.
5.23.1.2. (05/09/2016 - ...)
HOOFDSTUK 5.24. LABORATORIA
5.24.0.1.
5.24.0.1. (04/10/2014 - ...)
5.24.0.2.
5.24.0.2. (04/10/2014 - ...)
HOOFDSTUK 5.25. LEDER
5.25.0.1.
5.25.0.1. (04/10/2014 - ...)
5.25.0.2.
5.25.0.2. (04/10/2014 - ...)
5.25.0.3.
5.25.0.3. (05/09/2016 - ...)
HOOFDSTUK 5.26. LIJMEN EN NIET VOOR CONSUMPTIE BESTEMDE GELATINE
5.26.0.1.
5.26.0.1. (04/10/2014 - ...)
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-213af1c792fb42dbff335d6d (cited by lk-7016b71a-2f4a-42a2-af92-000000000075)

```text
5.26.0.2.
5.26.0.2. (... - ...)
5.26.0.3.
5.26.0.3. (04/10/2014 - ...)
HOOFDSTUK 5.27. LUCIFERS, TOORTSEN EN ANALOGE PRODUKTEN
5.27.0.1.
5.27.0.1. (... - ...)
HOOFDSTUK 5.28. MINERALE MESTSTOFFEN EN DIERLIJKE MEST
Afdeling 5.28.1. Minerale meststoffen
5.28.1.1.
5.28.1.1. (... - ...)
5.28.1.2.
5.28.1.2. (... - ...)
5.28.1.3.
5.28.1.3. (19/04/2013 - ...)
5.28.1.4.
5.28.1.4. (19/04/2013 - ...)
5.28.1.5.
5.28.1.5. (19/04/2013 - ...)
5.28.1.6.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-4ca6e91538f6df65f8d0892a (context by lk-7016b71a-2f4a-42a2-af92-000000000075)

```text
5.28.1.6. (04/10/2014 - ...)
5.28.1.7.
5.28.1.7. (04/10/2014 - ...)
Afdeling 5.28.2. Dierlijke mest
Toepassingsgebied
5.28.2.1.
5.28.2.1. (04/10/2014 - ...)
Verbods- en afstandsregels
5.28.2.2.
5.28.2.2. (04/10/2014 - ...)
Uitvoering opslagplaatsen
5.28.2.3.
5.28.2.3. (01/10/2019 - ...)
[Afdeling 5.28.3. Bewerking en verwerking van dierlijke mest (verv. B.V.R. 19 september 2000, art. 20)]
[Onderafdeling 5.28.3.1. Toepassingsgebied (ing. B.V.R. 19 januari 1999, art. 167)]
5.28.3.1.1.
5.28.3.1.1. (04/10/2014 - ...)
[Onderafdeling 5.28.3.2. De aanvaarding van dierlijke mest en nutriëntenstroom (ing. B.V.R. 19 januari 1999, art. 167)]
5.28.3.2.1.
5.28.3.2.1. (23/02/2017 - ...)
```

### flemish-vlarem-ii-1995 p-92279ebd0cde43d48ec0d600 (context by lk-7016b71a-2f4a-42a2-af92-000000000076, lk-7953be96-c2a1-4493-9fe3-1bf7d62ad7b9, lk-9015a31a-d351-4358-b66c-825f6ded6318, lk-cfe8dc50-db35-4c86-9f4f-1ce421eb1975)

```text
ART. 5.36.0.2. (vanaf )
```

### flemish-vlarem-ii-1995 p-7129ccafae14db76a2b47a44 (cited by lk-7016b71a-2f4a-42a2-af92-000000000076, lk-7953be96-c2a1-4493-9fe3-1bf7d62ad7b9, lk-9015a31a-d351-4358-b66c-825f6ded6318, lk-cfe8dc50-db35-4c86-9f4f-1ce421eb1975)

```text
§ 1. In de lokalen waarin rubber of rub­beren voor­werpen worden opge­slagen is het ver­boden wand- en plafondbedekking uit te voeren in licht brandba­re materialen, of materialen die bij brand giftige gassen afgeven.
Het gebruik van poreuze materialen is slechts toege­laten wanneer deze zelfdovend zijn (NBN S21 - 203 categorie AO). Een attest, afgeleverd door een des­kundige, de leverancier of de installateur, dient door de exploitant ter inzage gehouden van de toezicht­houden­de ambtenaar.
```

### flemish-vlarem-ii-1995 p-f4c6e7add427974e0a8752f5 (context by lk-7016b71a-2f4a-42a2-af92-000000000076, lk-7953be96-c2a1-4493-9fe3-1bf7d62ad7b9, lk-9015a31a-d351-4358-b66c-825f6ded6318, lk-cfe8dc50-db35-4c86-9f4f-1ce421eb1975)

```text
§ 2. Onverminderd de bepalingen van het Algemeen Reglement op de Elektri­sche Instal­laties dienen de elektrische installaties van de inrichting re­gelmatig gecontroleerd door een ter zake bevoegde deskun­dige. De desbe­treffende keuringsat­tes­ten worden door de exploitant ter inzage gehou­den van de toe­zicht­hou­den­de ambtenaar.
```

### flemish-vlarem-ii-1995 p-440a23799222a08235b5ab85 (context by lk-7953be96-c2a1-4493-9fe3-1bf7d62ad7b9, lk-9015a31a-d351-4358-b66c-825f6ded6318, lk-cfe8dc50-db35-4c86-9f4f-1ce421eb1975)

```text
ART. 5.30.1.1. (vanaf )
[De bepalingen van deze afdeling zijn van toepassing op de inrichtingen bedoeld in de sub-rubrieken 20.3.5, 30.2.1° en 30.9 van de indelingslijst. (verv. B.V.R. 21 maart 2003, art. 4, I: 11 augustus 2003) ]
```

### flemish-vlarem-ii-1995 p-03bb45cd283eda9c97502b53 (cited by lk-7953be96-c2a1-4493-9fe3-1bf7d62ad7b9, lk-9015a31a-d351-4358-b66c-825f6ded6318, lk-cfe8dc50-db35-4c86-9f4f-1ce421eb1975)

```text
ART. 5.36.0.1. (vanaf )
De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in rubriek 36 van de indelingslijst.
```

### flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03 p-a969a7b615e4aa654c03e17e (context by lk-7953be96-c2a1-4493-9fe3-1bf7d62ad7b9, lk-9015a31a-d351-4358-b66c-825f6ded6318, lk-cfe8dc50-db35-4c86-9f4f-1ce421eb1975)

```text
33.4. | opslag van papierdeeg, papier, karton en van waren uit papier en karton, met uitzondering van de opslag, vermeld in rubriek 48, met een capaciteit van : Uitzondering : bibliotheken en klassementen zijn niet in deze rubriek ingedeeld.
33.4. | 1° | | | | als de inrichting volledig is een industriegebied ligt
33.4. | 1° | | | | a) | | | meer dan 20 ton tot en met 200 ton in een lokaal | | | | 3
33.4. | 1° | | | | b) | | | meer dan 200 ton tot en met 800 ton in openlucht | | | | 3
33.4. | 1° | | | | c) | | | meer dan 200 ton in een lokaal | | | | 2 | T
33.4. | 1° | | | | d) | | | meer dan 800 ton in openlucht | | | | 2 | T
33.4. | 2° | | | | als de inrichting volledig of gedeeltelijk in een ander gebied dan een industriegebied ligt
33.4. | 2° | | | | a) | | | meer dan 10 ton tot en met 20 ton in een lokaal | | | | 3
33.4. | 2° | | | | b) | | | meer dan 100 ton tot en met 200 ton in openlucht | | | | 3
| | | | | c) | | | meer dan 20 ton in een lokaal | | | | 2 | T
| | | | | d) | | | meer dan 200 ton in openlucht | | | | 2 | T
34. | Reinigingsmiddelen (zepen, detergenten of soortgelijke producten) en poetsmiddelen
34.1. | zeepziederijen en inrichtingen die grondstoffen vervaardigen voor de producten van oppervlakteactieve stoffen of verwerken voor technische doeleinden met een geïnstalleerde totale drijfkracht van:
34.1. | 1° | | a) | | | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | | | | | | 3
34.1. | 1° | | b) | | | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | | | | 3
34.1. | 2° | | a) | | | meer dan 200 kW tot en met 1000 kW, als de inrichting volledig is gelegen in een industriegebied | | | | | | 2 | M
34.1. | 2° | | b) | | | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | | | | 2 | M
34.1. | 3° | | a) | | | meer dan 1000 kW, als de inrichting volledig is gelegen in een industriegebied | | | | | | 1 | M | A | M2
34.1. | 3° | | b) | | | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | | | | 1 | M | A | M2
34.2. | inrichtingen voor het bereiden en verpakken van reinigingsmiddelen en poetsmiddelen met een geïnstalleerde totale drijfkracht van:
```

### flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03 p-1d36e56dc9d1e611c8d8e99e (cited by lk-7953be96-c2a1-4493-9fe3-1bf7d62ad7b9, lk-9015a31a-d351-4358-b66c-825f6ded6318, lk-cfe8dc50-db35-4c86-9f4f-1ce421eb1975)

```text
34.2. | 1° | | a) | | | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | | | | | | 3 | | | | O
34.2. | 1° | | b) | | | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | | | | 3 | | | | O
34.2. | 2° | | a) | | | meer dan 200 kW tot en met 1000 kW, als de inrichting volledig is gelegen in een industriegebied | | | | | | 2 | M | | | A
34.2. | 2° | | b) | | | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | | | | 2 | M | | | A
34.2. | 3° | | a) | | | meer dan 1000 kW, als de inrichting volledig is gelegen in een industriegebied | | | | | | 1 | M | A | M2 | B
34.2. | 3° | | b) | | | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | | | | 1 | M | A | M2 | B
34.3. | opslagplaatsen voor reinigingsmiddelen en poetsmiddelen met een capaciteit van meer dan 10 ton, met uitzondering van de opslagplaatsen, vermeld in 17 en 48 | | | | | | | | | | | 2 | | | | O
35. | Rouwkamers
35. | waar regelmatig, langer dan 24 uur, overleden personen worden geplaatst in afwachting van begraving of verassing | | | | | | | | | | | 2
36. | Rubber (rubber en andere elastomeren)
36.1. | inrichtingen voor het vervaardigen van synthetische rubber | | | | | | | | | | | 1 | M | A | M2 | B
36.2. | Bandenfabrieken | | | | | | | | | | | 1 | M | A | M2 | A
36.3. | inrichtingen voor het vervaardigen en behandelen van producten op basis van elastomeren:
36.3. | 1° | | met een geïnstalleerde totale drijfkracht:
36.3. | 1° | | a) | | | 1) | | | | | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | 3
36.3. | 1° | | a) | | | 2) | | | | | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3
36.3. | 1° | | b) | | | 1) | | | | | meer dan 200 kW, als de inrichting volledig is gelegen in een industriegebied | 2 | M | | | A
36.3. | 1° | | b) | | | 2) | | | | | meer dan 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 2 | M | | | A
36.3. | 2° | | [...]
36.4. | opslagplaatsen voor rubber en voor rubberen voorwerpen, met uitzondering van de opslagplaatsen, vermeld in rubriek 48, met een capaciteit van:
```

### flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03 p-8c8f4a37d3cee0bcfccd9a14 (cited by lk-7953be96-c2a1-4493-9fe3-1bf7d62ad7b9, lk-9015a31a-d351-4358-b66c-825f6ded6318, lk-cfe8dc50-db35-4c86-9f4f-1ce421eb1975)

```text
36.4. | 1° meer dan 10 ton in een lokaal | | | | | | | | | | | 2 | T
36.4. | 2° meer dan 100 ton in openlucht | | | | | | | | | | | 2 | T
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-39b336b16847afda14b7141e (context by lk-7953be96-c2a1-4493-9fe3-1bf7d62ad7b9, lk-9015a31a-d351-4358-b66c-825f6ded6318, lk-cfe8dc50-db35-4c86-9f4f-1ce421eb1975)

```text
5.33.1.2.
5.33.1.2. (04/10/2014 - ...)
5.33.1.3.
5.33.1.3. (04/10/2014 - ...)
HOOFDSTUK 5.34. REINIGINGSMIDDELEN EN POETSMIDDELEN
5.34.0.1.
5.34.0.1. (... - ...)
HOOFDSTUK 5.35. ROUWKAMERS
Afdeling 5.35.1. Algemene bepalingen
5.35.1.1.
5.35.1.1. (... - ...)
5.35.1.2.
5.35.1.2. (05/03/2010 - ...)
5.35.1.3.
5.35.1.3. (23/02/2017 - ...)
5.35.1.4.
5.35.1.4. (... - ...)
Afdeling 5.35.2. Rouwkamers waar geen balseming wordt toegepast
5.35.2.1.
5.35.2.1. (... - ...)
```

