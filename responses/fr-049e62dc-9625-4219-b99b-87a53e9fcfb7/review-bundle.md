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
  "seconds": 14.7,
  "detail": "run by the remote factory executor at fdd6c3ab006f4c63cf09b4fa808a7b49251b9d9f"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 7.1,
  "detail": "run by the remote factory executor at fdd6c3ab006f4c63cf09b4fa808a7b49251b9d9f"
 }
]
```

## lk-003a09e8-9209-43c0-9849-2c79fbee8326

- inputSha256: `196291e33f88238db1de8c98c8838e0ed29229cff5deb0b41848c37df77d4673`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-dc0111287a8ad2bdcb606fa2 (context), flemish-energy-decree-2009/p-ac7b6205303a0c239b869569 (cited), flemish-energy-decree-2009/p-825cb6ff052f0bb67672f56b (context), be-2023047706-gazette-article/p-6a1ccb37dfbab76cfa207270 (context), be-2023047706-gazette-article/p-ca8b55fbfd2830184ffe97fd (cited), be-2023047706-gazette-article/p-681218fdbf94581fc99996fa (context)

```json
{"schemaVersion":"1.2.0","id":"lk-003a09e8-9209-43c0-9849-2c79fbee8326","kind":"deadline","title":"Energy Decree art. 7.1.1, § 1, fifth paragraph, last two sentences, and sixth paragraph (version from 17 December 2023): the owner of a production installation with a start date before 1 January 2013, or the owner's designee, applies to VEKA for the first five-year supplementary period within six months after the end of the support period, of the third-paragraph extension or of VEKA's refusal of that extension, and for the second five-year period within six months after the first ends; VEKA judges whether the application is well-founded and the applicant supplies the evidence and information; an installation that applies under the fourth paragraph without an earlier third-paragraph application loses all rights to the third-paragraph extension","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-ac7b6205303a0c239b869569","versionId":"1490020","versionStart":"2023-12-17","quote":"De eigenaar van een productie-installatie of de natuurlijke persoon of rechtspersoon die daartoe door hem werd aangewezen kan aan het VEKA een verlenging van de steunperiode, vermeld in het vierde lid, aanvragen voor de eerste vijfjarige periode uiterlijk zes maanden na het verstrijken van de periode, vermeld in het tweede lid, indien geen verlenging op basis van het derde lid werd verkregen of uiterlijk zes maanden na het verstrijken van de termijn van verlenging, vermeld in het derde lid, indien wel een verlenging op basis van het derde lid werd verkregen, of als de aanvraag tot verlenging op basis van het derde lid door het VEKA werd geweigerd uiterlijk zes maanden vanaf die weigering."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-ac7b6205303a0c239b869569","versionId":"1490020","versionStart":"2023-12-17","quote":"De eigenaar van een productie-installatie of de natuurlijke persoon of rechtspersoon die daartoe door hem werd aangewezen kan aan het VEKA een tweede vijfjarige periode, vermeld in dit lid, aanvragen uiterlijk zes maanden na het verstrijken van de eerste vijfjarige periode vermeld in het vierde lid."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-ac7b6205303a0c239b869569","versionId":"1490020","versionStart":"2023-12-17","quote":"Het VEKA oordeelt of een aanvraag, vermeld in het derde, vierde of vijfde lid, van de eigenaar van een productie-installatie of de natuurlijke persoon of rechtspersoon die daartoe door hem werd aangewezen gegrond is. De eigenaar van een productie-installatie of de natuurlijke persoon of rechtspersoon die daartoe door hem werd aangewezen levert daarvoor de vereiste bewijsstukken aan het VEKA. De eigenaar van een productie-installatie of de natuurlijke persoon of rechtspersoon die daartoe door hem werd aangewezen stelt op eenvoudig verzoek alle benodigde aanvullende informatie aan het VEKA ter beschikking."},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-ac7b6205303a0c239b869569","versionId":"1490020","versionStart":"2023-12-17","quote":"Wanneer de eigenaar van een productie-installatie of de natuurlijke persoon of rechtspersoon die daartoe door hem werd aangewezen een aanvraag tot verlenging, als vermeld in het vierde lid, indient zonder dat eerder een aanvraag tot verlenging, vermeld in het derde lid, werd ingediend, dan verliest deze installatie alle rechten tot verlenging van de steunperiode die ze kan verkrijgen op grond van het derde lid."},{"id":"e5","sourceId":"be-2023047706-gazette-article","passageId":"p-ca8b55fbfd2830184ffe97fd","quote":"In artikel 7.1.1, § 2, zesde lid, van hetzelfde decreet"}],"actor":{"text":"The owner of a production installation with a start date before 1 January 2013, or the natural or legal person the owner designated.","evidenceIds":["e1","e2"]},"action":{"text":"May apply to VEKA for the supplementary five-year support period of the fourth paragraph and for the second five-year period of the fifth paragraph, within the periods below, supplying the required evidence and, on simple request, all further information VEKA needs; VEKA judges whether the application is well-founded.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Forfeiture: if the owner or designee applies for the fourth-paragraph extension without having first applied for the third-paragraph extension, the installation loses all rights to the support-period extension it could obtain under the third paragraph.","evidenceIds":["e4"]}],"timing":[{"text":"First five-year period: at the latest six months after the end of the second-paragraph support period if no third-paragraph extension was obtained; at the latest six months after the end of the third-paragraph extension if one was obtained; or, if VEKA refused the third-paragraph extension, at the latest six months from that refusal. Second five-year period: at the latest six months after the end of the first five-year period.","evidenceIds":["e1","e2"]}],"limitations":["LR5 improvement 2026-12-24: split from lk-ace5999d-44cf-4e16-ad51-dc7825ef03ab, which the Opus initial review claude-w25-rev-a (package lp-ade25fb89094ce3583c34134) found joined the supplementary-support entitlement and its calculation with the application deadlines, VEKA's assessment and the applicant's duties, and lacked the forfeiture of third-paragraph rights; the Opus review claude-w25-rev-b also asked for the forfeiture. Quotations re-checked against the archived text. This record states the applications, their deadlines, VEKA's assessment and the forfeiture; the entitlement and calculation are lk-cfb4d51b-66a1-4064-9ebd-be1dc230189e. VEKA's assessment and the evidence duties of the sixth paragraph are kept with the applications rather than split off, because the same sentences also govern the third-paragraph application already held in lk-56143df6-ea03-4c15-8497-a063fcaeabde.","Text: Energy Decree art. 7.1.1, § 1, Codex version 1490020, in force from 17 December 2023; no future version is archived. Point a) of the fourth paragraph is shown as annulled by Constitutional Court judgment no. 8/2014 of 23 January 2014, which is not archived; the annulment is taken from the Codex text only.","Before applying, the applicant pays a fee of EUR 4,000 to the Energy Fund (§ 1/1, lk-f0c75c64-64e5-4c54-aa68-0aa3c558ec7f). The text does not say what follows from a late application beyond the periods themselves; the form of the application and the evidence required are set elsewhere and were not read.","Low construction relevance: only where a construction company owns a renewable installation with a start date before 2013.","Research proposition, not validated. Empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-ace5999d-44cf-4e16-ad51-dc7825ef03ab","evidenceIds":["e1"],"note":"Atomic successor: art. 7.1.1, § 1, fifth paragraph, last two sentences, and sixth paragraph (applications, deadlines, VEKA assessment, forfeiture)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-12-17","evidenceIds":["e1","e2","e3","e4","e5"],"note":"Start of the archived Codex Vlaanderen version of Art. 7.1.1 of the Energy Decree. The application periods in § 1 are probably older: Art. 22 of the decree of 10 November 2023, archived, changed only § 2 of the article. Because the periods run from the end of earlier support, applications were already possible, and some periods had already closed, before this date."},"applicationUntil":{"status":"UNKNOWN","note":"No end date in the archived text. The rule covers only installations with a start date before 2013, so it will run out as their support periods end; no last day is stated."},"verifiedOn":"2026-12-25"}}
```

## lk-00e863d8-137c-470a-b65b-c4bbd76399ce

- inputSha256: `de0427dfe5df9a473421832928aab8497070a1eeab423c9f112606328a9ee32b`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-447b7af81a86b2a8b60d5abe (context), flemish-energy-decree-2009/p-3de825b086e947dd67c7336a (cited), flemish-energy-decree-2009/p-73366566bce9764024d6cd44 (context), flemish-energy-decree-2010/p-c9e3bb5ce5b8e3ce108c20fd (context), flemish-energy-decree-2010/p-817b2f4ff9f0fcb02cfaf197 (cited), flemish-energy-decree-2010/p-fa106950edd35e135b228501 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-00e863d8-137c-470a-b65b-c4bbd76399ce","kind":"obligation","title":"Flemish Energy Decree art. 11.2.1, § 2: a valid energy performance certificate is displayed in a prominent place clearly visible to the public in buildings with a usable floor area greater than 250 m² (from 1 January 2015) that house public services and institutions providing public services to a large number of persons, and from 1 January 2013 in non-residential buildings with a total usable floor area of more than 500 m² frequently visited by the public; the decree names no duty-holder","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-3de825b086e947dd67c7336a","versionId":"1540860","versionStart":"2026-03-21","quote":"§ 2. In gebouwen met een bruikbare vloeroppervlakte groter dan 1 000 m2 en waarin overheidsdiensten en instellingen gevestigd zijn die aan een groot aantal personen overheidsdiensten verstrekken, en die derhalve vaak door het publiek bezocht worden, wordt een geldig energieprestatiecertificaat aangebracht op een opvallende plaats die duidelijk zichtbaar is voor het publiek."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-3de825b086e947dd67c7336a","versionId":"1540860","versionStart":"2026-03-21","quote":"Vanaf 1 januari 2013 wordt de oppervlaktegrens, vermeld in het eerste lid, verlaagd tot 500 m2 en vanaf 1 januari 2015 tot 250 m2."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-3de825b086e947dd67c7336a","versionId":"1540860","versionStart":"2026-03-21","quote":"Met ingang van 1 januari 2013 wordt in niet-residentiële gebouwen met een totale bruikbare vloeroppervlakte van meer dan 500 m2, die frequent door het publiek worden bezocht, een geldig energieprestatiecertificaat aangebracht op een opvallende plaats die duidelijk zichtbaar is voor het publiek."},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-3de825b086e947dd67c7336a","versionId":"1540860","versionStart":"2026-03-21","quote":"De Vlaamse Regering bepaalt de nadere regels om de bruikbare vloeroppervlakte te bepalen."},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-3de825b086e947dd67c7336a","versionId":"1540860","versionStart":"2026-03-21","quote":"De Vlaamse Regering kan bepalen welke delen van het energieprestatiecertificaat aangebracht worden op een opvallende plaats die duidelijk zichtbaar is voor het publiek."},{"id":"e6","sourceId":"flemish-energy-decree-2010","passageId":"p-817b2f4ff9f0fcb02cfaf197","versionId":"1483140","versionStart":"2023-09-07","quote":"De gebruiker van een publiek gebouw met een bruikbare vloeroppervlakte van minstens 250 m2 hangt het voorblad van een geldig energieprestatiecertificaat niet-residentiële gebouwen op een plaats die voor het publiek zichtbaar is in het gebouw of de niet-residentiële gebouweenheid waarop het betrekking heeft."}],"actor":{"text":"Not named: art. 11.2.1, § 2 is worded in the passive ('wordt ... aangebracht') and names no duty-holder. It concerns buildings housing public services and institutions that provide public services to a large number of persons and are therefore often visited by the public, and non-residential buildings frequently visited by the public. The implementing Energy Decision, art. 9.2.10/2, puts the display duty on the user of a public building of at least 250 m² (stated in lk-c4ff7902-a8d4-4ee0-8076-005c8f37bc75).","evidenceIds":["e1","e3","e6"]},"action":{"text":"A valid energy performance certificate is displayed in a prominent place clearly visible to the public, in buildings housing public services with a usable floor area greater than 250 m² (from 1 January 2015) and in non-residential buildings with a total usable floor area of more than 500 m² frequently visited by the public (from 1 January 2013).","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"The Flemish Government sets the detailed rules for determining the usable floor area.","evidenceIds":["e4"]},{"text":"The Flemish Government may determine which parts of the certificate are displayed; the Energy Decision, art. 9.2.10/2 requires the front page of a valid non-residential certificate.","evidenceIds":["e5","e6"]}],"timing":[{"text":"For buildings housing public services the floor-area limit (originally greater than 1,000 m²) was lowered to 500 m² from 1 January 2013 and to 250 m² from 1 January 2015; the non-residential limb applies from 1 January 2013.","evidenceIds":["e1","e2","e3"]}],"quantities":[{"text":"Buildings housing public services: usable floor area greater than ('groter dan') 250 m² from 1 January 2015.","evidenceIds":["e1","e2"]},{"text":"Non-residential buildings frequently visited by the public: total usable floor area of more than ('meer dan') 500 m².","evidenceIds":["e3"]}],"limitations":["P1-011 package rq-488c35400f00d975c1a4601850509aad. Art. 11.2.1 is read in the archived Codex version 1540860 (from 21 March 2026, no end date); the archived Codex JSON lists no other version of this article. Art. 11.2/2.1 is a separate article and does not change art. 11.2.1.","The decree's public-service limit is 'groter dan' 250 m² (strictly greater), while the implementing Energy Decision, art. 9.2.10/2 applies to public buildings with a usable floor area of 'minstens' 250 m² (at least); a public building of exactly 250 m² is covered by the Energy Decision. The user's display duty, the alternative of a valid certificate from construction covering the whole building or unit, and the owner's or right holder's duty to give the user a copy are stated in lk-c4ff7902-a8d4-4ee0-8076-005c8f37bc75 and lk-f38892ba-f78b-4ede-9c7c-35de470f567c and are not repeated here. Art. 9.2.10/2 as read regulates public buildings only; whether another implementing provision covers the decree's non-residential limb (more than 500 m²) was not checked.","Check actual usable floor area, public-visit and institutional conditions, certificate type and implementing rules on visible portions. Do not apply to every office or construction site.","LR5 improvement 2026-12-24: the decree's passive wording is stated (no duty-holder), the two area tests are given as worded ('groter dan' 250 m², 'meer dan' 500 m²) and separated from the implementing rule's 'at least 250 m²', the implementing records are referenced, and the stale commencement note on art. 11.2/2.1 was replaced.","Independent review required. No executable rule; empty collections do not imply absence."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-03-21","evidenceIds":["e1","e2","e3","e4","e5"],"note":"Start of the archived Codex Vlaanderen version of Art. 11.2.1 of the Energy Decree. The thresholds themselves are older: the text dates the 250 m² limit from 1 January 2015 and the 500 m² limit for non-residential buildings from 1 January 2013. Art. 9.2.10/2 of the Energiebesluit, on the front page of the certificate, is quoted in its version from 7 September 2023."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date and no later version of the article is archived; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-0e515778-4d8e-4d09-be61-86c983a6734f

- inputSha256: `36976d608e2b12158e5648b5479f46298504680157cfc64c012cda95c5ee0228`
- dependencyDigests: `{"lk-3453a663-643e-4742-badf-1a0853148f6f": "c499ab13413e6a583f018bcc6d8cbaa5fc4399b5e77105374e761a6e83a76f00"}`
- passages: flemish-energy-decree-2009/p-1a262cc0187d1d6909e27ed9 (cited), flemish-energy-decree-2009/p-4b635ddde11d70c6673968c4 (cited), flemish-energy-decree-2009/p-f50126bd0cf867a5c1ac8b6c (context), flemish-energy-decree-2009/p-2a3769da145e3e7ec711719e (context), be-2017011332-gazette-article/p-4f9ca1989185ff075b43f210 (context), be-2017011332-gazette-article/p-a6f301e2475006272a87643e (cited), be-2017011332-gazette-article/p-c64e68d63d09ae5218e6e08a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0e515778-4d8e-4d09-be61-86c983a6734f","kind":"exception","title":"No further EPB reporter fine for the effects of one forgotten envelope part or one wrongly declared value under the listed items of art. 13.4.7 § 1, first paragraph (non-cumulation rules)","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-4b635ddde11d70c6673968c4","versionId":"1540876","versionStart":"2026-03-21","quote":"Een in de EPB-aangifte vergeten schildeel kan geen aanleiding geven tot verdere beboeting krachtens het eerste lid, 1°, 2°, 3°, 5° en 21°."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-4b635ddde11d70c6673968c4","versionId":"1540876","versionStart":"2026-03-21","quote":"Een in de EPB-aangifte foutief opgegeven waarde met betrekking tot de thermische isolatie van de constructie-elementen kan geen aanleiding geven tot verdere beboeting krachtens het eerste lid, 1°, op grond van afwijkingen op het vlak van het K-peil, of krachtens het eerste lid, 2°, 3°, 5° en 21°."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-4b635ddde11d70c6673968c4","versionId":"1540876","versionStart":"2026-03-21","quote":"Een in de EPB-aangifte foutief opgegeven waarde met betrekking tot de ventilatievoorzieningen kan geen aanleiding geven tot verdere beboeting krachtens het eerste lid, 1°, 2°, 3° en 5°."},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-4b635ddde11d70c6673968c4","versionId":"1540876","versionStart":"2026-03-21","quote":"Een in de EPB-aangifte foutief opgegeven waarde met betrekking tot het K-peil kan geen aanleiding geven tot verdere beboeting krachtens het eerste lid, 2°, 3° en 5°."},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-4b635ddde11d70c6673968c4","versionId":"1540876","versionStart":"2026-03-21","quote":"Een in de EPB-aangifte foutief opgegeven brutovloeroppervlakte kan geen aanleiding geven tot verdere beboeting krachtens het eerste lid, 5°."},{"id":"e6","sourceId":"flemish-energy-decree-2009","passageId":"p-4b635ddde11d70c6673968c4","versionId":"1540876","versionStart":"2026-03-21","quote":"Een in de EPB-aangifte foutief opgegeven waarde met betrekking tot de netto-energiebehoefte voor verwarming kan geen aanleiding geven tot verdere beboeting krachtens het eerste lid, 2° en 3°."},{"id":"e7","sourceId":"flemish-energy-decree-2009","passageId":"p-4b635ddde11d70c6673968c4","versionId":"1540876","versionStart":"2026-03-21","quote":"Een in de EPB-aangifte foutief opgegeven waarde met betrekking tot het E-peil kan geen aanleiding geven tot verdere beboeting krachtens het eerste lid, 3°."},{"id":"e8","sourceId":"flemish-energy-decree-2009","passageId":"p-4b635ddde11d70c6673968c4","versionId":"1540876","versionStart":"2026-03-21","quote":"Een in de EPB-aangifte foutief opgegeven waarde met betrekking tot het S-peil kan geen aanleiding geven tot verdere beboeting krachtens het eerste lid, 2° en 3°."},{"id":"e9","sourceId":"flemish-energy-decree-2009","passageId":"p-1a262cc0187d1d6909e27ed9","versionId":"1540876","versionStart":"2026-03-21","quote":"§ 1. Als bij controle blijkt dat de EPB-aangifte niet met de werkelijkheid overeenstemt, legt het VEKA tot vijf jaar na het indienen van de EPB-aangifte de verslaggever een administratieve geldboete op van :"},{"id":"e10","sourceId":"be-2017011332-gazette-article","passageId":"p-a6f301e2475006272a87643e","quote":"\"Een in de EPB-aangifte foutief opgegeven waarde met betrekking tot het S-peil kan geen aanleiding geven tot verdere beboeting krachtens het eerste lid, 2° en 3°. \""}],"actor":{"text":"The EPB reporter fined by VEKA under art. 13.4.7 § 1, first paragraph.","evidenceIds":["e9"]},"action":{"text":"A forgotten envelope part or a wrongly declared value gives no further fine under the listed items of § 1, first paragraph: forgotten envelope part: not under 1°, 2°, 3°, 5° and 21°; wrong thermal insulation value of the construction elements: not under 1° on the ground of K-level deviations, nor under 2°, 3°, 5° and 21°; wrong ventilation value: not under 1°, 2°, 3° and 5°; wrong K-level: not under 2°, 3° and 5°; wrong gross floor area: not under 5°; wrong net energy need for heating: not under 2° and 3°; wrong E-level: not under 3°; wrong S-level: not under 2° and 3°.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8"]},"limitations":["P1-011 package rq-fa5b756d52c7318f0a36359912d42929 (original record lk-58d38ec8-dd4f-4f4d-9888-b791b7134ad6).","Archived Codex version 1540876 of art. 13.4.7 of the Energy Decree, in force from 21 March 2026 with no end date in the archive; the authentic Belgian Official Gazette text was not read.","The fine components are in lk-3453a663-643e-4742-badf-1a0853148f6f.","LR5 improvement 2026-12-24: split from the compound record lk-58d38ec8-dd4f-4f4d-9888-b791b7134ad6 after blind Opus initial reviews (claude-w25-rev-a, claude-w25-rev-b, package lp-1e858cfaa01add3f935b7109) and a GPT-6.2 review (chatgpt-p1-011-20261214-review) found it bundled separate rules and omitted the trigger, the five-year limit and § 2; quotations re-checked against the archived Codex text.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-58d38ec8-dd4f-4f4d-9888-b791b7134ad6","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8"],"note":"Atomic successor of the compound original, from the same archived text."},{"type":"EXCEPTION_TO","target":"lk-3453a663-643e-4742-badf-1a0853148f6f","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8"],"note":"Each rule excludes a further fine under named items of art. 13.4.7 § 1, first paragraph."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-03-21","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10"],"note":"Start of the archived Codex Vlaanderen version of Art. 13.4.7 of the Energy Decree. Several of these sentences are older: Art. 23 of the decree of 17 February 2017, archived, already contains those on the forgotten envelope part, the insulation value and the S-level. The list of items in § 1 to which they refer has grown since, so the date of the present version is used."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date and no later version of the article is archived; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-0f0dee11-e17e-46dd-a63b-b6578eb35cd0

- inputSha256: `a4a3a6d8c1fb6b56e2e09afaeda089805d62ba579af819e9db42516084bf5d81`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-5eecf350562805ad30a86e1b (context), flemish-energy-decree-2009/p-a9a31b0952c59888273f8658 (cited), flemish-energy-decree-2009/p-872740d7eda3b54a70223c28 (context), criminal-code-book-1-introduction-act-2024-02-29/p-99df833b74d2e002d6d4276e (context), criminal-code-book-1-introduction-act-2024-02-29/p-9a6e1377e8647755f16c613a (cited), criminal-code-book-1-introduction-act-2024-02-29/p-2c025f9cf55afa75c207eb8e (cited), criminal-code-book-1-introduction-act-2024-02-29/p-106075a4d6f6db30207f0222 (context), criminal-code-book-1-introduction-act-2024-02-29/p-fb028193f1b787890a08092b (context), criminal-code-book-1-introduction-act-2024-02-29/p-f0803676ea34e8a468ce19c1 (cited), criminal-code-book-1-introduction-act-2024-02-29/p-c6839a807225a75185772b38 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0f0dee11-e17e-46dd-a63b-b6578eb35cd0","kind":"financial","title":"Energy Decree art. 13.2.1, 1°: obstructing verifications or investigations of the Vlaamse Nutsregulator or the Flemish Government, refusing information one must provide under the decree, or knowingly giving incorrect or incomplete information is a criminal offence (fine 1 to 500 euro and/or one month to one year imprisonment; for facts from 1 September 2026 fine 8 to 4,000 euro under Criminal Code art. 78, level unresolved)","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-a9a31b0952c59888273f8658","versionId":"1507411","versionStart":"2025-01-01","quote":"Worden gestraft met een geldboete van een tot vijfhonderd euro en/of een gevangenisstraf van één maand tot één jaar :"},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-a9a31b0952c59888273f8658","versionId":"1507411","versionStart":"2025-01-01","quote":"1° zij die krachtens dit decreet verrichte verificaties of onderzoeken van de Vlaamse Nutsregulator of van de Vlaamse Regering hinderen, weigeren de informatie te verstrekken die zij gehouden zijn mede te delen krachtens dit decreet, of bewust verkeerde of onvolledige informatie verstrekken;"},{"id":"e3","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-9a6e1377e8647755f16c613a","quote":"worden de bepalingen van dit boek toegepast op de misdrijven die bij boek II alsook bij die bijzondere wetten en verordeningen strafbaar zijn gesteld."},{"id":"e4","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-2c025f9cf55afa75c207eb8e","quote":"Indien de hoofdstraf in de bijzondere strafwet of in de uitvoering van de bijzondere strafwetten niet is omschreven als een straf van niveau 1 tot 8, moet de in de wet bepaalde straf als volgt worden gelezen:"},{"id":"e5","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-2c025f9cf55afa75c207eb8e","quote":"indien het maximum van de hoofdstraf bestaat uit een jaar gevangenisstraf tot ten hoogste drie jaar gevangenisstraf, moet dit worden gelezen als een straf van niveau 2"},{"id":"e6","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-2c025f9cf55afa75c207eb8e","quote":"indien het maximum van de hoofdstraf bestaat uit acht dagen gevangenisstraf tot ten hoogste twaalf maanden gevangenisstraf, moet dit worden gelezen als een straf van niveau 1"},{"id":"e7","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-2c025f9cf55afa75c207eb8e","quote":"bestaat het minimale en maximale bedrag van de geldboete uit het bedrag dat in de bijzondere strafwet respectievelijk is bepaald, vermenigvuldigd met 8, behoudens indien de feiten dateren van voor de inwerkingtreding van dit Wetboek."},{"id":"e8","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-2c025f9cf55afa75c207eb8e","quote":"In dat laatste geval wordt het bedrag van de geldboete verhoogd overeenkomstig de op het moment van de feiten van toepassing zijnde opdeciemen"},{"id":"e9","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-2c025f9cf55afa75c207eb8e","quote":"legt de rechter geen zwaardere straf op dan diegene die in de bijzondere strafwet is bepaald."},{"id":"e10","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-2c025f9cf55afa75c207eb8e","quote":"kunnen geen verzachtende omstandigheden worden aangenomen voor de misdrijven bestraft met een straf bedoeld in paragraaf 1, eerste lid, 6"},{"id":"e11","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-f0803676ea34e8a468ce19c1","quote":"Deze wet treedt in werking [1 op 1 september 2026]1"}],"actor":{"text":"Anyone who obstructs verifications or investigations carried out under the decree by the Vlaamse Nutsregulator or the Flemish Government, or who is bound under the decree to provide information.","evidenceIds":["e2"]},"action":{"text":"Punishable: obstructing verifications or investigations carried out under the Energy Decree by the Vlaamse Nutsregulator or the Flemish Government, refusing to provide information one is bound to communicate under the decree, or knowingly providing incorrect or incomplete information.","evidenceIds":["e1","e2"]},"quantities":[{"text":"Penalty stated in art. 13.2.1 of the Energy Decree (version from 1 January 2025): a fine of 1 to 500 euro and/or imprisonment of one month to one year.","evidenceIds":["e1"]},{"text":"Facts from 1 September 2026: art. 13.2.1 sets no penalty level, so the penalty is read under Criminal Code Book I art. 78, § 1 (Book I applies to offences under special laws and regulations, art. 77). The minimum and maximum fine are the decree amounts multiplied by 8, giving 8 to 4,000 euro (arithmetic on the quoted rule, not an amount stated in a saved text). The judge imposes no heavier penalty than the decree sets (art. 78, § 6).","evidenceIds":["e1","e3","e4","e7","e9","e11"]},{"text":"Penalty level: UNKNOWN. The maximum of one year imprisonment falls under both art. 78, § 1, first paragraph, 7° ('een jaar gevangenisstraf tot ten hoogste drie jaar', level 2) and 8° ('acht dagen gevangenisstraf tot ten hoogste twaalf maanden', level 1); no saved text settles which applies. Under either point, mitigating circumstances cannot be admitted unless the special law declares art. 85 of the Criminal Code of 8 June 1867 applicable (art. 78, § 5); the archived Energy Decree articles 13.2.1 and 13.2.2 contain no such provision.","evidenceIds":["e1","e5","e6","e10"]},{"text":"Facts before 1 September 2026: the decree amounts are increased by the surcharges (opdeciemen) of art. 1 of the Act of 5 March 1952 applicable at the time of the facts (art. 78, § 1, second paragraph); the increased amount was not computed.","evidenceIds":["e1","e8"]}],"limitations":["Art. 13.2.1, opening words and 1°, of the Energy Decree (archived Codex version 1507411 from 1 January 2025; no later version archived). Which information duties of the decree bind a given company depends on the provision that imposes them; none is identified here. Point 3° of art. 13.2.1 is repealed ('...').","Penalty conversion read in arts. 77, 78 and 38 of the Act of 29 February 2024 introducing Book I of the Criminal Code (criminal-code-book-1-introduction-act-2024-02-29). Open question 49 (closed 10 December 2026) records that the legal instruments multiply by 8; a multiplication by 10 is a parliamentary reading, not law. Not analysed: other level 1 or level 2 penalties the judge may choose instead of the fine, the milder later law for facts straddling 1 September 2026, and any amendment to art. 78 not in the archived text.","LR5 improvement 2026-12-24: split from lk-f2b89e3e-a739-47f1-bbe6-43070cdbed6e, which blind Opus initial reviews claude-w25-rev-a and -b (package lp-8f4f1fef5343767309b4d048) found joined two offences of art. 13.2.1 with different actors and gave only the nominal penalty; this record keeps art. 13.2.1, opening words and 1° (obstruction and information offences) and states the reading under Criminal Code Book I art. 78.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-f2b89e3e-a739-47f1-bbe6-43070cdbed6e","evidenceIds":["e1","e2"],"note":"Atomic successor: art. 13.2.1, opening words and 1° (obstruction and information offences)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-09-01","evidenceIds":["e11","e4","e1"],"note":"Latest start among the parts this record states: the reading of the penalty under Art. 78 of the new Criminal Code, in force from 1 September 2026 (Art. 38 of the Act of 29 February 2024). The offence in Art. 13.2.1, 1°, of the Energy Decree has its archived wording from 1 January 2025 and was punishable before 1 September 2026 with the older surcharges, as the record says."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date and no later version of the article is archived; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-10885ed8-e295-4d8f-9338-c00a6656ca4d

- inputSha256: `5a13dde4422893ac1c67d18ecf7f4833a4471c0d325d4f87c1406755c1c2a18f`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-66a0edf05becc1915f8f41a8 (context), flemish-energy-decree-2009/p-3684105e16f48011aa3ed40a (cited), flemish-energy-decree-2009/p-119771e54b8b65bab1cd841a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-10885ed8-e295-4d8f-9338-c00a6656ca4d","kind":"reference","title":"Energy Decree art. 7.7.3, § 1, first to third paragraphs (version from 21 March 2026): the Flemish Government may oblige the owner, emphyteutic lessee or holder of a building right of a building to install photovoltaic panels on part or all of the roof and set the power, technical requirements and placement deadline; the obligation then applies to buildings with an annual gross electricity offtake of more than 1 GWh and, by derogation, to buildings of public organisations from a threshold of at least 500 MWh, which the Government could lower to at least 250 MWh between 2023 and 2025, with a threshold of at least 100 MWh from 1 January 2026","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-3684105e16f48011aa3ed40a","versionId":"1540854","versionStart":"2026-03-21","quote":"De Vlaamse Regering kan de natuurlijke persoon of rechtspersoon die de eigenaar, erfpachter of opstalhouder van een gebouw is, verplichten om op een deel of het geheel van de dakoppervlakte fotovoltaïsche zonnepanelen te installeren."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-3684105e16f48011aa3ed40a","versionId":"1540854","versionStart":"2026-03-21","quote":"De Vlaamse Regering kan met betrekking tot die verplichting de nadere modaliteiten vastleggen met betrekking tot het te installeren vermogen, de technische vereisten en de randvoorwaarden met betrekking tot de termijn waarbinnen de plaatsing ervan gebeurt."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-3684105e16f48011aa3ed40a","versionId":"1540854","versionStart":"2026-03-21","quote":"De verplichting, vermeld in het eerste lid, is dan van toepassing op de eigenaar, erfpachter of opstalhouder van gebouwen met op jaarbasis een afgenomen brutohoeveelheid elektriciteit van meer dan 1 GWh."},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-3684105e16f48011aa3ed40a","versionId":"1540854","versionStart":"2026-03-21","quote":"In afwijking van het tweede lid is de verplichting, vermeld in het eerste lid, van toepassing op gebouwen van publieke organisaties met op jaarbasis een afgenomen brutohoeveelheid elektriciteit met een drempelwaarde van minimaal 500 MWh. Tussen 1 januari 2023 en 31 december 2025 kan de Vlaamse Regering deze drempel waarde verlagen naar minimaal 250 MWh."},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-3684105e16f48011aa3ed40a","versionId":"1540854","versionStart":"2026-03-21","quote":"Vanaf 1 januari 2026 geldt een drempel waarde van minimaal 100 MWh."}],"actor":{"text":"The Flemish Government (enabling power); the obligation it may impose falls on the natural or legal person who is the owner, emphyteutic lessee (erfpachter) or holder of a building right (opstalhouder) of a building.","evidenceIds":["e1"]},"action":{"text":"The Flemish Government may oblige that person to install photovoltaic solar panels on part or all of the roof surface, and may set detailed rules on the power to be installed, the technical requirements and the conditions on the period within which they are placed.","evidenceIds":["e1","e2"]},"quantities":[{"text":"Statutory scope of the obligation: buildings with an annual gross electricity offtake of more than 1 GWh; by derogation, buildings of public organisations with an annual gross offtake threshold of at least 500 MWh, which the Government could lower to at least 250 MWh between 1 January 2023 and 31 December 2025; from 1 January 2026 a threshold of at least 100 MWh applies. The general test is 'more than'; the public thresholds are worded as 'minimaal'.","evidenceIds":["e3","e4","e5"]}],"limitations":["LR5 improvement 2026-12-24: split from lk-9d3139a2-6af2-41df-b9e0-57b037c4f972, which the Opus initial reviews claude-w25-rev-a and claude-w25-rev-b (package lp-ade25fb89094ce3583c34134) found joined the Energy Decree art. 7.7.3, § 1 enabling power with the separate Energiebesluit deadlines of art. 6.7.3, § 1 and art. 6.7.8, § 1; the GPT-6.2 review chatgpt-p1-011-20261214-review (package lp-8c2642b5dfbeffa2bbfd0cad) asked for the version question and the full public right-holder scope. Quotations re-checked against the archived text. This record states the enabling power and statutory thresholds of art. 7.7.3, § 1, first to third paragraphs; the general deadlines of Energiebesluit art. 6.7.3, § 1 are lk-07983445-3234-4059-8f52-dec13f724d77 and the public-organisation deadlines of art. 6.7.8, § 1 are lk-3d38da12-216b-43ac-a14b-b5a1a24fc5aa.","Text: Energy Decree art. 7.7.3, Codex version 1540854, in force from 21 March 2026; no future version archived. The amending decree behind this version is not archived separately.","Not an operative duty by itself: the obligation exists only as set by the Energiebesluit (arts. 6.7.1 to 6.7.10/1). The fourth to sixth paragraphs of § 1 (power to exempt where average consumption of the three preceding years is more than 10 percent lower, alternative renewable options, exceptions and deferral, with the demolition and roof-replacement conditions in lk-b02d3e2f-6bbc-421d-bbd6-aa93226a180b) and §§ 2 to 6 are not stated here. No obligation for a contractor as such.","Research proposition, not validated. Empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-9d3139a2-6af2-41df-b9e0-57b037c4f972","evidenceIds":["e1"],"note":"Atomic successor: Energy Decree art. 7.7.3, § 1, first to third paragraphs (enabling power and statutory thresholds)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-03-21","evidenceIds":["e1","e2","e3","e4","e5"],"note":"Start of the archived Codex Vlaanderen version of Art. 7.7.3 of the Energy Decree. The article also dates its own steps: the power to lower the public threshold to 250 MWh ran from 1 January 2023 to 31 December 2025, and the 100 MWh threshold applies from 1 January 2026. An earlier version, not archived, held the power before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date and no later version of the article is archived; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-10b86675-59f5-4427-a0f1-9564dac988df

- inputSha256: `33c1fa3e01d2701a2d56caa00149d1569243e35bbd94e522f8368a93be49d13c`
- dependencyDigests: `{"lk-3453a663-643e-4742-badf-1a0853148f6f": "c499ab13413e6a583f018bcc6d8cbaa5fc4399b5e77105374e761a6e83a76f00"}`
- passages: flemish-energy-decree-2009/p-4b635ddde11d70c6673968c4 (context), flemish-energy-decree-2009/p-f50126bd0cf867a5c1ac8b6c (cited), flemish-energy-decree-2009/p-3913554242a269a73ef18089 (context), flemish-energy-decree-2009/p-2a3769da145e3e7ec711719e (context), flemish-energy-decree-2009/p-1a262cc0187d1d6909e27ed9 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-10b86675-59f5-4427-a0f1-9564dac988df","kind":"financial","title":"EPB reporter fine halved, with a minimum of 250 euro, for EPB declarations on buildings whose start declaration was filed in 2006 (Energy Decree art. 13.4.7 § 2)","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-f50126bd0cf867a5c1ac8b6c","versionId":"1540876","versionStart":"2026-03-21","quote":"§ 2. Voor EPB-aangiften met betrekking tot gebouwen waarvan de startverklaring in 2006 werd ingediend, bedraagt de administratieve geldboete slechts de helft van het bedrag dat op basis van § 1, eerste lid, is verschuldigd, met een minimum van 250 euro."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-1a262cc0187d1d6909e27ed9","versionId":"1540876","versionStart":"2026-03-21","quote":"§ 1. Als bij controle blijkt dat de EPB-aangifte niet met de werkelijkheid overeenstemt, legt het VEKA tot vijf jaar na het indienen van de EPB-aangifte de verslaggever een administratieve geldboete op van :"}],"actor":{"text":"The EPB reporter fined by VEKA under art. 13.4.7 § 1, first paragraph.","evidenceIds":["e1","e2"]},"action":{"text":"For EPB declarations on buildings whose start declaration was filed in 2006, the administrative fine is only half of the amount due under § 1, first paragraph, with a minimum of 250 euro.","evidenceIds":["e1"]},"conditions":[{"text":"The EPB declaration concerns a building whose start declaration was filed in 2006.","evidenceIds":["e1"]}],"quantities":[{"text":"Half of the amount due under § 1, first paragraph; at least 250 euro.","evidenceIds":["e1"]}],"limitations":["P1-011 package rq-fa5b756d52c7318f0a36359912d42929 (original record lk-58d38ec8-dd4f-4f4d-9888-b791b7134ad6).","Archived Codex version 1540876 of art. 13.4.7 of the Energy Decree, in force from 21 March 2026 with no end date in the archive; the authentic Belgian Official Gazette text was not read.","Historical rule: it concerns only buildings whose start declaration was filed in 2006. The fine components are in lk-3453a663-643e-4742-badf-1a0853148f6f.","LR5 improvement 2026-12-24: split from the compound record lk-58d38ec8-dd4f-4f4d-9888-b791b7134ad6 after blind Opus initial reviews (claude-w25-rev-a, claude-w25-rev-b, package lp-1e858cfaa01add3f935b7109) and a GPT-6.2 review (chatgpt-p1-011-20261214-review) found it bundled separate rules and omitted the trigger, the five-year limit and § 2; quotations re-checked against the archived Codex text.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-58d38ec8-dd4f-4f4d-9888-b791b7134ad6","evidenceIds":["e1"],"note":"Atomic successor of the compound original, from the same archived text."},{"type":"DEPENDS_ON","target":"lk-3453a663-643e-4742-badf-1a0853148f6f","evidenceIds":["e1"],"note":"Halves the amount due under art. 13.4.7 § 1, first paragraph."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-03-21","evidenceIds":["e1","e2"],"note":"Start of the archived Codex Vlaanderen version of Art. 13.4.7 of the Energy Decree. The halved fine concerns only buildings whose start declaration was filed in 2006, so an earlier wording must have applied long before this date; it is not archived."},"applicationUntil":{"status":"UNKNOWN","note":"No end date in the archived text. The rule covers only start declarations filed in 2006 and may have hardly any cases left; no last day is stated."},"verifiedOn":"2026-12-25"}}
```

