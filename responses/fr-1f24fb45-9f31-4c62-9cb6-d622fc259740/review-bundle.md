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
  "seconds": 11.2,
  "detail": "run by the remote factory executor at 53ed176683bd4a9ac3e83834e13741994228c9b4"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.3,
  "detail": "run by the remote factory executor at 53ed176683bd4a9ac3e83834e13741994228c9b4"
 }
]
```

## lk-07a566ee-9ec6-4792-8f17-f60914ff0e71

- inputSha256: `40cfe29a09467c207b114588ee84ffb73ff685477a127c25b728be4f697c63b0`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-6a4f99ba1f8518db6985d277 (context), flemish-vlarebo-2007/p-32fe4d9f049133800344ea4a (cited), flemish-vlarebo-2007/p-45d9d12c95c41ef1527833bd (context)

```json
{"schemaVersion":"1.1.0","id":"lk-07a566ee-9ec6-4792-8f17-f60914ff0e71","kind":"financial","title":"VLAREBO: PFAS descriptive investigation cofinancing conditions","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-32fe4d9f049133800344ea4a","versionId":"1520642","versionStart":"2025-02-01","quote":"De uitvoering van het beschrijvend bodemonderzoek komt in aanmerking voor cofinanciering als aan de drie volgende voorwaarden voldaan is:"},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-32fe4d9f049133800344ea4a","versionId":"1520642","versionStart":"2025-02-01","quote":"1° het beschrijvend bodemonderzoek heeft betrekking op bodemverontreiniging met PFAS als gevolg van brandbestrijding of blandblusoefening waarvoor de OVAM heeft beslist dat conform het Bodemdecreet een beschrijvend bodemonderzoek moet worden uitgevoerd;"},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-32fe4d9f049133800344ea4a","versionId":"1520642","versionStart":"2025-02-01","quote":"2° het beschrijvend bodemonderzoek wordt uitgevoerd onder leiding van een bodemsaneringsdeskundige conform de standaardprocedure, vermeld in artikel 38, §2, van het Bodemdecreet;"},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-32fe4d9f049133800344ea4a","versionId":"1520642","versionStart":"2025-02-01","quote":"3° het beschrijvend bodemonderzoek wordt of werd uitgevoerd op kosten van de persoon, vermeld in artikel 54/15/2, die de aanvraag tot cofinanciering heeft ingediend."}],"actor":{"text":"Person under article 54/15/2 applying for cofinancing","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"Descriptive investigation can qualify for cofinancing only if the three specified conditions are met.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"PFAS contamination caused by firefighting or firefighting exercises, with OVAM decision requiring investigation; led by soil remediation expert under standard procedure article 38 §2; investigation paid by the applicant under article 54/15/2.","evidenceIds":["e1","e2","e3","e4"]}],"limitations":["Unreviewed research from archived Codex version 1520642. Check authentic publication, effective period, linked Bodemdecreet provisions, amendments and the particular actor/site facts before applying. Empty arrays do not establish absence of conditions or exceptions.","No executable rule, eligibility determination or government submission."]}
```

## lk-0c6611d0-dad0-434c-a8b3-587522e35f11

- inputSha256: `a1a08074f311d73d6095626ef40da5eec9c72ef65271352a0196bdadf87a1ea9`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-482caa96ceb70fe7742c87a3 (context), flemish-vlarebo-2007/p-a357403f827100c18cab4487 (cited), flemish-vlarebo-2007/p-4f75fd3a479c01da0d51a58c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-0c6611d0-dad0-434c-a8b3-587522e35f11","kind":"financial","title":"VLAREBO: remediation cofinancing percentage range","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-a357403f827100c18cab4487","versionId":"1520629","versionStart":"2025-01-23","quote":"De minister stelt het percentage van de cofinanciering vast."},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-a357403f827100c18cab4487","versionId":"1520629","versionStart":"2025-01-23","quote":"Het percentage van de cofinanciering bedraagt minimaal 20 % en maximaal 80 %."},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-a357403f827100c18cab4487","versionId":"1520629","versionStart":"2025-01-23","quote":"De minister kan in het percentage van de cofinanciering variëren naargelang de begunstigde al dan niet een onderneming of van saneringsplicht vrijgesteld is."}],"actor":{"text":"Minister","evidenceIds":["e1","e2","e3"]},"action":{"text":"Set the remediation cofinancing percentage.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"May vary by enterprise status or exemption from remediation duty.","evidenceIds":["e1","e2","e3"]}],"quantities":[{"text":"20% minimum and 80% maximum.","evidenceIds":["e1","e2","e3"]}],"limitations":["Unreviewed research from archived Codex version 1520629. Check authentic publication, effective period, linked Bodemdecreet provisions, amendments and the particular actor/site facts before applying. Empty arrays do not establish absence of conditions or exceptions.","No executable rule, eligibility determination or government submission."]}
```

## lk-17685048-6e38-4b93-b391-935ea8d267dc

