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
  "seconds": 11.4,
  "detail": "run by the remote factory executor at 60c612fabdb90150ba0753dd4417eee0e5577a59"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.6,
  "detail": "run by the remote factory executor at 60c612fabdb90150ba0753dd4417eee0e5577a59"
 }
]
```

## lk-03c73054-b254-4a14-9f52-0586554de9b8

- inputSha256: `b61ae093890e20c2f394dc38aa6c3cc34202b65149d114b18f61b70a861cf123`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-6b93488bc81c3c62bd231477 (context), flemish-energy-decree-2009/p-fa215434f7a22546548cb14f (cited), flemish-energy-decree-2009/p-30005bc1234bcf7ec76f045a (context)

```json
{"schemaVersion":"1.1.0","id":"lk-03c73054-b254-4a14-9f52-0586554de9b8","kind":"obligation","title":"Prior regulator approval for shared network operating company","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-fa215434f7a22546548cb14f","versionId":"1507312","versionStart":"2025-01-01","quote":"Als een distributienetbeheerder voor de exploitatie van het distributienet, activiteiten inzake databeheer en de uitvoering van openbaredienstverplichtingen een beroep wil doen op een werkmaatschappij, moet voorafgaandelijk toestemming verkregen worden van de Vlaamse Nutsregulator."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-fa215434f7a22546548cb14f","versionId":"1507312","versionStart":"2025-01-01","quote":"De distributienetbeheerders kunnen op elk moment maar op één gezamenlijke werkmaatschappij een beroep doen gedurende een door de Vlaamse Nutsregulator aanvaarde periode. Die periode is voor iedere afzonderlijke distributienetbeheerder niet langer dan de duur van de aanwijzing van die distributienetbeheerder, maar is hernieuwbaar na afloop van die termijn."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-fa215434f7a22546548cb14f","versionId":"1507312","versionStart":"2025-01-01","quote":"De Vlaamse Regering bepaalt, na advies van de Vlaamse Nutsregulator, de nadere voorwaarden waaraan de distributienetbeheerder en de werkmaatschappij waarop ze een beroep wil doen, moeten voldoen. Die voorwaarden hebben in ieder geval betrekking op de voorwaarden, vermeld in artikel 4.1.4, § 2, en de (mede)zeggenschap van de distributienetbeheerder over de werkmaatschappij."},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-fa215434f7a22546548cb14f","versionId":"1507312","versionStart":"2025-01-01","quote":"De Vlaamse Nutsregulator geeft haar toestemming, zoals vermeld in het eerste lid, als zij van mening is dat de werkmaatschappij voldoet aan de voorwaarden die opgelegd zijn ter uitvoering van het vorige lid en aan de voorwaarden, vermeld in de artikelen 4.1.7 tot en met artikel 4.1.8/1."},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-fa215434f7a22546548cb14f","versionId":"1507312","versionStart":"2025-01-01","quote":"De Vlaamse Regering bepaalt de termijn waarbinnen de toestemming van de Vlaamse Nutsregulator moet worden gevraagd en de procedure voor het onderzoek en het verlenen van de toestemming."},{"id":"e6","sourceId":"flemish-energy-decree-2009","passageId":"p-fa215434f7a22546548cb14f","versionId":"1507312","versionStart":"2025-01-01","quote":"De Vlaamse Nutsregulator kan haar toestemming, vermeld in het eerste lid, intrekken wanneer zij van oordeel is dat niet langer voldaan is aan de voorwaarden ter uitvoering van het derde lid of aan de voorwaarden, vermeld in artikel 4.1.7 tot en met 4.1.8/1."}],"actor":{"text":"Distribution network operators and Flemish Utilities Regulator","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"action":{"text":"Obtain prior regulator consent before using operating company for network operation, data management and public-service obligations; use only one shared operating company at a time; consent may be withdrawn when conditions cease to be met.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"timing":[{"text":"Approved period no longer than individual operator designation; renewable.","evidenceIds":["e1","e2","e3","e4","e5","e6"]}],"limitations":["Article 4.1.5. assigned blocks 1–6. Verify cross-referenced provisions, actual implementing rules, operative version and actor classification. Historical dates and monetary amounts are not verified current entitlements or sanctions. Delegated authority is not automatic permission.","Archived wording only; independent legal review required. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-1227c62a-c6a1-4ad5-8109-e0618546e327

- inputSha256: `ccf01f87870766553cd6db8f835f40b4146575cfbccfaa3fe82997a1a56fb88b`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-8f59e1d969695e84931599d6 (context), flemish-energy-decree-2009/p-821cde95edd32b050da68657 (cited), flemish-energy-decree-2009/p-f0e8b18df85f5b378bf72b36 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-1227c62a-c6a1-4ad5-8109-e0618546e327","kind":"financial","title":"Purchase of injected electricity from small decentralised installations","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-821cde95edd32b050da68657","versionId":"1421904","versionStart":"2021-03-24","quote":"Voor decentrale productie-installaties met een maximaal AC-vermogen van 10 kVA die geïnstalleerd worden vanaf 1 januari 2021 moet de elektrische productie die geïnjecteerd wordt op het distributienet worden opgekocht."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-821cde95edd32b050da68657","versionId":"1421904","versionStart":"2021-03-24","quote":"Voor decentrale productie-installaties met een maximaal AC-vermogen van 10 kVA die voor 1 januari 2021 werden geïnstalleerd en waarvoor een digitale meter is geplaatst, moet de elektrische productie die geïnjecteerd wordt op het distributienet, worden opgekocht."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-821cde95edd32b050da68657","versionId":"1421904","versionStart":"2021-03-24","quote":"De Vlaamse Regering bepaalt de nadere modaliteiten, en wie tegen welke minimumvergoeding moet opkopen."}],"actor":{"text":"Purchaser to be specified by the Flemish Government","evidenceIds":["e1","e2","e3"]},"action":{"text":"Purchase electricity produced by the covered decentralised installations and injected into the distribution network.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Maximum AC capacity 10 kVA; installed from 1 January 2021, or installed before that date with a digital meter.","evidenceIds":["e1","e2","e3"]}],"quantities":[{"text":"Maximum AC capacity 10 kVA.","evidenceIds":["e1","e2","e3"]}],"limitations":["Article 15.3.5/13. Verify delegated purchasing party, minimum compensation, modalities and operative version; do not infer a guaranteed current tariff.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-154f787d-2b46-4c3a-a0b5-c3057dc6751b

- inputSha256: `05633d007bbe877c9ddc63d627a20425d41d57b23b5dfbe10b18f0c4632bfdc6`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-5c5c3d44afc3635b8db3651c (context), flemish-energy-decree-2009/p-d5c82ed5fd442602084840ce (cited), flemish-energy-decree-2009/p-f68f775fc1403a16980687f1 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-154f787d-2b46-4c3a-a0b5-c3057dc6751b","kind":"financial","title":"Protected residential customer levy reduction","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-d5c82ed5fd442602084840ce","versionId":"1327750","versionStart":"2018-01-01","quote":"Het tarief, vermeld in artikel 14.1.2, 1°, van dit decreet, wordt verminderd tot 0,00 euro als residentiële afnemer, vermeld in artikel 14.1.1, § 2, een beschermde afnemer is als vermeld in artikel 1.1.1, § 2, 7°, van het Energiebesluit van 19 november 2010."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-d5c82ed5fd442602084840ce","versionId":"1327750","versionStart":"2018-01-01","quote":"Deze vermindering wordt toegepast pro rata temporis voor de periode dat de afnemer of het afnamepunt tot de categorieën, vermeld in het eerste lid, behoort."}],"actor":{"text":"Authority or collector applying article 14.1.2 point 1 tariff","evidenceIds":["e1","e2"]},"action":{"text":"Reduce the specified tariff to EUR 0 for qualifying protected residential customer, prorated for qualifying period.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Residential customer under article 14.1.1 §2 and protected customer under Energy Order of 19 November 2010.","evidenceIds":["e1","e2"]}],"timing":[{"text":"Pro rata temporis for qualifying period.","evidenceIds":["e1","e2"]}],"quantities":[{"text":"EUR 0 specified tariff.","evidenceIds":["e1","e2"]}],"limitations":["Article 14.1.3/1. Not an exemption from all energy charges; verify referenced definitions and current tariff.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-193dbcea-9f4b-4825-8e02-afc781f8da15

- inputSha256: `2b692f12408bd8b06c20374d928ac002f39becc73ac451881a3ad7333caf1a78`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-b0d8a27097b5c488699aacb5 (context), flemish-energy-decree-2009/p-df7bd9f546d80b2727483208 (cited), flemish-energy-decree-2009/p-cea414bdd86ab9f6363d5af7 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-193dbcea-9f4b-4825-8e02-afc781f8da15","kind":"reference","title":"Operating conditions for thermal networks and central sources","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-df7bd9f546d80b2727483208","versionId":"1409314","versionStart":"2020-12-05","quote":"§ 2. De Vlaamse Regering kan de voorwaarden bepalen waaraan de koude- of warmtenetbeheerder of de beheerder van een centrale bron, die verschillende gebouwen of verschillende verbruikers binnen één gebouw bedient, moet voldoen om een dergelijk warmte- of koudenet of een bron te mogen uitbaten."}],"actor":{"text":"Flemish Government","evidenceIds":["e1"]},"action":{"text":"May set conditions for operation by heating/cooling network operators and central-source managers serving multiple buildings or multiple consumers in one building.","evidenceIds":["e1"]},"limitations":["Article 4/1.2.2 §2. Verify implementing conditions and network classification.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-1f24c4e7-c06c-4c1a-aa1c-f20b20238f63

- inputSha256: `521d6a46f3cbaf81b6c9143e45bb0e7f334f9cac6592648a9681f778d2d7a093`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-4b3641c70424770fe35bb2d6 (context), flemish-energy-decree-2009/p-f19bbe04f3a608980dd66e0b (cited), flemish-energy-decree-2009/p-087d19dd62d67cb0224086aa (context)

```json
{"schemaVersion":"1.1.0","id":"lk-1f24c4e7-c06c-4c1a-aa1c-f20b20238f63","kind":"obligation","title":"Public-domain authorisation for electricity and gas infrastructure","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-f19bbe04f3a608980dd66e0b","versionId":"1445181","versionStart":"2022-04-09","versionEnd":"2999-12-31","quote":"§ 1. De netbeheerder heeft het recht het openbaar domein en de gemeentewegen te gebruiken voor de aanleg en het onderhoud van aardgasleidingen en elektrische lijnen boven of onder het openbaar domein, de gemeentewegen, en de bijbehorende uitrustingen, als hij over een voorafgaandelijke domeintoelating van de domeinbeheerder beschikt. Daarbij gelden de voorwaarden die de domeinbeheerder nuttig acht bij de verlening van de domeintoelating."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-f19bbe04f3a608980dd66e0b","versionId":"1445181","versionStart":"2022-04-09","versionEnd":"2999-12-31","quote":"In afwijking van het eerste lid en onverminderd de bepalingen van artikel 4.1.28 hebben de netbeheerders, waarvan de gemeenten enerzijds geheel of gedeeltelijk en anderzijds rechtstreeks of onrechtstreeks aandeelhouder zijn, het recht om op het openbaar domein en de gemeentewegen die beheerd worden door een van hun deelnemende gemeenten, distributienetten aan te leggen, te onderhouden en uit te baten."}],"actor":{"text":"Network operator","evidenceIds":["e1","e2"]},"action":{"text":"Obtain prior public-domain authorisation from the domain manager for use of public domain and municipal roads for laying and maintaining the relevant infrastructure; comply with its conditions.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Electricity lines, gas pipes and associated equipment over or under the public domain or municipal roads.","evidenceIds":["e1","e2"]}],"exceptions":[{"text":"Specified municipally owned network operators have the stated right on participating municipalities' public domain and roads, without prejudice to article 4.1.28.","evidenceIds":["e1","e2"]}],"timing":[{"text":"Before use, where authorisation required.","evidenceIds":["e1","e2"]}],"limitations":["Article 4.1.27 §1. Verify municipal ownership and article 4.1.28. Not a substitute for traffic, excavation or other permits.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-9ca97270-1a78-4711-9ae3-41151a142601

- inputSha256: `b6ad42a31343ef3c754960c610611a52f5b3c6816572d27e3867001aed6a9bf1`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-015ba4ef1d176127ac39f763 (context), flemish-energy-decree-2009/p-5aa63f91c8be656eba039dbe (cited), flemish-energy-decree-2009/p-fbcebeb72d3b93d14c0af064 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-9ca97270-1a78-4711-9ae3-41151a142601","kind":"reference","title":"One-time retrospective prosumer tariff adjustment","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-5aa63f91c8be656eba039dbe","versionId":"1507483","versionStart":"2025-01-01","quote":"In afwijking van artikel 4.1.30, § 4, kan de Vlaamse Nutsregulator eenmalig de tariefmethodologie en de elektriciteitsdistributietarieven met terugwerkende kracht aanpassen om te verhinderen dat aan prosumenten tweemaal elektriciteits- distributienettarieven worden aangerekend voor hetzelfde gebruik van het elektriciteitsdistributienet, zoals is ontstaan als gevolg van arrest nr. 5/2021 van 14 januari 2021 van het Grondwettelijk Hof."}],"actor":{"text":"Flemish Utilities Regulator","evidenceIds":["e1"]},"action":{"text":"May adjust tariff methodology and electricity distribution tariffs once retrospectively to prevent duplicate charging of prosumers for same network usage arising from specified Constitutional Court judgment.","evidenceIds":["e1"]},"limitations":["Article 15.3.5/23. assigned blocks 1–1. Verify cross-referenced provisions, actual implementing rules, operative version and actor classification. Historical dates and monetary amounts are not verified current entitlements or sanctions. Delegated authority is not automatic permission.","Archived wording only; independent legal review required. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-ad6cb7da-2cb3-4f2e-b6e9-18943583a520

- inputSha256: `1f58ff1f2a6cf6982858fffe6418f096d75eef7ac86e8c793e6014701a0c7374`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-27025aab56b416d18e7fb364 (context), flemish-energy-decree-2009/p-a8962c1549b1c1b6dba399c4 (cited), flemish-energy-decree-2009/p-00b4e3e3c07c4334ba62850b (context)

```json
{"schemaVersion":"1.1.0","id":"lk-ad6cb7da-2cb3-4f2e-b6e9-18943583a520","kind":"reference","title":"Potential scope of thermal network technical regulations","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-a8962c1549b1c1b6dba399c4","versionId":"1507384","versionStart":"2025-01-01","quote":"§ 2. Het technisch reglement, vermeld in paragraaf 1, kan voor het beheer van, de toegang tot en de aansluiting op het net onder meer de volgende bepalingen bevatten:"},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-a8962c1549b1c1b6dba399c4","versionId":"1507384","versionStart":"2025-01-01","quote":"1° de technische en operationele regels die verbonden zijn aan de taken die behoren tot het beheer van het warmte- of koudenet, vermeld in artikel 4/1.1.1;"},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-a8962c1549b1c1b6dba399c4","versionId":"1507384","versionStart":"2025-01-01","quote":"2° de verplichtingen die opgelegd zijn aan warmte- of koudeproducenten, warmte- of koudeleveranciers, tussenpersonen bij de levering van thermische energie, afnemers van thermische energie, eindgebruikers van thermische energie, aanvragers van toegang tot het warmte- of koudenet en aanvragers van een aansluiting op het warmte- of koudenet, om de warmte- of koudenetbeheerder in staat te stellen zijn warmte- of koudenet zo kwaliteitsvol mogelijk te beheren, inclusief de vereisten die opgelegd zijn aan iedere warmte- of koudeleverancier in het Vlaamse Gewest;"},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-a8962c1549b1c1b6dba399c4","versionId":"1507384","versionStart":"2025-01-01","quote":"3° de regels voor de uitwisseling van gegevens tussen de warmte- of koudebeheerders, de warmte- of koudeproducenten, de warmte- of koudeleveranciers, en de tussenpersonen bij de levering van thermische energie, afnemers van thermische energie, eindgebruikers van thermische energie;"},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-a8962c1549b1c1b6dba399c4","versionId":"1507384","versionStart":"2025-01-01","quote":"4° de regels die opgelegd zijn aan warmte- of koudeleveranciers, tussenpersonen bij de levering van thermische energie en warmte- of koudenetbeheerders bij klantenwissels, verhuizing, bewoning naar een nieuwe of verzegelde woning, verzegeling, afsluiting, de beëindiging van een leveringscontract, de opname en rechtzetting van meterstanden en de allocatie en reconciliatie, inclusief de financiële verrekeningen;"},{"id":"e6","sourceId":"flemish-energy-decree-2009","passageId":"p-a8962c1549b1c1b6dba399c4","versionId":"1507384","versionStart":"2025-01-01","quote":"5° de eventuele technische uitvoeringsregels bij openbaredienstverplichtingen die opgelegd zijn aan warmte- of koudeleveranciers, tussenpersonen bij de levering van thermische energie of warmte- of koudenetbeheerders op grond van dit decreet;"},{"id":"e7","sourceId":"flemish-energy-decree-2009","passageId":"p-a8962c1549b1c1b6dba399c4","versionId":"1507384","versionStart":"2025-01-01","quote":"6° de informatieverplichtingen of de voorafgaande goedkeuring door de Vlaamse Nutsregulator van de operationele regels, de algemene voorwaarden, de typeovereenkomsten, de formulieren en de procedures die gebruikt worden door de warmte- of koudenetbeheerder ten aanzien van warmte- of koudeleveranciers , tussenpersonen bij de levering van thermische energie, afnemers van thermische energie en eindgebruikers van thermische energie;"},{"id":"e8","sourceId":"flemish-energy-decree-2009","passageId":"p-a8962c1549b1c1b6dba399c4","versionId":"1507384","versionStart":"2025-01-01","quote":"7° de prioriteit die in voorkomend geval moet worden gegeven aan kwalitatieve warmte-krachtinstallaties en aan productie-installaties van groene warmte;"},{"id":"e9","sourceId":"flemish-energy-decree-2009","passageId":"p-a8962c1549b1c1b6dba399c4","versionId":"1507384","versionStart":"2025-01-01","quote":"8° de verplichting voor de warmte- of koudenetbeheerders om informatie te verstrekken aan de Vlaamse Nutsregulator over de beoordeling die ze uitvoeren van het potentieel voor energie-efficiëntie van hun netinfrastructuur, in het bijzonder wat betreft vervoer van thermische energie, beheer van de belasting van het net en interoperabiliteit, en de aansluiting op installaties voor energieopwekking, inclusief de toegangsmogelijkheden voor micro-energiegeneratoren."}],"actor":{"text":"Thermal network technical regulation authority","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9"]},"action":{"text":"May regulate operation, access, connection, participant duties, data exchange, customer switching, relocation, disconnection, metering, financial reconciliation, public-service implementation, approvals, renewable priorities and energy-efficiency assessment information.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9"]},"limitations":["Article 4/1.2.1. assigned blocks 2–10. Verify cross-referenced provisions, actual implementing rules, operative version and actor classification. Historical dates and monetary amounts are not verified current entitlements or sanctions. Delegated authority is not automatic permission.","Archived wording only; independent legal review required. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-e9e06266-e622-4a52-b96e-993ac94811d4

- inputSha256: `3bdd6eee7759d5dbf49195580c92f432d1f128a6db9205c1c1659e57106b643d`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-88fec79c126d4067b2ab0698 (context), flemish-energy-decree-2009/p-94fc74ad615e1ffd5babb4de (cited), flemish-energy-decree-2009/p-ce2a8618d10b490e1e705739 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e9e06266-e622-4a52-b96e-993ac94811d4","kind":"deadline","title":"Periodic storage consultation and phase-out","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-94fc74ad615e1ffd5babb4de","versionId":"1507315","versionStart":"2025-01-01","quote":"§ 2. De Vlaamse Nutsregulator houdt regelmatig en minstens elke vijf jaar een openbare raadpleging over de bestaande elektriciteitsopslagfaciliteiten van de netbeheerder om de potentiële beschikbaarheid en belangstelling om in dergelijke faciliteiten te investeren, te evalueren. Als uit die openbare raadpleging blijkt dat derde partijen in staat zijn dergelijke installaties op een kosteneffectieve manier te bezitten, te ontwikkelen, te exploiteren of te beheren, ziet de Vlaamse Nutsregulator erop toe dat die activiteiten van de netbeheerders in dit verband binnen achttien maanden worden uitgefaseerd."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-94fc74ad615e1ffd5babb4de","versionId":"1507315","versionStart":"2025-01-01","quote":"De Vlaamse Nutsregulator kan toestaan dat de netbeheerders een redelijke vergoeding ontvangen zodat ze de restwaarde van hun investering in die elektriciteitsopslagfaciliteiten kunnen terugverdienen."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-94fc74ad615e1ffd5babb4de","versionId":"1507315","versionStart":"2025-01-01","quote":"Het eerste en het tweede lid zijn niet van toepassing op volledig geïntegreerde netwerkcomponenten of gedurende de gebruikelijke afschrijvingsperiode van nieuwe elektriciteitsopslagfaciliteiten als het over batterijen gaat waarbij een definitieve investeringsbeslissing vóór 4 juli 2019 is genomen, op voorwaarde dat dergelijke batterijopslagfaciliteiten aan al de volgende voorwaarden voldoen:"},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-94fc74ad615e1ffd5babb4de","versionId":"1507315","versionStart":"2025-01-01","quote":"1° de batterijopslagfaciliteiten zijn uiterlijk twee jaar na de voormelde investeringsbeslissing met het netwerk verbonden;"},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-94fc74ad615e1ffd5babb4de","versionId":"1507315","versionStart":"2025-01-01","quote":"2° de batterijopslagfaciliteiten zijn volledig in het distributiesysteem geïntegreerd;"},{"id":"e6","sourceId":"flemish-energy-decree-2009","passageId":"p-94fc74ad615e1ffd5babb4de","versionId":"1507315","versionStart":"2025-01-01","quote":"3° de batterijopslagfaciliteiten worden uitsluitend gebruikt om de veiligheid van het netwerk reactief onmiddellijk te herstellen in geval van noodgevallen, als een dergelijke herstelmaatregel onmiddellijk van kracht wordt en wordt beëindigd zodra reguliere redispatching in staat is het probleem op te lossen;"},{"id":"e7","sourceId":"flemish-energy-decree-2009","passageId":"p-94fc74ad615e1ffd5babb4de","versionId":"1507315","versionStart":"2025-01-01","quote":"4° de batterijopslagfaciliteiten worden niet gebruikt om elektriciteit te kopen of te verkopen op de elektriciteitsmarkt of de markt voor lokale congestie, met inbegrip van balanceringsmarkten."}],"actor":{"text":"Flemish Utilities Regulator and network operator","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]},"action":{"text":"Conduct public consultation on existing network operator storage facilities; where third parties can provide facilities cost-effectively, regulator ensures phase-out of operator activities within stated period.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]},"exceptions":[{"text":"Fully integrated network components and qualifying batteries with definitive investment decision before 4 July 2019 during normal depreciation period excluded, subject to listed cumulative conditions; reasonable residual-value compensation may be permitted.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]}],"timing":[{"text":"Consult regularly and at least every five years; phase out within 18 months where condition met.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]}],"limitations":["Article 4.1.8/1/1 §2. Verify all battery transition criteria and regulatory decisions.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-energy-decree-2009 p-6b93488bc81c3c62bd231477 (context by lk-03c73054-b254-4a14-9f52-0586554de9b8)

```text
§ 4. De voorwaarden en gevallen waarin kan of moet worden overgegaan tot wijziging van de aanwijzing of beëindiging van de aanwijzing van de netbeheerder, vermeld in § 1, 2°, bepalen onder meer dat de aanwijzing van de netbeheerder eindigt bij faillissement, ontbinding of fusie en dat de Vlaamse Nutsregulator de aanwijzing van een netbeheerder kan herroepen, op voorwaarde dat die werd gehoord of naar behoren werd opgeroepen, bij :
1° een significante wijziging in het aandeelhouderschap van de netbeheerder of de werkmaatschappij waarop de netbeheerder een beroep doet, die de onafhankelijkheid van het beheer van het net of de activiteiten inzake databeheer in kwestie in gevaar zou kunnen brengen;
2° een grove tekortkoming van de netbeheerder of de werkmaatschappij waarop hij een beroep doet, met betrekking tot de verplichtingen krachtens dit decreet of de uitvoeringsbepalingen ervan.
3° een grove tekortkoming met betrekking tot de naleving van de algemene verordening gegevensbescherming.
```

### flemish-energy-decree-2009 p-fa215434f7a22546548cb14f (cited by lk-03c73054-b254-4a14-9f52-0586554de9b8)

```text
Als een distributienetbeheerder voor de exploitatie van het distributienet, activiteiten inzake databeheer en de uitvoering van openbaredienstverplichtingen een beroep wil doen op een werkmaatschappij, moet voorafgaandelijk toestemming verkregen worden van de Vlaamse Nutsregulator.
De distributienetbeheerders kunnen op elk moment maar op één gezamenlijke werkmaatschappij een beroep doen gedurende een door de Vlaamse Nutsregulator aanvaarde periode. Die periode is voor iedere afzonderlijke distributienetbeheerder niet langer dan de duur van de aanwijzing van die distributienetbeheerder, maar is hernieuwbaar na afloop van die termijn.
De Vlaamse Regering bepaalt, na advies van de Vlaamse Nutsregulator, de nadere voorwaarden waaraan de distributienetbeheerder en de werkmaatschappij waarop ze een beroep wil doen, moeten voldoen. Die voorwaarden hebben in ieder geval betrekking op de voorwaarden, vermeld in artikel 4.1.4, § 2, en de (mede)zeggenschap van de distributienetbeheerder over de werkmaatschappij.
De Vlaamse Nutsregulator geeft haar toestemming, zoals vermeld in het eerste lid, als zij van mening is dat de werkmaatschappij voldoet aan de voorwaarden die opgelegd zijn ter uitvoering van het vorige lid en aan de voorwaarden, vermeld in de artikelen 4.1.7 tot en met artikel 4.1.8/1.
De Vlaamse Regering bepaalt de termijn waarbinnen de toestemming van de Vlaamse Nutsregulator moet worden gevraagd en de procedure voor het onderzoek en het verlenen van de toestemming.
De Vlaamse Nutsregulator kan haar toestemming, vermeld in het eerste lid, intrekken wanneer zij van oordeel is dat niet langer voldaan is aan de voorwaarden ter uitvoering van het derde lid of aan de voorwaarden, vermeld in artikel 4.1.7 tot en met 4.1.8/1.
```

### flemish-energy-decree-2009 p-30005bc1234bcf7ec76f045a (context by lk-03c73054-b254-4a14-9f52-0586554de9b8)

```text
De netbeheerder zorgt met eigen personeel en middelen of via een werkmaatschappij voor de voorbereiding van de beslissingen over de volgende strategische en vertrouwelijke aangelegenheden voor het netbeheer:
1° de exploitatie, het onderhoud en de ontwikkeling van het distributienet of het plaatselijk vervoernet van elektriciteit;
2° de toegang tot het distributienet of het plaatselijk vervoernet van elektriciteit, de aansluiting en aansluitingsvoorwaarden, de technische voorwaarden en de tarieven;
3° de boekhouding met betrekking tot het netbeheer;
4° de uitbesteding van de werkzaamheden voor de aansluiting, het netbeheer en meterbeheer.
De netbeheerder en zijn werkmaatschappij kunnen geen beroep doen op producenten, invoerders van buitenlands aardgas, aggregatoren, dienstverleners van flexibiliteit, evenwichtsverantwoordelijken, leveranciers of tussenpersonen of op ondernemingen die ermee verbonden of geassocieerd zijn, voor de uitvoering van de beslissingen over de volgende strategische en vertrouwelijke aangelegenheden voor het netbeheer:
1° contacten met de in aanmerking komende afnemers over de toegang tot het distributienet of het plaatselijk vervoernet van elektriciteit, de aansluitingsvoorwaarden, de technische voorwaarden en de tarieven;
2° de boekhouding met betrekking tot het netbeheer.
De Vlaamse Regering kan, na advies van de Vlaamse Nutsregulator, bepalen welke aanvullende aangelegenheden als strategisch en vertrouwelijk worden beschouwd in de zin van het eerste of tweede lid.
In afwijking van het eerste lid, kan de Vlaamse Regering de nadere voorwaarden bepalen waaronder de netbeheerder voor de uitoefening van zijn taken, vermeld in het eerste lid, toch een beroep kan doen op derden, met uitzondering van producenten, invoerders van buitenlands aardgas, leveranciers of tussenpersonen, bedrijven die als kerntaak het verwerken van data hebben of op ondernemingen die met die ondernemingen verbonden of geassocieerd zijn.
```

### flemish-energy-decree-2009 p-8f59e1d969695e84931599d6 (context by lk-1227c62a-c6a1-4ad5-8109-e0618546e327)

```text
§ 2. In afwijking van artikel 11.1.6/1, § 1, tweede lid, beschikken verslaggevers over een termijn tot en met 30 juni 2017 om de mandaten, functies of activiteiten die tot de onverenigbaarheid, vermeld in artikel 11.1.6/1, § 1, tweede lid, aanleiding geven neer te leggen, en om desgevallend hun statuten aan te passen. Als de verslaggever nalaat de onverenigbare mandaten of functies neer te leggen, dan kan het VEKA de erkenning intrekken.
```

### flemish-energy-decree-2009 p-821cde95edd32b050da68657 (cited by lk-1227c62a-c6a1-4ad5-8109-e0618546e327)

```text
Voor decentrale productie-installaties met een maximaal AC-vermogen van 10 kVA die geïnstalleerd worden vanaf 1 januari 2021 moet de elektrische productie die geïnjecteerd wordt op het distributienet worden opgekocht.
Voor decentrale productie-installaties met een maximaal AC-vermogen van 10 kVA die voor 1 januari 2021 werden geïnstalleerd en waarvoor een digitale meter is geplaatst, moet de elektrische productie die geïnjecteerd wordt op het distributienet, worden opgekocht.
De Vlaamse Regering bepaalt de nadere modaliteiten, en wie tegen welke minimumvergoeding moet opkopen.
```

### flemish-energy-decree-2009 p-f0e8b18df85f5b378bf72b36 (context by lk-1227c62a-c6a1-4ad5-8109-e0618546e327)

```text
§ 1. De Vlaamse Regering kan een steunprogramma opstellen ter ondersteuning van de energetische renovatie van niet-energiezuinige woningen of wooneenheden met tegemoetkomingen ten voordele van nieuwe eigenaars van die woningen of wooneenheden.
Deze tegemoetkoming kan de vorm aannemen van een rentesubsidie.
De Vlaamse Regering kan de procedure voor aanvraag en toekenning bepalen.
```

### flemish-energy-decree-2009 p-5c5c3d44afc3635b8db3651c (context by lk-154f787d-2b46-4c3a-a0b5-c3057dc6751b)

```text
De heffing, vermeld in dit hoofdstuk, wordt van rechtswege met ingang van heffingsjaar 2019 jaarlijks op 1 januari geïndexeerd door het tarief, vermeld in artikel 14.1.2, te vermenigvuldigen met het indexcijfer van de consumptieprijzen, vastgesteld voor de maand oktober van het vorige heffingsjaar, en te delen door het indexcijfer van de consumptieprijzen, vastgesteld voor de maand december van het jaar 2017.
```

### flemish-energy-decree-2009 p-d5c82ed5fd442602084840ce (cited by lk-154f787d-2b46-4c3a-a0b5-c3057dc6751b)

```text
Het tarief, vermeld in artikel 14.1.2, 1°, van dit decreet, wordt verminderd tot 0,00 euro als residentiële afnemer, vermeld in artikel 14.1.1, § 2, een beschermde afnemer is als vermeld in artikel 1.1.1, § 2, 7°, van het Energiebesluit van 19 november 2010.
Deze vermindering wordt toegepast pro rata temporis voor de periode dat de afnemer of het afnamepunt tot de categorieën, vermeld in het eerste lid, behoort.
```

### flemish-energy-decree-2009 p-f68f775fc1403a16980687f1 (context by lk-154f787d-2b46-4c3a-a0b5-c3057dc6751b)

```text
§ 1. De Vlaamse Regering kan nadere regels bepalen betreffende de procedure en de modaliteiten voor de vordering van de heffing door de toegangshouder, de betaling van de geïnde bedragen aan het Energiefonds en de invordering. Ze bepaalt welke informatie aan de Vlaamse Belastingdienst moet worden meegedeeld en de inlichtingen die nodig zijn voor de controle en de invordering van de heffing.
```

### flemish-energy-decree-2009 p-b0d8a27097b5c488699aacb5 (context by lk-193dbcea-9f4b-4825-8e02-afc781f8da15)

```text
§ 1. Als de verwarming, de koeling of de warmwatervoorziening van een gebouw geleverd wordt door een warmte- of koudenet of door een centrale bron die verschillende gebouwen bedient, wordt een warmtemeter of een warmwatermeter geïnstalleerd bij de warmtewisselaar of het leveringspunt. De Vlaamse Regering kan de voorwaarden en de nadere regels bepalen voor de verwarming, de koeling of de warmwatervoorziening van een gebouw door een warmte- of koudenet of door een centrale bron die verschillende gebouwen bedient.
```

### flemish-energy-decree-2009 p-df7bd9f546d80b2727483208 (cited by lk-193dbcea-9f4b-4825-8e02-afc781f8da15)

```text
§ 2. De Vlaamse Regering kan de voorwaarden bepalen waaraan de koude- of warmtenetbeheerder of de beheerder van een centrale bron, die verschillende gebouwen of verschillende verbruikers binnen één gebouw bedient, moet voldoen om een dergelijk warmte- of koudenet of een bron te mogen uitbaten.
```

### flemish-energy-decree-2009 p-cea414bdd86ab9f6363d5af7 (context by lk-193dbcea-9f4b-4825-8e02-afc781f8da15)

```text
§ 3. De warmte- of koudenetbeheerder of de beheerder van een centrale bron die verschillende gebouwen of verschillende verbruikers binnen één gebouw bedient, zorgt ervoor dat in appartementsgebouwen en multifunctionele gebouwen met een centrale verwarmings- of koelingsbron of met levering vanuit zijn warmte- of koudenet of zijn centrale bron individuele verbruiksmeters geïnstalleerd worden om het warmte- of koelingsverbruik of het warmwaterverbruik voor iedere eenheid te meten.
De Vlaamse Regering kan uitzonderingen bepalen voor multifunctionele gebouwen en voor de gevallen waarin het technisch niet haalbaar of niet kostenefficiënt is om een dergelijke meter te installeren. De Vlaamse Regering bepaalt aan welke voorwaarden de meters moeten voldoen. De partijen die via dit decreet en de uitvoeringsbesluiten ervan toegang krijgen tot de gegevens van de meters, zorgen ervoor dat de dataveiligheid op elk moment gegarandeerd wordt en dat voldaan wordt aan de de regelgeving over de bescherming van natuurlijke personen bij de verwerking van persoonsgegevens.
De Vlaamse Regering bepaalt nadere regels voor de transparante en accurate berekening van het individuele verbruik en voor de verdeling van de kosten van het thermische of warmwaterverbruik voor:
1° warm water voor huishoudelijk gebruik;
2° warmte uit de installatie van het gebouw voor de verwarming van de gemeenschappelijke ruimten, wanneer trappenhuizen en gangen voorzien zijn van radiatoren;
3° de verwarming of koeling van appartementen.
```

### flemish-energy-decree-2009 p-4b3641c70424770fe35bb2d6 (context by lk-1f24c4e7-c06c-4c1a-aa1c-f20b20238f63)

```text
Met uitzondering van de uitoefening van de rechten, vermeld in artikel 4.1.23, § 3/1, kan de uitoefening door de netbeheerder van de rechten, vermeld in artikel 4.1.23, de eigenaar, pachter, domeinbeheerder of de houder van een zakelijk recht op het bewuste onroerend goed niet hinderen in zijn recht van omheinen, afbreken, verbouwen, herstellen of bouwen.
Als de eigenaar, pachter, domeinbeheerder of houder van een zakelijk recht een dergelijk recht, als vermeld in het eerste lid, wil uitoefenen, dan moet de netbeheerder de ondergrondse lijnen of leidingen, de bovengrondse lijnen en de steunen die geplaatst zijn op de onbebouwde grond, wegnemen, verplaatsen of aanpassen, voor zover deze de uitvoering van de rechten, vermeld in het eerste lid, hinderen. De eigenaar, pachter, domeinbeheerder of de houder van een zakelijk recht op het bewuste onroerend goed bezorgt de betrokken netbeheerder dat verzoek minstens zes maanden voor de geplande start van de werken.
De kosten voor het wegnemen, verplaatsen of aanpassen zijn ten laste van de betrokken netbeheerder.
De betrokken netbeheerder kan die kosten terugvorderen van respectievelijk de eigenaar, pachter, domeinbeheerder of van de houder van een zakelijk recht als die nog niet gestart is met de werken binnen een termijn van drie jaar na het verzoek tot wegneming, verplaatsing of aanpassing.
```

### flemish-energy-decree-2009 p-f19bbe04f3a608980dd66e0b (cited by lk-1f24c4e7-c06c-4c1a-aa1c-f20b20238f63)

```text
§ 1. De netbeheerder heeft het recht het openbaar domein en de gemeentewegen te gebruiken voor de aanleg en het onderhoud van aardgasleidingen en elektrische lijnen boven of onder het openbaar domein, de gemeentewegen, en de bijbehorende uitrustingen, als hij over een voorafgaandelijke domeintoelating van de domeinbeheerder beschikt. Daarbij gelden de voorwaarden die de domeinbeheerder nuttig acht bij de verlening van de domeintoelating.
In afwijking van het eerste lid en onverminderd de bepalingen van artikel 4.1.28 hebben de netbeheerders, waarvan de gemeenten enerzijds geheel of gedeeltelijk en anderzijds rechtstreeks of onrechtstreeks aandeelhouder zijn, het recht om op het openbaar domein en de gemeentewegen die beheerd worden door een van hun deelnemende gemeenten, distributienetten aan te leggen, te onderhouden en uit te baten.
```

### flemish-energy-decree-2009 p-087d19dd62d67cb0224086aa (context by lk-1f24c4e7-c06c-4c1a-aa1c-f20b20238f63)

```text
§ 2. In afwijking van de procedure, vermeld in paragraaf 1, wordt, als voor de geplande werkzaamheden, vermeld in paragraaf 1, zowel een domeintoelating als een omgevingsvergunning voor stedenbouwkundige handelingen nodig is, de aanvraag tot het verkrijgen van een domeintoelating samengevoegd met de aanvraag tot het verkrijgen van een omgevingsvergunning voor stedenbouwkundige handelingen. Beide aanvragen worden samen ingediend bij het vergunningverlenende bestuursorgaan.
Het vergunningverlenende bestuursorgaan verzoekt binnen tien dagen na de ontvangst van de aanvraag elke domeinbeheerder van de gemeentewegen of elke domeinbeheerder op het openbaar domein van wie het geplande traject loopt of de werkzaamheden gepland zijn om een domeintoelating, als vermeld in paragraaf 1, te verlenen of af te wijzen. De door het verzoek gevatte domeinbeheerders brengen hun beslissing ter kennis van het vergunningverlenende bestuursorgaan, rekening houdend met volgende regelingen :
1° indien de vergunningsaanvraag onderworpen is aan een openbaar onderzoek, voorzien in het decreet van 25 april 2014 betreffende de omgevingsvergunning, wordt de beslissing ter kennis gebracht aan het vergunningverlenende bestuursorgaan binnen een termijn van dertig dagen, die ingaat de dag na deze waarop het openbaar onderzoek werd afgesloten;
2° in alle andere gevallen, wordt de beslissing ter kennis gebracht binnen een termijn van dertig dagen, ingaand de dag na deze van de ontvangst van het verzoek. Deze termijn kan door de domeinbeheerder eenmalig gemotiveerd worden verlengd met vijftien dagen.
Als de domeinbeheerder binnen de termijn, vermeld in het tweede lid, geen beslissing neemt, wordt de aanvraag tot het verkrijgen van de domeintoelating geacht te zijn toegestaan.
De beslissingen over het al dan niet verlenen van de domeintoelatingen en de omgevingsvergunning worden door het vergunningverlenende bestuursorgaan ter kennis gebracht van de aanvrager met een aangetekende brief of enige andere vorm van beveiligde zending, vermeld in artikel 2, 2°, van het decreet van 25 april 2014 betreffende de omgevingsvergunning.
```

### flemish-energy-decree-2009 p-015ba4ef1d176127ac39f763 (context by lk-9ca97270-1a78-4711-9ae3-41151a142601)

```text
De Vlaamse Nutsregulator kan bepalen dat een elektriciteitsproductie-eenheid in gespecifieerde omstandigheden als een bestaande productie-eenheid, dan wel als een nieuwe productie-installatie wordt beschouwd in het kader van de Netcode betreffende eisen voor de aansluiting van elektriciteitsproducenten op het net, als bedoeld in verordening 2016/631/EU.
De Vlaamse Nutsregulator kan bepalen dat een distributiesysteem of een verbruikseenheid in gespecifieerde omstandigheden als bestaand, dan wel als nieuw wordt beschouwd in het kader van de Netcode voor aansluiting van verbruikers, als bedoeld in verordening 2016/1388/EU.
```

### flemish-energy-decree-2009 p-5aa63f91c8be656eba039dbe (cited by lk-9ca97270-1a78-4711-9ae3-41151a142601)

```text
In afwijking van artikel 4.1.30, § 4, kan de Vlaamse Nutsregulator eenmalig de tariefmethodologie en de elektriciteitsdistributietarieven met terugwerkende kracht aanpassen om te verhinderen dat aan prosumenten tweemaal elektriciteits- distributienettarieven worden aangerekend voor hetzelfde gebruik van het elektriciteitsdistributienet, zoals is ontstaan als gevolg van arrest nr. 5/2021 van 14 januari 2021 van het Grondwettelijk Hof.
```

### flemish-energy-decree-2009 p-fbcebeb72d3b93d14c0af064 (context by lk-9ca97270-1a78-4711-9ae3-41151a142601)

```text
De Vlaamse Regering wordt gemachtigd statistieken aan te kopen van landen of andere gefedereerde entiteiten met een overschot ten opzichte van hun hernieuwbare-energiedoelstelling in uitvoering van de Europese richtlijn ter bevordering van de energieproductie uit hernieuwbare energiebronnen.
De Vlaamse Regering wordt gemachtigd statistieken te verkopen aan landen of andere gefedereerde entiteiten met een tekort ten opzichte van hun hernieuwbare- energiedoelstelling in uitvoering van de Europese richtlijn ter bevordering van de energieproductie uit hernieuwbare energiebronnen.
Die richtlijn voorziet dat de lidstaten met een tekort dit mogen compenseren door de aankoop van statistieken van landen met een overschot ten opzichte van hun hernieuwbare-energiedoelstelling.
```

### flemish-energy-decree-2009 p-27025aab56b416d18e7fb364 (context by lk-ad6cb7da-2cb3-4f2e-b6e9-18943583a520)

```text
§ 1. De Vlaamse Nutsregulator kan, na voorafgaand stakeholdersoverleg, een ontwerp van technisch reglement opstellen voor het beheer van warmte- of koudenetten. Dat ontwerp van reglement wordt ter consultatie aan de marktpartijen voorgelegd.
```

### flemish-energy-decree-2009 p-a8962c1549b1c1b6dba399c4 (cited by lk-ad6cb7da-2cb3-4f2e-b6e9-18943583a520)

```text
§ 2. Het technisch reglement, vermeld in paragraaf 1, kan voor het beheer van, de toegang tot en de aansluiting op het net onder meer de volgende bepalingen bevatten:
1° de technische en operationele regels die verbonden zijn aan de taken die behoren tot het beheer van het warmte- of koudenet, vermeld in artikel 4/1.1.1;
2° de verplichtingen die opgelegd zijn aan warmte- of koudeproducenten, warmte- of koudeleveranciers, tussenpersonen bij de levering van thermische energie, afnemers van thermische energie, eindgebruikers van thermische energie, aanvragers van toegang tot het warmte- of koudenet en aanvragers van een aansluiting op het warmte- of koudenet, om de warmte- of koudenetbeheerder in staat te stellen zijn warmte- of koudenet zo kwaliteitsvol mogelijk te beheren, inclusief de vereisten die opgelegd zijn aan iedere warmte- of koudeleverancier in het Vlaamse Gewest;
3° de regels voor de uitwisseling van gegevens tussen de warmte- of koudebeheerders, de warmte- of koudeproducenten, de warmte- of koudeleveranciers, en de tussenpersonen bij de levering van thermische energie, afnemers van thermische energie, eindgebruikers van thermische energie;
4° de regels die opgelegd zijn aan warmte- of koudeleveranciers, tussenpersonen bij de levering van thermische energie en warmte- of koudenetbeheerders bij klantenwissels, verhuizing, bewoning naar een nieuwe of verzegelde woning, verzegeling, afsluiting, de beëindiging van een leveringscontract, de opname en rechtzetting van meterstanden en de allocatie en reconciliatie, inclusief de financiële verrekeningen;
5° de eventuele technische uitvoeringsregels bij openbaredienstverplichtingen die opgelegd zijn aan warmte- of koudeleveranciers, tussenpersonen bij de levering van thermische energie of warmte- of koudenetbeheerders op grond van dit decreet;
6° de informatieverplichtingen of de voorafgaande goedkeuring door de Vlaamse Nutsregulator van de operationele regels, de algemene voorwaarden, de typeovereenkomsten, de formulieren en de procedures die gebruikt worden door de warmte- of koudenetbeheerder ten aanzien van warmte- of koudeleveranciers , tussenpersonen bij de levering van thermische energie, afnemers van thermische energie en eindgebruikers van thermische energie;
7° de prioriteit die in voorkomend geval moet worden gegeven aan kwalitatieve warmte-krachtinstallaties en aan productie-installaties van groene warmte;
8° de verplichting voor de warmte- of koudenetbeheerders om informatie te verstrekken aan de Vlaamse Nutsregulator over de beoordeling die ze uitvoeren van het potentieel voor energie-efficiëntie van hun netinfrastructuur, in het bijzonder wat betreft vervoer van thermische energie, beheer van de belasting van het net en interoperabiliteit, en de aansluiting op installaties voor energieopwekking, inclusief de toegangsmogelijkheden voor micro-energiegeneratoren.
```

### flemish-energy-decree-2009 p-00b4e3e3c07c4334ba62850b (context by lk-ad6cb7da-2cb3-4f2e-b6e9-18943583a520)

```text
§ 3. Het technisch reglement, vermeld in paragraaf 1, is onderworpen aan de goedkeuring van de Vlaamse Regering. In voorkomend geval wordt de beslissing tot niet-goedkeuring onverwijld meegedeeld aan de Vlaamse Nutsregulator, die, rekening houdend met de opmerkingen van de Vlaamse Regering, de gevraagde aanpassingen verricht. Daarna wordt het technisch reglement opnieuw ter goedkeuring voorgelegd aan de Vlaamse Regering.
De technische reglementen treden pas in werking na de bekendmaking ervan in het Belgisch Staatsblad.
```

### flemish-energy-decree-2009 p-88fec79c126d4067b2ab0698 (context by lk-e9e06266-e622-4a52-b96e-993ac94811d4)

```text
§ 1. Een netbeheerder en zijn werkmaatschappij mogen geen elektriciteitsopslagfaciliteiten bezitten, ontwikkelen, beheren of exploiteren.
In afwijking van het eerste lid mogen de netbeheerders elektriciteitsopslagfaciliteiten bezitten, ontwikkelen, beheren of exploiteren als het gaat om volledig geïntegreerde netwerkcomponenten en de Vlaamse Nutsregulator zijn goedkeuring heeft verleend of als aan elk van de volgende voorwaarden is voldaan:
1° andere partijen, na een open, transparante en niet-discriminerende aanbestedingsprocedure, die de Vlaamse Nutsregulator toetst en goedkeurt, hebben geen recht verworven om dergelijke faciliteiten te bezitten, te ontwikkelen, te beheren of te exploiteren, of kunnen die diensten niet tegen redelijke kosten en binnen een redelijke termijn aanbieden;
2° dergelijke faciliteiten zijn nodig voor de netbeheerders om hun verplichtingen na te leven in het kader van een efficiënt, betrouwbaar en veilig beheer van het distributiesysteem, vermeld in titel IV van dit decreet. De faciliteiten worden niet gebruikt om elektriciteit op de elektriciteitsmarkten of op de markten voor lokaal congestiebeheer te kopen of te verkopen;
3° de Vlaamse Nutsregulator heeft de noodzaak van een dergelijke afwijking beoordeeld, heeft de aanbestedingsprocedure, waaronder de voorwaarden van die aanbestedingsprocedure, geëvalueerd en heeft zijn goedkeuring verleend.
De Vlaamse Nutsregulator kan regels of inkoopbepalingen opstellen voor de aanbestedingsprocedure om de billijkheid van de procedure te garanderen.
```

### flemish-energy-decree-2009 p-94fc74ad615e1ffd5babb4de (cited by lk-e9e06266-e622-4a52-b96e-993ac94811d4)

```text
§ 2. De Vlaamse Nutsregulator houdt regelmatig en minstens elke vijf jaar een openbare raadpleging over de bestaande elektriciteitsopslagfaciliteiten van de netbeheerder om de potentiële beschikbaarheid en belangstelling om in dergelijke faciliteiten te investeren, te evalueren. Als uit die openbare raadpleging blijkt dat derde partijen in staat zijn dergelijke installaties op een kosteneffectieve manier te bezitten, te ontwikkelen, te exploiteren of te beheren, ziet de Vlaamse Nutsregulator erop toe dat die activiteiten van de netbeheerders in dit verband binnen achttien maanden worden uitgefaseerd.
De Vlaamse Nutsregulator kan toestaan dat de netbeheerders een redelijke vergoeding ontvangen zodat ze de restwaarde van hun investering in die elektriciteitsopslagfaciliteiten kunnen terugverdienen.
Het eerste en het tweede lid zijn niet van toepassing op volledig geïntegreerde netwerkcomponenten of gedurende de gebruikelijke afschrijvingsperiode van nieuwe elektriciteitsopslagfaciliteiten als het over batterijen gaat waarbij een definitieve investeringsbeslissing vóór 4 juli 2019 is genomen, op voorwaarde dat dergelijke batterijopslagfaciliteiten aan al de volgende voorwaarden voldoen:
1° de batterijopslagfaciliteiten zijn uiterlijk twee jaar na de voormelde investeringsbeslissing met het netwerk verbonden;
2° de batterijopslagfaciliteiten zijn volledig in het distributiesysteem geïntegreerd;
3° de batterijopslagfaciliteiten worden uitsluitend gebruikt om de veiligheid van het netwerk reactief onmiddellijk te herstellen in geval van noodgevallen, als een dergelijke herstelmaatregel onmiddellijk van kracht wordt en wordt beëindigd zodra reguliere redispatching in staat is het probleem op te lossen;
4° de batterijopslagfaciliteiten worden niet gebruikt om elektriciteit te kopen of te verkopen op de elektriciteitsmarkt of de markt voor lokale congestie, met inbegrip van balanceringsmarkten.
```

### flemish-energy-decree-2009 p-ce2a8618d10b490e1e705739 (context by lk-e9e06266-e622-4a52-b96e-993ac94811d4)

```text
§ 3. Paragraaf 1 is niet van toepassing op elektriciteitsopslagfaciliteiten die gebruikt worden in het kader van het energiebeheer van de eigen gebouwen.
```