## lk-30fdff6f-41b5-4fed-98b4-f773555ca489

- inputSha256: `83a3757fe58ce324e56ad23caf8b0386d756c76573b567482d7a3c051b9546f7`
- dependencyDigests: `{}`
- passages: flemish-accessibility-decree-2009/p-73efe75f1a3a58af36fa16d3 (context), flemish-accessibility-decree-2009/p-43046c98a50e0bbc25850a4c (cited), flemish-accessibility-decree-2009/p-efaf3dd69575808fc19c0dff (context), flemish-accessibility-amendment-decree-2011-02-18/p-de98cd00bb1baa7092e650e5 (context), flemish-accessibility-amendment-decree-2011-02-18/p-9649990fafb8ffdb2657658a (cited), flemish-accessibility-amendment-decree-2011-02-18/p-025a07be207aca5119898374 (context), flemish-accessibility-amendment-decree-2011-02-18/p-91aeb26acb5764c0bdb2c0e6 (context), flemish-accessibility-amendment-decree-2011-02-18/p-61f19299a479d57c05e657b9 (cited), flemish-accessibility-amendment-decree-2011-02-18/p-31127e0a193f59980d01f5bc (context), flemish-accessibility-decree-2009/p-138719c2af8462ff183336c1 (context), flemish-accessibility-decree-2009/p-80f9a4d1c9a860251b31466c (cited), flemish-accessibility-decree-2009/p-431c2981957dfc02b77c7e86 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-30fdff6f-41b5-4fed-98b4-f773555ca489","kind":"threshold","title":"Flemish accessibility regulation, art. 14 (version from 1 March 2010): a walkway not between inner walls (and not governed by the 1997 pedestrian-way regulation) is at least 150 cm wide, with narrowings to at least 90 cm over at most 120 cm length, or to at least 120 cm over a longer length with a free and level turning space at least every ten metres and at the start and end","jurisdiction":"BE-VLG","regulatoryIds":["REG-c97f52f6-4ccc-48ef-b8f4-daafaef9bd62"],"evidence":[{"id":"e4","sourceId":"flemish-accessibility-decree-2009","passageId":"p-43046c98a50e0bbc25850a4c","quote":"Artikel 14. ( 01/03/2010 - ... )\nDe breedte van een looppad dat zich niet tussen binnenmuren bevindt en dat niet valt onder de bepalingen van het besluit van de Vlaamse Regering van 29 april 1997 houdende vaststelling van een algemene bouwverordening inzake wegen voor voetgangersverkeer, bedraagt minstens 150 cm."},{"id":"e5","sourceId":"flemish-accessibility-decree-2009","passageId":"p-43046c98a50e0bbc25850a4c","quote":"1° bij een versmalling die zich over hoogstens 120 cm uitstrekt : als ter hoogte van die versmalling een doorgang van minstens 90 cm gegarandeerd wordt;\n2° bij een versmalling die zich over meer dan 120 cm uitstrekt : als ter hoogte van die versmalling een doorgang van minstens 120 cm gegarandeerd wordt en minstens elke tien meter, alsook aan het begin en het einde van de versmalling voor een vrije en vlakke draairuimte wordt gezorgd."},{"id":"e6","sourceId":"flemish-accessibility-amendment-decree-2011-02-18","passageId":"p-9649990fafb8ffdb2657658a","versionId":"1168318","versionStart":"2011-03-31","quote":"1° aan paragraaf 1 worden de woorden « of een meldingsplicht geldt » toegevoegd;"},{"id":"e7","sourceId":"flemish-accessibility-amendment-decree-2011-02-18","passageId":"p-61f19299a479d57c05e657b9","versionId":"1168349","versionStart":"2011-03-31","quote":"Dit besluit treedt in werking de tiende dag volgend op de bekendmaking ervan in het Belgisch Staatsblad"},{"id":"e8","sourceId":"flemish-accessibility-decree-2009","passageId":"p-80f9a4d1c9a860251b31466c","quote":"Dit besluit treedt in werking op 1 maart 2010."}],"actor":{"text":"Builders of walkways not between inner walls, within the regulation's scope.","evidenceIds":["e4"]},"action":{"text":"Build walkways that are not between inner walls at least 150 cm wide.","evidenceIds":["e4"]},"exceptions":[{"text":"Narrowings: over at most 120 cm length, at least 90 cm free passage; over more than 120 cm, at least 120 cm with a turning space at least every ten metres and at both ends.","evidenceIds":["e5"]},{"text":"Walkways governed by the building regulation on pedestrian ways of 29 April 1997 are excluded from art. 14.","evidenceIds":["e4"]}],"quantities":[{"text":"150 cm; 90 cm over at most 120 cm; 120 cm beyond, turning space every 10 m.","evidenceIds":["e4","e5"]}],"limitations":["Package rq-e665a5d557bfbd537394a1ea10086b06 (p-9407f0e8…, p-43046c98…). Source: Flemish government decree of 5 June 2009 establishing a regional urban-planning regulation on accessibility (gewestelijke stedenbouwkundige verordening toegankelijkheid), Codex Vlaanderen consolidation 'geldt op 07/12/2026' (archived HTML, SHA-256 6c5bf5bd…). The article's own Codex version date is quoted; amendments after the archive date were not checked.","Applies only to works on publicly accessible constructions that need an urban-planning (now environmental) permit or a notification, within the scope of arts. 2 to 10; the regulation's references to the 1999 planning decree and the 'stedenbouwkundige vergunning' have to be read with the current Flemish Spatial Planning Code and Environmental Permit Decree, which were not read. The permitting authority may grant deviations under art. 33.","Art. 16 (walkways may slope only crosswise for drainage) and art. 17 (fire hose reels and protruding objects must not obstruct the walkway) are in passages outside this batch (p-9eeef70c…, p-cbf11959…) and were read as context only.","Flie could hold these figures as a checklist for the office or site supervisor on a Flemish job whose permit imposes the accessibility regulation (art. 11); the permitted plans and permit conditions prevail, and Flie must not declare a building compliant.","Split on 24 December 2026 from lk-fabccf74-5ee0-4e2e-9851-61c11a3a5342; this record states only the width of walkways (art. 14).","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions, deadlines or quantities exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-fabccf74-5ee0-4e2e-9851-61c11a3a5342","evidenceIds":["e4"],"note":"Atomic successor: the width of walkways (art. 14)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2011-03-31","evidenceIds":["e4","e6","e7","e8"],"note":"Later than strictly necessary. The widths in Art. 14 of the accessibility regulation of 5 June 2009 have stood unchanged since the regulation started on 1 March 2010 (Art. 38). The record also states that the regulation covers works that only need a notification; Art. 2 of the decree of 18 February 2011 added that part, with effect from 31 March 2011. For works that needed a permit the same widths applied from 1 March 2010."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex text, as valid on 7 December 2026, shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-6b324862-cd12-4c0c-9602-f9673b35d61d