- inputSha256: `d0952976434f49cf73cd036a162c49315d4d818de63de93c4b97b9f31a2dcaf6`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-b73e47a5baa06e2deda8505b (context), flemish-vlarebo-2007/p-268a926d5ed17ad29ad4e22e (cited), flemish-vlarebo-2007/p-5b626190e0ed247c9d1224a8 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-17685048-6e38-4b93-b391-935ea8d267dc","kind":"financial","title":"VLAREBO: financial security amount and adjustment","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-268a926d5ed17ad29ad4e22e","versionId":"1106066","versionStart":"2008-06-01","quote":"Het bedrag van de financiële zekerheid wordt door de OVAM vastgesteld op basis van een door haar goedgekeurde raming van de kosten van de uitvoering van de verplichtingen waarvoor de financiële zekerheid krachtens het Bodemdecreet moet worden gesteld."},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-268a926d5ed17ad29ad4e22e","versionId":"1106066","versionStart":"2008-06-01","quote":"De OVAM kan een lager bedrag dan vermeld in het eerste lid aanvaarden op basis van elementen die de zekerheidsteller aanbrengt om te motiveren dat het risico dat de OVAM de financiële zekerheid moet aanspreken beperkt is."},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-268a926d5ed17ad29ad4e22e","versionId":"1106066","versionStart":"2008-06-01","quote":"De OVAM kan een hoger bedrag dan vermeld in het eerste lid vaststellen op basis van een inschatting van de risico's dat de gekozen techniek om de bodemverontreiniging te behandelen niet of in onvoldoende mate leidt tot het realiseren van de doelstellingen van het Bodemdecreet."}],"actor":{"text":"OVAM","evidenceIds":["e1","e2","e3"]},"action":{"text":"Set the financial security using an approved estimate of the costs of fulfilling the relevant obligations.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Security required under the Bodemdecreet.","evidenceIds":["e1","e2","e3"]}],"exceptions":[{"text":"OVAM may accept a lower amount if the security provider demonstrates limited drawdown risk; OVAM may set a higher amount based on the risk that the selected treatment technique fails to achieve the statutory objectives.","evidenceIds":["e1","e2","e3"]}],"limitations":["Unreviewed research from archived Codex version 1106066. Check authentic publication, effective period, linked Bodemdecreet provisions, amendments and the particular actor/site facts before applying. Empty arrays do not establish absence of conditions or exceptions.","No executable rule, eligibility determination or government submission."]}
```

## lk-37d22b13-3196-4f1b-878a-125ce7ec41f3

- inputSha256: `cb1b977868bd1b1c0d4ef91202bdf919dc645a53e15eee066030625c14ba0cb3`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-79a70d33c33fd32dcb954ac4 (context), flemish-vlarebo-2007/p-19bbe353cad48f89cf244c05 (cited), flemish-vlarebo-2007/p-f1a67f4fc60d69e5aa39048f (context)

```json
{"schemaVersion":"1.1.0","id":"lk-37d22b13-3196-4f1b-878a-125ce7ec41f3","kind":"deadline","title":"VLAREBO: annual programme approval and resubmission","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-19bbe353cad48f89cf244c05","versionId":"1106188","versionStart":"2008-06-01","quote":"§ 4. De OVAM evalueert het jaarlijkse saneringsprogramma dat haar door de erkende bodemsaneringsorganisatie overeenkomstig artikel 129, 5°, wordt voorgelegd, en geeft haar goedkeuring of weigering binnen een termijn van zestig dagen nadat het programma werd voorgelegd. In geval van weigering moet een aangepast saneringsprogramma, dat rekening houdt met de door de OVAM geformuleerde opmerkingen, worden ingediend binnen de termijn die de OVAM bepaalt."}],"actor":{"text":"OVAM and recognised soil remediation organisation","evidenceIds":["e1"]},"action":{"text":"OVAM approves or refuses submitted annual remediation programme; if refused, organisation must submit an adapted programme addressing OVAM observations.","evidenceIds":["e1"]},"timing":[{"text":"OVAM decision within 60 days of presentation; adapted programme within the period OVAM sets.","evidenceIds":["e1"]}],"limitations":["Unreviewed research from archived Codex version 1106188. Verify authentic publication, effective period, linked Bodemdecreet provisions, amendments and the particular actor/site facts before applying. Empty arrays do not establish absence of conditions or exceptions.","No executable rule, eligibility determination or government submission."]}
```

## lk-442e2fa4-dccb-4440-ac27-6629fd89429c

- inputSha256: `8a508ec3a3a1b2b262ef43054c629a67f507d13cdc71a72965df74c65140a4c4`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-f1a67f4fc60d69e5aa39048f (context), flemish-vlarebo-2007/p-e63850c47b43d5e85b149356 (cited), flemish-vlarebo-2007/p-6c664e4d6bd3869ccb6516d1 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-442e2fa4-dccb-4440-ac27-6629fd89429c","kind":"deadline","title":"VLAREBO: subsequent subsidy programme proposals","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-e63850c47b43d5e85b149356","versionId":"1106193","versionStart":"2008-06-01","quote":"Het eerste voorstel van subsidiëringsprogramma, vermeld in artikel 135, eerste lid, kan op zijn vroegst ingediend worden met de erkenningsaanvraag, vermeld in artikel 127. De volgende voorstellen van subsidiëringsprogramma moeten uiterlijk ingediend worden op 28 februari van het vierde subsidiejaar van het lopende subsidiëringsprogramma. Het voorstel van subsidiëringsprogramma moet gebaseerd zijn op de volgende prognoses en rapporten :"}],"actor":{"text":"Recognised soil remediation organisation seeking a subsidy programme","evidenceIds":["e1"]},"action":{"text":"Submit the following subsidy programme proposals.","evidenceIds":["e1"]},"timing":[{"text":"By 28 February of the fourth subsidy year of the running programme.","evidenceIds":["e1"]}],"limitations":["Unreviewed research from archived Codex version 1106193. Check authentic publication, effective period, linked Bodemdecreet provisions, amendments and the particular actor/site facts before applying. Empty arrays do not establish absence of conditions or exceptions.","No executable rule, eligibility determination or government submission."]}
```

## lk-4879bc58-d4e9-4435-8dd7-cfd2b61a326c

