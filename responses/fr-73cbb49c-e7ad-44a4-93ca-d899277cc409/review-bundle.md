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
  "seconds": 12.4,
  "detail": "run by the remote factory executor at 29ef19a219b36e7d0295da97733a12b374e077b9"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.1,
  "detail": "run by the remote factory executor at 29ef19a219b36e7d0295da97733a12b374e077b9"
 }
]
```

## lk-7636de61-099b-4f52-96fb-3b1e24fe21b0

- inputSha256: `1c9ca9f264bb523a795d469525b9435e5754665e706a92f7f07ca62c44c4eee9`
- dependencyDigests: `{}`
- passages: flemish-vlarema-2012/p-9ffe088b0dabe9653ee292c5 (context), flemish-vlarema-2012/p-129b68193179cc210cde146f (cited), flemish-vlarema-2012/p-68ae0901ea2ed391ada0963e (cited), flemish-vlarema-2012/p-d0a8f25ba6e25c19bc56cb69 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7636de61-099b-4f52-96fb-3b1e24fe21b0","kind":"obligation","title":"VLAREMA art. 5.2.16.2 §§ 1-2 (version from 1 August 2024): the collector, dealer, broker or permitted installation that accepts mixed construction and demolition waste directly from the producer informs each producer individually and demonstrably which fractions must be sorted and never go in a mixed container unless art. 4.3.2 § 5 is met, keeps proof for at least five years, and may not spread wrong information or encourage putting sorted fractions or residual business waste in a mixed construction waste container","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarema-2012","passageId":"p-129b68193179cc210cde146f","versionId":"1512910","versionStart":"2024-08-01","quote":"§1. De inzamelaar, afvalstoffenhandelaar of -makelaar of de vergunde inrichting die rechtstreeks van de afvalstoffenproducent gemengd bouw- en sloopafval aanvaardt informeert de afvalstoffenproducent individueel en aantoonbaar over de fracties die gesorteerd en selectief moeten worden aangeboden conform artikel 4.3.2, §1 en dat die nooit in een recipiënt voor gemengd bouw- en sloopafval mogen worden aangeboden, tenzij aan de voorwaarden van artikel 4.3.2, §5 is voldaan."},{"id":"e2","sourceId":"flemish-vlarema-2012","passageId":"p-129b68193179cc210cde146f","versionId":"1512910","versionStart":"2024-08-01","quote":"Bewijsstukken over de effectieve informatieverstrekking per afvalstoffenproducent en de inhoud van de informatieverstrekking worden minstens 5 jaar bijgehouden."},{"id":"e3","sourceId":"flemish-vlarema-2012","passageId":"p-68ae0901ea2ed391ada0963e","versionId":"1512910","versionStart":"2024-08-01","quote":"§2. Het verspreiden van foutieve informatie aan de afvalstoffenproducenten over de sorteerplicht en het aanzetten tot het aanbieden van verplicht selectief aan te bieden fracties of afvalstoffen, inclusief bedrijfsrestafval, die niet onder de definitie vallen van bouw- en sloopafval in overeenstemming met artikel 1.2.1.§2.11°/1 in een recipiënt voor gemengd bouw- en sloopafval is verboden."}],"actor":{"text":"The collector, waste dealer or broker, or the permitted installation, accepting mixed construction and demolition waste directly from the producer.","evidenceIds":["e1"]},"action":{"text":"Informs each producer individually and demonstrably about the fractions that must be sorted and offered separately under art. 4.3.2 § 1 and may never go in a mixed construction and demolition waste container unless art. 4.3.2 § 5 is met.","evidenceIds":["e1"]},"conditions":[{"text":"Giving wrong information on the sorting duty, or encouraging producers to put separately collected fractions or residual business waste that is not construction and demolition waste in a mixed container, is prohibited.","evidenceIds":["e3"]}],"timing":[{"text":"Proof of the information given to each producer, and its content, is kept for at least five years.","evidenceIds":["e2"]}],"limitations":["Archived Codex Vlaanderen open-data consolidation of VLAREMA (flemish-vlarema-2012, SHA-256 b36642e6…ab20b5a); art. 5.2.16.2 is shown in its version 'vanaf 2024-08-01'. Later amendments were not verified.","Duty of the collector, not of the contractor; cited because the information a contractor receives is a source for its own site instructions.","For Flie: the office could keep the collector's sorting instructions as a document on the company or site record.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-873c04e0-309e-46eb-b0a1-36c541135238

- inputSha256: `9dd3991d492d2520b7b997445b8d4ebdd363036bb32d3e85606756f78c9d8884`
- dependencyDigests: `{}`
- passages: flemish-vlarema-2012/p-3be10d6cb087cf87e7b1fed6 (context), flemish-vlarema-2012/p-51e8e7a33a2704ef807559d7 (cited), flemish-vlarema-2012/p-260e8a93758cdd9994ba9218 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-873c04e0-309e-46eb-b0a1-36c541135238","kind":"exception","title":"VLAREMA art. 5.3.3.3 (version from 1 June 2012): rubble from selective construction and demolition work carried out by private individuals without the involvement of a company or contractor may be used as a raw material only in applications of less than 100 tonnes, and art. 2.2.3 then does not apply","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarema-2012","passageId":"p-51e8e7a33a2704ef807559d7","versionId":"1191455","versionStart":"2012-06-01","quote":"Puin, verkregen bij selectieve bouw- en sloopactiviteiten door particulieren zonder tussenkomst van een bedrijf of aannemer, kan alleen als grondstof in toepassingen van minder dan 100 ton worden gebruikt. Artikel 2.2.3. is in dat geval niet van toepassing."}],"actor":{"text":"Private individuals who carry out selective construction and demolition work themselves, without a company or contractor.","evidenceIds":["e1"]},"action":{"text":"May use the rubble as a raw material only in applications below 100 tonnes.","evidenceIds":["e1"]},"conditions":[{"text":"Only rubble obtained by private individuals without the involvement of a company or contractor; rubble from work involving a contractor is outside this provision.","evidenceIds":["e1"]}],"quantities":[{"text":"Applications of less than 100 tonnes.","evidenceIds":["e1"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREMA (SHA-256 b36642e6…); art. 5.3.3.3 is shown in a single version (Codex version 1191455, from 1 June 2012, no end date recorded). Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","Art. 2.2.3, which the provision disapplies, is shown as '...' (repealed or emptied) in the archived consolidation; the effect of the cross-reference today was not verified.","For a construction company the relevance is negative: rubble from its own work does not benefit from this private-use provision and follows the general rules for raw materials and recycled granulates.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-bf1690e5-ed27-46b3-95f9-a8c24bd0545b

- inputSha256: `3516b416ebcec4eecfec68c555052a6e6a6155112b59f17352b85ebed6b161a5`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-7c728a530bf1d49eef8e78a9 (context), flemish-vlarebo-2007/p-045fe57661a60ca50b4c3485 (cited), flemish-vlarebo-2007/p-e41b3aeca2665c86f0063618 (context), flemish-environment-technical-amending-decree-2026-10-16/p-1612002cee4a8046ecec32ac (context), flemish-environment-technical-amending-decree-2026-10-16/p-d4f8dde7c5de25cdcafcbd45 (cited), flemish-environment-technical-amending-decree-2026-10-16/p-6a67a54a2c473fb32af34b37 (context), flemish-environment-technical-amending-decree-2026-10-16/p-f7256827d9c91e8361726c4c (context), flemish-environment-technical-amending-decree-2026-10-16/p-1c39761fa44d1b10bf4d56bf (cited), flemish-environment-technical-amending-decree-2026-10-16/p-3de8c3d018b2c75f37b60e31 (context), special-act-institutional-reform-1980-08-08/p-cc6ee01ba2629ecd67edd4db (context), special-act-institutional-reform-1980-08-08/p-1fa46494327cc1183e91413e (cited), special-act-institutional-reform-1980-08-08/p-c2f8bcc6679ec37218cf662c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-bf1690e5-ed27-46b3-95f9-a8c24bd0545b","kind":"obligation","title":"VLAREBO: remediation organisation subsidy programme procedure, digital submission (version from 6 December 2026)","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-045fe57661a60ca50b4c3485","versionId":"1553779","versionStart":"2026-12-06","quote":"moet daartoe minstens vijfjaarlijks een voorstel van subsidiëringsprogramma op digitale wijze bezorgen aan de minister volgens de voorwaarden, vermeld in artikel 136 en 137."},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-045fe57661a60ca50b4c3485","versionId":"1553779","versionStart":"2026-12-06","quote":"moet de bodemsaneringsorganisatie voor de vaststelling en uitkering van de subsidie jaarlijks op digitale wijze een aanvraag tot subsidiëring indienen bij de minister, volgens de voorwaarden, vermeld in artikel 138 en 139."},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-045fe57661a60ca50b4c3485","versionId":"1553779","versionStart":"2026-12-06","quote":"De bodemsaneringsorganisatie kan in het jaar dat ze haar erkenning aanvraagt een aanvraag tot startsubsidiëring van haar werking in dat jaar indienen. In afwijking van artikel 134, eerste lid, kan het bedrag van die subsidie hoger zijn dan de bijdragen die de bodemsaneringsorganisatie ontvangt in het jaar dat ze erkend wordt. Het verschil tussen die subsidie en de bijdragen ontvangen in dat jaar, wordt in mindering gebracht van de subsidie in de daaropvolgende drie jaren."},{"id":"e4","sourceId":"flemish-environment-technical-amending-decree-2026-10-16","passageId":"p-d4f8dde7c5de25cdcafcbd45","quote":"Art. 23. In artikel 135 van hetzelfde besluit, gewijzigd bij de besluiten van de Vlaamse Regering van 16 maart 2018 en 6 december 2024, worden de volgende wijzigingen aangebracht:"},{"id":"e5","sourceId":"flemish-environment-technical-amending-decree-2026-10-16","passageId":"p-1c39761fa44d1b10bf4d56bf","quote":"Beeld van het Belgisch Staatsblad (pdf) van 26 november 2026"},{"id":"e6","sourceId":"special-act-institutional-reform-1980-08-08","passageId":"p-1fa46494327cc1183e91413e","quote":"De besluiten worden verbindend vanaf de tiende dag na die van hun bekendmaking, tenzij zij een andere termijn bepalen."},{"id":"e7","sourceId":"flemish-environment-technical-amending-decree-2026-10-16","passageId":"p-d4f8dde7c5de25cdcafcbd45","quote":"1� in het eerste lid wordt de zinsnede \"bij aangetekende brief tegen ontvangstbewijs minstens vijfjaarlijks een voorstel van subsidi�ringsprogramma bezorgen aan de Vlaamse Regering, per adres van de minister,\" vervangen door de woorden \"minstens vijfjaarlijks een voorstel van subsidi�ringsprogramma op digitale wijze bezorgen aan de minister\"."},{"id":"e8","sourceId":"flemish-environment-technical-amending-decree-2026-10-16","passageId":"p-d4f8dde7c5de25cdcafcbd45","quote":"2� in het tweede lid wordt de zinsnede \"bij aangetekende brief tegen ontvangstbewijs een aanvraag tot subsidi�ring indienen bij de Vlaamse Regering, per adres van de minister,\" vervangen door de zinsnede \"op digitale wijze een aanvraag tot subsidi�ring indienen bij de minister,\"."}],"actor":{"text":"Recognised remediation organisation seeking article 98 subsidy","evidenceIds":["e1","e2","e3"]},"action":{"text":"Submit the subsidy programme proposal digitally to the minister; after approval by the Flemish Government, file the annual subsidy application digitally with the minister.","evidenceIds":["e1","e2","e3","e4","e7","e8"]},"timing":[{"text":"Programme at least every five years; subsidy application annually after approval.","evidenceIds":["e1","e2","e3"]},{"text":"This version applies from 6 December 2026. The amending decree of 16 October 2026 was published in the Belgian Official Gazette of 26 November 2026 and sets no other date for this article, so it binds from the tenth day after the day of publication (special act of 8 August 1980, art. 84, 2°).","evidenceIds":["e5","e6"]}],"limitations":["Successor of lk-f5dd9441-ad12-4822-bb2e-a4a05cc4610c for publisher version 1553779 (from 2026-12-06), the version that replaces the one the earlier proposition quotes. Change: the registered letter against receipt addressed to the Flemish Government is replaced by digital submission to the minister; the start-subsidy paragraph is unchanged. Re-check of 9 December 2026: docs/legal-knowledge/research-results/version-recheck-2026-12-09.md. Amending act: Flemish government decree of 16 October 2026 on technical adjustments in the Omgeving policy area (Gazette 26 November 2026, numac 2026008436), read on 9 December 2026: Art. 23 of the decree of 16 October 2026 replaces the registered letter to the Flemish Government with digital submission to the minister in both paragraphs. The decree sets no separate commencement for this article: its only commencement provisions are arts. 68 and 69, and art. 68 refers to the entry into force of art. 22 without giving a date. 6 December 2026 is the tenth day after the publication of 26 November 2026, the default of art. 84, 2° of the special act of 8 August 1980 (quoted from the saved Justel consolidation), and matches Codex.","Version dates are publisher metadata, not verified legal applicability. Verify the authentic amending act and its commencement before relying on this; empty arrays do not establish absence of conditions or exceptions.","No executable rule, eligibility determination or government submission.","Research proposition rejected by Fable: the rule binds no construction or field-service company. Not legal advice."]}
```

