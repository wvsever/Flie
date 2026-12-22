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
  "seconds": 12.4,
  "detail": "run by the remote factory executor at 6f703eec377c0f041320ffde73bb3c4fc7c7a87b"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.3,
  "detail": "run by the remote factory executor at 6f703eec377c0f041320ffde73bb3c4fc7c7a87b"
 }
]
```

## lk-07fa74d0-855f-454c-8f7d-be38f9dea8db

- inputSha256: `1ceb210133981382b2b9f9aa33764ab24159b3ebd01e505b5c35952bcb0b517f`
- dependencyDigests: `{}`
- passages: flemish-traffic-regulation-government-decree-2024-07-19/p-c6811e36d20ff58989a2dc30 (context), flemish-traffic-regulation-government-decree-2024-07-19/p-07eb2ebb82cb67391885fc34 (cited), flemish-traffic-regulation-government-decree-2024-07-19/p-ee1947cf76b3130ca81e50d7 (context), flemish-traffic-regulation-government-decree-2024-07-19/p-f7cce2f204ad4694d0ea1408 (context), flemish-traffic-regulation-government-decree-2024-07-19/p-57ae1811c145dda158379e08 (cited), flemish-traffic-regulation-government-decree-2024-07-19/p-340716f46485b863b2814211 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-07fa74d0-855f-454c-8f7d-be38f9dea8db","kind":"obligation","title":"Flemish traffic regulation art. 55, with art. 52 (from 1 June 2027): signalling works on the public road is the duty of whoever carries out the works; priority, prohibition, mandatory, stopping and parking signs or temporary lane markings may only be placed with the authorisation of the Flemish minister or delegate (motorways) or the mayor or delegate (other public roads), the authorisation always names the signs used, and the executor removes them as soon as the works end; the ministers set how works and obstructions are signalled","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-07eb2ebb82cb67391885fc34","quote":"Art. 55. Het signaleren van werken op de openbare weg valt ten laste van diegene die de werken uitvoert."},{"id":"e2","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-07eb2ebb82cb67391885fc34","quote":"Als verkeersborden betreffende de voorrang, verbodsborden, gebodsborden, verkeersborden betreffende het stilstaan en parkeren of voorlopige markeringen die de rijstroken aanduiden, moeten worden gebruikt, mogen die verkeerstekens alleen worden aangebracht op voorwaarde dat daarvoor toelating is gegeven door een van de volgende personen:"},{"id":"e3","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-07eb2ebb82cb67391885fc34","quote":"de Vlaamse minister, bevoegd voor weggebonden mobiliteit en transport, of de gemachtigde van de minister, als het een autosnelweg betreft;"},{"id":"e4","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-07eb2ebb82cb67391885fc34","quote":"de burgemeester of de gemachtigde van de burgemeester, als het een andere openbare weg betreft dan de openbare weg, vermeld in punt 1"},{"id":"e5","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-07eb2ebb82cb67391885fc34","quote":"De toelating, vermeld in het tweede lid, bepaalt altijd de verkeerstekens die zullen worden gebruikt."},{"id":"e6","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-07eb2ebb82cb67391885fc34","quote":"Diegene die de werken uitvoert neemt de verkeerstekens, vermeld in het tweede lid, weg, zodra de werken zijn be�indigd."},{"id":"e7","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-57ae1811c145dda158379e08","quote":"bepalen samen de minimale afmetingen en de bijzondere plaatsingsvoorwaarden van de verkeerstekens"},{"id":"e8","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-57ae1811c145dda158379e08","quote":"en ook de manier waarop de werken en verkeersbelemmeringen worden gesignaleerd."}],"actor":{"text":"Whoever carries out works on the public road in the Flemish Region (contractor or other executor).","evidenceIds":["e1"]},"action":{"text":"Signals the works; places priority, prohibition, mandatory, stopping and parking signs or temporary lane markings only with the required authorisation, and removes them as soon as the works end.","evidenceIds":["e1","e2","e6"]},"conditions":[{"text":"Authorisation from the Flemish minister for mobility and transport or the minister's delegate on a motorway, and from the mayor or the mayor's delegate on any other public road.","evidenceIds":["e3","e4"]},{"text":"The authorisation always specifies the signs to be used.","evidenceIds":["e5"]},{"text":"The minimum dimensions and placement of signs, and how works and obstructions are signalled, are set jointly by the two Flemish ministers (art. 52).","evidenceIds":["e7","e8"]}],"timing":[{"text":"Signs placed under the authorisation are removed as soon as the works have ended.","evidenceIds":["e6"]}],"limitations":["Archived Justel consolidation of the Flemish government decree of 19 July 2024 establishing the Flemish traffic regulation (Gazette 20 September 2024, text updated to 10 July 2026; SHA-256 2edd9dd4…). The extraction replaces some characters (§, °, ë) with a replacement character; the quotations keep it. Art. 62, as amended by the decree of 26 June 2026, sets entry into force on 1 June 2027, while the document header still reads 1 September 2026; on 9 December 2026 this rule is read as not yet in force, and the 1975 Road Code applies until then. Not verified against the Belgian Official Gazette.","How works must be signalled (dimensions, placement) is left to a joint decree of the two ministers (art. 52), not archived; whether the ministerial decree of 7 May 1999 continues to apply in Flanders is unknown (see REG-21d350fa).","Art. 55 does not say that the authorisation must be kept on site; this proposition claims no such duty.","Flie could keep, per site, the authorisation reference, the signs it names and the date they were removed as the company's own record; it should not decide whether an authorisation is needed.","Terms take the meaning of the federal royal decree of 3 June 2024 on the Code of the public road (art. 2), which is not archived with this source and was not read.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-1605dee7-c12a-4e0d-bc1b-b7da7389de2d

- inputSha256: `e9ca48aedcec5c7fc90403f441622e6113518c6e73b837f2ba2cf6dedc6c727f`
- dependencyDigests: `{}`
- passages: flemish-permit-government-decree-2015/p-b5bbc4e943873d6c76e9e1a4 (context), flemish-permit-government-decree-2015/p-f82b7ec03008fe1cb3602f35 (cited), flemish-permit-government-decree-2015/p-1399ee7fdb06c2a3860a0c1b (context), flemish-unnavigable-watercourses-act-1967-12-28/p-047e7d135d255598b84e83cf (context), flemish-unnavigable-watercourses-act-1967-12-28/p-de5c51e0c0605746399fec02 (cited), flemish-unnavigable-watercourses-act-1967-12-28/p-e6f5412354b98af84ee298fa (context), flemish-unnavigable-watercourses-act-1967-12-28/p-7c24e8cfd3e6689c33a18ab4 (context), flemish-unnavigable-watercourses-act-1967-12-28/p-9c8daa3ac5f3a6f4ad658112 (cited), flemish-unnavigable-watercourses-act-1967-12-28/p-da246554e884a341863f179d (context)

```json
{"schemaVersion":"1.1.0","id":"lk-1605dee7-c12a-4e0d-bc1b-b7da7389de2d","kind":"reference","title":"Flemish Environmental Permit Government Decree 2015, art. 35, § 9 (version from 1 December 2025): the water manager gives advice on a permit application when an authorisation is required under arts. 12 and 14 of the law of 28 December 1967 on unnavigable watercourses for improvement or modification works on second- and third-category unnavigable watercourses, unless the applicant already holds that authorisation","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-permit-government-decree-2015","passageId":"p-f82b7ec03008fe1cb3602f35","versionId":"1533853","versionStart":"2025-12-01","quote":"§ 9. De waterbeheerder verleent advies als een machtiging vereist is voor werken van verbetering en werken van wijziging aan onbevaarbare waterlopen van tweede en derde categorie conform artikel 12 en artikel 14 van de wet van 28 december 1967 betreffende de onbevaarbare waterlopen, tenzij de vergunningsaanvrager al over een machtiging voor die werken beschikt."},{"id":"e2","sourceId":"flemish-unnavigable-watercourses-act-1967-12-28","passageId":"p-de5c51e0c0605746399fec02","versionId":"1510279","versionStart":"2024-07-20","quote":"§ 1. Andere personen dan de bevoegde waterbeheerder mogen alleen inrichtingswerken of andere werken aan, over of onder de waterloop uitvoeren nadat ze daarvoor een machtiging van de bevoegde waterbeheerder hebben gekregen."},{"id":"e3","sourceId":"flemish-unnavigable-watercourses-act-1967-12-28","passageId":"p-de5c51e0c0605746399fec02","versionId":"1510279","versionStart":"2024-07-20","quote":"Als de bevoegde waterbeheerder een gunstig advies uitbrengt in het kader van de aanvraag van een omgevingsvergunning voor stedenbouwkundige handelingen of voor het verkavelen van gronden, geldt dat als machtiging als de eventuele voorwaarden waarvan het gunstige advies afhankelijk wordt gemaakt, in de vergunning in kwestie worden opgelegd."},{"id":"e4","sourceId":"flemish-unnavigable-watercourses-act-1967-12-28","passageId":"p-9c8daa3ac5f3a6f4ad658112","versionId":"1376425","versionStart":"2019-06-29","quote":"..."}],"actor":{"text":"The water manager (waterbeheerder) of the watercourse, as advisory body in the environmental permit procedure.","evidenceIds":["e1"]},"action":{"text":"Gives advice on the permit application.","evidenceIds":["e1"]},"conditions":[{"text":"Applies when an authorisation under arts. 12 and 14 of the law of 28 December 1967 is required for improvement or modification works on second- or third-category unnavigable watercourses.","evidenceIds":["e1"]},{"text":"In the law of 28 December 1967 as now in force, art. 14 is repealed (shown without text since 29 June 2019) and art. 12, § 1 requires an authorisation of the competent water manager for improvement works or other works on, over or under the watercourse by anyone other than that manager; a favourable advice of the water manager on an application for an environmental permit counts as that authorisation if its conditions are imposed in the permit. Art. 35, § 9 still refers to arts. 12 and 14 and to \"werken van verbetering en werken van wijziging\", wording that no longer matches art. 12.","evidenceIds":["e2","e3","e4"]}],"exceptions":[{"text":"No advice under this paragraph if the applicant already holds an authorisation for those works.","evidenceIds":["e1"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Flemish Government decree of 27 November 2015 implementing the Environmental Permit Decree of 25 April 2014 (SHA-256 e59bf004…); art. 35 is shown in its version from 1 December 2025. Whether that text is still the version in force on 9 December 2026, and any later amendment, was not verified.","Arts. 1, 2, 12, 14 and 19 of the law of 28 December 1967 were read in the Codex Vlaanderen copy (flemish-unnavigable-watercourses-act-1967-12-28); art. 14 is shown as \"...\" and the Codex table of contents heads its chapter as repealed by the decree of 26 April 2019, art. 13, from 29 June 2019; the authorisation duty itself is set out in lk-76bd7e3a-4248-47d2-8ec3-4581a917598c. Whether art. 35, § 9, with its outdated reference, covers every work that needs an authorisation under art. 12, § 1 is not settled by the saved texts. The classification of a given watercourse was not checked; the other paragraphs of art. 35 (§§ 6-8, 10-14) were not read.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-3adfe32a-6449-4417-ba2a-5e9aa7129e7b

- inputSha256: `7282851deffe0daa3fd27d37822a2ce6a6eb25cf83f8d35e951862b6715ae48a`
- dependencyDigests: `{}`
- passages: flemish-vlarel-2010/p-418a79f396dce43d026840f9 (context), flemish-vlarel-2010/p-14aee1e494f1d917ca142080 (cited), flemish-vlarel-2010/p-e9fe6adf8511efc897f52738 (cited), flemish-vlarel-2010/p-68ecd8b3f86c39cf703d3649 (context), flemish-vlarel-2010/p-12ac68192c4242feb91982df (context), flemish-vlarel-2010/p-f74e9e4c95cd430f64135d4a (cited), flemish-vlarel-2010/p-7fc6019a34d12a819c34a36c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-3adfe32a-6449-4417-ba2a-5e9aa7129e7b","kind":"definition","title":"VLAREL art. 6, 7°, a), and second subparagraph (wording from 1 January 2026; unchanged on 11 December 2026 and 1 January 2027): a drilling company (boorbedrijf) is recognised for one or more disciplines: 1) dewatering including test dewatering (rubric 53.1, 1°), 2) other groundwater extractions shallower than 500 m, 3) stability and geotechnical borings except those of rubrics 55.2 and 55.3, 4) vertical borings of rubric 55.1 and borings under its exception, 5) other borings; borings under the Soil Decree, foundation borings, drainages, hand borings and horizontal borings that need no permit are excluded from all disciplines; holders of any discipline are also recognised to build and change piezometers; the competent authority is the VMM","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarel-2010","passageId":"p-14aee1e494f1d917ca142080","versionStart":"2026-01-01","versionEnd":"2026-12-10","quote":"a) boorbedrijf met betrekking tot een of meer van de volgende disciplines, waarbij de boringen die uitgevoerd worden in het kader van het Bodemdecreet en de uitvoeringsbesluiten ervan, funderingsboringen, draineringen, handboringen en horizontale boringen voor zover die niet vergunningsplichtig zijn, worden uitgesloten van het toepassingsgebied van deze disciplines :"},{"id":"e2","sourceId":"flemish-vlarel-2010","passageId":"p-14aee1e494f1d917ca142080","versionStart":"2026-01-01","versionEnd":"2026-12-10","quote":"1) bemalingen, met inbegrip van proefbemalingen als vermeld in rubriek 53.1, 1°, van de indelingslijst, die is opgenomen in bijlage 1 bij titel II van het VLAREM;"},{"id":"e3","sourceId":"flemish-vlarel-2010","passageId":"p-14aee1e494f1d917ca142080","versionStart":"2026-01-01","versionEnd":"2026-12-10","quote":"2) andere grondwaterwinningen : andere grondwaterwinningen dan de grondwaterwinningen, vermeld in punt 1) en beperkt tot een diepte van minder dan 500 meter onder het maaiveld;"},{"id":"e4","sourceId":"flemish-vlarel-2010","passageId":"p-14aee1e494f1d917ca142080","versionStart":"2026-01-01","versionEnd":"2026-12-10","quote":"3) stabiliteitsboringen en geotechnische boringen, met uitzondering van stabiliteitsboringen en geotechnische boringen als vermeld in rubriek 55.2 en 55.3 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet Milieubeleid;"},{"id":"e5","sourceId":"flemish-vlarel-2010","passageId":"p-14aee1e494f1d917ca142080","versionStart":"2026-01-01","versionEnd":"2026-12-10","quote":"a) verticale boringen als vermeld in rubriek 55.1 van de indelingslijst die is opgenomen in bijlage 1 bij titel II van het VLAREM, met uitzondering van de boringen, vermeld in punt 3);\nb) boringen die vallen onder de uitzondering, vermeld in rubriek 55.1 van de indelingslijst die is opgenomen in bijlage 1 bij titel II van het VLAREM, met uitzondering van de boringen, vermeld in punt 3);"},{"id":"e6","sourceId":"flemish-vlarel-2010","passageId":"p-14aee1e494f1d917ca142080","versionStart":"2026-01-01","versionEnd":"2026-12-10","quote":"5) andere boringen : andere boringen dan de boringen, vermeld in punt 1) tot en met 4);"},{"id":"e7","sourceId":"flemish-vlarel-2010","passageId":"p-e9fe6adf8511efc897f52738","versionStart":"2026-01-01","versionEnd":"2026-12-10","quote":"De houders van een erkenning in een van de disciplines, vermeld in het eerste lid, 7°, a), zijn ook erkend voor de aanleg, wijziging en verbouwing van peilputten."},{"id":"e8","sourceId":"flemish-vlarel-2010","passageId":"p-f74e9e4c95cd430f64135d4a","versionStart":"2025-03-02","versionEnd":"2026-12-31","quote":"f) voor de erkenning, vermeld in artikel 6, 7°, a) : de entiteit binnen de VMM die bevoegd is voor de erkenning van boorbedrijven;"}],"actor":{"text":"A company that drills for dewatering, groundwater extraction, geotechnical or stability investigation, vertical boreholes (such as closed geothermal loops of rubric 55.1) or other borings in Flanders.","evidenceIds":["e1"]},"action":{"text":"Recognition as a drilling company is granted per discipline: 1) dewatering, including test dewatering; 2) other groundwater extractions of less than 500 m depth; 3) stability and geotechnical borings except those of rubrics 55.2 and 55.3; 4) vertical borings of rubric 55.1 and borings falling under its exception; 5) other borings.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"conditions":[{"text":"Holders of any of these disciplines are also recognised to build, change and convert piezometers (peilputten).","evidenceIds":["e7"]},{"text":"The competent authority is the entity within the Flanders Environment Agency (VMM) competent for recognising drilling companies.","evidenceIds":["e8"]}],"exceptions":[{"text":"Excluded from all disciplines: borings under the Soil Decree and its implementing decrees, foundation borings, drainages, hand borings, and horizontal borings in so far as they need no permit.","evidenceIds":["e1"]}],"limitations":["Geothermal drilling is not named as such; that closed vertical ground loops fall under rubric 55.1 (discipline 4) is an assumption based on VLAREM II, not verified here.","Existing propositions on VLAREM II (lk-3ce2a69f-8ff9-4676-9fd9-f90e31881697) quote an annex that refers geotechnical borings to 'artikel 6, 7°, c)'; in the current VLAREL, geotechnical borings are discipline 7°, a), 3), and 7°, c) is the fire-protection company. The VLAREM reference appears outdated.","Whether the 'foundation borings' exclusion covers piling, ground anchors or soil-mix work by a construction company was not determined; the text gives no definition.","Annex numbering of disciplines a), 1) to 5) is relied on by VLAREM II arts. 5.53.1.2, 5.53.6.1.2, 5.55.1.2 and 6.9.1.1 (existing propositions).","Archived Codex Vlaanderen consolidation of VLAREL (decree of the Flemish Government of 19 November 2010, source flemish-vlarel-2010, SHA-256 a93b4ad3…), plain text without version IDs; the article heading in the passage gives the start (and, where shown, end) date of the cited wording. Later amendments and the authentic text in the Belgian Official Gazette were not checked.","Successor wording (checked 10 December 2026 in the same saved Codex copy): art. 6, 7°, a), with its discipline list and the second subparagraph on piezometers keeps the same wording in the art. 6 version from 11 to 31 December 2026 (passages p-2c1c256e6620333a0ccd02fe, p-9b5e68cee2f72f0f9e49c5c4, p-6c68374504d9888f251e54f2, p-adf5222c998169ea3903e6c8 and p-0783415fc995ea87fa41d188) and in the art. 6 version from 1 January 2027 (passages p-d62194cccf309d6badd7ce17, p-90dca65d0595dbe20a64e255, p-8cf2fac7aba6445c6e654217, p-ae87c213ab2f86a7df251f40 and p-62eea6bc0b13542b0a4da616); the only changes to art. 6 in those versions are point 5°, b) (air laboratory, new legal basis from 11 December 2026), point 3° (environmental coordinators and verifiers, without content from 1 January 2027) and the reference in point 4°, a) (from 1 January 2027); art. 4, § 1, 43°, f), keeps the same wording in the art. 4 version from 1 January 2027 (passages p-10feb13475555b3adcffdb45, p-2bdcd3c7fe1ec29387601495, p-dd21ee0031dfe004fad89eaa and p-70776ac28a89af87a215d368), whose only change is that § 1, 43°, a) no longer names art. 6, 3° (environmental coordinators). No successor proposition is needed because the quoted wording does not change.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; it does not establish that a company, worker or installation is covered, that anyone holds a valid recognition, or that anyone complies. Empty arrays do not establish the absence of conditions, exceptions or deadlines."]}
```

## lk-42f2777e-5ba6-4cf9-9f10-04007ccf4769

- inputSha256: `a5452bcdd82a4955ae38eae6b497b1ab97bfa7f174053f08863137c5525b0c41`
- dependencyDigests: `{}`
- passages: flemish-single-desk-premiums-decree-2022-02-04/p-964338148644d1b38ef50ff6 (context), flemish-single-desk-premiums-decree-2022-02-04/p-6f4848c2cc4d55170fd4bb4f (cited), flemish-single-desk-premiums-decree-2022-02-04/p-37b28655a808fcbd443e7d0f (cited), flemish-single-desk-premiums-decree-2022-02-04/p-ac52bfad5e28fefa8e518381 (cited), flemish-single-desk-premiums-decree-2022-02-04/p-9d167620e95f83a986da6e62 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-42f2777e-5ba6-4cf9-9f10-04007ccf4769","kind":"obligation","title":"Flemish single-desk premiums decree of 4 February 2022, arts. 1-3: a single desk is set up for requesting, handling and paying the Flemish renovation allowance (Housing Code decision Book 5, Part 5, Title 3, ch. 1) and the energy premiums of Energy Decision art. 6.4.1/6; Wonen in Vlaanderen and VEKA handle the requests, the electricity distribution system operators pay and recover; a request is filed electronically and contains among others a detailed list of the works, copies of the invoices and a certificate from the contractor on the works carried out; on request the applicant shows the approved plans and the planning permit dated before the works started","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-6f4848c2cc4d55170fd4bb4f","quote":"wordt een uniek loket opgericht om de aanvraag, de behandeling, de verwerking en de uitbetaling te faciliteren van de volgende premies of tegemoetkomingen:"},{"id":"e2","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-37b28655a808fcbd443e7d0f","quote":"De elektriciteitsdistributienetbeheerders of hun werkmaatschappij staan in voor de uitbetaling van de tegemoetkomingen en de premies, vermeld in artikel 1, in het kader van het unieke loket."},{"id":"e3","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-ac52bfad5e28fefa8e518381","quote":"De aanvragen, vermeld in artikel 1, kunnen bij het unieke loket worden ingediend vanaf [1 1 september 2025]1. Hiervoor stelt het unieke loket een elektronisch formulier ter beschikking."},{"id":"e4","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-ac52bfad5e28fefa8e518381","quote":"2� een gedetailleerde opsomming van de uitgevoerde werkzaamheden;\n3� een kopie van de facturen die betrekking hebben op de in aanmerking komende investeringskosten;\n4� een attest van de aannemer over de uitgevoerde werkzaamheden;"},{"id":"e5","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-ac52bfad5e28fefa8e518381","quote":"De aanvrager legt op eenvoudig verzoek van het unieke loket een kopie van de goedgekeurde plannen en de stedenbouwkundige vergunning, die dateren van voor de aanvang van de werkzaamheden, voor aan het unieke loket."},{"id":"e6","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-ac52bfad5e28fefa8e518381","quote":"De aanvrager legt op eenvoudig verzoek van het unieke loket aanvullende bewijsstukken voor om de uitvoering van de werkzaamheden te staven en de voorwaarden van de tegemoetkoming na te gaan."},{"id":"e7","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-37b28655a808fcbd443e7d0f","quote":"Het intern verzelfstandigd agentschap zonder rechtspersoonlijkheid [1 Wonen in Vlaanderen"}],"actor":{"text":"The applicant for a Flemish renovation allowance or energy premium (resident, landlord or investor).","evidenceIds":["e3"]},"action":{"text":"Files the request electronically through the single desk with the listed documents, including the contractor's certificate on the works carried out.","evidenceIds":["e3","e4"]},"conditions":[{"text":"Wonen in Vlaanderen (and VEKA) handle the requests; the distribution system operators pay out and recover.","evidenceIds":["e1","e2","e7"]},{"text":"On simple request the applicant shows the approved plans and planning permit dated before the works, and further evidence of the works.","evidenceIds":["e5","e6"]}],"timing":[{"text":"The archived consolidated text says requests can be filed from 1 September 2025, a date inserted by BVR 2025-05-23/10; the original start date was not read.","evidenceIds":["e3"]}],"limitations":["Source: Flemish Government decree of 4 February 2022 establishing a single desk for certain housing and energy premiums and amending the Energy Decision of 19 November 2010 and the Decision Flemish Housing Code 2021 (Belgian Official Journal 6 May 2022, no. 2022020665), archived consolidated text updated to 20 June 2025 (SHA-256 45e5fcbe…). The extraction replaces symbols such as § and ° with U+FFFD.","Most articles of this decree replace or insert articles of the Energy Decision of 19 November 2010 or the Decision Flemish Housing Code 2021 as they read in 2022; the current consolidated versions of those decisions were not read, so the amounts, dates and conditions may since have been changed, closed or replaced (for example by the later 'Mijn VerbouwPremie' rules). Treat this as the 2022 wording, not as the rule in force today.","The premium is requested by the investor or resident, not by the contractor; a construction company's role is to issue compliant invoices and certificates. Flie should not compute or claim premium eligibility for a client.","For a contractor, the practical point is that clients will ask for a certificate on the works carried out, in a form approved by the agencies (art. 3, last paragraph, not quoted); the form itself was not read.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-47315b62-9bf3-4f48-9df3-9829e368f487

- inputSha256: `9e954748c3634384e39f65cb3b864ad6fcf1e43a3442c7be78aebf5ae67febcf`
- dependencyDigests: `{}`
- passages: flemish-vlarel-2010/p-25a282975625d7921b7f5234 (context), flemish-vlarel-2010/p-6a50d54d2fddfcefb4c8a905 (cited), flemish-vlarel-2010/p-1ffdbd49b3cf6a7806733f38 (context), flemish-vlarel-2010/p-671b168c3917a74eae75905a (cited), flemish-vlarel-2010/p-bf2368ed913f4ad41ded6ba7 (cited), flemish-vlarel-2010/p-838bfd55a70c736453870119 (cited), flemish-vlarel-2010/p-743f7c4bdc979e7b19b4cbf0 (context), flemish-vlarel-2010/p-703c7f8145ff1a2b35f861e6 (context), flemish-vlarel-2010/p-a2f55c5bc4aae5cbaf3e09c5 (context), flemish-vlarel-2010/p-4c0e5a6f5f41863bec3dea4a (cited), flemish-vlarel-2010/p-74af18caec36e0f8648a9ff1 (context), flemish-vlarel-2010/p-aed38ff61fc47a975f6c7f93 (cited), flemish-vlarel-2010/p-f18698fe15aea237113d4cd9 (cited), flemish-vlarel-2010/p-f90b682ce7bf7f9a7f62bb52 (cited), flemish-vlarel-2010/p-770f04f32997ca5ffa5d9a73 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-47315b62-9bf3-4f48-9df3-9829e368f487","kind":"financial","title":"VLAREL art. 54/1, § 2, with annex 18, B, and art. 55, § 2/2 (wording from 2 March 2025; amounts unchanged in the version from 1 January 2027): holders of a recognition pay a yearly supervision fee by 31 May, starting the year after the proof of recognition or the recognition was obtained: 25 euro for liquid-fuel, gaseous-fuel, fuel-oil tank, refrigeration, fire-protection, switchgear and solvent-equipment technicians and the airco-energy expert, 30 euro listed for vehicle air-conditioning technicians (whose recognition art. 54/1, § 4, 6° exempts from the fees), 100 euro for a drilling company's first discipline plus 25 euro per additional discipline, and 100 euro for a refrigeration or fire-protection company; an unpaid fee suspends the recognition by right 30 days after a formal notice and makes it lapse 30 days later","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarel-2010","passageId":"p-6a50d54d2fddfcefb4c8a905","versionStart":"2025-03-02","versionEnd":"2026-12-31","quote":"§ 2. Voor de uitoefening van het toezicht op de erkenning wordt een retributie geheven"},{"id":"e2","sourceId":"flemish-vlarel-2010","passageId":"p-6a50d54d2fddfcefb4c8a905","versionStart":"2025-03-02","versionEnd":"2026-12-31","quote":"1° in geval van personen die van rechtswege erkend zijn conform artikel 32, § 2, eerste lid, 1° tot en met 10°, 12°, b), 13° en 15°, of van personen die met toepassing van artikel 32, § 1, op basis van een gelijkwaardige titel van rechtswege erkend zijn als technicus als vermeld in artikel 6, 2° : jaarlijks, te beginnen vanaf het jaar nadat het erkenningsbewijs verkregen is, uiterlijk op 31 mei van het betreffende jaar;"},{"id":"e3","sourceId":"flemish-vlarel-2010","passageId":"p-6a50d54d2fddfcefb4c8a905","versionStart":"2025-03-02","versionEnd":"2026-12-31","quote":"3° in alle andere gevallen dan de gevallen, vermeld in punt 1° en 2° : jaarlijks, te beginnen vanaf het jaar nadat de erkenning verleend is, uiterlijk op 31 mei van het betreffende jaar."},{"id":"e4","sourceId":"flemish-vlarel-2010","passageId":"p-bf2368ed913f4ad41ded6ba7","versionStart":"2025-03-02","versionEnd":"2026-12-31","quote":"- technicus vloeibare brandstof | 25 euro\n- technicus gasvormige brandstof | 25 euro\n- technicus stookolietanks | 25 euro\n- koeltechnicus | 25 euro\n- technicus voor brandbeveiligingsapparatuur | 25 euro\n- technicus voor elektrische schakelinrichtingen | 25 euro\n- technicus voor apparatuur die oplosmiddelen bevat | 25 euro\n- technicus voor klimaatregelingsapparatuur in bepaalde motorvoertuigen | 30 euro"},{"id":"e5","sourceId":"flemish-vlarel-2010","passageId":"p-671b168c3917a74eae75905a","versionStart":"2025-03-02","versionEnd":"2026-12-31","quote":"- airco-energiedeskundige | 25 euro"},{"id":"e6","sourceId":"flemish-vlarel-2010","passageId":"p-838bfd55a70c736453870119","versionStart":"2025-03-02","versionEnd":"2026-12-31","quote":"- boorbedrijf\na) voor een eerste discipline | 100 euro\nb) per bijkomende discipline | 25 euro\n- koeltechnisch bedrijf | 100 euro\n- bedrijf voor brandbeveiligingsapparatuur | 100 euro"},{"id":"e7","sourceId":"flemish-vlarel-2010","passageId":"p-4c0e5a6f5f41863bec3dea4a","versionStart":"2025-01-01","versionEnd":"2026-12-31","quote":"§ 2/2. Een erkenning is van rechtswege geschorst als de retributie, vermeld in artikel 54/1, § 2, na ingebrekestelling van de erkende persoon niet wordt betaald. De schorsing van de erkenning gaat in dertig dagen na de datum van de verzending van de ingebrekestelling en duurt tot de dag waarop de retributie betaald wordt. De erkenning vervalt van rechtswege als de retributie nog altijd niet betaald is dertig dagen na de datum van de aanvang van de schorsing van de erkenning."},{"id":"e8","sourceId":"flemish-vlarel-2010","passageId":"p-f18698fe15aea237113d4cd9","versionStart":"2025-03-02","versionEnd":"2026-12-31","quote":"1° op de personen die van rechtswege erkend zijn conform artikel 32;"},{"id":"e11","sourceId":"flemish-vlarel-2010","passageId":"p-aed38ff61fc47a975f6c7f93","versionStart":"2025-03-02","versionEnd":"2026-12-31","quote":"§ 4. De retributies, vermeld in paragraaf 1 en 2, gelden ook niet in de volgende gevallen :"},{"id":"e12","sourceId":"flemish-vlarel-2010","passageId":"p-aed38ff61fc47a975f6c7f93","versionStart":"2025-03-02","versionEnd":"2026-12-31","quote":"6° bij de erkenning als technicus voor klimaatregelingsapparatuur in bepaalde motorvoertuigen als vermeld in artikel 6, 2°, i);"},{"id":"e13","sourceId":"flemish-vlarel-2010","passageId":"p-f90b682ce7bf7f9a7f62bb52","versionStart":"2025-03-02","versionEnd":"2026-12-31","quote":"§ 6. In uitzonderlijke gevallen kan het afdelingshoofd van de bevoegde afdeling of diens plaatsvervanger op basis van een gemotiveerde aanvraag beslissen een persoon geheel of gedeeltelijk vrij te stellen van een verschuldigde retributie, vermeld in paragraaf 2."}],"actor":{"text":"Holders of a VLAREL recognition, including technicians and companies recognised by right.","evidenceIds":["e1","e2"]},"action":{"text":"Pay the yearly supervision fee into the fund for recognitions by 31 May of each year.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Persons recognised by right pay no application fee (art. 54/1, § 5, 1°), only the yearly supervision fee.","evidenceIds":["e8"]}],"exceptions":[{"text":"Art. 54/1, § 4, 6° says the fees of §§ 1 and 2 do not apply to the recognition as vehicle air-conditioning technician, although annex 18, B still lists 30 euro for that category; how the two fit together is not settled by the text.","evidenceIds":["e11","e12","e4"]},{"text":"In exceptional cases the head of the competent division may, on a reasoned request, exempt a person wholly or partly from a supervision fee that is due (art. 54/1, § 6).","evidenceIds":["e13"]}],"timing":[{"text":"For persons recognised by right: yearly from the year after the proof of recognition was obtained, by 31 May; in other cases (such as drilling companies) yearly from the year after the recognition was granted, by 31 May.","evidenceIds":["e2","e3"]},{"text":"If unpaid after a formal notice, the recognition is suspended by right from 30 days after the notice was sent until payment, and lapses by right if still unpaid 30 days after the suspension began.","evidenceIds":["e7"]}],"quantities":[{"text":"25 euro per year for liquid-fuel, gaseous-fuel, fuel-oil tank, refrigeration, fire-protection, switchgear and solvent-equipment technicians; annex 18, B lists 30 euro for vehicle air-conditioning technicians (but see the exception of art. 54/1, § 4, 6°).","evidenceIds":["e4"]},{"text":"25 euro per year for the airco-energy expert.","evidenceIds":["e5"]},{"text":"Drilling company 100 euro per year for a first discipline plus 25 euro per additional discipline; refrigeration company 100 euro; fire-protection company 100 euro.","evidenceIds":["e6"]}],"limitations":["Art. 54/1 allows indexation of the amounts (art. 54/2, passage p-895d00158733ce28b7a9a7f1); the indexed amounts published each year were not checked.","The application fee table (annex 18, A) and fee procedure belong to part B, except the drilling and fire-protection company rows cited in other propositions.","Archived Codex Vlaanderen consolidation of VLAREL (decree of the Flemish Government of 19 November 2010, source flemish-vlarel-2010, SHA-256 a93b4ad3…), plain text without version IDs; the article heading in the passage gives the start (and, where shown, end) date of the cited wording. Later amendments and the authentic text in the Belgian Official Gazette were not checked.","Successor wording (checked 10 December 2026 in the same saved Codex copy): the art. 54/1 version from 1 January 2027 (passages p-482fa78652b49843b57c8df2, p-05ca564b477692740f383bdc, p-299cc69857e00108a6372012, p-8b8dd39db440c2b699a22c88, p-c92d628ecb95fd10fc84e843, p-a1783c31a444c6e256d03d1e and p-d3e2c0b2088ecfe8d0048d03), whose only change is that § 2, 1° lists art. 32, § 2, first subparagraph, '1° tot en met 4°, 6° tot en met 10°, 12°, b), en 13°' instead of '1° tot en met 10°, 12°, b), 13° en 15°' (the emptied points 5° and 15° for environmental verifiers and coordinators); the technicians and companies named here stay in § 2, 1° and 3°, and §§ 4, 5 and 6 keep the same wording; the supervision-fee rows for the technicians, the airco-energy expert, drilling, refrigeration and fire-protection companies are unchanged in annex 18 from 1 January 2027 (passages p-f2b5304d36a608f087734456, p-00d07ed4a213e557406e873b, p-8fac6c71bf06a5331fd62132 and p-eeeb36bf7260f9a9679f5e85), which only drops the rows for environmental coordinators and verifiers; art. 55, § 2/2, keeps the same wording in the art. 55 version from 1 January 2027 (passages p-79cff4229780f473ec515fbb, p-5e66257c3c50671a5a39ea76, p-40af349db8ce4902ccd16f5e, p-92c93f871f810ae9ca235d5a and p-ee65ef8e6b5eb45aab9672b2), whose only changes are that § 2/1 no longer names the environmental coordinator of art. 6, 3°, a) and the two subparagraphs on re-recognition of environmental coordinators recognised on applications filed before 1 January 2016 or 2000 are gone. No successor proposition is needed because the quoted wording does not change.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; it does not establish that a company, worker or installation is covered, that anyone holds a valid recognition, or that anyone complies. Empty arrays do not establish the absence of conditions, exceptions or deadlines."]}
```