- inputSha256: `1e697d6705ec98f17873f688b1f3af85146aa7135fdbd0c2ce893f2ca02b92a1`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-6f5f2f80d05cd0e2005b106f (context), flemish-vlarebo-2007/p-3f20b21dea9a08b99e90694a (cited), flemish-vlarebo-2007/p-3b651ae05f059a743c466d68 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-4879bc58-d4e9-4435-8dd7-cfd2b61a326c","kind":"deadline","title":"VLAREBO: subsidy payment timing","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-3f20b21dea9a08b99e90694a","versionId":"1106197","versionStart":"2008-06-01","versionEnd":"2026-12-05","quote":"De subsidie wordt uiterlijk op 31 december van het jaar waarop ze betrekking heeft, overgeschreven op de rekening van de bodemsaneringsorganisatie."}],"actor":{"text":"Subsidy-paying authority","evidenceIds":["e1"]},"action":{"text":"Transfer the subsidy to the remediation organisation account.","evidenceIds":["e1"]},"timing":[{"text":"By 31 December of the year to which the subsidy relates.","evidenceIds":["e1"]}],"limitations":["Research proposition rejected by Fable, from archived Codex version 1106197. Check authentic publication, effective period, linked Bodemdecreet provisions, amendments and the particular actor/site facts before applying. Empty arrays do not establish absence of conditions or exceptions.","No executable rule, eligibility determination or government submission.","The quoted version is replaced by a later version; see successor lk-ed9ceb21-0f25-4bb1-880d-7f37a187ca64. Re-check of 9 December 2026: docs/legal-knowledge/research-results/version-recheck-2026-12-09.md."]}
```

## lk-bf1690e5-ed27-46b3-95f9-a8c24bd0545b

- inputSha256: `3516b416ebcec4eecfec68c555052a6e6a6155112b59f17352b85ebed6b161a5`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-7c728a530bf1d49eef8e78a9 (context), flemish-vlarebo-2007/p-045fe57661a60ca50b4c3485 (cited), flemish-vlarebo-2007/p-e41b3aeca2665c86f0063618 (context), flemish-environment-technical-amending-decree-2026-10-16/p-1612002cee4a8046ecec32ac (context), flemish-environment-technical-amending-decree-2026-10-16/p-d4f8dde7c5de25cdcafcbd45 (cited), flemish-environment-technical-amending-decree-2026-10-16/p-6a67a54a2c473fb32af34b37 (context), flemish-environment-technical-amending-decree-2026-10-16/p-f7256827d9c91e8361726c4c (context), flemish-environment-technical-amending-decree-2026-10-16/p-1c39761fa44d1b10bf4d56bf (cited), flemish-environment-technical-amending-decree-2026-10-16/p-3de8c3d018b2c75f37b60e31 (context), special-act-institutional-reform-1980-08-08/p-cc6ee01ba2629ecd67edd4db (context), special-act-institutional-reform-1980-08-08/p-1fa46494327cc1183e91413e (cited), special-act-institutional-reform-1980-08-08/p-c2f8bcc6679ec37218cf662c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-bf1690e5-ed27-46b3-95f9-a8c24bd0545b","kind":"obligation","title":"VLAREBO: remediation organisation subsidy programme procedure, digital submission (version from 6 December 2026)","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-045fe57661a60ca50b4c3485","versionId":"1553779","versionStart":"2026-12-06","quote":"moet daartoe minstens vijfjaarlijks een voorstel van subsidiëringsprogramma op digitale wijze bezorgen aan de minister volgens de voorwaarden, vermeld in artikel 136 en 137."},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-045fe57661a60ca50b4c3485","versionId":"1553779","versionStart":"2026-12-06","quote":"moet de bodemsaneringsorganisatie voor de vaststelling en uitkering van de subsidie jaarlijks op digitale wijze een aanvraag tot subsidiëring indienen bij de minister, volgens de voorwaarden, vermeld in artikel 138 en 139."},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-045fe57661a60ca50b4c3485","versionId":"1553779","versionStart":"2026-12-06","quote":"De bodemsaneringsorganisatie kan in het jaar dat ze haar erkenning aanvraagt een aanvraag tot startsubsidiëring van haar werking in dat jaar indienen. In afwijking van artikel 134, eerste lid, kan het bedrag van die subsidie hoger zijn dan de bijdragen die de bodemsaneringsorganisatie ontvangt in het jaar dat ze erkend wordt. Het verschil tussen die subsidie en de bijdragen ontvangen in dat jaar, wordt in mindering gebracht van de subsidie in de daaropvolgende drie jaren."},{"id":"e4","sourceId":"flemish-environment-technical-amending-decree-2026-10-16","passageId":"p-d4f8dde7c5de25cdcafcbd45","quote":"Art. 23. In artikel 135 van hetzelfde besluit, gewijzigd bij de besluiten van de Vlaamse Regering van 16 maart 2018 en 6 december 2024, worden de volgende wijzigingen aangebracht:"},{"id":"e5","sourceId":"flemish-environment-technical-amending-decree-2026-10-16","passageId":"p-1c39761fa44d1b10bf4d56bf","quote":"Beeld van het Belgisch Staatsblad (pdf) van 26 november 2026"},{"id":"e6","sourceId":"special-act-institutional-reform-1980-08-08","passageId":"p-1fa46494327cc1183e91413e","quote":"De besluiten worden verbindend vanaf de tiende dag na die van hun bekendmaking, tenzij zij een andere termijn bepalen."},{"id":"e7","sourceId":"flemish-environment-technical-amending-decree-2026-10-16","passageId":"p-d4f8dde7c5de25cdcafcbd45","quote":"1� in het eerste lid wordt de zinsnede \"bij aangetekende brief tegen ontvangstbewijs minstens vijfjaarlijks een voorstel van subsidi�ringsprogramma bezorgen aan de Vlaamse Regering, per adres van de minister,\" vervangen door de woorden \"minstens vijfjaarlijks een voorstel van subsidi�ringsprogramma op digitale wijze bezorgen aan de minister\"."},{"id":"e8","sourceId":"flemish-environment-technical-amending-decree-2026-10-16","passageId":"p-d4f8dde7c5de25cdcafcbd45","quote":"2� in het tweede lid wordt de zinsnede \"bij aangetekende brief tegen ontvangstbewijs een aanvraag tot subsidi�ring indienen bij de Vlaamse Regering, per adres van de minister,\" vervangen door de zinsnede \"op digitale wijze een aanvraag tot subsidi�ring indienen bij de minister,\"."}],"actor":{"text":"Recognised remediation organisation seeking article 98 subsidy","evidenceIds":["e1","e2","e3"]},"action":{"text":"Submit the subsidy programme proposal digitally to the minister; after approval by the Flemish Government, file the annual subsidy application digitally with the minister.","evidenceIds":["e1","e2","e3","e4","e7","e8"]},"timing":[{"text":"Programme at least every five years; subsidy application annually after approval.","evidenceIds":["e1","e2","e3"]},{"text":"This version applies from 6 December 2026. The amending decree of 16 October 2026 was published in the Belgian Official Gazette of 26 November 2026 and sets no other date for this article, so it binds from the tenth day after the day of publication (special act of 8 August 1980, art. 84, 2°).","evidenceIds":["e5","e6"]}],"limitations":["Successor of lk-f5dd9441-ad12-4822-bb2e-a4a05cc4610c for publisher version 1553779 (from 2026-12-06), the version that replaces the one the earlier proposition quotes. Change: the registered letter against receipt addressed to the Flemish Government is replaced by digital submission to the minister; the start-subsidy paragraph is unchanged. Re-check of 9 December 2026: docs/legal-knowledge/research-results/version-recheck-2026-12-09.md. Amending act: Flemish government decree of 16 October 2026 on technical adjustments in the Omgeving policy area (Gazette 26 November 2026, numac 2026008436), read on 9 December 2026: Art. 23 of the decree of 16 October 2026 replaces the registered letter to the Flemish Government with digital submission to the minister in both paragraphs. The decree sets no separate commencement for this article: its only commencement provisions are arts. 68 and 69, and art. 68 refers to the entry into force of art. 22 without giving a date. 6 December 2026 is the tenth day after the publication of 26 November 2026, the default of art. 84, 2° of the special act of 8 August 1980 (quoted from the saved Justel consolidation), and matches Codex.","Version dates are publisher metadata, not verified legal applicability. Verify the authentic amending act and its commencement before relying on this; empty arrays do not establish absence of conditions or exceptions.","No executable rule, eligibility determination or government submission.","Research proposition rejected by Fable: the rule binds no construction or field-service company. Not legal advice."]}
```

## lk-cee09ec8-61e1-4e14-8fd8-7fd7776e1080

- inputSha256: `0b963d92dd2bd1a57b9255406472651eb1e73acddbceeb9943ea8f2d1550bd9b`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-6c664e4d6bd3869ccb6516d1 (context), flemish-vlarebo-2007/p-6f5f2f80d05cd0e2005b106f (cited), flemish-vlarebo-2007/p-3f20b21dea9a08b99e90694a (context)

```json
{"schemaVersion":"1.1.0","id":"lk-cee09ec8-61e1-4e14-8fd8-7fd7776e1080","kind":"obligation","title":"VLAREBO: annual subsidy application supporting material","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-6f5f2f80d05cd0e2005b106f","versionId":"1106195","versionStart":"2008-06-01","quote":"Een jaarlijkse aanvraag tot subsidiëring als vermeld in artikel 135 moet gebaseerd zijn op de volgende prognoses en rapporten :"},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-6f5f2f80d05cd0e2005b106f","versionId":"1106195","versionStart":"2008-06-01","quote":"1° de twee meest recente saneringsprogramma's, vermeld in artikel 129, 5°;"},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-6f5f2f80d05cd0e2005b106f","versionId":"1106195","versionStart":"2008-06-01","quote":"2° de prognose van de som van alle bedragen die de bodemsaneringsorganisatie het lopende en het volgende jaar meent te zullen ontvangen in het kader van de door haar gesloten of te sluiten overeenkomsten, vermeld in artikel 97 van het Bodemdecreet;"},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-6f5f2f80d05cd0e2005b106f","versionId":"1106195","versionStart":"2008-06-01","quote":"3° een financieel jaarverslag, geattesteerd door een bedrijfsrevisor, van het voorbije werkingsjaar."}],"actor":{"text":"Recognised soil remediation organisation","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"Base annual subsidy application on two most recent remediation programmes, current and next-year contribution forecasts, and previous financial year report attested by a company auditor.","evidenceIds":["e1","e2","e3","e4"]},"limitations":["Unreviewed research from archived Codex version 1106195. Verify authentic publication, effective period, linked Bodemdecreet provisions, amendments and the particular actor/site facts before applying. Empty arrays do not establish absence of conditions or exceptions.","No executable rule, eligibility determination or government submission."]}
```

## lk-d178f918-fccf-41f8-b810-e4eb10b6af38

- inputSha256: `c66961aa4c59daf6585849b312cb4c200ce7186d28b83c52201c12c843dfe89c`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-8fb52cadf9f17ec4a723efb9 (context), flemish-vlarebo-2007/p-81d62e577ed243d5f0959153 (cited), flemish-vlarebo-2007/p-a65c9fa6445f9a26a5102a5f (context)

