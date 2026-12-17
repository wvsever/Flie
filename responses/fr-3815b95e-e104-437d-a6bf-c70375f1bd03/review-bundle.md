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
  "seconds": 8.8,
  "detail": "run by the remote factory executor at 38da637e2c95ec2764d1ccf838f870ed358da54d"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 3.5,
  "detail": "run by the remote factory executor at 38da637e2c95ec2764d1ccf838f870ed358da54d"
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

## lk-03e4ab0c-32a8-4746-8ca6-306e2e8de7a3

- inputSha256: `3b6b437470e2ca61f440017f498de5af4d731340d881153439637f0b3b9cdeb8`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-75778e0bf2c877abb9265121 (context), flemish-energy-decree-2009/p-bd86058378308cf0c4102b84 (cited), flemish-energy-decree-2009/p-1289b8e65dae0917824cd969 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-03e4ab0c-32a8-4746-8ca6-306e2e8de7a3","kind":"exception","title":"Safety-based tree removal by thermal network operators","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-bd86058378308cf0c4102b84","versionId":"1313772","versionStart":"2019-04-01","quote":"§ 2. In afwijking van paragraaf 1, 1° en 2°, kan de warmte- of koudenetbeheerder ook overgaan tot het rooien van de aanwezige bomen en beplantingen als om veiligheidsredenen het recht, vermeld in paragraaf 1, 1° en 2°, niet volstaat."}],"actor":{"text":"Heat or cooling network operator","evidenceIds":["e1"]},"action":{"text":"May remove existing trees or plantings if safety reasons make branch-cutting and root-shortening rights insufficient.","evidenceIds":["e1"]},"conditions":[{"text":"Safety-related insufficiency of the rights in article 4/1.1.7 §1 points 1 and 2.","evidenceIds":["e1"]}],"limitations":["Article 4/1.1.7 §2. Verify referenced rights and other applicable tree-removal rules; no contractor entitlement inferred.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-0759b90a-b7b1-42ae-8efd-7cb0bcd49b10

- inputSha256: `b872cffe868e5bc4e67732a62134af6c2b55d447331f23bdf12782b9e336979c`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-02f7ec3708b7fbe1f0bb4249 (context), flemish-energy-decree-2009/p-112ce9ac60ff934670d8df34 (cited), flemish-energy-decree-2009/p-5263c5004102ce21ba80aa26 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-0759b90a-b7b1-42ae-8efd-7cb0bcd49b10","kind":"prohibition","title":"Thermal supply disconnection restrictions and local advice","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-112ce9ac60ff934670d8df34","versionId":"1313788","versionStart":"2019-04-01","quote":"§ 1. De warmte- of koudenetbeheerder kan de toevoer van thermische energie alleen in de volgende gevallen afsluiten:"},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-112ce9ac60ff934670d8df34","versionId":"1313788","versionStart":"2019-04-01","quote":"1° bij een onmiddellijke bedreiging van de veiligheid, zolang die toestand duurt;"},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-112ce9ac60ff934670d8df34","versionId":"1313788","versionStart":"2019-04-01","quote":"2° bij een leegstaande woning, na het volgen van een procedure die door de Vlaamse Regering wordt bepaald;"},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-112ce9ac60ff934670d8df34","versionId":"1313788","versionStart":"2019-04-01","quote":"3° bij fraude van de huishoudelijke afnemer van thermische energie, na het volgen van een procedure die door de Vlaamse Regering wordt bepaald;"},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-112ce9ac60ff934670d8df34","versionId":"1313788","versionStart":"2019-04-01","quote":"4° als de huishoudelijke afnemer van thermische energie geen wanbetaler is en weigert om een leveringscontract te sluiten, na het volgen van een procedure die door de Vlaamse Regering wordt bepaald;"},{"id":"e6","sourceId":"flemish-energy-decree-2009","passageId":"p-112ce9ac60ff934670d8df34","versionId":"1313788","versionStart":"2019-04-01","quote":"5° als de huishoudelijke afnemer van thermische energie weigert om aan de warmte- of koudenetbeheerder toegang te verlenen tot de ruimte waarin de warmtewisselaar en de installatie voor de registratie van geleverde thermische energie zijn opgesteld, waarover hij het eigendoms- of gebruiksrecht heeft, voor de plaatsing, de inschakeling, de controle of de meteropname van de warmtewisselaar en de installatie voor de registratie van geleverde thermische energie;"},{"id":"e7","sourceId":"flemish-energy-decree-2009","passageId":"p-112ce9ac60ff934670d8df34","versionId":"1313788","versionStart":"2019-04-01","quote":"6° als de huishoudelijke afnemer van thermische energie weigert om een afbetalingsplan te sluiten of als hij het gesloten afbetalingsplan niet naleeft, onder de voorwaarden die door de Vlaamse Regering worden bepaald, en na het volgen van een procedure die door de Vlaamse Regering wordt bepaald;"},{"id":"e8","sourceId":"flemish-energy-decree-2009","passageId":"p-112ce9ac60ff934670d8df34","versionId":"1313788","versionStart":"2019-04-01","quote":"7° als het leveringscontract van de huishoudelijke afnemer van thermische energie is opgezegd om een andere reden dan wanbetaling en als de huishoudelijke afnemer van thermische energie binnen een periode die door de Vlaamse Regering wordt vastgelegd, geen leveringscontract heeft gesloten, tenzij de betreffende afnemer van thermische energie kan aantonen dat hij geen leveringscontract heeft kunnen sluiten."},{"id":"e9","sourceId":"flemish-energy-decree-2009","passageId":"p-112ce9ac60ff934670d8df34","versionId":"1313788","versionStart":"2019-04-01","quote":"In de gevallen, vermeld in het eerste lid, 5°, 6° en 7°, is de afsluiting pas mogelijk na een advies van de lokale adviescommissie."},{"id":"e10","sourceId":"flemish-energy-decree-2009","passageId":"p-112ce9ac60ff934670d8df34","versionId":"1313788","versionStart":"2019-04-01","quote":"In de gevallen, vermeld in het eerste lid, 5°, 6° en 7°, kan de Vlaamse Regering de afsluiting van de toevoer van thermische energie in bepaalde periodes beperken of verbieden."},{"id":"e11","sourceId":"flemish-energy-decree-2009","passageId":"p-112ce9ac60ff934670d8df34","versionId":"1313788","versionStart":"2019-04-01","quote":"De warmte- of koudenetbeheerder kan alleen in het voordeel van de huishoudelijke afnemer van thermische energie afwijken van het advies van de lokale adviescommissie."}],"actor":{"text":"Heat or cooling network operator","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11"]},"action":{"text":"Disconnect thermal supply only in listed cases; obtain local advisory committee advice before disconnection in cases 5–7; depart from that advice only in favour of household customer.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11"]},"conditions":[{"text":"Relevant case under article 6.2.2 §1 and applicable government procedure.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11"]}],"exceptions":[{"text":"Government may restrict or prohibit disconnections during specified periods in cases 5–7; case 7 exception where customer demonstrates inability to conclude contract.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11"]}],"limitations":["Article 6.2.2 §1. Verify complete case-specific conditions; this proposition does not authorise disconnection.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-193dbcea-9f4b-4825-8e02-afc781f8da15