## lk-4d4b032b-5974-42d5-acf8-3308a46ce843

- inputSha256: `29f1a48f5ae0f1e5a80443943b1358d8b7de7c3bcffa67458bea8e0080636b14`
- dependencyDigests: `{}`
- passages: flemish-sewage-plant-discharge-decree-2014/p-29361e8d12a648e6f96c6f0a (context), flemish-sewage-plant-discharge-decree-2014/p-c19928d3461a2b074766f8d5 (cited), flemish-sewage-plant-discharge-decree-2014/p-e9b2d9d0210027c2d8f09d24 (context), flemish-sewage-plant-discharge-decree-2014/p-f156aafd38e30bb521f919cc (context), flemish-sewage-plant-discharge-decree-2014/p-022a43be5b3b959dfcef0457 (cited), flemish-sewage-plant-discharge-decree-2014/p-8c09f0add4ebabaaf3d0438d (context), flemish-sewage-plant-discharge-decree-2014/p-30714ca56bbea108fc0ca32f (context), flemish-sewage-plant-discharge-decree-2014/p-372b3947e7a60414a5d54bf8 (cited), flemish-sewage-plant-discharge-decree-2014/p-c194e50f0fa976b713d6fec6 (context), flemish-sewage-plant-discharge-decree-2014/p-53f2b9264b03920873ed8ea5 (context), flemish-sewage-plant-discharge-decree-2014/p-eafafcd57f1d64287f5463ef (cited), flemish-sewage-plant-discharge-decree-2014/p-bd6e5be734238273df198db7 (context), flemish-sewage-plant-discharge-decree-2014/p-e37d94f053dd73f3715687cc (cited), flemish-sewage-plant-discharge-decree-2014/p-8fcc48ad5361f301107abd27 (context), flemish-sewage-plant-discharge-decree-2014/p-5ee8901224f57ad2248b262d (context), flemish-sewage-plant-discharge-decree-2014/p-2329699ea5fd59e361793797 (cited), flemish-sewage-plant-discharge-decree-2014/p-3c46348ad5024d74adaee818 (context), flemish-integral-water-policy-decree-2018-codified/p-3b84570554dbd2835884b4b0 (context), flemish-integral-water-policy-decree-2018-codified/p-638b4e6340bf9254e701d353 (cited), flemish-integral-water-policy-decree-2018-codified/p-e00d013f49a9c02a4fff279b (cited), flemish-integral-water-policy-decree-2018-codified/p-1d07296aa7072abb39b834fb (cited), flemish-integral-water-policy-decree-2018-codified/p-1c113466c7756898300f6c66 (context), flemish-vlarem-ii-1995/p-d39c921b1966fad187a5c447 (context), flemish-vlarem-ii-1995/p-284b0a5087c1acc8ee9a0d63 (cited), flemish-vlarem-ii-1995/p-052c41a519fa0dac1bcb47a5 (context), flemish-vlarem-ii-1995/p-2d44f5903010f804aab1e814 (context), flemish-vlarem-ii-1995/p-3fafaac3c3276ca2d8722b8b (cited), flemish-vlarem-ii-1995/p-de0cff12491d34fb83946353 (context), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-7fc0aeceae4d5d3fa56e8cda (context), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-616080d736b9a0de54f47319 (cited), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-c71c1ef07d662b2559e980e2 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-4d4b032b-5974-42d5-acf8-3308a46ce843","kind":"obligation","title":"Site dewatering onto a public sewage treatment plant: under art. 2.6.2.1 of the integral water policy decree (codified 2018) the Vennootschap (nv Aquafin) concludes a sanitation contract with the operator at the operator's request or where the permit requires one, covering non-household waste water from dewatering ('bronbemaling') discharged into a public sewer connected to an operational treatment plant, for a period fixed in advance; under the Flemish government decree of 21 February 2014, arts. 1, 6, 9, 10, 22 and 25, a standard contract is available for dewatering, and the dewatering contract includes how the fee is calculated and contains a timetable agreed before the discharge; the start and end dates may be indicative, and the operator informs Aquafin of the actual start and end of the discharge at the latest 48 hours after each; the contract is void if the discharge starts without a valid timetable; the application must include the operator's details, the location, estimated flow, make and serial number of the flow meters, start and end dates and the acknowledgement of the dewatering notification, and the operator signs the contract proposal within 28 days on pain of nullity","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-sewage-plant-discharge-decree-2014","passageId":"p-c19928d3461a2b074766f8d5","versionId":"1380028","versionStart":"2019-01-01","quote":"18° de bronbemaling: bemaling die technisch noodzakelijk is voor de verwezenlijking van bouwkundige werken of de aanleg van openbare nutsvoorzieningen als vermeld in subrubriek 53.2 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e2","sourceId":"flemish-sewage-plant-discharge-decree-2014","passageId":"p-022a43be5b3b959dfcef0457","versionId":"1237944","versionStart":"2014-04-19","quote":"Er zijn minstens typecontracten beschikbaar voor permanente lozingen, tijdelijke lozingen en bronbemalingen."},{"id":"e3","sourceId":"flemish-sewage-plant-discharge-decree-2014","passageId":"p-372b3947e7a60414a5d54bf8","versionId":"1380030","versionStart":"2019-01-01","quote":"In geval van een bronbemaling bevat het saneringscontract de berekeningswijze van de vergoeding V, vermeld in artikel 2.6.2.1, § 3, van het decreet van 18 juli 2003."},{"id":"e4","sourceId":"flemish-sewage-plant-discharge-decree-2014","passageId":"p-eafafcd57f1d64287f5463ef","versionId":"1237948","versionStart":"2014-04-19","quote":"In geval van een lozing ten gevolge van een bronbemaling kan de begin- en einddatum indicatief aangegeven worden, waarbij de exploitant uiterlijk 48 uur na respectievelijk de start ende beëindiging van de lozing de nv Aquafin op de hoogte brengt van de werkelijke begin- en einddatum."},{"id":"e5","sourceId":"flemish-sewage-plant-discharge-decree-2014","passageId":"p-eafafcd57f1d64287f5463ef","versionId":"1237948","versionStart":"2014-04-19","quote":"Het tijdschema wordt in elk geval voorafgaand aan de lozing in overleg tussen de nv Aquafin en de exploitant opgesteld."},{"id":"e6","sourceId":"flemish-sewage-plant-discharge-decree-2014","passageId":"p-eafafcd57f1d64287f5463ef","versionId":"1237948","versionStart":"2014-04-19","quote":"Het saneringscontract is van rechtswege nietig als de lozing aangevat wordt zonder een geldig tijdschema. In elk geval blijft de verbrekingsvergoeding verschuldigd."},{"id":"e7","sourceId":"flemish-sewage-plant-discharge-decree-2014","passageId":"p-e37d94f053dd73f3715687cc","versionId":"1380032","versionStart":"2019-01-01","quote":"De exploitant richt een aanvraag om een saneringscontract te sluiten aan de nv Aquafin."},{"id":"e8","sourceId":"flemish-sewage-plant-discharge-decree-2014","passageId":"p-e37d94f053dd73f3715687cc","versionId":"1380032","versionStart":"2019-01-01","quote":"In geval van een bronbemaling worden minstens de volgende documenten of gegevens bij de aanvraag gevoegd:\n1° de naam, het adres, het telefoonnummer en, in voorkomend geval, de btw-gegevens van de (maatschappelijke zetel van de) exploitant;\n2° de locatie, het geschatte debiet, het merk- en serienummer van de debietmeters;\n3° de start- en einddatum van de bronbemaling;\n4° de aktename van de melding van de bronbemaling."},{"id":"e9","sourceId":"flemish-sewage-plant-discharge-decree-2014","passageId":"p-2329699ea5fd59e361793797","versionId":"1237963","versionStart":"2014-04-19","quote":"Uiterlijk achtentwintigdagen na de ontvangst van het contractvoorstel, vermeld in artikel 23, tweede lid, en in artikel 24, tweede en vierde lid, ondertekent de exploitant het contractvoorstel en legt het ondertekende saneringscontract voor aan de nv Aquafin via een kennisgeving, op straffe van nietigheid."},{"id":"e10","sourceId":"flemish-integral-water-policy-decree-2018-codified","passageId":"p-638b4e6340bf9254e701d353","versionStart":"2023-01-23","quote":"De Vennootschap sluit in het kader van de aan haar toevertrouwde taken, vermeld in artikel 2.6.1.1.1., §2, en onder toezicht van de Vlaamse Milieumaatschappij, een saneringscontract met de exploitant op vraag van de exploitant zelf of wanneer dit als bijzondere voorwaarde in haar lozings- of omgevingsvergunning werd opgenomen en de exploitant aldus verplicht is een saneringscontract te sluiten."},{"id":"e11","sourceId":"flemish-integral-water-policy-decree-2018-codified","passageId":"p-638b4e6340bf9254e701d353","versionStart":"2023-01-23","quote":"Het saneringscontract heeft betrekking op de sanering van het geloosde afvalwater dat afkomstig is uit de normale bedrijfsactiviteiten, vermeld in de omgevings- of lozingsvergunning of dat afkomstig is uit een bronbemaling waarvoor een schriftelijke toelating van de Vennootschap verkregen werd overeenkomstig artikel 5.53.6.1.1, §2, van titel II van het Vlarem."},{"id":"e12","sourceId":"flemish-integral-water-policy-decree-2018-codified","passageId":"p-638b4e6340bf9254e701d353","versionStart":"2023-01-23","quote":"De lozing kan permanent of tijdelijk van aard zijn, maar vindt steeds plaats gedurende een op voorhand vastgelegde periode en is niet het gevolg van een calamiteit als vermeld in artikel 2.6.2.2., §1, tweede lid."},{"id":"e13","sourceId":"flemish-integral-water-policy-decree-2018-codified","passageId":"p-e00d013f49a9c02a4fff279b","versionStart":"2023-01-23","quote":"§2. Het afvalwater dat het voorwerp uitmaakt van dit saneringscontract:\n1° is niet afkomstig uit huishoudelijke activiteiten."},{"id":"e14","sourceId":"flemish-integral-water-policy-decree-2018-codified","passageId":"p-e00d013f49a9c02a4fff279b","versionStart":"2023-01-23","quote":"2° en wordt geloosd in:\na) een openbare riolering aangesloten op een operationele openbare rioolwaterzuiveringsinstallatie;\nb) een operationele openbare rioolwaterzuiveringsinstallatie via een bestaande privaatrechtelijke of ten laste van de vergunde exploitant aan de Vennootschap voor uitvoering opgedragen toevoerleiding;"},{"id":"e15","sourceId":"flemish-integral-water-policy-decree-2018-codified","passageId":"p-e00d013f49a9c02a4fff279b","versionStart":"2023-01-23","quote":"3° en maakt het voorwerp uit van een omgevings- of lozingsvergunning of een schriftelijke toelating van de Vennootschap voor het lozen van water afkomstig van een bronbemaling overeenkomstig artikel 5.53.6.1.1, §2, van titel II van het Vlarem."},{"id":"e16","sourceId":"flemish-integral-water-policy-decree-2018-codified","passageId":"p-1d07296aa7072abb39b834fb","versionStart":"2023-01-23","quote":"2° de meldingsprocedure voor de lozing;\n3° een tijdschema van de geplande lozing en de vuilvrachten die conform de vergunning verwerkt kunnen worden;\n4° voor lozingen ten gevolge van een bronbemaling de wijze waarop de vergoeding V berekend wordt."},{"id":"e17","sourceId":"flemish-vlarem-ii-1995","passageId":"p-284b0a5087c1acc8ee9a0d63","versionStart":"2025-04-08","quote":"De bepalingen van deze onderafdeling zijn van toepassing op de activiteiten, vermeld in subrubriek 53.2 van de indelingslijst."},{"id":"e18","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3fafaac3c3276ca2d8722b8b","versionStart":"2025-04-08","quote":"Volumes groter dan 10 m³ per uur mogen alleen geloosd worden in een openbare riolering die is aangesloten op een rioolwaterzuiveringsinstallatie, na de uitdrukkelijke toelating van de exploitant van die installatie."},{"id":"e19","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-616080d736b9a0de54f47319","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"53.2. | bemaling die technisch noodzakelijk is voor de verwezenlijking van werken of de aanleg van nutsvoorzieningen, allebei met inbegrip van het weer in de ondergrond brengen van bemalingswater en het nuttige gebruik tot maximaal 5000 m³ bemalingswater per jaar:\n53.2. | 1° | | met een netto opgepompt volume per IIOA van maximaal 30.000 m3 | | | | | 3"},{"id":"e20","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-616080d736b9a0de54f47319","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"53.2. | 2° | | met een netto opgepompt volume per IIOA van meer dan 30.000 m3 en maximaal 180.000 m³, en\n53.2. | 2° | | a) | | | | de verlaging van het grondwaterpeil wordt beperkt tot maximaal vier meter onder het maaiveld, en\n53.2. | 2° | | | | | | 1° het netto opgepompt volume per dag bedraagt maximaal 1000 m³; | 3\n53.2. | 2° | | | | | | 2° het netto opgepompt volume per dag bedraagt meer dan 1000 m³; | 2 | W, T | N\n53.2. | 2° | | b) | | | | de verlaging van het grondwaterpeil bedraagt minstens voor een deel van de bemaling meer dan vier meter onder het maaiveld | 2 | W, T | N\n| 3° | | met een netto opgepompt volume per IIOA van meer dan 180.000 m³ | | | | | 1 | W, T | N"},{"id":"e21","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-616080d736b9a0de54f47319","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"De hierna vermelde inrichtingen die buiten beschermingszone type III liggen zijn niet ingedeeld:"},{"id":"e22","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-616080d736b9a0de54f47319","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"d. een bemaling die technisch noodzakelijk is voor de volledige verwezenlijking van werken of de aanleg van nutsvoorzieningen, of die uitgevoerd wordt in het kader van een archeologisch vooronderzoek als vermeld in en conform het Onroerenderfgoeddecreet van 12 juli 2013, met inbegrip van het opnieuw in de ondergrond brengen van bemalingswater, met een opgepompt debiet van minder dan 1000 m³ per dag en minder dan 10.000 m³ per jaar en een verlaging van het grondwaterpeil tot maximaal vier meter onder het maaiveld gedurende een periode van maximaal veertien dagen na de opstart van de bemaling."}],"actor":{"text":"The operator ('exploitant') of site dewatering for building or utility works whose water is discharged onto a public sewage treatment plant under a sanitation contract with nv Aquafin (the 'Vennootschap'), which concludes the contract under the supervision of the Flemish Environment Agency (VMM).","evidenceIds":["e1","e7","e10"]},"action":{"text":"Applies to Aquafin with the listed documents, agrees the timetable before the discharge, signs the contract proposal in time and reports the actual start and end of the discharge within 48 hours of each.","evidenceIds":["e7","e8","e5","e9","e4"]},"conditions":[{"text":"A sanitation contract is concluded at the operator's own request, or because the discharge or environmental permit imposes it as a special condition. It covers waste water from normal business activities named in the permit, or from dewatering for which the Vennootschap gave written consent under VLAREM II art. 5.53.6.1.1, § 2; the discharge may be permanent or temporary but always takes place during a period fixed in advance and is not the result of a calamity.","evidenceIds":["e10","e11","e12"]},{"text":"The contracted waste water is not from household activities, is discharged into a public sewer connected to an operational public treatment plant (or directly into such a plant through a supply pipe, or into a sewer whose connection is planned in the zoning plan), and is covered by a permit or by the Vennootschap's written consent for discharging dewatering water. The contract contains at least the notification procedure for the discharge, a timetable of the planned discharge and, for dewatering, how the fee V is calculated.","evidenceIds":["e13","e14","e15","e16"]},{"text":"'Bronbemaling' is dewatering technically needed to carry out building works or to lay public utilities, as in sub-rubric 53.2 of the classification list; standard contracts exist for it, and its contract includes how the fee V is calculated.","evidenceIds":["e1","e2","e3"]},{"text":"The application contains at least: name, address, telephone number and, where applicable, VAT details of the operator; location, estimated flow and make and serial number of the flow meters; start and end date; the acknowledgement of the dewatering notification.","evidenceIds":["e8"]},{"text":"In VLAREM II as it reads since 8 April 2025, subsection 5.53.6.1 applies to sub-rubric 53.2 dewatering, and dewatering water above 10 m³ per hour may be discharged into a public sewer connected to a treatment plant only with the express consent of that plant's operator.","evidenceIds":["e17","e18"]}],"exceptions":[{"text":"None stated, but the contract is void by law if the discharge starts without a valid timetable; the termination fee remains due.","evidenceIds":["e6"]}],"timing":[{"text":"The timetable is drawn up with Aquafin before the discharge; for dewatering the start and end dates may be indicative, and Aquafin is told the actual start and end at the latest 48 hours after each.","evidenceIds":["e4","e5"]},{"text":"The operator signs the contract proposal and returns it to Aquafin within 28 days of receiving it, on pain of nullity.","evidenceIds":["e9"]}],"quantities":[{"text":"Sub-rubric 53.2 (annex 1, version from 3 November 2026, Codex article version 1553171): a net pumped volume per IIOA of at most 30,000 m³ is class 3 (notification); more than 30,000 up to 180,000 m³ is class 3 where the water table is lowered to at most 4 m below ground level and at most 1,000 m³ a day is pumped, otherwise class 2; more than 180,000 m³ is class 1. Outside protection zone type III, dewatering technically needed for works or utilities of less than 1,000 m³ a day and less than 10,000 m³ a year, lowering the water table to at most 4 m below ground level during at most 14 days after the start, is not classified.","evidenceIds":["e19","e20","e21","e22"]}],"limitations":["Phase-2 follow-up of research batch P1-077 (rb-b40045c2fd9392c3225dc356), 9 December 2026, written from texts archived after the batch's first pass; see docs/legal-knowledge/research-results/p1-077.md.","Source: flemish-sewage-plant-discharge-decree-2014 (Codex Vlaanderen WetgevingDocument 1023994, numac 2014035342), archived from Codex on 9 December 2026. Codex shows arts. 6, 10 and 25 in versions from 19 April 2014 and arts. 1, 9 and 22 in versions from 1 January 2019, with no future version. A consolidation is not the Official Gazette: the Gazette texts were not read. Art. 2.6.2.1 of the integral water policy decree is quoted from flemish-integral-water-policy-decree-2018-codified (Codex Vlaanderen WetgevingDocument 1030008, the decree of 18 July 2003 as coordinated on 15 June 2018, numac 201815130), in its version from 23 January 2023 with no end date when saved on 10 December 2026; this too is a consolidation. VLAREM II arts. 5.53.6.1.1 and 5.53.6.1.3 are quoted from flemish-vlarem-ii-1995 (versions from 8 April 2025) and rubric 53 from flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03 (version from 3 November 2026 to 25 September 2027). The industrial emissions decree of 1 October 2026 (art. 41, 198° to 200°) changed in rubric 53 only sub-rubric 53.3 (a cross-reference), 53.9 (repealed) and 53.11 (column 6), not the exceptions or sub-rubric 53.2; the next version, from 26 September 2027 (flemish-vlarem-ii-annex-1-rubrics-46-56-2027-09-26), changes only sub-rubric 53.3 and leaves the rubric 53 exceptions and sub-rubric 53.2 quoted here word for word the same.","Cross-reference conflict, unsettled (documentation only). Art. 2.6.2.1 §§ 1 and 2 (version from 23 January 2023) tie the dewatering contract to a written consent of the Vennootschap given 'overeenkomstig artikel 5.53.6.1.1, §2' of VLAREM II. Since 8 April 2025 art. 5.53.6.1.1 has a single paragraph, the scope sentence, and no § 2; the consent rule now in VLAREM II is art. 5.53.6.1.3, § 5, second subparagraph, which requires the express consent of the treatment plant's operator for more than 10 m³ per hour discharged into a public sewer connected to a treatment plant. Reading A: the decree's reference is to be read as pointing to that successor rule, so a dewatering contract covers water discharged with the plant operator's consent (in practice above 10 m³ per hour). Reading B: the reference points to a paragraph that no longer exists, so for dewatering the contract rests only on the operator's request or a permit condition (§ 1, first subparagraph) and the permit route of § 2, 3°. The saved texts do not settle which applies, and the wording of no earlier version of art. 5.53.6.1.1 is archived: the saved decree of 23 December 2011 (flemish-environment-technical-update-decree-2011-12-23, art. 136, passage p-7dbbf3ce0b9ecd5981b701fa) repeals § 1 of that article from 31 March 2012, which shows that the article then had more than one paragraph but not what § 2 said; neither reading is chosen here. It is documentation only because no Flie behaviour depends on it: the contract reference and the 48-hour reminder are office data. Which dewatering discharges need a contract in practice is for the company to confirm with Aquafin. The dewatering notification itself (rubric 53.2) and the general dewatering discharge rules of VLAREM II (see lk-5875fe4f and lk-c6609597) are separate. The acknowledgement of the notification required by art. 22 exists only for class 3 dewatering; for class 2 or 1 dewatering there is a permit instead, and dewatering not classified under exception d. has neither; what such an application includes instead is not stated in the passages. Who is the 'exploitant' of site dewatering (the contractor, the developer or the client) is not settled by the passages.","Art. 10 reads 'de start ende beëindiging' (sic); the quote keeps the source spelling. The 48-hour period is counted from the actual start and the actual end; calendar or working hours are not specified.","For Flie: a site with dewatering could carry, as office data, the contract reference and a reminder to report the actual start and end to Aquafin within 48 hours, off by default under Company choices; Flie must not send the report or claim it was made unless the company records it.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-5f0224b1-74cd-40f7-9e91-be89ad6376f2

- inputSha256: `6581f3a2477009e3b1f8708d0a3764f275e373f07e5200b7ba614545a093b279`
- dependencyDigests: `{}`
- passages: flemish-vlarel-2010/p-90bb5697c77a526a3d608f02 (context), flemish-vlarel-2010/p-f6c6164ef053fcbf5348a2cc (cited), flemish-vlarel-2010/p-249bc6a48b44d16b96006a10 (context), flemish-vlarel-2010/p-841d56a1f20c4cf7b72c1a7b (context), flemish-vlarel-2010/p-9f4d0be9119fdb71d977fa93 (cited), flemish-vlarel-2010/p-78a9dbd97cd93248c61dad91 (context), flemish-vlarem-ii-1995/p-37ed6edf26a1bee103b19837 (context), flemish-vlarem-ii-1995/p-fa8179b1028bdebef5ca8ad2 (cited), flemish-vlarem-ii-1995/p-6801b64f63f57aeeec3b6f4c (context), flemish-vlarel-2010/p-83e16c23e7ac83f2788a7f4f (context), flemish-vlarel-2010/p-210680f2eccc32b92194e441 (cited), flemish-vlarel-2010/p-c46f0930d183e4fce62e0d72 (context), flemish-vlarem-ii-1995/p-fbde868f384bd1aa340a49c3 (context), flemish-vlarem-ii-1995/p-9560cc6c4357d024c490cfce (cited)

```json
{"schemaVersion":"1.1.0","id":"lk-5f0224b1-74cd-40f7-9e91-be89ad6376f2","kind":"definition","title":"VLAREL art. 6, 1°, c), and art. 11, 1°, with VLAREM II art. 1.3.1.1, § 2 (environmental expert in the discipline noise and vibration): the recognition is held by a natural person for one or both subdomains — noise: acoustic investigations, drawing up and supervising remediation plans under VLAREM II annexes 4.5.2 and 4.5.3, and testing or checking devices and installations that can cause noise or are meant to measure it or remedy its nuisance, optionally also noise-damping or absorbing devices; vibration: vibration measurements, remediation plans and testing devices that cause vibrations or measure or remedy them; for acoustic investigations and remediation plans required by VLAREM II environmental or permit conditions, VLAREM II means an expert recognised in the subdomain noise","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-bc1cc87f-bd32-45b6-8923-1029dd054ccc"],"evidence":[{"id":"e1","sourceId":"flemish-vlarel-2010","passageId":"p-f6c6164ef053fcbf5348a2cc","versionStart":"2026-01-01","versionEnd":"2026-12-10","quote":"c) milieudeskundige in de discipline geluid en trillingen, vermeld in artikel 1.3.1.1, § 2, van titel II van het VLAREM, met betrekking tot een van de deeldomeinen of voor beide :"},{"id":"e2","sourceId":"flemish-vlarel-2010","passageId":"p-f6c6164ef053fcbf5348a2cc","versionStart":"2026-01-01","versionEnd":"2026-12-10","quote":"a. het uitvoeren van akoestische onderzoeken, het opstellen en begeleiden van saneringsplannen volgens de bijlagen 4.5.2 en 4.5.3 van titel II van het VLAREM en het beproeven of controleren van apparaten en inrichtingen die lawaai kunnen veroorzaken, die bestemd zijn om het lawaai te meten of de hinder ervan te verhelpen;"},{"id":"e3","sourceId":"flemish-vlarel-2010","passageId":"p-f6c6164ef053fcbf5348a2cc","versionStart":"2026-01-01","versionEnd":"2026-12-10","quote":"b. optioneel, het beproeven of controleren van apparaten en inrichtingen die bestemd zijn om het lawaai te dempen of op te slorpen;"},{"id":"e4","sourceId":"flemish-vlarel-2010","passageId":"p-f6c6164ef053fcbf5348a2cc","versionStart":"2026-01-01","versionEnd":"2026-12-10","quote":"2) trillingen, voor het uitvoeren van trillingsmetingen, het opstellen en begeleiden van saneringsplannen en het beproeven of controleren van apparaten en inrichtingen die trillingen kunnen veroorzaken, die bestemd zijn om trillingen te meten of de hinder ervan te verhelpen;"},{"id":"e5","sourceId":"flemish-vlarel-2010","passageId":"p-9f4d0be9119fdb71d977fa93","versionStart":"2013-05-03","quote":"De hierna vermelde bijzondere erkenningsvoorwaarden gelden voor een milieudeskundige in de discipline geluid en trillingen, vermeld in artikel 6, 1°, c) :\n1° een natuurlijke persoon zijn;"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-fa8179b1028bdebef5ca8ad2","versionStart":"2019-04-01","quote":"wordt met een milieudeskundige in de discipline geluid en trillingen bedoeld : een milieudeskundige in de discipline geluid en trillingen, deeldomein geluid, erkend volgens het besluit van de Vlaamse Regering van 19 november 2010"},{"id":"e7","sourceId":"flemish-vlarel-2010","passageId":"p-210680f2eccc32b92194e441","versionStart":"2013-05-03","quote":"Die erkenning geldt niet voor het opstellen en begeleiden van saneringsplannen als vermeld bijlage 4.5.3 van titel II van het VLAREM."},{"id":"e8","sourceId":"flemish-vlarel-2010","passageId":"p-f6c6164ef053fcbf5348a2cc","versionStart":"2026-01-01","versionEnd":"2026-12-10","quote":"ART. 6. (vanaf 2026-01-01 tot 2026-12-10)"},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9560cc6c4357d024c490cfce","versionStart":"2019-04-01","quote":"ART. 1.3.1.1. (vanaf 2019-04-01)"}],"actor":{"text":"An environmental expert in the discipline noise and vibration recognised under VLAREL art. 6, 1°, c), who must be a natural person.","evidenceIds":["e1","e5"]},"action":{"text":"Is recognised for the subdomain noise (acoustic investigations, remediation plans under VLAREM II annexes 4.5.2 and 4.5.3, testing or checking noise-causing and noise-measuring or nuisance-remedying devices), the subdomain vibration (vibration measurements, remediation plans, testing vibration-causing and vibration-measuring or remedying devices), or both.","evidenceIds":["e1","e2","e4"]},"conditions":[{"text":"Testing or checking noise-damping or noise-absorbing devices is an optional part of the noise subdomain.","evidenceIds":["e3"]},{"text":"Where VLAREM II environmental or permit conditions require acoustic investigations or remediation plans, the expert meant is one recognised in the subdomain noise.","evidenceIds":["e6"]}],"exceptions":[{"text":"Bodies recognised under the royal decree of 2 April 1974 are recognised within the noise subdomain for testing and checking devices only, not for drawing up and supervising remediation plans under VLAREM II annex 4.5.3 (VLAREL art. 91, § 2).","evidenceIds":["e7"]}],"timing":[{"text":"Art. 6 wording from 1 January to 10 December 2026; VLAREM II art. 1.3.1.1 wording from 1 April 2019.","evidenceIds":["e8","e10"]}],"limitations":["Source: VLAREL (Flemish Government decree of 19 November 2010, Numac 2011035078), Codex Vlaanderen consolidated text archived on 9 December 2026 (SHA-256 a93b4ad3…8bb27f), plain text without version IDs; each article heading gives the start (and, where shown, the end) date of the archived wording. Amendments after the archive date and the authentic Belgian Official Gazette text were not checked.","Evidence also from the consolidated VLAREM II copy (flemish-vlarem-ii-1995, SHA-256 1acee144…dedbe744c, version of art. 1.3.1.1 from 1 April 2019). Whether a construction site, a crushing installation or another activity of the company needs an acoustic investigation or vibration measurement depends on VLAREM II chapter 4.5, sectoral conditions, the permit or municipal rules, none of which were read for this proposition.","The special recognition conditions of art. 11, 2°-3° (degree, three or five years of experience, training on annex 9 topics) and the transitional art. 91, § 1, were read but not restated because they bind the expert, not the company hiring it.","Part B reading (recognitions a construction company hires or meets rather than holds): the duty rests on the recognised laboratory or expert, not on the company that hires it. Flie may record the name, recognition number and report the company enters and show the company's own unvalidated entry, but must not mark a laboratory or expert as recognised, compliant or suitable on that basis.","Successor wording (checked 10 December 2026 in the same saved Codex copy): art. 6, 1°, c), keeps the same wording in the art. 6 version from 11 to 31 December 2026 (passages p-2c1c256e6620333a0ccd02fe, p-9b5e68cee2f72f0f9e49c5c4, p-6c68374504d9888f251e54f2, p-adf5222c998169ea3903e6c8 and p-0783415fc995ea87fa41d188) and in the art. 6 version from 1 January 2027 (passages p-d62194cccf309d6badd7ce17, p-90dca65d0595dbe20a64e255, p-8cf2fac7aba6445c6e654217, p-ae87c213ab2f86a7df251f40 and p-62eea6bc0b13542b0a4da616); the only changes to art. 6 in those versions are point 5°, b) (air laboratory, new legal basis from 11 December 2026), point 3° (environmental coordinators and verifiers, without content from 1 January 2027) and the reference in point 4°, a) (from 1 January 2027). No successor proposition is needed because the quoted wording does not change.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; it does not establish that a company, site, installation or person is covered, that a laboratory or expert is recognised, nor that anyone complies. Empty arrays do not establish the absence of conditions, exceptions or deadlines."]}
```

## lk-6730e5c5-2edd-4a33-a6f4-4cde93fe18f7

- inputSha256: `448632f259efe3448a332b05858b839483e14355a10074b7dbf9c579ab75e34c`
- dependencyDigests: `{}`
- passages: flemish-traffic-regulation-government-decree-2024-07-19/p-e2bbb6811dbf33a7c42fe427 (context), flemish-traffic-regulation-government-decree-2024-07-19/p-6a3ffd3cfd288f888e55db54 (cited), flemish-traffic-regulation-government-decree-2024-07-19/p-85e18185c3a0ba600d89bf96 (context), flemish-traffic-regulation-government-decree-2024-07-19/p-b5f39022c3539bebdd0f242a (cited), flemish-traffic-regulation-government-decree-2024-07-19/p-da66ec27b48244ef0bde6917 (cited), flemish-traffic-regulation-government-decree-2024-07-19/p-5266f9d7f33372debb099edc (context), flemish-traffic-regulation-government-decree-2024-07-19/p-50ca62741d7cd66cc20924e6 (context), flemish-traffic-regulation-government-decree-2024-07-19/p-2afff791fdb8f0231bc4a29d (context), flemish-traffic-regulation-government-decree-2024-07-19/p-a4b8549961f39363b14fa27b (cited), flemish-traffic-regulation-government-decree-2024-07-19/p-c12b76eeef1db2c3541c1135 (context), flemish-traffic-regulation-government-decree-2024-07-19/p-6668cd77f0620334ac99112c (context), flemish-traffic-regulation-government-decree-2024-07-19/p-744580074a94b9e2d2a27771 (cited), flemish-traffic-regulation-government-decree-2024-07-19/p-ef7342bb6ef4a67ffe9c3007 (cited), flemish-traffic-regulation-government-decree-2024-07-19/p-12aea6a5af80fb8c9fb45508 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-6730e5c5-2edd-4a33-a6f4-4cde93fe18f7","kind":"deadline","title":"Flemish traffic regulation (government decree of 19 July 2024) arts. 1, 2, 61 and 62: the decree applies within the Flemish Region to traffic on and use of the public road, repeals the Road Code of 1 December 1975 (repealed at the same time by the federal government and the regions) and enters into force on 1 June 2027 under art. 62 as amended by the decree of 26 June 2026, although the document header still states 1 September 2026; it is read together with the federal royal decree of 3 June 2024 on the Code of the public road, whose definitions it uses","jurisdiction":"BE-VLG","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-6a3ffd3cfd288f888e55db54","quote":"Publicatie: 20 september 2024"},{"id":"e2","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-6a3ffd3cfd288f888e55db54","quote":"Inwerkingtreding : 1 september 2026"},{"id":"e3","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-da66ec27b48244ef0bde6917","quote":"Art. 62.Dit besluit treedt in werking op [1 1 juni 2027]1."},{"id":"e4","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-da66ec27b48244ef0bde6917","quote":"(1)<BVR 2026-06-26/11, art. 1, 002; Inwerkingtreding : 20-07-2026>"},{"id":"e5","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-b5f39022c3539bebdd0f242a","quote":"Art. 61. Het koninklijk besluit van 1 december 1975 houdende algemeen reglement op de politie van het wegverkeer en van het gebruik van de openbare weg wordt opgeheven."},{"id":"e6","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-a4b8549961f39363b14fa27b","quote":"- Het koninklijk besluit van 1 december 1975 houdende het algemeen reglement op de politie van het wegverkeer en van het gebruik van de openbare weg wordt gelijktijdig opgeheven door de federale overheid en de gewesten."},{"id":"e7","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-a4b8549961f39363b14fa27b","quote":"- Dit besluit moet worden gelezen in samenhang met het koninklijk besluit van 3 juni 2024 betreffende de Code van de openbare weg. Beide teksten zijn complementair."},{"id":"e8","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-744580074a94b9e2d2a27771","quote":"Artikel 1. Dit besluit geldt binnen het Vlaamse Gewest voor het verkeer op de openbare weg en het gebruik ervan."},{"id":"e9","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-ef7342bb6ef4a67ffe9c3007","quote":"Met uitzondering van de begrippen, vermeld in het eerste lid, hebben de begrippen in dit besluit de betekenis, vermeld in het koninklijk besluit van 3 juni 2024."}],"actor":{"text":"Road users in the Flemish Region, including a company's drivers, vehicles and works on the public road.","evidenceIds":["e8"]},"action":{"text":"Apply the Flemish traffic regulation, together with the federal Code of the public road, from its entry into force in place of the 1975 Road Code.","evidenceIds":["e3","e5","e6","e7"]},"conditions":[{"text":"Applies within the Flemish Region to traffic on, and use of, the public road.","evidenceIds":["e8"]},{"text":"Terms not defined in art. 2 take the meaning given in the royal decree of 3 June 2024.","evidenceIds":["e9"]}],"timing":[{"text":"Published in the Belgian Official Gazette on 20 September 2024.","evidenceIds":["e1"]},{"text":"Entry into force 1 June 2027 (art. 62, date inserted by the decree of 26 June 2026, itself in force 20 July 2026); the header's 1 September 2026 was not updated.","evidenceIds":["e2","e3","e4"]}],"limitations":["Archived Justel consolidation of the Flemish government decree of 19 July 2024 establishing the Flemish traffic regulation (Gazette 20 September 2024, text updated to 10 July 2026; SHA-256 2edd9dd4…). The extraction replaces some characters (§, °, ë) with a replacement character; the quotations keep it. Art. 62, as amended by the decree of 26 June 2026, sets entry into force on 1 June 2027, while the document header still reads 1 September 2026; on 9 December 2026 this rule is read as not yet in force, and the 1975 Road Code applies until then. Not verified against the Belgian Official Gazette.","The regional register (REG-21d350fa) already notes the 1 June 2027 date and that the federal, Brussels and Walloon texts start the same day; the federal royal decree of 3 June 2024 is not part of this source.","Until 1 June 2027 any display in Flie should keep citing the rules in force (the 1975 Road Code) and show the Flemish articles as coming rules.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-76bd7e3a-4248-47d2-8ec3-4581a917598c

- inputSha256: `c8edc778ed46adfcdd5063a456add34261b69c1682d479b75fa5aafbd429f426`
- dependencyDigests: `{}`
- passages: flemish-unnavigable-watercourses-act-1967-12-28/p-047e7d135d255598b84e83cf (context), flemish-unnavigable-watercourses-act-1967-12-28/p-de5c51e0c0605746399fec02 (cited), flemish-unnavigable-watercourses-act-1967-12-28/p-e6f5412354b98af84ee298fa (context), flemish-unnavigable-watercourses-act-1967-12-28/p-aab14f4acf0f5304824a15c7 (context), flemish-unnavigable-watercourses-act-1967-12-28/p-f9cefbd18e93a914646d70d0 (cited), flemish-unnavigable-watercourses-act-1967-12-28/p-7ae35afb6a4c23ccab2f15de (context), flemish-unnavigable-watercourses-act-1967-12-28/p-3b5b94350d786823fee390cb (cited), flemish-unnavigable-watercourses-act-1967-12-28/p-f74188696ddc3e9eb3beb0f7 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-76bd7e3a-4248-47d2-8ec3-4581a917598c","kind":"obligation","title":"Law of 28 December 1967 on unnavigable watercourses, art. 12 (Codex Vlaanderen version from 20 July 2024): persons other than the competent water manager may carry out improvement works (inrichtingswerken) or other works on, over or under an unnavigable watercourse only after obtaining an authorisation (machtiging) of the competent water manager; a favourable advice of the water manager on an application for an environmental permit for urban-development acts or for subdividing land counts as that authorisation if its conditions are imposed in the permit","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-unnavigable-watercourses-act-1967-12-28","passageId":"p-de5c51e0c0605746399fec02","versionId":"1510279","versionStart":"2024-07-20","quote":"§ 1. Andere personen dan de bevoegde waterbeheerder mogen alleen inrichtingswerken of andere werken aan, over of onder de waterloop uitvoeren nadat ze daarvoor een machtiging van de bevoegde waterbeheerder hebben gekregen."},{"id":"e2","sourceId":"flemish-unnavigable-watercourses-act-1967-12-28","passageId":"p-de5c51e0c0605746399fec02","versionId":"1510279","versionStart":"2024-07-20","quote":"De machtiging kan voorwaarden opleggen om de vermelde werken in overeenstemming te brengen met de vereisten uit het eerste lid."},{"id":"e3","sourceId":"flemish-unnavigable-watercourses-act-1967-12-28","passageId":"p-de5c51e0c0605746399fec02","versionId":"1510279","versionStart":"2024-07-20","quote":"Als de bevoegde waterbeheerder een gunstig advies uitbrengt in het kader van de aanvraag van een omgevingsvergunning voor stedenbouwkundige handelingen of voor het verkavelen van gronden, geldt dat als machtiging als de eventuele voorwaarden waarvan het gunstige advies afhankelijk wordt gemaakt, in de vergunning in kwestie worden opgelegd."},{"id":"e4","sourceId":"flemish-unnavigable-watercourses-act-1967-12-28","passageId":"p-de5c51e0c0605746399fec02","versionId":"1510279","versionStart":"2024-07-20","quote":"De waterbeheerder oefent toezicht uit op de uitvoering van de werken zodat die verlopen volgens de afgeleverde machtiging en vergunningen."},{"id":"e5","sourceId":"flemish-unnavigable-watercourses-act-1967-12-28","passageId":"p-f9cefbd18e93a914646d70d0","versionId":"1454890","versionStart":"2022-09-26","quote":"8. inrichtingswerken: de werken voor de aanleg of wijziging van de bedding, de oever, het tracé, de waterkerings- en de waterbeheersingsconstructies die zich op of langs de waterloop bevinden;"},{"id":"e6","sourceId":"flemish-unnavigable-watercourses-act-1967-12-28","passageId":"p-f9cefbd18e93a914646d70d0","versionId":"1454890","versionStart":"2022-09-26","quote":"1. Onbevaarbare waterlopen: de rivieren en beken welke door de regering niet bij de bevaarbare waterlopen gerangschikt zijn, stroomafwaarts van het punt waarop hun waterbekken ten minste 100 hectare bedraagt."},{"id":"e7","sourceId":"flemish-unnavigable-watercourses-act-1967-12-28","passageId":"p-3b5b94350d786823fee390cb","versionId":"1504051","versionStart":"2024-06-15","quote":"Het beroep, vermeld in het tweede lid, moet ingesteld worden binnen zestig dagen vanaf de derde dag nadat de bestreden beslissing naar hen is gestuurd of nadat ze er op een andere manier kennis van hebben genomen, door:"},{"id":"e8","sourceId":"flemish-unnavigable-watercourses-act-1967-12-28","passageId":"p-3b5b94350d786823fee390cb","versionId":"1504051","versionStart":"2024-06-15","quote":"4° de aanvrager van de machtiging, vermeld in artikel 12, § 1, eerste lid, en artikel 23ter, §2, tweede lid."},{"id":"e9","sourceId":"flemish-unnavigable-watercourses-act-1967-12-28","passageId":"p-3b5b94350d786823fee390cb","versionId":"1504051","versionStart":"2024-06-15","quote":"Als de machtiging, vermeld in artikel 12 en 23ter, §2, tweede lid, wordt geïntegreerd in de omgevingsvergunning voor stedenbouwkundige handelingen, vervallen de beroepsmogelijkheden, vermeld in het tweede en derde lid."},{"id":"e10","sourceId":"flemish-unnavigable-watercourses-act-1967-12-28","passageId":"p-de5c51e0c0605746399fec02","versionId":"1510279","versionStart":"2024-07-20","quote":"De werken mogen de verwezenlijking van de goedgekeurde stroomgebiedbeheerplannen niet verhinderen en moeten verenigbaar zijn met de doelstellingen, vermeld in artikel 1.2.2 van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018."},{"id":"e11","sourceId":"flemish-unnavigable-watercourses-act-1967-12-28","passageId":"p-3b5b94350d786823fee390cb","versionId":"1504051","versionStart":"2024-06-15","quote":"kan bij de Vlaamse Regering beroep ingesteld worden tegen de beslissingen die genomen zijn met toepassing van artikel 3, § 1, en artikel 4, 8, 9, 12 en 23ter, §2, tweede lid."},{"id":"e12","sourceId":"flemish-unnavigable-watercourses-act-1967-12-28","passageId":"p-f9cefbd18e93a914646d70d0","versionId":"1454890","versionStart":"2022-09-26","quote":"Waterlopen, geclassificeerd met toepassing van artikel 4 en artikel 4bis, worden geacht deel uit te maken van de onbevaarbare waterlopen;"}],"actor":{"text":"Anyone other than the competent water manager who carries out works on, over or under an unnavigable watercourse, for example a construction company working on a bank, culvert or crossing.","evidenceIds":["e1"]},"action":{"text":"Must obtain an authorisation of the competent water manager before carrying out the works; the water manager supervises the execution against the authorisation and permits.","evidenceIds":["e1","e4"]},"conditions":[{"text":"The works are improvement works (works to construct or change the bed, bank, course, or water-retaining and water-control structures on or along the watercourse) or other works on, over or under the watercourse.","evidenceIds":["e1","e5"]},{"text":"An unnavigable watercourse is a river or brook not classified as navigable, downstream of the point where its catchment area is at least 100 hectares (plus watercourses classified under arts. 4 and 4bis).","evidenceIds":["e6","e12"]},{"text":"The works must not hinder the approved river basin management plans and must be compatible with the objectives of art. 1.2.2 of the Integrated Water Policy Decree; the authorisation may impose conditions to bring the works in line with those requirements.","evidenceIds":["e2","e10"]}],"exceptions":[{"text":"A favourable advice of the competent water manager on an application for an environmental permit for urban-development acts or for subdividing land counts as authorisation, provided any conditions of that advice are imposed in the permit; where the authorisation is integrated in the environmental permit for urban-development acts, the appeal to the Flemish Government under art. 19 lapses.","evidenceIds":["e3","e9"]}],"timing":[{"text":"The applicant for the authorisation may appeal to the Flemish Government within sixty days from the third day after the decision was sent or otherwise came to their knowledge.","evidenceIds":["e7","e8","e11"]}],"quantities":[{"text":"Catchment area of at least 100 hectares for a watercourse to be unnavigable in the sense of the law; appeal within sixty days.","evidenceIds":["e6","e7"]}],"limitations":["Archived Codex Vlaanderen consolidation of the law of 28 December 1967 on unnavigable watercourses (flemish-unnavigable-watercourses-act-1967-12-28, SHA-256 8fe7bd30…); art. 12 is quoted in its version from 20 July 2024, art. 1 from 26 September 2022 and art. 19 from 15 June 2024. Later amendments were not checked.","Art. 14 of the law, which art. 35, § 9 of the Environmental Permit Government Decree still names together with art. 12, is shown without text in the version from 29 June 2019, and the Codex table of contents heads its chapter as repealed by the decree of 26 April 2019, art. 13, from 29 June 2019; see the art. 35, § 9 proposition (lk-1605dee7-c12a-4e0d-bc1b-b7da7389de2d).","Who is the competent water manager of a given watercourse (Flemish Environment Agency, province, municipality, polder or watering), the classification of the watercourse and the separate authorisation for public ditches under art. 23ter, § 2 were not worked out here. Navigable waterways and the ban on works in the five-metre strip under other rules are outside this proposition.","For Flie: whether a job needs this authorisation depends on facts Flie cannot verify. Flie may at most record the company's own note that an authorisation or integrated advice exists for a site, as unvalidated office data.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-a4759219-47fb-4299-8358-b44829055791

- inputSha256: `8467249a19caf738dcbaa4fff5304eded0af92c9dc19fa9e26b403906335981d`
- dependencyDigests: `{}`
- passages: flemish-traffic-regulation-government-decree-2024-07-19/p-3ed3dea76d348b6f0c5c7558 (context), flemish-traffic-regulation-government-decree-2024-07-19/p-fc8093fe6b05dd74f405721c (cited), flemish-traffic-regulation-government-decree-2024-07-19/p-22ee60a43792c562e2ed25ea (context)

```json
{"schemaVersion":"1.1.0","id":"lk-a4759219-47fb-4299-8358-b44829055791","kind":"prohibition","title":"Flemish traffic regulation art. 7 (from 1 June 2027): it is prohibited to throw, place, leave behind or drop objects or substances on the public road","jurisdiction":"BE-VLG","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-fc8093fe6b05dd74f405721c","quote":"Art. 7. Het is verboden om voorwerpen of stoffen op de openbare weg te werpen, te plaatsen, achter te laten of te laten vallen."}],"actor":{"text":"Any road user, including a contractor's staff and vehicles leaving a site.","evidenceIds":["e1"]},"action":{"text":"Does not throw, place, leave or drop objects or substances (for example materials, debris or mud) on the public road.","evidenceIds":["e1"]},"limitations":["Archived Justel consolidation of the Flemish government decree of 19 July 2024 establishing the Flemish traffic regulation (Gazette 20 September 2024, text updated to 10 July 2026; SHA-256 2edd9dd4…). The extraction replaces some characters (§, °, ë) with a replacement character; the quotations keep it. Art. 62, as amended by the decree of 26 June 2026, sets entry into force on 1 June 2027, while the document header still reads 1 September 2026; on 9 December 2026 this rule is read as not yet in force, and the 1975 Road Code applies until then. Not verified against the Belgian Official Gazette.","The examples (materials, debris, mud) are illustrations, not words of the article. Placing materials or containers on the road with a municipal occupation permit is governed by other rules (municipal police regulations, not read); whether such a permit lifts this prohibition was not examined.","Terms take the meaning of the federal royal decree of 3 June 2024 on the Code of the public road (art. 2), which is not archived with this source and was not read.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-traffic-regulation-government-decree-2024-07-19 p-c6811e36d20ff58989a2dc30 (context by lk-07fa74d0-855f-454c-8f7d-be38f9dea8db)

```text
Art. 54. Het is verboden op de openbare weg reclameborden, uithangborden of andere inrichtingen aan te brengen die voldoen aan een van de volgende voorwaarden:
1� ze kunnen de bestuurders verblinden;
2� ze kunnen de bestuurders in dwaling brengen;
3� ze stellen verkeersborden voor of bootsen ze na, ook al is het maar gedeeltelijk;
4� ze kunnen van ver met verkeersborden worden verward;
5� ze verminderen op enige andere wijze, dan de wijze, vermeld in punt 1� tot en met 4�, de doelmatigheid van de verkeersborden.
Het is verboden een luminositeit met een rode of groene tint te geven aan alle reclameborden, uithangborden of inrichtingen die zich, binnen een afstand van 75 meter van een verkeerslicht, op minder dan zeven meter boven de grond bevinden.
Afdeling 2. - Signalisatie van werken en verkeersbelemmeringen
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-07eb2ebb82cb67391885fc34 (cited by lk-07fa74d0-855f-454c-8f7d-be38f9dea8db)

```text
Art. 55. Het signaleren van werken op de openbare weg valt ten laste van diegene die de werken uitvoert.
Als verkeersborden betreffende de voorrang, verbodsborden, gebodsborden, verkeersborden betreffende het stilstaan en parkeren of voorlopige markeringen die de rijstroken aanduiden, moeten worden gebruikt, mogen die verkeerstekens alleen worden aangebracht op voorwaarde dat daarvoor toelating is gegeven door een van de volgende personen:
1� de Vlaamse minister, bevoegd voor weggebonden mobiliteit en transport, of de gemachtigde van de minister, als het een autosnelweg betreft;
2� de burgemeester of de gemachtigde van de burgemeester, als het een andere openbare weg betreft dan de openbare weg, vermeld in punt 1�.
De toelating, vermeld in het tweede lid, bepaalt altijd de verkeerstekens die zullen worden gebruikt.
Diegene die de werken uitvoert neemt de verkeerstekens, vermeld in het tweede lid, weg, zodra de werken zijn be�indigd.
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-ee1947cf76b3130ca81e50d7 (context by lk-07fa74d0-855f-454c-8f7d-be38f9dea8db)

```text
Art. 56. Verkeersbelemmeringen worden gesignaleerd door een van de volgende instanties of personen:
1� de overheid die het beheer van de openbare weg heeft, als het een belemmering betreft die niet te wijten is aan de daad van een derde;
2� diegene die de belemmering in het leven geroepen heeft.
Als diegene die de belemmering in het leven geroepen heeft, in gebreke blijft, signaleert de overheid die verantwoordelijk is voor het beheer van de openbare weg de verkeersbelemmeringen.
De kosten die voortvloeien uit de toepassing van het tweede lid, kunnen door die overheid teruggevorderd worden van de in gebreke gebleven persoon.
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-f7cce2f204ad4694d0ea1408 (context by lk-07fa74d0-855f-454c-8f7d-be38f9dea8db)

```text
Art. 51. De Vlaamse minister, bevoegd voor het algemeen mobiliteitsbeleid, en de Vlaamse minister, bevoegd voor weggebonden mobiliteit en transport, kunnen ieder wat hem of haar betreft, in het kader van experimenten of pilootprojecten, bij wijze van uitzondering, onder de voorwaarden die ze vaststellen en beperkt in de tijd, afwijkingen toestaan op de bepalingen van dit besluit.
HOOFDSTUK 7. - Verkeerstekens
Afdeling 1. - Algemene bepalingen
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-57ae1811c145dda158379e08 (cited by lk-07fa74d0-855f-454c-8f7d-be38f9dea8db)

```text
Art. 52. De Vlaamse minister, bevoegd voor het algemeen mobiliteitsbeleid, en de Vlaamse minister, bevoegd voor weggebonden mobiliteit en transport, bepalen samen de minimale afmetingen en de bijzondere plaatsingsvoorwaarden van de verkeerstekens, met uitzondering van de verkeerstekens met betrekking tot douanestroken, aan overwegen en kruisingen met spoorwegen en op de militaire wegen, en ook de manier waarop de werken en verkeersbelemmeringen worden gesignaleerd.
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-340716f46485b863b2814211 (context by lk-07fa74d0-855f-454c-8f7d-be38f9dea8db)

```text
Art. 53. De verkeerstekens op de openbare weg mogen alleen worden aangebracht door personen die daarvoor bevoegd zijn.
```

### flemish-permit-government-decree-2015 p-b5bbc4e943873d6c76e9e1a4 (context by lk-1605dee7-c12a-4e0d-bc1b-b7da7389de2d)

```text
§ 8. De adviesinstanties, vermeld in artikel 5 van het besluit van de Vlaamse Regering van 20 juli 2006 tot vaststelling van nadere regels voor de toepassing van de watertoets, tot aanwijzing van de adviesinstanties en tot vaststelling van nadere regels voor de adviesprocedure bij de watertoets, vermeld in artikel 1.3.1.1 van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018, verlenen advies in de gevallen, vermeld in artikel 3 van het voormelde besluit.
```

### flemish-permit-government-decree-2015 p-f82b7ec03008fe1cb3602f35 (cited by lk-1605dee7-c12a-4e0d-bc1b-b7da7389de2d)

```text
§ 9. De waterbeheerder verleent advies als een machtiging vereist is voor werken van verbetering en werken van wijziging aan onbevaarbare waterlopen van tweede en derde categorie conform artikel 12 en artikel 14 van de wet van 28 december 1967 betreffende de onbevaarbare waterlopen, tenzij de vergunningsaanvrager al over een machtiging voor die werken beschikt.
```

### flemish-permit-government-decree-2015 p-1399ee7fdb06c2a3860a0c1b (context by lk-1605dee7-c12a-4e0d-bc1b-b7da7389de2d)

```text
§ 10. Het havenbedrijf verleent advies als het voorwerp van de vergunningsaanvraag binnen een havengebied ligt waarvan de grenzen zijn vastgesteld conform artikel 3, § 1, van het decreet van 2 maart 1999 houdende het beleid en het beheer van de zeehavens.
```

### flemish-unnavigable-watercourses-act-1967-12-28 p-047e7d135d255598b84e83cf (context by lk-1605dee7-c12a-4e0d-bc1b-b7da7389de2d, lk-76bd7e3a-4248-47d2-8ec3-4581a917598c)

```text
Titel XVI van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid is van toepassing op de handhaving van deze wet en de uitvoeringsbesluiten ervan, met inbegrip van de verplichtingen die op grond daarvan worden opgelegd.
```

### flemish-unnavigable-watercourses-act-1967-12-28 p-de5c51e0c0605746399fec02 (cited by lk-1605dee7-c12a-4e0d-bc1b-b7da7389de2d, lk-76bd7e3a-4248-47d2-8ec3-4581a917598c)

```text
§ 1. Andere personen dan de bevoegde waterbeheerder mogen alleen inrichtingswerken of andere werken aan, over of onder de waterloop uitvoeren nadat ze daarvoor een machtiging van de bevoegde waterbeheerder hebben gekregen. De werken mogen de verwezenlijking van de goedgekeurde stroomgebiedbeheerplannen niet verhinderen en moeten verenigbaar zijn met de doelstellingen, vermeld in artikel 1.2.2 van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018.
De machtiging kan voorwaarden opleggen om de vermelde werken in overeenstemming te brengen met de vereisten uit het eerste lid.
Als de bevoegde waterbeheerder een gunstig advies uitbrengt in het kader van de aanvraag van een omgevingsvergunning voor stedenbouwkundige handelingen of voor het verkavelen van gronden, geldt dat als machtiging als de eventuele voorwaarden waarvan het gunstige advies afhankelijk wordt gemaakt, in de vergunning in kwestie worden opgelegd.
Het derde lid doet geen afbreuk aan artikel 9, § 2, noch aan het precaire recht van gebruik op het domein van de waterbeheerder.
De waterbeheerder oefent toezicht uit op de uitvoering van de werken zodat die verlopen volgens de afgeleverde machtiging en vergunningen.
Voor de waterlopen van de tweede en derde categorie bezorgt de bevoegde waterbeheerder binnen dertig dagen nadat hij de werken heeft goedgekeurd, de volgende gegevens van de uitgevoerde werken met impact op de ligging of het dwarsprofiel van de waterloop aan de provincie om de digitale atlas van de waterlopen en de publieke grachten te actualiseren:
1° de machtiging voor de werken, vermeld in het eerste lid, of de omgevings- vergunning met het geïntegreerde advies, vermeld in het derde lid;
2° een as-builtplan als dat beschikbaar is;
3° als er geen as-builtplan beschikbaar is, het uitvoeringsplan van de werken met de bijbehorende dwarsprofielen, dat bij de machtiging of de omgevingsvergunning hoort;
4° de datum van de controle van de werken door de waterbeheerder.
De Vlaamse Regering kan nadere regels bepalen over de wijze waarop het as- builtplan, vermeld in het zesde lid, 2°, of het uitvoeringsplan, vermeld in het zesde lid, 3°, wordt opgemaakt en bezorgd.
```

### flemish-unnavigable-watercourses-act-1967-12-28 p-e6f5412354b98af84ee298fa (context by lk-1605dee7-c12a-4e0d-bc1b-b7da7389de2d, lk-76bd7e3a-4248-47d2-8ec3-4581a917598c)

```text
§ 2. Tegen de beslissingen, vermeld in paragraaf 1, eerste lid, kan beroep worden ingesteld conform artikel 19, tweede tot en met vierde lid.
```

### flemish-unnavigable-watercourses-act-1967-12-28 p-7c24e8cfd3e6689c33a18ab4 (context by lk-1605dee7-c12a-4e0d-bc1b-b7da7389de2d)

```text
...
```

### flemish-unnavigable-watercourses-act-1967-12-28 p-9c8daa3ac5f3a6f4ad658112 (cited by lk-1605dee7-c12a-4e0d-bc1b-b7da7389de2d)

```text
...
```

### flemish-unnavigable-watercourses-act-1967-12-28 p-da246554e884a341863f179d (context by lk-1605dee7-c12a-4e0d-bc1b-b7da7389de2d)

```text
...
```

### flemish-vlarel-2010 p-418a79f396dce43d026840f9 (context by lk-3adfe32a-6449-4417-ba2a-5e9aa7129e7b)

```text
c) voor het uitreiken van het certificaat van bekwaamheid en bijscholing inzake gasvormige brandstof, vermeld in artikel 2 van het besluit inzake het onderhoud en nazicht van centrale stooktoestellen;
d) ...;
e) voor het uitreiken van het certificaat van bekwaamheid en bijscholing inzake de controle en het onderhoud van stookolietanks, vermeld in artikel 6.5.6.4 van titel II van het VLAREM;
f) voor het uitreiken van het certificaat van bekwaamheid en bijscholing voor de keuring van airconditioningsystemen of gecombineerde airconditioning- en ventilatiesystemen met een nominaal vermogen van meer dan 70 kW, vermeld in artikel 5.16.3.3, § 3, eerste lid, 4°, van titel II van het VLAREM;
g) voor het verstrekken van de aanvullende vorming voor bodemsaneringsdeskundigen, vermeld in artikel 8 van het Bodemdecreet;
h) voor het uitreiken van het certificaat van bekwaamheid in de koeltechniek van categorie I, II, III of IV en van het actualisatie-examen, vermeld in artikel 5.2.2.5.2, § 9, artikel 5.16.3.3, § 1bis, of artikel 6.8.1.1 van titel II van het VLAREM;
i) voor het uitreiken van het certificaat van bekwaamheid voor brandbeveiligingsapparatuur, vermeld in artikel 4.4.8.1 of artikel 6.8.2.1 van titel II van het VLAREM;
j) voor het uitreiken van het certificaat van bekwaamheid voor elektrische schakelinrichtingen, vermeld in artikel 4.4.8.2 of artikel 6.8.3.1 van titel II van het VLAREM;
k) voor het uitreiken van het certificaat van bekwaamheid voor apparatuur die oplosmiddelen bevat, vermeld in artikel 4.4.8.3 of artikel 6.8.4.1 van titel II van het VLAREM;
l) voor het uitreiken van het certificaat van bekwaamheid voor klimaatregelingsapparatuur in bepaalde motorvoertuigen, vermeld in artikel 5.15.0.8, of artikel 6.8.5.1 van titel II van het VLAREM of artikel 5.2.4.4 van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen;
5° laboratoria :
a) laboratorium in de discipline water voor het nemen van monsters en het uitvoeren van metingen, beproevingen en analyses op afvalwater, oppervlaktewater, grondwater en drinkwater in het kader van de wet van 26 maart 1971 op de bescherming van de oppervlaktewateren tegen verontreiniging, het decreet van 24 januari 1984 houdende maatregelen inzake het grondwaterbeheer en het decreet van 24 mei 2002 betreffende water bestemd voor menselijke aanwending, en de uitvoeringsbesluiten ervan, en titel II en III van het VLAREM, voor een of meer van de pakketten, vermeld in bijlage 3, 1°, die bij dit besluit is gevoegd.
Een laboratorium in de discipline water kan erkend worden voor een of meer van de volgende deeldomeinen :
1) afvalwater;
2) oppervlaktewater;
3) grondwater;
4) drinkwater;
De minister kan de deeldomeinen voor een pakket vastleggen;
b) laboratorium in de discipline lucht voor het nemen van monsters en het uitvoeren van metingen, beproevingen en analyses in het kader van de wet van 28 december 1964 betreffende de bestrijding van de luchtverontreiniging, en de uitvoeringsbesluiten ervan, en titel II en III van het VLAREM, voor een of meer van de pakketten, vermeld in bijlage 3, 2°, die bij dit besluit is gevoegd;
c) laboratorium in de discipline bodem, deeldomein bodembescherming, voor het nemen van monsters en het uitvoeren van metingen en analyses in het kader van de bodembescherming, vermeld in artikel 54 en artikel 57, §2 van het besluit van de Vlaamse Regering 21 april 2023 tot vaststelling van de voorschriften voor de rechtstreekse betalingen aan landbouwers in het kader van het gemeenschappelijk landbouwbeleid voor het pakket, vermeld in bijlage 3, 3°, die bij dit besluit is gevoegd;
```

### flemish-vlarel-2010 p-14aee1e494f1d917ca142080 (cited by lk-3adfe32a-6449-4417-ba2a-5e9aa7129e7b)

```text
d) laboratorium in de discipline bodem, deeldomein bemesting, de discipline mest en de discipline diervoeder, voor het nemen van monsters en het uitvoeren van analyses op bodem, meststoffen en diervoeders in het kader van het Mestdecreet en de uitvoeringsbesluiten ervan, voor een of meer van de pakketten, vermeld in bijlage 3, 4°, die bij dit besluit is gevoegd;
e) laboratorium in de discipline afvalstoffen en andere materialen voor het nemen van monsters en het uitvoeren van metingen, beproevingen en analyses ter uitvoering van titel II en III van het VLAREM en het Materialendecreet en de uitvoeringsbesluiten ervan, voor een of meer van de pakketten, vermeld in bijlage 3, 5°, die bij dit besluit is gevoegd;
f) laboratorium in de discipline bodem, deeldomein bodemsanering, voor het uitvoeren van analyses op bodem ter uitvoering van het Bodemdecreet en zijn uitvoeringsbesluiten en de toepassing van die analyses ter uitvoering van titel II en III van het VLAREM, voor een of meer van de pakketten, vermeld in bijlage 3, 6°, die bij dit besluit is gevoegd;
6° bodemsaneringsdeskundigen : bodemsaneringsdeskundigen als vermeld in het Bodemdecreet, van type 1 of type 2 :
Een bodemsaneringsdeskundige van type 1 kan de volgende taken uitvoeren in het kader van het Bodemdecreet en de uitvoeringsbesluiten ervan :
a) het leiden van de uitvoering van een oriënterend bodemonderzoek;
b) het voorstellen en het leiden van de uitvoering van voorzorgsmaatregelen en veiligheidsmaatregelen, voor zover die maatregelen geen grondwateronttrekkingen omvatten;
c) het leiden van het opstellen van een technisch verslag;
d) het leiden van het opstellen van een studie van de ontvangende grond;
e) het opstellen van een evaluatierapport als vermeld in artikel 78 van het Bodemdecreet.
Een bodemsaneringsdeskundige van type 2 kan alle taken uitvoeren die in het kader van het Bodemdecreet en de uitvoeringsbesluiten ervan aan een bodemsaneringsdeskundige zijn toegewezen;
7° bedrijven :
a) boorbedrijf met betrekking tot een of meer van de volgende disciplines, waarbij de boringen die uitgevoerd worden in het kader van het Bodemdecreet en de uitvoeringsbesluiten ervan, funderingsboringen, draineringen, handboringen en horizontale boringen voor zover die niet vergunningsplichtig zijn, worden uitgesloten van het toepassingsgebied van deze disciplines :
1) bemalingen, met inbegrip van proefbemalingen als vermeld in rubriek 53.1, 1°, van de indelingslijst, die is opgenomen in bijlage 1 bij titel II van het VLAREM;
2) andere grondwaterwinningen : andere grondwaterwinningen dan de grondwaterwinningen, vermeld in punt 1) en beperkt tot een diepte van minder dan 500 meter onder het maaiveld;
3) stabiliteitsboringen en geotechnische boringen, met uitzondering van stabiliteitsboringen en geotechnische boringen als vermeld in rubriek 55.2 en 55.3 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet Milieubeleid;
4) verticale boringen:
a) verticale boringen als vermeld in rubriek 55.1 van de indelingslijst die is opgenomen in bijlage 1 bij titel II van het VLAREM, met uitzondering van de boringen, vermeld in punt 3);
b) boringen die vallen onder de uitzondering, vermeld in rubriek 55.1 van de indelingslijst die is opgenomen in bijlage 1 bij titel II van het VLAREM, met uitzondering van de boringen, vermeld in punt 3);
5) andere boringen : andere boringen dan de boringen, vermeld in punt 1) tot en met 4);
```

### flemish-vlarel-2010 p-e9fe6adf8511efc897f52738 (cited by lk-3adfe32a-6449-4417-ba2a-5e9aa7129e7b)

```text
De houders van een erkenning in een van de disciplines, vermeld in het eerste lid, 7°, a), zijn ook erkend voor de aanleg, wijziging en verbouwing van peilputten.
b) koeltechnisch bedrijf als vermeld in artikel 5.16.3.3, § 1bis, of artikel 6.8.1.1 van titel II van het VLAREM;
c) bedrijf voor brandbeveiligingsapparatuur als vermeld in artikel 4.4.8.1 of artikel 6.8.2.1 van titel II van het VLAREM;
8° keuringsinstelling voor het keuren van een koeltechnisch bedrijf als vermeld in artikel 25/4, 4°.
```

### flemish-vlarel-2010 p-68ecd8b3f86c39cf703d3649 (context by lk-3adfe32a-6449-4417-ba2a-5e9aa7129e7b)

```text
ART. 13/1. (vanaf 2026-01-01)
De hierna vermelde bijzondere erkenningsvoorwaarden gelden voor de airco-energiedeskundige, vermeld in artikel 6, 1°, f) :
1° een natuurlijke persoon zijn;
2° voldoen aan minstens een van de voorwaarden, vermeld in bijlage 13, die bij dit besluit is gevoegd;
3° in het bezit zijn van het certificaat van bekwaamheid inzake de keuring van airconditioningsystemen of gecombineerde airconditioning- en ventilatiesystemen met een nominaal vermogen van meer dan 70 kW, dat uitgereikt is door een erkend opleidingscentrum als vermeld in artikel 6, 4°, f), nadat de persoon de opleiding gevolgd heeft en geslaagd is voor het bijhorende examen, vermeld in artikel 43/4, § 1. Als het certificaat van bekwaamheid ouder is dan vijf jaar na de datum van het slagen voor het examen, moet hij een bewijs voorleggen dat hij een bijscholing gevolgd heeft en geslaagd is voor het bijhorende examen, vermeld in artikel 43/4, § 2, in een erkend opleidingscentrum als vermeld in artikel 6, 4°, f);
4° ...
```

### flemish-vlarel-2010 p-12ac68192c4242feb91982df (context by lk-3adfe32a-6449-4417-ba2a-5e9aa7129e7b)

```text
20° compendium : bundel met methoden voor het nemen van monsters en het uitvoeren van metingen en analyses, die Europese (EN), internationale (ISO) of andere genormeerde methoden of methoden die door het referentielaboratorium van het Vlaamse Gewest werden gevalideerd in opdracht van de Vlaamse overheid, omvatten, in voorkomend geval met inbegrip van de validatie- en kwaliteitseisen voor die methoden;
21° code van goede praktijk : door de bevoegde afdeling aanvaarde en voor het publiek toegankelijke geschreven regels met betrekking tot de activiteiten en maatregelen, vermeld in dit besluit;
22° deeldomein afvalwater : water waarbij de te meten parameters concentratieniveaus bestrijken die representatief zijn met betrekking tot de emissiegrenswaarden voor afvalwater, vermeld in titel II van het VLAREM. Die concentratieniveaus kunnen door de minister vastgelegd worden;
23° deeldomein oppervlaktewater : water waarbij de te meten parameters concentratieniveaus bestrijken die representatief zijn met betrekking tot de milieukwaliteitsnormen voor oppervlaktewater, vermeld in titel II van het VLAREM. Die concentratieniveaus kunnen door de minister vastgelegd worden;
24° deeldomein grondwater : water waarbij de te meten parameters concentratieniveaus bestrijken die representatief zijn met betrekking tot de milieukwaliteitsnormen voor grondwater, vermeld in titel II van het VLAREM. Die concentratieniveaus kunnen door de minister vastgelegd worden;
25° deeldomein drinkwater : water waarbij de te meten parameters concentratieniveaus bestrijken die representatief zijn met betrekking tot het besluit van de Vlaamse Regering van 13 december 2002 houdende reglementering inzake de kwaliteit en levering van water, bestemd voor menselijke consumptie. Die concentratieniveaus kunnen door de minister vastgelegd worden.
26° Materialendecreet : het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen;
27° Bodemdecreet : het decreet van 27 oktober 2006 betreffende de bodemsanering en de bodembescherming;
28° VLAREBO : het besluit van de Vlaamse Regering van 14 december 2007 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering en de bodembescherming;
29° OVAM : Openbare Vlaamse Afvalstoffenmaatschappij;
30° de afdeling, bevoegd voor afval- en materialenbeheer : de afdeling Afval- en Materialenbeheer van de OVAM;
31° afdeling, bevoegd voor bodembeheer : de afdeling Bodembeheer van de OVAM;
32° Mestbank : de afdeling Mestbank van de Vlaamse Landmaatschappij;
33° Mestdecreet : het Mestdecreet van 22 december 2006;
34° gps-datalogger : systeem dat plaats en tijdstip van een monsterneming ondubbelzinnig registreert op basis van global positioning;
35° het compendium bemonsterings- en analysemethodes in het kader van het Mestdecreet : het methodenboek met bemonsterings- en analysemethodes voor meststoffen, bodem en diervoeders in het kader van het Mestdecreet, vermeld in artikel 61, § 8, eerste lid, van het Mestdecreet;
36° het referentielaboratorium van het Vlaamse Gewest : de Vlaamse Instelling voor Technologisch Onderzoek;
37° VMM : Vlaamse Milieumaatschappij;
38° ...;
39° ...;
```

### flemish-vlarel-2010 p-f74e9e4c95cd430f64135d4a (cited by lk-3adfe32a-6449-4417-ba2a-5e9aa7129e7b)

```text
40° ...;
41° ...
42° agentschap Onroerend Erfgoed : het agentschap Onroerend Erfgoed van het beleidsdomein Omgeving;
43° bevoegde afdeling :
a) voor de erkenning, vermeld in artikel 6, 1°, a) tot en met e), en g), 2°, d), 3°, 4°, a) en e), en 5°, a) en b): de afdeling van het departement, bevoegd voor erkenningen;
b) voor de erkenning, vermeld in artikel 6, 1°, f), 2°, a) tot en met b) en e) tot en met i), 4°, b) tot en met d), f), en h) tot en met l), 7°, b) en c), en 8° : het Vlaams Energie- en Klimaatagentschap;
c) voor de erkenning, vermeld in artikel 6, 5°, c) en d): de Mestbank;
d) voor de erkenning, vermeld in artikel 6, 5°, e) : de afdeling, bevoegd voor afval- en materialenbeheer;
e) voor de erkenning, vermeld in artikel 6, 4°, g), 5°, f), en 6° : de afdeling, bevoegd voor bodembeheer;
f) voor de erkenning, vermeld in artikel 6, 7°, a) : de entiteit binnen de VMM die bevoegd is voor de erkenning van boorbedrijven;
g) voor de registratie als monsternemer in het kader van het besluit van de Vlaamse Regering van 21 april 2023 tot vaststelling van de voorschriften voor de rechtstreekse betalingen aan landbouwers in het kader van het gemeenschappelijk landbouwbeleid of de registratie als monsternemer in het kader van het Mestdecreet en de uitvoeringsbesluiten ervan: de Mestbank;
h) ...;
i) voor de erkenning, vermeld in artikel 6, 1°, h): de entiteit binnen de VMM die bevoegd is voor de erkenning van deskundigen overstromingsattest;
44° ...
45° titel III van het VLAREM : het besluit van de Vlaamse Regering van 16 mei 2014 houdende bijkomende algemene en sectorale milieuvoorwaarden voor GPBV-installaties;
46° verordening nr. 1005/2009 : verordening (EG) nr. 1005/2009 van het Europees Parlement en de Raad van 16 september 2009 betreffende de ozonlaag afbrekende stoffen;
47° verordening nr. 517/2014 : verordening (EU) nr. 517/2014 van het Europees Parlement en de Raad van 16 april 2014 betreffende gefluoreerde broeikasgassen en tot intrekking van verordening (EG) nr. 842/2006;
48° verordening nr. 2015/2066 : uitvoeringsverordening (EU) 2015/2066 van de Commissie van 17 november 2015 tot vaststelling, ingevolge Verordening (EU) nr. 517/2014 van het Europees Parlement en de Raad, van minimumeisen en de voorwaarden voor wederzijdse erkenning voor de certificering van natuurlijke personen die gefluoreerde broeikasgassen bevattende elektrische schakelinrichtingen installeren, servicen, onderhouden, repareren of buiten dienst stellen of gefluoreerde broeikasgassen terugwinnen uit stationaire elektrische schakelinrichtingen;
49° verordening nr. 2015/2067 : uitvoeringsverordening (EU) 2015/2067 van de Commissie van 17 november 2015 tot vaststelling, ingevolge Verordening (EU) nr. 517/2014 van het Europees Parlement en de Raad, van minimumeisen en de voorwaarden voor wederzijdse erkenning voor de certificering van natuurlijke personen betreffende stationaire koel-, klimaatregelings- en warmtepompapparatuur en koeleenheden op koelwagens en koelaanhangwagens die gefluoreerde broeikasgassen bevatten, en voor de certificering van bedrijven betreffende stationaire koel-, klimaatregelings- en warmtepompapparatuur die gefluoreerde broeikasgassen bevat;
50° verordening nr. 304/2008 : verordening (EG) nr. 304/2008 van de Commissie van 2 april 2008 tot vaststelling, ingevolge Verordening (EG) nr. 842/2006 van het Europees Parlement en de Raad, van minimumeisen en de voorwaarden voor wederzijdse erkenning van de certificering van bedrijven en personeel op het gebied van stationaire brandbeveiligingssystemen en brandblusapparaten die bepaalde gefluoreerde broeikasgassen bevatten;
```

### flemish-vlarel-2010 p-7fc6019a34d12a819c34a36c (context by lk-3adfe32a-6449-4417-ba2a-5e9aa7129e7b)

```text
51° verordening nr. 306/2008 : verordening (EG) nr. 306/2008 van de Commissie van 2 april 2008 tot vaststelling, ingevolge Verordening (EG) nr. 842/2006 van het Europees Parlement en de Raad, van minimumeisen en de voorwaarden voor wederzijdse erkenning van de certificering van personeel voor de terugwinning van bepaalde oplosmiddelen op basis van gefluoreerde broeikasgassen uit apparatuur;
52° verordening nr. 307/2008 : verordening (EG) nr. 307/2008 van de Commissie van 2 april 2008 tot vaststelling, ingevolge Verordening (EG) nr. 842/2006 van het Europees Parlement en de Raad, van minimumeisen voor opleidingsprogramma's en de voorwaarden voor wederzijdse erkenning van opleidingsgetuigschriften voor personeel op het gebied van bepaalde gefluoreerde broeikasgassen bevattende klimaatregelingssystemen in bepaalde motorvoertuigen;
53° gefluoreerde broeikasgassen : fluorkoolwaterstoffen, perfluorkoolstoffen, zwavelhexafluoride en andere broeikasgassen die fluor bevatten als vermeld in bijlage I van verordening nr. 517/2014, afzonderlijk of in een mengsel;
54° ozonlaagafbrekende stoffen : de stoffen die zijn opgenomen in bijlage I van verordening nr. 1005/2009, met inbegrip van de isomeren ervan, afzonderlijk of in een mengsel, ongeacht of het nieuw geproduceerde, teruggewonnen, gerecycleerde of geregenereerde stoffen betreft;
55° koelinstallatie : het geheel van de onderdelen en apparaten die nodig zijn voor de werking van een koelsysteem. Het gaat hier ook om luchtconditioneringsinstallaties en warmtepompen die een koelsysteem bevatten;
56° ton CO2-equivalent : een hoeveelheid broeikasgassen, uitgedrukt als het product van het gewicht van de broeikasgassen in metrische ton en het aardopwarmingsvermogen ervan;
57° aardopwarmingsvermogen : het klimaatopwarmingsvermogen van een broeikasgas in verhouding tot dat van CO2, berekend in termen van het opwarmingsvermogen in een periode van honderd jaar van één kilogram van een broeikasgas in verhouding tot één kilogram CO2, als opgenomen in bijlage I, II en IV van verordening nr. 517/2014 of, voor mengsels, berekend volgens de methode, vermeld in bijlage IV van verordening nr. 517/2014;
58° brandbeveiligingsapparatuur : de apparatuur en de systemen die worden gebruikt bij brandbeveiligings- en brandblustoepassingen. Brandblussers maken hier ook deel van uit;
59° instantie die het sectorale opleidingsbeleid ondersteunt : een instantie die het sectorale opleidingsbeleid ondersteunt zoals bepaald in de collectieve arbeidsovereenkomsten van de sectoren voor het Garagebedrijf (P.C. 112), het Koetswerk (P.s.C. 149.02), de Metaalhandel (P.s.C. 149.04) en de Terugwinning van metalen (P.s.C. 142.01);
60° klimaatregelingsapparatuur in bepaalde motorvoertuigen : de apparatuur die hoofdzakelijk bedoeld is om de luchttemperatuur en de vochtigheid in de passagiersruimte van een voertuig te regelen;
61° elektrische schakelinrichtingen : schakeltoestellen en combinaties daarvan met de bijbehorende controle-, meet-, beschermings- en reguleringsapparatuur, en samenstellingen van dergelijke toestellen en apparatuur met de bijbehorende koppelingen, accessoires, behuizingen en ondersteunende structuren, die bedoeld zijn voor gebruik in verband met het opwekken, het overbrengen, de distributie en de omzetting van elektrische energie;
62° installatie : het samenvoegen van twee of meer delen van apparatuur of circuits die gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen bevatten of daartoe ontworpen zijn, om een systeem te monteren op de plaats waar het zal worden geëxploiteerd, dat met zich meebrengt dat gastransporterende geleiders van een systeem worden samengevoegd om een circuit te voltooien, ongeacht of het systeem na montage moet worden gevuld of niet;
63° onderhoud : alle activiteiten, met uitsluiting van terugwinning en controles op lekken als vermeld in artikel 4 van verordening nr. 517/2014 en artikel 23 van verordening nr. 1005/2009 die met zich brengen dat de circuits die gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen bevatten of daartoe ontworpen zijn, worden geopend, namelijk het toevoegen aan het systeem van gefluoreerde broeikasgassen, het verwijderen van een of meer onderdelen van het circuit of de apparatuur, het opnieuw monteren van twee of meer onderdelen van het circuit of de apparatuur, alsook het repareren van lekkages;
64° reparatie : het herstel van beschadigde of lekkende producten of apparatuur die gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen bevatten of nodig hebben voor de werking ervan, en waarvan een onderdeel zulke gassen bevat dan wel daartoe ontworpen is;
65° buitendienststelling : het definitieve stilleggen en buiten werking of gebruik stellen van een product of deel van de apparatuur dat gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen bevat;
66° terugwinning : het verzamelen en opslaan van gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen uit producten, waaronder houders, en apparatuur gedurende het onderhoud, dan wel voorafgaand aan de verwijdering van de producten of de apparatuur;
67° koelwagen: een motorvoertuig met een gewicht van meer dan 3,5 ton dat primair bestemd en gebouwd is om goederen te vervoeren en dat met een koeleenheid is uitgerust;
68° koelaanhangwagen: een voertuig dat bestemd en gebouwd is om door een vrachtwagen of een trekker te worden gesleept, primair om goederen te vervoeren en dat met een koeleenheid is uitgerust;
69° VLAREMA: het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen.
```

### flemish-single-desk-premiums-decree-2022-02-04 p-964338148644d1b38ef50ff6 (context by lk-42f2777e-5ba6-4cf9-9f10-04007ccf4769)

```text
Tekst
Hoofdstuk 1. - Oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies
Afdeling 1. - Oprichting uniek loket
```

### flemish-single-desk-premiums-decree-2022-02-04 p-6f4848c2cc4d55170fd4bb4f (cited by lk-42f2777e-5ba6-4cf9-9f10-04007ccf4769)

```text
Artikel 1.Conform artikel 12.6.1, � 1 van het Energiedecreet van 8 mei 2009 en artikel 5.75/1, � 1 van de Vlaamse Codex Wonen van 2021 wordt een uniek loket opgericht om de aanvraag, de behandeling, de verwerking en de uitbetaling te faciliteren van de volgende premies of tegemoetkomingen:
1� de tegemoetkoming, vermeld in Boek 5, Deel 5, Titel 3, hoofdstuk 1 van het besluit Vlaamse Codex Wonen van 2021;
2�[1 de premies, vermeld in artikel 6.4.1/6, &#1031; 1, van het Energiebesluit van 19 november 2010.]1.
----------
(1)<BVR 2023-06-16/13, art. 109, 006; Inwerkingtreding : 07-09-2023>
```

### flemish-single-desk-premiums-decree-2022-02-04 p-37b28655a808fcbd443e7d0f (cited by lk-42f2777e-5ba6-4cf9-9f10-04007ccf4769)

```text
Art. 2.Het intern verzelfstandigd agentschap zonder rechtspersoonlijkheid [1 Wonen in Vlaanderen dat is opgericht bij het besluit van de Vlaamse Regering van 16 december 2005 tot oprichting van het intern verzelfstandigd agentschap zonder rechtspersoonlijkheid Wonen in Vlaanderen]1, hierna agentschap genoemd, wordt conform artikel 12.6.1, � 2, eerste lid van het Energiedecreet en artikel 5.75/1, � 2 van de Vlaamse Codex Wonen van 2021, belast met de behandeling en verwerking van de aanvragen, vermeld in artikel 1, in het kader van het unieke loket.
[2 Het intern verzelfstandigd agentschap zonder rechtspersoonlijkheid Vlaams Energie- en Klimaatagentschap, dat is opgericht bij titel II van het Energiebesluit van 19 november 2010, hierna het VEKA genoemd, wordt conform artikel 12.6.1, � 2, eerste lid van het Energiedecreet van 8 mei 2009 en artikel 5.75/1, � 2 van de Vlaamse Codex Wonen van 2021, belast met de behandeling en verwerking van de aanvragen, vermeld in artikel 1, in het kader van het unieke loket.]2
De elektriciteitsdistributienetbeheerders of hun werkmaatschappij staan mee in voor de behandeling en de verwerking van de aanvragen, vermeld in artikel 1, in het kader van het unieke loket.
De elektriciteitsdistributienetbeheerders of hun werkmaatschappij staan in voor de uitbetaling van de tegemoetkomingen en de premies, vermeld in artikel 1, in het kader van het unieke loket.
De elektriciteitsdistributienetbeheerders of hun werkmaatschappij vorderen de onterecht uitbetaalde tegemoetkomingen en premies, vermeld in artikel 1, terug.
Als uitgekeerde tegemoetkomingen of premies worden teruggevorderd, gelden de volgende specifieke regelingen:
1� de teruggevorderde tegemoetkomingen waarvoor een vergoeding is toegekend conform artikel 5.192 van het Besluit Vlaamse Codex Wonen van 2021, worden met toepassing van artikel 5.2 van de Vlaamse Codex Wonen van 2021 toegewezen aan het Fonds voor de Huisvesting;
2� de teruggevorderde premies waarvoor een vergoeding is toegekend conform artikel 6.4.1/12 van het Energiebesluit van 19 november 2010, worden met toepassing van artikel 3.2.1, � 2, 2� van het Energiedecreet van 8 mei 2009 toegewezen aan het Energiefonds;
3� de teruggevorderde premies of tegemoetkomingen waarvoor geen vergoeding is toegekend conform punt 1� of 2�, worden toegewezen aan de elektriciteitsdistributienetbeheerder die is aangewezen voor het geografisch gebied waar het gebouw waarvoor de teruggevorderde premie of tegemoetkoming is uitgekeerd, ligt.
Als er voor een premie of tegemoetkoming een samenloop is tussen meerdere vergoedingen als vermeld in artikel 5.192 van het Besluit Vlaamse Codex Wonen van 2021 en artikel 6.4.1/12 van het Energiebesluit van 19 november 2010, wordt de teruggevorderde premie of tegemoetkoming, in afwijking van het vijfde lid, naar verhouding toegewezen aan het Fonds voor de Huisvesting, het Energiefonds, en de elektriciteitsdistributienetbeheerder, overeenkomstig het aandeel in de financiering ervan.
Het intern verzelfstandigd agentschap zonder rechtspersoonlijkheid Vlaams Energie- en Klimaatagentschap, dat is opgericht bij het besluit van de Vlaamse regering van 19 november 2010, [2 ...]2 genoemd, wordt, conform artikel 13.1.1 van het Energiedecreet, belast met de controle op de taken uitgevoerd door de elektriciteitsdistributienetbeheerders of hun werkmaatschappij.
De verdeling van de taken, vermeld in dit artikel, tussen het agentschap en de elektriciteitsdistributienetbeheerders of hun werkmaatschappij en het VEKA, binnen het unieke loket, wordt verder gedetailleerd vastgelegd in een samenwerkingsovereenkomst.
----------
(1)<BVR 2023-12-08/12, art. 33, 004; Inwerkingtreding : 08-01-2024>
(2)<BVR 2024-05-03/42, art. 104, 008; Inwerkingtreding : 05-07-2024>
Afdeling 2. - Procedure voor aanvragen ingediend via het unieke loket
```

### flemish-single-desk-premiums-decree-2022-02-04 p-ac52bfad5e28fefa8e518381 (cited by lk-42f2777e-5ba6-4cf9-9f10-04007ccf4769)

```text
Art. 3.De aanvragen, vermeld in artikel 1, kunnen bij het unieke loket worden ingediend vanaf [1 1 september 2025]1. Hiervoor stelt het unieke loket een elektronisch formulier ter beschikking.
De aanvragen, vermeld in artikel 1, bevatten:
1� het digitaal ondertekende en volledig ingevulde aanvraagformulier;
2� een gedetailleerde opsomming van de uitgevoerde werkzaamheden;
3� een kopie van de facturen die betrekking hebben op de in aanmerking komende investeringskosten;
4� een attest van de aannemer over de uitgevoerde werkzaamheden;
5� het huurcontract met een woonmaatschappij, vermeld in artikel 4.36 van de Vlaamse Codex Wonen van 2021, als de verhuurder, vermeld in artikel 5.186, eerste lid, 8� van het Besluit Vlaamse Codex Wonen van 2021, de aanvraag indient;
6� in voorkomend geval, het attest, vermeld in artikel 5.189, � 2, eerste lid, 6�, a) van het Besluit Vlaamse Codex Wonen van 2021;
7� alle bewijsstukken die opgelegd zijn door de Vlaamse minister, bevoegd voor de energie, en de Vlaamse minister, bevoegd voor het woonbeleid;
8� in voorkomend geval, de meest recente attesten van de werkgever, die de noodzakelijke gegevens bevatten op basis waarvan het belastbaar inkomen en de van belasting vrijgestelde beroepsinkomsten uit het buitenland of verworven bij een Europese of internationale instelling kunnen worden vastgesteld, als de aanvrager een ambtenaar van de Europese Unie of een andere internationale organisatie is;
9� in voorkomend geval, het meest recente buitenlandse aanslagbiljet waaruit het belastbaar inkomen en de van belasting vrijgestelde beroepsinkomsten kunnen worden vastgesteld, als de aanvrager in het buitenland werkt.
De aanvrager legt op eenvoudig verzoek van het unieke loket een kopie van de goedgekeurde plannen en de stedenbouwkundige vergunning, die dateren van voor de aanvang van de werkzaamheden, voor aan het unieke loket.
De aanvrager legt op eenvoudig verzoek van het unieke loket de originelen van de documenten, vermeld in het eerste lid, punt 3� tot en met 9�, voor.
De aanvrager legt op eenvoudig verzoek van het unieke loket aanvullende bewijsstukken voor om de uitvoering van de werkzaamheden te staven en de voorwaarden van de tegemoetkoming na te gaan.
Het elektronisch formulier, vermeld in het eerste lid, alsook iedere wijziging aan het elektronisch formulier en in voorkomend geval de bijbehorende attesten die moeten worden gebruikt om de premies en de tegemoetkomingen, vermeld in artikel 1, te verkrijgen, worden ter goedkeuring voorgelegd aan het agentschap en het VEKA.
----------
(1)<BVR 2025-05-23/10, art. 34, 009; Inwerkingtreding : 01-07-2025>
```

### flemish-single-desk-premiums-decree-2022-02-04 p-9d167620e95f83a986da6e62 (context by lk-42f2777e-5ba6-4cf9-9f10-04007ccf4769)

```text
Art. 4.� 1. Het unieke loket bezorgt de aanvrager binnen een maand na de ontvangst van de aanvraag een ontvangstmelding met een elektronisch bericht of per brief, als de aanvrager daar expliciet om verzoekt, met vermelding van het verdere verloop van de procedure.
� 2. Binnen [1 zes]1 maanden na de aanvraagdatum wordt het overzicht van de elementen die nuttig zijn voor de berekening van de tegemoetkoming of de premie, vermeld in artikel 1, desgevallend aangevuld met het overzicht van de facturen die in aanmerking worden genomen, of de beslissing tot weigering van de tegemoetkoming of de premie, vermeld in artikel 1, bezorgd aan de aanvrager via het unieke loket met een elektronisch bericht of per brief, als de aanvrager daar expliciet om vraagt.
� 3. Als de aanvrager het niet eens is met het overzicht, vermeld in paragraaf 2, kan die binnen een maand na de ontvangst ervan met een elektronisch formulier dat door het unieke loket ter beschikking wordt gesteld, beroep instellen. Binnen drie maanden nadat de aanvrager het beroep heeft ingediend, wordt de beslissing in beroep overgemaakt aan de aanvrager via het unieke loket met een elektronisch bericht of per brief, als de aanvrager daar expliciet om vraagt. De beslissing bevat een verwijzing naar de bevoegde instantie bij betwisting.
De aanvrager kan een beslissing tot weigering van de tegemoetkoming of de premie, vermeld in artikel 1, betwisten door binnen een maand na de ontvangst ervan beroep in te stellen bij het unieke loket, met een elektronisch formulier dat door het unieke loket ter beschikking wordt gesteld. Binnen drie maanden nadat de aanvrager het beroep heeft ingediend, wordt de weigering bevestigd, of worden de aangepaste berekeningselementen aan de aanvrager bezorgd via het unieke loket met een elektronisch bericht of per brief, als de aanvrager daar expliciet om vraagt. De beslissing bevat een verwijzing naar de bevoegde instantie bij betwisting.
Als de aanvrager binnen [1 zes]1 maanden na de aanvraagdatum noch een beslissing tot weigering, noch het overzicht, vermeld in paragraaf 2, heeft ontvangen, kan de aanvrager binnen een maand, na deze termijn van [1 zes]1 maanden beroep aantekenen bij het unieke loket tegen het stilzitten met een elektronisch formulier dat door het unieke loket ter beschikking wordt gesteld. Binnen drie maanden nadat de aanvrager het beroep heeft ingediend, wordt de aanvraag geweigerd, of worden de berekeningselementen aan de aanvrager bezorgd. De beslissing bevat een verwijzing naar de bevoegde instantie bij betwisting.
� 4. Het unieke loket bezorgt de definitieve beslissing tot het verlenen van de tegemoetkoming aan de aanvrager met een elektronisch bericht of per brief, als de aanvrager daar expliciet om verzoekt, en betaalt de tegemoetkoming uit binnen [1 tien]1 maanden na de aanvraagdatum. De tegemoetkoming wordt uitbetaald aan de aanvrager.
De aanvrager houdt de betalingsbewijzen gedurende twee jaar na de uitbetaling van de tegemoetkomingen ter beschikking van het unieke loket en legt ze onmiddellijk voor op eenvoudig verzoek van het unieke loket.
� 5. [1 ...]1.
----------
(1)<BVR 2025-05-23/10, art. 35, 009; Inwerkingtreding : 01-07-2025>
```

### flemish-vlarel-2010 p-25a282975625d7921b7f5234 (context by lk-47315b62-9bf3-4f48-9df3-9829e368f487)

```text
§ 1. Voor de behandeling van een aanvraag tot erkenning wordt een retributie geheven, waarvan de opbrengst rechtstreeks en integraal in het Fonds voor de behandeling van de erkenningsaanvragen en de uitoefening van het toezicht op de erkenningen met betrekking tot het leefmilieu wordt gestort, ten laste van elke natuurlijke persoon of rechtspersoon die een aanvraag tot erkenning als vermeld in artikel 6, indient.
De bedragen van die retributie worden vastgesteld in bijlage 18, A, die bij dit besluit is gevoegd.
```

### flemish-vlarel-2010 p-6a50d54d2fddfcefb4c8a905 (cited by lk-47315b62-9bf3-4f48-9df3-9829e368f487)

```text
§ 2. Voor de uitoefening van het toezicht op de erkenning wordt een retributie geheven, waarvan de opbrengst rechtstreeks en integraal in het Fonds voor de behandeling van de erkenningsaanvragen en de uitoefening van het toezicht op de erkenningen met betrekking tot het leefmilieu wordt gestort, ten laste van elke natuurlijke persoon of rechtspersoon die in het bezit is van een erkenning als vermeld in artikel 6. Die retributie is op de volgende tijdstippen verschuldigd :
1° in geval van personen die van rechtswege erkend zijn conform artikel 32, § 2, eerste lid, 1° tot en met 10°, 12°, b), 13° en 15°, of van personen die met toepassing van artikel 32, § 1, op basis van een gelijkwaardige titel van rechtswege erkend zijn als technicus als vermeld in artikel 6, 2° : jaarlijks, te beginnen vanaf het jaar nadat het erkenningsbewijs verkregen is, uiterlijk op 31 mei van het betreffende jaar;
2° in geval van een laboratorium in de discipline bodem, deeldomein bodembescherming of bemesting: jaarlijks, te beginnen vanaf het jaar nadat de registratie van de monsternemer verkregen is, uiterlijk op 31 mei van het betreffende jaar;
3° in alle andere gevallen dan de gevallen, vermeld in punt 1° en 2° : jaarlijks, te beginnen vanaf het jaar nadat de erkenning verleend is, uiterlijk op 31 mei van het betreffende jaar.
De bedragen van die retributie worden vastgesteld in bijlage 18, B, die bij dit besluit is gevoegd.
```

### flemish-vlarel-2010 p-1ffdbd49b3cf6a7806733f38 (context by lk-47315b62-9bf3-4f48-9df3-9829e368f487)

```text
§ 3. De retributies, vermeld in paragraaf 1 en 2, gelden niet voor de volgende categorieën van erkenningen:
1° de opleidingscentra, vermeld in artikel 6, 4° ;
2° de keuringsinstellingen, vermeld in artikel 6, 8°.
```

### flemish-vlarel-2010 p-671b168c3917a74eae75905a (cited by lk-47315b62-9bf3-4f48-9df3-9829e368f487)

```text
b) type 2 | 500 euro
bedrijven
- boorbedrijf
a) voor een eerste discipline | 500 euro
b) per bijkomende discipline | 125 euro
- bedrijf voor brandbeveiligingsapparatuur | 500 euro
B. Retributie voor de uitoefening van het toezicht op de erkenning
categorie erkenning | bedrag
deskundigen
- milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen | 100 euro
- milieudeskundige in de discipline bodemcorrosie | 100 euro
- milieudeskundige in de discipline geluid en trillingen | 100 euro
- MER-deskundige
a) voor een eerste discipline | 100 euro
b) per bijkomende discipline | 25 euro
- VR-deskundige | 100 euro
- airco-energiedeskundige | 25 euro
- MER-coördinator
a) indien niet erkend als MER-deskundige | 100 euro
b) indien erkend als MER-deskundige | 25 euro
```

### flemish-vlarel-2010 p-bf2368ed913f4ad41ded6ba7 (cited by lk-47315b62-9bf3-4f48-9df3-9829e368f487)

```text
- deskundige overstromingsattest | 100 euro
technici
- technicus vloeibare brandstof | 25 euro
- technicus gasvormige brandstof | 25 euro
- technicus stookolietanks | 25 euro
- koeltechnicus | 25 euro
- technicus voor brandbeveiligingsapparatuur | 25 euro
- technicus voor elektrische schakelinrichtingen | 25 euro
- technicus voor apparatuur die oplosmiddelen bevat | 25 euro
- technicus voor klimaatregelingsapparatuur in bepaalde motorvoertuigen | 30 euro
milieucoördinatoren en milieuverificateurs
- milieucoördinatoren | 50 euro
- milieuverificateurs | 50 euro
laboratoria
- laboratorium in de discipline bodem, deeldomein bodembescherming of bemesting: per geregistreerd monsternemer | 50 euro
- laboratorium in de discipline mest voor het pakket M-M6 | 100 euro
bodemsaneringsdeskundigen
a) type 1 | 50 euro
b) type 2 | 100 euro
bedrijven
```

### flemish-vlarel-2010 p-838bfd55a70c736453870119 (cited by lk-47315b62-9bf3-4f48-9df3-9829e368f487)

```text
- boorbedrijf
a) voor een eerste discipline | 100 euro
b) per bijkomende discipline | 25 euro
- koeltechnisch bedrijf | 100 euro
- bedrijf voor brandbeveiligingsapparatuur | 100 euro
BIJLAGE 23 (vanaf 2025-03-02)
Bijlage 23. Onderdelen van de opleiding voor de monsternemer, vermeld in artikel 53/1, §6, en 53/2, §6
De opleiding bestaat uit ten minste de volgende onderdelen:
1° een theoretisch onderdeel:
a) de kwaliteitsprocedures en technische procedures van het erkende laboratorium in wiens opdracht de monsternemer monsternames wenst uit te voeren en dit met betrekking tot het nemen van bodemmonsters conform het BOC of het BAM;
b) het VLAREL inzake de registratie als monsternemer;
c) het BAM inzake het nemen van bodemmonsters voor een registratie als monsternemer in het kader van het Mestdecreet en de uitvoeringsbesluiten;
d) het BOC inzake het nemen van bodemmonsters voor een registratie als monsternemer in het kader van het besluit van de Vlaamse Regering van 21 april 2023 tot vaststelling van de voorschriften voor de rechtstreekse betalingen aan landbouwers in het kader van het gemeenschappelijk landbouwbeleid;
2° een praktisch onderdeel:
a) het correct uitvoeren van een monstername conform het BAM voor een registratie als monsternemer in het kader van het Mestdecreet en de uitvoeringsbesluiten;
b) het correct uitvoeren van een monstername conform het BOC voor een registratie als monsternemer in het kader van het besluit van de Vlaamse Regering van 21 april 2023 tot vaststelling van de voorschriften voor de rechtstreekse betalingen aan landbouwers in het kader van het gemeenschappelijk landbouwbeleid;
c) de bewaring en het transport van bodemmonsters;
d) de bediening en het onderhoud van alle apparatuur in het kader van monsternames.
```

### flemish-vlarel-2010 p-743f7c4bdc979e7b19b4cbf0 (context by lk-47315b62-9bf3-4f48-9df3-9829e368f487)

```text
§ 6. Als de procedure tot schorsing of opheffing van de registratie wordt stopgezet, worden de monsternemer en het erkende laboratorium waarvoor de monsternemer geregistreerd is, daarvan op de hoogte gebracht.
BIJLAGE 18. (vanaf 2025-03-02 tot 2026-12-31)
Retributies voor de behandeling van de aanvraag en de uitoefening van het toezicht op de erkenningen met betrekking tot het leefmilieu
A. Retributie voor de behandeling van de aanvraag tot erkenning
categorie erkenning | bedrag
deskundigen
- milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen | 500 euro
- milieudeskundige in de discipline bodemcorrosie | 500 euro
- milieudeskundige in de discipline geluid en trillingen | 500 euro
- MER-deskundige
a) voor een eerste discipline indien niet erkend als MER-coördinator | 500 euro
b) voor een eerste discipline indien erkend als MER-coördinator | 125 euro
c) per bijkomende discipline | 125 euro
- VR-deskundige | 500 euro
- MER-coördinator
a) indien niet erkend als MER-deskundige | 500 euro
b) indien erkend als MER-deskundige | 125 euro
- deskundige overstromingsattest | 500 euro
bodemsaneringsdeskundigen
a) type 1 | 250 euro
```

### flemish-vlarel-2010 p-703c7f8145ff1a2b35f861e6 (context by lk-47315b62-9bf3-4f48-9df3-9829e368f487)

```text
ART. 55. (vanaf 2025-01-01 tot 2026-12-31)
```

### flemish-vlarel-2010 p-a2f55c5bc4aae5cbaf3e09c5 (context by lk-47315b62-9bf3-4f48-9df3-9829e368f487)

```text
§ 1. De erkenning vervalt van rechtswege op de dag dat de erkenninghouder aan de bevoegde afdeling de stopzetting van het gebruik van de erkenning meedeelt.
§1/1. De erkenning als laboratorium als vermeld in artikel 6, 5°, a), voor een deeldomein van een pakket vervalt van rechtswege als het deeldomein niet meer vastgelegd is door de minister.
```

### flemish-vlarel-2010 p-4c0e5a6f5f41863bec3dea4a (cited by lk-47315b62-9bf3-4f48-9df3-9829e368f487)

```text
§ 2. De erkenning van een airco-energiedeskundige als vermeld in artikel 6, 1°, f), of een technicus als vermeld in artikel 6, 2°, a), b) en d), vervalt ook in een van de volgende gevallen :
1° als hij de bijscholing niet heeft gevolgd;
2° als de erkende persoon niet tijdig slaagt voor de proef inzake de bijscholing.
In dat geval moet, voor de erkenning opnieuw kan worden verleend, de airco-energiedeskundige of de technicus de bijscholing volgen en slagen voor het bijhorende examen, vermeld in artikel 39/1, eerste lid, 6°, respectievelijk artikel 40, eerste lid, 3°.
§ 2/1. De erkenning van een deskundige als vermeld in artikel 6, 1°, c), d), e) of g), of een milieucoördinator als vermeld in artikel 6, 3°, a), vervalt ook als hij gedurende twee opeenvolgende kalenderjaren het totale aantal te volgen uren van de bijscholing niet gevolgd heeft.
In dat geval moet hij, voor de erkenning opnieuw kan worden verleend, het resterende aantal nog te volgen uren van de bijscholing volgen.
Met behoud van de toepassing van hoofdstuk 9 en 13 van dit besluit zijn de bijzondere erkenningsvoorwaarden, vermeld in artikel 18, § 1, 2°, of § 2, 2°, niet van toepassing voor milieucoördinatoren die erkend zijn op basis van een aanvraag die is ingediend voor 1 januari 2016, en die opnieuw een erkenning willen verkrijgen nadat hun erkenning van rechtswege is vervallen.
Met behoud van de toepassing van hoofdstuk 9 en 13 van dit besluit zijn de bijzondere erkenningsvoorwaarden, vermeld in artikel 18, § 1, 3°, of § 2, 3°, niet van toepassing voor milieucoördinatoren die erkend zijn op basis van een aanvraag die is ingediend voor 1 januari 2000, en die opnieuw een erkenning willen verkrijgen nadat hun erkenning van rechtswege is vervallen.
§ 2/2. Een erkenning is van rechtswege geschorst als de retributie, vermeld in artikel 54/1, § 2, na ingebrekestelling van de erkende persoon niet wordt betaald. De schorsing van de erkenning gaat in dertig dagen na de datum van de verzending van de ingebrekestelling en duurt tot de dag waarop de retributie betaald wordt. De erkenning vervalt van rechtswege als de retributie nog altijd niet betaald is dertig dagen na de datum van de aanvang van de schorsing van de erkenning.
Met behoud van de toepassing van hoofdstuk 9 en 13 van dit besluit zijn de bijzondere erkenningsvoorwaarden, vermeld in artikel 18, § 1, 2°, of § 2, 2°, niet van toepassing voor milieucoördinatoren die erkend zijn op basis van een aanvraag die is ingediend voor 1 januari 2016, en die opnieuw een erkenning willen verkrijgen nadat hun erkenning van rechtswege is vervallen.
Met behoud van de toepassing van hoofdstuk 9 en 13 van dit besluit zijn de bijzondere erkenningsvoorwaarden, vermeld in artikel 18, § 1, 3°, of § 2, 3°, niet van toepassing voor milieucoördinatoren die erkend zijn op basis van een aanvraag die is ingediend voor 1 januari 2000, en die opnieuw een erkenning willen verkrijgen nadat hun erkenning van rechtswege is vervallen.
§ 2/3. De erkenning van een koeltechnicus als vermeld in artikel 6, 2°, e), vervalt ook als hij niet tijdig slaagt voor het actualisatie-examen.
In het geval, vermeld in het eerste lid, moet de koeltechnicus slagen voor het actualisatie-examen, vermeld in artikel 40/1, 4°, voor de erkenning opnieuw kan worden verleend.
§2/4. De erkenning van een deskundige overstromingsattest als vermeld in artikel 6, 1°, h), vervalt van rechtswege in de volgende gevallen:
1° als de deskundige de bijscholing niet heeft gevolgd. In dat geval toont de deskundige, voor de erkenning opnieuw kan worden verleend, aan dat hij de bijscholing, vermeld in artikel 39/3, 4°, gevolgd heeft.
2° als de deskundige niet meer over de erkenning als keurder, vermeld in artikel 13/3, 2°, beschikt.
```

### flemish-vlarel-2010 p-74af18caec36e0f8648a9ff1 (context by lk-47315b62-9bf3-4f48-9df3-9829e368f487)

```text
§ 3. In afwijking van paragraaf 2, 2/1, 2/3 en 2/4, 1° vervalt de erkenning niet van rechtswege als de bevoegde afdeling beslist, op basis van de door de erkende persoon voor te leggen bewijzen, dat hij om redenen van overmacht niet in staat was de bijscholing te volgen of de proef af te leggen. Als de bevoegde afdeling tot die beslissing komt, zal ze de erkende persoon een nieuwe termijn opleggen waarbinnen die de bijscholing moet volgen of met gunstig gevolg de proef moet afleggen, opdat zijn erkenning niet van rechtswege zou vervallen.
§3/0. In afwijking van paragraaf 2, 2/1 en 2/3 vervallen de erkenningen voor deskundigen en technici, vermeld in artikel 6, 1°, f) en 2°, a), b), d), e) en f) niet van rechtswege als de bevoegde afdeling beslist dat geen van de erkende personen om redenen van overmacht in staat is de bijscholing te volgen of de proef af te leggen. Als de bevoegde afdeling tot die beslissing komt, zal ze die erkende personen een nieuwe termijn opleggen waarbinnen de bijscholing wordt gevolgd of met gunstig gevolg de proef wordt afgelegd, opdat de erkenning niet van rechtswege vervalt.
§ 3/1. De erkenning van een bodemsaneringsdeskundige als vermeld in artikel 6, 6°, vervalt van rechtswege in de volgende gevallen :
1° als het gaat om een bodemsaneringsdeskundige van type 1 : hij beschikt gedurende een periode van negentig opeenvolgende dagen niet over minstens één persoon met een individuele handtekeningsbevoegdheid als vermeld in artikel 53/4, § 2, eerste lid;
2° als het gaat om een bodemsaneringsdeskundige van type 2 : hij beschikt gedurende een periode van negentig opeenvolgende dagen niet over minstens één persoon met een individuele handtekeningsbevoegdheid als vermeld in artikel 53/4, § 2, tweede lid.
```

### flemish-vlarel-2010 p-aed38ff61fc47a975f6c7f93 (cited by lk-47315b62-9bf3-4f48-9df3-9829e368f487)

```text
§ 4. De retributies, vermeld in paragraaf 1 en 2, gelden ook niet in de volgende gevallen :
1° bij een uitbreiding van de erkenning van een milieudeskundige als vermeld in artikel 6, 1°, a) en c), in de discipline waarvoor de milieudeskundige erkend is;
2° bij een uitbreiding van de erkenning van een MER-deskundige in de discipline waarvoor de MER-deskundige erkend is;
3° bij de erkenning als MER-deskundige in de discipline geluid en trillingen als vermeld in artikel 6, 1°, d), 7);
4° bij een uitbreiding van de erkenning van een technicus gasvormige brandstof als vermeld in artikel 6, 2°, b), met de module GII.
5° bij een uitbreiding van de erkenning van een koeltechnicus als vermeld in artikel 6, 2°, e), met een andere categorie;
6° bij de erkenning als technicus voor klimaatregelingsapparatuur in bepaalde motorvoertuigen als vermeld in artikel 6, 2°, i);
7° bij de erkenning als laboratorium als vermeld in artikel 6, 5°, a), b), d), met betrekking tot de discipline diervoeder, e) en f);
8° bij de erkenning als laboratorium als vermeld in artikel 6, 5°, d), met betrekking tot de discipline mest tenzij het laboratorium alleen erkend is voor het pakket M-M6 als vermeld in bijlage 3, 4°.
```

### flemish-vlarel-2010 p-f18698fe15aea237113d4cd9 (cited by lk-47315b62-9bf3-4f48-9df3-9829e368f487)

```text
§ 5. De retributie, vermeld in paragraaf 1, is niet van toepassing:
1° op de personen die van rechtswege erkend zijn conform artikel 32;
2° voor de eerste aanvraag tot erkenning als laboratorium als vermeld in artikel 6, 5°, d), met betrekking tot de discipline mest voor het pakket M-M6 als vermeld in bijlage 3, 4°.
```

### flemish-vlarel-2010 p-f90b682ce7bf7f9a7f62bb52 (cited by lk-47315b62-9bf3-4f48-9df3-9829e368f487)

```text
§ 6. In uitzonderlijke gevallen kan het afdelingshoofd van de bevoegde afdeling of diens plaatsvervanger op basis van een gemotiveerde aanvraag beslissen een persoon geheel of gedeeltelijk vrij te stellen van een verschuldigde retributie, vermeld in paragraaf 2.
```

### flemish-vlarel-2010 p-770f04f32997ca5ffa5d9a73 (context by lk-47315b62-9bf3-4f48-9df3-9829e368f487)

```text
ART 56/1. (vanaf 2025-03-02)
```

### flemish-sewage-plant-discharge-decree-2014 p-29361e8d12a648e6f96c6f0a (context by lk-4d4b032b-5974-42d5-acf8-3308a46ce843)

```text
De Vlaamse minister, bevoegd voor het leefmilieu en het waterbeleid, is belast met de uitvoering van dit besluit.
```

### flemish-sewage-plant-discharge-decree-2014 p-c19928d3461a2b074766f8d5 (cited by lk-4d4b032b-5974-42d5-acf8-3308a46ce843)

```text
In dit besluit wordt verstaan onder:
1° de minister: de Vlaamse minister, bevoegd voor het leefmilieu;
2° dag: kalenderdag;
3° kennisgeving: een schriftelijke mededeling die gedaan kan worden door middel van een aangetekende brief met ontvangstbewijs of door afgifte tegen ontvangstbewijs;
4° het decreet van 18 juli 2003: het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018;
5° VLAREM I: het besluit van de Vlaamse Regering van 6 februari 1991 houdende vaststelling van het Vlaams reglement betreffende de milieuvergunning;
6° VLAREM II: het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne;
7° het besluit van de Vlaamse Regering van 28 juni 2002: het besluit van de Vlaamse Regering van 28 juni 2002 tot uitvoering van het titel IV, hoofdstuk II en titel V, hoofdstuk IV van het decreet van 18 juli 2003;
8° de VMM: de Vlaamse Milieumaatschappij, vermeld in artikel 10.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;
9° de economische toezichthouder: de instantie die belast is met het economische toezicht, vermeld in artikel 10.2.3, § 1, 8°, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;
10° de nv Aquafin: de naamloze vennootschap, vermeld in artikel 2.6.1.1.1., § 1, van het decreet van 18 juli 2003;
11° de toezichthouder, bevoegd voor milieuhandhaving: de toezichthouder die bevoegd is voor milieuhandhaving, vermeld in artikel 12, 1°, van het besluit van de Vlaamse Regering van 12 december 2008 tot uitvoering van titel XVI van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;
12° vergunning: een lozings- of omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, respectievelijk verleend overeenkomstig het decreet van 18 juli 2003 of het decreet van 25 april 2014 betreffende de omgevingsvergunning, of het bodemsaneringsattest ter uitvoering van het decreet van 27 oktober 2006 betreffende de bodemsanering en de bodembescherming;
13° bedrijfsafvalwater: alle afvalwater dat niet afkomstig is van huishoudelijke activiteiten als vermeld als hoofdactiviteit met nummer 56 in de bijlage bij de wet van 26 maart 1971;
14° saneringscontract: het contract, vermeld in artikel 2.6.2.1. en 2.6.2.2 van het decreet van 18 juli 2003 inzake de sanering van afvalwater dat niet afkomstig is van huishoudelijke activiteiten;
15° permanente lozing: de lozing van afvalwater overeenkomstig de voorwaarden, vermeld in artikel 2.6.2.1 van het decreet van 18 juli 2003,dat afkomstig is uit normale bedrijfsactiviteiten gedurende de volledige en in principe ononderbroken looptijd van de vergunning voor exploitanten die het hele jaar door actief zijn, of tijdens de periodes van activiteit voor de exploitanten die slechts een gedeelte van het jaar activiteiten ontwikkelen;
16° tijdelijke lozing: de lozing van afvalwater overeenkomstig de voorwaarden, vermeld in artikel 2.6.2.1 van het decreet van 18 juli 2003, dat afkomstig is uit normale bedrijfsactiviteiten gedurende al dan niet periodieke korte of middellange periodes als vermeld in de vergunning van de exploitant en die verschillend is van een permanente lozing;
17° de noodlozing: de lozing overeenkomstig de voorwaarden, vermeld in artikel 2.6.2.2 van het decreet van 18 juli 2003;
18° de bronbemaling: bemaling die technisch noodzakelijk is voor de verwezenlijking van bouwkundige werken of de aanleg van openbare nutsvoorzieningen als vermeld in subrubriek 53.2 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;
19° RWZI: openbare rioolwaterzuiveringsinstallatie voor de behandeling van afvalwater dat aangevoerd wordt via openbare riolen of collectoren als vermeld in de rubriek 3.6.4 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, en overeenkomstig de beheersovereenkomst, vermeld in artikel 2.6.1.1.1, § 2, van het decreet van 18 juli 2003, die geëxploiteerd wordt door de nv Aquafin ter uitvoering van de beleidstaken, vermeld in hoofdstuk 2.3 van VLAREM II;
```

### flemish-sewage-plant-discharge-decree-2014 p-e9b2d9d0210027c2d8f09d24 (context by lk-4d4b032b-5974-42d5-acf8-3308a46ce843)

```text
20° RWZI restcapaciteit: de overblijvende capaciteit als de RWZI-ontwerpcapaciteit groter is dan de minimale capaciteit die noodzakelijk is voor de behandeling van het aangevoerde huishoudelijk (stedelijk) afvalwater;
21° capaciteit van de biologische straat: het debiet per dag (m3/d) waarvoor de biologische straat van de RWZI gedimensioneerd is, zonder rekening te houden met de piekfactordie de discontinue aanvoer van huishoudelijk afvalwater in rekening brengt (zijnde 1,714, namelijk Q24u/Q14u);
22° Qverg: het vergunde dagdebiet (m3/d) dat door de exploitant geloosd mag worden;
23° verdund afvalwater: afvalwater waarvan de biologische zuurstofvraag (BZV) gemiddeld lager is dan 100 mg/l.
```

### flemish-sewage-plant-discharge-decree-2014 p-f156aafd38e30bb521f919cc (context by lk-4d4b032b-5974-42d5-acf8-3308a46ce843)

```text
Als uit de beoordeling van de aansluitbaarheid van het bedrijfsafvalwater op de RWZI, vermeld in artikel 2, § 1, vierde lid, punt 6°, blijkt dat de verwerking van het bedrijfsafvalwater van de exploitant specifieke investeringsmaatregelen of specifieke exploitatiemaatregelen voor de RWZI vereist, wordt in de vergunning van de exploitant als bijzondere voorwaarde opgelegd dat een saneringscontract gesloten wordt.
```

### flemish-sewage-plant-discharge-decree-2014 p-022a43be5b3b959dfcef0457 (cited by lk-4d4b032b-5974-42d5-acf8-3308a46ce843)

```text
De economische toezichthouder stelt, in overleg met de nv Aquafin, de nadere vorm van en de richtlijnen voor de saneringscontracten vast. Er zijn minstens typecontracten beschikbaar voor permanente lozingen, tijdelijke lozingen en bronbemalingen.
De nv Aquafin bepaalt, onder toezicht van de economische toezichthouder, de berekeningswijze en de tarieven van de kosten.
```

### flemish-sewage-plant-discharge-decree-2014 p-8c09f0add4ebabaaf3d0438d (context by lk-4d4b032b-5974-42d5-acf8-3308a46ce843)

```text
Als de verwerking van het bedrijfsafvalwater van de exploitant specifieke investeringsmaatregelen vereist, worden de specifieke investeringskosten expliciet opgenomen in het saneringscontract. Het saneringscontract beschrijft daarbij minstens:
1° de motivering, de wijze van vaststelling en het bedrag van de specifieke investeringskosten;
2° de wijze van de facturatie van de specifieke investeringskosten aan de exploitant;
3° de voorwaarden voor het aanrekenen van de specifieke investeringskosten aan de exploitant;
4° de eigenaar van de investeringen;
5° de verbrekingsvergoeding ingeval van vroegtijdige stopzetting van de overeenkomst.
```

### flemish-sewage-plant-discharge-decree-2014 p-30714ca56bbea108fc0ca32f (context by lk-4d4b032b-5974-42d5-acf8-3308a46ce843)

```text
§ 2. De andere bedrijfsafvalwaters kunnen in principe, als de werking van de RWZI of het transport naar de RWZI niet wordt verstoord, geloosd worden op een RWZI.
```

### flemish-sewage-plant-discharge-decree-2014 p-372b3947e7a60414a5d54bf8 (cited by lk-4d4b032b-5974-42d5-acf8-3308a46ce843)

```text
In geval van een bronbemaling bevat het saneringscontract de berekeningswijze van de vergoeding V, vermeld in artikel 2.6.2.1, § 3, van het decreet van 18 juli 2003.
```

### flemish-sewage-plant-discharge-decree-2014 p-c194e50f0fa976b713d6fec6 (context by lk-4d4b032b-5974-42d5-acf8-3308a46ce843)

```text
Het saneringscontract beschrijft de berekeningswijze van de vergoeding voor de sanering van het geloosde bedrijfsafvalwater tijdens de noodlozing en de tarieven van de administratieve kosten en de specifieke exploitatiekosten. De vergoeding wordt berekend op basis van het geloosde bedrijfsafvalwater tijdens de noodlozing of, bij gebrek daaraan, op basis van het ongezuiverde bedrijfsafvalwater. De duur en frequentie van de noodlozing worden in rekening gebracht via een progressief tarief. De vergoeding bedraagt maximaal het bedrag van de heffing overeenkomstig artikel 4.2.2.1.10, § 1, van het decreet van 18 juli 2003. Naast de vergoeding kunnen, als dat van toepassing is, administratieve kosten of specifieke exploitatiekosten aangerekend worden.
Het saneringscontract vermeldt de wijze van de facturatie van de vergoeding voor de sanering van het geloosde bedrijfsafvalwater tijdens de noodlozing, van de administratieve kosten en van de specifieke exploitatiekosten aan de exploitant.
Als er zes maanden na het beëindigen van de noodlozing geen geldige analyseresultaten of debietgegevens beschikbaar zijn overeenkomstig de bepalingen in artikel 16, vervalt de aanrekening van de vergoeding door de nv Aquafin en worden de kosten voor de sanering van het geloosde bedrijfsafvalwater tijdens de noodlozing door de VMM aangerekend overeenkomstig artikel 4.2.2.1.10, § 1, van het decreet van 18 juli 2003.
```

### flemish-sewage-plant-discharge-decree-2014 p-53f2b9264b03920873ed8ea5 (context by lk-4d4b032b-5974-42d5-acf8-3308a46ce843)

```text
Als de verwerking van het bedrijfsafvalwater van de exploitant specifieke exploitatiemaatregelen vereist, worden de specifieke exploitatiekosten expliciet opgenomen in het saneringscontract. Het saneringscontract beschrijft daarbij minstens:
1° de motivering, de wijze van vaststelling en het tarief van de specifieke exploitatiekosten;
2° de wijze van de facturatie van de specifieke exploitatiekosten aan de exploitant;
3° de voorwaarden voor het aanrekenen van de specifieke exploitatiekosten aan de exploitant.
```

### flemish-sewage-plant-discharge-decree-2014 p-eafafcd57f1d64287f5463ef (cited by lk-4d4b032b-5974-42d5-acf8-3308a46ce843)

```text
Het saneringscontract bevat een tijdschema waarop minstens de begin- en einddatum van de lozing vermeld zijn. In geval van een tijdelijke lozing vermeldt het tijdschema ook de tijdstippen waarop het afvalwater geloosd kan worden. In geval van een lozing ten gevolge van een bronbemaling kan de begin- en einddatum indicatief aangegeven worden, waarbij de exploitant uiterlijk 48 uur na respectievelijk de start ende beëindiging van de lozing de nv Aquafin op de hoogte brengt van de werkelijke begin- en einddatum.
Het saneringscontract vermeldt de geldigheidsduur van het tijdschema en de procedure voor het vastleggen van een hernieuwd tijdschema. Het tijdschema wordt in elk geval voorafgaand aan de lozing in overleg tussen de nv Aquafin en de exploitant opgesteld.
Het saneringscontract is van rechtswege nietig als de lozing aangevat wordt zonder een geldig tijdschema. In elk geval blijft de verbrekingsvergoeding verschuldigd.
```

### flemish-sewage-plant-discharge-decree-2014 p-bd6e5be734238273df198db7 (context by lk-4d4b032b-5974-42d5-acf8-3308a46ce843)

```text
Het saneringscontract vermeldt de toegelaten vuilvrachten, alsook de samenstelling en het debiet van het afvalwater dat tijdens de lozing verwerkt kan worden. Die zijn in overeenstemming met de bepalingen van de vergunning van de exploitant en kunnen, in aanvulling op het tijdschema, vermeld in artikel 10, tijdsgebonden zijn.
```

### flemish-sewage-plant-discharge-decree-2014 p-e37d94f053dd73f3715687cc (cited by lk-4d4b032b-5974-42d5-acf8-3308a46ce843)

```text
De exploitant richt een aanvraag om een saneringscontract te sluiten aan de nv Aquafin. Als de aanvraag volledig is, is de aanvraagdatum de datum waarop de nv Aquafin de aanvraag ontvangt. De exploitant wordt daarvan schriftelijk op de hoogte gebracht door de nv Aquafin. Als de aanvraag onvolledig is, vraagt de nv Aquafin de ontbrekende gegevens op bij de exploitant. De aanvraagdatum is de datum waarop de nv Aquafin alle ontbrekende gegevens ontvangen heeft. De exploitant wordt daarvan schriftelijk op de hoogte gebracht door de nv Aquafin.
In geval van een permanente of tijdelijke lozing worden minstens de volgende documenten of gegevens bij de aanvraag gevoegd:
1° de vigerende vergunningen;
2° de motivering van de aanvraag, als het contract niet verplicht is volgens de vergunning;
3° de actuele samenstelling van het bedrijfsafvalwater in geval van een permanente lozing, de actuele samenstelling van het ongezuiverde en voorgezuiverde bedrijfsafvalwater in geval van een tijdelijke lozing;
4° de berekeningsnota van de heffing op de waterverontreiniging van de twee laatst vastgestelde heffingsjaren, als de exploitant heffingsplichtig was;
5° de geplande duur of periode van de lozing, de gevraagde vrachten en de samenstelling van het bedrijfsafvalwater, die als uitgangspunt gelden voor het contract.
In geval van een noodlozing worden minstens de volgende documenten of gegevens bij de aanvraag gevoegd:
1° de vigerende vergunningen of een schriftelijke verklaring van de exploitant als vermeld in artikel 2.6.2.2, § 2, 3°, van het decreet van 18 juli 2003;
2° de technische uitvoering van de noodaansluiting;
3° de actuele samenstelling van het ongezuiverde bedrijfsafvalwater, als die beschikbaar is op het tijdstip van de aanvraag;
4° de samenstelling van het geloosde bedrijfsafvalwater, als de noodlozing plaatsvond voorafgaand aan de aanvraag.
In geval van een bronbemaling worden minstens de volgende documenten of gegevens bij de aanvraag gevoegd:
1° de naam, het adres, het telefoonnummer en, in voorkomend geval, de btw-gegevens van de (maatschappelijke zetel van de) exploitant;
2° de locatie, het geschatte debiet, het merk- en serienummer van de debietmeters;
3° de start- en einddatum van de bronbemaling;
4° de aktename van de melding van de bronbemaling.
```

### flemish-sewage-plant-discharge-decree-2014 p-8fcc48ad5361f301107abd27 (context by lk-4d4b032b-5974-42d5-acf8-3308a46ce843)

```text
Saneringscontracten die niet voldoen aan de bepalingen van dit besluit, zijn geen saneringscontracten als vermeld in artikel 2.6.2.1 en 2.6.2.2 van het decreet van 18 juli 2003. De specifieke investeringsmaatregelen en de specifieke exploitatiemaatregelen die daardoor niet vergoed worden door de exploitant, zijn ten laste van de nv Aquafin en kunnen niet beschouwd worden als redelijke kosten als vermeld in de overeenkomst, vermeld in artikel 2.6.1.1, § 2, van het voormelde decreet.
```

### flemish-sewage-plant-discharge-decree-2014 p-5ee8901224f57ad2248b262d (context by lk-4d4b032b-5974-42d5-acf8-3308a46ce843)

```text
De VMM deelt, uiterlijk eenentwintigdagen na de ontvangst van het gemotiveerde contractvoorstel van de nv Aquafin, vermeld in artikel 23, eerste lid, haar advies over het contractvoorstel mee aan de nv Aquafin. Bij gebrek aan een advies binnen de gestelde termijn wordt de VMM geacht een gunstig advies te hebben uitgebracht.
Als het advies van de VMM gunstig is, deelt de nv Aquafin, uiterlijk veertiendagen na de ontvangst van het advies van de VMM, het door haar ondertekende contractvoorstel via een kennisgeving mee aan de exploitant.
Als het advies van de VMM niet gunstig is, legt de VMM, uiterlijk eenentwintig dagen na de ontvangst van het gemotiveerde contractvoorstel van de nv Aquafin, haar advies samen met het gemotiveerde contractvoorstel via een kennisgeving voor aan de minister.
De minister neemt, binnen eenentwintig dagen na de ontvangst van het gemotiveerde contractvoorstel en het advies van de VMM, een beslissing over het contractvoorstel en deelt die beslissing mee aan de nv Aquafin en aan de VMM. De nv Aquafin past het contractvoorstel overeenkomstig de beslissing van de minister aan. Als de minister geen beslissing neemt binnen de gestelde termijn, wordt het contractvoorstel door de nv Aquafin overeenkomstig het advies van de VMM aangepast. De nv Aquafin deelt het door haar ondertekende en aangepaste contractvoorstel, binnen veertien dagen na de ontvangst van de beslissing van de minister of na het verstrijken van de gestelde termijn, via een kennisgeving mee aan de exploitant.
```

### flemish-sewage-plant-discharge-decree-2014 p-2329699ea5fd59e361793797 (cited by lk-4d4b032b-5974-42d5-acf8-3308a46ce843)

```text
Uiterlijk achtentwintigdagen na de ontvangst van het contractvoorstel, vermeld in artikel 23, tweede lid, en in artikel 24, tweede en vierde lid, ondertekent de exploitant het contractvoorstel en legt het ondertekende saneringscontract voor aan de nv Aquafin via een kennisgeving, op straffe van nietigheid.
Als de exploitant binnen de termijn, vermeld in artikel 29, eerste lid, beroep instelt tegen het contractvoorstel van de nv Aquafin, geldt het door de exploitant niet-ondertekende contractvoorstel als saneringscontract tot de datum waarop over het beroep uitspraak wordt gedaan. In afwijking van het eerste lid, ondertekent de exploitant in voorkomend geval het in beroep bevestigde of het na de uitspraak in beroep aangepaste en door de nv Aquafin ondertekende contractvoorstel op straffe van nietigheid en stuurt het naar de nv Aquafin binnen achtentwintig dagen.
```

### flemish-sewage-plant-discharge-decree-2014 p-3c46348ad5024d74adaee818 (context by lk-4d4b032b-5974-42d5-acf8-3308a46ce843)

```text
Uiterlijk veertien dagen na de ontvangst van het door beide partijen ondertekende saneringscontract legt de nv Aquafin een afschrift van het ondertekende saneringscontract voor aan de VMM.
```

### flemish-integral-water-policy-decree-2018-codified p-3b84570554dbd2835884b4b0 (context by lk-4d4b032b-5974-42d5-acf8-3308a46ce843)

```text
ART 2.6.2.1. (vanaf 2023-01-23)
```

### flemish-integral-water-policy-decree-2018-codified p-638b4e6340bf9254e701d353 (cited by lk-4d4b032b-5974-42d5-acf8-3308a46ce843)

```text
§1. De Vennootschap sluit in het kader van de aan haar toevertrouwde taken, vermeld in artikel 2.6.1.1.1., §2, en onder toezicht van de Vlaamse Milieumaatschappij, een saneringscontract met de exploitant op vraag van de exploitant zelf of wanneer dit als bijzondere voorwaarde in haar lozings- of omgevingsvergunning werd opgenomen en de exploitant aldus verplicht is een saneringscontract te sluiten.
Het saneringscontract heeft betrekking op de sanering van het geloosde afvalwater dat afkomstig is uit de normale bedrijfsactiviteiten, vermeld in de omgevings- of lozingsvergunning of dat afkomstig is uit een bronbemaling waarvoor een schriftelijke toelating van de Vennootschap verkregen werd overeenkomstig artikel 5.53.6.1.1, §2, van titel II van het Vlarem.
De lozing kan permanent of tijdelijk van aard zijn, maar vindt steeds plaats gedurende een op voorhand vastgelegde periode en is niet het gevolg van een calamiteit als vermeld in artikel 2.6.2.2., §1, tweede lid.
Het afvalwater kan afkomstig zijn van het water geleverd door een openbare watervoorzieningsmaatschappij of van een eigen waterwinning.
```

### flemish-integral-water-policy-decree-2018-codified p-e00d013f49a9c02a4fff279b (cited by lk-4d4b032b-5974-42d5-acf8-3308a46ce843)

```text
§2. Het afvalwater dat het voorwerp uitmaakt van dit saneringscontract:
1° is niet afkomstig uit huishoudelijke activiteiten. Het omvat dus alle afvalwater afkomstig van activiteiten als vermeld in de bijlage 5, met uitzondering van de activiteit 56 « lozingen uit huishoudelijke activiteiten »;
2° en wordt geloosd in:
a) een openbare riolering aangesloten op een operationele openbare rioolwaterzuiveringsinstallatie;
b) een operationele openbare rioolwaterzuiveringsinstallatie via een bestaande privaatrechtelijke of ten laste van de vergunde exploitant aan de Vennootschap voor uitvoering opgedragen toevoerleiding;
c) een openbare riolering waarvan de aansluiting op een operationele of overeenkomstig artikel 2.6.1.1.1., §2 ter uitvoering aan de Vennootschap opgedragen openbare waterzuiveringsinstallatie is voorzien op basis van het zoneringsplan, vermeld in artikel 10.2.3, §1, 20°, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, geldig op 1 januari van het jaar in kwestie;
3° en maakt het voorwerp uit van een omgevings- of lozingsvergunning of een schriftelijke toelating van de Vennootschap voor het lozen van water afkomstig van een bronbemaling overeenkomstig artikel 5.53.6.1.1, §2, van titel II van het Vlarem.
```

### flemish-integral-water-policy-decree-2018-codified p-1d07296aa7072abb39b834fb (cited by lk-4d4b032b-5974-42d5-acf8-3308a46ce843)

```text
§3. De Vlaamse Regering legt nadere regels vast inzake:
1° de vorm van de saneringscontracten, dit op voorstel van de Vlaamse Milieumaatschappij;
2° de voorwaarden voor het sluiten van een contract indien dit niet verplicht is in de lozings- of omgevingsvergunning;
3° de te volgen procedure voor het sluiten van een saneringscontract;
4° de inhoudelijke vermeldingen van het contract;
5° de verwerkbaarheid van het afvalwater op een rioolwaterzuiveringsinstallatie.
Hierbij zullen de bepalingen van het contract inhoudelijk minstens bevatten:
1° in hoofde van de Vennootschap, een opsomming en de berekeningswijze van de specifieke investeringskosten of exploitatiekosten, noodzakelijk voor de verwerking van het afvalwater;
2° de meldingsprocedure voor de lozing;
3° een tijdschema van de geplande lozing en de vuilvrachten die conform de vergunning verwerkt kunnen worden;
4° voor lozingen ten gevolge van een bronbemaling de wijze waarop de vergoeding V berekend wordt.
```

### flemish-integral-water-policy-decree-2018-codified p-1c113466c7756898300f6c66 (context by lk-4d4b032b-5974-42d5-acf8-3308a46ce843)

```text
ART 2.6.2.2. (vanaf 2023-01-23)
```

### flemish-vlarem-ii-1995 p-d39c921b1966fad187a5c447 (context by lk-4d4b032b-5974-42d5-acf8-3308a46ce843)

```text
§2 ...
```

### flemish-vlarem-ii-1995 p-284b0a5087c1acc8ee9a0d63 (cited by lk-4d4b032b-5974-42d5-acf8-3308a46ce843)

```text
ART. 5.53.6.1.1. (vanaf 2025-04-08)
De bepalingen van deze onderafdeling zijn van toepassing op de activiteiten, vermeld in subrubriek 53.2 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-052c41a519fa0dac1bcb47a5 (context by lk-4d4b032b-5974-42d5-acf8-3308a46ce843)

```text
ART. 5.53.6.1.2. (vanaf 2025-04-08)
```

### flemish-vlarem-ii-1995 p-2d44f5903010f804aab1e814 (context by lk-4d4b032b-5974-42d5-acf8-3308a46ce843)

```text
§4. Het bemalingswater dat niet opnieuw in de ondergrond gebracht wordt of nuttig hergebruikt kan worden, wordt geloosd in oppervlaktewater, in een kunstmatige afvoerweg voor hemelwater of in het gedeelte van de gescheiden riolering dat bestemd is voor de afvoer van hemelwater, tenzij die conform de beste beschikbare technieken niet bereikbaar zijn.
```

### flemish-vlarem-ii-1995 p-3fafaac3c3276ca2d8722b8b (cited by lk-4d4b032b-5974-42d5-acf8-3308a46ce843)

```text
§5. Lozing op een openbare riolering is alleen toegestaan als het conform de beste beschikbare technieken niet mogelijk is om zich op een andere manier van dat water te ontdoen. Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, mag bemalingswater niet geloosd worden in de openbare riolering als via openbaar domein een kunstmatige afvoer voor hemelwater of oppervlaktewater bereikt kan worden door een leiding van maximaal 200 meter vanaf de locatie waar de bemalingspomp staat.
Volumes groter dan 10 m³ per uur mogen alleen geloosd worden in een openbare riolering die is aangesloten op een rioolwaterzuiveringsinstallatie, na de uitdrukkelijke toelating van de exploitant van die installatie.
De lozing van het bemalingswater veroorzaakt geen wateroverlast voor derden.
```

### flemish-vlarem-ii-1995 p-de0cff12491d34fb83946353 (context by lk-4d4b032b-5974-42d5-acf8-3308a46ce843)

```text
ART 5.53.6.1.4. (vanaf 2025-04-08)
Met behoud van de toepassing van artikel 5.53.3.1 wordt in een meetinrichting voorzien zodat per watervoerende laag het volume bemalingswater dat niet opnieuw in de watervoerende laag gebracht kan worden, en het volume bemalingswater dat nuttig gebruikt wordt, bepaald kunnen worden. Tenzij anders bepaald in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, is de meetinrichting een meetinrichting als vermeld in artikel 5.53.3.2.
In afwijking van artikel 5.53.3.1 wordt een ontluchtingssysteem bij bovengrondse pompen niet beschouwd als een aftappunt, op voorwaarde dat niet-gebruikte aansluitpunten van het ontluchtingssysteem lekdicht afgesloten zijn en de eventueel open delen van het systeem minstens met een aangehecht rooster met openingen van maximaal 50 x 50 mm of met een gelijkwaardig alternatief worden afgedekt.
```

### flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03 p-7fc0aeceae4d5d3fa56e8cda (context by lk-4d4b032b-5974-42d5-acf8-3308a46ce843)

```text
49.1. | poliklinieken en woonzorgcentra die erkend zijn door de Vlaamse Gemeenschap conform artikel 38 van het Woonzorgdecreet van 15 februari 2019 | | | | | | | 3
49.2. | ziekenhuizen, erkend door de Vlaamse Gemeenschap met toepassing van het koninklijk besluit van 10 juli 2008 houdende coördinatie van de wet betreffende de ziekenhuizen en andere verzorgingsinrichtingen | | | | | | | 2 | G
49.3. | […] | | | | | | | 2 | G
50. | Zout (strooizout) opslagplaatsen van strooizout, met uitzondering van de opslagplaatsen, vermeld in rubriek 48, van meer dan 20 ton | | | | | | | 2 | | | | A
51. | INGEPERKT GEBRUIK VAN GENETISCH GEMODIFICEERDE OF PATHOGENE ORGANISMEN In deze rubriek wordt verstaan onder risiconiveau het risiconiveau dat resulteert uit de analyse van de risico’s van het gebruik van genetisch gemodificeerde organismen of pathogene organismen op de gezondheid van de mens en op het leefmilieu, volgens de voorschriften van afdeling 5.51.3 van dit besluit.
51.1. | genetisch gemodificeerde organismen (ggo’s): inrichtingen voor activiteiten, waarbij organismen genetisch worden gemodificeerd, of waar dergelijke genetisch gemodificeerde organismen worden gekweekt, opgeslagen, getransporteerd, vernietigd, verwijderd of anderszins gebruikt
51.1. | Uitzondering: Deze rubriek is niet van toepassing op inrichtingen: - waar micro-organismen ontstaan door de aanwending van technieken of methoden van genetische modificatie, die opgesomd staan in bijlage 1.5.1.1.B van dit besluit; - waar ingeperkt gebruik plaatsvindt van uitsluitend typen van genetisch gemodificeerde micro-organismen (ggm’s) die op basis van de criteria van bijlage 1.5.1.2.A van dit besluit onschadelijk zijn voor de menselijke gezondheid en het milieu, opgesomd in bijlage 1.5.1.2.B van dit besluit; - waar de opslag, de kweek, het transport, de vernietiging, de verwijdering of het gebruik plaatsvindt van genetisch gemodificeerde organismen die op de markt zijn gebracht overeenkomstig richtlijn 2001/18/EG of krachtens andere communautaire wetgeving die voorziet in een specifieke milieurisicobeoordeling die vergelijkbaar is met die van richtlijn 2001/18/EG, op voorwaarde dat het ingeperkte gebruik in overeenstemming is met de voorwaarden die eventueel aan de toestemming of vergunning tot op de markt brengen zijn verbonden.
51.1. | 1° | | | inrichtingen voor activiteiten van risiconiveau 1 | | | | 3
51.1. | 2° | | | inrichtingen voor activiteiten van maximaal risiconiveau 2 | | | | 1 | G | N
51.1. | 3° | | | inrichtingen voor activiteiten van maximaal risiconiveau 3 | | | | 1 | G | A | M2
51.1. | 4° | | | inrichtingen voor activiteiten van maximaal risiconiveau 4 | | | | 1 | G | A | M2
51.2. | Pathogene organismen
51.2. | andere inrichtingen dan de inrichtingen, vermeld in rubriek 51.1, voor activiteiten waarbij doelbewust pathogene organismen worden gekweekt, opgeslagen, getransporteerd, vernietigd, verwijderd of anderszins gebruikt :
51.2. | 1° | inrichtingen voor activiteiten van maximaal risiconiveau 2 | | | | | | 1 | G | N
51.2. | 2° | inrichtingen voor activiteiten van maximaal risiconiveau 3 | | | | | | 1 | G | A | M2
51.2. | 3° | inrichtingen voor activiteiten van maximaal risiconiveau 4 | | | | | | 1 | G | A | M2
52. | Indirecte lozingen in grondwater Uitzonderingen: 1° indirecte lozingen in grondwater waarvoor een toelating verleend is of een melding met aktename gedaan is overeenkomstig het besluit van de Vlaamse Regering van 14 juli 2023 houdende reglementering inzake de kwaliteit en de productie, de levering en het gebruik van teruggewonnen water; 2° op voorwaarde dat de wettelijke bepalingen worden toegepast: a) de uitspreiding van meststoffen en pesticiden; b) de injectie van kooldioxidestromen met het oog op opslag in geologische formaties die door hun aard blijvend ongeschikt zijn voor andere doeleinden; c) het terugvoeren van bij de winning van aardwarmte opgepompt water in hetzelfde geothermische reservoir.
52.1. | handelingen binnen de waterwingebieden en de beschermingszone type I, II of III
52.1.1. | indirecte lozing in grondwater:
52.1.1. | 1° | | | indirecte lozing van huishoudelijk afvalwater in grondwater | | | | 2 | W
```

### flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03 p-616080d736b9a0de54f47319 (cited by lk-4d4b032b-5974-42d5-acf8-3308a46ce843)

```text
52.1.1. | 2° | | | indirecte lozing van bedrijfsafvalwater in grondwater | | | | 1 | M,W | A | M2 | O
52.1.2. | binnen de beschermingszones type III: niet elders ingedeelde handelingen die krachtens artikel 3 van het besluit van de Vlaamse Regering van 27 maart 1985 houdende reglementering van de handelingen binnen de waterwingebieden en de beschermingszones verboden zijn binnen de beschermingszones type II | | | | | | | 2 | W | | | A
52.2. | handelingen buiten de waterwingebieden en de beschermingszones type I, II of III: Uitzondering: 1° indirecte lozing van huishoudelijk afvalwater in grondwater is niet ingedeeld. 2° indirecte lozing van bedrijfsafvalwater in grondwater | | | | | | | 2 | W | | | O
53. | Winning van grondwater (De hierna vermelde debieten betreffen de totale capaciteit van alle grondwaterwinningen die samen met andere inrichtingen als een geheel moet worden beschouwd overeenkomstig de definitie van milieutechnische eenheid, vermeld in artikel 1.1.2 van van dit besluit.) Uitzondering: De hierna vermelde inrichtingen die buiten beschermingszone type III liggen zijn niet ingedeeld: a. een grondwaterwinning waaruit het water uitsluitend met een hand-, voet-, of neuspomp wordt opgepompt b. een grondwaterwinning tot maximaal 150 m³ per jaar, waarvan het water uitsluitend voor huishoudelijke doeleinden wordt gebruikt; c. een bemaling met een netto opgepompt debiet van maximaal 150 m³ per jaar, noodzakelijk om een van de volgende activiteiten uit te voeren: 1) het gebruik of de exploitatie van constructies of terreinen mogelijk maken of houden; 2) onderhoudswerken uitvoeren aan die constructies die op het terrein aanwezig zijn, en voor andere toepassingen dan de toepassingen die ingedeeld zijn in rubriek 53.5, 1°, of 53.5, 2°, van de indelingslijst; d. een bemaling die technisch noodzakelijk is voor de volledige verwezenlijking van werken of de aanleg van nutsvoorzieningen, of die uitgevoerd wordt in het kader van een archeologisch vooronderzoek als vermeld in en conform het Onroerenderfgoeddecreet van 12 juli 2013, met inbegrip van het opnieuw in de ondergrond brengen van bemalingswater, met een opgepompt debiet van minder dan 1000 m³ per dag en minder dan 10.000 m³ per jaar en een verlaging van het grondwaterpeil tot maximaal vier meter onder het maaiveld gedurende een periode van maximaal veertien dagen na de opstart van de bemaling. Het nuttige gebruik tot 5000 m³ bemalingswater per jaar is inbegrepen in deze uitzondering.
| De hierna vermelde inrichtingen zijn niet ingedeeld, ongeacht de ligging in beschermingszone type III: een drainering bij particuliere wooneenheden uitvoeren of ter naleving van wettelijke verplichtingen voor de exploitatie van inrichtingen of voor de exploitatie van openbare wegen (met inbegrip van tunnels) of infrastructuur voor openbaar vervoer
53.1. | aanleg en exploitatie van een grondwaterwinning, met inbegrip van het weer in de ondergrond brengen van grondwater in dezelfde watervoerende laag en het nuttige gebruik tot maximaal 5000 m³ grondwater, voor de uitvoering van:
| 1° proefbemalingen gedurende minder dan één maand; | | | | | | | 3
| 2° proefpompingen voor andere grondwaterwinningen dan bemalingen gedurende minder dan drie maanden. | | | | | | | 3
53.2. | bemaling die technisch noodzakelijk is voor de verwezenlijking van werken of de aanleg van nutsvoorzieningen, allebei met inbegrip van het weer in de ondergrond brengen van bemalingswater en het nuttige gebruik tot maximaal 5000 m³ bemalingswater per jaar:
53.2. | 1° | | met een netto opgepompt volume per IIOA van maximaal 30.000 m3 | | | | | 3
53.2. | 2° | | met een netto opgepompt volume per IIOA van meer dan 30.000 m3 en maximaal 180.000 m³, en
53.2. | 2° | | a) | | | | de verlaging van het grondwaterpeil wordt beperkt tot maximaal vier meter onder het maaiveld, en
53.2. | 2° | | | | | | 1° het netto opgepompt volume per dag bedraagt maximaal 1000 m³; | 3
53.2. | 2° | | | | | | 2° het netto opgepompt volume per dag bedraagt meer dan 1000 m³; | 2 | W, T | N
53.2. | 2° | | b) | | | | de verlaging van het grondwaterpeil bedraagt minstens voor een deel van de bemaling meer dan vier meter onder het maaiveld | 2 | W, T | N
| 3° | | met een netto opgepompt volume per IIOA van meer dan 180.000 m³ | | | | | 1 | W, T | N
53.3. | drainering om het gebruik of de exploitatie van gronden of terreinen mogelijk te maken of te houden, met inbegrip van herinfiltratie en lozing van drainagewater. Als het gedraineerde grondwater niet gravitair wordt afgevoerd, geldt naargelang de toepassing rubriek 53.2, 53.5, 53.8, 53.10 of 53.11, en niet rubriek 53.3.
53.3. | 1° een drainering voor landbouwdoeleinden op aaneengesloten percelen met een oppervlakte van 50 ha of meer | | | | | | | 1
53.3. | 2° andere bestaande drainering dan de drainering, vermeld in punt 1° | | | | | | | 3
53.3. | 3° andere historische drainering dan de drainering, vermeld in punt 1° en punt 2° | | | | | | | 3 | | N
```

### flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03 p-c71c1ef07d662b2559e980e2 (context by lk-4d4b032b-5974-42d5-acf8-3308a46ce843)

```text
53.3. | 4° nieuwe drainering, die minstens gedeeltelijk in of op een afstand van minder dan 500 meter van speciale beschermingszones of het Vlaams Ecologisch Netwerk of "valleigebied" of "vallei- en brongebied" ligt | | | | | | | 2
53.3. | 5° andere drainering, dan de drainering, vermeld in punt 1°, punt 2°, punt 3° en punt 4° | | | | | | | 3
53.4. | ...
53.5. | bemaling noodzakelijk om: 1) het gebruik of de exploitatie van constructies of terreinen mogelijk te maken of te houden; 2) onderhoudswerken uit te voeren aan de constructies die op het terrein aanwezig zijn.
53.5. | In deze rubriek is inbegrepen: het nuttige gebruik van bemalingswater tot maximaal 5000 m³ per jaar en het weer in de ondergrond brengen van bemalingswater. De bemaling is noodzakelijk voor:
53.5. | 1° | | | de exploitatie van openbare wegen (met inbegrip van tunnels) of infrastructuur voor openbaar vervoer
53.5. | | | | a) met een netto opgepompt debiet van maximaal 30.000 m³ per jaar | | | | 3
53.5. | | | | b) met een netto opgepompt debiet van meer dan 30.000 m³ per jaar; | | | | 2 | W
53.5. | 2° | | | de waterbeheersing van mijnverzakkingsgebieden, ook als dat water wordt gebruikt voor de openbare watervoorziening, als de diepte van de waterwinning:
| | | | a) minder dan 10 m bedraagt, met een opgepompt debiet van maximaal 5000 m3 per jaar; | | | | 3
| | | | b) minder dan 10 m bedraagt, met een opgepompt debiet van meer dan 5000 m3 per jaar tot en met 30.000 m3 per jaar; | | | | 2 | W | N
| | | | c) 10 m of meer bedraagt, of met een opgepompt debiet van meer dan 30.000 m3 per jaar; | | | | 1 | W | N
| 3° | | | voor andere doeleinden dan de doeleinden, vermeld in punt 1° en 2°
| | | | a) met een netto opgepompt debiet van meer dan 150 m³ per jaar tot maximaal 5000 m³ per jaar; | | | | 3
| | | | b) met een netto opgepompt debiet van meer dan 5000 m3 per jaar tot en met 30.000 m3 per jaar; | | | | 2 | W | N
| | | | c) met een netto opgepompt debiet van meer dan 30.000 m3 per jaar | | | | 1 | W | N
53.6. | aanleg en exploitatie van een grondwaterwinning die gebruikt wordt voor thermische energieopslag in watervoerende lagen, met inbegrip van terugpompingen en het nuttige gebruik van het spuiwater:
53.6. | 1° | | | met een opgepompt debiet van maximaal 30.000 m3/jaar, en
53.6. | | | | a) alle putten hebben een diepte die kleiner is dan of gelijk is aan het locatiespecifieke dieptecriterium, zoals weergegeven op de kaart die is opgenomen in bijlage 2quater, die bij dit besluit is gevoegd; | | | | 3
53.6. | | | | b) minstens 1 put heeft een diepte die groter is dan het locatiespecifieke dieptecriterium, zoals weergegeven op de kaart die is opgenomen in bijlage 2quater, die bij dit besluit is gevoegd, en alle putten zijn minder diep dan 500 m ten opzichte van het maaiveld; | | | | 2 | W | N
```

### flemish-vlarel-2010 p-90bb5697c77a526a3d608f02 (context by lk-5f0224b1-74cd-40f7-9e91-be89ad6376f2)

```text
§ 4. De bevoegde afdeling brengt de persoon op de hoogte van de schorsing of het verval van rechtswege van zijn erkenning.
```

### flemish-vlarel-2010 p-f6c6164ef053fcbf5348a2cc (cited by lk-5f0224b1-74cd-40f7-9e91-be89ad6376f2)

```text
ART. 6. (vanaf 2026-01-01 tot 2026-12-10)
De erkenningen worden ingedeeld in de volgende categorieën :
1° deskundigen :
a) milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, vermeld in artikel 1.3.1.1, § 1, van titel II van het VLAREM, met betrekking tot een of meer van de domeinen, vermeld in bijlage 4, die bij dit besluit is gevoegd;
b) milieudeskundige in de discipline bodemcorrosie, vermeld in artikel 1.3.1.1, § 1, van titel II van het VLAREM;
c) milieudeskundige in de discipline geluid en trillingen, vermeld in artikel 1.3.1.1, § 2, van titel II van het VLAREM, met betrekking tot een van de deeldomeinen of voor beide :
1) geluid, voor :
a. het uitvoeren van akoestische onderzoeken, het opstellen en begeleiden van saneringsplannen volgens de bijlagen 4.5.2 en 4.5.3 van titel II van het VLAREM en het beproeven of controleren van apparaten en inrichtingen die lawaai kunnen veroorzaken, die bestemd zijn om het lawaai te meten of de hinder ervan te verhelpen;
b. optioneel, het beproeven of controleren van apparaten en inrichtingen die bestemd zijn om het lawaai te dempen of op te slorpen;
2) trillingen, voor het uitvoeren van trillingsmetingen, het opstellen en begeleiden van saneringsplannen en het beproeven of controleren van apparaten en inrichtingen die trillingen kunnen veroorzaken, die bestemd zijn om trillingen te meten of de hinder ervan te verhelpen;
d) MER-deskundige : deskundige voor het opstellen van milieueffectrapporten als vermeld in titel IV van het decreet Milieubeleid, met betrekking tot een of meer van de volgende disciplines en deeldomeinen :
1) mens : gezondheid, mobiliteit en ruimtelijke aspecten;
2) biodiversiteit;
3) bodem : pedologie en geologie;
4) water : geohydrologie, oppervlakte- en afvalwater, en mariene waters;
5) lucht : geur en luchtverontreiniging;
6) ...
7) geluid en trillingen : geluid en trillingen;
8) klimaat;
9) landschap, bouwkundig erfgoed en archeologie : landschap, bouwkundig erfgoed en archeologie;
```

### flemish-vlarel-2010 p-249bc6a48b44d16b96006a10 (context by lk-5f0224b1-74cd-40f7-9e91-be89ad6376f2)

```text
e) VR-deskundige : deskundige voor het opstellen van omgevings- en ruimtelijke veiligheidsrapporten als vermeld in titel IV van het decreet Milieubeleid;
f) airco-energiedeskundige: deskundige voor het uitvoeren van keuringen aan airconditioningsystemen of gecombineerde airconditioning- en ventilatiesystemen met een nominaal vermogen van meer dan 70 kW als vermeld in artikel 5.16.3.3, § 3, eerste lid, 4°, van titel II van het VLAREM;
g) MER-coördinator: deskundige die het opstellen van milieueffectrapporten als vermeld in titel IV van het decreet Milieubeleid coördineert;
h) deskundige overstromingsattest: deskundige voor het opstellen van een overstromingsattest als vermeld in artikel 8/2 van het besluit van de Vlaamse Regering van 20 juli 2006 tot vaststelling van nadere regels voor de toepassing van de watertoets, tot aanwijzing van de adviesinstanties en tot vaststelling van nadere regels voor de adviesprocedure bij de watertoets, vermeld in artikel 1.3.1.1 van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018;
2° technici :
a) technicus vloeibare brandstof als vermeld in artikel 2 van het besluit inzake het onderhoud en nazicht van centrale stooktoestellen;
b) technicus gasvormige brandstof als vermeld in artikel 2 van het besluit inzake het onderhoud en nazicht van centrale stooktoestellen;
c) ...;
d) stookolietechnicus : de erkende technicus als vermeld in artikel 6.5.6.3 van titel II van het VLAREM;
e) koeltechnicus van categorie I, II, III of IV als vermeld in artikel 4.4.8.4, artikel 5.2.2.5.2, § 9, artikel 5.16.3.3, § 1bis, artikel 6.8.1.1 of artikel 6.8.6.1 van titel II van het VLAREM;
f) technicus voor brandbeveiligingsapparatuur als vermeld in artikel 4.4.8.1 of artikel 6.8.2.1 van titel II van het VLAREM;
g) technicus voor elektrische schakelinrichtingen als vermeld in artikel 4.4.8.2 of artikel 6.8.3.1 van titel II van het VLAREM;
h) technicus voor apparatuur die oplosmiddelen bevat als vermeld in artikel 4.4.8.3 of artikel 6.8.4.1 van titel II van het VLAREM;
i) technicus voor klimaatregelingsapparatuur in bepaalde motorvoertuigen als vermeld in artikel 5.15.0.8, of artikel 6.8.5.1 van titel II van het VLAREM of artikel 5.2.4.4 van het VLAREMA;
3° milieucoördinatoren en milieuverificateurs, belast met de validatie van de decretale milieuaudit :
a) milieucoördinatoren als vermeld in artikel 4.1.9.1.2, § 2, 2°, d), van titel II van het VLAREM;
b) milieuverificateurs, belast met de validatie van de decretaal verplichte milieuaudit als vermeld in artikel 4.1.9.2.5, § 3, van titel II van het VLAREM;
4° opleidingscentra :
a) voor het verstrekken van de aanvullende vorming voor milieucoördinatoren, vermeld in artikel 4.1.9.1.2, § 3, van titel II van het VLAREM;
b) voor het uitreiken van het certificaat van bekwaamheid en bijscholing inzake vloeibare brandstof, vermeld in artikel 2 van het besluit inzake het onderhoud en nazicht van centrale stooktoestellen;
```

### flemish-vlarel-2010 p-841d56a1f20c4cf7b72c1a7b (context by lk-5f0224b1-74cd-40f7-9e91-be89ad6376f2)

```text
ART. 5. (vanaf 2013-05-03)
Het referentielaboratorium van het Vlaamse Gewest publiceert op zijn website :
1° de beoordelingscriteria van ringtesten en technische proeven, vermeld in bijlage 10, die bij dit besluit is gevoegd, per pakket;
2° de voorwaarden waaraan ringtesten moeten voldoen, vermeld in bijlage 10/1, die bij dit besluit is gevoegd;
3° welke ringtesten of technische proeven het organiseert.
Het referentielaboratorium van het Vlaamse Gewest brengt een laboratorium schriftelijk per brief of per e-mail op de hoogte van de beoordelingscriteria, voorafgaand aan de deelname aan een ringtest of technische proef, als die georganiseerd wordt door het referentielaboratorium van het Vlaamse Gewest.
Het referentielaboratorium van het Vlaamse Gewest wordt geacht erkend te zijn als laboratorium in de verschillende disciplines en deeldomeinen als vermeld in artikel 6, 5°.
```

### flemish-vlarel-2010 p-9f4d0be9119fdb71d977fa93 (cited by lk-5f0224b1-74cd-40f7-9e91-be89ad6376f2)

```text
ART. 11. (vanaf 2013-05-03)
De hierna vermelde bijzondere erkenningsvoorwaarden gelden voor een milieudeskundige in de discipline geluid en trillingen, vermeld in artikel 6, 1°, c) :
1° een natuurlijke persoon zijn;
2° a) hetzij minstens de graad van master of een daarmee gelijkgeschakelde graad hebben behaald en minstens drie jaar praktische ervaring hebben met het uitvoeren van opdrachten in het kader van de erkenning, verworven binnen vijf jaar voorafgaand aan de erkenningsaanvraag;
b) hetzij minstens de graad van bachelor of een daarmee gelijkgeschakelde graad hebben behaald en minstens vijf jaar praktische ervaring hebben met het uitvoeren van opdrachten in het kader van de erkenning, verworven binnen zeven jaar voorafgaand aan de erkenningsaanvraag;
3° met gunstig gevolg een opleiding hebben genoten waarin minstens de onderwerpen aan bod zijn gekomen, vermeld in bijlage 9, die bij dit besluit is gevoegd.
```

### flemish-vlarel-2010 p-78a9dbd97cd93248c61dad91 (context by lk-5f0224b1-74cd-40f7-9e91-be89ad6376f2)

```text
ART. 13. (vanaf 2013-05-03)
De hierna vermelde bijzondere erkenningsvoorwaarden gelden voor de VR-deskundige, vermeld in artikel 6, 1°, e) :
1° een natuurlijke persoon zijn;
2° a) hetzij minstens de graad van master of een daarmee gelijkgeschakelde graad hebben behaald en minstens drie jaar praktische ervaring hebben met het meewerken aan het opstellen van veiligheidsrapporten en het uitvoeren van kwantitatieve risicoanalyses, risico-inventarisaties en risico-evaluaties met betrekking tot risico's, voor mens en milieu, bij industriële ongevallen waarbij gevaarlijke stoffen betrokken zijn, verworven binnen vijf jaar voorafgaand aan de erkenningsaanvraag;
b) hetzij minstens de graad van bachelor of een daarmee gelijkgeschakelde graad hebben behaald en minstens vijf jaar praktische ervaring hebben met het meewerken aan het opstellen van veiligheidsrapporten en het uitvoeren van kwantitatieve risicoanalyses, risico-inventarisaties en risico-evaluaties met betrekking tot risico's, voor mens en milieu, bij industriële ongevallen waarbij gevaarlijke stoffen betrokken zijn, verworven binnen zeven jaar voorafgaand aan de erkenningsaanvraag;
3° met gunstig gevolg een opleiding hebben genoten waarin minstens de onderwerpen aan bod zijn gekomen, vermeld in bijlage 9, die bij dit besluit is gevoegd.
```

### flemish-vlarem-ii-1995 p-37ed6edf26a1bee103b19837 (context by lk-5f0224b1-74cd-40f7-9e91-be89ad6376f2)

```text
§ 1. Voor het nemen van monsters en het uitvoeren van metingen, beproevingen en analyses, als vermeld in de algemene en sectorale milieuvoorwaarden en in de bijzondere vergunningsvoorwaarden van bepaalde inrichtingen of onderdelen van inrichtingen, wordt verstaan onder :
1° een laboratorium in de discipline water: een laboratorium in de discipline water, erkend voor de uitvoering van die bemonsteringen, metingen, beproevingen of analyses met toepassing van het besluit van de Vlaamse Regering van 19 november 2010 tot vaststelling van het Vlaams reglement inzake erkenningen met betrekking tot het leefmilieu, voor het deeldomein afval-, oppervlakte-, grond- of drinkwater;
2° een laboratorium in de discipline lucht: een laboratorium in de discipline lucht, erkend voor de uitvoering van die bemonsteringen, metingen, beproevingen of analyses met toepassing van het besluit van de Vlaamse Regering van 19 november 2010 tot vaststelling van het Vlaams reglement inzake erkenningen met betrekking tot het leefmilieu;
3° een milieudeskundige in de discipline bodemcorrosie: een milieudeskundige in de discipline bodemcorrosie, erkend voor de uitvoering van die beproevingen met toepassing van het besluit van de Vlaamse Regering van 19 november 2010 tot vaststelling van het Vlaams reglement inzake erkenningen met betrekking tot het leefmilieu;
4° een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen: een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, erkend voor de uitvoering van die beproevingen met toepassing van het besluit van de Vlaamse Regering van 19 november 2010 tot vaststelling van het Vlaams reglement inzake erkenningen met betrekking tot het leefmilieu.
Niemand mag die monsternemingen, metingen, beproevingen en analyses uitvoeren zonder daarvoor in het bezit te zijn van een erkenning, in voorkomend geval als vermeld in :
1° in bijlage 3, 1°, van het besluit van de Vlaamse Regering van 19 november 2010 tot vaststelling van het Vlaams reglement inzake erkenningen met betrekking tot het leefmilieu voor een laboratorium in de discipline water;
2° in bijlage 3, 2°, van het besluit van de Vlaamse Regering van 19 november 2010 tot vaststelling van het Vlaams reglement inzake erkenningen met betrekking tot het leefmilieu voor een laboratorium in de discipline lucht;
3° in bijlage 4, van het besluit van de Vlaamse Regering van 19 november 2010 tot vaststelling van het Vlaams reglement inzake erkenningen met betrekking tot het leefmilieu voor een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen.
```

### flemish-vlarem-ii-1995 p-fa8179b1028bdebef5ca8ad2 (cited by lk-5f0224b1-74cd-40f7-9e91-be89ad6376f2)

```text
§ 2. Voor het uitvoeren van akoestische onderzoeken en het opstellen en het begeleiden van saneringsplannen als vermeld in de algemene en sectorale milieuvoorwaarden en in de bijzondere vergunningsvoorwaarden van bepaalde inrichtingen of onderdelen van inrichtingen, wordt met een milieudeskundige in de discipline geluid en trillingen bedoeld : een milieudeskundige in de discipline geluid en trillingen, deeldomein geluid, erkend volgens het besluit van de Vlaamse Regering van 19 november 2010 tot vaststelling van het Vlaams reglement inzake erkenningen met betrekking tot het leefmilieu.
```

### flemish-vlarem-ii-1995 p-6801b64f63f57aeeec3b6f4c (context by lk-5f0224b1-74cd-40f7-9e91-be89ad6376f2)

```text
§ 3. Om monsters te nemen en metingen, beproevingen en analyses uit te voeren als vermeld in de algemene en sectorale milieuvoorwaarden en in de bijzondere vergunningsvoorwaarden van bepaalde inrichtingen of onderdelen van inrichtingen, wordt verstaan onder een milieudeskundige in de discipline afval of bodem :
1° een laboratorium in de discipline afvalstoffen en andere materialen dat erkend is voor de uitvoering van bemonsteringen, metingen, beproevingen of analyses met toepassing van het VLAREL van 19 november 2010, voor afvalstoffen;
2° een laboratorium in de discipline bodem, deeldomein bodemsanering, dat erkend is voor de uitvoering van metingen, beproevingen of analyses met toepassing van het VLAREL van 19 november 2010, voor bodem en bodemmaterialen;
3° een bodemsaneringsdeskundige die erkend is met toepassing van het VLAREL van 19 november 2010, voor de resultaten in het kader van de uitvoering van bemonsteringen op bodem ter uitvoering van het Bodemdecreet van 27 oktober 2006 en het VLAREBO-besluit van 14 december 2007.
```

### flemish-vlarel-2010 p-83e16c23e7ac83f2788a7f4f (context by lk-5f0224b1-74cd-40f7-9e91-be89ad6376f2)

```text
§ 1. In afwijking van artikel 11, 3°, kan op basis van een aanvraag die moet worden ingediend binnen een termijn van vijf jaar, te rekenen vanaf de datum van de inwerkingtreding van dit besluit, een persoon die de onderwerpen, vermeld in bijlage 9, die bij dit besluit is gevoegd, niet heeft gevolgd, als milieudeskundige in de discipline geluid en trillingen in de van toepassing zijnde deeldomeinen worden erkend als hij minstens vijf jaar ervaring heeft met de uitvoering van opdrachten in het kader van de erkenning.
In afwijking van artikel 11, 3°, moet die milieudeskundige van wie de erkenning van rechtswege is vervallen en die zijn erkenning opnieuw aanvraagt, de opleiding, waarvan de inhoud wordt beschreven in bijlage 9, 1°, niet volgen als hij minstens vijf jaar ervaring heeft in de uitvoering van de opdrachten in het kader van de erkenning.
```

### flemish-vlarel-2010 p-210680f2eccc32b92194e441 (cited by lk-5f0224b1-74cd-40f7-9e91-be89ad6376f2)

```text
§ 2. De lichamen, erkend met toepassing van het koninklijk besluit van 2 april 1974 houdende de voorwaarden en modaliteiten voor de erkenning van de laboratoria en lichamen die, in het kader van de bestrijding van de geluidshinder, belast zijn met het beproeven van en de controle op apparaten en inrichtingen, zijn binnen de perken van hun erkenning erkend binnen het deeldomein geluid voor het beproeven en controleren van apparaten en inrichtingen die lawaai kunnen veroorzaken, die bestemd zijn om het lawaai te dempen, op te slorpen, te meten of de hinder ervan te verhelpen. Die erkenning geldt niet voor het opstellen en begeleiden van saneringsplannen als vermeld bijlage 4.5.3 van titel II van het VLAREM.
```

### flemish-vlarel-2010 p-c46f0930d183e4fce62e0d72 (context by lk-5f0224b1-74cd-40f7-9e91-be89ad6376f2)

```text
ART. 92. (vanaf 2013-05-03)
In afwijking van artikel 12, § 1, 3°, kan op basis van een aanvraag die moet worden ingediend binnen een termijn van vijf jaar, te rekenen vanaf de datum van inwerkingtreding van dit besluit, een persoon die de onderwerpen, vermeld in bijlage 9, die bij dit besluit is gevoegd, niet heeft gevolgd, als MER-deskundige in de van toepassing zijnde disciplines en deeldomeinen worden erkend als hij minstens vijf jaar ervaring heeft met het opstellen van milieueffectstudies.
In afwijking van artikel 12, § 1, 3°, moet die MER-deskundige van wie de erkenning van rechtswege is vervallen en die zijn erkenning opnieuw aanvraagt, de opleiding, waarvan de inhoud wordt beschreven in bijlage 9, 2° of 3°, niet volgen als hij minstens vijf jaar ervaring heeft in de uitvoering van de opdrachten in het kader van de erkenning.
```

### flemish-vlarem-ii-1995 p-fbde868f384bd1aa340a49c3 (context by lk-5f0224b1-74cd-40f7-9e91-be89ad6376f2)

```text
* opgelost koper | 2,0 | mg/l
* totaal koper | 3,0 | mg/l
cadmium: Zn win., Pb raff., Cd prod.
totaal cadmium | 0,60 | mg/l
totaal cadmium daggemiddelde | 0,40 | mg/l
totaal cadmium maandgemiddelde | 0,20 | mg/l
kwik: RECUP., WINNING, RAFFINAGE KWIK
totaal kwik | 0,15 | mg/l
totaal kwik daggemiddelde | 0,10 | mg/l
totaal kwik maandgemiddelde | 0,05 | mg/l
som opgeloste metalen Ni + Cr + Cd + As + Cu + Hg + Pb | 8,0 | mg/l
```

### flemish-vlarem-ii-1995 p-9560cc6c4357d024c490cfce (cited by lk-5f0224b1-74cd-40f7-9e91-be89ad6376f2)

```text
ART. 1.3.1.1. (vanaf 2019-04-01)
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-e2bbb6811dbf33a7c42fe427 (context by lk-6730e5c5-2edd-4a33-a6f4-4cde93fe18f7)

