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
  "seconds": 11.0,
  "detail": "run by the remote factory executor at 451198054bfc6a2d44c4738fe9e9a695e64d15a3"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.1,
  "detail": "run by the remote factory executor at 451198054bfc6a2d44c4738fe9e9a695e64d15a3"
 }
]
```

## lk-9eb3f3e0-7489-40fe-ab2b-99a7ba09eb12

- inputSha256: `49cabc5f05933def7d2e2f9bea51212d4df16cb4dc50b1c5dcdcf3e434681348`
- dependencyDigests: `{}`
- passages: flemish-enforcement-framework-decree-2023/p-1d3f4089f3b7895d549a4867 (context), flemish-enforcement-framework-decree-2023/p-a16c32852eed0d0c7bb4d2af (cited), flemish-enforcement-framework-decree-2023/p-fa2b8a9d6214ac207c3e5925 (context), flemish-enforcement-framework-decree-2023/p-3ef2416e7e6f31b79f75d3f7 (context), flemish-enforcement-framework-decree-2023/p-0684d32fe3afaa69f10edd69 (cited), flemish-enforcement-framework-decree-2023/p-c1c60852399454e8235df631 (context), flemish-enforcement-framework-decree-2023-codex/p-01f5ed32816bd788b6dd5a5f (context), flemish-enforcement-framework-decree-2023-codex/p-f4c9967f12bc5cbefc9dedc0 (cited), flemish-enforcement-framework-decree-2023-codex/p-bf4f62768b9fd35662cb40c0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9eb3f3e0-7489-40fe-ab2b-99a7ba09eb12","kind":"prohibition","title":"Flemish enforcement decree art. 59 § 2: a public restoration measure in a final decision excludes a new public restoration measure for the same public damage, unless it is no longer current or has been revoked","jurisdiction":"BE-VLG","evidence":[{"id":"e1","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-a16c32852eed0d0c7bb4d2af","quote":"Een publieke herstelmaatregel die met toepassing van dit hoofdstuk in een definitieve beslissing is opgelegd"},{"id":"e2","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-a16c32852eed0d0c7bb4d2af","quote":"sluit het opleggen van een nieuwe publieke herstelmaatregel voor dezelfde publieke schade uit, tenzij de maatregel niet langer actueel is of is herroepen."},{"id":"e3","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-0684d32fe3afaa69f10edd69","quote":"Dit decreet is volledig of gedeeltelijk van toepassing op Vlaamse regelgeving als dat bij decreet wordt bepaald en conform de voorwaarden die bepaald zijn in dat voormelde decreet."},{"id":"e4","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-a16c32852eed0d0c7bb4d2af","quote":"In het eerste lid wordt verstaan onder een definitieve beslissing: een beslissing die niet meer vatbaar is voor een georganiseerd administratief beroep of een jurisdictioneel beroep."},{"id":"e5","sourceId":"flemish-enforcement-framework-decree-2023-codex","passageId":"p-f4c9967f12bc5cbefc9dedc0","versionId":"1483348","versionStart":"2023-09-08","quote":"De regels in deze paragraaf verhinderen nooit dat dezelfde publieke herstelmaatregel die in een definitieve rechterlijke of bestuurlijke beslissing is opgelegd voor dezelfde schade, bijkomend wordt opgelegd aan andere overtreders die voorheen niet zijn vervolgd."}],"actor":{"text":"Authorities and courts that impose public restoration measures; the text names no specific actor.","evidenceIds":["e1"]},"action":{"text":"May not impose a new public restoration measure for the same public damage once such a measure has been imposed in a final decision.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The decree applies to a body of Flemish regulation only where another decree says so, in full or in part and under the conditions of that decree (art. 3).","evidenceIds":["e3"]},{"text":"A final decision is one that is no longer open to an organised administrative appeal or a judicial appeal.","evidenceIds":["e4"]}],"exceptions":[{"text":"The measure is no longer current or has been revoked.","evidenceIds":["e2"]},{"text":"The same measure may still be imposed for the same damage on other offenders who were not prosecuted before.","evidenceIds":["e5"]}],"limitations":["Research package(s) rq-04c89736bd9f1c398f1b09faaf38d46d, rq-6bbccecc1b253002cb5175f4b72d7b49, rq-bd59536a23915fc452b179c4719fec67. Sources: archived Justel consolidated Dutch text of the Flemish framework decree of 14 July 2023 on the enforcement of Flemish regulation (Kaderdecreet Vlaamse Handhaving; decree, LEGISLATION; title block: published 29 August 2023, in force 8 September 2023, text updated to 12 June 2026) and, where cited, the Codex Vlaanderen consolidated JSON of the same decree (publisher article-version IDs and dates are metadata, not verified). Passages headed 'TOEKOMSTIG RECHT' in Justel carry the amendments of the decree of 5 June 2026 with entry into force 8 September 2026 per their footnotes.","Current applicability and effective period are unverified beyond the archived footnotes and Codex version dates; check the authentic publication, the implementing decrees and the sectoral decree that declares this framework applicable. No executable rule; empty collections do not imply absence.","The records on Flemish rules that have been brought under this decree were not checked (environment, spatial planning, soil, waste, energy, heritage).","Split on 23 December 2026 from lk-54c4cbd5-6d6e-4f8f-96f2-c5cbed3e26c9; this record states only no new measure for the same public damage (art. 59 § 2).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-54c4cbd5-6d6e-4f8f-96f2-c5cbed3e26c9","evidenceIds":["e1"],"note":"Atomic successor: no new measure for the same public damage (art. 59 § 2)."}]}
```

## lk-b15bcd95-535b-48bd-ac98-e3e40787157f

- inputSha256: `f6b5d94bf95f10d243bc2c26ab98dbee5e28d04efbd5a1fbd5dbde32fc3cecf9`
- dependencyDigests: `{}`
- passages: flemish-enforcement-framework-decree-2023/p-071af930883186021b691e8e (context), flemish-enforcement-framework-decree-2023/p-9489bb6cd8d0c765abaf18f9 (cited), flemish-enforcement-framework-decree-2023/p-8ad028c2358a19d2bf23bbd3 (cited), flemish-enforcement-framework-decree-2023-codex/p-d5de12d4d3637dd78f7be3d8 (context), flemish-enforcement-framework-decree-2023-codex/p-312d253755cc6238d8305d57 (cited), flemish-enforcement-framework-decree-2023-codex/p-1460e0416ba8b3f8fc8df6c6 (context), flemish-enforcement-framework-decree-2023-codex/p-3e146d2c0b39da5dd3c4bf19 (context), flemish-enforcement-framework-decree-2023-codex/p-472dcd8922df03d2271ab223 (cited), flemish-enforcement-framework-decree-2023-codex/p-7be479cfd700c6b8340abbb3 (context), flemish-enforcement-framework-decree-2023/p-3ef2416e7e6f31b79f75d3f7 (context), flemish-enforcement-framework-decree-2023/p-0684d32fe3afaa69f10edd69 (cited), flemish-enforcement-framework-decree-2023/p-c1c60852399454e8235df631 (context), flemish-enforcement-framework-decree-2023/p-d4a3d6d6e0f57389e397ebd0 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b15bcd95-535b-48bd-ac98-e3e40787157f","kind":"prohibition","title":"Flemish enforcement decree arts. 18 and 19: supervisors may enter any place day or night, but need prior written consent or a police judge's warrant for inhabited spaces, and prior consent or such a warrant for an IT system","jurisdiction":"BE-VLG","evidence":[{"id":"e1","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-9489bb6cd8d0c765abaf18f9","quote":"hebben toezichthouders het recht om bij dag en bij nacht, zonder voorafgaande aankondiging, elke plaats, met inbegrip van vervoermiddelen, vrij te betreden. Bij het betreden van bedrijfsruimten nemen de toezichthouders de interne en externe veiligheidsprocedures in acht."},{"id":"e2","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-9489bb6cd8d0c765abaf18f9","quote":"Betreding is alleen mogelijk tussen 5 uur en 21 uur"},{"id":"e3","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-9489bb6cd8d0c765abaf18f9","quote":"De bedrijfsruimten worden gelijkgesteld met bewoonde ruimtes als vermeld in het eerste lid, als de daar ontwikkelde activiteiten een privékarakter vertonen."},{"id":"e5","sourceId":"flemish-enforcement-framework-decree-2023-codex","passageId":"p-312d253755cc6238d8305d57","versionId":"1483307","versionStart":"2023-09-08","quote":"De politierechter bepaalt de geldigheidsduur van de machtiging, vermeld in het eerste lid, 2°, die niet langer mag zijn dan één maand."},{"id":"e6","sourceId":"flemish-enforcement-framework-decree-2023-codex","passageId":"p-472dcd8922df03d2271ab223","versionId":"1483308","versionStart":"2023-09-08","quote":"Voordat het onderzoek wordt aangevat, wordt elke externe verbinding van dat informaticasysteem verhinderd."},{"id":"e7","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-9489bb6cd8d0c765abaf18f9","quote":"1° de persoon die het werkelijk genot heeft van de ruimte, heeft er voorafgaandelijk en schriftelijk toestemming voor gegeven;"},{"id":"e8","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-0684d32fe3afaa69f10edd69","quote":"Dit decreet is volledig of gedeeltelijk van toepassing op Vlaamse regelgeving als dat bij decreet wordt bepaald en conform de voorwaarden die bepaald zijn in dat voormelde decreet."},{"id":"e9","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-9489bb6cd8d0c765abaf18f9","quote":"§ 3. De toezichthouder heeft altijd toegang tot bewoonde ruimtes als dat noodzakelijk is om dringende redenen bij nakend onheil of bij ramp."},{"id":"e10","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-9489bb6cd8d0c765abaf18f9","quote":"2° de politierechter heeft daarvoor vooraf een machtiging tot betreding verleend."},{"id":"e11","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-8ad028c2358a19d2bf23bbd3","quote":"Het nemen van toegang tot een informaticasysteem in het kader van de uitoefening van toezichtrechten is, bij gebreke aan de voorafgaande toestemming van de verantwoordelijke voor het informaticasysteem, onderworpen aan de machtiging van de politierechter, bedoeld in artikel 18, § 2."}],"actor":{"text":"Supervisor.","evidenceIds":["e1"]},"action":{"text":"May enter any place, including vehicles, day or night without prior notice, and observes the internal and external safety procedures of business premises. Has access to inhabited spaces only with the prior written consent of the person who actually uses the space, or with a prior warrant of the police judge. Access to an IT system requires the prior consent of the person responsible for it, or the police judge's warrant; art. 19 does not require that consent to be in writing.","evidenceIds":["e1","e7","e10","e11"]},"conditions":[{"text":"The decree applies to a body of Flemish regulation only where another decree says so, in full or in part and under the conditions of that decree (art. 3).","evidenceIds":["e8"]},{"text":"Business premises count as inhabited spaces when the activities there are private in nature.","evidenceIds":["e3"]},{"text":"External connections of an IT system are cut off before examination.","evidenceIds":["e6"]}],"exceptions":[{"text":"A supervisor always has access to inhabited spaces where that is necessary for urgent reasons in case of imminent danger or a disaster (art. 18 § 3).","evidenceIds":["e9"]}],"timing":[{"text":"Warrant entry only between 05:00 and 21:00 unless the judge allows otherwise; warrant valid at most one month.","evidenceIds":["e2","e5"]}],"limitations":["Research package(s) rq-04c89736bd9f1c398f1b09faaf38d46d, rq-80340dbdbdf3f6437f19e1dce05c8d66. Sources: archived Justel consolidated Dutch text of the Flemish framework decree of 14 July 2023 on the enforcement of Flemish regulation (Kaderdecreet Vlaamse Handhaving; decree, LEGISLATION; title block: published 29 August 2023, in force 8 September 2023, text updated to 12 June 2026) and, where cited, the Codex Vlaanderen consolidated JSON of the same decree (publisher article-version IDs and dates are metadata, not verified). Passages headed 'TOEKOMSTIG RECHT' in Justel carry the amendments of the decree of 5 June 2026 with entry into force 8 September 2026 per their footnotes.","Scope: under article 3 the decree applies to a body of Flemish regulation only where a decree declares it applicable (arts. 25, 26 and 84 apply to all Flemish regulation; arts. 4, 6 and 77-83 when the Flemish Government so decides). Which Flemish rules relevant to construction companies (environment, spatial planning, soil, waste, energy, heritage) have been brought under it was not checked.","Articles 18 and 19. For Flie: inspectors may arrive unannounced on a site; site safety instructions still apply to them.","Current applicability and effective period are unverified beyond the archived footnotes and Codex version dates; check the authentic publication, the implementing decrees and the sectoral decree that declares this framework applicable. No executable rule; empty collections do not imply absence.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from flemish-enforcement-framework-decree-2023 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: the two consent rules are separated, § 3 is quoted and the scope rule of art. 3 is a condition."]}
```

## lk-c5ab9bf2-05cc-42a4-83d9-42f603672546

- inputSha256: `2e97f429d68cf7e881b554ed6ee65fee3db100aada44c4f9ca9a7ab68f90185f`
- dependencyDigests: `{}`
- passages: fire-safety-royal-decree-1994/p-78eef66e950c559626319777 (context), fire-safety-royal-decree-1994/p-c9132d78cf8069fe6fb3f442 (cited), fire-safety-royal-decree-1994/p-8ae280be87ceb59a7c68ba7c (cited), fire-safety-royal-decree-1994/p-b9dca0cac0892553208bed84 (context), fire-safety-royal-decree-1994/p-3263ada213a4e01118f846d1 (cited), fire-safety-royal-decree-1994/p-2b875e301a928e0600cc0a97 (context), fire-safety-royal-decree-1994/p-097bcd5d7ec882c4a7d2202b (cited), fire-safety-royal-decree-1994/p-3ef6aee48e5bf3bcc7717fc2 (cited), fire-safety-royal-decree-1994/p-926f7104e483401b3cace260 (context), fire-safety-royal-decree-1994/p-cf0feb19503e93013f112731 (cited), fire-safety-royal-decree-1994/p-82402def7f88840bbc03af64 (context), fire-safety-royal-decree-1994/p-91b384087c9ead6fedf813f5 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-c5ab9bf2-05cc-42a4-83d9-42f603672546","kind":"obligation","title":"Pneumatic pellet silo loading and bonding","jurisdiction":"BE","regulatoryIds":["REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"fire-safety-royal-decree-1994","passageId":"p-c9132d78cf8069fe6fb3f442","quote":"Bij pneumatisch vullen mag er geen sprake zijn van overdruk of onderdruk in een silo. Het is noodzakelijk om de silo uit te rusten met minstens één aansluiting voor het inblazen van de pellets en één aansluiting voor het aanzuigen."},{"id":"e2","sourceId":"fire-safety-royal-decree-1994","passageId":"p-c9132d78cf8069fe6fb3f442","quote":"De transportleidingen en hun ophangingen moeten uit staal zijn en zijn verbonden met de hoofdaardingsklem door een hoofdequipotentiale geleider overeenkomstig het Algemeen reglement op de elektrische installaties (A.R.E.I.)."},{"id":"e3","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3263ada213a4e01118f846d1","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de stookafdelingen bedoeld in het punt 5.1.2.2 van de bijlagen 2/1, 3/1 en 4/1 van dit besluit."},{"id":"e4","sourceId":"fire-safety-royal-decree-1994","passageId":"p-8ae280be87ceb59a7c68ba7c","quote":"Voor de gebouwen waarvoor de aanvraag voor de bouw werd ingediend vóór 1 juli 2022, gelden de volgende afwijkende bepalingen:"},{"id":"e5","sourceId":"fire-safety-royal-decree-1994","passageId":"p-097bcd5d7ec882c4a7d2202b","quote":"- Punten 4.5.2.2, 4.6.2, 4.6.3 en 4.7: Niet van toepassing."},{"id":"e6","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de op te richten gebouwen;"},{"id":"e7","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de uitbreidingen aan bestaande gebouwen maar beperkt tot het gedeelte van de uitbreiding."},{"id":"e8","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"De basisnormen zijn niet van toepassing op bestaande gebouwen."},{"id":"e9","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de hoge en middelhoge gebouwen waarvoor de bouwaanvraag werd ingediend vóór 26 mei 1995;"},{"id":"e10","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de lage gebouwen waarvoor de bouwaanvraag werd ingediend vóór 1 januari 1998."},{"id":"e11","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3ef6aee48e5bf3bcc7717fc2","quote":"(5)<KB 2022-05-20/16, art. 52, 010; Inwerkingtreding : 01-07-2022>"}],"actor":{"text":"Not named in the text; the requirement concerns pellet silos and their transport lines.","evidenceIds":["e1","e2"]},"action":{"text":"There may be no overpressure or underpressure in a silo during pneumatic filling. The silo must be equipped with at least one connection for blowing in the pellets and one for suction. The transport lines and their supports must be of steel and are connected to the main earthing terminal by a main equipotential conductor in accordance with the AREI.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Applies only to heating departments referred to in point 5.1.2.2 of annexes 2/1, 3/1 and 4/1 (annex 7, point 4.2); that point is archived only as an image, so which installations it covers stays unknown. Point 4.2 does not refer to industrial buildings under annex 6.","evidenceIds":["e3"]},{"text":"The annexes apply only to buildings to be constructed and to extensions of existing buildings, limited to the extension (art. 1); they do not apply to existing buildings, that is high and medium-high buildings whose building application was submitted before 26 May 1995 and low buildings whose building application was submitted before 1 January 1998.","evidenceIds":["e6","e7","e8","e9","e10"]},{"text":"The rule on overpressure and underpressure applies to pneumatic filling.","evidenceIds":["e1"]}],"exceptions":[{"text":"Point 4.6.3 does not apply to buildings whose building application was submitted before 1 July 2022 (point 4.9).","evidenceIds":["e4","e5"]}],"timing":[{"text":"Chapter 4 of annex 7 was inserted by the royal decree of 20 May 2022 (art. 52), in force from 1 July 2022; point 4.9 sets the derogations for buildings whose building application was submitted before that date.","evidenceIds":["e11"]}],"quantities":[{"text":"At least one connection for blowing in the pellets and one connection for suction.","evidenceIds":["e1"]}],"limitations":["Point 4.6.3.3.1 and 4.9; verify AREI and equipment requirements.","Annexes 1, 2/1, 3/1 and 4/1 are archived only as images, so the content of point 5.1.2.2 and the definitions of heating department (stookafdeling), boiler room (stooklokaal) and fuel storage room are UNKNOWN here. The royal decree of 20 May 2022 is not archived; its date of effect rests on the consolidation footnote. Regional rules may add requirements.","Archived text only. Verify authentic publication, applicable version, building and permit classification, referenced standards and other derogations. Not an executable rule; empty arrays do not establish absence of conditions or exceptions.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from fire-safety-royal-decree-1994 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: scope of chapter 4 (point 4.2, art. 1 and the start on 1 July 2022) is stated as conditions and timing, and each claim cites only the quotations that support it."]}
```