- inputSha256: `2b692f12408bd8b06c20374d928ac002f39becc73ac451881a3ad7333caf1a78`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-b0d8a27097b5c488699aacb5 (context), flemish-energy-decree-2009/p-df7bd9f546d80b2727483208 (cited), flemish-energy-decree-2009/p-cea414bdd86ab9f6363d5af7 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-193dbcea-9f4b-4825-8e02-afc781f8da15","kind":"reference","title":"Operating conditions for thermal networks and central sources","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-df7bd9f546d80b2727483208","versionId":"1409314","versionStart":"2020-12-05","quote":"§ 2. De Vlaamse Regering kan de voorwaarden bepalen waaraan de koude- of warmtenetbeheerder of de beheerder van een centrale bron, die verschillende gebouwen of verschillende verbruikers binnen één gebouw bedient, moet voldoen om een dergelijk warmte- of koudenet of een bron te mogen uitbaten."}],"actor":{"text":"Flemish Government","evidenceIds":["e1"]},"action":{"text":"May set conditions for operation by heating/cooling network operators and central-source managers serving multiple buildings or multiple consumers in one building.","evidenceIds":["e1"]},"limitations":["Article 4/1.2.2 §2. Verify implementing conditions and network classification.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-23bc356e-c3d2-485f-9f22-a34350a7c12f

- inputSha256: `a05dae58cce0f9e74504b7abf1d0dff58cf7cd9dc8d91a225a8d0a45325991e2`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-5f3820b01eeb5ca2d799cb09 (context), flemish-energy-decree-2009/p-6b93488bc81c3c62bd231477 (cited), flemish-energy-decree-2009/p-fa215434f7a22546548cb14f (context)