## lk-ca1577ba-0308-4d5c-8674-02d506ae263e

- inputSha256: `dc04ab70b803d7d74d58b36217791b23312d8b8c04ee6b117e8f46cc17b96059`
- dependencyDigests: `{}`
- passages: flemish-vlarema-2012/p-ad351edd343f4f8e3fb97a01 (context), flemish-vlarema-2012/p-a48d98cd438f1abcfb22ec30 (cited), flemish-vlarema-2012/p-a33d2616303882d7ba2c85a6 (context), flemish-vlarema-2012/p-f1db50ba7883f675d626fc35 (context), flemish-vlarema-2012/p-36282197b9cda7561fcdf662 (cited), flemish-vlarema-2012/p-45f7203ee3d5593e383bc1b0 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-ca1577ba-0308-4d5c-8674-02d506ae263e","kind":"obligation","title":"VLAREMA arts. 5.3.8.1 (version from 23 February 2017) and 5.3.8.2 (version from 22 September 2014): a cable or pipe manager that permanently takes a cable or pipe under, on or above the public domain out of service manages it in decreasing priority by reuse of the cable or pipe, reuse of its materials, removal of what is visible in an opened trench, leaving it in place after taking all measures against damage and pollution, or removal; measures follow best available techniques with attention to hazardous properties; the manager informs the public-domain manager of the measures and the term, which for removal may not exceed 36 months after decommissioning unless that manager asks for an extension","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarema-2012","passageId":"p-a48d98cd438f1abcfb22ec30","versionId":"1310328","versionStart":"2017-02-23","quote":"Deze onderafdeling is van toepassing op alle infrastructuur die bestemd is voor de transit, het transport, de transmissie of de distributie van vaste, vloeibare of gasvormige stoffen, energie of informatie, hierna genoemd kabels en leidingen, die zich bevinden onder, op of boven het openbaar domein."},{"id":"e2","sourceId":"flemish-vlarema-2012","passageId":"p-a48d98cd438f1abcfb22ec30","versionId":"1310328","versionStart":"2017-02-23","quote":"Ze geldt evenwel niet als de kabels of leidingen deel uitmaken van een ingedeelde inrichting of activiteit zoals vermeld in artikel 5.1.1, 8°, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid. Ze geldt eveneens niet voor vervoersinstallaties die vallen onder de wet van 12 april 1965 betreffende het vervoer van gasachtige producten en andere, door middel van leidingen."},{"id":"e3","sourceId":"flemish-vlarema-2012","passageId":"p-36282197b9cda7561fcdf662","versionId":"1249635","versionStart":"2014-09-22","quote":"Met behoud van de toepassing van andere wettelijke bepalingen neemt de kabel- en leidingbeheerder die een kabel of leiding definitief buiten dienst stelt volgens afnemende prioriteit, de volgende initiatieven voor het beheer van die kabel of leiding:\n1° ze hergebruikt de kabel of leiding of delen ervan voor het oorspronkelijke doel of voor een ander doel, eventueel op een andere locatie;\n2° ze hergebruikt de onderscheiden stoffen of materialen waaruit die kabel of leiding bestaat;\n3° ze neemt de kabel of leiding weg die zichtbaar is in de opgebroken sleuf en beheert ze vervolgens volgens de regels die gelden voor het beheer van afvalstoffen;\n4° ze laat de kabel of leiding ter plaatse nadat ze alle nodige maatregelen heeft genomen om schade en verontreiniging ten gevolge van de kabel of leiding of de aanwezigheid ervan te voorkomen;\n5° ze neemt de kabels en leidingen weg wanneer geen van de vorige initiatieven aangewezen is."},{"id":"e4","sourceId":"flemish-vlarema-2012","passageId":"p-36282197b9cda7561fcdf662","versionId":"1249635","versionStart":"2014-09-22","quote":"Het bepalen van de te nemen maatregelen en de uitvoering ervan gebeurt met toepassing van de best beschikbare technieken. Daarbij houdt men in het bijzonder rekening met de gevaarseigenschappen van de kabels en leidingen of van de stoffen of materialen waaruit ze bestaan, zowel in eigen beheer als in de onmiddellijke nabijheid."},{"id":"e5","sourceId":"flemish-vlarema-2012","passageId":"p-36282197b9cda7561fcdf662","versionId":"1249635","versionStart":"2014-09-22","quote":"De kabel- en leidingbeheerder informeert de beheerder van het openbaar domein over de initiatieven en maatregelen die overeenkomstig het eerste lid worden genomen en over de termijn waarbinnen die worden uitgevoerd. De termijn mag, als de kabels en leidingen overeenkomstig het eerste lid, 3° en 5° weggenomen worden, niet meer dan 36 maanden bedragen na het definitief buiten dienst stellen van de kabel of leiding, tenzij de openbaar domeinbeheerder verzoekt de termijn te verlengen."}],"actor":{"text":"The cable or pipe manager (kabel- en leidingbeheerder) that permanently takes a cable or pipe out of service.","evidenceIds":["e3"]},"action":{"text":"Choose and carry out the management of the decommissioned cable or pipe in the order of priority, with best available techniques, and inform the public-domain manager of the measures and the term.","evidenceIds":["e3","e4","e5"]},"conditions":[{"text":"Scope: infrastructure for the transit, transport, transmission or distribution of substances, energy or information under, on or above the public domain.","evidenceIds":["e1"]},{"text":"Removal of the cable or pipe visible in an opened trench (3°) is followed by management under the waste rules.","evidenceIds":["e3"]}],"exceptions":[{"text":"Not for cables or pipes that are part of a classified installation or activity, nor for transport installations under the law of 12 April 1965 on transport of gaseous products by pipeline.","evidenceIds":["e2"]}],"timing":[{"text":"Where the cables or pipes are removed under 3° or 5°, the term may not exceed 36 months after permanent decommissioning, unless the public-domain manager asks to extend it.","evidenceIds":["e5"]}],"quantities":[{"text":"36 months.","evidenceIds":["e5"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREMA (SHA-256 b36642e6…); art. 5.3.8.2 is shown in a single version (Codex version 1249635, from 22 September 2014, no end date recorded). Whether that version is still in force on 9 December 2026, and any later amendment, was not verified. Art. 5.3.8.1 is shown in its version from 23 February 2017 (Codex version 1310328).","The duty lies with the cable or pipe manager, not with the contractor that opens the trench; a contractor working for a manager may carry out the removal, and the waste it produces then follows the general waste rules. The interplay with the KLIP decree and GIPOD coordination was not examined here.","Flie may record on a utility work order which option the manager chose and the communicated term as the company's own information; it must not decide the priority order itself.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-e9081024-305b-422d-8f49-63dfcd29dfc4