```json
{"schemaVersion":"1.1.0","id":"lk-d178f918-fccf-41f8-b810-e4eb10b6af38","kind":"financial","title":"VLAREBO: subsidy maximum","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-81d62e577ed243d5f0959153","versionId":"1335854","versionStart":"2018-04-15","quote":"De subsidie, vermeld in artikel 98 van het Bodemdecreet, is maximaal gelijk aan de som van alle bijdragen die de bodemsaneringsorganisatie ontvangen heeft in het kader van de overeenkomsten die gesloten zijn ter uitvoering van artikel 97 van het Bodemdecreet, met behoud van de toepassing van de bepalingen van het tweede lid."},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-81d62e577ed243d5f0959153","versionId":"1335854","versionStart":"2018-04-15","quote":"Voor de evaluatie van de door derden gemaakte en door de erkende bodemsaneringsorganisatie aanvaarde kosten, vermeld in artikel 98 van het Bodemdecreet, moet de erkende bodemsaneringsorganisatie een beoordelingskader aan de OVAM voorleggen. Binnen zestig dagen nadat ze het beoordelingskader ontvangen heeft, keurt de OVAM het goed of legt ze aanvullingen of wijzigingen op. Als de OVAM aanvullingen of wijzigingen oplegt, wordt het aangepaste beoordelingskader aan de OVAM bezorgd binnen een termijn die de OVAM bepaalt. Binnen zestig dagen nadat ze het aangepaste beoordelingskader ontvangen heeft, spreekt de OVAM zich erover uit. Op eenvoudig verzoek van de OVAM moet de erkende bodemsaneringsorganisatie het beoordelingskader aanpassen."}],"actor":{"text":"Recognised soil remediation organisation","evidenceIds":["e1","e2"]},"action":{"text":"The article 98 subsidy is capped at the sum of contributions received under agreements implementing article 97, subject to the second paragraph.","evidenceIds":["e1","e2"]},"limitations":["Unreviewed research from archived Codex version 1335854. Check authentic publication, effective period, linked Bodemdecreet provisions, amendments and the particular actor/site facts before applying. Empty arrays do not establish absence of conditions or exceptions.","No executable rule, eligibility determination or government submission."]}
```

## lk-e6d5c068-3106-4719-9568-c5644b2c97ae

- inputSha256: `7edbd7fa0355bc893c14ad454f2e9d12aa2514bb325bcd1430734c7ed7977235`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-d3cd5f72d03d7763127461e4 (context), flemish-vlarebo-2007/p-1dcc6a7498e57c4cd9aaf0db (cited), flemish-vlarebo-2007/p-25f01f101b82cc522e5f68f3 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e6d5c068-3106-4719-9568-c5644b2c97ae","kind":"deadline","title":"VLAREBO: annual remediation subsidy application","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-1dcc6a7498e57c4cd9aaf0db","versionId":"1520656","versionStart":"2025-01-23","quote":"Een aanvraag tot subsidiëring als vermeld in artikel 135, tweede lid, moet jaarlijks ingediend worden, uiterlijk op 31 maart van het jaar waarop de subsidie betrekking heeft."},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-1dcc6a7498e57c4cd9aaf0db","versionId":"1520656","versionStart":"2025-01-23","quote":"Een aanvraag tot subsidiëring als vermeld in artikel 135, derde lid, kan ten vroegste ingediend worden samen met de erkenningsaanvraag, vermeld in artikel 127, § 1."},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-1dcc6a7498e57c4cd9aaf0db","versionId":"1520656","versionStart":"2025-01-23","quote":"De minister bezorgt binnen een termijn van dertig dagen na ontvangst van een aanvraag tot subsidiëring een ontvangstbewijs aan de bodemsaneringsorganisatie, waarbij hij zich ook uitspreekt over de ontvankelijkheid en volledigheid van de aanvraag. De minister kan steeds om de nodige wijzigingen of aanvullingen verzoeken."},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-1dcc6a7498e57c4cd9aaf0db","versionId":"1520656","versionStart":"2025-01-23","quote":"Als de minister om wijzigingen of aanvullingen verzoekt, wordt de aangepaste aanvraag tot subsidiëring opnieuw ingediend overeenkomstig artikel 135, tweede lid. De minister zendt binnen een termijn van dertig dagen na ontvangst van de aangepaste aanvraag een ontvangstbewijs aan de bodemsaneringsorganisatie, waarbij hij zich opnieuw uitspreekt over de ontvankelijkheid en volledigheid van de aangepaste aanvraag tot subsidiëring."},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-1dcc6a7498e57c4cd9aaf0db","versionId":"1520656","versionStart":"2025-01-23","quote":"De Vlaamse Regering spreekt zich, uiterlijk op 30 november van het jaar waarop de subsidie betrekking heeft uit over de aanvraag tot subsidiëring. De Vlaamse Regering houdt bij dat besluit rekening met haar besluit over het voorstel van subsidiëringsprogramma en met de beschikbare begrotingskredieten. Ze kan op basis van de intussen verkregen informatie en verslagen, vermeld in artikel 138, verrekenen wat te veel of te weinig werd uitbetaald in de voorgaande jaren."}],"actor":{"text":"Recognised soil remediation organisation seeking annual subsidy","evidenceIds":["e1","e2","e3","e4","e5"]},"action":{"text":"Submit annual subsidy application under article 135 second paragraph.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"Subject to budget credits and programme decision.","evidenceIds":["e1","e2","e3","e4","e5"]}],"timing":[{"text":"By 31 March of the subsidy year; minister acknowledges and states admissibility/completeness within 30 days; Flemish Government decides by 30 November.","evidenceIds":["e1","e2","e3","e4","e5"]}],"limitations":["Unreviewed research from archived Codex version 1520656. Check authentic publication, effective period, linked Bodemdecreet provisions, amendments and the particular actor/site facts before applying. Empty arrays do not establish absence of conditions or exceptions.","No executable rule, eligibility determination or government submission."]}
```

## lk-ed9ceb21-0f25-4bb1-880d-7f37a187ca64

- inputSha256: `c502f6a2c79129ed0f4545f3e7e9b062213d6a68b5da2f7d21dbe3d185e24df9`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-e41b3aeca2665c86f0063618 (context), flemish-vlarebo-2007/p-529dfc6fc5716972f44ea88e (cited), flemish-vlarebo-2007/p-75af1c5c13def7fb2fd219d2 (context), flemish-environment-technical-amending-decree-2026-10-16/p-6a67a54a2c473fb32af34b37 (context), flemish-environment-technical-amending-decree-2026-10-16/p-77372ba574e2e1a8ece0ed56 (cited), flemish-environment-technical-amending-decree-2026-10-16/p-eb13d06d54ecad11874b3ad8 (context), flemish-environment-technical-amending-decree-2026-10-16/p-f7256827d9c91e8361726c4c (context), flemish-environment-technical-amending-decree-2026-10-16/p-1c39761fa44d1b10bf4d56bf (cited), flemish-environment-technical-amending-decree-2026-10-16/p-3de8c3d018b2c75f37b60e31 (context), special-act-institutional-reform-1980-08-08/p-cc6ee01ba2629ecd67edd4db (context), special-act-institutional-reform-1980-08-08/p-1fa46494327cc1183e91413e (cited), special-act-institutional-reform-1980-08-08/p-c2f8bcc6679ec37218cf662c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-ed9ceb21-0f25-4bb1-880d-7f37a187ca64","kind":"deadline","title":"VLAREBO: subsidy payment timing and deferral until reserves fall below the maximum (version from 6 December 2026)","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-529dfc6fc5716972f44ea88e","versionId":"1553781","versionStart":"2026-12-06","quote":"De subsidie wordt uiterlijk op 31 december van het jaar waarop ze betrekking heeft, overgeschreven op de rekening van de bodemsaneringsorganisatie."},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-529dfc6fc5716972f44ea88e","versionId":"1553781","versionStart":"2026-12-06","quote":"In afwijking van het eerste lid kan de Vlaamse Regering beslissen de subsidie slechts uit te betalen uiterlijk op 31 december van het jaar waarin de bodemsaneringsorganisatie aantoont dat haar gecumuleerde reserves lager zijn dan het maximumbedrag dat voor het betrokken subsidiejaar werd vastgesteld in de beslissing, vermeld in artikel 137, derde lid."},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-529dfc6fc5716972f44ea88e","versionId":"1553781","versionStart":"2026-12-06","quote":"De bodemsaneringsorganisatie levert het bewijs, vermeld in het tweede lid, aan de hand van de documenten, vermeld in artikel 129, 6°, of van gelijkwaardige documenten die door een bedrijfsrevisor zijn geattesteerd."},{"id":"e4","sourceId":"flemish-environment-technical-amending-decree-2026-10-16","passageId":"p-77372ba574e2e1a8ece0ed56","quote":"Art. 25. Aan artikel 140 van hetzelfde besluit wordt een tweede en een derde lid toegevoegd, die luiden als volgt:"},{"id":"e5","sourceId":"flemish-environment-technical-amending-decree-2026-10-16","passageId":"p-1c39761fa44d1b10bf4d56bf","quote":"Beeld van het Belgisch Staatsblad (pdf) van 26 november 2026"},{"id":"e6","sourceId":"special-act-institutional-reform-1980-08-08","passageId":"p-1fa46494327cc1183e91413e","quote":"De besluiten worden verbindend vanaf de tiende dag na die van hun bekendmaking, tenzij zij een andere termijn bepalen."}],"actor":{"text":"Subsidy-paying authority","evidenceIds":["e1"]},"action":{"text":"Transfer the subsidy to the remediation organisation account.","evidenceIds":["e1","e4"]},"exceptions":[{"text":"The Flemish Government may decide to pay only by 31 December of the year in which the organisation shows that its cumulated reserves are below the maximum set for that subsidy year in the art. 137 decision; the organisation proves this with the art. 129, 6° documents or equivalent documents attested by a company auditor.","evidenceIds":["e2","e3"]}],"timing":[{"text":"By 31 December of the year to which the subsidy relates.","evidenceIds":["e1"]},{"text":"This version applies from 6 December 2026. The amending decree of 16 October 2026 was published in the Belgian Official Gazette of 26 November 2026 and sets no other date for this article, so it binds from the tenth day after the day of publication (special act of 8 August 1980, art. 84, 2°).","evidenceIds":["e5","e6"]}],"limitations":["Successor of lk-4879bc58-d4e9-4435-8dd7-cfd2b61a326c for publisher version 1553781 (from 2026-12-06), the version that replaces the one the earlier proposition quotes. Change: two paragraphs are added that let the Flemish Government defer payment until 31 December of the year in which the organisation shows its cumulated reserves are below the maximum set under art. 137, third paragraph. Re-check of 9 December 2026: docs/legal-knowledge/research-results/version-recheck-2026-12-09.md. Amending act: Flemish government decree of 16 October 2026 on technical adjustments in the Omgeving policy area (Gazette 26 November 2026, numac 2026008436), read on 9 December 2026: Art. 25 of the decree of 16 October 2026 adds the second and third paragraphs (deferred payment and its proof). The decree sets no separate commencement for this article: its only commencement provisions are arts. 68 and 69, and art. 68 refers to the entry into force of art. 22 without giving a date. 6 December 2026 is the tenth day after the publication of 26 November 2026, the default of art. 84, 2° of the special act of 8 August 1980 (quoted from the saved Justel consolidation), and matches Codex.","Version dates are publisher metadata, not verified legal applicability. Verify the authentic amending act and its commencement before relying on this; empty arrays do not establish absence of conditions or exceptions.","No executable rule, eligibility determination or government submission.","Research proposition rejected by Fable: the rule binds no construction or field-service company. Not legal advice."]}
```