```json
{"schemaVersion":"1.1.0","id":"lk-23bc356e-c3d2-485f-9f22-a34350a7c12f","kind":"reference","title":"Termination and revocation of network designation","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-6b93488bc81c3c62bd231477","versionId":"1507311","versionStart":"2025-01-01","quote":"§ 4. De voorwaarden en gevallen waarin kan of moet worden overgegaan tot wijziging van de aanwijzing of beëindiging van de aanwijzing van de netbeheerder, vermeld in § 1, 2°, bepalen onder meer dat de aanwijzing van de netbeheerder eindigt bij faillissement, ontbinding of fusie en dat de Vlaamse Nutsregulator de aanwijzing van een netbeheerder kan herroepen, op voorwaarde dat die werd gehoord of naar behoren werd opgeroepen, bij :"},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-6b93488bc81c3c62bd231477","versionId":"1507311","versionStart":"2025-01-01","quote":"1° een significante wijziging in het aandeelhouderschap van de netbeheerder of de werkmaatschappij waarop de netbeheerder een beroep doet, die de onafhankelijkheid van het beheer van het net of de activiteiten inzake databeheer in kwestie in gevaar zou kunnen brengen;"},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-6b93488bc81c3c62bd231477","versionId":"1507311","versionStart":"2025-01-01","quote":"2° een grove tekortkoming van de netbeheerder of de werkmaatschappij waarop hij een beroep doet, met betrekking tot de verplichtingen krachtens dit decreet of de uitvoeringsbepalingen ervan."},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-6b93488bc81c3c62bd231477","versionId":"1507311","versionStart":"2025-01-01","quote":"3° een grove tekortkoming met betrekking tot de naleving van de algemene verordening gegevensbescherming."}],"actor":{"text":"Flemish Utilities Regulator","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"Apply termination upon bankruptcy, dissolution or merger; may revoke designation after hearing or proper summons for specified significant shareholder change threatening independence, serious statutory breach or serious GDPR breach.","evidenceIds":["e1","e2","e3","e4"]},"limitations":["Article 4.1.4. assigned blocks 13–16. Verify cross-referenced provisions, actual implementing rules, operative version and actor classification. Historical dates and monetary amounts are not verified current entitlements or sanctions. Delegated authority is not automatic permission.","Archived wording only; independent legal review required. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-4db62a0c-58a4-4d4a-9c9b-e15a2736c1ee

- inputSha256: `35be70407da89a9d190c667be3eaba02a574135960360e295fb6a295fca80b5f`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-112ce9ac60ff934670d8df34 (context), flemish-energy-decree-2009/p-5263c5004102ce21ba80aa26 (cited), flemish-energy-decree-2009/p-a1c0bf7882c4661901941a49 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-4db62a0c-58a4-4d4a-9c9b-e15a2736c1ee","kind":"financial","title":"Thermal disconnection and reconnection costs","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-5263c5004102ce21ba80aa26","versionId":"1313788","versionStart":"2019-04-01","quote":"§ 2. In het geval, vermeld in paragraaf 1, eerste lid, 1°, zijn alle kosten die verbonden zijn aan de afsluiting of heraansluiting van de huishoudelijke afnemer van thermische energie, ten laste van de warmte- of koudenetbeheerder, tenzij de warmte- of koudenetbeheerder kan aantonen dat de oorzaak van de onveiligheid toegeschreven kan worden aan de huishoudelijke afnemer van thermische energie of aan de eigenaar van de woning."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-5263c5004102ce21ba80aa26","versionId":"1313788","versionStart":"2019-04-01","quote":"In de gevallen, vermeld in paragraaf 1, eerste lid, 2°, zijn alle kosten die verbonden zijn aan de afsluiting en de heraansluiting van de woning, ten laste van de eigenaar van de woning."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-5263c5004102ce21ba80aa26","versionId":"1313788","versionStart":"2019-04-01","quote":"In de gevallen, vermeld in paragraaf 1, eerste lid, 3°, 4°, 5°, 6° en 7°, zijn alle kosten die verbonden zijn aan de afsluiting en de heraansluiting van de huishoudelijke afnemer van thermische energie, ten laste van die huishoudelijke afnemer."},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-5263c5004102ce21ba80aa26","versionId":"1313788","versionStart":"2019-04-01","quote":"In afwijking van de vorige leden zijn de kosten die verbonden zijn aan de heraansluiting, altijd ten laste van de warmte- of koudenetbeheerder als blijkt dat de huishoudelijke afnemer van thermische energie ten onrechte is afgesloten."}],"actor":{"text":"Heat or cooling network operator, owner or household thermal-energy customer depending on statutory case","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"Allocate disconnection and reconnection costs to operator in safety case, owner in vacant-dwelling case, and household customer in cases 3–7.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Applicable article 6.2.2 §1 case.","evidenceIds":["e1","e2","e3","e4"]}],"exceptions":[{"text":"Safety costs may be attributed to customer or owner if operator proves cause attributable to them; reconnection costs always borne by operator if customer wrongly disconnected.","evidenceIds":["e1","e2","e3","e4"]}],"limitations":["Article 6.2.2 §2. Verify statutory grounds and attribution of unsafe conditions.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-ad6cb7da-2cb3-4f2e-b6e9-18943583a520

- inputSha256: `1f58ff1f2a6cf6982858fffe6418f096d75eef7ac86e8c793e6014701a0c7374`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-27025aab56b416d18e7fb364 (context), flemish-energy-decree-2009/p-a8962c1549b1c1b6dba399c4 (cited), flemish-energy-decree-2009/p-00b4e3e3c07c4334ba62850b (context)

```json
{"schemaVersion":"1.1.0","id":"lk-ad6cb7da-2cb3-4f2e-b6e9-18943583a520","kind":"reference","title":"Potential scope of thermal network technical regulations","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-a8962c1549b1c1b6dba399c4","versionId":"1507384","versionStart":"2025-01-01","quote":"§ 2. Het technisch reglement, vermeld in paragraaf 1, kan voor het beheer van, de toegang tot en de aansluiting op het net onder meer de volgende bepalingen bevatten:"},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-a8962c1549b1c1b6dba399c4","versionId":"1507384","versionStart":"2025-01-01","quote":"1° de technische en operationele regels die verbonden zijn aan de taken die behoren tot het beheer van het warmte- of koudenet, vermeld in artikel 4/1.1.1;"},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-a8962c1549b1c1b6dba399c4","versionId":"1507384","versionStart":"2025-01-01","quote":"2° de verplichtingen die opgelegd zijn aan warmte- of koudeproducenten, warmte- of koudeleveranciers, tussenpersonen bij de levering van thermische energie, afnemers van thermische energie, eindgebruikers van thermische energie, aanvragers van toegang tot het warmte- of koudenet en aanvragers van een aansluiting op het warmte- of koudenet, om de warmte- of koudenetbeheerder in staat te stellen zijn warmte- of koudenet zo kwaliteitsvol mogelijk te beheren, inclusief de vereisten die opgelegd zijn aan iedere warmte- of koudeleverancier in het Vlaamse Gewest;"},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-a8962c1549b1c1b6dba399c4","versionId":"1507384","versionStart":"2025-01-01","quote":"3° de regels voor de uitwisseling van gegevens tussen de warmte- of koudebeheerders, de warmte- of koudeproducenten, de warmte- of koudeleveranciers, en de tussenpersonen bij de levering van thermische energie, afnemers van thermische energie, eindgebruikers van thermische energie;"},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-a8962c1549b1c1b6dba399c4","versionId":"1507384","versionStart":"2025-01-01","quote":"4° de regels die opgelegd zijn aan warmte- of koudeleveranciers, tussenpersonen bij de levering van thermische energie en warmte- of koudenetbeheerders bij klantenwissels, verhuizing, bewoning naar een nieuwe of verzegelde woning, verzegeling, afsluiting, de beëindiging van een leveringscontract, de opname en rechtzetting van meterstanden en de allocatie en reconciliatie, inclusief de financiële verrekeningen;"},{"id":"e6","sourceId":"flemish-energy-decree-2009","passageId":"p-a8962c1549b1c1b6dba399c4","versionId":"1507384","versionStart":"2025-01-01","quote":"5° de eventuele technische uitvoeringsregels bij openbaredienstverplichtingen die opgelegd zijn aan warmte- of koudeleveranciers, tussenpersonen bij de levering van thermische energie of warmte- of koudenetbeheerders op grond van dit decreet;"},{"id":"e7","sourceId":"flemish-energy-decree-2009","passageId":"p-a8962c1549b1c1b6dba399c4","versionId":"1507384","versionStart":"2025-01-01","quote":"6° de informatieverplichtingen of de voorafgaande goedkeuring door de Vlaamse Nutsregulator van de operationele regels, de algemene voorwaarden, de typeovereenkomsten, de formulieren en de procedures die gebruikt worden door de warmte- of koudenetbeheerder ten aanzien van warmte- of koudeleveranciers , tussenpersonen bij de levering van thermische energie, afnemers van thermische energie en eindgebruikers van thermische energie;"},{"id":"e8","sourceId":"flemish-energy-decree-2009","passageId":"p-a8962c1549b1c1b6dba399c4","versionId":"1507384","versionStart":"2025-01-01","quote":"7° de prioriteit die in voorkomend geval moet worden gegeven aan kwalitatieve warmte-krachtinstallaties en aan productie-installaties van groene warmte;"},{"id":"e9","sourceId":"flemish-energy-decree-2009","passageId":"p-a8962c1549b1c1b6dba399c4","versionId":"1507384","versionStart":"2025-01-01","quote":"8° de verplichting voor de warmte- of koudenetbeheerders om informatie te verstrekken aan de Vlaamse Nutsregulator over de beoordeling die ze uitvoeren van het potentieel voor energie-efficiëntie van hun netinfrastructuur, in het bijzonder wat betreft vervoer van thermische energie, beheer van de belasting van het net en interoperabiliteit, en de aansluiting op installaties voor energieopwekking, inclusief de toegangsmogelijkheden voor micro-energiegeneratoren."}],"actor":{"text":"Thermal network technical regulation authority","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9"]},"action":{"text":"May regulate operation, access, connection, participant duties, data exchange, customer switching, relocation, disconnection, metering, financial reconciliation, public-service implementation, approvals, renewable priorities and energy-efficiency assessment information.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9"]},"limitations":["Article 4/1.2.1. assigned blocks 2–10. Verify cross-referenced provisions, actual implementing rules, operative version and actor classification. Historical dates and monetary amounts are not verified current entitlements or sanctions. Delegated authority is not automatic permission.","Archived wording only; independent legal review required. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-ae3f4d18-2019-4efe-a1bd-2d930ba78f07

- inputSha256: `ce82d9db871bbcb9d0fc822f8539fc6bc8d5b3aee5a3c1cb4f70fcfadcab6de3`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-983107220d2c4954c9cd71fa (context), flemish-energy-decree-2009/p-08bcfbd3f1830073f55abce8 (cited), flemish-energy-decree-2009/p-9276d9edee8b9a338815cd19 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-ae3f4d18-2019-4efe-a1bd-2d930ba78f07","kind":"exception","title":"Thermal production project transition at 1 January 2018","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-08bcfbd3f1830073f55abce8","versionId":"1375252","versionStart":"2019-06-21","quote":"Artikel 4.1.8, § 2, is niet van toepassing op de productie van thermische energie in projecten die op datum 1 januari 2018 al in aanbouw of operationeel zijn, of waarvoor op die datum de nodige vergunningen werden verkregen."}],"actor":{"text":"Covered thermal energy production project","evidenceIds":["e1"]},"action":{"text":"Exclude application of article 4.1.8 §2 where statutory transition applies.","evidenceIds":["e1"]},"conditions":[{"text":"Project already under construction or operational on 1 January 2018, or required permits obtained on that date.","evidenceIds":["e1"]}],"limitations":["Article 15.3.5/14. Verify referenced provision and project status; historical transition, not general exemption.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-b2a70b1a-178c-43c2-9f51-e62464129585

- inputSha256: `c3f865a6701184e1521bd44635065b6b40d6573fa75e446b092cd56da91f3f39`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-ade2381b72a9b79370c295e7 (context), flemish-energy-decree-2009/p-72b2eb98162eedd6fa3af3ca (cited), flemish-energy-decree-2009/p-3bd50d4cd71b20e17f90d157 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b2a70b1a-178c-43c2-9f51-e62464129585","kind":"obligation","title":"Relocation of obstructing heat or cooling network pipes","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-72b2eb98162eedd6fa3af3ca","versionId":"1313774","versionStart":"2019-04-01","quote":"De uitoefening door de warmte- of koudenetbeheerder van het recht, vermeld in artikel 4/1.1.7, kan de eigenaar, pachter, domeinbeheerder of de houder van een zakelijk recht op het bewuste onroerend goed niet hinderen in zijn recht van omheinen, afbreken, verbouwen, herstellen of bouwen."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-72b2eb98162eedd6fa3af3ca","versionId":"1313774","versionStart":"2019-04-01","quote":"Als de eigenaar, pachter, domeinbeheerder of houder van een zakelijk recht een dergelijk recht als vermeld in het eerste lid, wil uitoefenen, moet de warmte- of koudenetbeheerder de ondergrondse leidingen en de bovengrondse leidingen die geplaatst zijn op de onbebouwde grond, wegnemen, verplaatsen of aanpassen als ze de uitvoering van de rechten, vermeld in het eerste lid, hinderen. De eigenaar, pachter, domeinbeheerder of de houder van een zakelijk recht op het bewuste onroerend goed bezorgt de betrokken warmte- of koudenetbeheerder dat verzoek minstens zes maanden voor de geplande start van de werken."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-72b2eb98162eedd6fa3af3ca","versionId":"1313774","versionStart":"2019-04-01","quote":"De kosten voor het wegnemen, verplaatsen of aanpassen zijn ten laste van de warmte- of koudenetbeheerder in kwestie."},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-72b2eb98162eedd6fa3af3ca","versionId":"1313774","versionStart":"2019-04-01","quote":"De betrokken warmte- of koudenetbeheerder kan die kosten terugvorderen van respectievelijk de eigenaar, pachter, domeinbeheerder of van de houder van een zakelijk recht als die nog niet gestart is met de werken binnen een termijn van drie jaar na het verzoek tot wegneming, verplaatsing of aanpassing."}],"actor":{"text":"Heat or cooling network operator; owner, tenant, domain manager or real-right holder for request","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"Remove, relocate or adapt underground pipes and above-ground pipes on undeveloped land if they obstruct lawful fencing, demolition, alteration, repair or building; operator bears the costs.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"The holder of the specified right wishes to perform the relevant work and pipes obstruct it.","evidenceIds":["e1","e2","e3","e4"]}],"exceptions":[{"text":"Operator may recover costs if the requester has not started work within three years after the relocation request.","evidenceIds":["e1","e2","e3","e4"]}],"timing":[{"text":"Requester submits request at least six months before planned start; three-year period for commencement relevant to cost recovery.","evidenceIds":["e1","e2","e3","e4"]}],"limitations":["Article 4/1.1.9. Verify real-right status and the scope of article 4/1.1.7; not a general utility relocation guarantee.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-cbf5c816-2097-4a2d-bced-126078126cd8

- inputSha256: `5eb8a6ad43ccbe25dd274b1ffafe4676b678d19e93169b9816c115c9c02395a6`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-3bd50d4cd71b20e17f90d157 (context), flemish-energy-decree-2009/p-f9defd775221b5d354d2f9b2 (cited), flemish-energy-decree-2009/p-b95a02ed4864a16571c7ed65 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-cbf5c816-2097-4a2d-bced-126078126cd8","kind":"reference","title":"Thermal network rights on regional public domain","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-f9defd775221b5d354d2f9b2","versionId":"1313775","versionStart":"2019-04-01","quote":"§ 2. In afwijking van paragraaf 1 kan de Vlaamse Regering aan de warmte- of koudenetbeheerder op het gewestelijk openbaar domein domeintoelatingen, vergunningen voor privatief gebruik of domeinconcessies verlenen via het gelasten van de door haar of bij decreet aangestelde domeinbeheerder."}],"actor":{"text":"Flemish Government","evidenceIds":["e1"]},"action":{"text":"May grant domain authorisations, private-use permits or concessions to thermal network operator through instruction of the designated domain manager.","evidenceIds":["e1"]},"conditions":[{"text":"Regional public domain.","evidenceIds":["e1"]}],"limitations":["Article 4/1.1.10 §2. Delegated authority, not automatic permission.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-fd385f25-f964-4d70-96d9-52f7721432c0

- inputSha256: `f838db1a28855a3c5b0fe0df73356ab2a7329473ad2ff86f8e02fbd8047613eb`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-fa215434f7a22546548cb14f (context), flemish-energy-decree-2009/p-30005bc1234bcf7ec76f045a (cited), flemish-energy-decree-2009/p-88fec79c126d4067b2ab0698 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-fd385f25-f964-4d70-96d9-52f7721432c0","kind":"prohibition","title":"Strategic network management outsourcing restrictions","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-30005bc1234bcf7ec76f045a","versionId":"1507314","versionStart":"2025-01-01","quote":"De netbeheerder zorgt met eigen personeel en middelen of via een werkmaatschappij voor de voorbereiding van de beslissingen over de volgende strategische en vertrouwelijke aangelegenheden voor het netbeheer:"},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-30005bc1234bcf7ec76f045a","versionId":"1507314","versionStart":"2025-01-01","quote":"1° de exploitatie, het onderhoud en de ontwikkeling van het distributienet of het plaatselijk vervoernet van elektriciteit;"},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-30005bc1234bcf7ec76f045a","versionId":"1507314","versionStart":"2025-01-01","quote":"2° de toegang tot het distributienet of het plaatselijk vervoernet van elektriciteit, de aansluiting en aansluitingsvoorwaarden, de technische voorwaarden en de tarieven;"},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-30005bc1234bcf7ec76f045a","versionId":"1507314","versionStart":"2025-01-01","quote":"3° de boekhouding met betrekking tot het netbeheer;"},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-30005bc1234bcf7ec76f045a","versionId":"1507314","versionStart":"2025-01-01","quote":"4° de uitbesteding van de werkzaamheden voor de aansluiting, het netbeheer en meterbeheer."},{"id":"e6","sourceId":"flemish-energy-decree-2009","passageId":"p-30005bc1234bcf7ec76f045a","versionId":"1507314","versionStart":"2025-01-01","quote":"De netbeheerder en zijn werkmaatschappij kunnen geen beroep doen op producenten, invoerders van buitenlands aardgas, aggregatoren, dienstverleners van flexibiliteit, evenwichtsverantwoordelijken, leveranciers of tussenpersonen of op ondernemingen die ermee verbonden of geassocieerd zijn, voor de uitvoering van de beslissingen over de volgende strategische en vertrouwelijke aangelegenheden voor het netbeheer:"},{"id":"e7","sourceId":"flemish-energy-decree-2009","passageId":"p-30005bc1234bcf7ec76f045a","versionId":"1507314","versionStart":"2025-01-01","quote":"1° contacten met de in aanmerking komende afnemers over de toegang tot het distributienet of het plaatselijk vervoernet van elektriciteit, de aansluitingsvoorwaarden, de technische voorwaarden en de tarieven;"},{"id":"e8","sourceId":"flemish-energy-decree-2009","passageId":"p-30005bc1234bcf7ec76f045a","versionId":"1507314","versionStart":"2025-01-01","quote":"2° de boekhouding met betrekking tot het netbeheer."},{"id":"e9","sourceId":"flemish-energy-decree-2009","passageId":"p-30005bc1234bcf7ec76f045a","versionId":"1507314","versionStart":"2025-01-01","quote":"De Vlaamse Regering kan, na advies van de Vlaamse Nutsregulator, bepalen welke aanvullende aangelegenheden als strategisch en vertrouwelijk worden beschouwd in de zin van het eerste of tweede lid."},{"id":"e10","sourceId":"flemish-energy-decree-2009","passageId":"p-30005bc1234bcf7ec76f045a","versionId":"1507314","versionStart":"2025-01-01","quote":"In afwijking van het eerste lid, kan de Vlaamse Regering de nadere voorwaarden bepalen waaronder de netbeheerder voor de uitoefening van zijn taken, vermeld in het eerste lid, toch een beroep kan doen op derden, met uitzondering van producenten, invoerders van buitenlands aardgas, leveranciers of tussenpersonen, bedrijven die als kerntaak het verwerken van data hebben of op ondernemingen die met die ondernemingen verbonden of geassocieerd zijn."}],"actor":{"text":"Network operator and operating company","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10"]},"action":{"text":"Prepare strategic and confidential network decisions with own resources or operating company; do not use specified market participants or affiliated entities to execute customer access contacts or network accounting decisions.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10"]},"exceptions":[{"text":"Government may establish additional strategic matters and third-party preparation derogations subject to excluded categories.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10"]}],"limitations":["Article 4.1.6/1. assigned blocks 1–10. Verify cross-referenced provisions, actual implementing rules, operative version and actor classification. Historical dates and monetary amounts are not verified current entitlements or sanctions. Delegated authority is not automatic permission.","Archived wording only; independent legal review required. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-energy-decree-2009 p-6b93488bc81c3c62bd231477 (cited by lk-03c73054-b254-4a14-9f52-0586554de9b8, lk-23bc356e-c3d2-485f-9f22-a34350a7c12f)