```text
NL
FR
DE
Andere informatie en diensten van de overheid: www.belgium.be
Menu
Belgisch Staatsblad
Bijlage van de
Rechtspersonen
Justel
databank
FAQ
Home
Justel databank
Dossiernummer : 2024071945
Naar boven
Naar boven
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-6a3ffd3cfd288f888e55db54 (cited by lk-6730e5c5-2edd-4a33-a6f4-4cde93fe18f7)

```text
Titel
2024008489
19 JULI 2024. - Besluit van de Vlaamse Regering tot vaststelling van het Vlaams verkeersreglement(NOTA : Raadpleging van vroegere versies vanaf 20-09-2024 en tekstbijwerking tot 10-07-2026)
Bron: Vlaamse Overheid
Publicatie: 20 september 2024
Nummer: 2024008489
bladzijde: 109326
Dossiernummer: 2024-07-19/45
Inwerkingtreding : 1 september 2026
Deze tekst wijzigt de volgende tekst:
1975120109
1 gearchiveerde versie
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-85e18185c3a0ba600d89bf96 (context by lk-6730e5c5-2edd-4a33-a6f4-4cde93fe18f7)

```text
Inhoudstafel
HOOFDSTUK 1. - Algemene bepalingen
Afdeling 1. - Toepassingsgebied
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-b5f39022c3539bebdd0f242a (cited by lk-6730e5c5-2edd-4a33-a6f4-4cde93fe18f7)

```text
Art. 61. Het koninklijk besluit van 1 december 1975 houdende algemeen reglement op de politie van het wegverkeer en van het gebruik van de openbare weg wordt opgeheven.
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-da66ec27b48244ef0bde6917 (cited by lk-6730e5c5-2edd-4a33-a6f4-4cde93fe18f7)