## lk-f5dd9441-ad12-4822-bb2e-a4a05cc4610c

- inputSha256: `b458db2fdcfa23f3d3d8bd7fef2df33149f7ac2629191a7aad44ce0bf89e226d`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-ad2be6bda46edb4cf14b8688 (context), flemish-vlarebo-2007/p-d3cd5f72d03d7763127461e4 (cited), flemish-vlarebo-2007/p-1dcc6a7498e57c4cd9aaf0db (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f5dd9441-ad12-4822-bb2e-a4a05cc4610c","kind":"obligation","title":"VLAREBO: remediation organisation subsidy programme procedure","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-d3cd5f72d03d7763127461e4","versionId":"1520655","versionStart":"2025-01-23","versionEnd":"2026-12-05","quote":"Een erkende bodemsaneringsorganisatie die van de mogelijkheid, vermeld in artikel 98 van het Bodemdecreet, wil gebruikmaken, moet daartoe bij aangetekende brief tegen ontvangstbewijs minstens vijfjaarlijks een voorstel van subsidiëringsprogramma bezorgen aan de Vlaamse Regering, per adres van de minister, volgens de voorwaarden, vermeld in artikel 136 en 137."},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-d3cd5f72d03d7763127461e4","versionId":"1520655","versionStart":"2025-01-23","versionEnd":"2026-12-05","quote":"Als de Vlaamse Regering het voorstel, vermeld in het eerste lid, goedkeurt, moet de bodemsaneringsorganisatie voor de vaststelling en uitkering van de subsidie jaarlijks bij aangetekende brief tegen ontvangstbewijs een aanvraag tot subsidiëring indienen bij de Vlaamse Regering, per adres van de minister, volgens de voorwaarden, vermeld in artikel 138 en 139."},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-d3cd5f72d03d7763127461e4","versionId":"1520655","versionStart":"2025-01-23","versionEnd":"2026-12-05","quote":"De bodemsaneringsorganisatie kan in het jaar dat ze haar erkenning aanvraagt een aanvraag tot startsubsidiëring van haar werking in dat jaar indienen. In afwijking van artikel 134, eerste lid, kan het bedrag van die subsidie hoger zijn dan de bijdragen die de bodemsaneringsorganisatie ontvangt in het jaar dat ze erkend wordt. Het verschil tussen die subsidie en de bijdragen ontvangen in dat jaar, wordt in mindering gebracht van de subsidie in de daaropvolgende drie jaren."}],"actor":{"text":"Recognised remediation organisation seeking article 98 subsidy","evidenceIds":["e1","e2","e3"]},"action":{"text":"Submit programme proposal by registered letter against receipt to Flemish Government via minister; following approval, file annual subsidy application by registered letter against receipt.","evidenceIds":["e1","e2","e3"]},"timing":[{"text":"Programme at least every five years; subsidy application annually after approval.","evidenceIds":["e1","e2","e3"]}],"limitations":["Research proposition rejected by Fable, from archived Codex version 1520655. Verify authentic publication, effective period, linked Bodemdecreet provisions, amendments and the particular actor/site facts before applying. Empty arrays do not establish absence of conditions or exceptions.","No executable rule, eligibility determination or government submission.","The quoted version is replaced by a later version; see successor lk-bf1690e5-ed27-46b3-95f9-a8c24bd0545b. Re-check of 9 December 2026: docs/legal-knowledge/research-results/version-recheck-2026-12-09.md."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-vlarebo-2007 p-6a4f99ba1f8518db6985d277 (context by lk-07a566ee-9ec6-4792-8f17-f60914ff0e71)

```text
De exploitant, gebruiker of eigenaar van de grond waarop de bodemverontreiniging met PFAS als gevolg van brandbestrijding of brandblusoefening tot stand gekomen is, komt in aanmerking voor cofinanciering.
De volgende personen, vermeld in het eerste lid, komen niet in aanmerking voor cofinanciering:
1° de exploitant, gebruiker of eigenaar die vrijgesteld is van de saneringsplicht;
2° de exploitant, gebruiker of eigenaar die als onderneming niet voldoet aan de voorwaarden voor de-minimissteunverlening;
3° de exploitant, gebruiker of eigenaar ten laste van wie een proces-verbaal of een verslag van vaststelling werd opgesteld wegens schending van het Bodemdecreet of dit besluit.
```

