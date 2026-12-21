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
  "seconds": 8.4,
  "detail": "run by the remote factory executor at 3205461780bab2bf7f80fb2e79e6c0798892f1be"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 3.3,
  "detail": "run by the remote factory executor at 3205461780bab2bf7f80fb2e79e6c0798892f1be"
 }
]
```

## lk-1f24c4e7-c06c-4c1a-aa1c-f20b20238f63

- inputSha256: `521d6a46f3cbaf81b6c9143e45bb0e7f334f9cac6592648a9681f778d2d7a093`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-4b3641c70424770fe35bb2d6 (context), flemish-energy-decree-2009/p-f19bbe04f3a608980dd66e0b (cited), flemish-energy-decree-2009/p-087d19dd62d67cb0224086aa (context)

```json
{"schemaVersion":"1.1.0","id":"lk-1f24c4e7-c06c-4c1a-aa1c-f20b20238f63","kind":"obligation","title":"Public-domain authorisation for electricity and gas infrastructure","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-f19bbe04f3a608980dd66e0b","versionId":"1445181","versionStart":"2022-04-09","versionEnd":"2999-12-31","quote":"§ 1. De netbeheerder heeft het recht het openbaar domein en de gemeentewegen te gebruiken voor de aanleg en het onderhoud van aardgasleidingen en elektrische lijnen boven of onder het openbaar domein, de gemeentewegen, en de bijbehorende uitrustingen, als hij over een voorafgaandelijke domeintoelating van de domeinbeheerder beschikt. Daarbij gelden de voorwaarden die de domeinbeheerder nuttig acht bij de verlening van de domeintoelating."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-f19bbe04f3a608980dd66e0b","versionId":"1445181","versionStart":"2022-04-09","versionEnd":"2999-12-31","quote":"In afwijking van het eerste lid en onverminderd de bepalingen van artikel 4.1.28 hebben de netbeheerders, waarvan de gemeenten enerzijds geheel of gedeeltelijk en anderzijds rechtstreeks of onrechtstreeks aandeelhouder zijn, het recht om op het openbaar domein en de gemeentewegen die beheerd worden door een van hun deelnemende gemeenten, distributienetten aan te leggen, te onderhouden en uit te baten."}],"actor":{"text":"Network operator","evidenceIds":["e1","e2"]},"action":{"text":"Obtain prior public-domain authorisation from the domain manager for use of public domain and municipal roads for laying and maintaining the relevant infrastructure; comply with its conditions.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Electricity lines, gas pipes and associated equipment over or under the public domain or municipal roads.","evidenceIds":["e1","e2"]}],"exceptions":[{"text":"Specified municipally owned network operators have the stated right on participating municipalities' public domain and roads, without prejudice to article 4.1.28.","evidenceIds":["e1","e2"]}],"timing":[{"text":"Before use, where authorisation required.","evidenceIds":["e1","e2"]}],"limitations":["Article 4.1.27 §1. Verify municipal ownership and article 4.1.28. Not a substitute for traffic, excavation or other permits.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-20462924-fad4-43c3-b28b-78b69c1de3de

- inputSha256: `b1de56f5270a23cca1aa3aba74076d81a9c4e5d1faf1ee4f5bb01d8d0be4cfb8`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-59bba2c9e71928c630db4b7f (context), flemish-energy-decree-2009/p-10d34c303408476458c499da (cited), flemish-energy-decree-2009/p-2a3769da145e3e7ec711719e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-20462924-fad4-43c3-b28b-78b69c1de3de","kind":"financial","title":"Late or absent EPB declaration sanctions","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-10d34c303408476458c499da","versionId":"1540875","versionStart":"2026-03-21","quote":"§ 5. Als een EPB-aangifte laattijdig of helemaal niet wordt ingediend, maant het VEKA de aangifteplichtige aan om binnen een gestelde termijn de betreffende verplichtingen na te leven."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-10d34c303408476458c499da","versionId":"1540875","versionStart":"2026-03-21","quote":"Als de aangifteplichtige bij het verstrijken van de termijn, vermeld in het eerste lid, in gebreke blijft, legt het VEKA de aangifteplichtige een administratieve geldboete op. Die administratieve geldboete bedraagt 1000 euro voor elke EPB-aangifte die niet of te laat is ingediend, vermeerderd met 1 euro per kubieke meter nieuw gecreëerd beschermd volume of bij renovatie of functiewijziging nieuw gecreëerd beschermd volume. Het VEKA legt ook een nieuwe termijn vast waarin de betreffende verplichting moet worden nageleefd. De maximale boete bedraagt 10.000 euro per EPB-aangifte die niet of te laat is ingediend."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-10d34c303408476458c499da","versionId":"1540875","versionStart":"2026-03-21","quote":"Als de aangifteplichtige bij het verstrijken van de termijn, vermeld in het tweede lid, in gebreke blijft, legt het VEKA de aangifteplichtige een administratieve geldboete op in de vorm van een dwangsom. Die bedraagt 10 euro per dag dat de in het tweede lid vermelde termijn wordt overschreden."},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-10d34c303408476458c499da","versionId":"1540875","versionStart":"2026-03-21","quote":"Als de aangifteplichtige bij het verstrijken van de termijn, vermeld in het eerste lid, in gebreke blijft en uit een controle blijkt dat de EPB-eisen niet werden gerespecteerd, legt het VEKA, naast de administratieve geldboete, vermeld in het tweede lid, de aangifteplichtige een administratieve geldboete op die het dubbele bedraagt van de administratieve geldboete die berekend is volgens de bepalingen van artikel 13.4.6. Voor de bepaling van die administratieve geldboete worden daarbij de waarden die vastgesteld zijn in de EPB-aangifte, vervangen door de waarden vastgesteld bij controle."}],"actor":{"text":"EPB declarant subject to article 13.4.5(5).","evidenceIds":["e1"]},"action":{"text":"After VEKA notice and continued default, the fine is EUR 1,000 per missing or late declaration plus EUR 1 per cubic metre of newly created protected volume, capped at EUR 10,000 per declaration. Continued default beyond the new deadline triggers EUR 10/day. If inspection also establishes unmet EPB requirements at the stated stage, an additional fine equals double the article 13.4.6 calculation using inspection values.","evidenceIds":["e1","e2","e3","e4"]},"limitations":["P1-011 package rq-fa5b756d52c7318f0a36359912d42929. Archived Codex versions beginning 21 March 2026; verify authentic current text and commencement.","The additional noncompliance fine is distinct from the declaration fine. Verify notice, responsible declarant, volume and article 13.4.6 calculation.","Independent review required. No executable rule; empty collections do not imply absence."]}
```

## lk-221a89f7-e261-463b-ae28-4c3dd10dca67

- inputSha256: `137eaa495c6107c8b22220132a8cc6be14d756ac499e08bad2567677eeda7ffa`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-d6be34eb4341709e29213504 (context), flemish-energy-decree-2009/p-56064fa42be40c0c7d1581d6 (cited), flemish-energy-decree-2009/p-511badb7f6b55a3cdcd41aed (context)

```json
{"schemaVersion":"1.1.0","id":"lk-221a89f7-e261-463b-ae28-4c3dd10dca67","kind":"reference","title":"Distribution network designation and geographic scale","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-56064fa42be40c0c7d1581d6","versionId":"1507309","versionStart":"2025-01-01","quote":"De Vlaamse Nutsregulator wijst, voor een aaneensluitend geografisch afgebakend gebied met minstens 200.000 aangesloten afnemers, een rechtspersoon aan die belast is met het beheer van het elektriciteits- en het aardgasdistributienet in dat gebied."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-56064fa42be40c0c7d1581d6","versionId":"1507309","versionStart":"2025-01-01","quote":"In afwijking van het eerste lid wordt voor de beoordeling of een netbeheerder over een geografisch aaneensluitend afgebakend gebied met minstens 200.000 aangesloten afnemers beschikt echter geen rekening gehouden met het grondgebied van de gemeente Voeren en het grondgebied van de gemeente Baarle-Hertog dat volledig omgeven is door Nederlands grondgebied."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-56064fa42be40c0c7d1581d6","versionId":"1507309","versionStart":"2025-01-01","quote":"In afwijking van het eerste lid kan de Vlaamse Nutsregulator, voor het grondgebied van de gemeente Baarle-Hertog dat volledig omgeven is door Nederlands grondgebied en als daarvoor een technische of financiële noodzaak bestaat, een verschillende elektriciteitsdistributienetbeheerder en aardgasdistributienetbeheerder aanstellen."},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-56064fa42be40c0c7d1581d6","versionId":"1507309","versionStart":"2025-01-01","quote":"Als het distributienet in kwestie geheel of gedeeltelijk eigendom is van een gemeente of groep van gemeenten, doet de Vlaamse Nutsregulator de aanwijzing op voorstel van die gemeente of groep van gemeenten. De Vlaamse Nutsregulator kan alleen afwijken van dit voorstel, als de voorgestelde netbeheerder niet voldoet aan de voorwaarden, vastgesteld ter uitvoering van artikel 4.1.4, § 1, 1°."}],"actor":{"text":"Flemish Utilities Regulator","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"Designate legal person for electricity and gas distribution in contiguous defined territory; respect municipal proposal for municipally owned networks unless nominee fails statutory conditions.","evidenceIds":["e1","e2","e3","e4"]},"exceptions":[{"text":"Voeren and Dutch-enclosed territory of Baarle-Hertog excluded from geographic assessment; separate electricity and gas operators may be designated in latter territory if technically or financially necessary.","evidenceIds":["e1","e2","e3","e4"]}],"quantities":[{"text":"At least 200,000 connected customers for ordinary territory.","evidenceIds":["e1","e2","e3","e4"]}],"limitations":["Article 4.1.1. assigned blocks 1–4. Verify cross-referenced provisions, actual implementing rules, operative version and actor classification. Historical dates and monetary amounts are not verified current entitlements or sanctions. Delegated authority is not automatic permission.","Archived wording only; independent legal review required. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-22b72f6b-d3b8-4efb-925a-1e4dc1a9908f

- inputSha256: `1d401d624869841dcc0923efc410dee89d903665fdbf6ce3f9a968cae6cea37d`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-2d5b4aea00ddc653fe87a847 (context), flemish-energy-decree-2009/p-47337c45757c48ac9abbc7c7 (cited), flemish-energy-decree-2009/p-6c8c5a2cbac75d071a30c036 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-22b72f6b-d3b8-4efb-925a-1e4dc1a9908f","kind":"financial","title":"Renewable minimum support for transmission-connected and island installations","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-47337c45757c48ac9abbc7c7","versionId":"1507393","versionStart":"2025-01-01","quote":"§ 3. De netbeheerder die overeenkomstig de federale Elektriciteitswet ook als transmissienetbeheerder is aangewezen, kent voor installaties die aangesloten zijn op het transmissienet, of op gesloten distributienetten of op gesloten industriële netten, vermeld in artikel 2, 41°, van de federale Elektriciteitswet, gekoppeld aan zijn net of voor installaties in eilandwerking, een minimumsteun, als bepaald in paragraaf 1, toe per overgedragen groenestroomcertificaat dat werd toegekend ter uitvoering van artikel 7.1.1. Voor installaties met startdatum voor 1 januari 2013 geldt deze verplichting enkel voor groenestroomcertificaten toegekend vanaf 1 juli 2013. Paragrafen 1 en 2 zijn van overeenkomstige toepassing."}],"actor":{"text":"Network operator also designated transmission operator under federal Electricity Act","evidenceIds":["e1"]},"action":{"text":"Grant paragraph 1 minimum support per transferred article 7.1.1 green certificate to eligible transmission-connected, coupled closed distribution or industrial network, or island installations.","evidenceIds":["e1"]},"conditions":[{"text":"For pre-2013 start dates, only certificates awarded from 1 July 2013.","evidenceIds":["e1"]}],"limitations":["Article 7.1.6.. Verify operative version, precise referenced conditions, implementing rules and project-specific classification. Historical dates, rates and support periods do not establish current eligibility. Where a schedule is cited, use exact source rows, not this summary.","Archived wording only; independent legal review required. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-23993d3b-1706-4f3e-b71f-c80738c5cc9c

- inputSha256: `8f70fb3541b977e1146704f442ffea988ce849646a76fd8fac96992955793283`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-821cde95edd32b050da68657 (context), flemish-energy-decree-2009/p-f0e8b18df85f5b378bf72b36 (cited), flemish-energy-decree-2009/p-cb4a823dbdc8570525ded8d1 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-23993d3b-1706-4f3e-b71f-c80738c5cc9c","kind":"financial","title":"Energy renovation support programme for new owners","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-f0e8b18df85f5b378bf72b36","versionId":"1423146","versionStart":"2021-04-22","quote":"De Vlaamse Regering kan een steunprogramma opstellen ter ondersteuning van de energetische renovatie van niet-energiezuinige woningen of wooneenheden met tegemoetkomingen ten voordele van nieuwe eigenaars van die woningen of wooneenheden."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-f0e8b18df85f5b378bf72b36","versionId":"1423146","versionStart":"2021-04-22","quote":"Deze tegemoetkoming kan de vorm aannemen van een rentesubsidie."}],"actor":{"text":"Flemish Government.","evidenceIds":["e1","e2"]},"action":{"text":"May establish a support programme for energy renovation, potentially as an interest subsidy.","evidenceIds":["e1","e2"]},"conditions":[{"text":"New owners of non-energy-efficient homes or dwelling units.","evidenceIds":["e1","e2"]}],"limitations":["Article 8.2.3 §1; enabling provision only, not proof of available support or eligibility.","Archived source wording only. Verify authentic publication, later amendments, effective dates, related provisions and actual applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-23bc356e-c3d2-485f-9f22-a34350a7c12f

- inputSha256: `a05dae58cce0f9e74504b7abf1d0dff58cf7cd9dc8d91a225a8d0a45325991e2`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-5f3820b01eeb5ca2d799cb09 (context), flemish-energy-decree-2009/p-6b93488bc81c3c62bd231477 (cited), flemish-energy-decree-2009/p-fa215434f7a22546548cb14f (context)

```json
{"schemaVersion":"1.1.0","id":"lk-23bc356e-c3d2-485f-9f22-a34350a7c12f","kind":"reference","title":"Termination and revocation of network designation","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-6b93488bc81c3c62bd231477","versionId":"1507311","versionStart":"2025-01-01","quote":"§ 4. De voorwaarden en gevallen waarin kan of moet worden overgegaan tot wijziging van de aanwijzing of beëindiging van de aanwijzing van de netbeheerder, vermeld in § 1, 2°, bepalen onder meer dat de aanwijzing van de netbeheerder eindigt bij faillissement, ontbinding of fusie en dat de Vlaamse Nutsregulator de aanwijzing van een netbeheerder kan herroepen, op voorwaarde dat die werd gehoord of naar behoren werd opgeroepen, bij :"},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-6b93488bc81c3c62bd231477","versionId":"1507311","versionStart":"2025-01-01","quote":"1° een significante wijziging in het aandeelhouderschap van de netbeheerder of de werkmaatschappij waarop de netbeheerder een beroep doet, die de onafhankelijkheid van het beheer van het net of de activiteiten inzake databeheer in kwestie in gevaar zou kunnen brengen;"},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-6b93488bc81c3c62bd231477","versionId":"1507311","versionStart":"2025-01-01","quote":"2° een grove tekortkoming van de netbeheerder of de werkmaatschappij waarop hij een beroep doet, met betrekking tot de verplichtingen krachtens dit decreet of de uitvoeringsbepalingen ervan."},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-6b93488bc81c3c62bd231477","versionId":"1507311","versionStart":"2025-01-01","quote":"3° een grove tekortkoming met betrekking tot de naleving van de algemene verordening gegevensbescherming."}],"actor":{"text":"Flemish Utilities Regulator","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"Apply termination upon bankruptcy, dissolution or merger; may revoke designation after hearing or proper summons for specified significant shareholder change threatening independence, serious statutory breach or serious GDPR breach.","evidenceIds":["e1","e2","e3","e4"]},"limitations":["Article 4.1.4. assigned blocks 13–16. Verify cross-referenced provisions, actual implementing rules, operative version and actor classification. Historical dates and monetary amounts are not verified current entitlements or sanctions. Delegated authority is not automatic permission.","Archived wording only; independent legal review required. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-25d5af94-5f8a-4076-ab9d-49d5bd344598

- inputSha256: `609a0bd556fea5b3f6556851d62e98ae9b3b34d8b2f7860ecff3ad46d1203065`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-158fb67c86e039bc42fb7c00 (context), flemish-energy-decree-2009/p-8bc2c9b2c1a2e315278cdd43 (cited), flemish-energy-decree-2009/p-f515228711689769dde7cf2a (context)

```json
{"schemaVersion":"1.1.0","id":"lk-25d5af94-5f8a-4076-ab9d-49d5bd344598","kind":"exception","title":"Possible EPB derogations for temporary and small detached buildings","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-8bc2c9b2c1a2e315278cdd43","versionId":"1445195","versionStart":"2022-04-09","quote":"De Vlaamse Regering kan vrijstellingen of afwijkingen toestaan op de door haar vastgestelde EPB-eisen :"},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-8bc2c9b2c1a2e315278cdd43","versionId":"1445195","versionStart":"2022-04-09","quote":"6° voor tijdelijke constructies;"},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-8bc2c9b2c1a2e315278cdd43","versionId":"1445195","versionStart":"2022-04-09","quote":"7° voor alleenstaande gebouwen met een totale bruikbare vloeroppervlakte van minder dan 50 m2;"}],"actor":{"text":"Flemish Government","evidenceIds":["e1","e2","e3"]},"action":{"text":"May grant exemptions or derogations from the EPB requirements it establishes.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Temporary structures or detached buildings within the stated floor-area limit.","evidenceIds":["e1","e2","e3"]}],"quantities":[{"text":"Detached building total usable floor area strictly below 50 m².","evidenceIds":["e1","e2","e3"]}],"limitations":["Article 11.1.4 points 6–7: statutory discretion, not automatic exemption. Other categories are not assessed by this proposition; verify implementing rules.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-26d0bc62-32af-4f48-9ed4-b1fc95fef6b9

- inputSha256: `8842a73eaeabd940ba192668a985d25b0b75f3880690603a7ceb9a57f5f69153`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-0bdfd8764df95ba7b277d968 (context), flemish-energy-decree-2009/p-72ebf91a9bee1c6684437964 (cited), flemish-energy-decree-2009/p-e8ee39f70dd8bcec39509c72 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-26d0bc62-32af-4f48-9ed4-b1fc95fef6b9","kind":"reference","title":"Delegated grant portal data accuracy procedure","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-72ebf91a9bee1c6684437964","versionId":"1504095","versionStart":"2024-05-27","quote":"§ 5. De Vlaamse Regering stelt de werkwijze vast die de diensten van de Vlaamse overheid die de Vlaamse Regering aanwijst, vermeld in paragraaf 2, eerste lid, of de distributienetbeheerder of zijn werkmaatschappij, vermeld in paragraaf 2, tweede lid, dient toe te passen om erop toe te zien dat de opgevraagde en verwerkte persoonsgegevens juist zijn en geactualiseerd worden."}],"actor":{"text":"Flemish Government","evidenceIds":["e1"]},"action":{"text":"Establish procedure for designated services or distribution network operator or operating company to ensure requested and processed personal data are accurate and updated.","evidenceIds":["e1"]},"limitations":["Article 12.6.1 §5. Verify actual procedure and controller obligations.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-294a2dcf-b8c9-44f0-81d0-77d24e5787ae

- inputSha256: `f7544841d407202603800a945026175b3cbfc43051ecfa84619907fffdd8b0f2`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-2b6fd0d3ae6c2299b1d87e95 (context), flemish-energy-decree-2009/p-e2a362024e5a3027fd87faa6 (cited), flemish-energy-decree-2009/p-ecb578f928c47ecd5f837215 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-294a2dcf-b8c9-44f0-81d0-77d24e5787ae","kind":"reference","title":"EPB reporter multi-unit K-level reporting corrections","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-e2a362024e5a3027fd87faa6","versionId":"1490046","versionStart":"2023-12-17","quote":"In afwijking van het eerste lid wordt voor een gebouw dat meerdere EPB-eenheden bevat, (met uitzondering van « aangrenzende onverwarmde ruimten » en de « gemeenschappelijke delen ») de boete verdeeld pro rata van het aandeel van de warmteverliesoppervlakte elk EPB-eenheid in de warmteverliesoppervlakte van het totale K-peilvolume exclusief « gemeenschappelijke delen ». De som van alle effectieve individuele boeten is dan gelijk aan de totale boete berekend voor het geheel."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-e2a362024e5a3027fd87faa6","versionId":"1490046","versionStart":"2023-12-17","quote":"Voor elke overschrijding van het K-peil wordt de overeenkomstige afwijking op het vlak van thermische isolatie voor elk EPB-eenheid dat deel uitmaakt van hetzelfde K- peilvolume, uitgedrukt in W/K, als volgt bepaald :"},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-e2a362024e5a3027fd87faa6","versionId":"1490046","versionStart":"2023-12-17","quote":"0.01(Kvaststelling - Kaangifte)AT, vaststelling *AT,EPB-eenheid / (AT,vaststelling - AT,GD)"},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-e2a362024e5a3027fd87faa6","versionId":"1490046","versionStart":"2023-12-17","quote":"Kvaststelling de bij controle vastgestelde waarde van het K-peil;"},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-e2a362024e5a3027fd87faa6","versionId":"1490046","versionStart":"2023-12-17","quote":"Kaangifte de in de EPB-aangifte vermelde waarde van het K-peil;"},{"id":"e6","sourceId":"flemish-energy-decree-2009","passageId":"p-e2a362024e5a3027fd87faa6","versionId":"1490046","versionStart":"2023-12-17","quote":"AT, vaststelling de bij de controle vastgestelde warmteverliesoppervlakte van het betreffende K-peilvolume, in m2;"},{"id":"e7","sourceId":"flemish-energy-decree-2009","passageId":"p-e2a362024e5a3027fd87faa6","versionId":"1490046","versionStart":"2023-12-17","quote":"AT,EPB-eenheid de warmteverliesoppervlakte van het betreffende EPB-eenheid, in m2;"},{"id":"e8","sourceId":"flemish-energy-decree-2009","passageId":"p-e2a362024e5a3027fd87faa6","versionId":"1490046","versionStart":"2023-12-17","quote":"AT,GD de warmteverliesoppervlakte van de « gemeenschappelijke delen » binnen het betreffende K-peilvolume, in m2."},{"id":"e9","sourceId":"flemish-energy-decree-2009","passageId":"p-e2a362024e5a3027fd87faa6","versionId":"1490046","versionStart":"2023-12-17","quote":"In de EPB-aangifte gerapporteerde oppervlakten die meer dan 5 % afwijken van de oppervlakten bij vaststelling, worden gecorrigeerd bij de berekening van Kvaststelling."},{"id":"e10","sourceId":"flemish-energy-decree-2009","passageId":"p-e2a362024e5a3027fd87faa6","versionId":"1490046","versionStart":"2023-12-17","quote":"Het verkeerd rapporteren van de grens van het beschermd volume wordt gecorrigeerd bij het berekenen van Kvaststelling."},{"id":"e11","sourceId":"flemish-energy-decree-2009","passageId":"p-e2a362024e5a3027fd87faa6","versionId":"1490046","versionStart":"2023-12-17","quote":"Als bij een controle van een EPB-aangifte waarin de invloed van de bouwknopen wordt bepaald aan de hand van een numerieke berekening of de methode van de EPB-aanvaarde bouwknopen, wordt vastgesteld dat de invloed van een of meer bouwknopen foutief werd bepaald of vergeten, dan wordt de invloed per foutieve of ontbrekende bouwknoop voor de berekening van Kvaststelling bepaald aan de hand van de waarden bij ontstentenis voor psie of X) zoals bepaald door de Vlaamse Regering"}],"actor":{"text":"Authority calculating administrative fine for EPB reporter","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11"]},"action":{"text":"Allocate K-level reporting deviation pro rata by unit heat-loss area excluding common parts; correct declared areas differing by more than 5% and incorrect protected-volume boundary when calculating established K-level; for incorrectly calculated or omitted building junctions under specified methods use Government-defined default values.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11"]},"conditions":[{"text":"Control of EPB declaration; applicable multi-unit K-level volume or building-junction method.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11"]}],"quantities":[{"text":"Area correction threshold strictly greater than 5% difference.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11"]}],"limitations":["Annex part 2 sections 2.1.2 and 2.1.3; complete building-junction formula not asserted.","Archived wording only; verify authentic publication, operative dates, cross-references, calculation notation, units and implementing provisions. Evidence extraction preserves flattened text, not mathematical layout. Independent legal and technical review required; not an executable rule."]}
```

## lk-29c434de-c2bf-48f6-8d8a-f2ccfa813ea2

- inputSha256: `49a67c748b0df26d2808f3c53c3b83971d26f73974769e89a2a362e2df892f56`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-1c71fc17fc994ae64f990e9e (context), flemish-energy-decree-2009/p-e0270784cce543d79d90ca1d (cited), flemish-energy-decree-2009/p-374ffb88b2e95241f1d431c2 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-29c434de-c2bf-48f6-8d8a-f2ccfa813ea2","kind":"reference","title":"Reserved technical flexibility in extraordinary conditions","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-e0270784cce543d79d90ca1d","versionId":"1540836","versionStart":"2026-03-21","quote":"§ 1. In afwijking van artikel 4.1.17/4 kan de elektriciteitsdistributienetbeheerder of de beheerder van het plaatselijk vervoernet van elektriciteit onder buitengewone omstandigheden de netgebruikers en de gebruikers die aangesloten zijn op het plaatselijk vervoernet van elektriciteit verplichten om deel te nemen aan flexibiliteit. Deze situatie wordt gereserveerde technische flexibiliteit genoemd."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-e0270784cce543d79d90ca1d","versionId":"1540836","versionStart":"2026-03-21","quote":"De Vlaamse Regering bepaalt, na advies van de Vlaamse Nutsregulator, op welke categorieën van netgebruikers en gebruikers die aangesloten zijn op het plaatselijk vervoernet van elektriciteit, het eerste lid van toepassing is."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-e0270784cce543d79d90ca1d","versionId":"1540836","versionStart":"2026-03-21","quote":"Onder buitengewone omstandigheden als vermeld in het eerste lid, worden omstandigheden verstaan die geen onvoorziene uitzonderlijke netuitbatingsomstandigheden als vermeld in paragraaf 2 zijn en waarbij een redelijke en kosteneffectieve netinvestering niet mogelijk is in combinatie met een van de volgende situaties:"},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-e0270784cce543d79d90ca1d","versionId":"1540836","versionStart":"2026-03-21","quote":"1° de aankoop van flexibiliteit is economisch niet efficiënt;"},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-e0270784cce543d79d90ca1d","versionId":"1540836","versionStart":"2026-03-21","quote":"2° de aankoop van flexibiliteit leidt tot ernstige marktverstoringen;"},{"id":"e6","sourceId":"flemish-energy-decree-2009","passageId":"p-e0270784cce543d79d90ca1d","versionId":"1540836","versionStart":"2026-03-21","quote":"3° de aankoop van flexibiliteit leidt tot meer lokale congestie binnen het dekkingsgebied van de netbeheerder."},{"id":"e7","sourceId":"flemish-energy-decree-2009","passageId":"p-e0270784cce543d79d90ca1d","versionId":"1540836","versionStart":"2026-03-21","quote":"De toepassing van gereserveerde technische flexibiliteit door de distributienetbeheerder en de beheerder van het plaatselijk vervoernet van elektriciteit moet blijken uit de toepassing van de transparante, niet-discriminerende en eenduidige methodologie en de regels over buitengewone omstandigheden, vermeld in het eerste lid. Die regels worden opgenomen in het technisch reglement distributie elektriciteit en het technisch reglement plaatselijk vervoer van elektriciteit."},{"id":"e8","sourceId":"flemish-energy-decree-2009","passageId":"p-e0270784cce543d79d90ca1d","versionId":"1540836","versionStart":"2026-03-21","quote":"De elektriciteitsdistributienetbeheerder of de beheerder van het plaatselijk vervoernet van elektriciteit informeert de netgebruikers en de gebruikers die aangesloten zijn op het plaatselijk vervoernet van elektriciteit als gereserveerde technische flexibiliteit wordt toegepast tijdig over de mogelijke impact op hun toegang tot het net. De Vlaamse Nutsregulator vermeldt in het technisch reglement distributie elektriciteit en het technisch reglement plaatselijk vervoer van elektriciteit de procedure om de betrokkenen te informeren."}],"actor":{"text":"Electricity distribution or local electricity transport network operator","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8"]},"action":{"text":"May require covered users to participate in flexibility during defined extraordinary conditions under transparent nondiscriminatory methodology and timely notify affected users of possible access impact.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8"]},"conditions":[{"text":"Reasonable cost-effective network investment not possible and flexibility procurement economically inefficient, seriously market-distorting or increasing local congestion; not unforeseen exceptional operational conditions; user category designated by Government.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8"]}],"limitations":["Article 4.1.17/5.. Verify operative version, precise referenced conditions, implementing rules and project-specific classification. Historical dates, rates and support periods do not establish current eligibility. Where a schedule is cited, use exact source rows, not this summary.","Archived wording only; independent legal review required. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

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

### flemish-energy-decree-2009 p-59bba2c9e71928c630db4b7f (context by lk-20462924-fad4-43c3-b28b-78b69c1de3de)

```text
§ 4. Als een EPB-aangifte niet voldoet aan de voorwaarden inzake vorm en inhoud die door de Vlaamse Regering werden vastgelegd met toepassing van artikel 11.1.13, maant het VEKA de verslaggever aan om binnen een gestelde termijn de betreffende verplichtingen na te leven.
Als de verslaggever bij het verstrijken van de termijn, vermeld in het eerste lid, in gebreke blijft, legt het VEKA de verslaggever een administratieve geldboete op. Die administratieve geldboete bedraagt 250 euro, vermeerderd met 1 euro per kubieke meter nieuw gecreëerd beschermd volume of bij renovatie of functiewijziging nieuw gecreëerd beschermd volume. Het VEKA legt ook een nieuwe termijn vast waarbinnen de betreffende verplichting moet worden nageleefd.
Als de verslaggever bij het verstrijken van de termijn, vermeld in het tweede lid, in gebreke blijft, legt het VEKA de verslaggever een administratieve geldboete op in de vorm van een dwangsom. Die bedraagt 25 euro per dag dat de in het tweede lid vermelde termijn wordt overschreven.
```

### flemish-energy-decree-2009 p-10d34c303408476458c499da (cited by lk-20462924-fad4-43c3-b28b-78b69c1de3de)

```text
§ 5. Als een EPB-aangifte laattijdig of helemaal niet wordt ingediend, maant het VEKA de aangifteplichtige aan om binnen een gestelde termijn de betreffende verplichtingen na te leven.
Als de aangifteplichtige bij het verstrijken van de termijn, vermeld in het eerste lid, in gebreke blijft, legt het VEKA de aangifteplichtige een administratieve geldboete op. Die administratieve geldboete bedraagt 1000 euro voor elke EPB-aangifte die niet of te laat is ingediend, vermeerderd met 1 euro per kubieke meter nieuw gecreëerd beschermd volume of bij renovatie of functiewijziging nieuw gecreëerd beschermd volume. Het VEKA legt ook een nieuwe termijn vast waarin de betreffende verplichting moet worden nageleefd. De maximale boete bedraagt 10.000 euro per EPB-aangifte die niet of te laat is ingediend.
Als de aangifteplichtige bij het verstrijken van de termijn, vermeld in het tweede lid, in gebreke blijft, legt het VEKA de aangifteplichtige een administratieve geldboete op in de vorm van een dwangsom. Die bedraagt 10 euro per dag dat de in het tweede lid vermelde termijn wordt overschreden.
Als de aangifteplichtige bij het verstrijken van de termijn, vermeld in het eerste lid, in gebreke blijft en uit een controle blijkt dat de EPB-eisen niet werden gerespecteerd, legt het VEKA, naast de administratieve geldboete, vermeld in het tweede lid, de aangifteplichtige een administratieve geldboete op die het dubbele bedraagt van de administratieve geldboete die berekend is volgens de bepalingen van artikel 13.4.6. Voor de bepaling van die administratieve geldboete worden daarbij de waarden die vastgesteld zijn in de EPB-aangifte, vervangen door de waarden vastgesteld bij controle.
```

### flemish-energy-decree-2009 p-2a3769da145e3e7ec711719e (context by lk-20462924-fad4-43c3-b28b-78b69c1de3de)

```text
§ 6. Als het VEKA vaststelt dat een natuurlijke persoon of rechtspersoon in strijd met de voorwaarden, vermeld in artikel 1.1.3, 127°, toch optreedt als verslaggever, maant het VEKA die persoon aan om binnen een gestelde termijn die activiteiten te staken en om de dossiers waarin hij actief is over te dragen aan een verslaggever, als vermeld in artikel 1.1.3, 127°. Het VEKA ontzegt die persoon tevens alle toegang tot de energieprestatiedatabank.
Als deze persoon bij het verstrijken van de termijn, vermeld in het eerste lid in gebreke blijft, legt het VEKA hem een boete op van 500 euro per ingediende EPB-aangifte.
```

### flemish-energy-decree-2009 p-d6be34eb4341709e29213504 (context by lk-221a89f7-e261-463b-ae28-4c3dd10dca67)

```text
...
```

### flemish-energy-decree-2009 p-56064fa42be40c0c7d1581d6 (cited by lk-221a89f7-e261-463b-ae28-4c3dd10dca67)

```text
De Vlaamse Nutsregulator wijst, voor een aaneensluitend geografisch afgebakend gebied met minstens 200.000 aangesloten afnemers, een rechtspersoon aan die belast is met het beheer van het elektriciteits- en het aardgasdistributienet in dat gebied.
In afwijking van het eerste lid wordt voor de beoordeling of een netbeheerder over een geografisch aaneensluitend afgebakend gebied met minstens 200.000 aangesloten afnemers beschikt echter geen rekening gehouden met het grondgebied van de gemeente Voeren en het grondgebied van de gemeente Baarle-Hertog dat volledig omgeven is door Nederlands grondgebied.
In afwijking van het eerste lid kan de Vlaamse Nutsregulator, voor het grondgebied van de gemeente Baarle-Hertog dat volledig omgeven is door Nederlands grondgebied en als daarvoor een technische of financiële noodzaak bestaat, een verschillende elektriciteitsdistributienetbeheerder en aardgasdistributienetbeheerder aanstellen.
Als het distributienet in kwestie geheel of gedeeltelijk eigendom is van een gemeente of groep van gemeenten, doet de Vlaamse Nutsregulator de aanwijzing op voorstel van die gemeente of groep van gemeenten. De Vlaamse Nutsregulator kan alleen afwijken van dit voorstel, als de voorgestelde netbeheerder niet voldoet aan de voorwaarden, vastgesteld ter uitvoering van artikel 4.1.4, § 1, 1°.
```

### flemish-energy-decree-2009 p-511badb7f6b55a3cdcd41aed (context by lk-221a89f7-e261-463b-ae28-4c3dd10dca67)

```text
De Vlaamse Nutsregulator stelt een lijst op met de elektrische leidingen met een nominale spanning van minder dan of gelijk aan 70 kilovolt, en de bijbehorende installaties, die gelegen zijn in het Vlaamse Gewest en die voornamelijk gebruikt worden voor het vervoer van elektriciteit naar distributienetten. Dat geheel van elektrische leidingen en installaties vormt het plaatselijk vervoernet van elektriciteit.
De Vlaamse Nutsregulator wijst een rechtspersoon aan die belast wordt met het beheer van het plaatselijk vervoernet van elektriciteit in het Vlaamse Gewest, zoals vermeld in het eerste lid.
Alleen de beheerder van het plaatselijk vervoernet van elektriciteit kan elektrische leidingen aanleggen en beheren met een nominale spanning van minder dan of gelijk aan 70 kilovolt, die gebruikt worden voor het vervoer van elektriciteit naar distributie-netten.
Op eigen initiatief of op verzoek van de beheerder van het plaatselijk vervoernet van elektriciteit of een elektriciteitsdistributienetbeheerder wat betreft zijn aaneensluitend geografisch afgebakend gebied kan de Vlaamse Nutsregulator de lijst wijzigen van het geheel van elektrische leidingen en installaties die het plaatselijk vervoernet van elektriciteit uitmaken, als vermeld in het eerste lid. De Vlaamse Nutsregulator onderwerpt de lijst, vermeld in het eerste lid, minstens om de tien jaar en voor het eerst tegen 1 juli 2025 aan een evaluatie en wijzigt daarbij waar nodig de samenstelling ervan.
```

### flemish-energy-decree-2009 p-2d5b4aea00ddc653fe87a847 (context by lk-22b72f6b-d3b8-4efb-925a-1e4dc1a9908f)

```text
§ 2. De netbeheerders brengen minstens één keer per jaar certificaten die aan hen werden overgedragen op de markt om de kosten die verbonden zijn aan de verplichting, vermeld in paragraaf 1, te recupereren. De Vlaamse Nutsregulator zorgt voor de transparantie en de regulariteit van de verkoop van die certificaten door de netbeheerders. De Vlaamse Regering kan nadere regels bepalen betreffende de manier waarop, de voorwaarden waaronder en het tijdsbestek waarbinnen de netbeheerder de certificaten terug op de markt brengt.
De lijsten van de overgedragen certificaten en van de certificaten die door de netbeheerders op de markt werden gebracht, worden maandelijks door de netbeheerders aan de Vlaamse Nutsregulator meegedeeld.
Vanaf het jaar 2010 verrekenen de netbeheerders, met uitzondering van de netbeheerder die overeenkomstig de federale Elektriciteitswet ook als transmissienetbeheerder is aangeduid, jaarlijks in het jaar n onderling de kost van de verplichting, vermeld in paragraaf 1, in verhouding tot de hoeveelheden verdeelde elektriciteit in het jaar n-1. De te verdelen kosten worden per netbeheerder beperkt tot een percentage van het distributiebudget, dat overeenstemt met het aandeel dat de kosten van de verplichting voor alle betrokken netbeheerders samen vertegenwoordigt in het totale distributiebudget, plus 5 %.
Vanaf het jaar 2015 verrekenen de netbeheerders, met uitzondering van de netbeheerder die overeenkomstig de federale Elektriciteitswet ook als transmissienetbeheerder is aangeduid, jaarlijks in het jaar n onderling de kosten van de verplichting, vermeld in paragraaf 1, in verhouding tot de hoeveelheden verdeelde elektriciteit in het jaar n-1.
```

### flemish-energy-decree-2009 p-47337c45757c48ac9abbc7c7 (cited by lk-22b72f6b-d3b8-4efb-925a-1e4dc1a9908f)

```text
§ 3. De netbeheerder die overeenkomstig de federale Elektriciteitswet ook als transmissienetbeheerder is aangewezen, kent voor installaties die aangesloten zijn op het transmissienet, of op gesloten distributienetten of op gesloten industriële netten, vermeld in artikel 2, 41°, van de federale Elektriciteitswet, gekoppeld aan zijn net of voor installaties in eilandwerking, een minimumsteun, als bepaald in paragraaf 1, toe per overgedragen groenestroomcertificaat dat werd toegekend ter uitvoering van artikel 7.1.1. Voor installaties met startdatum voor 1 januari 2013 geldt deze verplichting enkel voor groenestroomcertificaten toegekend vanaf 1 juli 2013. Paragrafen 1 en 2 zijn van overeenkomstige toepassing.
```

### flemish-energy-decree-2009 p-6c8c5a2cbac75d071a30c036 (context by lk-22b72f6b-d3b8-4efb-925a-1e4dc1a9908f)

```text
§ 4. Als de steun, vermeld in paragraaf 1 en 3, door een beslissing van de Vlaamse overheid niet langer wordt toegekend, vergoedt het Vlaamse Gewest de geleden schade voor bestaande installaties.
```

### flemish-energy-decree-2009 p-821cde95edd32b050da68657 (context by lk-23993d3b-1706-4f3e-b71f-c80738c5cc9c)

```text
Voor decentrale productie-installaties met een maximaal AC-vermogen van 10 kVA die geïnstalleerd worden vanaf 1 januari 2021 moet de elektrische productie die geïnjecteerd wordt op het distributienet worden opgekocht.
Voor decentrale productie-installaties met een maximaal AC-vermogen van 10 kVA die voor 1 januari 2021 werden geïnstalleerd en waarvoor een digitale meter is geplaatst, moet de elektrische productie die geïnjecteerd wordt op het distributienet, worden opgekocht.
De Vlaamse Regering bepaalt de nadere modaliteiten, en wie tegen welke minimumvergoeding moet opkopen.
```

### flemish-energy-decree-2009 p-f0e8b18df85f5b378bf72b36 (cited by lk-23993d3b-1706-4f3e-b71f-c80738c5cc9c)

```text
§ 1. De Vlaamse Regering kan een steunprogramma opstellen ter ondersteuning van de energetische renovatie van niet-energiezuinige woningen of wooneenheden met tegemoetkomingen ten voordele van nieuwe eigenaars van die woningen of wooneenheden.
Deze tegemoetkoming kan de vorm aannemen van een rentesubsidie.
De Vlaamse Regering kan de procedure voor aanvraag en toekenning bepalen.
```

### flemish-energy-decree-2009 p-cb4a823dbdc8570525ded8d1 (context by lk-23993d3b-1706-4f3e-b71f-c80738c5cc9c)

```text
§ 2. De Vlaamse Regering bepaalt de minimale voorwaarden waartegen de rentesubsidie wordt toegekend. Tussen de Vlaamse Regering en de kredietgevers wordt een samenwerkingsprotocol gesloten.
```

### flemish-energy-decree-2009 p-5f3820b01eeb5ca2d799cb09 (context by lk-23bc356e-c3d2-485f-9f22-a34350a7c12f)

```text
§ 3. De voorwaarden, vermeld in § 2, 4°, hebben onder meer betrekking op de activiteiten van de netbeheerder, de deelneming van andere ondernemingen in de netbeheerder, de deelneming van de netbeheerder in andere ondernemingen, de verhouding van de netbeheerder tot derden, het bestuursorgaan van de netbeheerder, het orgaan dat belast is met de dagelijkse leiding van de netbeheerder en de personeelsleden van de netbeheerder.
```

### flemish-energy-decree-2009 p-6b93488bc81c3c62bd231477 (cited by lk-23bc356e-c3d2-485f-9f22-a34350a7c12f)

```text
§ 4. De voorwaarden en gevallen waarin kan of moet worden overgegaan tot wijziging van de aanwijzing of beëindiging van de aanwijzing van de netbeheerder, vermeld in § 1, 2°, bepalen onder meer dat de aanwijzing van de netbeheerder eindigt bij faillissement, ontbinding of fusie en dat de Vlaamse Nutsregulator de aanwijzing van een netbeheerder kan herroepen, op voorwaarde dat die werd gehoord of naar behoren werd opgeroepen, bij :
1° een significante wijziging in het aandeelhouderschap van de netbeheerder of de werkmaatschappij waarop de netbeheerder een beroep doet, die de onafhankelijkheid van het beheer van het net of de activiteiten inzake databeheer in kwestie in gevaar zou kunnen brengen;
2° een grove tekortkoming van de netbeheerder of de werkmaatschappij waarop hij een beroep doet, met betrekking tot de verplichtingen krachtens dit decreet of de uitvoeringsbepalingen ervan.
3° een grove tekortkoming met betrekking tot de naleving van de algemene verordening gegevensbescherming.
```

### flemish-energy-decree-2009 p-fa215434f7a22546548cb14f (context by lk-23bc356e-c3d2-485f-9f22-a34350a7c12f)

```text
Als een distributienetbeheerder voor de exploitatie van het distributienet, activiteiten inzake databeheer en de uitvoering van openbaredienstverplichtingen een beroep wil doen op een werkmaatschappij, moet voorafgaandelijk toestemming verkregen worden van de Vlaamse Nutsregulator.
De distributienetbeheerders kunnen op elk moment maar op één gezamenlijke werkmaatschappij een beroep doen gedurende een door de Vlaamse Nutsregulator aanvaarde periode. Die periode is voor iedere afzonderlijke distributienetbeheerder niet langer dan de duur van de aanwijzing van die distributienetbeheerder, maar is hernieuwbaar na afloop van die termijn.
De Vlaamse Regering bepaalt, na advies van de Vlaamse Nutsregulator, de nadere voorwaarden waaraan de distributienetbeheerder en de werkmaatschappij waarop ze een beroep wil doen, moeten voldoen. Die voorwaarden hebben in ieder geval betrekking op de voorwaarden, vermeld in artikel 4.1.4, § 2, en de (mede)zeggenschap van de distributienetbeheerder over de werkmaatschappij.
De Vlaamse Nutsregulator geeft haar toestemming, zoals vermeld in het eerste lid, als zij van mening is dat de werkmaatschappij voldoet aan de voorwaarden die opgelegd zijn ter uitvoering van het vorige lid en aan de voorwaarden, vermeld in de artikelen 4.1.7 tot en met artikel 4.1.8/1.
De Vlaamse Regering bepaalt de termijn waarbinnen de toestemming van de Vlaamse Nutsregulator moet worden gevraagd en de procedure voor het onderzoek en het verlenen van de toestemming.
De Vlaamse Nutsregulator kan haar toestemming, vermeld in het eerste lid, intrekken wanneer zij van oordeel is dat niet langer voldaan is aan de voorwaarden ter uitvoering van het derde lid of aan de voorwaarden, vermeld in artikel 4.1.7 tot en met 4.1.8/1.
```

### flemish-energy-decree-2009 p-158fb67c86e039bc42fb7c00 (context by lk-25d5af94-5f8a-4076-ab9d-49d5bd344598)

```text
§ 2. Voor de aflevering van energieprestatiecertificaten bij bouw wordt de verslaggever aangewezen als energiedeskundige.
```

### flemish-energy-decree-2009 p-8bc2c9b2c1a2e315278cdd43 (cited by lk-25d5af94-5f8a-4076-ab9d-49d5bd344598)

```text
De Vlaamse Regering kan vrijstellingen of afwijkingen toestaan op de door haar vastgestelde EPB-eisen :
1° voor beschermde monumenten of gebouwen die deel uitmaken van een beschermd landschap, stads- of dorpsgezicht of gebouwen die opgenomen zijn in de inventaris van het bouwkundige erfgoed voor zover de toepassing van bepaalde EPB-eisen hun karakter of aanzicht op onaanvaardbare wijze zou veranderen;
2° voor gebouwen die worden gebruikt voor erediensten en religieuze activiteiten;
3° als voor het verkrijgen van de omgevingsvergunning of de melding de tussenkomst van een architect niet vereist is;
4° als het behalen van de EPB-eisen bij bestaande gebouwen en bij nieuwe gebouwen technisch, functioneel of economisch niet haalbaar is;
5° voor industriële gebouwen of werkplaatsen;
6° voor tijdelijke constructies;
7° voor alleenstaande gebouwen met een totale bruikbare vloeroppervlakte van minder dan 50 m2;
8° voor niet voor bewoning bestemde gebouwen van landbouwbedrijven met een lage energiebehoefte en niet voor bewoning bestemde gebouwen van landbouwbedrijven die in gebruik zijn bij een sector die onder een energiebeleidsovereenkomst inzake energieprestatie valt;
9° voor de niet voor bewoning bestemde gedeelten met een maximale bruikbare vloeroppervlakte van 50 m2 met een andere functie dan industrie of landbouw, gelegen in industriële gebouwen, niet voor bewoning bestemde gebouwen van landbouwbedrijven met een lage energiebehoefte en niet voor bewoning bestemde gebouwen van landbouwbedrijven die in gebruik zijn bij een sector die onder een energiebeleidsovereenkomst inzake energieprestatie valt.
Als de Vlaamse Regering wat punt 3° betreft een vrijstelling toestaat, als vermeld in het eerste lid, 3°, dan gelden de EPB-eisen, vermeld in artikel 11.1.1, § 2.
```

### flemish-energy-decree-2009 p-f515228711689769dde7cf2a (context by lk-25d5af94-5f8a-4076-ab9d-49d5bd344598)

```text
Met behoud van de toepassing van artikel 4.1.22/4 en 4.1.22/5 is de syndicus, vermeld in artikel 3.89 van het Burgerlijk Wetboek, gemachtigd om in het kader van de door of krachtens het Burgerlijk Wetboek vastgestelde taken met betrekking tot het administratieve, technische en financiële beheer van het gebouw waarvoor hij door de vereniging van mede-eigenaars als syndicus is aangesteld, voor dat hele gebouw bij de netbeheerder of zijn werkmaatschappij alle EAN-codes op te vragen, te verwerken en te gebruiken voor de uitvoering van die beheerstaken.
De betrokkenen zijn de syndicus, en de eigenaars en gebruikers van de gebouweenheden in het gebouw.
Voor de verwerking van persoonsgegevens in het kader van de doeleinden, vermeld in het eerste lid, is de syndicus de verwerkingsverantwoordelijke, vermeld in artikel 4, 7), van de algemene verordening gegevensbescherming.
De syndicus bewaart die gegevens uiterlijk tot de einddatum van zijn mandaat.
```

### flemish-energy-decree-2009 p-0bdfd8764df95ba7b277d968 (context by lk-26d0bc62-32af-4f48-9ed4-b1fc95fef6b9)

```text
§ 4. De verwerkte gegevens over de premieaanvragen worden bij het unieke loket tot vijftien jaar na de beslissing tot weigering of tot uitbetaling van de premie bewaard.
In afwijking van het eerste lid worden de gegevens bij de premies die maar één keer kunnen worden verkregen, of waarbij er meer dan vijftien jaar moet zijn verstreken tussen verschillende premieaanvragen, bewaard voor de tijd die noodzakelijk is om die subsidieregels te kunnen handhaven of toepassen.
```

### flemish-energy-decree-2009 p-72ebf91a9bee1c6684437964 (cited by lk-26d0bc62-32af-4f48-9ed4-b1fc95fef6b9)

```text
§ 5. De Vlaamse Regering stelt de werkwijze vast die de diensten van de Vlaamse overheid die de Vlaamse Regering aanwijst, vermeld in paragraaf 2, eerste lid, of de distributienetbeheerder of zijn werkmaatschappij, vermeld in paragraaf 2, tweede lid, dient toe te passen om erop toe te zien dat de opgevraagde en verwerkte persoonsgegevens juist zijn en geactualiseerd worden.
```

### flemish-energy-decree-2009 p-e8ee39f70dd8bcec39509c72 (context by lk-26d0bc62-32af-4f48-9ed4-b1fc95fef6b9)

```text
§ 6. Dit artikel doet geen afbreuk aan de toepassing van de bepalingen van titel V, artikel 7.5.1 en 12.4.1, van dit decreet.
```

### flemish-energy-decree-2009 p-2b6fd0d3ae6c2299b1d87e95 (context by lk-294a2dcf-b8c9-44f0-81d0-77d24e5787ae)

```text
2 Administratieve geldboeten voor de verslaggever
2.1 Afwijking door niet correct te rapporteren op het vlak van thermische isolatie
2.1.1 Afwijking door niet correct te rapporteren op het vlak van de thermische isolatie van constructie-elementen
Als bij controle de vastgestelde waarde van de warmtedoorgangscoëfficiënt van een of meer constructie-elementen groter blijkt dan in de EPB-aangifte is vermeld, wordt voor elke overschrijding de afwijking op het vlak van thermische isolatie, uitgedrukt in W/K, als volgt bepaald:
(Uvaststelling - Uaangifte)Avaststelling
Waarin:
Uvaststelling de bij controle vastgestelde waarde van de warmtedoorgangscoëfficiënt, in W/m2K;
Uaangifte de in de EPB-aangifte vermelde waarde van de warmtedoorgangscoëfficiënt van het betreffende constructie-element, in W/m2K;
Avaststelling de bij controle vastgestelde oppervlakte van het betreffende constructie-element, in m2.
Als bij controle de vastgestelde waarde van de warmteweerstand van een of meer constructie-elementen kleiner blijkt dan in de EPB-aangifte is vermeld, wordt voor elk dergelijk constructie-element de afwijking op het vlak van thermische isolatie, uitgedrukt in W/K, als volgt bepaald:
(1/Rvaststelling - 1/Raangifte)Aaangifte
Waarin:
Rvaststelling de bij controle vastgestelde waarde van de warmteweerstand van het betreffende constructie-element, in m2K/W;
Raangifte de in de EPB-aangifte vermelde waarde van de warmteweerstand van het betreffende constructie-element, in m2K/W;
Aaangifte de in de EPB-aangifte vermelde oppervlakte van het betreffende constructie-element, uitgedrukt in m2.
2.1.2 Afwijking door niet correct te rapporteren op het vlak van de globale thermische isolatie (K-peil)
Als bij controle de vastgestelde waarde van het K-peil voor een of meer bestemmingen groter blijkt dan in de EPB-aangifte is vermeld, wordt voor elke overschrijding de afwijking op het vlak van thermische isolatie, uitgedrukt in W/K, als volgt bepaald:
0.01(Kvaststelling - Kaangifte)AT, vaststelling
Waarin:
Kvaststelling de bij controle vastgestelde waarde van het K-peil;
```

### flemish-energy-decree-2009 p-e2a362024e5a3027fd87faa6 (cited by lk-294a2dcf-b8c9-44f0-81d0-77d24e5787ae)

```text
Kaangifte de in de EPB-aangifte vermelde waarde van het K-peil;
AT, vaststelling de bij controle vastgestelde waarde van de warmteverliesoppervlakte van de betreffende bestemming, in m2.
In afwijking van het eerste lid wordt voor een gebouw dat meerdere EPB-eenheden bevat, (met uitzondering van « aangrenzende onverwarmde ruimten » en de « gemeenschappelijke delen ») de boete verdeeld pro rata van het aandeel van de warmteverliesoppervlakte elk EPB-eenheid in de warmteverliesoppervlakte van het totale K-peilvolume exclusief « gemeenschappelijke delen ». De som van alle effectieve individuele boeten is dan gelijk aan de totale boete berekend voor het geheel.
Voor elke overschrijding van het K-peil wordt de overeenkomstige afwijking op het vlak van thermische isolatie voor elk EPB-eenheid dat deel uitmaakt van hetzelfde K- peilvolume, uitgedrukt in W/K, als volgt bepaald :
0.01(Kvaststelling - Kaangifte)AT, vaststelling *AT,EPB-eenheid / (AT,vaststelling - AT,GD)
waarin :
Kvaststelling de bij controle vastgestelde waarde van het K-peil;
Kaangifte de in de EPB-aangifte vermelde waarde van het K-peil;
AT, vaststelling de bij de controle vastgestelde warmteverliesoppervlakte van het betreffende K-peilvolume, in m2;
AT,EPB-eenheid de warmteverliesoppervlakte van het betreffende EPB-eenheid, in m2;
AT,GD de warmteverliesoppervlakte van de « gemeenschappelijke delen » binnen het betreffende K-peilvolume, in m2.
In de EPB-aangifte gerapporteerde oppervlakten die meer dan 5 % afwijken van de oppervlakten bij vaststelling, worden gecorrigeerd bij de berekening van Kvaststelling.
Het verkeerd rapporteren van de grens van het beschermd volume wordt gecorrigeerd bij het berekenen van Kvaststelling.
In de EPB-aangifte gerapporteerde oppervlakten die meer dan 5 % afwijken van de oppervlakten bij vaststelling, worden gecorrigeerd bij de berekening van Kvaststelling.
Het verkeerd rapporteren van de grens van het beschermd volume wordt gecorrigeerd bij het berekenen van Kvaststelling.
2.1.3 Afwijkingen bij de berekening van koudebruggen
Als bij een controle van een EPB-aangifte waarin de invloed van de bouwknopen wordt bepaald aan de hand van een numerieke berekening of de methode van de EPB-aanvaarde bouwknopen, wordt vastgesteld dat de invloed van een of meer bouwknopen foutief werd bepaald of vergeten, dan wordt de invloed per foutieve of ontbrekende bouwknoop voor de berekening van Kvaststelling bepaald aan de hand van de waarden bij ontstentenis voor psie of X) zoals bepaald door de Vlaamse Regering
- HTjunctions,controle = HT junctions,aangifte - HT junctions,foutief + ∑mk = lkcontrole bkΨ e,kcontrole / nk ∑rl = 1 bl χe, lcontrole / nl [W/K]
met :
- HTjunctions,contrôle de warmteoverdrachtscoëfficiënt door transmissie via de bouwknopen bepaald bij een controle, in W/K;
```

### flemish-energy-decree-2009 p-ecb578f928c47ecd5f837215 (context by lk-294a2dcf-b8c9-44f0-81d0-77d24e5787ae)

```text
- HTjunctions,aangifte de warmteoverdrachtscoëfficiënt door transmissie via de bouwknopen zoals bepaald in de EPB-aangifte, in W/K;
- HTunctions,foutief de warmteoverdrachtscoëfficiënt door transmissie via de bouwknopen die foutief werden bepaald in de EPB-aangifte, in W/K. De invloed van een bouwknoop is foutief bepaald in volgende gevallen :
- de bouwknoop is foutief gecatalogiseerd als een EPB-aanvaarde bouwknoop;
psiee of Xe is foutief berekend;
- lk,contrôle de totale lengte van de lineaire bouwknoop waarvan de invloed foutief bepaald of vergeten werd, bepaald met buitenafmetingen, in m;
- Ψe,controle de waarde bij ontstentenis uit tabel 2 voor de lineaire warmtedoorgangscoëfficiënt van de bouwknoop waarvan de invloed foutief bepaald of vergeten werd, in W/mK;
- Xe,controle de waarde bij ontstentenis uit tabel 3 voor de puntwarmtedoorgangscoëfficiënt van de bouwknoop waarvan de invloed foutief bepaald of vergeten werd, in W/K;
- bk temperatuurreductiefactoren bepaald volgens nadere specificaties vanwege de minister.
- nk en nl het aantal energiesectoren en delen van het gebouw met een andere bestemming waaraan de lineaire bouwknoop k of puntbouwknoop l grenst.
Als alleen de lengte van een lineaire bouwknoop of de reductiefactor b niet overeenstemt met de uitgevoerde situatie en de psie of Xe correct berekend zijn in de EPB-aangifte, zullen bij de berekening van Kvaststelling de foutieve lengtes waarmee HTjunctions,aangifte werd berekend, worden gecorrigeerd door de vastgestelde lengtes.
Als bij een controle van een EPB-aangifte wordt vastgesteld dat de invloed van bouwknopen niet in rekening is gebracht, of als de numerieke berekening niet voldoet aan de bepalingen zoals vastgelegd in het betreffende ministerieel besluit, wordt de invloed van de bouwknopen voor het berekenen van Kvaststelling bepaald aan de hand van de forfaitaire toeslag, vastgesteld door de Vlaamse Regering.
De maximale afwijking ten gevolge van een verkeerde berekening van de invloed van bouwknopen kan nooit meer bedragen dan de invloed van de bouwknopen voor het project berekend aan de hand van optie C.
2.2 Afwijking door niet correct te rapporteren op het vlak van de globale energetische prestatie
Als bij controle de vastgestelde waarde van het E-peil voor één of meerdere bestemmingen groter blijkt dan in de EPB-aangifte is vermeld, wordt voor elke overschrijding de afwijking op het vlak van de globale energetische prestatie, uitgedrukt in MJ/jaar, als volgt bepaald:
Ekarakteristiek jaarlijks primair energieverbruik, vaststelling - Ekarakteristiek jaarlijks primair energieverbruik, aangifte
Waarin:
Ekarakteristiek jaarlijks primair energieverbruik, vaststelling de bij controle vastgestelde waarde van het karakteristiek jaarlijks primair energieverbruik, in MJ/jaar;
Ekarakteristiek jaarlijks primair energieverbruik, aangifte de in de EPB-aangifte vermelde waarde van het karakteristiek jaarlijks primair energieverbruik, in MJ/jaar.
2.3 Afwijking door niet correct te rapporteren op het vlak van het risico op oververhitting
Als bij controle de vastgestelde waarde voor het risico op oververhitting groter blijkt dan in de EPB-aangifte is vermeld, wordt voor elke overschrijding de overeenkomstige afwijking op het vlak van het risico op oververhitting, uitgedrukt in Khm3, als volgt bepaald:
```

### flemish-energy-decree-2009 p-1c71fc17fc994ae64f990e9e (context by lk-29c434de-c2bf-48f6-8d8a-f2ccfa813ea2)

```text
§ 5. Voor de bemiddeling en beslechting van geschillen tussen dienstverleners van flexibiliteit en aggregatoren enerzijds en andere marktdeelnemers anderzijds is de procedure, vermeld in artikel 4.1.36 van overeenkomstige toepassing.
```

### flemish-energy-decree-2009 p-e0270784cce543d79d90ca1d (cited by lk-29c434de-c2bf-48f6-8d8a-f2ccfa813ea2)

```text
§ 1. In afwijking van artikel 4.1.17/4 kan de elektriciteitsdistributienetbeheerder of de beheerder van het plaatselijk vervoernet van elektriciteit onder buitengewone omstandigheden de netgebruikers en de gebruikers die aangesloten zijn op het plaatselijk vervoernet van elektriciteit verplichten om deel te nemen aan flexibiliteit. Deze situatie wordt gereserveerde technische flexibiliteit genoemd.
De Vlaamse Regering bepaalt, na advies van de Vlaamse Nutsregulator, op welke categorieën van netgebruikers en gebruikers die aangesloten zijn op het plaatselijk vervoernet van elektriciteit, het eerste lid van toepassing is.
Onder buitengewone omstandigheden als vermeld in het eerste lid, worden omstandigheden verstaan die geen onvoorziene uitzonderlijke netuitbatingsomstandigheden als vermeld in paragraaf 2 zijn en waarbij een redelijke en kosteneffectieve netinvestering niet mogelijk is in combinatie met een van de volgende situaties:
1° de aankoop van flexibiliteit is economisch niet efficiënt;
2° de aankoop van flexibiliteit leidt tot ernstige marktverstoringen;
3° de aankoop van flexibiliteit leidt tot meer lokale congestie binnen het dekkingsgebied van de netbeheerder.
De toepassing van gereserveerde technische flexibiliteit door de distributienetbeheerder en de beheerder van het plaatselijk vervoernet van elektriciteit moet blijken uit de toepassing van de transparante, niet-discriminerende en eenduidige methodologie en de regels over buitengewone omstandigheden, vermeld in het eerste lid. Die regels worden opgenomen in het technisch reglement distributie elektriciteit en het technisch reglement plaatselijk vervoer van elektriciteit.
De elektriciteitsdistributienetbeheerder of de beheerder van het plaatselijk vervoernet van elektriciteit informeert de netgebruikers en de gebruikers die aangesloten zijn op het plaatselijk vervoernet van elektriciteit als gereserveerde technische flexibiliteit wordt toegepast tijdig over de mogelijke impact op hun toegang tot het net. De Vlaamse Nutsregulator vermeldt in het technisch reglement distributie elektriciteit en het technisch reglement plaatselijk vervoer van elektriciteit de procedure om de betrokkenen te informeren.
```

### flemish-energy-decree-2009 p-374ffb88b2e95241f1d431c2 (context by lk-29c434de-c2bf-48f6-8d8a-f2ccfa813ea2)

```text
§ 2. In geval van onvoorziene uitzonderlijke netuitbatingsomstandigheden en als alle commerciële middelen uitgeput zijn, tenzij de aankoop ervan economisch niet efficiënt is, kan de elektriciteitsdistributienetbeheerder of de beheerder van het plaatselijk vervoernet de modulatie van productie-installaties en elektriciteitsopslagfaciliteiten verplichten. Deze situatie wordt niet-gereserveerde technische flexibiliteit genoemd.
De Vlaamse Regering bepaalt, na advies van de Vlaamse Nutsregulator, op welke productie-installaties en elektriciteitsopslagfaciliteiten het eerste lid van toepassing is.
De nadere regels over de onvoorziene uitzonderlijke netuitbatingsomstandigheden en de economische efficiëntie en de uitputting van de commerciële middelen, vermeld in het eerste lid, worden opgenomen in het technisch reglement distributie elektriciteit en het technisch reglement plaatselijk vervoer van elektriciteit.
```