```text
Art. 62.Dit besluit treedt in werking op [1 1 juni 2027]1.
----------
(1)<BVR 2026-06-26/11, art. 1, 002; Inwerkingtreding : 20-07-2026>
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-5266f9d7f33372debb099edc (context by lk-6730e5c5-2edd-4a33-a6f4-4cde93fe18f7)

```text
Art. 63. De Vlaamse minister, bevoegd voor het gemeenschappelijk vervoer, de Vlaamse minister, bevoegd voor het algemeen mobiliteitsbeleid, en de Vlaamse minister bevoegd voor weggebonden mobiliteit en transport, zijn, ieder wat hem of haar betreft, belast met de uitvoering van dit besluit.
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-50ca62741d7cd66cc20924e6 (context by lk-6730e5c5-2edd-4a33-a6f4-4cde93fe18f7)

```text
Art. 60. Het is verboden:
1� de grenswaarden voor het geluidsniveau te overschrijden die zijn vastgesteld in het koninklijk besluit van 15 maart 1968 of het koninklijk besluit van 10 oktober 1974;
2� luchtbezoedelende gassen te verspreiden die de grenswaarden overschrijden die vastgesteld zijn door het koninklijk besluit van 15 maart 1968.
HOOFDSTUK 9. - Slotbepalingen
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-2afff791fdb8f0231bc4a29d (context by lk-6730e5c5-2edd-4a33-a6f4-4cde93fe18f7)

```text
Handtekening
Brussel, 19 juli 2024.
De minister-president van de Vlaamse Regering,
J. JAMBON
De Vlaamse minister van Mobiliteit en Openbare Werken,
L. PEETERS
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-a4b8549961f39363b14fa27b (cited by lk-6730e5c5-2edd-4a33-a6f4-4cde93fe18f7)