### flemish-vlarebo-2007 p-32fe4d9f049133800344ea4a (cited by lk-07a566ee-9ec6-4792-8f17-f60914ff0e71)

```text
De uitvoering van het beschrijvend bodemonderzoek komt in aanmerking voor cofinanciering als aan de drie volgende voorwaarden voldaan is:
1° het beschrijvend bodemonderzoek heeft betrekking op bodemverontreiniging met PFAS als gevolg van brandbestrijding of blandblusoefening waarvoor de OVAM heeft beslist dat conform het Bodemdecreet een beschrijvend bodemonderzoek moet worden uitgevoerd;
2° het beschrijvend bodemonderzoek wordt uitgevoerd onder leiding van een bodemsaneringsdeskundige conform de standaardprocedure, vermeld in artikel 38, §2, van het Bodemdecreet;
3° het beschrijvend bodemonderzoek wordt of werd uitgevoerd op kosten van de persoon, vermeld in artikel 54/15/2, die de aanvraag tot cofinanciering heeft ingediend.
```

### flemish-vlarebo-2007 p-45d9d12c95c41ef1527833bd (context by lk-07a566ee-9ec6-4792-8f17-f60914ff0e71)

```text
De volgende kosten van een beschrijvend bodemonderzoek als vermeld in artikel 54/15/3 komen in aanmerking voor cofinanciering:
1° als het gaat om ondernemingen en niet-ondernemingen andere dan natuurlijke personen: de kosten van een beschrijvend bodemonderzoek waarvoor de opdracht tot uitvoering is gegeven na 21 september 2021 en waarvan de facturen dateren van minder dan vier jaar voor de datum van ontvangst van de aanvraag tot cofinanciering;
2° als het gaat om niet-ondernemingen natuurlijke personen:
a) de kosten van een beschrijvend bodemonderzoek waarvoor de opdracht tot uitvoering is gegeven na 21 september 2021 en voor 1 februari 2025 en waarvan de facturen dateren van minder dan vier jaar voor de datum van ontvangst van de aanvraag tot cofinanciering;
b) de kosten van een beschrijvend bodemonderzoek waarvoor de OVAM een cofinancieringsbeslissing heeft genomen overeenkomstig artikel 54/15/8, derde lid, op voorwaarde dat het beschrijvend bodemonderzoek wordt uitgevoerd onder leiding van een bodemsaneringsdeskundige aangesteld door de OVAM conform de wetgeving overheidsopdrachten .
```

### flemish-vlarebo-2007 p-482caa96ceb70fe7742c87a3 (context by lk-0c6611d0-dad0-434c-a8b3-587522e35f11)

```text
De uitvoering van bodemsaneringswerken komt in aanmerking voor cofinanciering als aan al de volgende voorwaarden voldaan is :
1° de bodemsaneringswerken worden uitgevoerd op basis van een bodemsaneringsproject of beperkt bodemsaneringsproject waarvoor de OVAM na 31 mei 2008 een conformiteitsattest heeft afgeleverd;
2° de bodemsaneringswerken worden uitgevoerd op kosten van de persoon, vermeld in artikel 54/2, eerste lid;
3° de bodemsaneringswerken hebben betrekking op de volgende aard van bodemverontreiniging :
a) een historische bodemverontreiniging waarvoor de OVAM op basis van een beschrijvend bodemonderzoek of een oriënterend en beschrijvend bodemonderzoek heeft beslist dat er sprake is van een ernstige bodemverontreiniging;
b) een gemengde bodemverontreiniging waarvoor de OVAM op basis van een beschrijvend bodemonderzoek of een oriënterend en beschrijvend bodemonderzoek heeft beslist dat conform het Bodemdecreet moet worden overgegaan tot bodemsanering.
De uitvoering van de bodemsaneringswerken, vermeld in het eerste lid, komt niet in aanmerking voor cofinanciering als de werken betrekking hebben op een van de volgende bodemverontreinigingen :
1° een bodemverontreiniging die het gevolg is van de exploitatie van een tankstation of een gasolietank als vermeld in respectievelijk artikel 2, 3°, of artikel 2, 5°, van het samenwerkingsakkoord van 25 juli 2018 tussen de Federale Staat, het Vlaams Gewest, het Waals Gewest en het Brussels Hoofdstedelijk Gewest betreffende de uitvoering en financiering van de bodemsanering van tankstations en gasolietanks voor verwarmingsdoeleinden;
2° een bodemverontreiniging die het gevolg is van een activiteit waarvoor een bodemsaneringsorganisatie als vermeld in artikel 95, § 1, van het Bodemdecreet, is erkend;
3° een bodemverontreiniging waarvan de bodemsaneringswerken al het voorwerp hebben uitgemaakt van cofinanciering als vermeld in dit besluit of van een andere financiële tegemoetkoming van een overheidsinstantie voor dezelfde kosten als de kosten die op basis van artikel 54/4 in aanmerking komen voor cofinanciering.
```

### flemish-vlarebo-2007 p-a357403f827100c18cab4487 (cited by lk-0c6611d0-dad0-434c-a8b3-587522e35f11)

```text
De minister stelt het percentage van de cofinanciering vast.
Het percentage van de cofinanciering bedraagt minimaal 20 % en maximaal 80 %.
De minister kan in het percentage van de cofinanciering variëren naargelang de begunstigde al dan niet een onderneming of van saneringsplicht vrijgesteld is.
```

### flemish-vlarebo-2007 p-4f75fd3a479c01da0d51a58c (context by lk-0c6611d0-dad0-434c-a8b3-587522e35f11)

```text
De OVAM onderzoekt de ontvankelijkheid van de aanvraag. Als de OVAM oordeelt dat de aanvraag ontvankelijk is, neemt de administrateur-generaal van de OVAM na onderzoek en beoordeling van het aanvraagdossier een beslissing over de aanvraag tot cofinanciering.
De cofinancieringsbeslissing bevat in ieder geval de volgende elementen :
1° het percentage van de cofinanciering dat van toepassing is op het moment van de beslissing tot cofinanciering;
2° het bedrag van de cofinanciering.
Het uit te betalen bedrag van de cofinanciering wordt berekend door het toepasselijke percentage van de cofinanciering te vermenigvuldigen met de kosten die in aanmerking komen voor cofinanciering en die opgenomen zijn in de facturen die beantwoorden aan de vereisten, vermeld in artikel 54/6, tweede lid, 4°.
Het gecumuleerde bedrag van de cofinanciering voor de bodemsaneringswerken voor dezelfde bodemverontreiniging, dat toegekend wordt aan een begunstigde, kan niet meer dan 300.000 euro bedragen.
```

### flemish-vlarebo-2007 p-b73e47a5baa06e2deda8505b (context by lk-17685048-6e38-4b93-b391-935ea8d267dc)

```text
De standaardprocedures, vermeld in het Bodemdecreet, worden vastgesteld door de minister.
De besluiten houdende vaststelling van de standaardprocedures worden bij uittreksel in het Belgisch Staatsblad bekendgemaakt.
```

### flemish-vlarebo-2007 p-268a926d5ed17ad29ad4e22e (cited by lk-17685048-6e38-4b93-b391-935ea8d267dc)