## lk-c5cdf1b8-5037-4f59-9128-a905f3ce4f18

- inputSha256: `a7cbd177d7479520b7bb22229cb38c65c785a1c78772a20a0ff255bde038eded`
- dependencyDigests: `{}`
- passages: flemish-enforcement-framework-decree-2023/p-bec001bd0351034ff2d3ed40 (context), flemish-enforcement-framework-decree-2023/p-fa7723ef1ea9db8565432c76 (cited), flemish-enforcement-framework-decree-2023/p-1417ddfc7bfa27768abb48a8 (cited), flemish-enforcement-framework-decree-2023/p-bf42ff51af49705fb805ac38 (context), flemish-enforcement-framework-decree-2023/p-3ef2416e7e6f31b79f75d3f7 (context), flemish-enforcement-framework-decree-2023/p-0684d32fe3afaa69f10edd69 (cited), flemish-enforcement-framework-decree-2023/p-c1c60852399454e8235df631 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c5cdf1b8-5037-4f59-9128-a905f3ce4f18","kind":"prohibition","title":"Flemish enforcement decree art. 104, first paragraph: preventing supervisors from regularly using their supervision powers is punishable (new penalty from 8 September 2026)","jurisdiction":"BE-VLG","evidence":[{"id":"e1","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-fa7723ef1ea9db8565432c76","quote":"Het verhinderen van de regelmatige inzet van toezichtrechten door toezichthouders wordt gestraft met een geldboete van 250 tot 250.000 euro."},{"id":"e2","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-1417ddfc7bfa27768abb48a8","quote":"Het verhinderen van de regelmatige inzet van toezichtrechten door toezichthouders wordt gestraft met een [1 straf van niveau 1."},{"id":"e3","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-0684d32fe3afaa69f10edd69","quote":"Dit decreet is volledig of gedeeltelijk van toepassing op Vlaamse regelgeving als dat bij decreet wordt bepaald en conform de voorwaarden die bepaald zijn in dat voormelde decreet."},{"id":"e4","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-1417ddfc7bfa27768abb48a8","quote":"(1)<DVR 2026-06-05/07, art. 86, 006; Inwerkingtreding : 08-09-2026>"},{"id":"e5","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-1417ddfc7bfa27768abb48a8","quote":"In afwijking van artikel 36, negende lid, en artikel 38, negende lid, van het Strafwetboek"},{"id":"e6","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-1417ddfc7bfa27768abb48a8","quote":"bedraagt de maximale geldboete 2.000.000 euro]1."}],"actor":{"text":"Anyone who prevents supervisors from using their powers; the text names no specific person.","evidenceIds":["e1"]},"action":{"text":"Preventing the regular use of supervision powers by supervisors is punishable.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The decree applies to a body of Flemish regulation only where another decree says so, in full or in part and under the conditions of that decree (art. 3).","evidenceIds":["e3"]}],"timing":[{"text":"The new penalty applies from 8 September 2026 (decree of 5 June 2026, art. 86).","evidenceIds":["e4"]}],"quantities":[{"text":"Before 8 September 2026: a fine of EUR 250 to 250,000.","evidenceIds":["e1"]},{"text":"From 8 September 2026: a level 1 penalty; by way of derogation from arts. 36 and 38, ninth paragraph, of the Criminal Code the maximum fine is EUR 2,000,000.","evidenceIds":["e2","e5","e6"]}],"limitations":["Research package(s) rq-d64a1211036631394c2001701637275f. Sources: archived Justel consolidated Dutch text of the Flemish framework decree of 14 July 2023 on the enforcement of Flemish regulation (Kaderdecreet Vlaamse Handhaving; decree, LEGISLATION; title block: published 29 August 2023, in force 8 September 2023, text updated to 12 June 2026) and, where cited, the Codex Vlaanderen consolidated JSON of the same decree (publisher article-version IDs and dates are metadata, not verified). Passages headed 'TOEKOMSTIG RECHT' in Justel carry the amendments of the decree of 5 June 2026 with entry into force 8 September 2026 per their footnotes.","Current applicability and effective period are unverified beyond the archived footnotes and Codex version dates; check the authentic publication, the implementing decrees and the sectoral decree that declares this framework applicable. No executable rule; empty collections do not imply absence.","The records on Flemish rules that have been brought under this decree were not checked (environment, spatial planning, soil, waste, energy, heritage).","Art. 104, second paragraph (breaking a seal) is a separate rule and is not stated here. The new Criminal Code's level 1 penalties and arts. 36 and 38 were not read; fines may be subject to surcharge decimes. For Flie: refusing an inspector access to records may fall under this offence.","Split on 23 December 2026 from lk-346b55f3-7e10-4449-9834-6ef55c25bb11; this record states only obstructing supervision (art. 104, first paragraph).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-346b55f3-7e10-4449-9834-6ef55c25bb11","evidenceIds":["e1"],"note":"Atomic successor: obstructing supervision (art. 104, first paragraph)."}]}
```

## lk-d7902175-56dc-4aeb-ae55-6ae5d501c1bf

- inputSha256: `bb417780f38376a9733d646659c42cc4385b02fc033cc79b932d976963a56e3c`
- dependencyDigests: `{}`
- passages: fire-safety-royal-decree-1994/p-b9dca0cac0892553208bed84 (context), fire-safety-royal-decree-1994/p-3263ada213a4e01118f846d1 (cited), fire-safety-royal-decree-1994/p-2b875e301a928e0600cc0a97 (cited), fire-safety-royal-decree-1994/p-78eef66e950c559626319777 (cited), fire-safety-royal-decree-1994/p-c9132d78cf8069fe6fb3f442 (context), fire-safety-royal-decree-1994/p-8ae280be87ceb59a7c68ba7c (cited), fire-safety-royal-decree-1994/p-097bcd5d7ec882c4a7d2202b (cited), fire-safety-royal-decree-1994/p-3ef6aee48e5bf3bcc7717fc2 (cited), fire-safety-royal-decree-1994/p-926f7104e483401b3cace260 (context), fire-safety-royal-decree-1994/p-cf0feb19503e93013f112731 (cited), fire-safety-royal-decree-1994/p-82402def7f88840bbc03af64 (context), fire-safety-royal-decree-1994/p-91b384087c9ead6fedf813f5 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-d7902175-56dc-4aeb-ae55-6ae5d501c1bf","kind":"obligation","title":"Gas lighter than air boiler-room ventilation placement","jurisdiction":"BE","regulatoryIds":["REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3263ada213a4e01118f846d1","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de stookafdelingen bedoeld in het punt 5.1.2.2 van de bijlagen 2/1, 3/1 en 4/1 van dit besluit."},{"id":"e2","sourceId":"fire-safety-royal-decree-1994","passageId":"p-2b875e301a928e0600cc0a97","quote":"4.5 Stooklokalen met verbrandingstoestellen met een gecumuleerd verbrandingsdebiet groter dan of gelijk aan 75 kW"},{"id":"e3","sourceId":"fire-safety-royal-decree-1994","passageId":"p-2b875e301a928e0600cc0a97","quote":"4.5.2 Stooklokalen die gevoed worden met gasvormige brandstof"},{"id":"e4","sourceId":"fire-safety-royal-decree-1994","passageId":"p-2b875e301a928e0600cc0a97","quote":"4.5.2.2 Het stooklokaal is voorzien van twee verluchtingsopeningen, één bovenaan, de andere onderaan, elk met een doorsnede van minstens 4 dm2. Deze verluchtingsopeningen verbinden het stooklokaal met de open lucht, hetzij rechtstreeks, hetzij via een kanaalstelsel. Bovendien:"},{"id":"e5","sourceId":"fire-safety-royal-decree-1994","passageId":"p-2b875e301a928e0600cc0a97","quote":"- als de brandstof lichter is dan lucht:"},{"id":"e6","sourceId":"fire-safety-royal-decree-1994","passageId":"p-2b875e301a928e0600cc0a97","quote":"- bevindt de bovenrand van de bovenste verluchtingsopening zich op minder dan 30 cm van het hoogste punt van het stooklokaal;"},{"id":"e7","sourceId":"fire-safety-royal-decree-1994","passageId":"p-78eef66e950c559626319777","quote":"- bevindt de onderrand van de onderste verluchtingsopening zich op minder dan 30 cm van het laagste punt van het stooklokaal;"},{"id":"e8","sourceId":"fire-safety-royal-decree-1994","passageId":"p-78eef66e950c559626319777","quote":"- mag het kanaal of het kanaalstelsel van de bovenste verluchtingsopening die het stooklokaal met de buitenlucht verbindt, geen neerwaartse helling hebben."},{"id":"e9","sourceId":"fire-safety-royal-decree-1994","passageId":"p-8ae280be87ceb59a7c68ba7c","quote":"Voor de gebouwen waarvoor de aanvraag voor de bouw werd ingediend vóór 1 juli 2022, gelden de volgende afwijkende bepalingen:"},{"id":"e10","sourceId":"fire-safety-royal-decree-1994","passageId":"p-097bcd5d7ec882c4a7d2202b","quote":"- Punten 4.5.2.2, 4.6.2, 4.6.3 en 4.7: Niet van toepassing.]5"},{"id":"e11","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de op te richten gebouwen;"},{"id":"e12","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de uitbreidingen aan bestaande gebouwen maar beperkt tot het gedeelte van de uitbreiding."},{"id":"e13","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"De basisnormen zijn niet van toepassing op bestaande gebouwen."},{"id":"e14","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de hoge en middelhoge gebouwen waarvoor de bouwaanvraag werd ingediend vóór 26 mei 1995;"},{"id":"e15","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de lage gebouwen waarvoor de bouwaanvraag werd ingediend vóór 1 januari 1998."},{"id":"e16","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3ef6aee48e5bf3bcc7717fc2","quote":"(5)<KB 2022-05-20/16, art. 52, 010; Inwerkingtreding : 01-07-2022>"}],"actor":{"text":"Not named in the text; the requirement concerns the ventilation openings of a gas-fuelled boiler room.","evidenceIds":["e4"]},"action":{"text":"The upper edge of the upper ventilation opening is less than 30 cm from the highest point of the boiler room, and the lower edge of the lower opening less than 30 cm from its lowest point. The duct or duct system that connects the upper opening to the outside air may not slope downward.","evidenceIds":["e5","e6","e7","e8"]},"conditions":[{"text":"Applies only to heating departments referred to in point 5.1.2.2 of annexes 2/1, 3/1 and 4/1 (annex 7, point 4.2); that point is archived only as an image, so which installations it covers stays unknown. Point 4.2 does not refer to industrial buildings under annex 6.","evidenceIds":["e1"]},{"text":"The annexes apply only to buildings to be constructed and to extensions of existing buildings, limited to the extension (art. 1); they do not apply to existing buildings, that is high and medium-high buildings whose building application was submitted before 26 May 1995 and low buildings whose building application was submitted before 1 January 1998.","evidenceIds":["e11","e12","e13","e14","e15"]},{"text":"The boiler room contains combustion appliances with a cumulative combustion input of at least 75 kW (point 4.5).","evidenceIds":["e2"]},{"text":"The boiler room is supplied with gaseous fuel (point 4.5.2).","evidenceIds":["e3"]},{"text":"The fuel is lighter than air.","evidenceIds":["e5"]}],"exceptions":[{"text":"Point 4.5.2.2 does not apply to buildings whose building application was submitted before 1 July 2022 (point 4.9).","evidenceIds":["e9","e10"]}],"timing":[{"text":"Chapter 4 of annex 7 was inserted by the royal decree of 20 May 2022 (art. 52), in force from 1 July 2022; point 4.9 sets the derogations for buildings whose building application was submitted before that date.","evidenceIds":["e16"]}],"quantities":[{"text":"Both distances: strictly less than 30 cm.","evidenceIds":["e6","e7"]},{"text":"Each opening has a cross-section of at least 4 dm².","evidenceIds":["e4"]}],"limitations":["Point 4.5.2.2; verify room geometry and gas density.","Annexes 1, 2/1, 3/1 and 4/1 are archived only as images, so the content of point 5.1.2.2 and the definitions of heating department (stookafdeling), boiler room (stooklokaal) and fuel storage room are UNKNOWN here. The royal decree of 20 May 2022 is not archived; its date of effect rests on the consolidation footnote. Regional rules may add requirements.","Archived wording only; verify authentic publication, applicable version, building and annex classification, project dates and cross-referenced standards. Not an executable rule.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from fire-safety-royal-decree-1994 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: scope of chapter 4 (point 4.2, art. 1 and the start on 1 July 2022) is stated as conditions and timing, and each claim cites only the quotations that support it."]}
```