```text
Aanhef
Rechtsgrond
Dit besluit is gebaseerd op:
- de wet betreffende de politie over het wegverkeer, geco�rdineerd op 16 maart 1968, artikel 1, eerste lid, en artikel 54bis.
Vormvereisten
De volgende vormvereisten zijn vervuld:
- De Inspectie van Financi�n heeft advies gegeven op 18 oktober 2023.
- Dit ontwerp werd op 3 april 2024 meegedeeld aan de Europese Commissie, met toepassing van artikel 5 van richtlijn (EU) 2015/1535 van het Europees Parlement en de Raad van 9 september 2015 betreffende een informatieprocedure op het gebied van technische voorschriften en regels betreffende de diensten van de informatiemaatschappij.
- De Raad van State heeft advies 75.229/AV/3 gegeven op 6 maart 2024, met toepassing van artikel 84, � 1, eerste lid, 1�, van de wetten op de Raad van State, geco�rdineerd op 12 januari 1973.
Motivering
Dit besluit is gebaseerd op de volgende motieven:
- Het koninklijk besluit van 1 december 1975 houdende het algemeen reglement op de politie van het wegverkeer en van het gebruik van de openbare weg wordt gelijktijdig opgeheven door de federale overheid en de gewesten.
- De federale overheid en de gewesten brengen, elk voor wat hun bevoegdheden betreft, een eigen verkeersreglementering tot stand.
- Dit besluit moet worden gelezen in samenhang met het koninklijk besluit van 3 juni 2024 betreffende de Code van de openbare weg. Beide teksten zijn complementair.
Juridisch kader
Dit besluit sluit aan bij de volgende regelgeving:
- Het koninklijk besluit van 3 juni 2024 betreffende de Code van de openbare weg.
Initiatiefnemer
Dit besluit wordt voorgesteld door de Vlaamse minister van Mobiliteit en Openbare Werken.
Na beraadslaging,
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-c12b76eeef1db2c3541c1135 (context by lk-6730e5c5-2edd-4a33-a6f4-4cde93fe18f7)

```text
DE VLAAMSE REGERING BESLUIT:
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-6668cd77f0620334ac99112c (context by lk-6730e5c5-2edd-4a33-a6f4-4cde93fe18f7)