```text
Het bedrag van de financiële zekerheid wordt door de OVAM vastgesteld op basis van een door haar goedgekeurde raming van de kosten van de uitvoering van de verplichtingen waarvoor de financiële zekerheid krachtens het Bodemdecreet moet worden gesteld.
De OVAM kan een lager bedrag dan vermeld in het eerste lid aanvaarden op basis van elementen die de zekerheidsteller aanbrengt om te motiveren dat het risico dat de OVAM de financiële zekerheid moet aanspreken beperkt is.
De OVAM kan een hoger bedrag dan vermeld in het eerste lid vaststellen op basis van een inschatting van de risico's dat de gekozen techniek om de bodemverontreiniging te behandelen niet of in onvoldoende mate leidt tot het realiseren van de doelstellingen van het Bodemdecreet.
```

### flemish-vlarebo-2007 p-5b626190e0ed247c9d1224a8 (context by lk-17685048-6e38-4b93-b391-935ea8d267dc)

```text
De looptijd van de financiële zekerheid moet minstens de duurtijd dekken van de uitvoering van de verplichtingen waarvoor de financiële zekerheid krachtens het Bodemdecreet moet worden gesteld.
```

### flemish-vlarebo-2007 p-79a70d33c33fd32dcb954ac4 (context by lk-37d22b13-3196-4f1b-878a-125ce7ec41f3)

```text
§ 3. De OVAM kan te allen tijde de boekhouding laten nazien door een bedrijfsrevisor die ze aanstelt. Die opdracht wordt dan uitgevoerd op kosten van de erkende bodemsaneringsorganisatie.
```

### flemish-vlarebo-2007 p-19bbe353cad48f89cf244c05 (cited by lk-37d22b13-3196-4f1b-878a-125ce7ec41f3)

```text
§ 4. De OVAM evalueert het jaarlijkse saneringsprogramma dat haar door de erkende bodemsaneringsorganisatie overeenkomstig artikel 129, 5°, wordt voorgelegd, en geeft haar goedkeuring of weigering binnen een termijn van zestig dagen nadat het programma werd voorgelegd. In geval van weigering moet een aangepast saneringsprogramma, dat rekening houdt met de door de OVAM geformuleerde opmerkingen, worden ingediend binnen de termijn die de OVAM bepaalt.
```

### flemish-vlarebo-2007 p-f1a67f4fc60d69e5aa39048f (context by lk-37d22b13-3196-4f1b-878a-125ce7ec41f3, lk-442e2fa4-dccb-4440-ac27-6629fd89429c)

```text
§ 5. De OVAM verifieert hoe de erkende bodemsaneringsorganisatie de haar toevertrouwde taken waarneemt, alsook de informatie die aan haar moet worden meegedeeld krachtens het Bodemdecreet of dit besluit.
```

### flemish-vlarebo-2007 p-e63850c47b43d5e85b149356 (cited by lk-442e2fa4-dccb-4440-ac27-6629fd89429c)

```text
Het eerste voorstel van subsidiëringsprogramma, vermeld in artikel 135, eerste lid, kan op zijn vroegst ingediend worden met de erkenningsaanvraag, vermeld in artikel 127. De volgende voorstellen van subsidiëringsprogramma moeten uiterlijk ingediend worden op 28 februari van het vierde subsidiejaar van het lopende subsidiëringsprogramma. Het voorstel van subsidiëringsprogramma moet gebaseerd zijn op de volgende prognoses en rapporten :
1° de prognose van de som van alle bedragen die de bodemsaneringsorganisatie de volgende vijf jaar meent te zullen ontvangen in het kader van de door haar gesloten of te sluiten overeenkomsten, vermeld in artikel 97 van het Bodemdecreet;
2° een verantwoording van de omvang van de gelden, vermeld in punt 1°, in verhouding tot het financiële draagvlak van alle natuurlijke personen of rechtspersonen die de activiteit uitoefenen waarvoor de bodemsaneringsorganisatie is opgericht. Dat draagvlak moet bepaald worden op basis van een omstandig rapport over de financiële impact van de verplichtingen die de toepassing van het Bodemdecreet op die personen heeft, gerelateerd aan een omstandig rapport over de financiële analyse van de personen met bepaling van hun algemene financiële draagvlak.
```

### flemish-vlarebo-2007 p-6c664e4d6bd3869ccb6516d1 (context by lk-442e2fa4-dccb-4440-ac27-6629fd89429c, lk-cee09ec8-61e1-4e14-8fd8-7fd7776e1080)

```text
De minister bezorgt binnen een termijn van dertig dagen na ontvangst van een voorstel van subsidiëringsprogramma een ontvangstbewijs aan de bodemsaneringsorganisatie, waarbij hij zich ook uitspreekt over de ontvankelijkheid en volledigheid van het voorstel. De minister kan steeds om de nodige wijzigingen of aanvullingen verzoeken.
Als de minister om wijzigingen of aanvullingen verzoekt, wordt het aangepaste voorstel van subsidiëringsprogramma opnieuw ingediend overeenkomstig artikel 135, eerste lid. De minister zendt binnen dertig dagen na ontvangst van het aangepaste voorstel een ontvangstbewijs aan de bodemsaneringsorganisatie, waarbij hij zich opnieuw uitspreekt over de ontvankelijkheid en volledigheid van het voorstel van subsidiëringsprogramma.
Op advies van de OVAM bezorgt de minister een voorstel van beslissing over het voorstel van subsidiëringsprogramma aan de Vlaamse Regering. De Vlaamse Regering spreekt zich uit over het voorstel van subsidiëringsprogramma binnen een termijn van negentig dagen na het versturen van het ontvangstbewijs waarbij het voorstel tot subsidiëringsprogramma ontvankelijk en volledig werd verklaard. Binnen tien dagen nadat de beslissing genomen is, wordt die aan de bodemsaneringsorganisatie betekend.
Alle documenten die met de toepassing van dit artikel verstuurd worden, worden verstuurd bij aangetekende brief tegen ontvangstbewijs.
```

### flemish-vlarebo-2007 p-6f5f2f80d05cd0e2005b106f (cited by lk-4879bc58-d4e9-4435-8dd7-cfd2b61a326c, lk-cee09ec8-61e1-4e14-8fd8-7fd7776e1080)

```text
Een jaarlijkse aanvraag tot subsidiëring als vermeld in artikel 135 moet gebaseerd zijn op de volgende prognoses en rapporten :
1° de twee meest recente saneringsprogramma's, vermeld in artikel 129, 5°;
2° de prognose van de som van alle bedragen die de bodemsaneringsorganisatie het lopende en het volgende jaar meent te zullen ontvangen in het kader van de door haar gesloten of te sluiten overeenkomsten, vermeld in artikel 97 van het Bodemdecreet;
3° een financieel jaarverslag, geattesteerd door een bedrijfsrevisor, van het voorbije werkingsjaar.
```

### flemish-vlarebo-2007 p-3f20b21dea9a08b99e90694a (cited by lk-4879bc58-d4e9-4435-8dd7-cfd2b61a326c, lk-cee09ec8-61e1-4e14-8fd8-7fd7776e1080)

```text
De subsidie wordt uiterlijk op 31 december van het jaar waarop ze betrekking heeft, overgeschreven op de rekening van de bodemsaneringsorganisatie.
```

### flemish-vlarebo-2007 p-3b651ae05f059a743c466d68 (context by lk-4879bc58-d4e9-4435-8dd7-cfd2b61a326c)