```text
§ 4. De voorwaarden en gevallen waarin kan of moet worden overgegaan tot wijziging van de aanwijzing of beëindiging van de aanwijzing van de netbeheerder, vermeld in § 1, 2°, bepalen onder meer dat de aanwijzing van de netbeheerder eindigt bij faillissement, ontbinding of fusie en dat de Vlaamse Nutsregulator de aanwijzing van een netbeheerder kan herroepen, op voorwaarde dat die werd gehoord of naar behoren werd opgeroepen, bij :
1° een significante wijziging in het aandeelhouderschap van de netbeheerder of de werkmaatschappij waarop de netbeheerder een beroep doet, die de onafhankelijkheid van het beheer van het net of de activiteiten inzake databeheer in kwestie in gevaar zou kunnen brengen;
2° een grove tekortkoming van de netbeheerder of de werkmaatschappij waarop hij een beroep doet, met betrekking tot de verplichtingen krachtens dit decreet of de uitvoeringsbepalingen ervan.
3° een grove tekortkoming met betrekking tot de naleving van de algemene verordening gegevensbescherming.
```

### flemish-energy-decree-2009 p-fa215434f7a22546548cb14f (cited by lk-03c73054-b254-4a14-9f52-0586554de9b8, lk-23bc356e-c3d2-485f-9f22-a34350a7c12f, lk-fd385f25-f964-4d70-96d9-52f7721432c0)