```text
Tekst
HOOFDSTUK 1. - Algemene bepalingen
Afdeling 1. - Toepassingsgebied
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-744580074a94b9e2d2a27771 (cited by lk-6730e5c5-2edd-4a33-a6f4-4cde93fe18f7)

```text
Artikel 1. Dit besluit geldt binnen het Vlaamse Gewest voor het verkeer op de openbare weg en het gebruik ervan.
Spoorvoertuigen die van de openbare weg gebruik maken, vallen niet onder de toepassing van dit besluit.
Afdeling 2. - Definities
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-ef7342bb6ef4a67ffe9c3007 (cited by lk-6730e5c5-2edd-4a33-a6f4-4cde93fe18f7)

```text
Art. 2. In dit besluit wordt verstaan onder:
1� gemeentelijke parkeerkaart: een kaart die de gemeente uitreikt en die de houder ervan recht geeft op een bijzondere parkeerregeling conform een reglement dat de gemeente vaststelt;
2� koninklijk besluit van 15 maart 1968: het koninklijk besluit van 15 maart 1968 houdende algemeen reglement op de technische eisen waaraan de auto's, hun aanhangwagens, hun onderdelen en hun veiligheidstoebehoren moeten voldoen;
3� koninklijk besluit van 10 oktober 1974: het koninklijk besluit van 10 oktober 1974 houdende algemeen reglement op de technische eisen waaraan de bromfietsen, de motorfietsen en hun aanhangwagens moeten voldoen;
4� koninklijk besluit van 3 juni 2024: het koninklijk besluit van 3 juni 2024 betreffende de Code van de openbare weg.
Met uitzondering van de begrippen, vermeld in het eerste lid, hebben de begrippen in dit besluit de betekenis, vermeld in het koninklijk besluit van 3 juni 2024.
HOOFDSTUK 2. - Bevoegde personen en signaalgevers
Afdeling 1. - Bevoegde personen
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-12aea6a5af80fb8c9fb45508 (context by lk-6730e5c5-2edd-4a33-a6f4-4cde93fe18f7)

```text
Art. 3. Onverminderd de bevoegdheid van andere personen, zijn de volgende personen bevoegd om toezicht uit te oefenen op de naleving van dit besluit:
1� de personeelsleden die zijn aangewezen voor het toezicht op de openbare weg;
2� de wegeninspecteurs, vermeld in artikel 16 van het decreet van 3 mei 2013 betreffende de bescherming van de verkeersinfrastructuur in geval van bijzonder wegtransport;
3� de personeelsleden die de Vlaamse minister, bevoegd voor het gemeenschappelijk vervoer, de Vlaamse minister, bevoegd voor het algemeen mobiliteitsbeleid, en de Vlaamse minister, bevoegd voor weggebonden mobiliteit en transport, aanwijst ;
4� de personeelsleden van het Agentschap voor Natuur en Bos die zijn aangewezen voor het toezicht op de domeinbossen, voor de minder belangrijke openbare wegen die binnen de domeinbossen liggen, vermeld in artikel 12septies, � 2, tweede lid, van het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu, en artikel 4, punt 10, van het Bosdecreet van 13 juni 1990;
5� het personeel van de maatschappijen voor het geregeld openbaar vervoer, die bekleed zijn met een mandaat van gerechtelijke politie, bij de uitoefening van hun dienst;
6� de veldwachters, vermeld in artikel 61 van het Veldwetboek;
7� het personeel dat is aangesteld om de bruggen die in de openbare weg liggen te bedienen en te bewaken, voor het verkeer op die bruggen en in de nabijheid ervan.
In het eerste lid, 4�, wordt verstaan onder Agentschap voor Natuur en Bos: het Agentschap, vermeld in artikel 29, � 1, 4�, van het besluit van de Vlaamse Regering van 3 juni 2005 met betrekking tot de organisatie van de Vlaamse administratie.
```

### flemish-unnavigable-watercourses-act-1967-12-28 p-aab14f4acf0f5304824a15c7 (context by lk-76bd7e3a-4248-47d2-8ec3-4581a917598c)

```text
...
```

### flemish-unnavigable-watercourses-act-1967-12-28 p-f9cefbd18e93a914646d70d0 (cited by lk-76bd7e3a-4248-47d2-8ec3-4581a917598c)

```text
In onderhavige wet wordt verstaan onder:
1. Onbevaarbare waterlopen: de rivieren en beken welke door de regering niet bij de bevaarbare waterlopen gerangschikt zijn, stroomafwaarts van het punt waarop hun waterbekken ten minste 100 hectare bedraagt. Dit punt wordt de oorsprong van de waterloop genoemd. Waterlopen, geclassificeerd met toepassing van artikel 4 en artikel 4bis, worden geacht deel uit te maken van de onbevaarbare waterlopen;
2. Waterbekken: de oppervlakte van het geheel van de gronden waarvan de waterafvoer door de waterloop wordt verzekerd stroomopwaarts van een bepaald punt.
3. kunstmatige waterloop: een door de mens gegraven waterloop die gezien zijn functie ingedeeld wordt bij de onbevaarbare waterlopen;
4. bedding van een onbevaarbare waterloop of gracht: de oppervlakte die gevormd wordt door de bodem van de waterloop of gracht en de beide taluds;
5. beheer van waterlopen: het geheel van maatregelen die tot doel hebben bij te dragen tot het behalen van de milieudoelstellingen, vermeld in artikel 1.7.2.1.1 van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018, met inbegrip van het kwantiteitsbeheer en met inachtneming van de doelstellingen van het integraal waterbeleid, vermeld in artikel 1.2.2 van het voormelde decreet;
6. talud: een strook land van een onbevaarbare waterloop of gracht vanaf de bodem van de bedding tot aan het begin van het omgevende maaiveld of de kruin van de berm;
7. betrokken publiek: elke natuurlijke persoon of rechtspersoon, die gevolgen ondervindt of waarschijnlijk ondervindt van of belanghebbende is bij de besluitvorming over de afgifte of bijstelling van een omgevingsvergunning of van vergunningsvoorwaarden waarbij niet-gouvernementele organisaties die zich voor milieubescherming inzetten, geacht worden belanghebbende te zijn;
8. inrichtingswerken: de werken voor de aanleg of wijziging van de bedding, de oever, het tracé, de waterkerings- en de waterbeheersingsconstructies die zich op of langs de waterloop bevinden;
9. onderhoud: de maatregelen, vermeld in artikel 6;
10. Vlaamse Milieumaatschappij: het intern verzelfstandigd agentschap, vermeld in artikel 10.2.1 van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;
11. gracht: een afvoerweg tot afscheiding, tot afwatering of tot ontwatering van hemelwater, drainagewater, bemalingswater en in voorkomend geval ook effluentwater uit een waterzuiveringsinstallatie, of water afkomstig uit een overstort, die niet bij de waterwegen en ook niet bij de onbevaarbare waterlopen is ingedeeld;
12. publieke gracht: een gracht die omwille van het algemeen belang door de gemeente, polder of watering beheerd wordt en als dusdanig wordt aangeduid;
13. constructie: constructie zoals gedefinieerd in artikel 4.1.1, 3°, van de Vlaamse Codex Ruimtelijke Ordening.
```

### flemish-unnavigable-watercourses-act-1967-12-28 p-7ae35afb6a4c23ccab2f15de (context by lk-76bd7e3a-4248-47d2-8ec3-4581a917598c)

```text
De Vlaamse Regering stelt nadere regels vast die het onttrekken van water uit onbevaarbare waterlopen en de overeenkomstig artikel 23ter aangeduide publieke grachten verbieden of nader regelen. Daartoe bepaalt de Vlaamse Regering ten minste de modaliteiten voor het capteren en de omstandigheden waarin de onttrekking van water uit de onbevaarbare waterlopen en de overeenkomstig artikel 23ter aangeduide publieke grachten niet toegelaten is en voor tijdelijke maatregelen in periodes van droogte en waterschaarste.
De nadere regels, vermeld in het eerste lid, kunnen procedures omvatten die volledig of gedeeltelijk elektronisch verlopen. Daarbij kunnen persoonsgegevens verwerkt worden, alsook geografische gegevens die kunnen leiden tot de identificatie van natuurlijke personen. Die gegevens worden verwerkt conform de regelgeving over de bescherming van natuurlijke personen bij de verwerking van persoonsgegevens. De persoonsgegevens en geografische gegevens zijn de identificatiegegevens van de aanvrager, de hoeveelheid water die onttrokken zal worden en de locatie van de onttrekking.
De waterbeheerders, vermeld in artikel 7, eerste lid, worden aangewezen als verwerkingsverantwoordelijke als vermeld in artikel 4, 7), van verordening (EU) 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG (algemene verordening gegevensbescherming), voor de gegevens, vermeld in het tweede lid, als die gegevens betrekking hebben op de waterlopen en publieke grachten onder hun beheer. Enkel hun personeel betrokken bij de regeling rond wateronttrekkingen heeft toegang tot de vermelde gegevens.
De persoonsgegevens, vermeld in het tweede lid, worden verwerkt om de onttrekking te kunnen reguleren met het oog op het halen van de doelstellingen van het integraal waterbeleid, vermeld in artikel 1.2.2 van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018, en om de heffing te kunnen vestigen als vermeld in artikel 4.2.4.2 van het voormelde decreet. De geografische gegevens worden verwerkt om bij waterschaarste en droogte maatregelen te kunnen nemen in het kader van de droogtecommissie en het provinciale droogteoverleg, alsook om de controle op de verplichte aangifte en de correctheid daarvan te kunnen uitvoeren.
De bewaartermijn van de persoonsgegevens, vermeld in het tweede lid, is zes jaar na de ontvangst ervan. De bewaartermijn van de geografische gegevens, vermeld in het tweede lid, is tien jaar na de ontvangst ervan.
```

### flemish-unnavigable-watercourses-act-1967-12-28 p-3b5b94350d786823fee390cb (cited by lk-76bd7e3a-4248-47d2-8ec3-4581a917598c)

```text
De beslissingen die genomen worden met toepassing van artikel 3, § 1, artikel 4, § 1 en § 2, en artikel 4bis, § 1 en § 4, worden voorafgegaan door een openbaar onderzoek in de betrokken gemeenten. De Vlaamse Regering kan nadere regels over het openbaar onderzoek bepalen inzake de procedurele voorschriften die nageleefd moeten worden bij het voeren van het openbaar onderzoek.
Naast het bestuurlijk toezicht, uitgeoefend op de provincie conform artikel 241 tot en met 253 van het Provinciedecreet van 9 december 2005 en op de gemeente conform artikel 326 tot en met 335 van het decreet van 22 december 2017 over het lokaal bestuur, kan bij de Vlaamse Regering beroep ingesteld worden tegen de beslissingen die genomen zijn met toepassing van artikel 3, § 1, en artikel 4, 8, 9, 12 en 23ter, §2, tweede lid.
Het beroep, vermeld in het tweede lid, moet ingesteld worden binnen zestig dagen vanaf de derde dag nadat de bestreden beslissing naar hen is gestuurd of nadat ze er op een andere manier kennis van hebben genomen, door:
1° de provincie;
2° de gemeente, polder of watering;
3° het betrokken publiek;
4° de aanvrager van de machtiging, vermeld in artikel 12, § 1, eerste lid, en artikel 23ter, §2, tweede lid.
Als de machtiging, vermeld in artikel 12 en 23ter, §2, tweede lid, wordt geïntegreerd in de omgevingsvergunning voor stedenbouwkundige handelingen, vervallen de beroepsmogelijkheden, vermeld in het tweede en derde lid.
```

### flemish-unnavigable-watercourses-act-1967-12-28 p-f74188696ddc3e9eb3beb0f7 (context by lk-76bd7e3a-4248-47d2-8ec3-4581a917598c)

```text
§ 1. De gemeente kan het beheer van grachten overnemen van de eigenaars en gebruikers wanneer dit nuttig is voor het watersysteem zoals bedoeld in artikel 1.1.3, § 2, 17°, van het decreet van 18 juli 2003 houdende het integraal waterbeleid, gecoördineerd op 15 juni 2018. De overname van het beheer van de grachten omvat het onderhouden ervan alsook het herstel ervan.
In hun werkingsgebied kunnen polders en wateringen het beheer van grachten overnemen van de eigenaars en gebruikers wanneer dit nuttig is voor het watersysteem zoals bedoeld in artikel 1.1.3, § 2, 17°, van het decreet van 18 juli 2003 houdende het integraal waterbeleid, gecoördineerd op 15 juni 2018. De overname van het beheer van de grachten omvat het onderhouden ervan alsook het herstel ervan.
Dergelijke gracht wordt aangeduid als een publieke gracht.
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-3ed3dea76d348b6f0c5c7558 (context by lk-a4759219-47fb-4299-8358-b44829055791)

```text
Art. 6. De bevelen van de bevoegde personen, de aanwijzingen van de signaalgevers, de verkeerstekens en de verkeersregels, volgen dezelfde hi�rarchie als vermeld in artikel 6 van het koninklijk besluit van 3 juni 2024.
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-fc8093fe6b05dd74f405721c (cited by lk-a4759219-47fb-4299-8358-b44829055791)

```text
Art. 7. Het is verboden om voorwerpen of stoffen op de openbare weg te werpen, te plaatsen, achter te laten of te laten vallen.
Afdeling 2. - Snelheidsbeperkingen
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-22ee60a43792c562e2ed25ea (context by lk-a4759219-47fb-4299-8358-b44829055791)

```text
Art. 8. Buiten de bebouwde kom is de snelheid beperkt tot:
1� 120 km/u, op de openbare wegen die verdeeld zijn in vier of meer rijstroken waarvan er ten minste twee bestemd zijn voor iedere rijrichting, als de rijrichtingen anders dan door wegmarkeringen gescheiden zijn;
2� 70 km/u, op de andere openbare wegen dan de openbare wegen, vermeld in punt 1�.
```