```text
De risicogrond kan overgedragen worden als de OVAM haar beslissing heeft meegedeeld dat aan een van de elementen, vermeld in artikel 105, § 1, of artikel 110, § 1, van het Bodemdecreet, voldaan is, en dat de afwijking vermeld in artikel 105, § 2, of artikel 110, § 2, van het Bodemdecreet, niet van toepassing is.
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

### flemish-vlarebo-2007 p-8fb52cadf9f17ec4a723efb9 (context by lk-d178f918-fccf-41f8-b810-e4eb10b6af38)

```text
§ 6. Bij opheffing van de erkenning heeft de bodemsaneringsorganisatie alleen de mogelijkheid om opnieuw erkend te worden na het doorlopen van een nieuwe procedure tot erkenning als vermeld in artikelen 126 tot en met 128.
```

### flemish-vlarebo-2007 p-81d62e577ed243d5f0959153 (cited by lk-d178f918-fccf-41f8-b810-e4eb10b6af38)

```text
De subsidie, vermeld in artikel 98 van het Bodemdecreet, is maximaal gelijk aan de som van alle bijdragen die de bodemsaneringsorganisatie ontvangen heeft in het kader van de overeenkomsten die gesloten zijn ter uitvoering van artikel 97 van het Bodemdecreet, met behoud van de toepassing van de bepalingen van het tweede lid.
Voor de evaluatie van de door derden gemaakte en door de erkende bodemsaneringsorganisatie aanvaarde kosten, vermeld in artikel 98 van het Bodemdecreet, moet de erkende bodemsaneringsorganisatie een beoordelingskader aan de OVAM voorleggen. Binnen zestig dagen nadat ze het beoordelingskader ontvangen heeft, keurt de OVAM het goed of legt ze aanvullingen of wijzigingen op. Als de OVAM aanvullingen of wijzigingen oplegt, wordt het aangepaste beoordelingskader aan de OVAM bezorgd binnen een termijn die de OVAM bepaalt. Binnen zestig dagen nadat ze het aangepaste beoordelingskader ontvangen heeft, spreekt de OVAM zich erover uit. Op eenvoudig verzoek van de OVAM moet de erkende bodemsaneringsorganisatie het beoordelingskader aanpassen.
```

### flemish-vlarebo-2007 p-a65c9fa6445f9a26a5102a5f (context by lk-d178f918-fccf-41f8-b810-e4eb10b6af38)

```text
De zekerheidsteller kan bij de OVAM een aanvraag indienen om het bedrag of de looptijd van de gestelde financiële zekerheid te verminderen. De OVAM neemt hierover een beslissing, rekening houdend met de resultaten van de uitvoering van de verplichtingen waarvoor de financiële zekerheid krachtens het Bodemdecreet werd gesteld en met de nog uit te voeren verplichtingen.
```

### flemish-vlarebo-2007 p-d3cd5f72d03d7763127461e4 (cited by lk-e6d5c068-3106-4719-9568-c5644b2c97ae, lk-f5dd9441-ad12-4822-bb2e-a4a05cc4610c)

```text
Een erkende bodemsaneringsorganisatie die van de mogelijkheid, vermeld in artikel 98 van het Bodemdecreet, wil gebruikmaken, moet daartoe bij aangetekende brief tegen ontvangstbewijs minstens vijfjaarlijks een voorstel van subsidiëringsprogramma bezorgen aan de Vlaamse Regering, per adres van de minister, volgens de voorwaarden, vermeld in artikel 136 en 137.
Als de Vlaamse Regering het voorstel, vermeld in het eerste lid, goedkeurt, moet de bodemsaneringsorganisatie voor de vaststelling en uitkering van de subsidie jaarlijks bij aangetekende brief tegen ontvangstbewijs een aanvraag tot subsidiëring indienen bij de Vlaamse Regering, per adres van de minister, volgens de voorwaarden, vermeld in artikel 138 en 139.
De bodemsaneringsorganisatie kan in het jaar dat ze haar erkenning aanvraagt een aanvraag tot startsubsidiëring van haar werking in dat jaar indienen. In afwijking van artikel 134, eerste lid, kan het bedrag van die subsidie hoger zijn dan de bijdragen die de bodemsaneringsorganisatie ontvangt in het jaar dat ze erkend wordt. Het verschil tussen die subsidie en de bijdragen ontvangen in dat jaar, wordt in mindering gebracht van de subsidie in de daaropvolgende drie jaren.
```

### flemish-vlarebo-2007 p-1dcc6a7498e57c4cd9aaf0db (cited by lk-e6d5c068-3106-4719-9568-c5644b2c97ae, lk-f5dd9441-ad12-4822-bb2e-a4a05cc4610c)

```text
Een aanvraag tot subsidiëring als vermeld in artikel 135, tweede lid, moet jaarlijks ingediend worden, uiterlijk op 31 maart van het jaar waarop de subsidie betrekking heeft.
Een aanvraag tot subsidiëring als vermeld in artikel 135, derde lid, kan ten vroegste ingediend worden samen met de erkenningsaanvraag, vermeld in artikel 127, § 1.
De minister bezorgt binnen een termijn van dertig dagen na ontvangst van een aanvraag tot subsidiëring een ontvangstbewijs aan de bodemsaneringsorganisatie, waarbij hij zich ook uitspreekt over de ontvankelijkheid en volledigheid van de aanvraag. De minister kan steeds om de nodige wijzigingen of aanvullingen verzoeken.
Als de minister om wijzigingen of aanvullingen verzoekt, wordt de aangepaste aanvraag tot subsidiëring opnieuw ingediend overeenkomstig artikel 135, tweede lid. De minister zendt binnen een termijn van dertig dagen na ontvangst van de aangepaste aanvraag een ontvangstbewijs aan de bodemsaneringsorganisatie, waarbij hij zich opnieuw uitspreekt over de ontvankelijkheid en volledigheid van de aangepaste aanvraag tot subsidiëring.
De Vlaamse Regering spreekt zich, uiterlijk op 30 november van het jaar waarop de subsidie betrekking heeft uit over de aanvraag tot subsidiëring. De Vlaamse Regering houdt bij dat besluit rekening met haar besluit over het voorstel van subsidiëringsprogramma en met de beschikbare begrotingskredieten. Ze kan op basis van de intussen verkregen informatie en verslagen, vermeld in artikel 138, verrekenen wat te veel of te weinig werd uitbetaald in de voorgaande jaren.
```

### flemish-vlarebo-2007 p-25f01f101b82cc522e5f68f3 (context by lk-e6d5c068-3106-4719-9568-c5644b2c97ae)

```text
Voor de start van het transport, vermeld in artikel artikel 173/1, §1, tweede lid, meldt de uitvoerder van de werken het transport van de bodemmaterialen aan de erkende bodembeheerorganisatie. De melding bevat al de volgende gegevens :
1° de identiteit van de uitvoerder van de werken;
2° de identiteit van de vervoerder;
3° de datum van transport van de bodemmaterialen;
4° de plaats van oorsprong van de bodemmaterialen;
5° de plaats van bestemming van de bodemmaterialen;
6° de totale hoeveelheid bodemmaterialen waarop de melding betrekking heeft.
Na de uitvoering van de werken meldt de uitvoerder van de werken de hoeveelheid geleverde bodemmaterialen aan de erkende bodembeheerorganisatie.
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

### flemish-vlarebo-2007 p-ad2be6bda46edb4cf14b8688 (context by lk-f5dd9441-ad12-4822-bb2e-a4a05cc4610c)

```text
Een bodemsaneringsorganisatie kan erkend worden door de Vlaamse Regering als ze voldoet aan de voorwaarden van het Bodemdecreet, en aan de volgende aanvullende erkenningsvoorwaarden :
1° een bodemsaneringsorganisatie is opgericht als vereniging zonder winstgevend doel overeenkomstig het Wetboek van vennootschappen en verenigingen;
2° een bodemsaneringsorganisatie heeft als statutair doel de uitvoering van de opdrachten, vermeld in artikelen 96 en 97 van het Bodemdecreet;
3° de bestuurders van de bodemsaneringsorganisatie en de personen die de bodemsaneringsorganisatie kunnen verbinden, hebben hun burgerlijke en politieke rechten.
```