```text
Als een distributienetbeheerder voor de exploitatie van het distributienet, activiteiten inzake databeheer en de uitvoering van openbaredienstverplichtingen een beroep wil doen op een werkmaatschappij, moet voorafgaandelijk toestemming verkregen worden van de Vlaamse Nutsregulator.
De distributienetbeheerders kunnen op elk moment maar op één gezamenlijke werkmaatschappij een beroep doen gedurende een door de Vlaamse Nutsregulator aanvaarde periode. Die periode is voor iedere afzonderlijke distributienetbeheerder niet langer dan de duur van de aanwijzing van die distributienetbeheerder, maar is hernieuwbaar na afloop van die termijn.
De Vlaamse Regering bepaalt, na advies van de Vlaamse Nutsregulator, de nadere voorwaarden waaraan de distributienetbeheerder en de werkmaatschappij waarop ze een beroep wil doen, moeten voldoen. Die voorwaarden hebben in ieder geval betrekking op de voorwaarden, vermeld in artikel 4.1.4, § 2, en de (mede)zeggenschap van de distributienetbeheerder over de werkmaatschappij.
De Vlaamse Nutsregulator geeft haar toestemming, zoals vermeld in het eerste lid, als zij van mening is dat de werkmaatschappij voldoet aan de voorwaarden die opgelegd zijn ter uitvoering van het vorige lid en aan de voorwaarden, vermeld in de artikelen 4.1.7 tot en met artikel 4.1.8/1.
De Vlaamse Regering bepaalt de termijn waarbinnen de toestemming van de Vlaamse Nutsregulator moet worden gevraagd en de procedure voor het onderzoek en het verlenen van de toestemming.
De Vlaamse Nutsregulator kan haar toestemming, vermeld in het eerste lid, intrekken wanneer zij van oordeel is dat niet langer voldaan is aan de voorwaarden ter uitvoering van het derde lid of aan de voorwaarden, vermeld in artikel 4.1.7 tot en met 4.1.8/1.
```