- inputSha256: `8ea17f10174b2268c73cbd7b3d34fefb2793f30d529753559d1e46a064ffc5bc`
- dependencyDigests: `{}`
- passages: flemish-accessibility-decree-2009/p-7ced3cdbb51348764a7e4a83 (context), flemish-accessibility-decree-2009/p-eb054a572a94415f41e95eab (cited), flemish-accessibility-decree-2009/p-993e580853760d429472f999 (context), flemish-accessibility-amendment-decree-2011-02-18/p-1f4c06dbd6b839fff5adcc24 (context), flemish-accessibility-amendment-decree-2011-02-18/p-99e80ad55e8e5882f8b41f70 (cited), flemish-accessibility-amendment-decree-2011-02-18/p-9508f0af3289a1784984b243 (context), flemish-accessibility-amendment-decree-2011-02-18/p-91aeb26acb5764c0bdb2c0e6 (context), flemish-accessibility-amendment-decree-2011-02-18/p-61f19299a479d57c05e657b9 (cited), flemish-accessibility-amendment-decree-2011-02-18/p-31127e0a193f59980d01f5bc (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6b324862-cd12-4c0c-9602-f9673b35d61d","kind":"threshold","title":"Flemish accessibility regulation, art. 29/2 (version from 31 March 2011): when publicly accessible toilets or shower rooms are worked on, each sanitary block needs at least one toilet meeting arts. 12, 30 first subparagraph and 31 (1° and 2°) or, for showers, at least one shower meeting arts. 12, 30 second and third subparagraphs, 31 (1° and 3°) and 31/1, with one in each men's and women's zone unless the adapted facility, for both, is in a zone not reserved for either","jurisdiction":"BE-VLG","regulatoryIds":["REG-c97f52f6-4ccc-48ef-b8f4-daafaef9bd62"],"evidence":[{"id":"e4","sourceId":"flemish-accessibility-decree-2009","passageId":"p-eb054a572a94415f41e95eab","quote":"Artikel 29/2. ( 31/03/2011 - ... )"},{"id":"e5","sourceId":"flemish-accessibility-decree-2009","passageId":"p-eb054a572a94415f41e95eab","quote":"Bij handelingen aan publiek toegankelijke toiletten moet in elk sanitair blok minstens één toilet voldoen aan de bepalingen van artikel 12, 30, eerste lid en artikel 31, inzonderheid 1° en 2°.\nBij handelingen aan publiek toegankelijke doucheruimtes, moet in elk sanitair blok minstens één douche voldoen aan de bepalingen van artikelen 12, 30, tweede en derde lid, artikel 31, inzonderheid 1° en 3°, en artikel 31/1."},{"id":"e6","sourceId":"flemish-accessibility-decree-2009","passageId":"p-eb054a572a94415f41e95eab","quote":"Bij aparte toiletten of doucheruimtes die alleen voor vrouwen of alleen voor mannen bestemd zijn, moet telkens minstens één toilet of doucheruimte in elke zone voldoen aan de bepalingen van artikel 12 en artikelen 30 tot en met 31/1, tenzij het aangepaste toilet of de aangepaste doucheruimte, bestemd voor zowel vrouwen als mannen, zich in een zone bevindt die niet gereserveerd is voor mannen dan wel vrouwen."},{"id":"e7","sourceId":"flemish-accessibility-amendment-decree-2011-02-18","passageId":"p-99e80ad55e8e5882f8b41f70","versionId":"1168340","versionStart":"2011-03-31","quote":"In hoofdstuk III, afdeling VII van hetzelfde besluit worden een artikelen 29/1 en 29/2 ingevoegd, die luiden als volgt :"},{"id":"e8","sourceId":"flemish-accessibility-amendment-decree-2011-02-18","passageId":"p-61f19299a479d57c05e657b9","versionId":"1168349","versionStart":"2011-03-31","quote":"Dit besluit treedt in werking de tiende dag volgend op de bekendmaking ervan in het Belgisch Staatsblad"}],"actor":{"text":"Builders of works on publicly accessible toilets or shower rooms within scope.","evidenceIds":["e5"]},"action":{"text":"Make at least one toilet, or one shower, per sanitary block adapted.","evidenceIds":["e5","e4"]},"conditions":[{"text":"Separate women's and men's toilets or showers: at least one adapted in each zone.","evidenceIds":["e6"]}],"exceptions":[{"text":"No separate adapted unit per sex is needed if the adapted unit, for both sexes, is in a zone not reserved for either.","evidenceIds":["e6"]}],"quantities":[{"text":"At least one toilet per sanitary block when toilets are worked on; at least one shower per sanitary block when shower rooms are worked on.","evidenceIds":["e5"]}],"limitations":["Package rq-2a37569f944fddc9bee0bd87e459b267 (p-7ced3cdb…, p-eb054a57…). Source: Flemish government decree of 5 June 2009 establishing a regional urban-planning regulation on accessibility (gewestelijke stedenbouwkundige verordening toegankelijkheid), Codex Vlaanderen consolidation 'geldt op 07/12/2026' (archived HTML, SHA-256 6c5bf5bd…). The article's own Codex version date is quoted; amendments after the archive date were not checked.","Applies only to works on publicly accessible constructions that need an urban-planning (now environmental) permit or a notification, within the scope of arts. 2 to 10; the regulation's references to the 1999 planning decree and the 'stedenbouwkundige vergunning' have to be read with the current Flemish Spatial Planning Code and Environmental Permit Decree, which were not read. The permitting authority may grant deviations under art. 33.","A 'sanitair blok' is defined in art. 1, 16° as a group of one or more toilets or showers.","Flie could hold these figures as a checklist for the office or site supervisor on a Flemish job whose permit imposes the accessibility regulation (art. 11); the permitted plans and permit conditions prevail, and Flie must not declare a building compliant.","Split on 24 December 2026 from lk-d74b5936-bea3-4b9c-a074-37391c18fbd0; this record states only the rule on toilets and showers (art. 29/2).","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions, deadlines or quantities exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-d74b5936-bea3-4b9c-a074-37391c18fbd0","evidenceIds":["e5"],"note":"Atomic successor: the rule on toilets and showers (art. 29/2)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2011-03-31","evidenceIds":["e4","e7","e8"],"note":"Art. 29/2 was inserted in the accessibility regulation of 5 June 2009 by Art. 24 of the decree of 18 February 2011, which started on the tenth day after its publication (Art. 33); the Codex shows 31 March 2011. It refers to Arts. 12, 31 and 31/1 in versions from the same day and to Art. 30, unchanged since 1 March 2010. How toilets and showers were treated before this date was not examined."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex text, as valid on 7 December 2026, shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-832b5d93-7ef9-4f09-a400-df63109ac5af

- inputSha256: `a369d9fb0ed8eeb1de9b26a86092252e05838320baf4ed5eb27dd7ebd565938d`
- dependencyDigests: `{}`
- passages: flemish-accessibility-decree-2009/p-97773d873b07a3ac9032c856 (context), flemish-accessibility-decree-2009/p-12237fb7ea97c76d13f6a4f9 (cited), flemish-accessibility-decree-2009/p-96a3e864a565cd357fe57997 (context), flemish-accessibility-amendment-decree-2011-02-18/p-de98cd00bb1baa7092e650e5 (context), flemish-accessibility-amendment-decree-2011-02-18/p-9649990fafb8ffdb2657658a (cited), flemish-accessibility-amendment-decree-2011-02-18/p-025a07be207aca5119898374 (context), flemish-accessibility-amendment-decree-2011-02-18/p-91aeb26acb5764c0bdb2c0e6 (context), flemish-accessibility-amendment-decree-2011-02-18/p-61f19299a479d57c05e657b9 (cited), flemish-accessibility-amendment-decree-2011-02-18/p-31127e0a193f59980d01f5bc (context), flemish-accessibility-decree-2009/p-138719c2af8462ff183336c1 (context), flemish-accessibility-decree-2009/p-80f9a4d1c9a860251b31466c (cited), flemish-accessibility-decree-2009/p-431c2981957dfc02b77c7e86 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-832b5d93-7ef9-4f09-a400-df63109ac5af","kind":"obligation","title":"Flemish accessibility regulation, art. 26 (version from 1 March 2010): doors to adapted sanitary facilities, changing rooms or fitting cubicles open outwards","jurisdiction":"BE-VLG","regulatoryIds":["REG-c97f52f6-4ccc-48ef-b8f4-daafaef9bd62"],"evidence":[{"id":"e5","sourceId":"flemish-accessibility-decree-2009","passageId":"p-12237fb7ea97c76d13f6a4f9","quote":"Artikel 26. ( 01/03/2010 - ... )\nDeuren die toegang verlenen tot aangepaste sanitaire voorzieningen, kleedruimtes of pashokjes, moeten naar buiten opendraaien."},{"id":"e6","sourceId":"flemish-accessibility-amendment-decree-2011-02-18","passageId":"p-9649990fafb8ffdb2657658a","versionId":"1168318","versionStart":"2011-03-31","quote":"1° aan paragraaf 1 worden de woorden « of een meldingsplicht geldt » toegevoegd;"},{"id":"e7","sourceId":"flemish-accessibility-amendment-decree-2011-02-18","passageId":"p-61f19299a479d57c05e657b9","versionId":"1168349","versionStart":"2011-03-31","quote":"Dit besluit treedt in werking de tiende dag volgend op de bekendmaking ervan in het Belgisch Staatsblad"},{"id":"e8","sourceId":"flemish-accessibility-decree-2009","passageId":"p-80f9a4d1c9a860251b31466c","quote":"Dit besluit treedt in werking op 1 maart 2010."}],"actor":{"text":"Builders and door installers in works within the regulation's scope.","evidenceIds":["e5"]},"action":{"text":"Let doors to adapted sanitary facilities, changing rooms and cubicles open outwards.","evidenceIds":["e5"]},"limitations":["Package rq-2a113ed10253800b7b2af5af9a3e3205 (p-86f0b005…, p-97773d87…, p-12237fb7…). Source: Flemish government decree of 5 June 2009 establishing a regional urban-planning regulation on accessibility (gewestelijke stedenbouwkundige verordening toegankelijkheid), Codex Vlaanderen consolidation 'geldt op 07/12/2026' (archived HTML, SHA-256 6c5bf5bd…). The article's own Codex version date is quoted; amendments after the archive date were not checked.","Applies only to works on publicly accessible constructions that need an urban-planning (now environmental) permit or a notification, within the scope of arts. 2 to 10; the regulation's references to the 1999 planning decree and the 'stedenbouwkundige vergunning' have to be read with the current Flemish Spatial Planning Code and Environmental Permit Decree, which were not read. The permitting authority may grant deviations under art. 33.","Flie could hold these figures as a checklist for the office or site supervisor on a Flemish job whose permit imposes the accessibility regulation (art. 11); the permitted plans and permit conditions prevail, and Flie must not declare a building compliant.","Split on 24 December 2026 from lk-ffee1d46-d531-4b4d-be68-60103ecb03df; this record states only the outward opening of doors (art. 26).","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions, deadlines or quantities exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-ffee1d46-d531-4b4d-be68-60103ecb03df","evidenceIds":["e5"],"note":"Atomic successor: the outward opening of doors (art. 26)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2011-03-31","evidenceIds":["e5","e6","e7","e8"],"note":"Later than strictly necessary. Art. 26 of the accessibility regulation of 5 June 2009, on doors that open outwards, has not changed since the regulation started on 1 March 2010 (Art. 38). The record also states that works needing only a notification are covered; Art. 2 of the decree of 18 February 2011 added that part from 31 March 2011. For works that needed a permit the rule applied from 1 March 2010. For permit applications filed before 1 January 2013, Art. 35/1 limited this article for apartment buildings, student housing and some institutions."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex text, as valid on 7 December 2026, shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-93ab5bb0-c43f-4cd2-98a5-909c488afcda

- inputSha256: `817fb3e0995278b98f190f05c515f03b07ef87d528862d33ffacfec3eccb6d59`
- dependencyDigests: `{}`
- passages: flemish-accessibility-decree-2009/p-86f0b0050e99b656bfede429 (context), flemish-accessibility-decree-2009/p-97773d873b07a3ac9032c856 (cited), flemish-accessibility-decree-2009/p-12237fb7ea97c76d13f6a4f9 (context), flemish-accessibility-amendment-decree-2011-02-18/p-9bdd125452110a1e7d48877e (context), flemish-accessibility-amendment-decree-2011-02-18/p-45938b6880e000dde2527907 (cited), flemish-accessibility-amendment-decree-2011-02-18/p-d67f15a0aea1c61bae839947 (context), flemish-accessibility-amendment-decree-2011-02-18/p-42a7b46ac1307b435ce22da5 (context), flemish-accessibility-amendment-decree-2011-02-18/p-3bd66f4bffcc67de75d633cb (cited), flemish-accessibility-amendment-decree-2011-02-18/p-e0c76b3c25d6654fc2586c7e (context), flemish-accessibility-amendment-decree-2011-02-18/p-91aeb26acb5764c0bdb2c0e6 (context), flemish-accessibility-amendment-decree-2011-02-18/p-61f19299a479d57c05e657b9 (cited), flemish-accessibility-amendment-decree-2011-02-18/p-31127e0a193f59980d01f5bc (context)

```json
{"schemaVersion":"1.2.0","id":"lk-93ab5bb0-c43f-4cd2-98a5-909c488afcda","kind":"threshold","title":"Flemish accessibility regulation, art. 25 (version from 31 March 2011): beside the handle side of a manual door, except doors to closed stairwells, a free and level wall and floor width of at least 45 cm shell is required, so that at least 50 cm remains after finishing","jurisdiction":"BE-VLG","regulatoryIds":["REG-c97f52f6-4ccc-48ef-b8f4-daafaef9bd62"],"evidence":[{"id":"e4","sourceId":"flemish-accessibility-decree-2009","passageId":"p-97773d873b07a3ac9032c856","quote":"Bij een manueel te bedienen deur, met uitsluiting van toegangen tot of deuren naar gesloten trappenhallen, moet naast de krukzijde voor een vrije en vlakke wand- en vloerbreedte worden gezorgd, met een ruwbouwmaat van minstens 45 cm, zodat na de afwerking een vrije en vlakke wand- en vloerbreedte van minstens 50 cm gegarandeerd wordt."},{"id":"e6","sourceId":"flemish-accessibility-decree-2009","passageId":"p-97773d873b07a3ac9032c856","quote":"Artikel 25. ( 31/03/2011 - ... )"},{"id":"e7","sourceId":"flemish-accessibility-amendment-decree-2011-02-18","passageId":"p-45938b6880e000dde2527907","versionId":"1168336","versionStart":"2011-03-31","quote":"Artikel 25 van hetzelfde besluit wordt vervangen door wat volgt :"},{"id":"e8","sourceId":"flemish-accessibility-amendment-decree-2011-02-18","passageId":"p-45938b6880e000dde2527907","versionId":"1168336","versionStart":"2011-03-31","quote":"Art. 25. Bij een manueel te bedienen deur, met uitsluiting van toegangen tot of deuren naar gesloten trappenhallen, moet naast de krukzijde voor een vrije en vlakke wand- en vloerbreedte worden gezorgd, met een ruwbouwmaat van minstens 45 cm, zodat na de afwerking een vrije en vlakke wand- en vloerbreedte van minstens 50 cm gegarandeerd wordt."},{"id":"e9","sourceId":"flemish-accessibility-amendment-decree-2011-02-18","passageId":"p-3bd66f4bffcc67de75d633cb","versionId":"1168351","quote":"Ruwbouwmaat- en afwerkingsmaat werden in artikel 25 verkeerdelijk omgewisseld. De tekening in het verslag aan de Vlaamse Regering geeft wel de juiste bedoeling aan."},{"id":"e10","sourceId":"flemish-accessibility-amendment-decree-2011-02-18","passageId":"p-61f19299a479d57c05e657b9","versionId":"1168349","versionStart":"2011-03-31","quote":"Dit besluit treedt in werking de tiende dag volgend op de bekendmaking ervan in het Belgisch Staatsblad"}],"actor":{"text":"Builders and door installers in works within the regulation's scope.","evidenceIds":["e4"]},"action":{"text":"Provide a free and level strip beside the handle side of manual doors.","evidenceIds":["e4","e6"]},"exceptions":[{"text":"Accesses and doors to closed stairwells.","evidenceIds":["e4","e8"]}],"quantities":[{"text":"At least 45 cm shell so that at least 50 cm remains after finishing (art. 25 as replaced by art. 20 of the decree of 18 February 2011, which corrected shell and finished values that the 2009 text had swapped by mistake).","evidenceIds":["e4","e7","e8","e9"]}],"limitations":["Package rq-2a113ed10253800b7b2af5af9a3e3205 (p-86f0b005…, p-97773d87…, p-12237fb7…). Source: Flemish government decree of 5 June 2009 establishing a regional urban-planning regulation on accessibility (gewestelijke stedenbouwkundige verordening toegankelijkheid), Codex Vlaanderen consolidation 'geldt op 07/12/2026' (archived HTML, SHA-256 6c5bf5bd…). The article's own Codex version date is quoted; amendments after the archive date were not checked.","Applies only to works on publicly accessible constructions that need an urban-planning (now environmental) permit or a notification, within the scope of arts. 2 to 10; the regulation's references to the 1999 planning decree and the 'stedenbouwkundige vergunning' have to be read with the current Flemish Spatial Planning Code and Environmental Permit Decree, which were not read. The permitting authority may grant deviations under art. 33.","Art. 25 resolved: art. 20 of the decree of 18 February 2011 (Gazette 21 March 2011, `flemish-accessibility-amendment-decree-2011-02-18`) replaced art. 25 with the wording quoted in the consolidation: at least 45 cm shell so that at least 50 cm remains after finishing. Its report to the government says shell and finished values had been swapped by mistake in art. 25 and that the drawing in the 2009 report shows the right intention. The 2009 report's text (p-2d76b514…, read, not cited: 50 cm shell, 45 cm finished) describes the swapped original and is superseded. The 2011 decree also added the exception for accesses and doors to closed stairwells to arts. 24 and 25.","Flie could hold these figures as a checklist for the office or site supervisor on a Flemish job whose permit imposes the accessibility regulation (art. 11); the permitted plans and permit conditions prevail, and Flie must not declare a building compliant.","Split on 24 December 2026 from lk-ffee1d46-d531-4b4d-be68-60103ecb03df; this record states only the free strip beside the handle (art. 25).","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions, deadlines or quantities exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-ffee1d46-d531-4b4d-be68-60103ecb03df","evidenceIds":["e4"],"note":"Atomic successor: the free strip beside the handle (art. 25)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2011-03-31","evidenceIds":["e6","e7","e8","e10"],"note":"Art. 20 of the decree of 18 February 2011 replaced Art. 25 of the accessibility regulation of 5 June 2009 with the present sizes, 45 cm shell and 50 cm finished, and the stairwell exception. It started on the tenth day after publication (Art. 33); the Codex shows 31 March 2011. Before that, from 1 March 2010, the article had the two sizes the other way round. For permit applications filed before 1 January 2013, Art. 35/1 limited this article for apartment buildings, student housing and some institutions."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex text, as valid on 7 December 2026, shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-cfa6e094-5bfe-4dd4-a89d-3f39c243dee8

- inputSha256: `1d7dbc23aca53e9e19920452fb3f298784069d32dc489e2ed591440de9638faf`
- dependencyDigests: `{}`
- passages: flemish-accessibility-decree-2009/p-6432ef009f6f7db2fb976c9a (context), flemish-accessibility-decree-2009/p-e3fe57da0147dcb09d52659d (cited), flemish-accessibility-decree-2009/p-983eb3a03edf19a897a14af6 (context), flemish-accessibility-decree-2009/p-57e01124d1daf884e9b36514 (cited), flemish-accessibility-decree-2009/p-a7f85be27beaafdecef4ff23 (context), flemish-accessibility-decree-2009/p-2fc6d698147274b9ffa259d4 (context), flemish-accessibility-decree-2009/p-e901ca6de65d3720504d90cf (cited), flemish-accessibility-decree-2009/p-be0c2ed5a4484493760d1af9 (context), flemish-accessibility-amendment-decree-2011-02-18/p-bda3afa5dcc2f4aaaf814674 (context), flemish-accessibility-amendment-decree-2011-02-18/p-6664929ddefdac58ac2a747a (cited), flemish-accessibility-amendment-decree-2011-02-18/p-4cfeb4f89b4d15a620c09e6a (context), flemish-accessibility-amendment-decree-2011-02-18/p-91aeb26acb5764c0bdb2c0e6 (context), flemish-accessibility-amendment-decree-2011-02-18/p-61f19299a479d57c05e657b9 (cited), flemish-accessibility-amendment-decree-2011-02-18/p-31127e0a193f59980d01f5bc (context)

```json
{"schemaVersion":"1.2.0","id":"lk-cfa6e094-5bfe-4dd4-a89d-3f39c243dee8","kind":"obligation","title":"Flemish accessibility regulation, art. 19 §§ 7 and 9 (version from 31 March 2011): a ramp bridging more than 10 cm needs a wheel guard (afrijdbeveiliging) of at least 5 cm high along its open sides and landings over its full length; a ramp bridging more than 25 cm needs handrails on both sides, continuing over landings and extending at least 40 cm horizontally before the start and after the end, rounded to the floor or wall where they end free","jurisdiction":"BE-VLG","regulatoryIds":["REG-c97f52f6-4ccc-48ef-b8f4-daafaef9bd62"],"evidence":[{"id":"e1","sourceId":"flemish-accessibility-decree-2009","passageId":"p-e3fe57da0147dcb09d52659d","quote":"§ 7. Als een helling een niveauverschil van meer dan 10 cm overbrugt, moet aan de open zijkanten van de helling en aan de eventuele tussenbordessen over de volledige lengte van de helling voor een afrijdbeveiliging van minstens 5 cm hoogte gezorgd worden."},{"id":"e2","sourceId":"flemish-accessibility-decree-2009","passageId":"p-57e01124d1daf884e9b36514","quote":"§ 9. Aan de zijkanten van een helling die een niveauverschil van meer dan 25 cm overbrugt, moet aan beide zijden een leuning aangebracht worden, die doorloopt over eventuele tussenbordessen. Voor het begin en aan het einde van de helling moet de leuning minstens 40 cm horizontaal verderlopen. Als de leuning in het ijle stopt, moet ze worden afgerond naar de grond of naar de wand."},{"id":"e3","sourceId":"flemish-accessibility-decree-2009","passageId":"p-e901ca6de65d3720504d90cf","quote":"Artikel 19. ( 31/03/2011 - ... )"},{"id":"e4","sourceId":"flemish-accessibility-amendment-decree-2011-02-18","passageId":"p-6664929ddefdac58ac2a747a","versionId":"1168330","versionStart":"2011-03-31","quote":"In artikel 19 van hetzelfde besluit worden de volgende wijzigingen aangebracht :"},{"id":"e5","sourceId":"flemish-accessibility-amendment-decree-2011-02-18","passageId":"p-61f19299a479d57c05e657b9","versionId":"1168349","versionStart":"2011-03-31","quote":"Dit besluit treedt in werking de tiende dag volgend op de bekendmaking ervan in het Belgisch Staatsblad"}],"actor":{"text":"Builders of ramps in works within the regulation's scope.","evidenceIds":["e1","e2"]},"action":{"text":"Fit a wheel guard of at least 5 cm on open sides of ramps bridging more than 10 cm, and handrails on both sides of ramps bridging more than 25 cm.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Wheel guard: ramp bridges more than 10 cm; along open sides and landings, full length.","evidenceIds":["e1"]},{"text":"Handrails: ramp bridges more than 25 cm; continue over landings, extend at least 40 cm horizontally at both ends, rounded to floor or wall where they end free.","evidenceIds":["e2"]}],"quantities":[{"text":"Wheel guard at least 5 cm high; handrail extension at least 40 cm; thresholds 10 cm and 25 cm.","evidenceIds":["e1","e2"]}],"limitations":["Package rq-2a113ed10253800b7b2af5af9a3e3205 (p-e3fe57da…, p-57e01124…); context passage p-e901ca6d… (art. 19 header). Source: Flemish government decree of 5 June 2009 establishing a regional urban-planning regulation on accessibility (gewestelijke stedenbouwkundige verordening toegankelijkheid), Codex Vlaanderen consolidation 'geldt op 07/12/2026' (archived HTML, SHA-256 6c5bf5bd…). The article's own Codex version date is quoted; amendments after the archive date were not checked.","Applies only to works on publicly accessible constructions that need an urban-planning (now environmental) permit or a notification, within the scope of arts. 2 to 10; the regulation's references to the 1999 planning decree and the 'stedenbouwkundige vergunning' have to be read with the current Flemish Spatial Planning Code and Environmental Permit Decree, which were not read. The permitting authority may grant deviations under art. 33.","§ 8 is shown as '...' (repealed or empty) in the consolidation (p-983eb3a0…). Handrail height and profile are not set in this article.","Flie could hold these figures as a checklist for the office or site supervisor on a Flemish job whose permit imposes the accessibility regulation (art. 11); the permitted plans and permit conditions prevail, and Flie must not declare a building compliant.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions, deadlines or quantities exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2011-03-31","evidenceIds":["e3","e4","e5"],"note":"Start of the archived version of Art. 19 of the accessibility regulation of 5 June 2009. Art. 14 of the decree of 18 February 2011 changed §§ 2 to 4 and repealed § 8, but not §§ 7 and 9, which hold the wheel guard and handrail rules. These two paragraphs therefore probably applied already from 1 March 2010. For permit applications filed before 1 January 2013, Art. 35/1 limited this article for apartment buildings, student housing and some institutions."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex text, as valid on 7 December 2026, shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-d5dbf86c-0ac1-4e4e-a5a2-e3eba5189fa6

- inputSha256: `b1c025640f2d337fb96942fed6dacd26e5c75e4e538916d9dc1a405d71ecb7f7`
- dependencyDigests: `{}`
- passages: flemish-accessibility-decree-2009/p-43046c98a50e0bbc25850a4c (context), flemish-accessibility-decree-2009/p-efaf3dd69575808fc19c0dff (cited), flemish-accessibility-decree-2009/p-9eeef70caba07efda00c8bdc (context), flemish-accessibility-amendment-decree-2011-02-18/p-de98cd00bb1baa7092e650e5 (context), flemish-accessibility-amendment-decree-2011-02-18/p-9649990fafb8ffdb2657658a (cited), flemish-accessibility-amendment-decree-2011-02-18/p-025a07be207aca5119898374 (context), flemish-accessibility-amendment-decree-2011-02-18/p-91aeb26acb5764c0bdb2c0e6 (context), flemish-accessibility-amendment-decree-2011-02-18/p-61f19299a479d57c05e657b9 (cited), flemish-accessibility-amendment-decree-2011-02-18/p-31127e0a193f59980d01f5bc (context), flemish-accessibility-decree-2009/p-138719c2af8462ff183336c1 (context), flemish-accessibility-decree-2009/p-80f9a4d1c9a860251b31466c (cited), flemish-accessibility-decree-2009/p-431c2981957dfc02b77c7e86 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d5dbf86c-0ac1-4e4e-a5a2-e3eba5189fa6","kind":"threshold","title":"Flemish accessibility regulation, art. 15 (version from 1 March 2010): a walkway between inner walls is at least 175 cm wide between unfinished walls so that at least 150 cm free and level passage remains after finishing, skirting and handrails; the application may deviate from the shell dimensions if it shows that 150 cm remains after finishing; narrowings are allowed over at most 120 cm length with at least 115 cm shell width (90 cm finished), or over a longer length with at least 145 cm shell width (120 cm finished) and a free and level turning space at least every ten metres and at the start and end","jurisdiction":"BE-VLG","regulatoryIds":["REG-c97f52f6-4ccc-48ef-b8f4-daafaef9bd62"],"evidence":[{"id":"e1","sourceId":"flemish-accessibility-decree-2009","passageId":"p-efaf3dd69575808fc19c0dff","quote":"Artikel 15. ( 01/03/2010 - ... )\nDe breedte van een looppad, gemeten tussen onafgewerkte binnenmuren, bedraagt minstens 175 cm, zodat na de afwerking van de wanden en met inbegrip van de ruimte voor plinten en leuningen een vrije en vlakke doorgangsbreedte van minstens 150 cm gegarandeerd wordt."},{"id":"e2","sourceId":"flemish-accessibility-decree-2009","passageId":"p-efaf3dd69575808fc19c0dff","quote":"In de aanvraag kunnen afwijkingen op de ruwbouwmaten worden opgenomen als in het aanvraagdossier gemotiveerd aangetoond wordt dat na de afwerking van de wanden een vrije en vlakke doorgangsbreedte, gemeten tussen de afgewerkte wanden met inbegrip van eventuele leuningen en plinten, van minstens 150 cm gegarandeerd wordt."},{"id":"e3","sourceId":"flemish-accessibility-decree-2009","passageId":"p-efaf3dd69575808fc19c0dff","quote":"1° bij een versmalling die zich over hoogstens 120 cm uitstrekt : als de breedte van het looppad, gemeten tussen de onafgewerkte binnenmuren, minstens 115 cm bedraagt, zodat na afwerking van de wanden en met inbegrip van de ruimte voor plinten steeds een vrije en vlakke doorgangsbreedte van minstens 90 cm gegarandeerd wordt;"},{"id":"e4","sourceId":"flemish-accessibility-decree-2009","passageId":"p-efaf3dd69575808fc19c0dff","quote":"2° bij een versmalling die zich over meer dan 120 cm uitstrekt : als de breedte van het looppad, gemeten tussen de onafgewerkte binnenmuren, minstens 145 cm bedraagt, zodat na afwerking van de wanden en met inbegrip van de ruimte voor plinten een vrije en vlakke doorgangsbreedte van minstens 120 cm gegarandeerd wordt. In dit laatste geval moet minstens elke tien meter, alsook aan het begin en het einde van de versmalling, voor een vrije en vlakke draairuimte worden gezorgd."},{"id":"e5","sourceId":"flemish-accessibility-amendment-decree-2011-02-18","passageId":"p-9649990fafb8ffdb2657658a","versionId":"1168318","versionStart":"2011-03-31","quote":"1° aan paragraaf 1 worden de woorden « of een meldingsplicht geldt » toegevoegd;"},{"id":"e6","sourceId":"flemish-accessibility-amendment-decree-2011-02-18","passageId":"p-61f19299a479d57c05e657b9","versionId":"1168349","versionStart":"2011-03-31","quote":"Dit besluit treedt in werking de tiende dag volgend op de bekendmaking ervan in het Belgisch Staatsblad"},{"id":"e7","sourceId":"flemish-accessibility-decree-2009","passageId":"p-80f9a4d1c9a860251b31466c","quote":"Dit besluit treedt in werking op 1 maart 2010."}],"actor":{"text":"Builders of works within the regulation's scope (indoor corridors).","evidenceIds":["e1"]},"action":{"text":"Build corridors at least 175 cm wide between unfinished walls so that 150 cm free passage remains after finishing.","evidenceIds":["e1"]},"exceptions":[{"text":"The application may deviate from the shell width if it shows with reasons that 150 cm remains between finished walls.","evidenceIds":["e2"]},{"text":"Narrowing over at most 120 cm length: shell width at least 115 cm, finished at least 90 cm.","evidenceIds":["e3"]},{"text":"Narrowing over more than 120 cm: shell width at least 145 cm, finished at least 120 cm, turning space at least every ten metres and at both ends.","evidenceIds":["e4"]}],"quantities":[{"text":"175 / 150 cm; 115 / 90 cm; 145 / 120 cm (shell / finished).","evidenceIds":["e1","e3","e4"]}],"limitations":["Package rq-e665a5d557bfbd537394a1ea10086b06 (p-efaf3dd6…). Source: Flemish government decree of 5 June 2009 establishing a regional urban-planning regulation on accessibility (gewestelijke stedenbouwkundige verordening toegankelijkheid), Codex Vlaanderen consolidation 'geldt op 07/12/2026' (archived HTML, SHA-256 6c5bf5bd…). The article's own Codex version date is quoted; amendments after the archive date were not checked.","Applies only to works on publicly accessible constructions that need an urban-planning (now environmental) permit or a notification, within the scope of arts. 2 to 10; the regulation's references to the 1999 planning decree and the 'stedenbouwkundige vergunning' have to be read with the current Flemish Spatial Planning Code and Environmental Permit Decree, which were not read. The permitting authority may grant deviations under art. 33.","Shell ('ruwbouw') dimensions matter for the structural contractor and finished dimensions for the finishing trades; Flie could show both on a task, with the permitted plans prevailing.","Flie could hold these figures as a checklist for the office or site supervisor on a Flemish job whose permit imposes the accessibility regulation (art. 11); the permitted plans and permit conditions prevail, and Flie must not declare a building compliant.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions, deadlines or quantities exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2011-03-31","evidenceIds":["e1","e5","e6","e7"],"note":"Later than strictly necessary. The corridor widths in Art. 15 of the accessibility regulation of 5 June 2009 have not changed since the regulation started on 1 March 2010 (Art. 38). The record also states that works needing only a notification are covered; Art. 2 of the decree of 18 February 2011 added that part from 31 March 2011. For works that needed a permit the widths applied from 1 March 2010. For permit applications filed before 1 January 2013, Art. 35/1 limited this article for apartment buildings, student housing and some institutions."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex text, as valid on 7 December 2026, shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-e2677e02-7bf0-48e3-92d2-237e10295b5e

- inputSha256: `722b5530c1b7bf622e474cedfac0df08b5273b994cf5dbaa819c7920ba835449`
- dependencyDigests: `{}`
- passages: flemish-accessibility-decree-2009/p-52b89a573b309ed7743d6623 (context), flemish-accessibility-decree-2009/p-2fc6d698147274b9ffa259d4 (cited), flemish-accessibility-decree-2009/p-e901ca6de65d3720504d90cf (context), flemish-accessibility-amendment-decree-2011-02-18/p-d714032cbc0ec34727f05832 (context), flemish-accessibility-amendment-decree-2011-02-18/p-bda3afa5dcc2f4aaaf814674 (cited), flemish-accessibility-amendment-decree-2011-02-18/p-6664929ddefdac58ac2a747a (context), flemish-accessibility-amendment-decree-2011-02-18/p-91aeb26acb5764c0bdb2c0e6 (context), flemish-accessibility-amendment-decree-2011-02-18/p-61f19299a479d57c05e657b9 (cited), flemish-accessibility-amendment-decree-2011-02-18/p-31127e0a193f59980d01f5bc (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e2677e02-7bf0-48e3-92d2-237e10295b5e","kind":"obligation","title":"Flemish accessibility regulation, art. 18 (version from 31 March 2011): level differences up to and including 18 cm must, inside and outside, at least be bridged by a ramp, except differences up to 2 cm outdoors or at a transition between indoor and outdoor spaces; level differences above 18 cm must be bridged by stairs with a ramp, stairs with a lift, or a ramp with a lift; the application may include a deviation from the lift obligation, among others for buildings for industry and crafts where ground-floor rooms have the same function and the area left inaccessible is at most 25% of the total publicly accessible area, and for tourist accommodation with at most two building layers and at most ten accommodations after the works","jurisdiction":"BE-VLG","regulatoryIds":["REG-c97f52f6-4ccc-48ef-b8f4-daafaef9bd62"],"evidence":[{"id":"e1","sourceId":"flemish-accessibility-decree-2009","passageId":"p-2fc6d698147274b9ffa259d4","quote":"Artikel 18. ( 31/03/2011 - ... )"},{"id":"e2","sourceId":"flemish-accessibility-decree-2009","passageId":"p-2fc6d698147274b9ffa259d4","quote":"Niveauverschillen tot en met 18 cm moeten, zowel binnen als buiten, minstens met een helling overbrugd worden, met uitzondering van niveauverschillen tot twee cm in buitenruimtes of niveauverschillen tot twee cm bij een overgang tussen binnen- en buitenruimtes.\nNiveauverschillen van meer dan 18 cm moeten overbrugd worden, ofwel met een trap in combinatie met een helling, ofwel met een trap in combinatie met een lift, ofwel met een helling in combinatie met een lift."},{"id":"e3","sourceId":"flemish-accessibility-decree-2009","passageId":"p-2fc6d698147274b9ffa259d4","quote":"Ter uitvoering van artikel 33 en artikel 34, § 1, kan in de aanvraag een afwijking van de verplichting tot het plaatsen van een lift worden opgenomen onder andere als in het aanvraagdossier gemotiveerd aangetoond wordt dat de aanvraag over een gebouw, bestemd voor industrie en ambacht, gaat, dat een of meer ruimtes op de gelijkvloerse verdieping eenzelfde functie hebben als de ruimtes op een andere verdieping die door het ontbreken van de lift ontoegankelijk zijn, en dat de totale oppervlakte die door de afwijking ontoegankelijk blijft, beperkt is tot ten hoogste vijfentwintig procent van de totale publiek toegankelijke oppervlakte."},{"id":"e4","sourceId":"flemish-accessibility-decree-2009","passageId":"p-2fc6d698147274b9ffa259d4","quote":"Ter uitvoering van artikel 33 en artikel 34, § 1, kan in de aanvraag ook een afwijking op de verplichting tot het plaatsen van een lift worden opgenomen als in het aanvraagdossier aangetoond wordt dat de aanvraag over een gebouw bestemd voor toeristische verblijfsaccommodatie gaat en dat het gebouw na de handelingen twee of minder dan twee bouwlagen bevat en na de handelingen maximaal tien accommodaties beschikbaar zijn."},{"id":"e5","sourceId":"flemish-accessibility-amendment-decree-2011-02-18","passageId":"p-bda3afa5dcc2f4aaaf814674","versionId":"1168329","versionStart":"2011-03-31","quote":"In artikel 18 van hetzelfde besluit worden het derde en het vierde lid vervangen door wat volgt :"},{"id":"e6","sourceId":"flemish-accessibility-amendment-decree-2011-02-18","passageId":"p-61f19299a479d57c05e657b9","versionId":"1168349","versionStart":"2011-03-31","quote":"Dit besluit treedt in werking de tiende dag volgend op de bekendmaking ervan in het Belgisch Staatsblad"}],"actor":{"text":"Builders of works within the regulation's scope.","evidenceIds":["e2"]},"action":{"text":"Bridge level differences up to 18 cm at least with a ramp and larger differences with two of stairs, ramp and lift.","evidenceIds":["e1","e2"]},"exceptions":[{"text":"Differences up to 2 cm outdoors or at an indoor/outdoor transition need no bridging.","evidenceIds":["e2"]},{"text":"Lift deviation in the application: industry and crafts buildings where ground-floor rooms have the same function and at most 25% of the total publicly accessible area stays inaccessible.","evidenceIds":["e3"]},{"text":"Lift deviation in the application: tourist accommodation with at most two building layers and at most ten accommodations after the works.","evidenceIds":["e4"]}],"quantities":[{"text":"18 cm and 2 cm thresholds; 25% inaccessible-area cap.","evidenceIds":["e2","e3"]}],"limitations":["Package rq-e665a5d557bfbd537394a1ea10086b06 (p-2fc6d698…). Source: Flemish government decree of 5 June 2009 establishing a regional urban-planning regulation on accessibility (gewestelijke stedenbouwkundige verordening toegankelijkheid), Codex Vlaanderen consolidation 'geldt op 07/12/2026' (archived HTML, SHA-256 6c5bf5bd…). The article's own Codex version date is quoted; amendments after the archive date were not checked.","Applies only to works on publicly accessible constructions that need an urban-planning (now environmental) permit or a notification, within the scope of arts. 2 to 10; the regulation's references to the 1999 planning decree and the 'stedenbouwkundige vergunning' have to be read with the current Flemish Spatial Planning Code and Environmental Permit Decree, which were not read. The permitting authority may grant deviations under art. 33.","The lift deviations are 'onder andere' (among others) cases decided by the permitting authority under arts. 33 and 34 § 1; they are not automatic.","The 2009 explanatory report (p-352c4e46…, read, not cited) explains why no level difference is allowed indoors.","Flie could hold these figures as a checklist for the office or site supervisor on a Flemish job whose permit imposes the accessibility regulation (art. 11); the permitted plans and permit conditions prevail, and Flie must not declare a building compliant.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions, deadlines or quantities exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2011-03-31","evidenceIds":["e1","e3","e4","e5","e6"],"note":"Art. 13 of the decree of 18 February 2011 replaced the third and fourth paragraphs of Art. 18 of the accessibility regulation of 5 June 2009, which hold the two lift deviations stated here. It started on the tenth day after publication (Art. 33); the Codex shows 31 March 2011. The 18 cm and 2 cm rules in the first two paragraphs were not changed by that decree and are older. For permit applications filed before 1 January 2013, Art. 35/1 limited this article for apartment buildings, student housing and some institutions."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex text, as valid on 7 December 2026, shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-f2a55ef7-5db5-4174-aabf-348a89a9daf8

- inputSha256: `a7706cd92b574742f3721303053c20dea65c36e61ce2fb4b54ede6927e2c03fc`
- dependencyDigests: `{}`
- passages: flemish-accessibility-decree-2009/p-34b5707db738cedf97d192f2 (context), flemish-accessibility-decree-2009/p-9407f0e8cf610a47a1957f01 (cited), flemish-accessibility-decree-2009/p-73efe75f1a3a58af36fa16d3 (context), flemish-accessibility-amendment-decree-2011-02-18/p-9ad09a5ada4329e323aba007 (context), flemish-accessibility-amendment-decree-2011-02-18/p-d4f5167f5a956ae583eb76a0 (cited), flemish-accessibility-amendment-decree-2011-02-18/p-d714032cbc0ec34727f05832 (context), flemish-accessibility-amendment-decree-2011-02-18/p-91aeb26acb5764c0bdb2c0e6 (context), flemish-accessibility-amendment-decree-2011-02-18/p-61f19299a479d57c05e657b9 (cited), flemish-accessibility-amendment-decree-2011-02-18/p-31127e0a193f59980d01f5bc (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f2a55ef7-5db5-4174-aabf-348a89a9daf8","kind":"obligation","title":"Flemish accessibility regulation, art. 13 (version from 31 March 2011): the route to the parts of a construction with a publicly accessible function must be marked with natural guide lines or artificial guidance lines for blind and partially sighted people","jurisdiction":"BE-VLG","regulatoryIds":["REG-c97f52f6-4ccc-48ef-b8f4-daafaef9bd62"],"evidence":[{"id":"e1","sourceId":"flemish-accessibility-decree-2009","passageId":"p-9407f0e8cf610a47a1957f01","quote":"Artikel 13. ( 31/03/2011 - ... )"},{"id":"e2","sourceId":"flemish-accessibility-decree-2009","passageId":"p-9407f0e8cf610a47a1957f01","quote":"Het traject naar de delen van een constructie die de publiek toegankelijke functie vervullen, moet met gids- of geleidelijnen aangeduid worden."},{"id":"e3","sourceId":"flemish-accessibility-decree-2009","passageId":"p-9407f0e8cf610a47a1957f01","quote":"Met een geleidelijn wordt een speciaal voor de geleiding van blinden of slechtzienden aangebracht kunstmatig element bedoeld"},{"id":"e6","sourceId":"flemish-accessibility-decree-2009","passageId":"p-9407f0e8cf610a47a1957f01","quote":"Met een gidslijn wordt een natuurlijk in de ruimte aanwezig element bedoeld"},{"id":"e7","sourceId":"flemish-accessibility-amendment-decree-2011-02-18","passageId":"p-d4f5167f5a956ae583eb76a0","versionId":"1168327","versionStart":"2011-03-31","quote":"In artikel 13 worden de woorden « De looprichting » vervangen door de woorden « Het traject »."},{"id":"e8","sourceId":"flemish-accessibility-amendment-decree-2011-02-18","passageId":"p-61f19299a479d57c05e657b9","versionId":"1168349","versionStart":"2011-03-31","quote":"Dit besluit treedt in werking de tiende dag volgend op de bekendmaking ervan in het Belgisch Staatsblad"}],"actor":{"text":"Builders of works within the regulation's scope.","evidenceIds":["e2"]},"action":{"text":"Mark the route with guide or guidance lines.","evidenceIds":["e2","e1"]},"conditions":[{"text":"A guidance line is an artificial element specially placed to guide blind or partially sighted people; a guide line is a naturally present element usable for the same purpose.","evidenceIds":["e3","e6"]}],"limitations":["Package rq-e665a5d557bfbd537394a1ea10086b06 (p-9407f0e8…, p-43046c98…). Source: Flemish government decree of 5 June 2009 establishing a regional urban-planning regulation on accessibility (gewestelijke stedenbouwkundige verordening toegankelijkheid), Codex Vlaanderen consolidation 'geldt op 07/12/2026' (archived HTML, SHA-256 6c5bf5bd…). The article's own Codex version date is quoted; amendments after the archive date were not checked.","Applies only to works on publicly accessible constructions that need an urban-planning (now environmental) permit or a notification, within the scope of arts. 2 to 10; the regulation's references to the 1999 planning decree and the 'stedenbouwkundige vergunning' have to be read with the current Flemish Spatial Planning Code and Environmental Permit Decree, which were not read. The permitting authority may grant deviations under art. 33.","Flie could hold these figures as a checklist for the office or site supervisor on a Flemish job whose permit imposes the accessibility regulation (art. 11); the permitted plans and permit conditions prevail, and Flie must not declare a building compliant.","Split on 24 December 2026 from lk-fabccf74-5ee0-4e2e-9851-61c11a3a5342; this record states only the marking of the route (art. 13).","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions, deadlines or quantities exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-fabccf74-5ee0-4e2e-9851-61c11a3a5342","evidenceIds":["e2"],"note":"Atomic successor: the marking of the route (art. 13)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2011-03-31","evidenceIds":["e1","e7","e8"],"note":"Start of the archived version of Art. 13 of the accessibility regulation of 5 June 2009. Art. 11 of the decree of 18 February 2011 replaced \"De looprichting\" (walking direction) by \"Het traject\" (route), the word this record uses; that decree started on the tenth day after publication (Art. 33). A duty to mark the walking direction applied before, from 1 March 2010."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex text, as valid on 7 December 2026, shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-f2b5e5d4-b0a1-4378-ba16-d18a0c2dd4cd

- inputSha256: `3b4ef69bce5360c04a575a671b1795466f248ad1c4d894097647e93180d6a33c`
- dependencyDigests: `{}`
- passages: flemish-accessibility-decree-2009/p-82fa4e06d601d5d004ae96de (context), flemish-accessibility-decree-2009/p-dd2b2a01e9c6829db9a980cc (cited), flemish-accessibility-decree-2009/p-e54181fcdf5d108857aeda95 (cited), flemish-accessibility-decree-2009/p-34b5707db738cedf97d192f2 (cited), flemish-accessibility-decree-2009/p-9407f0e8cf610a47a1957f01 (context), flemish-accessibility-decree-2009/p-7f7a1f926ff3dc7c40f21ce6 (context), flemish-accessibility-decree-2009/p-2ef0e44ff55c68c369ffa050 (cited), flemish-accessibility-decree-2009/p-6d217b58a290960f84f697ce (context), flemish-accessibility-decree-2009/p-40e10803913d8acf2bec4341 (context), flemish-accessibility-decree-2009/p-c654d07146d207e486a0db04 (cited), flemish-accessibility-decree-2009/p-da6db485e37da0a5fae38768 (context), flemish-accessibility-amendment-decree-2011-02-18/p-efc8c720e803139757ee2654 (context), flemish-accessibility-amendment-decree-2011-02-18/p-56a614f8e0bedbd1cd591f8d (cited), flemish-accessibility-amendment-decree-2011-02-18/p-4a891e3cde5901ec7f88917b (context), flemish-accessibility-amendment-decree-2011-02-18/p-42a7b46ac1307b435ce22da5 (context), flemish-accessibility-amendment-decree-2011-02-18/p-3bd66f4bffcc67de75d633cb (cited), flemish-accessibility-amendment-decree-2011-02-18/p-e0c76b3c25d6654fc2586c7e (context), flemish-accessibility-amendment-decree-2011-02-18/p-4ca6f487bffb101492a60dd3 (context), flemish-accessibility-amendment-decree-2011-02-18/p-9ad09a5ada4329e323aba007 (cited), flemish-accessibility-amendment-decree-2011-02-18/p-d4f5167f5a956ae583eb76a0 (context), flemish-accessibility-amendment-decree-2011-02-18/p-c842de92274e05ad3a6d6b1d (context), flemish-accessibility-amendment-decree-2011-02-18/p-de98cd00bb1baa7092e650e5 (cited), flemish-accessibility-amendment-decree-2011-02-18/p-9649990fafb8ffdb2657658a (context), flemish-accessibility-amendment-decree-2011-02-18/p-91aeb26acb5764c0bdb2c0e6 (context), flemish-accessibility-amendment-decree-2011-02-18/p-61f19299a479d57c05e657b9 (cited), flemish-accessibility-amendment-decree-2011-02-18/p-31127e0a193f59980d01f5bc (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f2b5e5d4-b0a1-4378-ba16-d18a0c2dd4cd","kind":"threshold","title":"Flemish accessibility regulation, art. 12 (version from 31 March 2011) and art. 22 § 1: in all parts of a construction within scope a free and level turning space (150 cm diameter) must be provided and a clear headroom of at least 2.30 m after finishing guaranteed, except where this would cause a structural problem on upper floors where no works were planned; accesses and door openings need a clear height of at least 2.09 m after finishing","jurisdiction":"BE-VLG","regulatoryIds":["REG-c97f52f6-4ccc-48ef-b8f4-daafaef9bd62"],"evidence":[{"id":"e1","sourceId":"flemish-accessibility-decree-2009","passageId":"p-dd2b2a01e9c6829db9a980cc","quote":"Artikel 12. ( 31/03/2011 - ... )"},{"id":"e2","sourceId":"flemish-accessibility-decree-2009","passageId":"p-e54181fcdf5d108857aeda95","quote":"§ 1. In alle delen van een constructie waarop dit besluit van toepassing is, moet voor een vrije en vlakke draairuimte worden gezorgd."},{"id":"e3","sourceId":"flemish-accessibility-decree-2009","passageId":"p-34b5707db738cedf97d192f2","quote":"§ 2. Met behoud van de toepassing van artikel 22, alinea 1, moet in alle delen van een constructie waarop dit besluit van toepassing is, een vrije doorgangshoogte, na afwerking, van minstens 2,30 meter gegarandeerd worden.\nDeze verplichting geldt niet als de realisatie ervan tot een constructieprobleem leidt op bovenliggende verdiepingen waar geen werken aan gepland waren."},{"id":"e4","sourceId":"flemish-accessibility-decree-2009","passageId":"p-2ef0e44ff55c68c369ffa050","quote":"§ 1. Voor toegangen of deuropeningen moet, na afwerking, een vrije doorgangshoogte van minstens 2,09 meter gegarandeerd worden."},{"id":"e5","sourceId":"flemish-accessibility-decree-2009","passageId":"p-c654d07146d207e486a0db04","quote":"die minstens, na de afwerking en vaste inrichting ervan, een diameter heeft van 150 cm, gemeten buiten het draaivlak van eventuele deuren, poorten of hekjes"},{"id":"e6","sourceId":"flemish-accessibility-amendment-decree-2011-02-18","passageId":"p-56a614f8e0bedbd1cd591f8d","versionId":"1168333","versionStart":"2011-03-31","quote":"In artikel 22 van hetzelfde besluit wordt paragraaf 1 vervangen door wat volgt :"},{"id":"e7","sourceId":"flemish-accessibility-amendment-decree-2011-02-18","passageId":"p-56a614f8e0bedbd1cd591f8d","versionId":"1168333","versionStart":"2011-03-31","quote":"§ 1. Voor toegangen of deuropeningen moet, na afwerking, een vrije doorgangshoogte van minstens 2,09 meter gegarandeerd worden."},{"id":"e8","sourceId":"flemish-accessibility-amendment-decree-2011-02-18","passageId":"p-3bd66f4bffcc67de75d633cb","versionId":"1168351","quote":"Daarenboven wordt de minimumhoogte van de deur met 1 centimeter verlaagd, gezien 2,09 meter de standaardhoogte zou zijn."},{"id":"e9","sourceId":"flemish-accessibility-amendment-decree-2011-02-18","passageId":"p-9ad09a5ada4329e323aba007","versionId":"1168326","versionStart":"2011-03-31","quote":"In artikel 12, § 2, eerste lid, van hetzelfde besluit worden tussen de woorden « vrije doorgangshoogte » en de woorden « van minstens 2,30 meter » de woorden « , na afwerking, » ingevoegd."},{"id":"e10","sourceId":"flemish-accessibility-amendment-decree-2011-02-18","passageId":"p-de98cd00bb1baa7092e650e5","versionId":"1168317","versionStart":"2011-03-31","quote":"die minstens, na de afwerking en vaste inrichting ervan, een diameter heeft van 150 cm, gemeten buiten het draaivlak van eventuele deuren, poorten of hekjes"},{"id":"e11","sourceId":"flemish-accessibility-amendment-decree-2011-02-18","passageId":"p-61f19299a479d57c05e657b9","versionId":"1168349","versionStart":"2011-03-31","quote":"Dit besluit treedt in werking de tiende dag volgend op de bekendmaking ervan in het Belgisch Staatsblad"}],"actor":{"text":"Builders of works within the regulation's scope.","evidenceIds":["e2","e3"]},"action":{"text":"Provide a free and level turning space in all parts in scope and a clear headroom of at least 2.30 m after finishing; door openings at least 2.09 m.","evidenceIds":["e1","e2","e3","e4"]},"exceptions":[{"text":"The 2.30 m headroom does not apply where achieving it would cause a structural problem on upper floors where no works were planned.","evidenceIds":["e3"]}],"quantities":[{"text":"Turning space diameter at least 150 cm after finishing, outside door swings; headroom at least 2.30 m; door and access clear height at least 2.09 m after finishing (art. 22 § 1 as replaced by art. 17 of the decree of 18 February 2011, which lowered the 2009 minimum by 1 cm).","evidenceIds":["e3","e4","e5","e6","e7","e8"]}],"limitations":["Package rq-e665a5d557bfbd537394a1ea10086b06 (p-e54181fc…, p-34b5707d…, p-c654d071…) and rq-2a113ed10253800b7b2af5af9a3e3205 (p-2ef0e44f…); context passage p-dd2b2a01… (art. 12 header). Source: Flemish government decree of 5 June 2009 establishing a regional urban-planning regulation on accessibility (gewestelijke stedenbouwkundige verordening toegankelijkheid), Codex Vlaanderen consolidation 'geldt op 07/12/2026' (archived HTML, SHA-256 6c5bf5bd…). The article's own Codex version date is quoted; amendments after the archive date were not checked.","Applies only to works on publicly accessible constructions that need an urban-planning (now environmental) permit or a notification, within the scope of arts. 2 to 10; the regulation's references to the 1999 planning decree and the 'stedenbouwkundige vergunning' have to be read with the current Flemish Spatial Planning Code and Environmental Permit Decree, which were not read. The permitting authority may grant deviations under art. 33.","Door height resolved: the 2009 explanatory report (p-6cd39047…, p-6865dcf3…, read, not cited) gives 2.10 m, the original value. Art. 17 of the decree of 18 February 2011 (`flemish-accessibility-amendment-decree-2011-02-18`) replaced art. 22 § 1 with 2.09 m after finishing; its report says the minimum was lowered by 1 cm because 2.09 m is the standard height and that the value is a finished dimension. 2.09 m applies. Art. 22's version header (31 March 2011) is in passage p-7f7a1f92…, outside the batch.","Flie could hold these figures as a checklist for the office or site supervisor on a Flemish job whose permit imposes the accessibility regulation (art. 11); the permitted plans and permit conditions prevail, and Flie must not declare a building compliant.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions, deadlines or quantities exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2011-03-31","evidenceIds":["e1","e6","e7","e9","e10","e11"],"note":"Arts. 10 and 17 of the decree of 18 February 2011 gave Art. 12 (2.30 m \"after finishing\") and Art. 22 § 1 (2.09 m) their present wording from 31 March 2011. The 150 cm definition is quoted from Art. 1 in its version from 1 January 2024, but Art. 1 of the 2011 decree already had the same words. Before this date the door height was 2.10 m."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex text, as valid on 7 December 2026, shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-energy-decree-2009 p-dc0111287a8ad2bdcb606fa2 (context by lk-003a09e8-9209-43c0-9849-2c79fbee8326)

```text
§ 3. De Vlaamse Regering kan nadere regels bepalen voor de na te leven voorwaarden, de dossiersamenstelling en de te volgen procedure.
```

### flemish-energy-decree-2009 p-ac7b6205303a0c239b869569 (cited by lk-003a09e8-9209-43c0-9849-2c79fbee8326; excerpt; retrieve the complete passage with source.passages)

```text
[... 2240 characters before]
eel van de oorspronkelijke investering of van eventuele extra investeringen in de installatie, dat op het moment van het verstrijken van de periode, vermeld in het tweede en derde lid, nog niet is afgeschreven. Ook indien er geen oorspronkelijke investering of extra investeringen zijn die nog niet zijn afgeschreven, wordt een bandingfactor berekend. Daarbij worden dan geen investeringskosten in rekening gebracht. De extra investeringen zijn uitgevoerd en in gebruik genomen voor 1 juli 2013. De waarde van de extra, nog niet volledig afgeschreven investeringen wordt enkel in rekening gebracht indien die minstens :
a) [... (vernietigd arrest Grondwettelijk Hof nr. 8/2014 van 23 januari 2014)]
b) 100.000 euro bedraagt; en
c) uitsluitend essentiële componenten betreft met het oog op groenestroomproductie.
Het aantal groenestroomcertificaten dat gedurende de periode, vermeld in het vierde lid, voor elke 1 000 kWh elektriciteit die wordt opgewekt uit hernieuwbare energiebronnen in installaties met startdatum voor 1 januari 2013 wordt toegekend, is gelijk aan 1, vermenigvuldigd met de voor die installatie van toepassing zijnde bandingfactor. De bandingfactor is in dit geval maximaal gelijk aan 1. De periode, vermeld in het vierde lid, kan eenmalig met vijf jaar worden verlengd voor zover nog altijd aan de voorwaarden, vermeld in het vierde lid wordt voldaan. Voor die nieuwe periode wordt een nieuwe bandingfactor berekend die maximaal gelijk is aan Btot voor het lopende kalenderjaar. De eigenaar van een productie-installatie of de natuurlijke persoon of rechtspersoon die daartoe door hem werd aangewezen kan aan het VEKA een verlenging van de steunperiode, vermeld in het vierde lid, aanvragen voor de eerste vijfjarige periode uiterlijk zes maanden na het verstrijken van de periode, vermeld in het tweede lid, indien geen verlenging op basis van het derde lid werd verkregen of uiterlijk zes maanden na het verstrijken van de termijn van verlenging, vermeld in het derde lid, indien wel een verlenging op basis van het derde lid werd verkregen, of als de aanvraag tot verlenging op basis van het derde lid door het VEKA werd geweigerd uiterlijk zes maanden vanaf die weigering. De eigenaar van een productie-installatie of de natuurlijke persoon of rechtspersoon die daartoe door hem werd aangewezen kan aan het VEKA een tweede vijfjarige periode, vermeld in dit lid, aanvragen uiterlijk zes maanden na het verstrijken van de eerste vijfjarige periode vermeld in het vierde lid.
Het VEKA oordeelt of een aanvraag, vermeld in het derde, vierde of vijfde lid, van de eigenaar van een productie-installatie of de natuurlijke persoon of rechtspersoon die daartoe door hem werd aangewezen gegrond is. De eigenaar van een productie-installatie of de natuurlijke persoon of rechtspersoon die daartoe door hem werd aangewezen levert daarvoor de vereiste bewijsstukken aan het VEKA. De eigenaar van een productie-installatie of de natuurlijke persoon of rechtspersoon die daartoe door hem werd aangewezen stelt op eenvoudig verzoek alle benodigde aanvullende informatie aan het VEKA ter beschikking. Wanneer de eigenaar van een productie-installatie of de natuurlijke persoon of rechtspersoon die daartoe door hem werd aangewezen een aanvraag tot verlenging, als vermeld in het vierde lid, indient zonder dat eerder een aanvraag tot verlenging, vermeld in het derde lid, werd ingediend, dan verliest deze installatie alle rechten tot verlenging van de steunperiode die ze kan verkrijgen op grond van het derde lid.
§1/1. Om de verlengingsaanvragen, vermeld in paragraaf 1, te behandelen en verwerken, betaalt de aanvrager vóór het indienen van de aanvraag een re tributie aan het Energiefonds, vermeld in artikel 3.2.1. De retributie bedraagt 4000 euro.
```

### flemish-energy-decree-2009 p-825cb6ff052f0bb67672f56b (context by lk-003a09e8-9209-43c0-9849-2c79fbee8326)

```text
§ 2. Wat installaties betreft die elektriciteit opwekken uit hernieuwbare energiebronnen met startdatum vanaf 1 januari 2013 en gelegen in het Vlaamse Gewest, worden groenestroomcertificaten toegekend aan de eigenaar van een productie-installatie of de natuurlijke persoon of rechtspersoon die daartoe door hem werd aangewezen.
In afwijking van het eerste lid worden, als het fotovoltaïsch zonne-energiesysteem in aanmerking komt om te voldoen aan de verplichting, vermeld in artikel 11.1.3, geen groenestroomcertificaten toegekend voor de opwekking van de hoeveelheid elektriciteit uit zonne-energie die nodig is om aan die voorwaarde te voldoen. Voor de hoeveelheid elektriciteit die door het fotovoltaïsche zonne-energiesysteem wordt geproduceerd bovenop de hoeveelheid die nodig is om aan die verplichting, vermeld in artikel 11.1.3, te voldoen, worden wel groenestroomcertificaten toegekend.
Een installatie met startdatum vanaf 1 januari 2013 krijgt enkel groenestroomcertificaten gedurende de afschrijvingsperiode die in de berekeningsmethodiek van de onrendabele top voor die hernieuwbare energietechnologie wordt gehanteerd.
Het aantal groenestroomcertificaten dat wordt toegekend voor elke 1 000 kWh elektriciteit die wordt opgewekt uit hernieuwbare energiebronnen in installaties met startdatum vanaf 1 januari 2013, is gelijk aan 1, vermenigvuldigd met de van toepassing zijnde bandingfactor.
De Vlaamse Regering kan de toekenning van groenestroomcertificaten ook beperken op basis van het aantal vollasturen die gehanteerd worden in de berekeningsmethodiek van de onrendabele top voor die hernieuwbare energietechnologie. De Vlaamse Regering kan daarnaast voor nieuwe installaties en verlengingsaanvragen met betrekking tot de periodes, vermeld in artikel 7.1.1, § 1, vierde en vijfde lid, van bestaande installaties het aantal groenestroomcertificaten begrenzen tot een bepaalde hoeveelheid groenestroomcertificaten.
Bij productie-installaties voor fotovoltaïsche zonne-energie met startdatum vanaf 1 januari 2013 komen uitbreidingen die vanaf 1 september 2019 tot en met 31 december 2022 in dienst genomen zijn en die aangesloten zijn op hetzelfde toegangspunt, waarbij het gezamenlijke maximale vermogen van de omvormers van de installatie na de uitbreiding meer bedraagt dan 5 MW, niet in aanmerking voor het toekennen van groenestroomcertificaten, voor zover niet minstens 36 maanden verstreken zijn vanaf de ingebruikname van de installatie of de ingebruikname van de laatste uitbreiding op dat toegangspunt.
```

### be-2023047706-gazette-article p-6a1ccb37dfbab76cfa207270 (context by lk-003a09e8-9209-43c0-9849-2c79fbee8326)

```text
Art. 21. In artikel 5.1.3, § 1, van hetzelfde decreet, ingevoegd bij het decreet van 24 februari 2017 en gewijzigd bij de decreten van 16 november 2018 en 30 oktober 2020, worden de woorden "beheerder van het transmissienet" telkens vervangen door het woord "transmissienetbeheerder".
```

### be-2023047706-gazette-article p-ca8b55fbfd2830184ffe97fd (cited by lk-003a09e8-9209-43c0-9849-2c79fbee8326)

```text
Art. 22. In artikel 7.1.1, § 2, zesde lid, van hetzelfde decreet, ingevoegd bij het decreet van 26 april 2019 en gewijzigd bij de decreten van 17 december 2021 en 18 maart 2022, wordt tussen de zinsnede "vanaf 1 september 2019" en de woorden "in dienst genomen" de zinsnede "tot en met 31 december 2022" ingevoegd.
```

### be-2023047706-gazette-article p-681218fdbf94581fc99996fa (context by lk-003a09e8-9209-43c0-9849-2c79fbee8326)

```text
Art. 23. In artikel 7.1.10 van hetzelfde decreet, het laatst gewijzigd bij het decreet van 23 december 2022, worden de volgende wijzigingen aangebracht:
1° de woorden "beheerder van het transmissienet" worden telkens vervangen door het woord "transmissienetbeheerder";
2° in paragraaf 2, tweede lid, worden punt 9° tot en met 12° vervangen door wat volgt:
"9° 0,11 in 2025;
10° 0,11 in 2026;
11° 0,11 in 2027;
12° 0,11 in 2028;";
3° aan paragraaf 2, tweede lid, worden een punt 13° tot en met 15° toegevoegd, die luiden als volgt:
"13° 0,10 in 2029;
14° 0,09 in 2030;
15° 0,08 in 2031 en daarna.".
```

### flemish-energy-decree-2009 p-447b7af81a86b2a8b60d5abe (context by lk-00e863d8-137c-470a-b65b-c4bbd76399ce)

```text
§ 1. De Vlaamse Regering kan de eigenaars, de houders van een zakelijk recht of gebruikers van een gebouw opleggen dat het gebouw over een energieprestatiecertificaat moet beschikken. De Vlaamse Regering kan een lijst van type gebouwen vaststellen die geacht worden steeds energie te verbruiken om een specifieke binnentemperatuur te bereiken.
Het energieprestatiecertificaat bevat referentiewaarden op basis waarvan de energieprestaties van het gebouw kunnen worden beoordeeld en vergeleken met die van andere gebouwen. In het energieprestatiecertificaat worden ook aanbevelingen opgenomen voor de kostenefficiënte verbetering van de energieprestatie van het gebouw of tips voor goed gebruikersgedrag.
De Vlaamse Regering bepaalt de berekeningsmethode, de verdere inhoud en de vorm van het energieprestatiecertificaat.
De Vlaamse Regering kan ook nadere regels vastleggen voor de labeling van gebouwen, gebouweenheden of groepen van gebouwen en gebouweenheden. De Vlaamse Regering kan daarbij bepalen dat gebouwen, gebouweenheden of groepen van gebouwen of gebouweenheden een minimaal energieprestatielabel behalen. De Vlaamse Regering kan daarbij een onderscheid maken naar type van gebouw of gebouweenheid.
De geldigheidsduur van een energieprestatiecertificaat kan niet langer zijn dan tien jaar. De Vlaamse Regering bepaalt de gevallen waarin een energieprestatiecertificaat kan worden ingetrokken of aangepast.
```

### flemish-energy-decree-2009 p-3de825b086e947dd67c7336a (cited by lk-00e863d8-137c-470a-b65b-c4bbd76399ce)

```text
§ 2. In gebouwen met een bruikbare vloeroppervlakte groter dan 1 000 m2 en waarin overheidsdiensten en instellingen gevestigd zijn die aan een groot aantal personen overheidsdiensten verstrekken, en die derhalve vaak door het publiek bezocht worden, wordt een geldig energieprestatiecertificaat aangebracht op een opvallende plaats die duidelijk zichtbaar is voor het publiek.
Vanaf 1 januari 2013 wordt de oppervlaktegrens, vermeld in het eerste lid, verlaagd tot 500 m2 en vanaf 1 januari 2015 tot 250 m2.
Met ingang van 1 januari 2013 wordt in niet-residentiële gebouwen met een totale bruikbare vloeroppervlakte van meer dan 500 m2, die frequent door het publiek worden bezocht, een geldig energieprestatiecertificaat aangebracht op een opvallende plaats die duidelijk zichtbaar is voor het publiek.
De Vlaamse Regering bepaalt de nadere regels om de bruikbare vloeroppervlakte te bepalen.
De Vlaamse Regering kan bepalen welke delen van het energieprestatiecertificaat aangebracht worden op een opvallende plaats die duidelijk zichtbaar is voor het publiek.
```

### flemish-energy-decree-2009 p-73366566bce9764024d6cd44 (context by lk-00e863d8-137c-470a-b65b-c4bbd76399ce)

```text
§3. Elke verkoper, verhuurder, erfpachtgever, opstalgever, houder van een zakelijk recht, en ook de opdrachthouder, lasthebber of gevolmachtigde, vermeldt de volgende gegevens in alle commerciële advertenties die hij plaatst of laat plaatsen voor de verkoop of verhuur van een gebouw of de vestiging van een zakelijk recht erop, dat conform paragraaf 1 over een energieprestatiecertificaat beschikt:
1° de energiescore of het label, bepaald op basis van de energiescore, zoals vermeld op het energieprestatiecertificaat;
2° het aandeel hernieuwbare energie of het label, bepaald op basis van het aandeel hernieuwbare energie, zoals vermeld op het energieprestatiecertificaat;
3° de unieke code van het energieprestatiecertificaat of het adres van het gebouw.
```

### flemish-energy-decree-2010 p-c9e3bb5ce5b8e3ce108c20fd (context by lk-00e863d8-137c-470a-b65b-c4bbd76399ce)

```text
De verplichting, vermeld in artikel 9.2.8, §1, eerste lid en artikel 9.2.8/1, §1, eerste lid, is niet van toepassing op authentieke akten met een declaratieve werking.
In geval een rechtspersoon wordt gesplitst of indien een rechtspersoon fusioneert met, of wordt overgenomen door een andere rechtspersoon, dan ontstaat door die splitsing, fusie of overneming voor de gebouwen van die rechtspersonen echter geen verplichting, vermeld in artikel 9.2.8, § 1, eerste lid en artikel 9.2.8/1, §1, eerste lid.
```

### flemish-energy-decree-2010 p-817b2f4ff9f0fcb02cfaf197 (cited by lk-00e863d8-137c-470a-b65b-c4bbd76399ce)

```text
De gebruiker van een publiek gebouw met een bruikbare vloeroppervlakte van minstens 250 m2 hangt het voorblad van een geldig energieprestatiecertificaat niet-residentiële gebouwen op een plaats die voor het publiek zichtbaar is in het gebouw of de niet-residentiële gebouweenheid waarop het betrekking heeft.
Als de gebruiker van het publieke gebouw, vermeld in het eerste lid, niet tegelijkertijd ook de eigenaar, of de houder van een zakelijk recht de erfpachter of de opstalhouder ervan is, dan wordt door de eigenaar, of de houder van een zakelijk recht of als er een erfpacht of opstalrecht op het publieke gebouw bestaat door respectievelijk de erfpachter of de opstalhouder, een kopie van het geldig energieprestatiecertificaat niet-residentiële gebouwen aan de gebruiker bezorgd.
In afwijking van het eerste en tweede lid, kan de gebruiker, eigenaar of de houder van een zakelijk recht die al over een geldig energieprestatiecertificaat bij de bouw beschikt, dat slaat op het volledige gebouw of de gebouweenheid, het voormelde energieprestatiecertificaat gebruiken om te voldoen aan de verplichting, vermeld in het eerste en tweede lid.
```

### flemish-energy-decree-2010 p-fa106950edd35e135b228501 (context by lk-00e863d8-137c-470a-b65b-c4bbd76399ce)

```text
In afwijking van artikel 9.2.1, § 5 en onverminderd artikel 9.2.5 komen vanaf 1 januari 2022 enkel nog energieprestatiecertificaten residentiële gebouwen die zijn opgemaakt vanaf 1 januari 2019 in aanmerking voor de verplichting, vermeld in artikel 9.2.3 en artikel 9.2.3/1.
```

### flemish-energy-decree-2009 p-1a262cc0187d1d6909e27ed9 (cited by lk-0e515778-4d8e-4d09-be61-86c983a6734f, lk-10b86675-59f5-4427-a0f1-9564dac988df)

```text
§ 1. Als bij controle blijkt dat de EPB-aangifte niet met de werkelijkheid overeenstemt, legt het VEKA tot vijf jaar na het indienen van de EPB-aangifte de verslaggever een administratieve geldboete op van :
1° 60 euro per afwijking van 1 W/K op het vlak van de thermische isolatie van de constructie-elementen en het K-peil, zoals bepaald in punt 2.1.1 en 2.1.2 van de bijlage die bij dit decreet is gevoegd;
2° 24 eurocent per afwijking van 1 MJ/jaar op het vlak van de globale energetische prestatie, zoals bepaald in punt 2.2 van de bijlage die bij dit decreet is gevoegd;
3° 48 eurocent per 1000 Kh en per m3 afwijking op het vlak van het risico op oververhitting, zoals bepaald in punt 2.3 van de bijlage die bij dit decreet is gevoegd;
4° 4 euro per afwijking van 1 m3/h op het vlak van de ventilatievoorzieningen, zoals bepaald in 2.4 van de bijlage bij dit decreet;
5° 86 eurocent per afwijking van 1 kWh/jaar op het vlak van de netto-energiebehoefte voor verwarming, zoals bepaald in punt 2.6 van de bijlage die bij dit decreet is gevoegd;
6° 10 euro per m2 niet-gerapporteerd schildeel, met een maximum van 500 euro per niet gerapporteerd schildeel;
7° 10 euro per m2 verschil tussen de in de EPB-aangifte opgegeven brutovloeroppervlakte en de bij de controle vastgestelde brutovloeroppervlakte, met een maximum van 500 euro, zoals bepaald in punt 2.5 van de bijlage die bij dit decreet is gevoegd;
8° 100 euro per afwijking van 1 m2 op het systeemrendement van ketels op gasvormige en vloeibare brandstof, bepaald op de wijze, vermeld in punt 2.7.1 van de bijlage bij dit decreet;
9° 15 euro per afwijking van 1 m2 op het systeemrendement elektrische bodem/ water warmtepompen, elektrische water/water warmtepompen, elektrische lucht/water warmtepompen en elektrische lucht/lucht warmtepompen, bepaald op de wijze, vermeld in punt 2.7.2 van de bijlage bij dit decreet;
10° 1,75 euro per afwijking van 1 W op het maximaal toegestaan vermogen voor directe elektrische verwarming, bepaald op de wijze, vermeld in punt 2.7.3 van de bijlage bij dit decreet;
11° 75 eurocent per afwijking van 1 W op het maximaal toegestaan vermogen voor elektrische warmwaterproductietoestellen, bepaald op de wijze, vermeld in punt 2.7.4 van de bijlage bij dit decreet;
12° 30 euro per afwijking van 1 m2.K/W op de isolatie van circulatieleidingen en combilussen, bepaald op de wijze, vermeld in punt 2.7.5 van de bijlage bij dit decreet;
13° 14 euro per afwijking van 1 m2 op het systeemrendement van ijswaterinstallaties, bepaald op de wijze, vermeld in punt 2.7.6 van de bijlage bij dit decreet;
14° 30 eurocent per afwijking van 1 %.m2 op het warmteterugwinrendement van centrale ventilatiesystemen, bepaald op de wijze, vermeld in punt 2.7.7, 1°, van de bijlage bij dit decreet;
15° 22 euro per afwijking van 1 m2 op de systeemfactor van centrale mechanische ventilatiesystemen, bepaald op de wijze, vermeld in punt 2.7.7, 2°, van de bijlage bij dit decreet;
16° 1,75 euro per afwijking van 1 W op het maximaal equivalente specifiek geïnstalleerd vermogen van verlichtingssystemen, bepaald op de wijze, vermeld in punt 2.7.8 van de bijlage bij dit decreet;
17° 2,5 euro per afwijking van 1 m2 op de eis betreffende de energieverbruiksmeters, bepaald op de wijze, vermeld in punt 2.7.9 van de bijlage bij dit decreet;
18° 100 euro per afwijking van 1 m2 op de systeemfactor van systemen van externe warmtelevering en alle andere opwekkers (andere dan ketels op gasvormige en vloeibare brandstof, elektrische bodem/water warmtepompen, elektrische water/water warmtepompen, elektrische lucht/water warmtepompen, elektrische lucht/lucht warmtepompen en systemen van externe warmtelevering), bepaald op de wijze, vermeld in punt 2.7.10 van de bijlage bij dit decreet;
19° 10 euro per m2 verschil tussen de oppervlakte van de ruimten waarin de eisen voor technische installaties gelden, die in de EPB-aangifte opgegeven is, en de waarde van de oppervlakte die bij controle vastgesteld is, met een maximum van 500 euro per eis voor technische installaties waarvoor de oppervlakte niet waarheidsgetrouw gerapporteerd is, bepaald op de wijze, vermeld in punt 2.8 van de bijlage bij dit decreet;
```

### flemish-energy-decree-2009 p-4b635ddde11d70c6673968c4 (cited by lk-0e515778-4d8e-4d09-be61-86c983a6734f, lk-10b86675-59f5-4427-a0f1-9564dac988df)

```text
20° 50 euro per afwijking van 1 m op de lengte van de circulatieleiding, met een maximum van 500 euro, bepaald op de wijze, vermeld in punt 2.9 van de bijlage bij dit decreet;
21° 10 euro per afwijking van 1 m2 voor elke eis voor technische installaties die niet gerapporteerd is, met een maximum van 1000 euro per eis voor technische installaties, bepaald op de wijze, vermeld in punt 2.10 van de bijlage bij dit decreet;
22° 50 euro per afwijking van 1 m voor een circulatieleiding of combilus die niet gerapporteerd is, met een maximum van 1000 euro, bepaald op de wijze, vermeld in punt 2.11 van de bijlage bij dit decreet;
23° 1,5 euro per afwijking van 1 kWh op vlak van het S-peil, bepaald conform punt 2.12 van de bijlage bij dit decreet;
24° 150 euro per niet-gerapporteerde ruimte waarvoor ventilatie-eisen gelden;
25° 100 euro per afwijking van 1 m2 op het installatierendement van opwekkers voor centrale verwarming, bepaald op de wijze, vermeld in punt 2.7.11 van de bijlage bij dit decreet, en afgetopt op 25 euro per m2 brutovloeroppervlakte.
Een in de EPB-aangifte vergeten schildeel kan geen aanleiding geven tot verdere beboeting krachtens het eerste lid, 1°, 2°, 3°, 5° en 21°.
Een in de EPB-aangifte foutief opgegeven waarde met betrekking tot de thermische isolatie van de constructie-elementen kan geen aanleiding geven tot verdere beboeting krachtens het eerste lid, 1°, op grond van afwijkingen op het vlak van het K-peil, of krachtens het eerste lid, 2°, 3°, 5° en 21°.
Een in de EPB-aangifte foutief opgegeven waarde met betrekking tot de ventilatievoorzieningen kan geen aanleiding geven tot verdere beboeting krachtens het eerste lid, 1°, 2°, 3° en 5°.
Een in de EPB-aangifte foutief opgegeven waarde met betrekking tot het K-peil kan geen aanleiding geven tot verdere beboeting krachtens het eerste lid, 2°, 3° en 5°.
Een in de EPB-aangifte foutief opgegeven brutovloeroppervlakte kan geen aanleiding geven tot verdere beboeting krachtens het eerste lid, 5°.
Een in de EPB-aangifte foutief opgegeven waarde met betrekking tot de netto-energiebehoefte voor verwarming kan geen aanleiding geven tot verdere beboeting krachtens het eerste lid, 2° en 3°.
Een in de EPB-aangifte foutief opgegeven waarde met betrekking tot het E-peil kan geen aanleiding geven tot verdere beboeting krachtens het eerste lid, 3°.
Een in de EPB-aangifte foutief opgegeven waarde met betrekking tot het S-peil kan geen aanleiding geven tot verdere beboeting krachtens het eerste lid, 2° en 3°.
De maximale boete bedraagt 10 euro per m® beschermd volume dat nieuw gebouwd wordt, gerenoveerd wordt of een functiewijziging ondergaat en bedraagt niet meer dan 20.000 euro.
Het VEKA vestigt de administratieve geldboete pas als de totale administratieve geldboete die opgelegd wordt op basis van dit artikel, ten minste 250 euro bedraagt.
```

### flemish-energy-decree-2009 p-f50126bd0cf867a5c1ac8b6c (cited by lk-0e515778-4d8e-4d09-be61-86c983a6734f, lk-10b86675-59f5-4427-a0f1-9564dac988df)

```text
§ 2. Voor EPB-aangiften met betrekking tot gebouwen waarvan de startverklaring in 2006 werd ingediend, bedraagt de administratieve geldboete slechts de helft van het bedrag dat op basis van § 1, eerste lid, is verschuldigd, met een minimum van 250 euro.
```

### flemish-energy-decree-2009 p-2a3769da145e3e7ec711719e (context by lk-0e515778-4d8e-4d09-be61-86c983a6734f, lk-10b86675-59f5-4427-a0f1-9564dac988df)

```text
§ 6. Als het VEKA vaststelt dat een natuurlijke persoon of rechtspersoon in strijd met de voorwaarden, vermeld in artikel 1.1.3, 127°, toch optreedt als verslaggever, maant het VEKA die persoon aan om binnen een gestelde termijn die activiteiten te staken en om de dossiers waarin hij actief is over te dragen aan een verslaggever, als vermeld in artikel 1.1.3, 127°. Het VEKA ontzegt die persoon tevens alle toegang tot de energieprestatiedatabank.
Als deze persoon bij het verstrijken van de termijn, vermeld in het eerste lid in gebreke blijft, legt het VEKA hem een boete op van 500 euro per ingediende EPB-aangifte.
```

### be-2017011332-gazette-article p-4f9ca1989185ff075b43f210 (context by lk-0e515778-4d8e-4d09-be61-86c983a6734f)

```text
Art. 22. In artikel 13.4.6 van hetzelfde decreet, gewijzigd bij het decreet van 25 april 2014, worden de volgende wijzigingen aangebracht:
1° aan paragraaf 1, eerste lid, wordt een punt 15° toegevoegd, dat luidt als volgt:
"15° 1,5 euro per afwijking van 1 kWh op vlak van het S-peil, bepaald conform punt 1.8 van de bijlage bij dit decreet.";
2° in paragraaf 1, derde lid, worden de woorden "verbouwd beschermd volume" vervangen door de woorden "beschermd volume dat gerenoveerd wordt of een functiewijziging ondergaat";
3° in paragraaf 2 wordt de zinsnede "en § 1, eerste lid, 2° " vervangen door de zinsnede "en § 1, eerste lid, 2° en 15° ".
```

### be-2017011332-gazette-article p-a6f301e2475006272a87643e (cited by lk-0e515778-4d8e-4d09-be61-86c983a6734f)

```text
Art. 23. In artikel 13.4.7, § 1, van hetzelfde decreet, vervangen bij het decreet van 18 december 2011 en gewijzigd bij de decreten van 21 december 2012 en 14 maart 2014, worden de volgende wijzigingen aangebracht:
1° aan het eerste lid worden een punt 21° en 22° toegevoegd, die luiden als volgt:
"21° 1,5 euro per afwijking van 1 kWh op vlak van het S-peil, bepaald conform punt 2.12 van de bijlage bij dit decreet;
22° 150 euro per niet-gerapporteerde ruimte waarvoor ventilatie-eisen gelden.";
2° het tweede lid wordt vervangen door wat volgt:
"Een in de EPB-aangifte vergeten schildeel kan geen aanleiding geven tot verdere beboeting krachtens het eerste lid, 1°, 2°, 3°, 5° en 21°. ";
3° het derde lid wordt vervangen door wat volgt:
"Een in de EPB-aangifte foutief opgegeven waarde met betrekking tot de thermische isolatie van de constructie-elementen kan geen aanleiding geven tot verdere beboeting krachtens het eerste lid, 1°, op grond van afwijkingen op het vlak van het K-peil, of krachtens het eerste lid, 2°, 3°, 5° en 21°. ";
4° tussen het achtste en het negende lid wordt een nieuw lid ingevoegd, dat luidt als volgt:
"Een in de EPB-aangifte foutief opgegeven waarde met betrekking tot het S-peil kan geen aanleiding geven tot verdere beboeting krachtens het eerste lid, 2° en 3°. ";
5° het bestaande negende lid, dat het tiende lid wordt, wordt vervangen door wat volgt:
"De maximale boete bedraagt 10 euro per m® beschermd volume dat nieuw gebouwd wordt, gerenoveerd wordt of een functiewijziging ondergaat en bedraagt niet meer dan 20.000 euro.";
6° in paragraaf 5, tweede lid, worden de woorden "tweede lid" vervangen door de zinsnede "eerste lid, in fine".
```

### be-2017011332-gazette-article p-c64e68d63d09ae5218e6e08a (context by lk-0e515778-4d8e-4d09-be61-86c983a6734f)

```text
Art. 24. In artikel 13.4.7/1, § 1, tweede lid, van hetzelfde decreet wordt de zin "Vooraleer de schorsing van een verslaggever wordt opgeheven, dient hij te slagen voor een door of namens het Vlaams Energieagentschap georganiseerd examen." vervangen door de zin "De Vlaamse Regering kan de gevallen bepalen waarbij vooraleer de schorsing van een verslaggever wordt opgeheven, hij dient te slagen voor een door of namens het Vlaams Energieagentschap georganiseerd examen.".
```

### flemish-energy-decree-2009 p-5eecf350562805ad30a86e1b (context by lk-0f0dee11-e17e-46dd-a63b-b6578eb35cd0)

```text
De Vlaamse Regering kan, na advies van de Vlaamse Nutsregulator, de leveranciers, de transmissienetbeheerder, de beheerder van het vervoersnet en netbeheerders openbaredienst-verplichtingen opleggen inzake programma's ter bevordering van het rationeel energiegebruik en hernieuwbare energiebronnen, minimumnormen inzake rationeel energiegebruik bij hun afnemers en investeringen in kwalitatieve warmtekrachtinstallaties, installaties voor de productie van groene stroom, groenestroomcertificaten of warmtekrachtcertificaten.
In afwijking van artikel 4.1.10, eerste lid, kan de netbeheerder of zijn werkmaatschappij echter in het kader van de uitvoering van de hun op grond van dit artikel opgelegde openbaredienstverplichtingen en onder de door de Vlaamse Regering vastgestelde voorwaarden, gegevens verstrekken aan personen die daarvoor door de Vlaamse Regering zijn aangewezen. De voormelde gegevens omvatten minstens:
1° de identificatie- en contactgegevens van afnemers;
2° de EAN-code;
3° de categorie van afnemer.
```

### flemish-energy-decree-2009 p-a9a31b0952c59888273f8658 (cited by lk-0f0dee11-e17e-46dd-a63b-b6578eb35cd0)

```text
Worden gestraft met een geldboete van een tot vijfhonderd euro en/of een gevangenisstraf van één maand tot één jaar :
1° zij die krachtens dit decreet verrichte verificaties of onderzoeken van de Vlaamse Nutsregulator of van de Vlaamse Regering hinderen, weigeren de informatie te verstrekken die zij gehouden zijn mede te delen krachtens dit decreet, of bewust verkeerde of onvolledige informatie verstrekken;
2° zij die elektriciteit of aardgas leveren aan afnemers die aangesloten zijn op een distributienet of plaatselijk vervoernet van elektriciteit, zonder over een leveringsvergunning te beschikken;
3° ...
```

### flemish-energy-decree-2009 p-872740d7eda3b54a70223c28 (context by lk-0f0dee11-e17e-46dd-a63b-b6578eb35cd0)

```text
De Vlaamse Nutsregulator legt de netbeheerder of de warmte- of koudenetbeheerder voor een overtreding van de openbaredienstverplichtingen, opgelegd op basis van artikel 4.1.22, 2° tot en met 4°, en artikel 4/1.1.6, een administratieve geldboete op die niet minder bedraagt dan 1000 euro en niet meer dan 1% van de omzet die de betrokken overtreder heeft gerealiseerd op de Vlaamse energiemarkt tijdens het afgelopen jaar.
```

### criminal-code-book-1-introduction-act-2024-02-29 p-99df833b74d2e002d6d4276e (context by lk-0f0dee11-e17e-46dd-a63b-b6578eb35cd0)

```text
Art. 76. Gevolgen van de veroordelingen uitgesproken in een andere lidstaat van de Europese Unie
De veroordelingen uitgesproken door de strafgerechten van een andere lidstaat van de Europese Unie worden in aanmerking genomen onder dezelfde voorwaarden als de veroordelingen uitgesproken door de Belgische strafgerechten en hebben dezelfde rechtsgevolgen als deze veroordelingen. Indien de wet bepaalde vereisten stelt aan de door deze veroordeling opgelegde straf, wordt elke gelijkwaardige straf in aanmerking genomen.
```

### criminal-code-book-1-introduction-act-2024-02-29 p-9a6e1377e8647755f16c613a (cited by lk-0f0dee11-e17e-46dd-a63b-b6578eb35cd0)

```text
Art. 77. Toepassing van de bepalingen van dit boek op boek II en de bijzondere wetten
Bij gebreke van andersluidende bepalingen in boek II en in de bijzondere wetten en verordeningen, worden de bepalingen van dit boek toegepast op de misdrijven die bij boek II alsook bij die bijzondere wetten en verordeningen strafbaar zijn gesteld.
```

### criminal-code-book-1-introduction-act-2024-02-29 p-2c025f9cf55afa75c207eb8e (cited by lk-0f0dee11-e17e-46dd-a63b-b6578eb35cd0)

```text
Art. 78. Omzetting en bepaling van de strafmaat in bijzondere wetten die geen strafniveau bepalen
§ 1. Indien de hoofdstraf in de bijzondere strafwet of in de uitvoering van de bijzondere strafwetten niet is omschreven als een straf van niveau 1 tot 8, moet de in de wet bepaalde straf als volgt worden gelezen:
1° indien het maximum van de hoofdstraf bestaat uit levenslange opsluiting of levenslange hechtenis, moet dit worden gelezen als een straf van niveau 8;
2° indien het maximum van de hoofdstraf bestaat uit meer dan twintig jaar opsluiting of hechtenis tot ten hoogste dertig jaar opsluiting of hechtenis, moet dit worden gelezen als een straf van niveau 7;
3° indien het maximum van de hoofdstraf bestaat uit meer dan vijftien jaar opsluiting of hechtenis tot ten hoogste twintig jaar opsluiting of hechtenis, moet dit worden gelezen als een straf van niveau 5;
4° indien het maximum van de hoofdstraf bestaat uit meer dan tien jaar opsluiting of hechtenis tot ten hoogste vijftien jaar opsluiting of hechtenis, moet dit worden gelezen als een straf van niveau 4;
5° indien het maximum van de hoofdstraf bestaat uit vijf jaar opsluiting of hechtenis tot ten hoogste tien jaar opsluiting of hechtenis, moet dit worden gelezen als een straf van niveau 3;
6° indien het maximum van de hoofdstraf bestaat uit meer dan drie jaar gevangenisstraf tot ten hoogste vijf jaar gevangenisstraf, moet dit worden gelezen als een straf van niveau 3;
7° indien het maximum van de hoofdstraf bestaat uit een jaar gevangenisstraf tot ten hoogste drie jaar gevangenisstraf, moet dit worden gelezen als een straf van niveau 2;
8° indien het maximum van de hoofdstraf bestaat uit acht dagen gevangenisstraf tot ten hoogste twaalf maanden gevangenisstraf, moet dit worden gelezen als een straf van niveau 1;
9° indien het maximum van de hoofdstraf bestaat uit een geldboete van meer dan 25 euro, moet dit worden gelezen als een straf van niveau 1.
In afwijking van artikel 36, achtste lid, 1°, en artikel 38, negende lid, 1°, bestaat het minimale en maximale bedrag van de geldboete uit het bedrag dat in de bijzondere strafwet respectievelijk is bepaald, vermenigvuldigd met 8, behoudens indien de feiten dateren van voor de inwerkingtreding van dit Wetboek. In dat laatste geval wordt het bedrag van de geldboete verhoogd overeenkomstig de op het moment van de feiten van toepassing zijnde opdeciemen zoals bepaald in artikel 1 van de wet van 5 maart 1952 betreffende de opdécimes op de strafrechtelijke geldboeten.
Indien het maximum van de hoofdstraf bestaat uit een gevangenisstraf van ten hoogste zeven dagen of een geldboete van ten hoogste 25 euro, moet de strafbaarstelling als opgeheven worden beschouwd.
§ 2. Indien naast de hoofdstraffen bedoeld in paragraaf 1, eerste lid, 1° tot 8°, de bijzondere wet voorziet in een geldboete als bijkomende straf, bestaat het minimale en maximale bedrag van de geldboete, in afwijking van artikel 52, § 1, uit het bedrag dat in de bijzondere wet respectievelijk is bepaald, vermenigvuldigd met 8, behoudens indien de feiten dateren van voor de inwerkingtreding van dit Wetboek. In dat laatste geval wordt het bedrag van de geldboete dat in de bijzondere wet respectievelijk is bepaald, verhoogd overeenkomstig de op het moment van de feiten van toepassing zijnde opdeciemen zoals bepaald in artikel 1 van de wet van 5 maart 1952 betreffende de opdécimes op de strafrechtelijke geldboeten.
§ 3. De poging tot het plegen van het misdrijf bestraft met een straf bedoeld in paragraaf 1, eerste lid, 6° tot 9°, is niet strafbaar.
§ 4. Behoudens indien de bijzondere strafwet een bepaling bevat die hoofdstuk VII van boek 1 van het Strafwetboek van 8 juni 1867 van toepassing verklaart, is artikel 19 niet van toepassing op de misdrijven bestraft met een straf omschreven in paragraaf 1, eerste lid, 1° tot 8°.
§ 5. Behoudens indien de bijzondere strafwet een bepaling bevat die artikel 85 van het Strafwetboek van 8 juni 1867 van toepassing verklaart, kunnen geen verzachtende omstandigheden worden aangenomen voor de misdrijven bestraft met een straf bedoeld in paragraaf 1, eerste lid, 6° tot 9°.
§ 6. Bij de keuze van de straf en de strafmaat binnen het na de toepassing van deze bepaling verkregen strafniveau legt de rechter geen zwaardere straf op dan diegene die in de bijzondere strafwet is bepaald.
§ 7. Indien de bijzondere strafwet verwijst naar "misdaden", zonder dat hierbij enige verwijzing wordt gemaakt naar een concrete strafmaat, moet dit worden gelezen als "misdrijven waarop een straf van niveau 4, 5, 6, 7 of 8 is gesteld".
Indien de bijzondere strafwet verwijst naar "wanbedrijven", zonder dat hierbij enige verwijzing wordt gemaakt naar een concrete strafmaat, moet dit worden gelezen als "misdrijven waarop een straf van niveau 1, 2 of 3 is gesteld".
```

### criminal-code-book-1-introduction-act-2024-02-29 p-106075a4d6f6db30207f0222 (context by lk-0f0dee11-e17e-46dd-a63b-b6578eb35cd0)

```text
§ 8. Behoudens indien de wet anders bepaalt, moet in de wettelijke bepalingen die voor hun toepassing verwijzen naar een strafdrempel van een gevangenisstraf van minimum een jaar, deze verwijzing worden gelezen als een verwijzing naar een gevangenisstraf van niveau 2, bepaald door artikel 36."
HOOFDSTUK 3. - Wijzigingsbepalingen
Afdeling 1.
<Opgeheven bij W 2026-03-16/08, art. 125, 003; Inwerkingtreding : 31-08-2026>
```

### criminal-code-book-1-introduction-act-2024-02-29 p-fb028193f1b787890a08092b (context by lk-0f0dee11-e17e-46dd-a63b-b6578eb35cd0)

```text
Art. 37/1. [1 De verjaring van de bijzondere verbeurdverklaringen, die in kracht van gewijsde zijn getreden voor de inwerkingtreding van deze wet en niet zijn verjaard voor die datum, blijft onderworpen aan de bepalingen van het Strafwetboek van 6 juni 1867, die van kracht waren voor de inwerkingtreding van deze wet.]1
----------
(1)<Ingevoegd bij W 2026-03-30/02, art. 106, 005; Inwerkingtreding : 01-09-2026>
```

### criminal-code-book-1-introduction-act-2024-02-29 p-f0803676ea34e8a468ce19c1 (cited by lk-0f0dee11-e17e-46dd-a63b-b6578eb35cd0)

```text
Art. 38.Deze wet treedt in werking [1 op 1 september 2026]1, met uitzondering van de artikelen 42 en 46 van het Strafwetboek [2 ...]2 die in werking treden op 1 januari 2035 [3 en met uitzondering van artikelen 47, zesde lid, 48, vierde lid, 49, zesde lid, en 57, derde lid, van het Strafwetboek, die in werking treden op een door de Koning te bepalen datum en uiterlijk op 30 juni 2029]3.
De Koning kan voor de artikelen 42 en 46 van het Strafwetboek en artikel 25 van deze wet een datum van inwerkingtreding bepalen voorafgaand aan de datum vermeld in het eerste lid.
----------
(1)<W 2026-03-30/01, art. 252, 002; Inwerkingtreding : 03-04-2026>
(2)<W 2026-03-16/08, art. 25, 003; Inwerkingtreding : 01-09-2026>
(3)<W 2026-03-30/02, art. 107, 005; Inwerkingtreding : 01-09-2026>
```

### criminal-code-book-1-introduction-act-2024-02-29 p-c6839a807225a75185772b38 (context by lk-0f0dee11-e17e-46dd-a63b-b6578eb35cd0)

```text
Parlementaire werkzaamheden
Kamer van volksvertegenwoordigers (www.dekamer.be) Stukken : 55-3374 (2023-2024) Integraal verslag: 22 februari 2024.
```

### flemish-energy-decree-2009 p-66a0edf05becc1915f8f41a8 (context by lk-10885ed8-e295-4d8f-9338-c00a6656ca4d)

```text
§ 3. De garanties van oorsprong die de Vlaamse Nutsregulator toegekend heeft, worden geregistreerd in een centrale databank. De Vlaamse Regering bepaalt de specificaties die per garantie van oorsprong in de centrale databank worden opgenomen.
Voor de uitvoering van zijn taken heeft het VEKA lees- en schrijfrecht in die centrale databank.
Voor de uitvoering van de taken die hen door of krachtens dit artikel zijn opgedragen hebben de volgende instanties lees- en schrijfrecht in de centrale databank:
1° wat betreft elektriciteit: de elektriciteitsdistributienetbeheerders, de beheerder van het plaatselijk vervoersnet van elektriciteit en de transmissienetbeheerder;
2° wat betreft gas: de aardgasdistributienetbeheerder en de beheerder van het vervoersnet;
3° wat betreft warmte of koude: de warmte- en koudenetbeheerders.
Jaarlijks wordt door de Vlaamse Nutsregulator uiterlijk op 31 januari het aantal garanties van oorsprong dat gedurende het vorige kalenderjaar aan rechtspersonen is toegekend actief openbaar gemaakt. De voormelde openbaarmaking bevat al de volgende elementen per rechtspersoon:
1° het ondernemingsnummer, vermeld in artikel III.17 van het Wetboek van economisch recht, van de ontvanger van de garanties van oorsprong en ook de naam, het postnummer, de gemeente en het land die aan dat ondernemingsnummer of vergelijkbaar identificatienummer gekoppeld zijn;
2° het adres van de productie-installatie waar de garanties van oorsprong terechtkomen, op basis van het postnummer van het vestigingsnummer of de andere lokalisatieparameter in het dossierbehandelingssysteem;
3° per productie-installatie, vermeld in paragraaf 1, en per ondernemingsnummer: het vermogen en de datum van indienstname, de technologie, het aantal garanties van oorsprong dat per jaar gedurende de vorige tien jaar is toegekend.
De databank dient voor het verwerken en opvolgen van de aanvraag, de behandeling, de toekenning, de verhandeling, de import, de export, de vernietiging en de inlevering van garanties van oorsprong, alsook voor de handhaving van de certificatenverplichtingen, de verkoop van elektriciteit als groene stroom, en voor controle en transparantie van de markt, en de rapportering en controle van andere verplichtingen die door of krachtens titel V en VII van dit decreet worden ingesteld.
De Vlaamse Nutsregulator is de verwerkingsverantwoordelijke, vermeld in artikel 4, 7), van de algemene verordening gegevensbescherming.
De persoonsgegevens die in het kader van het toekennen van garanties van oorsprong worden verwerkt, worden bewaard tot één jaar na het verstrijken van de periode waarin de garanties van oorsprong geldig zijn.
```

### flemish-energy-decree-2009 p-3684105e16f48011aa3ed40a (cited by lk-10885ed8-e295-4d8f-9338-c00a6656ca4d)

```text
§1. De Vlaamse Regering kan de natuurlijke persoon of rechtspersoon die de eigenaar, erfpachter of opstalhouder van een gebouw is, verplichten om op een deel of het geheel van de dakoppervlakte fotovoltaïsche zonnepanelen te installeren. De Vlaamse Regering kan met betrekking tot die verplichting de nadere modaliteiten vastleggen met betrekking tot het te installeren vermogen, de technische vereisten en de randvoorwaarden met betrekking tot de termijn waarbinnen de plaatsing ervan gebeurt.
De verplichting, vermeld in het eerste lid, is dan van toepassing op de eigenaar, erfpachter of opstalhouder van gebouwen met op jaarbasis een afgenomen brutohoeveelheid elektriciteit van meer dan 1 GWh.
In afwijking van het tweede lid is de verplichting, vermeld in het eerste lid, van toepassing op gebouwen van publieke organisaties met op jaarbasis een afgenomen brutohoeveelheid elektriciteit met een drempelwaarde van minimaal 500 MWh. Tussen 1 januari 2023 en 31 december 2025 kan de Vlaamse Regering deze drempel waarde verlagen naar minimaal 250 MWh. Vanaf 1 januari 2026 geldt een drempel waarde van minimaal 100 MWh.
De Vlaamse Regering kan hierbij bepalen dat de verplichting, vermeld in het eerste lid, niet van toepassing is als het gemiddelde elektriciteitsverbruik van de drie voorafgaande kalenderjaren meer dan 10 procent lager is dan de verbruiken, vermeld in het tweede en derde lid. De Vlaamse Regering kan in afwijking hiervan bepalen dat de verplichting, vermeld in het eerste lid en tweede lid, van toepassing blijft als er in minstens een van de voorgaande drie kalenderjaren op het afnamepunt geen elektriciteitsverbruik is.
De Vlaamse Regering kan de voorwaarden bepalen waaronder fotovoltaïsche zonnepanelen niet in dienst genomen op de dakoppervlakte, andere vormen van hernieuwbare energie of participatie in een hernieuwbare-energieproject ook in aanmerking worden genomen voor het voldoen aan de verplichting, vermeld in het eerste lid.
De Vlaamse Regering kan uitzonderingen of een uitstel vaststellen voor de verplichting, vermeld in het eerste lid, voor gebouwen of delen van gebouwen, en kan daartoe de randvoorwaarden vastleggen. Het uitstel kan nooit meer dan vijf jaar bedragen vanaf het ingaan van het uitstel. De Vlaamse Regering kan in ieder geval uitzonderingen of een uitstel vaststellen voor de verplichting, vermeld in het eerste lid, voor gebouwen of delen van gebouwen die zullen worden gesloopt of waarvan het dak of een deel van het dak zal worden vervangen binnen een door de Vlaamse Regering te bepalen termijn. Het voormelde uitstel in geval van sloop van een gebouw of dakvervanging vervalt als de natuurlijke persoon of rechtspersoon die de eigenaar, erfpachter of opstalhouder is van een gebouw, niet binnen drie jaar na het ingaan van het uitstel een omgevingsvergunning voor stedenbouwkundige handelingen met betrekking tot sloop kan voorleggen, voor zover een omgevingsvergunning voor sloop is vereist, of niet binnen twee jaar na het ingaan van het uitstel een door een aannemer getekende offerte voor de vervanging van het dak kan voorleggen. Het voormelde uitstel in geval van sloop van een gebouw of dakvervanging vervalt ook als binnen vijf jaar na het ingaan van het uitstel dat aan de aanvrager is toegekend, het gebouw niet is gesloopt of het dak niet is vervangen.
```

### flemish-energy-decree-2009 p-119771e54b8b65bab1cd841a (context by lk-10885ed8-e295-4d8f-9338-c00a6656ca4d)

```text
§2. De Vlaamse Regering kan aan de eigenaar, erfpachter of opstalhouder van een gebouw als vermeld in paragraaf 1 een meldingsplicht opleggen met betrekking tot de dakoppervlakte, de elektriciteitsafname, de geïnstalleerde en operationele fotovoltaïsche zonnepanelen en andere vormen van hernieuwbare energie of participatie in een hernieuwbare-energieproject als vermeld in paragraaf 1, vijfde lid.
```

### flemish-energy-decree-2009 p-3913554242a269a73ef18089 (context by lk-10b86675-59f5-4427-a0f1-9564dac988df)

```text
§ 3. De verslaggever dient binnen zestig dagen na de vestiging van de administratieve geldboete bij het VEKA een EPB-aangifte in die in overeenstemming is met de controlevaststellingen.
De verslaggever brengt de aangifteplichtige daarvan onmiddellijk op de hoogte en bezorgt hem de nieuw ingediende EPB-aangifte. De kosten voor de herindiening van de EPB-aangifte vallen volledig ten laste van de verslaggever.
```

### flemish-accessibility-decree-2009 p-73efe75f1a3a58af36fa16d3 (context by lk-30fdff6f-41b5-4fed-98b4-f773555ca489, lk-f2a55ef7-5db5-4174-aabf-348a89a9daf8)

```text
Afdeling II. Bepalingen met betrekking tot looppaden naar constructies en naar de daarin gelegen vertrekken (... - ...)
```

### flemish-accessibility-decree-2009 p-43046c98a50e0bbc25850a4c (cited by lk-30fdff6f-41b5-4fed-98b4-f773555ca489, lk-d5dbf86c-0ac1-4e4e-a5a2-e3eba5189fa6)

```text
Artikel 14. ( 01/03/2010 - ... )
De breedte van een looppad dat zich niet tussen binnenmuren bevindt en dat niet valt onder de bepalingen van het besluit van de Vlaamse Regering van 29 april 1997 houdende vaststelling van een algemene bouwverordening inzake wegen voor voetgangersverkeer, bedraagt minstens 150 cm.
In afwijking van het eerste lid is een versmalling van een dergelijk looppad toegestaan in de volgende gevallen :
1° bij een versmalling die zich over hoogstens 120 cm uitstrekt : als ter hoogte van die versmalling een doorgang van minstens 90 cm gegarandeerd wordt;
2° bij een versmalling die zich over meer dan 120 cm uitstrekt : als ter hoogte van die versmalling een doorgang van minstens 120 cm gegarandeerd wordt en minstens elke tien meter, alsook aan het begin en het einde van de versmalling voor een vrije en vlakke draairuimte wordt gezorgd.
```

### flemish-accessibility-decree-2009 p-efaf3dd69575808fc19c0dff (cited by lk-30fdff6f-41b5-4fed-98b4-f773555ca489, lk-d5dbf86c-0ac1-4e4e-a5a2-e3eba5189fa6)

```text
Artikel 15. ( 01/03/2010 - ... )
De breedte van een looppad, gemeten tussen onafgewerkte binnenmuren, bedraagt minstens 175 cm, zodat na de afwerking van de wanden en met inbegrip van de ruimte voor plinten en leuningen een vrije en vlakke doorgangsbreedte van minstens 150 cm gegarandeerd wordt.
In de aanvraag kunnen afwijkingen op de ruwbouwmaten worden opgenomen als in het aanvraagdossier gemotiveerd aangetoond wordt dat na de afwerking van de wanden een vrije en vlakke doorgangsbreedte, gemeten tussen de afgewerkte wanden met inbegrip van eventuele leuningen en plinten, van minstens 150 cm gegarandeerd wordt.
In afwijking van lid 1 en 2 is een versmalling van een dergelijk looppad toegestaan in de volgende gevallen
1° bij een versmalling die zich over hoogstens 120 cm uitstrekt : als de breedte van het looppad, gemeten tussen de onafgewerkte binnenmuren, minstens 115 cm bedraagt, zodat na afwerking van de wanden en met inbegrip van de ruimte voor plinten steeds een vrije en vlakke doorgangsbreedte van minstens 90 cm gegarandeerd wordt;
2° bij een versmalling die zich over meer dan 120 cm uitstrekt : als de breedte van het looppad, gemeten tussen de onafgewerkte binnenmuren, minstens 145 cm bedraagt, zodat na afwerking van de wanden en met inbegrip van de ruimte voor plinten een vrije en vlakke doorgangsbreedte van minstens 120 cm gegarandeerd wordt. In dit laatste geval moet minstens elke tien meter, alsook aan het begin en het einde van de versmalling, voor een vrije en vlakke draairuimte worden gezorgd.
```

### flemish-accessibility-amendment-decree-2011-02-18 p-de98cd00bb1baa7092e650e5 (cited by lk-30fdff6f-41b5-4fed-98b4-f773555ca489, lk-832b5d93-7ef9-4f09-a400-df63109ac5af, lk-d5dbf86c-0ac1-4e4e-a5a2-e3eba5189fa6, lk-f2b5e5d4-b0a1-4378-ba16-d18a0c2dd4cd)

```text
16° sanitair blok : geheel van sanitaire voorzieningen dat bestaat uit een of meer toiletten of uit een of meer douches;
17° strafinrichting : een constructie om gedetineerden in bewaring te stellen of in hechtenis te nemen;
18° studentengemeenschapshuis : elk gebouw of deel van een gebouw dat door een of meer personen integraal wordt gehuurd en (onder)verhuurd aan een of meer studenten;
19° studentenhuis : elk gebouw of deel van een gebouw waarin een of meer kamers te huur worden gesteld of worden verhuurd aan een of meer studenten, met inbegrip van de gemeenschappelijke ruimtes;
20° technische ruimte : ruimte voor het plaatsen van de apparatuur die noodzakelijk is voor het functioneren van een constructie, waaronder in elk geval een meterruimte, een liftmachineruimte of een stookruimte;
21° toeristische verblijfsaccommodatie : alle gebouwen waar personen, al dan niet om toeristische en eventueel professionele redenen, tijdelijk verblijven zonder dat ze in de bevolkingsregisters ingeschreven zijn;
22° totale publiek toegankelijke oppervlakte : de som van de voor het publiek toegankelijke oppervlaktes van de binnenruimtes, berekend tussen de binnenzijden van de buitenmuren, inclusief de oppervlakte die door de binnenmuren zelf wordt ingenomen, van de hele constructie na eventuele werken, inclusief bijgebouwen;
23° transferzone : de vrije ruimte die nodig is om een zijdelingse of voorwaartse verplaatsing uit te voeren tussen rolstoel enerzijds, en toiletpot, douchezitje of pashokje anderzijds;
24° tussenbordes : een ruimte, vrij van obstakels, niveauverschillen of treden, die gebruikers een rustpunt biedt en rolstoelgebruikers bij hellingen toelaat van richting te veranderen;
25° verbouwen : aanpassingswerken doorvoeren binnen het bestaande bouwvolume van een constructie waarvan de buitenmuren voor ten minste zestig procent behouden worden;
26° vrije en vlakke doorgangsbreedte : een doorgang, gang of toegang, vrij van obstakels, niveauverschillen of treden, die gebruikers toelaat zich zonder hinder in en langs constructies, delen van constructies of buiteninfrastructuren te verplaatsen;
27° vrije en vlakke draairuimte : een ruimte, vrij van obstakels, niveauverschillen of treden, die minstens, na de afwerking en vaste inrichting ervan, een diameter heeft van 150 cm, gemeten buiten het draaivlak van eventuele deuren, poorten of hekjes, en die een rolstoelgebruiker kan benutten om van richting te veranderen;
28° welzijnsinstelling : een organisatie die erkend is door de Vlaamse Gemeenschap en die activiteiten uitoefent op het gebied van het gezin, het maatschappelijk welzijn, het onthaal en de integratie van immigranten, de mindervaliden, de bejaarden, de jeugdbescherming en de sociale hulpverlening aan gedetineerden, met het oog op hun sociale re-integratie, vermeld in artikel 5, § 1, II, van de bijzondere wet van 8 augustus 1980 tot hervorming der instellingen.
```

### flemish-accessibility-amendment-decree-2011-02-18 p-9649990fafb8ffdb2657658a (cited by lk-30fdff6f-41b5-4fed-98b4-f773555ca489, lk-832b5d93-7ef9-4f09-a400-df63109ac5af, lk-d5dbf86c-0ac1-4e4e-a5a2-e3eba5189fa6, lk-f2b5e5d4-b0a1-4378-ba16-d18a0c2dd4cd)

```text
In artikel 2 van hetzelfde besluit, worden de volgende wijzigingen aangebracht :
1° aan paragraaf 1 worden de woorden « of een meldingsplicht geldt » toegevoegd;
2° in paragraaf 2, gewijzigd bij het besluit van de Vlaamse Regering van 4 december 2009, wordt punt 4 opgeheven.
```

### flemish-accessibility-amendment-decree-2011-02-18 p-025a07be207aca5119898374 (context by lk-30fdff6f-41b5-4fed-98b4-f773555ca489, lk-832b5d93-7ef9-4f09-a400-df63109ac5af, lk-d5dbf86c-0ac1-4e4e-a5a2-e3eba5189fa6)

```text
In artikel 3 van hetzelfde besluit worden de volgende wijzigingen aangebracht :
1° de woorden « een constructie » worden telkens vervangen door de woorden « een of meerdere constructies »;
2° er wordt een derde lid toegevoegd, dat luidt als volgt :
« Dit besluit is niet van toepassing op handelingen aan gebouwen, waarbij de totale publiek toegankelijke oppervlakte kleiner is dan 150 m2. Met uitzondering van handelingen aan gebouwen, als vermeld in artikel 4 en 5, zijn de bepalingen van artikel 10, § 1, artikel 12 tot en met 14, artikelen 16, 18, 19, artikel 22 tot en met 25 en artikel 33 wel van toepassing op de toegang tot die gebouwen. Die verplichting geldt niet bij verbouwingswerken als de normen alleen gehaald kunnen worden door werkzaamheden die constructief niet in verhouding staan tot de gevraagde verbouwing.
```

### flemish-accessibility-amendment-decree-2011-02-18 p-91aeb26acb5764c0bdb2c0e6 (context by lk-30fdff6f-41b5-4fed-98b4-f773555ca489, lk-6b324862-cd12-4c0c-9602-f9673b35d61d, lk-832b5d93-7ef9-4f09-a400-df63109ac5af, lk-93ab5bb0-c43f-4cd2-98a5-909c488afcda, lk-cfa6e094-5bfe-4dd4-a89d-3f39c243dee8, lk-d5dbf86c-0ac1-4e4e-a5a2-e3eba5189fa6, lk-e2677e02-7bf0-48e3-92d2-237e10295b5e, lk-f2a55ef7-5db5-4174-aabf-348a89a9daf8, lk-f2b5e5d4-b0a1-4378-ba16-d18a0c2dd4cd)

```text
In hoofdstuk IV van hetzelfde besluit wordt een artikel 37/1 ingevoegd, dat luidt als volgt :
Art. 37/1. De Vlaamse Regering evalueert twee jaar na de inwerkingtreding de werking van dit besluit. De uitgangspunten bij deze evaluatie zijn enerzijds het streven naar integrale toegankelijkheid en anderzijds het streven naar een effectieve en efficiënte regelgeving.
```

### flemish-accessibility-amendment-decree-2011-02-18 p-61f19299a479d57c05e657b9 (cited by lk-30fdff6f-41b5-4fed-98b4-f773555ca489, lk-6b324862-cd12-4c0c-9602-f9673b35d61d, lk-832b5d93-7ef9-4f09-a400-df63109ac5af, lk-93ab5bb0-c43f-4cd2-98a5-909c488afcda, lk-cfa6e094-5bfe-4dd4-a89d-3f39c243dee8, lk-d5dbf86c-0ac1-4e4e-a5a2-e3eba5189fa6, lk-e2677e02-7bf0-48e3-92d2-237e10295b5e, lk-f2a55ef7-5db5-4174-aabf-348a89a9daf8, lk-f2b5e5d4-b0a1-4378-ba16-d18a0c2dd4cd)

```text
Dit besluit treedt in werking de tiende dag volgend op de bekendmaking ervan in het Belgisch Staatsblad, met uitzondering van artikel 3, 2° dat in werking treedt zes maand na de bekendmaking van dit besluit in het Belgisch Staatsblad.
```

### flemish-accessibility-amendment-decree-2011-02-18 p-31127e0a193f59980d01f5bc (context by lk-30fdff6f-41b5-4fed-98b4-f773555ca489, lk-6b324862-cd12-4c0c-9602-f9673b35d61d, lk-832b5d93-7ef9-4f09-a400-df63109ac5af, lk-93ab5bb0-c43f-4cd2-98a5-909c488afcda, lk-cfa6e094-5bfe-4dd4-a89d-3f39c243dee8, lk-d5dbf86c-0ac1-4e4e-a5a2-e3eba5189fa6, lk-e2677e02-7bf0-48e3-92d2-237e10295b5e, lk-f2a55ef7-5db5-4174-aabf-348a89a9daf8, lk-f2b5e5d4-b0a1-4378-ba16-d18a0c2dd4cd)

```text
De Vlaamse minister, bevoegd voor de ruimtelijke ordening, en de Vlaamse minister, bevoegd voor het gelijkekansenbeleid zijn, ieder wat hem of haar betreft, belast met de uitvoering van dit besluit.
```

### flemish-accessibility-decree-2009 p-138719c2af8462ff183336c1 (context by lk-30fdff6f-41b5-4fed-98b4-f773555ca489, lk-832b5d93-7ef9-4f09-a400-df63109ac5af, lk-d5dbf86c-0ac1-4e4e-a5a2-e3eba5189fa6)

```text
Artikel 37/1. ( 31/03/2011 - ... )
Relaties naar artikelen
Type Datum Opschrift Art.
Ingevoegd bij 18/02/2011 Besluit van de Vlaamse Regering tot wijziging van diverse bepalingen van het besluit van de Vlaamse Regering van 5 juni 2009 tot vaststelling van een gewestelijke stedenbouwkundige verordening betreffende toegankelijkheid 32.
Inhoud
De Vlaamse Regering evalueert twee jaar na de inwerkingtreding de werking van dit besluit. De uitgangspunten bij deze evaluatie zijn enerzijds het streven naar integrale toegankelijkheid en anderzijds het streven naar een effectieve en efficiënte regelgeving.
```

### flemish-accessibility-decree-2009 p-80f9a4d1c9a860251b31466c (cited by lk-30fdff6f-41b5-4fed-98b4-f773555ca489, lk-832b5d93-7ef9-4f09-a400-df63109ac5af, lk-d5dbf86c-0ac1-4e4e-a5a2-e3eba5189fa6)

```text
Artikel 38. ( 01/03/2010 - ... )
Dit besluit treedt in werking op 1 maart 2010. Van de toepassing van dit besluit zijn de aanvragen tot stedenbouwkundige vergunning vrijgesteld die worden ingediend voor 1 maart 2010.
```

### flemish-accessibility-decree-2009 p-431c2981957dfc02b77c7e86 (context by lk-30fdff6f-41b5-4fed-98b4-f773555ca489, lk-832b5d93-7ef9-4f09-a400-df63109ac5af, lk-d5dbf86c-0ac1-4e4e-a5a2-e3eba5189fa6)

```text
Artikel 39. ( 01/03/2010 - ... )
De Vlaamse minister bevoegd voor gelijke kansen bepaalt de voorwaarden en procedure van de erkenning van de instanties die adviezen kunnen uitbrengen conform artikel 34. Artikel 34 en artikel 36 treden in werking op de eerste dag van de derde maand nadat de instanties in kwestie erkend werden.
```

### flemish-accessibility-decree-2009 p-7ced3cdbb51348764a7e4a83 (context by lk-6b324862-cd12-4c0c-9602-f9673b35d61d)

```text
Artikel 29/1. ( 31/03/2011 - ... )
Relaties naar artikelen
Type Datum Opschrift Art.
Ingevoegd bij 18/02/2011 Besluit van de Vlaamse Regering tot wijziging van diverse bepalingen van het besluit van de Vlaamse Regering van 5 juni 2009 tot vaststelling van een gewestelijke stedenbouwkundige verordening betreffende toegankelijkheid 24.
Inhoud
Bij handelingen aan publiek toegankelijke kleedruimtes of pashokjes moet minstens vier procent van het totale aantal kleedruimtes of pashokjes na de handelingen aan de bepalingen van artikel 12 en van artikelen 22 tot en met 26 voldoen. Ongeacht het totale aantal kleedruimtes of pashokjes na de handelingen moet minstens één kleedruimte of pashokje aan de bepalingen van artikel 12 en van artikelen 22 tot en met 26 voldoen.
Bij aparte kleedruimtes of pashokjes die alleen voor vrouwen of alleen voor mannen bestemd zijn, moet telkens minstens één kleedruimte of pashokje in elke ruimte voldoen aan de bepalingen van artikel 12 en artikelen 22 tot en met 26, tenzij de aangepaste kleedruimte of het aangepaste pashokje, bestemd voor zowel vrouwen als mannen, zich in een zone bevindt die niet gereserveerd is voor mannen dan wel vrouwen.
Als het totale aantal nieuw te bouwen, te herbouwen, te verbouwen of uit te breiden kleedruimtes of pashokjes minder bedraagt dan vier procent van het totale aantal kleedruimtes of pashokjes, beperkt de verplichting van paragraaf 1 zich tot de nieuw te bouwen, te herbouwen, te verbouwen of uit te breiden kleedruimtes of pashokjes.
```

### flemish-accessibility-decree-2009 p-eb054a572a94415f41e95eab (cited by lk-6b324862-cd12-4c0c-9602-f9673b35d61d)

```text
Artikel 29/2. ( 31/03/2011 - ... )
Relaties naar artikelen
Type Datum Opschrift Art.
Ingevoegd bij 18/02/2011 Besluit van de Vlaamse Regering tot wijziging van diverse bepalingen van het besluit van de Vlaamse Regering van 5 juni 2009 tot vaststelling van een gewestelijke stedenbouwkundige verordening betreffende toegankelijkheid 24.
Inhoud
Bij handelingen aan publiek toegankelijke toiletten moet in elk sanitair blok minstens één toilet voldoen aan de bepalingen van artikel 12, 30, eerste lid en artikel 31, inzonderheid 1° en 2°.
Bij handelingen aan publiek toegankelijke doucheruimtes, moet in elk sanitair blok minstens één douche voldoen aan de bepalingen van artikelen 12, 30, tweede en derde lid, artikel 31, inzonderheid 1° en 3°, en artikel 31/1.
Bij aparte toiletten of doucheruimtes die alleen voor vrouwen of alleen voor mannen bestemd zijn, moet telkens minstens één toilet of doucheruimte in elke zone voldoen aan de bepalingen van artikel 12 en artikelen 30 tot en met 31/1, tenzij het aangepaste toilet of de aangepaste doucheruimte, bestemd voor zowel vrouwen als mannen, zich in een zone bevindt die niet gereserveerd is voor mannen dan wel vrouwen.
```

### flemish-accessibility-decree-2009 p-993e580853760d429472f999 (context by lk-6b324862-cd12-4c0c-9602-f9673b35d61d)

```text
Artikel 30. ( 01/03/2010 - ... )
De ruwbouwmaten van een aangepast toilet moeten minstens 1,70 meter op 2,25 meter zijn, zodat na de afwerking van de wanden en met inbegrip van de ruimte voor plinten een ruimte van minstens 1,65 meter op 2,20 meter gegarandeerd wordt. Bij die minimale maten moet de deur in de korte zijde aangebracht worden.
De ruwbouwmaten van een aangepaste doucheruimte, al dan niet met wastafel, moeten minstens 2,20 meter op 2,40 meter zijn, zodat na de afwerking van de wanden en met inbegrip van de ruimte voor plinten een ruimte van minstens 2,15 meter op 2,35 meter gegarandeerd wordt. Bij die minimale maten moet de deur in de korte zijde aangebracht worden.
De ruwbouwmaten van een aangepaste sanitaire voorziening met douche en toilet, al dan niet met wastafel, moeten minstens 2,40 meter op 2,45 meter zijn, zodat na de afwerking van de wanden en met inbegrip van de ruimte voor plinten een ruimte van minstens 2,35 meter op 2,40 meter gegarandeerd wordt. Bij die minimale maten moet de deur in de korte zijde aangebracht worden.
```

### flemish-accessibility-amendment-decree-2011-02-18 p-1f4c06dbd6b839fff5adcc24 (context by lk-6b324862-cd12-4c0c-9602-f9673b35d61d)

```text
Artikel 29 van hetzelfde besluit wordt vervangen door wat volgt :
« Art. 29. Bij handelingen aan binnen- of buitenruimtes met vaste inrichtingselementen die dienst doen als zitplaatsen voor toeschouwers of toehoorders, moeten minstens twee vrije ruimtes gereserveerd worden voor personen met een handicap in elke ruimte met minder dan vijftig zitplaatsen waar een voorstelling wordt aangeboden. Elk van die vrije ruimtes moet minstens 90 cm breed en minstens 140 cm diep zijn en moet zich bevinden op een vloer zonder niveauverschillen of hellingen. Op het toegangspad naar die vrije ruimtes en eraan grenzend moet in een vrije en vlakke draairuimte voorzien worden.
Vanaf vijftig zitplaatsen en voor elke extra groep van vijftig zitplaatsen moet bijkomend voor minstens één extra vrije ruimte als vermeld in het eerste lid, gezorgd worden.
Als het totale aantal nieuw te bouwen, te herbouwen, te verbouwen of uit te breiden zitplaatsen minder bedraagt dan de te reserveren vrije ruimtes voor personen met een handicap als vermeld in het eerste en tweede lid, beperkt die verplichting zich tot de nieuw te bouwen, te herbouwen, te verbouwen of uit te breiden zitplaatsen. »
```

### flemish-accessibility-amendment-decree-2011-02-18 p-99e80ad55e8e5882f8b41f70 (cited by lk-6b324862-cd12-4c0c-9602-f9673b35d61d)

```text
In hoofdstuk III, afdeling VII van hetzelfde besluit worden een artikelen 29/1 en 29/2 ingevoegd, die luiden als volgt :
« Art. 29/1. Bij handelingen aan publiek toegankelijke kleedruimtes of pashokjes moet minstens vier procent van het totale aantal kleedruimtes of pashokjes na de handelingen aan de bepalingen van artikel 12 en van artikelen 22 tot en met 26 voldoen. Ongeacht het totale aantal kleedruimtes of pashokjes na de handelingen moet minstens één kleedruimte of pashokje aan de bepalingen van artikel 12 en van artikelen 22 tot en met 26 voldoen.
Bij aparte kleedruimtes of pashokjes die alleen voor vrouwen of alleen voor mannen bestemd zijn, moet telkens minstens één kleedruimte of pashokje in elke ruimte voldoen aan de bepalingen van artikel 12 en artikelen 22 tot en met 26, tenzij de aangepaste kleedruimte of het aangepaste pashokje, bestemd voor zowel vrouwen als mannen, zich in een zone bevindt die niet gereserveerd is voor mannen dan wel vrouwen.
Als het totale aantal nieuw te bouwen, te herbouwen, te verbouwen of uit te breiden kleedruimtes of pashokjes minder bedraagt dan vier procent van het totale aantal kleedruimtes of pashokjes, beperkt de verplichting van paragraaf 1 zich tot de nieuw te bouwen, te herbouwen, te verbouwen of uit te breiden kleedruimtes of pashokjes.
Art. 29/2. Bij handelingen aan publiek toegankelijke toiletten moet in elk sanitair blok minstens één toilet voldoen aan de bepalingen van artikel 12, 30, eerste lid en artikel 31, inzonderheid 1° en 2°.
Bij handelingen aan publiek toegankelijke doucheruimtes, moet in elk sanitair blok minstens één douche voldoen aan de bepalingen van artikelen 12, 30, tweede en derde lid, artikel 31, inzonderheid 1° en 3°, en artikel 31/1.
Bij aparte toiletten of doucheruimtes die alleen voor vrouwen of alleen voor mannen bestemd zijn, moet telkens minstens één toilet of doucheruimte in elke zone voldoen aan de bepalingen van artikel 12 en artikelen 30 tot en met 31/1, tenzij het aangepaste toilet of de aangepaste doucheruimte, bestemd voor zowel vrouwen als mannen, zich in een zone bevindt die niet gereserveerd is voor mannen dan wel vrouwen.
```

### flemish-accessibility-amendment-decree-2011-02-18 p-9508f0af3289a1784984b243 (context by lk-6b324862-cd12-4c0c-9602-f9673b35d61d)

```text
In artikel 31, 3°, van hetzelfde besluit wordt g) vervangen door wat volgt :
« g) moet de douchekraan aangebracht worden op een afstand tussen 45 cm en 55 cm van de wand waartegen het douchezitje geplaatst is ».
```

### flemish-accessibility-decree-2009 p-97773d873b07a3ac9032c856 (cited by lk-832b5d93-7ef9-4f09-a400-df63109ac5af, lk-93ab5bb0-c43f-4cd2-98a5-909c488afcda)

```text
Artikel 25. ( 31/03/2011 - ... )
Relaties naar artikelen
Type Datum Opschrift Art.
Gewijzigd bij 18/02/2011 Besluit van de Vlaamse Regering tot wijziging van diverse bepalingen van het besluit van de Vlaamse Regering van 5 juni 2009 tot vaststelling van een gewestelijke stedenbouwkundige verordening betreffende toegankelijkheid 20.
Inhoud
Bij een manueel te bedienen deur, met uitsluiting van toegangen tot of deuren naar gesloten trappenhallen, moet naast de krukzijde voor een vrije en vlakke wand- en vloerbreedte worden gezorgd, met een ruwbouwmaat van minstens 45 cm, zodat na de afwerking een vrije en vlakke wand- en vloerbreedte van minstens 50 cm gegarandeerd wordt.
```

### flemish-accessibility-decree-2009 p-12237fb7ea97c76d13f6a4f9 (cited by lk-832b5d93-7ef9-4f09-a400-df63109ac5af, lk-93ab5bb0-c43f-4cd2-98a5-909c488afcda)

```text
Artikel 26. ( 01/03/2010 - ... )
Deuren die toegang verlenen tot aangepaste sanitaire voorzieningen, kleedruimtes of pashokjes, moeten naar buiten opendraaien.
```

### flemish-accessibility-decree-2009 p-96a3e864a565cd357fe57997 (context by lk-832b5d93-7ef9-4f09-a400-df63109ac5af)

```text
Afdeling V. Bepalingen met betrekking tot parkeerplaatsen (... - ...)
```

### flemish-accessibility-decree-2009 p-86f0b0050e99b656bfede429 (context by lk-93ab5bb0-c43f-4cd2-98a5-909c488afcda)

```text
Artikel 24. ( 31/03/2011 - ... )
Relaties naar artikelen
Type Datum Opschrift Art.
Gewijzigd bij 18/02/2011 Besluit van de Vlaamse Regering tot wijziging van diverse bepalingen van het besluit van de Vlaamse Regering van 5 juni 2009 tot vaststelling van een gewestelijke stedenbouwkundige verordening betreffende toegankelijkheid 19.
Inhoud
Vóór en achter elke toegang of deur waarop dit besluit van toepassing is, met uitsluiting van toegangen tot of deuren naar gesloten trappenhallen, moet voor een vrije en vlakke draairuimte worden gezorgd, die maximaal twee procent in één richting mag hellen met het oog op de afwatering. De vrije en vlakke draairuimtes van meerdere deuren mogen elkaar overlappen.
Het draaivlak van een deur moet vlak zijn.
Bij manueel te bedienen deuren moet de buitenste rand van de vrije en vlakke draairuimte aan de trekzijde van de deur, het draaivlak van de deur raken en moet de buitenste rand van de vrije en vlakke draairuimte aan de duwzijde van de deur, het gesloten deurvlak raken.
```

### flemish-accessibility-amendment-decree-2011-02-18 p-9bdd125452110a1e7d48877e (context by lk-93ab5bb0-c43f-4cd2-98a5-909c488afcda)

```text
In artikel 24 van hetzelfde besluit wordt het eerste lid vervangen door wat volgt :
« Vóór en achter elke toegang of deur waarop dit besluit van toepassing is, met uitsluiting van toegangen tot of deuren naar gesloten trappenhallen, moet voor een vrije en vlakke draairuimte worden gezorgd, die maximaal twee procent in één richting mag hellen met het oog op de afwatering. De vrije en vlakke draairuimtes van meerdere deuren mogen elkaar overlappen.
```

### flemish-accessibility-amendment-decree-2011-02-18 p-45938b6880e000dde2527907 (cited by lk-93ab5bb0-c43f-4cd2-98a5-909c488afcda)

```text
Artikel 25 van hetzelfde besluit wordt vervangen door wat volgt :
Art. 25. Bij een manueel te bedienen deur, met uitsluiting van toegangen tot of deuren naar gesloten trappenhallen, moet naast de krukzijde voor een vrije en vlakke wand- en vloerbreedte worden gezorgd, met een ruwbouwmaat van minstens 45 cm, zodat na de afwerking een vrije en vlakke wand- en vloerbreedte van minstens 50 cm gegarandeerd wordt.
```

### flemish-accessibility-amendment-decree-2011-02-18 p-d67f15a0aea1c61bae839947 (context by lk-93ab5bb0-c43f-4cd2-98a5-909c488afcda)

```text
In artikel 27 van hetzelfde besluit worden de volgende wijzigingen aangebracht :
1° tussen het tweede en het derde lid wordt een lid ingevoegd, dat luidt als volgt :
« Als het totale aantal nieuw aan te leggen parkeerplaatsen minder bedraagt dan zes procent van het totale aantal parkeerplaatsen, beperkt de verplichting van het eerste en het tweede lid zich tot de nieuw aan te leggen parkeerplaatsen. »;
2° in het bestaande derde lid, dat het vierde lid wordt, wordt punt 2° vervangen door wat volgt :
« 2° bij dwarsparkeren en schuinparkeren bedraagt de breedte van de aangepaste parkeerplaats minstens 350 cm en bij langsparkeren bedraagt de lengte van de aangepaste parkeerplaats minstens 600 cm; »;
3° het bestaande vierde lid, dat het vijfde lid wordt, wordt vervangen door wat volgt :
« Om als voorbehouden parkeerplaats in aanmerking te komen, moet een parkeerplaats aan de bepalingen van de derde alinea voldoen en voorbehouden worden voor personen met een handicap, conform het koninklijk besluit houdende algemeen reglement op de politie van het wegverkeer en van het gebruik van de openbare weg van 1 december 1975, en aangegeven volgens de bepalingen van het voormelde koninklijk besluit en het ministerieel besluit van 11 oktober 1976 waarbij de minimumafmetingen en de bijzondere plaatsingsvoorwaarden van de verkeerstekens worden bepaald.
```

### flemish-accessibility-amendment-decree-2011-02-18 p-42a7b46ac1307b435ce22da5 (context by lk-93ab5bb0-c43f-4cd2-98a5-909c488afcda, lk-f2b5e5d4-b0a1-4378-ba16-d18a0c2dd4cd)

```text
Artikel 14
In artikel 19, § 2 en § 4 werd telkens een tussenbordes van 150 cm op 150 cm geëist. Uiteindelijk blijkt deze afmeting enkel vereist indien de helling van richting verandert. Dit wordt nu met de wijziging in deze zin aangepast. In § 2 wordt de beperking tot combinaties van hellingen met verschillend hellingspercentage opgeheven, zodat het ook van toepassing wordt op combinaties van hellingen met gelijk hellingspercentage.
Daarenboven wordt in § 3 toegevoegd dat ook de vrije en vlakke draairuimte in één richting mag hellen in functie van de afwatering. De VLACORO beschouwt deze wijziging als een verstrenging (waarschijnlijk om de boven aangehaalde reden dat niveauverschillen van minder dan 4 % niet als hellingen beschouwd worden), doch anderzijds deed de formulering 'vrije en vlakke' (= vrij van niveauverschillen volgens de definitie) draairuimte aanvankelijk vermoeden dat deze draairuimte helemaal niet kon hellen. Men zou bijgevolg evengoed kunnen stellen dat het een versoepeling betreft gezien de draairuimte voortaan wel kan hellen, voor zover dit nodig is voor de afwatering.
```

### flemish-accessibility-amendment-decree-2011-02-18 p-3bd66f4bffcc67de75d633cb (cited by lk-93ab5bb0-c43f-4cd2-98a5-909c488afcda, lk-f2b5e5d4-b0a1-4378-ba16-d18a0c2dd4cd)

```text
§ 8 van artikel 19 wordt opgeheven, omdat het niets toevoegt aan wat reeds staat in § 3 en de nieuwe § 2 (dat nu ook van toepassing is op combinaties van hellingen met gelijk hellingspercentage).
Er is hier dan ook absoluut geen sprake van een verstrenging, zoals de VLACORO stelt, gezien § 2 voortaan ook regelt wat in § 8 stond.
Artikel 15
De toevoeging « gemeten tussen de onafgewerkte binnenmuren » in artikel 20 deed verkeerdelijk de indruk ontstaan dat de verplichting van een doorgang zonder obstakels enkel zou gelden voor binnentrappen en niet voor buitentrappen. Deze indruk leefde blijkbaar ook bij de VLACORO, die deze wijziging bijgevolg als een verstrenging beschouwt. Het is evenwel louter een verduidelijking van de bedoeling, die van bij het begin achter deze bepaling zat.
De term « vrije en vlakke doorgangsbreedte » bleek daarenboven niet bruikbaar in het geval van trappen. In de definities staat immers dat het hierbij gaat over « een doorgang, gang of toegang, vrij van obstakels, niveauverschillen of treden,... », terwijl een trap per definitie 'treden' heeft. De formulering werd dan ook enigszins aangepast.
In § 3 van artikel 20 wordt daarenboven verduidelijkt dat de som van tweemaal de optrede en eenmaal de aantrede van een trede ook een veelvoud mag zijn van het opgegeven getal 'tussen 57 cm en 63 cm'. Deze mogelijkheid was overigens al opgenomen in het verslag aan de Vlaamse Regering.
Er wordt tenslotte een laatste paragraaf aan dit artikel toegevoegd, die een vrijstelling inbouwt van de verplichtingen m.b.t. trappen in geval van meergezinswoningen en kamerwoningen/ studentenhuizen/studentengemeenschapshuizen, wanneer er minstens een toegankelijke lift, conform artikel 21 aanwezig is, omdat de nodige oppervlakte voor beiden samen te zeer de beschikbare oppervlakte voor bewoning kan hypothekeren, vooral in smalle woningen en bij aanwezigheid van een lift, trappen sowieso minder frequent gebruikt worden.
Artikel 16
In artikel 21, § 2 wordt « liftdeur » vervangen door « lifttoegang » zodat ook bijplateauliften, die vaak geen deur hebben, bij de instap- en uitstapzone een vrije en vlakke draairuimte verzekerd wordt. De VLACORO ziet dit als een verstrenging. Het zou echter weinig logisch zijn een dergelijke vrije draairuimte te eisen voor klassieke liften, doch niet voor 'plateauliften', die doorgaans net geïnstalleerd worden voor personen met een beperkte mobiliteit (de groep die belang heeft bij de aanwezigheid van een vrije draairuimte) om kleine niveauverschillen te kunnen opvangen.
Artikel 17
In artikel 22, § 1 wordt verduidelijkt dat de aangegeven maat een afwerkingsmaat is. Het onderscheid tussen ruwbouwmaten enerzijds en afwerkingsmaten anderzijds is van groot belang. De ruwbouwmaten zijn noodzakelijk omdat enkel deze maten aangeduid worden op de plannen, die bij een bouwaanvraag gevoegd worden. De afwerkingsmaten zijn noodzakelijk omdat deze doorslaggevend zijn voor de effectieve graad van toegankelijkheid van een constructie. Deze wijziging kan niet beschouwd worden als een verstrenging, zoals de VLACORO onterecht stelt, maar als een verduidelijking. De visie dat het oorspronkelijk een ruwbouwmaat betrof, vond net zomin steun in de tekst van de verordening, als de visie dat het een afwerkingsmaat betrof.
Daarenboven wordt de minimumhoogte van de deur met 1 centimeter verlaagd, gezien 2,09 meter de standaardhoogte zou zijn.
Artikel 18
In het belang van consistent woordgebruik wordt in artikel 23 'personen met een beperking' vervangen door personen met een handicap'.
Artikel 19
De mogelijkheid in artikel 24 van overlappende vrije en vlakke draairuimtes werd onterecht beperkt tot gebouwen, als vermeld in artikel 5, alinea's 1 en 2. Deze onterechte beperking wordt bij deze opgeheven. Daarenboven heeft het weinig zin dezelfde eisen te stellen voor deuren of toegangen, die leiden tot trappenhallen, gezien mensen met een rolstoel hier normaal gezien geen gebruik van maken. Daarom werd voor deze deuren uitdrukkelijk in een uitzondering voorzien.
Net zoals in artikel 19, § 3 van het besluit, dient ook toegevoegd dat de vrije en vlakke draairuimte wel mag hellen in functie van de afwatering, doch dit is de enige toegestane helling. Strikt gezien worden niveauverschillen van minder dan 4 % volgens deze verordening niet beschouwd als een helling. Een dergelijk stijgingspercentage in de vrije en vlakke draairuimte kan uiteraard niet. Een rolstoelgebruiker zou immers, eens aangekomen aan de deur die moet bediend worden, terug achteruit kunnen rollen. De VLACORO beschouwt deze wijziging als een verstrenging (waarschijnlijk om de boven aangehaalde reden dat niveauverschillen van minder dan 4 % niet als hellingen beschouwd worden), doch anderzijds deed de formulering 'vrije en vlakke' (= vrij van niveauverschillen volgens de definitie) draairuimte aanvankelijk vermoeden dat deze draairuimte helemaal niet kon hellen. Men zou bijgevolg evengoed kunnen stellen dat het een versoepeling betreft gezien de draairuimte voortaan wel kan hellen, voor zover dit nodig is voor de afwatering.
Artikel 20
Ruwbouwmaat- en afwerkingsmaat werden in artikel 25 verkeerdelijk omgewisseld. De tekening in het verslag aan de Vlaamse Regering geeft wel de juiste bedoeling aan.
Daarenboven heeft het, net als in artikel 24, weinig zin dezelfde eisen te stellen voor deuren of toegangen, die leiden tot trappenhallen, gezien mensen met een rolstoel hier normaal gezien geen gebruik van maken. Daarom werd ook hier voor deze deuren uitdrukkelijk in een uitzondering voorzien.
```

### flemish-accessibility-amendment-decree-2011-02-18 p-e0c76b3c25d6654fc2586c7e (context by lk-93ab5bb0-c43f-4cd2-98a5-909c488afcda, lk-f2b5e5d4-b0a1-4378-ba16-d18a0c2dd4cd; excerpt; retrieve the complete passage with source.passages)

```text
Artikel 21
Ook in artikel 27, ontbrak, analoog aan de situatie van artikel 29/1 een uitzondering op het aantal te voorziene aangepaste en/of voorbehouden parkeerplaatsen, als het aantal parkeerplaatsen, waar aan gewerkt wordt, kleiner is dat het aantal te voorziene aangepaste en/of voorbehouden parkeerplaatsen. In dat geval beperkt de verplichting zich tot de parkeerplaatsen, waar aan gewerkt wordt. Men is m.a.w. niet verplicht te raken aan parkeerplaatsen, waar geen werken aan gepland waren om aan het verplichte aantal te geraken. In deze context merkt de VVP op dat percentages in heel de verordening rechtlijnig moeten doorgetrokken worden. Immers de verordening legt tot 100 parkeerplaatsen 6 % aan aangepaste plaatsen op en eens boven de grens van 100 is dit maar 2 % meer. Zij meent dat er geen reden is om aan te nemen dat het aantal personen met een beperking procentueel afneemt bij een hoger aantal bezoekers. Dit is ook niet zo, maar de redenering moet omgekeerd gemaakt worden. Het zijn de 2 per 100 parkeerplaatsen die het streefcijfer zijn. De 6 % voor kleinere parkings is een soort van minimale capaciteit die steeds aangeboden moet worden, zodat ook bij deze kleinere parkings meer dan 1 plaats voorhanden is, rekening houdend met de realiteit dat wanneer rolstoelers een evenement gaan bezoeken dit mogelijk in gezelschap is van andere rolstoelers.
In het derde lid (dat nu het vierde lid wordt), 2° van artikel 27, wordt de regeling voor schuinparkeren versoepeld. De vereiste lengtemaat van 600 cm is immers niet relevant, gezien de parkeerruimte bij schuinparkeren in de lengte niet fysiek beperkt wordt door de afbakening van andere achterliggende parkeerplaatsen.
In artikel 27, vierde lid (dat nu het vijfde lid wordt) staat nog een foute verwijzing : de datum van het aangehaalde MB is niet 1.10.1976, maar 11.10.1976. Dit wordt met deze wijziging rechtgezet.
Artikel 22
In het werkveld is discussie ontstaan m.b.t. de draagwijdte van het tweede lid van artikel 28. Door de formulering « aan een element als vermeld in het eerste lid moet een verlaagd gedeelte aangebracht worden » is immers niet duidelijk of elk inrichtingselement (zoals b.v. een loket) een verlaagd gedeelte moet hebben of slechts één van deze inrichtingselementen. Om deze discussie de wereld uit te helpen wordt voortaan duidelijk bepaald dat elk element een verlaagd gedeelte moet hebben.
Artikel 23
Artikel 29, eerste en tweede lid gaf door de manier van bewoording aanleiding tot verschillende interpretaties. Bedoeling was dat alle ruimtes met 1 tot 50 zitplaatsen, 2 vrije ruimtes zouden bevatten, ruimtes met 50 tot 99 zitplaatsen, 2 vrije ruimtes + 1 extra vrije ruimte zouden bevatten, ruimtes met 100 tot 149 zitplaatsen, 2 vrije ruimtes + 2 extra vrije ruimtes zouden bevatten, enz. De aangebrachte wijzigingen geven deze bedoeling beter weer.
In het eerste lid wordt daarenboven verduidelijkt dat de verplichting geldt voor elke ruimte binnen het gebouw, waarin een activiteit wordt aangeboden en dat het dus niet volstaat dat b.v. 1 zaal in een cinemacomplex voldoet of dat alle vereiste vrije ruimtes, geteld over alle zalen, zich concentreren in 1 enkele zaal. De doelgroep van de verordening moet, zoals iedereen, gebruik kunnen maken van het volledige aanbod. Dit is altijd de bedoeling geweest van deze bepaling. Omdat er evenwel indicaties waren dat deze bepaling verkeerd kon begrepen worden, wordt thans deze verduidelijking aangebracht. De VLACORO spreekt van een verstrenging,...
Tot slot wordt ook hier een uitzondering toegevoegd op het aantal te voorziene vrije ruimtes, als het aantal zitplaatsen, waar aan gewerkt wordt, kleiner is dat het aantal te voorziene « aangepaste » plaatsen. In dat geval beperkt de verplichting zich tot de zitplaatsen, waar aan gewerkt wordt. Men is m.a.w. niet verplicht te raken aan zitplaatsen, waar geen werken aan gepland waren om aan het verplichte aantal te geraken.
Artikel 24
Met dit artikel wordt het oude artikel 7 verplaatst en vernummerd tot artikel 29/1. De leden 1 en 2 van dit artikel bevatten tevens een foute verwijzing : met name artikel 11 moet artikel 12 zijn, wat bij deze wijziging wordt rechtgezet.
De regeling wordt tevens enigszins versoepeld. Bij aparte kleedruimtes of pashokjes voor mannen en vrouwen werd immers een aangepaste kleedruimte of pashokje geëist zowel bij de mannen als bij de vrouwen. De wijziging maakt het mogelijk slechts 1 aangepaste kleedruimte of pashokje te voorzien, zowel voor mannen als voor vrouwen bestemd, op voorwaarde dat deze aangepaste kleedruimte of pashokje zich dan in een neutrale zone bevindt. Dit is immers een gangbare praktijk, die toch de gewenste toegankelijkheid realiseert, maar bovendien ruimtebesparend is. Wat absoluut uit de boze is is dat een man naar een kleedruimte of pashokje moet, gelegen in een zone, die voor de rest volledig bestemd is voor vrouwen of omgekeerd.
Analoog aan artikel 4, § 3 was ook hier nood aan een uitzondering op het aantal te voorziene toegankelijke ruimtes, als het aantal ruimtes, waar aan gewerkt wordt, kleiner is dat het aantal te voorziene toegankelijke ruimtes. In dat geval beperkt de verplichting zich tot de ruimtes, waar aan gewerkt wordt. Men is m.a.w. niet verplicht te raken aan ruimtes, waar geen werken aan gepland waren om aan het verplichte aantal te geraken.
Met dit artikel wordt ook het oude artikel 8 verplaatst en vernummerd tot artikel 29/2. De leden 1 en 2 van dit artikel bevatten tevens een foute verwijzing : met name artikel 11 moet artikel 12 zijn, wat bij deze wijziging wordt rechtgezet.
Deze leden bevatten ook nog verwijzingen naar paragrafen in artikel 30, daar waar dit artikel niet meer bestaat uit paragrafen, gezien dit wettechnisch niet correct bleek. Deze foute verwijzingen wordt met deze wijziging ook rechtgezet.
Door de verwijzing naar artikel 31, 1° en 2° enerzijds en naar artikel 31, 1°, 2° en 3° anderzijds, zou men de indruk kunnen wekken dat de inleidende zin op deze 1°, 2° of 3° zelf 
[... 2274 more characters]
```

### flemish-accessibility-decree-2009 p-6432ef009f6f7db2fb976c9a (context by lk-cfa6e094-5bfe-4dd4-a89d-3f39c243dee8)

```text
§ 6. In de aanvraag kunnen afwijkingen worden opgenomen als in het aanvraagdossier gemotiveerd aangetoond wordt dat na de afwerking van de eventuele wanden een vrije en vlakke doorgangsbreedte, gemeten tussen de afgewerkte wanden en met inbegrip van eventuele leuningen en plinten, van minstens 120 cm gegarandeerd wordt.
```

### flemish-accessibility-decree-2009 p-e3fe57da0147dcb09d52659d (cited by lk-cfa6e094-5bfe-4dd4-a89d-3f39c243dee8)

```text
§ 7. Als een helling een niveauverschil van meer dan 10 cm overbrugt, moet aan de open zijkanten van de helling en aan de eventuele tussenbordessen over de volledige lengte van de helling voor een afrijdbeveiliging van minstens 5 cm hoogte gezorgd worden.
```

### flemish-accessibility-decree-2009 p-983eb3a03edf19a897a14af6 (context by lk-cfa6e094-5bfe-4dd4-a89d-3f39c243dee8)

```text
§ 8. ...
```

### flemish-accessibility-decree-2009 p-57e01124d1daf884e9b36514 (cited by lk-cfa6e094-5bfe-4dd4-a89d-3f39c243dee8)

```text
§ 9. Aan de zijkanten van een helling die een niveauverschil van meer dan 25 cm overbrugt, moet aan beide zijden een leuning aangebracht worden, die doorloopt over eventuele tussenbordessen. Voor het begin en aan het einde van de helling moet de leuning minstens 40 cm horizontaal verderlopen. Als de leuning in het ijle stopt, moet ze worden afgerond naar de grond of naar de wand.
```

### flemish-accessibility-decree-2009 p-a7f85be27beaafdecef4ff23 (context by lk-cfa6e094-5bfe-4dd4-a89d-3f39c243dee8)

```text
Artikel 20. ( 31/03/2011 - ... )
Relaties naar artikelen
Type Datum Opschrift Art.
Gewijzigd bij 18/02/2011 Besluit van de Vlaamse Regering tot wijziging van diverse bepalingen van het besluit van de Vlaamse Regering van 5 juni 2009 tot vaststelling van een gewestelijke stedenbouwkundige verordening betreffende toegankelijkheid 15.
Inhoud
```

### flemish-accessibility-decree-2009 p-2fc6d698147274b9ffa259d4 (cited by lk-cfa6e094-5bfe-4dd4-a89d-3f39c243dee8, lk-e2677e02-7bf0-48e3-92d2-237e10295b5e)

```text
Artikel 18. ( 31/03/2011 - ... )
Relaties naar artikelen
Type Datum Opschrift Art.
Gewijzigd bij 18/02/2011 Besluit van de Vlaamse Regering tot wijziging van diverse bepalingen van het besluit van de Vlaamse Regering van 5 juni 2009 tot vaststelling van een gewestelijke stedenbouwkundige verordening betreffende toegankelijkheid 13.
Inhoud
Niveauverschillen tot en met 18 cm moeten, zowel binnen als buiten, minstens met een helling overbrugd worden, met uitzondering van niveauverschillen tot twee cm in buitenruimtes of niveauverschillen tot twee cm bij een overgang tussen binnen- en buitenruimtes.
Niveauverschillen van meer dan 18 cm moeten overbrugd worden, ofwel met een trap in combinatie met een helling, ofwel met een trap in combinatie met een lift, ofwel met een helling in combinatie met een lift.
Ter uitvoering van artikel 33 en artikel 34, § 1, kan in de aanvraag een afwijking van de verplichting tot het plaatsen van een lift worden opgenomen onder andere als in het aanvraagdossier gemotiveerd aangetoond wordt dat de aanvraag over een gebouw, bestemd voor industrie en ambacht, gaat, dat een of meer ruimtes op de gelijkvloerse verdieping eenzelfde functie hebben als de ruimtes op een andere verdieping die door het ontbreken van de lift ontoegankelijk zijn, en dat de totale oppervlakte die door de afwijking ontoegankelijk blijft, beperkt is tot ten hoogste vijfentwintig procent van de totale publiek toegankelijke oppervlakte.
Ter uitvoering van artikel 33 en artikel 34, § 1, kan in de aanvraag ook een afwijking op de verplichting tot het plaatsen van een lift worden opgenomen als in het aanvraagdossier aangetoond wordt dat de aanvraag over een gebouw bestemd voor toeristische verblijfsaccommodatie gaat en dat het gebouw na de handelingen twee of minder dan twee bouwlagen bevat en na de handelingen maximaal tien accommodaties beschikbaar zijn.
```

### flemish-accessibility-decree-2009 p-e901ca6de65d3720504d90cf (cited by lk-cfa6e094-5bfe-4dd4-a89d-3f39c243dee8, lk-e2677e02-7bf0-48e3-92d2-237e10295b5e)

```text
Artikel 19. ( 31/03/2011 - ... )
Relaties naar artikelen
Type Datum Opschrift Art.
Gewijzigd bij 18/02/2011 Besluit van de Vlaamse Regering tot wijziging van diverse bepalingen van het besluit van de Vlaamse Regering van 5 juni 2009 tot vaststelling van een gewestelijke stedenbouwkundige verordening betreffende toegankelijkheid 14.
Inhoud
```

### flemish-accessibility-decree-2009 p-be0c2ed5a4484493760d1af9 (context by lk-cfa6e094-5bfe-4dd4-a89d-3f39c243dee8)

```text
§ 1. Het hellingspercentage bedraagt hoogstens :
1° tien procent bij niveauverschillen tot 10 cm, of in geval van buitenruimtes bij niveauverschillen van 2 tot en met 10 cm;
2° 8,3 procent bij niveauverschillen van 10 cm tot 25 cm;
3° 6,25 procent bij niveauverschillen van 25 cm tot 50 cm;
4° vijf procent bij niveauverschillen van 50 cm of groter.
```

### flemish-accessibility-amendment-decree-2011-02-18 p-bda3afa5dcc2f4aaaf814674 (cited by lk-cfa6e094-5bfe-4dd4-a89d-3f39c243dee8, lk-e2677e02-7bf0-48e3-92d2-237e10295b5e)

```text
In artikel 18 van hetzelfde besluit worden het derde en het vierde lid vervangen door wat volgt :
« Ter uitvoering van artikel 33 en artikel 34, § 1, kan in de aanvraag een afwijking van de verplichting tot het plaatsen van een lift worden opgenomen onder andere als in het aanvraagdossier gemotiveerd aangetoond wordt dat de aanvraag over een gebouw, bestemd voor industrie en ambacht, gaat, dat een of meer ruimtes op de gelijkvloerse verdieping eenzelfde functie hebben als de ruimtes op een andere verdieping die door het ontbreken van de lift ontoegankelijk zijn, en dat de totale oppervlakte die door de afwijking ontoegankelijk blijft, beperkt is tot ten hoogste vijfentwintig procent van de totale publiek toegankelijke oppervlakte.
Ter uitvoering van artikel 33 en artikel 34, § 1, kan in de aanvraag ook een afwijking op de verplichting tot het plaatsen van een lift worden opgenomen als in het aanvraagdossier aangetoond wordt dat de aanvraag over een gebouw bestemd voor toeristische verblijfsaccommodatie gaat en dat het gebouw na de handelingen twee of minder dan twee bouwlagen bevat en na de handelingen maximaal tien accommodaties beschikbaar zijn.
```

### flemish-accessibility-amendment-decree-2011-02-18 p-6664929ddefdac58ac2a747a (cited by lk-cfa6e094-5bfe-4dd4-a89d-3f39c243dee8, lk-e2677e02-7bf0-48e3-92d2-237e10295b5e)

```text
In artikel 19 van hetzelfde besluit worden de volgende wijzigingen aangebracht :
1° paragraaf 2 tot en met 4 worden vervangen door wat volgt :
« § 2. Een combinatie van hellingen is toegestaan op voorwaarde dat gezorgd wordt voor een tussenbordes van 120 cm op 150 cm ter hoogte van de overgang. Als een combinatie van hellingen gepaard gaat met een verandering van richting, is een tussenbordes van 150 cm op 150 cm, ter hoogte van de richtingsverandering, vereist.
```

### flemish-accessibility-amendment-decree-2011-02-18 p-4cfeb4f89b4d15a620c09e6a (context by lk-cfa6e094-5bfe-4dd4-a89d-3f39c243dee8)

```text
§ 3. Bij hellingen met een hellingspercentage van meer dan vier procent moet zowel bovenaan als onderaan voor een vrije en vlakke draairuimte worden gezorgd. Die draairuimte mag maximaal twee procent in één richting hellen met het oog op de afwatering.
```

### flemish-accessibility-decree-2009 p-9eeef70caba07efda00c8bdc (context by lk-d5dbf86c-0ac1-4e4e-a5a2-e3eba5189fa6)

```text
Artikel 16. ( 31/03/2011 - ... )
Relaties naar artikelen
Type Datum Opschrift Art.
Gewijzigd bij 18/02/2011 Besluit van de Vlaamse Regering tot wijziging van diverse bepalingen van het besluit van de Vlaamse Regering van 5 juni 2009 tot vaststelling van een gewestelijke stedenbouwkundige verordening betreffende toegankelijkheid 12.
Inhoud
Een looppad mag alleen hellen in de richting dwars op de normale looprichting om een normale afwatering te verzekeren.
```

### flemish-accessibility-decree-2009 p-52b89a573b309ed7743d6623 (context by lk-e2677e02-7bf0-48e3-92d2-237e10295b5e)

```text
Afdeling III. Bepalingen met betrekking tot niveauverschillen (... - ...)
```

### flemish-accessibility-amendment-decree-2011-02-18 p-d714032cbc0ec34727f05832 (context by lk-e2677e02-7bf0-48e3-92d2-237e10295b5e, lk-f2a55ef7-5db5-4174-aabf-348a89a9daf8)

```text
Artikel 16 van hetzelfde besluit wordt vervangen door wat volgt :
Art. 16. Een looppad mag alleen hellen in de richting dwars op de normale looprichting om een normale afwatering te verzekeren.
```

### flemish-accessibility-decree-2009 p-34b5707db738cedf97d192f2 (cited by lk-f2a55ef7-5db5-4174-aabf-348a89a9daf8, lk-f2b5e5d4-b0a1-4378-ba16-d18a0c2dd4cd)

```text
§ 2. Met behoud van de toepassing van artikel 22, alinea 1, moet in alle delen van een constructie waarop dit besluit van toepassing is, een vrije doorgangshoogte, na afwerking, van minstens 2,30 meter gegarandeerd worden.
Deze verplichting geldt niet als de realisatie ervan tot een constructieprobleem leidt op bovenliggende verdiepingen waar geen werken aan gepland waren.
```

### flemish-accessibility-decree-2009 p-9407f0e8cf610a47a1957f01 (cited by lk-f2a55ef7-5db5-4174-aabf-348a89a9daf8, lk-f2b5e5d4-b0a1-4378-ba16-d18a0c2dd4cd)

```text
Artikel 13. ( 31/03/2011 - ... )
Relaties naar artikelen
Type Datum Opschrift Art.
Gewijzigd bij 18/02/2011 Besluit van de Vlaamse Regering tot wijziging van diverse bepalingen van het besluit van de Vlaamse Regering van 5 juni 2009 tot vaststelling van een gewestelijke stedenbouwkundige verordening betreffende toegankelijkheid 11.
Inhoud
Het traject naar de delen van een constructie die de publiek toegankelijke functie vervullen, moet met gids- of geleidelijnen aangeduid worden. Met een geleidelijn wordt een speciaal voor de geleiding van blinden of slechtzienden aangebracht kunstmatig element bedoeld, dat voor blinden en slechtzienden bruikbaar is als oriëntatiepunt of als ononderbroken geleiding bij het lopen. Met een gidslijn wordt een natuurlijk in de ruimte aanwezig element bedoeld dat, hoewel het niet speciaal voor de geleiding van blinden of slechtzienden werd aangebracht, voor blinden en slechtzienden bruikbaar is als oriëntatiepunt of als ononderbroken geleiding bij het lopen.
```

### flemish-accessibility-amendment-decree-2011-02-18 p-9ad09a5ada4329e323aba007 (cited by lk-f2a55ef7-5db5-4174-aabf-348a89a9daf8, lk-f2b5e5d4-b0a1-4378-ba16-d18a0c2dd4cd)

```text
In artikel 12, § 2, eerste lid, van hetzelfde besluit worden tussen de woorden « vrije doorgangshoogte » en de woorden « van minstens 2,30 meter » de woorden « , na afwerking, » ingevoegd.
```

### flemish-accessibility-amendment-decree-2011-02-18 p-d4f5167f5a956ae583eb76a0 (cited by lk-f2a55ef7-5db5-4174-aabf-348a89a9daf8, lk-f2b5e5d4-b0a1-4378-ba16-d18a0c2dd4cd)

```text
In artikel 13 worden de woorden « De looprichting » vervangen door de woorden « Het traject ».
```

### flemish-accessibility-decree-2009 p-82fa4e06d601d5d004ae96de (context by lk-f2b5e5d4-b0a1-4378-ba16-d18a0c2dd4cd)

```text
Artikel 11. ( 01/03/2010 - ... )
Indien een aanvraag valt onder het toepassingsgebied van deze stedenbouwkundige verordening, dan wordt in de stedenbouwkundige vergunning opgelegd dat de normbepalingen van hoofdstuk III dienen te worden nageleefd.
```

### flemish-accessibility-decree-2009 p-dd2b2a01e9c6829db9a980cc (cited by lk-f2b5e5d4-b0a1-4378-ba16-d18a0c2dd4cd)

```text
Artikel 12. ( 31/03/2011 - ... )
Relaties naar artikelen
Type Datum Opschrift Art.
Gewijzigd bij 18/02/2011 Besluit van de Vlaamse Regering tot wijziging van diverse bepalingen van het besluit van de Vlaamse Regering van 5 juni 2009 tot vaststelling van een gewestelijke stedenbouwkundige verordening betreffende toegankelijkheid 10.
Inhoud
```

### flemish-accessibility-decree-2009 p-e54181fcdf5d108857aeda95 (cited by lk-f2b5e5d4-b0a1-4378-ba16-d18a0c2dd4cd)

```text
§ 1. In alle delen van een constructie waarop dit besluit van toepassing is, moet voor een vrije en vlakke draairuimte worden gezorgd.
```

### flemish-accessibility-decree-2009 p-7f7a1f926ff3dc7c40f21ce6 (context by lk-f2b5e5d4-b0a1-4378-ba16-d18a0c2dd4cd)

```text
Artikel 22. ( 31/03/2011 - ... )
Relaties naar artikelen
Type Datum Opschrift Art.
Gewijzigd bij 18/02/2011 Besluit van de Vlaamse Regering tot wijziging van diverse bepalingen van het besluit van de Vlaamse Regering van 5 juni 2009 tot vaststelling van een gewestelijke stedenbouwkundige verordening betreffende toegankelijkheid 17.
Inhoud
```

### flemish-accessibility-decree-2009 p-2ef0e44ff55c68c369ffa050 (cited by lk-f2b5e5d4-b0a1-4378-ba16-d18a0c2dd4cd)

```text
§ 1. Voor toegangen of deuropeningen moet, na afwerking, een vrije doorgangshoogte van minstens 2,09 meter gegarandeerd worden.
```

### flemish-accessibility-decree-2009 p-6d217b58a290960f84f697ce (context by lk-f2b5e5d4-b0a1-4378-ba16-d18a0c2dd4cd)

```text
§ 2. De ruwbouwmaten van toegangen of deuropeningen moeten minstens 105 cm breed zijn, zodat na afwerking een vrije en vlakke doorgangsbreedte van minstens 90 cm gegarandeerd wordt.
Voor wat de ruwbouwmaten betreft van toegangsdeuren als vermeld in artikel 5 alinea 1, 2 en 3 kan een minimale breedte van 100 cm volstaan, mits na afwerking een vrije en vlakke doorgangsbreedte van minstens 85 cm gegarandeerd wordt.
```

### flemish-accessibility-decree-2009 p-40e10803913d8acf2bec4341 (context by lk-f2b5e5d4-b0a1-4378-ba16-d18a0c2dd4cd)

```text
Artikel 1. ( 01/01/2024 - ... )
Relaties naar artikelen
Type Datum Opschrift Art.
Gewijzigd bij 18/02/2011 Besluit van de Vlaamse Regering tot wijziging van diverse bepalingen van het besluit van de Vlaamse Regering van 5 juni 2009 tot vaststelling van een gewestelijke stedenbouwkundige verordening betreffende toegankelijkheid 1.
Gewijzigd bij 12/05/2023 Besluit van de Vlaamse Regering tot vaststelling van een gewestelijke stedenbouwkundige verordening voor publiciteitsinrichtingen, tot wijziging van het besluit van de Vlaamse Regering van 5 juni 2009 tot vaststelling van een gewestelijke stedenbouwkundige verordening inzake toegankelijkheid en het besluit van de Vlaamse Regering van 16 juli 2010 tot bepaling van stedenbouwkundige handelingen waarvoor geen omgevingsvergunning nodig is en tot opheffing van diverse besluiten (citeeropschrift: "de Publiciteitsverordening van 12 mei 2023") 14.
Inhoud
In dit besluit wordt verstaan onder :
1° accommodatie : elk onderdeel van een toeristische verblijfsaccommodatie dat als aparte eenheid in zijn geheel voor tijdelijk verblijf wordt verhuurd, zoals, doch niet uitsluitend, eenpersoonskamers, tweepersoonskamers, slaapzalen, bungalows, chalets, vakantiestudio's en trekkershutten, ongeacht het aantal personen dat er gelijktijdig kan verblijven;
2° buiteninfrastructuur : het totaal van de onroerende voorzieningen in de openlucht;
3° ...;
4° doucheruimte : ruimte, bestemd voor het douchen, uitgerust met een douchezone;
5° douchezone : het gedeelte binnen de doucheruimte dat bestemd is voor het douchen;
6° functie : het feitelijke gebruik van een constructie of een gedeelte daarvan;
7° gesloten trappenhal : door wanden en deuren afgesloten ruimte waarin alleen een trap is ondergebracht;
8° gezondheidsinstelling : een organisatie die erkend is door de Vlaamse Gemeenschap en activiteiten uitoefent op het gebied van zorgverstrekking, de gezondheidsopvoeding en de preventieve gezondheidszorg, vermeld in artikel 5, § 1, I, van de bijzondere wet van 8 augustus 1980 tot hervorming der instellingen;
9° handelingen : werkzaamheden, wijzigingen of activiteiten met ruimtelijke implicaties;
10° herbouwen : een constructie volledig afbreken, of meer dan veertig procent van de buitenmuren van een constructie afbreken, en binnen het bestaande bouwvolume van de geheel of gedeeltelijk afgebroken constructie een nieuwe constructie bouwen;
11° kamer : woning waarin één of meer van de volgende voorzieningen ontbreken en waarvan de bewoners voor deze voorzieningen afhankelijk zijn van de gemeenschappelijke ruimten in of aansluitend bij het gebouw waarvan de woning deel uitmaakt :
a) wc;
b) bad of douche;
```

### flemish-accessibility-decree-2009 p-c654d07146d207e486a0db04 (cited by lk-f2b5e5d4-b0a1-4378-ba16-d18a0c2dd4cd)

```text
c) kookgelegenheid;
12° kamerwoning : elk gebouw dat bestaat uit een of meer te huur gestelde of verhuurde kamers en gemeenschappelijke ruimtes;
13° meergezinswoningen : constructies of delen van constructies met meer dan twee wooneenheden;
14° onderwijsinstelling : een school, internaat, centrum voor volwassenenonderwijs of voor basiseducatie, centrum voor leerlingenbegeleiding, hogeschool, universiteit of onderzoeksinstelling, gefinancierd, gesubsidieerd of erkend door het Vlaams Ministerie van Onderwijs en Vorming, of gefinancierd, gesubsidieerd of erkend door het Vlaams ministerie van Wetenschap en Innovatie;
15° publiek toegankelijk : een ruimte die openstaat voor het publiek of bedoeld is voor gemeenschappelijk gebruik, ook al is de toegang beperkt tot een of meer welbepaalde categorieën van personen, met uitzondering van de ruimtes die alleen toegankelijk zijn voor werknemers, alsook van de technische ruimtes en opslagruimtes die niet dienen als archiefruimte, en van de toegangen en deuropeningen, gangen en overlopen en niveauverschillen die uitsluitend naar die ruimtes leiden;
16° sanitair blok : geheel van sanitaire voorzieningen dat bestaat uit een of meer toiletten of uit een of meer douches;
17° strafinrichting : een constructie om gedetineerden in bewaring te stellen of in hechtenis te nemen;
18° studentengemeenschapshuis : elk gebouw of deel van een gebouw dat door een of meer personen integraal wordt gehuurd en (onder)verhuurd aan een of meer studenten;
19° studentenhuis : elk gebouw of deel van een gebouw waarin een of meer kamers te huur worden gesteld of worden verhuurd aan een of meer studenten, met inbegrip van de gemeenschappelijke ruimtes;
20° technische ruimte : ruimte voor het plaatsen van de apparatuur die noodzakelijk is voor het functioneren van een constructie, waaronder in elk geval een meterruimte, een liftmachineruimte of een stookruimte;
21° toeristische verblijfsaccommodatie : alle gebouwen waar personen, al dan niet om toeristische en eventueel professionele redenen, tijdelijk verblijven zonder dat ze in de bevolkingsregisters ingeschreven zijn;
22° totale publiek toegankelijke oppervlakte : de som van de voor het publiek toegankelijke oppervlaktes van de binnenruimtes, berekend tussen de binnenzijden van de buitenmuren, inclusief de oppervlakte die door de binnenmuren zelf wordt ingenomen, van de hele constructie na eventuele werken, inclusief bijgebouwen;
23° transferzone : de vrije ruimte die nodig is om een zijdelingse of voorwaartse verplaatsing uit te voeren tussen rolstoel enerzijds, en toiletpot, douchezitje of pashokje anderzijds;
24° tussenbordes : een ruimte, vrij van obstakels, niveauverschillen of treden, die gebruikers een rustpunt biedt en rolstoelgebruikers bij hellingen toelaat van richting te veranderen;
25° verbouwen : aanpassingswerken doorvoeren binnen het bestaande bouwvolume van een constructie waarvan de buitenmuren voor ten minste zestig procent behouden worden;
26° vrije en vlakke doorgangsbreedte : een doorgang, gang of toegang, vrij van obstakels, niveauverschillen of treden, die gebruikers toelaat zich zonder hinder in en langs constructies, delen van constructies of buiteninfrastructuren te verplaatsen;
27° vrije en vlakke draairuimte : een ruimte, vrij van obstakels, niveauverschillen of treden, die minstens, na de afwerking en vaste inrichting ervan, een diameter heeft van 150 cm, gemeten buiten het draaivlak van eventuele deuren, poorten of hekjes, en die een rolstoelgebruiker kan benutten om van richting te veranderen;
28° welzijnsinstelling : een organisatie die erkend is door de Vlaamse Gemeenschap en die activiteiten uitoefent op het gebied van het gezin, het maatschappelijk welzijn, het onthaal en de integratie van immigranten, de mindervaliden, de bejaarden, de jeugdbescherming en de sociale hulpverlening aan gedetineerden, met het oog op hun sociale re-integratie, vermeld in artikel 5, § 1, II, van de bijzondere wet van 8 augustus 1980 tot hervorming der instellingen.
```

### flemish-accessibility-decree-2009 p-da6db485e37da0a5fae38768 (context by lk-f2b5e5d4-b0a1-4378-ba16-d18a0c2dd4cd)

```text
HOOFDSTUK II. Toepassingsgebied (... - ...)
```

### flemish-accessibility-amendment-decree-2011-02-18 p-efc8c720e803139757ee2654 (context by lk-f2b5e5d4-b0a1-4378-ba16-d18a0c2dd4cd)

```text
In artikel 21, § 2, van hetzelfde besluit wordt het woord « liftdeur » vervangen door het woord « lifttoegang ».
```

### flemish-accessibility-amendment-decree-2011-02-18 p-56a614f8e0bedbd1cd591f8d (cited by lk-f2b5e5d4-b0a1-4378-ba16-d18a0c2dd4cd)

```text
In artikel 22 van hetzelfde besluit wordt paragraaf 1 vervangen door wat volgt :
« § 1. Voor toegangen of deuropeningen moet, na afwerking, een vrije doorgangshoogte van minstens 2,09 meter gegarandeerd worden.
```

### flemish-accessibility-amendment-decree-2011-02-18 p-4a891e3cde5901ec7f88917b (context by lk-f2b5e5d4-b0a1-4378-ba16-d18a0c2dd4cd)

```text
In artikel 23 van hetzelfde besluit worden de woorden « personen met een beperking » vervangen door de woorden « personen met een handicap ».
```

### flemish-accessibility-amendment-decree-2011-02-18 p-4ca6f487bffb101492a60dd3 (context by lk-f2b5e5d4-b0a1-4378-ba16-d18a0c2dd4cd)

```text
In artikel 10, § 2, van hetzelfde besluit wordt het woord « parkeergelegenheid » telkens vervangen door het woord « parkeervoorziening ».
```

### flemish-accessibility-amendment-decree-2011-02-18 p-c842de92274e05ad3a6d6b1d (context by lk-f2b5e5d4-b0a1-4378-ba16-d18a0c2dd4cd)

```text
Artikel 1 van het besluit van de Vlaamse Regering van 5 juni 2009 tot vaststelling van een gewestelijke stedenbouwkundige verordening betreffende toegankelijkheid wordt vervangen door wat volgt :
Artikel 1. In dit besluit wordt verstaan onder :
1° accommodatie : elk onderdeel van een toeristische verblijfsaccommodatie dat als aparte eenheid in zijn geheel voor tijdelijk verblijf wordt verhuurd, zoals, doch niet uitsluitend, eenpersoonskamers, tweepersoonskamers, slaapzalen, bungalows, chalets, vakantiestudio's en trekkershutten, ongeacht het aantal personen dat er gelijktijdig kan verblijven;
2° buiteninfrastructuur : het totaal van de onroerende voorzieningen in de openlucht;
3° constructie : een gebouw, een bouwwerk, een vaste inrichting, een verharding, een publiciteitsinrichting of uithangbord, al dan niet bestaande uit duurzame materialen, in de grond ingebouwd, aan de grond bevestigd of op de grond steunend omwille van de stabiliteit, en bestemd om ter plaatse te blijven staan of liggen, ook al kan het goed uit elkaar genomen worden, verplaatst worden, of is het goed volledig ondergronds;
4° doucheruimte : ruimte, bestemd voor het douchen, uitgerust met een douchezone;
5° douchezone : het gedeelte binnen de doucheruimte dat bestemd is voor het douchen;
6° functie : het feitelijke gebruik van een constructie of een gedeelte daarvan;
7° gesloten trappenhal : door wanden en deuren afgesloten ruimte waarin alleen een trap is ondergebracht;
8° gezondheidsinstelling : een organisatie die erkend is door de Vlaamse Gemeenschap en activiteiten uitoefent op het gebied van zorgverstrekking, de gezondheidsopvoeding en de preventieve gezondheidszorg, vermeld in artikel 5, § 1, I, van de bijzondere wet van 8 augustus 1980 tot hervorming der instellingen;
9° handelingen : werkzaamheden, wijzigingen of activiteiten met ruimtelijke implicaties;
10° herbouwen : een constructie volledig afbreken, of meer dan veertig procent van de buitenmuren van een constructie afbreken, en binnen het bestaande bouwvolume van de geheel of gedeeltelijk afgebroken constructie een nieuwe constructie bouwen;
11° kamer : woning waarin één of meer van de volgende voorzieningen ontbreken en waarvan de bewoners voor deze voorzieningen afhankelijk zijn van de gemeenschappelijke ruimten in of aansluitend bij het gebouw waarvan de woning deel uitmaakt :
a) wc;
b) bad of douche;
c) kookgelegenheid;
12° kamerwoning : elk gebouw dat bestaat uit een of meer te huur gestelde of verhuurde kamers en gemeenschappelijke ruimtes;
13° meergezinswoningen : constructies of delen van constructies met meer dan twee wooneenheden;
14° onderwijsinstelling : een school, internaat, centrum voor volwassenenonderwijs of voor basiseducatie, centrum voor leerlingenbegeleiding, hogeschool, universiteit of onderzoeksinstelling, gefinancierd, gesubsidieerd of erkend door het Vlaams Ministerie van Onderwijs en Vorming, of gefinancierd, gesubsidieerd of erkend door het Vlaams ministerie van Wetenschap en Innovatie;
15° publiek toegankelijk : een ruimte die openstaat voor het publiek of bedoeld is voor gemeenschappelijk gebruik, ook al is de toegang beperkt tot een of meer welbepaalde categorieën van personen, met uitzondering van de ruimtes die alleen toegankelijk zijn voor werknemers, alsook van de technische ruimtes en opslagruimtes die niet dienen als archiefruimte, en van de toegangen en deuropeningen, gangen en overlopen en niveauverschillen die uitsluitend naar die ruimtes leiden;
```

