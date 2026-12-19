# Blind review bundle

Other reviewers' conclusions (`review`, `secondOpinions`) are removed. Do not open `docs/legal-knowledge/review/results/` or `docs/legal-knowledge/research-results/` for these IDs before your own assessment is written.

## Checks run by the orchestrator

The orchestrator ran these corpus checks at the base commit. Copy the entries unchanged into the result's `checks` array and do not run the two checks yourself.

```json
[
 {
  "command": "python3 scripts/legal-review.py check --blind",
  "result": "PASS",
  "kind": "EVIDENCE",
  "seconds": 8.7,
  "detail": "run by the remote factory executor at 435b0772d9c60d04eea84dd3fc3a19ad3b2718a0"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 3.4,
  "detail": "run by the remote factory executor at 435b0772d9c60d04eea84dd3fc3a19ad3b2718a0"
 }
]
```

## lk-4c0f421c-4df3-4003-9b3a-5d9e3db40141

- inputSha256: `dd81122c16893af29963b68aab63398fe8aceedf63ced32715e2ad21e8d5b40e`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-8be5beafe9774b5a31875a07 (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-1e784e4c92e42ce37f2befa9 (cited), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-8e4e9c2364a21f1ef45e9a50 (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-c90ed5593e03d4c2b486bac3 (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-045547985e3d7e305a6b281d (cited), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-7639db3215d3d9d6563feb16 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-4c0f421c-4df3-4003-9b3a-5d9e3db40141","kind":"amendment","title":"Environmental recognitions (VLAREL, decree of the Flemish Government of 19 November 2010, art. 6, 5°, b), as amended by art. 40 of the decree of 1 October 2026, from 11 December 2026): the reference to the act of 28 December 1964 on combating air pollution is replaced by a reference to title V, chapter 6 and title IX of the decree of 5 April 1995 on general provisions of environmental policy (DABM); the decree changes no recognition category, condition or holder","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-1e784e4c92e42ce37f2befa9","versionStart":"2026-12-11","quote":"ART 40. (vanaf 2026-12-11)"},{"id":"e2","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-1e784e4c92e42ce37f2befa9","versionStart":"2026-12-11","quote":"In artikel 6, punt 5°, b) van het besluit van de Vlaamse Regering van 19 november 2010 tot vaststelling van het Vlaams reglement inzake erkenningen met betrekking tot het leefmilieu"},{"id":"e3","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-1e784e4c92e42ce37f2befa9","versionStart":"2026-12-11","quote":"wordt de zinsnede “de wet van 28 december 1964 betreffende de bestrijding van de luchtverontreiniging” vervangen door “titel V, hoofdstuk 6 en titel IX van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid”."},{"id":"e4","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-045547985e3d7e305a6b281d","versionStart":"2026-12-11","quote":"Dit besluit treedt in werking op 11 december 2026."}],"actor":{"text":"The Flemish Government, amending VLAREL (the Flemish regulation on environmental recognitions).","evidenceIds":["e2"]},"action":{"text":"Replaces, in VLAREL art. 6, 5°, b), the reference to the act of 28 December 1964 on combating air pollution by a reference to title V, chapter 6 and title IX of the DABM.","evidenceIds":["e2","e3"]},"timing":[{"text":"The amended wording applies from 11 December 2026 (arts. 40 and 42).","evidenceIds":["e1","e4"]}],"limitations":["VLAREL is not archived in the repository, so the content of art. 6, 5°, b) (which recognitions it lists, for example those of heating or air-measurement technicians) was not read; this proposition records only the change of the cited legal basis. The report to the Government (explanatory text, passage p-6cdb32b08286d448e887534f, not law) describes title V, chapter 6 of the DABM as the general rules on recognitions and title IX as new.","Title IX of the DABM, referred to in the legal-basis section of the decree as inserted by a decree of 13 May 2026, was not archived or read.","No change to the conditions, validity or holders of any existing recognition follows from this text; whether an existing recognition must be renewed or re-issued was not examined and should not be assumed.","Source: Flemish Government decree of 1 October 2026 (Belgian Official Gazette 1 December 2026, numac 2026008291) as archived from Codex Vlaanderen open data (SHA-256 2e85b545…6594c), plain text without version IDs. On the archive date (9 December 2026) Codex lists the operative articles under 'TOEKOMSTIGE ARTIKELVERSIES' with '(vanaf 2026-12-11)'; the authentic Gazette text and any correction or later amendment were not verified.","Research proposition rejected by Fable, not legal advice and not an executable rule; it does not establish that a company, site, installation or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions.","Update, 9 December 2026: VLAREL (`flemish-vlarel-2010`) and the DABM (`flemish-dabm-decree-1995`, including title IX) are now archived; the limitations above that say they were not archived or read are out of date. See the research reports flemish-vlarel-2010-part-a.md, flemish-vlarel-2010-part-b.md and flemish-dabm-decree-1995.md, and lk-e9081024-305b-422d-8f49-63dfcd29dfc4 on how quality standards bind."]}
```

## lk-5b9b6b27-4d96-4ce9-b91d-a28bca6e3583

- inputSha256: `7742dc857ff92dbdf3bbad209d6e577d73174f59582f64e86aee3525b3110789`
- dependencyDigests: `{}`
- passages: vat-royal-decrees-fisconet-collection-2026-02/p-8cce1d4eb68be70179bd92b9 (context), vat-royal-decrees-fisconet-collection-2026-02/p-d4d2c8992ed4877d3f4f1a9e (cited), vat-royal-decrees-fisconet-collection-2026-02/p-2cee66137e5ca52693218e00 (cited), vat-royal-decrees-fisconet-collection-2026-02/p-05ba3d8551e74c232a8fca81 (cited), vat-royal-decrees-fisconet-collection-2026-02/p-97e3a0868546138bf82bb59a (context)

```json
{"schemaVersion":"1.1.0","id":"lk-5b9b6b27-4d96-4ce9-b91d-a28bca6e3583","kind":"exception","title":"Royal decree no. 7 on imports, art. 27, §§ 1-3 (unofficial FisconetPlus coordination): goods imported by approved public or charitable bodies for free distribution to disaster victims in the EU can be imported free of VAT after a European Commission decision, but materials and equipment for rebuilding the disaster areas are excluded","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-d4d2c8992ed4877d3f4f1a9e","quote":"soit d'être distribués gratuitement à des victimes de catastrophes affectant le territoire d'un ou\nde plusieurs Etats membres"},{"id":"e2","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-d4d2c8992ed4877d3f4f1a9e","quote":"les biens importés par des institutions publiques ou par d'autres organismes à caractère charitable ou\nphilanthropique agréés par le Ministre des Finances ou son délégué"},{"id":"e3","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-2cee66137e5ca52693218e00","quote":"Sont exclus de l'exonération les matériaux et les matériels destinés à la reconstruction des zones\nsinistrées."},{"id":"e4","sourceId":"vat-royal-decrees-fisconet-collection-2026-02","passageId":"p-05ba3d8551e74c232a8fca81","quote":"L'octroi de l'exonération est subordonné à une décision de la Commission européenne."}],"actor":{"text":"Public institutions and approved charitable or philanthropic bodies importing goods from outside the EU.","evidenceIds":["e2"]},"action":{"text":"May import goods free of VAT to distribute them free of charge to, or put them at the disposal of, victims of disasters affecting one or more Member States.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The exemption depends on a decision of the European Commission (pending it, import under suspension against an undertaking to pay).","evidenceIds":["e4"]}],"exceptions":[{"text":"Materials and equipment intended for the reconstruction of the disaster areas are excluded from the exemption.","evidenceIds":["e3"]}],"limitations":["Research package rq-9b27722299051a9dbdec22193917e774 (batch P1-069). Assigned passages p-d4d2c8992ed4877d3f4f1a9e, p-2cee66137e5ca52693218e00, p-05ba3d8551e74c232a8fca81; §§ 4-7 (control, loan or transfer, loss of conditions) were read without a separate proposition.","Source: FPS Finance FisconetPlus collection of the VAT royal decrees ('Textes actuels, collection au 31.03.2026', updated to the royal decree of 14 February 2026), archived as a third-party PDF copy. It is a SECONDARY source: an unofficial coordination ('coordination officieuse'), not the Belgian Official Gazette, extracted with gaps. The text is royal decree no. 7 of 29 December 1992 on imports. Force on 8 December 2026 was not certified and amendments after 14 February 2026 were not checked.","For Flie: a construction company rebuilding after a disaster cannot rely on this import exemption for its materials. No product change.","Research proposition rejected by Fable; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-631d9121-aeec-4d2e-9507-653e896cea07

- inputSha256: `ab5a72b8faf4ec62c93e01ef60e6c23fe889c92d54a5e623be8654b583557391`
- dependencyDigests: `{}`
- passages: flemish-vlarel-2010/p-1f4fd8383f69e5caead85efd (context), flemish-vlarel-2010/p-1e03ca8c1abbf1919ae5aab1 (cited), flemish-vlarel-2010/p-1020ee5bc78e63a4e05c73a1 (context), flemish-vlarel-2010/p-21bd34ffd848242345771a15 (context), flemish-vlarel-2010/p-0ae2b8e0962989afd5062595 (cited), flemish-vlarel-2010/p-80346f13bf1ce086400c9e79 (cited), flemish-vlarel-2010/p-13888ca241ecc63a13fc4b9b (context), flemish-vlarel-2010/p-0fc42a4dd171f2650d31fd86 (context), flemish-vlarel-2010/p-b9822e81cd3467c3e96dd8c3 (cited), flemish-vlarel-2010/p-e9b632f7c44936b7caf39f8e (context), flemish-vlarel-2010/p-e00d196c29741582874d3a6e (context), flemish-vlarel-2010/p-83cc2f4d52fb3f634ae36861 (cited), flemish-vlarel-2010/p-d952434149ff1c8eae488079 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-631d9121-aeec-4d2e-9507-653e896cea07","kind":"reference","title":"VLAREL art. 58 and annex 11 (supervision and enforcement): supervision, administrative enforcement and safety measures for VLAREL follow chapters III, IV and VII of title XVI of the DABM, and failure to meet the VLAREL obligations listed in annex 11 (added as annex XXII to the decree of 12 December 2008 implementing DABM title XVI), such as the signing of certificates and reports by the recognised person and a laboratory's statement of which results are covered by its recognition, is an environmental infringement","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"flemish-vlarel-2010","passageId":"p-1e03ca8c1abbf1919ae5aab1","versionStart":"2011-01-01","quote":"Voor dit besluit worden het toezicht en de bestuurlijke handhaving uitgeoefend en worden veiligheidsmaatregelen genomen volgens de regels, vermeld in de hoofdstukken III, IV en VII van titel XVI van het decreet Milieubeleid."},{"id":"e2","sourceId":"flemish-vlarel-2010","passageId":"p-0ae2b8e0962989afd5062595","versionStart":"2011-01-01","quote":"Het niet-voldoen aan de hiernavolgende wettelijke verplichtingen, vermeld in het besluit van de Vlaamse Regering van 19 november 2010 tot vaststelling van het Vlaams reglement inzake erkenningen met betrekking tot het leefmilieu, wordt beschouwd als een milieu-inbreuk."},{"id":"e3","sourceId":"flemish-vlarel-2010","passageId":"p-80346f13bf1ce086400c9e79","versionStart":"2011-01-01","quote":"Art. 34, § 4, tweede zin | Die attesten, vaststellingen, verslagen en andere documenten worden ondertekend door de erkende persoon."},{"id":"e4","sourceId":"flemish-vlarel-2010","passageId":"p-b9822e81cd3467c3e96dd8c3","versionStart":"2011-01-01","quote":"Art. 49 | Op de verslagen en andere documenten die afgeleverd worden door een erkend laboratorium, wordt duidelijk vermeld voor welke uitgevoerde monsternemingen, metingen, beproevingen en analyses het laboratorium erkend is en voor welke niet."},{"id":"e5","sourceId":"flemish-vlarel-2010","passageId":"p-83cc2f4d52fb3f634ae36861","versionStart":"2011-01-01","quote":"Aan hetzelfde besluit wordt een bijlage XXII toegevoegd, die als bijlage 11 bij dit besluit is gevoegd."}],"actor":{"text":"Supervisors and enforcement authorities under title XVI of the DABM, acting on recognised persons under VLAREL.","evidenceIds":["e1"]},"action":{"text":"Supervise and enforce VLAREL under chapters III, IV and VII of DABM title XVI; non-compliance with the obligations listed in annex 11 counts as an environmental infringement.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Examples of listed obligations: signing of certificates, findings and reports by the recognised person (art. 34, § 4, second sentence) and a recognised laboratory's clear statement on its reports of which samplings, measurements, tests and analyses it is recognised for (art. 49).","evidenceIds":["e3","e4"]}],"timing":[{"text":"Annex 11 was added to the enforcement decree of 12 December 2008 as its annex XXII by VLAREL art. 86, from 1 January 2011.","evidenceIds":["e5"]}],"limitations":["Source: VLAREL (Flemish Government decree of 19 November 2010, Numac 2011035078), Codex Vlaanderen consolidated text archived on 9 December 2026 (SHA-256 a93b4ad3…8bb27f), plain text without version IDs; each article heading gives the start (and, where shown, the end) date of the archived wording. Amendments after the archive date and the authentic Belgian Official Gazette text were not checked.","Annex 11 reproduces the obligations in their 2011 wording (for example art. 49 without the recognition logo added later). The decree of 12 December 2008 that annex 11 amends has, according to other research in this repository, been followed by an enforcement decree of 23 May 2025; whether annex XXII still applies, or where the list now sits, was not checked and must be verified before relying on it.","The infringement concerns the recognised person, not the company that hires it. Fines and sanctions themselves are in DABM title XVI, which was not read for this proposition.","Research proposition rejected by Fable, not legal advice and not an executable rule; it does not establish that a company, site, installation or person is covered, that a laboratory or expert is recognised, nor that anyone complies. Empty arrays do not establish the absence of conditions, exceptions or deadlines."]}
```

## lk-7d67a560-96d0-4bf9-847d-2d2765587650

- inputSha256: `dd58f1ece48fb50bcbab3433714349d5e286683b77a2385e9269745cdf38d231`
- dependencyDigests: `{}`
- passages: flemish-vlarel-2010/p-838bfd55a70c736453870119 (context), flemish-vlarel-2010/p-703c7f8145ff1a2b35f861e6 (cited), flemish-vlarel-2010/p-a2f55c5bc4aae5cbaf3e09c5 (cited), flemish-vlarel-2010/p-4c0e5a6f5f41863bec3dea4a (cited), flemish-vlarel-2010/p-74af18caec36e0f8648a9ff1 (cited), flemish-vlarel-2010/p-90bb5697c77a526a3d608f02 (cited), flemish-vlarel-2010/p-f6c6164ef053fcbf5348a2cc (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7d67a560-96d0-4bf9-847d-2d2765587650","kind":"deadline","title":"VLAREL art. 55, §§ 1/1, 2/1, 3 and 4 (lapse by law for laboratories and environmental experts, version in force from 1 January 2025 to 31 December 2026): a water laboratory's recognition for a subdomain lapses when the minister no longer sets that subdomain; the recognition of a noise and vibration expert, EIA (MER) expert, safety-report (VR) expert, EIA coordinator or environmental coordinator lapses after two consecutive calendar years without the full continuing training unless the competent division accepts force majeure; a soil remediation expert's recognition lapses after ninety consecutive days without at least one person with the required individual signing authority","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarel-2010","passageId":"p-703c7f8145ff1a2b35f861e6","versionStart":"2025-01-01","versionEnd":"2026-12-31","quote":"ART. 55. (vanaf 2025-01-01 tot 2026-12-31)"},{"id":"e2","sourceId":"flemish-vlarel-2010","passageId":"p-a2f55c5bc4aae5cbaf3e09c5","versionStart":"2025-01-01","versionEnd":"2026-12-31","quote":"De erkenning als laboratorium als vermeld in artikel 6, 5°, a), voor een deeldomein van een pakket vervalt van rechtswege als het deeldomein niet meer vastgelegd is door de minister."},{"id":"e3","sourceId":"flemish-vlarel-2010","passageId":"p-4c0e5a6f5f41863bec3dea4a","versionStart":"2025-01-01","versionEnd":"2026-12-31","quote":"De erkenning van een deskundige als vermeld in artikel 6, 1°, c), d), e) of g), of een milieucoördinator als vermeld in artikel 6, 3°, a), vervalt ook als hij gedurende twee opeenvolgende kalenderjaren het totale aantal te volgen uren van de bijscholing niet gevolgd heeft."},{"id":"e4","sourceId":"flemish-vlarel-2010","passageId":"p-74af18caec36e0f8648a9ff1","versionStart":"2025-01-01","versionEnd":"2026-12-31","quote":"vervalt de erkenning niet van rechtswege als de bevoegde afdeling beslist, op basis van de door de erkende persoon voor te leggen bewijzen, dat hij om redenen van overmacht niet in staat was de bijscholing te volgen of de proef af te leggen."},{"id":"e5","sourceId":"flemish-vlarel-2010","passageId":"p-74af18caec36e0f8648a9ff1","versionStart":"2025-01-01","versionEnd":"2026-12-31","quote":"1° als het gaat om een bodemsaneringsdeskundige van type 1 : hij beschikt gedurende een periode van negentig opeenvolgende dagen niet over minstens één persoon met een individuele handtekeningsbevoegdheid als vermeld in artikel 53/4, § 2, eerste lid;"},{"id":"e6","sourceId":"flemish-vlarel-2010","passageId":"p-74af18caec36e0f8648a9ff1","versionStart":"2025-01-01","versionEnd":"2026-12-31","quote":"2° als het gaat om een bodemsaneringsdeskundige van type 2 : hij beschikt gedurende een periode van negentig opeenvolgende dagen niet over minstens één persoon met een individuele handtekeningsbevoegdheid als vermeld in artikel 53/4, § 2, tweede lid."},{"id":"e7","sourceId":"flemish-vlarel-2010","passageId":"p-90bb5697c77a526a3d608f02","versionStart":"2025-01-01","versionEnd":"2026-12-31","quote":"De bevoegde afdeling brengt de persoon op de hoogte van de schorsing of het verval van rechtswege van zijn erkenning."}],"actor":{"text":"Water laboratories, noise and vibration experts, EIA and safety-report experts, EIA coordinators, environmental coordinators and soil remediation experts recognised under VLAREL.","evidenceIds":["e2","e3","e5","e6"]},"action":{"text":"The recognition lapses by law, without a decision, in the listed cases; the competent division informs the person of the lapse.","evidenceIds":["e2","e3","e5","e7"]},"conditions":[{"text":"A water laboratory's recognition for a subdomain of a package lapses when the minister no longer sets that subdomain.","evidenceIds":["e2"]},{"text":"Experts under art. 6, 1°, c) (noise and vibration), d) (EIA), e) (safety report) and g) (EIA coordinator), and environmental coordinators, lose the recognition after two consecutive calendar years without the total required continuing-training hours.","evidenceIds":["e3"]},{"text":"A soil remediation expert of type 1 or type 2 loses the recognition after ninety consecutive days without at least one person holding the individual signing authority for module 1 or module 2 respectively.","evidenceIds":["e5","e6"]}],"exceptions":[{"text":"The training-based lapse does not occur when the competent division decides, on the holder's evidence, that force majeure prevented the training or test; it then sets a new term.","evidenceIds":["e4"]}],"timing":[{"text":"The archived wording applies from 1 January 2025 to 31 December 2026.","evidenceIds":["e1"]}],"quantities":[{"text":"Two consecutive calendar years; ninety consecutive days.","evidenceIds":["e3","e5"]}],"limitations":["Source: VLAREL (Flemish Government decree of 19 November 2010, Numac 2011035078), Codex Vlaanderen consolidated text archived on 9 December 2026 (SHA-256 a93b4ad3…8bb27f), plain text without version IDs; each article heading gives the start (and, where shown, the end) date of the archived wording. Amendments after the archive date and the authentic Belgian Official Gazette text were not checked.","Art. 55, § 1 (lapse on the day the holder reports that it stops using the recognition) and §§ 2, 3 and 3/0 for technicians and airco-energy experts are in lk-86fe1719-b458-4464-8664-3f41dd6c894b; the suspension and lapse for an unpaid supervision fee (§ 2/2) is in lk-47315b62-9bf3-4f48-9df3-9829e368f487 (both from the part A research on VLAREL). §§ 2/3 and 2/4 (refrigeration technicians, flood-certificate experts) and the re-recognition rules for environmental coordinators recognised before 2000 or 2016 were read but not restated.","The removal of the environmental coordinator from § 2/1 from 1 January 2027 matches the removal of the coordinator category by the decree of 1 October 2026 (lk-35be9e40-1970-4c6e-a3ec-f18ab11a9fde).","Part B reading (recognitions a construction company hires or meets rather than holds): the duty rests on the recognised laboratory or expert, not on the company that hires it. Flie may record the name, recognition number and report the company enters and show the company's own unvalidated entry, but must not mark a laboratory or expert as recognised, compliant or suitable on that basis.","Successor wording (checked 10 December 2026 in the same saved Codex copy): the art. 55 version from 1 January 2027 (passages p-79cff4229780f473ec515fbb, p-5e66257c3c50671a5a39ea76, p-40af349db8ce4902ccd16f5e, p-92c93f871f810ae9ca235d5a and p-ee65ef8e6b5eb45aab9672b2), whose only changes in the saved copy are that § 2/1 no longer names the environmental coordinator of art. 6, 3°, a) and that the two subparagraphs on re-recognition of environmental coordinators recognised on applications filed before 1 January 2016 or 2000 are no longer under § 2/1 but are still printed, after § 2/2 (corrected by Fable on 10 December 2026: an earlier note said they were gone). From 1 January 2027 the training-based lapse of § 2/1 names only experts under art. 6, 1°, c), d), e) and g) (passage p-40af349db8ce4902ccd16f5e: 'De erkenning van een deskundige als vermeld in artikel 6, 1°, c), d), e) of g), vervalt ook als hij gedurende twee opeenvolgende kalenderjaren het totale aantal te volgen uren van de bijscholing niet gevolgd heeft.'), so the claims about environmental coordinators end on 31 December 2026; §§ 1/1, 3 and 4 keep the same wording. No successor proposition was written because this proposition was rejected as concerning only laboratories, experts and coordinators a company hires; the removal of the coordinator is also recorded in lk-35be9e40-1970-4c6e-a3ec-f18ab11a9fde.","Research proposition rejected by Fable; not legal advice and not an executable rule. It does not establish that a company, site, installation or person is covered, that a laboratory or expert is recognised, nor that anyone complies. Empty arrays do not establish the absence of conditions, exceptions or deadlines."]}
```

## lk-a4c49678-5016-464e-8cdb-1cc0e2d08c13

- inputSha256: `05655fd86c1cd27c7e23d58dbb326bfd97f521c89739437dff4936d07f1243b7`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-373cbabf766284d31a30f363 (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-8be5beafe9774b5a31875a07 (cited), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-1e784e4c92e42ce37f2befa9 (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-c90ed5593e03d4c2b486bac3 (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-045547985e3d7e305a6b281d (cited), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-7639db3215d3d9d6563feb16 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-a4c49678-5016-464e-8cdb-1cc0e2d08c13","kind":"amendment","title":"Maintenance and inspection of central heating appliances (decree of the Flemish Government of 8 December 2006, art. 2, 5°, as amended by art. 39 of the decree of 1 October 2026, from 11 December 2026): the reference to the 2008 environmental enforcement decree and the body supervising the 1964 air-pollution act is replaced by a reference to art. 2, 10° of the Flemish Government decree of 23 May 2025 on environmental enforcement (Omgevingshandhavingsbesluit); the decree changes no maintenance, inspection or technician duty of the 2006 decree","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-8be5beafe9774b5a31875a07","versionStart":"2026-12-11","quote":"In artikel 2, punt 5° van het besluit van de Vlaamse Regering van 8 december 2006 betreffende het onderhoud en het nazicht van centrale stooktoestellen voor de verwarming van gebouwen of voor de aanmaak van warm verbruikswater"},{"id":"e2","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-8be5beafe9774b5a31875a07","versionStart":"2026-12-11","quote":"wordt de zinsnede “het besluit van de Vlaamse Regering van 12 december 2008 tot uitvoering van titel XVI van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, die het toezicht uitoefent op de toepassing van de wet van 28 december 1964 betreffende de bestrijding van de luchtverontreiniging” vervangen door de zinsnede “artikel 2, 10° van het besluit van de Vlaamse Regering van 23 mei 2025 over de omgevingshandhaving”."},{"id":"e3","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-8be5beafe9774b5a31875a07","versionStart":"2026-12-11","quote":"ART 39. (vanaf 2026-12-11)"},{"id":"e4","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-045547985e3d7e305a6b281d","versionStart":"2026-12-11","quote":"Dit besluit treedt in werking op 11 december 2026."}],"actor":{"text":"The Flemish Government, amending the decree of 8 December 2006 on the maintenance and inspection of central heating appliances for heating buildings or producing domestic hot water.","evidenceIds":["e1"]},"action":{"text":"Replaces, in art. 2, 5° of that decree, the reference to the decree of 12 December 2008 implementing title XVI of the DABM (the body supervising the act of 28 December 1964 on air pollution) by a reference to art. 2, 10° of the decree of 23 May 2025 on environmental enforcement.","evidenceIds":["e1","e2"]},"timing":[{"text":"The amended wording applies from 11 December 2026, the entry into force of the amending decree (art. 42).","evidenceIds":["e3","e4"]}],"limitations":["The 2006 decree on central heating appliances itself (in particular art. 2, 5°, which is not reproduced) is not archived in the repository: which body or official art. 2, 5° defines, and what art. 2, 10° of the Omgevingshandhavingsbesluit designates, were not verified. The report to the Government (explanatory text, passage p-127c1a9d509b4cecefd595ec, not law) says only that the reference to the Milieuhandhavingsbesluit is replaced because the Omgevingshandhavingsbesluit replaces it from 1 April 2026.","Nothing in the decree of 1 October 2026 changes who may maintain or inspect central heating appliances, the intervals, certificates or technician recognitions; those duties stay in the 2006 decree and VLAREL as they read before, and were not researched here.","Whether the reference was already dead between 1 April 2026 and 11 December 2026 (the period during which, according to the explanatory note, the Omgevingshandhavingsbesluit had replaced the Milieuhandhavingsbesluit) was not examined.","Source: Flemish Government decree of 1 October 2026 (Belgian Official Gazette 1 December 2026, numac 2026008291) as archived from Codex Vlaanderen open data (SHA-256 2e85b545…6594c), plain text without version IDs. On the archive date (9 December 2026) Codex lists the operative articles under 'TOEKOMSTIGE ARTIKELVERSIES' with '(vanaf 2026-12-11)'; the authentic Gazette text and any correction or later amendment were not verified.","Research proposition rejected by Fable, not legal advice and not an executable rule; it does not establish that a company, site, installation or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions.","Update after research on 9 December 2026: the 2006 decree is now archived as source flemish-central-heating-maintenance-decree-2006-12-08 (Codex consolidated text, SHA-256 33a9bae6…7b8ab3). Codex shows art. 2 in a version from 1 July 2024 to 10 December 2026 (passage p-106972f6665d7c325021f19f), where 5° defines 'de toezichthouder' by reference to the 2008 decree, and a future version from 11 December 2026 (passage p-d9bec3a37834d84cdc3003e3) where 5° reads 'de toezichthouder, vermeld in artikel 2, 10° van het besluit van de Vlaamse Regering van 23 mei 2025 over de omgevingshandhaving'; the other definitions of art. 2 are the same in both versions. This confirms that 5° defines the supervisor to whom certificates and reports are shown; the maintenance, inspection and reporting duties of the decree are proposed in lk-00b63d79-caa6-485a-a2cf-d518d1bc842d, lk-b7107d8b-423a-4a88-afda-413f114f4967, lk-2c2378f8-00f6-4637-89a5-c1a8f64fde06, lk-4c47150d-5b2b-4beb-81f8-9bb92382c167 and lk-8241c809-f724-46f0-8a9a-80570440fb41. Art. 2, 10° of the Omgevingshandhavingsbesluit itself was not read.","Update, 9 December 2026: the Omgevingshandhavingsbesluit of 23 May 2025 is now archived (`flemish-environmental-enforcement-government-decree-2025-05-23`); see the report flemish-environmental-enforcement-government-decree-2025-05-23.md for its supervisors and annexes. Art. 2, 10° of that decree was not separately researched."]}
```

## lk-aa113577-43b4-4cc9-a6e4-66375cd1fa71

- inputSha256: `55ca85811a655dba54ceea1f43dfa9daae780869edce16a75cb5f463e23d9048`
- dependencyDigests: `{}`
- passages: social-penal-code-2010/p-c971b4213ad9a2f2b36bcfda (context), social-penal-code-2010/p-6ee93de0fd9f67172d9ab109 (cited), social-penal-code-2010/p-fea356e9abe17aa11a6d6035 (cited), social-penal-code-2010/p-3aa6f72235f2b6fa595c84bb (cited), social-penal-code-2010/p-505b2baa3a161f6dea333327 (cited), social-penal-code-2010/p-ede9cd6a4fbd3862c7893911 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-aa113577-43b4-4cc9-a6e4-66375cd1fa71","kind":"prohibition","title":"Social Penal Code, article 24: when social inspectors may enter inhabited rooms","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"social-penal-code-2010","passageId":"p-6ee93de0fd9f67172d9ab109","quote":"§ 1. De sociaal inspecteurs hebben enkel toegang tot de bewoonde ruimten in de volgende gevallen :"},{"id":"e2","sourceId":"social-penal-code-2010","passageId":"p-6ee93de0fd9f67172d9ab109","quote":"- wanneer de sociaal inspecteurs zich tot vaststelling op heterdaad van een inbreuk ter plaatse begeven;"},{"id":"e3","sourceId":"social-penal-code-2010","passageId":"p-6ee93de0fd9f67172d9ab109","quote":"- op verzoek of met toestemming van de persoon die het werkelijk genot heeft van de bewoonde ruimte; het"},{"id":"e4","sourceId":"social-penal-code-2010","passageId":"p-6ee93de0fd9f67172d9ab109","quote":"verzoek of de toestemming moet schriftelijk en voorafgaand aan de visitatie worden gegeven;"},{"id":"e5","sourceId":"social-penal-code-2010","passageId":"p-6ee93de0fd9f67172d9ab109","quote":"- in geval van brand of overstroming;"},{"id":"e6","sourceId":"social-penal-code-2010","passageId":"p-6ee93de0fd9f67172d9ab109","quote":"- wanneer de sociaal inspecteurs in het bezit zijn van een machtiging tot visitatie uitgereikt door de"},{"id":"e7","sourceId":"social-penal-code-2010","passageId":"p-3aa6f72235f2b6fa595c84bb","quote":"§ 3. De onderzoeksrechter beslist binnen een termijn van maximum 48 uur na de ontvangst van het verzoek."},{"id":"e8","sourceId":"social-penal-code-2010","passageId":"p-3aa6f72235f2b6fa595c84bb","quote":"Tegen deze beslissing is geen beroep mogelijk."},{"id":"e9","sourceId":"social-penal-code-2010","passageId":"p-fea356e9abe17aa11a6d6035","quote":"bewoonde ruimten na 21 uur en voor 5 uur mits het verzoek aan de onderzoeksrechter bijzonder wordt"},{"id":"e10","sourceId":"social-penal-code-2010","passageId":"p-505b2baa3a161f6dea333327","quote":"§ 4. In geval van visitatie van bewoonde ruimten beschikken de sociaal inspecteurs over alle bevoegdheden"},{"id":"e11","sourceId":"social-penal-code-2010","passageId":"p-505b2baa3a161f6dea333327","quote":"informatiedragers bedoeld in artikel 28 en van de bevoegdheden bedoeld in de artikelen 30, 31, 32, 33 en 34,"},{"id":"e12","sourceId":"social-penal-code-2010","passageId":"p-505b2baa3a161f6dea333327","quote":"Indien nodig kunnen de sociaal inspecteurs een beroep doen op de politiediensten om een machtiging tot"},{"id":"e13","sourceId":"social-penal-code-2010","passageId":"p-6ee93de0fd9f67172d9ab109","quote":"- in geval van oproep vanuit die plaats;"},{"id":"e14","sourceId":"social-penal-code-2010","passageId":"p-505b2baa3a161f6dea333327","quote":"(1)<W 2024-05-15/19, art. 16, 068; Inwerkingtreding : 01-07-2024>"}],"actor":{"text":"Social inspectors.","evidenceIds":["e1"]},"action":{"text":"May enter inhabited rooms only in the five listed cases: to establish an infringement in the act, at the written prior request or with the written prior consent of the person who actually occupies the room, in case of a call from that place, in case of fire or flood, or with a search authorisation issued by the investigating judge.","evidenceIds":["e1","e2","e3","e4","e13","e5","e6"]},"conditions":[{"text":"During a visit of inhabited rooms the inspectors have the powers of sections 1 to 3 of the chapter, except the search for information carriers of article 28 and the powers of articles 30, 31, 32, 33 and 34, second paragraph; under § 5 (added by the Act of 15 May 2024, in force 1 July 2024) they may call on the police to carry out a search authorisation.","evidenceIds":["e10","e11","e12","e14"]}],"timing":[{"text":"The investigating judge decides within at most 48 hours of receiving the request, without appeal; a visit between 21:00 and 05:00 requires a specially reasoned request.","evidenceIds":["e7","e8","e9"]}],"limitations":["Research package rq-a87ad2671d202bd1ea743e7d12625dd6 (p-3aa6f72235f2b6fa595c84bb, p-505b2baa3a161f6dea333327, p-6ee93de0fd9f67172d9ab109). Context passages outside the package: p-fea356e9abe17aa11a6d6035.","Statutory dates come from the Justel amendment footnotes as extracted; they were not checked against the Belgian Official Gazette.","The exceptions in § 4 are only partly quoted. Flie relevance: background only.","Source: Justel consolidated Dutch text of the Social Penal Code (Act of 6 June 2010, Gazette 1 July 2010, in force 1 July 2011), amendments published up to 1 June 2026 processed, PDF dated 10 September 2026; legislation. The French and German texts, the Gazette originals of the amending acts and later amendments were not checked. The PDF is extracted line by line; quotes are fragments of single extracted lines and keep amendment markers such as '[1 ...]1' as extracted.","Research proposition rejected by Opus; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-2865ad83-b079-4dd2-a617-bdb2add1c791

- inputSha256: `f5ae213eb0d40d8ea2599ba4289995dca904068336c0675ac9ff39b7a029fd92`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-abe61b33f1ef1f0216e24513 (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-b941a2d4822eb027685c83ba (cited), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-91ed91276f3e9445e55e6270 (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-70db2c298bb113deb83f12f6 (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-567b2133b12a2204ce04e989 (cited), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-b6421ecf9b4749c9fd9549ba (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-a1aaf7f3be5e882467b40352 (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-373cbabf766284d31a30f363 (cited), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-8be5beafe9774b5a31875a07 (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-c90ed5593e03d4c2b486bac3 (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-045547985e3d7e305a6b281d (cited), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-7639db3215d3d9d6563feb16 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-2865ad83-b079-4dd2-a617-bdb2add1c791","kind":"amendment","title":"Air environmental quality standards in VLAREM II (art. 2.5.1.1 § 1, as amended by art. 2 of the decree of 1 October 2026, with arts. 27 and 38, 5°, from 11 December 2026): the air standards are those of annexes 2.5.1 and 2.5.3, no longer also annex 2.5.8 (arsenic, cadmium, mercury, nickel and PAHs), which is repealed together with section 2.5.7; annex 2.5.1 (including the asbestos values) and annex 2.5.2 (dust deposition) are not replaced","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-b941a2d4822eb027685c83ba","versionStart":"2026-12-11","quote":"In artikel 2.5.1.1, §1, van het besluit van de Vlaamse regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, gewijzigd bij de besluiten van de Vlaamse Regering van 18 januari 2002 en 14 januari 2011, wordt de zinsnede “bijlage 2.5.1, 2.5.3 en 2.5.8” vervangen door de zinsnede “bijlage 2.5.1 en 2.5.3”."},{"id":"e2","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-567b2133b12a2204ce04e989","versionStart":"2026-12-11","quote":"wordt afdeling 2.5.7, die bestaat uit artikel 2.5.7.1 tot en met 2.5.7.4, opgeheven."},{"id":"e3","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-373cbabf766284d31a30f363","versionStart":"2026-12-11","quote":"In hetzelfde besluit worden de volgende bijlagen opgeheven:"},{"id":"e4","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-373cbabf766284d31a30f363","versionStart":"2026-12-11","quote":"5° bijlage 2.5.8, ingevoegd bij het besluit van de Vlaamse Regering van 22 december 2006"},{"id":"e5","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-b941a2d4822eb027685c83ba","versionStart":"2026-12-11","quote":"ART 2. (vanaf 2026-12-11)"},{"id":"e6","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-045547985e3d7e305a6b281d","versionStart":"2026-12-11","quote":"Dit besluit treedt in werking op 11 december 2026."}],"actor":{"text":"The Flemish Government, amending VLAREM II title II, chapter 2.5 (air).","evidenceIds":["e1"]},"action":{"text":"Replaces 'bijlage 2.5.1, 2.5.3 en 2.5.8' by 'bijlage 2.5.1 en 2.5.3' in art. 2.5.1.1 § 1, repeals section 2.5.7 (arts. 2.5.7.1 to 2.5.7.4) and repeals annex 2.5.8.","evidenceIds":["e1","e2","e3","e4"]},"timing":[{"text":"The changes apply from 11 December 2026 (arts. 2 and 42).","evidenceIds":["e5","e6"]}],"limitations":["Annex 2.5.1 and annex 2.5.2 are not among the annexes the decree replaces or repeals (arts. 28 to 38 concern annexes 2.5.3.1 to 2.5.3.16 and 2.5.8 only), and art. 2.5.1.1 §§ 2 and 4 are not amended; this was checked against the whole archived decree, not against a later consolidation. According to the report to the Government (explanatory text, passage p-43bf98e6639f4f14e68e02c7, not law) the content of annex 2.5.8 is taken into annex 2.5.3.","The archived VLAREM II (`flemish-vlarem-ii-1995`) also refers to 'bijlage 2.5.1, 2.5.3 en 2.5.8' in annex 4.4.1 (reference concentrations for the minimum stack height); that reference is not amended by this decree and was not followed up.","Whether the asbestos values of annex 2.5.1 are used in permits or investigations near demolition or asbestos-removal sites was not researched; they are ambient standards, not site limits (see lk-b6d9ee0b-f63f-439e-898a-57c7c49076de).","Source: Flemish Government decree of 1 October 2026 (Belgian Official Gazette 1 December 2026, numac 2026008291) as archived from Codex Vlaanderen open data (SHA-256 2e85b545…6594c), plain text without version IDs. On the archive date (9 December 2026) Codex lists the operative articles under 'TOEKOMSTIGE ARTIKELVERSIES' with '(vanaf 2026-12-11)'; the authentic Gazette text and any correction or later amendment were not verified.","Research proposition rejected by Fable, not legal advice and not an executable rule; it does not establish that a company, site, installation or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."]}
```

## lk-fb36561a-db60-4f6e-a37c-6223d45f0275

- inputSha256: `d10757beb1191a07b240c08fcba61191d1f08f91fca7cc6085b494a83c2efa8d`
- dependencyDigests: `{}`
- passages: walloon-site-coordination-rules-decree-2015-07-16-fr/p-cd571fe52d5c5f6d690638b7 (context), walloon-site-coordination-rules-decree-2015-07-16-fr/p-2b813fd5b9b3d9befe825903 (cited), walloon-site-coordination-rules-decree-2015-07-16-fr/p-ec7fee2b29c314e6d8eb0a88 (cited), walloon-site-coordination-rules-decree-2015-07-16-gazette/p-00cdacee434c2922e4c704be (context), walloon-site-coordination-rules-decree-2015-07-16-gazette/p-79af082e491e321ae334be26 (cited), walloon-site-coordination-rules-decree-2015-07-16-gazette/p-b5e7ddc50b35dbafd2cd0254 (context), walloon-site-coordination-rules-decree-2015-07-16-gazette/p-2f6139dd790f359fa7d47cfd (context), walloon-site-coordination-rules-decree-2015-07-16-gazette/p-8b1f74bf98c2b0089274eb18 (cited), walloon-site-coordination-rules-decree-2015-07-16-gazette/p-efcec649cbc9f88be2a4b7d7 (context), walloon-site-coordination-rules-decree-2015-07-16-gazette/p-77820d8495111190ac66684c (context), walloon-site-coordination-rules-decree-2015-07-16-gazette/p-b91bdcdd744c87fab167c66b (cited), walloon-site-coordination-rules-decree-2015-07-16-gazette/p-1cf2ce81a45f4a49fec5c687 (context), walloon-site-coordination-rules-decree-2015-07-16-fr/p-0e6386bf43d20f66067e2ac8 (cited), walloon-site-coordination-rules-decree-2015-07-16-fr/p-eb978c2e47064ac253163d52 (context), walloon-site-coordination-rules-decree-2015-07-16-fr/p-f37b8afe4cb32f7085145de3 (context), walloon-site-coordination-rules-decree-2015-07-16-fr/p-2bc894f3cfd2e49679c40cce (cited), walloon-site-coordination-rules-decree-2015-07-16-fr/p-af73e24a693b5eb3329ab0d6 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-fb36561a-db60-4f6e-a37c-6223d45f0275","kind":"deadline","title":"Walloon global annual guarantee of cable and pipe managers: annual proof to the road or waterway manager, replenishment within 30 days after a draw, EUR 10,000 / 50,000 / 100,000 a year by number of municipalities served, tacit annual renewal (technical regulation of 20 March 2015, arts. 14 §§ 2-4 and 15 § 2)","jurisdiction":"BE-WAL","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"walloon-site-coordination-rules-decree-2015-07-16-fr","passageId":"p-2b813fd5b9b3d9befe825903","quote":"En cas de cautionnement global c'est-à-dire établi pour l'ensemble des chantiers exécutés annuellement par un ou plusieurs gestionnaire de câbles ou canalisations"},{"id":"e2","sourceId":"walloon-site-coordination-rules-decree-2015-07-16-fr","passageId":"p-2b813fd5b9b3d9befe825903","quote":"ces derniers adressera/ont au gestionnaire, annuellement, la justification de la constitution du cautionnement."},{"id":"e3","sourceId":"walloon-site-coordination-rules-decree-2015-07-16-gazette","passageId":"p-79af082e491e321ae334be26","quote":"la justification de la constitution du cautionnement."},{"id":"e4","sourceId":"walloon-site-coordination-rules-decree-2015-07-16-gazette","passageId":"p-8b1f74bf98c2b0089274eb18","quote":"Letztere dem Verwalter jährlich den Nachweis der Bildung der Sicherheitsleistung."},{"id":"e5","sourceId":"walloon-site-coordination-rules-decree-2015-07-16-gazette","passageId":"p-b91bdcdd744c87fab167c66b","quote":"van de borgtocht aan de beheerder richten."},{"id":"e6","sourceId":"walloon-site-coordination-rules-decree-2015-07-16-fr","passageId":"p-0e6386bf43d20f66067e2ac8","quote":"le gestionnaire pourra solliciter la constitution d'un cautionnement particulier de € 4/m²."},{"id":"e7","sourceId":"walloon-site-coordination-rules-decree-2015-07-16-fr","passageId":"p-2b813fd5b9b3d9befe825903","quote":"il doit être reconstitué ou adapté à hauteur de la valeur initiale, dans un délai de trente jours à dater du prélèvement."},{"id":"e8","sourceId":"walloon-site-coordination-rules-decree-2015-07-16-gazette","passageId":"p-79af082e491e321ae334be26","quote":"dans un délai de trente jours à dater du prélèvement."},{"id":"e9","sourceId":"walloon-site-coordination-rules-decree-2015-07-16-gazette","passageId":"p-8b1f74bf98c2b0089274eb18","quote":"Wenn die Sicherheitsleistung abgebucht wird, muss sie innerhalb einer Frist von 30 Tagen ab der Abbuchung neu"},{"id":"e10","sourceId":"walloon-site-coordination-rules-decree-2015-07-16-gazette","passageId":"p-b91bdcdd744c87fab167c66b","quote":"binnen een termijn van dertig dagen"},{"id":"e11","sourceId":"walloon-site-coordination-rules-decree-2015-07-16-fr","passageId":"p-2bc894f3cfd2e49679c40cce","quote":"Le cautionnement global est reconduit tacitement d'année en année."},{"id":"e12","sourceId":"walloon-site-coordination-rules-decree-2015-07-16-fr","passageId":"p-ec7fee2b29c314e6d8eb0a88","quote":"un montant de € 10.000/an de une à 5 communes;"},{"id":"e13","sourceId":"walloon-site-coordination-rules-decree-2015-07-16-fr","passageId":"p-ec7fee2b29c314e6d8eb0a88","quote":"un montant de € 50.000/an de 6 à 25 communes;"},{"id":"e14","sourceId":"walloon-site-coordination-rules-decree-2015-07-16-fr","passageId":"p-ec7fee2b29c314e6d8eb0a88","quote":"un montant de € 100.000/an de 26 à 262 communes."}],"actor":{"text":"The cable or pipe manager(s) holding a global guarantee covering all sites they execute in a year.","evidenceIds":["e1"]},"action":{"text":"Send the road or waterway manager, every year, proof that the global guarantee has been constituted, and restore or adapt it to its initial value after any draw.","evidenceIds":["e2","e3","e4","e5"]},"conditions":[{"text":"If the global guarantee is below EUR 4 per m² for a given site, the manager may require a specific guarantee of EUR 4 per m².","evidenceIds":["e6"]}],"timing":[{"text":"Within thirty days of a draw on the guarantee.","evidenceIds":["e7","e8","e9","e10"]},{"text":"The global guarantee is tacitly renewed from year to year.","evidenceIds":["e11"]}],"quantities":[{"text":"Annual amount by municipalities served: EUR 10,000 for 1 to 5, EUR 50,000 for 6 to 25, EUR 100,000 for 26 to 262.","evidenceIds":["e12","e13","e14"]}],"limitations":["Read in the Wallex French text of the Walloon government decree of 16 July 2015 approving the technical regulation of 20 March 2015 of the Site Coordination Commission (LEGISLATION; Wallex shows it in force from 12 September 2015) and in the Belgian Official Gazette of 2 September 2015 (SECONDARY extraction with the French, German and Dutch versions). The decree of 30 April 2009 on the information, coordination and organisation of sites under, on or above roads and watercourses, to which every article refers, is not archived and was not read. Later amendments and force on 8 December 2026 were not verified. The gazette OCR renders the euro sign as 'S'.","Addressed to cable and pipe managers (utilities); a construction company is concerned only if it holds such a role or works under one, which this text does not settle.","Research proposition rejected by Fable; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-8be5beafe9774b5a31875a07 (cited by lk-4c0f421c-4df3-4003-9b3a-5d9e3db40141, lk-a4c49678-5016-464e-8cdb-1cc0e2d08c13, lk-2865ad83-b079-4dd2-a617-bdb2add1c791)

```text
ART 39. (vanaf 2026-12-11)
In artikel 2, punt 5° van het besluit van de Vlaamse Regering van 8 december 2006 betreffende het onderhoud en het nazicht van centrale stooktoestellen voor de verwarming van gebouwen of voor de aanmaak van warm verbruikswater, vervangen bij het besluit van de Vlaamse Regering van 1 maart 2013 en gewijzigd bij het besluit van de Vlaamse Regering van 18 maart 2016, wordt de zinsnede “het besluit van de Vlaamse Regering van 12 december 2008 tot uitvoering van titel XVI van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, die het toezicht uitoefent op de toepassing van de wet van 28 december 1964 betreffende de bestrijding van de luchtverontreiniging” vervangen door de zinsnede “artikel 2, 10° van het besluit van de Vlaamse Regering van 23 mei 2025 over de omgevingshandhaving”.
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-1e784e4c92e42ce37f2befa9 (cited by lk-4c0f421c-4df3-4003-9b3a-5d9e3db40141, lk-a4c49678-5016-464e-8cdb-1cc0e2d08c13)

```text
ART 40. (vanaf 2026-12-11)
In artikel 6, punt 5°, b) van het besluit van de Vlaamse Regering van 19 november 2010 tot vaststelling van het Vlaams reglement inzake erkenningen met betrekking tot het leefmilieu, gewijzigd bij de besluiten van de Vlaamse Regering van 1 maart 2013, 18 maart 2016 en 3 mei 2019, wordt de zinsnede “de wet van 28 december 1964 betreffende de bestrijding van de luchtverontreiniging” vervangen door “titel V, hoofdstuk 6 en titel IX van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid”.
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-8e4e9c2364a21f1ef45e9a50 (context by lk-4c0f421c-4df3-4003-9b3a-5d9e3db40141)

```text
ART 41. (vanaf 2026-12-11)
In artikel 1, 1° van Bijlage 3 bij het besluit van de Vlaamse Regering van 23 mei 2025 over de omgevingshandhaving wordt tussen de zinsnede “titel III” en de zinsnede “van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid” de zinsnede “titel IX” ingevoegd.
BIJLAGE 1 (vanaf 2026-12-11)
Vervanging van bijlage 2.5.3.1 bij het besluit van de Vlaamse Regering tot wijziging van het besluit van de Vlaamse regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne
Bijlage 2.5.3.1. Luchtkwaliteitsnormen
Afdeling 1. Grenswaarden voor de bescherming van de gezondheid van de mens
Tabel 1. Grenswaarden voor de bescherming van de gezondheid van de mens die uiterlijk op 1 januari 2030 moeten zijn bereikt
middelingstijd | grenswaarde
PM2,5
1 dag | mag niet vaker dan 18 keer per kalenderjaar worden 25 μg/m3 overschreden
kalenderjaar | 10 µg/m³
PM10
1 dag | mag niet vaker dan 18 keer per kalenderjaar worden 45 μg/m3 overschreden
kalenderjaar | 20 μg/m3
stikstofdioxide (NO2)
1 uur | mag niet vaker dan 3 keer per kalenderjaar worden 200 μg/m3 overschreden
1 dag | mag niet vaker dan 18 keer per kalenderjaar worden 50 µg/m3 overschreden
kalenderjaar | 20 μg/m3
zwaveldioxide (SO2)
1 uur | mag niet vaker dan 3 keer per kalenderjaar worden 350 μg/m3 overschreden
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-c90ed5593e03d4c2b486bac3 (context by lk-4c0f421c-4df3-4003-9b3a-5d9e3db40141, lk-a4c49678-5016-464e-8cdb-1cc0e2d08c13, lk-2865ad83-b079-4dd2-a617-bdb2add1c791)

```text
Artikel 10
10. Artikel 10, lid 1, tweede alinea, van richtlijn (EU) 2024/2881 schrijft voor dat lidstaten waarvan het grondgebied groter is dan 10.000 km² maar niet groter dan 100.000 km², ten minste één monitoringsupersite op een ruraleachtergrondlocatie instellen. Deze verplichting wordt niet hernomen in het ontworpen besluit.
In omzetting van artikel 10, lid 4, van richtlijn (EU) 2024/2881, bepaalt het ontworpen artikel 2.5.2.2.4, § 1, tweede lid, van titel II van het VLAREM:
“De Vlaamse Milieumaatschappij mag met de andere gewesten en/of met een of meer aangrenzende lidstaten van de Europese Unie samenwerken om een of meer bijkomende, gezamenlijke monitoringsupersites op stedelijkeachtergrondlocaties of rurale achtergrondlocaties in te stellen.”
Teneinde in een correcte omzetting van richtlijn (EU) 2024/2881 te voorzien, dient er daarbij over te worden gewaakt dat op het grondgebied van het Koninkrijk België minstens één monitoringsupersite op een ruraleachtergrondlocatie wordt ingesteld, al dan niet in samenwerking met andere bevoegde overheden.
Artikelen 43 tot 46
11. De artikelen 43 tot 46 dienen te worden vernummerd tot de artikelen 40 tot 43.
Bijlage 6
12. Verscheidene bepalingen van richtlijn (EU) 2024/2881 bevatten machtigingen aan de Europese Commissie. Dergelijke bepalingen behoeven, omwille van hun aard zelf, geen omzetting in de interne rechtsorde. Bovendien kan het omzetten van dergelijke bepalingen ten onrechte de indruk wekken dat de bevoegdheden van de Commissie worden ingeperkt door de ontworpen bepalingen, wat de rechtszekerheid niet ten goede komt.
In dit verband dient te worden gewezen op de hiernavolgende passage onder punt B van de ontworpen bijlage 2.5.3.6 bij titel II van het VLAREM (bijlage 6 bij het ontwerp):
“De Europese Commissie kan vereisen dat er een verslag wordt opgesteld en wordt ingediend dat de gelijkwaardigheid van de methode, overeenkomstig het eerste lid van dit punt aantoont.
Bij de beoordeling van de aanvaardbaarheid van het in het tweede lid van dit punt bedoelde verslag, verwijst de Europese Commissie naar haar richtsnoeren inzake het aantonen van gelijkwaardigheid. Als de Vlaamse Milieumaatschappij tussentijdse factoren heeft gebruikt om bij benadering tot gelijkwaardigheid te komen, wordt het feit dat er bij benadering sprake is van gelijkwaardigheid bevestigd of gewijzigd aan de hand van die richtsnoeren.”
Het verdient aanbeveling deze passage om te werken, zodat ze wordt benaderd vanuit het perspectief van de Vlaamse Milieumaatschappij.
TOEKOMSTIGE ARTIKELVERSIES
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-045547985e3d7e305a6b281d (cited by lk-4c0f421c-4df3-4003-9b3a-5d9e3db40141, lk-a4c49678-5016-464e-8cdb-1cc0e2d08c13, lk-2865ad83-b079-4dd2-a617-bdb2add1c791)

```text
ART 42. (vanaf 2026-12-11)
Dit besluit treedt in werking op 11 december 2026.
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-7639db3215d3d9d6563feb16 (context by lk-4c0f421c-4df3-4003-9b3a-5d9e3db40141, lk-a4c49678-5016-464e-8cdb-1cc0e2d08c13, lk-2865ad83-b079-4dd2-a617-bdb2add1c791)

```text
ART 43. (vanaf 2026-12-11)
De Vlaamse minister, bevoegd voor de omgeving en de natuur, is belast met de uitvoering van dit besluit.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-8cce1d4eb68be70179bd92b9 (context by lk-5b9b6b27-4d96-4ce9-b91d-a28bca6e3583)

```text
Article 27
(Le texte de l’AR n° 7, article 27, est remplacé à partir du 24.07.2015 (Art. 2, AR 29.06.2015, M.B. 14.07.2015, p. 45887))
```

### vat-royal-decrees-fisconet-collection-2026-02 p-d4d2c8992ed4877d3f4f1a9e (cited by lk-5b9b6b27-4d96-4ce9-b91d-a28bca6e3583)

```text
§ 1er. Sont admis définitivement en exonération de la taxe :
1° les biens importés par des institutions publiques ou par d'autres organismes à caractère charitable ou
philanthropique agréés par le Ministre des Finances ou son délégué, en vue:
a) soit d'être distribués gratuitement à des victimes de catastrophes affectant le territoire d'un ou
de plusieurs Etats membres;
b) soit d'être mis gratuitement à la disposition des victimes de telles catastrophes tout en restant
la propriété des organismes considérés;
2° les biens importés dans les mêmes conditions que sous 1° par les unités de secours pour couvrir leurs
besoins pendant la durée de leur intervention.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-2cee66137e5ca52693218e00 (cited by lk-5b9b6b27-4d96-4ce9-b91d-a28bca6e3583)

```text
§ 2. Sont exclus de l'exonération les matériaux et les matériels destinés à la reconstruction des zones
sinistrées.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-05ba3d8551e74c232a8fca81 (cited by lk-5b9b6b27-4d96-4ce9-b91d-a28bca6e3583)

```text
§ 3. L'octroi de l'exonération est subordonné à une décision de la Commission européenne.
Dans l'attente de la notification de la décision de la Commission, l'importation des biens peut être autorisée
aux fins prévues au paragraphe 1er en suspension de la taxe y afférente, moyennant l'engagement de
l'organisme importateur de l'acquitter si l'exonération n'est pas accordée.
- AR n° 7 / 17 -
SPF Finances (AG ESS) www.fisconetplus.be TVA AR n° 7 -
```

### vat-royal-decrees-fisconet-collection-2026-02 p-97e3a0868546138bf82bb59a (context by lk-5b9b6b27-4d96-4ce9-b91d-a28bca6e3583)

```text
§ 4. L'exonération n'est accordée qu'aux organismes dont les écritures permettent à l'administration de
contrôler leurs opérations et qui offrent toutes les garanties estimées nécessaires.
```

### flemish-vlarel-2010 p-1f4fd8383f69e5caead85efd (context by lk-631d9121-aeec-4d2e-9507-653e896cea07)

```text
§ 2. De eisen die gesteld worden aan het gebruik van uitrusting en materiaal zijn niet van toepassing op dienstverrichters die gevestigd zijn in een andere lidstaat van de Europese Economische Ruimte of in een ander gewest in België, als de goede kwaliteit van de uit te voeren taken daardoor niet in het gedrang wordt gebracht.
```

### flemish-vlarel-2010 p-1e03ca8c1abbf1919ae5aab1 (cited by lk-631d9121-aeec-4d2e-9507-653e896cea07)

```text
ART. 58. (vanaf 2011-01-01)
Voor dit besluit worden het toezicht en de bestuurlijke handhaving uitgeoefend en worden veiligheidsmaatregelen genomen volgens de regels, vermeld in de hoofdstukken III, IV en VII van titel XVI van het decreet Milieubeleid.
```

### flemish-vlarel-2010 p-1020ee5bc78e63a4e05c73a1 (context by lk-631d9121-aeec-4d2e-9507-653e896cea07)

```text
ART. 59. (vanaf 2011-01-01)
In artikel 1.1.2 van het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 21 mei 2010, worden onder « afvalwatercontroles » in de definitie « referentiemeetmethode » de woorden « Naast de meetmethoden in het compendium kunnen ook andere meetmethoden worden gebruikt die door de afdeling bevoegd voor erkenningen gelijkwaardig zijn verklaard aan het betrokken laboratorium. Als het laboratorium andere analysemethoden wil gebruiken dan opgenomen in het compendium, moet het de gelijkwaardigheid aantonen. De resultaten van het gelijkwaardigheidsonderzoek worden aan de afdeling bevoegd voor erkenningen en de VITO bezorgd. De afdeling bevoegd voor erkenningen beslist na advies van de VITO of de analysemethode al dan niet gelijkwaardig is en deelt de beslissing mee met een aangetekende brief aan het laboratorium. » opgeheven.
```

### flemish-vlarel-2010 p-21bd34ffd848242345771a15 (context by lk-631d9121-aeec-4d2e-9507-653e896cea07)

```text
ART. 106. (vanaf 2011-01-01)
Dit besluit wordt aangehaald als het VLAREL.
```

### flemish-vlarel-2010 p-0ae2b8e0962989afd5062595 (cited by lk-631d9121-aeec-4d2e-9507-653e896cea07)

```text
ART. 107. (vanaf 2011-01-01)
De Vlaamse minister, bevoegd voor het leefmilieu en het waterbeleid is belast met de uitvoering van dit besluit.
BIJLAGE 5 (vanaf 2011-01-01)
1.1. De academisch gerichte opleidingen en de daarop betrekking hebbende graden in of over de volgende studiegebieden of delen van studiegebieden :
1.1.1. wetenschappen, waarvoor de graden van bachelor en master kunnen worden verleend;
1.1.2. toegepaste wetenschappen, waarvoor de graden van bachelor en master kunnen worden verleend;
1.1.3. toegepaste biologische wetenschappen, waarvoor de graden van bachelor en master kunnen worden verleend.
1.2. De opleidingen en de daarop betrekking hebbende graden in de volgende studiegebieden :
1.2.1. Industriële wetenschappen en technologie, waarvoor :
a) in het hoger professioneel onderwijs de graad van bachelor kan worden verleend;
b) binnen een associatie in het academisch onderwijs de graden van bachelor en master kunnen worden verleend.
BIJLAGE 11 (vanaf 2011-01-01)
« Bijlage XXII
Lijst van de milieu-inbreuken, ter uitvoering van artikel 16.1.2, 1°, f), en artikel 16.4.27, derde lid, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid
Enig artikel. Het niet-voldoen aan de hiernavolgende wettelijke verplichtingen, vermeld in het besluit van de Vlaamse Regering van 19 november 2010 tot vaststelling van het Vlaams reglement inzake erkenningen met betrekking tot het leefmilieu, wordt beschouwd als een milieu-inbreuk.
Artikel | Wettelijke verplichting
```

### flemish-vlarel-2010 p-80346f13bf1ce086400c9e79 (cited by lk-631d9121-aeec-4d2e-9507-653e896cea07)

```text
Art. 34, § 4, tweede zin | Die attesten, vaststellingen, verslagen en andere documenten worden ondertekend door de erkende persoon.
```

### flemish-vlarel-2010 p-13888ca241ecc63a13fc4b9b (context by lk-631d9121-aeec-4d2e-9507-653e896cea07)

```text
Art. 37, 3° | De erkende milieudeskundige in de discipline geluid en trillingen, vermeld in artikel 6, 1°, c), 1) en 2), houdt een kwaliteitshandboek bij dat minstens de inhoud, vermeld in bijlage 7, bevat.
```

### flemish-vlarel-2010 p-0fc42a4dd171f2650d31fd86 (context by lk-631d9121-aeec-4d2e-9507-653e896cea07)

```text
Art. 46, § 2 | Het erkende laboratorium stelt aan de bevoegde personeelsleden van de VITO alle inlichtingen en documenten ter beschikking die ze vragen met betrekking tot de erkenning.
```

### flemish-vlarel-2010 p-b9822e81cd3467c3e96dd8c3 (cited by lk-631d9121-aeec-4d2e-9507-653e896cea07)

```text
Art. 49 | Op de verslagen en andere documenten die afgeleverd worden door een erkend laboratorium, wordt duidelijk vermeld voor welke uitgevoerde monsternemingen, metingen, beproevingen en analyses het laboratorium erkend is en voor welke niet. De meet- en analyseresultaten worden zodanig uitgedrukt dat toetsing aan de emissiegrenswaarde of norm onmiddellijk mogelijk is.
```

### flemish-vlarel-2010 p-e9b632f7c44936b7caf39f8e (context by lk-631d9121-aeec-4d2e-9507-653e896cea07)

```text
Art. 50, tweede zin | Die gegevens blijven gedurende ten minste vijf jaar bewaard en worden ter beschikking gehouden van de afdeling en de VITO.
```

### flemish-vlarel-2010 p-e00d196c29741582874d3a6e (context by lk-631d9121-aeec-4d2e-9507-653e896cea07)

```text
ART. 85. (vanaf 2011-01-01)
Bijlage IV, V, VI en de regel met de woorden « artikel 1.3.3.1, 3° » en de woorden « De erkende milieudeskundige moet verder over een kwaliteitshandboek beschikken » van bijlage VII van hetzelfde besluit worden opgeheven.
De regels met de volgende woorden van bijlage IX van hetzelfde besluit worden opgeheven :
19, derde zin | De technicus is ertoe gehouden binnen de 14 kalenderdagen na datum van de beslissing tot intrekking van de erkenning het origineel van zijn erkenningsbewijs ervan aan de afdeling te bezorgen.
20, § 1 | Verplichtingen van een erkende technicus § 1. De erkende technicus verstrekt aan de afdeling of aan de toezichthoudende ambtenaar alle inlichtingen en documenten die gevraagd worden, en toont het materiaal dat hij gebruikt bij het uitvoeren van de keuring, de onderhoudsbeurt of de verwarmingsaudit.
20, § 2 | Verplichtingen van een erkende technicus § 2. De erkende technicus stelt de afdeling binnen een maand per aangetekend schrijven in kennis van elke wijziging in de gegevens die verband houden met zijn erkenning.
21, § 1, tweede zin | Het certificaat wordt opgemaakt volgens het model in bijlage V bij dit besluit.
27, § 1 | Verplichtingen van een erkend opleidingscentrum § 1. Het erkende opleidingscentrum meldt tijdens de erkenningsperiode zonder verwijl elke wijziging in de gegevens die tot de erkenning geleid hebben aan de afdeling.
27, § 2 | Verplichtingen van een erkend opleidingscentrum § 2. Het erkende opleidingscentrum licht de afdeling vooraf en tijdig in over de geplande lessen en examens.
27, § 3 | Verplichtingen van een erkend opleidingscentrum § 3. Het erkende opleidingscentrum deelt de afdeling al de inlichtingen mee en stelt aan de afdeling alle documenten ter beschikking waar ze om vraagt.
```

### flemish-vlarel-2010 p-83cc2f4d52fb3f634ae36861 (cited by lk-631d9121-aeec-4d2e-9507-653e896cea07)

```text
ART. 86. (vanaf 2011-01-01)
Aan hetzelfde besluit wordt een bijlage XXII toegevoegd, die als bijlage 11 bij dit besluit is gevoegd.
```

### flemish-vlarel-2010 p-d952434149ff1c8eae488079 (context by lk-631d9121-aeec-4d2e-9507-653e896cea07)

```text
ART. 87. (vanaf 2011-01-01)
De volgende regelingen worden opgeheven :
1° het koninklijk besluit van 2 april 1974 houdende de voorwaarden en modaliteiten voor de erkenning van de laboratoria en lichamen die, in het kader van de bestrijding van de geluidshinder, belast zijn met het beproeven van en de controle op apparaten en inrichtingen, gewijzigd bij het koninklijk besluit van 15 april 1977 en de besluiten van de Vlaamse Regering van 12 december 2008 en 29 mei 2009;
2° het besluit van de Vlaamse Regering van 22 maart 1984 tot vaststelling van de voorwaarden voor de erkenning van laboratoria ter uitvoering van het decreet van 24 januari 1984 houdende maatregelen inzake het grondwaterbeheer, gewijzigd bij de besluiten van de Vlaamse Regering van 7 januari 1992, 29 juni 1994 en 29 mei 2009;
3° het besluit van de Vlaamse Regering van 23 maart 1989 houdende organisatie van de milieueffectbeoordeling van bepaalde categorieën van hinderlijke inrichtingen, gewijzigd bij de besluiten van de Vlaamse Regering van 27 april 1994, 25 januari 1995, 24 mei 1995, 4 februari 1997, 10 maart 1998, 23 april 2004, 10 december 2004, 7 maart 2008 en 4 december 2009;
4° het besluit van de Vlaamse Regering van 23 maart 1989 houdende bepaling voor het Vlaamse Gewest van de categorieën van werken en handelingen, andere dan hinderlijke inrichtingen, waarvoor een milieueffectrapport is vereist voor de volledigheid van de aanvraag om bouwvergunning, gewijzigd bij de besluiten van de Vlaamse Regering van 25 januari 1995, 4 februari 1997, 10 maart 1998, 10 december 2004, 7 maart 2008 en 4 december 2009;
5° het besluit van de Vlaamse Regering van 29 juni 1994 tot vaststelling van de voorwaarden voor de erkenning van laboratoria voor wateranalyse, gewijzigd bij de besluiten van de Vlaamse Regering van 23 april 2004 en 7 maart 2008.
```

### flemish-vlarel-2010 p-838bfd55a70c736453870119 (context by lk-7d67a560-96d0-4bf9-847d-2d2765587650)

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

### flemish-vlarel-2010 p-703c7f8145ff1a2b35f861e6 (cited by lk-7d67a560-96d0-4bf9-847d-2d2765587650)

```text
ART. 55. (vanaf 2025-01-01 tot 2026-12-31)
```

### flemish-vlarel-2010 p-a2f55c5bc4aae5cbaf3e09c5 (cited by lk-7d67a560-96d0-4bf9-847d-2d2765587650)

```text
§ 1. De erkenning vervalt van rechtswege op de dag dat de erkenninghouder aan de bevoegde afdeling de stopzetting van het gebruik van de erkenning meedeelt.
§1/1. De erkenning als laboratorium als vermeld in artikel 6, 5°, a), voor een deeldomein van een pakket vervalt van rechtswege als het deeldomein niet meer vastgelegd is door de minister.
```

### flemish-vlarel-2010 p-4c0e5a6f5f41863bec3dea4a (cited by lk-7d67a560-96d0-4bf9-847d-2d2765587650)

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

### flemish-vlarel-2010 p-74af18caec36e0f8648a9ff1 (cited by lk-7d67a560-96d0-4bf9-847d-2d2765587650)

```text
§ 3. In afwijking van paragraaf 2, 2/1, 2/3 en 2/4, 1° vervalt de erkenning niet van rechtswege als de bevoegde afdeling beslist, op basis van de door de erkende persoon voor te leggen bewijzen, dat hij om redenen van overmacht niet in staat was de bijscholing te volgen of de proef af te leggen. Als de bevoegde afdeling tot die beslissing komt, zal ze de erkende persoon een nieuwe termijn opleggen waarbinnen die de bijscholing moet volgen of met gunstig gevolg de proef moet afleggen, opdat zijn erkenning niet van rechtswege zou vervallen.
§3/0. In afwijking van paragraaf 2, 2/1 en 2/3 vervallen de erkenningen voor deskundigen en technici, vermeld in artikel 6, 1°, f) en 2°, a), b), d), e) en f) niet van rechtswege als de bevoegde afdeling beslist dat geen van de erkende personen om redenen van overmacht in staat is de bijscholing te volgen of de proef af te leggen. Als de bevoegde afdeling tot die beslissing komt, zal ze die erkende personen een nieuwe termijn opleggen waarbinnen de bijscholing wordt gevolgd of met gunstig gevolg de proef wordt afgelegd, opdat de erkenning niet van rechtswege vervalt.
§ 3/1. De erkenning van een bodemsaneringsdeskundige als vermeld in artikel 6, 6°, vervalt van rechtswege in de volgende gevallen :
1° als het gaat om een bodemsaneringsdeskundige van type 1 : hij beschikt gedurende een periode van negentig opeenvolgende dagen niet over minstens één persoon met een individuele handtekeningsbevoegdheid als vermeld in artikel 53/4, § 2, eerste lid;
2° als het gaat om een bodemsaneringsdeskundige van type 2 : hij beschikt gedurende een periode van negentig opeenvolgende dagen niet over minstens één persoon met een individuele handtekeningsbevoegdheid als vermeld in artikel 53/4, § 2, tweede lid.
```

### flemish-vlarel-2010 p-90bb5697c77a526a3d608f02 (cited by lk-7d67a560-96d0-4bf9-847d-2d2765587650)

```text
§ 4. De bevoegde afdeling brengt de persoon op de hoogte van de schorsing of het verval van rechtswege van zijn erkenning.
```

### flemish-vlarel-2010 p-f6c6164ef053fcbf5348a2cc (context by lk-7d67a560-96d0-4bf9-847d-2d2765587650)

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

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-373cbabf766284d31a30f363 (cited by lk-a4c49678-5016-464e-8cdb-1cc0e2d08c13, lk-2865ad83-b079-4dd2-a617-bdb2add1c791)

```text
ART 38. (vanaf 2026-12-11)
In hetzelfde besluit worden de volgende bijlagen opgeheven:
1° bijlage 2.5.3.11, ingevoegd bij het besluit van de Vlaamse Regering van 14 januari 2011 en gewijzigd bij het besluit van de Vlaamse Regering van 23
december 2011;
2° bijlage 2.5.3.12, bijlage 5.3.13 en bijlage 2.5.3.14, ingevoegd bij het besluit van de Vlaamse Regering van 14 januari 2011;
3° bijlage 2.5.3.15, ingevoegd bij het besluit van de Vlaamse Regering van 14 januari 2011 en gewijzigd bij de besluiten van de Vlaamse Regering van 27 oktober 2017 en 3 mei 2019;
4° bijlage 2.5.3.16, ingevoegd bij het besluit van de Vlaamse Regering van 14 januari 2011;
5° bijlage 2.5.8, ingevoegd bij het besluit van de Vlaamse Regering van 22 december 2006 en gewijzigd bij de besluiten van de Vlaamse Regering van 16 december 2016, 10 februari 2017 en 28 april 2023.
```

### social-penal-code-2010 p-c971b4213ad9a2f2b36bcfda (context by lk-aa113577-43b4-4cc9-a6e4-66375cd1fa71)

```text
Art. 24.Toegang tot de bewoonde ruimten
```

### social-penal-code-2010 p-6ee93de0fd9f67172d9ab109 (cited by lk-aa113577-43b4-4cc9-a6e4-66375cd1fa71)

```text
§ 1. De sociaal inspecteurs hebben enkel toegang tot de bewoonde ruimten in de volgende gevallen :
- wanneer de sociaal inspecteurs zich tot vaststelling op heterdaad van een inbreuk ter plaatse begeven;
- op verzoek of met toestemming van de persoon die het werkelijk genot heeft van de bewoonde ruimte; het
verzoek of de toestemming moet schriftelijk en voorafgaand aan de visitatie worden gegeven;
- in geval van oproep vanuit die plaats;
- in geval van brand of overstroming;
- wanneer de sociaal inspecteurs in het bezit zijn van een machtiging tot visitatie uitgereikt door de
onderzoeksrechter.
```

### social-penal-code-2010 p-fea356e9abe17aa11a6d6035 (cited by lk-aa113577-43b4-4cc9-a6e4-66375cd1fa71)

```text
§ 2. Voor het bekomen van een machtiging tot visitatie richten de sociaal inspecteurs een met redenen omkleed
verzoek aan de onderzoeksrechter. Dit verzoek bevat minstens de volgende gegevens :
- de identificatie van de bewoonde ruimten die het voorwerp zijn van de visitatie;
- de wetgeving die het voorwerp is van het toezicht en waarvoor de sociaal inspecteurs van oordeel zijn een
machtiging tot visitatie nodig te hebben;
- wanneer dit het geval is, de eventuele inbreuken die het voorwerp zijn van het toezicht;
- alle bescheiden en inlichtingen waaruit blijkt dat het gebruik van dit middel nodig is.
Een machtiging tot visitatie kan door de sociaal inspecteurs worden bekomen voor de toegang tot de
bewoonde ruimten na 21 uur en voor 5 uur mits het verzoek aan de onderzoeksrechter bijzonder wordt
gemotiveerd.
```

### social-penal-code-2010 p-3aa6f72235f2b6fa595c84bb (cited by lk-aa113577-43b4-4cc9-a6e4-66375cd1fa71)

```text
§ 3. De onderzoeksrechter beslist binnen een termijn van maximum 48 uur na de ontvangst van het verzoek.
De beslissing van de onderzoeksrechter is met redenen omkleed.
De beslissing van de onderzoeksrechter ten gevolge van een verzoek tot visitatie voor de toegang tot de
bewoonde ruimten na 21 uur en voor 5 uur is echter bijzonder gemotiveerd.
Tegen deze beslissing is geen beroep mogelijk.
Met uitzondering van de stukken waaruit de identiteit van de indiener van een eventuele klacht of aangifte kan
worden afgeleid en onverminderd de toepassing van artikel 59 dient het geheel van de motiveringsstukken tot
het bekomen van de machtiging tot visitatie, zoals bedoeld in § 2, eerste lid, aan het strafdossier of aan het
dossier in het kader waarvan een administratieve geldboete kan worden opgelegd, te worden toegevoegd.
```

### social-penal-code-2010 p-505b2baa3a161f6dea333327 (cited by lk-aa113577-43b4-4cc9-a6e4-66375cd1fa71)

```text
§ 4. In geval van visitatie van bewoonde ruimten beschikken de sociaal inspecteurs over alle bevoegdheden
bedoeld in Boek 1, Titel 2, Hoofdstuk 2, afdelingen 1, 2 en 3, met uitzondering van de opsporing van
informatiedragers bedoeld in artikel 28 en van de bevoegdheden bedoeld in de artikelen 30, 31, 32, 33 en 34,
tweede lid.
[1 § 5. Indien nodig kunnen de sociaal inspecteurs een beroep doen op de politiediensten om een machtiging tot
visitatie uit te voeren.]1
----------
(1)<W 2024-05-15/19, art. 16, 068; Inwerkingtreding : 01-07-2024>
```

### social-penal-code-2010 p-ede9cd6a4fbd3862c7893911 (context by lk-aa113577-43b4-4cc9-a6e4-66375cd1fa71)

```text
Art. 25. Inwinnen van inlichtingen
Onverminderd de bepalingen van dit hoofdstuk mogen de sociaal inspecteurs overgaan tot elk onderzoek, elke
controle en elk verhoor, alsook alle inlichtingen inwinnen die zij nodig achten om zich ervan te vergewissen dat de
bepalingen van de wetgeving waarop zij toezicht uitoefenen, werkelijk worden nageleefd.
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-abe61b33f1ef1f0216e24513 (context by lk-2865ad83-b079-4dd2-a617-bdb2add1c791)

```text
35° stedelijkeachtergrondlocaties: plaatsen in stedelijke en voorstedelijke gebieden waar de niveaus representatief zijn voor de blootstelling van de stedelijke bevolking in het algemeen;
36° stikstofoxiden: de som van het totale aantal volumedelen per miljard (ppbv) van stikstofmonoxide (NO) en stikstofdioxide (NO2), uitgedrukt in massaconcentratie-eenheden van stikstofdioxide (µg/m³);
37° stof: deeltjes van om het even welke vorm, structuur of dichtheid die in de gasfase onder bemonsteringscondities verstrooid zijn en die kunnen worden opgevangen door filtering onder specifiek omschreven omstandigheden na representatieve bemonstering van het gas dat moet worden geanalyseerd, en die vóór de filter en op de filter achterblijven;
38° streefwaarde: een niveau dat op basis van wetenschappelijke kennis is vastgesteld met het doel schadelijke gevolgen voor de gezondheid van de mens of het milieu te vermijden, te voorkomen of te verminderen en dat voor zover mogelijk binnen een bepaalde termijn moet worden bereikt;
39° territoriale eenheid voor gemiddelde blootstelling: een deel van het grondgebied van het Vlaams Gewest dat door de Vlaamse Milieumaatschappij is aangewezen om de gemiddelde-blootstellingsindex te bepalen, en dat overeenkomt met een NUTS 1- of NUTS 2-regio als vermeld in Verordening (EG) nr. 1059/2003 van het Europees Parlement en de Raad of een combinatie van twee of meer aangrenzende NUTS 1- of NUTS 2-regio’s, op voorwaarde dat hun totale gecombineerde omvang kleiner is dan het gehele grondgebied van die lidstaat en niet groter dan 85.000 km²;
40° totaal gasvormig kwik: elementaire kwikdamp (HG°) en reactief gasvormig kwik, namelijk in water oplosbare kwikverbindingen met een voldoende hoge dampdruk om in de gasfase te bestaan;
41° totale depositie: de totale massa aan verontreinigende stoffen die binnen een gegeven gebied en gegeven tijdspanne van de atmosfeer wordt overgebracht naar oppervlakten zoals bodem, vegetatie, water of gebouwen;
42° ultrafijne deeltjes: deeltjes met een diameter van minder dan of gelijk aan 100 nm, waarbij ultrafijne deeltjes worden gemeten als deeltjesaantalconcentratie per kubieke centimeter voor een groottebereik met een ondergrens van 10 nm en voor een groottebereik zonder beperking voor de bovengrens;
43° vaste metingen: metingen die gedurende ten minste één kalenderjaar op vaste locaties worden uitgevoerd op bemonsteringspunten, hetzij continu, hetzij door aselecte bemonstering, om de niveaus te bepalen overeenkomstig de desbetreffende gegevenskwaliteitsdoelstellingen;
44° verplichtingen om de gemiddelde blootstelling te verminderen: een procentuele vermindering van de gemiddelde blootstelling van de bevolking, uitgedrukt als een gemiddelde-blootstellingsindex, van een territoriale eenheid voor gemiddelde blootstelling, die wordt vastgesteld met het doel de schadelijke gevolgen voor de gezondheid van de mens te verminderen, die binnen een bepaalde termijn moet worden bereikt en die niet meer mag worden overschreden als die eenmaal bereikt is;
45° vluchtige organische stoffen, afgekort VOS: organische stoffen van antropogene en biogene bronnen, uitgezonderd methaan, die onder invloed van zonlicht door reactie met stikstofoxiden fotochemische oxidanten kunnen produceren;
46° zone: een door de Vlaamse Milieumaatschappij afgebakend gedeelte van het grondgebied van het Vlaams Gewest met het oog op de beoordeling en het beheer van de luchtkwaliteit;
47° zwarte koolstof: koolstofhoudende aerosolen die door lichtabsorptie worden gemeten;
48° zwaveloxiden (SOX): alle zwavelverbindingen die worden uitgedrukt als zwaveldioxide, waaronder zwaveldioxide (SO2), zwaveltrioxide (SO3), zwavelzuur (H2SO4) en gereduceerde zwavelverbindingen, zoals waterstofsulfide (H2S), mercaptanen en dimethylsulfiden.”.
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-b941a2d4822eb027685c83ba (cited by lk-2865ad83-b079-4dd2-a617-bdb2add1c791)

```text
ART 2. (vanaf 2026-12-11)
In artikel 2.5.1.1, §1, van het besluit van de Vlaamse regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, gewijzigd bij de besluiten van de Vlaamse Regering van 18 januari 2002 en 14 januari 2011, wordt de zinsnede “bijlage 2.5.1, 2.5.3 en 2.5.8” vervangen door de zinsnede “bijlage 2.5.1 en 2.5.3”.
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-91ed91276f3e9445e55e6270 (context by lk-2865ad83-b079-4dd2-a617-bdb2add1c791)

```text
ART 3. (vanaf 2026-12-11)
In artikel 2.5.2.1.1 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 14 januari 2011, wordt vervangen door wat volgt:
“Deze afdeling voorziet in de gedeeltelijke omzetting van Richtlijn 2024/2881 van het Europees Parlement en de Raad van 23 oktober 2024 betreffende de luchtkwaliteit en schonere lucht voor Europa.
Deze afdeling bevat bepalingen inzake luchtkwaliteit die bijdragen tot het terugbrengen van de luchtverontreiniging tot nul, zodat de luchtkwaliteit in Vlaanderen geleidelijk wordt verbeterd tot zij niveaus bereikt die niet langer als schadelijk voor de gezondheid van de mens, de natuurlijke ecosystemen en de biodiversiteit worden beschouwd, zoals bepaald door de beste beschikbare en meest recente wetenschappelijke inzichten, en om zo te helpen uiterlijk in 2050 een gifvrij milieu te verwezenlijken.”.
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-70db2c298bb113deb83f12f6 (context by lk-2865ad83-b079-4dd2-a617-bdb2add1c791)

```text
ART 26. (vanaf 2026-12-11)
Er wordt een artikel 2.5.2.5.2 in hetzelfde besluit ingevoegd dat luidt als volgt:
“Art. 2.5.2.5.2. Er wordt voor gezorgd dat de Europese Commissie informatie over de luchtkwaliteit ter beschikking wordt gesteld binnen de vereiste termijn conform de uitvoeringshandelingen, vermeld in artikel 23, §5, van richtlijn (EU) 2024/2881 van het Europees Parlement en de Raad van 23 oktober 2024 betreffende de luchtkwaliteit en schonere lucht voor Europa, en ongeacht de naleving van de gegevenskwaliteitsdoelstellingen voor gegevensdekking, vermeld in punt B van bijlage 2.5.3.5, die bij dit besluit is gevoegd.
Met het oog op de toetsing aan de grenswaarden, de streefwaarden, de verplichtingen om de gemiddelde blootstelling te verminderen en de kritieke niveaus, wordt de informatie, vermeld in het eerste lid, uiterlijk negen maanden na het einde van elk kalenderjaar ter beschikking van de Europese Commissie gesteld. De informatie bevat de volgende elementen:
1° de wijzigingen die dat jaar zijn aangebracht in de lijst en de afbakening van zones of territoriale eenheden voor gemiddelde blootstelling die met toepassing van artikel 2.5.2.1.4. zijn vastgesteld;
2° de lijst van zones en territoriale eenheden voor gemiddelde blootstelling en de beoordeelde niveaus van verontreinigende stoffen;
3° voor zones waarin de niveaus van een of meer verontreinigende stoffen hoger zijn dan de grenswaarden, streefwaarden of kritieke niveaus en voor territoriale eenheden voor gemiddelde blootstelling waar de niveaus van een of meer verontreinigende stoffen hoger zijn dan het niveau dat wordt bepaald door de verplichtingen om de gemiddelde blootstelling te verminderen:
a) de data waarop en de perioden waarin die niveaus zijn geconstateerd;
b) als dat van toepassing is, een beoordeling over de bijdragen aan de beoordeelde niveaus van natuurlijke bronnen en opgewervelde deeltjes nadat in de winter zand en zout op de wegen gestrooid zijn, zoals bezorgd aan de Europese Commissie met toepassing van artikel 2.5.2.3.5 en 2.5.2.3.6.
Er wordt aan de Europese Commissie conform het eerste lid informatie meegedeeld over de geregistreerde niveaus en de duur van de perioden waarin de alarmdrempel of de informatiedrempel is overschreden.
De informatie, vermeld in punt D van bijlage 2.5.3.4, die bij dit besluit is gevoegd, wordt aan de Europese Commissie binnen negentig dagen nadat de Europese Commissie daarom verzocht heeft verstrekt.”.
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-567b2133b12a2204ce04e989 (cited by lk-2865ad83-b079-4dd2-a617-bdb2add1c791)

```text
ART 27. (vanaf 2026-12-11)
In hetzelfde besluit, het laatst gewijzigd bij het ministerieel besluit van 29 april 2025, wordt afdeling 2.5.7, die bestaat uit artikel 2.5.7.1 tot en met 2.5.7.4, opgeheven.
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-b6421ecf9b4749c9fd9549ba (context by lk-2865ad83-b079-4dd2-a617-bdb2add1c791)

```text
ART 28. (vanaf 2026-12-11)
Bijlage 2.5.3.1 van het besluit van de Vlaamse regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, ingevoegd bij het besluit van de Vlaamse Regering van 14 januari 2011 en gewijzigd bij het besluit van de Vlaamse Regering van 16 december 2016, wordt vervangen door de bijlage die als bijlage 1 bij dit besluit is gevoegd.
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-a1aaf7f3be5e882467b40352 (context by lk-2865ad83-b079-4dd2-a617-bdb2add1c791)

```text
ART 37. (vanaf 2026-12-11)
Bijlage 2.5.3.10 bij hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 14 januari 2011, wordt vervangen door de bijlage die als bijlage 10 bij dit besluit is gevoegd.
```

### walloon-site-coordination-rules-decree-2015-07-16-fr p-cd571fe52d5c5f6d690638b7 (context by lk-fb36561a-db60-4f6e-a37c-6223d45f0275)

```text
§1 er. En cas de cautionnement constitué par chantier, celui-ci doit être constitué par le bénéficiaire de l'autorisation d'exécution de chantier, au plus tard cinq jours avant le début des travaux et en cas d'urgence, il sera constitué dès que possible. Le montant s'élève à € 8/m² par surface de chantier.
La justification se donne selon le cas par la production au gestionnaire:
1° soit du récépissé de dépôt de la Caisse des Dépôts et Consignations ou d'un organisme public remplissant une fonction similaire;
2° soit d'un avis de débit remis par l'établissement de crédit ou l'entreprise d'assurances;
3° soit de la reconnaissance de dépôt délivrée par le caissier de l'État ou par un organisme public remplissant une fonction similaire;
4° soit de l'original de l'acte de caution solidaire visé par la Caisse des Dépôts et Consignations ou par un organisme public remplissant une fonction similaire;
5° soit de l'original de l'acte d'engagement établi par l'établissement de crédit ou l'entreprise d'assurances accordant une garantie.
Ces documents, signés par le déposant, indiquent au profit de qui le cautionnement est constitué, son affectation par l'indication sommaire des travaux couverts, ainsi que le nom, prénom et l'adresse complète du/des gestionnaires de câbles et canalisations et éventuellement, du tiers qui a effectué le dépôt pour compte du/des gestionnaire(s) de câbles ou de canalisations, avec la mention « bailleur de fonds » ou « mandataire » suivant le cas.
```

### walloon-site-coordination-rules-decree-2015-07-16-fr p-2b813fd5b9b3d9befe825903 (cited by lk-fb36561a-db60-4f6e-a37c-6223d45f0275)

```text
§2. En cas de cautionnement global c'est-à-dire établi pour l'ensemble des chantiers exécutés annuellement par un ou plusieurs gestionnaire de câbles ou canalisations, ces derniers adressera/ont au gestionnaire, annuellement, la justification de la constitution du cautionnement.
Lorsque le cautionnement fait l'objet d'un prélèvement, il doit être reconstitué ou adapté à hauteur de la valeur initiale, dans un délai de trente jours à dater du prélèvement.
```

### walloon-site-coordination-rules-decree-2015-07-16-fr p-ec7fee2b29c314e6d8eb0a88 (cited by lk-fb36561a-db60-4f6e-a37c-6223d45f0275)

```text
§3. Le montant du cautionnement pour l'ensemble des chantiers exécutés annuellement est fixé en fonction du nombre de communes desservies par le gestionnaire de câbles ou canalisations concerné:
– un montant de € 10.000/an de une à 5 communes;
– un montant de € 50.000/an de 6 à 25 communes;
– un montant de € 100.000/an de 26 à 262 communes.
```

### walloon-site-coordination-rules-decree-2015-07-16-gazette p-00cdacee434c2922e4c704be (context by lk-fb36561a-db60-4f6e-a37c-6223d45f0275)

```text
§ 1er. En cas de cautionnement constitué par chantier, celui-ci doit être constitué par le bénéficiaire de l’autorisation
d’exécution de chantier, au plus tard cinq jours avant le début des travaux et en cas d’urgence, il sera constitué dès que
possible. Le montant s’élève à S 8/m2 par surface de chantier.
La justification se donne selon le cas par la production au gestionnaire :
1o soit du récépissé de dépôt de la Caisse des Dépôts et Consignations ou d’un organisme public remplissant une
fonction similaire;
2o soit d’un avis de débit remis par l’établissement de crédit ou l’entreprise d’assurances;
3o soit de la reconnaissance de dépôt délivrée par le caissier de l’Etat ou par un organisme public remplissant une
fonction similaire;
4o soit de l’original de l’acte de caution solidaire visé par la Caisse des Dépôts et Consignations ou par un
organisme public remplissant une fonction similaire;
MONITEUR BELGE — 02.09.2015 — BELGISCH STAATSBLAD 55951
5o soit de l’original de l’acte d’engagement établi par l’établissement de crédit ou l’entreprise d’assurances
accordant une garantie.
Ces documents, signés par le déposant, indiquent au profit de qui le cautionnement est constitué, son affectation
par l’indication sommaire des travaux couverts, ainsi que le nom, prénom et l’adresse complète du/des gestionnaires
de câbles et canalisations et éventuellement, du tiers qui a effectué le dépôt pour compte du/des gestionnaire(s) de
câbles ou de canalisations, avec la mention ″bailleur de fonds″ ou ″mandataire″ suivant le cas.
```

### walloon-site-coordination-rules-decree-2015-07-16-gazette p-79af082e491e321ae334be26 (cited by lk-fb36561a-db60-4f6e-a37c-6223d45f0275)

```text
§ 2. En cas de cautionnement global c’est-à-dire établi pour l’ensemble des chantiers exécutés annuellement par un
ou plusieurs gestionnaire de câbles ou canalisations, ces derniers adressera/ont au gestionnaire, annuellement,
la justification de la constitution du cautionnement.
Lorsque le cautionnement fait l’objet d’un prélèvement, il doit être reconstitué ou adapté à hauteur de la valeur
initiale, dans un délai de trente jours à dater du prélèvement.
```

### walloon-site-coordination-rules-decree-2015-07-16-gazette p-b5e7ddc50b35dbafd2cd0254 (context by lk-fb36561a-db60-4f6e-a37c-6223d45f0275)

```text
§ 3. Le montant du cautionnement pour l’ensemble des chantiers exécutés annuellement est fixé en fonction du
nombre de communes desservies par le gestionnaire de câbles ou canalisations concerné :
- un montant de S 10.000/an de une à 5 communes;
- un montant de S 50.000/an de 6 à 25 communes;
- un montant de S 100.000/an de 26 à 262 communes.
```

### walloon-site-coordination-rules-decree-2015-07-16-gazette p-2f6139dd790f359fa7d47cfd (context by lk-fb36561a-db60-4f6e-a37c-6223d45f0275)

```text
§ 1 - Im Falle einer für eine einzelne Baustelle gebildeten Sicherheitsleistung, muss diese spätestens fünf Tage vor
Beginn der Arbeiten und im Dringlichkeitsfall so schnell wie möglich vom Inhaber der Genehmigung zur
Durchführung von Baustellen gebildet werden. Der Betrag beläuft sich auf S 8/m2 Baustellenfläche.
Dem Verwalter werden je nach Fall folgende Unterlagen zum Nachweis vorgelegt:
1o entweder die Bescheinigung der Einzahlung bei der Hinterlegungs- und Konsignationskasse oder einer
öffentlichen Einrichtung, die eine ähnliche Funktion erfüllt;
2o oder den vom Kreditinstitut oder Versicherungsunternehmen ausgestellten Kontoauszug;
3o oder die vom Staatskassierer oder von einer öffentlichen Einrichtung, die eine ähnliche Funktion erfüllt,
ausgestellte Hinterlegungsbescheinigung;
4o oder das von der Hinterlegungs- und Konsignationskasse oder einer öffentlichen Einrichtung, die eine ähnliche
Funktion erfüllt, betroffene Original der Urkunde der Solidarbürgschaft;
5o oder das Original der von dem eine Garantie gewährenden Kreditinstitut oder Versicherungsunternehmen
ausgestellten Verpflichtungserklärung.
Diese von dem Hinterleger unterzeichneten Unterlagen vermerken, zu wessen Gunsten die Sicherheitsleistung
angelegt wird, deren Zweckbestimmung unter kurz gefasster Angabe der gedeckten Arbeiten, sowie Name, Vorname
und vollständige Anschrift des Verwalters bzw. der Verwalter von Kabeln und Leitungen und gegebenenfalls der
Drittperson, die die Hinterlegung für Rechnung des Verwalters bzw. der Verwalter von Kabeln und Leitungen
durchgeführt hat, mit dem Vermerk je nach Fall ″Geldgeber″ oder ″Mandatträger″.
```

### walloon-site-coordination-rules-decree-2015-07-16-gazette p-8b1f74bf98c2b0089274eb18 (cited by lk-fb36561a-db60-4f6e-a37c-6223d45f0275)

```text
§ 2 - Im Falle einer globalen, das heißt für die gesamten jährlich von einem oder mehreren Verwaltern von Kabeln
oder Leitungen durchgeführten Baustellen errichteten Sicherheitsleistung, übermittelt Letzterer bzw. übermitteln
Letztere dem Verwalter jährlich den Nachweis der Bildung der Sicherheitsleistung.
Wenn die Sicherheitsleistung abgebucht wird, muss sie innerhalb einer Frist von 30 Tagen ab der Abbuchung neu
gebildet oder an den ursprünglichen Wert angepasst werden.
```

### walloon-site-coordination-rules-decree-2015-07-16-gazette p-efcec649cbc9f88be2a4b7d7 (context by lk-fb36561a-db60-4f6e-a37c-6223d45f0275)

```text
§ 3 - Der Betrag der Sicherheitsleistung für die gesamten jährlich durchgeführten Baustellen wird im Verhältnis zur
Anzahl der von dem betroffenen Verwalter von Kabeln oder Leitungen versorgten Gemeinden festgelegt:
- ein Betrag von S 10.000/Jahr für eine bis 5 Gemeinden;
- ein Betrag von S 50.000/Jahr für 6 bis 25 Gemeinden;
- ein Betrag von S 100.000/Jahr für 26 bis 262 Gemeinden.
```

### walloon-site-coordination-rules-decree-2015-07-16-gazette p-77820d8495111190ac66684c (context by lk-fb36561a-db60-4f6e-a37c-6223d45f0275)

```text
§ 1. In geval van borgtocht gesteld per werf moet de borgtocht worden gesteld door de begunstigde van de
machtiging tot uitvoering van een werf, uiterlijk vijf dagen vóór het begin van de werken en in geval van nood zal hij
zo vlug mogelijk worden gesteld. Het bedrag bedraagt S 8/m2 per oppervlakte van de werf.
Het bewijs wordt geleverd door overlegging aan de beheerder van, naargelang het geval :
1o hetzij een ontvangstbewijs van de Deposito- en Consignatiekas of van een openbare instelling die een
gelijkaardige functie vervult;
2o hetzij een debetbericht van de kredietinstelling of van de verzekeringsonderneming;
3o hetzij het deposito-attest van de Rijkskassier of van een openbare instelling die een gelijkaardige functie vervult;
4o hetzij de originele akte van solidaire borg, geviseerd door de Deposito- en Consignatiekas of een openbare
instelling die een gelijkaardige functie vervult;
5o hetzij het origineel van de verbintenisakte opgemaakt door de kredietinstelling of de verzekeringsonderneming
die een waarborg heeft toegestaan.
Deze documenten, ondertekend door de deponent, vermelden waarvoor de borgtocht werd gesteld en de
bestemming, bestaande uit de beknopte gegevens betreffende de gedekte werken, alsmede de naam, de voornaam en
het volledige adres van de beheerder(s) van de kabels en leidingen en eventueel deze van de derde die voor rekening
van de beheerder(s) van de kabels of leidingen het deposito heeft verricht, met de vermelding ″geldschieter″
of ″gemachtigde″, naargelang het geval.
```

### walloon-site-coordination-rules-decree-2015-07-16-gazette p-b91bdcdd744c87fab167c66b (cited by lk-fb36561a-db60-4f6e-a37c-6223d45f0275)

```text
§ 2. Bij een globale borgtocht, d.w.z. opgesteld voor het geheel van de werven die jaarlijks door één of meerdere
beheerders van de kabels of leidingen wordt uitgevoerd, zullen laatstgenoemden, jaarlijks, het bewijs van de stelling
van de borgtocht aan de beheerder richten.
Wanneer de borgtocht het voorwerp uitmaakt van een afhouding, moet hij binnen een termijn van dertig dagen
te rekenen van de afhouding, opnieuw op de oorspronkelijke waarde worden gebracht of aangepast.
```

### walloon-site-coordination-rules-decree-2015-07-16-gazette p-1cf2ce81a45f4a49fec5c687 (context by lk-fb36561a-db60-4f6e-a37c-6223d45f0275)

```text
§ 3. Het bedrag van de borgtocht voor het geheel van de werven die jaarlijks worden uitgevoerd, wordt vastgelegd
in functie van het aantal gemeenten bediend door de betrokken beheerder van kabels of leidingen :
- een bedrag van S 10.000/jaar van één tot 5 gemeenten;
- een bedrag van S 50.000/jaar van 6 tot 25 gemeenten;
- een bedrag van S 100.000/jaar van 26 tot 262 gemeenten.
```

### walloon-site-coordination-rules-decree-2015-07-16-fr p-0e6386bf43d20f66067e2ac8 (cited by lk-fb36561a-db60-4f6e-a37c-6223d45f0275)

```text
§4. Si le cautionnement global est inférieur à € 4/m² pour le chantier considéré, le gestionnaire pourra solliciter la constitution d'un cautionnement particulier de € 4/m².
```

### walloon-site-coordination-rules-decree-2015-07-16-fr p-eb978c2e47064ac253163d52 (context by lk-fb36561a-db60-4f6e-a37c-6223d45f0275)

```text
Art. 15. Libération du cautionnement.
```

### walloon-site-coordination-rules-decree-2015-07-16-fr p-f37b8afe4cb32f7085145de3 (context by lk-fb36561a-db60-4f6e-a37c-6223d45f0275)

```text
§1 er. En cas de cautionnement chantier par chantier, à la fin du chantier, le bénéficiaire de l'autorisation d'exécution de chantier introduit la demande de libération auprès du gestionnaire.
Il joint à cette demande l'attestation délivrée par le Comité technique, visée à l'article 35, §2 du décret.
Le gestionnaire délivre main levée au garant ou dépositaire des fonds à l'établissement de crédit ou à l'entreprise d'assurances dans les quinze jours qui suivent le jour de la réception de la demande.
Au-delà de ce délai, le bénéficiaire de l'autorisation d'exécution de chantier a droit au paiement des frais exposés pour le maintien de la garantie accordée par l'établissement de crédit ou par l'entreprise d'assurances.
```

### walloon-site-coordination-rules-decree-2015-07-16-fr p-2bc894f3cfd2e49679c40cce (cited by lk-fb36561a-db60-4f6e-a37c-6223d45f0275)

```text
§2. Le cautionnement global est reconduit tacitement d'année en année.
```

### walloon-site-coordination-rules-decree-2015-07-16-fr p-af73e24a693b5eb3329ab0d6 (context by lk-fb36561a-db60-4f6e-a37c-6223d45f0275)

```text
Art. 16. Plan de récolement.
La remise des attestions prévues aux articles 35 et 38 du décret entraîne la libération du cautionnement.
Vu pour être annexé à l'arrêté du Gouvernement wallon du 16 juillet 2015 approuvant le règlement technique de la Commission de coordination des chantiers du 20 mars 2015 fixant les modalités d'application prévues aux articles 8, 11, 14, 15, 16, 17, 23 et 29 du décret du 30 avril 2009 relatif à l'information, la coordination et l'organisation des chantiers sous, sur et au-dessus des voiries ou des cours d'eau.
Namur, le 16 juillet 2015.
Le Ministre-Président, P. MAGNETTE Le Ministre des Pouvoirs locaux, de la Ville, du Logement et de l'Énergie, P. FURLAN
Conseil d’Etat
Lien
M.B. du 02/09/2015, p. 55947
(Numac : 2015203921)
En vigueur du 12/09/2015 au ...
Du 12/09/2015 au ...
Thème(s)
Mon compte
Nom d'utilisateur
Mot de passe
Nom d'utilisateur et/ou mot de passe invalide
Mot de passe oublié ?
Inscrivez-vous dès maintenant !
```