### flemish-energy-decree-2009 p-30005bc1234bcf7ec76f045a (cited by lk-03c73054-b254-4a14-9f52-0586554de9b8, lk-fd385f25-f964-4d70-96d9-52f7721432c0)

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

### flemish-energy-decree-2009 p-75778e0bf2c877abb9265121 (context by lk-03e4ab0c-32a8-4746-8ca6-306e2e8de7a3)

```text
§ 1. De warmte- of koudenetbeheerders hebben als erfdienstbaarheid het recht:
1° boomtakken af te hakken die te dicht bij de bovengrondse leidingen van een warmte- of koudenet komen en die schade aan de leiding kunnen veroorzaken;
2° wortels in te korten die te dicht bij ondergrondse leidingen van een warmte- of koudenet komen en die schade aan de leiding kunnen veroorzaken.
```

### flemish-energy-decree-2009 p-bd86058378308cf0c4102b84 (cited by lk-03e4ab0c-32a8-4746-8ca6-306e2e8de7a3)

```text
§ 2. In afwijking van paragraaf 1, 1° en 2°, kan de warmte- of koudenetbeheerder ook overgaan tot het rooien van de aanwezige bomen en beplantingen als om veiligheidsredenen het recht, vermeld in paragraaf 1, 1° en 2°, niet volstaat.
```

### flemish-energy-decree-2009 p-1289b8e65dae0917824cd969 (context by lk-03e4ab0c-32a8-4746-8ca6-306e2e8de7a3)

```text
§ 3. De Vlaamse Regering kan voor elk geval afzonderlijk bepalen of het voor de warmte- of koudenetbeheerder van algemeen nut is om leidingen van een warmte- of koudenet aan te leggen boven of onder private onbebouwde gronden en welke voorwaarden daarbij gelden.
De warmte- of koudenetbeheerder heeft in dat geval het recht de leidingen van een warmte- of koudenet aan te leggen boven of onder die gronden, voor het toezicht daarop te zorgen en de noodzakelijke onderhouds- en herstellingswerken uit te voeren.
```

### flemish-energy-decree-2009 p-02f7ec3708b7fbe1f0bb4249 (context by lk-0759b90a-b7b1-42ae-8efd-7cb0bcd49b10)

```text
Behalve in de gevallen, vermeld in artikel 6.2.2, heeft iedere huishoudelijke afnemer van thermische energie via een warmte- of koudenet recht op een ononderbroken toevoer van thermische energie.
De kosten voor de levering van thermische energie zijn altijd ten laste van de huishoudelijke afnemer van thermische energie.
```

### flemish-energy-decree-2009 p-112ce9ac60ff934670d8df34 (cited by lk-0759b90a-b7b1-42ae-8efd-7cb0bcd49b10, lk-4db62a0c-58a4-4d4a-9c9b-e15a2736c1ee)

```text
§ 1. De warmte- of koudenetbeheerder kan de toevoer van thermische energie alleen in de volgende gevallen afsluiten:
1° bij een onmiddellijke bedreiging van de veiligheid, zolang die toestand duurt;
2° bij een leegstaande woning, na het volgen van een procedure die door de Vlaamse Regering wordt bepaald;
3° bij fraude van de huishoudelijke afnemer van thermische energie, na het volgen van een procedure die door de Vlaamse Regering wordt bepaald;
4° als de huishoudelijke afnemer van thermische energie geen wanbetaler is en weigert om een leveringscontract te sluiten, na het volgen van een procedure die door de Vlaamse Regering wordt bepaald;
5° als de huishoudelijke afnemer van thermische energie weigert om aan de warmte- of koudenetbeheerder toegang te verlenen tot de ruimte waarin de warmtewisselaar en de installatie voor de registratie van geleverde thermische energie zijn opgesteld, waarover hij het eigendoms- of gebruiksrecht heeft, voor de plaatsing, de inschakeling, de controle of de meteropname van de warmtewisselaar en de installatie voor de registratie van geleverde thermische energie;
6° als de huishoudelijke afnemer van thermische energie weigert om een afbetalingsplan te sluiten of als hij het gesloten afbetalingsplan niet naleeft, onder de voorwaarden die door de Vlaamse Regering worden bepaald, en na het volgen van een procedure die door de Vlaamse Regering wordt bepaald;
7° als het leveringscontract van de huishoudelijke afnemer van thermische energie is opgezegd om een andere reden dan wanbetaling en als de huishoudelijke afnemer van thermische energie binnen een periode die door de Vlaamse Regering wordt vastgelegd, geen leveringscontract heeft gesloten, tenzij de betreffende afnemer van thermische energie kan aantonen dat hij geen leveringscontract heeft kunnen sluiten.
In de gevallen, vermeld in het eerste lid, 5°, 6° en 7°, is de afsluiting pas mogelijk na een advies van de lokale adviescommissie.
In de gevallen, vermeld in het eerste lid, 5°, 6° en 7°, kan de Vlaamse Regering de afsluiting van de toevoer van thermische energie in bepaalde periodes beperken of verbieden.
De warmte- of koudenetbeheerder kan alleen in het voordeel van de huishoudelijke afnemer van thermische energie afwijken van het advies van de lokale adviescommissie.
```

### flemish-energy-decree-2009 p-5263c5004102ce21ba80aa26 (cited by lk-0759b90a-b7b1-42ae-8efd-7cb0bcd49b10, lk-4db62a0c-58a4-4d4a-9c9b-e15a2736c1ee)