- inputSha256: `307e06a96723be5446dd6b5c754d2c528c246e47542149804ee1a2cc2003b9ba`
- dependencyDigests: `{}`
- passages: flemish-dabm-decree-1995/p-593fc883191df73eb8fa9e73 (context), flemish-dabm-decree-1995/p-69a8b96153aa5dc7845964b1 (cited), flemish-dabm-decree-1995/p-5c99aa98c897ba16c4f53659 (context), flemish-dabm-decree-1995/p-bae0fcdf3ef16f734e8ffc04 (context), flemish-dabm-decree-1995/p-81dafd99be0255975f368b79 (cited), flemish-dabm-decree-1995/p-e68143a872cbf8ec79cb7720 (context), flemish-dabm-decree-1995/p-ac6710df1f9fa32ae0dc6373 (context), flemish-dabm-decree-1995/p-eed67b181b85fb55d2ad2501 (cited), flemish-dabm-decree-1995/p-67be1341ee3d5706939f1636 (context), flemish-dabm-decree-1995/p-3a49a2d9e5741f0b96f72a60 (context), flemish-dabm-decree-1995/p-962389b581952e79fff3a6cf (cited), flemish-dabm-decree-1995/p-38040630e4c3320c10889f11 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e9081024-305b-422d-8f49-63dfcd29dfc4","kind":"reference","title":"DABM arts. 2.2.1, 2.2.4 and 5.4.3 § 2 (environmental quality standards): the Flemish Government sets environmental quality standards for parts of the environment as limit values, which may not be exceeded except in force majeure, and guide values, to be reached as far as possible; they bind companies indirectly, because the Government must take them into account when setting general and sectoral environmental conditions, and the regulations setting them determine the measures to keep to them","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-dabm-decree-1995","passageId":"p-69a8b96153aa5dc7845964b1","quote":"ART. 2.2.1. (vanaf )"},{"id":"e2","sourceId":"flemish-dabm-decree-1995","passageId":"p-81dafd99be0255975f368b79","quote":"Grenswaarden mogen, behoudens in geval van overmacht, niet worden overschreden."},{"id":"e3","sourceId":"flemish-dabm-decree-1995","passageId":"p-81dafd99be0255975f368b79","quote":"Richtwaarden bepalen het milieukwaliteitsniveau dat zoveel mogelijk moet worden bereikt of gehandhaafd."},{"id":"e4","sourceId":"flemish-dabm-decree-1995","passageId":"p-eed67b181b85fb55d2ad2501","versionStart":"2017-02-23","quote":"1° de geldende milieukwaliteitsnormen, met inbegrip van de bijzondere milieukwaliteitsnormen;"},{"id":"e5","sourceId":"flemish-dabm-decree-1995","passageId":"p-81dafd99be0255975f368b79","quote":"De in artikel 2.2.1 bedoelde milieukwaliteitsnormen kunnen worden vastgesteld in de vorm van grenswaarden en richtwaarden."},{"id":"e6","sourceId":"flemish-dabm-decree-1995","passageId":"p-eed67b181b85fb55d2ad2501","versionStart":"2017-02-23","quote":"§ 2. Bij de vaststelling van de algemene en sectorale milieuvoorwaarden houdt de Vlaamse Regering rekening met:"},{"id":"e7","sourceId":"flemish-dabm-decree-1995","passageId":"p-962389b581952e79fff3a6cf","versionStart":"2026-12-11","quote":"7° luchtkwaliteitsnormen: de grenswaarden, de streefwaarden, de verplichting om de gemiddelde blootstelling te verminderen, de concentratiedoelstellingen voor gemiddelde blootstelling, de kritieke niveaus, de alarmdrempels, de informatiedrempels en de langetermijndoelstellingen;"}],"actor":{"text":"The Flemish Government, and indirectly operators of classified installations through the environmental conditions and permits that take the standards into account.","evidenceIds":["e1","e6"]},"action":{"text":"Sets environmental quality standards as limit values (not to be exceeded except in force majeure) and guide values (to be reached or maintained as far as possible), and takes the applicable standards into account when setting general and sectoral environmental conditions.","evidenceIds":["e2","e3","e4","e5","e6"]},"conditions":[{"text":"For air, title IX (from 11 December 2026) defines air-quality standards as limit values, target values, the average-exposure reduction obligation and concentration objectives, critical levels, alert and information thresholds and long-term objectives.","evidenceIds":["e7"]}],"timing":[{"text":"Arts. 2.2.1 and 2.2.4 have no start date in the Codex heading; title IX applies from 11 December 2026.","evidenceIds":["e1","e7"]}],"limitations":["Source: decree of 5 April 1995 containing general provisions on environmental policy (DABM, Numac 1995035716, Belgian Official Gazette 3 June 1995), Codex Vlaanderen consolidated text as archived on 9 December 2026 (SHA-256 a2208b62…0428eb), plain text without version IDs; the article headings carry Codex validity dates ('vanaf …'), and later versions are listed under 'TOEKOMSTIGE ARTIKELVERSIES'. The authentic Gazette texts of the amending decrees were not checked.","The quoted text does not impose a quality standard directly on a company; it binds the Government and permit authorities. A company is bound by emission limits and conditions in VLAREM II and its permit. The air-quality values themselves are in VLAREM II part 2 as amended on 1 October 2026 (see lk-ac5fdc0b-8ca4-4187-83f3-e5e1487a326e and lk-4c0f421c-4df3-4003-9b3a-5d9e3db40141), not in the DABM.","Ambient-air quality standards are not workplace exposure limits; Flie must not present them as such.","Arts. 2.2.6 and 2.2.7 (measurement, investigation of exceedances and remediation programmes that may require emission reductions from identified sources) were read but not restated; they give duties to the Government, not directly to companies.","Research proposition rejected by Fable, not legal advice and not an executable rule; it does not establish that a company, site, installation or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."]}
```

## lk-ed9ceb21-0f25-4bb1-880d-7f37a187ca64

- inputSha256: `c502f6a2c79129ed0f4545f3e7e9b062213d6a68b5da2f7d21dbe3d185e24df9`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-e41b3aeca2665c86f0063618 (context), flemish-vlarebo-2007/p-529dfc6fc5716972f44ea88e (cited), flemish-vlarebo-2007/p-75af1c5c13def7fb2fd219d2 (context), flemish-environment-technical-amending-decree-2026-10-16/p-6a67a54a2c473fb32af34b37 (context), flemish-environment-technical-amending-decree-2026-10-16/p-77372ba574e2e1a8ece0ed56 (cited), flemish-environment-technical-amending-decree-2026-10-16/p-eb13d06d54ecad11874b3ad8 (context), flemish-environment-technical-amending-decree-2026-10-16/p-f7256827d9c91e8361726c4c (context), flemish-environment-technical-amending-decree-2026-10-16/p-1c39761fa44d1b10bf4d56bf (cited), flemish-environment-technical-amending-decree-2026-10-16/p-3de8c3d018b2c75f37b60e31 (context), special-act-institutional-reform-1980-08-08/p-cc6ee01ba2629ecd67edd4db (context), special-act-institutional-reform-1980-08-08/p-1fa46494327cc1183e91413e (cited), special-act-institutional-reform-1980-08-08/p-c2f8bcc6679ec37218cf662c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-ed9ceb21-0f25-4bb1-880d-7f37a187ca64","kind":"deadline","title":"VLAREBO: subsidy payment timing and deferral until reserves fall below the maximum (version from 6 December 2026)","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-529dfc6fc5716972f44ea88e","versionId":"1553781","versionStart":"2026-12-06","quote":"De subsidie wordt uiterlijk op 31 december van het jaar waarop ze betrekking heeft, overgeschreven op de rekening van de bodemsaneringsorganisatie."},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-529dfc6fc5716972f44ea88e","versionId":"1553781","versionStart":"2026-12-06","quote":"In afwijking van het eerste lid kan de Vlaamse Regering beslissen de subsidie slechts uit te betalen uiterlijk op 31 december van het jaar waarin de bodemsaneringsorganisatie aantoont dat haar gecumuleerde reserves lager zijn dan het maximumbedrag dat voor het betrokken subsidiejaar werd vastgesteld in de beslissing, vermeld in artikel 137, derde lid."},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-529dfc6fc5716972f44ea88e","versionId":"1553781","versionStart":"2026-12-06","quote":"De bodemsaneringsorganisatie levert het bewijs, vermeld in het tweede lid, aan de hand van de documenten, vermeld in artikel 129, 6°, of van gelijkwaardige documenten die door een bedrijfsrevisor zijn geattesteerd."},{"id":"e4","sourceId":"flemish-environment-technical-amending-decree-2026-10-16","passageId":"p-77372ba574e2e1a8ece0ed56","quote":"Art. 25. Aan artikel 140 van hetzelfde besluit wordt een tweede en een derde lid toegevoegd, die luiden als volgt:"},{"id":"e5","sourceId":"flemish-environment-technical-amending-decree-2026-10-16","passageId":"p-1c39761fa44d1b10bf4d56bf","quote":"Beeld van het Belgisch Staatsblad (pdf) van 26 november 2026"},{"id":"e6","sourceId":"special-act-institutional-reform-1980-08-08","passageId":"p-1fa46494327cc1183e91413e","quote":"De besluiten worden verbindend vanaf de tiende dag na die van hun bekendmaking, tenzij zij een andere termijn bepalen."}],"actor":{"text":"Subsidy-paying authority","evidenceIds":["e1"]},"action":{"text":"Transfer the subsidy to the remediation organisation account.","evidenceIds":["e1","e4"]},"exceptions":[{"text":"The Flemish Government may decide to pay only by 31 December of the year in which the organisation shows that its cumulated reserves are below the maximum set for that subsidy year in the art. 137 decision; the organisation proves this with the art. 129, 6° documents or equivalent documents attested by a company auditor.","evidenceIds":["e2","e3"]}],"timing":[{"text":"By 31 December of the year to which the subsidy relates.","evidenceIds":["e1"]},{"text":"This version applies from 6 December 2026. The amending decree of 16 October 2026 was published in the Belgian Official Gazette of 26 November 2026 and sets no other date for this article, so it binds from the tenth day after the day of publication (special act of 8 August 1980, art. 84, 2°).","evidenceIds":["e5","e6"]}],"limitations":["Successor of lk-4879bc58-d4e9-4435-8dd7-cfd2b61a326c for publisher version 1553781 (from 2026-12-06), the version that replaces the one the earlier proposition quotes. Change: two paragraphs are added that let the Flemish Government defer payment until 31 December of the year in which the organisation shows its cumulated reserves are below the maximum set under art. 137, third paragraph. Re-check of 9 December 2026: docs/legal-knowledge/research-results/version-recheck-2026-12-09.md. Amending act: Flemish government decree of 16 October 2026 on technical adjustments in the Omgeving policy area (Gazette 26 November 2026, numac 2026008436), read on 9 December 2026: Art. 25 of the decree of 16 October 2026 adds the second and third paragraphs (deferred payment and its proof). The decree sets no separate commencement for this article: its only commencement provisions are arts. 68 and 69, and art. 68 refers to the entry into force of art. 22 without giving a date. 6 December 2026 is the tenth day after the publication of 26 November 2026, the default of art. 84, 2° of the special act of 8 August 1980 (quoted from the saved Justel consolidation), and matches Codex.","Version dates are publisher metadata, not verified legal applicability. Verify the authentic amending act and its commencement before relying on this; empty arrays do not establish absence of conditions or exceptions.","No executable rule, eligibility determination or government submission.","Research proposition rejected by Fable: the rule binds no construction or field-service company. Not legal advice."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-vlarema-2012 p-9ffe088b0dabe9653ee292c5 (context by lk-7636de61-099b-4f52-96fb-3b1e24fe21b0)

```text
De gemeente berekent het bedrag en de voorwaarden van de bijdrage in de kosten van het beheer van huishoudelijk afval te goeder trouw, en houdt rekening met de minima en maxima, opgenomen in bijlage 5.1.4.
De minima en maxima, vermeld in bijlage 5.1.4, worden jaarlijks op 1 januari aangepast op basis van de evolutie van de gezondheidsindex en wel als volgt: elk bedrag wordt vermenigvuldigd met een factor met in de teller de gezondheidsindex die van toepassing was op 1 september van het jaar dat voorafgaat aan het jaar waarin het bedrag wordt gewijzigd, en met in de noemer de gezondheidsindex die van toepassing was op 1 september van het jaar dat voorafgaat aan de vaststelling van het vigerende bedrag. De derde decimaal van het getal dat wordt berekend met de voormelde bewerking, wordt altijd naar boven afgerond. Vervolgens wordt het getal afgerond op twee decimalen na de komma.
```

### flemish-vlarema-2012 p-129b68193179cc210cde146f (cited by lk-7636de61-099b-4f52-96fb-3b1e24fe21b0)

```text
§1. De inzamelaar, afvalstoffenhandelaar of -makelaar of de vergunde inrichting die rechtstreeks van de afvalstoffenproducent gemengd bouw- en sloopafval aanvaardt informeert de afvalstoffenproducent individueel en aantoonbaar over de fracties die gesorteerd en selectief moeten worden aangeboden conform artikel 4.3.2, §1 en dat die nooit in een recipiënt voor gemengd bouw- en sloopafval mogen worden aangeboden, tenzij aan de voorwaarden van artikel 4.3.2, §5 is voldaan.
Bewijsstukken over de effectieve informatieverstrekking per afvalstoffenproducent en de inhoud van de informatieverstrekking worden minstens 5 jaar bijgehouden.
```

### flemish-vlarema-2012 p-68ae0901ea2ed391ada0963e (cited by lk-7636de61-099b-4f52-96fb-3b1e24fe21b0)

```text
§2. Het verspreiden van foutieve informatie aan de afvalstoffenproducenten over de sorteerplicht en het aanzetten tot het aanbieden van verplicht selectief aan te bieden fracties of afvalstoffen, inclusief bedrijfsrestafval, die niet onder de definitie vallen van bouw- en sloopafval in overeenstemming met artikel 1.2.1.§2.11°/1 in een recipiënt voor gemengd bouw- en sloopafval is verboden.
```

### flemish-vlarema-2012 p-d0a8f25ba6e25c19bc56cb69 (context by lk-7636de61-099b-4f52-96fb-3b1e24fe21b0)

```text
Om als certificatie-instelling asbest erkend te worden en de erkenning te behouden, voldoet de organisatie aan de volgende voorwaarden:
1° de organisatie is opgericht in een lidstaat van de Europese Economische Ruimte zonder winstoogmerk;
2° de effectieve leden, de bestuurders, hun vaste vertegenwoordigers en de personen die de organisatie kunnen verbinden, oefenen geen actieve opdracht of mandaat uit voor een bedrijf met asbestactiviteiten, meer bepaald activiteiten inzake expertise en begeleiding, inzake asbestinventarisatie, -beheer, -verwijdering en -analyse;
3° de effectieve leden, de bestuurders, hun vaste vertegenwoordigers en de personen die de organisatie kunnen verbinden, beschikken over burgerlijke en politieke rechten en hebben de laatste vijf jaar voor de aanvraagdatum tot erkenning geen strafrechtelijke veroordeling opgelopen voor overtredingen van de milieu- of arbeidswetgeving met betrekking tot asbest in een lidstaat van de Europese Unie;
4° de organisatie is niet bij een vonnis of arrest dat in kracht van gewijsde is gegaan, veroordeeld voor een misdrijf dat door de aard ervan de beroepsmoraal van de rechtspersoon in kwestie in ernstige mate aantast;
5° de organisatie beschikt over een interne, onafhankelijke beroepscommissie;
6° de organisatie beschikt over een eerstelijns telefonische en digitale helpdesk voor de bij haar aangesloten certificaathouders. Aangesloten certificaathouders zijn de persoonsgecertificeerde asbestdeskundige inventarisatie, vermeld in artikel 5.4.10, derde lid, en de procesgecertificeerde asbestdeskundige inventarisatie, vermeld in artikel 5.4.12;
7° de organisatie beschikt over en werkt volgens een intern kwaliteitshandboek met bijbehorende stukken, dat alle procedures beschrijft van de werking en taken die onder de erkenning vallen en de manier om deze correct en kwaliteitsvol uit te voeren, inclusief klachtenprocedure met klachtenregister omtrent de werking van de organisatie in het kader van het kwaliteitsbeheersysteem;
8° de organisatie beschikt over een digitaal informatiebeheersysteem dat een eenvoudige informatie-uitwisseling mogelijk maakt met de OVAM voor de procedures beschreven in het kwaliteitshandboek. Dat omvat onder meer een actueel gegevensbeheer van de geldige, geschorste of opgeheven certificaten;
9° de organisatie kan een beroep doen op voldoende, gekwalificeerde auditeurs voor de controle op aangesloten persoons- en procesgecertificeerde asbestdeskundigen inventarisatie als vermeld in artikel 5.4.10, derde lid, en in artikel 5.4.12. Onder gekwalificeerde auditeur wordt verstaan iemand die:
a) zelf een geldig persoonscertificaat als asbestdeskundige inventarisatie heeft;
b) ervaring heeft als auditeur of daarvoor een opleiding heeft gevolgd ;
c) kennis heeft van de beoordelingsrichtlijnen voor de audits van de certificaathouders, zoals beschreven in het certificatiereglement voor certificatie-instellingen asbest;
d) relevante werkervaring heeft met de opmaak van asbestinventarissen;
e) ervaring heeft met het uitvoeren van veldwerk voor asbestinventarisaties, in het bijzonder voor het nemen van materiaalmonsters;
10° de organisatie kan een beroep doen op voldoende, gekwalificeerde lesgevers en de faciliteiten voor het geven van de verplichte opleiding aan kandidaat asbestdeskundigen inventarisatie. Onder gekwalificeerde lesgever wordt verstaan iemand die:
a) beschikt over ervaring met lesgeven;
b) relevante werkervaring heeft met de opmaak van asbestinventarissen;
c) ervaring heeft met het uitvoeren van veldwerk voor asbestinventarisaties, in het bijzonder voor het nemen van materiaalmonsters;
d) geslaagd is voor het eindexamen, vermeld in artikel 5.4.10, dat de eindcompetenties toetst;
```

### flemish-vlarema-2012 p-3be10d6cb087cf87e7b1fed6 (context by lk-873c04e0-309e-46eb-b0a1-36c541135238)

```text
In afwijking van artikel 5.3.1.2, tweede lid, worden gerecycleerde granulaten rechtstreeks en zonder tussenopslag afgevoerd naar de aanwendingslocatie, tenzij voldaan wordt aan de voorwaarden, vermeld in het eenheidsreglement.
```

### flemish-vlarema-2012 p-51e8e7a33a2704ef807559d7 (cited by lk-873c04e0-309e-46eb-b0a1-36c541135238)

```text
Puin, verkregen bij selectieve bouw- en sloopactiviteiten door particulieren zonder tussenkomst van een bedrijf of aannemer, kan alleen als grondstof in toepassingen van minder dan 100 ton worden gebruikt. Artikel 2.2.3. is in dat geval niet van toepassing.
```

### flemish-vlarema-2012 p-260e8a93758cdd9994ba9218 (context by lk-873c04e0-309e-46eb-b0a1-36c541135238)

```text
Rubbergranulaat dat afkomstig is van de recyclage van afvalbanden mag als instrooimateriaal worden gebruikt in kunstgrasvelden onder de voorwaarden, vermeld in deze onderafdeling.
```

### flemish-vlarebo-2007 p-7c728a530bf1d49eef8e78a9 (context by lk-bf1690e5-ed27-46b3-95f9-a8c24bd0545b)

```text
De exploitanten van de risico-inrichtingen die in de kolom 'Categorie' van de lijst in bijlage I, gevoegd bij dit besluit, met de letter A zijn aangeduid, en de exploitanten die in kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, §1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, met de letter A zijn aangeduid, evenals met de letter A* voor zover het gaat om een inrichting met ondergrondse opslag of met een combinatie van ondergrondse of bovengrondse opslag, en met de letter B* voor zover het gaat om een inrichting met uitsluitend bovengrondse opslag, moeten op eigen kosten een oriënterend bodemonderzoek uitvoeren volgens het volgende tijdschema :
1° een eerste maal :
a) de risico-inrichtingen waarvan de exploitatie voor 29 oktober 1995 is aangevat : voor 31 december 2013;
b) de risico-inrichtingen waarvan de exploitatie tussen 29 oktober 1995 en de inwerkingtreding van dit besluit is aangevat : voor 31 december 2017;
c) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar geen oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen twaalf jaar na de aanvang van de exploitatie;
d) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar een oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen twintig jaar na de aanvang van de exploitatie;
2° vervolgens periodiek om de twintig jaar.
```

### flemish-vlarebo-2007 p-045fe57661a60ca50b4c3485 (cited by lk-bf1690e5-ed27-46b3-95f9-a8c24bd0545b)

```text
Een erkende bodemsaneringsorganisatie die van de mogelijkheid, vermeld in artikel 98 van het Bodemdecreet, wil gebruikmaken, moet daartoe minstens vijfjaarlijks een voorstel van subsidiëringsprogramma op digitale wijze bezorgen aan de minister volgens de voorwaarden, vermeld in artikel 136 en 137.
Als de Vlaamse Regering het voorstel, vermeld in het eerste lid, goedkeurt, moet de bodemsaneringsorganisatie voor de vaststelling en uitkering van de subsidie jaarlijks op digitale wijze een aanvraag tot subsidiëring indienen bij de minister, volgens de voorwaarden, vermeld in artikel 138 en 139.
De bodemsaneringsorganisatie kan in het jaar dat ze haar erkenning aanvraagt een aanvraag tot startsubsidiëring van haar werking in dat jaar indienen. In afwijking van artikel 134, eerste lid, kan het bedrag van die subsidie hoger zijn dan de bijdragen die de bodemsaneringsorganisatie ontvangt in het jaar dat ze erkend wordt. Het verschil tussen die subsidie en de bijdragen ontvangen in dat jaar, wordt in mindering gebracht van de subsidie in de daaropvolgende drie jaren.
```

### flemish-vlarebo-2007 p-e41b3aeca2665c86f0063618 (context by lk-bf1690e5-ed27-46b3-95f9-a8c24bd0545b, lk-ed9ceb21-0f25-4bb1-880d-7f37a187ca64)

```text
De minister bezorgt binnen een termijn van dertig dagen na ontvangst van een voorstel van subsidiëringsprogramma een ontvangstbewijs aan de bodemsaneringsorganisatie, waarbij hij zich ook uitspreekt over de ontvankelijkheid en volledigheid van het voorstel. De minister kan steeds om de nodige wijzigingen of aanvullingen verzoeken.
Als de minister om wijzigingen of aanvullingen verzoekt, wordt het aangepaste voorstel van subsidiëringsprogramma opnieuw ingediend overeenkomstig artikel 135, eerste lid. De minister zendt binnen dertig dagen na ontvangst van het aangepaste voorstel een ontvangstbewijs aan de bodemsaneringsorganisatie, waarbij hij zich opnieuw uitspreekt over de ontvankelijkheid en volledigheid van het voorstel van subsidiëringsprogramma.
Op advies van de OVAM bezorgt de minister een voorstel van beslissing over het voorstel van subsidiëringsprogramma aan de Vlaamse Regering. De Vlaamse Regering spreekt zich uit over het voorstel van subsidiëringsprogramma binnen een termijn van negentig dagen na het versturen van het ontvangstbewijs waarbij het voorstel tot subsidiëringsprogramma ontvankelijk en volledig werd verklaard. Binnen tien dagen nadat de beslissing genomen is, wordt die aan de bodemsaneringsorganisatie betekend.
```

### flemish-environment-technical-amending-decree-2026-10-16 p-1612002cee4a8046ecec32ac (context by lk-bf1690e5-ed27-46b3-95f9-a8c24bd0545b)

```text
Art. 22. In artikel 62 van het VLAREBO-besluit van 14 december 2007, gewijzigd bij de besluiten van de Vlaamse Regering van 16 mei 2014 en 10 februari 2017, wordt de zinsnede "de lijst in bijlage 1 van VLAREM I in de kolom 'VLAREBO'" vervangen door de zinsnede "kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid,".
```

### flemish-environment-technical-amending-decree-2026-10-16 p-d4f8dde7c5de25cdcafcbd45 (cited by lk-bf1690e5-ed27-46b3-95f9-a8c24bd0545b)

```text
Art. 23. In artikel 135 van hetzelfde besluit, gewijzigd bij de besluiten van de Vlaamse Regering van 16 maart 2018 en 6 december 2024, worden de volgende wijzigingen aangebracht:
1� in het eerste lid wordt de zinsnede "bij aangetekende brief tegen ontvangstbewijs minstens vijfjaarlijks een voorstel van subsidi�ringsprogramma bezorgen aan de Vlaamse Regering, per adres van de minister," vervangen door de woorden "minstens vijfjaarlijks een voorstel van subsidi�ringsprogramma op digitale wijze bezorgen aan de minister".
2� in het tweede lid wordt de zinsnede "bij aangetekende brief tegen ontvangstbewijs een aanvraag tot subsidi�ring indienen bij de Vlaamse Regering, per adres van de minister," vervangen door de zinsnede "op digitale wijze een aanvraag tot subsidi�ring indienen bij de minister,".
```

### flemish-environment-technical-amending-decree-2026-10-16 p-6a67a54a2c473fb32af34b37 (context by lk-bf1690e5-ed27-46b3-95f9-a8c24bd0545b, lk-ed9ceb21-0f25-4bb1-880d-7f37a187ca64)

```text
Art. 24. In artikel 137 van hetzelfde besluit wordt het vierde lid opgeheven.
```

### flemish-environment-technical-amending-decree-2026-10-16 p-f7256827d9c91e8361726c4c (context by lk-bf1690e5-ed27-46b3-95f9-a8c24bd0545b, lk-ed9ceb21-0f25-4bb1-880d-7f37a187ca64)

```text
Art. 70. De Vlaamse minister, bevoegd voor de omgeving en de natuur, is belast met de uitvoering van dit besluit.
Brussel, 16 oktober 2026.
De minister-president van de Vlaamse Regering,
M. DIEPENDAELE
De Vlaamse minister van Omgeving en Landbouw,
J. BROUNS
```

### flemish-environment-technical-amending-decree-2026-10-16 p-1c39761fa44d1b10bf4d56bf (cited by lk-bf1690e5-ed27-46b3-95f9-a8c24bd0545b, lk-ed9ceb21-0f25-4bb1-880d-7f37a187ca64)

```text
Links :
https://www.ejustice.just.fgov.be/eli/besluit/2026/10/16/2026008436/staatsblad Link kopi�ren
Beeld van het Belgisch Staatsblad (pdf) van 26 november 2026
JUSTEL - Geconsolideerde wetgeving
```

### flemish-environment-technical-amending-decree-2026-10-16 p-3de8c3d018b2c75f37b60e31 (context by lk-bf1690e5-ed27-46b3-95f9-a8c24bd0545b, lk-ed9ceb21-0f25-4bb1-880d-7f37a187ca64)

```text
Externe link
Raad van State
Naar boven
Algemene informatie
Gebruiksvoorwaarden
Nuttige links
FOD Justitie
Openbaar Ministerie
Rechtbanken en Hoven
Hof van Cassatie
Copyright � 2024 Belgische Federale Overheidsdiensten
```

### special-act-institutional-reform-1980-08-08 p-cc6ee01ba2629ecd67edd4db (context by lk-bf1690e5-ed27-46b3-95f9-a8c24bd0545b, lk-ed9ceb21-0f25-4bb1-880d-7f37a187ca64)

```text
Art. 83. � 1. De (Regering), in de tot de bevoegdheid van de Gemeenschap of het Gewest behorende aangelegenheden : <W 1993-07-16/30, art. 127, Inwerkingtreding : 1993-07-30>
1� Beraadslaagt over ieder ontwerp van decreet of van koninklijk besluit of besluit, al naar het geval;
2� Stelt de bestemming van de begrotingskredieten voor;
3� Ontwerpt en co�rdineert het beleid van de Gemeenschap of het Gewest.
� 2. Het beraad in de (Regering) komt in de plaats van het bij wet of koninklijk besluit voorgeschreven overleg in de Ministerraad of in een nationaal Ministercomit�, telkens als het om een zaak gaat die tot de bevoegdheid van de (Regering) behoort. <W 1993-07-16/30, art. 127, Inwerkingtreding : 1993-07-30>
� 3. De bevoegdheden toegewezen aan een Minister bij wet, bij decreet of bij koninklijk besluit, worden uitgeoefend door de (Regering), telkens als het om een zaak gaat die tot de bevoegdheid van deze laatste behoort. <W 1993-07-16/30, art. 127, Inwerkingtreding : 1993-07-30>
Afdeling 4. _ Bekendmaking en inwerkingtreding van de besluiten.
```

### special-act-institutional-reform-1980-08-08 p-1fa46494327cc1183e91413e (cited by lk-bf1690e5-ed27-46b3-95f9-a8c24bd0545b, lk-ed9ceb21-0f25-4bb1-880d-7f37a187ca64)

```text
Art. 84.De bekendmaking en de inwerkingtreding van de besluiten van de (Regeringen) geschieden als volgt : <W 1993-07-16/30, art. 127, Inwerkingtreding : 1993-07-30>
1� De besluiten van de (Regeringen) worden in het Belgisch Staatsblad bekendgemaakt met een vertaling in het Frans of in het Nederlands, naargelang van het geval. De besluiten van de (Waalse Regering) worden bekendgemaakt met bovendien een vertaling in het Duits. [1 Bij het verrichten van het vertaalwerk in het Duits houdt men rekening met de regels inzake terminologie zoals het bevoegde orgaan van de Duitstalige Gemeenschap ze heeft vastgelegd.]1 <W 1993-07-16/30, art. 127, Inwerkingtreding : 1993-07-30>
Wanneer zij geen belang hebben voor de algemeenheid van de burgers, mogen de in het eerste lid bedoelde besluiten evenwel bij uittreksel bekendgemaakt worden of het voorwerp zijn van een gewone vermelding in het Belgisch Staatsblad; wanneer hun bekendmaking geen openbaar nut heeft, mag daarvan afgezien worden.
2� De besluiten worden verbindend vanaf de tiende dag na die van hun bekendmaking, tenzij zij een andere termijn bepalen.
De besluiten waarvan kennis is gegeven aan de belanghebbenden, worden verbindend zodra daarvan kennis is gegeven of vanaf de bekendmaking, als deze voorafgaat.
----------
(1)<W 2024-01-24/05, art. 4, 061; Inwerkingtreding : 01-02-2024>
```

### special-act-institutional-reform-1980-08-08 p-c2f8bcc6679ec37218cf662c (context by lk-bf1690e5-ed27-46b3-95f9-a8c24bd0545b, lk-ed9ceb21-0f25-4bb1-880d-7f37a187ca64)

```text
Art. 85. (opgeheven) <W 1993-07-16/30, art. 64, � 1, 006; Inwerkingtreding : 1993-07-30>
```

### flemish-vlarema-2012 p-ad351edd343f4f8e3fb97a01 (context by lk-ca1577ba-0308-4d5c-8674-02d506ae263e)

```text
b) de inzameling en opslag van de recipiënten, vermeld in artikel 5.2.3.3, gebeurt volgens de frequenties, vermeld in artikel 5.2.3.10. De inzamelplaats kan uitsluitend worden ingericht in een gesloten en overdekte, koele opslagruimte. De inzamelplaats is fysiek gescheiden van de inzamelplaats van risicohoudende medische afvalstoffen die niet in aanmerking komen voor decontaminatie en mag buiten risicohoudend medisch afval geen andere opslag omvatten;
c) de inzamelruimte voor te decontamineren risicohoudend medisch afval voldoet aan de voorwaarden voor de opslagplaatsen van risicohoudend medisch afval met als bijkomende voorwaarde dat de inzamelruimte is opgedeeld in een reine en onreine zone om fysiek contact te vermijden tussen gedecontamineerde afvalstoffen en afvalstoffen die nog niet gedecontamineerd zijn.
```

### flemish-vlarema-2012 p-a48d98cd438f1abcfb22ec30 (cited by lk-ca1577ba-0308-4d5c-8674-02d506ae263e)

```text
Deze onderafdeling is van toepassing op alle infrastructuur die bestemd is voor de transit, het transport, de transmissie of de distributie van vaste, vloeibare of gasvormige stoffen, energie of informatie, hierna genoemd kabels en leidingen, die zich bevinden onder, op of boven het openbaar domein. Ze geldt evenwel niet als de kabels of leidingen deel uitmaken van een ingedeelde inrichting of activiteit zoals vermeld in artikel 5.1.1, 8°, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid. Ze geldt eveneens niet voor vervoersinstallaties die vallen onder de wet van 12 april 1965 betreffende het vervoer van gasachtige producten en andere, door middel van leidingen.
```

### flemish-vlarema-2012 p-a33d2616303882d7ba2c85a6 (context by lk-ca1577ba-0308-4d5c-8674-02d506ae263e)

```text
Bijlage 5.2.3.C. Lijst van de risicohoudende medische afvalstoffen die niet in aanmerking komen voor decontaminatie :
1° lichaamsdelen en organen die geïnfecteerd zijn met een infectieziekte waarbij het overdrachtmechanisme onbekend is;
2° gevaarlijke stoffen;
3° chemicaliën die uit gevaarlijke stoffen bestaan of die chemicaliën bevatten als vermeld in de CLP-verordening;
4° cytotoxische en cytostatische geneesmiddelen die nog radioactief zijn.
Al het afval dat vrijkomt bij bewuste vermeerdering van medisch onderzoek, ongeacht herkomst of soort besmetting waarvan het gebruik ingeperkt is volgens inperkingsniveau 3 of 4, moet in de ruimte van ontstaan geïnactiveerd worden, zoals beschreven in de sectorale voorwaarden voor inrichtingen, ingedeeld in rubriek 51 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid.
```

### flemish-vlarema-2012 p-f1db50ba7883f675d626fc35 (context by lk-ca1577ba-0308-4d5c-8674-02d506ae263e)

```text
De voorwaarden voor gebruik, vermeld in afdeling 2 van bijlage 2.2, gelden voor het gebruik van grondstoffen als bouwstoffen.
```

### flemish-vlarema-2012 p-36282197b9cda7561fcdf662 (cited by lk-ca1577ba-0308-4d5c-8674-02d506ae263e)

```text
Met behoud van de toepassing van andere wettelijke bepalingen neemt de kabel- en leidingbeheerder die een kabel of leiding definitief buiten dienst stelt volgens afnemende prioriteit, de volgende initiatieven voor het beheer van die kabel of leiding:
1° ze hergebruikt de kabel of leiding of delen ervan voor het oorspronkelijke doel of voor een ander doel, eventueel op een andere locatie;
2° ze hergebruikt de onderscheiden stoffen of materialen waaruit die kabel of leiding bestaat;
3° ze neemt de kabel of leiding weg die zichtbaar is in de opgebroken sleuf en beheert ze vervolgens volgens de regels die gelden voor het beheer van afvalstoffen;
4° ze laat de kabel of leiding ter plaatse nadat ze alle nodige maatregelen heeft genomen om schade en verontreiniging ten gevolge van de kabel of leiding of de aanwezigheid ervan te voorkomen;
5° ze neemt de kabels en leidingen weg wanneer geen van de vorige initiatieven aangewezen is.
Het bepalen van de te nemen maatregelen en de uitvoering ervan gebeurt met toepassing van de best beschikbare technieken. Daarbij houdt men in het bijzonder rekening met de gevaarseigenschappen van de kabels en leidingen of van de stoffen of materialen waaruit ze bestaan, zowel in eigen beheer als in de onmiddellijke nabijheid.
De kabel- en leidingbeheerder informeert de beheerder van het openbaar domein over de initiatieven en maatregelen die overeenkomstig het eerste lid worden genomen en over de termijn waarbinnen die worden uitgevoerd. De termijn mag, als de kabels en leidingen overeenkomstig het eerste lid, 3° en 5° weggenomen worden, niet meer dan 36 maanden bedragen na het definitief buiten dienst stellen van de kabel of leiding, tenzij de openbaar domeinbeheerder verzoekt de termijn te verlengen.
```

### flemish-vlarema-2012 p-45f7203ee3d5593e383bc1b0 (context by lk-ca1577ba-0308-4d5c-8674-02d506ae263e)

```text
Kabels en leidingen die met toepassing van artikel 5.3.8.2, eerste lid, 4°, ter plaatse worden gelaten, worden geïnventariseerd overeenkomstig het KLIP-decreet van 14 maart 2008.
De kabel- en leidingbeheerder blijft verantwoordelijk voor het beheer van die kabels en leidingen.
```

### flemish-dabm-decree-1995 p-593fc883191df73eb8fa9e73 (context by lk-e9081024-305b-422d-8f49-63dfcd29dfc4)

```text
§ 3. De Vlaamse regering kan nadere regels vaststellen in verband met de raadpleging en betrokkenheid van de organen, instellingen en organisaties bedoeld in § 2.
```

### flemish-dabm-decree-1995 p-69a8b96153aa5dc7845964b1 (cited by lk-e9081024-305b-422d-8f49-63dfcd29dfc4)

```text
ART. 2.2.1. (vanaf )
De Vlaamse regering stelt ter bescherming van het milieu milieukwaliteitsnormen vast die bepalen aan welke kwaliteitseisen de onderdelen van het milieu moeten voldoen binnen de termijnen die zij bepaalt.
Milieukwaliteitsnormen bepalen de maximaal toelaatbare hoeveelheden verontreinigingsfactoren in de atmosfeer, het water, [het sediment of de biota (ing. decr. 18 juli 2003, art. 75, I: 24 november 2003) ] of de bodem. Zij kunnen ook bepalen welke natuurlijke of andere elementen in het milieu aanwezig moeten zijn met het oog op de bescherming van de ecosystemen en de bevordering van de biologische diversiteit.
```

### flemish-dabm-decree-1995 p-5c99aa98c897ba16c4f53659 (context by lk-e9081024-305b-422d-8f49-63dfcd29dfc4)

```text
ART. 2.2.3. (vanaf )
```

### flemish-dabm-decree-1995 p-bae0fcdf3ef16f734e8ffc04 (context by lk-e9081024-305b-422d-8f49-63dfcd29dfc4)

```text
§ 4. De Vlaamse regering evalueert en herziet zo nodig op gezette tijden de milieukwaliteitsnormen evenals de gebieden waarvoor bijzondere milieukwaliteitsnormen zijn vastgesteld.
```

### flemish-dabm-decree-1995 p-81dafd99be0255975f368b79 (cited by lk-e9081024-305b-422d-8f49-63dfcd29dfc4)

```text
ART. 2.2.4. (vanaf )
De in artikel 2.2.1 bedoelde milieukwaliteitsnormen kunnen worden vastgesteld in de vorm van grenswaarden en richtwaarden.
Grenswaarden mogen, behoudens in geval van overmacht, niet worden overschreden. Onverminderd de overige bepalingen van dit decreet, bepalen de verordeningen die ze vaststellen de maatregelen die door de daartoe aangewezen overheden moeten worden getroffen bij de overschrijding of dreigende overschrijding ervan, teneinde de erdoor beschermde belangen te beveiligen.
Richtwaarden bepalen het milieukwaliteitsniveau dat zoveel mogelijk moet worden bereikt of gehandhaafd.
Grenswaarden en richtwaarden kunnen afzonderlijk of in combinatie worden gehanteerd.
```

### flemish-dabm-decree-1995 p-e68143a872cbf8ec79cb7720 (context by lk-e9081024-305b-422d-8f49-63dfcd29dfc4)

```text
ART. 2.2.5. (vanaf )
```

### flemish-dabm-decree-1995 p-ac6710df1f9fa32ae0dc6373 (context by lk-e9081024-305b-422d-8f49-63dfcd29dfc4)

```text
§ 1. Bij de vaststelling van de algemene en sectorale milieuvoorwaarden wordt voor een geïntegreerde aanpak gezorgd en wordt een hoog niveau van bescherming van de mens en het milieu gewaarborgd tegen de risico's en de hinder afkomstig van de exploitatie van ingedeelde inrichtingen en activiteiten.
De milieuvoorwaarden, vermeld in het eerste lid, worden op de beste beschikbare technieken gebaseerd. De Vlaamse Regering bepaalt de wijze waarop de beste beschikbare technieken vastgesteld worden.
```

### flemish-dabm-decree-1995 p-eed67b181b85fb55d2ad2501 (cited by lk-e9081024-305b-422d-8f49-63dfcd29dfc4)

```text
§ 2. Bij de vaststelling van de algemene en sectorale milieuvoorwaarden houdt de Vlaamse Regering rekening met:
1° de geldende milieukwaliteitsnormen, met inbegrip van de bijzondere milieukwaliteitsnormen;
2° de bestaande toestand van het milieu en van de gezondheid van de mens, voor zover die gezondheid wordt beïnvloed door de toestand van het milieu, telkens voor zover de betrokken inrichtingen en activiteiten hier risico's of hinder voor kunnen veroorzaken;
3° de ligging van de ingedeelde inrichtingen of activiteiten in of nabij gebieden die een bijzondere bescherming behoeven of hindergevoelige objecten;
4° het feit dat de hinder en de risico's afkomstig van de exploitatie van de ingedeelde inrichtingen en activiteiten moeten worden beperkt tot een aanvaardbaar niveau.
```

### flemish-dabm-decree-1995 p-67be1341ee3d5706939f1636 (context by lk-e9081024-305b-422d-8f49-63dfcd29dfc4)

```text
§ 3. Met het oog op de bescherming van de mens en het milieu kunnen de milieuvoorwaarden bepalingen bevatten die de toelaatbaarheid van bepaalde ingedeelde inrichtingen en activiteiten in of nabij sommige gebieden of hindergevoelige objecten beperken of verbieden.
```

### flemish-dabm-decree-1995 p-3a49a2d9e5741f0b96f72a60 (context by lk-e9081024-305b-422d-8f49-63dfcd29dfc4)

```text
§1. Deze titel voorziet in de gedeeltelijke omzetting van de richtlijn (EU) 2016/2284 van het Europees Parlement en de Raad van 14 december 2016 betreffende de vermindering van de nationale emissies van bepaalde luchtverontreinigende stoffen, tot wijziging van Richtlijn 2003/35/EG en tot intrekking van Richtlijn 2001/81/EG, en van de richtlijn (EU) 2024/2881 van het Europees Parlement en de Raad van 23 oktober 2024 betreffende de luchtkwaliteit en schonere lucht voor Europa (herschikking).
```

### flemish-dabm-decree-1995 p-962389b581952e79fff3a6cf (cited by lk-e9081024-305b-422d-8f49-63dfcd29dfc4)

```text
§2. In deze titel wordt verstaan onder:
1° emissieplafond: de emissiereductie die ten minste moet worden bereikt in een vooropgesteld kalenderjaar, weergegeven als een percentage van de totale vrijgekomen emissies tijdens het referentiejaar 2005;
2° emissiereductieprogramma: een programma ter beheersing van de luchtverontreiniging om de vastgelegde emissieplafonds tijdig te behalen;
3° gebied: geografisch afgebakende zone met een verhoogde luchtverontreiniging;
4° gevoelige bevolkingsgroepen en kwetsbare groepen: de bevolkingsgroepen die permanent of tijdelijk gevoeliger of kwetsbaarder zijn voor de gevolgen van luchtverontreiniging dan de gemiddelde bevolking, vanwege specifieke kenmerken die de gevolgen van blootstelling voor de gezondheid groter maken of omdat zij een hogere gevoeligheid of een lagere drempelwaarde voor gezondheidseffecten hebben of minder goed in staat zijn zichzelf te beschermen;
5° kortetermijnactieplan: een plan met noodmaatregelen die op korte termijn moeten worden genomen om het onmiddellijke risico of de duur van de overschrijding van de alarmdrempels te verminderen;
6° exploitant: de natuurlijke persoon of rechtspersoon die een ingedeelde inrichting exploiteert of voor de rekening van wie ze wordt geëxploiteerd;
7° luchtkwaliteitsnormen: de grenswaarden, de streefwaarden, de verplichting om de gemiddelde blootstelling te verminderen, de concentratiedoelstellingen voor gemiddelde blootstelling, de kritieke niveaus, de alarmdrempels, de informatiedrempels en de langetermijndoelstellingen;
8° luchtkwaliteitsplan: een plan met beleidslijnen en maatregelen om de grenswaarden, streefwaarden of verplichtingen om de gemiddelde blootstelling te verminderen na te leven als die worden overschreden;
9° luchtverontreiniging: de verontreiniging, vermeld in artikel 1.1.2, §1, 5°, van de atmosfeer;
10° routekaart inzake luchtkwaliteit: een luchtkwaliteitsplan dat is vastgesteld vóór het tijdstip waarop aan de grenswaarden en streefwaarden moet worden voldaan, met beleidslijnen en maatregelen om uiterlijk op dat tijdstip aan die grenswaarden en streefwaarden te voldoen;
11° sector: een categorie van economische en maatschappelijke activiteiten die bijdragen aan luchtverontreiniging;
12° verontreinigende stof: een stof die zich in de lucht bevindt en die waarschijnlijk schadelijke gevolgen voor de gezondheid van de mens of het milieu heeft;
13° VMM: de Vlaamse Milieumaatschappij, opgericht bij artikel 10.2.1.
```

### flemish-dabm-decree-1995 p-38040630e4c3320c10889f11 (context by lk-e9081024-305b-422d-8f49-63dfcd29dfc4)

```text
ART 9.1.2. (vanaf 2026-12-11)
Deze titel is van toepassing op het luchtbeleid, vermeld in artikel 9.1.3, in het Vlaamse Gewest.
```

### flemish-vlarebo-2007 p-529dfc6fc5716972f44ea88e (cited by lk-ed9ceb21-0f25-4bb1-880d-7f37a187ca64)

```text
De subsidie wordt uiterlijk op 31 december van het jaar waarop ze betrekking heeft, overgeschreven op de rekening van de bodemsaneringsorganisatie.
In afwijking van het eerste lid kan de Vlaamse Regering beslissen de subsidie slechts uit te betalen uiterlijk op 31 december van het jaar waarin de bodemsaneringsorganisatie aantoont dat haar gecumuleerde reserves lager zijn dan het maximumbedrag dat voor het betrokken subsidiejaar werd vastgesteld in de beslissing, vermeld in artikel 137, derde lid.
De bodemsaneringsorganisatie levert het bewijs, vermeld in het tweede lid, aan de hand van de documenten, vermeld in artikel 129, 6°, of van gelijkwaardige documenten die door een bedrijfsrevisor zijn geattesteerd.
```

### flemish-vlarebo-2007 p-75af1c5c13def7fb2fd219d2 (context by lk-ed9ceb21-0f25-4bb1-880d-7f37a187ca64)

```text
Als de OVAM van oordeel is dat het waterbodemonderzoek conform de vereisten, vermeld in artikel 125 van het Bodemdecreet werd uitgevoerd, reikt ze een conformiteitsattest voor het waterbodemonderzoek uit.
Als in het verslag van het waterbodemonderzoek gegevens als vermeld in artikel 125, §1, tweede lid, van het Bodemdecreet opgenomen zijn, kan de OVAM een uitspraak over die gegevens in het conformiteitsattest van het waterbodemonderzoek opnemen.
```

### flemish-environment-technical-amending-decree-2026-10-16 p-77372ba574e2e1a8ece0ed56 (cited by lk-ed9ceb21-0f25-4bb1-880d-7f37a187ca64)

```text
Art. 25. Aan artikel 140 van hetzelfde besluit wordt een tweede en een derde lid toegevoegd, die luiden als volgt:
"In afwijking van het eerste lid kan de Vlaamse Regering beslissen de subsidie slechts uit te betalen uiterlijk op 31 december van het jaar waarin de bodemsaneringsorganisatie aantoont dat haar gecumuleerde reserves lager zijn dan het maximumbedrag dat voor het betrokken subsidiejaar werd vastgesteld in de beslissing, vermeld in artikel 137, derde lid.
De bodemsaneringsorganisatie levert het bewijs, vermeld in het tweede lid, aan de hand van de documenten, vermeld in artikel 129, 6�, of van gelijkwaardige documenten die door een bedrijfsrevisor zijn geattesteerd.".
```

### flemish-environment-technical-amending-decree-2026-10-16 p-eb13d06d54ecad11874b3ad8 (context by lk-ed9ceb21-0f25-4bb1-880d-7f37a187ca64)

```text
Art. 26. In artikel 155, tweede lid, van hetzelfde besluit wordt de zinsnede "artikel 125, § 4, tweede lid" vervangen door de zinsnede "artikel 125, § 1, tweede lid".
```