## lk-e45f43dc-080a-4a46-acfc-40f416723c85

- inputSha256: `fc5250b63088ba9be07b23e5c1f107013a5a5aa8278860e8c07d9d76f4541a0f`
- dependencyDigests: `{}`
- passages: fire-safety-royal-decree-1994/p-78eef66e950c559626319777 (context), fire-safety-royal-decree-1994/p-c9132d78cf8069fe6fb3f442 (cited), fire-safety-royal-decree-1994/p-8ae280be87ceb59a7c68ba7c (cited), fire-safety-royal-decree-1994/p-b9dca0cac0892553208bed84 (context), fire-safety-royal-decree-1994/p-3263ada213a4e01118f846d1 (cited), fire-safety-royal-decree-1994/p-2b875e301a928e0600cc0a97 (context), fire-safety-royal-decree-1994/p-097bcd5d7ec882c4a7d2202b (cited), fire-safety-royal-decree-1994/p-3ef6aee48e5bf3bcc7717fc2 (cited), fire-safety-royal-decree-1994/p-926f7104e483401b3cace260 (context), fire-safety-royal-decree-1994/p-cf0feb19503e93013f112731 (cited), fire-safety-royal-decree-1994/p-82402def7f88840bbc03af64 (context), fire-safety-royal-decree-1994/p-91b384087c9ead6fedf813f5 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e45f43dc-080a-4a46-acfc-40f416723c85","kind":"obligation","title":"Large solid-fuel storage fire and explosion protections","jurisdiction":"BE","regulatoryIds":["REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"fire-safety-royal-decree-1994","passageId":"p-c9132d78cf8069fe6fb3f442","quote":"In brandstofopslagruimtes waarvan de capaciteit zodanig is dat de totale brandlast van de brandstofopslagruimte groter is dan 187,5 GJ :"},{"id":"e2","sourceId":"fire-safety-royal-decree-1994","passageId":"p-c9132d78cf8069fe6fb3f442","quote":"- moeten de toestellen minstens van categorie 3 zijn (toestellen die ontworpen zijn om een normaal beschermingsniveau te bieden in een omgeving die weinig waarschijnlijk explosief is en waar een dergelijk gevaar van korte duur is) overeenkomstig de ATEX-reglementering;"},{"id":"e3","sourceId":"fire-safety-royal-decree-1994","passageId":"p-c9132d78cf8069fe6fb3f442","quote":"- moeten de elektrische toestellen minstens IP 54 zijn."},{"id":"e4","sourceId":"fire-safety-royal-decree-1994","passageId":"p-c9132d78cf8069fe6fb3f442","quote":"Bovendien, moeten deze brandstofopslagruimtes toegankelijk zijn om de brandweer in staat te stellen tussen te komen en de brandstof af te voeren nadat de brand is geblust."},{"id":"e5","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3263ada213a4e01118f846d1","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de stookafdelingen bedoeld in het punt 5.1.2.2 van de bijlagen 2/1, 3/1 en 4/1 van dit besluit."},{"id":"e6","sourceId":"fire-safety-royal-decree-1994","passageId":"p-8ae280be87ceb59a7c68ba7c","quote":"Voor de gebouwen waarvoor de aanvraag voor de bouw werd ingediend vóór 1 juli 2022, gelden de volgende afwijkende bepalingen:"},{"id":"e7","sourceId":"fire-safety-royal-decree-1994","passageId":"p-097bcd5d7ec882c4a7d2202b","quote":"- Punten 4.5.2.2, 4.6.2, 4.6.3 en 4.7: Niet van toepassing."},{"id":"e8","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de op te richten gebouwen;"},{"id":"e9","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de uitbreidingen aan bestaande gebouwen maar beperkt tot het gedeelte van de uitbreiding."},{"id":"e10","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"De basisnormen zijn niet van toepassing op bestaande gebouwen."},{"id":"e11","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de hoge en middelhoge gebouwen waarvoor de bouwaanvraag werd ingediend vóór 26 mei 1995;"},{"id":"e12","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de lage gebouwen waarvoor de bouwaanvraag werd ingediend vóór 1 januari 1998."},{"id":"e13","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3ef6aee48e5bf3bcc7717fc2","quote":"(5)<KB 2022-05-20/16, art. 52, 010; Inwerkingtreding : 01-07-2022>"}],"actor":{"text":"Not named in the text; the requirement concerns large fuel storage rooms.","evidenceIds":["e1"]},"action":{"text":"The appliances are at least of category 3 under the ATEX rules, the electrical appliances have at least degree of protection IP 54, and the fuel storage rooms are accessible so that the fire service can intervene and remove the fuel after the fire is extinguished.","evidenceIds":["e2","e3","e4"]},"conditions":[{"text":"Applies only to heating departments referred to in point 5.1.2.2 of annexes 2/1, 3/1 and 4/1 (annex 7, point 4.2); that point is archived only as an image, so which installations it covers stays unknown. Point 4.2 does not refer to industrial buildings under annex 6.","evidenceIds":["e5"]},{"text":"The annexes apply only to buildings to be constructed and to extensions of existing buildings, limited to the extension (art. 1); they do not apply to existing buildings, that is high and medium-high buildings whose building application was submitted before 26 May 1995 and low buildings whose building application was submitted before 1 January 1998.","evidenceIds":["e8","e9","e10","e11","e12"]},{"text":"The capacity of the fuel storage room is such that its total fire load exceeds 187.5 GJ.","evidenceIds":["e1"]}],"exceptions":[{"text":"Point 4.6.3 does not apply to buildings whose building application was submitted before 1 July 2022 (point 4.9).","evidenceIds":["e6","e7"]}],"timing":[{"text":"Chapter 4 of annex 7 was inserted by the royal decree of 20 May 2022 (art. 52), in force from 1 July 2022; point 4.9 sets the derogations for buildings whose building application was submitted before that date.","evidenceIds":["e13"]}],"quantities":[{"text":"Fire load strictly greater than 187.5 GJ; ATEX category at least 3; IP 54 at least.","evidenceIds":["e1","e2","e3"]}],"limitations":["Point 4.6.3.2 and 4.9; verify ATEX rules, fire-load calculation and annex scope.","Annexes 1, 2/1, 3/1 and 4/1 are archived only as images, so the content of point 5.1.2.2 and the definitions of heating department (stookafdeling), boiler room (stooklokaal) and fuel storage room are UNKNOWN here. The royal decree of 20 May 2022 is not archived; its date of effect rests on the consolidation footnote. Regional rules may add requirements.","Archived text only. Verify authentic publication, applicable version, building and permit classification, referenced standards and other derogations. Not an executable rule; empty arrays do not establish absence of conditions or exceptions.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from fire-safety-royal-decree-1994 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: scope of chapter 4 (point 4.2, art. 1 and the start on 1 July 2022) is stated as conditions and timing, and each claim cites only the quotations that support it."]}
```

## lk-f1ac4a9e-1955-4501-b2cd-4af16779f706

- inputSha256: `b36f5a9e5f9b050db9410b51160ed02e8da693970bfecf478b7cb87bbd00eadc`
- dependencyDigests: `{}`
- passages: fire-safety-royal-decree-1994/p-b9dca0cac0892553208bed84 (context), fire-safety-royal-decree-1994/p-3263ada213a4e01118f846d1 (cited), fire-safety-royal-decree-1994/p-2b875e301a928e0600cc0a97 (context), fire-safety-royal-decree-1994/p-78eef66e950c559626319777 (cited), fire-safety-royal-decree-1994/p-c9132d78cf8069fe6fb3f442 (cited), fire-safety-royal-decree-1994/p-8ae280be87ceb59a7c68ba7c (cited), fire-safety-royal-decree-1994/p-097bcd5d7ec882c4a7d2202b (cited), fire-safety-royal-decree-1994/p-3ef6aee48e5bf3bcc7717fc2 (cited), fire-safety-royal-decree-1994/p-926f7104e483401b3cace260 (context), fire-safety-royal-decree-1994/p-cf0feb19503e93013f112731 (cited), fire-safety-royal-decree-1994/p-82402def7f88840bbc03af64 (context), fire-safety-royal-decree-1994/p-91b384087c9ead6fedf813f5 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f1ac4a9e-1955-4501-b2cd-4af16779f706","kind":"prohibition","title":"Permitted fuel storage room equipment","jurisdiction":"BE","regulatoryIds":["REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3263ada213a4e01118f846d1","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de stookafdelingen bedoeld in het punt 5.1.2.2 van de bijlagen 2/1, 3/1 en 4/1 van dit besluit."},{"id":"e2","sourceId":"fire-safety-royal-decree-1994","passageId":"p-78eef66e950c559626319777","quote":"4.6 Brandstofopslagruimtes"},{"id":"e4","sourceId":"fire-safety-royal-decree-1994","passageId":"p-78eef66e950c559626319777","quote":"Alleen de volgende uitrustingen zijn toegelaten in de brandstofopslagruimtes:"},{"id":"e5","sourceId":"fire-safety-royal-decree-1994","passageId":"p-78eef66e950c559626319777","quote":"- uitrustingen voor de opslag of het vervoer van brandstoffen;"},{"id":"e6","sourceId":"fire-safety-royal-decree-1994","passageId":"p-78eef66e950c559626319777","quote":"- taakgerichte uitrustingen, zoals kunstlicht en gasmeter, en de veiligheidsuitrustingen, zoals de brandbestrijdingsmiddelen, die enkel de stookafdeling bedienen;"},{"id":"e7","sourceId":"fire-safety-royal-decree-1994","passageId":"p-c9132d78cf8069fe6fb3f442","quote":"- ventilatie-uitrustingen die enkel de stookafdeling bedienen."},{"id":"e8","sourceId":"fire-safety-royal-decree-1994","passageId":"p-8ae280be87ceb59a7c68ba7c","quote":"Voor de gebouwen waarvoor de aanvraag voor de bouw werd ingediend vóór 1 juli 2022, gelden de volgende afwijkende bepalingen:"},{"id":"e9","sourceId":"fire-safety-royal-decree-1994","passageId":"p-097bcd5d7ec882c4a7d2202b","quote":"- Punten 4.5.1 en 4.6.1: Niet van toepassing op uitrustingen die vóór 1 juli 2022 zijn geïnstalleerd;"},{"id":"e10","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de op te richten gebouwen;"},{"id":"e11","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de uitbreidingen aan bestaande gebouwen maar beperkt tot het gedeelte van de uitbreiding."},{"id":"e12","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"De basisnormen zijn niet van toepassing op bestaande gebouwen."},{"id":"e13","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de hoge en middelhoge gebouwen waarvoor de bouwaanvraag werd ingediend vóór 26 mei 1995;"},{"id":"e14","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de lage gebouwen waarvoor de bouwaanvraag werd ingediend vóór 1 januari 1998."},{"id":"e15","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3ef6aee48e5bf3bcc7717fc2","quote":"(5)<KB 2022-05-20/16, art. 52, 010; Inwerkingtreding : 01-07-2022>"}],"actor":{"text":"Not named in the text.","evidenceIds":["e4"]},"action":{"text":"Only these pieces of equipment are allowed in fuel storage rooms: equipment for storing or transporting fuels; functional equipment (such as artificial light and a gas meter) and safety equipment (such as firefighting equipment) that serves only the heating department; and ventilation equipment that serves only the heating department.","evidenceIds":["e4","e5","e6","e7"]},"conditions":[{"text":"Applies only to heating departments referred to in point 5.1.2.2 of annexes 2/1, 3/1 and 4/1 (annex 7, point 4.2); that point is archived only as an image, so which installations it covers stays unknown. Point 4.2 does not refer to industrial buildings under annex 6.","evidenceIds":["e1"]},{"text":"The annexes apply only to buildings to be constructed and to extensions of existing buildings, limited to the extension (art. 1); they do not apply to existing buildings, that is high and medium-high buildings whose building application was submitted before 26 May 1995 and low buildings whose building application was submitted before 1 January 1998.","evidenceIds":["e10","e11","e12","e13","e14"]},{"text":"The room is a fuel storage room (point 4.6).","evidenceIds":["e2"]}],"exceptions":[{"text":"For buildings whose building application was submitted before 1 July 2022, point 4.6.1 does not apply to equipment installed before that date (point 4.9).","evidenceIds":["e8","e9"]}],"timing":[{"text":"Chapter 4 of annex 7 was inserted by the royal decree of 20 May 2022 (art. 52), in force from 1 July 2022; point 4.9 sets the derogations for buildings whose building application was submitted before that date.","evidenceIds":["e15"]}],"limitations":["Point 4.6.1; verify annex scope and exact permitted categories.","Annexes 1, 2/1, 3/1 and 4/1 are archived only as images, so the content of point 5.1.2.2 and the definitions of heating department (stookafdeling), boiler room (stooklokaal) and fuel storage room are UNKNOWN here. The royal decree of 20 May 2022 is not archived; its date of effect rests on the consolidation footnote. Regional rules may add requirements.","Archived wording only; verify authentic publication, applicable version, building and annex classification, project dates and cross-referenced standards. Not an executable rule.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from fire-safety-royal-decree-1994 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: scope of chapter 4 (point 4.2, art. 1 and the start on 1 July 2022) is stated as conditions and timing, and each claim cites only the quotations that support it."]}
```

## lk-f2b2085d-ecde-4e66-bf19-d4a97bd4a8ee

- inputSha256: `7c1296d88182b3054a9635bba01524ce88072529f554282dfa39cc92f0a8e162`
- dependencyDigests: `{}`
- passages: fire-safety-royal-decree-1994/p-b9dca0cac0892553208bed84 (context), fire-safety-royal-decree-1994/p-3263ada213a4e01118f846d1 (cited), fire-safety-royal-decree-1994/p-2b875e301a928e0600cc0a97 (cited), fire-safety-royal-decree-1994/p-78eef66e950c559626319777 (cited), fire-safety-royal-decree-1994/p-c9132d78cf8069fe6fb3f442 (context), fire-safety-royal-decree-1994/p-8ae280be87ceb59a7c68ba7c (cited), fire-safety-royal-decree-1994/p-097bcd5d7ec882c4a7d2202b (cited), fire-safety-royal-decree-1994/p-3ef6aee48e5bf3bcc7717fc2 (cited), fire-safety-royal-decree-1994/p-926f7104e483401b3cace260 (context), fire-safety-royal-decree-1994/p-cf0feb19503e93013f112731 (cited), fire-safety-royal-decree-1994/p-82402def7f88840bbc03af64 (context), fire-safety-royal-decree-1994/p-91b384087c9ead6fedf813f5 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f2b2085d-ecde-4e66-bf19-d4a97bd4a8ee","kind":"obligation","title":"Gas heavier than air boiler-room ventilation placement","jurisdiction":"BE","regulatoryIds":["REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3263ada213a4e01118f846d1","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de stookafdelingen bedoeld in het punt 5.1.2.2 van de bijlagen 2/1, 3/1 en 4/1 van dit besluit."},{"id":"e2","sourceId":"fire-safety-royal-decree-1994","passageId":"p-2b875e301a928e0600cc0a97","quote":"4.5 Stooklokalen met verbrandingstoestellen met een gecumuleerd verbrandingsdebiet groter dan of gelijk aan 75 kW"},{"id":"e3","sourceId":"fire-safety-royal-decree-1994","passageId":"p-2b875e301a928e0600cc0a97","quote":"4.5.2 Stooklokalen die gevoed worden met gasvormige brandstof"},{"id":"e4","sourceId":"fire-safety-royal-decree-1994","passageId":"p-2b875e301a928e0600cc0a97","quote":"4.5.2.2 Het stooklokaal is voorzien van twee verluchtingsopeningen, één bovenaan, de andere onderaan, elk met een doorsnede van minstens 4 dm2. Deze verluchtingsopeningen verbinden het stooklokaal met de open lucht, hetzij rechtstreeks, hetzij via een kanaalstelsel. Bovendien:"},{"id":"e5","sourceId":"fire-safety-royal-decree-1994","passageId":"p-78eef66e950c559626319777","quote":"- als de brandstof zwaarder is dan lucht:"},{"id":"e6","sourceId":"fire-safety-royal-decree-1994","passageId":"p-78eef66e950c559626319777","quote":"- bevindt de bovenrand van de bovenste verluchtingsopening zich op minder dan 30 cm van het hoogste punt van het stooklokaal;"},{"id":"e7","sourceId":"fire-safety-royal-decree-1994","passageId":"p-78eef66e950c559626319777","quote":"- bevindt de onderrand van de onderste verluchtingsopening zich gelijk met de vloer van het stooklokaal;"},{"id":"e8","sourceId":"fire-safety-royal-decree-1994","passageId":"p-78eef66e950c559626319777","quote":"- mag het kanaal of het kanaalstelsel van de onderste verluchtingsopening die het stooklokaal met de buitenlucht verbindt, geen opwaartse helling hebben;"},{"id":"e9","sourceId":"fire-safety-royal-decree-1994","passageId":"p-78eef66e950c559626319777","quote":"- mogen de vloeren van de lokalen die aan het stooklokaal grenzen en daarmee in verbinding staan, zich niet op een lager peil dan dat van de vloer van het stooklokaal bevinden."},{"id":"e10","sourceId":"fire-safety-royal-decree-1994","passageId":"p-8ae280be87ceb59a7c68ba7c","quote":"Voor de gebouwen waarvoor de aanvraag voor de bouw werd ingediend vóór 1 juli 2022, gelden de volgende afwijkende bepalingen:"},{"id":"e11","sourceId":"fire-safety-royal-decree-1994","passageId":"p-097bcd5d7ec882c4a7d2202b","quote":"- Punten 4.5.2.2, 4.6.2, 4.6.3 en 4.7: Niet van toepassing.]5"},{"id":"e12","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de op te richten gebouwen;"},{"id":"e13","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de uitbreidingen aan bestaande gebouwen maar beperkt tot het gedeelte van de uitbreiding."},{"id":"e14","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"De basisnormen zijn niet van toepassing op bestaande gebouwen."},{"id":"e15","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de hoge en middelhoge gebouwen waarvoor de bouwaanvraag werd ingediend vóór 26 mei 1995;"},{"id":"e16","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de lage gebouwen waarvoor de bouwaanvraag werd ingediend vóór 1 januari 1998."},{"id":"e17","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3ef6aee48e5bf3bcc7717fc2","quote":"(5)<KB 2022-05-20/16, art. 52, 010; Inwerkingtreding : 01-07-2022>"}],"actor":{"text":"Not named in the text; the requirement concerns the ventilation openings of a gas-fuelled boiler room and the floors of adjoining rooms.","evidenceIds":["e4","e9"]},"action":{"text":"The upper edge of the upper ventilation opening is less than 30 cm from the highest point of the boiler room, and the lower edge of the lower opening is level with its floor. The duct or duct system that connects the lower opening to the outside air may not slope upward. The floors of rooms that adjoin and communicate with the boiler room may not lie lower than the boiler room floor.","evidenceIds":["e5","e6","e7","e8","e9"]},"conditions":[{"text":"Applies only to heating departments referred to in point 5.1.2.2 of annexes 2/1, 3/1 and 4/1 (annex 7, point 4.2); that point is archived only as an image, so which installations it covers stays unknown. Point 4.2 does not refer to industrial buildings under annex 6.","evidenceIds":["e1"]},{"text":"The annexes apply only to buildings to be constructed and to extensions of existing buildings, limited to the extension (art. 1); they do not apply to existing buildings, that is high and medium-high buildings whose building application was submitted before 26 May 1995 and low buildings whose building application was submitted before 1 January 1998.","evidenceIds":["e12","e13","e14","e15","e16"]},{"text":"The boiler room contains combustion appliances with a cumulative combustion input of at least 75 kW (point 4.5).","evidenceIds":["e2"]},{"text":"The boiler room is supplied with gaseous fuel (point 4.5.2).","evidenceIds":["e3"]},{"text":"The fuel is heavier than air.","evidenceIds":["e5"]}],"exceptions":[{"text":"Point 4.5.2.2 does not apply to buildings whose building application was submitted before 1 July 2022 (point 4.9).","evidenceIds":["e10","e11"]}],"timing":[{"text":"Chapter 4 of annex 7 was inserted by the royal decree of 20 May 2022 (art. 52), in force from 1 July 2022; point 4.9 sets the derogations for buildings whose building application was submitted before that date.","evidenceIds":["e17"]}],"quantities":[{"text":"Distance of the upper edge: strictly less than 30 cm.","evidenceIds":["e6"]},{"text":"Each opening has a cross-section of at least 4 dm².","evidenceIds":["e4"]}],"limitations":["Point 4.5.2.2; verify fuel density and adjoining-room arrangement.","Annexes 1, 2/1, 3/1 and 4/1 are archived only as images, so the content of point 5.1.2.2 and the definitions of heating department (stookafdeling), boiler room (stooklokaal) and fuel storage room are UNKNOWN here. The royal decree of 20 May 2022 is not archived; its date of effect rests on the consolidation footnote. Regional rules may add requirements.","Archived wording only; verify authentic publication, applicable version, building and annex classification, project dates and cross-referenced standards. Not an executable rule.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from fire-safety-royal-decree-1994 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: scope of chapter 4 (point 4.2, art. 1 and the start on 1 July 2022) is stated as conditions and timing, and each claim cites only the quotations that support it."]}
```

## lk-f39acfe4-2022-43de-8c38-4e8d897dccae

- inputSha256: `8113f1d975d8259bd167236c5e3d5dc8109e747a9a7e4bc54a9cc51ebe649c60`
- dependencyDigests: `{}`
- passages: fire-safety-royal-decree-1994/p-3263ada213a4e01118f846d1 (cited), fire-safety-royal-decree-1994/p-2b875e301a928e0600cc0a97 (cited), fire-safety-royal-decree-1994/p-78eef66e950c559626319777 (context), fire-safety-royal-decree-1994/p-b9dca0cac0892553208bed84 (context), fire-safety-royal-decree-1994/p-926f7104e483401b3cace260 (context), fire-safety-royal-decree-1994/p-cf0feb19503e93013f112731 (cited), fire-safety-royal-decree-1994/p-82402def7f88840bbc03af64 (context), fire-safety-royal-decree-1994/p-097bcd5d7ec882c4a7d2202b (context), fire-safety-royal-decree-1994/p-3ef6aee48e5bf3bcc7717fc2 (cited), fire-safety-royal-decree-1994/p-91b384087c9ead6fedf813f5 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f39acfe4-2022-43de-8c38-4e8d897dccae","kind":"obligation","title":"LPG storage and pressure reduction equipment outside the building","jurisdiction":"BE","regulatoryIds":["REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"fire-safety-royal-decree-1994","passageId":"p-2b875e301a928e0600cc0a97","quote":"De installaties voor opslag en drukreductie van vloeibaar petroleumgas, gebruikt voor de verwarming van het gebouw en de productie van warm water, liggen buiten het gebouw."},{"id":"e2","sourceId":"fire-safety-royal-decree-1994","passageId":"p-2b875e301a928e0600cc0a97","quote":"Dit voorschrift is niet van toepassing op de individuele tweedetrapsdrukregelaar(s) onmiddellijk vóór het verbrandingstoestel van een installatie met dubbele ontspanning die voldoet aan de voorschriften van de norm NBN D 51-006."},{"id":"e3","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3263ada213a4e01118f846d1","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de stookafdelingen bedoeld in het punt 5.1.2.2 van de bijlagen 2/1, 3/1 en 4/1 van dit besluit."},{"id":"e4","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de op te richten gebouwen;"},{"id":"e5","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de uitbreidingen aan bestaande gebouwen maar beperkt tot het gedeelte van de uitbreiding."},{"id":"e6","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"De basisnormen zijn niet van toepassing op bestaande gebouwen."},{"id":"e7","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de hoge en middelhoge gebouwen waarvoor de bouwaanvraag werd ingediend vóór 26 mei 1995;"},{"id":"e8","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de lage gebouwen waarvoor de bouwaanvraag werd ingediend vóór 1 januari 1998."},{"id":"e9","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3ef6aee48e5bf3bcc7717fc2","quote":"(5)<KB 2022-05-20/16, art. 52, 010; Inwerkingtreding : 01-07-2022>"}],"actor":{"text":"Not named in the text; the requirement concerns installations for the storage and pressure reduction of liquefied petroleum gas.","evidenceIds":["e1"]},"action":{"text":"The installations for the storage and pressure reduction of liquefied petroleum gas used for heating the building and producing hot water are outside the building.","evidenceIds":["e1"]},"conditions":[{"text":"Applies only to heating departments referred to in point 5.1.2.2 of annexes 2/1, 3/1 and 4/1 (annex 7, point 4.2); that point is archived only as an image, so which installations it covers stays unknown. Point 4.2 does not refer to industrial buildings under annex 6.","evidenceIds":["e3"]},{"text":"The annexes apply only to buildings to be constructed and to extensions of existing buildings, limited to the extension (art. 1); they do not apply to existing buildings, that is high and medium-high buildings whose building application was submitted before 26 May 1995 and low buildings whose building application was submitted before 1 January 1998.","evidenceIds":["e4","e5","e6","e7","e8"]},{"text":"The gas is used for heating the building and producing hot water ('de verwarming van het gebouw en de productie van warm water'). Whether the rule also covers gas used for only one of the two is not stated; reading it so is an interpretation.","evidenceIds":["e1"]}],"exceptions":[{"text":"The rule does not apply to the individual second-stage pressure regulator or regulators immediately before the combustion appliance of an installation with two-stage pressure reduction that meets standard NBN D 51-006.","evidenceIds":["e2"]}],"timing":[{"text":"Chapter 4 of annex 7 was inserted by the royal decree of 20 May 2022 (art. 52), in force from 1 July 2022; point 4.9 sets the derogations for buildings whose building application was submitted before that date.","evidenceIds":["e9"]}],"limitations":["Chapter 4.4, read with chapter 4.2 and annexes 2/1, 3/1 and 4/1 point 5.1.2.2. The version of the standard is not stated in the text. Point 4.9 gives no derogation for point 4.4 in the archived text.","Annexes 1, 2/1, 3/1 and 4/1 are archived only as images, so the content of point 5.1.2.2 and the definitions of heating department (stookafdeling), boiler room (stooklokaal) and fuel storage room are UNKNOWN here. The royal decree of 20 May 2022 is not archived; its date of effect rests on the consolidation footnote. Regional rules may add requirements.","Archived text only; verify authentic publication, permit date, applicable building and annex classification, derogations and amendments. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from fire-safety-royal-decree-1994 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: scope of chapter 4 (point 4.2, art. 1 and the start on 1 July 2022) is stated as conditions and timing, and each claim cites only the quotations that support it."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-enforcement-framework-decree-2023 p-1d3f4089f3b7895d549a4867 (context by lk-9eb3f3e0-7489-40fe-ab2b-99a7ba09eb12)

```text
Art. 58. De herstelinstantie kan beslissen tot een gezamenlijke procedure tegen verschillende vermoedelijke overtreders met herstelplicht voor dezelfde publieke schade. De voormelde gezamenlijke procedure heeft al de volgende gevolgen:
1° het voornemen, vermeld in artikel 53, § 1, wordt op hetzelfde ogenblik bekendgemaakt aan alle betrokkenen;
2° de hoorzittingen, vermeld in artikel 53, § 2, eerste lid, 4°, worden gezamenlijk gehouden als dat mogelijk is;
3° over alle betrokkenen wordt beslist in één akte.
Afdeling 5. - Samenloop op het vlak van herstel
```

### flemish-enforcement-framework-decree-2023 p-a16c32852eed0d0c7bb4d2af (cited by lk-9eb3f3e0-7489-40fe-ab2b-99a7ba09eb12)

```text
Art. 59. § 1. Als een vordering die gericht is op het herstel van schade aan private belangen die veroorzaakt zijn door een misdrijf, inbreuk of normschending, niet verenigbaar is met het herstel van publieke schade dat conform artikel 48 is vereist, bepaalt de rechter de verenigbare maatregelen die hij redelijkerwijze passend acht.
Voor de toepassing van deze paragraaf wordt het herstel door een terugkeer naar de referentietoestand die is aangepast aan de wettelijke verplichtingen die er rechtstreeks op van toepassing zijn, altijd als verenigbaar beschouwd met het herstel van publieke schade dat vereist is conform artikel 48.
§ 2. Een publieke herstelmaatregel die met toepassing van dit hoofdstuk in een definitieve beslissing is opgelegd, sluit het opleggen van een nieuwe publieke herstelmaatregel voor dezelfde publieke schade uit, tenzij de maatregel niet langer actueel is of is herroepen.
In het eerste lid wordt verstaan onder een definitieve beslissing: een beslissing die niet meer vatbaar is voor een georganiseerd administratief beroep of een jurisdictioneel beroep.
De regels in deze paragraaf verhinderen nooit dat dezelfde publieke herstelmaatregel die in een definitieve rechterlijke of bestuurlijke beslissing is opgelegd voor dezelfde schade, bijkomend wordt opgelegd aan andere overtreders die voorheen niet zijn vervolgd.
§ 3. Een publieke herstel- en beveiligingsmaatregel opleggen doet geen afbreuk aan de mogelijkheid die aan een bevoegde autoriteit geboden wordt door Vlaamse regelgeving om een bestuurlijke beslissing van schorsing of intrekking van een verleende toestemming, erkenning of vergunning te nemen.
Afdeling 6. - Herstelschikking
```

### flemish-enforcement-framework-decree-2023 p-fa2b8a9d6214ac207c3e5925 (context by lk-9eb3f3e0-7489-40fe-ab2b-99a7ba09eb12)

```text
Art. 60. De herstelinstantie kan onder de volgende voorwaarden met overtreders of andere belanghebbenden een herstelschikking aangaan die gericht is op het vrijwillige herstel van publieke schade:
1° het afgesproken herstel is in overeenstemming met de bepalingen van artikel 48 en is hoofdelijk uit te voeren door de personen met wie de herstelschikking wordt gesloten, onverminderd artikel 61, eerste lid, 6° ;
2° de personen met wie de herstelschikking gesloten wordt, beschikken over de nodige zakelijke en andere rechten om het afgesproken herstel te kunnen uitvoeren;
3° de herstelschikking doet geen afbreuk aan het gezag van gewijsde van overeenkomstig dit decreet tussengekomen rechterlijke beslissingen;
4° de herstelschikking voorziet in een herstel- en betalingstermijn die gefaseerd is als dat nodig is;
5° de herstelschikking stelt een bij miskenning van de gemaakte afspraken te verbeuren dwangsom vast, hetzij op een bedrag ineens, hetzij op een bedrag per tijdseenheid of per overtreding. De dwangsom wordt verbonden aan het geheel van de oplegde maatregelen of aan elke maatregel afzonderlijk, zonder dat de dwangsom betrekking kan hebben op de betaling van geldsommen;
6° de herstelschikking voorziet in de mogelijkheid tot bestuursdwang bij miskenning van de gemaakte afspraken, tenzij dat niet mogelijk of zinvol is gelet op de te herstellen schade.
```

### flemish-enforcement-framework-decree-2023 p-3ef2416e7e6f31b79f75d3f7 (context by lk-9eb3f3e0-7489-40fe-ab2b-99a7ba09eb12, lk-b15bcd95-535b-48bd-ac98-e3e40787157f, lk-c5cdf1b8-5037-4f59-9128-a905f3ce4f18)

```text
33° Vlaamse regelgeving: de normen die rechtstreeks op de rechtsonderhorige van toepassing zijn en die een aangelegenheid regelen waarvoor het Vlaamse Gewest of de Vlaamse Gemeenschap bevoegd is;
34° Vlaamse Toezichtcommissie voor de verwerking van persoonsgegevens: de Vlaamse Toezichtcommissie voor de verwerking van persoonsgegevens, vermeld in artikel 10/1 van het decreet van 18 juli 2008 betreffende het elektronische bestuurlijke gegevensverkeer.
----------
(1)<DVR 2026-06-05/07, art. 68, 006; Inwerkingtreding : 08-09-2026>
```

### flemish-enforcement-framework-decree-2023 p-0684d32fe3afaa69f10edd69 (cited by lk-9eb3f3e0-7489-40fe-ab2b-99a7ba09eb12, lk-b15bcd95-535b-48bd-ac98-e3e40787157f, lk-c5cdf1b8-5037-4f59-9128-a905f3ce4f18)

```text
Art. 3. Dit decreet is volledig of gedeeltelijk van toepassing op Vlaamse regelgeving als dat bij decreet wordt bepaald en conform de voorwaarden die bepaald zijn in dat voormelde decreet.
In afwijking van het eerste lid zijn artikel 25, 26 en 84 van toepassing op alle Vlaamse regelgeving.
In afwijking van het eerste lid zijn artikel 4, 6 en 77 tot en met 83 van toepassing op Vlaamse regelgeving als de Vlaamse Regering dat bepaalt conform de voorwaarden die de Vlaamse Regering bepaalt.
Dit decreet is niet van toepassing bij de uitoefening van het administratief toezicht, vermeld in artikel 7 van de bijzondere wet van 8 augustus 1980 tot hervorming der instellingen.
```

### flemish-enforcement-framework-decree-2023 p-c1c60852399454e8235df631 (context by lk-9eb3f3e0-7489-40fe-ab2b-99a7ba09eb12, lk-b15bcd95-535b-48bd-ac98-e3e40787157f, lk-c5cdf1b8-5037-4f59-9128-a905f3ce4f18)

```text
Art. 4. § 1. Met behoud van de mogelijkheid om afschriften op analoge informatiedragers af te leveren, en behoudens technische onmogelijkheid, worden de volgende bestuursdocumenten, die worden opgesteld door de Vlaamse overheid, uitsluitend opgemaakt in elektronische vorm, en voorzien van een gekwalificeerde elektronische handtekening als vermeld in artikel 3, punt 12, van de verordening (EU) nr. 910/2014 van het Europees Parlement en de Raad van 23 juli 2014 betreffende elektronische identificatie en vertrouwensdiensten voor elektronische transacties in de interne markt en tot intrekking van Richtlijn 1999/93/EG:
1° de schriftelijke raadgevingen en de waarschuwingen, vermeld in artikel 10;
2° de processen-verbaal, de verslagen van vaststelling, de controleverslagen, vermeld in artikel 9, § 2, van dit decreet, en de administratieve verslagen, vermeld in artikel 9, § 3, van dit decreet;
3° de beslissingen en de kennisgevingen van de beboetingsinstanties, vermeld in artikel 38, § 2, eerste lid, artikel 39 tot en met 41, en artikel 44, 89 en 90 van dit decreet;
4° de geïntegreerde beslissingen, vermeld in artikel 57 van dit decreet, als de beboetingsinstantie en de herstelinstantie die de voormelde beslissingen hebben genomen, tot de Vlaamse overheid behoren;
5° de bestuursdocumenten, vermeld in artikel 82, eerste lid, 4°, van dit decreet, met uitzondering van herstelschikkingen die in een authentieke akte zijn opgenomen.
De Vlaamse Regering kan bijkomende voorwaarden opleggen voor de bestuursdocumenten, vermeld in het eerste lid, en categorieën van bestuursdocumenten uitsluiten voor bepaalde Vlaamse regelgeving. Zij bepaalt welke bestuursdocumenten, opgesteld op basis van Vlaamse regelgeving waarop dit decreet niet van toepassing is, overeenkomen met de in het eerste lid vermelde categorieën.
De in het eerste lid vermelde bestuursdocumenten worden bewaard in een digitaal klassement dat door de Vlaamse Regering ter beschikking wordt gesteld. Het digitaal klassement wordt beheerd door de entiteit die bevoegd is voor het beleidsveld Justitie en Handhaving.
Het digitaal klassement garandeert gedurende de volledige levenscyclus van de bestuursdocumenten dat:
1° er geen informatieverlies optreedt;
2° de leesbaarheid op lange termijn gegarandeerd blijft;
3° er geen wijzigingen doorgevoerd kunnen worden;
4° de vertrouwelijkheid van de persoonsgegevens gegarandeerd blijft;
5° elke actie die impact kan hebben op de integriteit en de authenticiteit van het bestuursdocument, wordt geregistreerd, met inbegrip van de gegevens die het mogelijk maken de identiteit van de dader of daders vast te stellen.
§ 2. De volgende bestuursdocumenten worden ook opgenomen in het digitaal klassement, vermeld in paragraaf 1, derde lid:
1° andere bestuursdocumenten dan de bestuursdocumenten, vermeld in paragraaf 1, die door de beboetingsinstantie of de herstelinstantie worden toegevoegd aan respectievelijk het bestuurlijk sanctiedossier of het hersteldossier;
2° de beslissingen die genomen zijn naar aanleiding van een administratief of jurisdictioneel beroep tegen de beslissingen, vermeld in paragraaf 1, eerste lid.
§ 3. Behoudens technische onmogelijkheid worden de toegankelijkheid en kennisgeving van de bestuursdocumenten, vermeld in paragraaf 1 en 2, voor bestuurlijke overheden en het openbaar ministerie, verzekerd op elektronische wijze, via een beveiligd portaal.
In de mate waarin deze registers toegang verlenen tot de bestuursdocumenten, vermeld in paragraaf 1 en 2, worden ook het bestuurlijk sanctieregister, vermeld in artikel 77, en het maatregelenregister, vermeld in artikel 81, beschouwd als een beveiligd portaal als vermeld in het eerste lid.
De overheidsinstantie die bevoegd is voor de kennisgeving of om de digitale toegang te verlenen, verifieert het recht om de bestuursdocumenten via het beveiligd portaal, vermeld in het eerste lid, te raadplegen. De voormelde verificatie gebeurt met een techniek of procedure die het gebruiksrecht van de persoon waarborgt op een aantoonbare wijze, die aan de omstandigheden is aangepast. De overheidsinstantie stelt die techniek of procedure en de daarbij geraadpleegde informatiebronnen vast.
```

### flemish-enforcement-framework-decree-2023-codex p-01f5ed32816bd788b6dd5a5f (context by lk-9eb3f3e0-7489-40fe-ab2b-99a7ba09eb12)

```text
§1. Als een vordering die gericht is op het herstel van schade aan private belangen die veroorzaakt zijn door een misdrijf, inbreuk of normschending, niet verenigbaar is met het herstel van publieke schade dat conform artikel 48 is vereist, bepaalt de rechter de verenigbare maatregelen die hij redelijkerwijze passend acht.
Voor de toepassing van deze paragraaf wordt het herstel door een terugkeer naar de referentietoestand die is aangepast aan de wettelijke verplichtingen die er rechtstreeks op van toepassing zijn, altijd als verenigbaar beschouwd met het herstel van publieke schade dat vereist is conform artikel 48.
```

### flemish-enforcement-framework-decree-2023-codex p-f4c9967f12bc5cbefc9dedc0 (cited by lk-9eb3f3e0-7489-40fe-ab2b-99a7ba09eb12)

```text
§2. Een publieke herstelmaatregel die met toepassing van dit hoofdstuk in een definitieve beslissing is opgelegd, sluit het opleggen van een nieuwe publieke herstelmaatregel voor dezelfde publieke schade uit, tenzij de maatregel niet langer actueel is of is herroepen.
In het eerste lid wordt verstaan onder een definitieve beslissing: een beslissing die niet meer vatbaar is voor een georganiseerd administratief beroep of een jurisdictioneel beroep.
De regels in deze paragraaf verhinderen nooit dat dezelfde publieke herstelmaatregel die in een definitieve rechterlijke of bestuurlijke beslissing is opgelegd voor dezelfde schade, bijkomend wordt opgelegd aan andere overtreders die voorheen niet zijn vervolgd.
```

### flemish-enforcement-framework-decree-2023-codex p-bf4f62768b9fd35662cb40c0 (context by lk-9eb3f3e0-7489-40fe-ab2b-99a7ba09eb12)

```text
§3. Een publieke herstel- en beveiligingsmaatregel opleggen doet geen afbreuk aan de mogelijkheid die aan een bevoegde autoriteit geboden wordt door Vlaamse regelgeving om een bestuurlijke beslissing van schorsing of intrekking van een verleende toestemming, erkenning of vergunning te nemen.
```

### flemish-enforcement-framework-decree-2023 p-071af930883186021b691e8e (context by lk-b15bcd95-535b-48bd-ac98-e3e40787157f)

```text
Art. 17. § 1. Toezichthouders hebben het recht om dieren, voorwerpen, dragers van informatie en documenten in welke vorm ook in bewaring te nemen of op een andere wijze in zekerheid te brengen als ze voor het bewijs van een misdrijf of inbreuk van belang kunnen zijn of het voorwerp kunnen uitmaken van een strafrechtelijk beslag of van een bestuurlijk beslag als vermeld in hoofdstuk 10, afdeling 3. Toezichthouders kunnen daarvoor tot verzegeling overgaan.
De houder van de voorwerpen, dragers of documenten legt die op het eerste verzoek van de toezichthouder voor en overhandigt ze aan de toezichthouder.
§ 2. Toezichthouders maken zo spoedig mogelijk en als dat mogelijk is ter plaatse, een akte van bewaring op met vermelding van de dieren, voorwerpen, dragers en documenten die in bewaring worden genomen of op een andere wijze in zekerheid worden gebracht. Toezichthouders bezorgen de houder onmiddellijk een afschrift van de akte en delen de houder mee waar de dieren, voorwerpen, dragers en documenten worden bewaard of in zekerheid gebracht. De akte vermeldt of de houder kennis heeft genomen van de akte en of de houder al dan niet akkoord gaat met de bewaring of verzekering.
§ 3. De dieren, voorwerpen, dragers en documenten worden teruggegeven aan de rechthebbende of de houder als de maatregel van bewaring niet binnen twee weken is omgezet naar een strafrechtelijk of bestuurlijk beslag.
```

### flemish-enforcement-framework-decree-2023 p-9489bb6cd8d0c765abaf18f9 (cited by lk-b15bcd95-535b-48bd-ac98-e3e40787157f)

```text
Art. 18. § 1. Behalve in de gevallen, vermeld in paragraaf 2, hebben toezichthouders het recht om bij dag en bij nacht, zonder voorafgaande aankondiging, elke plaats, met inbegrip van vervoermiddelen, vrij te betreden. Bij het betreden van bedrijfsruimten nemen de toezichthouders de interne en externe veiligheidsprocedures in acht.
§ 2. Toezichthouders hebben toegang tot de bewoonde ruimtes in een van de volgende gevallen:
1° de persoon die het werkelijk genot heeft van de ruimte, heeft er voorafgaandelijk en schriftelijk toestemming voor gegeven;
2° de politierechter heeft daarvoor vooraf een machtiging tot betreding verleend. Betreding is alleen mogelijk tussen 5 uur en 21 uur, tenzij de rechter op gemotiveerd verzoek de betreding ook buiten die uren heeft toegestaan, met opgave van de toezichtrechten die daarbij mogen worden ingezet en de bijzondere redenen waarom dat alleen doelmatig kan buiten die uren.
De bedrijfsruimten worden gelijkgesteld met bewoonde ruimtes als vermeld in het eerste lid, als de daar ontwikkelde activiteiten een privékarakter vertonen.
De politierechter bepaalt de geldigheidsduur van de machtiging, vermeld in het eerste lid, 2°, die niet langer mag zijn dan één maand. De toezichthouder toont onmiddellijk de machtiging die voor de betreding verleend is.
§ 3. De toezichthouder heeft altijd toegang tot bewoonde ruimtes als dat noodzakelijk is om dringende redenen bij nakend onheil of bij ramp.
§ 4. Naar aanleiding van een betreding op grond van paragraaf 2 en 3 wordt een volledige lijst van alle tijdens de betreding uitgeoefende toezichtrechten opgenomen in het proces-verbaal of verslag van vaststelling dat naar aanleiding daarvan wordt opgesteld, of in een betredingsrapport als er geen proces-verbaal of verslag is opgemaakt.
```

### flemish-enforcement-framework-decree-2023 p-8ad028c2358a19d2bf23bbd3 (cited by lk-b15bcd95-535b-48bd-ac98-e3e40787157f)

```text
Art. 19. Het nemen van toegang tot een informaticasysteem in het kader van de uitoefening van toezichtrechten is, bij gebreke aan de voorafgaande toestemming van de verantwoordelijke voor het informaticasysteem, onderworpen aan de machtiging van de politierechter, bedoeld in artikel 18, § 2. Voordat het onderzoek wordt aangevat, wordt elke externe verbinding van dat informaticasysteem verhinderd.
Als in de betrokken informaticasystemen opgeslagen gegevens aangetroffen worden die in aanmerking komen om in bewaring te nemen met toepassing van artikel 17, maar de bewaarneming van de drager daarvan niet wenselijk is, worden die gegevens en de gegevens die noodzakelijk zijn om die te kunnen verstaan, gekopieerd op dragers die toebehoren aan de overheid. In geval van dringendheid of om technische redenen, kunnen dragers gebruikt worden die ter beschikking staan van personen die gerechtigd zijn om het informaticasysteem te gebruiken.
Als de gegevens, vermeld in het tweede lid, het voorwerp van de inbreuk of het misdrijf vormen of voortgekomen zijn uit de inbreuk of het misdrijf of als ze een gevaar opleveren voor de integriteit van informaticasystemen of gegevens die door middel daarvan worden opgeslagen, verwerkt of overgedragen, worden alle passende technische middelen aangewend om die gegevens ontoegankelijk te maken of, nadat daarvan een kopie is genomen, te verwijderen. In andere gevallen kan het verdere gebruik van alle of een deel van die gegevens worden toegestaan als dat geen gevaar voor de vervolging oplevert.
Tenzij de identiteit of woonplaats van de verantwoordelijke van het informaticasysteem redelijkerwijze niet achterhaald kan worden, wordt die verantwoordelijke zo spoedig mogelijk op de hoogte gebracht van het onderzoek van het informaticasysteem. De verantwoordelijke ontvangt in voorkomend geval een samenvatting van de gegevens die zijn gekopieerd, ontoegankelijk gemaakt of verwijderd conform het derde lid.
De passende technische middelen worden aangewend om de integriteit en de vertrouwelijkheid van de gegevens, vermeld in het tweede lid, te waarborgen en om ze te bewaren. De voormelde verplichting geldt ook als gegevens die worden opgeslagen, verwerkt of overgedragen in een informaticasysteem, samen met hun drager in bewaring worden genomen.
Afdeling 3. - Bevoegdheden van de toezichthouder in het kader van opsporing
```

### flemish-enforcement-framework-decree-2023-codex p-d5de12d4d3637dd78f7be3d8 (context by lk-b15bcd95-535b-48bd-ac98-e3e40787157f)

```text
§1. Behalve in de gevallen, vermeld in paragraaf 2, hebben toezichthouders het recht om bij dag en bij nacht, zonder voorafgaande aankondiging, elke plaats, met inbegrip van vervoermiddelen, vrij te betreden. Bij het betreden van bedrijfsruimten nemen de toezichthouders de interne en externe veiligheidsprocedures in acht.
```

### flemish-enforcement-framework-decree-2023-codex p-312d253755cc6238d8305d57 (cited by lk-b15bcd95-535b-48bd-ac98-e3e40787157f)

```text
§2. Toezichthouders hebben toegang tot de bewoonde ruimtes in een van de volgende gevallen:
1° de persoon die het werkelijk genot heeft van de ruimte, heeft er voorafgaandelijk en schriftelijk toestemming voor gegeven;
2° de politierechter heeft daarvoor vooraf een machtiging tot betreding verleend. Betreding is alleen mogelijk tussen 5 uur en 21 uur, tenzij de rechter op gemotiveerd verzoek de betreding ook buiten die uren heeft toegestaan, met opgave van de toezichtrechten die daarbij mogen worden ingezet en de bijzondere redenen waarom dat alleen doelmatig kan buiten die uren.
De bedrijfsruimten worden gelijkgesteld met bewoonde ruimtes als vermeld in het eerste lid, als de daar ontwikkelde activiteiten een privékarakter vertonen.
De politierechter bepaalt de geldigheidsduur van de machtiging, vermeld in het eerste lid, 2°, die niet langer mag zijn dan één maand. De toezichthouder toont onmiddellijk de machtiging die voor de betreding verleend is.
```

### flemish-enforcement-framework-decree-2023-codex p-1460e0416ba8b3f8fc8df6c6 (context by lk-b15bcd95-535b-48bd-ac98-e3e40787157f)

```text
§3. De toezichthouder heeft altijd toegang tot bewoonde ruimtes als dat noodzakelijk is om dringende redenen bij nakend onheil of bij ramp.
```

### flemish-enforcement-framework-decree-2023-codex p-3e146d2c0b39da5dd3c4bf19 (context by lk-b15bcd95-535b-48bd-ac98-e3e40787157f)

```text
§4. Naar aanleiding van een betreding op grond van paragraaf 2 en 3 wordt een volledige lijst van alle tijdens de betreding uitgeoefende toezichtrechten opgenomen in het proces-verbaal of verslag van vaststelling dat naar aanleiding daarvan wordt opgesteld, of in een betredingsrapport als er geen proces-verbaal of verslag is opgemaakt.
```

### flemish-enforcement-framework-decree-2023-codex p-472dcd8922df03d2271ab223 (cited by lk-b15bcd95-535b-48bd-ac98-e3e40787157f)

```text
Het nemen van toegang tot een informaticasysteem in het kader van de uitoefening van toezichtrechten is, bij gebreke aan de voorafgaande toestemming van de verantwoordelijke voor het informaticasysteem, onderworpen aan de machtiging van de politierechter, bedoeld in artikel 18, §2. Voordat het onderzoek wordt aangevat, wordt elke externe verbinding van dat informaticasysteem verhinderd.
Als in de betrokken informaticasystemen opgeslagen gegevens aangetroffen worden die in aanmerking komen om in bewaring te nemen met toepassing van artikel 17, maar de bewaarneming van de drager daarvan niet wenselijk is, worden die gegevens en de gegevens die noodzakelijk zijn om die te kunnen verstaan, gekopieerd op dragers die toebehoren aan de overheid. In geval van dringendheid of om technische redenen, kunnen dragers gebruikt worden die ter beschikking staan van personen die gerechtigd zijn om het informaticasysteem te gebruiken.
Als de gegevens, vermeld in het tweede lid, het voorwerp van de inbreuk of het misdrijf vormen of voortgekomen zijn uit de inbreuk of het misdrijf of als ze een gevaar opleveren voor de integriteit van informaticasystemen of gegevens die door middel daarvan worden opgeslagen, verwerkt of overgedragen, worden alle passende technische middelen aangewend om die gegevens ontoegankelijk te maken of, nadat daarvan een kopie is genomen, te verwijderen. In andere gevallen kan het verdere gebruik van alle of een deel van die gegevens worden toegestaan als dat geen gevaar voor de vervolging oplevert.
Tenzij de identiteit of woonplaats van de verantwoordelijke van het informaticasysteem redelijkerwijze niet achterhaald kan worden, wordt die verantwoordelijke zo spoedig mogelijk op de hoogte gebracht van het onderzoek van het informaticasysteem. De verantwoordelijke ontvangt in voorkomend geval een samenvatting van de gegevens die zijn gekopieerd, ontoegankelijk gemaakt of verwijderd conform het derde lid.
De passende technische middelen worden aangewend om de integriteit en de vertrouwelijkheid van de gegevens, vermeld in het tweede lid, te waarborgen en om ze te bewaren. De voormelde verplichting geldt ook als gegevens die worden opgeslagen, verwerkt of overgedragen in een informaticasysteem, samen met hun drager in bewaring worden genomen.
```

### flemish-enforcement-framework-decree-2023-codex p-7be479cfd700c6b8340abbb3 (context by lk-b15bcd95-535b-48bd-ac98-e3e40787157f)

```text
§1. Naast de bevoegdheden die de toezichthouders rechtstreeks ontlenen aan de hoedanigheden, vermeld in artikel 8, §1, derde lid, beschikken de toezichthouders voor het opsporingsonderzoek over de toezichtrechten, vermeld in afdeling 2, en de bevoegdheden, vermeld in deze afdeling.
```

### flemish-enforcement-framework-decree-2023 p-d4a3d6d6e0f57389e397ebd0 (context by lk-b15bcd95-535b-48bd-ac98-e3e40787157f)

```text
Art. 20. § 1. Naast de bevoegdheden die de toezichthouders rechtstreeks ontlenen aan de hoedanigheden, vermeld in artikel 8, § 1, derde lid, beschikken de toezichthouders voor het opsporingsonderzoek over de toezichtrechten, vermeld in afdeling 2, en de bevoegdheden, vermeld in deze afdeling.
§ 2. Verdachten zijn in het kader van een opsporingsonderzoek nooit verplicht om belastende verklaringen over hun deelname aan het misdrijf of de inbreuk af te leggen.
Verdachten zijn in het kader van een opsporingsonderzoek alleen verplicht om documenten, informatiedragers en ander materiaal te verschaffen die een bestaan kennen onafhankelijk van hun wil en waar specifiek om wordt verzocht.
De toezichthouder brengt de verdachte van de in deze paragraaf vermelde rechten op de hoogte telkens hij hem in het kader van een opsporingsonderzoek om inlichtingen vraagt of hem verzoekt documenten, informatiedragers en ander materiaal te verschaffen.
```

### fire-safety-royal-decree-1994 p-78eef66e950c559626319777 (cited by lk-c5ab9bf2-05cc-42a4-83d9-42f603672546, lk-d7902175-56dc-4aeb-ae55-6ae5d501c1bf, lk-e45f43dc-080a-4a46-acfc-40f416723c85, lk-f1ac4a9e-1955-4501-b2cd-4af16779f706, lk-f2b2085d-ecde-4e66-bf19-d4a97bd4a8ee, lk-f39acfe4-2022-43de-8c38-4e8d897dccae)

```text
- bevindt de onderrand van de onderste verluchtingsopening zich op minder dan 30 cm van het laagste punt van het stooklokaal;
- mag het kanaal of het kanaalstelsel van de bovenste verluchtingsopening die het stooklokaal met de buitenlucht verbindt, geen neerwaartse helling hebben.
- als de brandstof zwaarder is dan lucht:
- bevindt de bovenrand van de bovenste verluchtingsopening zich op minder dan 30 cm van het hoogste punt van het stooklokaal;
- bevindt de onderrand van de onderste verluchtingsopening zich gelijk met de vloer van het stooklokaal;
- mag het kanaal of het kanaalstelsel van de onderste verluchtingsopening die het stooklokaal met de buitenlucht verbindt, geen opwaartse helling hebben;
- mogen de vloeren van de lokalen die aan het stooklokaal grenzen en daarmee in verbinding staan, zich niet op een lager peil dan dat van de vloer van het stooklokaal bevinden.
De verluchtingsopeningen mogen uitgerust worden met gemotoriseerde verluchtingskleppen.
4.5.2.3 De automatische uitschakeling van de energietoevoer en de opening van de eventuele gemotoriseerde verluchtingskleppen wordt als volgt bevolen:
- automatisch bij de detectie van een gaslek in het stooklokaal ;
- automatisch bij de detectie van een brand in het stooklokaal;
- automatisch bij een defect aan de energiebron, de voeding of de bediening (toestel met positieve veiligheid).
4.5.2.4 Bovendien, moet het mogelijk zijn om de energietoevoer (elektrisch en brandstof) manueel uit te schakelen via een bediening gelegen buiten het stooklokaal.
De manuele uitschakeling van de brandstoftoevoer wordt verzekerd door een handmatig bediende sectioneerkraan voorzien in de gastoevoer naar de stookafdeling, zodat de gastoevoer van buiten de stookafdeling, op een bereikbare plaats buiten het gebouw of een ruimte binnen het gebouw waartoe men toegang heeft zonder sleutel, op een afstand van maximum 20 van de stookafdeling, zonder hulpmiddelen kan worden bediend in geval van nood.
De kraan van de gasmeter of tussengasmeter kan de functie van deze sectioneerkraan vervullen indien aan bovenstaande voorwaarden voldaan is.
4.6 Brandstofopslagruimtes
4.6.1 Toegelaten uitrustingen
Alleen de volgende uitrustingen zijn toegelaten in de brandstofopslagruimtes:
- uitrustingen voor de opslag of het vervoer van brandstoffen;
- taakgerichte uitrustingen, zoals kunstlicht en gasmeter, en de veiligheidsuitrustingen, zoals de brandbestrijdingsmiddelen, die enkel de stookafdeling bedienen;
```

### fire-safety-royal-decree-1994 p-c9132d78cf8069fe6fb3f442 (cited by lk-c5ab9bf2-05cc-42a4-83d9-42f603672546, lk-d7902175-56dc-4aeb-ae55-6ae5d501c1bf, lk-e45f43dc-080a-4a46-acfc-40f416723c85, lk-f1ac4a9e-1955-4501-b2cd-4af16779f706, lk-f2b2085d-ecde-4e66-bf19-d4a97bd4a8ee)

```text
- ventilatie-uitrustingen die enkel de stookafdeling bedienen.
4.6.2 Opslagruimtes voor vloeibare brandstof
Voor brandstofopslagruimtes gelden de voorschriften van titel 5 "Opslagplaatsen voor ontvlambare vloeistoffen" van boek III van de codex over het welzijn op het werk.
Deze voorschriften gelden ook voor brandstofopslagruimtes in gebouwen waar geen arbeidsplaatsen zijn, mits volgende wijzigingen:
- artikel III.5-8 en punt 2.1 van bijlage III.5-1, die verwijzen naar de voorschriften van artikel 52 van het Algemeen reglement op de arbeidsbescherming (ARAB), zijn niet van toepassing;
- de beheerder van het gebouw houdt de verslagen van de beproevingen en dichtheidsonderzoeken ter beschikking van de met het toezicht belaste ambtenaren.
4.6.3 Opslagruimtes voor vaste brandstof
4.6.3.1 Bescherming tegen vlamterugslag
Het transportsysteem tussen het stooklokaal en de brandstofopslagruimte is uitgerust met een geschikte uitrusting die de terugslag van vlammen vermijdt om de brandverspreiding te voorkomen.
4.6.3.2 Opslagruimte voor een grote hoeveelheid brandstof
In brandstofopslagruimtes waarvan de capaciteit zodanig is dat de totale brandlast van de brandstofopslagruimte groter is dan 187,5 GJ :
- moeten de toestellen minstens van categorie 3 zijn (toestellen die ontworpen zijn om een normaal beschermingsniveau te bieden in een omgeving die weinig waarschijnlijk explosief is en waar een dergelijk gevaar van korte duur is) overeenkomstig de ATEX-reglementering;
- moeten de elektrische toestellen minstens IP 54 zijn.
Bovendien, moeten deze brandstofopslagruimtes toegankelijk zijn om de brandweer in staat te stellen tussen te komen en de brandstof af te voeren nadat de brand is geblust.
4.6.3.3 Bijzondere bepalingen voor pelletsilo's
De pellets worden opgeslagen in silo's. In het gebouw moeten deze silo's opgesteld worden in een brandstofopslagruimte. De brandstofopslagruimte kan ook meteen als silo (silo op maat) worden gebruikt.
4.6.3.3.1 Laden van de silo's
Bij pneumatisch vullen mag er geen sprake zijn van overdruk of onderdruk in een silo. Het is noodzakelijk om de silo uit te rusten met minstens één aansluiting voor het inblazen van de pellets en één aansluiting voor het aanzuigen.
De transportleidingen en hun ophangingen moeten uit staal zijn en zijn verbonden met de hoofdaardingsklem door een hoofdequipotentiale geleider overeenkomstig het Algemeen reglement op de elektrische installaties (A.R.E.I.).
4.6.3.3.2 Bescherming tegen giftige gassen
```

### fire-safety-royal-decree-1994 p-8ae280be87ceb59a7c68ba7c (cited by lk-c5ab9bf2-05cc-42a4-83d9-42f603672546, lk-d7902175-56dc-4aeb-ae55-6ae5d501c1bf, lk-e45f43dc-080a-4a46-acfc-40f416723c85, lk-f1ac4a9e-1955-4501-b2cd-4af16779f706, lk-f2b2085d-ecde-4e66-bf19-d4a97bd4a8ee)

```text
Door het ontgassen van pellets en storingen in het verbrandingstoestel kunnen giftige gassen, zoals koolstofmonoxide, in de silo vrijkomen. Eén van de volgende twee bepalingen is derhalve van toepassing:
- ofwel moet de silo luchtdicht zijn;
- ofwel moet de brandstofopslagruimte luchtdicht ten opzichte van de rest van het gebouw en naar buiten verlucht zijn, hetzij rechtstreeks, hetzij via een kanaalstelsel, om de opeenhoping van giftige gassen te voorkomen.
Bij de ingang van de brandstofopslagruimte wijst een specifieke signalisatie op de veiligheidsvoorschriften:
- de toegang tot de brandstofopslagruimte is voorbehouden voor bevoegde personen;
- alvorens de brandstofopslagruimte te betreden, moet deze zodanig worden verlucht zodat een gevaarlijke concentratie van giftige gassen wordt vermeden.
4.7 Leidingen en kanalen in de stooklokalen met verbrandingstoestellen met een gecumuleerd verbrandingsdebiet groter dan of gelijk aan 75 kW en brandstofopslagruimtes
Leidingen voor gas, fluïda, vaste stoffen, elektriciteit of elektromagnetische golven en ventilatie-, rook- en verbrandingsluchttoevoerkanalen zijn alleen toegelaten als zij slechts dienen voor de werking van de uitrustingen die in deze stookafdelingen geïnstalleerd zijn.
Water- en waterafvoerleidingen zijn toegelaten in deze stookafdelingen.
Elke andere leiding is verboden in deze stookafdelingen.
4.8 Rook- en verbrandingsluchttoevoerkanalen
De rookkanalen:
1. Hetzij dezelfde brandweerstand hebben als vereist is voor de technische kokers;
2. Hetzij worden ze in een eigen technische koker geplaatst;
3. Hetzij worden ze in een technische koker die gedeeld wordt met andere leidingen en kanalen, maar daarvan gescheiden is door een wand EI 30.
In de gevallen 2 en 3 mogen de verbrandingsluchttoevoerkanalen in dezelfde koker of deel van koker worden geplaatst als de rookkanalen.
Het ontwerp, de installatie en de uitvoering van de rook- en verbrandingsluchttoevoerkanalen voldoen aan de regels van goed vakmanschap en aan de geldende normen terzake.
De doorvoeringen van brandwerende wanden door rook- en verbrandingsluchttoevoerkanalen die ontworpen en uitgevoerd zijn volgens de regels van goed vakmanschap en aan de geldende normen terzake, worden verondersteld te voldoen aan de voorschriften van punt 3.1 van de bijlagen 2/1, 3/1 en 4/1.
4.9 Afwijkende bepalingen
Voor de gebouwen waarvoor de aanvraag voor de bouw werd ingediend vóór 1 juli 2022, gelden de volgende afwijkende bepalingen:
```

### fire-safety-royal-decree-1994 p-b9dca0cac0892553208bed84 (context by lk-c5ab9bf2-05cc-42a4-83d9-42f603672546, lk-d7902175-56dc-4aeb-ae55-6ae5d501c1bf, lk-e45f43dc-080a-4a46-acfc-40f416723c85, lk-f1ac4a9e-1955-4501-b2cd-4af16779f706, lk-f2b2085d-ecde-4e66-bf19-d4a97bd4a8ee, lk-f39acfe4-2022-43de-8c38-4e8d897dccae)

```text
De specifieke eisen betreffende de interventiewegen hangen af van het beveiligingstype van de parkeerbouwlaag.
3.8.1.1 Beveiligingstype "RWA"
De interventie van de brandweer moet kunnen gebeuren:
- ofwel via een helling zonder parkeerzones voor voertuigen;
- ofwel rechtstreeks vanaf de ingang van de parking bestemd voor de tussenkomst van de brandweer (cf. punt 7.2 van de bijlage 1).
Ter hoogte van het getroffen deelcompartiment moet de toegang tot dit deelcompartiment vanaf deze helling of de ingang van de parking bestemd voor de tussenkomst van de brandweer:
- ofwel rechtstreeks gebeuren;
- ofwel via ten hoogste één ander deelcompartiment.
3.8.1.2 Beveiligingstype "Sprinkler"
De interventie van de brandweer moet kunnen gebeuren:
- ofwel via een helling zonder parkeerzones voor voertuigen;
- ofwel via een uitgang van de parking (cf. punt 3.7.1);
- ofwel rechtstreeks vanaf de ingang van de parking bestemd voor de tussenkomst van de brandweer (cf. punt 7.2 van de bijlage 1).
Ter hoogte van het getroffen deelcompartiment moet de toegang tot dit deelcompartiment vanaf deze helling, de uitgang van de parking of de ingang van de parking bestemd voor de tussenkomst van de brandweer rechtstreeks zijn.
3.8.1.3 Beveiligingstype "Ventilatieopening"
De interventie van de brandweer moet kunnen gebeuren:
- ofwel via een helling zonder parkeerzones voor voertuigen;
- ofwel rechtstreeks vanaf de ingang van de parking bestemd voor de tussenkomst van de brandweer (cf. punt 7.2 van de bijlage 1).
Ter hoogte van het getroffen deelcompartiment moet de toegang tot dit deelcompartiment vanaf deze helling of de ingang van de parking bestemd voor de tussenkomst van de brandweer rechtstreeks zijn.
3.8.1.4 Beveiligingstype "RWA & Sprinkler" of "Open"
```

### fire-safety-royal-decree-1994 p-3263ada213a4e01118f846d1 (cited by lk-c5ab9bf2-05cc-42a4-83d9-42f603672546, lk-d7902175-56dc-4aeb-ae55-6ae5d501c1bf, lk-e45f43dc-080a-4a46-acfc-40f416723c85, lk-f1ac4a9e-1955-4501-b2cd-4af16779f706, lk-f2b2085d-ecde-4e66-bf19-d4a97bd4a8ee, lk-f39acfe4-2022-43de-8c38-4e8d897dccae)

```text
De interventie van de brandweer moet kunnen gebeuren:
- ofwel via een helling zonder parkeerzones voor voertuigen;
- ofwel via een uitgang van de parking (cf. punt 3.7.1);
- ofwel rechtstreeks vanaf de ingang van de parking bestemd voor de tussenkomst van de brandweer (cf. punt 7.2 van de bijlage 1).
De deelcompartimentering is niet van toepassing op de parkings van het beveiligingstype "RWA & Sprinkler" of "Open" (cf. punt 3.3.5).
3.8.2 Centrale controle- en bedieningspost
Bij elke ingang van de parking bestemd voor de tussenkomst van de brandweer geeft een signalisatie die duidelijk zichtbaar en herkenbaar is voor de brandweer, aan of de parking beschikt over een centrale controle- en bedieningspost en de plaats ervan in het gebouw.
3.8.3 Plannen van de parking
Een exemplaar van de plannen van de parking (inplanting, plannen, doorsnedes, ...) is ter beschikking van de brandweer in de centrale controle- en bedieningspost, of als het niet over een dergelijke post beschikt, bij elke ingang van de parking bestemd voor de tussenkomst van de brandweer.
De beschermingsmiddelen, blusmiddelen en interventiewegen zijn aangegeven op die plannen.]4
[5 4 DE STOOKAFDELINGEN
4.1 Voorwerp
Dit hoofdstuk bepaalt de voorwaarden waaraan het ontwerp, de bouw en de inrichting van de stookafdelingen moeten voldoen om:
a) het ontstaan, de ontwikkeling en de voortplanting van brand te voorkomen;
b) de veiligheid van de aanwezigen te waarborgen;
c) preventief het ingrijpen van de brandweer te vergemakkelijken.
4.2 Toepassingsgebied
De bepalingen van dit hoofdstuk zijn van toepassing op de stookafdelingen bedoeld in het punt 5.1.2.2 van de bijlagen 2/1, 3/1 en 4/1 van dit besluit.
4.3 Algemeen
Verbrandingstoestellen mogen niet worden geïnstalleerd in trappenhuizen en evacuatiewegen.
```

### fire-safety-royal-decree-1994 p-2b875e301a928e0600cc0a97 (cited by lk-c5ab9bf2-05cc-42a4-83d9-42f603672546, lk-d7902175-56dc-4aeb-ae55-6ae5d501c1bf, lk-e45f43dc-080a-4a46-acfc-40f416723c85, lk-f1ac4a9e-1955-4501-b2cd-4af16779f706, lk-f2b2085d-ecde-4e66-bf19-d4a97bd4a8ee, lk-f39acfe4-2022-43de-8c38-4e8d897dccae)

```text
4.4 Installaties voor opslag en drukreductie van vloeibaar petroleumgas
De installaties voor opslag en drukreductie van vloeibaar petroleumgas, gebruikt voor de verwarming van het gebouw en de productie van warm water, liggen buiten het gebouw.
Dit voorschrift is niet van toepassing op de individuele tweedetrapsdrukregelaar(s) onmiddellijk vóór het verbrandingstoestel van een installatie met dubbele ontspanning die voldoet aan de voorschriften van de norm NBN D 51-006.
4.5 Stooklokalen met verbrandingstoestellen met een gecumuleerd verbrandingsdebiet groter dan of gelijk aan 75 kW
4.5.1 Toegelaten uitrustingen
Alleen de volgende uitrustingen zijn toegelaten in de stooklokalen met verbrandingstoestellen met een gecumuleerd verbrandingsdebiet groter dan of gelijk aan 75 kW :
- toestellen die rechtstreeks betrokken zijn bij de werking van de verbrandingstoestellen, zoals laders, inrichtingen voor het behandelen van de as en individuele tweedetrapsdrukregelaars bedoeld in de uitzondering opgenomen in punt 4.4;
- elektrische toestellen bestemd voor de centrale verwarming of voor de productie van warm water, zoals elektrische warmtepompen, elektrische ketels en elektrische warmwatertoestellen;
- toestellen die deel uitmaken van de centrale verwarmingsinstallatie of van de installatie voor het aanmaken van warm water, zoals pomp, circulatiepompen, hydrofoorgroep, warmtewisselaar, warmwateraccumulator, toestel voor de brandstofbehandeling (voorverwarmer, filter, pomp, ... ), watermeter en elektriciteitsbord dat enkel de stookafdeling bedient;
- taakgerichte uitrustingen, zoals kunstlicht en gasmeter, en de veiligheidsuitrustingen, zoals de brandbestrijdingsmiddelen, die enkel de stookafdeling bedienen;
- ventilatie-uitrustingen die enkel de stookafdeling bedienen;
- uitrustingen voor de behandeling van water, zoals filter en waterverzachter.
4.5.2 Stooklokalen die gevoed worden met gasvormige brandstof
4.5.2.1 De energietoevoer (elektrisch en brandstof) van het stooklokaal is uitgerust met een automatische uitschakeling.
De automatische uitschakeling van de brandstoftoevoer wordt verzekerd door een magneetafsluiter die zich bevindt:
- hetzij in het stooklokaal waar de gastoevoerleiding binnenkomt;
- hetzij in open lucht.
4.5.2.2 Het stooklokaal is voorzien van twee verluchtingsopeningen, één bovenaan, de andere onderaan, elk met een doorsnede van minstens 4 dm2. Deze verluchtingsopeningen verbinden het stooklokaal met de open lucht, hetzij rechtstreeks, hetzij via een kanaalstelsel. Bovendien:
- als de brandstof lichter is dan lucht:
- bevindt de bovenrand van de bovenste verluchtingsopening zich op minder dan 30 cm van het hoogste punt van het stooklokaal;
```

### fire-safety-royal-decree-1994 p-097bcd5d7ec882c4a7d2202b (cited by lk-c5ab9bf2-05cc-42a4-83d9-42f603672546, lk-d7902175-56dc-4aeb-ae55-6ae5d501c1bf, lk-e45f43dc-080a-4a46-acfc-40f416723c85, lk-f1ac4a9e-1955-4501-b2cd-4af16779f706, lk-f2b2085d-ecde-4e66-bf19-d4a97bd4a8ee, lk-f39acfe4-2022-43de-8c38-4e8d897dccae)

```text
- Punt 4.3: Niet van toepassing op verbrandingstoestellen die vóór 1 juli 2022 zijn geïnstalleerd;
- Punten 4.5.1 en 4.6.1: Niet van toepassing op uitrustingen die vóór 1 juli 2022 zijn geïnstalleerd;
- Punten 4.5.2.1, 4.5.2.3 en 4.5.2.4: Enkel van toepassing op stooklokalen waarin één of meerdere verbrandingstoestellen geïnstalleerd of gemoderniseerd werden vanaf 1 juli 2022;
- Punten 4.5.2.2, 4.6.2, 4.6.3 en 4.7: Niet van toepassing.]5
[6 5 GROENDAKEN
5.1 Voorwerp
Dit hoofdstuk bepaalt de voorwaarden waaraan het ontwerp, de bouw en de inrichting van de groendaken moeten voldoen om:
a) het ontstaan, de ontwikkeling en de voortplanting van brand te voorkomen;
b) de veiligheid van de aanwezigen te waarborgen;
c) preventief het ingrijpen van de brandweer te vergemakkelijken.
5.2 Toepassingsgebied
De bepalingen van dit hoofdstuk zijn van toepassing op de groendaken bedoeld in het punt 8.1 van de bijlage 5/1 en het punt 6.6 van de bijlage 6 van dit besluit.
(Beeld niet opgenomen om technische redenen, zie B.St. van 23-06-2022, p. 52273)
5.3 Substraatlaag.
De substraatlaag is minimum 3 cm dik.
Indien de substraatlaag een dikte heeft van minder dan of gelijk aan 10 cm, bevat het substraat maximum 20% organische stoffen (in massapercentage).
Indien de substraatlaag niet voldoet aan de in de eerste twee leden vermelde vereisten, kan deze substraatlaag toch toegepast worden mits de laag behoort tot klasse BROOF (t1) volgens een test conform de norm CEN/TS 1187 onder een hoek van 15° in droge toestand en zonder plantenbegroeiing.
In industriegebouwen mag de dikte van de substraatlaag niet meer dan 10 cm bedragen.
5.4 Compartimentering van de groendaken.
De groendaken worden opgedeeld in compartimenten met een maximale lengte van 40 m.
```

### fire-safety-royal-decree-1994 p-3ef6aee48e5bf3bcc7717fc2 (cited by lk-c5ab9bf2-05cc-42a4-83d9-42f603672546, lk-d7902175-56dc-4aeb-ae55-6ae5d501c1bf, lk-e45f43dc-080a-4a46-acfc-40f416723c85, lk-f1ac4a9e-1955-4501-b2cd-4af16779f706, lk-f2b2085d-ecde-4e66-bf19-d4a97bd4a8ee, lk-f39acfe4-2022-43de-8c38-4e8d897dccae)

```text
Aan weerskanten van de grens van het compartiment is de hoogte van de omliggende vegetatie lager dan of gelijk aan de grens van de omliggende vegetatie die berekend werd ten opzichte van de grens van het compartiment (zie bijlage 1 "Terminologie").
Indien er een wand E 30 is op de grens van het compartiment, dan is he gelijk aan de hoogte ervan.
5.5 Scheiding tussen de groendaken en de aangrenzende gebouwen.
Aan weerskanten van de middenas is de hoogte van de omliggende vegetatie lager dan of gelijk aan de grens van de omliggende vegetatie die berekend werd ten opzichte van de middenas (zie bijlage 1 "Terminologie").
Indien er een wand E 30 is op de middenas, dan is he gelijk aan de hoogte ervan.
5.6 Lichtkoepels, ventilators, rookafvoerbuizen of openingen in de groendaken.
De hoogte van de omliggende vegetatie is lager dan of gelijk aan de grens van de omliggende vegetatie die berekend werd ten opzichte van de rand van de opening (zie bijlage 1 "Terminologie").
Indien de opening verhoogd is door wanden E 30, dan is he gelijk aan hun hoogte.
5.7 Vensters, ventilators, rookafvoerbuizen of openingen die ingebouwd zijn in de gevels die uitgeven op de groendaken.
De hoogte van de omliggende vegetatie is lager dan of gelijk aan de grens van de omliggende vegetatie die berekend werd ten opzichte van de opening in de gevel (zie bijlage 1 "Terminologie"), zowel loodrecht als parallel met de gevel.
Indien de opening een steunmuur E 30 heeft, dan is he gelijk aan de hoogte ervan.
5.8 Niet-brandbare strook.
Indien er een strook is langs de grens van het compartiment, de middenas of de opening waarin geen vegetatie mag zijn omdat de grens van de omliggende vegetatie er negatief of te klein is, dan moet deze strook gerealiseerd worden in materialen van minimum klasse A2FL-s2.]6
----------
(1)<KB 2016-12-07/20, art. 93, 009; Inwerkingtreding : 01-04-2017>
(2)<KB 2022-05-20/16, art. 49, 010; Inwerkingtreding : 01-07-2022>
(3)<KB 2022-05-20/16, art. 50, 010; Inwerkingtreding : 01-07-2022>
(4)<KB 2022-05-20/16, art. 51, 010; Inwerkingtreding : 01-07-2022>
(5)<KB 2022-05-20/16, art. 52, 010; Inwerkingtreding : 01-07-2022>
(6)<KB 2022-05-20/16, art. 53, 010; Inwerkingtreding : 01-07-2022>
```

### fire-safety-royal-decree-1994 p-926f7104e483401b3cace260 (context by lk-c5ab9bf2-05cc-42a4-83d9-42f603672546, lk-d7902175-56dc-4aeb-ae55-6ae5d501c1bf, lk-e45f43dc-080a-4a46-acfc-40f416723c85, lk-f1ac4a9e-1955-4501-b2cd-4af16779f706, lk-f2b2085d-ecde-4e66-bf19-d4a97bd4a8ee, lk-f39acfe4-2022-43de-8c38-4e8d897dccae)

```text
Tekst
```

### fire-safety-royal-decree-1994 p-cf0feb19503e93013f112731 (cited by lk-c5ab9bf2-05cc-42a4-83d9-42f603672546, lk-d7902175-56dc-4aeb-ae55-6ae5d501c1bf, lk-e45f43dc-080a-4a46-acfc-40f416723c85, lk-f1ac4a9e-1955-4501-b2cd-4af16779f706, lk-f2b2085d-ecde-4e66-bf19-d4a97bd4a8ee, lk-f39acfe4-2022-43de-8c38-4e8d897dccae)

```text
Artikel 1. <KB 2003-04-04/58, art. 1, 005; Inwerkingtreding : 04-04-2003> De technische specificaties die opgenomen zijn in de bijlagen van dit besluit zijn van toepassing op :
- de op te richten gebouwen;
- de uitbreidingen aan bestaande gebouwen maar beperkt tot het gedeelte van de uitbreiding.
De basisnormen zijn niet van toepassing op bestaande gebouwen.
Als " bestaande gebouwen " worden beschouwd :
- de hoge en middelhoge gebouwen waarvoor de bouwaanvraag werd ingediend vóór 26 mei 1995;
- de lage gebouwen waarvoor de bouwaanvraag werd ingediend vóór 1 januari 1998.
```

### fire-safety-royal-decree-1994 p-82402def7f88840bbc03af64 (context by lk-c5ab9bf2-05cc-42a4-83d9-42f603672546, lk-d7902175-56dc-4aeb-ae55-6ae5d501c1bf, lk-e45f43dc-080a-4a46-acfc-40f416723c85, lk-f1ac4a9e-1955-4501-b2cd-4af16779f706, lk-f2b2085d-ecde-4e66-bf19-d4a97bd4a8ee, lk-f39acfe4-2022-43de-8c38-4e8d897dccae)

```text
Art. 2.Deze technische specificaties zijn van toepassing op alle [1 ...]1 gebouwen zoals gedefinieerd in de bijlagen bij dit besluit ongeacht hun bestemming.
[1 Ongeacht of een technische specificatie een versoepeling of een verzwaring van de eis inzake brandveiligheid inhoudt, geldt dat een gebouw wordt verondersteld eveneens aan bepaalde technische specificaties te voldoen indien dit gebouw aan de overeenstemmende technische specificaties voldoet die van toepassing zijn op een willekeurig gebouw van dezelfde categorie waarvoor de aanvraag voor de bouw later werd ingediend.]1
----------
(1)<KB 2016-12-07/20, art. 2, 009; Inwerkingtreding : 01-04-2017>
```

### fire-safety-royal-decree-1994 p-91b384087c9ead6fedf813f5 (context by lk-c5ab9bf2-05cc-42a4-83d9-42f603672546, lk-d7902175-56dc-4aeb-ae55-6ae5d501c1bf, lk-e45f43dc-080a-4a46-acfc-40f416723c85, lk-f1ac4a9e-1955-4501-b2cd-4af16779f706, lk-f2b2085d-ecde-4e66-bf19-d4a97bd4a8ee, lk-f39acfe4-2022-43de-8c38-4e8d897dccae)

```text
Handtekening
Gegeven te Brussel, 7 juli 1994.
ALBERT
Van Koningswege :
De Minister van Binnenlandse Zaken,
L. TOBBACK
De Minister van Wetenschapsbeleid en van Infrastructuur,
J.-M. DEHOUSSE
De Minister van Tewerkstelling en Arbeid,
Mevr. M. SMET
```

### flemish-enforcement-framework-decree-2023 p-bec001bd0351034ff2d3ed40 (context by lk-c5cdf1b8-5037-4f59-9128-a905f3ce4f18)

```text
Art. 103 TOEKOMSTIG RECHT.
Met behoud van de toepassing van de afwijkende bepalingen, vermeld in dit decreet en andere Vlaamse regelgeving, zijn alle personen die informatie verkrijgen op grond van de uitoefening van de aan hen door dit decreet toegekende bevoegdheden, verplicht tot de strikte geheimhouding ervan. Als die geheimhoudingsplicht bewust wordt genegeerd, wordt dat gestraft met een [1 straf van niveau 2. In afwijking van artikel 52 van het Strafwetboek bedraagt de maximale geldboete 8000 euro]1.
In afwijking van het eerste lid kunnen de beboetingsinstanties de verkregen informatie delen met het openbaar ministerie, de hiërarchisch bevoegde minister of andere beboetingsinstanties, als dat noodzakelijk is voor de uitoefening van de bevoegdheden van opsporing en vervolging van die beboetinginstanties.
----------
(1)<DVR 2026-06-05/07, art. 85, 006; Inwerkingtreding : 08-09-2026>
```

### flemish-enforcement-framework-decree-2023 p-fa7723ef1ea9db8565432c76 (cited by lk-c5cdf1b8-5037-4f59-9128-a905f3ce4f18)

```text
Art. 104. Het verhinderen van de regelmatige inzet van toezichtrechten door toezichthouders wordt gestraft met een geldboete van 250 tot 250.000 euro.
De personen die een verzegeling als vermeld in artikel 63, § 4, van dit decreet, doorbreken of de voorwaarden, verbonden aan de opheffing ervan, schenden, worden gestraft met de straffen, vermeld in artikel 284 tot en met 288 van het Strafwetboek.
De personen, vermeld in artikel 65, § 4, tweede lid, worden gesanctioneerd met een bestuurlijke geldboete van 100 tot 10.000 euro.
```

### flemish-enforcement-framework-decree-2023 p-1417ddfc7bfa27768abb48a8 (cited by lk-c5cdf1b8-5037-4f59-9128-a905f3ce4f18)

```text
Art. 104 TOEKOMSTIG RECHT.
Het verhinderen van de regelmatige inzet van toezichtrechten door toezichthouders wordt gestraft met een [1 straf van niveau 1. In afwijking van artikel 36, negende lid, en artikel 38, negende lid, van het Strafwetboek bedraagt de maximale geldboete 2.000.000 euro]1.
De personen die een verzegeling als vermeld in artikel 63, § 4, van dit decreet, doorbreken of de voorwaarden, verbonden aan de opheffing ervan, schenden, worden gestraft met de straffen, vermeld [1 artikel 666 en 667]1 van het Strafwetboek.
De personen, vermeld in artikel 65, § 4, tweede lid, worden gesanctioneerd met een bestuurlijke geldboete van 100 tot 10.000 euro.
----------
(1)<DVR 2026-06-05/07, art. 86, 006; Inwerkingtreding : 08-09-2026>
HOOFDSTUK 12. - Slotbepalingen
```

### flemish-enforcement-framework-decree-2023 p-bf42ff51af49705fb805ac38 (context by lk-c5cdf1b8-5037-4f59-9128-a905f3ce4f18)

```text
Art. 105. § 1. Vanaf de van toepassingstelling van dit decreet op Vlaamse regelgeving, wordt het recht om een bestuurlijke sanctie op te leggen wegens een schending van Vlaamse regelgeving conform de bepalingen van dit decreet uitgeoefend door de beboetingsinstantie die voor de Vlaamse regelgeving in kwestie bevoegd is.
Vanaf de van toepassingstelling van dit decreet op Vlaamse regelgeving, wordt het recht om herstelmaatregelen op te leggen of te doen opleggen met het oog op het herstel van publieke schade als gevolg van een schending van Vlaamse regelgeving uitgeoefend conform de bepalingen van dit decreet door de herstelinstantie die voor de Vlaamse regelgeving in kwestie bevoegd is.
§ 2. In afwijking van paragraaf 1 worden procedures die gericht zijn op het opleggen van bestuurlijke sancties of bestuurlijke publieke herstel- en beveiligingsmaatregelen, met inbegrip van handhavingsverzoeken, die al formeel waren opgestart vóór dit decreet op de Vlaamse regelgeving in kwestie van toepassing werd, afgehandeld volgens de toen geldende procedurele regels, door de instanties die op dat ogenblik bevoegd waren.
§ 3. De verjaringsregels, vervat in artikel 35, 2°, en artikel 50, zijn, met inbegrip van het geval, vermeld in paragraaf 2, onmiddellijk van toepassing, behalve als het recht om de bestuurlijke sanctie of de publieke herstelmaatregel op te leggen, al is vervallen voor dit decreet op de Vlaamse regelgeving in kwestie van toepassing werd.
Als het recht om publieke herstelmaatregelen op te leggen of te doen opleggen is ontstaan vooraleer artikel 50 van dit decreet erop van toepassing werd, beginnen de termijnen, vermeld in artikel 50 van dit decreet, maar te lopen vanaf de dag waarop artikel 50 van dit decreet op dat recht van toepassing werd. De totale duur van de verjaringstermijn mag evenwel de verjaringstermijn die van toepassing is op dat recht voor artikel 50 van dit decreet erop van toepassing werd, niet overschrijden, onverminderd de toepassing van artikel 26 van de wet van 17 april 1878 houdende de voorafgaande titel van het Wetboek van Strafvordering.
§ 4. Publieke herstelvorderingen die bij het parket regelmatig zijn ingeleid of bij de rechter aanhangig zijn gemaakt voor dit decreet op de Vlaamse regelgeving in kwestie van toepassing werd, worden beoordeeld volgens de regels van dit decreet, zonder dat de herstelvordering moet worden hernomen of de motivering ervan moet worden aangepast.
Jurisdictionele beroepen in procedures die gericht zijn op het opleggen van bestuurlijke sancties of bestuurlijke publieke herstel- en beveiligingsmaatregelen, met inbegrip van handhavingsverzoeken, en die al formeel waren ingesteld voor dit decreet op de Vlaamse regelgeving in kwestie van toepassing werd, worden afgehandeld volgens de toen geldende procedurele regels, door de instanties die op dat ogenblik bevoegd waren.
§ 5. Voor de toepassing van artikel 9, § 3, sturen toezichthouders die kennis krijgen van een schending van Vlaamse regelgeving waarop dit decreet niet toepassing is, hun administratief verslag naar de Vlaamse inspectiedienst die belast is met de handhaving van de geschonden Vlaamse regelgeving.
```