```text
§ 2. In het geval, vermeld in paragraaf 1, eerste lid, 1°, zijn alle kosten die verbonden zijn aan de afsluiting of heraansluiting van de huishoudelijke afnemer van thermische energie, ten laste van de warmte- of koudenetbeheerder, tenzij de warmte- of koudenetbeheerder kan aantonen dat de oorzaak van de onveiligheid toegeschreven kan worden aan de huishoudelijke afnemer van thermische energie of aan de eigenaar van de woning.
In de gevallen, vermeld in paragraaf 1, eerste lid, 2°, zijn alle kosten die verbonden zijn aan de afsluiting en de heraansluiting van de woning, ten laste van de eigenaar van de woning.
In de gevallen, vermeld in paragraaf 1, eerste lid, 3°, 4°, 5°, 6° en 7°, zijn alle kosten die verbonden zijn aan de afsluiting en de heraansluiting van de huishoudelijke afnemer van thermische energie, ten laste van die huishoudelijke afnemer.
In afwijking van de vorige leden zijn de kosten die verbonden zijn aan de heraansluiting, altijd ten laste van de warmte- of koudenetbeheerder als blijkt dat de huishoudelijke afnemer van thermische energie ten onrechte is afgesloten.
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

### flemish-energy-decree-2009 p-5f3820b01eeb5ca2d799cb09 (context by lk-23bc356e-c3d2-485f-9f22-a34350a7c12f)

```text
§ 3. De voorwaarden, vermeld in § 2, 4°, hebben onder meer betrekking op de activiteiten van de netbeheerder, de deelneming van andere ondernemingen in de netbeheerder, de deelneming van de netbeheerder in andere ondernemingen, de verhouding van de netbeheerder tot derden, het bestuursorgaan van de netbeheerder, het orgaan dat belast is met de dagelijkse leiding van de netbeheerder en de personeelsleden van de netbeheerder.
```

### flemish-energy-decree-2009 p-a1c0bf7882c4661901941a49 (context by lk-4db62a0c-58a4-4d4a-9c9b-e15a2736c1ee)

```text
§ 3. De Vlaamse Regering bepaalt de voorwaarden voor een heraansluiting en de termijnen waarin de heraansluiting van de toevoer van thermische energie wordt uitgevoerd.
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

### flemish-energy-decree-2009 p-983107220d2c4954c9cd71fa (context by lk-ae3f4d18-2019-4efe-a1bd-2d930ba78f07)

```text
[... (vernietigd bij arrest 5/2021 van het Grondwettelijk Hof van 14 januari 2021)]
```

### flemish-energy-decree-2009 p-08bcfbd3f1830073f55abce8 (cited by lk-ae3f4d18-2019-4efe-a1bd-2d930ba78f07)

```text
Artikel 4.1.8, § 2, is niet van toepassing op de productie van thermische energie in projecten die op datum 1 januari 2018 al in aanbouw of operationeel zijn, of waarvoor op die datum de nodige vergunningen werden verkregen.
```

### flemish-energy-decree-2009 p-9276d9edee8b9a338815cd19 (context by lk-ae3f4d18-2019-4efe-a1bd-2d930ba78f07)

```text
Met toepassing van artikel 23, lid 1, e) en h), van de verordening (EU) 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG (algemene verordening gegevensbescherming) kunnen de personeelsleden die bevoegd zijn om toezicht uit te oefenen, vermeld in artikel 13.1.1, § 1 en de toezichthouders, vermeld in artikel 13.1.2, § 2, eerste lid, artikel 13.1.3, eerste lid, artikel 13.1.4, § 1, eerste lid, artikel 13.1.5, § 1, eerste lid, artikel 13.1.6, eerste lid en artikel 13.1.7, eerste lid, beslissen de verplichtingen en de rechten, vermeld in artikel 12 tot en met 22 van de voormelde verordening, niet toe te passen bij de verwerkingen van persoonsgegevens in het kader van een onderzoek dat betrekking heeft op een welbepaalde natuurlijke persoon, als voldaan is aan de voorwaarden, vermeld in het tweede tot en met het tiende lid.
De afwijkingsmogelijkheid, vermeld in het eerste lid, geldt alleen gedurende de periode waarin de betrokkene het voorwerp uitmaakt van een controle, een onderzoek of de voorbereidende werkzaamheden die daarmee verband houden, in het kader van de decretale en reglementaire opdrachten van de personeelsleden die bevoegd zijn om toezicht uit te oefenen, vermeld in artikel 13.1.1, § 1 en de toezichthouders, vermeld in artikel 13.1.2, § 2, eerste lid, artikel 13.1.3, eerste lid, artikel 13.1.4, § 1, eerste lid, artikel 13.1.5, § 1, eerste lid, artikel 13.1.6, eerste lid en artikel 13.1.7, eerst lid, op voorwaarde dat het voor het goede verloop van het onderzoek noodzakelijk is of kan zijn dat de verplichtingen en de rechten, vermeld in artikel 12 tot en met 22 van de voormelde verordening, niet worden toegepast.
De duur van de voorbereidende werkzaamheden mag in voorkomend geval niet meer bedragen dan een jaar vanaf de ontvangst van een verzoek tot uitoefening van een van de rechten, vermeld in artikel 12 tot en met 22 van de voormelde verordening.
De persoonsgegevens, vermeld in het eerste lid, worden niet langer bewaard dan nodig is voor de doeleinden waarvoor ze worden verwerkt.
De afwijkingsmogelijkheid, vermeld in het eerste lid, heeft geen betrekking op de gegevens die losstaan van het voorwerp van het onderzoek dat of van de controle die de weigering of beperking van de rechten, vermeld in het eerste lid, rechtvaardigt.
Als de betrokkene in het geval, vermeld in het eerste lid, tijdens de periode, vermeld in het tweede lid, een verzoek indient op basis van artikel 12 tot en met 22 van de voormelde verordening, bevestigt de bevoegde functionaris voor gegevensbescherming de ontvangst daarvan.
De bevoegde functionaris voor gegevensbescherming brengt de betrokkene schriftelijk, zo snel mogelijk en in elk geval binnen een maand vanaf de dag die volgt op de dag waarop hij het verzoek heeft ontvangen, op de hoogte van elke weigering of beperking van de rechten, vermeld in het eerste lid. De verdere informatie over de nadere redenen voor die weigering of die beperking hoeft niet te worden verstrekt als dat de decretale en reglementaire opdrachten van de personeelsleden die bevoegd zijn om toezicht uit te oefenen, vermeld in artikel 13.1.1, § 1 en de toezichthouders, vermeld in artikel 13.1.2, § 2, eerste lid, artikel 13.1.3, eerste lid, artikel 13.1.4, § 1, eerste lid, artikel 13.1.5, § 1, eerste lid, artikel 13.1.6, eerste lid en artikel 13.1.7, eerste lid, zou ondermijnen, met behoud van de toepassing van het achtste lid. Als het nodig is, kan de voormelde termijn met twee maanden worden verlengd, rekening houdend met het aantal aanvragen en de complexiteit ervan. De verwerkingsverantwoordelijke brengt de betrokkene binnen een maand vanaf de dag die volgt op de dag waarop hij het verzoek heeft ontvangen, op de hoogte van die verlenging en van de redenen voor het uitstel.
De bevoegde functionaris voor gegevensbescherming informeert de betrokkene ook over de mogelijkheid om een verzoek in te dienen bij de Vlaamse toezichtcommissie voor de verwerking van persoonsgegevens conform artikel 10/5 van het decreet van 18 juli 2008 betreffende het elektronische bestuurlijke gegevensverkeer en om een beroep in rechte in te stellen.
De bevoegde functionaris voor gegevensbescherming noteert de feitelijke of juridische gronden waarop de beslissing is gebaseerd. Die informatie houdt hij ter beschikking van de voormelde Vlaamse toezichtcommissie.
Nadat het onderzoek afgesloten is, worden de rechten, vermeld in artikel 13 tot en met 22 van de voormelde verordening, in voorkomend geval, conform artikel 12 van de voormelde verordening opnieuw toegepast.
Als een dossier dat persoonsgegevens als vermeld in het eerste lid, bevat, naar het Openbaar Ministerie is gestuurd en kan leiden tot activiteiten onder leiding van het Openbaar Ministerie of een onderzoeksrechter, en er onduidelijkheid is over het geheim van het onderzoek onder leiding van het Openbaar Ministerie of een onderzoeksrechter, mag de bevoegde functionaris voor gegevensbescherming op verzoek van de betrokkene overeenkomstig artikel 12 tot en met 22 van de voormelde verordening pas antwoorden nadat het Openbaar Ministerie of, in voorkomend geval, de onderzoeksrechter heeft bevestigd dat een antwoord het onderzoek niet in het gedrang brengt of kan brengen.
```

### flemish-energy-decree-2009 p-ade2381b72a9b79370c295e7 (context by lk-b2a70b1a-178c-43c2-9f51-e62464129585)

```text
§ 3. Als partijen niet tot een minnelijke overeenkomst komen, wordt het geschil voorgelegd aan de vrederechter.
```

### flemish-energy-decree-2009 p-72b2eb98162eedd6fa3af3ca (cited by lk-b2a70b1a-178c-43c2-9f51-e62464129585)

```text
De uitoefening door de warmte- of koudenetbeheerder van het recht, vermeld in artikel 4/1.1.7, kan de eigenaar, pachter, domeinbeheerder of de houder van een zakelijk recht op het bewuste onroerend goed niet hinderen in zijn recht van omheinen, afbreken, verbouwen, herstellen of bouwen.
Als de eigenaar, pachter, domeinbeheerder of houder van een zakelijk recht een dergelijk recht als vermeld in het eerste lid, wil uitoefenen, moet de warmte- of koudenetbeheerder de ondergrondse leidingen en de bovengrondse leidingen die geplaatst zijn op de onbebouwde grond, wegnemen, verplaatsen of aanpassen als ze de uitvoering van de rechten, vermeld in het eerste lid, hinderen. De eigenaar, pachter, domeinbeheerder of de houder van een zakelijk recht op het bewuste onroerend goed bezorgt de betrokken warmte- of koudenetbeheerder dat verzoek minstens zes maanden voor de geplande start van de werken.
De kosten voor het wegnemen, verplaatsen of aanpassen zijn ten laste van de warmte- of koudenetbeheerder in kwestie.
De betrokken warmte- of koudenetbeheerder kan die kosten terugvorderen van respectievelijk de eigenaar, pachter, domeinbeheerder of van de houder van een zakelijk recht als die nog niet gestart is met de werken binnen een termijn van drie jaar na het verzoek tot wegneming, verplaatsing of aanpassing.
```

### flemish-energy-decree-2009 p-3bd50d4cd71b20e17f90d157 (context by lk-b2a70b1a-178c-43c2-9f51-e62464129585, lk-cbf5c816-2097-4a2d-bced-126078126cd8)

```text
§ 1. Warmte- of koudenetbeheerders die daartoe gemachtigd zijn door de Vlaamse Regering, kunnen overeenkomstig de reglementering over de onteigening ten algemenen nutte in eigen naam en voor eigen rekening onroerende goederen onteigenen die voor de rechtstreekse verwezenlijking van hun doel nodig zijn, met uitzondering van het gewestelijk openbaar domein.
De onteigeningen, vermeld in het eerste lid, zullen worden gevorderd met toepassing van de gemeenrechtelijke onteigeningsprocedure of van de rechtspleging in urgente omstandigheden.
```

### flemish-energy-decree-2009 p-f9defd775221b5d354d2f9b2 (cited by lk-cbf5c816-2097-4a2d-bced-126078126cd8)

```text
§ 2. In afwijking van paragraaf 1 kan de Vlaamse Regering aan de warmte- of koudenetbeheerder op het gewestelijk openbaar domein domeintoelatingen, vergunningen voor privatief gebruik of domeinconcessies verlenen via het gelasten van de door haar of bij decreet aangestelde domeinbeheerder.
```

### flemish-energy-decree-2009 p-b95a02ed4864a16571c7ed65 (context by lk-cbf5c816-2097-4a2d-bced-126078126cd8)

```text
De warmte- of koudenetbeheerders kunnen voor de unieke identificatie van warmte- of koudenetgebruikers het ondernemingsnummer, het rijksregisternummer of het vreemdelingennummer opvragen en gebruiken.
```

### flemish-energy-decree-2009 p-88fec79c126d4067b2ab0698 (context by lk-fd385f25-f964-4d70-96d9-52f7721432c0)

```text
§ 1. Een netbeheerder en zijn werkmaatschappij mogen geen elektriciteitsopslagfaciliteiten bezitten, ontwikkelen, beheren of exploiteren.
In afwijking van het eerste lid mogen de netbeheerders elektriciteitsopslagfaciliteiten bezitten, ontwikkelen, beheren of exploiteren als het gaat om volledig geïntegreerde netwerkcomponenten en de Vlaamse Nutsregulator zijn goedkeuring heeft verleend of als aan elk van de volgende voorwaarden is voldaan:
1° andere partijen, na een open, transparante en niet-discriminerende aanbestedingsprocedure, die de Vlaamse Nutsregulator toetst en goedkeurt, hebben geen recht verworven om dergelijke faciliteiten te bezitten, te ontwikkelen, te beheren of te exploiteren, of kunnen die diensten niet tegen redelijke kosten en binnen een redelijke termijn aanbieden;
2° dergelijke faciliteiten zijn nodig voor de netbeheerders om hun verplichtingen na te leven in het kader van een efficiënt, betrouwbaar en veilig beheer van het distributiesysteem, vermeld in titel IV van dit decreet. De faciliteiten worden niet gebruikt om elektriciteit op de elektriciteitsmarkten of op de markten voor lokaal congestiebeheer te kopen of te verkopen;
3° de Vlaamse Nutsregulator heeft de noodzaak van een dergelijke afwijking beoordeeld, heeft de aanbestedingsprocedure, waaronder de voorwaarden van die aanbestedingsprocedure, geëvalueerd en heeft zijn goedkeuring verleend.
De Vlaamse Nutsregulator kan regels of inkoopbepalingen opstellen voor de aanbestedingsprocedure om de billijkheid van de procedure te garanderen.
```

