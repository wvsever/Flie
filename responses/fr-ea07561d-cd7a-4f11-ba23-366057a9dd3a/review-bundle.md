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
  "seconds": 15.1,
  "detail": "run by the remote factory executor at a7fa2c33067a41a11af2931a37f8e1e34ffb01d6"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 9.0,
  "detail": "run by the remote factory executor at a7fa2c33067a41a11af2931a37f8e1e34ffb01d6"
 }
]
```

## lk-1a8ff38e-abec-443a-af85-2af7d5816c8f

- inputSha256: `ae59d75cef05b17c1f18e79530597036c49463d5287448e4583c9d8a2e3899e3`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978/p-b8f90bb5e16cc97e4971b681 (context), employment-contracts-act-1978/p-c31e1b75796fc2a909e390ed (cited), employment-contracts-act-1978/p-338c65a89b82c464c2010fef (cited), employment-contracts-act-1978/p-1f301fb5cb41c4ecdc16a91e (cited), notice-periods-act-2026-06-03/p-b57cc5ba3d42dee95cfef2d1 (context), notice-periods-act-2026-06-03/p-5924b8ff13a9595089b4c1ac (cited), notice-periods-act-2026-06-03/p-a1c66ca599918dddd4a37320 (context), notice-periods-act-2026-06-03/p-8f6ddfbd2569525680e0a833 (context), notice-periods-act-2026-06-03/p-d3c8f9a36e52ed883cc9a477 (cited), notice-periods-act-2026-06-03/p-6ed6a3e11f7bc9913bb85ce6 (cited), notice-periods-act-2026-06-03/p-5e2f9c5b1f177cf11446d2bf (context), notice-periods-act-2026-06-03/p-ecd43189223350b647dbfd44 (context), notice-periods-act-2026-06-03/p-230115811614637416317aae (cited), notice-periods-act-2026-06-03/p-1da7cae447e3176d6d4514e5 (cited), unified-status-act-2013-12-26/p-cee909f21de8182fbac08cee (context), unified-status-act-2013-12-26/p-127dbfd51e6ad65aef7922ea (cited), unified-status-act-2013-12-26/p-143605cc87fbda2795384171 (cited), unified-status-act-2013-12-26/p-edf99391c00c44c565054b5d (context), unified-status-act-2013-12-26/p-5c4a9b47f4d1d138bbea1eca (cited), unified-status-act-2013-12-26/p-47141779587a13949be5ac3f (context), unified-status-act-2013-12-26/p-259cbe16b268befac66c9bd3 (context), unified-status-act-2013-12-26/p-121cac168b882ef0e255ed53 (cited), unified-status-act-2013-12-26/p-685c522352731d4143c80b7f (cited), unified-status-act-2013-12-26/p-4d493570f69d3307b88bc988 (cited), unified-status-act-2013-12-26/p-550aad9ed9b25c6984267dea (context), economic-growth-social-cohesion-act-2018-03-26/p-05a8188a9f5958e25e091162 (context), economic-growth-social-cohesion-act-2018-03-26/p-32fa47e567caad6a41a17bc4 (cited), economic-growth-social-cohesion-act-2018-03-26/p-6bee939b0777ada28605c66b (cited), economic-growth-social-cohesion-act-2018-03-26/p-8a3a8d9bc83da0e0a96e7d51 (cited), economic-growth-social-cohesion-act-2018-03-26/p-eb95eb4300233878edb21057 (context), economic-growth-social-cohesion-act-2018-03-26/p-9c1dd34612dd5edbcf79a246 (context), economic-growth-social-cohesion-act-2018-03-26/p-6b5533515547a569f75a1064 (cited), economic-growth-social-cohesion-act-2018-03-26/p-9e0a478e383b35ce0a15cdba (context), employment-contracts-act-1978/p-39beb5ef41a41f434b5ce2b0 (cited), employment-contracts-act-1978/p-e61844f8077ddb2905fab5e4 (cited), employment-contracts-act-1978/p-08d8ea4057b8711c0d292ae6 (cited), employment-contracts-act-1978/p-b491d1a09e7b1a08d4fc1536 (context), employment-contracts-act-1978/p-8dc2df2af5f63adea9f49d6b (cited), employment-contracts-act-1978/p-856f01a076de808c8f0e307c (context), employment-contracts-act-1978/p-48db36317e5d7756c02bcdec (cited), employment-contracts-act-1978/p-f219dc6de6b8fd8e22efb4ef (context), employment-contracts-act-1978/p-17175eab05756527b42e3ac6 (cited), employment-contracts-act-1978/p-f7caadc6745767241fb03ec2 (context), employment-contracts-act-1978/p-de9dc74577365114457ab1a0 (cited), employment-contracts-act-1978/p-c275dc6a28bdc368696469ea (cited), employment-contracts-act-1978/p-c86ff20ac22c38d41a6b4147 (context), employment-contracts-act-1978/p-07d92cd5d30ad2ceba99e8f4 (context), employment-contracts-act-1978/p-20783b362f9a378287671cab (context), employment-contracts-act-1978/p-d4d34dbfd942098e8af3e421 (cited), employment-contracts-act-1978/p-2f9d561492d4dde211c469bc (context), employment-contracts-act-1978/p-f77167a08001748b66b18ced (context), employment-contracts-act-1978/p-b909ef42984111f801179c22 (cited), employment-contracts-act-1978/p-39e2e9df92a433190e7978c6 (context), employment-contracts-act-1978/p-b7f0f1e0981122290032a7cc (context), employment-contracts-act-1978/p-13374d765bda058856fcebb7 (cited), employment-contracts-act-1978/p-d0935fc0b74e442f23361c29 (context), unified-status-act-2013-12-26/p-e6b33f8f336cd7bb5baa80f7 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-1a8ff38e-abec-443a-af85-2af7d5816c8f","kind":"threshold","title":"Statutory notice periods by seniority (employer and employee notice; not for student contracts, see the exceptions), capped at 52 weeks for contracts starting from 1 June 2026","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978","passageId":"p-c31e1b75796fc2a909e390ed","quote":"Wanneer de opzegging wordt gegeven door de werkgever, wordt de opzeggingstermijn vastgesteld op:"},{"id":"e2","sourceId":"employment-contracts-act-1978","passageId":"p-c31e1b75796fc2a909e390ed","quote":"- vijftien weken wat de werknemers betreft die tussen vier jaar en minder dan vijf jaar"},{"id":"e3","sourceId":"employment-contracts-act-1978","passageId":"p-c31e1b75796fc2a909e390ed","quote":"wordt de opzeggingstermijn verder opgebouwd met drie weken per begonnen jaar"},{"id":"e4","sourceId":"employment-contracts-act-1978","passageId":"p-c31e1b75796fc2a909e390ed","quote":"bedraagt de opzeggingstermijn voor werknemers met zeventien jaar of meer"},{"id":"e5","sourceId":"employment-contracts-act-1978","passageId":"p-c31e1b75796fc2a909e390ed","quote":"52 weken en wordt hij niet meer verder opgebouwd."},{"id":"e6","sourceId":"employment-contracts-act-1978","passageId":"p-c31e1b75796fc2a909e390ed","quote":"Wanneer de opzegging wordt gegeven door de werknemer, wordt de opzeggingstermijn vastgesteld op:"},{"id":"e7","sourceId":"employment-contracts-act-1978","passageId":"p-338c65a89b82c464c2010fef","quote":"(3)<W 2026-05-18/10, art. 24, 119; Inwerkingtreding : 01-06-2026>"},{"id":"e8","sourceId":"employment-contracts-act-1978","passageId":"p-338c65a89b82c464c2010fef","quote":"(4)<W 2026-06-03/04, art. 2, 120; Inwerkingtreding : 01-08-2026>"},{"id":"e9","sourceId":"employment-contracts-act-1978","passageId":"p-338c65a89b82c464c2010fef","quote":"(5)<W 2026-06-03/04, art. 3, 120; Inwerkingtreding : 01-08-2026>"},{"id":"e10","sourceId":"notice-periods-act-2026-06-03","passageId":"p-5924b8ff13a9595089b4c1ac","quote":"Publicatie: 15 juni 2026"},{"id":"e11","sourceId":"notice-periods-act-2026-06-03","passageId":"p-5924b8ff13a9595089b4c1ac","quote":"Inwerkingtreding : 1 augustus 2026"},{"id":"e12","sourceId":"notice-periods-act-2026-06-03","passageId":"p-d3c8f9a36e52ed883cc9a477","quote":"De opzeggingstermijnen die ingevolge de door deze wet voorziene wijzigingen gelden wanneer de werknemer minder dan zes maanden"},{"id":"e13","sourceId":"notice-periods-act-2026-06-03","passageId":"p-d3c8f9a36e52ed883cc9a477","quote":"zijn slechts van toepassing op de arbeidsovereenkomsten, waarvan de uitvoering, zoals overeengekomen door de werkgever en de werknemer, aanvangt vanaf de datum van inwerkingtreding van deze wet."},{"id":"e14","sourceId":"notice-periods-act-2026-06-03","passageId":"p-6ed6a3e11f7bc9913bb85ce6","quote":"Deze wet treedt in werking op de eerste dag van de tweede maand die volgt op de bekendmaking van deze wet in het Belgisch Staatsblad."},{"id":"e15","sourceId":"notice-periods-act-2026-06-03","passageId":"p-230115811614637416317aae","quote":"ingevoegd bij de wet van 26 december 2013 en vervangen bij de wet van 26 maart 2018, wordt vervangen als volgt:"},{"id":"e16","sourceId":"notice-periods-act-2026-06-03","passageId":"p-1da7cae447e3176d6d4514e5","quote":"ingevoegd bij de wet van 26 december 2013, wordt vervangen als volgt:"},{"id":"e17","sourceId":"unified-status-act-2013-12-26","passageId":"p-127dbfd51e6ad65aef7922ea","quote":"- twee weken wat de werknemers betreft die minder dan drie maanden"},{"id":"e18","sourceId":"unified-status-act-2013-12-26","passageId":"p-127dbfd51e6ad65aef7922ea","quote":"- vier weken wat de werknemers betreft die tussen drie maanden en minder dan zes maanden"},{"id":"e19","sourceId":"unified-status-act-2013-12-26","passageId":"p-127dbfd51e6ad65aef7922ea","quote":"- twee weken wat de werknemers betreft die tussen drie maanden en minder dan zes maanden"},{"id":"e20","sourceId":"unified-status-act-2013-12-26","passageId":"p-5c4a9b47f4d1d138bbea1eca","quote":"Deze wet treedt in werking op 1 januari 2014, met uitzondering van artikel 96"},{"id":"e21","sourceId":"employment-contracts-act-1978","passageId":"p-338c65a89b82c464c2010fef","quote":"(2)<W 2018-03-26/01, art. 2, 087; Inwerkingtreding : 01-05-2018>"},{"id":"e22","sourceId":"unified-status-act-2013-12-26","passageId":"p-121cac168b882ef0e255ed53","quote":"wordt vastgesteld door de twee termijnen die berekend worden zoals respectievelijk bepaald in de artikelen 68 en 69, op te tellen."},{"id":"e23","sourceId":"unified-status-act-2013-12-26","passageId":"p-685c522352731d4143c80b7f","quote":"Het eerste deel wordt berekend in functie van de ononderbroken dienstanci"},{"id":"e24","sourceId":"unified-status-act-2013-12-26","passageId":"p-685c522352731d4143c80b7f","quote":"Die termijn wordt vastgesteld op basis van de wettelijke, reglementaire en conventionele regels die gelden op 31 december 2013 en die van toepassing zijn in geval van opzegging ter kennis gebracht op deze datum."},{"id":"e25","sourceId":"unified-status-act-2013-12-26","passageId":"p-4d493570f69d3307b88bc988","quote":"De termijn wordt vastgesteld volgens de wettelijke of reglementaire regels die gelden op het ogenblik van de kennisgeving van de opzegging."},{"id":"e26","sourceId":"economic-growth-social-cohesion-act-2018-03-26","passageId":"p-32fa47e567caad6a41a17bc4","quote":"Art. 2. Artikel 37/2, § 1, eerste lid, van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, ingevoegd bij de wet van 26 december 2013, wordt vervangen als volgt :"},{"id":"e27","sourceId":"economic-growth-social-cohesion-act-2018-03-26","passageId":"p-32fa47e567caad6a41a17bc4","quote":"- een week wat de werknemers betreft die minder dan drie maanden anciënniteit tellen;"},{"id":"e28","sourceId":"economic-growth-social-cohesion-act-2018-03-26","passageId":"p-32fa47e567caad6a41a17bc4","quote":"- drie weken wat de werknemers betreft die tussen drie maanden en minder dan vier maanden anciënniteit tellen;"},{"id":"e29","sourceId":"economic-growth-social-cohesion-act-2018-03-26","passageId":"p-32fa47e567caad6a41a17bc4","quote":"- vier weken wat de werknemers betreft die tussen vier maanden en minder dan vijf maanden anciënniteit tellen;"},{"id":"e30","sourceId":"economic-growth-social-cohesion-act-2018-03-26","passageId":"p-32fa47e567caad6a41a17bc4","quote":"- vijf weken wat de werknemers betreft die tussen vijf maanden en minder dan zes maanden anciënniteit tellen;"},{"id":"e31","sourceId":"economic-growth-social-cohesion-act-2018-03-26","passageId":"p-32fa47e567caad6a41a17bc4","quote":"- zes weken wat de werknemers betreft die tussen zes maanden en minder dan negen maanden anciënniteit tellen;"},{"id":"e32","sourceId":"economic-growth-social-cohesion-act-2018-03-26","passageId":"p-6bee939b0777ada28605c66b","quote":"Art. 3. De opzeggingen betekend vóór de inwerkingtreding van deze afdeling blijven al hun gevolgen behouden."},{"id":"e33","sourceId":"economic-growth-social-cohesion-act-2018-03-26","passageId":"p-8a3a8d9bc83da0e0a96e7d51","quote":"Art. 4. Deze afdeling treedt in werking op de eerste dag van de tweede maand die volgt op die waarin deze wet is bekendgemaakt in het Belgisch Staatsblad."},{"id":"e34","sourceId":"economic-growth-social-cohesion-act-2018-03-26","passageId":"p-6b5533515547a569f75a1064","quote":"Publicatie: 30 maart 2018"},{"id":"e35","sourceId":"employment-contracts-act-1978","passageId":"p-c31e1b75796fc2a909e390ed","quote":"- zes weken wat de werknemers betreft die tussen zes maanden en minder dan negen maanden"},{"id":"e36","sourceId":"employment-contracts-act-1978","passageId":"p-c31e1b75796fc2a909e390ed","quote":"- zeven weken wat de werknemers betreft die tussen negen maanden en minder dan twaalf maanden"},{"id":"e37","sourceId":"employment-contracts-act-1978","passageId":"p-c31e1b75796fc2a909e390ed","quote":"- acht weken wat de werknemers betreft die tussen twaalf maanden en minder dan vijftien maanden"},{"id":"e38","sourceId":"employment-contracts-act-1978","passageId":"p-c31e1b75796fc2a909e390ed","quote":"- negen weken wat de werknemers betreft die tussen vijftien maanden en minder dan achttien maanden"},{"id":"e39","sourceId":"employment-contracts-act-1978","passageId":"p-c31e1b75796fc2a909e390ed","quote":"- tien weken wat de werknemers betreft die tussen achttien maanden en minder dan eenentwintig maanden"},{"id":"e40","sourceId":"employment-contracts-act-1978","passageId":"p-c31e1b75796fc2a909e390ed","quote":"- elf weken wat de werknemers betreft die tussen eenentwintig maanden en minder dan vierentwintig maanden"},{"id":"e41","sourceId":"employment-contracts-act-1978","passageId":"p-c31e1b75796fc2a909e390ed","quote":"- twaalf weken wat de werknemers betreft die tussen twee jaar en minder dan drie jaar"},{"id":"e42","sourceId":"employment-contracts-act-1978","passageId":"p-c31e1b75796fc2a909e390ed","quote":"- dertien weken wat de werknemers betreft die tussen drie jaar en minder dan vier jaar"},{"id":"e43","sourceId":"employment-contracts-act-1978","passageId":"p-c31e1b75796fc2a909e390ed","quote":"wordt de opzeggingstermijn verder opgebouwd met twee weken per begonnen jaar"},{"id":"e44","sourceId":"employment-contracts-act-1978","passageId":"p-c31e1b75796fc2a909e390ed","quote":"n week wat de werknemers betreft die minder dan zes maanden"},{"id":"e45","sourceId":"employment-contracts-act-1978","passageId":"p-c31e1b75796fc2a909e390ed","quote":"- drie weken wat de werknemers betreft die tussen zes maanden en minder dan twaalf maanden"},{"id":"e46","sourceId":"employment-contracts-act-1978","passageId":"p-c31e1b75796fc2a909e390ed","quote":"- vier weken wat de werknemers betreft die tussen twaalf maanden en minder dan achttien maanden"},{"id":"e47","sourceId":"employment-contracts-act-1978","passageId":"p-c31e1b75796fc2a909e390ed","quote":"- vijf weken wat de werknemers betreft die tussen achttien maanden en minder dan vierentwintig maanden"},{"id":"e48","sourceId":"employment-contracts-act-1978","passageId":"p-338c65a89b82c464c2010fef","quote":"- zes weken wat de werknemers betreft die tussen twee jaar en minder dan vier jaar"},{"id":"e49","sourceId":"employment-contracts-act-1978","passageId":"p-338c65a89b82c464c2010fef","quote":"- zeven weken wat de werknemers betreft die tussen vier jaar en minder dan vijf jaar"},{"id":"e50","sourceId":"employment-contracts-act-1978","passageId":"p-338c65a89b82c464c2010fef","quote":"- negen weken wat de werknemers betreft die tussen vijf jaar en minder dan zes jaar"},{"id":"e51","sourceId":"employment-contracts-act-1978","passageId":"p-338c65a89b82c464c2010fef","quote":"- tien weken wat de werknemers betreft die tussen zes jaar en minder dan zeven jaar"},{"id":"e52","sourceId":"employment-contracts-act-1978","passageId":"p-338c65a89b82c464c2010fef","quote":"- twaalf weken wat de werknemers betreft die tussen zeven jaar en minder dan acht jaar"},{"id":"e53","sourceId":"employment-contracts-act-1978","passageId":"p-338c65a89b82c464c2010fef","quote":"- dertien weken wat de werknemers betreft die acht jaar of meer"},{"id":"e54","sourceId":"employment-contracts-act-1978","passageId":"p-e61844f8077ddb2905fab5e4","quote":"Indien het ontslag gegeven wordt om aan de voor onbepaalde tijd gesloten arbeidsovereenkomst een einde te maken vanaf de eerste dag van de maand volgend op de maand waarin de werknemer de wettelijke pensioenleeftijd bereikt, bedraagt de opzeggingstermijn maximaal zesentwintig weken wanneer het ontslag van de werkgever uitgaat."},{"id":"e55","sourceId":"employment-contracts-act-1978","passageId":"p-e61844f8077ddb2905fab5e4","quote":"(1)<Ingevoegd bij W 2013-12-26/08, art. 7, 080; Inwerkingtreding : 01-01-2014>"},{"id":"e56","sourceId":"employment-contracts-act-1978","passageId":"p-08d8ea4057b8711c0d292ae6","quote":"heeft de werknemer het recht de overeenkomst zonder opzegging te"},{"id":"e57","sourceId":"employment-contracts-act-1978","passageId":"p-08d8ea4057b8711c0d292ae6","quote":"Als de in het artikel 50 bedoelde schorsing"},{"id":"e58","sourceId":"employment-contracts-act-1978","passageId":"p-08d8ea4057b8711c0d292ae6","quote":"maand overschrijdt, heeft de werknemer hetzelfde recht."},{"id":"e59","sourceId":"employment-contracts-act-1978","passageId":"p-8dc2df2af5f63adea9f49d6b","quote":"Als de overeenkomst is gesloten voor een bepaalde tijd van minder dan drie maanden of voor een duidelijk omschreven werk waarvan de uitvoering normaal een tewerkstelling van minder dan drie maanden vergt, mag de werkgever, bij arbeidsongeschiktheid wegens ziekte of ongeval die meer dan zeven dagen duurt"},{"id":"e60","sourceId":"employment-contracts-act-1978","passageId":"p-338c65a89b82c464c2010fef","quote":"De werknemer die door zijn werkgever werd ontslagen door middel van een opzeggingstermijn, kan aan de overeenkomst een einde maken mits een verkorte opzeggingstermijn wanneer hij een andere dienstbetrekking heeft gevonden."},{"id":"e61","sourceId":"employment-contracts-act-1978","passageId":"p-338c65a89b82c464c2010fef","quote":"week wat de werknemer betreft die minder dan zes maanden"},{"id":"e62","sourceId":"employment-contracts-act-1978","passageId":"p-338c65a89b82c464c2010fef","quote":"- drie weken wat de werknemer betreft die tussen zes maanden en minder dan een jaar"},{"id":"e63","sourceId":"employment-contracts-act-1978","passageId":"p-338c65a89b82c464c2010fef","quote":"- vier weken wat de werknemer betreft die een jaar of meer"},{"id":"e64","sourceId":"employment-contracts-act-1978","passageId":"p-338c65a89b82c464c2010fef","quote":"(6)<W 2026-06-03/04, art. 4, 120; Inwerkingtreding : 01-08-2026>"},{"id":"e65","sourceId":"employment-contracts-act-1978","passageId":"p-39beb5ef41a41f434b5ce2b0","quote":"De opzeggingstermijn die de werknemer moet naleven, wordt verkort tot zeven dagen in het kader van wedertewerkstellingsprogramma's bedoeld in artikel 6,"},{"id":"e66","sourceId":"employment-contracts-act-1978","passageId":"p-48db36317e5d7756c02bcdec","quote":"De opzeggingstermijnen worden berekend met inachtneming van de verworven anci"},{"id":"e67","sourceId":"employment-contracts-act-1978","passageId":"p-48db36317e5d7756c02bcdec","quote":"wordt verstaan de periode gedurende dewelke de werknemer ononderbroken in dienst is gebleven van dezelfde onderneming."},{"id":"e68","sourceId":"employment-contracts-act-1978","passageId":"p-48db36317e5d7756c02bcdec","quote":"Wanneer de opzegging wordt gegeven door de werkgever, komt bovendien de vroegere periode van tewerkstelling, die een werknemer als uitzendkracht heeft verricht bij de werkgever in de hoedanigheid van gebruiker, in aanmerking voor de berekening van de anci"},{"id":"e69","sourceId":"employment-contracts-act-1978","passageId":"p-48db36317e5d7756c02bcdec","quote":"voor zover de aanwerving volgt op de periode van uitzendarbeid en de functie uitgeoefend bij de werkgever identiek is aan deze die als uitzendkracht werd uitgeoefend. Elke periode van inactiviteit van zeven dagen of minder geldt als een periode van tewerkstelling als uitzendkracht."},{"id":"e70","sourceId":"employment-contracts-act-1978","passageId":"p-17175eab05756527b42e3ac6","quote":"Wanneer de duur van de verbintenis ��n maand niet overschrijdt, bedraagt de opzeggingstermijn welke door de werkgever moet in acht genomen worden drie dagen en diegene die moet in acht genomen worden door de student ��n dag. Deze termijnen zijn respectievelijk zeven en drie dagen wanneer de duur van de verbintenis ��n maand overschrijdt."},{"id":"e71","sourceId":"employment-contracts-act-1978","passageId":"p-c275dc6a28bdc368696469ea","quote":"De eerste drie arbeidsdagen worden als proeftijd beschouwd."},{"id":"e72","sourceId":"employment-contracts-act-1978","passageId":"p-c275dc6a28bdc368696469ea","quote":"zonder opzegging noch vergoeding"},{"id":"e73","sourceId":"employment-contracts-act-1978","passageId":"p-de9dc74577365114457ab1a0","quote":"dan gelden voor de werkgever inzake deze overeenkomst dezelfde voorwaarden als voor de arbeidsovereenkomst voor onbepaalde tijd"},{"id":"e74","sourceId":"employment-contracts-act-1978","passageId":"p-d4d34dbfd942098e8af3e421","quote":"tijdens de eerste helft van de overeengekomen duurtijd en zonder dat de periode waarin opzegging mogelijk is zes maanden kan overschrijden, mits naleving van de opzeggingstermijnen bepaald in artikel 37/2."},{"id":"e75","sourceId":"employment-contracts-act-1978","passageId":"p-d4d34dbfd942098e8af3e421","quote":"slechts worden toegepast op de eerste overeenkomst die de partijen hebben gesloten."},{"id":"e76","sourceId":"employment-contracts-act-1978","passageId":"p-b909ef42984111f801179c22","quote":"kan in dienst worden genomen onder voorwaarden die afwijken van deze wet, wat de duur van de overeenkomst en de opzeggingstermijn betreft."},{"id":"e77","sourceId":"employment-contracts-act-1978","passageId":"p-b909ef42984111f801179c22","quote":"moeten schriftelijk voor elke werknemer afzonderlijk worden vastgesteld uiterlijk op het tijdstip waarop deze werknemer in dienst treedt."},{"id":"e78","sourceId":"employment-contracts-act-1978","passageId":"p-13374d765bda058856fcebb7","quote":"Elke partij kan de overeenkomst zonder opzegging of"},{"id":"e79","sourceId":"employment-contracts-act-1978","passageId":"p-13374d765bda058856fcebb7","quote":"om een dringende reden die aan het oordeel van de rechter wordt overgelaten"},{"id":"e80","sourceId":"unified-status-act-2013-12-26","passageId":"p-143605cc87fbda2795384171","quote":"- één week wat de werknemer betreft die minder dan drie maanden anciënniteit telt;\n- twee weken wat de werknemer betreft die tussen drie maanden en minder dan zes maanden anciënniteit telt;"},{"id":"e81","sourceId":"unified-status-act-2013-12-26","passageId":"p-685c522352731d4143c80b7f","quote":"Voor de bedienden van wie het jaarlijks loon 32.254 euro overschrijdt op 31 december 2013, wordt die termijn, in afwijking van het tweede lid, vastgesteld op een maand per begonnen jaar"},{"id":"e82","sourceId":"unified-status-act-2013-12-26","passageId":"p-685c522352731d4143c80b7f","quote":"bij opzegging door de werkgever, met een minimum van drie maanden, tenzij op die datum van 31 december 2013 een geldige clausule inzake de opzeggingstermijn bestaat, in welk geval toepassing wordt gemaakt van die clausule."},{"id":"e83","sourceId":"unified-status-act-2013-12-26","passageId":"p-685c522352731d4143c80b7f","quote":"(2)<W 2023-11-05/04, art. 19, 004; Inwerkingtreding : 28-10-2023>"},{"id":"e84","sourceId":"employment-contracts-act-1978","passageId":"p-de9dc74577365114457ab1a0","quote":"Het vorige lid is niet van toepassing wanneer de werkgever kan bewijzen dat het ontbreken van de vermelding van het werkrooster of van de verwijzing naar het toepasselijk werkrooster in het arbeidsreglement de student geen enkele schade berokkent."},{"id":"e85","sourceId":"employment-contracts-act-1978","passageId":"p-1f301fb5cb41c4ecdc16a91e","quote":"Van de opzeggingstermijnen bepaald in artikel 37/2, kan niet worden afgeweken bij een collectieve arbeidsovereenkomst"}],"actor":{"text":"Employer or employee giving notice, except under a student contract (see the exceptions).","evidenceIds":["e1","e6","e70"]},"action":{"text":"Subject to the exceptions below, must observe the art. 37/2 notice period based on seniority: employer notice from one week (< 6 months, for contracts starting from 1 August 2026; earlier contracts keep the older rows below 6 months, see timing) rising stepwise to 15 weeks (4-5 years), then +3 weeks per started year, +2 from 20 years, +1 from 21 years, with a 52-week cap for contracts starting from 1 June 2026; employee notice on a shorter separate scale.","evidenceIds":["e1","e2","e3","e6","e70","e4","e5","e7","e12","e13"]},"conditions":[{"text":"Seniority is the period in which the worker stayed in the service of the same undertaking without interruption, taken at the moment the notice period starts. For notice by the employer, earlier work as an agency worker at that employer also counts, up to one year, if the recruitment follows that period and the function is identical; an inactive period of seven days or less counts as agency work (art. 37/4).","evidenceIds":["e66","e67","e68","e69"]},{"text":"A collective agreement concluded in a joint committee or subcommittee cannot derogate from the notice periods of art. 37/2 (art. 37/3).","evidenceIds":["e85"]}],"exceptions":[{"text":"A worker who was dismissed with notice and has found other employment may end the contract with a shorter notice: one week under 6 months of seniority, three weeks from 6 months to under 1 year, four weeks from 1 year (art. 37/2, § 3). The one-week row below 6 months applies only to contracts whose performance starts from 1 August 2026 (art. 5 of the Act of 3 June 2026). For contracts whose performance started earlier, the rows of the Act of 26 December 2013 still apply: one week under 3 months of seniority and two weeks from 3 to under 6 months.","evidenceIds":["e60","e61","e62","e63","e64","e12","e13","e80"]},{"text":"The notice the worker must observe is shortened to seven days within the re-employment programmes referred to in art. 6, § 1, IX, 2° of the Special Act of 8 August 1980 (art. 37/5).","evidenceIds":["e65"]},{"text":"Employer notice is at most 26 weeks when it is given to end a contract of indefinite duration from the first day of the month after the month in which the worker reaches the statutory pension age (art. 37/6, in force 1 January 2014).","evidenceIds":["e54","e55"]},{"text":"The worker may end the contract without notice during the periods of full suspension or partial work under arts. 51 and 77/4, and when a suspension under art. 50 lasts more than one month (art. 37/7, § 1). For a contract for a fixed term or a clearly defined work of less than three months, the employer may end it without compensation when incapacity through illness or accident lasts more than seven days, once the notice period of art. 40, § 2, first paragraph, has passed (art. 37/9).","evidenceIds":["e56","e57","e58","e59"]},{"text":"Workers whose employment contract began before 1 January 2014 (Act of 26 December 2013, arts. 67 to 69, as the text reads since 28 October 2023): on dismissal by the employer the notice period is the sum of two parts. Part one is calculated on the uninterrupted seniority acquired on 31 December 2013 under the statutory, regulatory and collectively agreed rules in force on that date for a notice notified on that date. For white-collar workers whose yearly pay exceeded EUR 32,254 on 31 December 2013, part one is instead one month per started year of seniority, with a minimum of three months, unless a valid clause on the notice period existed on 31 December 2013; then that clause applies (art. 68, third paragraph). Part two is calculated on the seniority acquired from 1 January 2014 under the rules in force when notice is given, that is the art. 37/2 scale.","evidenceIds":["e22","e23","e24","e25","e81","e82","e83"]},{"text":"Student contracts (title VII of the Act) do not follow the art. 37/2 scale. Where the engagement does not exceed one month, the notice is three days for the employer and one day for the student; where it exceeds one month, seven days for the employer and three days for the student (art. 130). During the first three working days, a trial period, either party may end the contract without notice or compensation (art. 127). Where there is no written contract under art. 123, or it lacks the start and end dates or the work schedule, the employer is bound by the conditions of an open-ended contract; this does not apply where the employer proves that the missing work schedule, or the missing reference to the applicable schedule in the work rules, caused the student no harm (art. 126, second and third paragraphs). Details are in lk-d669b23c-e04d-46f2-95a1-aca2c01fd825.","evidenceIds":["e70","e71","e72","e73","e84"]},{"text":"Contracts for a fixed term or a clearly defined work can be ended with art. 37/2 notice only during the first half of the agreed term and for at most six months, and only the first of successive contracts (art. 40, §§ 2 and 3); afterwards ending the contract early without urgent reason costs an indemnity (see lk-2e634006-dfbf-4305-a627-793dff04b422).","evidenceIds":["e74","e75"]},{"text":"Replacement contracts (for a worker whose contract is suspended for a reason other than lack of work for economic reasons, bad weather, strike or lock-out) may set a notice period that departs from the Act, if the reason, the identity of the replaced worker and the conditions are put in writing at the latest when the replacement starts (art. 11ter, § 1; see lk-4a87503f-a2c6-45c5-a806-049693287cd9).","evidenceIds":["e76","e77"]},{"text":"Urgent reason: either party may end the contract without notice, or before the notice period has run out, for an urgent reason, which the court assesses (art. 35, with its three-working-day limits).","evidenceIds":["e78","e79"]}],"timing":[{"text":"For contracts whose performance starts from 1 June 2026: 52 weeks for 17 or more years of seniority, without further build-up.","evidenceIds":["e4","e5","e7"]},{"text":"The employer scale of § 1 and the employee scale of § 2 as archived carry amendment markers 4 and 5: Act of 3 June 2026, arts. 2 and 3, in force 1 August 2026. § 1/1 (52-week cap) carries marker 3: Act of 18 May 2026, art. 24, in force 1 June 2026.","evidenceIds":["e8","e9","e7"]},{"text":"Transitional rule of the Act of 3 June 2026 (art. 5): the notice periods that its changes introduce for workers with less than six months of seniority apply only to employment contracts whose performance, as agreed by employer and worker, starts from the date the Act enters into force. The Act was published on 15 June 2026 and enters into force on the first day of the second month after publication (art. 6), which Justel records as 1 August 2026. For contracts whose performance started before 1 August 2026, notice with less than six months of seniority therefore still follows the wording that applied before that date, whenever the notice is given: for employer notice the wording of the Act of 26 March 2018 and for employee notice the wording of the Act of 26 December 2013 (both in the next entry).","evidenceIds":["e10","e11","e12","e13","e14"]},{"text":"Earlier wording below six months of seniority: art. 37/2 as inserted by art. 3 of the Act of 26 December 2013 (in force 1 January 2014) set employer notice at two weeks under three months and four weeks from three to under six months, and employee notice at one week under three months and two weeks from three to under six months. The employee scale of § 2 kept that wording until the Act of 3 June 2026 replaced it. The first paragraph of § 1 (employer scale) was replaced in between by art. 2 of the Act of 26 March 2018 on the strengthening of economic growth and social cohesion: one week under three months of seniority, three weeks from three to under four months, four weeks from four to under five months and five weeks from five to under six months; from six months upwards its rows repeat the 2013 rows (six weeks from six to under nine months, up to fifteen weeks from four to under five years). That section of the Act entered into force on the first day of the second month after the month of publication (art. 4; published 30 March 2018, so 1 May 2018, as Justel also records), and notices notified before that date keep all their effects (art. 3): the 2018 employer rows apply by the date of the notice, to notices given from 1 May 2018. They remain the employer rows below six months for contracts whose performance started before 1 August 2026. From six months of seniority upwards the 2013 rows, the 2018 rows and the rows in force from 1 August 2026 are the same.","evidenceIds":["e15","e16","e17","e18","e19","e20","e21","e26","e27","e28","e29","e30","e31","e32","e33","e34"]}],"quantities":[{"text":"Employer notice (§ 1): 1 week under 6 months of seniority for contracts starting from 1 August 2026 (for earlier contracts 1 week under 3 months, 3 weeks from 3 to under 4 months, 4 from 4 to under 5 and 5 from 5 to under 6); 6 weeks from 6 to under 9 months; 7 from 9 to under 12 months; 8 from 12 to under 15 months; 9 from 15 to under 18 months; 10 from 18 to under 21 months; 11 from 21 to under 24 months; 12 from 2 to under 3 years; 13 from 3 to under 4 years; 15 from 4 to under 5 years; from 5 years 3 more weeks per started year, from 20 years 2 more, from 21 years 1 more. For contracts starting from 1 June 2026 the period stays at 52 weeks from 17 years of seniority. Contracts that began before 2014: see the exceptions.","evidenceIds":["e1","e44","e35","e36","e37","e38","e39","e40","e41","e42","e43","e2","e3","e27","e28","e29","e30","e12","e13","e4","e5","e7"]},{"text":"Employee notice (§ 2): 1 week under 6 months of seniority for contracts starting from 1 August 2026 (for earlier contracts 1 week under 3 months and 2 weeks from 3 to under 6 months); 3 weeks from 6 to under 12 months; 4 from 12 to under 18 months; 5 from 18 to under 24 months; 6 from 2 to under 4 years; 7 from 4 to under 5 years; 9 from 5 to under 6 years; 10 from 6 to under 7 years; 12 from 7 to under 8 years; 13 from 8 years.","evidenceIds":["e6","e44","e45","e46","e47","e48","e49","e50","e51","e52","e53","e19","e12","e13"]}],"limitations":["Research package rq-c40633f1c74f5c00fb08d289bf0d25dd; reading of the archived Justel consolidated text of the Act of 3 July 1978 on employment contracts (law), text updated to 15 June 2026.","Amendments after 15 June 2026, implementing royal decrees, sector agreements, current applicability and effective period are unverified except where the footnoted entry-into-force dates are quoted.","Art. 37/1 (start of the notice on the Monday after the week in which it was notified) does not change the length of the notice period. Arts. 37/6 to 37/9 were read: 37/6, 37/7, § 1, and 37/9 are stated as exceptions; art. 37/7, § 2 (whether notice runs during a suspension) and art. 37/8 (compensation when the employer ends the contract during incapacity that began after notice) do not change the length of the notice period. Art. 37/11 lets notice be shortened to at least 26 weeks for unemployment with company supplement in a recognised undertaking in difficulties or restructuring; its conditions are set by royal decree and are not described here.","No executable rule; the conditions and exceptions stated are not necessarily complete.","The scales rest on four Acts: the Act of 26 December 2013 (unified-status-act-2013-12-26, Justel text updated to 23 November 2023), the Act of 26 March 2018 (economic-growth-social-cohesion-act-2018-03-26, Justel text updated to 10 November 2022, arts. 2 to 4 only), the Act of 18 May 2026 (labour-act-2026-05-18, art. 24, passage p-a0babd7ba82737b2e2054fbc) and the Act of 3 June 2026 (notice-periods-act-2026-06-03). The Act of 3 June 2026 changes only the rows below six months of seniority. That its art. 5 also keeps the old rows of the counter-notice of § 3 for older contracts follows from its wording ('the changes provided by this Act'); the parliamentary documents were not read.","The 2018 employer rows applied by the date of the notice, to every employer notice given from 1 May 2018 whatever the start date of the contract; since 1 August 2026 they apply only to contracts whose performance started before that date.","Not worked out here: art. 70 of the Act of 26 December 2013, which set shorter periods for notices given until 31 December 2017 in sectors whose notice periods had been fixed by royal decree, with a § 4 for workers on temporary and mobile work sites that the Constitutional Court annulled (judgment no. 116/2015, effects kept until 31 December 2017, according to Justel's note).","Update 2026-12-10: two PC 124 notice decrees are now archived. The royal decree of 10 December 2012 (pc124-notice-periods-royal-decree-2012-12-10, in force 1 January 2013, based on arts. 61, § 1 and 64 of the Employment Contracts Act) set employer notice for PC 124 manual workers to whom the former art. 65/1 applied at four working days (under six months of seniority), sixteen days (six months to under three years), thirty-two days (three to under twenty years) and sixty-four days (twenty years or more), art. 3, passage p-29227defb532b364e6fda99e. The royal decree of 2 June 2013 (pc124-notice-periods-royal-decree-2013-06-02) only repeals art. 3 of the royal decree of 13 January 1982 for PC 124 from 27 June 2013; the 1982 decree itself is not archived. No claim is added: whether and how these sector periods form part one of the two-part calculation for PC 124 manual workers hired before 2014 (together with art. 70 of the Act of 26 December 2013, not worked out here) is a legal judgement outside this proposition, which states the general art. 37/2 scale. Do not compute a PC 124 part one from this proposition.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from economic-growth-social-cohesion-act-2018-03-26 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: the 26-week maximum from the statutory pension age (art. 37/6) and the derogations of arts. 37/7 and 37/9 were added, and all rows of both scales are stated."]}
```

## lk-24408323-d8ea-4863-bf50-2b201af34679

- inputSha256: `3844e7d917be2a24a0a06fc65c1be007feb031911b910d59e1a15600dd0c4d79`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-c802d3517209b09f3bb7fae9 (context), wellbeing-at-work-code-2017/p-99eee061294d1ca3cbfbc025 (cited), wellbeing-at-work-code-2017/p-fa4e8f1464556d357cdbae32 (context), wellbeing-at-work-code-2017/p-756750023d19028d94712db4 (cited), wellbeing-at-work-code-2017/p-62176f84d4d93e814357c1a1 (cited), wellbeing-at-work-code-2017/p-016aa41f3613553dd0a09e31 (cited), wellbeing-at-work-code-2017/p-f83c51610148bbdf1f32407a (context), wellbeing-at-work-code-2017/p-71df9f8316b0b7b1d33e37b7 (cited), wellbeing-at-work-code-2017/p-876db8aa10d23150e6182680 (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context), wellbeing-at-work-code-2017/p-3f497cb7b25809e29fedae82 (context), wellbeing-at-work-code-2017/p-697c2f04c62733f0f55cd0c8 (context), wellbeing-at-work-code-2017/p-56cafdfa486867570ea6d84a (cited), wellbeing-at-work-code-2017/p-a285b3ee1871242eaedecc3d (cited), wellbeing-at-work-code-2017/p-edfe05816aedea4d060a41fa (context), fod-waso-codex-book-x-title-3-young-workers/p-c48cb8441e0ff519d828f771 (context), fod-waso-codex-book-x-title-3-young-workers/p-eb43e31686870724a6db1dc1 (cited), fod-waso-codex-book-x-title-3-young-workers/p-a624577783e15c305b2f1183 (cited), fod-waso-codex-book-x-title-3-young-workers/p-8ddb64c9959bfcfe38614d74 (cited), fod-waso-codex-book-x-title-3-young-workers/p-73812d556f501f3f4f0d3b2a (cited), fod-waso-codex-book-x-title-3-young-workers/p-45e9f78a9168c4659e976519 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-24408323-d8ea-4863-bf50-2b201af34679","kind":"prohibition","title":"Young workers (persons aged 15 to 18 no longer in full-time compulsory schooling, and at any age apprentices, persons in a training pathway, pupils or students whose programme includes work, and student workers) may not do work considered dangerous, such as work beyond their physical or psychological capacity, exposure to toxic, carcinogenic, mutagenic or reprotoxic substances, ionising radiation, accident risks they cannot recognise or avoid, or extreme cold, heat, noise or vibration, and in any case the agents, processes and places in annex X.3-1 points A, B and C (Codex arts. X.3-2 and X.3-8), subject to the exceptions below; student workers have a further ban on motorised handling equipment (art. X.3-11/1)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-99eee061294d1ca3cbfbc025","quote":"Het is verboden jongeren op het werk arbeid te laten verrichten die als gevaarlijk wordt beschouwd, zoals die :"},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-99eee061294d1ca3cbfbc025","quote":"welke de jongeren, objectief gezien, lichamelijk of psychisch niet aankunnen;"},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-99eee061294d1ca3cbfbc025","quote":"welke risicofactoren voor ongevallen inhouden waarvan vermoed kan worden dat jongeren, doordat ze nog niet veel inzicht hebben in veiligheid of onervaren of onvoldoende opgeleid zijn, deze meestal niet beseffen of kunnen voorkomen;"},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-99eee061294d1ca3cbfbc025","quote":"welke de jongeren blootstellen aan extreme koude of hitte, of aan lawaai of trillingen."},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-99eee061294d1ca3cbfbc025","quote":"de proc"},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-99eee061294d1ca3cbfbc025","quote":"de aanwezigheid van jongeren op het werk op de plaatsen opgesomd in punt C van de bijlage X.3-1."},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-99eee061294d1ca3cbfbc025","quote":"waardoor de jongeren blootgesteld worden aan giftige of kankerverwekkende stoffen"},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-99eee061294d1ca3cbfbc025","quote":"welke blootstelling aan ioniserende straling meebrengen;"},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-99eee061294d1ca3cbfbc025","quote":"stoffen die erfelijke genetische veranderingen veroorzaken, stoffen die tijdens de zwangerschap schadelijke gevolgen hebben voor de foetus of die voor de mens anderszins schadelijke chronische werking hebben;"},{"id":"e10","sourceId":"wellbeing-at-work-code-2017","passageId":"p-99eee061294d1ca3cbfbc025","quote":"arbeid die blootstelling meebrengt aan de chemische, fysische en biologische agentia"},{"id":"e11","sourceId":"wellbeing-at-work-code-2017","passageId":"p-99eee061294d1ca3cbfbc025","quote":"en werkzaamheden bedoeld in punt B van de bijlage X.3-1;"},{"id":"e12","sourceId":"wellbeing-at-work-code-2017","passageId":"p-99eee061294d1ca3cbfbc025","quote":"Het verbod bedoeld in het eerste lid is in elk geval van toepassing op :"},{"id":"e13","sourceId":"wellbeing-at-work-code-2017","passageId":"p-756750023d19028d94712db4","quote":"Het verbod bedoeld in artikel X.3-8 is niet van toepassing op de personen bedoeld in artikel X.3-2, 1"},{"id":"e14","sourceId":"wellbeing-at-work-code-2017","passageId":"p-756750023d19028d94712db4","quote":"deze personen zijn tenminste 16 jaar oud;"},{"id":"e15","sourceId":"wellbeing-at-work-code-2017","passageId":"p-756750023d19028d94712db4","quote":"zijn onontbeerlijk voor hun beroepsopleiding;"},{"id":"e16","sourceId":"wellbeing-at-work-code-2017","passageId":"p-62176f84d4d93e814357c1a1","quote":"deze personen zijn tenminste 18 jaar oud;"},{"id":"e17","sourceId":"wellbeing-at-work-code-2017","passageId":"p-71df9f8316b0b7b1d33e37b7","quote":"Voor de toepassing van deze titel wordt verstaan onder :"},{"id":"e18","sourceId":"wellbeing-at-work-code-2017","passageId":"p-71df9f8316b0b7b1d33e37b7","quote":"elke persoon van 15 tot 18 jaar, die niet meer onderworpen is aan de voltijdse leerplicht en die tewerkgesteld wordt krachtens een arbeidsovereenkomst of die, anders dan krachtens een arbeidsovereenkomst, arbeid verricht onder het gezag van een ander persoon;"},{"id":"e19","sourceId":"wellbeing-at-work-code-2017","passageId":"p-71df9f8316b0b7b1d33e37b7","quote":"elke persoon die niet meer onderworpen is aan de voltijdse leerplicht en die tewerkgesteld wordt krachtens een leerovereenkomst;"},{"id":"e20","sourceId":"wellbeing-at-work-code-2017","passageId":"p-71df9f8316b0b7b1d33e37b7","quote":"elke persoon die niet meer onderworpen is aan de voltijdse leerplicht en die arbeid verricht krachtens een overeenkomst gesloten in het kader van een opleidingstraject;"},{"id":"e21","sourceId":"wellbeing-at-work-code-2017","passageId":"p-71df9f8316b0b7b1d33e37b7","quote":"een leerling of student die een studierichting volgt waarvan het opleidingsprogramma voorziet in een vorm van arbeid die in de onderwijsinstelling wordt verricht;"},{"id":"e22","sourceId":"wellbeing-at-work-code-2017","passageId":"p-71df9f8316b0b7b1d33e37b7","quote":"een student-werknemer die tewerkgesteld wordt in het kader van een arbeidsovereenkomst voor tewerkstelling van studenten bedoeld in titel VII van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten;"},{"id":"e23","sourceId":"wellbeing-at-work-code-2017","passageId":"p-99eee061294d1ca3cbfbc025","quote":"<KB 2019-05-22/18, art. 1, 009; Inwerkingtreding : 30-06-2019>"},{"id":"e24","sourceId":"wellbeing-at-work-code-2017","passageId":"p-62176f84d4d93e814357c1a1","quote":"<KB 2019-05-22/18, art. 4, 009; Inwerkingtreding : 30-06-2019>"},{"id":"e25","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"},{"id":"e26","sourceId":"wellbeing-at-work-code-2017","passageId":"p-016aa41f3613553dd0a09e31","quote":"De bediening van gemotoriseerde toestellen die dienen voor het verplaatsen, heffen, stapelen, stockeren of destockeren van lasten of voor het laden en lossen van vrachtwagens, in de ondernemingen of opslagplaatsen, alsook op de plaatsen die periodiek of tijdelijk worden gebruikt voor de organisatie van evenementen, is verboden voor de personen bedoeld in artikel X.3-2,"},{"id":"e27","sourceId":"wellbeing-at-work-code-2017","passageId":"p-016aa41f3613553dd0a09e31","quote":"die tenminste 18 jaar oud zijn, een platformtruck of een transpallet bedienen, onder de volgende voorwaarden :"},{"id":"e28","sourceId":"wellbeing-at-work-code-2017","passageId":"p-016aa41f3613553dd0a09e31","quote":"die tenminste 16 jaar oud zijn, een transpallet bedienen, onder de volgende voorwaarden :"},{"id":"e29","sourceId":"wellbeing-at-work-code-2017","passageId":"p-016aa41f3613553dd0a09e31","quote":"het gaat om een toestel met meelopende bestuurder, waarvan de snelheid beperkt is tot 6 km per uur;"},{"id":"e30","sourceId":"wellbeing-at-work-code-2017","passageId":"p-016aa41f3613553dd0a09e31","quote":"<Ingevoegd bij KB 2019-05-22/18, art. 5, 009; Inwerkingtreding : 30-06-2019>"},{"id":"e31","sourceId":"wellbeing-at-work-code-2017","passageId":"p-62176f84d4d93e814357c1a1","quote":"deze personen volgen een studierichting die overeenstemt met de werkzaamheden waarvoor de verbodsbepaling geldt;"},{"id":"e32","sourceId":"wellbeing-at-work-code-2017","passageId":"p-56cafdfa486867570ea6d84a","quote":"elke leerling of student die in het kader van een leerprogramma georganiseerd door een onderwijsinstelling, daadwerkelijk arbeid verricht bij een werkgever"},{"id":"e33","sourceId":"wellbeing-at-work-code-2017","passageId":"p-a285b3ee1871242eaedecc3d","quote":"Bij het vaststellen van deze preventiemaatregelen past hij de bepalingen van de artikelen X.3-4, X.3-8, X.3-9 en X.3-10,"},{"id":"e34","sourceId":"fod-waso-codex-book-x-title-3-young-workers","passageId":"p-eb43e31686870724a6db1dc1","quote":"Niet limitatieve lijst van agentia, procédés en werkzaamheden en plaatsen\nbedoeld in artikel X.3-3, § 2 en in artikel X.3-8"},{"id":"e35","sourceId":"fod-waso-codex-book-x-title-3-young-workers","passageId":"p-eb43e31686870724a6db1dc1","quote":"a) Ioniserende straling;\nb) Werk in een omgeving met overdruk"},{"id":"e36","sourceId":"fod-waso-codex-book-x-title-3-young-workers","passageId":"p-eb43e31686870724a6db1dc1","quote":"Biologische agentia van de groepen 3 en 4 in de zin van artikel VII.1-3."},{"id":"e37","sourceId":"fod-waso-codex-book-x-title-3-young-workers","passageId":"p-eb43e31686870724a6db1dc1","quote":"a) Stoffen en mengsels die voldoen aan de criteria voor indeling in één of meerdere van de\nvolgende gevarenklassen en gevarencategorieën"},{"id":"e38","sourceId":"fod-waso-codex-book-x-title-3-young-workers","passageId":"p-a624577783e15c305b2f1183","quote":"b) Stoffen en mengsels bedoeld in boek VI, titel 2.\nc) Lood, zijn verbindingen en legeringen, voor zover deze agentia door het menselijk or-\nganisme kunnen worden opgenomen.\nd) Asbest."},{"id":"e39","sourceId":"fod-waso-codex-book-x-title-3-young-workers","passageId":"p-8ddb64c9959bfcfe38614d74","quote":"e) Agentia met hormoonontregelende eigenschappen."},{"id":"e40","sourceId":"fod-waso-codex-book-x-title-3-young-workers","passageId":"p-8ddb64c9959bfcfe38614d74","quote":"1. Vervaardiging, gebruik, distributie met het oog op het gebruik, opslag en vervoer van\nspringstoffen"},{"id":"e41","sourceId":"fod-waso-codex-book-x-title-3-young-workers","passageId":"p-8ddb64c9959bfcfe38614d74","quote":"werkzaamheden die een ernstige brand of zware ontplof-\nfingen kunnen veroorzaken."},{"id":"e42","sourceId":"fod-waso-codex-book-x-title-3-young-workers","passageId":"p-8ddb64c9959bfcfe38614d74","quote":"4. Grond- en stutwerk bij uitgravingen van meer dan 2 m diep waarvan de breedte op halve\ndiepte kleiner is dan de diepte; werk dat instortingen kan veroorzaken.\n5. Besturen van graafwerktuigen en -machines.\n6. Besturen van machines voor het heien van palen.\n7. Besturen van hefwerktuigen en het geleiden van de bestuurders ervan met signalen.\n8. Slopen van gebouwen.\n9. Oprichten en afbreken van steigers.\n10. Las- of snijwerk met de elektrische boog of met de brander in tanks.\n11. Gebruik van schiethamers.\n12. Onderhoud, reiniging en herstel van hoogspanningsinstallaties in transformatorhuisjes;"},{"id":"e43","sourceId":"fod-waso-codex-book-x-title-3-young-workers","passageId":"p-73812d556f501f3f4f0d3b2a","quote":"arbeid met gevaren op het gebied van hoogspanningselektriciteit."},{"id":"e44","sourceId":"fod-waso-codex-book-x-title-3-young-workers","passageId":"p-73812d556f501f3f4f0d3b2a","quote":"14. Snoeien en vellen van hoogstammige bomen en behandelen van rondhout."},{"id":"e45","sourceId":"fod-waso-codex-book-x-title-3-young-workers","passageId":"p-73812d556f501f3f4f0d3b2a","quote":"16. Arbeid met gevaarlijke machines, behalve wanneer de machine vast is voorzien van af-\ndoende beschermingsinrichtingen die onafhankelijk werken van de bediener."},{"id":"e46","sourceId":"fod-waso-codex-book-x-title-3-young-workers","passageId":"p-73812d556f501f3f4f0d3b2a","quote":"- de volgende houtbewerkingsmachines: cirkelzagen, lintzagen, vlakbanken, vandikteban-\nken, frezen, pennenbanken, kettingfrezen, gecombineerde machines;"},{"id":"e47","sourceId":"fod-waso-codex-book-x-title-3-young-workers","passageId":"p-45e9f78a9168c4659e976519","quote":"20. Werk aan of met kuipen, bassins, reservoirs, korfflessen of buikflessen die chemische\nagentia bevatten, bedoeld in punt A.3.\n21. Arbeid met een door machines bepaald werktempo en met prestatiebeloning."},{"id":"e48","sourceId":"fod-waso-codex-book-x-title-3-young-workers","passageId":"p-45e9f78a9168c4659e976519","quote":"1. Plaatsen waar werkzaamheden worden verricht die ernstige branden of ontploffingen kun-\nnen veroorzaken"},{"id":"e49","sourceId":"fod-waso-codex-book-x-title-3-young-workers","passageId":"p-45e9f78a9168c4659e976519","quote":"- de lokalen of bouwplaatsen waar door werkzaamheden of werken asbestvezels kunnen\nworden vrijgemaakt."},{"id":"e50","sourceId":"fod-waso-codex-book-x-title-3-young-workers","passageId":"p-a624577783e15c305b2f1183","quote":"- ontvlambare vloeistoffen, categorie 1 of 2 (H224, H225);"},{"id":"e51","sourceId":"fod-waso-codex-book-x-title-3-young-workers","passageId":"p-a624577783e15c305b2f1183","quote":"- kankerverwekkendheid, categorie 1A, 1B of 2 (H350, H350i, H351);"}],"actor":{"text":"Employer of young workers within the meaning of art. X.3-2, 1°, or of trainees within the meaning of art. X.4-2, 1°.","evidenceIds":["e1","e17","e32"]},"action":{"text":"Do not let young workers perform dangerous work, such as work beyond their capacity, exposure to toxic or carcinogenic substances, substances causing hereditary genetic changes, harming the foetus or with other chronic harmful effects, ionising radiation, accident risks they are unlikely to recognise or avoid, or extreme cold, heat, noise or vibration; the ban applies in any case to the agents (annex X.3-1 point A), processes and activities (point B) and places (point C) of annex X.3-1, among them demolishing buildings, erecting and dismantling scaffolds, driving excavators and lifting equipment, work in deep narrow excavations, cartridge-operated tools, dangerous machines without independent guards, asbestos, and sites where asbestos fibres can be released (see the conditions). The ban is subject to the exceptions below.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12","e38","e42","e45","e49","e13"]},"conditions":[{"text":"'Young workers' (jongeren op het werk) means, for Title X.3 (art. X.3-2, 1°): a) any person aged 15 to 18 no longer subject to full-time compulsory schooling who works under an employment contract or otherwise under another person's authority; b) any person no longer subject to full-time compulsory schooling employed under an apprenticeship contract (leerovereenkomst); c) any person no longer subject to full-time compulsory schooling who works under an agreement within a training pathway; d) a pupil or student whose programme of study includes a form of work performed in the educational institution; e) a student worker employed under a student employment contract (title VII of the Act of 3 July 1978 on employment contracts). Only category a) has an age bound in the definition; categories b) to e) are covered whatever the person's age.","evidenceIds":["e17","e18","e19","e20","e21","e22"]},{"text":"Trainees (stagiairs) are covered as well, although category d) speaks only of work performed in the educational institution: for a pupil or student who works with an employer under a learning programme of an educational institution, that employer applies art. X.3-8 and the exception of art. X.3-10, § 2 when it sets the prevention measures (arts. X.4-2 and X.4-3; see lk-3207f2db-aa03-433b-9a2d-46a343529e03).","evidenceIds":["e32","e33"]},{"text":"Annex X.3-1 is a non-exhaustive list. Entries that matter most on building sites, as given in the consolidation of the federal employment service (not the authentic text). Point A, agents: ionising radiation; work under overpressure; biological agents of groups 3 and 4; substances and mixtures in the listed hazard classes of Regulation (EC) No 1272/2008 (among them acute toxicity 1 to 3, skin corrosion, serious eye damage, respiratory or skin sensitisation, carcinogenic, mutagenic or toxic for reproduction, specific target organ toxicity 1 or 2, flammable liquids 1 or 2); substances and mixtures of book VI, title 2; lead that the body can absorb; asbestos; agents with endocrine-disrupting properties. Point B, processes and work: explosives (1); work that can cause a serious fire or heavy explosions (3); earthwork and shoring in excavations more than 2 m deep whose width at half depth is less than the depth, and work that can cause collapses (4); driving excavating machines (5) and pile-driving machines (6); driving lifting equipment and guiding its drivers with signals (7); demolishing buildings (8); erecting and dismantling scaffolds (9); arc or torch welding or cutting in tanks (10); using cartridge-operated tools (schiethamers) (11); work on high-voltage installations in transformer cabins and work with high-voltage hazards (12); pruning and felling tall trees and handling round timber (14); work with dangerous machines, unless the machine is permanently fitted with effective guards that work independently of the operator, which covers among others circular saws, band saws, planers, thicknessers and milling machines for wood (16); work on or with vats, basins or tanks that contain the chemical agents of A.3 (20); machine-paced work with performance pay (21). Point C, places: places with work that can cause serious fires or explosions (1); rooms or building sites where work can release asbestos fibres (2).","evidenceIds":["e34","e35","e36","e37","e38","e39","e50","e51","e40","e41","e42","e43","e44","e45","e46","e47","e48","e49"]}],"exceptions":[{"text":"Under conditions, the ban does not apply to young workers of category a) who are at least 16, to apprentices, persons in a training pathway and pupils or students (categories b, c and d) for whom the activity is indispensable for their vocational training (art. X.3-10), or to student workers of at least 18 whose field of study matches the work (art. X.3-11). The full conditions, among them training, checked prevention measures and an experienced worker present, are in lk-ebfe48db-89f9-4599-bfdc-b71b168c6271. For student workers the separate ban of the next exception remains.","evidenceIds":["e13","e14","e15","e16","e31"]},{"text":"Art. X.3-11 lifts only the ban of art. X.3-8. Student workers (category e), whatever their age, remain banned by art. X.3-11/1 from operating motorised equipment for moving, lifting, stacking, storing or de-storing loads or for loading and unloading lorries, in undertakings and warehouses and at places used periodically or temporarily for events. Under the conditions of that article they may operate only a platform truck or pallet truck from 18, or a pedestrian-controlled pallet truck limited to 6 km/h from 16 (see lk-f5160b47-311e-44eb-8a47-5bdfef88eb8a).","evidenceIds":["e26","e27","e28","e29","e30"]}],"limitations":["Research package rq-e3e825f55ceb9b19d50b069430a659ed. Passages cited: p-99eee061294d1ca3cbfbc025 (Art. X.3-8), p-756750023d19028d94712db4 (Art. X.3-10), p-62176f84d4d93e814357c1a1 (Art. X.3-11), p-71df9f8316b0b7b1d33e37b7 (Art. X.3-2, definitions), p-016aa41f3613553dd0a09e31 (Art. X.3-11/1), p-56cafdfa486867570ea6d84a (Art. X.4-2), p-a285b3ee1871242eaedecc3d (Art. X.4-3).","Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 8 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters and some end mid-phrase.","The Justel copy of the Code does not reproduce annex X.3-1: it refers to the Belgian Official Gazette of 2 June 2017, p. 61209, and lists amendments in force on 30 June 2019 and 28 July 2023. The annex was read in the archived consolidation of the federal employment service (fod-waso-codex-book-x-title-3-young-workers, amended up to the royal decree of 12 May 2024), which is an instruction and not the authentic text. Entries less usual in construction are left out here; read the full list in the source. Work outside the list can still be dangerous under art. X.3-8, first paragraph. Flie does not decide whether a task falls within an entry; that is for the employer's risk analysis. A warning when a worker whom the company has marked in one of the categories of art. X.3-2, 1° (not by age alone) is planned on a task that the company marks as dangerous is a product choice; it must not be presented as a legal check.","LR5 improvement 2026-12-10: added the definition of young workers from art. X.3-2, 1° (categories a to e; only a) is age-bound); the ban is not an under-18 test; the title now reads the first-paragraph list as examples ('such as'), as the text's 'zoals' does.","Art. X.3-11/1 speaks of \"the undertakings or warehouses\" and event places; whether a temporary construction site away from the undertaking is an \"undertaking\" in that sense is not settled in the text.","Research proposition read against the saved texts, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-06-30","evidenceIds":["e23","e24","e25","e30"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. X.3-8, Art. X.3-11, Art. X.3-10, Art. X.3-11/1, Art. X.3-2, Art. X.4-2, Art. X.4-3. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-4833cb9e-c86b-4e86-b635-ad0bf33e50f5

- inputSha256: `f783a670454fd50aef987a79a08f97bf4f5822b0d697b18b94b65a594775f92d`
- dependencyDigests: `{}`
- passages: pc124-agency-work-binding-2015-10-26/p-eddb7dfe007bab49258fe4d4 (cited), pc124-agency-work-binding-2015-10-26/p-b8253394cb8ee94ef9ec5fbd (cited), pc124-agency-work-binding-2015-10-26/p-502fe3da9537254ce449a857 (cited), pc124-agency-work-binding-2015-10-26/p-b17925d98682f03f4cfb403c (context), nar-cao-108-temporary-work-coordinated/p-a90ef5b76a9d191c6b8ce31d (context), nar-cao-108-temporary-work-coordinated/p-19d98034bd3bfb7678527945 (cited), nar-cao-108-temporary-work-coordinated/p-4ba7748618e8ec327cf0b572 (context), nar-cao-108-temporary-work-coordinated/p-e0a8e7dc3ebd6aace781b787 (context), nar-cao-108-temporary-work-coordinated/p-250f2dee20ae3823a1c11069 (cited), nar-cao-108-temporary-work-coordinated/p-3f42e6502d22a659f9a8bdda (context), pc124-agency-work-binding-2015-10-26/p-df21f1cf70ab7f9226add393 (context), pc124-agency-work-binding-2015-10-26/p-099f8d255a46c42b477cfa7e (cited), pc124-agency-work-binding-2015-10-26/p-15bd395b4ba12898092f47ff (context), pc124-agency-work-binding-2015-10-26/p-8fda164f08f57466303ad630 (cited), pc124-agency-work-binding-2015-10-26/p-c198da84ead0a28a907b5eee (context), pc124-agency-work-binding-2015-10-26/p-05327ad65df6b7beca0dec82 (cited), pc124-agency-work-binding-2015-10-26/p-6d469053bd19b9c942a87a5d (cited), pc124-agency-work-binding-2015-10-26/p-f22077f6985fe543f1326528 (context), pc124-agency-work-binding-2015-10-26/p-885245650cdeb31b65484f99 (cited), pc124-agency-work-binding-2015-10-26/p-df0003c42b20e391a06576f5 (cited), pc124-agency-work-binding-2015-10-26/p-258fb3e61696574336d6bee5 (cited), pc124-agency-work-binding-2015-10-26/p-9f893a01906e298c9311c594 (cited), pc124-agency-work-binding-2015-10-26/p-8948372cbdd1714f4734e43e (cited), pc124-agency-work-binding-2015-10-26/p-8f31fbdc11c6f97d4e641d8a (cited), pc124-agency-work-binding-2015-10-26/p-31d75e5b863cdd6875d7c201 (cited), nar-cao-108-temporary-work-coordinated/p-0bb63667885595a02d36714a (context), nar-cao-108-temporary-work-coordinated/p-0f47bc3fc09a20bb78d27ca8 (cited), nar-cao-108-temporary-work-coordinated/p-9c4d9f2f7bbaeb911a91c4a6 (context), pc124-agency-work-binding-2015-10-26/p-2eddfc6f108e84c0434cd3f5 (context), nar-cao-108-temporary-work-coordinated/p-301c604c0e1bde1c7dae28e8 (context), nar-cao-108-temporary-work-coordinated/p-eb644c969871ccb5b7e2fd5b (cited), nar-cao-108-temporary-work-coordinated/p-a4b85b766fbb5c57039ba74c (context), nar-cao-108-temporary-work-coordinated/p-34a8871027cb8423c8de31ac (context), nar-cao-108-temporary-work-coordinated/p-3ae28d2b76f9698c8c773bc2 (cited), nar-cao-108-temporary-work-coordinated/p-1059d437b5c7e0becb7bbe53 (context), wellbeing-at-work-code-2017/p-1d95737bb46d6bb5a767da25 (context), wellbeing-at-work-code-2017/p-c5017784164864b3b219f11c (cited), wellbeing-at-work-code-2017/p-00bca84a22204d18aa770113 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-4833cb9e-c86b-4e86-b635-ad0bf33e50f5","kind":"prohibition","title":"PC 124 agency work for manual workers allowed only in three cases","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-b8253394cb8ee94ef9ec5fbd","quote":"Deze collectieve arbeidsovereenkomst stelt de voorwaarden en de modaliteiten vast waarbij uitzendarbeid in het bouwbedrijf toegelaten is en bepaalt de voorwaarden waaraan de gebruikers moeten voldoen."},{"id":"e2","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-502fe3da9537254ce449a857","quote":"Art. 3. Uitzendarbeid is in het bouwbedrijf enkel toegelaten in de volgende drie gevallen :"},{"id":"e3","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-502fe3da9537254ce449a857","quote":"- bij vervanging van een werkonbekwame vaste arbeider die met een arbeidsovereenkomst verbonden is met een onderneming bedoeld in artikel 1 van deze collectieve arbeidsovereenkomst;"},{"id":"e4","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-502fe3da9537254ce449a857","quote":"- bij tijdelijke vermeerdering van het werkvolume;"},{"id":"e5","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-502fe3da9537254ce449a857","quote":"- bij invulling van een vacante betrekking bij de gebruiker met de bedoeling om na afloop van de periode van terbeschikkingstelling de uitzendkracht vast in dienst te laten nemen door de gebruiker voor diezelfde betrekking (instroom)."},{"id":"e6","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-19d98034bd3bfb7678527945","quote":"§ 4. De bepalingen van deze afdeling kunnen niet toegepast worden op de uitzendarbeid voor de ondernemin-"},{"id":"e7","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-19d98034bd3bfb7678527945","quote":"gen die ressorteren onder het paritair comité nr. 124 voor het bouwbedrijf."},{"id":"e8","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-250f2dee20ae3823a1c11069","quote":"moeten de navolgende bijzondere voorwaarden en modaliteiten in acht worden genomen"},{"id":"e9","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-eddb7dfe007bab49258fe4d4","quote":"Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing op de werkgevers van de ondernemingen die ressorteren onder de bevoegdheid van het Paritair Comité voor het bouwbedrijf en op de arbeiders die zij tewerkstellen."},{"id":"e10","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-eddb7dfe007bab49258fe4d4","quote":"- \"arbeiders\" : de arbeiders en arbeidsters;"},{"id":"e11","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-099f8d255a46c42b477cfa7e","quote":"kan hij vervangen worden, binnen de 12 maanden na aanvang van de werkonbekwaamheid, voor de duur van deze werkonbekwaamheid door een uitzendkracht."},{"id":"e12","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-8fda164f08f57466303ad630","quote":"kan de werkgever een beroep doen op uitzendarbeid indien hij daaromtrent de toestemming heeft van de meerderheid van de syndicale afvaardiging van de onderneming. Bij ontstentenis van een syndicale afvaardiging, dient het uitzendkantoor aan het sociaal fonds van de uitzendarbeid te melden dat er een beroep wordt gedaan op uitzendarbeid."},{"id":"e13","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-6d469053bd19b9c942a87a5d","quote":"In het kader van de tijdelijke vermeerdering van het werkvolume mag een uitzendkracht maximaal 6 maanden tewerkgesteld worden als uitzendkracht in dezelfde onderneming."},{"id":"e14","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-05327ad65df6b7beca0dec82","quote":"Voor de ondernemingen die meer dan 10 arbeiders tewerkstellen op het ogenblik van de aanvraag voor uitzendkrachten"},{"id":"e15","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-05327ad65df6b7beca0dec82","quote":"Het maximale aantal toegelaten dagprestaties bedraagt 10 pct. van de totale werkbare mandagen van het voorafgaande kalenderjaar."},{"id":"e16","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-df0003c42b20e391a06576f5","quote":"kan de werkgever een beroep doen op uitzendarbeid indien hij de vakbondsafvaardiging heeft geïnformeerd en geraadpleegd vooraleer een beroep wordt gedaan op het motief instroom."},{"id":"e17","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-258fb3e61696574336d6bee5","quote":"dient hij te ressorteren onder het Paritair Comité voor het bouwbedrijf."},{"id":"e18","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-9f893a01906e298c9311c594","quote":"kunnen de bouwondernemingen enkel een beroep doen op een bouwuitzendkantoor die over een aparte juridische structuur beschikt en die erkend is door de bevoegde overheden om uitzendactiviteiten in de bouwsector te verrichten."},{"id":"e19","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-8948372cbdd1714f4734e43e","quote":"kan in geval van tijdelijke werkloosheid in de onderneming geen beroep gedaan worden op uitzendkrachten voor het werk dat normaal verricht wordt door de werknemers die tijdelijk werkloos gesteld zijn."},{"id":"e20","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-8948372cbdd1714f4734e43e","quote":"Bij collectief ontslag in de onderneming kan deze geen beroep doen op uitzendkrachten binnen een termijn van 6 maanden volgend op dit collectief ontslag."},{"id":"e21","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-8f31fbdc11c6f97d4e641d8a","quote":"Een bouwonderneming kan een arbeider niet als uitzendkracht tewerkstellen indien hij in de loop van de 12 maanden voorafgaand aan de aanvraag, door deze onderneming werd ontslagen."},{"id":"e22","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-6d469053bd19b9c942a87a5d","quote":"kan geen prestaties omvatten voor slechts één dag."},{"id":"e23","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-0f47bc3fc09a20bb78d27ca8","quote":"Een uitzendbureau mag geen uitzendkrachten bij een gebruiker tewerkstellen of aan het werk houden in geval van\nstaking of lock-out."},{"id":"e24","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-502fe3da9537254ce449a857","quote":"In ieder geval dient de gebruiker er op toe te zien dat de uitzendkracht een attest (veiligheidspas) kan voorleggen waaruit blijkt dat hij een veiligheidsopleiding heeft genoten van ten minste 16 uur."},{"id":"e25","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-502fe3da9537254ce449a857","quote":"Dit attest is niet vereist voor de uitzendkrachten"},{"id":"e26","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-885245650cdeb31b65484f99","quote":"Art. 9. Uitzendarbeid is slechts mogelijk in de normale functies van de normale activiteit van de bouwonderneming en volgens de bepalingen van het arbeidsreglement met inbegrip van de daarin vermelde uurregelingen"},{"id":"e27","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-885245650cdeb31b65484f99","quote":"De normale activiteit van de onderneming wordt onder andere bepaald door statuten van de onderneming, de inschrijving in de Kruispuntbank van Ondernemingen (KBO)."},{"id":"e28","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-885245650cdeb31b65484f99","quote":"een functie die kadert in de gereglementeerde beroepen kan enkel ter beschikking gesteld worden van een gebruiker die de voorwaarden van toegang tot het beroep bezit vastgesteld door de raad van bestuur van fbz-fse Constructiv."},{"id":"e29","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-31d75e5b863cdd6875d7c201","quote":"Meer bepaald, moet de gebruiker vóór de terbeschikkingstelling van een uitzendkracht, aan het uitzendkantoor bouw een nauwkeurige omschrijving geven"},{"id":"e30","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-eb644c969871ccb5b7e2fd5b","quote":"§ 1. Per werkpost zijn niet meer dan drie pogingen voor maximaal zes maanden per uitzendkracht toegestaan\nbinnen een periode die in totaal niet langer mag zijn dan negen maanden."},{"id":"e31","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-3ae28d2b76f9698c8c773bc2","quote":"De overeenkomst voor uitzendarbeid onder het motief instroom moet schriftelijk worden vastgesteld. Ze moet\nvoor minstens een week en voor ten hoogste zes maanden worden gesloten."},{"id":"e32","sourceId":"wellbeing-at-work-code-2017","passageId":"p-c5017784164864b3b219f11c","quote":"aan afbraakwerken van asbest en verwijdering van asbest;"}],"actor":{"text":"User undertakings falling under the Joint Committee for construction (PC 124), for agency work done by manual workers (arbeiders and arbeidsters). Art. 1 limits the agreement to PC 124 employers and the manual workers they employ.","evidenceIds":["e1","e2","e9","e10"]},"action":{"text":"May use agency work for manual workers only in the three listed cases, and only under the conditions and exceptions below.","evidenceIds":["e2","e24","e26"]},"conditions":[{"text":"Case 1: replacing a permanent worker who is unfit for work and bound by an employment contract with a PC 124 undertaking.","evidenceIds":["e3"]},{"text":"Case 2: a temporary increase in workload.","evidenceIds":["e4"]},{"text":"Case 3: filling a vacant post with the intention that the user hires the agency worker permanently for the same post after the assignment (inflow).","evidenceIds":["e5"]},{"text":"National agreement no. 108, art. 7, § 4: the national rules allowing agency work to replace a worker whose contract has ended (art. 7) do not apply to agency work for PC 124 undertakings; art. 11 sets special conditions on duration and procedure for PC 124.","evidenceIds":["e6","e7","e8"]},{"text":"Each case has its own further conditions. Case 1: only within 12 months after the incapacity began and for its duration (art. 4; lk-d9eacadf-df53-4e65-b61e-03662c16d2c8). Case 2: consent of the majority of the union delegation or, without one, a notice by the agency to the social fund for agency work (art. 5; lk-2e855129-66b8-459f-a097-dd8b58d67281), at most six months per agency worker in the same undertaking (art. 11), and in undertakings with more than 10 manual workers a cap of 10 percent on day performances (art. 10; lk-c57b1226-2002-431e-b058-16c0da28ef1b). Case 3: prior information and consultation of the union delegation (art. 6), and under national agreement no. 108 at most three attempts per workstation, six months per agency worker and nine months in total, with a written contract of at least one week (arts. 26 and 27; lk-11177a4b-92b9-4ac8-8d68-ce708e0aed9d).","evidenceIds":["e11","e12","e13","e14","e15","e16","e30","e31"]},{"text":"Conditions in every case: (1) the user sees to it that the agency worker can show a certificate (safety passport) of safety training of at least 16 hours, unless an exemption of art. 3 applies (lk-ead865ae-4144-42bb-9548-0e029e1a46fd); (2) the user and the agency meet the conditions of arts. 7 and 8 (lk-a4b22e9a-3809-4d73-8ef9-d658e546e175); (3) agency work is possible only in the normal functions of the normal activity of the undertaking and under its work rules, including their timetables, and a function within the regulated professions only at a user that meets the access conditions set by the board of fbz-fse Constructiv (art. 9; lk-3fc62f94-3334-47ce-a677-9050d3724155 for the last rule); (4) before the assignment the user describes the qualifications, the workstation and the risk-analysis result to the agency (art. 14; lk-ac3fabb5-fdee-4f2c-b0e9-cd1d858f80b6).","evidenceIds":["e24","e25","e17","e18","e26","e27","e28","e29"]}],"exceptions":[{"text":"Agency work in white-collar functions is not covered by this limit of the PC 124 agreement (art. 1); the general rules of the Act of 24 July 1987 and of national agreement no. 108 apply to it (see the limitations on art. 7, § 4 of no. 108).","evidenceIds":["e9"]},{"text":"Even in the three cases no agency worker may be used: for the work of temporarily unemployed workers (art. 12; lk-9d60611f-e0dc-492d-9e4f-2109e5797208); within six months after a collective dismissal in the undertaking (art. 12; lk-76c47799-2c71-4dab-9ea7-f3847ac2b7ce); if the undertaking dismissed that manual worker in the 12 months before the request (art. 13; lk-58f62193-c9f4-47ed-8873-368de4650e07); under a contract for a single day (art. 11; lk-077899a7-dee1-4cd0-a5bf-de027c56ea6e); and during a strike or lock-out at the user (art. 19 of agreement no. 108).","evidenceIds":["e19","e20","e21","e22","e23"]},{"text":"Agency workers may never be put on asbestos demolition or asbestos removal (Code on well-being at work, art. X.2-16, 1°; lk-b775567a-c5d0-4056-9001-7078b1bfd2c6).","evidenceIds":["e32"]}],"limitations":["Archived Belgisch Staatsblad text of the royal decree of 26 October 2015 making binding the PC 124 collective agreement of 4 December 2014 (in force 1 October 2014, indefinite duration per Art. 17). Later amendments, replacement or termination of the agreement, and the current consolidated version were not verified.","Interaction with national CAO No. 108: see the follow-up of 2026-12-10; with the Temporary Work Act of 24 July 1987 (now archived as temporary-work-act-1987): see lk-c6511ff1-f178-42db-a812-00269de912c9; breach of art. 3 creates an open-ended contract with the user and bars the user from agency work for 12 months (art. 15 of the PC 124 agreement; lk-7617a483-8306-4b02-a0d1-0e82138c4c13).","The agreement does not mention white-collar functions. That it does not cover them follows from its art. 1, which names only PC 124 employers and the manual workers they employ. National agreement no. 108, art. 7, § 4 and art. 11, speak of undertakings under PC 124 without that limit; whether they also reach agency work in white-collar functions there is not settled by the texts.","Research proposition only; empty arrays do not establish absence of conditions or exceptions. Not legal advice and no executable rule.","Follow-up 2026-12-10: the national agreement no. 108 is now archived and was read; a condition quotes art. 7, § 4 (no agency replacement of a worker whose contract has ended in PC 124) and art. 11 (special PC 124 conditions). This is consistent with the sector's first case, which covers only an unfit permanent worker whose contract continues. Whether the sector's limit to three cases survives art. 23 of the Temporary Work Act (no general sector bans from 9 April 2018) is not settled by these texts; the open-question register notes it as a later law overriding an agreement (Q-e694eb3e-46b8-4934-af39-ec38bd4aeb8d, note under the table). The national agreement no. 108 is read in the NAR's coordinated text (nar-cao-108-temporary-work-coordinated: no. 108 of 16 July 2013 as amended by no. 108/2 of 24 July 2018; status CAO). Its own amendment no. 108/3 of 29 November 2022 (nar-cao-108-3-temporary-agency-work-2022, in force 1 January 2023) only replaces art. 34, § 1, 2° on successive daily contracts and does not touch the articles cited here. According to the Council's own table (nar-cao-table-2026-04) no. 108 was made generally binding by the royal decree of 26 January 2014, no. 108/2 by that of 20 January 2019 and no. 108/3 by that of 15 January 2023; the decrees themselves were not read; the 'Commentaar' paragraphs of the NAR text are explanation, not operative provisions."]}
```

## lk-65e66af8-a945-4c58-936c-c090480c630d

- inputSha256: `3353084efe6d509ff2f55f1a620ec5e294b0e99841da3b434dddc7b61e1c6504`
- dependencyDigests: `{}`
- passages: royal-decree-2007-12-27-gazette/p-1c4f02a717c577e3790389c5 (context), royal-decree-2007-12-27-gazette/p-c1389f33d91131c4ceb912d5 (cited), royal-decree-2007-12-27-gazette/p-c27f516f8ba061fe80fedcee (context), royal-decree-2007-12-27-gazette/p-fc00c2c49022fdb24a8d0bef (context), royal-decree-2007-12-27-gazette/p-b74ad4a3ac742c2d167ca9b0 (cited), royal-decree-2007-12-27-gazette/p-7b8825f6ded670931aa1e7e7 (context), royal-decree-2007-12-27/p-6f651bd6c8bdf5b4baa2fc55 (context), royal-decree-2007-12-27/p-145561728582102427be2593 (cited), royal-decree-2007-12-27/p-efce68638d8b2517ee5cf7e4 (context), social-security-act-1969/p-a964831a4a1f524fc32f8353 (context), social-security-act-1969/p-2e81f493b150b2b7a3791242 (cited), social-security-act-1969/p-07a31f6a647d23be01194a45 (context), royal-decree-2007-12-27-gazette/p-95b9dd2baf6dec2ae331e522 (context), royal-decree-2007-12-27-gazette/p-8587f78c7a21df03d57c618d (cited), royal-decree-2007-12-27-gazette/p-01fb4e9221323c1c0ea5c5c8 (context), royal-decree-2007-12-27-gazette/p-92e4333acd28048dc16af88c (context), royal-decree-2007-12-27-gazette/p-8ab81a58ecbbef32588927c8 (cited), social-affairs-various-provisions-act-2018-12-21/p-ea5f2c2593665d0818c15675 (context), social-affairs-various-provisions-act-2018-12-21/p-b5514dc807f32bfd18592e47 (cited), social-affairs-various-provisions-act-2018-12-21/p-19e6e3e29e0d8d0725a9f941 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-65e66af8-a945-4c58-936c-c090480c630d","kind":"definition","title":"Royal decree 27 December 2007 art. 26 §3: list of an employer's own social debts towards RSZ, made under art. 30bis §3 of the Act of 27 June 1969 (the Act itself also counts debts to a subsistence fund)","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-c1389f33d91131c4ceb912d5","quote":"§ 3. De eigen sociale schulden van een werkgever zijn gevormd door :"},{"id":"e2","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-c1389f33d91131c4ceb912d5","quote":"- de socialezekerheidsbijdragen;"},{"id":"e3","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-c1389f33d91131c4ceb912d5","quote":"- de bijdrageopslag bedoeld in artikel 28 van de voornoemde wet van"},{"id":"e4","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-c1389f33d91131c4ceb912d5","quote":"- de vaste vergoedingen bedoeld in artikelen 28, 29, 29bis en 30 van de"},{"id":"e5","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-c1389f33d91131c4ceb912d5","quote":"- de verwijlinterest bedoeld in artikel 28 van de voornoemde wet van"},{"id":"e6","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-c1389f33d91131c4ceb912d5","quote":"- de eventuele gerechtelijke kosten."},{"id":"e7","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-c1389f33d91131c4ceb912d5","quote":"- de vaste vergoeding bedoeld in artikel 38, § 3quater van de wet van"},{"id":"e8","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-b74ad4a3ac742c2d167ca9b0","quote":"Art. 43. Dit besluit treedt in werking op 1 januari 2008 met"},{"id":"e9","sourceId":"royal-decree-2007-12-27","passageId":"p-145561728582102427be2593","quote":"§ 3. De eigen sociale schulden van een werkgever zijn gevormd door :"},{"id":"e10","sourceId":"social-security-act-1969","passageId":"p-2e81f493b150b2b7a3791242","quote":"Men verstaat onder eigen sociale schulden, [9 de sommen]9 die verschuldigd kunnen zijn aan de Rijksdienst voor de Sociale Zekerheid [9 of aan een Fonds voor bestaanszekerheid in de zin van de wet van 7 januari 1958 betreffende de Fondsen voor bestaanszekerheid]9 in zijn hoedanigheid van werkgever."},{"id":"e11","sourceId":"royal-decree-2007-12-27","passageId":"p-145561728582102427be2593","quote":"(3)<W 2018-12-21/49, art. 47, 009; Inwerkingtreding : 01-04-2019>"},{"id":"e12","sourceId":"social-security-act-1969","passageId":"p-2e81f493b150b2b7a3791242","quote":"De Koning stelt hiervan een lijst op."},{"id":"e13","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-8587f78c7a21df03d57c618d","quote":"artikel 26 de schulden die al dan niet in aanmerking worden genomen"},{"id":"e14","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-8ab81a58ecbbef32588927c8","quote":"Art. 26. § 1. Voor de toepassing van artikel 30bis, § 3, zevende lid,"},{"id":"e15","sourceId":"social-affairs-various-provisions-act-2018-12-21","passageId":"p-b5514dc807f32bfd18592e47","quote":"worden de paragrafen 1, 2 en 2/1 opgeheven."}],"actor":{"text":"Employer.","evidenceIds":["e1"]},"action":{"text":"An employer's own social debts towards RSZ consist of social security contributions, contribution surcharges and late interest (art. 28 of the Act of 27 June 1969), fixed indemnities (arts. 28, 29, 29bis and 30 of that Act and art. 38 §3quater of the Act of 29 June 1981) and any court costs. The list was made under art. 30bis, § 3, seventh paragraph, of the Act of 27 June 1969, which defines own social debts for joint liability for works and has the King draw up a list of them. The definition in the Act prevails and is wider: it also counts sums that may be due to a subsistence fund (see the exceptions). The paragraphs of art. 26 on when an employer is regarded as a debtor (§§ 1, 2 and 2/1) are repealed from 1 April 2019; § 3 is not.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e11","e10","e12","e13","e14","e15"]},"exceptions":[{"text":"Subsistence fund: art. 30bis, § 3, seventh paragraph, of the Act of 27 June 1969 defines own social debts as the sums that may be due, in the capacity of employer, to RSZ or to a subsistence fund (Fonds voor bestaanszekerheid). Debts to the construction fund therefore count too, although the list of § 3 does not name them. An item on the list does not by itself make an employer a debtor: when an employer is or is not regarded as a debtor (missing declarations or wage data, EUR 2,500 towards RSZ, the PC 124 provisions, EUR 70 towards the fund) follows from art. 30bis, § 3 and § 3/1; see lk-78ea0afe-fcec-4587-8031-63462a9dc683. Sums claimed under joint liability also count in two situations; see lk-d2d29385-e7e0-4b73-afc3-e60fb1dbccfb.","evidenceIds":["e10"]}],"limitations":["Quoted from the first publication of the royal decree of 27 December 2007 in the bilingual Belgian Official Gazette of 31 December 2007 (fourth edition); PDF layout extraction interleaves French and Dutch columns. The archived consolidated text (royal-decree-2007-12-27, amendments published up to 12 February 2026) has the same six items; later amendments were not checked.","This list alone does not decide whether a contractor or subcontractor is a debtor for withholding or joint liability; art. 30bis, §§ 3 and 3/1, of the Act of 27 June 1969 decides that. That § 3 is the King's list for art. 30bis follows from the Report to the King and from the original art. 26, § 1, which name art. 30bis, § 3, seventh paragraph; since art. 47 of the Act of 21 December 2018 repealed §§ 1, 2 and 2/1 from 1 April 2019, art. 26 itself no longer says so. That Act did not repeal § 3. Whether other provisions also rely on the list was not established. Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule.","Follow-up 2026-12-09: the same art. 26, § 3, from the consolidated text royal-decree-2007-12-27 is stated in lk-f838fc1a-9be7-4798-aa47-1a8415c9ec61; the wording is unchanged.","The consolidated text royal-decree-2007-12-27 (amendments published to 12 February 2026) carries § 3 with the same six items, while §§ 1, 2 and 2/1 are repealed from 1 April 2019. Art. 29bis of the Act of 27 June 1969, named in the list, is itself repealed from 1 September 2015 (see lk-f838fc1a-9be7-4798-aa47-1a8415c9ec61)."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2008-01-01","evidenceIds":["e8","e9"],"note":"Art. 43 of the royal decree of 27 December 2007: in force on 1 January 2008; the exclusions listed there do not concern art. 26. The archived consolidation (amendments published up to 12 February 2026) prints art. 26, § 3, with the same six items and no amendment marker; the amendments of 2010, 2013 and 2018 noted under the article are not marked in § 3."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-70c8b821-a27d-49c7-8788-86fe44aad10c

- inputSha256: `92f0e6a78a58594e55cc14ebe3c13bd8639498ec5d5cc53b5be597c0245c748f`
- dependencyDigests: `{}`
- passages: labour-act-1971/p-fdb0b025ce4eb15762f41169 (cited), labour-act-1971/p-5159e3ed5a47f964ed97d39d (cited), labour-act-1971/p-267d9e455235e379c9137f5f (cited), labour-act-1971/p-d4ab5a3e7943bd6840216d67 (cited), labour-act-1971/p-1457fc4996abf1e76d9c1b92 (cited), labour-act-1971/p-eb6a6fa9842a591b0eed81f4 (context), labour-act-1971/p-e91eee8a8c761096426c99ac (context), labour-act-1971/p-d0b525ae0915dfbbda2ec0e4 (cited), labour-act-1971/p-a4d828ee38eeebc38b66f114 (cited), labour-act-1971/p-652c3ddbd48a1e971a078a4a (context), labour-act-1971/p-51ce779de9f4a93954cf8def (context), labour-act-1971/p-e680b244339027f674172ea0 (cited), labour-act-1971/p-121770d601780853e9c32a7a (context), labour-act-1971/p-63a66554b15e01dd15b1e5db (context), labour-act-1971/p-ba68551f3619e2bbedddbe16 (cited), labour-act-1971/p-f35053acdc31aa97756e2642 (context), labour-act-1971/p-cc64248a0e5facaae025e8a0 (context), labour-act-1971/p-9489352f5707f2246a382bf7 (cited), labour-act-1971/p-ad623f544f59068205dde56b (context), fod-waso-working-time-and-reduction/p-15bf4c4012d52f755d486564 (context), fod-waso-working-time-and-reduction/p-ae4bd717561d6e17cb171026 (cited), fod-waso-working-time-and-reduction/p-1244e2d2cbe71e410e478d07 (context), labour-act-1971/p-0eee8e198ce7f5e34d6a54a9 (cited), labour-act-1971/p-02f08231cffd1fe35e64f302 (cited), labour-act-1971/p-46e096d631cc5f1c5a58fbb5 (context), fod-waso-working-time-and-reduction/p-42a58ec7bd8e655b993ef0c0 (context), fod-waso-working-time-and-reduction/p-5096c8720dbebb96c8c05841 (cited), fod-waso-working-time-and-reduction/p-2d59a4bc3b89a2ae4a972a13 (context), royal-decree-213-1983/p-14076ff1293f4eedae72d238 (context), royal-decree-213-1983/p-20dca576856104e5d0c74265 (cited), royal-decree-213-1983/p-e9fbc1d0454f447ff2b0bcef (context), royal-decree-213-1983/p-260db1982738258eb4f75030 (context), royal-decree-213-1983/p-5ba80df940dd8236e42b830c (cited), royal-decree-213-1983/p-6db6d9cfe8a30502780155aa (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-6ba13dbf3f90aa4f3e23ad1e (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-9d7c01af376eb7e157d3a945 (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-9373ad0c2cd65a353e39ed92 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-70c8b821-a27d-49c7-8788-86fe44aad10c","kind":"threshold","title":"Labour Act art. 31: young workers may work at most 8 hours a day and 40 hours a week (38 hours a week on average since 2003 according to official guidance), counting time with all employers and, during part-time compulsory schooling, school or recognised training time (art. 19bis); overtime, also above lower limits set by collective agreement, only in art. 26 cases (arts. 30, 2° and 32)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"labour-act-1971","passageId":"p-5159e3ed5a47f964ed97d39d","quote":"De arbeidsduur voor jeugdige werknemers mag niet meer bedragen dan acht uren per dag en veertig uren per week."},{"id":"e2","sourceId":"labour-act-1971","passageId":"p-5159e3ed5a47f964ed97d39d","quote":"een hogere dagelijkse en wekelijkse grens vaststellen tot een maximum van tien uren per dag en vijftig uren per week bij toepassing van artikel 26."},{"id":"e3","sourceId":"labour-act-1971","passageId":"p-267d9e455235e379c9137f5f","quote":"Jeugdige werknemers mogen alleen arbeid op zondagen, bijkomende rustdagen en feestdagen en overwerk verrichten in de gevallen respectievelijk bedoeld in de artikelen 12, 3"},{"id":"e4","sourceId":"labour-act-1971","passageId":"p-267d9e455235e379c9137f5f","quote":"De werkgever die arbeid met toepassing van deze paragraaf doet verrichten, brengt dit binnen drie dagen schriftelijk ter kennis van de door de Koning aangewezen ambtenaar."},{"id":"e5","sourceId":"labour-act-1971","passageId":"p-fdb0b025ce4eb15762f41169","quote":"overwerk : arbeid verricht boven het aantal arbeidsuren bepaald door of krachtens artikel 31, alsmede de arbeid die als overwerk wordt aangemerkt overeenkomstig artikel 29, § 2, ongeacht of de jeugdige werknemer al dan niet onder de toepassing van afdeling II valt."},{"id":"e6","sourceId":"labour-act-1971","passageId":"p-fdb0b025ce4eb15762f41169","quote":"Arbeidsduur : de tijd gedurende welke de jeugdige werknemer ter beschikking is van"},{"id":"e7","sourceId":"labour-act-1971","passageId":"p-fdb0b025ce4eb15762f41169","quote":"of meer werkgevers.)"},{"id":"e8","sourceId":"labour-act-1971","passageId":"p-d4ab5a3e7943bd6840216d67","quote":"Jeugdige werknemers die overwerk verrichten, hebben recht op inhaalrust, waarvan de duur gelijk is aan die van het verrichte overwerk."},{"id":"e9","sourceId":"labour-act-1971","passageId":"p-d0b525ae0915dfbbda2ec0e4","quote":"minderjarige werknemers die 15 jaar of ouder zijn en die niet meer onderworpen zijn aan de voltijdse leerplicht"},{"id":"e10","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"De bepalingen van hoofdstuk III, (afdelingen 1 en 2 en 4 tot7), zijn niet van toepassing op"},{"id":"e11","sourceId":"labour-act-1971","passageId":"p-e680b244339027f674172ea0","quote":"arbeid om het hoofd te bieden aan een voorgekomen of dreigend ongeval"},{"id":"e12","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"<W 1998-12-04/31, art. 2, 1°, 019; Inwerkingtreding : 27-12-1998>"},{"id":"e13","sourceId":"labour-act-1971","passageId":"p-5159e3ed5a47f964ed97d39d","quote":"<W 1995-03-21/32, art. 7, 012; Inwerkingtreding : 01-05-1995>"},{"id":"e14","sourceId":"labour-act-1971","passageId":"p-267d9e455235e379c9137f5f","quote":"<W 1995-03-21/32, art. 8, 012; Inwerkingtreding : 01-05-1995>"},{"id":"e15","sourceId":"labour-act-1971","passageId":"p-fdb0b025ce4eb15762f41169","quote":"<W 1995-03-21/32, art. 6, 012; Inwerkingtreding : 01-05-1995>"},{"id":"e16","sourceId":"labour-act-1971","passageId":"p-ba68551f3619e2bbedddbe16","quote":"Inwerkingtreding : 9 april 1971"},{"id":"e17","sourceId":"labour-act-1971","passageId":"p-d0b525ae0915dfbbda2ec0e4","quote":"<W 1992-08-05/42, art. 6, 008; Inwerkingtreding : 01-02-1993>"},{"id":"e18","sourceId":"labour-act-1971","passageId":"p-9489352f5707f2246a382bf7","quote":"De tijd, door een jeugdige werknemer die nog onderworpen is aan de deeltijdse leerplicht zoals bedoeld bij artikel 1, § 1, van de wet van 29 juni 1983 betreffende de leerplicht besteed aan het volgen van onderwijs met beperkt leerplan of aan een voor de vervulling van de leerplicht erkende vorming, wordt als arbeidsduur beschouwd."},{"id":"e19","sourceId":"fod-waso-working-time-and-reduction","passageId":"p-ae4bd717561d6e17cb171026","quote":"voor de jonge werknemers die onderworpen zijn aan de deeltijdse leerplicht, de tijd die wordt besteed aan het volgen van onderwijs met beperkt leerplan of aan een voor de vervulling van de leerplicht erkende vorming (Arbeidswet van 16 maart 1971, art. 19bis) ;"},{"id":"e20","sourceId":"labour-act-1971","passageId":"p-d4ab5a3e7943bd6840216d67","quote":"Behoudens afwijking toegestaan door de in artikel 32, § 1, tweede lid, bedoelde ambtenaar wordt de inhaalrust ineens genomen vóór het einde van de week welke volgt op die waarin het overwerk is verricht."},{"id":"e21","sourceId":"labour-act-1971","passageId":"p-1457fc4996abf1e76d9c1b92","quote":"arbeid verricht boven 9 uren per dag of 40 uren per week of boven de lagere grenzen vastgesteld overeenkomstig artikel 28."},{"id":"e22","sourceId":"labour-act-1971","passageId":"p-1457fc4996abf1e76d9c1b92","quote":"In afwijking van het eerste lid wordt de arbeid verricht met naleving van de voorwaarden en de grenzen die van toepassing zijn op een arbeidsregeling bedoeld bij de artikelen 20,"},{"id":"e23","sourceId":"labour-act-1971","passageId":"p-1457fc4996abf1e76d9c1b92","quote":"niet als overwerk aangemerkt."},{"id":"e24","sourceId":"labour-act-1971","passageId":"p-1457fc4996abf1e76d9c1b92","quote":"(2)<W 2022-10-03/06, art. 9, 047; Inwerkingtreding : 20-11-2022>"},{"id":"e25","sourceId":"labour-act-1971","passageId":"p-0eee8e198ce7f5e34d6a54a9","quote":"(§ 4. Voor de toepassing van de artikelen 26bis en 29 wordt rekening gehouden met de arbeidsduur zoals vastgesteld bij de collectieve arbeidsovereenkomst"},{"id":"e26","sourceId":"labour-act-1971","passageId":"p-0eee8e198ce7f5e34d6a54a9","quote":"die in de onderneming van toepassing is zelfs indien deze niet bij koninklijk besluit algemeen verbindend werd verklaard.)"},{"id":"e27","sourceId":"labour-act-1971","passageId":"p-02f08231cffd1fe35e64f302","quote":"Behoudens in de bij de artikelen 22, 2°, en 26, § 1, 1° en 2°, en § 2 bedoelde gevallen mag de arbeidsduur nooit meer dan elf uren per dag noch vijftig uren per week overschrijden"},{"id":"e28","sourceId":"fod-waso-working-time-and-reduction","passageId":"p-5096c8720dbebb96c8c05841","quote":"Sinds 1 januari 2003 is de maximale wekelijkse arbeidsduur verminderd tot 38 uur ingevolge de wet van 10 augustus 2001 betreffende de verzoening van werkgelegenheid en kwaliteit van het leven. Het gaat om:\nhetzij een gemiddelde wekelijkse arbeidsduur die over een referteperiode moet worden nageleefd door toekenning van compenserende inhaalrustdagen;\nhetzij om een effectieve arbeidsduur die iedere week moet worden nageleefd."},{"id":"e29","sourceId":"royal-decree-213-1983","passageId":"p-20dca576856104e5d0c74265","quote":"kunnen de grenzen van de arbeidsduur, vastgesteld bij artikel 19 van de arbeidswet van 16 maart 1971, overschreden worden"},{"id":"e30","sourceId":"royal-decree-213-1983","passageId":"p-5ba80df940dd8236e42b830c","quote":"Dit besluit is van toepassing op de werkgevers die onder het paritair comité voor het bouwbedrijf ressorteren en op de werklieden door hen tewerkgesteld."},{"id":"e31","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-9d7c01af376eb7e157d3a945","quote":"Art. 8. De normale wekelijkse arbeidsduur is vastgesteld op 40 uren"}],"actor":{"text":"Employer of young workers (jeugdige werknemers).","evidenceIds":["e1"]},"action":{"text":"Young workers may not work more than eight hours a day and forty hours a week, counting the time described in the conditions, and subject to the exceptions below.","evidenceIds":["e1","e6","e7","e18"]},"conditions":[{"text":"Applies to young workers (jeugdige werknemers): minor employees aged 15 or over who are no longer subject to full-time compulsory schooling (art. 2). Minors under 15 or still in full-time compulsory schooling are 'kinderen' (art. 6) and fall under the child-labour rules of chapter II, not this record. The King may extend the young-worker provisions to workers aged 18 to 21 (art. 2); no such royal decree is cited here.","evidenceIds":["e9"]},{"text":"For this section, working time (arbeidsduur) is the time during which the young worker is at the disposal of one or more employers (art. 30, 3°), so hours worked for other employers count toward the 8-hour and 40-hour limits. For a young worker still subject to part-time compulsory schooling, the time spent in education with a reduced curriculum, or in training recognised for meeting compulsory schooling, also counts as working time (art. 19bis; the FPS Employment, guidance and not law, says the same), so school or training hours and hours on the job together may not exceed the limits.","evidenceIds":["e6","e7","e18","e19"]},{"text":"Section 3 of chapter III (arts. 30 to 34ter, young workers) is not among the sections that art. 3, § 1 (sections 1, 2 and 4 to 7) and § 3 (sections 2 and 4 to 7) exclude, so those exclusions, for example for managerial staff under § 3, do not remove young workers from these limits.","evidenceIds":["e10"]},{"text":"Weekly average: art. 31 still reads 40 hours a week. According to the guidance of the FPS Employment (not law), the maximum weekly working time has been 38 hours since 1 January 2003 under the Act of 10 August 2001, either as an average over a reference period with compensating rest days or as an effective limit each week. So check how the undertaking reaches 38 hours before planning a young worker for 40 hours each week (see lk-cec56ed6-a256-4e25-8a79-29a19e5f77d6).","evidenceIds":["e1","e28"]},{"text":"Construction (PC 124): the extra hours of art. 7, § 1, of royal decree no. 213 (up to 1 h 30 a day) set aside only the limits of art. 19 of the Labour Act, not those of art. 31. A young worker therefore stays at eight hours a day and forty hours a week (see lk-23560af8-4e3f-4cb3-9bfb-c9de7e21f77e). The sector agreement of 22 December 2005 sets the normal week at 40 hours; an agreement that applies in the undertaking may set fewer.","evidenceIds":["e29","e30","e1","e31"]}],"exceptions":[{"text":"Young workers may do overtime only in the cases of art. 26 (art. 32, § 1). Overtime is work above the hours set by or under art. 31, and also work that art. 29, § 2, counts as overtime, whether or not section 2 applies to the young worker (art. 30, 2°): work above nine hours a day or 40 hours a week or above the lower limits set under art. 28, for which the working time in the collective agreement that applies in the undertaking counts even if that agreement is not generally binding (art. 28, § 4). So where that agreement sets 38 hours a week, the 39th hour is already overtime. Work that keeps to the conditions and limits of a schedule under arts. 20, 20bis, 20bis/1, 20ter, 20quater, 22, 1° and 2°, or 23 is not overtime under art. 29, § 2, but that does not raise the limits of art. 31. The cases of art. 26 are: work to deal with an accident that has occurred or threatens, urgent work on machines or equipment, and work required by an unforeseen necessity (art. 26, § 1, 3°, with its own union-delegation agreement and notice procedure; § 2 covers the first two for work done for a third party). The employer who has such work done notifies the official designated by the King in writing within three days (art. 32, § 1). Art. 32 states no upper limit for this overtime beyond the King's power in art. 31 below; for work required by an unforeseen necessity art. 27, § 1, keeps working time within eleven hours a day and fifty hours a week. Recorded in lk-06622683-8fe8-435f-9497-52d3f0bf22d9.","evidenceIds":["e3","e4","e5","e11","e21","e22","e23","e25","e26","e27"]},{"text":"Young workers who do overtime are entitled to catch-up rest equal to the overtime worked, counted as working time and taken at once before the end of the week that follows the week of the overtime, unless the official designated by the King allows a deviation (art. 33, § 1); recorded in lk-9159858f-fae9-474e-9543-e38d9e618a83.","evidenceIds":["e8","e20"]},{"text":"On the joint body's concurring advice the King may set higher limits up to ten hours a day and fifty hours a week when art. 26 applies.","evidenceIds":["e2"]}],"quantities":[{"text":"8 h/day and 40 h/week as written in art. 31 (38 h/week on average since 2003 according to FPS Employment guidance); up to 10 h/50 h in art. 26 cases by royal decree. Overtime can start below 40 h/week where the collective agreement that applies in the undertaking sets a lower limit (arts. 28, § 4, 29, § 2, and 30, 2°).","evidenceIds":["e1","e2","e5","e28","e21","e25","e26"]}],"limitations":["Research package rq-d10b393bac42c9a3d738159922fdc88e. Reading of the archived Justel consolidated Labour Act of 16 March 1971 (text updated to 1 June 2026); generally binding federal legislation. Effective period and current wording of this provision are not independently verified; check Justel and later amendments before relying on it.","The archived HTML contains legacy-encoded characters rendered as U+FFFD (for §, °, é and similar); quotes were chosen or cut so that they are exact extracted text.","The exclusion for home workers (art. 3bis) and other special regimes were not assessed for section 3 here; the definition of young worker is now taken from art. 2 (see conditions).","For PC 124 construction workers, sector collective agreements and royal decree no. 213 (construction) may set further working-time, overtime and catch-up-rest rules; only art. 7, § 1, of that decree and art. 8 of the agreement of 22 December 2005 are cited here. No executable rule; empty collections do not imply absence.","Whether a royal decree under art. 31, second sentence, has set higher limits is not known: none is archived. The website of the FPS Employment on young workers (guidance, not checked in the archive) names only a decree of 2011 for the audiovisual sector, which does not concern construction, and applies the 38-hour average with 40 hours as weekly maximum to young workers. The Act of 10 August 2001 is not archived and was not read.","Art. 19bis stands in section 2 of chapter III, while art. 30, 3°, defines working time for section 3. That art. 19bis also counts for the limits of art. 31 is read from its wording, which concerns only young workers; the Act does not refer from one to the other."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"1998-12-27","evidenceIds":["e12","e13","e14","e15","e16","e17","e24"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 3, Art. 31, Art. 32, Art. 30, Art. 33, Art. 2, Art. 26. An earlier wording may have applied before this date. The list of schedules in art. 29, § 2, reads as quoted since 20 November 2022; arts. 27, 28 and 29 and the construction texts are cited as context and have their own dates."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-7df35a1d-3368-4b4a-a707-5ecb639d1ac4

- inputSha256: `c9fad66c83ee49f25175a878bf8c30676f012e7d8cda23954e0622f01a080336`
- dependencyDigests: `{}`
- passages: judicial-code-part-5-seizure-1967/p-a382efc5f2bbe466a19fedac (context), judicial-code-part-5-seizure-1967/p-909881aa5c4c86e7ca8eabb9 (cited), judicial-code-part-5-seizure-1967/p-26e1b88d6bcb31a794dc8db1 (context), judicial-code-part-5-seizure-1967/p-f0e12d2f86d0b78adbeaa24c (cited), judicial-code-part-5-seizure-1967/p-5bdce872b04d149bcd8d86ba (context), judicial-code-part-5-seizure-1967/p-fc12d8b5553c0fedae2f55b9 (cited), judicial-code-part-5-seizure-1967/p-75a003f886069aa348ad198f (context), judicial-code-part-5-seizure-1967/p-e2edd4ec1cadc34ff80fff5b (context), judicial-code-part-5-seizure-1967/p-5c2fb5b5be282664ca75eeae (cited), judicial-code-part-5-seizure-1967/p-a91bc3fc6b273bd6d843e301 (context), judicial-code-part-5-seizure-1967/p-ea95c8ff476fccebdfd841c2 (context), judicial-code-part-5-seizure-1967/p-6f2e0a27b7c1424efe1e5e1f (cited), judicial-code-part-5-seizure-1967/p-af160afe01ed83fa1bec00df (context), judicial-code-part-5-seizure-1967/p-cc78ab7e40943ef9b729fcf5 (context), judicial-code-part-5-seizure-1967/p-c2d1848bb1cfd535734573e9 (cited), judicial-code-part-5-seizure-1967/p-4edc04c3564b786595d07ebd (context), attachable-wage-amounts-royal-decree-2025-12-03/p-dd747a73894ef8ca9094cbd9 (context), attachable-wage-amounts-royal-decree-2025-12-03/p-3feac6f7500d37d111cf7ff5 (cited), attachable-wage-amounts-royal-decree-2025-12-03/p-c2ed3987868894e8634e2c68 (cited), attachable-wage-amounts-royal-decree-2025-12-03/p-3645b60a4be4e93aa2f1beac (context), attachable-wage-amounts-royal-decree-2025-12-03/p-cf088cdd027ef4c683a74bc9 (cited), attachable-wage-amounts-royal-decree-2025-12-03/p-428e50feede8e1189a5a54d2 (context), wage-seizure-amounts-royal-decree-2026-12-09/p-0dff0abc44776f6f7b75c740 (cited), wage-seizure-amounts-royal-decree-2026-12-09/p-71d6d8441780414e81ba8cf5 (cited), wage-seizure-amounts-royal-decree-2026-12-09/p-9bb49e9a79604ba3229b7452 (cited), wage-seizure-amounts-royal-decree-2026-12-09/p-475aca67bda4801a7cec0ac1 (cited), wage-seizure-amounts-royal-decree-2026-12-09/p-745798df6049aa96cd7e1ff1 (context), wage-seizure-amounts-royal-decree-2026-12-09/p-cf77055152ef42e822494be7 (context), judicial-code-part-5-seizure-1967/p-4a1cfe32fbc709e52ef3c59d (context), judicial-code-part-5-seizure-1967/p-a6f2804a015898004e0124fe (cited), judicial-code-part-5-seizure-1967/p-714c3087d9d05bc27e035e78 (context), judicial-code-part-5-seizure-1967/p-ea3a503e609f19841ab32620 (context), judicial-code-part-5-seizure-1967/p-968afc9bcc06a47fb3e40ceb (cited), judicial-code-part-5-seizure-1967/p-0fadd5916d96008c3ec0dd8d (context), economic-law-code-2013/p-27baa1cffeed00317cdfa227 (context), economic-law-code-2013/p-fcc6e0a24c80aca99337e212 (cited), economic-law-code-2013/p-11ed90fade99ee01dc70fd89 (context), economic-law-code-2013/p-aa3518853be798493d58d31c (context), economic-law-code-2013/p-70470f4fbc7fa899e3ac5861 (cited), economic-law-code-2013/p-378b5a1e4e41743313023759 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7df35a1d-3368-4b4a-a707-5ecb639d1ac4","kind":"threshold","title":"Wages can be assigned or seized only in slices: the net monthly amount up to a protected floor not at all, the next slices up to one fifth, 30% and 40%, above the top ceiling without limit; reduced per dependent child, all employment income aggregated, base amounts indexed yearly; maintenance debts are excepted; a minor's pay cannot be assigned or seized at all for a consumer or mortgage credit debt; seizures and assignments are suspended during a collective debt settlement (Judicial Code arts. 1409-1412, 1675/7 and 1675/9; Code of Economic Law arts. VII.89 and VII.147/2)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-909881aa5c4c86e7ca8eabb9","quote":"Bedragen uitgekeerd ter uitvoering van een arbeidsovereenkomst, een leerovereenkomst, een statuut, een abonnement"},{"id":"e2","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-909881aa5c4c86e7ca8eabb9","quote":"en het vakantiegeld betaald krachtens de wetgeving op de jaarlijkse vakantie"},{"id":"e3","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-909881aa5c4c86e7ca8eabb9","quote":"kunnen onbeperkt overgedragen of in beslag genomen worden voor het gedeelte van hun totaal bedrag boven [2 1.706 euro]2 per kalendermaand."},{"id":"e4","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-909881aa5c4c86e7ca8eabb9","quote":"Het gedeelte van die bedragen boven [2 1.414 euro]2 en tot ten hoogste [2 1.560 euro]2 per kalendermaand, kan niet worden overgedragen of in beslag genomen voor meer dan 30 % in totaal"},{"id":"e5","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-909881aa5c4c86e7ca8eabb9","quote":"het gedeelte boven [2 1.560 euro]2 en tot ten hoogste [2 1.706 euro]2 per kalendermaand, kan niet worden overgedragen of in beslag genomen voor meer dan 40 % in totaal"},{"id":"e6","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-909881aa5c4c86e7ca8eabb9","quote":"het gedeelte boven [2 1.316 euro]2 en tot ten hoogste [2 1.414 euro]2 per kalendermaand, kan niet worden overgedragen of in beslag genomen voor meer dan een vijfde in totaal."},{"id":"e7","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-909881aa5c4c86e7ca8eabb9","quote":"Het gedeelte van genoemde bedragen dat [2 1.316 euro]2 per kalendermaand niet te boven gaat, is niet vatbaar voor overdracht of beslag."},{"id":"e8","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-909881aa5c4c86e7ca8eabb9","quote":"verminderd met [2 81 euro]2 per kind ten laste."},{"id":"e9","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-909881aa5c4c86e7ca8eabb9","quote":"zijn niet vatbaar voor beslag of overdracht indien zij beantwoorden aan de voorwaarden van artikel 19bis"},{"id":"e10","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-909881aa5c4c86e7ca8eabb9","quote":"rekening houdend met [2 de afgevlakte gezondheidsindex]2 van de maand november van elk jaar."},{"id":"e11","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-909881aa5c4c86e7ca8eabb9","quote":"is het aanvangsindexcijfer dat van de maand [2 november 2022]2."},{"id":"e12","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-909881aa5c4c86e7ca8eabb9","quote":"Zij worden van kracht vanaf 1 januari van het jaar volgend op hun aanpassing."},{"id":"e13","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-f0e12d2f86d0b78adbeaa24c","quote":"<KB 2025-12-03/02, art. 1-2, 146; Inwerkingtreding : 01-01-2026>"},{"id":"e14","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-fc12d8b5553c0fedae2f55b9","quote":"De verklaring zal rechtskracht hebben vanaf de maand volgend op de ontvangst ervan door de derde-beslagene voor zover deze beschikt over een termijn van tien werkdagen"},{"id":"e15","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-5c2fb5b5be282664ca75eeae","quote":"dan worden die bedragen samengevoegd tot bepaling van het voor overdracht of beslag vatbare gedeelte"},{"id":"e16","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-5c2fb5b5be282664ca75eeae","quote":"Voor de bepaling van dat gedeelte komen genoemde bedragen eerst in aanmerking na aftrek van de afhoudingen krachtens de wettelijke bepalingen inzake belastingen en maatschappelijke zekerheid"},{"id":"e17","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-6f2e0a27b7c1424efe1e5e1f","quote":"de werkloosheidsuitkeringen en de uitkeringen betaald door fondsen voor bestaanszekerheid;"},{"id":"e18","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-c2d1848bb1cfd535734573e9","quote":"(De beperkingen uitsluiting waarin de artikelen 1409, 1409bis en 1410,"},{"id":"e19","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-c2d1848bb1cfd535734573e9","quote":"wanneer de overdracht of het beslag wordt verricht wegens de onderhoudsverplichtingen bedoeld in de artikelen 203"},{"id":"e20","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-909881aa5c4c86e7ca8eabb9","quote":"Het gedeelte van die bedragen boven [2 1.414 euro]2 en tot ten hoogste [2 1.706 euro]2 per kalendermaand, kan niet worden overgedragen of in beslag genomen voor meer dan twee vijfde in totaal"},{"id":"e21","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-6f2e0a27b7c1424efe1e5e1f","quote":"vindt bovendien toepassing op:"},{"id":"e22","sourceId":"attachable-wage-amounts-royal-decree-2025-12-03","passageId":"p-3feac6f7500d37d111cf7ff5","quote":"rekening houdend met de afgevlakte gezondheidsindex van de maand november 2025:"},{"id":"e23","sourceId":"attachable-wage-amounts-royal-decree-2025-12-03","passageId":"p-3feac6f7500d37d111cf7ff5","quote":"81 x 133,07/123,47 = 87,297886 EUR"},{"id":"e24","sourceId":"attachable-wage-amounts-royal-decree-2025-12-03","passageId":"p-3feac6f7500d37d111cf7ff5","quote":"1.316 x 133,07/123,47 = 1.418, 321212 EUR"},{"id":"e25","sourceId":"attachable-wage-amounts-royal-decree-2025-12-03","passageId":"p-3feac6f7500d37d111cf7ff5","quote":"1.414 x 133,07/123,47 = 1.523, 940876 EUR"},{"id":"e26","sourceId":"attachable-wage-amounts-royal-decree-2025-12-03","passageId":"p-3feac6f7500d37d111cf7ff5","quote":"1.560 x 133,07/123,47 = 1.681, 292622 EUR"},{"id":"e27","sourceId":"attachable-wage-amounts-royal-decree-2025-12-03","passageId":"p-3feac6f7500d37d111cf7ff5","quote":"1.706 x 133,07/123,47 = 1.838, 644367 EUR"},{"id":"e28","sourceId":"attachable-wage-amounts-royal-decree-2025-12-03","passageId":"p-c2ed3987868894e8634e2c68","quote":"De bedragen vermeld in artikel 1 worden afgerond op de hogere euro als volgt:"},{"id":"e29","sourceId":"attachable-wage-amounts-royal-decree-2025-12-03","passageId":"p-c2ed3987868894e8634e2c68","quote":"88 EUR, 1.419 EUR, 1.524 EUR, 1.682 EUR, 1.839 EUR."},{"id":"e30","sourceId":"attachable-wage-amounts-royal-decree-2025-12-03","passageId":"p-cf088cdd027ef4c683a74bc9","quote":"van het Gerechtelijk Wetboek worden de nieuwe bedragen van kracht vanaf 1 januari volgend op hun aanpassing, zijnde 1 januari 2026."},{"id":"e31","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-909881aa5c4c86e7ca8eabb9","quote":"De Koning verricht de in paragraaf 2 bedoelde aanpassing eveneens indien de stijging of daling van het indexcijfer in de loop van het jaar meer dan 5 % bedraagt ten opzichte van de laatste aanpassing."},{"id":"e32","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-fc12d8b5553c0fedae2f55b9","quote":"de hoedanigheid van kind ten laste wordt vastgesteld overeenkomstig het formulier"},{"id":"e33","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-fc12d8b5553c0fedae2f55b9","quote":"de beslagen schuldenaar op erewoord verklaart dat het kind niet beschikt over inkomsten waarvan het bedrag hoger is dan door de Koning bepaald of dat zijn inkomsten het voorwerp zijn geweest van een gemeenschappelijke belastingsaangifte."},{"id":"e34","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-fc12d8b5553c0fedae2f55b9","quote":"van de bewijsmiddelen bedoeld in artikel 1409quater"},{"id":"e35","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-5c2fb5b5be282664ca75eeae","quote":"krachtens particuliere en collectieve overeenkomsten betreffende aanvullende voordelen van maatschappelijke zekerheid."},{"id":"e36","sourceId":"wage-seizure-amounts-royal-decree-2026-12-09","passageId":"p-71d6d8441780414e81ba8cf5","quote":"De bedragen die worden vermeld in artikel 1409, § 1, eerste tot vierde lid, en § 1bis, eerste tot vierde lid, van het Gerechtelijk Wetboek worden met de volgende formule aangepast, rekening houdend met de afgevlakte gezondheidsindex van de maand november 2026:"},{"id":"e37","sourceId":"wage-seizure-amounts-royal-decree-2026-12-09","passageId":"p-9bb49e9a79604ba3229b7452","quote":"De bedragen vermeld in artikel 1 worden afgerond op de hogere euro als volgt:\n91 EUR, 1.478 EUR, 1.588 EUR, 1.752 EUR, 1.916 EUR."},{"id":"e38","sourceId":"wage-seizure-amounts-royal-decree-2026-12-09","passageId":"p-0dff0abc44776f6f7b75c740","quote":"Overwegende dat overeenkomstig artikel 1409, § 2, van het Gerechtelijk Wetboek de nieuwe bedragen van kracht worden vanaf 1 januari volgend op hun aanpassing, zijnde 1 januari 2027;"},{"id":"e39","sourceId":"wage-seizure-amounts-royal-decree-2026-12-09","passageId":"p-475aca67bda4801a7cec0ac1","quote":"Deze bedragen worden afgerond op de hogere euro als volgt: 4.167 EUR, 6.019 EUR en 7.632 EUR.\nDit bericht heeft uitwerking met ingang van 1 december 2026. De nieuwe bedragen worden van kracht vanaf 1 januari 2027."},{"id":"e40","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-909881aa5c4c86e7ca8eabb9","quote":"§ 1bis. Inkomsten uit andere activiteiten dan deze bedoeld in § 1, kunnen onbeperkt overgedragen of in beslag genomen worden, voor het gedeelte van hun totaal bedrag boven [2 1.706 euro]2 per kalendermaand."},{"id":"e41","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-c2d1848bb1cfd535734573e9","quote":"2° wanneer het loon, het pensioen of de toelage moet worden uitgekeerd aan de echtgenoot of aan een andere uitkeringsgerechtigde bij toepassing van de artikelen 203ter, 221,"},{"id":"e42","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-c2d1848bb1cfd535734573e9","quote":"(3° wanneer de rechter artikel 387ter, tweede lid, van het Burgerlijk Wetboek heeft toegepast.)"},{"id":"e43","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-a6f2804a015898004e0124fe","quote":"Alle middelen van tenuitvoerlegging die strekken tot de betaling van een geldsom worden geschorst. Hetzelfde geldt voor de beslagen die vóór de beschikking van toelaatbaarheid gelegd werden."},{"id":"e44","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-a6f2804a015898004e0124fe","quote":"De gevolgen van de overdrachten van schuldvordering worden geschorst tot het einde, de verwerping of de herroeping van de aanzuiveringsregeling."},{"id":"e45","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-a6f2804a015898004e0124fe","quote":"De gevolgen van de beschikking van toelaatbaarheid vangen aan de eerste dag die volgt op het opmaken van het bericht van collectieve schuldenregeling"},{"id":"e46","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-968afc9bcc06a47fb3e40ceb","quote":"Zij worden ervan op de hoogte gebracht dat iedere betaling, vanaf ontvangst van de beschikking, op een door de schuldbemiddelaar daartoe geopende rekening moet worden gestort"},{"id":"e47","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-a6f2804a015898004e0124fe","quote":"Deze laatste behouden evenwel hun bewarend karakter."},{"id":"e48","sourceId":"economic-law-code-2013","passageId":"p-fcc6e0a24c80aca99337e212","quote":"De inkomsten of het loon van de minderjarigen, ontvoogd of niet, zijn niet vatbaar voor overdracht en beslag uit hoofde van kredietovereenkomsten."},{"id":"e49","sourceId":"economic-law-code-2013","passageId":"p-70470f4fbc7fa899e3ac5861","quote":"De inkomsten of het loon van de minderjarigen, ontvoogd of niet, zijn niet vatbaar voor overdracht en beslag uit hoofde van kredietovereenkomsten."},{"id":"e50","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-c2d1848bb1cfd535734573e9","quote":"zijn die bedragen slechts vatbaar voor overdracht of beslag om een andere reden, tot beloop van het bedrag dat is vastgesteld overeenkomstig de bepalingen van dit hoofdstuk, verminderd met de bedragen die zijn overgedragen, in beslag genomen of aan de echtgenoot of de uitkeringsgerechtigde betaald"},{"id":"e51","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-c2d1848bb1cfd535734573e9","quote":"in artikel 1280, eerste lid, van dit Wetboek of in een overeenkomst, gesloten krachtens artikel 1288 (...) van dit Wetboek;"}],"actor":{"text":"An employer (or other payer) that pays wages and receives a notice of assignment or seizure of those wages as third-party debtor (derde-beslagene).","evidenceIds":["e1","e14"]},"action":{"text":"Applies the statutory limits, subject to the exceptions below (maintenance debts, collective debt settlement, credit debts of a minor): of a worker’s monthly income from work, the part up to the protected floor is neither assignable nor attachable; the next slices are assignable or attachable only up to one fifth, 30% and 40% in total; the part above the top ceiling without limit.","evidenceIds":["e1","e3","e6","e4","e5","e7","e46","e18","e48","e49"]},"conditions":[{"text":"The protected income of art. 1409 § 1 includes amounts paid under an employment contract, apprenticeship, statute or subscription, work under another’s authority outside an employment contract, and holiday pay. Income from other activities, and the benefits listed in art. 1410 § 1, such as unemployment benefits and payments by funds for subsistence security, follow the scale of art. 1409 § 1bis instead: the same floor and top ceiling, at most one fifth of the first slice and at most two fifths of everything between the second threshold and the top ceiling.","evidenceIds":["e1","e2","e17","e20","e21","e40"]},{"text":"Amounts are counted after deduction of tax and social security withholdings and of deductions under private and collective agreements on supplementary social security benefits, and income from several such sources received by the same person is aggregated to determine the attachable part.","evidenceIds":["e16","e35","e15"]},{"text":"The attachable amount is reduced per dependent child; the reduction applies from the month after the third-party debtor receives the worker’s declaration, if it has ten working days before the usual payment date, the child’s status is established by the form and one of the proofs of art. 1409quater, and the worker declares on honour that the child has no income above the amount set by the King or that its income was part of a joint tax return.","evidenceIds":["e8","e14","e32","e33","e34"]},{"text":"Meal vouchers that meet the conditions of art. 19bis of the royal decree of 28 November 1969 are not attachable or assignable at all.","evidenceIds":["e9"]}],"exceptions":[{"text":"The limits do not apply when the assignment or seizure is made for the maintenance obligations named in art. 1412, 1°: those under the listed Civil Code articles, under art. 1280, first paragraph, of the Judicial Code, or in an agreement concluded under art. 1288 of that Code.","evidenceIds":["e18","e19","e51"]},{"text":"The limits also do not apply when the pay must be paid out to the spouse or another beneficiary under the Civil Code articles listed in art. 1412, 2°, or when the court has applied art. 387ter, second paragraph, of the Civil Code (art. 1412, 3°). Where part of the pay is already taken for one of the reasons of art. 1412, the pay can be assigned or seized for another reason only up to the amount set by the slices, less what was assigned, seized or paid to the spouse or beneficiary for that reason (art. 1412, last paragraph).","evidenceIds":["e18","e41","e42","e50"]},{"text":"Collective debt settlement (Judicial Code, arts. 1675/7 and 1675/9): once the worker's request is declared admissible, seizures to obtain payment and assignments are suspended, also those made before; earlier seizures keep only their conservatory effect. This runs from the day after the notice of collective debt settlement is drawn up (art. 1675/7, § 6) until the settlement plan ends, is rejected or is revoked. The court registry notifies the worker's debtors concerned, such as the employer; from receipt the employer pays every sum due to the worker into the account that the debt mediator has opened for this, not to the seizing creditor or the assignee, and withholds nothing on the basis of the slices.","evidenceIds":["e43","e44","e45","e46","e47"]},{"text":"The income or wage of a minor, emancipated or not, can be neither assigned nor seized on the basis of a consumer or mortgage credit agreement, whatever the slice: the employer withholds nothing for such a debt (Code of Economic Law, arts. VII.89, § 2, and VII.147/2, § 2; lk-e28fad42-2512-4d0b-b508-050150199e3f).","evidenceIds":["e48","e49"]}],"timing":[{"text":"The base amounts are indexed each year on the smoothed health index of November (base index November 2022); new amounts take effect on 1 January of the following year. The King also adjusts them during the year when the index has moved by more than 5% since the last adjustment. The amounts of the royal decree of 3 December 2025 (index of November 2025) apply from 1 January 2026 to 31 December 2026. The amounts of the royal decree of 9 December 2026 (index of November 2026) replace them from 1 January 2027.","evidenceIds":["e10","e11","e12","e13","e31","e22","e30","e36","e38"]}],"quantities":[{"text":"Base amounts in the archived text (index November 2022), per calendar month: not attachable up to EUR 1,316; one fifth of the slice EUR 1,316-1,414; 30% of the slice EUR 1,414-1,560; 40% of the slice EUR 1,560-1,706; no limit above EUR 1,706; reduction EUR 81 per dependent child.","evidenceIds":["e7","e6","e4","e5","e3","e8"]},{"text":"Amounts from 1 January 2026 to 31 December 2026 (royal decree of 3 December 2025, arts. 1 and 2), per calendar month, for the income of art. 1409 § 1: not attachable up to EUR 1,419; one fifth of the slice EUR 1,419-1,524; 30% of the slice EUR 1,524-1,682; 40% of the slice EUR 1,682-1,839; no limit above EUR 1,839; reduction EUR 88 per dependent child. For the income of § 1bis: at most one fifth of the slice EUR 1,419-1,524 and two fifths of the slice EUR 1,524-1,839; the other amounts are the same.","evidenceIds":["e23","e24","e25","e26","e27","e28","e29","e20","e6","e38"]},{"text":"Amounts from 1 January 2027 (royal decree of 9 December 2026, arts. 1 and 2), per calendar month, for the income of art. 1409 § 1: not attachable up to EUR 1,478; one fifth of the slice EUR 1,478-1,588; 30% of the slice EUR 1,588-1,752; 40% of the slice EUR 1,752-1,916; no limit above EUR 1,916; reduction EUR 91 per dependent child. For the income of § 1bis: at most one fifth of the slice EUR 1,478-1,588 and two fifths of the slice EUR 1,588-1,916; the other amounts are the same.","evidenceIds":["e36","e37","e38","e7","e6","e4","e5","e3","e8","e20","e40"]},{"text":"Income ceilings for a dependent child from 1 January 2027 (notice published with the royal decree of 9 December 2026): EUR 4,167, EUR 6,019 and EUR 7,632. Which ceiling applies to which child is set in art. 1, fourth paragraph, of the royal decree of 27 December 2004, which was not read.","evidenceIds":["e39","e33"]}],"limitations":["Follow-up of batches P1-051 to P1-055 on 8 December 2026: the source was archived after those batches, so there is no research package; see docs/legal-knowledge/research-results/p1-051-055-followup.md.","Source: Judicial Code Part V (judicial-code-part-5-seizure-1967), Justel consolidated Dutch text; the latest amendment seen in the passages read takes effect on 1 September 2026. The passages have no version ID; force on the research date (8 December 2026) and later amendments were not verified against the Belgian Official Gazette.","Some quotes were cut and stop mid-phrase. Read the original before relying on the wording.","The euro amounts in the Judicial Code text are base amounts tied to the November 2022 index; do not apply them directly. The 2026 amounts come from the royal decree of 3 December 2025 (attachable-wage-amounts-royal-decree-2025-12-03, Justel text); their start date of 1 January 2026 comes from the note published with it and from art. 1409 § 2. The 2027 amounts come from the royal decree of 9 December 2026 (Gazette of 17 December 2026, wage-seizure-amounts-royal-decree-2026-12-09). Its articles have no start clause; the date of 1 January 2027 stands in its preamble and follows from art. 1409 § 2. Art. 2 of each decree lists the amounts in the order of art. 1: the reduction per child, then the four thresholds from low to high. The index factors printed in art. 1 of the 2026 decree contain misprints and are not quoted; the rounded amounts of art. 2 were recalculated from the base amounts and agree.","The procedure for the third-party debtor (declarations, payment to the creditor, the central register of notices) is not set out here; see lk-1bfd87fe-7b67-436b-8c60-d93733da988d for the simplified tax garnishment and lk-0cc9c0fd-92c0-4386-9b53-4b5953cd6fd3 for the assignment of wages. Art. 1410 lists further benefits under the same limits and benefits that are never attachable; only those most relevant to construction workers are summarised.","For Flie: Flie does not compute pay or deductions; the company’s payroll provider applies any assignment or seizure. Flie must not compute attachable amounts or present them as correct. This is an interpretation.","Art. 1410 § 1 opens with “Artikel 1409 (, § 1bis, § 2 en § 3,) vindt bovendien toepassing op:”; the quote starts after the list of paragraphs.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Follow-up 2026-12-09: the Wage Protection Act of 12 April 1965 is archived as wage-protection-act-1965 (Justel consolidated text updated to 14 April 2026) and its chapter on assignment of wages (arts. 27 to 35) was read. It does not contradict the claims, which rest on the Judicial Code, and adds the procedure for an assignment: a deed separate from the main obligation, on pain of nullity (art. 27, p-83f398a454ce6fc766591b23); the assignment takes effect only after the assignee has notified the worker of the intention to execute it, sent the employer confirmation of that notice and, after the opposition period, sent the employer its decision to execute (art. 28, p-6599dbc135a0302c7ae14e29), the notice to the worker enclosing the dependent-child declaration form (art. 28bis); the worker may oppose within ten days by informing the employer, who must inform the assignee within five days and may then withhold nothing until the justice of the peace validates the assignment (arts. 29 and 31); notices by registered post or bailiff's writ. For the notices to the employer, art. 30 also allows an electronic procedure, but only after prior agreement between sender and recipient and, where the employer is a private undertaking, only once a royal decree setting the detailed rules is in force (art. 30 § 2, p-888f8acfb006f03cc2aff938); no such royal decree was looked for or found in the archive, so do not assume that electronic notice is valid; the chapter does not apply to an assignment in an authentic deed (art. 34, p-b09b01a7dbd107609bf7238d). The yearly amounts are archived separately (see above). Current force not certified.","Whether an adjustment during 2026 under § 2bis changed the 2026 amounts was not checked in the Belgian Official Gazette; the list of adjustments under art. 1409 in the archived Justel text names none after the royal decree of 3 December 2025. The texts read do not say whether pay for December 2026 that is paid in January 2027 follows the 2026 or the 2027 amounts.","LR7 improvement 2026-12-24: added the amounts that apply from 1 January 2027 from the archived royal decree of 9 December 2026, gave the 2026 amounts their end date, stated the separate scale of § 1bis with its amounts, and replaced the remark that the 2027 amounts were only reported by secondary sources; added the two further cases of art. 1412 and the condition for electronic notices to a private employer."]}
```

## lk-9d60611f-e0dc-492d-9e4f-2109e5797208

- inputSha256: `74fcfb4a65f39f2d79a400c70d8a761e1bcc493dbd57a001eb26af9fc1889688`
- dependencyDigests: `{}`
- passages: pc124-agency-work-binding-2015-10-26/p-f22077f6985fe543f1326528 (context), pc124-agency-work-binding-2015-10-26/p-8948372cbdd1714f4734e43e (cited), pc124-agency-work-binding-2015-10-26/p-8f31fbdc11c6f97d4e641d8a (context), pc124-agency-work-binding-2015-10-26/p-df21f1cf70ab7f9226add393 (context), pc124-agency-work-binding-2015-10-26/p-eddb7dfe007bab49258fe4d4 (cited), pc124-agency-work-binding-2015-10-26/p-b8253394cb8ee94ef9ec5fbd (context), pc124-agency-work-binding-2015-10-26/p-502fe3da9537254ce449a857 (cited), pc124-agency-work-binding-2015-10-26/p-b17925d98682f03f4cfb403c (context), pc124-agency-work-binding-2015-10-26/p-31d75e5b863cdd6875d7c201 (context), pc124-agency-work-binding-2015-10-26/p-2eddfc6f108e84c0434cd3f5 (cited), pc124-agency-work-binding-2015-10-26/p-678d0f38b769f0c626480bac (context), temporary-work-act-1987-recopy-2026-12/p-f9f1432145494899631dbfce (context), temporary-work-act-1987-recopy-2026-12/p-b9d68836c526187c0ac97194 (cited), temporary-work-act-1987-recopy-2026-12/p-724010f7078cfeb44b4529a0 (context), nar-cao-table-2026-04/p-bc3071e3eb4d9977404cc140 (context), nar-cao-table-2026-04/p-5e0009738bd8d8dac917098e (cited), nar-cao-table-2026-04/p-9dc80dff8e3affc0c1865c8c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9d60611f-e0dc-492d-9e4f-2109e5797208","kind":"prohibition","title":"PC 124 agency-work agreement of 4 December 2014, art. 12, first paragraph: during temporary unemployment in the undertaking, no agency workers may be used for manual-worker functions for the work normally done by the temporarily unemployed workers","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-8948372cbdd1714f4734e43e","quote":"kan in geval van tijdelijke werkloosheid in de onderneming geen beroep gedaan worden op uitzendkrachten voor het werk dat normaal verricht wordt door de werknemers die tijdelijk werkloos gesteld zijn."},{"id":"e2","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-8948372cbdd1714f4734e43e","quote":"Overeenkomstig de bepalingen van de collectieve arbeidsovereenkomst nr. 53 van de Nationale Arbeidsraad van 23 februari 1993"},{"id":"e3","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-eddb7dfe007bab49258fe4d4","quote":"Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing op de werkgevers van de ondernemingen die ressorteren onder de bevoegdheid van het Paritair Comité voor het bouwbedrijf en op de arbeiders die zij tewerkstellen."},{"id":"e4","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-eddb7dfe007bab49258fe4d4","quote":"- \"arbeiders\" : de arbeiders en arbeidsters;"},{"id":"e5","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-502fe3da9537254ce449a857","quote":"Art. 3. Uitzendarbeid is in het bouwbedrijf enkel toegelaten in de volgende drie gevallen :"},{"id":"e6","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-2eddfc6f108e84c0434cd3f5","quote":"Art. 15. De arbeidsovereenkomst tussen het uitzendkantoor bouw en de uitzendkracht is beëindigd en deze laatste en de gebruiker zijn verbonden door een arbeidsovereenkomst van onbepaalde duur in de navolgende gevallen :"},{"id":"e7","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-2eddfc6f108e84c0434cd3f5","quote":"- indien de gebruiker, in strijd met de bepalingen van artikelen 3, 5, 7, 8, 11 en 12 van onderhavige collectieve arbeidsovereenkomst een uitzendkracht tewerkstelt."},{"id":"e8","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-2eddfc6f108e84c0434cd3f5","quote":"In deze gevallen kan een gebruiker geen beroep meer doen op uitzendarbeid gedurende een periode van 12 maanden."},{"id":"e9","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-b9d68836c526187c0ac97194","quote":"behoudens bij gebrek aan werk wegens economische oorzaken of bij slechte weersomstandigheden;"},{"id":"e10","sourceId":"nar-cao-table-2026-04","passageId":"p-5e0009738bd8d8dac917098e","quote":"53 23.02.1993 Cao betreffende de tijdelijke werkloosheid 05.03.1993 Algemeen verbindend verklaard bij KB van"},{"id":"e11","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-b9d68836c526187c0ac97194","quote":"de tijdelijke vervanging van een werknemer wiens arbeidsovereenkomst in haar uitvoering is geschorst, behoudens"}],"actor":{"text":"An undertaking that falls under Joint Committee 124 (construction) and has temporary unemployment, for agency work done by manual workers (arbeiders and arbeidsters). Art. 1 limits the agreement to PC 124 employers and the manual workers they employ.","evidenceIds":["e1","e3","e4"]},"action":{"text":"May not use agency workers for manual-worker functions for the work that is normally done by the workers who are temporarily unemployed, not even in the three cases in which art. 3 of the agreement otherwise permits agency work (lk-4833cb9e-c86b-4e86-b635-ad0bf33e50f5).","evidenceIds":["e1","e3","e5"]},"conditions":[{"text":"The article applies in the event of temporary unemployment in the undertaking and does not name its cause. It applies \"in accordance with the provisions of\" National Labour Council agreement no. 53 of 23 February 1993 on temporary unemployment. Whether it covers only temporary unemployment for lack of work for economic reasons, or also other causes such as bad weather or a technical failure, is not settled by the texts read (see the limitations).","evidenceIds":["e1","e2","e10"]},{"text":"Consequence of a breach (art. 15): the agency contract ends, the agency worker and the user are bound by an open-ended employment contract, and the user may not use agency work for 12 months.","evidenceIds":["e6","e7","e8"]}],"exceptions":[{"text":"Agency work in white-collar functions is not covered by this ban of the PC 124 agreement (art. 1); the general rules of the Act of 24 July 1987 and of national agreement no. 108 apply to it. Under art. 1, § 2, 1° of that Act an employee whose contract is suspended for lack of work for economic reasons or because of bad weather may not be replaced by temporary work in any function.","evidenceIds":["e3","e9","e11"]}],"limitations":["Read in the archived Gazette text of the royal decree of 26 October 2015 that makes the agreement generally binding. National Labour Council agreement no. 53 is not archived. Later amendments of the agreement were not verified.","Which causes of temporary unemployment art. 12 covers is UNKNOWN. Reading A: only suspension for lack of work for economic reasons. According to the text on the National Labour Council's website (guidance here, not checked in the archive), art. 1 of agreement no. 53, with which art. 12 says it accords, defines temporary unemployment as full or partial suspension of the contract under art. 51 of the Act of 3 July 1978. Reading B: every cause, because art. 12 itself names none. Apart from art. 12, art. 1, § 2, 1° of the Act of 24 July 1987 does not count the replacement of a worker whose contract is suspended for lack of work for economic reasons or because of bad weather as permitted temporary work.","Whether agency workers may do other work in the undertaking during that period is not stated in the article.","The agreement does not mention white-collar functions. That it does not cover them follows from its art. 1, which names only PC 124 employers and the manual workers they employ. According to the same website text, art. 2 of agreement no. 53 forbids the employer to contract out to third parties, during the temporary unemployment, the work normally done by the workers concerned; whether that reaches agency workers in white-collar functions is not settled here.","Split on 24 December 2026 from lk-ae6219ed-7174-4c30-9f2a-d7c5bb5dc21d; this record states only the ban during temporary unemployment.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-ae6219ed-7174-4c30-9f2a-d7c5bb5dc21d","evidenceIds":["e1"],"note":"Atomic successor: the ban during temporary unemployment."}]}
```

## lk-a4b22e9a-3809-4d73-8ef9-d658e546e175

- inputSha256: `60541cd95bc7527991bd87d75640b52da8622cea8ff0ce8e9fe9f75238ff3fb4`
- dependencyDigests: `{}`
- passages: pc124-agency-work-binding-2015-10-26/p-df0003c42b20e391a06576f5 (context), pc124-agency-work-binding-2015-10-26/p-258fb3e61696574336d6bee5 (cited), pc124-agency-work-binding-2015-10-26/p-9f893a01906e298c9311c594 (cited), pc124-agency-work-binding-2015-10-26/p-885245650cdeb31b65484f99 (cited), pc124-agency-work-binding-2015-10-26/p-678d0f38b769f0c626480bac (context), pc124-agency-work-binding-2015-10-26/p-f5954f81477001ba9dd045d4 (cited), pc124-agency-work-binding-2015-10-26/p-ef84c562e88cba7c27aa44d6 (context), pc124-agency-work-binding-2015-10-26/p-3dc95ee99b1598d91ac941d2 (cited), pc124-agency-work-binding-2015-10-26/p-63336353d48f250131c92cca (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context), pc124-agency-work-binding-2015-10-26/p-df21f1cf70ab7f9226add393 (context), pc124-agency-work-binding-2015-10-26/p-eddb7dfe007bab49258fe4d4 (cited), pc124-agency-work-binding-2015-10-26/p-b8253394cb8ee94ef9ec5fbd (context), pc124-agency-work-binding-2015-10-26/p-31d75e5b863cdd6875d7c201 (context), pc124-agency-work-binding-2015-10-26/p-2eddfc6f108e84c0434cd3f5 (cited), pc124-agency-work-binding-2015-10-26/p-05327ad65df6b7beca0dec82 (context), social-security-act-1969/p-2e81f493b150b2b7a3791242 (context), social-security-act-1969/p-07a31f6a647d23be01194a45 (cited), social-security-act-1969/p-d256381376ae461ceb970f84 (context), recovery-code-art-55/p-0092b24d6492a5a0f04cfbbd (context), recovery-code-art-55/p-0efd8e5d3aecc5d521db4e14 (cited), recovery-code-art-55/p-ca666b97bb201a4a20e8cb9b (context), recovery-code-art-55/p-1674d3dee3407de61808d70b (context), recovery-code-art-55/p-09cd636441a49a7fcd17daae (cited), fod-withholding-summary/p-59fec9d82d85eaa7892ee225 (context), fod-withholding-summary/p-b369cdfc92fec052536787f2 (cited), fod-withholding-summary/p-e68feaa3cde47573efd4cb06 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a4b22e9a-3809-4d73-8ef9-d658e546e175","kind":"obligation","title":"PC 124 agency work for manual workers: conditions on user undertakings and recognised construction agencies","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-258fb3e61696574336d6bee5","quote":"Opdat een werkgever van een onderneming een beroep kan doen op uitzendkrachten, ter beschikking gesteld door een uitzendkantoor bouw, dient hij te ressorteren onder het Paritair Comit"},{"id":"e2","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-258fb3e61696574336d6bee5","quote":"Bovendien dient deze onderneming aan te tonen dat de voorwaarden betreffende de toegang tot het beroep in voorkomend geval vervuld zijn volgens de bepalingen van het koninklijk besluit van 29 januari 2007."},{"id":"e3","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-258fb3e61696574336d6bee5","quote":"Deze onderneming mag ook niet het voorwerp uitmaken van een inhoudingsplicht zoals bepaald door het artikel 30bis, § 4, 1ste lid van de wet van 27 juni 1969"},{"id":"e4","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-258fb3e61696574336d6bee5","quote":"De bouwondernemingen kunnen enkel een beroep doen op een bouwuitzendkantoor dat op het ogenblik van het afsluiten van de overeenkomst in het bezit is van de vereiste gewestelijke erkenning als uitzendkantoor, zo deze erkenning voorgeschreven is."},{"id":"e5","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-258fb3e61696574336d6bee5","quote":"De overeenkomst tussen het bouwuitzendkantoor en de bouwonderneming vermeldt het erkenningsnummer van het uitzendkantoor."},{"id":"e6","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-9f893a01906e298c9311c594","quote":"Art. 8. Bovendien kunnen de bouwondernemingen enkel een beroep doen op een bouwuitzendkantoor die over een aparte juridische structuur beschikt en die erkend is door de bevoegde overheden om uitzendactiviteiten in de bouwsector te verrichten."},{"id":"e7","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-f5954f81477001ba9dd045d4","quote":"Deze collectieve arbeidsovereenkomst wordt van kracht op 1 oktober 2014 en wordt gesloten voor een onbepaalde duur."},{"id":"e8","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-3dc95ee99b1598d91ac941d2","quote":"Inhoudstafel van 24 november 2015"},{"id":"e9","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e10","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e11","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"},{"id":"e12","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-eddb7dfe007bab49258fe4d4","quote":"Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing op de werkgevers van de ondernemingen die ressorteren onder de bevoegdheid van het Paritair Comité voor het bouwbedrijf en op de arbeiders die zij tewerkstellen."},{"id":"e13","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-eddb7dfe007bab49258fe4d4","quote":"- \"arbeiders\" : de arbeiders en arbeidsters;"},{"id":"e14","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-2eddfc6f108e84c0434cd3f5","quote":"Art. 15. De arbeidsovereenkomst tussen het uitzendkantoor bouw en de uitzendkracht is beëindigd en deze laatste en de gebruiker zijn verbonden door een arbeidsovereenkomst van onbepaalde duur in de navolgende gevallen :"},{"id":"e15","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-2eddfc6f108e84c0434cd3f5","quote":"- indien de gebruiker, in strijd met de bepalingen van artikelen 3, 5, 7, 8, 11 en 12 van onderhavige collectieve arbeidsovereenkomst een uitzendkracht tewerkstelt."},{"id":"e16","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-2eddfc6f108e84c0434cd3f5","quote":"In deze gevallen kan een gebruiker geen beroep meer doen op uitzendarbeid gedurende een periode van 12 maanden."},{"id":"e17","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-885245650cdeb31b65484f99","quote":"Art. 9. Uitzendarbeid is slechts mogelijk in de normale functies van de normale activiteit van de bouwonderneming en volgens de bepalingen van het arbeidsreglement met inbegrip van de daarin vermelde uurregelingen"},{"id":"e18","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-885245650cdeb31b65484f99","quote":"De normale activiteit van de onderneming wordt onder andere bepaald door statuten van de onderneming, de inschrijving in de Kruispuntbank van Ondernemingen (KBO)."},{"id":"e19","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-885245650cdeb31b65484f99","quote":"een functie die kadert in de gereglementeerde beroepen kan enkel ter beschikking gesteld worden van een gebruiker die de voorwaarden van toegang tot het beroep bezit vastgesteld door de raad van bestuur van fbz-fse Constructiv."},{"id":"e20","sourceId":"social-security-act-1969","passageId":"p-07a31f6a647d23be01194a45","quote":"is verplicht bij die betaling 35 pct."},{"id":"e21","sourceId":"recovery-code-art-55","passageId":"p-0efd8e5d3aecc5d521db4e14","quote":"is verplicht bij die betaling 15 percent van het door hem verschuldigde bedrag"},{"id":"e22","sourceId":"recovery-code-art-55","passageId":"p-09cd636441a49a7fcd17daae","quote":"Art. 55 treedt in werking op 01.01.2020"},{"id":"e23","sourceId":"fod-withholding-summary","passageId":"p-b369cdfc92fec052536787f2","quote":"4 Artikel 55 WMGI en/of het artikel 403 WIB 92, oud."}],"actor":{"text":"A construction undertaking wishing to use agency workers in manual-worker functions, supplied by a construction temporary work agency. Art. 1 limits the agreement to PC 124 employers and the manual workers they employ.","evidenceIds":["e1","e12","e13"]},"action":{"text":"To use agency workers in manual-worker functions, must fall under PC 124, show fulfilment of access-to-profession conditions where applicable, not be subject to a withholding obligation, use agency workers only in the normal functions of its normal activity and under its work rules, and use only a recognised construction agency with a separate legal structure; the agency contract must state the agency's recognition number.","evidenceIds":["e1","e2","e3","e4","e5","e6","e12","e17"]},"conditions":[{"text":"Access-to-profession conditions under the royal decree of 29 January 2007, where applicable.","evidenceIds":["e2"]},{"text":"The undertaking may not be subject to a withholding obligation under Art. 30bis, § 4, first paragraph, of the Act of 27 June 1969 and Art. 403, § 1, of the Income Tax Code 1992. The first is the 35 percent withholding for social debts. The withholding for tax debts (15 percent) has been in art. 55 of the Recovery Code since 1 January 2020; the federal finance department calls art. 403 the old provision (guidance).","evidenceIds":["e3","e20","e21","e22","e23"]},{"text":"The agency must hold the required regional recognition at the time the contract is concluded, where such recognition is prescribed.","evidenceIds":["e4"]},{"text":"The agency must have a separate legal structure and be recognised by the competent authorities for agency activities in construction.","evidenceIds":["e6"]},{"text":"Agency work is possible only in the normal functions of the normal activity of the construction undertaking and under its work rules, including their timetables (possibly changed by an agreement under national agreement no. 42 or by joining the sector scheme of the flexible working week). The normal activity follows, among other things, from the statutes of the undertaking and its registration in the Crossroads Bank for Enterprises. A function within the regulated professions may be filled only at a user that meets the access conditions set by the board of fbz-fse Constructiv (art. 9; lk-3fc62f94-3334-47ce-a677-9050d3724155).","evidenceIds":["e17","e18","e19"]},{"text":"Consequence of a breach (art. 15): the agency contract ends, the agency worker and the user are bound by an open-ended employment contract, and the user may not use agency work for 12 months. Arts. 7 and 8 are among the articles named there; art. 9 is not.","evidenceIds":["e14","e15","e16"]},{"text":"These are the conditions of arts. 7 to 9. The permitted cases, the safety certificate, the duties before the assignment and the bans are in lk-4833cb9e-c86b-4e86-b635-ad0bf33e50f5.","evidenceIds":["e14","e15"]}],"exceptions":[{"text":"Agency work in white-collar functions is not covered by these conditions of the PC 124 agreement (art. 1); the general rules of the Act of 24 July 1987 and of national agreement no. 108 apply to it, and any regional recognition rules for agencies apply on their own terms.","evidenceIds":["e12"]}],"limitations":["Archived Belgisch Staatsblad text of the royal decree of 26 October 2015 making binding the PC 124 collective agreement of 4 December 2014 (in force 1 October 2014, indefinite duration per Art. 17). Later amendments, replacement or termination of the agreement, and the current consolidated version were not verified.","The royal decree of 29 January 2007 on access to the profession is not archived and its current status was not verified. According to secondary information not checked in the archive, access to the profession is now a regional matter, Flanders abolished these conditions from 1 January 2019, and they still exist in Wallonia and Brussels. Art. 7 asks for proof only where such conditions apply (\"in voorkomend geval\"). The repeal of art. 403 of the Income Tax Code 1992 itself was not read in an archived text; that art. 7 now also reaches the withholding of art. 55 of the Recovery Code is a reading, because the agreement still names art. 403. Current regional agency recognition rules were not verified.","Research proposition only; empty arrays do not establish absence of conditions or exceptions. Not legal advice and no executable rule.","The agreement does not mention white-collar functions. That it does not cover them follows from its art. 1, which names only PC 124 employers and the manual workers they employ. Arts. 7 and 8 themselves speak of the undertaking and of agency workers without that limit."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-10-01","evidenceIds":["e7","e8","e9","e10","e11"],"note":"Art. 17: the agreement takes effect on 1 October 2014. From that date it binds the organisations that concluded it and their member employers (art. 19 of the Act of 5 December 1968). The royal decree of 26 October 2015 that makes it generally binding was published on 24 November 2015 and cannot reach back more than one year before its publication (art. 32 of that Act), so on that basis the agreement binds other PC 124 employers from 24 November 2014 at the earliest."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-f838fc1a-9be7-4798-aa47-1a8415c9ec61

- inputSha256: `231d0cfd841e016e806da1d8ff02c61980ecfb3e879ae61ecabcdf6b68e91b77`
- dependencyDigests: `{}`
- passages: royal-decree-2007-12-27/p-6f651bd6c8bdf5b4baa2fc55 (context), royal-decree-2007-12-27/p-145561728582102427be2593 (cited), royal-decree-2007-12-27/p-efce68638d8b2517ee5cf7e4 (context), royal-decree-2007-12-27/p-a6ed944058d8be9e80fc7d9b (context), royal-decree-2007-12-27/p-0daa2fb36853f22c49081309 (cited), royal-decree-2007-12-27/p-9c6eb27dab8ed6bcdf683428 (context), social-security-act-1969/p-a964831a4a1f524fc32f8353 (context), social-security-act-1969/p-2e81f493b150b2b7a3791242 (cited), social-security-act-1969/p-07a31f6a647d23be01194a45 (context), royal-decree-2007-12-27-gazette/p-95b9dd2baf6dec2ae331e522 (context), royal-decree-2007-12-27-gazette/p-8587f78c7a21df03d57c618d (cited), royal-decree-2007-12-27-gazette/p-01fb4e9221323c1c0ea5c5c8 (context), royal-decree-2007-12-27-gazette/p-92e4333acd28048dc16af88c (context), royal-decree-2007-12-27-gazette/p-8ab81a58ecbbef32588927c8 (cited), royal-decree-2007-12-27-gazette/p-1c4f02a717c577e3790389c5 (context), social-affairs-various-provisions-act-2018-12-21/p-ea5f2c2593665d0818c15675 (context), social-affairs-various-provisions-act-2018-12-21/p-b5514dc807f32bfd18592e47 (cited), social-affairs-various-provisions-act-2018-12-21/p-19e6e3e29e0d8d0725a9f941 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f838fc1a-9be7-4798-aa47-1a8415c9ec61","kind":"definition","title":"Royal decree of 27 December 2007, article 26, § 3: list of an employer's own social debts towards RSZ, made under art. 30bis, § 3, of the Act of 27 June 1969 (the Act itself also counts debts to a subsistence fund; §§ 1 to 2/1 of article 26 are repealed)","actor":{"text":"Employer, including a contractor or subcontractor whose social debts matter for withholding and joint liability.","evidenceIds":["e1","e5"]},"action":{"text":"An employer's own social debts towards RSZ consist of social security contributions; the contribution surcharge, fixed indemnities and late-payment interest under the Act of 27 June 1969 (articles 28, 29, 29bis and 30); the fixed indemnity of article 38, § 3quater, of the Act of 29 June 1981; and any judicial costs. The list was made under art. 30bis, § 3, seventh paragraph, of the Act of 27 June 1969, which defines own social debts for joint liability for works and has the King draw up a list of them. The definition in the Act prevails and is wider: it also counts sums that may be due to a subsistence fund (see the exceptions).","evidenceIds":["e1","e2","e3","e5","e6","e7","e8"]},"exceptions":[{"text":"Subsistence fund: art. 30bis, § 3, seventh paragraph, of the Act of 27 June 1969 defines own social debts as the sums that may be due, in the capacity of employer, to RSZ or to a subsistence fund (Fonds voor bestaanszekerheid). Debts to the construction fund therefore count too, although the list of § 3 does not name them. An item on the list does not by itself make an employer a debtor: when an employer is or is not regarded as a debtor (missing declarations or wage data, EUR 2,500 towards RSZ, the PC 124 provisions, EUR 70 towards the fund) follows from art. 30bis, § 3 and § 3/1; see lk-78ea0afe-fcec-4587-8031-63462a9dc683. Sums claimed under joint liability also count in two situations; see lk-d2d29385-e7e0-4b73-afc3-e60fb1dbccfb.","evidenceIds":["e5"]}],"timing":[{"text":"§§ 1, 2 and 2/1 of article 26, on when an employer is regarded as a debtor, are repealed from 1 April 2019 (art. 47 of the Act of 21 December 2018); § 3 is not.","evidenceIds":["e9","e10"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Consolidated Justel version of the royal decree of 27 December 2007 (Numac 2007003609), incorporating amendments published up to 12 February 2026. Authentic publication, the French text and later amendments were not checked; current applicability unverified.","This list alone does not decide whether a contractor or subcontractor is a debtor for withholding or joint liability; art. 30bis, §§ 3 and 3/1, of the Act of 27 June 1969 decides that. That § 3 is the King's list for art. 30bis follows from the Report to the King and from the original art. 26, § 1, which name art. 30bis, § 3, seventh paragraph; since art. 47 of the Act of 21 December 2018 repealed §§ 1, 2 and 2/1 from 1 April 2019, art. 26 itself no longer says so. That Act did not repeal § 3. Whether other provisions also rely on the list was not established.","LR5 improvement 2026-12-12: article 29bis of the Act of 27 June 1969, cited in the list, is repealed by L 2015-07-20/13, art. 5, in force 1 September 2015 (French consolidated Act, passage p-5a18c123b674269dd345d29d); that reference is spent."],"jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"royal-decree-2007-12-27","passageId":"p-145561728582102427be2593","quote":"§ 3. De eigen sociale schulden van een werkgever zijn gevormd door :"},{"id":"e2","sourceId":"royal-decree-2007-12-27","passageId":"p-145561728582102427be2593","quote":"- de socialezekerheidsbijdragen;\n- de bijdrageopslag bedoeld in artikel 28 van de voornoemde wet van 27 juni 1969;\n- de vaste vergoedingen bedoeld in artikelen 28, 29, 29bis en 30 van de voornoemde wet van 27 juni 1969;"},{"id":"e3","sourceId":"royal-decree-2007-12-27","passageId":"p-145561728582102427be2593","quote":"- de vaste vergoeding bedoeld in artikel 38, § 3quater van de wet van 29 juni 1981 houdende de algemene\nbeginselen van de sociale zekerheid voor werknemers;\n- de verwijlinterest bedoeld in artikel 28 van de voornoemde wet van 27 juni 1969;\n- de eventuele gerechtelijke kosten."},{"id":"e4","sourceId":"royal-decree-2007-12-27","passageId":"p-0daa2fb36853f22c49081309","quote":"Art. 43. Dit besluit treedt in werking op 1 januari 2008"},{"id":"e5","sourceId":"social-security-act-1969","passageId":"p-2e81f493b150b2b7a3791242","quote":"Men verstaat onder eigen sociale schulden, [9 de sommen]9 die verschuldigd kunnen zijn aan de Rijksdienst voor de Sociale Zekerheid [9 of aan een Fonds voor bestaanszekerheid in de zin van de wet van 7 januari 1958 betreffende de Fondsen voor bestaanszekerheid]9 in zijn hoedanigheid van werkgever."},{"id":"e6","sourceId":"social-security-act-1969","passageId":"p-2e81f493b150b2b7a3791242","quote":"De Koning stelt hiervan een lijst op."},{"id":"e7","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-8587f78c7a21df03d57c618d","quote":"artikel 26 de schulden die al dan niet in aanmerking worden genomen"},{"id":"e8","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-8ab81a58ecbbef32588927c8","quote":"Art. 26. § 1. Voor de toepassing van artikel 30bis, § 3, zevende lid,"},{"id":"e9","sourceId":"social-affairs-various-provisions-act-2018-12-21","passageId":"p-b5514dc807f32bfd18592e47","quote":"worden de paragrafen 1, 2 en 2/1 opgeheven."},{"id":"e10","sourceId":"royal-decree-2007-12-27","passageId":"p-145561728582102427be2593","quote":"(3)<W 2018-12-21/49, art. 47, 009; Inwerkingtreding : 01-04-2019>"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2008-01-01","evidenceIds":["e4"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 26."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### employment-contracts-act-1978 p-b8f90bb5e16cc97e4971b681 (context by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
Art. 37/1.[1 De bij artikel 37 bepaalde opzeggingstermijn gaat in de maandag volgend op de week waarin de opzeggingstermijn ter kennis werd gegeven.]1
----------
(1)<Ingevoegd bij W 2013-12-26/08, art. 2, 080; Inwerkingtreding : 01-01-2014>
```

### employment-contracts-act-1978 p-c31e1b75796fc2a909e390ed (cited by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
Art. 37/2.[1 � 1. [2 [4 Wanneer de opzegging wordt gegeven door de werkgever, wordt de opzeggingstermijn vastgesteld op:
- ��n week wat de werknemers betreft die minder dan zes maanden anci�nniteit tellen;
- zes weken wat de werknemers betreft die tussen zes maanden en minder dan negen maanden anci�nniteit tellen;
- zeven weken wat de werknemers betreft die tussen negen maanden en minder dan twaalf maanden anci�nniteit tellen;
- acht weken wat de werknemers betreft die tussen twaalf maanden en minder dan vijftien maanden anci�nniteit tellen;
- negen weken wat de werknemers betreft die tussen vijftien maanden en minder dan achttien maanden anci�nniteit tellen;
- tien weken wat de werknemers betreft die tussen achttien maanden en minder dan eenentwintig maanden anci�nniteit tellen;
- elf weken wat de werknemers betreft die tussen eenentwintig maanden en minder dan vierentwintig maanden anci�nniteit tellen;
- twaalf weken wat de werknemers betreft die tussen twee jaar en minder dan drie jaar anci�nniteit tellen;
- dertien weken wat de werknemers betreft die tussen drie jaar en minder dan vier jaar anci�nniteit tellen;
- vijftien weken wat de werknemers betreft die tussen vier jaar en minder dan vijf jaar anci�nniteit tellen.]4]2
Vanaf vijf jaar anci�nniteit wordt de opzeggingstermijn verder opgebouwd met drie weken per begonnen jaar anci�nniteit.
Vanaf twintig jaar anci�nniteit wordt de opzeggingstermijn verder opgebouwd met twee weken per begonnen jaar anci�nniteit.
Vanaf eenentwintig jaar anci�nniteit wordt de opzeggingstermijn verder opgebouwd met ��n week per begonnen jaar anci�nniteit.
[3 � 1/1. Voor arbeidsovereenkomsten waarvan de uitvoering, zoals overeengekomen door de werkgever en de werknemer, aanvangt vanaf 1 juni 2026, bedraagt de opzeggingstermijn voor werknemers met zeventien jaar of meer anci�nniteit, in afwijking van paragraaf 1, 52 weken en wordt hij niet meer verder opgebouwd.]3
� 2. [5 Wanneer de opzegging wordt gegeven door de werknemer, wordt de opzeggingstermijn vastgesteld op:
- ��n week wat de werknemers betreft die minder dan zes maanden anci�nniteit tellen;
- drie weken wat de werknemers betreft die tussen zes maanden en minder dan twaalf maanden anci�nniteit tellen;
- vier weken wat de werknemers betreft die tussen twaalf maanden en minder dan achttien maanden anci�nniteit tellen;
- vijf weken wat de werknemers betreft die tussen achttien maanden en minder dan vierentwintig maanden anci�nniteit tellen;
```

### employment-contracts-act-1978 p-338c65a89b82c464c2010fef (cited by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
- zes weken wat de werknemers betreft die tussen twee jaar en minder dan vier jaar anci�nniteit tellen;
- zeven weken wat de werknemers betreft die tussen vier jaar en minder dan vijf jaar anci�nniteit tellen;
- negen weken wat de werknemers betreft die tussen vijf jaar en minder dan zes jaar anci�nniteit tellen;
- tien weken wat de werknemers betreft die tussen zes jaar en minder dan zeven jaar anci�nniteit tellen;
- twaalf weken wat de werknemers betreft die tussen zeven jaar en minder dan acht jaar anci�nniteit tellen;
- dertien weken wat de werknemers betreft die acht jaar of meer anci�nniteit tellen.]5
� 3. De werknemer die door zijn werkgever werd ontslagen door middel van een opzeggingstermijn, kan aan de overeenkomst een einde maken mits een verkorte opzeggingstermijn wanneer hij een andere dienstbetrekking heeft gevonden.
Deze opzegging wordt ter kennis gebracht overeenkomstig artikel 37, � 1, tweede tot derde lid.
[6 De opzeggingstermijn wordt vastgesteld op:
- ��n week wat de werknemer betreft die minder dan zes maanden anci�nniteit telt;
- drie weken wat de werknemer betreft die tussen zes maanden en minder dan een jaar anci�nniteit telt;
- vier weken wat de werknemer betreft die een jaar of meer anci�nniteit telt.]6
De opzeggingstermijnen, bedoeld in vorig lid, nemen een aanvang overeenkomstig artikel 37/1.]1
----------
(1)<Ingevoegd bij W 2013-12-26/08, art. 3, 080; Inwerkingtreding : 01-01-2014>
(2)<W 2018-03-26/01, art. 2, 087; Inwerkingtreding : 01-05-2018>
(3)<W 2026-05-18/10, art. 24, 119; Inwerkingtreding : 01-06-2026>
(4)<W 2026-06-03/04, art. 2, 120; Inwerkingtreding : 01-08-2026>
(5)<W 2026-06-03/04, art. 3, 120; Inwerkingtreding : 01-08-2026>
(6)<W 2026-06-03/04, art. 4, 120; Inwerkingtreding : 01-08-2026>
```

### employment-contracts-act-1978 p-1f301fb5cb41c4ecdc16a91e (cited by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
Art. 37/3. [1 Van de opzeggingstermijnen bepaald in artikel 37/2, kan niet worden afgeweken bij een collectieve arbeidsovereenkomst gesloten in een paritair comit� of paritair subcomit�.]1
----------
(1)<Ingevoegd bij W 2013-12-26/08, art. 4, 080; Inwerkingtreding : 01-01-2014>
```

### notice-periods-act-2026-06-03 p-b57cc5ba3d42dee95cfef2d1 (context by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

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
Dossiernummer : 2026060304
Naar boven
Naar boven
```

### notice-periods-act-2026-06-03 p-5924b8ff13a9595089b4c1ac (cited by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
Titel
2026201577
3 JUNI 2026. - Wet tot wijziging van artikel 37/2 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, wat de opzeggingstermijnen betreft wanneer de werknemer niet meer dan zes maanden anciënniteit telt
Bron: Werkgelegenheid, Arbeid en Sociaal Overleg
Publicatie: 15 juni 2026
Nummer: 2026201577
bladzijde: 31986
Dossiernummer: 2026-06-03/04
Inwerkingtreding : 1 augustus 2026
Deze tekst wijzigt de volgende tekst:
1978070303
```

### notice-periods-act-2026-06-03 p-a1c66ca599918dddd4a37320 (context by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
Inhoudstafel
HOOFDSTUK 1. - Inleidende bepaling
```

### notice-periods-act-2026-06-03 p-8f6ddfbd2569525680e0a833 (context by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
Art. 4. In artikel 37/2, § 3, van dezelfde wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, ingevoegd bij de wet van 26 december 2013, wordt het derde lid vervangen als volgt:
"De opzeggingstermijn wordt vastgesteld op:
- één week wat de werknemer betreft die minder dan zes maanden anciënniteit telt;
- drie weken wat de werknemer betreft die tussen zes maanden en minder dan een jaar anciënniteit telt;
- vier weken wat de werknemer betreft die een jaar of meer anciënniteit telt.".
HOOFDSTUK 3. - Overgangsbepaling
```

### notice-periods-act-2026-06-03 p-d3c8f9a36e52ed883cc9a477 (cited by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
Art. 5. De opzeggingstermijnen die ingevolge de door deze wet voorziene wijzigingen gelden wanneer de werknemer minder dan zes maanden anciënniteit telt, zijn slechts van toepassing op de arbeidsovereenkomsten, waarvan de uitvoering, zoals overeengekomen door de werkgever en de werknemer, aanvangt vanaf de datum van inwerkingtreding van deze wet.
HOOFDSTUK 4. - Inwerkingtreding
```

### notice-periods-act-2026-06-03 p-6ed6a3e11f7bc9913bb85ce6 (cited by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
Art. 6. Deze wet treedt in werking op de eerste dag van de tweede maand die volgt op de bekendmaking van deze wet in het Belgisch Staatsblad.
```

### notice-periods-act-2026-06-03 p-5e2f9c5b1f177cf11446d2bf (context by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
Parlementaire werkzaamheden
Kamer van volksvertegenwoordigers (www.dekamer.be): Stukken: Doc 56 1346/ (2025/2026): 001: Wetsontwerp. 002: Verslag van de eerste lezing. 003: Artikelen aangenomen in eerste lezing. 004: Verslag van de tweede lezing. 005: Tekst aangenomen in tweede lezing. 006: Tekst aangenomen door de plenaire vergadering en aan de Koning ter bekrachtiging voorgelegd. Integraal verslag: 21 mei 2026.
```

### notice-periods-act-2026-06-03 p-ecd43189223350b647dbfd44 (context by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
Artikel 1. Deze wet regelt een aangelegenheid als bedoeld in artikel 74 van de Grondwet.
HOOFDSTUK 2. - Wijziging van de opzeggingstermijnen
```

### notice-periods-act-2026-06-03 p-230115811614637416317aae (cited by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
Art. 2. Artikel 37/2, § 1, eerste lid, van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, ingevoegd bij de wet van 26 december 2013 en vervangen bij de wet van 26 maart 2018, wordt vervangen als volgt:
"Art. 37/2. § 1. Wanneer de opzegging wordt gegeven door de werkgever, wordt de opzeggingstermijn vastgesteld op:
- één week wat de werknemers betreft die minder dan zes maanden anciënniteit tellen;
- zes weken wat de werknemers betreft die tussen zes maanden en minder dan negen maanden anciënniteit tellen;
- zeven weken wat de werknemers betreft die tussen negen maanden en minder dan twaalf maanden anciënniteit tellen;
- acht weken wat de werknemers betreft die tussen twaalf maanden en minder dan vijftien maanden anciënniteit tellen;
- negen weken wat de werknemers betreft die tussen vijftien maanden en minder dan achttien maanden anciënniteit tellen;
- tien weken wat de werknemers betreft die tussen achttien maanden en minder dan eenentwintig maanden anciënniteit tellen;
- elf weken wat de werknemers betreft die tussen eenentwintig maanden en minder dan vierentwintig maanden anciënniteit tellen;
- twaalf weken wat de werknemers betreft die tussen twee jaar en minder dan drie jaar anciënniteit tellen;
- dertien weken wat de werknemers betreft die tussen drie jaar en minder dan vier jaar anciënniteit tellen;
- vijftien weken wat de werknemers betreft die tussen vier jaar en minder dan vijf jaar anciënniteit tellen.".
```

### notice-periods-act-2026-06-03 p-1da7cae447e3176d6d4514e5 (cited by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
Art. 3. Artikel 37/2, § 2, van dezelfde wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, ingevoegd bij de wet van 26 december 2013, wordt vervangen als volgt:
" § 2. Wanneer de opzegging wordt gegeven door de werknemer, wordt de opzeggingstermijn vastgesteld op:
- één week wat de werknemers betreft die minder dan zes maanden anciënniteit tellen;
- drie weken wat de werknemers betreft die tussen zes maanden en minder dan twaalf maanden anciënniteit tellen;
- vier weken wat de werknemers betreft die tussen twaalf maanden en minder dan achttien maanden anciënniteit tellen;
- vijf weken wat de werknemers betreft die tussen achttien maanden en minder dan vierentwintig maanden anciënniteit tellen;
- zes weken wat de werknemers betreft die tussen twee jaar en minder dan vier jaar anciënniteit tellen;
- zeven weken wat de werknemers betreft die tussen vier jaar en minder dan vijf jaar anciënniteit tellen;
- negen weken wat de werknemers betreft die tussen vijf jaar en minder dan zes jaar anciënniteit tellen;
- tien weken wat de werknemers betreft die tussen zes jaar en minder dan zeven jaar anciënniteit tellen;
- twaalf weken wat de werknemers betreft die tussen zeven jaar en minder dan acht jaar anciënniteit tellen;
- dertien weken wat de werknemers betreft die acht jaar of meer anciënniteit tellen.".
```

### unified-status-act-2013-12-26 p-cee909f21de8182fbac08cee (context by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
Art. 2. In de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten wordt een artikel 37/1 ingevoegd, luidende :
"Art. 37/1. De bij artikel 37 bepaalde opzeggingstermijn gaat in de maandag volgend op de week waarin de opzeggingstermijn ter kennis werd gegeven.".
```

### unified-status-act-2013-12-26 p-127dbfd51e6ad65aef7922ea (cited by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
Art. 3. In dezelfde wet wordt een artikel 37/2 ingevoegd, luidende :
"Art. 37/2. § 1. Wanneer de opzegging wordt gegeven door de werkgever, wordt de opzeggingstermijn vastgesteld op :
- twee weken wat de werknemers betreft die minder dan drie maanden anciënniteit tellen;
- vier weken wat de werknemers betreft die tussen drie maanden en minder dan zes maanden anciënniteit tellen;
- zes weken wat de werknemers betreft die tussen zes maanden en minder dan negen maanden anciënniteit tellen;
- zeven weken wat de werknemers betreft die tussen negen maanden en minder dan twaalf maanden anciënniteit tellen;
- acht weken wat de werknemers betreft die tussen twaalf maanden en minder dan vijftien maanden anciënniteit tellen;
- negen weken wat de werknemers betreft die tussen vijftien maanden en minder dan achttien maanden anciënniteit tellen;
- tien weken wat de werknemers betreft die tussen achttien maanden en minder dan eenentwintig maanden anciënniteit tellen;
- elf weken wat de werknemers betreft die tussen eenentwintig maanden en minder dan vierentwintig maanden anciënniteit tellen;
- twaalf weken wat de werknemers betreft die tussen twee jaar en minder dan drie jaar anciënniteit tellen;
- dertien weken wat de werknemers betreft die tussen drie jaar en minder dan vier jaar anciënniteit tellen;
- vijftien weken wat de werknemers betreft die tussen vier jaar en minder dan vijf jaar anciënniteit tellen.
Vanaf vijf jaar anciënniteit wordt de opzeggingstermijn verder opgebouwd met drie weken per begonnen jaar anciënniteit.
Vanaf twintig jaar anciënniteit wordt de opzeggingstermijn verder opgebouwd met twee weken per begonnen jaar anciënniteit.
Vanaf eenentwintig jaar anciënniteit wordt de opzeggingstermijn verder opgebouwd met één week per begonnen jaar anciënniteit.
§ 2. Wanneer de opzegging wordt gegeven door de werknemer, wordt de opzeggingstermijn vastgesteld op :
- één week wat de werknemers betreft die minder dan drie maanden anciënniteit tellen;
- twee weken wat de werknemers betreft die tussen drie maanden en minder dan zes maanden anciënniteit tellen;
- drie weken wat de werknemers betreft die tussen zes maanden en minder dan twaalf maanden anciënniteit tellen;
```

### unified-status-act-2013-12-26 p-143605cc87fbda2795384171 (cited by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
- vier weken wat de werknemers betreft die tussen twaalf maanden en minder dan achttien maanden anciënniteit tellen;
- vijf weken wat de werknemers betreft die tussen achttien maanden en minder dan vierentwintig maanden anciënniteit tellen;
- zes weken wat de werknemers betreft die tussen twee jaar en minder dan vier jaar anciënniteit tellen;
- zeven weken wat de werknemers betreft die tussen vier jaar en minder dan vijf jaar anciënniteit tellen;
- negen weken wat de werknemers betreft die tussen vijf jaar en minder dan zes jaar anciënniteit tellen;
- tien weken wat de werknemers betreft die tussen zes jaar en minder dan zeven jaar anciënniteit tellen;
- twaalf weken wat de werknemers betreft die tussen zeven jaar en minder dan acht jaar anciënniteit tellen;
- dertien weken wat de werknemers betreft die acht jaar of meer anciënniteit tellen.
§ 3. De werknemer die door zijn werkgever werd ontslagen door middel van een opzeggingstermijn, kan aan de overeenkomst een einde maken mits een verkorte opzeggingstermijn wanneer hij een andere dienstbetrekking heeft gevonden.
Deze opzegging wordt ter kennis gebracht overeenkomstig artikel 37, § 1, tweede tot derde lid.
De opzeggingstermijn wordt vastgelegd op :
- één week wat de werknemer betreft die minder dan drie maanden anciënniteit telt;
- twee weken wat de werknemer betreft die tussen drie maanden en minder dan zes maanden anciënniteit telt;
- drie weken wat de werknemer betreft die tussen zes maanden en minder dan een jaar anciënniteit telt;
- vier weken wat de werknemer betreft die een jaar of meer anciënniteit telt.
De opzeggingstermijnen, bedoeld in vorig lid, nemen een aanvang overeenkomstig artikel 37/1.".
```

### unified-status-act-2013-12-26 p-edf99391c00c44c565054b5d (context by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
Art. 109. Artikel 103, § 1, 3°, van dezelfde wet, gewijzigd bij het koninklijk besluit van 5 november 2002, wordt aangevuld met de woorden ", of op een ontslagcompensatievergoeding bedoeld in artikel 7, § 1, derde lid, zf), van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders.".
HOOFDSTUK 6. - Inwerkingtreding en slotbepalingen
```

### unified-status-act-2013-12-26 p-5c4a9b47f4d1d138bbea1eca (cited by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
Art. 110.Deze wet treedt in werking op 1 januari 2014, met uitzondering van artikel 96, dat in werking treedt op een datum bepaald door de Koning.
(NOTA : Inwerkingtreding van art. 96 vastgesteld op 01-01-2016 door KB 2014-04-24/47, art. 6, 1°)
```

### unified-status-act-2013-12-26 p-47141779587a13949be5ac3f (context by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
Art. 111. De opzeggingen betekend vóór de inwerkingtreding van deze wet blijven al hun gevolgen behouden.
```

### unified-status-act-2013-12-26 p-259cbe16b268befac66c9bd3 (context by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
Art. 66. In artikel 4 van de wet van 17 maart 1987 betreffende de invoering van nieuwe arbeidsregelingen in de ondernemingen wordt paragraaf 1 opgeheven.
HOOFDSTUK 4. - Overgangsbepalingen van toepassing in geval van ontslag door de werkgever of ontslag door de werknemer en bijzondere bepalingen
Afdeling 1. - Berekening van de duur van de opzeggingstermijnen en vergoedingen
```

### unified-status-act-2013-12-26 p-121cac168b882ef0e255ed53 (cited by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
Art. 67.De na te leven opzeggingstermijn in geval van ontslag door de werkgever [1 ...]1 van werknemers wier arbeidsovereenkomst een aanvang heeft genomen vóór 1 januari 2014, wordt vastgesteld door de twee termijnen die berekend worden zoals respectievelijk bepaald in de artikelen 68 en 69, op te tellen.
----------
(1)<W 2023-03-20/07, art. 2, 003; Inwerkingtreding : 28-10-2023>
```

### unified-status-act-2013-12-26 p-685c522352731d4143c80b7f (cited by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
Art. 68.Het eerste deel wordt berekend in functie van de ononderbroken dienstanciënniteit verworven op 31 december 2013.
Die termijn wordt vastgesteld op basis van de wettelijke, reglementaire en conventionele regels die gelden op 31 december 2013 en die van toepassing zijn in geval van opzegging ter kennis gebracht op deze datum.
[2 Voor de bedienden van wie het jaarlijks loon 32.254 euro overschrijdt op 31 december 2013, wordt die termijn, in afwijking van het tweede lid, vastgesteld op een maand per begonnen jaar anci&#1099;nniteit bij opzegging door de werkgever, met een minimum van drie maanden, tenzij op die datum van 31 december 2013 een geldige clausule inzake de opzeggingstermijn bestaat, in welk geval toepassing wordt gemaakt van die clausule.]2
----------
(1)<W 2023-03-20/07, art. 3, 003; Inwerkingtreding : 28-10-2023>
(2)<W 2023-11-05/04, art. 19, 004; Inwerkingtreding : 28-10-2023>
```

### unified-status-act-2013-12-26 p-4d493570f69d3307b88bc988 (cited by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
Art. 69.Het tweede deel wordt berekend in functie van de ononderbroken dienstanciënniteit verworven vanaf 1 januari 2014.
De termijn wordt vastgesteld volgens de wettelijke of reglementaire regels die gelden op het ogenblik van de kennisgeving van de opzegging.
[1 ...]1
----------
(1)<W 2023-03-20/07, art. 4, 003; Inwerkingtreding : 28-10-2023>
```

### unified-status-act-2013-12-26 p-550aad9ed9b25c6984267dea (context by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
Art. 70.§ 1. In afwijking van artikel 37/2, §§ 1 en 2, van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten en artikel 67, moeten, voor de opzeggingen ter kennis gebracht tussen 1 januari 2014 en 31 december 2017, de opzeggingstermijnen bepaald in paragraaf 2 worden nageleefd, indien de opzeggingstermijn, in geval van opzegging gegeven door de werkgever, op 31 december 2013 werd vastgesteld door de Koning op basis van de artikelen 61 of 65/3, § 2, van voornoemde wet van 3 juli 1978 en op die datum lager was dan de termijn bepaald in paragraaf 2, eerste lid.
Het eerste lid is niet van toepassing wanneer de opzeggingstermijn, vastgesteld door de Koning op basis van de artikelen 61 of 65/3, § 2, van voornoemde wet van 3 juli 1978 en lager dan paragraaf 2, eerste lid, slechts betrekking heeft op een anciënniteit beperkt tot één jaar.
Dit artikel is evenwel niet van toepassing op de bij koninklijk besluit vastgestelde opzeggingstermijnen in het kader van een herstructurering, met het oog op een rustpensioen of in het kader van een stelsel van werkloosheid met bedrijfstoeslag.
§ 2. De na te leven opzeggingstermijnen in geval van kennisgeving van een opzegging door de werkgever in de omstandigheden bedoeld in paragraaf 1, zijn de volgende :
- twee weken wat de werknemers betreft die minder dan drie maanden anciënniteit tellen;
- vier weken wat de werknemers betreft die tussen drie maanden en minder dan zes maanden anciënniteit tellen;
- vijf weken wat de werknemers betreft die tussen zes maanden en minder dan vijf jaar anciënniteit tellen;
- zes weken wat de werknemers betreft die tussen vijf jaar en minder dan tien jaar anciënniteit tellen;
- acht weken wat de werknemers betreft die tussen tien jaar en minder dan vijftien jaar anciënniteit tellen;
- twaalf weken wat de werknemers betreft die tussen vijftien jaar en minder dan twintig jaar anciënniteit tellen;
- zestien weken wat de werknemers betreft die minstens twintig jaar anciënniteit tellen.
De na te leven opzeggingstermijnen in geval van kennisgeving van een opzegging door de werknemer in de omstandigheden bedoeld in paragraaf 1, zijn de volgende :
- een week wat de werknemers betreft die minder dan drie maanden anciënniteit tellen;
- twee weken wat de werknemers betreft die tussen drie maanden en minder dan vijf jaar anciënniteit tellen;
- drie weken wat de werknemers betreft die tussen vijf jaar en minder dan tien jaar anciënniteit tellen;
- vier weken wat de werknemers betreft die tussen tien jaar en minder dan vijftien jaar anciënniteit tellen;
- zes weken wat de werknemers betreft die tussen vijftien jaar en minder dan twintig jaar anciënniteit tellen;
- acht weken wat de werknemers betreft die minstens twintig jaar anciënniteit tellen.
§ 3. Bij collectieve arbeidsovereenkomst gesloten in een paritair comité of een paritair subcomité kunnen de bij paragraaf 2 bepaalde opzeggingstermijnen sneller evolueren in de richting van de opzeggingstermijnen bepaald in artikel 37/2, §§ 1 en 2 van voornoemde wet van 3 juli 1978.
§ 4. In afwijking van paragraaf 1, zijn de opzeggingstermijnen bepaald in paragraaf 2 van toepassing, op de werkgevers en de werknemers, indien cumulatief aan de volgende voorwaarden is voldaan :
```

### economic-growth-social-cohesion-act-2018-03-26 p-05a8188a9f5958e25e091162 (context by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
Artikel 1. Deze wet regelt een aangelegenheid als bedoeld in artikel 74 van de Grondwet.
TITEL 2. - Werk
HOOFDSTUK 1. - Competitiviteit en Werk
Afdeling 1. - Wijziging opzeggingstermijnen
```

### economic-growth-social-cohesion-act-2018-03-26 p-32fa47e567caad6a41a17bc4 (cited by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
Art. 2. Artikel 37/2, § 1, eerste lid, van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, ingevoegd bij de wet van 26 december 2013, wordt vervangen als volgt :
"Art. 37/2. § 1. Wanneer de opzegging wordt gegeven door de werkgever, wordt de opzeggingstermijn vastgesteld op :
- een week wat de werknemers betreft die minder dan drie maanden anciënniteit tellen;
- drie weken wat de werknemers betreft die tussen drie maanden en minder dan vier maanden anciënniteit tellen;
- vier weken wat de werknemers betreft die tussen vier maanden en minder dan vijf maanden anciënniteit tellen;
- vijf weken wat de werknemers betreft die tussen vijf maanden en minder dan zes maanden anciënniteit tellen;
- zes weken wat de werknemers betreft die tussen zes maanden en minder dan negen maanden anciënniteit tellen;
- zeven weken wat de werknemers betreft die tussen negen maanden en minder dan twaalf maanden anciënniteit tellen;
- acht weken wat de werknemers betreft die tussen twaalf maanden en minder dan vijftien maanden anciënniteit tellen;
- negen weken wat de werknemers betreft die tussen vijftien maanden en minder dan achttien maanden anciënniteit tellen;
- tien weken wat de werknemers betreft die tussen achttien maanden en minder dan eenentwintig maanden anciënniteit tellen;
- elf weken wat de werknemers betreft die tussen eenentwintig maanden en minder dan vierentwintig maanden anciënniteit tellen;
- twaalf weken wat de werknemers betreft die tussen twee jaar en minder dan drie jaar anciënniteit tellen;
- dertien weken wat de werknemers betreft die tussen drie jaar en minder dan vier jaar anciënniteit tellen;
- vijftien weken wat de werknemers betreft die tussen vier jaar en minder dan vijf jaar anciënniteit tellen.".
```

### economic-growth-social-cohesion-act-2018-03-26 p-6bee939b0777ada28605c66b (cited by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
Art. 3. De opzeggingen betekend vóór de inwerkingtreding van deze afdeling blijven al hun gevolgen behouden.
```

### economic-growth-social-cohesion-act-2018-03-26 p-8a3a8d9bc83da0e0a96e7d51 (cited by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
Art. 4. Deze afdeling treedt in werking op de eerste dag van de tweede maand die volgt op die waarin deze wet is bekendgemaakt in het Belgisch Staatsblad.
Afdeling 2. - Opheffing van de bestaande sectorale verboden op de inzet van uitzendkrachten
```

### economic-growth-social-cohesion-act-2018-03-26 p-eb95eb4300233878edb21057 (context by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
Art. 5. Artikel 23 van de wet van 24 juli 1987 betreffende de tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van gebruikers wordt vervangen als volgt :
"Art. 23. Verboden zijn de bepalingen in collectieve arbeidsovereenkomsten die voor bepaalde bedrijfstakken een algemeen verbod op de tewerkstelling van uitzendkrachten instellen.".
Afdeling 3. - Wijziging referteperiode waarborg Sluitingsfonds
```

### economic-growth-social-cohesion-act-2018-03-26 p-9c1dd34612dd5edbcf79a246 (context by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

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
Dossiernummer : 2018032601
Naar boven
Naar boven
```

### economic-growth-social-cohesion-act-2018-03-26 p-6b5533515547a569f75a1064 (cited by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
Titel
2018011490
26 MAART 2018. - Wet betreffende de versterking van de economische groei en de sociale cohesie(NOTA : Raadpleging van vroegere versies vanaf 30-03-2018 en tekstbijwerking tot 10-11-2022)
Bron: Kanselarij van de Eerste Minister
Publicatie: 30 maart 2018
Nummer: 2018011490
bladzijde: 31620
Dossiernummer: 2018-03-26/01
Inwerkingtreding : 9 april 2018
Deze tekst heeft de volgende teksten gewijzigd:
1999012230 2012003119 1938092952 2017011012 2008003450 2003003146 2002012847 1965112350 2000012029 1936033102 1939113002 2005011238 1987022077 1987012597 1978070303 2006021363 1927030350 1969070305 2014003229
1 gearchiveerde versie
2 uitvoeringbesluiten
```

### economic-growth-social-cohesion-act-2018-03-26 p-9e0a478e383b35ce0a15cdba (context by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
Inhoudstafel
TITEL 1. - Algemene bepaling
```

### employment-contracts-act-1978 p-39beb5ef41a41f434b5ce2b0 (cited by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
Art. 37/5. [1 De opzeggingstermijn die de werknemer moet naleven, wordt verkort tot zeven dagen in het kader van wedertewerkstellingsprogramma's bedoeld in artikel 6, � 1, IX, 2�, van de bijzondere wet van 8 augustus 1980 tot hervorming der instellingen.]1
----------
(1)<Ingevoegd bij W 2013-12-26/08, art. 6, 080; Inwerkingtreding : 01-01-2014>
```

### employment-contracts-act-1978 p-e61844f8077ddb2905fab5e4 (cited by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
Art. 37/6. [1 Indien het ontslag gegeven wordt om aan de voor onbepaalde tijd gesloten arbeidsovereenkomst een einde te maken vanaf de eerste dag van de maand volgend op de maand waarin de werknemer de wettelijke pensioenleeftijd bereikt, bedraagt de opzeggingstermijn maximaal zesentwintig weken wanneer het ontslag van de werkgever uitgaat.
Wanneer de opzegging wordt gegeven aan de werknemer bedoeld in het eerste lid, geniet deze het voordeel van het bepaalde in artikel 41.]1
----------
(1)<Ingevoegd bij W 2013-12-26/08, art. 7, 080; Inwerkingtreding : 01-01-2014>
```

### employment-contracts-act-1978 p-08d8ea4057b8711c0d292ae6 (cited by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
Art. 37/7. [1 � 1. Gedurende de bij artikel 51 en 77/4 bedoelde periodes van volledige schorsing van de uitvoering van de overeenkomst of van gedeeltelijke arbeid heeft de werknemer het recht de overeenkomst zonder opzegging te be�indigen.
Als de in het artikel 50 bedoelde schorsing ��n maand overschrijdt, heeft de werknemer hetzelfde recht.
� 2. Zowel de werknemer als de werkgever kunnen de overeenkomst opzeggen tijdens de schorsing van de uitvoering van de overeenkomst bij toepassing van artikel 50, 51 of 77/4.
Bij opzegging door de werknemer gegeven v��r of tijdens de schorsing, loopt de opzeggingstermijn tijdens die schorsing.
Bij opzegging door de werkgever gegeven v��r of tijdens de schorsing, houdt de opzeggingstermijn op te lopen tijdens de schorsing.]1
----------
(1)<Ingevoegd bij W 2013-12-26/08, art. 8, 080; Inwerkingtreding : 01-01-2014>
```

### employment-contracts-act-1978 p-b491d1a09e7b1a08d4fc1536 (context by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
Art. 37/8. [1 In geval van arbeidsongeschiktheid die het gevolg is van een ziekte die of een ongeval dat zich voordoet na de kennisgeving door de werkgever van een ontslag door middel van een opzeggingstermijn, geeft de verbreking van de arbeidsovereenkomst door de werkgever tijdens deze periode van arbeidsongeschiktheid aanleiding tot de betaling van een vergoeding die overeenstemt met de nog te lopen opzeggingstermijn. Voor de berekening van deze vergoeding, wordt de periode gedekt door het gewaarborgd loon dat op basis van deze wet werd betaald in het begin van deze arbeidsongeschiktheid, afgetrokken van de nog te lopen opzeggingstermijn.]1
----------
(1)<Ingevoegd bij W 2013-12-26/08, art. 9, 080; Inwerkingtreding : 01-01-2014>
```

### employment-contracts-act-1978 p-8dc2df2af5f63adea9f49d6b (cited by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
Art. 37/9. [1 Als de overeenkomst is gesloten voor een bepaalde tijd van minder dan drie maanden of voor een duidelijk omschreven werk waarvan de uitvoering normaal een tewerkstelling van minder dan drie maanden vergt, mag de werkgever, bij arbeidsongeschiktheid wegens ziekte of ongeval die meer dan zeven dagen duurt, de overeenkomst zonder vergoeding be�indigen, indien de periode van opzegging bedoeld in artikel 40, � 2, eerste lid is verstreken.]1
----------
(1)<Ingevoegd bij W 2013-12-26/08, art. 10, 080; Inwerkingtreding : 01-01-2014>
```

### employment-contracts-act-1978 p-856f01a076de808c8f0e307c (context by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
Art. 37/10. [1 Indien de arbeidsongeschiktheid ten gevolge van ziekte of ongeval van de werknemer aangeworven voor een bepaalde tijd van ten minste drie maanden of voor een duidelijk omschreven werk waarvan de uitvoering normaal een tewerkstelling van ten minste drie maanden vergt, zes maanden overtreft en indien de bij de overeenkomst vastgestelde tijd niet is verstreken of indien het werk dat het voorwerp van de overeenkomst uitmaakt niet werd verwezenlijkt, dan kan de werkgever te allen tijde aan de overeenkomst een einde maken mits vergoeding. Deze is gelijk aan het loon dat nog moest worden uitbetaald tijdens de overeengekomen tijd of tijdens de termijn die nog nodig is voor de verwezenlijking van het werk waarvoor de werknemer werd aangeworven met een maximum van drie maanden loon en onder aftrek van hetgeen betaald werd sedert het begin van de arbeidsongeschiktheid.]1
----------
(1)<Ingevoegd bij W 2013-12-26/08, art. 11, 080; Inwerkingtreding : 01-01-2014>
```

### employment-contracts-act-1978 p-48db36317e5d7756c02bcdec (cited by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
Art. 37/4. [1 De opzeggingstermijnen worden berekend met inachtneming van de verworven anci�nniteit op het ogenblik dat de opzeggingstermijn ingaat.
Onder anci�nniteit wordt verstaan de periode gedurende dewelke de werknemer ononderbroken in dienst is gebleven van dezelfde onderneming.
Wanneer de opzegging wordt gegeven door de werkgever, komt bovendien de vroegere periode van tewerkstelling, die een werknemer als uitzendkracht heeft verricht bij de werkgever in de hoedanigheid van gebruiker, in aanmerking voor de berekening van de anci�nniteit met een maximum van ��n jaar, voor zover de aanwerving volgt op de periode van uitzendarbeid en de functie uitgeoefend bij de werkgever identiek is aan deze die als uitzendkracht werd uitgeoefend. Elke periode van inactiviteit van zeven dagen of minder geldt als een periode van tewerkstelling als uitzendkracht.]1
----------
(1)<Ingevoegd bij W 2013-12-26/08, art. 5, 080; Inwerkingtreding : 01-01-2014>
```

### employment-contracts-act-1978 p-f219dc6de6b8fd8e22efb4ef (context by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
Art. 129. In geval van arbeidsongeschiktheid ten gevolge van ziekte of ongeval kan de werkgever een einde maken aan de overeenkomst indien de ongeschiktheid langer duurt dan zeven dagen, mits betaling van een vergoeding gelijk aan het loon overeenkomend hetzij met de duur van de opzeggingstermijn, hetzij met het nog te lopen gedeelte van die termijn.
```

### employment-contracts-act-1978 p-17175eab05756527b42e3ac6 (cited by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
Art. 130.Ieder van de partijen heeft het recht de overeenkomst te be�indigen door opzegging aan de andere partij.
Wanneer de duur van de verbintenis ��n maand niet overschrijdt, bedraagt de opzeggingstermijn welke door de werkgever moet in acht genomen worden drie dagen en diegene die moet in acht genomen worden door de student ��n dag. Deze termijnen zijn respectievelijk zeven en drie dagen wanneer de duur van de verbintenis ��n maand overschrijdt.
De bepalingen van de artikelen [1 37, 37/1 en 37/4, eerste en tweede lid]1, gelden voor de bij het tweede lid bedoelde opzeggingstermijnen.
[2 ...]2
----------
(1)<W 2013-12-26/08, art. 23, 080; Inwerkingtreding : 01-01-2014>
(2)<W 2013-12-26/08, art. 60, 080; Inwerkingtreding : 01-01-2014>
```

### employment-contracts-act-1978 p-f7caadc6745767241fb03ec2 (context by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
Art. 130bis.<W 1983-06-29/31, art. 10, � 2, 004> De Koning bepaalt de voorwaarden en de modaliteiten waaronder minderjarigen van (vijftien jaar en meer [1 ...]1), overeenkomsten voor de tewerkstelling van studenten kunnen sluiten. <W 1995-03-21/32, art. 4, 034; Inwerkingtreding : 01-05-1995>
----------
(1)<W 2025-12-18/06, art. 123, 117; Inwerkingtreding : 09-01-2026>
```

### employment-contracts-act-1978 p-de9dc74577365114457ab1a0 (cited by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
Art. 126. <W 1995-03-21/32, art. 3, 034; Inwerkingtreding : 01-05-1995> (Wanneer er geen geschrift is overeenkomstig de bepalingen van de artikelen 123 en 124, of geen mededeling van de gegevens zoals door de Koning bepaald krachtens artikel 38 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels, aan de instelling, die belast is met de inning van de sociale zekerheidsbijdragen, overeenkomstig de door de Koning bepaalde nadere regelen, dan kunnen de overeenkomsten voor een tewerkstelling welke bij deze wet is bedoeld, door de studenten te allen tijde worden be�indigd zonder naleving van een opzeggingstermijn en zonder vergoeding.) <W 2002-02-21/39, art. 4, 052; Inwerkingtreding : onbepaald >
Wanneer er geen geschrift is overeenkomstig de bepalingen van artikel 123, of wanneer in het opgestelde geschrift de vermeldingen ontbreken inzake de datum van het begin en van het einde van de uitvoering van de overeenkomst, het werkrooster of inzake de verwijzing naar het toepasselijke werkrooster in het arbeidsreglement, dan gelden voor de werkgever inzake deze overeenkomst dezelfde voorwaarden als voor de arbeidsovereenkomst voor onbepaalde tijd.
Het vorige lid is niet van toepassing wanneer de werkgever kan bewijzen dat het ontbreken van de vermelding van het werkrooster of van de verwijzing naar het toepasselijk werkrooster in het arbeidsreglement de student geen enkele schade berokkent.
```

### employment-contracts-act-1978 p-c275dc6a28bdc368696469ea (cited by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
Art. 127.[1 De eerste drie arbeidsdagen worden als proeftijd beschouwd. Tot bij het verstrijken van die tijdsduur mag ieder van de partijen de overeenkomst be�indigen, zonder opzegging noch vergoeding.]1
[2 Wanneer een student via opeenvolgende arbeidsovereenkomsten voor tewerkstelling van studenten in dezelfde functie wordt tewerkgesteld, zijn opeenvolgende proefperiodes verboden.]2
----------
(1)<W 2013-12-26/08, art. 22, 080; Inwerkingtreding : 01-01-2014>
(2)<W 2022-10-07/09, art. 25, 105; Inwerkingtreding : 10-11-2022>
```

### employment-contracts-act-1978 p-c86ff20ac22c38d41a6b4147 (context by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
Art. 128. De werkgever moet aan de inwonende student die arbeidsongeschikt is, een behoorlijke huisvesting en passende verzorging verstrekken, zolang zulks nodig is.
De kosten van dokter, chirurg, apotheker en ziekenhuisverpleging komen niet ten laste van de werkgever, onverminderd de bepalingen van de wetgeving op de arbeidsongevallen.
Indien de student hierom vraagt, is de werkgever gehouden bij ziekte of ongeval van de student de door deze aangewezen persoon daarvan in kennis te stellen; indien de student een niet-ontvoogde minderjarige is, moet de werkgever de persoon verwittigen die de student gewoonlijk onder zijn hoede heeft.
```

### employment-contracts-act-1978 p-07d92cd5d30ad2ceba99e8f4 (context by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
Art. 125. (Een afschrift van de in artikel 123 bedoelde overeenkomst wordt binnen zeven dagen, volgend op het begin van de uitvoering van de overeenkomst, door de werkgever meegedeeld aan de door de Koning aangewezen ambtenaar, samen met het afschrift van het bewijsschrift van ontvangst door de student van het arbeidsreglement bedoeld in artikel 15 van de wet van 8 april 1965 tot instelling van de arbeidsreglementen.) <W 1995-03-21/32, art. 2, 034; Inwerkingtreding : 01-05-1995>
Na advies van het bevoegde paritair comit� kan de Koning bijzondere modaliteiten vaststellen voor de mededeling van het afschrift van de overeenkomst.
(De werkgever die de gegevens zoals door de Koning bepaald krachtens artikel 38 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels, heeft medegedeeld aan de instelling, die belast is met de inning van de sociale zekerheidsbijdragen, overeenkomstig de door de Koning bepaalde nadere regelen, is vrijgesteld van de verplichting tot het meedelen aan de overeenkomstig het eerste lid door de Koning aangewezen ambtenaar van de afschriften bedoeld in hetzelfde lid.) <W 2002-02-21/39, art. 2, 051; Inwerkingtreding : 01-10-2001>
```

### employment-contracts-act-1978 p-20783b362f9a378287671cab (context by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
Art. 39ter.[1 � 1. Wanneer een werknemer bij ontslag gegeven door de werkgever recht heeft op een opzeggingstermijn die, berekend overeenkomstig de bepalingen van deze wet, theoretisch minstens 30 weken bedraagt op het ogenblik van het door de werkgever gegeven ontslag, heeft hij recht op een eenmalig forfaitair budget van 1.800 euro met het oog op het volgen en bekostigen van inzetbaarheidsbevorderende maatregelen.
Onder inzetbaarheidsbevorderende maatregelen verstaat men elke maatregel, inzonderheid de opleiding en de begeleiding waaraan de werknemer deelneemt, die wordt verstrekt door een professionele dienstverlener en die bedoeld is om de werknemer in staat te stellen zelf binnen een zo kort mogelijke termijn een betrekking bij een nieuwe werkgever te vinden of een beroepsbezigheid als zelfstandige te ontplooien. Tot die maatregelen behoren met name doch niet uitsluitend: bijkomend outplacement bovenop het outplacement waarop de werknemer reeds recht heeft op grond van de bepalingen van de wet van 5 september 2001 tot verbetering van de werkgelegenheidsgraad van de werknemers, een door de bevoegde overheden erkende opleiding of omscholing, loopbaancoaching of -begeleiding.
De Koning kan bij een besluit, vastgesteld na overleg in de Ministerraad, het bedrag van het in het eerste lid bedoelde budget verhogen of verlagen.
� 2. Het in dit artikel bedoelde budget wordt gefinancierd door middel van de werkgeversbijdragen die verschuldigd zijn op het theoretische gedeelte van de opzeggingstermijn dat meer bedraagt dan twee derden van de opzeggingstermijn, met een minimum evenwel van 26 weken, of op de met dat gedeelte overeenstemmende opzeggingsvergoeding. De Rijksdienst voor Sociale Zekerheid houdt deze werkgeversbijdragen in en stort deze door naar de Rijksdienst voor Arbeidsvoorziening overeenkomstig artikel 38, � 3vicies bis van de wet van 29 juni 1981 houdende de algemene beginselen van de sociale zekerheid voor werknemers.
In geval een opzeggingstermijn wordt toegepast, worden de werkgeversbijdragen die overeenstemmen met het theoretische gedeelte van de opzeggingstermijn dat meer bedraagt dan twee derden van de opzeggingstermijn, met een minimum evenwel van 26 weken, vanaf het begin van de lopende opzeggingstermijn ingehouden [2 ...]2.
� 3. De werknemer die het budget wil opnemen waarop hij overeenkomstig dit artikel recht heeft, dient daartoe een aanvraag in bij de Rijksdienst voor Arbeidsvoorziening overeenkomstig de door de Koning vastgestelde modaliteiten.
Wanneer de werknemer is ontslagen met toepassing van een opzeggingstermijn heeft hij vanaf het begin van de opzeggingstermijn het recht om, met behoud van loon, van het werk afwezig te zijn om de inzetbaarheidsverhogende maatregelen te volgen waarop hij overeenkomstig dit artikel recht heeft.
In afwijking van het tweede lid, heeft de werknemer die in toepassing van artikel 37/13 een transitietraject volgt, tijdens de duurtijd van dit transitietraject niet het recht om met behoud van loon van het werk afwezig te zijn om inzetbaarheidsbevorderende maatregelen te volgen.
Wanneer de werknemer is ontslagen met toepassing van een opzeggingsvergoeding, dient hij zich beschikbaar te houden om de inzetbaarheidsbevorderende maatregelen te volgen die hem worden voorgesteld. Deze verplichting voor de werknemer vervalt van zodra de werknemer een nieuwe arbeidsrelatie aangaat of een zelfstandige beroepsbezigheid ontplooit.
� 4. De bepalingen van dit artikel zijn niet van toepassing op de werknemers die worden ontslagen in het kader van een herstructurering, bedoeld bij artikel 31 van de wet van 23 december 2005 betreffende het generatiepact.
� 5. De bepalingen van dit artikel maken het voorwerp uit van een evaluatie door de Nationale Arbeidsraad en door het Beheerscomit� van de Rijksdienst voor Arbeidsvoorziening [2 voor 1 juni 2026]2.]1
----------
(1)<W 2024-05-15/19, art. 139, 116; Inwerkingtreding : 01-04-2025>
(2)<W 2026-05-18/10, art. 10, 119; Inwerkingtreding : 11-06-2026>
```

### employment-contracts-act-1978 p-d4d34dbfd942098e8af3e421 (cited by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
Art. 40.[1 � 1. Is de overeenkomst voor een bepaalde tijd of voor een duidelijk omschreven werk aangegaan, dan is de partij die de overeenkomst be�indigt zonder dringende reden v��r het verstrijken van de termijn gehouden de andere partij een vergoeding te betalen, die gelijk is aan het bedrag van het loon dat verschuldigd is tot het bereiken van die termijn, zonder echter het dubbel te mogen overtreffen van het loon dat overeenstemt met de duur van de opzeggingstermijn die in acht had moeten worden genomen indien de overeenkomst zonder tijdsbepaling was gesloten.
� 2. In afwijking van paragraaf 1, kan elke partij de overeenkomst die voor een bepaalde tijd of voor een duidelijk omschreven werk is aangegaan v��r het verstrijken van de termijn zonder dringende reden be�indigen tijdens de eerste helft van de overeengekomen duurtijd en zonder dat de periode waarin opzegging mogelijk is zes maanden kan overschrijden, mits naleving van de opzeggingstermijnen bepaald in artikel 37/2.
De bepalingen van artikel 37, � 1, gelden voor de in het eerste lid bedoelde opzeggingstermijnen.
De opzeggingstermijnen bedoeld in het eerste lid nemen een aanvang overeenkomstig artikel 37/1.
De partij die de overeenkomst bedoeld in het eerste lid, v��r het verstrijken van de termijn, tijdens de eerste helft van de overeengekomen duurtijd van de overeenkomst en zonder dat de periode van zes maanden is overschreden, be�indigt zonder dringende reden en zonder inachtneming van de opzeggingstermijn vastgesteld in het eerste lid, is gehouden de andere partij een vergoeding te betalen die gelijk is aan het loon dat overeenstemt met hetzij de duur van de opzeggingstermijn bepaald in het eerste lid, hetzij het resterende gedeelte van die termijn.
� 3. Wanneer de partijen verscheidene opeenvolgende arbeidsovereenkomsten voor een bepaalde tijd of voor een duidelijk omschreven werk hebben gesloten waarvan de opeenvolging gerechtvaardigd is overeenkomstig artikel 10 of 10bis, kan de mogelijkheid van opzegging bepaald bij paragraaf 2 slechts worden toegepast op de eerste overeenkomst die de partijen hebben gesloten.
� 4. De opzeggingsvergoeding die verschuldigd is met toepassing van dit artikel, wordt berekend overeenkomstig artikel 39.
� 5. Onverminderd het bepaalde in paragrafen 1 en 2, betaalt de werkgever die het bepaalde in artikel 40 van de arbeidswet van 16 maart 1971 niet in acht neemt, de in het derde lid van voormeld artikel 40 voorziene vergoeding.]1
----------
(1)<W 2013-12-26/08, art. 15, 080; Inwerkingtreding : 01-01-2014>
```

### employment-contracts-act-1978 p-2f9d561492d4dde211c469bc (context by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
Art. 41.[1 � 1. Tijdens de opzeggingstermijn mag de werknemer, binnen de grenzen bepaald in de paragrafen 2 tot 4, met behoud van loon van het werk wegblijven om een nieuwe dienstbetrekking te zoeken.
� 2. Tijdens de laatste zesentwintig weken van de opzeggingstermijn mag de werknemer van dit recht om van het werk afwezig te zijn een- of tweemaal per week gebruik maken mits de duur van deze afwezigheid in totaal niet meer dan een arbeidsdag per week bedraagt. Tijdens de voorafgaande periode mag hij slechts ��n halve dag per week afwezig zijn.
� 3. In afwijking van paragraaf 2, mag de werknemer die geniet van een outplacementbegeleiding bedoeld in hoofdstuk V van de wet van 5 september 2001 tot verbetering van de werkgelegenheidsgraad van de werknemers, tijdens de volledige duur van de opzeggingstermijn een- of tweemaal per week van het werk afwezig zijn mits de duur van deze afwezigheid in totaal niet meer dan een arbeidsdag per week bedraagt.
� 4. De bepalingen van de paragrafen 2 en 3 zijn van toepassing op de deeltijds tewerkgestelde werknemer, evenwel in verhouding tot de duur van zijn arbeidsprestaties.]1
----------
(1)<W 2013-12-26/08, art. 16, 080; Inwerkingtreding : 01-01-2014>
```

### employment-contracts-act-1978 p-f77167a08001748b66b18ced (context by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
Art. 11bis.<W 1981-06-23/04, art. 1, 003> De arbeidsovereenkomst gesloten voor deeltijdse arbeid moet voor iedere werknemer afzonderlijk schriftelijk worden vastgesteld, uiterlijk op het tijdstip waarop de werknemer de uitvoering van zijn overeenkomst aanvangt.
Dit geschrift moet de overeengekomen deeltijdse arbeidsregeling en werkrooster vermelden.
Het werkrooster van deeltijdse arbeid kan variabel zijn. [2 In dat geval wordt het vastgesteld volgens de regels bepaald in het arbeidsreglement. Dit moet blijken uit de in het eerste lid bedoelde overeenkomst, die daarnaast, in afwijking van het tweede lid, slechts de overeengekomen deeltijdse arbeidsregeling moet vermelden.]2 (De wekelijkse arbeidsduur, berekend overeenkomstig de bepalingen vastgesteld door artikel 26bis, � 1, [1 zevende lid]1, van de arbeidswet van 16 maart 1971, moet echter gemiddeld worden gerespecteerd over een periode van maximum ��n trimester. Een collectieve arbeidsovereenkomst, gesloten overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comit�s (of, bij ontstentenis, het arbeidsreglement) kan de periode verlengen tot maximum ��n jaar. Ze kan verlengd worden door de Koning voor de werknemers en de werkgevers die niet onderworpen zijn aan de wet van 5 december 1968.) <W 1989-12-22/31, art. 182, 019; Inwerkingtreding : 30-03-1990> <W 1996-07-26/32, art. 40, 038; Inwerkingtreding : onbepaald > <W 1998-12-04/31, art. 10, 041; Inwerkingtreding : 27-12-1998>
[2 Zo er geen overeenkomstig de voorgaande leden gesteld geschrift is, kan de werknemer de deeltijdse arbeidsregeling en werkrooster kiezen die hem het meest gunstig zijn onder dewelke die worden toegepast in de onderneming.]2
(De wekelijkse arbeidsduur van de deeltijds tewerkgestelde werknemer die in de bij het eerste lid bedoelde overeenkomst is overeengekomen, mag niet lager liggen dan een [3 tiende]3 van de wekelijkse arbeidsduur van de voltijds tewerkgestelde werknemers die in de onderneming tot dezelfde categorie behoren. Bij ontstentenis van voltijds tewerkgestelde werknemers die in de onderneming tot dezelfde categorie behoren moet men zich houden aan de arbeidsduur die in dezelfde bedrijfssector van toepassing is.
De Koning kan, bij in Ministerraad overlegd besluit, en onder de voorwaarden die Hij vaststelt, toestaan dat afgeweken wordt van de grens van een [3 tiende]3 in de bedrijfstakken, de bedrijfscategorie�n of de ondernemingstakken of voor de categorie�n van werknemers of werken waarop deze grens niet kan toegepast worden.
(Een zelfde afwijking kan eveneens worden vastgesteld in een collectieve arbeidsovereenkomst, gesloten overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comit�s.
Indien deze collectieve arbeidsovereenkomst wordt afgesloten buiten het bevoegd paritair orgaan, dient zij te worden goedgekeurd door dit paritair orgaan.) <W 2005-07-20/41, art. 96, 060; Inwerkingtreding : 08-08-2005>
Wanneer de overeenkomst prestaties vastlegt die lager liggen dan de grenzen die door of krachtens deze wet zijn vastgesteld, is het loon nochtans verschuldigd op basis van deze minimumgrenzen.) <W 1989-12-22/31, art. 182, 019; Inwerkingtreding : 30-03-1990>
----------
(1)<W 2013-08-17/26, art. 5, 079; Inwerkingtreding : 01-10-2013 (zie KB 2013-09-11/02, art. 8 >
(2)<W 2017-03-05/03, art. 57, 085; Inwerkingtreding : 01-10-2017>
(3)<W 2026-05-18/10, art. 5, 119; Inwerkingtreding : 01-06-2026>
```

### employment-contracts-act-1978 p-b909ef42984111f801179c22 (cited by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
Art. 11ter.(� 1.) <W 1985-01-22/30,art. 58, 009> Hij die een werknemer vervangt wiens arbeidsovereenkomst is geschorst om een andere reden dan gebrek aan werk wegens economische oorzaken, slecht weer, staking of lock-out, kan in dienst worden genomen onder voorwaarden die afwijken van deze wet, wat de duur van de overeenkomst en de opzeggingstermijn betreft.
De reden, de identiteit van de vervangen werknemer(s) en de voorwaarden van die indienstneming moeten schriftelijk voor elke werknemer afzonderlijk worden vastgesteld uiterlijk op het tijdstip waarop deze werknemer in dienst treedt.
De duur van de overeenkomstig de bepalingen van dit artikel gesloten vervangingsovereenkomst mag niet langer zijn dan twee jaar.
Wanneer de partijen verschillende opeenvolgende vervangingsovereenkomsten hebben gesloten, zonder dat er een onderbreking is, toe te schrijven aan de werknemer, mag de totale duur van die opeenvolgende overeenkomsten niet langer zijn dan twee jaar.
Is er geen geschrift of werd de door het derde en het vierde lid bepaalde termijn van twee jaar overschreden, dan gelden voor die overeenkomst dezelfde voorwaarden als voor de overeenkomst voor onbepaalde tijd.
(� 2. De bepalingen van � 1 kunnen eveneens toegepast worden wanneer een werknemer wordt in dienst genomen ter vervanging van een persoon wiens rechtspositie eenzijdig door de overheid is geregeld en die zijn ambt niet of slechts deeltijds uitoefent.) <W 1991-07-20/31, art. 114, 025; Inwerkingtreding : 1991-08-11>
[1 � 3. De bepalingen van paragraaf 1 kunnen eveneens worden toegepast wanneer een werknemer wordt in dienst genomen om een arbeidsongeschikte werknemer, die met toepassing van artikel 31/1 van deze wet tijdelijk met akkoord van de werkgever een aangepast of ander werk uitvoert, te vervangen voor de arbeidsuren uit zijn normale arbeidsregeling waarop die arbeidsongeschikte werknemer geen arbeidsprestaties levert.]1
----------
(1)<W 2018-01-15/02, art. 25, 086; Inwerkingtreding : 15-02-2018>
```

### employment-contracts-act-1978 p-39e2e9df92a433190e7978c6 (context by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
Art. 11quater. [1 Onverminderd de artikelen 10, 10bis en 11ter, en onverminderd artikel 104 van de Herstelwet van 22 januari 1985 houdende sociale bepalingen, mag de totale duur van de opeenvolging van ��n of meerdere arbeidsovereenkomsten voor een bepaalde tijd of voor een duidelijk omschreven werk en ��n of meerdere vervangingsovereenkomsten zonder dat er een onderbreking is, toe te schrijven aan de werknemer, niet langer zijn dan twee jaar. Wordt deze duur overschreden, dan gelden voor die overeenkomst dezelfde voorwaarden als voor de overeenkomst voor onbepaalde tijd.
Voor de toepassing van het eerste lid wordt eenmalig buiten beschouwing gelaten, de vervangingsovereenkomst die volgt op verschillende opeenvolgende arbeidsovereenkomsten voor een bepaalde tijd of voor een duidelijk omschreven werk die gerechtvaardigd zijn wegens de aard van het werk of wegens andere wettige redenen zoals bedoeld in artikel 10, zonder dat evenwel de totale duur van deze opeenvolging van overeenkomsten langer mag zijn dan drie jaar.]1
----------
(1)<Ingevoegd bij W 2023-03-20/08, art. 2, 111; Inwerkingtreding : 08-05-2023>
```

### employment-contracts-act-1978 p-b7f0f1e0981122290032a7cc (context by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f; excerpt; retrieve the complete passage with source.passages)

```text
Art. 34.[1 � 1. De arbeidsongeschiktheid ten gevolge van ziekte of ongeval, waardoor het voor de werknemer definitief onmogelijk wordt om het overeengekomen werk te verrichten, kan slechts een einde maken aan de arbeidsovereenkomst wegens overmacht nadat de procedure bepaald in paragraaf 2 gevolgd werd.
De procedure bepaald in paragraaf 2 kan slechts worden opgestart wanneer de werknemer gedurende een termijn van ten minste [2 zes]2 maanden ononderbroken arbeidsongeschikt is, en voor zover voor de werknemer geen re-integratietraject bedoeld in de codex over het welzijn op het werk lopende is. Deze termijn van [2 zes]2 maanden wordt onderbroken wanneer de werknemer effectief het werk hervat, tenzij de werknemer binnen de eerste veertien dagen van deze werkhervatting opnieuw arbeidsongeschikt wordt, in welk geval deze termijn wordt geacht niet onderbroken te zijn.
� 2. De werknemer of de werkgever geeft aan de andere partij, evenals aan de preventieadviseur-arbeidsarts van de onderneming, door middel van een aangetekende zending, kennis van de intentie om na te gaan of het voor de werknemer definitief onmogelijk is om het overeengekomen werk te verrichten overeenkomstig de bijzondere procedure in boek I, titel 4, hoofdstuk VI, afdeling 3, van de codex over het welzijn op het werk. De kennisgeving die uitgaat van de werkgever maakt melding van het recht van de werknemer om, overeenkomstig deze bijzondere procedure opgenomen in de codex over het welzijn op het werk, aan de preventieadviseur-arbeidsarts te vragen dat de mogelijkheden voor aangepast of ander werk onderzocht worden, indien wordt vastgesteld dat het voor hem onmogelijk is het overeengekomen werk te verrichten. De kennisgeving die uitgaat van de werkgever maakt tevens melding van het recht van de werknemer om zich tijdens deze procedure te laten bijstaan door de vakbondsafvaardiging van de onderneming, overeenkomstig de bepalingen van de collectieve arbeidsovereenkomst nr. 5 van 24 mei 1971 betreffende het statuut van de syndicale afvaardigingen van het personeel der ondernemingen.
Na ontvangst van de kennisgeving bedoeld in het eerste lid, doorloopt de preventieadviseur-arbeidsarts de bijzondere procedure zoals bepaald in boek I, titel 4, hoofdstuk VI, afdeling 3, van de codex over het welzijn op het werk.
De arbeidsovereenkomst kan slechts be�indigd worden wegens medische overmacht wanneer uit de vaststelling van de preventieadviseur-arbeidsarts waartegen geen beroep meer mogelijk is, of uit het resultaat van de beroepsprocedure opgenomen in de codex over het welzijn op het werk, blijkt dat het voor de werknemer definitief onmogelijk is om het overeengekomen werk te verrichten, en:
1� de werknemer niet gevraagd heeft de mogelijkheden voor aangepast of ander werk te onderzoeken overeenkomstig de bijzondere procedure in boek I, titel 4, hoofdstuk VI, afdeling 3, van de codex over het welzijn op het werk, hetzij,
2� de werknemer gevraagd heeft de mogelijkheden voor aangepast of ander werk te onderzoeken en de werkgever, overeenkomstig de bijzondere procedure in boek I, titel 4, hoofdstuk VI, afdeling 3, van de codex over het welzijn op het werk, het gemotiveerd verslag waarin hij toelicht waarom het opmaken van een plan voor aangepast of ander werk technisch of objectief onmogelijk is of om gegronde redenen redelijkerwijze niet kan worden ge�ist, heeft bezorgd aan de werknemer en aan de preventieadviseur-arbeidsarts, hetzij,
3� de werknemer gevraagd heeft de mogelijkheden voor aangepast of ander werk te onderzoeken en de werkgever, overeenkomstig de bijzondere procedure in boek I, titel 4, hoofdstuk VI, afdeling 3, van de codex over het welzijn op het werk, het plan voor aangepast of ander werk dat door de werknemer geweigerd is, heeft bezorgd aan de werknemer en aan de preventieadviseur-arbeidsarts.
Indien uit de vaststelling van de preventieadviseur-arbeidsarts, of uit het resultaat van de beroepsprocedure opgenomen in de codex over het welzijn op het werk, niet blijkt dat het voor de werknemer definitief onmogelijk is om het overeengekomen werk te verrichten, eindigt deze procedure zonder gevolg. De meest gerede partij kan de procedure bedoeld in deze paragraaf slechts opnieuw opstarten wanneer de werknemer opnieuw gedurende een termijn van ten minste [2 zes]2 maanden ononderbroken arbeidsongeschikt is, zoals bepaald in het eerste lid, te rekenen vanaf de dag na de ontvangst van de vaststelling van de preventieadviseur-arbeidsarts, hetzij, indien de werknemer beroep heeft ingediend tegen deze vaststelling, vanaf de dag na de ontvangst het resultaat van de beroepsprocedure.
� 3. De preventieadviseur-arbeidsarts kan de persoonsgegevens, met inbegrip van gegevens betreffende de gezondheid van de werknemer, die noodzakelijk zijn voor de vaststellingen en aanbevelingen bedoeld in het kader van de bijzondere procedure opgenomen in boek I, titel 4, hoofdstuk VI, afdeling 3, van de codex over het welzijn op het werk opvragen en verwerken. Hij kan deze gegevens mits toestemming van de werknemer uitwisselen met andere binnen het kader van deze procedure betrokken artsen en derden, zoals bepaald in artikel I.4-73.- � 3 van de codex over het welzijn op het werk, en met de arts-sociaal inspecteur, met respect voor het medisch beroepsgeheim en de vertrouwelijkheid van de gegevens. De preventieadviseur-arbeidsarts is de verwerkingsverantwoordelijke in de zin van de Verordening (EU) 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG. De maximale bewaartermijn van deze persoonsgegevens is vijf jaar na het einde van de arbeidsovereenkomst.
� 4. Dit artikel doet geen afbreuk aan het recht om de arbeidsovereenkomst te be�indigen mits een opzeggingstermijn wordt nageleefd of een vergoeding wordt betaald overeenkomstig de bepalingen van deze wet.
[... 144 more characters]
```

### employment-contracts-act-1978 p-13374d765bda058856fcebb7 (cited by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
Art. 35. Elke partij kan de overeenkomst zonder opzegging of v��r het verstrijken van de termijn be�indigen om een dringende reden die aan het oordeel van de rechter wordt overgelaten en onverminderd alle eventuele schadeloosstellingen.
Onder dringende reden wordt verstaan de ernstige tekortkoming die elke professionele samenwerking tussen de werkgever en de werknemer onmiddellijk en definitief onmogelijk maakt.
Ontslag om een dringende reden mag niet meer zonder opzegging of v��r het verstrijken van de termijn worden gegeven, wanneer het feit ter rechtvaardiging ervan sedert ten minste drie werkdagen bekend is aan de partij die zich hierop beroept.
(Alleen de dringende reden waarvan kennis is gegeven binnen drie werkdagen na het ontslag kan worden aangevoerd ter rechtvaardiging van het ontslag zonder opzegging of v��r het verstrijken van de termijn.
Op straffe van nietigheid, geschiedt de kennisgeving van de dringende reden hetzij bij een ter post aangetekende brief, hetzij bij gerechtsdeurwaardersexploot.
Deze kennisgeving kan ook geschieden door afgifte van een geschrift aan de andere partij.
De handtekening van deze partij op het duplicaat van dit geschrift geldt enkel als bericht van ontvangst van de kennisgeving.
De partij die een dringende reden inroept, dient hiervan het bewijs te leveren; bovendien moet zij bewijzen dat zij de termijnen voorzien in het derde en vierde lid ge�erbiedigd heeft.) <W 1985-07-18/33, art. 7, 011>
```

### employment-contracts-act-1978 p-d0935fc0b74e442f23361c29 (context by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
Art. 36. Nietig zijn de bedingen waarbij wordt bepaald dat het huwelijk, het moederschap en het bereiken van de wettelijke of conventionele pensioengerechtigde leeftijd een einde maken aan de overeenkomst.
```

### unified-status-act-2013-12-26 p-e6b33f8f336cd7bb5baa80f7 (context by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
Art. 4. In dezelfde wet wordt een artikel 37/3 ingevoegd, luidende :
"Art. 37/3. Van de opzeggingstermijnen bepaald in artikel 37/2, kan niet worden afgeweken bij een collectieve arbeidsovereenkomst gesloten in een paritair comité of paritair subcomité.".
```

### wellbeing-at-work-code-2017 p-c802d3517209b09f3bb7fae9 (context by lk-24408323-d8ea-4863-bf50-2b201af34679)

```text
Art. X.3-7.De werkgever licht de jongeren op het werk in over mogelijke risico's en over alle maatregelen ter bescherming van [1 hun welzijn]1.
Vooraleer de jongeren op het werk te werk te stellen, neemt de werkgever, na advies van de preventieadviseur belast met de leiding van de interne dienst of de afdeling ervan en na advies van het Comit� de nodige maatregelen inzake onthaal en begeleiding van deze jongeren, zulks met het oog op de bevordering van hun aanpassing en integratie in de werkomgeving en om er voor te zorgen dat zij in staat zijn hun arbeid naar behoren uit te oefenen.
----------
(1)<KB 2024-05-12/20, art. 130, 029; Inwerkingtreding : 20-06-2024>
HOOFDSTUK III. - Verbodsbepalingen
```

### wellbeing-at-work-code-2017 p-99eee061294d1ca3cbfbc025 (cited by lk-24408323-d8ea-4863-bf50-2b201af34679)

```text
Art. X.3-8.Het is verboden jongeren op het werk arbeid te laten verrichten die als gevaarlijk wordt beschouwd, zoals die :
1� welke de jongeren, objectief gezien, lichamelijk of psychisch niet aankunnen;
2� waardoor de jongeren blootgesteld worden aan giftige of kankerverwekkende stoffen, stoffen die erfelijke genetische veranderingen veroorzaken, stoffen die tijdens de zwangerschap schadelijke gevolgen hebben voor de foetus of die voor de mens anderszins schadelijke chronische werking hebben;
3� welke blootstelling aan ioniserende straling meebrengen;
4� welke risicofactoren voor ongevallen inhouden waarvan vermoed kan worden dat jongeren, doordat ze nog niet veel inzicht hebben in veiligheid of onervaren of onvoldoende opgeleid zijn, deze meestal niet beseffen of kunnen voorkomen;
5� welke de jongeren blootstellen aan extreme koude of hitte, of aan lawaai of trillingen.
Het verbod bedoeld in het eerste lid is in elk geval van toepassing op :
1� arbeid die blootstelling meebrengt aan de chemische, fysische en biologische agentia [1 bedoeld in punt A van de bijlage X.3-1]1;
2� [1 ...]1
3� de proc�d�s en werkzaamheden bedoeld in punt B van de bijlage X.3-1;
4� de aanwezigheid van jongeren op het werk op de plaatsen opgesomd in punt C van de bijlage X.3-1.
----------
(1)<KB 2019-05-22/18, art. 1, 009; Inwerkingtreding : 30-06-2019>
```

### wellbeing-at-work-code-2017 p-fa4e8f1464556d357cdbae32 (context by lk-24408323-d8ea-4863-bf50-2b201af34679)

```text
Art. X.3-9.
<Opgeheven bij KB 2019-05-22/18, art. 2, 009; Inwerkingtreding : 30-06-2019>
HOOFDSTUK IV. - Afwijkingen
```

### wellbeing-at-work-code-2017 p-756750023d19028d94712db4 (cited by lk-24408323-d8ea-4863-bf50-2b201af34679)

```text
Art. X.3-10. � 1. Het verbod bedoeld in artikel X.3-8 is niet van toepassing op de personen bedoeld in artikel X.3-2, 1�, a), indien de volgende voorwaarden worden vervuld :
1� deze personen zijn tenminste 16 jaar oud;
2� de werkgever zorgt ervoor dat deze personen een specifieke en adequate opleiding hebben ontvangen in functie van de sector waarin de activiteit wordt uitgevoerd of ziet er op toe dat zij de nodige beroepsopleiding hebben ontvangen;
3� de werkgever treft de preventiemaatregelen bedoeld in artikel X.3-4, vergewist zich ervan dat deze preventiemaatregelen effectief zijn en door een lid van de hi�rarchische lijn, aangewezen door deze werkgever, of door de werkgever zelf, worden gecontroleerd;
4� de werkgever ziet er op toe dat de activiteiten en de aanwezigheid op de plaatsen bedoeld in artikel X.3-8, tweede lid enkel kunnen plaats vinden in het bijzijn van een ervaren werknemer.
� 2. Het verbod bedoeld in artikel X.3-8 is niet van toepassing op de personen bedoeld in artikel X.3-2, 1�, b), c) en d), indien de volgende voorwaarden worden vervuld :
1� de activiteiten of de aanwezigheid op de plaatsen bedoeld in artikel X.3-8, tweede lid zijn onontbeerlijk voor hun beroepsopleiding;
2� de werkgever treft de maatregelen bedoeld in � 1, 3� en 4�.
HOOFDSTUK IV/1. [1 - Bijzondere bepalingen van toepassing op de personen bedoeld in artikel X.3-2, 1�, e)]1
----------
(1)<Ingevoegd bij KB 2019-05-22/18, art. 3, 009; Inwerkingtreding : 30-06-2019>
```

### wellbeing-at-work-code-2017 p-62176f84d4d93e814357c1a1 (cited by lk-24408323-d8ea-4863-bf50-2b201af34679)

```text
Art. X.3-11.[1 Het verbod bedoeld in artikel X.3-8 is niet van toepassing op de personen bedoeld in artikel X.3-2, 1�, e), indien de volgende voorwaarden worden vervuld :
1� deze personen zijn tenminste 18 jaar oud;
2� deze personen volgen een studierichting die overeenstemt met de werkzaamheden waarvoor de verbodsbepaling geldt;
3� de werkgever treft de preventiemaatregelen bedoeld in artikel X.3-10, � 1, 3� en 4�;
4� de werkgever vraagt, vooraleer deze personen te werk te stellen, het advies van het comit� en van de bevoegde preventieadviseur.]1
----------
(1)<KB 2019-05-22/18, art. 4, 009; Inwerkingtreding : 30-06-2019>
```

### wellbeing-at-work-code-2017 p-016aa41f3613553dd0a09e31 (cited by lk-24408323-d8ea-4863-bf50-2b201af34679)

```text
Art. X.3-11/1. [1 � 1. De bediening van gemotoriseerde toestellen die dienen voor het verplaatsen, heffen, stapelen, stockeren of destockeren van lasten of voor het laden en lossen van vrachtwagens, in de ondernemingen of opslagplaatsen, alsook op de plaatsen die periodiek of tijdelijk worden gebruikt voor de organisatie van evenementen, is verboden voor de personen bedoeld in artikel X.3-2, 1�, e).
� 2. In afwijking van de bepaling van paragraaf 1, mogen de personen bedoeld in artikel X.3-2, 1�, e) die tenminste 18 jaar oud zijn, een platformtruck of een transpallet bedienen, onder de volgende voorwaarden :
1� de snelheid van het rijden in onbelaste toestand met deze toestellen en op vlak terrein is beperkt tot 6 km per uur voor toestellen met meelopende bestuurder en tot 16 km per uur voor de toestellen met meerijdende bestuurder;
2� de bedieningsorganen van de toestellen zijn van een type dat een permanente actie van de bestuurder vereist en keren, wanneer ze aan zichzelf overgelaten worden, automatisch in de neutrale stand terug en stellen de rem in werking;
3� de werkgever neemt de nodige maatregelen om er zich van te verzekeren dat de personen die belast worden met de bediening van deze toestellen voldoende zin voor verantwoordelijkheid hebben en een adequate opleiding hebben gekregen voor het veilig besturen ervan;
4� de werkgever treft de preventiemaatregelen bedoeld in artikel X.3-10, � 1, 3� en 4�;
5� de werkgever vraagt, vooraleer deze personen te werk te stellen, het advies van het comit� en van de bevoegde preventieadviseur.
� 3. In afwijking van de bepaling van paragraaf 1, mogen de personen bedoeld in artikel X.3-2, 1�, e) die tenminste 16 jaar oud zijn, een transpallet bedienen, onder de volgende voorwaarden :
1� het gaat om een toestel met meelopende bestuurder, waarvan de snelheid beperkt is tot 6 km per uur;
2� de bedieningsorganen van het toestel zijn van een type dat een permanente actie van de bestuurder vereist en keren, wanneer ze aan zichzelf overgelaten worden, automatisch in de neutrale stand terug en stellen de rem in werking;
3� de werkgever neemt de nodige maatregelen om er zich van te verzekeren dat de personen die belast worden met de bediening van dit toestel voldoende zin voor verantwoordelijkheid hebben en een adequate opleiding hebben gekregen voor het veilig besturen ervan;
4� de werkgever treft de preventiemaatregelen bedoeld in artikel X.3-10, � 1, 3� en 4�;
5� de werkgever vraagt, vooraleer deze personen te werk te stellen, het advies van het comit� en van de bevoegde preventieadviseur.
� 4. Voor de toepassing van dit artikel wordt verstaan onder :
1� platformtruck: een transportwerktuig waarbij de last op een vast platform of op een andere niet-hefbare inrichting wordt vervoerd;
2� transpallet : een pallettruck, d.w.z. een toestel dat de last op een hoogte heft die juist voldoende is om deze last vrij te kunnen vervoeren en die uitgerust is met een gesteunde vork voor het vervoer van palletten.]1
----------
(1)<Ingevoegd bij KB 2019-05-22/18, art. 5, 009; Inwerkingtreding : 30-06-2019>
HOOFDSTUK V. - Gezondheidstoezicht
```

### wellbeing-at-work-code-2017 p-f83c51610148bbdf1f32407a (context by lk-24408323-d8ea-4863-bf50-2b201af34679)

```text
Art. X.3-1. Deze titel is van toepassing op de in artikel I.1-2 bedoelde personen, voor zover het de jongeren op het werk betreft.
```

### wellbeing-at-work-code-2017 p-71df9f8316b0b7b1d33e37b7 (cited by lk-24408323-d8ea-4863-bf50-2b201af34679)

```text
Art. X.3-2. Voor de toepassing van deze titel wordt verstaan onder :
1� jongere op het werk :
a) elke persoon van 15 tot 18 jaar, die niet meer onderworpen is aan de voltijdse leerplicht en die tewerkgesteld wordt krachtens een arbeidsovereenkomst of die, anders dan krachtens een arbeidsovereenkomst, arbeid verricht onder het gezag van een ander persoon;
b) elke persoon die niet meer onderworpen is aan de voltijdse leerplicht en die tewerkgesteld wordt krachtens een leerovereenkomst;
c) elke persoon die niet meer onderworpen is aan de voltijdse leerplicht en die arbeid verricht krachtens een overeenkomst gesloten in het kader van een opleidingstraject;
d) een leerling of student die een studierichting volgt waarvan het opleidingsprogramma voorziet in een vorm van arbeid die in de onderwijsinstelling wordt verricht;
e) een student-werknemer die tewerkgesteld wordt in het kader van een arbeidsovereenkomst voor tewerkstelling van studenten bedoeld in titel VII van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten;
2� opleidingstraject : elk traject dat bestaat uit een theoretische en/of algemene vorming in een opleidingsinstelling en die aangevuld wordt met een praktische opleiding bij een werkgever.
HOOFDSTUK II. - Risicoanalyse en preventiemaatregelen
```

### wellbeing-at-work-code-2017 p-876db8aa10d23150e6182680 (context by lk-24408323-d8ea-4863-bf50-2b201af34679)

```text
Art. X.3-3. � 1. Onverminderd de bepalingen van artikel I.2-6, moet de werkgever een analyse uitvoeren van de risico's waaraan jongeren bij hun arbeid blootgesteld zijn, met het oog op het beoordelen van alle risico's voor de veiligheid, de lichamelijke en geestelijke gezondheid of de ontwikkeling, ten gevolge van een gebrek aan ervaring, doordat zij zich van het gevaar niet bewust zijn of doordat hun ontwikkeling nog niet is voltooid.
De analyse vindt plaats voordat de jongeren met hun arbeid beginnen; zij moet ten minste eens per jaar worden hernieuwd of gewijzigd, alsook bij elke belangrijke wijziging van de werkpost.
� 2. Die analyse moet het mogelijk maken in elk geval de agentia te herkennen waaraan de jongeren op het werk kunnen worden blootgesteld, de proc�d�s en werkzaamheden waarbij ze kunnen worden betrokken en de plaatsen waar ze aanwezig kunnen zijn, bedoeld in de bijlage X.3-1.
Om elke activiteit te identificeren die een specifiek risico kan inhouden, moet de werkgever daartoe de volgende punten vaststellen, nader bepalen en evalueren :
a) uitrusting en inrichting van de arbeidsplaats en de werkpost;
b) aard, intensiteit en duur van de blootstelling aan chemische, fysische en biologische agentia;
c) ordening, keuze en gebruik van agentia en arbeidsmiddelen, met name van machines, apparatuur en toestellen, en de bediening daarvan;
d) organisatie van de arbeid, dat wil zeggen regeling van arbeidsmethoden en arbeidsproc�d�s, en de wisselwerking daartussen;
e) niveau van opleiding en voorlichting van de jongeren op het werk.
```

### wellbeing-at-work-code-2017 p-f708e3f8567fb96ca0372518 (context by lk-24408323-d8ea-4863-bf50-2b201af34679)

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
Dossiernummer : 2017042827
Naar boven
Naar boven
```

### wellbeing-at-work-code-2017 p-bb19f0c489db9f3087b57d4d (cited by lk-24408323-d8ea-4863-bf50-2b201af34679)

```text
Titel
2017A10461
28 APRIL 2017. - Codex over het welzijn op het werk (2017)(NOTA : Raadpleging van vroegere versies vanaf 02-06-2017 en tekstbijwerking tot 03-06-2026)
Bron: Werkgelegenheid, Arbeid en Sociaal Overleg
Publicatie: 2 juni 2017
Nummer: 2017A10461
bladzijde: 60905
Dossiernummer: 2017-04-28/27
Inwerkingtreding : 12 juni 2017
33 gearchiveerde versies
24 uitvoeringbesluiten
```

### wellbeing-at-work-code-2017 p-27b0bec4def42d8a7cd9b9e0 (context by lk-24408323-d8ea-4863-bf50-2b201af34679)

```text
Inhoudstafel
BOEK I. - ALGEMENE BEGINSELEN
TITEL 1. - INLEIDENDE BEPALINGEN
HOOFDSTUK I. - Oorsprong van de bepalingen
```

### wellbeing-at-work-code-2017 p-3f497cb7b25809e29fedae82 (context by lk-24408323-d8ea-4863-bf50-2b201af34679)

```text
Art. X.3-12. � 1. De werkgever zorgt voor passend gezondheidstoezicht op de jongeren op het werk, overeenkomstig de bepalingen van boek I, titel 4 en staat in voor de kosten ervan.
� 2. Bovendien onderwerpt de werkgever voor het begin van de tewerkstelling de volgende jongeren steeds aan een voorafgaande gezondheidsbeoordeling bedoeld in artikel I.4-27 :
1� de jongeren op het werk die op het ogenblik van het begin van hun tewerkstelling de leeftijd van 18 jaar nog niet bereikt hebben;
2� de jongeren op het werk die nachtarbeid verrichten;
3� de jongeren op het werk die in toepassing van hoofdstuk IV, blootgesteld worden aan de agentia en proc�d�s of tewerkgesteld worden aan de werkzaamheden of op de plaatsen waar er een specifiek risico bestaat voor hun gezondheid en waarvan de niet-limitatieve lijst is opgenomen in bijlage X.3-1.
De in het eerste lid bedoelde jongeren worden onderworpen aan een periodieke gezondheidsboordeling overeenkomstig de bepalingen van boek I, titel 4, hoofdstuk IV, afdeling 2.
� 3. De bepalingen van dit artikel treden, wat de toepassing ervan op de leerlingen en studenten bedoeld in artikel X.3-2, 1�, d) betreft, in werking op de datum bepaald door de Koning.
TITEL 4. - STAGIAIRS
HOOFDSTUK I. - Toepassingsgebied en definities
```

### wellbeing-at-work-code-2017 p-697c2f04c62733f0f55cd0c8 (context by lk-24408323-d8ea-4863-bf50-2b201af34679)

```text
Art. X.4-1. Deze titel is van toepassing op de werkgevers, de stagiairs en de onderwijsinstellingen.
```

### wellbeing-at-work-code-2017 p-56cafdfa486867570ea6d84a (cited by lk-24408323-d8ea-4863-bf50-2b201af34679)

```text
Art. X.4-2. Voor de toepassing van deze titel wordt verstaan onder :
1� stagiair : elke leerling of student die in het kader van een leerprogramma georganiseerd door een onderwijsinstelling, daadwerkelijk arbeid verricht bij een werkgever, in gelijkaardige omstandigheden als de werknemers in dienst van die werkgever, en dit met het oog op het opdoen van beroepservaring;
2� werkgever : de werkgever die de stagiair tewerkstelt;
3� onderwijsinstelling : elke instelling die onderwijs verschaft, met uitzondering van de instellingen die de beroepsopleidingen organiseren bedoeld in artikel 2, � 1, tweede lid, 1�, b) van de wet;
4� passend gezondheidstoezicht : het gezondheidstoezicht zoals bedoeld in artikel X.3-12, � 1;
5� specifiek gezondheidstoezicht : het gezondheidstoezicht zoals bedoeld in artikel X.3-12, � 2;
6� type van gezondheidstoezicht : het passend gezondheidstoezicht of het specifiek gezondheidstoezicht.
HOOFDSTUK II. - Verplichtingen van de werkgever inzake risicoanalyse en preventiemaatregelen
```

### wellbeing-at-work-code-2017 p-a285b3ee1871242eaedecc3d (cited by lk-24408323-d8ea-4863-bf50-2b201af34679)

```text
Art. X.4-3. De werkgever voert overeenkomstig artikel X.3-3 een analyse uit van de risico's waaraan de stagiairs kunnen worden blootgesteld en stelt de preventiemaatregelen vast die moeten in acht genomen worden.
Bij het vaststellen van deze preventiemaatregelen past hij de bepalingen van de artikelen X.3-4, X.3-8, X.3-9 en X.3-10, � 2 toe.
```

### wellbeing-at-work-code-2017 p-edfe05816aedea4d060a41fa (context by lk-24408323-d8ea-4863-bf50-2b201af34679)

```text
Art. X.4-4. De werkgever stelt de onderwijsinstelling in kennis van de resultaten van de risicoanalyse bedoeld in artikel X.4-3.
Die resultaten vermelden inzonderheid, al naargelang het geval :
1� ofwel dat elk type van gezondheidstoezicht overbodig is, in toepassing van artikel I.4-3, � 2;
2� ofwel dat het passend gezondheidstoezicht van toepassing is;
3� ofwel dat het specifiek gezondheidstoezicht van toepassing is;
4� in voorkomend geval, de aard van de verplichte inentingen;
5� de noodzaak onmiddellijk preventiemaatregelen te treffen die verband houden met de moederschapsbescherming.
```

### fod-waso-codex-book-x-title-3-young-workers p-c48cb8441e0ff519d828f771 (context by lk-24408323-d8ea-4863-bf50-2b201af34679)

```text
§ 2. Bovendien onderwerpt de werkgever voor het begin van de tewerkstelling de volgende
jongeren steeds aan een voorafgaande gezondheidsbeoordeling bedoeld in artikel I.4-27:
1° de jongeren op het werk die op het ogenblik van het begin van hun tewerkstelling de leef-
tijd van 18 jaar nog niet bereikt hebben;
2° de jongeren op het werk die nachtarbeid verrichten;
3° de jongeren op het werk die in toepassing van hoofdstuk IV, blootgesteld worden aan de
agentia en procédés of tewerkgesteld worden aan de werkzaamheden of op de plaatsen
waar er een specifiek risico bestaat voor hun gezondheid en waarvan de niet-limitatieve
lijst is opgenomen in bijlage X.3-1.
De in het eerste lid bedoelde jongeren worden onderworpen aan een periodieke gezondheids-
boordeling overeenkomstig de bepalingen van boek I, titel 4, hoofdstuk IV, afdeling 2.
```

### fod-waso-codex-book-x-title-3-young-workers p-eb43e31686870724a6db1dc1 (cited by lk-24408323-d8ea-4863-bf50-2b201af34679)

```text
§ 3. De bepalingen van dit artikel treden, wat de toepassing ervan op de leerlingen en studen-
ten bedoeld in artikel X.3-2, 1°, d) betreft, in werking op de datum bepaald door de Koning.
BIJLAGE X.3-1
Niet limitatieve lijst van agentia, procédés en werkzaamheden en plaatsen
bedoeld in artikel X.3-3, § 2 en in artikel X.3-8
A. Agentia
1. Fysische agentia
a) Ioniserende straling;
b) Werk in een omgeving met overdruk, zoals bijvoorbeeld in hogedrukruimten of bij
diepzeeduiken.
2. Biologische agentia
Biologische agentia van de groepen 3 en 4 in de zin van artikel VII.1-3.
3. Chemische agentia
a) Stoffen en mengsels die voldoen aan de criteria voor indeling in één of meerdere van de
volgende gevarenklassen en gevarencategorieën met één of meerdere van de volgende
gevarenaanduidingen, zoals bedoeld in Verordening (EG) nr. 1272/2008:
- acute toxiciteit, categorie 1, 2 of 3 (H300, H310, H330, H301, H311, H331);
- huidcorrosie, categorie 1A, 1B of 1C (H314);
- ontvlambare gassen, categorie 1 of 2 (H220, H221);
- ontvlambare aërosolen, categorie 1 (H222);
```

### fod-waso-codex-book-x-title-3-young-workers p-a624577783e15c305b2f1183 (cited by lk-24408323-d8ea-4863-bf50-2b201af34679)

```text
- ontvlambare vloeistoffen, categorie 1 of 2 (H224, H225);
- ontplofbare stoffen, categorieën „Instabiele ontplofbare stof” of ontplofbare stoffen
van de subklassen 1.1, 1.2, 1.3, 1.4, 1.5 (H200, H201, H202, H203, H204, H205);
- zelfontledende stoffen en mengsels, type A, B, C of D (H240, H241, H242);
- organische peroxiden, type A of B (H240, H241);
- specifieke doelorgaantoxiciteit na eenmalige blootstelling, categorie 1 of 2 (H370,
H371);
- specifieke doelorgaantoxiciteit na herhaalde blootstelling, categorie 1 of 2 (H372,
H373);
- inhalatieallergeen, categorie 1, subcategorie 1A of 1B (H334);
- huidallergeen, categorie 1, subcategorie 1A of 1B (H317);
- kankerverwekkendheid, categorie 1A, 1B of 2 (H350, H350i, H351);
- mutageniteit in geslachtscellen, categorie 1A, 1B of 2 (H340, H341);
- voortplantingstoxiciteit, categorie 1A of 1B of 2 (H360, H360F, H360FD, H360Fd,
H360D, H360Df, H361);
- ernstig oogletsel (H318).
b) Stoffen en mengsels bedoeld in boek VI, titel 2.
c) Lood, zijn verbindingen en legeringen, voor zover deze agentia door het menselijk or-
ganisme kunnen worden opgenomen.
d) Asbest.
```

### fod-waso-codex-book-x-title-3-young-workers p-8ddb64c9959bfcfe38614d74 (cited by lk-24408323-d8ea-4863-bf50-2b201af34679)

```text
e) Agentia met hormoonontregelende eigenschappen.
B. Procédés en werkzaamheden
1. Vervaardiging, gebruik, distributie met het oog op het gebruik, opslag en vervoer van
springstoffen of van projectielen, ontstekingsmiddelen of diverse voorwerpen die spring-
stoffen bevatten.
2. Arbeid in persluchtcaissons en onder overdruk.
3. Werk waarbij gebruik gemaakt wordt van apparaten voor de vervaardiging, de opslag of
het vullen van reservoirs met ontvlambare vloeistoffen en met samengeperste gassen,
vloeibare of opgeloste gassen; werkzaamheden die een ernstige brand of zware ontplof-
fingen kunnen veroorzaken.
4. Grond- en stutwerk bij uitgravingen van meer dan 2 m diep waarvan de breedte op halve
diepte kleiner is dan de diepte; werk dat instortingen kan veroorzaken.
5. Besturen van graafwerktuigen en -machines.
6. Besturen van machines voor het heien van palen.
7. Besturen van hefwerktuigen en het geleiden van de bestuurders ervan met signalen.
8. Slopen van gebouwen.
9. Oprichten en afbreken van steigers.
10. Las- of snijwerk met de elektrische boog of met de brander in tanks.
11. Gebruik van schiethamers.
12. Onderhoud, reiniging en herstel van hoogspanningsinstallaties in transformatorhuisjes;
```

### fod-waso-codex-book-x-title-3-young-workers p-73812d556f501f3f4f0d3b2a (cited by lk-24408323-d8ea-4863-bf50-2b201af34679)

```text
arbeid met gevaren op het gebied van hoogspanningselektriciteit.
13. Laden en lossen van schepen.
14. Snoeien en vellen van hoogstammige bomen en behandelen van rondhout.
15. Bedienen, in metaalbedrijven, van fabricage- en transportinrichtingen die grote risico's
kunnen vormen voor de veiligheid van het personeel, zoals hoogovens, smeltovens, con-
vertoren en gietijzermengers, smeltpannen, warmwalsen; bedienen van coalcars, coke-cars
en uithaalmachines in cokesfabrieken.
16. Arbeid met gevaarlijke machines, behalve wanneer de machine vast is voorzien van af-
doende beschermingsinrichtingen die onafhankelijk werken van de bediener.
Als gevaarlijke machines worden inzonderheid beschouwd:
- de volgende houtbewerkingsmachines: cirkelzagen, lintzagen, vlakbanken, vandikteban-
ken, frezen, pennenbanken, kettingfrezen, gecombineerde machines;
- de volgende leerlooierijmachines: walsmachines, pers- en schaafmachines, machines
voor het gladschuren, karrewalsen, stolmachines en vacuümdroogmachines;
- de volgende metaalpersen: schroefpersen met wrijvingskoppeling, excenterpersen met
mechanische, pneumatische of hydraulische koppeling, hydraulische persen;
- de persen voor het vormen van plastische stoffen;
- de mechanisch bewogen metaalscharen en snijmachines;
- de valhamers;
- landbouwmachines.
```

### fod-waso-codex-book-x-title-3-young-workers p-45e9f78a9168c4659e976519 (cited by lk-24408323-d8ea-4863-bf50-2b201af34679)

```text
17. Procédés en werkzaamheden bedoeld in bijlage VI.2-2.
18. Werkzaamheden met wilde of giftige dieren.
19. opgeheven
20. Werk aan of met kuipen, bassins, reservoirs, korfflessen of buikflessen die chemische
agentia bevatten, bedoeld in punt A.3.
21. Arbeid met een door machines bepaald werktempo en met prestatiebeloning.
C. Plaatsen
1. Plaatsen waar werkzaamheden worden verricht die ernstige branden of ontploffingen kun-
nen veroorzaken, zoals:
- de vervaardiging van vloeibare zuurstof en waterstof;
- de vervaardiging van collodion, celluloïd, ontvlambare gassen en vloeistoffen;
- de destillatie en raffinage van koolwaterstoffen voortkomende uit petroleum en steen-
kool;
- het vullen van verplaatsbare recipiënten met samengeperste gassen, vloeibare of opgelos-
te gassen andere dan lucht, onder een druk van meer dan 1 kg/cm².
2. - de lokalen bestemd voor de autopsiediensten;
- de plaatsen in de vilbeluiken waar kadavers en krengen behandeld en bewerkt worden;
- de lokalen waar dieren worden geslacht;
- de lokalen of bouwplaatsen waar door werkzaamheden of werken asbestvezels kunnen
worden vrijgemaakt.
```

### pc124-agency-work-binding-2015-10-26 p-eddb7dfe007bab49258fe4d4 (cited by lk-4833cb9e-c86b-4e86-b635-ad0bf33e50f5, lk-9d60611f-e0dc-492d-9e4f-2109e5797208, lk-a4b22e9a-3809-4d73-8ef9-d658e546e175)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing op de werkgevers van de ondernemingen die ressorteren onder de bevoegdheid van het Paritair Comité voor het bouwbedrijf en op de arbeiders die zij tewerkstellen.
In deze collectieve arbeidsovereenkomst verstaat men onder :
- "arbeiders" : de arbeiders en arbeidsters;
- "fbz-fse Constructiv" : het "Fonds voor bestaanszekerheid van de werklieden uit het bouwbedrijf - fbz-fse Constructiv";
- "navb-cnac Constructiv" : het Nationaal Actiecomité voor Veiligheid en Hygiëne in het Bouwbedrijf - navb-cnac Constructiv.
Voor de toepassing van deze collectieve arbeidsovereenkomst worden met werknemers gelijkgesteld de personen die, anders dan krachtens een arbeidsovereenkomst, arbeid verrichten onder het gezag van een ander persoon. Worden met werkgevers gelijkgesteld, de personen die de hierboven genoemde met werknemers gelijkgestelde personen tewerkstellen.
HOOFDSTUK II. - Gevallen waarin uitzendarbeid toegelaten is in het bouwbedrijf
```

### pc124-agency-work-binding-2015-10-26 p-b8253394cb8ee94ef9ec5fbd (cited by lk-4833cb9e-c86b-4e86-b635-ad0bf33e50f5, lk-9d60611f-e0dc-492d-9e4f-2109e5797208, lk-a4b22e9a-3809-4d73-8ef9-d658e546e175)

```text
Art. 2. Deze collectieve arbeidsovereenkomst stelt de voorwaarden en de modaliteiten vast waarbij uitzendarbeid in het bouwbedrijf toegelaten is en bepaalt de voorwaarden waaraan de gebruikers moeten voldoen.
```

### pc124-agency-work-binding-2015-10-26 p-502fe3da9537254ce449a857 (cited by lk-4833cb9e-c86b-4e86-b635-ad0bf33e50f5, lk-9d60611f-e0dc-492d-9e4f-2109e5797208)

```text
Art. 3. Uitzendarbeid is in het bouwbedrijf enkel toegelaten in de volgende drie gevallen :
- bij vervanging van een werkonbekwame vaste arbeider die met een arbeidsovereenkomst verbonden is met een onderneming bedoeld in artikel 1 van deze collectieve arbeidsovereenkomst;
- bij tijdelijke vermeerdering van het werkvolume;
- bij invulling van een vacante betrekking bij de gebruiker met de bedoeling om na afloop van de periode van terbeschikkingstelling de uitzendkracht vast in dienst te laten nemen door de gebruiker voor diezelfde betrekking (instroom).
In ieder geval dient de gebruiker er op toe te zien dat de uitzendkracht een attest (veiligheidspas) kan voorleggen waaruit blijkt dat hij een veiligheidsopleiding heeft genoten van ten minste 16 uur.
Het programma voor deze veiligheidsopleidingen wordt opgesteld en het attest wordt afgeleverd door navb-cnac Constructiv.
Dit attest is niet vereist voor de uitzendkrachten die reeds in het bezit zijn van een attest afgeleverd door of door navb-cnac Constructiv conform verklaard, dat afgeleverd werd bij het einde van hun leertijd of die ten minste 5 jaar ervaring hebben in de bouwsector in de laatste 15 jaar of die het bewijs kunnen voorleggen dat zij reeds een veiligheidsopleiding "bouw" hebben genoten.
Daarenboven moet de uitzendkracht in het bezit zijn van een C 3.2 A werkloosheidsdocument dat afgeleverd werd door fbz-fse Constructiv op naam van het uitzendkantoor en door hen vervolledigd wordt met de naam en het adres van de uitzendkracht.
Commentaar
Onderhavige collectieve arbeidsovereenkomst geldt als verduidelijking van de beperkingen en voorwaarden vastgelegd in de collectieve arbeidsovereenkomst nr. 108 van de Nationale Arbeidsraad van 16 juli 2013 betreffende de tijdelijke arbeid en de uitzendarbeid. Overeenkomstig de bepalingen van deze collectieve arbeidsovereenkomst kunnen de ondernemingen bedoeld in artikel 1 van deze collectieve arbeidsovereenkomst enkel beroep doen op uitzendkrachten in de drie opgesomde gevallen.
De beperkingen op het gebruik van uitzendarbeid in de ondernemingen bedoeld in artikel 1 van deze collectieve arbeidsovereenkomst zijn ingegeven door veiligheidsoverwegingen als bescherming van de uitzendkracht. Zo is het noodzakelijk dat de uitzendkracht een attest kan voorleggen waaruit blijkt dat hij een veiligheidsopleiding bouw heeft gevolgd. Het programma van deze veiligheidsopleidingen wordt opgesteld door het sectoraal instituut voor de veiligheid en de preventie in de bouwsector "navb-cnac Constructiv".
De statistieken arbeidsongevallen tonen aan dat de ongevallen zich vooral situeren in sectoren waar voornamelijk handenarbeid wordt verricht. Arbeiders die actief zijn in de bouwsector en de uitzendsector lopen een groter risico op arbeidsongevallen dan arbeiders tewerkgesteld in andere minder arbeidsintensieve sectoren.
Bovendien tonen dezelfde statistieken aan dat uitzendkrachten twee keer meer kansen hebben op een arbeidsongeval dan een vaste arbeider. Zo lag in 2012 het aantal arbeidsongevallen bij de uitzendkrachten op 129 voor 1000 uitzendkrachten terwijl het aantal arbeidsongevallen amper op 64 voor 1000 arbeiders ligt bij de bedrijven van de privésector zonder uitzendkrachten.
Deze vaststellingen rechtvaardigen het nemen van bijzondere maatregelen ter bescherming van de veiligheid en de gezondheid van de uitzendkrachten.
```

### pc124-agency-work-binding-2015-10-26 p-b17925d98682f03f4cfb403c (context by lk-4833cb9e-c86b-4e86-b635-ad0bf33e50f5, lk-9d60611f-e0dc-492d-9e4f-2109e5797208)

```text
§ 1. De vervanging van een werkonbekwame vaste arbeider
```

### nar-cao-108-temporary-work-coordinated p-a90ef5b76a9d191c6b8ce31d (context by lk-4833cb9e-c86b-4e86-b635-ad0bf33e50f5)

```text
§ 3. Bij tijdelijke vervanging van een werknemer wiens arbeidsovereenkomst anders werd beëindigd dan door
ontslag met een opzeggingstermijn of door ontslag om dringende reden en wanneer deze vervanging
gebeurt door middel van uitzendarbeid, is de duur van de vervanging beperkt tot een periode van zes
maanden, die ingaat bij de beëindiging van de overeenkomst. Verlengingen met een totale duur van
maximaal zes maanden zijn echter mogelijk.
```

### nar-cao-108-temporary-work-coordinated p-19d98034bd3bfb7678527945 (cited by lk-4833cb9e-c86b-4e86-b635-ad0bf33e50f5)

```text
§ 4. De bepalingen van deze afdeling kunnen niet toegepast worden op de uitzendarbeid voor de ondernemin-
gen die ressorteren onder het paritair comité nr. 124 voor het bouwbedrijf.
Commentaar
De mogelijkheid om de duur van de uitzendarbeid van zes maanden te verlengen met zes maanden is ingegeven
door de bekommernis eenzelfde uitzendkracht aan het werk te kunnen houden na het verstrijken van zes maan-
den tewerkstelling. Op deze manier wordt immers vermeden dat na zes maanden tewerkstelling uitzendarbeid
voortgezet wordt met een andere uitzendkracht.
```

### nar-cao-108-temporary-work-coordinated p-4ba7748618e8ec327cf0b572 (context by lk-4833cb9e-c86b-4e86-b635-ad0bf33e50f5)

```text
Artikel 8
```

### nar-cao-108-temporary-work-coordinated p-e0a8e7dc3ebd6aace781b787 (context by lk-4833cb9e-c86b-4e86-b635-ad0bf33e50f5)

```text
§ 3. Indien het beroep op uitzendarbeid de bij de vorige paragraaf bedoelde globale termijn van achttien
maanden overschrijdt of de termijnen overschrijdt die krachtens de bij dezelfde paragraaf bedoelde pro-
cedure verkort zijn, moet de procedure bedoeld bij artikel 5, § 2 van deze overeenkomst worden nage-
leefd.
Voor de toepassing van die procedure is de in artikel 5 bedoelde werkgever de gebruiker.
Commentaar
Voor de toepassing van dit artikel dient in herinnering te worden gebracht :
- eensdeels dat, overeenkomstig artikel 21 van de wet van 24 juli 1987 betreffende de tijdelijke arbeid, de
uitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van gebruikers, de uitzendbureaus
alleen dan uitzendkrachten ter beschikking van gebruikers mogen stellen en deze alleen dan uitzendkrachten
mogen tewerkstellen wanneer het gaat om de uitvoering van een in artikel 1 van die wet bedoelde of
toegelaten tijdelijke arbeid;
- anderdeels dat, wanneer een beroep wordt gedaan op uitzendarbeid om te beantwoorden aan een tijdelijke
vermeerdering van werk voor een periode die zes maanden, mogelijk te verlengen met twaalf maanden,
overschrijdt, de procedure van artikel 5, § 2 van deze overeenkomst van toepassing is.
De mogelijkheid om de duur van de uitzendarbeid van zes maanden te verlengen met twaalf maanden is
ingegeven door de bekommernis eenzelfde uitzendkracht aan het werk te kunnen houden na het verstrijken van
zes maanden tewerkstelling. Op deze manier wordt immers vermeden dat na zes maanden tewerkstelling
uitzendarbeid voortgezet wordt met een andere uitzendkracht.
```

### nar-cao-108-temporary-work-coordinated p-250f2dee20ae3823a1c11069 (cited by lk-4833cb9e-c86b-4e86-b635-ad0bf33e50f5)

```text
Artikel 11
Wanneer de uitzendarbeid betrekking heeft op ondernemingen die ressorteren onder het paritair comité nr. 124
voor het bouwbedrijf, moeten de navolgende bijzondere voorwaarden en modaliteiten in acht worden genomen
wat de duur en de procedure van die tijdelijke arbeid betreft.
```

### nar-cao-108-temporary-work-coordinated p-3f42e6502d22a659f9a8bdda (context by lk-4833cb9e-c86b-4e86-b635-ad0bf33e50f5)

```text
§ 1. Tussen het uitzendbureau en de uitzendkracht kan er geen dagcontract voor uitzendarbeid worden
gesloten.
```

### pc124-agency-work-binding-2015-10-26 p-df21f1cf70ab7f9226add393 (context by lk-4833cb9e-c86b-4e86-b635-ad0bf33e50f5, lk-9d60611f-e0dc-492d-9e4f-2109e5797208, lk-a4b22e9a-3809-4d73-8ef9-d658e546e175)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 26 oktober 2015.
FILIP
Van Koningswege :
De Minister van Werk,
K. PEETERS
_______
Nota
(1) Verwijzing naar het Belgisch Staatsblad :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Bijlage
Paritair Comité voor het bouwbedrijf
Collectieve arbeidsovereenkomst van 4 december 2014
Vaststelling van de voorwaarden en modaliteiten van de uitzendarbeid in het bouwbedrijf (Overeenkomst geregistreerd op 3 maart 2015 onder het nummer 125614/CO/124)
HOOFDSTUK I. - Toepassingsgebied
```

### pc124-agency-work-binding-2015-10-26 p-099f8d255a46c42b477cfa7e (cited by lk-4833cb9e-c86b-4e86-b635-ad0bf33e50f5)

```text
Art. 4. Wanneer een vaste arbeider arbeidsongeschikt is, wegens ziekte of ongeval, zwangerschap, een arbeidsongeval of een beroepsziekte, kan hij vervangen worden, binnen de 12 maanden na aanvang van de werkonbekwaamheid, voor de duur van deze werkonbekwaamheid door een uitzendkracht.
De werkgever dient deze vervanging mee te delen aan de syndicale afvaardiging van de onderneming.
Wanneer de arbeidsongeschiktheid van de vaste arbeider een einde heeft genomen en de betrokkene het werk hervat op basis van de oorspronkelijke arbeidsovereenkomst, deelt de werkgever dit mede aan de syndicale afvaardiging. In dit geval neemt de overeenkomst met de uitzendkracht een einde.
```

### pc124-agency-work-binding-2015-10-26 p-15bd395b4ba12898092f47ff (context by lk-4833cb9e-c86b-4e86-b635-ad0bf33e50f5)

```text
§ 2. Uitzendarbeid bij een tijdelijke vermeerdering van het werkvolume
```

### pc124-agency-work-binding-2015-10-26 p-8fda164f08f57466303ad630 (cited by lk-4833cb9e-c86b-4e86-b635-ad0bf33e50f5)

```text
Art. 5. Bij tijdelijke vermeerdering van het werkvolume, kan de werkgever een beroep doen op uitzendarbeid indien hij daaromtrent de toestemming heeft van de meerderheid van de syndicale afvaardiging van de onderneming. Bij ontstentenis van een syndicale afvaardiging, dient het uitzendkantoor aan het sociaal fonds van de uitzendarbeid te melden dat er een beroep wordt gedaan op uitzendarbeid.
De toestemming van de syndicale afvaardiging heeft betrekking zowel op het aantal betrokken werknemers als op de periode gedurende welke de uitzendarbeid zal worden uitgeoefend, rekening houdend met de bepalingen van artikel 9.
```

### pc124-agency-work-binding-2015-10-26 p-c198da84ead0a28a907b5eee (context by lk-4833cb9e-c86b-4e86-b635-ad0bf33e50f5)

```text
§ 3. Uitzendarbeid bij invulling van een vacante betrekking bij de gebruiker met de bedoeling om na afloop van de periode van terbeschikkingstelling de uitzendkracht vast in dienst te laten nemen door de gebruiker voor diezelfde betrekking (instroom)
```

### pc124-agency-work-binding-2015-10-26 p-05327ad65df6b7beca0dec82 (cited by lk-4833cb9e-c86b-4e86-b635-ad0bf33e50f5, lk-a4b22e9a-3809-4d73-8ef9-d658e546e175)

```text
Art. 10. Voor de ondernemingen die meer dan 10 arbeiders tewerkstellen op het ogenblik van de aanvraag voor uitzendkrachten, is het aantal dagprestaties dat door uitzendkrachten, in het kader van de tijdelijke vermeerdering van het werkvolume, kan worden gepresteerd beperkt. Het maximale aantal toegelaten dagprestaties bedraagt 10 pct. van de totale werkbare mandagen van het voorafgaande kalenderjaar.
Het aantal werkbare mandagen is het resultaat van de formule :
(aantal arbeiders x het aantal maanden ingeschreven in de onderneming) gedeeld door 12 en vermenigvuldigd met 219. Elke begonnen maand wordt beschouwd als een volledige maand.
```

### pc124-agency-work-binding-2015-10-26 p-6d469053bd19b9c942a87a5d (cited by lk-4833cb9e-c86b-4e86-b635-ad0bf33e50f5)

```text
Art. 11. De arbeidsovereenkomst voor uitzendarbeid die wordt gesloten tussen een bouwbedrijf en het uitzendkantoor bouw kan geen prestaties omvatten voor slechts één dag.
In het kader van de tijdelijke vermeerdering van het werkvolume mag een uitzendkracht maximaal 6 maanden tewerkgesteld worden als uitzendkracht in dezelfde onderneming.
Commentaar
Artikelen 10 en 11 van deze collectieve arbeidsovereenkomst zijn genomen in uitvoering van artikel 11 van collectieve arbeidsovereenkomst nr. 108 van de Nationale Arbeidsraad van 16 juli 2013 betreffende de tijdelijke arbeid en de uitzendarbeid die voorziet in bijzondere voorwaarden en modaliteiten die in acht moeten genomen worden wat de duur en de procedure van uitzendarbeid in het kader van tijdelijke vermeerdering van het werkvolume in ondernemingen die onder het Paritair Comité voor het bouwbedrijf ressorteren.
Meer bepaalt voorziet artikel 11, § 1 van de collectieve arbeidsovereenkomst nr. 108 van de Nationale Arbeidsraad van 16 juli 2013 betreffende de tijdelijke arbeid en de uitzendarbeid in het verbod van afsluiten van dagcontracten tussen het uitzendkantoor en de uitzendkracht.
```

### pc124-agency-work-binding-2015-10-26 p-f22077f6985fe543f1326528 (context by lk-4833cb9e-c86b-4e86-b635-ad0bf33e50f5, lk-9d60611f-e0dc-492d-9e4f-2109e5797208)

```text
Artikel 11, § 2 van dezelfde collectieve arbeidsovereenkomst voorziet dat de duur van de tewerkstelling van de uitzendkracht in de bouwsector in hetzelfde bouwbedrijf geen 6 maanden mag overschrijden.
```

### pc124-agency-work-binding-2015-10-26 p-885245650cdeb31b65484f99 (cited by lk-4833cb9e-c86b-4e86-b635-ad0bf33e50f5, lk-a4b22e9a-3809-4d73-8ef9-d658e546e175)

```text
Art. 9. Uitzendarbeid is slechts mogelijk in de normale functies van de normale activiteit van de bouwonderneming en volgens de bepalingen van het arbeidsreglement met inbegrip van de daarin vermelde uurregelingen, eventueel impliciet gewijzigd door een overeenkomst inzake de arbeidstijdorganisatie, gesloten overeenkomstig de bepalingen van de collectieve arbeidsovereenkomst nr. 42 van de Nationale Arbeidsraad of via de toetreding tot het sectoraal stelsel van de flexibele arbeidsweek.
De normale activiteit van de onderneming wordt onder andere bepaald door statuten van de onderneming, de inschrijving in de Kruispuntbank van Ondernemingen (KBO).
In ieder geval, een functie die kadert in de gereglementeerde beroepen kan enkel ter beschikking gesteld worden van een gebruiker die de voorwaarden van toegang tot het beroep bezit vastgesteld door de raad van bestuur van fbz-fse Constructiv.
```

### pc124-agency-work-binding-2015-10-26 p-df0003c42b20e391a06576f5 (cited by lk-4833cb9e-c86b-4e86-b635-ad0bf33e50f5, lk-a4b22e9a-3809-4d73-8ef9-d658e546e175)

```text
Art. 6. Bij uitzendarbeid met het oog op het invullen van een vacante betrekking met de bedoeling om na afloop van de periode van terbeschikkingstelling de uitzendkracht vast in dienst te laten nemen door de ondernemingen bedoeld in artikel 1, kan de werkgever een beroep doen op uitzendarbeid indien hij de vakbondsafvaardiging heeft geïnformeerd en geraadpleegd vooraleer een beroep wordt gedaan op het motief instroom.
Die informatieverstrekking en raadpleging hebben betrekking op de motivering om een beroep te doen op dat motief, op de betrokken werkpost(en) en op de betrokken functie(s) die duidelijk moeten worden beschreven.
Onverminderd is de werkgever ertoe gehouden om aan de syndicale afvaardiging de informatie te bezorgen vermeld in artikelen 22 en 26 van collectieve arbeidsovereenkomst nr. 108 van de Nationale Arbeidsraad van 16 juli 2013 betreffende de tijdelijke arbeid en de uitzendarbeid die voorziet in bijzondere voorwaarden en modaliteiten die in acht moeten genomen worden wat de duur en de procedure van uitzendarbeid in het kader van tijdelijke vermeerdering van het werkvolume betreft.
HOOFDSTUK III. - Voorwaarden waaraan de onderneming moet voldoen
```

### pc124-agency-work-binding-2015-10-26 p-258fb3e61696574336d6bee5 (cited by lk-4833cb9e-c86b-4e86-b635-ad0bf33e50f5, lk-a4b22e9a-3809-4d73-8ef9-d658e546e175)

```text
Art. 7. Opdat een werkgever van een onderneming een beroep kan doen op uitzendkrachten, ter beschikking gesteld door een uitzendkantoor bouw, dient hij te ressorteren onder het Paritair Comité voor het bouwbedrijf.
Bovendien dient deze onderneming aan te tonen dat de voorwaarden betreffende de toegang tot het beroep in voorkomend geval vervuld zijn volgens de bepalingen van het koninklijk besluit van 29 januari 2007.
Deze onderneming mag ook niet het voorwerp uitmaken van een inhoudingsplicht zoals bepaald door het artikel 30bis, § 4, 1ste lid van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en het artikel 403, § 1 van het Wetboek van inkomstenbelasting 1992.
De bouwondernemingen kunnen enkel een beroep doen op een bouwuitzendkantoor dat op het ogenblik van het afsluiten van de overeenkomst in het bezit is van de vereiste gewestelijke erkenning als uitzendkantoor, zo deze erkenning voorgeschreven is. De overeenkomst tussen het bouwuitzendkantoor en de bouwonderneming vermeldt het erkenningsnummer van het uitzendkantoor.
Voor de toepassing van artikel 30bis van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en artikel 400 en volgende van het Wetboek van inkomstenbelasting 1992 heeft het bouwuitzendkantoor dat uitzendkrachten ter beschikking stelt van een bouwonderneming voor het uitvoeren van werken in onroerende staat, de hoedanigheid van onderaannemer van die bouwonderneming.
```

### pc124-agency-work-binding-2015-10-26 p-9f893a01906e298c9311c594 (cited by lk-4833cb9e-c86b-4e86-b635-ad0bf33e50f5, lk-a4b22e9a-3809-4d73-8ef9-d658e546e175)

```text
Art. 8. Bovendien kunnen de bouwondernemingen enkel een beroep doen op een bouwuitzendkantoor die over een aparte juridische structuur beschikt en die erkend is door de bevoegde overheden om uitzendactiviteiten in de bouwsector te verrichten.
Commentaar
Uit bepaalde studies over de instroom en uitstroom voor de bouwsector, uitgevoerd op vraag van de sociale partners uit de bouwsector, zijn er opmerkelijke vaststellingen gemaakt die rechtvaardigen dat de uitzendbedrijven actief in de bouwsector over een aparte juridische structuur dienen te beschikken. Dit is een noodzakelijke voorwaarde om de instroom en uitstroom opnieuw in evenwicht te krijgen en de situatie van de arbeidsmarkt binnen de bouwsector, en meer bepaald het aantal jongeren tewerkgesteld in de bouwsector via een uitzendkantoor, te verbeteren.
Uit deze studies is gebleken dat de bouwsector een opmerkelijk hoog niveau van uitstroom kent. Onder "uitstroom" verstaan we : het verloop van bouwvakarbeiders die na een bepaalde periode niet meer actief zijn in de bouwsector.
Tussen 2011 en 2012 hebben 14 pct. (ongeveer 23 000 arbeiders) van de bouwvakkers de bouwsector verlaten. De trend van de uitstroom voor de sector is sinds de laatste jaren in stijgende lijn. Indien we naar bepaalde subsectoren van de bouwsector kijken, stijgt het uitstroompercentage tot meer dan 22 pct..
Het is duidelijk dat vooral jongere bouwvakarbeiders de bouwsector verlaten. Het grootste aandeel ligt bij de bouwvakkers tot 30 jaar. Deze studie toont ook duidelijk aan dat er twee grote sectoren van bestemming zijn voor de sectorverlaters : bijna 40 pct. van hun komen terecht bij de werkloosheid en bijna 20 pct. van hun komen terecht bij de uitzendsector.
Indien we de vergelijking maken tussen de instroom en de uitstroom voor de sector merken we dat de bouwsector een dalend instroompercentage kent en een stijgend uitstroompercentage. De instroom is gedaald van ongeveer 14 pct. in 2004 tot minder dan 13 pct. in 2011. De uitstroom integendeel is gestegen van 11 pct. in 2004 tot bijna 14 pct. in 2011. Waar de sector in 2004 de uitstroom kon compenseren met een hoger percentage van instroom is sinds 2011 niet meer het geval.
Indien we de cijfers op een cumulatieve wijze bekijken stellen we vast dat van de bijna 160 000 bouwvakkers die in 2007 actief waren in de bouwsector er in 2012 nog maar 102 000 bouwvakkers actief zijn. Bijna 36 pct. of 58 000 bouwvakkers heeft sindsdien de bouwsector verlaten.
Deze vaststellingen tonen aan dat er een absolute nood is om de uitstroom voor de bouwsector tegen te gaan en alles in het werk te stellen om de instroom in de sector te verhogen om zo de situatie van de arbeidsmarkt in de sector te verbeteren.
Uit deze vaststelling van instroom- en uitstroompercentage en uit het feit dat de uitzendsector, na de werkloosheid, de grootste sector van bestemming is voor de sectorverlaters willen de sociale partners dat uitzendbedrijven actief in de bouwsector over een aparte juridische structuur beschikken. Op die manier streven de sociale partners naar een hogere instroom en een verbetering van de arbeidsmarkt binnen de bouwsector.
```

### pc124-agency-work-binding-2015-10-26 p-8948372cbdd1714f4734e43e (cited by lk-4833cb9e-c86b-4e86-b635-ad0bf33e50f5, lk-9d60611f-e0dc-492d-9e4f-2109e5797208)

```text
Art. 12. Overeenkomstig de bepalingen van de collectieve arbeidsovereenkomst nr. 53 van de Nationale Arbeidsraad van 23 februari 1993 kan in geval van tijdelijke werkloosheid in de onderneming geen beroep gedaan worden op uitzendkrachten voor het werk dat normaal verricht wordt door de werknemers die tijdelijk werkloos gesteld zijn.
Bij collectief ontslag in de onderneming kan deze geen beroep doen op uitzendkrachten binnen een termijn van 6 maanden volgend op dit collectief ontslag.
```

### pc124-agency-work-binding-2015-10-26 p-8f31fbdc11c6f97d4e641d8a (cited by lk-4833cb9e-c86b-4e86-b635-ad0bf33e50f5, lk-9d60611f-e0dc-492d-9e4f-2109e5797208)

```text
Art. 13. Een bouwonderneming kan een arbeider niet als uitzendkracht tewerkstellen indien hij in de loop van de 12 maanden voorafgaand aan de aanvraag, door deze onderneming werd ontslagen.
```

### pc124-agency-work-binding-2015-10-26 p-31d75e5b863cdd6875d7c201 (cited by lk-4833cb9e-c86b-4e86-b635-ad0bf33e50f5, lk-9d60611f-e0dc-492d-9e4f-2109e5797208, lk-a4b22e9a-3809-4d73-8ef9-d658e546e175)

```text
Art. 14. De bepalingen van het koninklijk besluit van 19 februari 1997 tot vaststelling van de maatregelen betreffende de veiligheid en de gezondheid op het werk van uitzendkrachten zijn onverkort van toepassing.
Meer bepaald, moet de gebruiker vóór de terbeschikkingstelling van een uitzendkracht, aan het uitzendkantoor bouw een nauwkeurige omschrijving geven van de verlangde beroepskwalificatie en de specifieke kenmerken van de in te nemen werkpost, evenals van het resultaat van de aan het uit te voeren werk verbonden risicoanalyse bedoeld in de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk, en haar uitvoeringsbesluiten.
Meer bepaald, dienen de uitzendkrachten over dezelfde werkkleding en de gepaste persoonlijke beschermingsmiddelen te beschikken als de andere werknemers die aan dezelfde gevaren blootgesteld zijn, zodanig dat de uitzendkracht hetzelfde niveau van bescherming geniet als de andere werknemers van de onderneming.
De verantwoordelijkheid voor het leveren en het behoud in gebruiksklare staat van de werkkleding en de gepaste persoonlijke beschermingsmiddelen ligt bij de gebruiker bij wie de uitzendkracht ter beschikking wordt gesteld.
De gebruiker die uitzendkrachten tewerkstelt zal bij een arbeidsongeval van de uitzendkracht de wettelijke verplichte meldingen verrichten en het arbeidsongeval opnemen in zijn statistieken.
HOOFDSTUK IV. - Sancties
```

### nar-cao-108-temporary-work-coordinated p-0bb63667885595a02d36714a (context by lk-4833cb9e-c86b-4e86-b635-ad0bf33e50f5)

```text
Artikel 18
De uitvoering van uitzonderlijke werkzaamheden is toegelaten, zonder voorafgaande instemming, in de diensten
van de Europese Commissie ter uitvoering van werkzaamheden in de administratieve en sociale diensten, alsme-
de in de restaurantsector, onder de volgende voorwaarden :
- de uitzendkracht kan zonder onderbreking niet langer dan zes maanden ter beschikking gesteld worden van
de Europese Commissie; een nieuwe tewerkstelling als uitzendkracht kan slechts gebeuren na een onderbre-
king van ten minste een maand;
- van deze beperking kan worden afgeweken wanneer de uitzendkracht deelneemt aan een vergelijkend exa-
men georganiseerd door de Europese Commissie;
- de beperking bedoeld in het eerste streepje is niet van toepassing wanneer uitzendkrachten in dienst genomen
zijn voor bijzondere arbeidsprestaties waartoe wordt besloten door de communautaire overheden, in het kader
van een arbeidsovereenkomst voor een duidelijk omschreven werk;
- in geval van toelating tot het in het tweede streepje bedoeld vergelijkend examen zal de tewerkstelling van de
uitzendkracht een einde nemen uiterlijk drie maanden nadat de uitslagen zijn meegedeeld.
cao 108/11. 24.07.2018
Afdeling IV - Staking of lock-out
```

### nar-cao-108-temporary-work-coordinated p-0f47bc3fc09a20bb78d27ca8 (cited by lk-4833cb9e-c86b-4e86-b635-ad0bf33e50f5)

```text
Artikel 19
Een uitzendbureau mag geen uitzendkrachten bij een gebruiker tewerkstellen of aan het werk houden in geval van
staking of lock-out.
Evenmin mogen uitzendkrachten tewerkgesteld of aan het werk gehouden worden bij weigering of bij gebrek aan
een akkoord, zoals bedoeld bij de artikelen 4, 5, 8, § 2 en 10, § 1 van deze overeenkomst, of bij niet-naleving van de
procedures bedoeld bij artikel 8, §§ 3 en 4 en artikel 10, §§ 2 en 3 van deze overeenkomst.
Afdeling V - Bijzondere bepaling
```

### nar-cao-108-temporary-work-coordinated p-9c4d9f2f7bbaeb911a91c4a6 (context by lk-4833cb9e-c86b-4e86-b635-ad0bf33e50f5)

```text
Artikel 20
Voor de toepassing van de cao-bepalingen met betrekking tot de vakbondsafvaardigingen komen de ter beschikking
van een gebruikende onderneming gestelde uitzendkrachten eveneens in aanmerking voor de berekening van de
personeelssterkte van die onderneming.
Het eerste lid geldt niet voor de uitzendkrachten die vaste werknemers vervangen, als bedoeld bij artikel 1, § 2, 1°
van de wet van 24 juli 1987 betreffende de tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen van
werknemers ten behoeve van gebruikers.
HOOFDSTUK IV - INFORMATIEVERSTREKKING EN CONTROLE
```

### pc124-agency-work-binding-2015-10-26 p-2eddfc6f108e84c0434cd3f5 (cited by lk-4833cb9e-c86b-4e86-b635-ad0bf33e50f5, lk-9d60611f-e0dc-492d-9e4f-2109e5797208, lk-a4b22e9a-3809-4d73-8ef9-d658e546e175)

```text
Art. 15. De arbeidsovereenkomst tussen het uitzendkantoor bouw en de uitzendkracht is beëindigd en deze laatste en de gebruiker zijn verbonden door een arbeidsovereenkomst van onbepaalde duur in de navolgende gevallen :
- in de gevallen bedoeld in artikel 41 van de collectieve arbeidsovereenkomst nr. 108 van 16 juli 2013, gesloten in Nationale Arbeidsraad, betreffende de tijdelijke arbeid en de uitzendarbeid;
- indien de gebruiker, in strijd met de bepalingen van artikelen 3, 5, 7, 8, 11 en 12 van onderhavige collectieve arbeidsovereenkomst een uitzendkracht tewerkstelt.
In deze gevallen kan een gebruiker geen beroep meer doen op uitzendarbeid gedurende een periode van 12 maanden.
HOOFDSTUK V. - Diverse bepalingen
```

### nar-cao-108-temporary-work-coordinated p-301c604c0e1bde1c7dae28e8 (context by lk-4833cb9e-c86b-4e86-b635-ad0bf33e50f5)

```text
Artikel 26
```

### nar-cao-108-temporary-work-coordinated p-eb644c969871ccb5b7e2fd5b (cited by lk-4833cb9e-c86b-4e86-b635-ad0bf33e50f5)

```text
§ 1. Per werkpost zijn niet meer dan drie pogingen voor maximaal zes maanden per uitzendkracht toegestaan
binnen een periode die in totaal niet langer mag zijn dan negen maanden.
```

### nar-cao-108-temporary-work-coordinated p-a4b85b766fbb5c57039ba74c (context by lk-4833cb9e-c86b-4e86-b635-ad0bf33e50f5)

```text
§ 2. Voor de berekening van de maximale duur van negen maanden zoals bedoeld in § 1 dient rekening te
worden gehouden met de periodes van activiteit van de uitzendkracht bij het uitzendbureau voor de invul-
ling van de werkpost bij de gebruiker.
```

### nar-cao-108-temporary-work-coordinated p-34a8871027cb8423c8de31ac (context by lk-4833cb9e-c86b-4e86-b635-ad0bf33e50f5)

```text
§ 5. De gebruiker deelt aan het uitzendbureau mee of het om een eerste, tweede of derde tewerkstellingspo-
ging in het kader van instroom gaat.
Het uitzendbureau vermeldt in de overeenkomst voor uitzendarbeid over de hoeveelste poging het gaat.
Het uitzendbureau is niet aansprakelijk voor de juistheid van deze informatie. In geval van schending van
deze bepaling kan het uitzendbureau niet gesanctioneerd worden.
Commentaar
1. Voor de berekening van de maximale duur van negen maanden, bepaald in § 1, dient rekening te worden
gehouden met de periodes van activiteit van de uitzendkracht bij het uitzendbureau voor de invulling van
een werkpost bij de gebruiker, in het kader van het motief instroom.
cao 108/14. 24.07.2018
Voor de berekening van het maximale aantal pogingen en van de maximale duur van negen maanden wordt
met die periodes van activiteit echter geen rekening gehouden wanneer de uitzendkracht het initiatief neemt
om een einde te maken aan de aan de gang zijnde poging of wanneer de uitzendkracht wordt ontslagen om
dringende reden.
2. De wijze waarop de in § 4 bedoelde informatieverstrekking wordt georganiseerd, kan op ondernemingsni-
veau worden bepaald.
3. De Commissie van goede diensten kan, overeenkomstig artikel 23, § 3 van deze overeenkomst, ook aanvul-
lende informatie vragen over de naleving inzake de toepassing van dit artikel.
Afdeling IV - Duur van de overeenkomst voor uitzendarbeid
```

### nar-cao-108-temporary-work-coordinated p-3ae28d2b76f9698c8c773bc2 (cited by lk-4833cb9e-c86b-4e86-b635-ad0bf33e50f5)

```text
Artikel 27
De overeenkomst voor uitzendarbeid onder het motief instroom moet schriftelijk worden vastgesteld. Ze moet
voor minstens een week en voor ten hoogste zes maanden worden gesloten.
Afdeling V - Tewerkstellingsgarantie
```

### nar-cao-108-temporary-work-coordinated p-1059d437b5c7e0becb7bbe53 (context by lk-4833cb9e-c86b-4e86-b635-ad0bf33e50f5)

```text
Artikel 28
```

### wellbeing-at-work-code-2017 p-1d95737bb46d6bb5a767da25 (context by lk-4833cb9e-c86b-4e86-b635-ad0bf33e50f5)

```text
Art. X.2-15. � 1. Elk uitzendbureau is aan het Sociaal Fonds voor de uitzendkrachten opgericht door het paritair comit� voor de uitzendarbeid, een forfaitaire bijdrage verschuldigd per voltijds equivalent tewerkgestelde uitzendkracht.
Deze forfaitaire bijdrage stemt, voor een uitzendkracht die als arbeider wordt tewerkgesteld, overeen met 47,54 EUR.
Deze bijdrage stemt, voor een uitzendkracht die als bediende wordt tewerkgesteld, overeen met 9,50 EUR.
De bijdragen bedoeld in de leden 2 en 3 worden ge�ndexeerd overeenkomstig de bepalingen van artikel II.3-20.
� 2. Voor de berekening van het aantal tewerkgestelde uitzendkrachten, wordt rekening gehouden met het aantal voltijds equivalent tewerkgestelde uitzendkrachten dat is tewerkgesteld in het jaar voorafgaand aan dat waarvoor de bijdrage moet worden vastgesteld.
Het aantal voltijds equivalent tewerkgestelde uitzendkrachten wordt vastgesteld door middel van een jaargemiddelde dat verkregen wordt door het aantal aan de Rijksdienst voor Sociale Zekerheid aangegeven dagen te delen door het aantal werkdagen, met afronding naar boven.
� 3. Het Sociaal Fonds voor de uitzendkrachten, bedoeld in � 1, bepaalt, overeenkomstig de bepalingen van de wet van 7 januari 1958 betreffende de Fondsen voor bestaanszekerheid :
1� de voorwaarden en nadere regels betreffende de betaling van de bijdragen verschuldigd door de uitzendbureaus;
2� de voorwaarden en nadere regels betreffende de terugbetaling aan het uitzendbureau van de kosten verbonden aan het gezondheidstoezicht dat daadwerkelijk werd uitgevoerd;
3� de verhoging van de bijdragen bedoeld in � 1;
4� de voorwaarden en nadere regels voor de bestemming van de bijdragen die overblijven na de terugbetaling bedoeld in 2� ;
5� de voorwaarden en nadere regels van het beheer van de centrale gegevensbank.
HOOFDSTUK VI. - Verbodsbepalingen
```

### wellbeing-at-work-code-2017 p-c5017784164864b3b219f11c (cited by lk-4833cb9e-c86b-4e86-b635-ad0bf33e50f5)

```text
Art. X.2-16. Het is verboden uitzendkrachten te werk te stellen :
1� aan afbraakwerken van asbest en verwijdering van asbest;
2� aan de werkzaamheden bedoeld in het koninklijk besluit van 14 januari 1992 houdende reglementering van begassingen.
```

### wellbeing-at-work-code-2017 p-00bca84a22204d18aa770113 (context by lk-4833cb9e-c86b-4e86-b635-ad0bf33e50f5)

```text
Art. X.2-17. Het is de gebruiker en het uitzendbureau verboden een uitzendkracht tewerk te stellen aan een werkpost of functie waarvoor geen werkpostfiche werd opgesteld en waarover de uitzendkracht niet ge�nformeerd werd, wanneer deze werkpostfiche moet worden opgesteld in toepassing van artikel X.2-3, � 2.
```

### royal-decree-2007-12-27-gazette p-1c4f02a717c577e3790389c5 (context by lk-65e66af8-a945-4c58-936c-c090480c630d, lk-f838fc1a-9be7-4798-aa47-1a8415c9ec61)

```text
§ 2. Est considéré, pour l’application des mêmes articles, comme § 2. Voor de toepassing van dezelfde artikelen wordt beschouwd
n’étant pas débiteur auprès d’un Fonds de sécurité d’existence, geen schuldenaar te zijn ten overstaan van een Fonds voor bestaans-
l’employeur : zekerheid, de werkgever :
- qui ressortit à la commission paritaire de la construction (CP 124); - die valt onder bevoegdheid van het Paritair Comité voor het
bouwbedrijf (PC 124);
- pour lequel toutes les données relatives aux rémunérations brutes - waarvan alle gegevens betreffende de brutobezoldigingen van de
des travailleurs jusque et y compris l’avant dernier trimestre échu sont arbeiders tot en met het voorlaatste vervallen kwartaal ter beschikking
à disposition de l’Office Patronal d’Organisation et de Contrôle des zijn van de Patronale Dienst voor Organisatie voor Kontrole van de
régimes de sécurité d’existence (OPOC) soit du fait même que ces Bestaanszekerheidsstelsels (PDOK), hetzij doordat die gegevens ter
données sont à disposition via la Banque-Carrefour de la Sécurité beschikking zijn via de Kruispuntbank voor Sociale Zekerheid nadat ze
sociale après qu’elles aient été transmises par l’employeur à l’O.N.S.S. door de werkgever via de Multifunctionele Aangifte (DmfA) aan de
via sa déclaration multifonctionnelle et validées par celui-ci, soit du fait RSZ zijn toegezonden en door deze laatste gevalideerd, hetzij doordat
que l’employeur, non soumis à la déclaration multifonctionnelle, ait de werkgever die niet aan de DmfA is onderworpen de vereiste
transmis à l’OPOC les déclarations exigées; aangiftes aan de PDOK heeft bezorgd;
- qui n’est pas redevable de plus de 70,00 EUR de cotisations dues - die niet meer dan 70,00 EUR verschuldigd is als verschuldigde
dans le régime des timbres fidélité et intempéries. bijdrage voor de financiering van de getrouwheids- en weerverlet-
zegels.
```

### royal-decree-2007-12-27-gazette p-c1389f33d91131c4ceb912d5 (cited by lk-65e66af8-a945-4c58-936c-c090480c630d)

```text
§ 3. Les dettes sociales propres d’un employeur se constituent : § 3. De eigen sociale schulden van een werkgever zijn gevormd door :
- des cotisations de sécurité sociale; - de socialezekerheidsbijdragen;
- des majorations de cotisations visées à l’article 28 de la loi précitée - de bijdrageopslag bedoeld in artikel 28 van de voornoemde wet van
du 27 juin 1969; 27 juni 1969;
- des indemnités forfaitaires visées aux articles 28, 29, 29bis et 30 de - de vaste vergoedingen bedoeld in artikelen 28, 29, 29bis en 30 van de
la loi précitée du 27 juin 1969; voornoemde wet van 27 juni 1969;
- de l’indemnité forfaitaire visée à l’article 38, § 3quater de la loi du - de vaste vergoeding bedoeld in artikel 38, § 3quater van de wet van
29 juin 1981 établissant les principes généraux de la sécurité sociale des 29 juni 1981 houdende de algemene beginselen van de sociale
travailleurs salariés; zekerheid voor werknemers;
- des intérêts de retard visés à l’article 28 de la loi précitée du - de verwijlinterest bedoeld in artikel 28 van de voornoemde wet van
27 juin 1969; 27 juni 1969;
- des éventuels frais judiciaires. - de eventuele gerechtelijke kosten.
CHAPITRE IV. — Réduction de l’amende HOOFDSTUK IV. — Vermindering van de boete
re
Section 1 . — Impôts Afdeling 1. — Belastingen
```

### royal-decree-2007-12-27-gazette p-c27f516f8ba061fe80fedcee (context by lk-65e66af8-a945-4c58-936c-c090480c630d)

```text
Art. 27. L’article 210, AR/CIR 92, remplacé par l’arrêté royal du Art. 27. Artikel 210, KB/WIB 92, vervangen door het koninklijk
26 décembre 1998, est remplacé comme suit : besluit van 26 december 1998, wordt vervangen als volgt :
« Art. 210. Lorsque le versement imposé par l’article 403 du même « Art. 210. Wanneer de in artikel 403, van hetzelfde Wetboek
Code n’a pas été effectué, l’amende visée à l’article 404 dudit Code, opgelegde storting niet is verricht, wordt de in artikel 404 van dat
est réduite, pour trois infractions au maximum, au huitième, au quart Wetboek bedoelde administratieve boete, voor ten hoogste drie over-
ou à la moitié de l’amende selon qu’il s’agit respectivement d’une tredingen, verminderd tot een achtste, een vierde of de helft van die
première, d’une deuxième ou d’une troisième infraction à condition boete naargelang het respectievelijk een eerste, een tweede of een derde
que celui qui n’a pas effectué le versement ait conclu un contrat avec un overtreding betreft, op voorwaarde dat de degene die de storting niet
entrepreneur qui, au moment de la conclusion du contrat, n’avait pas heeft verricht, een overeenkomst had afgesloten met een aannemer die
de dettes fiscales, et qu’au moment de la constatation de l’infraction, op het ogenblik van het afsluiten ervan geen fiscale schulden had, en
cet entrepreneur : dat die aannemer op het ogenblik van de vaststelling van de
overtreding :
1° soit, n’avait plus de dettes fiscales; 1° ofwel, geen fiscale schulden meer heeft;
66288 MONITEUR BELGE — 31.12.2007 − Ed. 4 — BELGISCH STAATSBLAD
2° soit, ait encore des dettes fiscales et que celui qui n’a pas effectué 2° ofwel, nog steeds fiscale schulden heeft en degene die de storting
le versement, ait effectué celui-ci à la demande de l’administration dans niet heeft verricht, op verzoek van de administratie alsnog de vereiste
le délai fixé par elle, et que la preuve de ce versement soit produite. » storting heeft uitgevoerd binnen de door haar opgelegde termijn en het
. bewijs van storting wordt overgelegd. » .
Section 2. — Sécurité sociale Afdeling 2. — Sociale Zekerheid
```

### royal-decree-2007-12-27-gazette p-fc00c2c49022fdb24a8d0bef (context by lk-65e66af8-a945-4c58-936c-c090480c630d)

```text
Art. 42. L’arrêté royal du 26 décembre 1998 portant exécution des Art. 42. Het koninklijk besluit van 26 december 1998 tot uitvoering
articles 400, 401, 403, 404 et 406 du Code des impôts sur les revenus van de artikelen 400, 401, 403, 404 en 406 van het Wetboek van de
1992 et de l’article 30bis de la loi du 27 juin 1969 révisant l’arrêté-loi du inkomstenbelastingen 1992 en van artikel 30bis van de wet van
28 décembre 1944 concernant la sécurité sociale des travailleurs, est 27 juni 1969 tot herziening van de besluitwet van 28 december 1944
abrogé. betreffende de maatschappelijke zekerheid der arbeiders, wordt opge-
heven.
CHAPITRE IX. — Entrée en vigueur HOOFDSTUK IX. — Inwerkingtreding
```

### royal-decree-2007-12-27-gazette p-b74ad4a3ac742c2d167ca9b0 (cited by lk-65e66af8-a945-4c58-936c-c090480c630d)

```text
Art. 43. Le présent arrêté entre en vigueur le 1er janvier 2008 à Art. 43. Dit besluit treedt in werking op 1 januari 2008 met
l’exclusion des articles 2, § 5, 3, dernier alinéa et 9, § 1er, dernier alinéa uitsluiting van de artikelen 2, § 5, 3, laatste lid, en 9, § 1, laatste lid, die
qui ne sont applicables qu’aux demandes qui sont soumises à partir de slechts van toepassing zijn op de aanvragen die worden ingediend
la date de la création de la commission centrale d’enregistrement visée vanaf de datum van oprichting van de centrale registratiecommissie als
à l’article 9, § 1er, dernier alinéa. bedoeld in het genoemde artikel 9, § 1, laatste lid.
```

### royal-decree-2007-12-27-gazette p-7b8825f6ded670931aa1e7e7 (context by lk-65e66af8-a945-4c58-936c-c090480c630d)

```text
Art. 44. Notre Ministre qui a les Finances dans ses attributions, Art. 44. Onze Minister die bevoegd is voor Financiën, Onze Minister
Notre Ministre qui a la Banque-Carrefour des Entreprises dans ses die bevoegd is voor de Kruispuntbank van Ondernemingen, Onze
attributions, Notre Ministre qui a les Affaires sociales dans ses Minister die bevoegd is voor Sociale Zaken, Onze Minister die bevoegd
attributions, Notre Ministre qui a les Guichets d’entreprises dans ses is voor de Ondernemingsloketten en Onze Minister die bevoegd is voor
attributions et Notre Ministre qui a l’Emploi dans ses attributions sont Werk zijn, ieder wat hem betreft, belast met de uitvoering van dit
chargés, chacun en ce qui le concerne, de l’exécution du présent arrêté. besluit.
Donné à Châteauneuf-de-Grasse, le 27 décembre 2007. Gegeven te Châteauneuf-de-Grasse, 27 december 2007.
ALBERT ALBERT
Par le Roi : Van Koningswege :
Le Vice-Premier Ministre et Ministre des Finances, De Vice-Eerste Minister en Minister van Financiën,
D. REYNDERS D. REYNDERS
La Ministre de l’Economie, des Indépendants et de l’Agriculture, De Minister van Economie, Zelfstandigen en Landbouw,
Mme S. LARUELLE Mevr. S. LARUELLE
Le Ministre de l’Emploi, De Minister van Werk,
J. PIETTE J. PIETTE
La Ministre des Affaires sociales et de la Santé publique, De Minister van Sociale Zaken en Volksgezondheid,
Mme L. ONKELINX Mevr. L. ONKELINX
Moniteur belge, rue de Louvain 40-42, 1000 Bruxelles. − Belgisch Staatsblad, Leuvenseweg 40-42, 1000 Brussel.
Conseiller/Adviseur : A. VAN DAMME
```

### royal-decree-2007-12-27 p-6f651bd6c8bdf5b4baa2fc55 (context by lk-65e66af8-a945-4c58-936c-c090480c630d, lk-f838fc1a-9be7-4798-aa47-1a8415c9ec61)

```text
§ 2. [3 ...]3
[2 § 2/1. [3 ...]3]2
```

### royal-decree-2007-12-27 p-145561728582102427be2593 (cited by lk-65e66af8-a945-4c58-936c-c090480c630d, lk-f838fc1a-9be7-4798-aa47-1a8415c9ec61)

```text
§ 3. De eigen sociale schulden van een werkgever zijn gevormd door :
- de socialezekerheidsbijdragen;
- de bijdrageopslag bedoeld in artikel 28 van de voornoemde wet van 27 juni 1969;
- de vaste vergoedingen bedoeld in artikelen 28, 29, 29bis en 30 van de voornoemde wet van 27 juni 1969;
- de vaste vergoeding bedoeld in artikel 38, § 3quater van de wet van 29 juni 1981 houdende de algemene
beginselen van de sociale zekerheid voor werknemers;
- de verwijlinterest bedoeld in artikel 28 van de voornoemde wet van 27 juni 1969;
- de eventuele gerechtelijke kosten.
----------
(1)<KB 2010-01-22/02, art. 4, 002; Inwerkingtreding : 01-01-2010>
(2)<KB 2013-07-17/22, art. 6, 005; Inwerkingtreding : 01-09-2013>
(3)<W 2018-12-21/49, art. 47, 009; Inwerkingtreding : 01-04-2019>
HOOFDSTUK IV. - Vermindering van de boete.
Afdeling 1. - Belastingen.
```

### royal-decree-2007-12-27 p-efce68638d8b2517ee5cf7e4 (context by lk-65e66af8-a945-4c58-936c-c090480c630d, lk-f838fc1a-9be7-4798-aa47-1a8415c9ec61)

```text
Art. 27. Artikel 210, KB/WIB 92, vervangen door het koninklijk besluit van 26 december 1998, wordt vervangen
als volgt :
" Art. 210. Wanneer de in artikel 403, van hetzelfde Wetboek opgelegde storting niet is verricht, wordt de in
```

### social-security-act-1969 p-a964831a4a1f524fc32f8353 (context by lk-65e66af8-a945-4c58-936c-c090480c630d, lk-f838fc1a-9be7-4798-aa47-1a8415c9ec61)

```text
18) boomkwekerijen, met uitzondering van bosboomkwekerijen;
19) overige plantenvermeerdering;
20) ondersteunende activiteiten in verband met de teelt van gewassen;
21) voorbereiden van landbouwvelden;
22) opzetten van een teelt;
23) besproeien van gewassen ook vanuit de lucht;
24) snoeien van fruitbomen en van wijnstokken;
25) overplanten van rijst en uitdunnen van bieten;
26) verhuur van landbouwmachines en -werktuigen met bedieningspersoneel;
27) ongediertebestrijding (ook konijnen) met betrekking tot de landbouw;
28) exploitatie van irrigatiesystemen voor de landbouw;
29) bosbouw en andere bosbouwactiviteiten;
30) exploitatie van bossen;
31) verzamelen van in het wild groeiende producten met uitzondering van hout;
32) ondersteunende diensten in verband met de bosbouw;
33) landschapsverzorging;]11
b) bovendien, voor de toepassing van de §§ 7 tot 9, de andere werken die het voorwerp moeten zijn van een voorafgaande aangifte met het oog op de bescherming van de veiligheid en de gezondheid van de werknemers krachtens de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk;]7
2° opdrachtgever : eenieder die de opdracht geeft om tegen een prijs werken uit te voeren of te laten uitvoeren;
3° aannemer :
- eenieder die er zich toe verbindt om tegen een prijs voor een opdrachtgever werken uit te voeren of te laten uitvoeren;
```

### social-security-act-1969 p-2e81f493b150b2b7a3791242 (cited by lk-65e66af8-a945-4c58-936c-c090480c630d, lk-a4b22e9a-3809-4d73-8ef9-d658e546e175, lk-f838fc1a-9be7-4798-aa47-1a8415c9ec61)

```text
- iedere onderaannemer ten overstaan van de na hem komende onderaannemers;
4° onderaannemer : eenieder die er zich toe verbindt, hetzij rechtstreeks, hetzij onrechtstreeks, in welk stadium ook, tegen een prijs het aan de aannemer toevertrouwde werk of een onderdeel ervan uit te voeren of te laten uitvoeren of daartoe werknemers ter beschikking te stellen;
5° [4 ...]4
§ 2. [4 ...]4
§ 3. De opdrachtgever die voor de in § 1 vermelde werken een beroep doet op een aannemer die sociale schulden heeft op het ogenblik van het afsluiten van de overeenkomst, is hoofdelijk aansprakelijk voor de betaling van de sociale schulden van zijn medecontractant.
De aannemer die voor de in § 1 vermelde werken een beroep doet op een onderaannemer die sociale schulden heeft op het ogenblik van het afsluiten van de overeenkomst, is hoofdelijk aansprakelijk voor de betaling van de sociale schulden van zijn medecontractant.
De artikelen 1200 tot en met 1216 van het Burgerlijk Wetboek zijn toepasselijk op de in de vorige leden bedoelde hoofdelijke aansprakelijkheid.
De hoofdelijke aansprakelijkheid wordt beperkt tot de totale prijs van de werken toevertrouwd aan de aannemer of onderaannemer exclusief belasting over de toegevoegde waarde.
De aannemer [8 of de opdrachtgever]8 zonder personeel, die hoofdelijk aansprakelijk wordt gesteld bij toepassing van §§ 3 en 4, wordt gelijkgesteld met een werkgever schuldenaar en is als dusdanig aangegeven in de databank die voor het publiek toegankelijk is, bedoeld in § 4, zesde lid, indien hij de geëiste bedragen niet vereffent binnen de dertig dagen na verzending van een aangetekende ingebrekestelling.
De aannemer [8 of de opdrachtgever]8 die bij de Rijksdienst voor sociale zekerheid als werkgever zonder eigen sociale schulden is geïdentificeerd en die hoofdelijk aansprakelijk wordt gesteld bij toepassing van §§ 3 en 4, is aangegeven als schuldenaar in de databank die voor het publiek toegankelijk is, bedoeld in § 4, zesde lid, indien hij de geëiste bedragen niet vereffent binnen de dertig dagen na verzending van een aangetekende ingebrekestelling.
Men verstaat onder eigen sociale schulden, [9 de sommen]9 die verschuldigd kunnen zijn aan de Rijksdienst voor de Sociale Zekerheid [9 of aan een Fonds voor bestaanszekerheid in de zin van de wet van 7 januari 1958 betreffende de Fondsen voor bestaanszekerheid]9 in zijn hoedanigheid van werkgever. [11 Wordt beschouwd een schuldenaar te zijn ten overstaan van de Rijksdienst voor Sociale Zekerheid, de werkgever die niet alle vereiste aangiften tot en met de aangiften betreffende het voorlaatste verlopen kwartaal heeft toegezonden aan de Rijksdienst voor Sociale Zekerheid. Wordt beschouwd een schuldenaar te zijn ten overstaan van een Fonds voor Bestaanszekerheid, de werkgever van wie niet alle gegevens betreffende de brutobezoldigingen van de arbeiders tot en met het voorlaatste verlopen kwartaal ter beschikking zijn van het Fonds voor Bestaanszekerheid.]11 De Koning stelt hiervan een lijst op. [9 Hij kan een bedrag bepalen in bijdragen, opslagen, vaste vergoedingen, verwijlintresten of gerechtskosten onder hetwelk de werkgever niet wordt beschouwd als schuldenaar. Eveneens verduidelijkt Hij welke de gegevens zijn die in het bezit moeten zijn van de Rijksdienst voor Sociale Zekerheid en/of het Fonds voor bestaanszekerheid om het bestaan te beoordelen van de betreffende schuld.]9
Als sociale schulden worden ook beschouwd de sommen die opgeëist worden in het kader van de hoofdelijke aansprakelijkheid in de situaties bedoeld in het vijfde en het zesde lid.
[10 ...]10
De in deze paragraaf vermelde hoofdelijke aansprakelijkheid geldt ook voor de sociale schulden van de vennoten van een tijdelijke handelsvennootschap, een stille handelsvennootschap of een maatschap die optreedt als aannemer of onderaannemer.
De in deze paragraaf vermelde hoofdelijke aansprakelijkheid is eveneens van toepassing op de sociale schulden van de aannemer of de onderaannemer die ontstaan in de loop van de uitvoering van de overeenkomst.
De hier bedoelde hoofdelijke aansprakelijkheid in hoofde van de opdrachtgever of de aannemer wordt beperkt tot 65 pct. wanneer de [12 in artikel 54, § 4, van het Wetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen]12 bedoelde hoofdelijke aansprakelijkheid is toegepast in hoofde van dezelfde opdrachtgever of aannemer.
[11 § 3/1. Voor de toepassing van paragraaf 3, zevende lid wordt beschouwd geen schuldenaar te zijn ten overstaan van de Rijksdienst voor Sociale Zekerheid, de werkgever die :
- aan de genoemde Rijksdienst alle geëiste aangiften heeft toegezonden tot en met de aangiften betreffende het voorlaatste verlopen kwartaal;
- niet meer dan 2500,00 EUR verschuldigd is als bijdragen, vermeerderingen, vaste vergoedingen, verwijlinteresten of gerechtskosten;
- in afwijking van het streepje dat voorafgaat, voor de werkgever die ressorteert onder het paritair comité voor het bouwbedrijf, de provisies betaald hebben die bepaald zijn bij artikel 34bis van het koninklijk besluit van 28 november 1969 in uitvoering van de wet van 27 juni 1969 ter herziening van de besluitwet van 28 december 1944 betreffende de sociale zekerheid der werknemers.
```

### social-security-act-1969 p-07a31f6a647d23be01194a45 (cited by lk-65e66af8-a945-4c58-936c-c090480c630d, lk-a4b22e9a-3809-4d73-8ef9-d658e546e175, lk-f838fc1a-9be7-4798-aa47-1a8415c9ec61; excerpt; retrieve the complete passage with source.passages)

```text
[... 651 characters before]
gezonden en door deze laatste gevalideerd, hetzij doordat de werkgever, die niet aan de DmfA is onderworpen, de vereiste aangiftes aan de PDOK heeft bezorgd;
- die niet meer dan 70,00 EUR verschuldigd is als verschuldigde bijdrage voor de financiering van de getrouwheids- en weerverletzegels.]11
[5 [11 § 3/2.]11 Wanneer de betaling van de sommen die van een onderaannemer worden gevorderd bij toepassing van de hoofdelijke aansprakelijkheid bedoeld in § 3 eerste en tweede lid, niet of niet volledig werd verricht, zullen [8 de opdrachtgever,]8 de aannemer bedoeld in § 7, eerste lid, alsook iedere tussenkomende onderaannemer hiervoor hoofdelijk aansprakelijk zijn.
De hoofdelijke aansprakelijkheid wordt in de eerste plaats toegepast in hoofde van de aannemer die een beroep heeft gedaan op de onderaannemer die de sommen die van hem in toepassing van § 3, eerste en tweede lid, worden gevorderd, niet of niet volledig heeft betaald.
Vervolgens wordt een getrapte aansprakelijkheid toegepast ten opzichte van de in een voorafgaand stadium tussenkomende aannemers [8 en in de laatste plaats ten opzichte van de opdrachtgever]8, wanneer de in het vorige lid vermelde aannemer nagelaten heeft de bij hem gevorderde sommen binnen dertig dagen [6 na de verzending van een aangetekende ingebrekestelling ]6 te vereffenen.]5
§ 4. De opdrachtgever die voor de in § 1 vermelde werken een deel of het geheel van de prijs betaalt aan een aannemer die op het ogenblik van de betaling sociale schulden heeft, is verplicht bij die betaling 35 pct. van het door hem verschuldigde bedrag, exclusief de belasting over de toegevoegde waarde, in te houden en te storten aan voormelde Rijksdienst, volgens de modaliteiten bepaald door de Koning.
De aannemer die, voor de in § 1 vermelde werken een deel of het geheel van de prijs betaalt aan een onderaannemer die op het ogenblik van de betaling sociale schulden heeft, is verplicht bij die betaling 35 pct. van het door hem verschuldigde bedrag, exclusief de belasting over de toegevoegde waarde, in te houden en te storten aan voormelde Rijksdienst, volgens de modaliteiten bepaald door de Koning.
De in deze paragraaf bedoelde inhoudingen en stortingen worden in voorkomend geval beperkt tot het bedrag van de schulden van de aannemer of onderaannemer op het ogenblik van de betaling.
Wanneer de in deze paragraaf bedoelde inhouding en storting correct zijn uitgevoerd bij elke betaling van een deel of het geheel van de prijs aan een aannemer of onderaannemer die op het ogenblik van de betaling sociale schulden heeft, wordt de in § 3 bedoelde hoofdelijke aansprakelijkheid niet toegepast.
Wanneer de in deze paragraaf bedoelde inhouding en storting niet correct zijn uitgevoerd bij elke betaling van een deel of het geheel van de prijs aan een aannemer of onderaannemer die op het ogenblik van de betaling sociale schulden heeft, worden bij de toepassing van de in § 3 bedoelde hoofdelijke aansprakelijkheid de eventueel gestorte bedragen in mindering gebracht van het bedrag waarvoor de opdrachtg
[... 2730 characters after]
```

### royal-decree-2007-12-27-gazette p-95b9dd2baf6dec2ae331e522 (context by lk-65e66af8-a945-4c58-936c-c090480c630d, lk-f838fc1a-9be7-4798-aa47-1a8415c9ec61)

```text
compétence d’appréciation de fait, mais est tenue de suivre les voegdheid maar dient de richtlijnen omtrent de principes van de
directives du groupe directeur central relatives aux principes. centrale stuurgroep op te volgen.
- Au plus tard un mois après que l’entrepreneur a reçu la proposition - Uiterlijk één maand nadat de ondernemer het voormelde schrap-
de radiation précitée, la commission prend une décision (devoir pingsvoorstel ontving neemt de commissie een beslissing (hoorplicht !).
d’audition!).
5. Obligation de retenues sur factures et responsabilité solidaire. 5. Verplichting tot inhouding op factuur en hoofdelijke aansprake-
lijkheid.
L’obligation de faire ou non des retenues et la responsabilité solidaire De verplichting om al dan niet inhoudingen te verrichten en de
en cas d’absence de retenues ont été modifiées suite à l’arrêt de la hoofdelijke aansprakelijkheid bij afwezigheid van inhoudingen zijn
C.J.C.E. du 9 novembre 2006. gewijzigd ingevolge het arrest van het H.J.E.G. van 9 november 2006.
Le critère de l’enregistrement n’intervient plus dans l’appréciation de Het criterium van de registratie heeft geen invloed meer op de
l’obligation. beoordeling van de verplichting.
66274 MONITEUR BELGE — 31.12.2007 − Ed. 4 — BELGISCH STAATSBLAD
Le nouveau mécanisme mis en place trouve sa pierre angulaire dans Het nieuw opgezette mechanisme heeft als hoeksteen de verplichting
l’obligation pour le commettant ou l’entrepreneur d’effectuer une voor de opdrachtgever of de aannemer om de inhouding slechts uit te
retenue uniquement en cas d’existence de dettes sociales et/ou fiscales voeren in het geval van het bestaan van sociale en/of belastingschulden
dans le chef de l’entrepreneur ou du sous-traitant cocontractant, la in hoofde van de aannemer of de onderaannemer medecontractant, en
retenue étant limitée au montant de la dette avec un maximum de 35 % deze inhouding wordt beperkt tot het bedrag van de schuld met een
(en matière de dettes sociales) ou de 15 % (en matière de dettes fiscales) maximum van 35 % (inzake sociale schulden) of 15 % (inzake fiscale
du montant dont le commettant ou l’entrepreneur est redevable. schulden) van het bedrag waarvan de opdrachtgever of de aannemer
```

### royal-decree-2007-12-27-gazette p-8587f78c7a21df03d57c618d (cited by lk-65e66af8-a945-4c58-936c-c090480c630d, lk-f838fc1a-9be7-4798-aa47-1a8415c9ec61)

```text
de belastingschuldige is.
Conformément à l’article 30bis, § 3, alinéa 7, (et non § 4, alinéa 6 Overeenkomstig artikel 30bis, § 3, zevende lid, (en niet § 4, zesde lid
comme indiqué dans le texte envoyé au Conseil d’Etat, ce qui a suscité zoals was vermeld in de tekst die naar de Raad van State was gezonden
une remarque de sa part) l’arrêté définit en son article 26 les dettes qui waardoor die Raad een opmerking heeft gemaakt) bepaalt het besluit in
sont ou non prises en compte pour déterminer si un employeur est artikel 26 de schulden die al dan niet in aanmerking worden genomen
débiteur, tenant notamment compte des exigences liées à la réglemen- om te bepalen of een werkgever schuldenaar is, inzonderheid door
tation en matière de marchés publics. rekening te houden met de vereisten verbonden aan de reglementering
inzake openbare werken.
Il s’agit en l’espèce : Het gaat terzake om :
- d’avoir transmis à l’O.N.S.S. toutes les déclarations requises jusque - aan de R.S.Z. alle geëiste aangiften toegezonden hebben tot en met
et y compris celles relatives à l’avant-dernier trimestre écoulé; de aangiften betreffende het voorlaatste verlopen kwartaal;
- de ne pas être redevable de plus de 2.500,00 EUR en cotisations, - niet meer dan 2.500,00 EUR verschuldigd zijn als bijdragen,
majorations, indemnités forfaitaires, intérêts de retard ou frais judiciai- vermeerderingen, vaste vergoedingen, nalatigheidsinteresten of gerechts-
res; kosten;
- par dérogation au tiret qui précède, pour l’employeur ressortissant - in afwijking van het streepje dat voorafgaat, voor de werkgever die
à la Commission paritaire de la construction qui n’était pas redevable ressorteert onder het Paritair Comité voor het bouwbedrijf en die geen
de cotisations au trimestre correspondant de l’année civile précédente, bijdragen verschuldigd was voor het overeenstemmend kwartaal van
avoir payé les provisions visées à l’article 34bis de l’arrêté royal du het vorig kalenderjaar, de provisies betaald hebben die voorzien zijn in
28 novembre 1969 pris en exécution de la loi du 27 juin 1969 révisant artikel 34bis van het koninklijk besluit van 28 november 1969 in
l’arrêté-loi du 28 décembre 1944 concernant la sécurité sociale des uitvoering van de wet van 27 juni 1969 ter herziening van de besluitwet
```

### royal-decree-2007-12-27-gazette p-01fb4e9221323c1c0ea5c5c8 (context by lk-65e66af8-a945-4c58-936c-c090480c630d, lk-f838fc1a-9be7-4798-aa47-1a8415c9ec61)

```text
travailleurs. van 28 december 1944 betreffende de sociale zekerheid der werkne-
mers.
Cette dernière condition s’apprécie à partir du troisième travailleur Die laatste voorwaarde wordt beoordeeld vanaf de derde werknemer
qu’il occupe à la fin du mois précédent. Cette analyse est faite sur base die in dienst is op het einde van de vorige maand. Die analyse gebeurt
des DIMONA. op grond van de DIMONA.
De même les dettes à l’égard de l’O.P.O.C. sont prises en compte à De schulden ten overstaan van de PDOK worden in aanmerking
partir de 70 EUR. genomen vanaf 70 EUR.
La responsabilité solidaire est seulement maintenue dans le chef du De hoofdelijke aansprakelijkheid wordt enkel weerhouden in hoofde
cocontractant de l’entrepreneur ou du sous-traitant lorsque les retenues van de medecontractant van de aannemer of de onderaannemer
n’ont pas été effectuées correctement. La responsabilité solidaire en wanneer de inhoudingen niet correct werden uitgevoerd. De hoofde-
chaîne est donc purement et simplement abandonnée. lijke aansprakelijkheid binnen een keten wordt dus klaar en duidelijk
opgeheven.
La responsabilité solidaire pourra être appliquée dans le chef du De hoofdelijke aansprakelijkheid kan worden toegepast in hoofde
commettant ou de l’entrepreneur lorsque celui-ci aura contracté avec van de medecontractant of de aannemer wanneer die een beroep heeft
un entrepreneur ou un sous-traitant qui avait des dettes à la conclusion gedaan op een aannemer of een onderaannemer die schulden heeft op
du contrat et pour lequel malgré les dettes au moment du paiement des het ogenblik van het afsluiten van de overeenkomst en voor wie er
factures les retenues n’ont pas été faites. ondanks de schulden op het ogenblik van de betaling van de facturen
geen inhouding is gebeurd.
Un projet de loi portant des dispositions diverses déposé au Een wetsontwerp houdende diverse bepalingen dat is neergelegd in
parlement prévoit de suspendre l’obligation de retenues en matière de het parlement, bepaalt dat de verplichting tot inhouding inzake fiscale
```

### royal-decree-2007-12-27-gazette p-92e4333acd28048dc16af88c (context by lk-65e66af8-a945-4c58-936c-c090480c630d, lk-f838fc1a-9be7-4798-aa47-1a8415c9ec61)

```text
§ 2. Lorsque, conformément à l’article 24, le montant versé est affecté, § 2. Wanneer overeenkomstig artikel 24 het gestorte bedrag geheel of
en tout ou en partie, au paiement de dettes qui concernent les gedeeltelijk wordt aangewend tot betaling van schulden inzake socia-
cotisations de sécurité sociale, l’Office national en avise le demandeur lezekerheidsbijdragen, geeft de Rijksdienst binnen de in § 1 vastge-
dans le délai fixé au § 1er et lui fournit en outre toutes les données stelde termijn daarvan kennis aan de aanvrager en verstrekt hem
concernant les dettes apurées. bovendien alle gegevens omtrent de aangezuiverde schulden.
```

### royal-decree-2007-12-27-gazette p-8ab81a58ecbbef32588927c8 (cited by lk-65e66af8-a945-4c58-936c-c090480c630d, lk-f838fc1a-9be7-4798-aa47-1a8415c9ec61)

```text
Art. 26. § 1er. Pour l’application de l’article 30bis, § 3, alinéa 7, de la Art. 26. § 1. Voor de toepassing van artikel 30bis, § 3, zevende lid,
loi du 27 juin 1969 précitée, est considéré comme n’étant pas débiteur van de voornoemde wet van 27 juni 1969, wordt beschouwd geen
auprès de l’Office national de Sécurité social, l’employeur qui : schuldenaar te zijn ten overstaan van de Rijksdienst voor Sociale
Zekerheid, de werkgever die :
- a transmis à l’Office précité toutes les déclarations requises jusque et - aan de genoemde Rijksdienst alle geëiste aangiften heeft toegezon-
y compris celles relatives à l’avant-dernier trimestre écoulé; den tot en met de aangiften betreffende het voorlaatste verlopen
kwartaal;
- n’est pas redevable de plus de 2.500,00 EUR en cotisations, - niet meer dan 2.500,00 EUR verschuldigd is als bijdragen, vermeer-
majorations, indemnités forfaitaires, intérêts de retard ou frais judiciai- deringen, vaste vergoedingen, nalatigheidsinteresten of gerechtskosten;
res;
- par dérogation au tiret qui précède, pour l’employeur ressortissant - in afwijking van het streepje dat voorafgaat, voor de werkgever die
à la Commission paritaire de la construction qui n’était pas redevable ressorteert onder het Paritair Comité voor het bouwbedrijf en die geen
de cotisations au trimestre correspondant de l’année civile précédente, bijdragen verschuldigd was voor het overeenstemmend kwartaal van
avoir payé les provisions visées à l’article 34bis de l’arrêté royal du het vorig kalenderjaar, de provisies betaald hebben die voorzien zijn in
28 novembre 1969 pris en exécution de la loi du 27 juin 1969 révisant artikel 34bis van het koninklijk besluit van 28 november 1969 in
l’arrêté-loi du 28 décembre 1944 concernant la sécurité sociale des uitvoering van de wet van 27 juni 1969 ter herziening van de besluitwet
travailleurs. van 28 december 1944 betreffende de sociale zekerheid der werkne-
mers.
```

### social-affairs-various-provisions-act-2018-12-21 p-ea5f2c2593665d0818c15675 (context by lk-65e66af8-a945-4c58-936c-c090480c630d, lk-f838fc1a-9be7-4798-aa47-1a8415c9ec61)

```text
Art. 46. In artikel 30ter van dezelfde wet worden de volgende wijzigingen aangebracht :
1° in paragraaf 2, zevende lid, gewijzigd bij de wet van 20 juli 2015, worden tussen de woorden "in zijn hoedanigheid van werkgever." en de woorden "De Koning stelt hiervan een lijst op.", de volgende zinnen ingevoegd :
"Wordt beschouwd een schuldenaar te zijn ten overstaan van de Rijksdienst voor Sociale Zekerheid, de werkgever die niet alle vereiste aangiften tot en met de aangiften betreffende het voorlaatste verlopen kwartaal heeft toegezonden aan de Rijksdienst voor Sociale Zekerheid. Wordt beschouwd een schuldenaar te zijn ten overstaan van een Fonds voor Bestaanszekerheid de werkgever voor wie niet alle gegevens betreffende de brutobezoldigingen van de arbeiders tot en met het voorlaatste verlopen kwartaal ter beschikking zijn van het Fonds voor Bestaanszekerheid.";
2° er wordt een paragraaf 3/1 ingevoegd, luidende :
" § 3/1. Voor de toepassing van paragraaf 2, zevende lid wordt beschouwd geen schuldenaar te zijn ten overstaan van de Rijksdienst voor Sociale Zekerheid, de werkgever die :
- aan de genoemde Rijksdienst alle vereiste aangiften heeft toegezonden tot en met de aangiften betreffende het voorlaatste verlopen kwartaal;
- niet meer dan 2500,00 EUR verschuldigd is als bijdragen, vermeerderingen, vaste vergoedingen, verwijlinteresten of gerechtskosten;
Voor de toepassing van diezelfde bepaling wordt niet beschouwd als schuldenaar ten overstaan van een Fonds voor bestaanszekerheid, de werkgever :
- die onder de bevoegdheid valt van het paritair comité voor de bewakings- en/of toezichtsdiensten (PC 317), ongeacht of hij al dan niet door de minister van Binnenlandse Zaken gemachtigd is om op te treden;
- waarvan alle gegevens betreffende de brutobezoldigingen van de arbeiders tot en met het voorlaatste verlopen kwartaal ter beschikking zijn van het Fonds, doordat die gegevens ter beschikking zijn via de Kruispuntbank voor Sociale Zekerheid nadat ze door de werkgever via de Multifunctionele Aangifte (DmfA) aan de RSZ zijn toegezonden en door deze laatste gevalideerd;
- die niet meer dan 900,00 EUR verschuldigd is als bijdrage aan dit Fonds.".
```

### social-affairs-various-provisions-act-2018-12-21 p-b5514dc807f32bfd18592e47 (cited by lk-65e66af8-a945-4c58-936c-c090480c630d, lk-f838fc1a-9be7-4798-aa47-1a8415c9ec61)

```text
Art. 47. In artikel 26 van het koninklijk besluit van 27 december 2007 tot uitvoering van de artikelen 400, 403, 404 en 406 van het Wetboek van de inkomstenbelastingen 1992 en van de artikelen 12, 30bis en 30ter van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en van artikel 6ter van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk, worden de paragrafen 1, 2 en 2/1 opgeheven.
```

### social-affairs-various-provisions-act-2018-12-21 p-19e6e3e29e0d8d0725a9f941 (context by lk-65e66af8-a945-4c58-936c-c090480c630d, lk-f838fc1a-9be7-4798-aa47-1a8415c9ec61)

```text
Art. 48. Dit hoofdstuk treedt in werking op de eerste dag van het kwartaal dat volgt op het kwartaal waarin het is bekendgemaakt in het Belgisch Staatsblad.
HOOFDSTUK 6. - Gelegenheidswerknemers in de sector van de begrafenisondernemingen
Afdeling 1. - Wijziging van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders
```

### labour-act-1971 p-fdb0b025ce4eb15762f41169 (cited by lk-70c8b821-a27d-49c7-8788-86fe44aad10c)

```text
Art. 30. Voor de toepassing van deze afdeling wordt verstaan onder :
1° feestdagen : de feestdagen vastgesteld met toepassing van de wetgeving op de betaalde feestdagen;
2° overwerk : arbeid verricht boven het aantal arbeidsuren bepaald door of krachtens artikel 31, alsmede de arbeid die als overwerk wordt aangemerkt overeenkomstig artikel 29, § 2, ongeacht of de jeugdige werknemer al dan niet onder de toepassing van afdeling II valt.
(3° Arbeidsduur : de tijd gedurende welke de jeugdige werknemer ter beschikking is van één of meer werkgevers.) <W 1995-03-21/32, art. 6, 012; Inwerkingtreding : 01-05-1995>
```

### labour-act-1971 p-5159e3ed5a47f964ed97d39d (cited by lk-70c8b821-a27d-49c7-8788-86fe44aad10c)

```text
Art. 31. <W 1995-03-21/32, art. 7, 012; Inwerkingtreding : 01-05-1995> De arbeidsduur voor jeugdige werknemers mag niet meer bedragen dan acht uren per dag en veertig uren per week. De Koning kan op eensluidend advies van het paritair orgaan bedoeld in artikel 47, een hogere dagelijkse en wekelijkse grens vaststellen tot een maximum van tien uren per dag en vijftig uren per week bij toepassing van artikel 26.
```

### labour-act-1971 p-267d9e455235e379c9137f5f (cited by lk-70c8b821-a27d-49c7-8788-86fe44aad10c)

```text
Art. 32. § 1. (Buiten de zondagsrust moet aan jeugdige werknemers een bijkomende rustdag worden toegekend, onmiddellijk volgend op of voorafgaand aan de zondag.
Jeugdige werknemers mogen alleen arbeid op zondagen, bijkomende rustdagen en feestdagen en overwerk verrichten in de gevallen respectievelijk bedoeld in de artikelen 12, 3° en 4°, en 26.) <W 1995-03-21/32, art. 8, 012; Inwerkingtreding : 01-05-1995>
De werkgever die arbeid met toepassing van deze paragraaf doet verrichten, brengt dit binnen drie dagen schriftelijk ter kennis van de door de Koning aangewezen ambtenaar.
§ 2. Bovendien kan de Koning, binnen de grenzen bepaald door of krachtens afdeling I en de wetgeving op de betaalde feestdagen, toestaan dat arbeid op zon- en feestdag, zo nodig onder door Hem te stellen voorwaarden, wordt verricht in bepaalde bedrijfstakken, bedrijven of beroepen, voor het uitvoeren van bepaalde werken of voor bepaalde categorieën van jeugdige werknemers.
§ 3. In geen geval mogen jeugdige werknemers meer dan één zondag op twee arbeid verrichten, behalve met voorafgaande toelating van de in § 1, tweede lid, bedoelde ambtenaar.
```

### labour-act-1971 p-d4ab5a3e7943bd6840216d67 (cited by lk-70c8b821-a27d-49c7-8788-86fe44aad10c)

```text
Art. 33. § 1. Jeugdige werknemers die overwerk verrichten, hebben recht op inhaalrust, waarvan de duur gelijk is aan die van het verrichte overwerk. De inhaalrust wordt op de arbeidsduur aangerekend.
Behoudens afwijking toegestaan door de in artikel 32, § 1, tweede lid, bedoelde ambtenaar wordt de inhaalrust ineens genomen vóór het einde van de week welke volgt op die waarin het overwerk is verricht.
§ 2. (Wanneer jeugdige werknemers op zondagen of op bijkomende rustdagen tewerkgesteld worden, mag de inhaalrust niet minder bedragen dan zesendertig opeenvolgende uren.
Jeugdige werknemers die arbeid op zondagen, bijkomende rustdagen of feestdagen verrichten, hebben recht op inhaalrust overeenkomstig het bepaalde respectievelijk in artikel 16 van deze wet wat betreft de zondagsrust en in de artikelen 11 en 12 van de wet van 4 januari 1974 betreffende de feestdagen.) <W 1995-03-21/32, art. 9, 012; Inwerkingtreding : 01-05-1995>
```

### labour-act-1971 p-1457fc4996abf1e76d9c1b92 (cited by lk-70c8b821-a27d-49c7-8788-86fe44aad10c)

```text
Art. 29.<KBN225 07-12-1983, art. 9> § 1. Overwerk wordt betaald tegen een bedrag dat ten minste 50 pct. hoger is dan het gewone loon. Deze vermeerdering bedraagt 100 pct. voor overwerk op zondag of op de rustdagen toegekend krachtens de wetgeving op de betaalde feestdagen.
§ 2. (Voor de toepassing van dit artikel wordt als overwerk aangemerkt, arbeid verricht boven 9 uren per dag of 40 uren per week of boven de lagere grenzen vastgesteld overeenkomstig artikel 28.
In afwijking van het eerste lid wordt de arbeid verricht met naleving van de voorwaarden en de grenzen die van toepassing zijn op een arbeidsregeling bedoeld bij de artikelen 20, [2 20bis, 20bis/1, 20ter, 20quater,]2 22, 1° en 2°, en 23, niet als overwerk aangemerkt.) <W 1985-01-22/30,art. 83, 002>
(§ 3. De Koning kan sommige prestaties van deeltijds tewerkgestelde werknemers, die de bij de vorige paragraaf vastgestelde grenzen niet bereiken, met overwerk gelijkstellen.) <W 1989-12-22/31, art. 183, 006; Inwerkingtreding : 09-01-1990>
(§ 4. Een collectieve arbeidsovereenkomst gesloten overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités kan toelaten dat de krachtens § 1 verschuldigde toeslag in bijkomende inhaalrust wordt omgezet.
In het kader van dergelijke overeenkomst geeft elk uur overwerk, dat met een toeslag van 50 % moet worden betaald, recht op ten minste een half uur inhaalrust, terwijl elk uur overwerk, dat met een toeslag van 100 % wordt betaald, recht geeft op ten minste één uur inhaalrust.) <W 1993-06-10/32, art. 12, 009; Inwerkingtreding : 10-07-1993>
----------
(1)<W 2017-03-05/03, art. 69, 038; Inwerkingtreding : 01-02-2017>
(2)<W 2022-10-03/06, art. 9, 047; Inwerkingtreding : 20-11-2022>
Afdeling 3. - Arbeidstijdregeling voor jeugdige werknemers.
```

### labour-act-1971 p-eb6a6fa9842a591b0eed81f4 (context by lk-70c8b821-a27d-49c7-8788-86fe44aad10c)

```text
Art. 34. Jeugdige werknemers mogen niet meer dan vier en een half uur ononderbroken arbeid verrichten.
Wanneer de arbeidstijd op een dag meer dan vier en een half uur bedraagt, wordt een half uur rust gegeven. Bedraagt hij meer dan zes uur, dan duurt de rusttijd een uur, waarvan een half uur ineens moet worden genomen.
De Koning kan bijzondere regelingen ten aanzien van de voorgeschreven rust treffen, zonder de duur ervan te verminderen. Hij kan niettemin, met instemming van het bevoegde paritair comité, de rusttijd van een uur tot een half uur verminderen, wanneer zulks om technische redenen noodzakelijk is, inzonderheid wanneer ploegenarbeid wordt verricht.
```

### labour-act-1971 p-e91eee8a8c761096426c99ac (context by lk-70c8b821-a27d-49c7-8788-86fe44aad10c)

```text
Artikel 1.Deze wet is van toepassing op de werknemers en op de werkgevers.
Voor de toepassing van deze wet worden gelijkgesteld met:
1° werknemers: de personen die, anders dan krachtens een arbeidsovereenkomst, arbeid verrichten onder het gezag van een ander persoon [1 , behoudens de personen die prestaties verrichten in de zin van hoofdstuk 1 en 2 van titel 2 van de wet van 18 juli 2018 betreffende de economische relance en de versterking van de sociale cohesie, voor zover is voldaan aan de voorwaarden van artikel 26 van voormelde wet of de personen die prestaties leveren tot het verkrijgen van de vergoeding overeenkomstig artikel 90, eerste lid, 1° bis, van het Wetboek van de inkomstenbelastingen 1992]1 [2 , behoudens de personen die prestaties verrichten in de zin van de wet van 24 december 2020 betreffende het verenigingswerk, voor zover is voldaan aan de voorwaarden van artikel 42 van voormelde wet]2;
2° werkgevers: de personen die de onder 1°, genoemde personen tewerkstellen;
3° een bedrijfstak: de groepen van werkgevers en met werkgevers gelijkgestelde personen, die buiten het bedrijfsleven een gelijke of verwante activiteit uitoefenen;
4° een bedrijf: de inrichtingen van de werkgevers en met werkgevers gelijkgestelde personen, die een activiteit buiten het bedrijfsleven uitoefenen.
----------
(1)<W 2018-07-18/03, art. 33, 040; Inwerkingtreding : 20-02-2018>
(2)<W 2020-12-24/08, art. 49, 044; Inwerkingtreding : 01-01-2021>
```

### labour-act-1971 p-d0b525ae0915dfbbda2ec0e4 (cited by lk-70c8b821-a27d-49c7-8788-86fe44aad10c)

```text
Art. 2. <W 1992-08-05/42, art. 6, 008; Inwerkingtreding : 01-02-1993> Voor de toepassing van deze wet wordt verstaan onder " jeugdige werknemers " : minderjarige werknemers die 15 jaar of ouder zijn en die niet meer onderworpen zijn aan de voltijdse leerplicht.
De Koning kan nochtans de bepalingen van deze wet die de jeugdige werknemers betreffen, zo nodig onder door Hem te stellen voorwaarden, toepasselijk maken op de werknemers tussen 18 en 21 jaar.
```

### labour-act-1971 p-a4d828ee38eeebc38b66f114 (cited by lk-70c8b821-a27d-49c7-8788-86fe44aad10c)

```text
Art. 3. § 1. De bepalingen van hoofdstuk III, (afdelingen 1 en 2 en 4 tot7), zijn niet van toepassing op: <W 1998-12-04/31, art. 2, 1°, 019; Inwerkingtreding : 27-12-1998>
1° de personen tewerkgesteld door het Rijk, de provinciën, de gemeenten, de openbare instellingen die er onder ressorteren en de instellingen van openbaar nut, behoudens indien zij tewerkgesteld zijn door instellingen die een industriële of commerciële activiteit uitoefenen of door instellingen die geneeskundige, profylactische of hygiënische verzorging verlenen;
2° (Opgeheven) <W 1996-12-06/30, art. 5, 016; Inwerkingtreding : 03-01-1997>;
3° de personen die werkzaam zijn in een familieonderneming waar gewoonlijk alleen bloedverwanten, aanverwanten of pleegkinderen arbeid verrichten onder het uitsluitend gezag van de vader, de moeder of de voogd;
4° (...); <W 2005-07-20/41, art. 93, 025; Inwerkingtreding : 01-10-2005>
5° het varend personeel van de visserijbedrijven (...); <W 2006-07-20/39, art. 249, 026; Inwerkingtreding : 07-08-2006>
6° (...) <W 2002-08-02/45, art. 92, 022 Inwerkingtreding : 29-08-2002>
§ 2. De bepalingen van hoofdstuk III, afdeling 1, die de zondagsrust betreffen, zijn bovendien niet van toepassing op:
1° het varend personeel tewerkgesteld aan werken van vervoer te water, met uitzondering van de werknemers die verbonden zijn door een arbeidsovereenkomst voor binnenschippers;
2° de werknemers tewerkgesteld in onderwijsinstellingen.
§ 3. De bepalingen van hoofdstuk III, (afdelingen 2 en 4 tot 7), zijn bovendien niet van toepassing op: <W 1998-12-04/31, art. 2, 2°, 019; Inwerkingtreding : 27-12-1998>
1° de door de Koning aangewezen werknemers die een leidende functie uitoefenen of een vertrouwenspost bekleden;
2° de werknemers verbonden door een arbeidsovereenkomst voor dienstboden;
3° de handelsvertegenwoordigers.
```

### labour-act-1971 p-652c3ddbd48a1e971a078a4a (context by lk-70c8b821-a27d-49c7-8788-86fe44aad10c)

```text
Art. 3bis. <Ingevoegd bij W 1996-12-06/30, art. 6; Inwerkingtreding : 03-01-1997> De bepalingen van hoofdstuk III, (afdelingen I en II en 4 tot 7), zijn niet van toepassing op de huisarbeiders. <W 1998-12-04/31, art. 3, 019; Inwerkingtreding : 27-12-1998>
De Koning kan, op voorstel van het bevoegd paritair orgaan, en onder de door Hem bepaalde voorwaarden en modaliteiten, de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk toepasselijk verklaren op de huisarbeiders.
Bij ontstentenis van het in het tweede lid bedoeld voorstel en na advies van de Nationale Arbeidsraad, kan de Koning, onder de door Hem bepaalde voorwaarden en modaliteiten, de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk toepasselijk verklaren op de huisarbeiders.
```

### labour-act-1971 p-51ce779de9f4a93954cf8def (context by lk-70c8b821-a27d-49c7-8788-86fe44aad10c)

```text
Art. 25bis.[1 § 1. Op initiatief van de werknemer en met zijn akkoord kunnen de grenzen vastgesteld door of krachtens deze afdeling worden overschreden met maximum [2 360 uren]2 per kalenderjaar. Deze overschrijding is slechts mogelijk in de mate dat de werkgever deze uren wenst te laten presteren.
[2 ...]2.
§ 2. [2 Het akkoord van de werknemer wordt uitdrukkelijk, voorafgaand, schriftelijk en voor een bepaalde duur van een jaar vastgesteld. Het akkoord wordt telkens stilzwijgend verlengd voor een nieuwe periode van een jaar. Het akkoord kan te allen tijde door elke partij schriftelijk worden opgezegd mits naleving van een opzeggingstermijn van een maand die ingaat de dag na de opzegging.
De werkgever kan de werknemer niet verplichten dergelijk akkoord te aanvaarden noch hem onderwerpen aan een nadelige behandeling omwille van zijn weigering om dergelijk akkoord te aanvaarden]2.]1
[2 § 3. Het overloon bepaald bij artikel 29, § 1, is niet van toepassing op 240 uren van de 360 uren bedoeld in paragraaf 1.
§ 4. Dit artikel is niet van toepassing op de werknemers die hun arbeidsprestaties verminderen in het kader van hoofdstuk IV, afdeling 5, van de herstelwet van 22 januari 1985 houdende sociale bepalingen.
Een deeltijdse werknemer, buiten het kader van hoofdstuk IV, afdeling 5, van de voormelde herstelwet van 22 januari 1985, kan slechts toepassing maken van dit artikel wanneer zich een tijdelijke vermeerdering van werk voordoet en op voorwaarde dat hij al minstens drie jaar werkt op basis van een deeltijdse arbeidsovereenkomst als bedoeld in artikel 11bis van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten.
Het tweede lid geldt niet voor deeltijdse werknemers die op de datum van bekendmaking in het Belgisch Staatsblad van de wet van 18 mei 2026 houdende wijzigingen met betrekking tot de regeling van de vrijwillige overuren en van het Sociaal Strafwetboek verbonden waren door een akkoord als bedoeld in dit artikel met de desbetreffende werkgever.]2
----------
(1)<Ingevoegd bij W 2017-03-05/03, art. 4, 038; Inwerkingtreding : 01-02-2017>
(2)<W 2026-05-18/09, art. 2, 051; Inwerkingtreding : 01-04-2026>
```

### labour-act-1971 p-e680b244339027f674172ea0 (cited by lk-70c8b821-a27d-49c7-8788-86fe44aad10c)

```text
Art. 26. <KBN225 07-12-1983,art. 5> § 1. De grenzen vastgesteld bij of krachtens de bepalingen van deze afdeling mogen door de werknemers van de onderneming overschreden worden voor het verrichten van :
1° arbeid om het hoofd te bieden aan een voorgekomen of dreigend ongeval;
2° dringende arbeid aan machines of materieel voor zover de uitvoering ervan buiten de arbeidsuren onontbeerlijk is om een ernstige belemmering van de normale werking van het bedrijf te voorkomen;
3° arbeid die door een onvoorziene noodzakelijkheid wordt vereist mits het voorafgaande akkoord van de vakbondsafvaardiging van de onderneming of indien men in de onmogelijkheid is om het akkoord te vragen, mits mededeling achteraf; de door de Koning aangewezen ambtenaar wordt in beide gevallen op de hoogte gebracht.
§ 2. De grenzen vastgesteld bij of krachtens de bepalingen van deze afdeling mogen worden overschreden voor de uitvoering voor rekening van een derde van :
1° arbeid om het hoofd te bieden aan een voorgekomen of dreigend ongeval;
2° dringende arbeid aan machines of materieel.
§ 3. De bepalingen van dit artikel doen geen afbreuk aan die van de artikelen 76 en 77 van de wetten op de mijnen, groeven en graverijen, gecoördineerd bij koninklijk besluit van 15 september 1919.
```

### labour-act-1971 p-121770d601780853e9c32a7a (context by lk-70c8b821-a27d-49c7-8788-86fe44aad10c)

```text
Art. 26bis.<KBN 07-12-1983, art. 6> (§ 1. De overschrijdingen bedoeld in de artikelen 22, 1° en 2°, 23, 24, 25, en 26, § 1, 3°, en § 2, zijn enkel toegelaten op voorwaarde dat gedurende een periode van een trimester, gemiddeld niet langer dan 40 uren per week wordt gewerkt.
Die bepaling is eveneens van toepassing op de overschrijdingen begaan in strijd met de bepalingen van deze wet of van andere wetsbepalingen.
De referteperiode van een trimester kan worden verlengd tot ten hoogste een jaar :
- door de Koning;
- door een collectieve arbeidsovereenkomst gesloten overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités;
- of bij ontstentenis, door het arbeidsreglement (....) <W 1996-07-26/32, art. 38, 015; Inwerkingtreding : onbepaald >
(Ze kan echter enkel worden verlengd door de Koning of door een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst indien ze toepasselijk is op nachtarbeiders. Voor de toepassing van dit lid dient onder nachtarbeider te worden verstaan, diegene die gewoonlijk tewerkgesteld wordt in een arbeidsregeling bedoeld in artikel 38, § 4.) <W 1998-12-04/31, art. 5, 1°, 019; Inwerkingtreding : 27-12-1998>
In geval van toepassing van de door artikel 20bis bepaalde afwijking, is de periode bedoeld in het eerste lid, voor de toepassing van de artikelen 25 en 26, dezelfde als de periode vastgesteld door de collectieve arbeidsovereenkomst of het arbeidsreglement.
Om dit gemiddelde te berekenen, wordt geen rekening gehouden met de overschrijdingen van de in de artikelen 19 en 20 vastgestelde grenzen die voortvloeien uit de toepassing [2 van de artikelen 25bis en]2 26, § 1, 1° en 2°.
De rustdagen bepaald bij de wet van 4 januari 1974 betreffende de feestdagen, alsmede door of krachtens een collectieve arbeidsovereenkomst, de periodes van schorsing van de uitvoering van de arbeidsovereenkomst bepaald in de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten en de rustdagen toegekend met toepassing van artikel 29, § 4, van deze wet, gelden als arbeidsduur voor de berekening van de gemiddelde arbeidsduur, bedoeld in het eerste lid.
[1 Achtste lid opgeheven.]1
Onder trimester in de zin van dit artikel wordt verstaan de periode gedekt door de uitbetalingen waarvan de sluitingsdag in eenzelfde kalenderkwartaal is gelegen.) <W 1994-12-21/31, art. 79, 011; Inwerkingtreding : 02-01-1995>
[1 § 1bis. [2 In de loop van de in paragraaf 1 bedoelde referteperiode mag op geen enkel ogenblik de totale duur van de verrichte arbeid de toegelaten gemiddelde arbeidsduur over dezelfde referteperiode, vermenigvuldigd met het aantal weken of delen van een week die reeds in deze referteperiode verlopen zijn, overschrijden met meer dan 143 uren.
Een collectieve arbeidsovereenkomst die door de Koning algemeen verbindend verklaard is, kan die grens van 143 uren verhogen.
[3 ...]3.]2]1
§ 2. De bij artikel 22, 3°, bedoelde overschrijdingen zijn enkel toegelaten op voorwaarde dat de inhaalrust die overeenstemt met de overschrijdingen van de bij artikel 19 vastgestelde grens van de wekelijkse arbeidsduur, toegekend worden binnen dertien weken die volgen op die overschrijdingen.
§ 2bis. [1 Op vraag van de werknemer worden 91 uren per kalenderjaar, gepresteerd overeenkomstig artikel 25 of artikel 26, § 1, 3°, niet aangerekend bij de berekening van het gemiddelde bedoeld in paragraaf 1 en niet in aanmerking genomen voor de naleving van de grens bedoeld bij paragraaf 1bis.
De werknemer moet deze vraag gesteld hebben nog voor de betaalperiode gedurende welke de prestaties werden verricht, verlopen is.
Deze 91 uren kunnen worden verhoogd tot 130 uren of tot 143 uren volgens de procedures vastgesteld door de Koning. In het kader van deze procedures kan de Koning toelaten om af te wijken van de artikelen 11 en 12 van de wet van 8 april 1965 tot instelling van de arbeidsreglementen. Bij de toepassing van deze procedures, zal bijzondere aandacht besteed worden aan de werkgelegenheid, de gezondheid en veiligheid van de werknemers en de kwaliteit van de arbeid.]1
§ 3. (In geval van toepassing van de artikelen 25 en 26, § 2, en voor zover er niet gelijktijdig gebruik wordt gemaakt van de afwijking bedoeld bij artikel 20bis, mag het gemiddelde over de bij paragraaf 1 bepaalde periode overschreden worden ten belope van 65 uren of met een bij de Koning vastgesteld hoger aantal uren, op voorwaarde dat de inhaalrust toegekend wordt binnen drie maanden of binnen een door de Koning vastgestelde langere periode, volgend op de bij § 1 bedoelde periode waarin de overschrijding is gebeurd). <W 1985-01-22/30, art. 80, 002>
```

### labour-act-1971 p-63a66554b15e01dd15b1e5db (context by lk-70c8b821-a27d-49c7-8788-86fe44aad10c)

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
Dossiernummer : 1971031602
Naar boven
Naar boven
```

### labour-act-1971 p-ba68551f3619e2bbedddbe16 (cited by lk-70c8b821-a27d-49c7-8788-86fe44aad10c)

```text
Titel
1971031602
16 MAART 1971. - Arbeidswet(NOTA : Raadpleging van vroegere versies vanaf 24-01-1985 en tekstbijwerking tot 01-06-2026)
Bron: Tewerkstelling en Arbeid
Publicatie: 30 maart 1971
Nummer: 1971031602
bladzijde: 3931
Dossiernummer: 1971-03-16/02
Inwerkingtreding : 9 april 1971
Erratum :Publicatie van 12 oktober 1971, nummer 1971031605, ERRATUM
50 gearchiveerde versies
586 uitvoeringbesluiten
```

### labour-act-1971 p-f35053acdc31aa97756e2642 (context by lk-70c8b821-a27d-49c7-8788-86fe44aad10c)

```text
Inhoudstafel
HOOFDSTUK I. - Toepassingsgebied.
```

### labour-act-1971 p-cc64248a0e5facaae025e8a0 (context by lk-70c8b821-a27d-49c7-8788-86fe44aad10c)

```text
Art. 19. De arbeidsduur van de werknemers mag niet meer belopen dan acht uren per dag of 40 uren per week.
Onder arbeidsduur wordt verstaan : de tijd gedurende welke het personeel ter beschikking is van de werkgever.
Op verzoek van het bevoegde Paritair Comité, kan de Koning de tijd bepalen gedurende welke het personeel ter beschikking van de werkgever is, ten aanzien van :
1° de vervoerondernemingen;
2° de werknemers tewerkgesteld aan vervoerwerken;
3° de werknemers tewerkgesteld aan werken die hoofdzakelijk bij tussenpozen worden verricht.
Ten aanzien van de werknemers van de zeevaartondernemingen en van de ondernemingen van vervoer langs de binnenwateren, kan de Koning, op voorstel van het bevoegde Paritair Comité, de modaliteiten van toepassing in het bepaalde in het eerste lid bepalen.
De arbeidsduur van de werknemers tewerkgesteld in de mijnen, groeven en graverijen, bevat de tijd die normaal nodig is om af te dalen naar de plaats van het werk en om ervan terug naar boven te komen of om ervan terug af te dalen.
```

### labour-act-1971 p-9489352f5707f2246a382bf7 (cited by lk-70c8b821-a27d-49c7-8788-86fe44aad10c)

```text
Art. 19bis. <W 1985-01-22/30, art. 145, 002> De tijd, door een jeugdige werknemer die nog onderworpen is aan de deeltijdse leerplicht zoals bedoeld bij artikel 1, § 1, van de wet van 29 juni 1983 betreffende de leerplicht besteed aan het volgen van onderwijs met beperkt leerplan of aan een voor de vervulling van de leerplicht erkende vorming, wordt als arbeidsduur beschouwd.
```

### labour-act-1971 p-ad623f544f59068205dde56b (context by lk-70c8b821-a27d-49c7-8788-86fe44aad10c)

```text
Art. 20. § 1. De dagelijkse grens van de arbeidsduur kan op negen uren worden gebracht wanneer de arbeidstijdregeling per week een halve, een hele of meer dan een rustdag behalve de zondag, omvat.
§ 2. Ze kan op tien uren worden gebracht voor de werknemers die wegens de afstand van de werkplaats niet elke dag naar hun woon- of verblijfplaats kunnen terugkeren.
Onder werknemers die niet elke dag naar hun woon- of verblijfplaats kunnen terugkeren, wordt verstaan degenen die gedurende meer dan veertien uren moeten van huis zijn.
De berekening van de uren afwezigheid geschiedt vanaf de woon- of verblijfplaats op basis van de dienstregelingen der gemeenschappelijke vervoermiddelen die de werknemer ter beschikking staan.
De Koning kan de dagelijkse grens waarvan sprake in het eerste lid van deze paragraaf wijzigen. Hij kan eveneens de erin bepaalde regeling uitbreiden tot alle werknemers van een werf of van een werkplaats wanneer de meerderheid van de aldaar tewerkgestelde werknemers niet elke dag naar hun woon- of verblijfplaats kunnen terugkeren.
```

### fod-waso-working-time-and-reduction p-15bf4c4012d52f755d486564 (context by lk-70c8b821-a27d-49c7-8788-86fe44aad10c)

```text
Principe
De arbeidswetgeving definieert de arbeidsduur als "de tijd gedurende welke het personeel ter beschikking is van de werkgever" (Arbeidswet van 16 maart 1971, art. 19, lid 2).
De parlementaire voorbereidingen op de wet van 15 juli 1964 betreffende de arbeidsduur in de openbare en particuliere sectoren van 's lands bedrijfsleven (deze wet werd later opgenomen in de coördinatie die thans de Arbeidswet vormt) preciseren dat de werknemer wordt geacht arbeid te presteren wanneer hij onder het bevel van de werkgever staat, d.w.z. wanneer hij zijn activiteit ter beschikking van deze laatste stelt.
A contrario, valt de aanwezigheidstijd waarover de werknemer vrij kan beschikken, zonder zich te moeten verwachten aan een oproep die hem ter beschikking van de werkgever stelt of zonder een bijkomende taak te moeten uitvoeren (b.v. toezicht), niet onder het begrip arbeidsduur.
De arbeidstijd komt dus niet noodzakelijk overeen met alleen maar de tijd gedurende welke de werknemer effectieve arbeidsprestaties levert. De arbeidstijd kan ruimer zijn dan de periodes gedurende welke reële arbeidsprestaties worden geleverd.
Zo worden b.v. als arbeidstijd beschouwd :
de tijd gedurende welke de werknemer een vorming volgt of richtlijnen ontvangt in verband met de arbeid die hij wordt geacht te leveren ;
de tijd gedurende welke de verkoper klanten opwacht in een winkel ;
de tijd waarin de werknemer zich voor rekening van eenzelfde werkgever tussen twee arbeidsplaatsen verplaatst (tussen twee werven, tussen twee klanten of tussen de bedrijfszetel en een klant of een werf).
Zijn uitgesloten van de arbeidstijd:
de verplaatsingstijd tussen de woonplaats en de arbeidsplaats en vice versa ;
de rustpauzes en de periodes die worden besteed aan het nuttigen van eetmalen, zoals voorzien in het arbeidsreglement.
```

### fod-waso-working-time-and-reduction p-ae4bd717561d6e17cb171026 (cited by lk-70c8b821-a27d-49c7-8788-86fe44aad10c)

```text
Wettelijke afwijkingen
Sommige wetsbepalingen stellen bepaalde periodes gedurende welke geen arbeidsprestaties worden geleverd gelijk met arbeidstijd. Zo worden met arbeidstijd gelijkgesteld:
voor de jonge werknemers die onderworpen zijn aan de deeltijdse leerplicht, de tijd die wordt besteed aan het volgen van onderwijs met beperkt leerplan of aan een voor de vervulling van de leerplicht erkende vorming (Arbeidswet van 16 maart 1971, art. 19bis) ;
voor de werknemers in de mijnen, groeven en graverijen, de tijd die normaal nodig is om af te dalen naar de plaats van het werk en om ervan terug naar boven te komen of om ervan terug af te dalen (Arbeidswet van 16 maart 1971, art. 19, lid 5) ;
de tijd besteed aan het bijwonen van de zittingen van de ondernemingsraad (OR) en het comité voor preventie en bescherming op het werk (CPBW) (wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk ; wet van 20 september 1948 houdende organisatie van het bedrijfsleven - (verduidelijking : voor de vergaderingen die plaatsvinden buiten de normale arbeidsuren, geldt de gelijkstelling met arbeidstijd enkel voor wat betreft de bepaling van het recht op loon) ;
de uren waarop een werknemer afwezig is om betaald educatief verlof te volgen.
```

### fod-waso-working-time-and-reduction p-1244e2d2cbe71e410e478d07 (context by lk-70c8b821-a27d-49c7-8788-86fe44aad10c)

```text
Reglementaire afwijkingen
Op verzoek van het paritair (sub)comité, kan een koninklijk besluit een andere wijze van vaststelling van de arbeidstijd bepalen:
voor de ondernemingen waarvan het vervoer de hoofdactiviteit is (Arbeidswet van 16 maart 1971, art. 19, lid 3, 1° (PDF, 56.55 KB)) ;
voor de vervoerwerken die worden uitgevoerd door een onderneming voor wie het vervoer een bijkomstige activiteit is (Arbeidswet van 16 maart 1971, art. 19, lid 3, 2° (PDF, 302.56 KB)) ;
voor de werknemers die worden tewerkgesteld aan werken die hoofdzakelijk bij tussenpozen worden verricht (Arbeidswet van 16 maart 1971, art. 19, lid 3 , 3° (PDF, 77.28 KB)).
```

### labour-act-1971 p-0eee8e198ce7f5e34d6a54a9 (cited by lk-70c8b821-a27d-49c7-8788-86fe44aad10c)

```text
Art. 28. § 1. De maximumgrenzen van de arbeidsduur bepaald door of krachtens de bepalingen van deze afdeling, mogen worden ingekort ingevolge een algemeen verbindend verklaarde collectieve arbeidsovereenkomst.
§ 2. In de bedrijven of bedrijfstakken waar ongezonde, gevaarlijke of lastige arbeid wordt verricht, kan de Koning de arbeidsduur, zo nodig geleidelijk, onder bepaalde voorwaarden of voor bepaalde categorieën van werknemers, tot (minder dan 40 uren) per week verminderen. <W 20-07-1978, art. 1>
§ 3. De verkortingen van de arbeidsduur die uit de toepassing van deze wet voortvloeien, mogen in geen geval loonsverlaging tot gevolg hebben.
(§ 4. Voor de toepassing van de artikelen 26bis en 29 wordt rekening gehouden met de arbeidsduur zoals vastgesteld bij de collectieve arbeidsovereenkomst (gesloten overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités) die in de onderneming van toepassing is zelfs indien deze niet bij koninklijk besluit algemeen verbindend werd verklaard.) <KBN225 7-12-1983, art. 8> <W 1985-01-22/30, art. 82, 002>
```

### labour-act-1971 p-02f08231cffd1fe35e64f302 (cited by lk-70c8b821-a27d-49c7-8788-86fe44aad10c)

```text
Art. 27.<W 1998-12-04/31, art. 6, 019; Inwerkingtreding : 27-12-1998> § 1. Behoudens in de bij de artikelen 22, 2°, en 26, § 1, 1° en 2°, en § 2 bedoelde gevallen mag de arbeidsduur nooit meer dan elf uren per dag noch vijftig uren per week overschrijden, zelfs niet bij de gelijktijdige toepassing van verschillende bepalingen.
§ 2. Wanneer arbeid wordt verricht in toepassing van artikel 22, 2°, is de arbeidsduur evenwel steeds begrensd tot twaalf uren per dag en tot vijftig uren per week. De wekelijkse arbeidsduur kan op zesenvijftig uren worden gebracht wanneer de dagelijkse arbeidsduur acht uren niet overschrijdt. Deze dagelijkse en wekelijkse grenzen kunnen worden overschreden in geval van toepassing van artikel 26, § 1, 1° en 2°, en § 2.
§ 3. De Koning kan de overschrijving van de in §§ 1 en 2 voorziene grens van vijftig uren toestaan in de bedrijfstakken, de categorieën van ondernemingen of de takken van ondernemingen waarin deze grens niet kan worden toegepast, behoudens wanneer de werknemer tewerkgesteld wordt in het kader van een arbeidsregeling bedoeld in artikel 38, § 4.
§ 4. De afwijkingen bedoeld in de artikelen 22, 1° en 2°, 23 en 24 zijn niet van toepassing op de nachtarbeiders wanneer hun werk bijzondere risico's met zich meebrengt of belangrijke lichamelijke of geestelijke spanningen. Voor de toepassing van dit lid dient onder nachtarbeider te worden verstaan, diegene die gewoonlijk tewerkgesteld wordt in een arbeidsregeling bedoeld in artikel 38, § 4.
Deze bijzondere risico's of belangrijke lichamelijke of geestelijke spanningen worden gedefinieerd door een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst of bij ontstentenis van een dergelijke collectieve arbeidsovereenkomst, door de Koning. Deze collectieve arbeidsovereenkomst of, bij ontstentenis ervan, de Koning, kan bepaalde van deze afwijkingen geheel of gedeeltelijk toepasselijk verklaren op de nachtarbeiders, bedoeld in het eerste lid.
[1 § 5. De toepassing van de toegestane afwijkingen door deze wet doet geen afbreuk aan de bepalingen van de richtlijn 2003/88/EG van het Europees Parlement en de Raad van 4 november 2003 betreffende een aantal aspecten van de organisatie van de arbeidstijd.]1
----------
(1)<W 2017-03-05/03, art. 6, 038; Inwerkingtreding : 01-02-2017>
```

### labour-act-1971 p-46e096d631cc5f1c5a58fbb5 (context by lk-70c8b821-a27d-49c7-8788-86fe44aad10c)

```text
Art. 26ter. (opgeheven) <W 1996-07-26/32, art. 39, 015; Inwerkingtreding : onbepaald >
```

### fod-waso-working-time-and-reduction p-42a58ec7bd8e655b993ef0c0 (context by lk-70c8b821-a27d-49c7-8788-86fe44aad10c)

```text
Vermindering van de arbeidsduur door toekenning van bijkomende inhaalrustdagen
De arbeidsduur kan worden verminderd op een gelijkwaardige manier, door bijkomende inhaalrustdagen toe te kennen zonder dat de dagelijkse en wekelijkse arbeidsduur effectief wordt verminderd.
Voorbeeld 1: door b.v. 12 inhaalrustdagen per jaar toe te kennen, wordt de wekelijkse arbeidsduur verminderd tot een gemiddelde van 38 uur op jaarbasis, terwijl de dagelijkse en wekelijkse prestaties 8 uur en 40 uur blijven bedragen.
Voorbeeld 2: de sectorale conventionele arbeidsduur, vastgelegd op 38 uur effectief per week, kan in de onderneming worden verminderd tot 37 uur gemiddeld op jaarbasis, door toekenning van 6 extra rustdagen per jaar.
Deze vorm van arbeidsduurvermindering heeft geen invloed op de maximumgrenzen die in aanmerking worden genomen voor de toepassing van de Arbeidswet. Zo blijft de wekelijkse arbeidsduurgrens behouden op 40 uur (in voorbeeld 1) en op 38 uur (in voorbeeld 2). Bijgevolg moeten deze maximumgrenzen van respectievelijk 40 en 38 uur worden in aanmerking genomen voor wat betreft de vaststelling van het recht op inhaalrust en overloon naar aanleiding van gepresteerde overuren.
In geval van vermindering van de arbeidsduur door toekenning van inhaalrustdagen, is het aangeraden om in de overeenkomst niet alleen de wijze van vastlegging van de inhaalrustdagen te regelen, maar eveneens de toekenningsmodaliteiten daarvan wanneer b.v. de werknemers worden aangeworven of ontslagen in de loop van het jaar… .
Deze vorm van arbeidsduurvermindering kan worden gecombineerd met een effectieve vermindering van de arbeidsprestaties (b.v.: men kan de wekelijkse arbeidsduur verminderen van 38 uur naar 37 uur, door de wekelijkse prestaties op 37u.30 te brengen en 3 inhaalrustdagen toe te kennen).
```

### fod-waso-working-time-and-reduction p-5096c8720dbebb96c8c05841 (cited by lk-70c8b821-a27d-49c7-8788-86fe44aad10c)

```text
De wettelijke vermindering van de arbeidsduur tot 38 uur
Sinds 1 januari 2003 is de maximale wekelijkse arbeidsduur verminderd tot 38 uur ingevolge de wet van 10 augustus 2001 betreffende de verzoening van werkgelegenheid en kwaliteit van het leven. Het gaat om:
hetzij een gemiddelde wekelijkse arbeidsduur die over een referteperiode moet worden nageleefd door toekenning van compenserende inhaalrustdagen;
hetzij om een effectieve arbeidsduur die iedere week moet worden nageleefd.
Vóór 1 januari 2003 hadden de ondernemingen de mogelijkheid om op deze vermindering tot 38 uur te anticiperen:
hetzij door een sectorale collectieve arbeidsovereenkomst toe te passen;
hetzij door, op het niveau van de onderneming, een collectieve arbeidsovereenkomst te sluiten of, bij gebrek daaraan, het arbeidsreglement aan te passen.
De ondernemingen konden vrij de modaliteiten van deze vermindering bepalen:
hetzij door de arbeidsduur effectief te verminderen tot 38 uur, via een vermindering van de arbeidstijd gedurende één of meerdere dagen van de week (met een perequatie van de uurlonen);
hetzij door extra inhaalrustdagen toe te kennen en de bestaande arbeidsduur te behouden (b.v.: overstappen op een gemiddelde wekelijkse arbeidsduur van 38 uur, met behoud van de effectieve prestaties op 40 uur, via toekenning van 12 inhaalrustdagen).
Voor de ondernemingen die op 1 januari 2003 geen wekelijkse arbeidsduur van 38 uur toepasten, werd de maximale wekelijkse arbeidsduur van rechtswege op 38 uur effectief gebracht.
```

### fod-waso-working-time-and-reduction p-2d59a4bc3b89a2ae4a972a13 (context by lk-70c8b821-a27d-49c7-8788-86fe44aad10c)

```text
Invloed op het loon
De wettelijke arbeidsduurvermindering tot 38 uur, of deze nu gerealiseerd werd vóór 1 januari 2003 via een collectieve arbeidsovereenkomst of via het arbeidsreglement, dan wel vanaf deze datum opgedrongen werd ingevolge de subsidiaire regeling, mag geen loonsverlaging tot gevolg hebben.
```

### royal-decree-213-1983 p-14076ff1293f4eedae72d238 (context by lk-70c8b821-a27d-49c7-8788-86fe44aad10c; excerpt; retrieve the complete passage with source.passages)

```text
Art. 6. Het loon van de inhaalverlofdagen wordt gefinancierd door een bijdrage aan het Fonds voor bestaanszekerheid van de werklieden uit het bouwbedrijf, waarvan de inning en invordering geschieden door de Rijksdienst voor sociale zekerheid.
Voor het jaar 1983 is de bijdrage gelijk aan 2,5 pct. van het op 108 pct. gebrachte bedrag van alle lonen over het jaar 1982, zoals dat bedrag blijkt uit de aangiften welke met betrekking tot de in artikel 1 bedoelde werklieden aan de Rijksdienst zijn gedaan door de werkgevers die gedurende één van de eerste drie kwartalen van 1983 werklieden in dienst zullen hebben gehad.
Het bedrag van de bijdrage maakt het voorwerp uit van een debetbericht, verzonden aan de werkgevers door de Rijksdienst in de loop van de maand september 1983 en opgesteld door voornoemde Dienst op basis van de loongegevens in zijn bezit op dat ogenblik. De bijdrage is verschuldigd op 30 september 1983 en dient te worden betaald aan de Rijksdienst ten laatste op 31 oktober 1983.
Voor het jaar 1984 is de bijdrage gelijk aan 2,6 pct. van het op 108 pct. gebracht bedrag van alle lonen die bij de Rijksdienst zijn aangegeven met betrekking tot de in artikel 1 bedoelde werklieden respectievelijk voor het vierde kwartaal van 1983, het eerste, het tweede en het derde kwartaal van 1984. De bijdrage wordt per kwartaal, samen met de sociale zekerheidsbijdragen geind.
(Voor het jaar 1985 is de bijdrage gelijk aan 2,6 pct. van het op 108 pct. gebrachte bedrag van alle lonen die bij de Rijksdienst zijn aangegeven met betrekking tot de in artikel 1 bedoelde werklieden en dit respectievelijk voor het vierde kwartaal van 1984, en voor het eerste, tweede en derde kwartaal van 1985. Deze bijdrage wordt per kwartaal, samen met de sociale-zekerheidsbijdragen, geind.
Voor het jaar 1986 is de bijdrage gelijk aan 2,6 pct. van het op 108 pct. gebrachte bedrag van alle lonen die bij de Rijksdienst zijn aangegeven met betrekking tot de in artikel 1 bedoelde werklieden, en dit respectievelijk voor het vierde kwartaal van 1985, en voor het eerste, tweede en derde kwartaal van 1986. Deze bijdrage wordt per kwartaal, samen met de sociale-zekerheidsbijdragen, geind.
Deze bepalingen zullen niet van toepassing zijn indien het paritair comité voor het bouwbedrijf de overeenkomst sluit, bedoeld in artikel 23, § 3.) <W 1985-01-22/30, art. 40, 002>
(Voor het jaar 1987 is de bijdrage gelijk aan 2,6 pct. van het op 108 pct, gebrachte bedrag van alle lonen die bij de Rijksdienst zijn aangegeven met betrekking tot de in artikel 1 bedoelde werklieden, en dit respectievelijk voor het vierde kwartaal van 1987. Deze bijdrage wordt per kwartaal, samen met de sociale-zekerheidsbijdragen, geïnd.
Voor het jaar 1988 is de bijdrage gelijk aan 2,6 pct. van het op 108 pct. gebrachte bedrag van alle lonen die bij de Rijksdienst zijn aangegeven met betrekking tot de in artikel 1 bedoelde werklieden, en dit respectievelijk voor het vierde kwartaal van 1987 en voor het eerste, tweede en derde kwartaal van 1988. Deze bijdrage wordt per kwartaal, samen met de sociale-zekerheidsbijdragen, geïnd.) <KB492 1986-12-31/39, art. 2, § 1, 003>
(Voor het jaar 1989 is de bijdrage gelijk aan 2,6 pct. van het op 108 pct. gebrachte bedrag van alle lonen die bij de Rijksdienst zijn aangegeven met betrekking tot de in artikel 1 bedoelde werklieden en dit respectievelijk voor het vierde kwartaal van 1988 en voor het eerste, tweede en derde kwartaal van 1989. Deze bijdrage wordt per kwartaal, samen met de sociale zekerheidsbijdragen, geïnd.
Voor het jaar 1990 is de bijdrage gelijk aan 2,6 pct. van het op 108 pct. gebrachte bedrag van alle lonen die bij de Rijksdienst zijn aangegeven met betrekking tot de in artikel 1 bedoelde werklieden, en dit respectievelijk voor het vierde kwartaal van 1989, en voor het eerste, tweede en derde kwartaal van 1990. Deze bijdrage wordt per kwartaal, samen met de sociale zekerheidsbijdragen, geïnd.) <W 1988-12-30/31, art. 107, 004; Inwerkingtreding : 1989-01-01>
(Voor het jaar 1991 is de bijdrage gelijk aan 2,6 pct. van het op 108 pct. gebrachte bedrag van alle lonen die bij de Rijksdienst zijn aangegeven met betrekking tot de in artikel 1 bedoelde werklieden en dit respectievelijk voor het vierde kwartaal van 1990 en voor het eerste, tweede en derde kwartaal van 1991. Deze bijdrage wordt per kwartaal, samen met de sociale-zekerheidsbijdragen, geïnd.
Voor het jaar 1992 is de bijdrage gelijk aan 2,6 pct. van het op 108 pct. gebrachte bedrag van alle lonen die bij de Rijksdienst zijn aangegeven met betrekking tot de in artikel 1 bedoelde werklieden en dit respectievelijk voor het vierde kwartaal van 1991 en voor het eerste, tweede en derde kwartaal van 1992. Deze bijdrage wordt per kwartaal, samen met de sociale-zekerheidsbijdragen, geïnd.) <W 1991-07-20/31, art. 97, 007; Inwerkingtreding : 1991-08-11>
(Wanneer de Koning, op grond van artikel 2, derde lid, het recht op een aantal rustdagen vaststelt voor de jaren na 1992, (tot 2000) bepaalt Hij eveneens, bij in een Ministerraad overlegd besluit, de bijdrage alsmede de berekeningsbasis ervan. De bijdrage wordt per kwartaal samen met de sociale-zekerheidsbijdragen geïnd.) <W 1990-12-29/30, art. 167, 006; Inwerkingtreding : 1991-01-01> <W 2000-08-12/62, art. 170, 1°, 008; Inwerkingtreding : 10-09-2000>
(Voor de jaren na 2000 is de bijdrage gelijk aan 2,6 % van het op 108 % gebrachte bedrag van alle lonen die bij de Rijksdienst zijn aangegeven met betrekking tot de in artikel 1 bedoelde werklieden en respectievelijk voor het vierde kwartaal van het voorafgaande jaar, en voor het eerste, tweede en derde kwartaal van het betrokken jaar. Deze bijdrage wordt per kwartaal, samen met de sociale zekerheidsbijdragen, geïnd.) <W 2000-08-12/62, art. 170, 2°, 008; Inwerkingtreding : 10-09-2000>
De opbrengst van de bij dit besluit vastgestelde bijdrage, verminderd met de inningskosten, wordt door de Rijksdienst aan het Fonds voor bestaanszekerheid voor de arbeiders van de bouwnijverheid overge
[... 412 more characters]
```

### royal-decree-213-1983 p-20dca576856104e5d0c74265 (cited by lk-70c8b821-a27d-49c7-8788-86fe44aad10c)

```text
Art. 7.<W 2008-06-08/31, art. 63, 011; Inwerkingtreding : 26-06-2008> § 1. In de ondernemingen bedoeld in artikel 1, kunnen de grenzen van de arbeidsduur, vastgesteld bij artikel 19 van de arbeidswet van 16 maart 1971, overschreden worden [1 met 180 uren]1 per kalenderjaar gedurende de zomerperiode of een periode van intense activiteit, [3 naar rato van maximum één uur en dertig minuten per dag]3, bezoldigd tegen het normale loon.
Naar keuze van de arbeider voor het einde van de betaalperiode waarin deze uren worden gepresteerd, kunnen inhaalrustdagen toegekend worden of kan een loontoeslag van 20 % per bijkomend uur toegekend worden.
Bij ontstentenis van de in het vorige lid bedoelde keuze vóór het einde van de betaalperiode, worden inhaalrustdagen toegekend.
De toekenning van inhaalrustdagen gebeurt in onderling overleg [3 binnen de twaalf maanden]3 volgend op de periode waarin deze grenzen werden overschreden, naar rato van één rustdag per acht bijkomend gepresteerde uren. In geval er inhaalrustdagen worden toegekend, worden de bijkomend gepresteerde uren, in afwijking van de bepalingen van artikel 9 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers, betaald op het ogenblik dat de inhaalrust wordt toegekend.
[1 Voor de eerste 130 uren van de in het eerste lid bedoelde overschrijding van de grenzen van de arbeidsduur dient de werkgever vooraf het akkoord van de meerderheid van de vakbondsafvaardiging te verkrijgen. Bij ontstentenis van een vakbondsafvaardiging wordt de voorzitter van het paritair comité geïnformeerd.]1
[1 Voor de 50 uren die bovenop de eerste 130 uren bedoeld in het vorig lid gepresteerd worden, dienen de bepalingen van paragraaf 2, vierde tot zesde lid, te worden nageleefd.]1
§ 2. In afwijking van het verbod op zaterdagwerk bedoeld in artikel 4, 2°, van de wet van 6 april 1960 betreffende de uitvoering van bouwwerken en onverminderd andere bepalingen genomen krachtens een wet, die zaterdagwerk mogelijk maken, kan er in de ondernemingen bedoeld in artikel 1, op zaterdag gewerkt worden [2 gedurende 96 uren]2 per kalenderjaar per arbeider.
Naar keuze van de arbeider voor het einde van de betaalperiode waarin deze uren op zaterdag werden gepresteerd, kunnen inhaalrustdagen toegekend worden. Er wordt een loontoeslag van 50 % toegekend per uur gepresteerd op zaterdag, ongeacht of er gekozen wordt voor de toekenning van inhaalrustdagen of niet. Indien de arbeider voor de toekenning van inhaalrustdagen kiest wordt deze loontoeslag betaald op het ogenblik van het verrichten der prestaties en het normale loon, in afwijking van de bepalingen van artikel 9 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers, op het ogenblik van het nemen van de inhaalrust. Het aantal uren gepresteerd op zaterdag komt in mindering van het aantal uren bepaald in § 1, eerste lid.
De gevallen waarin op zaterdag kan gewerkt worden, zijn :
1° de werken die op geen enkel ander ogenblik kunnen uitgevoerd worden;
2° de werken waarbij de gelijktijdige uitvoering van bouwactiviteiten en andere activiteiten op dezelfde plaats risico's inhoudt voor de veiligheid en/of gezondheid van de werknemers of derden;
3° de werken die om technische redenen niet combineerbaar zijn met andere activiteiten.
Voor het werken op zaterdag is het akkoord vereist van de meerderheid van de vakbondsafvaardiging. Bij ontstentenis van een vakbondsafvaardiging, kan er op zaterdag gewerkt worden mits de werkgever een protocol van toetreding tot de regeling ondertekent samen met minstens één arbeider. Dit protocol moet medeondertekend worden door de gewestelijke vakbondssecretarissen indien aanwezig in het gewest, van wie de handtekening rechtstreeks of na tussenkomst van de lokale beroepsorganisatie wordt bekomen. De gewestelijke vakbondssecretarissen beschikken over een termijn van veertien dagen om het protocol te ondertekenen dan wel hun weigering kenbaar te maken.
In geval van weigering wordt via plaatselijk overleg getracht een verzoening te bereiken. Bij het uitblijven van een oplossing na uitputting van het plaatselijk overleg, maakt de meest gerede partij het geschil aanhangig bij het verzoeningsbureau van het paritair comité.
Het protocol van toetreding tot de regeling is geldig voor de duur van één jaar en wordt behoudens protest stilzwijgend hernieuwd.
Het werken op zaterdag gebeurt steeds op vrijwillige basis. De vrijwilligheid van de arbeider moet vastgesteld worden in een schriftelijk akkoord uiterlijk op het tijdstip van de aanvang der werkzaamheden, ondertekend door de arbeider en de werkgever. Dit schriftelijk akkoord wordt bewaard op de bouwplaats.
----------
(1)<W 2010-04-28/01, art. 113, 012; Inwerkingtreding : 20-05-2010>
(2)<W 2015-04-23/01, art. 18, 014; Inwerkingtreding : 27-04-2015>
(3)<W 2021-12-12/11, art. 2, 015; Inwerkingtreding : 20-01-2022>
```

### royal-decree-213-1983 p-e9fbc1d0454f447ff2b0bcef (context by lk-70c8b821-a27d-49c7-8788-86fe44aad10c)

```text
Art. 8.
<Opgeheven bij W 2010-04-28/01, art. 114, 012; Inwerkingtreding : 20-05-2010>
HOOFDSTUK 5. _ Bijzondere bepalingen.
```

### royal-decree-213-1983 p-260db1982738258eb4f75030 (context by lk-70c8b821-a27d-49c7-8788-86fe44aad10c)

```text
Tekst
HOOFDSTUK 1. _ Toepassingsgebied.
```

### royal-decree-213-1983 p-5ba80df940dd8236e42b830c (cited by lk-70c8b821-a27d-49c7-8788-86fe44aad10c)

```text
Artikel 1. Dit besluit is van toepassing op de werkgevers die onder het paritair comité voor het bouwbedrijf ressorteren en op de werklieden door hen tewerkgesteld.
HOOFDSTUK 2. _ Vermindering van de arbeidsduur.
```

### royal-decree-213-1983 p-6db6d9cfe8a30502780155aa (context by lk-70c8b821-a27d-49c7-8788-86fe44aad10c)

```text
Art. 2. <L 1990-12-29/30, art. 166, 006; Inwerkingtreding : 1991-01-01> De in artikel 1 bedoelde werklieden hebben voor 1983 recht op vier rustdagen en voor de jaren 1984 tot 1992 op zes rustdagen.
De Koning bepaalt, na advies van het paritair comité, de data waarop deze rustdagen in 1987, 1988, 1989, 1990, 1991 en 1992 genomen moeten worden.
De Koning kan, na advies van het paritair comité, bij een in Ministerraad overlegd besluit en onder de voorwaarden en volgens de nadere regelen die Hij bepaalt, het recht op een aantal rustdagen vaststellen voor ieder jaar na 1992 (tot 2000). <W 2000-08-12/62, art. 169, 1°, 008; Inwerkingtreding : 10-09-2000>
Hij bepaalt in voorkomend geval, na advies van het paritair comité, de data waarop deze rustdagen genomen moeten worden in het betrokken jaar.
(Voor ieder jaar na 2000, hebben de in artikel 1 bedoelde werklieden recht op zes rustdagen.
De Koning bepaalt, na advies van het paritair comité, de data waarop deze rustdagen in ieder jaar na 2000 genomen moeten worden.) <W 2000-08-12/62, art. 169, 2°, 008; Inwerkingtreding : 10-09-2000>
De in dit artikel bedoelde rustdagen zijn, wat de sociale zekerheid betreft, gelijkgesteld met arbeidsdagen.
```

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-6ba13dbf3f90aa4f3e23ad1e (context by lk-70c8b821-a27d-49c7-8788-86fe44aad10c)

```text
§ 2. De termijn voor de bekendmaking in geval van wijziging van § 2. Le délai d’avertissement en cas de changement d’horaire de
uurregeling moet ook in het arbeidsreglement van de onderneming travail doit également être repris dans le règlement de travail de
worden opgenomen. Behoudens uitzonderlijke situaties bedraagt de l’entreprise. Sauf situations exceptionnelles, le délai d’avertissement est
termijn voor de bekendmaking ten minste 24 uren vooraf. d’au moins 24 heures à l’avance.
HOOFDSTUK II. — Gewoon arbeidsregime 8 uren per dag CHAPITRE II. — Régime normal de travail 8 heures par jour
```

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-9d7c01af376eb7e157d3a945 (cited by lk-70c8b821-a27d-49c7-8788-86fe44aad10c)

```text
Art. 8. De normale wekelijkse arbeidsduur is vastgesteld op 40 uren Art. 8. La durée hebdomadaire normale du travail est fixée à
en is verdeeld over de eerste vijf dagen van de week met verplichte rust 40 heures et est répartie sur les cinq premiers jours de la semaine avec
op zaterdag en op zondag. repos obligatoire le samedi et le dimanche.
HOOFDSTUK III. — 9 uren per dag CHAPITRE III. — 9 heures par jour
Uitvoering van artikel 7 van het koninklijk besluit nr. 213 mise en œuvre de l’article 7 de l’arrêté royal n° 213
```

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-9373ad0c2cd65a353e39ed92 (context by lk-70c8b821-a27d-49c7-8788-86fe44aad10c)

```text
Art. 9. Overeenkomstig artikel 7 van het koninklijk besluit nr. 213 van Art. 9. Conformément à l’article 7 de l’arrêté royal n° 213 du
26 september 1983 kan de dagelijkse arbeidsduur worden vastgesteld 26 septembre 1983, la durée du travail peut être portée à 9 heures par
op 9 uren. jour.
```

### judicial-code-part-5-seizure-1967 p-a382efc5f2bbe466a19fedac (context by lk-7df35a1d-3368-4b4a-a707-5ecb639d1ac4)

```text
Art. 1408.<W 1993-01-14/34, art. 6, 011; Inwerkingtreding : 1993-03-02>
§ 1. Behalve op zaken, niet vatbaar voor beslag verklaard door bijzondere wetten, mag ook geen beslag worden gelegd :
1° op het nodige bed en beddegoed van de beslagene en van zijn gezin, de kleren en het linnengoed volstrekt noodzakelijk voor hun persoonlijk gebruik alsmede de meubelen nodig om deze op te bergen, [1 een wasmachine, een strijkijzer en een strijkplank]1 voor het onderhoud van het linnen, de toestellen die noodzakelijk zijn voor de verwarming van de gezinswoning, de tafel en de stoelen die voor de familie een gemeenschappelijke maaltijd mogelijk maken, alsook het vaatwerk en het huishoudgerei dat volstrekt noodzakelijk is voor het gezin, een meubel om het vaatwerk en het huishoudgerei op te bergen, een toestel om warme maaltijden te bereiden, een toestel om voedingsmiddelen te bewaren, één verlichtingstoestel per bewoonde kamer, de voorwerpen die noodzakelijk zijn voor de mindervalide gezinsleden, de voorwerpen die bestemd zijn om te worden gebruikt door de kinderen ten laste die onder hetzelfde dak wonen, de gezelschapsdieren, de voorwerpen en produkten die noodzakelijk zijn voor de lichaamsverzorging en voor het onderhoud van de vertrekken, het gereedschap dat nodig is voor het onderhoud van de tuin, een en ander met uitsluiting van de luxemeubelen en luxeartikelen;
2° [1 op de boeken en overige voorwerpen nodig voor de voortzetting van studies of voor de beroepsopleiding van de beslagene, zijn echtgenoot of wettelijk samenwonende en de kinderen ten laste van de beslagene die onder hetzelfde dak wonen; in zoverre het om toestellen en benodigdheden voor toegang tot het internet gaat, geldt de onbeslagbaarheid niet voor de betaling van de prijs van die goederen;]1
3° [1 op de goederen die de beslagene, zijn echtgenoot of wettelijk samenwonende volstrekt nodig heeft voor zijn beroep, daarin begrepen de toestellen en de benodigdheden voor toegang tot het internet, tot een totale waarde van 2500 euro, geraamd op het tijdstip van het beslag en naar keuze van de beslagene, behalve voor de betaling van de prijs van die goederen;]1
4° op de voorwerpen die dienen voor de uitoefening van de eredienst;
5° op de levensmiddelen en brandstof die de beslagene en zijn gezin voor een maand nodig hebben;
6° [1 een computer met internetverbinding en een printer in zoverre er geen enkele computer en/of printer geviseerd wordt door de bepalingen onder 2° of 3°, behalve voor de betaling van de prijs van die goederen;]1
[1 7° op de mobiele telefoon van de beslagene, zijn echtgenoot of wettelijk samenwonende en de kinderen ten laste van de beslagene die onder hetzelfde dak wonen, tot een waarde van 500 euro per telefoon, geraamd op het tijdstip van het beslag, behalve voor de betaling van de prijs van die goederen, en, indien voormeld bedrag wordt overschreden, wordt er in ieder geval ten minste één mobiele telefoon van inbeslagname vrijgesteld.]1
§ 2. De in § 1 bedoelde voorwerpen blijven voor beslag vatbaar indien zij zich op een andere plaats bevinden dan daar waar de beslagene gewoonlijk woont of werkt.
§ 3. De moeilijkheden inzake de toepassing van dit artikel worden beslecht door de beslagrechter op grond van het proces-verbaal van beslaglegging, waarin de opmerkingen van de beslagene, op straffe van verval aan de gerechtsdeurwaarder mee te delen, hetzij op het tijdstip van het beslag, hetzij binnen [1 vijftien]1 dagen na de betekening van de eerste akte van beslag, worden aangetekend.
Bij de neerlegging ter griffie van een afschrift van het proces-verbaal van beslaglegging door de gerechtsdeurwaarder of door de meest gerede partij, binnen [1 vijfentwintig]1 dagen na de overhandiging van het afschrift van dat proces-verbaal of, indien daartoe grond bestaat, van de betekening van het beslag aan de schuldenaar, bepaalt de beslagrechter dag en uur van het onderzoek en de regeling van de moeilijkheden, de schuldeiser en de schuldenaar vooraf gehoord of opgeroepen. De griffier roept de partijen op en verwittigt de instrumenterende gerechtsdeurwaarder.
De procedure kan niet worden voortgezet indien de in het vorige lid bedoelde neerlegging van het afschrift van het proces-verbaal niet heeft plaatsgehad.
De vordering schorst de [1 verdere procedure over de betwiste goederen]1, doch de goederen blijven onder beslag totdat uitspraak is gedaan.
De beslagrechter doet uitspraak bij voorrang boven alle andere zaken, zowel in aanwezigheid als bij ontstentenis van de partijen; zijn beschikking is niet vatbaar voor verzet of hoger beroep; de rechtspleging kan onmiddellijk worden hervat.
----------
(1)<W 2023-04-07/45, art. 3, 132; Inwerkingtreding : 25-06-2023>
```

### judicial-code-part-5-seizure-1967 p-909881aa5c4c86e7ca8eabb9 (cited by lk-7df35a1d-3368-4b4a-a707-5ecb639d1ac4)

```text
Art. 1409.< KB 2000-12-06/32, art. 1-3, 036; Inwerkingtreding : 01-01-2001> (Zie NOTA'S onder ARTIKEL) § 1. Bedragen uitgekeerd ter uitvoering van een arbeidsovereenkomst, een leerovereenkomst, een statuut, een abonnement, alsmede die welke worden uitgekeerd aan personen die tegen loon onder het gezag van een ander persoon arbeid verrichten buiten een arbeidsovereenkomst, [en het vakantiegeld betaald krachtens de wetgeving op de jaarlijkse vakantie] kunnen onbeperkt overgedragen of in beslag genomen worden voor het gedeelte van hun totaal bedrag boven [2 1.706 euro]2 per kalendermaand. <W 2005-12-27/31, art. 2, 054; Inwerkingtreding : 09-01-2006>
Het gedeelte van die bedragen boven [2 1.414 euro]2 en tot ten hoogste [2 1.560 euro]2 per kalendermaand, kan niet worden overgedragen of in beslag genomen voor meer dan 30 % in totaal, het gedeelte boven [2 1.560 euro]2 en tot ten hoogste [2 1.706 euro]2 per kalendermaand, kan niet worden overgedragen of in beslag genomen voor meer dan 40 % in totaal; het gedeelte boven [2 1.316 euro]2 en tot ten hoogste [2 1.414 euro]2 per kalendermaand, kan niet worden overgedragen of in beslag genomen voor meer dan een vijfde in totaal.
Het gedeelte van genoemde bedragen dat [2 1.316 euro]2 per kalendermaand niet te boven gaat, is niet vatbaar voor overdracht of beslag.
[Wanneer personen die inkomsten genieten bedoeld in het eerste lid één of meer kinderen ten laste hebben, wordt het voor beslag of overdracht vatbare bedrag, binnen de grenzen ervan, verminderd met [2 81 euro]2 per kind ten laste.] De Koning bepaalt [bij een besluit vastgesteld na overleg in de Ministerraad] wat moet verstaan worden onder kind ten laste. <W 2003-12-22/42, art. 377, 044; Inwerkingtreding : 10-01-2004> <W 2006-07-20/39, art. 15, 1°, 056; Inwerkingtreding : 30-01-2007; zie ook W 2006-07-20/39, art. 29>
[Hij bepaalt bij een besluit vastgesteld na overleg in de Ministerraad eveneens de regels voor de bewijsvoering, erin begrepen de bewijskracht en de geldigheidsduur van de bewijzen alsook de regels van rechtspleging. Daartoe kan Hij, tot 31 december 2004, wettelijke bepalingen uitvaardigen en wijzigen, zelfs inzake aangelegenheden die de Grondwet uitdrukkelijk aan de wet voorbehoudt, met uitsluiting van de aangelegenheden waarvoor de meerderheid voorgeschreven in artikel 4, derde lid, van de Grondwet wordt vereist. Vóór 1 januari 2005 dient de Koning bij de Kamer van volksvertegenwoordigers een wetsontwerp in ter bekrachtiging van de besluiten uitgevaardigd krachtens dit lid en die wettelijke bepalingen uitvaardigen of wijzigen. De besluiten die vóór 1 januari 2006 niet worden bekrachtigd hebben geen uitwerking.] <W 2003-12-22/42, art. 377, 044; Inwerkingtreding : 10-01-2004>
§ 1bis. Inkomsten uit andere activiteiten dan deze bedoeld in § 1, kunnen onbeperkt overgedragen of in beslag genomen worden, voor het gedeelte van hun totaal bedrag boven [2 1.706 euro]2 per kalendermaand.
Het gedeelte van die bedragen boven [2 1.414 euro]2 en tot ten hoogste [2 1.706 euro]2 per kalendermaand, kan niet worden overgedragen of in beslag genomen voor meer dan twee vijfde in totaal; het gedeelte boven [2 1.316 euro]2 en tot ten hoogste [2 1.414 euro]2 per kalendermaand, kan niet worden overgedragen of in beslag genomen voor meer dan een vijfde in totaal.
Het gedeelte van die bedragen dat [2 1.316 euro]2 per kalendermaand niet te boven gaat, is niet vatbaar voor overdracht of beslag.
[Wanneer personen die inkomsten genieten bedoeld in het eerste lid één of meer kinderen ten laste hebben, wordt het voor beslag of overdracht vatbare bedrag, binnen de grenzen ervan, verminderd met [2 81 euro]2 per kind ten laste.] De Koning bepaalt [bij een in Ministerraad overlegd koninklijk besluit] wat moet verstaan worden onder kind ten laste. <W 2003-12-22/42, art. 377, 044; Inwerkingtreding : 10-01-2004> <W 2006-07-20/39, art. 15, 2°, 056; Inwerkingtreding : 30-01-2007; zie ook W 2006-07-20/39, art. 29>
[Hij bepaalt bij een besluit vastgesteld na overleg in de Ministerraad eveneens de regels voor de bewijsvoering, erin begrepen de bewijskracht en de geldigheidsduur van de bewijzen alsook de regels van rechtspleging. Daartoe kan Hij, tot 31 december 2004 wettelijke bepalingen uitvaardigen en wijzigen, zelfs inzake aangelegenheden die de Grondwet uitdrukkelijk aan de wet voorbehoudt met uitsluiting van de aangelegenheden waarvoor de meerderheid voorgeschreven in artikel 4, derde lid, van de Grondwet wordt vereist. Voor 1 januari 2005 dient de Koning bij de Kamer van volksvertegenwoordigers een wetsontwerp in ter bekrachtiging van de besluiten uitgevaardigd krachtens dit lid en die wettelijke bepalingen uitvaardigen of wijzigen. De besluiten die voor 1 januari 2006 niet worden bekrachtigd hebben geen uitwerking.] <W 2003-12-22/42, art. 377, 044; Inwerkingtreding : 10-01-2004>
[1 § 1ter . De maaltijdcheques bedoeld in artikel 19bis van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders zijn niet vatbaar voor beslag of overdracht indien zij beantwoorden aan de voorwaarden van artikel 19bis , § § 2 en 3, van hetzelfde koninklijk besluit.
Deze maaltijdcheques vallen niet onder de samenvoeging waarin artikel 1411 voorziet, noch behoren zij tot de uitzonderingen bepaald in artikel 1412.]1
§ 2. Elk jaar [2 en onverminderd de toepassing van paragraaf 3]2 past de Koning de in § 1 en § 1bis bepaalde bedragen aan, rekening houdend met [2 de afgevlakte gezondheidsindex]2 van de maand november van elk jaar.
Voor de bedragen vermeld in de eerste drie leden van § 1 en § 1bis is het aanvangsindexcijfer dat van de maand [2 november 2022]2. Voor het bedrag vermeld in het vierde lid van § 1 en § 1bis is het aanvangsindexcijfer [2 dat van de maand november 2022]2.
Elke verhoging of verlaging van het indexcijfer brengt een verhoging of verlaging van de bedragen met zich mee, overeenkomstig de volgende formule : het nieuwe bedrag is gelijk aan het basisbedrag, vermenigvuldigd met het nieuwe indexcijfer en gedeeld door het aanvangsindexcijfer. Het resultaat wordt afgerond tot [3 op de hogere euro]3.
Het aldus aangepaste laatste bedrag mag evenwel nooit lager zijn dan het bedrag bepaald bij [2 artikel 14, § 1, eerste lid, van de wet van 26 mei 2002 betreffende het recht op maatschappelijke integratie, dat van kracht zal zijn op 1 januari van het jaar volgend op de aanpassing, afgerond tot [3 op de hogere euro]3]2.
[2 Voor 31]2 december van elk jaar, worden de nieuwe bedragen bekendgemaakt in het Belgisch Staatsblad. Zij worden van kracht vanaf 1 januari van het jaar volgend op hun aanpassing.
[2 § 2bis. De Koning verricht de in paragraaf 2 bedoelde aanpassing eveneens indien de stijging of daling van het indexcijfer in de loop van het jaar meer dan 5 % bedraagt ten opzichte van de laatste aanpassing.
De nieuwe bedragen worden bekendgemaakt binnen de maand die volgt op de verhoging of verlaging. Ze treden in werking vanaf de eerste dag van de maand na die waarin ze zijn bekendgemaakt in het Belgisch Staatsblad.]2
§ 3. De Koning kan bovendien de in § 1 en § 1bis bepaalde bedragen [2 bij een besluit vastgesteld na overleg in de Ministerraad]2 aanpassen, rekening houdend met de economische toestand.
```

### judicial-code-part-5-seizure-1967 p-26e1b88d6bcb31a794dc8db1 (context by lk-7df35a1d-3368-4b4a-a707-5ecb639d1ac4)

```text
[2 De nieuwe bedragen treden in werking vanaf de eerste dag van de maand na die waarin ze zijn bekendgemaakt in het Belgisch Staatsblad. Ze treden uit werking op de door de Koning bepaalde datum of, bij gebreke daarvan, op 31 december van het jaar van hun inwerkingtreding en uiterlijk één jaar na hun inwerkingtreding.
Tijdens de laatste maand waarin zij van kracht zijn, verricht de Koning de in paragraaf 2 of in deze paragraaf bedoelde aanpassing. Indien de aanpassing geschiedt op basis van paragraaf 2, houdt hij rekening met het indexcijfer van de maand die aan de aanpassing voorafgaat. De nieuwe bedragen treden in werking op de eerste dag van de maand die volgt op hun aanpassing.]2
(NOTA 1 : Aanpassing der bedragen.
Voor de aanpassingen van de bedragen 27 000 F, 29 000 F en 35 000 F vóór 01-01-2001, zie gearchiveerde versie 035. Het bedrag 32.000 F werd niet vóór 01-01-2001 aangepast ; zie B.S. 20-10-2000, p. 35374.
De bedragen 27.000 F, 29.000 F, 32.000 F, 35.000 F en 2.000 F worden respetievelijk
vanaf 01-01-2001 : 33.400 F = 827,96 EUR, 35.800 F = 887,46 EUR, 39.500 F = 979,18 EUR, 43.200 F = 1070,90 EUR en 2.100 F = 52,06 EUR; KB 2000-12-06/32, art. 1-3; Inwerkingtreding : 01-01-2001; VARIA 2000-12-16/31, art. M.
Andere aanpassingen van bedragen vermeld in artikel 1409 :
<2001-12-07/31, art. 1 tot 3; Inwerkingtreding : 01-01-2002>
<2002-12-10/33, art. 1 tot 3; Inwerkingtreding : 01-01-2003>
<2003-12-04/30, art. 1 tot 3; Inwerkingtreding : 01-01-2004>
<2004-12-09/30, art. 1 tot 3; Inwerkingtreding : 01-01-2005>
<2005-12-07/32, art. 1 tot 3; Inwerkingtreding : 01-01-2006>
<2006-12-05/31, art. 1 tot 3; Inwerkingtreding : 01-01-2007>
<KB 2007-12-11/30, art. 1 tot 3; Inwerkingtreding : 01-01-2008>
<KB 2008-12-08/30, art. 1 tot 3, Inwerkingtreding : 01-01-2009>
<KB 2009-12-03/14, art. 1 tot 3, 067; Inwerkingtreding : 01-01-2010>
<KB 2010-12-08/02, art. 1 et 2; Inwerkingtreding : 01-01-2011>
<KB 2011-12-12/07, art. 1, 2 en 3, 073; Inwerkingtreding : 01-01-2012>
<KB 2012-12-13/01, art. 1, 2 en 3, 075; Inwerkingtreding : 01-01-2013>
<KB 2013-12-15/28, art. 1 en 2, 078; Inwerkingtreding : 01-01-2014> )
```

### judicial-code-part-5-seizure-1967 p-f0e12d2f86d0b78adbeaa24c (cited by lk-7df35a1d-3368-4b4a-a707-5ecb639d1ac4)

```text
<KB 2015-12-14/03, art. 1 en 2, 092; Inwerkingtreding : 01-01-2016>
<KB 2016-12-11/02, art. 1, 2 en 3, 098; Inwerkingtreding : 01-01-2017>
<KB 2017-12-17/14, art. 1-3, 101; Inwerkingtreding : 01-01-2018>
<KB 2018-12-16/06, art. 1-3, 111; Inwerkingtreding : 01-01-2019>
<KB 2019-12-09/04, art. 1-3, 121; Inwerkingtreding : 01-01-2020>
<W 2020-12-20/02, art. 6, 124; Inwerkingtreding : 24-12-2020; Opheffing : 31-03-2021>
<KB 2021-12-17/06, art. 1-3, 127; Inwerkingtreding : 03-01-2022>
<KB 2023-12-12/05, art. 1, 136; Inwerkingtreding : 28-12-2023>
<KB 2024-12-05/09, art. 1, 140; Inwerkingtreding : 23-12-2024>
<KB 2025-12-03/02, art. 1-2, 146; Inwerkingtreding : 01-01-2026>
----------
(1)<W 2009-05-06/03, art. 12, 065; Inwerkingtreding : 29-05-2009>
(2)<W 2023-12-19/05, art. 57, 134; Inwerkingtreding : 06-01-2024>
(3)<W 2026-02-08/04, art. 55, 147; Inwerkingtreding : 26-02-2026>
```

### judicial-code-part-5-seizure-1967 p-5bdce872b04d149bcd8d86ba (context by lk-7df35a1d-3368-4b4a-a707-5ecb639d1ac4)

```text
Art. 1409bis. <ingevoegd bij W 1993-01-14/34, art. 8, Inwerkingtreding : 1993-03-02> De schuldenaar die niet beschikt over inkomsten als bedoeld in artikel 1409, kan voor hem en zijn gezin de noodzakelijke inkomsten behouden welke berekend worden overeenkomstig de artikelen 1409 (, § 1,) en 1411. <W 2000-03-24/50, art. 3, 034; Inwerkingtreding : 14-05-2000>
Iedere aanspraak van de schuldenaar, steunend op het eerste lid, wordt aan de beslagrechter voorgelegd overeenkomstig artikel 1408, § 3. Deze kan de duur beperken tijdens welke deze inkomsten van de schuldenaar niet voor beslag vatbaar zijn.
```

### judicial-code-part-5-seizure-1967 p-fc12d8b5553c0fedae2f55b9 (cited by lk-7df35a1d-3368-4b4a-a707-5ecb639d1ac4)

```text
Art. 1409ter.<W 2006-07-20/39, art. 16, 056; Inwerkingtreding : 30-01-2007; zie ook W 2006-07-20/39, art. 29> § 1. De beslagen schuldenaar die aanspraak kan maken op een verhoging van zijn inkomsten die niet vatbaar zijn voor beslag met toepassing van artikel 1409, § 1, vierde lid, of 1409, § 1bis, vierde lid, doet hiervan aangifte, afgegeven tegen ontvangstbewijs respectievelijk aan de derde-beslagene en, in afschrift, aan de beslaglegger of verzonden aan dezen bij aangetekende brief, door middel van een formulier waarvan het model bepaald is door de minister van Justitie.
Per procedure is evenwel één enkele verklaring van kind ten laste vereist, ongeacht het aantal erbij betrokken schuldeisers in elk stadium ervan.
§ 2. De verklaring zal rechtskracht hebben vanaf de maand volgend op de ontvangst ervan door de derde-beslagene voor zover deze beschikt over een termijn van tien werkdagen vóór de gewone datum van de betaling, de hoedanigheid van kind ten laste wordt vastgesteld overeenkomstig het formulier en één van de bewijsmiddelen bedoeld in artikel 1409quater en de beslagen schuldenaar op erewoord verklaart dat het kind niet beschikt over inkomsten waarvan het bedrag hoger is dan door de Koning bepaald of dat zijn inkomsten het voorwerp zijn geweest van een gemeenschappelijke belastingsaangifte.
§ 3. Iedere betwisting wordt door de beslaglegger of de beslagen schuldenaar aan de beslagrechter voorgelegd door een eenvoudige schriftelijke verklaring neergelegd ter griffie of aan de griffie verzonden. De beslaglegger en de beslagen schuldenaar worden bij gerechtsbrief opgeroepen voor de voor de rechter vastgestelde zitting.
De derde-beslagene wordt, bij gerechtsbrief, in kennis gesteld van het tussengeschil en is verplicht om, vanaf de volgende vervaldag van de betaling, het bedrag van de toegepaste vermeerdering die aanleiding geeft tot betwisting in zijn handen onbeschikbaar te maken.
Onverminderd een overeenkomst tussen de beslagen schuldenaar en de beslaglegger loopt het gevolg van de onbeschikbaarheid verder tot de kennisgeving van de beschikking over de betwisting.
De rechter doet uitspraak bij voorrang boven alle andere zaken. De beschikking is niet vatbaar voor verzet of hoger beroep. Zij wordt onmiddellijk bij gerechtsbrief ter kennis gebracht van de beslaglegger, van de beslagen schuldenaar en van de derde-beslagene.
Indien de vermeerdering niet werd toegepast door de derde-beslagene, zal de beschikking die de hoedanigheid van kind ten laste erkent rechtskracht hebben vanaf de maand volgend op de ontvangst ervan door deze voor zover hij beschikt over een termijn van tien werkdagen vóor de gewone datum van de betaling.
Indien de vermeerdering werd toegepast door de derde-beslagene en in overeenstemming met het tweede lid in zijn handen onbeschikbaar werd gemaakt, wordt het bedrag van de onbeschikbaar geworden vermeerdering al naargelang het geval gestort aan de beslagen schuldenaar of aan de beslaglegger.
In geval van een invorderingsprocedure waarbij vanaf de aanvang of in de loop van de procedure meerdere schuldeisers betrokken zijn, wordt de beschikking geacht ten aanzien van alle schuldeisers op tegenspraak te zijn gewezen.
§ 4. In geval van veranderende omstandigheden wordt de vermeerdering voor kind ten laste aangepast overeenkomstig de paragrafen 2 en 3.
Indien de beslagen schuldenaar onrechtmatig en ten onrechte de vermeerdering geniet, worden de bedragen die daarmee overeenstemmen, op grond van een beschikking gewezen overeenkomstig paragraaf 3, zonder enige beperking gereïntegreerd in het voor beslag vatbare bedrag, onverminderd de toepassing van enige andere invorderingsmaatregel.
```

### judicial-code-part-5-seizure-1967 p-75a003f886069aa348ad198f (context by lk-7df35a1d-3368-4b4a-a707-5ecb639d1ac4)

```text
Art. 1409quater.<Ingevoegd bij KB 2004-12-27/41, art. 2; Inwerkingtreding : 30-01-2007> Onverminderd andere mogelijks in te roepen bewijsmiddelen wordt de hoedanigheid van kind ten laste aangetoond ten genoege van recht op een of meer van de volgende wijzen :
een verklaring afgeleverd door een verzekeringsinstelling in het kader van de ziektekostenverzekering, waarin bepaald wordt dat het kind ten laste is van de titularis van de beslagen of overgedragen inkomsten, in de zin van de wetgeving inzake de ziektekostenverzekering;
het attest van gezinssamenstelling die de verblijfplaats van het kind vaststelt op de woonplaats van de genieter van de beslagen of overgedragen inkomsten;
de gerechtelijke beslissing of de overeenkomst die de gedeelde materiële bewaring vastelt, alsook een verklaring op erewoord dat de gerechtelijke beslissing of de overeenkomst wordt nagekomen;
de rekeninguittreksels die een geregelde storting aantonen van een bijdrage in het onderhoud voor een bedrag hoger dan de gevraagde verhoging van het niet voor beslag vatbare bedrag.
```

### judicial-code-part-5-seizure-1967 p-e2edd4ec1cadc34ff80fff5b (context by lk-7df35a1d-3368-4b4a-a707-5ecb639d1ac4)

```text
----------
(1)<W 2013-06-28/04, art. 36, 077; Inwerkingtreding : 01-08-2013>
(2)<W 2014-05-05/01, art. 18, 082; Inwerkingtreding : 01-01-2015>
(3)<W 2014-04-25/77, art. 78, 084; Inwerkingtreding : 16-06-2014>
(4)<W 2016-03-18/03, art. 90, 094; Inwerkingtreding : 01-04-2016>
(5)<KB 2018-05-15/05, art. 3,2°, 105; Inwerkingtreding : 01-01-2018>
(6)<KB 2018-09-06/13, art. 2, 109; Inwerkingtreding : 01-01-2017>
(7)<ORD 2018-12-21/35, art. 31, 112; Inwerkingtreding : 01-01-2019>
(8)<KB 22 2020-06-04/12, art. 28, 122; Inwerkingtreding : 11-03-2020>
(9)<W 2019-05-07/07, art. 9, 118; Inwerkingtreding : 01-04-2019>
(10)<W 2018-12-21/09, art. 135, 113; Inwerkingtreding : 01-01-2017>
(11)<W 2019-03-01/39, art. 11, 115; Inwerkingtreding : 21-04-2019>
(12)<W 2022-12-26/01, art. 208, 129; Inwerkingtreding : 01-01-2023>
(13)<W 2022-12-26/05, art. 13, 131; Inwerkingtreding : 09-01-2023>
(14)<ORD 2024-04-04/24, art. 200, 141; Inwerkingtreding : 01-01-2025>
(15)<ORD 2024-05-16/69, art. 192, 144; Inwerkingtreding : 01-01-2026>
```

### judicial-code-part-5-seizure-1967 p-5c2fb5b5be282664ca75eeae (cited by lk-7df35a1d-3368-4b4a-a707-5ecb639d1ac4)

```text
Art. 1411. Komen iemand tegelijk de bedragen toe bedoeld ((in de artikel 1409 en 1409bis)) en pensioenen, gelden, uitkeringen, vergoedingen, (renten of rentebijslagen) als bedoeld in artikel 1410, § 1, dan worden die bedragen samengevoegd tot bepaling van het voor overdracht of beslag vatbare gedeelte (zoals bedoeld in artikel 1409, § 1). <W 12-05-1971, art. 10> <W 1993-01-14/34, art. 10, 011; Inwerkingtreding : 1993-03-02> <W 2000-03-24/50, art. 5, 034; Inwerkingtreding : 14-05-2000>
Voor de bepaling van dat gedeelte komen genoemde bedragen eerst in aanmerking na aftrek van de afhoudingen krachtens de wettelijke bepalingen inzake belastingen en maatschappelijke zekerheid, en krachtens particuliere en collectieve overeenkomsten betreffende aanvullende voordelen van maatschappelijke zekerheid.
```

### judicial-code-part-5-seizure-1967 p-a91bc3fc6b273bd6d843e301 (context by lk-7df35a1d-3368-4b4a-a707-5ecb639d1ac4)

```text
Art. 1411bis.<Ingevoegd bij W 2005-12-27/31, art. 4; Inwerkingtreding : 01-01-2007> § 1. De beperkingen en uitsluitingen waarin de artikelen 1409, 1409bis en 1410 voorzien, zijn eveneens van toepassing op de in die artikelen bedoelde bedragen indien ze worden gecrediteerd op een zichtrekening, geopend bij een kredietinstelling als bedoeld in artikel 1 van de wet van 22 maart 1993 op het statuut van en het toezicht op de kredietinstellingen.
§ 2. De schuldenaar mag met alle wettelijke middelen bewijzen dat overeenkomstig de artikelen 1409, 1409bis en 1410 niet voor beslag of overdracht vatbare bedragen gecrediteerd werden op een zichtrekening die het voorwerp uitmaakt van beslag of overdracht.
Bedragen die de werkgever van de schuldenaar stort op een zichtrekening van de schuldenaar worden vermoed, tot anders bewezen is, gedeeltelijk onvatbaar te zijn voor beslag of overdracht overeenkomstig artikel 1409, § 1. Dit vermoeden geldt alleen bij de verhoudingen tussen de schuldenaar en zijn schuldeisers.
§ 3. De Koning bepaalt, bij een besluit vastgesteld na overleg in de Ministerraad, de nadere regels die het mogelijk maken een bijzondere code bij de in de artikelen 1409, 1409bis en 1410 bedoelde bedragen te vermelden op het ogenblik waarop deze bedragen ingeschreven worden op de creditzijde van de zichtrekening. Deze bijzondere code wordt vermeld op het uittreksel van de zichtrekening.
Deze laatste verplichting geldt niet voor inschrijvingen op de creditzijde van de zichtrekening ten gevolge van een storting in contanten, behalve in de door de Koning bepaalde gevallen en volgens de door Hem vastgelegde nadere regels.
§ 4. De opdrachtgever van de betaling op een zichtrekening van een bedrag als bedoeld in de artikelen 1409 en 1410, §§ 1, 2° tot 8°, en 2, deelt de in § 3 bedoelde code mee aan zijn financiële instelling, die hem op haar beurt meedeelt aan de kredietinstelling waarbij die zichtrekening aangehouden wordt.
§ 5. De opdrachtgever van een betaling bedoeld in § 4, die verzuimt een bijzondere code toe te kennen of die verzuimt deze mee te delen aan zijn financiële instelling waarvan sprake in § 4, wordt gestraft met [1 een straf van niveau 1, waarbij in afwijking van de artikelen 36 en 38 van het Strafwetboek de geldboete ten hoogste 40.000 euro bedraagt]1.
Het vorige lid is niet van toepassing op de opdrachtgevers van de bedragen als bedoeld bij de artikelen 1409bis en 1410, § 1, 1°.
De opdrachtgever van een betaling die frauduleus een bijzondere code toekent aan andere bedragen dan die bedoeld in de artikelen 1409, 1409bis of 1410, wordt gestraft met [1 een straf van niveau 1, waarbij in afwijking van de artikelen 36 en 38 van het Strafwetboek de geldboete ten hoogste 40.000 euro bedraagt]1.
[1 ...]1
§ 6. De opdrachtgever van een betaling die frauduleus een bijzondere code toekent aan andere bedragen dan die bedoeld in de artikelen 1409, 1409bis of 1410, en die daartoe voor de beslagrechter wordt opgeroepen, kan geheel of ten dele schuldenaar worden verklaard van de oorzaken en de kosten van het beslag of de overdracht, onverminderd schadevergoeding ten aanzien van de partij, indien daartoe grond bestaat.
----------
(1)<W 2026-03-30/01, art. 80, 148; Inwerkingtreding : 01-09-2026>
```

### judicial-code-part-5-seizure-1967 p-ea95c8ff476fccebdfd841c2 (context by lk-7df35a1d-3368-4b4a-a707-5ecb639d1ac4)

```text
Art. 1409quinquies.(Opgeheven) <W 2006-07-20/39, art. 17, 056; Inwerkingtreding : 30-01-2007; zie ook W 2006-07-20/39, art. 29>
```

### judicial-code-part-5-seizure-1967 p-6f2e0a27b7c1424efe1e5e1f (cited by lk-7df35a1d-3368-4b4a-a707-5ecb639d1ac4)

```text
Art. 1410.§ 1. Artikel 1409 (, § 1bis, § 2 en § 3,) vindt bovendien toepassing op: <W 2000-03-24/50, art. 4, 034; Inwerkingtreding : 14-05-2000>
1° (de al dan niet provisionele uitkeringen tot onderhoud, door de rechter toegewezen, alsmede de uitkeringen die na echtscheiding aan de niet schuldige echtgenoot worden toegekend; <W 09-07-1975, art. 3>
2° de (pensioenen, aanpassingsuitkeringen, [2 overgangsuitkeringen,]2 renten, rentebijslagen) of als pensioen geldende voordelen betaald krachtens een wet, een statuut of een overeenkomst; <W 12-05-1971, art. 9,1°>
(2°bis. het vakantiegeld en de aanvullende toeslag bij het vakantiegeld betaald krachtens de wetgeving betreffende het rust- en overlevingspensioen voor werknemers;) <W 2004-07-09/30, art. 300, 046; Inwerkingtreding : 25-07-2004>
3° de werkloosheidsuitkeringen en de uitkeringen betaald door fondsen voor bestaanszekerheid;
4° de uitkeringen wegens arbeidsongeschiktheid en de invaliditeitsuitkeringen betaald krachtens de wetgeving op de ziekte- en invaliditeitsverzekering of de wet van 16 juni 1960 die onder meer de maatschappelijke prestaties waarborgt ten gunste van de gewezen werknemers van Belgisch-Congo en Ruanda-Urundi en de wetgeving betreffende de overzeese sociale zekerheid;
5° de (uitkeringen, renten en toelagen) betaald krachtens de wetgeving op de vergoeding van schade uit arbeidsongevallen of beroepsziekten, of de genoemde wet van 16 juni 1960 of verzekeringsovereenkomsten aangegaan bij toepassing van de wetgeving op de overzeese sociale zekerheid, met uitzondering van het gedeelte van de uitkering bedoeld in § 2, 4°, van dit artikel; <W 12-05-1971, art.9,2°>
6° (...) <W 2005-12-27/31, art. 3, 054; Inwerkingtreding : 09-01-2006>
7° de militievergoedingen bedoeld bij de wet van 9 juli 1951;
(8° de uitkering toegekend bij onderbreking van de beroepsloopbaan.) <W 1993-01-14/34, art. 9, 1°, 011; Inwerkingtreding : 1993-03-02>
§ 2. (De volgende schuldvorderingen zijn niet vatbaar voor overdracht of beslag ten laste van de rechthebbende :) <W 1999-03-18/36, art. 3, 030; Inwerkingtreding : 08-06-1999>
1° (de gezinsbijslagen, met inbegrip van deze betaald krachtens de wetgeving betreffende de soldijtrekkende militairen;) <W 12-05-1971, art.9,3°>
2° de wezenpensioenen of -renten betaald krachtens een wet, een statuut of een overeenkomst;
3° (de tegemoetkomingen aan minder-validen;) <W 27-06-1969, art. 31, §1>
4° het gedeelte van de vergoedingen uitgekeerd krachtens de wetgeving op de vergoeding van schade uit arbeidsongevallen die 100 pct. overschrijdt en toegekend wordt aan zwaar verminkten wier toestand de hulp van een andere persoon volstrekt en (normaal vergt, evenals de bedragen toegekend voor de behoefte aan andermans hulp krachtens de wet betreffende de verplichte verzekering voor geneeskundige verzorging en uitkeringen, gecoördineerd op 14 juli 1994); <W 1999-12-24/36, art. 95, 033; Inwerkingtreding : 10-01-2000>
5° (de bedragen uit te keren :
1. aan de rechthebbende van geneeskundige verstrekkingen als tegemoetkoming ten laste van de verzekering voor geneeskundige verzorging en uitkeringen of krachtens de wet van 16 juni 1960 of de wetgeving betreffende de overzeese sociale zekerheid;
2. als kosten voor geneeskundige, heelkundige, farmaceutische en verplegingszorgen of als kosten voor prothesen en orthopedische toestellen aan een door een arbeidsongeval of een beroepsziekte getroffen persoon krachtens de wetgeving betreffende de arbeidsongevallen of de beroepsziekten.) <W 1999-03-18/36, art. 3, 030; Inwerkingtreding : 08-06-1999>
(6° de bedragen uitgekeerd als gewaarborgd inkomen voor bejaarden of als inkomensgarantie voor ouderen.) <W 2001-03-22/31, art. 3, 038; Inwerkingtreding : 01-06-2001>
7° (de bedragen uitgekeerd als bestaansminimum;) <W 07-08-1974, art. 21, §2>
```

### judicial-code-part-5-seizure-1967 p-af160afe01ed83fa1bec00df (context by lk-7df35a1d-3368-4b4a-a707-5ecb639d1ac4; excerpt; retrieve the complete passage with source.passages)

```text
(8° de bedragen uitgekeerd als maatschappelijke dienstverlening door de openbare centra voor maatschappelijk welzijn.) <W 1993-01-14/34, art. 10, 011; Inwerkingtreding : 1993-03-02>
9° [11 de financiële uitkering voorzien in hoofdstuk 3 van titel 9 van de programmawet van 26 december 2022]11;
(10° de al dan niet provisionele vergoedingen voor prothesen, medische hulpmiddelen en implantaten.) <W 2003-04-22/42, art. 2, 042; Inwerkingtreding : 29-05-2003>
(11° de bedragen bepaald in artikel 120 van de programmawet (I) van 27 december 2006 uitgekeerd als tussenkomst van het Schadeloosstellingsfonds voor asbestslachtoffers;) <W 2006-12-27/30, art. 130, 060; Inwerkingtreding : 01-04-2007>
[8 12° de kostenvergoedingen bedoeld in artikel 10 van de wet van 3 juli 2005 betreffende de rechten van vrijwilligers;]8
[10 13° de bedragen bepaald in de artikelen 15 en 16 van het koninklijk besluit nr. 22 van 4 juni 2020 tot oprichting van een Schadeloosstellingfonds voor de vrijwilligers COVID-19-slachtoffers uitgekeerd als tussenkomst van het Schadeloosstellingfonds voor de vrijwilligers COVID-19-slachtoffers;]10
[12 14° de terugbetalingen van medische zorg en de herstelpensioenen bedoeld in de wet van 18 juli 2017 betreffende de oprichting van het statuut van nationale solidariteit, de toekenning van een herstelpensioen en de terugbetaling van medische zorg ingevolge daden van terrorisme.]12
[8 De begunstigde van de in de bepaling onder 12° bedoelde kostenvergoedingen kan afstand doen van de onvatbaarheid voor beslag en van de onoverdraagbaarheid van de kostenvergoedingen.]8
§ 3. In afwijking van § 1, kan twee derde van het pensioen en van de sociale uitkeringen der personen in een ziekenhuis opgenomen op kosten van de commissies van openbare onderstand en van het speciaal onderstandsfonds, aan die instellingen worden overgedragen.
(De Koning kan de in het eerste lid bepaalde verhouding wijzigen.) <W 12-05-1971, art. 9, 5°>
§ 4. (In afwijking van de bepalingen van de §§ 1 en 2, kunnen de prestaties die ten onrechte uitgekeerd zijn uit de middelen van [9 de Rijksdienst voor Sociale Zekerheid, het Federaal agentschap voor beroepsrisico's, of van openbare of particuliere instellingen belast met de toepassing van de wetgeving betreffende het sociaal statuut van de zelfstandigen, hetzij uit de middelen die ingeschreven zijn in de begroting van de Federale Overheidsdienst Sociale Zekerheid of uit die ingeschreven in de begroting van de pensioenen met het oog op de toekenning van het gewaarborgd inkomen voor bejaarden, hetzij uit middelen dienstig voor de toekenning van het bestaansminimum of een gelijkaardige uitkering ingeschreven in de begroting van de Programmatorische federale Overheidsdienst Maatschappelijke Integratie, Armoedebestrijding en Sociale Economie ]9 of uit die ingeschreven in de begroting van de pensioenen met het oog op de toekenning van het gewaarborgd inkomen voor bejaarden, hetzij uit middelen dienstig voor de toekenning van het bestaansminimum of een gelijkaardige uitkering ingeschreven in de begroting van het ministerie van Sociale Zaken en uit die ingeschreven in de begrotingen van de openbare centra voor maatschappelijk welzijn, [3 hetzij uit de financiële middelen die aan de gemeenschappen en de gemeenschappelijke gemeenschapscommissie ter beschikking staan voor de betaling van de gezinsbijslag vanaf 1 januari 2015]3 ambtshalve teruggevorderd worden ten belope van 10 % van iedere latere prestatie die aan de debiteur van het onverschuldigde bedrag of aan zijn rechthebbenden wordt uitgekeerd. [1 Hetzelfde geldt voor de intresten op die prestaties ingeval de onterechte betaling frauduleus werd uitgekeerd.]1
Voor het bepalen van deze 10 % wordt het bedrag van die prestatie desgevallend verhoogd met de overeenkomstige prestatie die krachtens één of meerdere buitenlandse regelingen wordt genoten.
Wanneer de in het eerste, derde en vierde lid, bedoelde terugvordering, niet meer kan worden uitgevoerd door de instelling of door de uitbetalingsdienst bij gebrek aan nog te betalen prestaties, kan die terugvordering op haar verzoek ambtshalve worden uitgevoerd door een instelling of dienst die één der prestaties bedoeld in § 1, 2°, 3°, 4°, 5° en 8° verschuldigd is, ten belope van 10 % van dat bedrag.
Werd de betaling ten onrechte bedrieglijk verkregen, dan kan de ambtshalve terugvordering [1 van de onverschuldigd betaalde prestaties en intresten op die bedragen]1 slaan op het geheel van de latere prestaties van éénzelfde aard of die door dezelfde instelling of dienst worden uitgekeerd.
Werden de gezinsbijslagen ten onrechte verkregen ingevolge een nalatigheid of een verzuim van de rechthebbende of van de bijslagtrekkende, dan kan de terugvordering slaan op het geheel van de gezinsbijslag die later verschuldigd is aan dezelfde bijslagtrekkende.
Indien de debiteur of zijn rechthebbenden het bewijs leveren dat het inkomen, zoals berekend volgens de principes vastgelegd in de wet van 7 augustus 1974 tot instelling van het recht op een bestaansminimum, lager ligt of komt te liggen ingevolge de ambtshalve terugvordering dan het bedrag van het bestaansminimum naargelang de onderscheiden categorieën vastgelegd in dezelfde wet, wordt de terugvordering naargelang het geval geschorst of beperkt.
Ter verificatie van de voorgelegde stukken beschikken de instellingen over de bevoegdheid om een onderzoek naar de bestaansmiddelen te voeren.
Alle federale overheidsdiensten, alle instellingen die belast zijn met de toepassing van een wetgeving betreffende de sociale zekerheid, de arbeidsongevallen en de beroepsziekten, de openbare centra voor maatschappelijk welzijn, alsook de gerechtigden, hun lasthebbers, hun erfgenamen of rechtverkrijgenden zijn verplicht aan de instellingen en uitbetalingsdiensten, op eenvoudig verzoek, alle dienstige stukken voor te leggen.
De instelling of dienst die een voordeel uitbetaalt, voorzien in §§ 1 en 2, en met terugwerkende kracht verkregen, kan van de vervallen en nog niet uitb
[... 719 more characters]
```

### judicial-code-part-5-seizure-1967 p-cc78ab7e40943ef9b729fcf5 (context by lk-7df35a1d-3368-4b4a-a707-5ecb639d1ac4)

```text
Art. 1411quater. <Ingevoegd bij W 2005-12-27/31, art. 6; Inwerkingtreding : 01-01-2007> § 1. In geval van beslag op een zichtrekening, deelt de kredietinstelling in de in artikel 1452 bedoelde verklaring een lijst mee van de bedragen voorzien van een code die gecrediteerd zijn tijdens de periode van dertig dagen die aan de datum van het beslag voorafgaat.
In geval van overdracht van een bedrag dat op een zichtrekening gecrediteerd is, deelt de kredietinstelling bij ter post aangetekende brief aan de gerechtsdeurwaarder, de overnemer of de schuldeiser, binnen vijftien dagen vanaf de ontvangst van de kennisgeving de overdracht, het saldo op de zichtrekening mee evenals een lijst van de bedragen voorzien van een code die gecrediteerd zijn tijdens de periode van dertig dagen die de datum van de overdracht voorafgaat alsook de datum waarop die bedragen voorzien van een code gecrediteerd werden.
§ 2.
1. Indien het beslag of de overdracht werd betekend door een gerechtsdeurwaarder maakt deze de in artikel 1411ter, § 2, omschreven berekening.
Op straffe van nietigheid van het beslag of van de overdracht verstuurt de gerechtsdeurwaarder deze berekening aan de schuldenaar bij een ter post aangetekende brief met bericht van ontvangst, binnen acht dagen na de kennisgeving van de verklaring bedoeld in § 1.
Op straffe van nietigheid van het beslag of van de overdracht verstuurt hij een kopie van de berekening aan de kredietinstelling bij een ter post aangetekende brief met bericht van ontvangst, binnen acht dagen na de kennisgeving van de verklaring bedoeld in § 1. Na ontvangst ervan door de kredietinstelling kan de schuldenaar vrij beschikken over de in de berekening vermelde bedragen die niet vatbaar zijn voor beslag of overdracht.
2. Indien het beslag of de overdracht niet werd betekend door een gerechtsdeurwaarder, maakt de overnemer of de schuldeiser de in artikel 1411ter, § 2, omschreven berekening.
Op straffe van nietigheid van het beslag of van de overdracht verstuurt hij deze berekening aan de schuldenaar bij een ter post aangetekende brief met bericht van ontvangst binnen acht dagen na de kennisgeving van de verklaring bedoeld in § 1.
Op straffe van nietigheid van het beslag of van de overdracht verstuurt hij een kopie van de berekening aan de kredietinstelling bij een ter post aangetekende brief met bericht van ontvangst binnen acht dagen na de kennisgeving van de verklaring bedoeld in § 1. Na ontvangst ervan door de kredietinstelling kan de schuldenaar vrij beschikken over de in de berekening vermelde bedragen die niet vatbaar zijn voor beslag of overdracht.
3. Op straffe van nietigheid van het beslag of van de overdracht wordt bij de ter post aangetekende brief met bericht van ontvangst aan de schuldenaar, een antwoordformulier gevoegd waarvan de Koning het model bepaalt.
4. Op straffe van verval deelt de schuldenaar, binnen acht dagen vanaf de aanbieding aan zijn woonplaats van de ter post aangetekende brief met bericht van ontvangst, zijn opmerkingen op het antwoordformulier mee aan de afzender bij ter post aangetekende brief met bericht van ontvangst.
5. Op straffe van verval legt de gerechtsdeurwaarder, de schuldeiser of de overnemer, binnen vijf dagen vanaf de aanbieding aan het op het antwoordformulier vermelde adres van de ter post aangetekende brief met bericht van ontvangst die de opmerkingen van de schuldenaar bevat, ter griffie van de beslagrechter een afschrift van de berekening en van het gestandaardiseerd antwoordformulier met de opmerkingen van de schuldenaar neer.
De beslagrechter bepaalt dag en uur van het onderzoek en de regeling van de moeilijkheden, na de schuldeiser of de overnemer en de schuldenaar te hebben gehoord of opgeroepen.
De griffier roept de partijen op en verwittigt, in voorkomend geval, de instrumenterende gerechtsdeurwaarder.
De beslagrechter doet uitspraak bij voorrang boven alle andere zaken, zowel in aanwezigheid als bij ontstentenis van de partijen.
Zijn beschikking is niet vatbaar voor verzet of hoger beroep.
```

### judicial-code-part-5-seizure-1967 p-c2d1848bb1cfd535734573e9 (cited by lk-7df35a1d-3368-4b4a-a707-5ecb639d1ac4)

```text
Art. 1412. <W 1987-03-31/52, art. 87, 004; Inwerkingtreding : 06-06-1987> (De beperkingen uitsluiting waarin de artikelen 1409, 1409bis en 1410, § 1, § 2, 1° tot 7°, §3 en § 4 voorzien, zijn niet van toepassing:) <W 1993-01-14/34, art. 11, 1°, 011; Inwerkingtreding : 1993-03-02>
1° wanneer de overdracht of het beslag wordt verricht wegens de onderhoudsverplichtingen bedoeld in de artikelen 203, 203bis, 205, 206, 207, 213, 223, 301, 303, (...) 336 of 364 van het Burgerlijk Wetboek, in artikel 1280, eerste lid, van dit Wetboek of in een overeenkomst, gesloten krachtens artikel 1288 (...) van dit Wetboek; <W 2007-04-27/00, art. 39, 1°, 062; Inwerkingtreding : 01-09-2007>
2° wanneer het loon, het pensioen of de toelage moet worden uitgekeerd aan de echtgenoot of aan een andere uitkeringsgerechtigde bij toepassing van de artikelen 203ter, 221, (301, § 11) van het Burgerlijk Wetboek of van artikel 1280, vijfde lid, van dit Wetboek; <W 2007-04-27/00, art. 39, 2°, 062; Inwerkingtreding : 01-09-2007>
(3° wanneer de rechter artikel 387ter, tweede lid, van het Burgerlijk Wetboek heeft toegepast.) <W 2006-07-18/38, art. 5, 057; Inwerkingtreding : 14-09-2006>
Wanneer de bedragen die aan de (onderhoudsplichtige)verschuldigd zijn hem geheel of gedeeltelijk niet mogen worden uitgekeerd om een van de redenen in het eerste lid bedoeld, zijn die bedragen slechts vatbaar voor overdracht of beslag om een andere reden, tot beloop van het bedrag dat is vastgesteld overeenkomstig de bepalingen van dit hoofdstuk, verminderd met de bedragen die zijn overgedragen, in beslag genomen of aan de echtgenoot of de uitkeringsgerechtigde betaald, krachtens de wetsbepalingen die in het eerste lid worden genoemd. <W 1993-01-14/34, art. 11, 2°, 011; Inwerkingtreding : 1993-03-02>
```

### judicial-code-part-5-seizure-1967 p-4edc04c3564b786595d07ebd (context by lk-7df35a1d-3368-4b4a-a707-5ecb639d1ac4)

```text
Art. 1412bis. <ingevoegd bij W 1994-06-30/32, art. 1, Inwerkingtreding : 21-01-1995> § 1. De goederen die toebehoren aan de Staat, de Gewesten, de Gemeenschappen, de provincies, de gemeenten, de instellingen van openbaar nut en, in het algemeen, aan alle publiekrechtelijke rechtspersonen, zijn niet vatbaar voor beslag.
§ 2. Onverminderd het bepaalde in artikel 8, tweede lid, van de wet van 21 maart 1991 betreffende de hervorming van sommige ecomomische overheidsbedrijven, zijn echter wel vatbaar voor beslag :
1° de goederen ten aanzien waarvan de in § 1 bedoelde publiekrechtelijke rechtspersonen verklaard hebben dat ze in beslag genomen kunnen worden. Deze verklaring moet uitgaan van de bevoegde organen. Ze moet worden neergelegd op de plaatsen die door artikel 42 zijn bepaald voor de betekening van de gerechtelijke akten.
De Koning bepaalt de wijze waarop deze neerlegging geschiedt;
2° bij gebreke van een dergelijke verklaring of wanneer de tegeldemaking van de erin opgenomen goederen niet volstaat tot voldoening van de schuldeiser, de goederen die voor deze rechtspersonen kennelijk niet nuttig zijn voor de uitoefening van hun taak of voor de continuïteit van de openbare dienst.
§ 3. De in § 1 bedoelde publiekrechtlijke rechtspersonen wier goederen overeenkomstig § 2, 2°, in beslag genomen worden, kunnen verzet doen. Ze kunnen aan de beslagleggende schuldeiser andere goederen ter beslagneming aanbieden. Het aanbod is bindend voor de beslagleggende schuldeiser indien het goed op het Belgisch grondgebied gelegen is en de tegeldemaking volstaat tot voldoening van de schuldeiser.
Indien de beslagleggende schuldeiser aanvoert dat niet is voldaan aan de in het vorige lid bedoelde voorwaarden inzake de vervanging van het in beslag genomen goed, wendt de meest gerede partij zich tot de rechter onder de in artikel 1395 gestelde voorwaarden.
§ 4. Verzet kan alleen worden gedaan bij exploot te betekenen aan de beslaglegger, samen met een dagvaarding om te verschijnen voor de beslagrechter. De eis schorst de tenuitvoerlegging en moet, op straffe van verval, worden ingesteld binnen een maand te rekenen van het beslagexploot betekend aan de schuldenaar.
Het vonnis kan niet bij voorraad ten uitvoer worden gelegd. Het is niet vatbaar voor verzet.
De termijn om hoger beroep in te stellen is een maand te rekenen van de betekening van het vonnis. De rechter in hoger beroep doet uitspraak met voorrang boven alle andere zaken. Tegen een bij verstek gewezen arrest kan geen verzet worden gedaan.
```

### attachable-wage-amounts-royal-decree-2025-12-03 p-dd747a73894ef8ca9094cbd9 (context by lk-7df35a1d-3368-4b4a-a707-5ecb639d1ac4)

```text
Tekst
```

### attachable-wage-amounts-royal-decree-2025-12-03 p-3feac6f7500d37d111cf7ff5 (cited by lk-7df35a1d-3368-4b4a-a707-5ecb639d1ac4)

```text
Artikel 1. De bedragen die worden vermeld in artikel 1409, § 1, eerste tot vierde lid, en § 1bis, eerste tot vierde lid, van het Gerechtelijk Wetboek worden met de volgende formule aangepast, rekening houdend met de afgevlakte gezondheidsindex van de maand november 2025:
1.81 x 133,07/123,47 = 87,297886 EUR
2.1.316 x 133,07/123,47 = 1.418, 321212 EUR
3.1.414 x 133,07/123,47 = 1.523, 940876 EUR
4.1.560 x 133,07/123,47 = 1.681, 292622 EUR
5.1.706 x 133,07/123,47 = 1.838, 644367 EUR
```

### attachable-wage-amounts-royal-decree-2025-12-03 p-c2ed3987868894e8634e2c68 (cited by lk-7df35a1d-3368-4b4a-a707-5ecb639d1ac4)

```text
Art. 2. De bedragen vermeld in artikel 1 worden afgerond op de hogere euro als volgt:
88 EUR, 1.419 EUR, 1.524 EUR, 1.682 EUR, 1.839 EUR.
```

### attachable-wage-amounts-royal-decree-2025-12-03 p-3645b60a4be4e93aa2f1beac (context by lk-7df35a1d-3368-4b4a-a707-5ecb639d1ac4)

```text
Art. 3. De minister bevoegd voor Justitie is belast met de uitvoering van dit besluit.
```

### attachable-wage-amounts-royal-decree-2025-12-03 p-cf088cdd027ef4c683a74bc9 (cited by lk-7df35a1d-3368-4b4a-a707-5ecb639d1ac4)

```text
Parlementaire werkzaamheden
Nota{BR}(1) Overeenkomstig artikel 1409, § 2, van het Gerechtelijk Wetboek worden de nieuwe bedragen van kracht vanaf 1 januari volgend op hun aanpassing, zijnde 1 januari 2026.
```

### attachable-wage-amounts-royal-decree-2025-12-03 p-428e50feede8e1189a5a54d2 (context by lk-7df35a1d-3368-4b4a-a707-5ecb639d1ac4)

```text
Handtekening
Gegeven te Brussel, 3 december 2025.
FILIP
Van Koningswege :
De Minister van Justitie
A. VERLINDEN
```

### wage-seizure-amounts-royal-decree-2026-12-09 p-0dff0abc44776f6f7b75c740 (cited by lk-7df35a1d-3368-4b4a-a707-5ecb639d1ac4)

```text
Federale Overheidsdienst Justitie
9 DECEMBER 2026. - Koninklijk besluit tot uitvoering van artikel 1409, § 2, van het Gerechtelijk Wetboek
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op artikel 1409, § 2, van het Gerechtelijk Wetboek, ingevoegd bij de wet van 14 januari 1993 en gewijzigd bij de wet van 19 december 2023 en van 8 februari 2026;
Gelet op de wetten op de Raad van State, gecoördineerd op 12 januari 1973, inzonderheid op artikel 3, § 1, vervangen bij de wet van 4 juli 1989 en gewijzigd bij de wet van 4 augustus 1996;
Gelet op de dringende noodzakelijkheid;
Overwegende dat artikel 1409, § 2, van het Gerechtelijk Wetboek, ingevoegd bij de wet van 14 januari 1993 en gewijzigd bij de wet van 19 december 2023 en van 8 februari 2026, een formule voorschrijft voor de jaarlijkse aanpassing van de bedragen die niet voor beslag vatbaar zijn aan de afgevlakte gezondheidsindex;
Overwegende dat de formule de afgevlakte gezondheidsindex vermeldt van de maand november van het jaar waarin de aanpassing wordt verricht;
Overwegende dat de formule als aanvangsindex de afgevlakte gezondheidsindex van de maand november 2022 (basisjaar 2013=100) hanteert;
Overwegende de conversiecoëfficiënten gepubliceerd op 27 november 2026 door de Federale overheidsdienst Economie;
Overwegende dat artikel 1409, § 2, van het Gerechtelijk Wetboek voorschrijft dat de aangepaste bedragen die niet in beslag mogen worden genomen voor 31 december van elk jaar in het Belgisch Staatsblad worden bekendgemaakt;
Overwegende derhalve dat dit besluit zo spoedig mogelijk moet worden genomen en bekendgemaakt;
Overwegende de wet van 26 mei 2002 betreffende het recht op maatschappelijke integratie, inzonderheid op artikel 14, § 1;
Overwegende dat overeenkomstig artikel 1409, § 2, van het Gerechtelijk Wetboek de nieuwe bedragen van kracht worden vanaf 1 januari volgend op hun aanpassing, zijnde 1 januari 2027;
Op de voordracht van de Minister van Justitie,
Hebben Wij besloten en besluiten Wij :
```

### wage-seizure-amounts-royal-decree-2026-12-09 p-71d6d8441780414e81ba8cf5 (cited by lk-7df35a1d-3368-4b4a-a707-5ecb639d1ac4)

```text
Artikel 1. De bedragen die worden vermeld in artikel 1409, § 1, eerste tot vierde lid, en § 1bis, eerste tot vierde lid, van het Gerechtelijk Wetboek worden met de volgende formule aangepast, rekening houdend met de afgevlakte gezondheidsindex van de maand november 2026:
1. 81 x 138,62/123;47 = 90,938852 EUR
2. 1.316 x 138,62/123,47 = 1.477,475662 EUR
3. 1.414 x 138,62/123,47 = 1.587,500445 EUR
4. 1.560 x 138,62/123,47 = 1.751,414919 EUR
5. 1.706 x 136,62/123,47 = 1.915,329392 EUR
```

### wage-seizure-amounts-royal-decree-2026-12-09 p-9bb49e9a79604ba3229b7452 (cited by lk-7df35a1d-3368-4b4a-a707-5ecb639d1ac4)

```text
Art. 2. De bedragen vermeld in artikel 1 worden afgerond op de hogere euro als volgt:
91 EUR, 1.478 EUR, 1.588 EUR, 1.752 EUR, 1.916 EUR.
```

### wage-seizure-amounts-royal-decree-2026-12-09 p-475aca67bda4801a7cec0ac1 (cited by lk-7df35a1d-3368-4b4a-a707-5ecb639d1ac4)

```text
Art. 3. De minister bevoegd voor Justitie is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 9 december 2026.
FILIP
Van Koningswege :
De Minister van Justitie,
A.VERLINDEN
Bericht over de indexering van de bedragen vermeld in artikel 1, vierde lid, van het koninklijk besluit van 27 december 2004 ter uitvoering van artikel 1409, § 1, vierde lid, en 1409, § 1bis, vierde lid, van het Gerechtelijk Wetboek inzake de beperking van de inbeslagneming wanneer er kinderen ten laste zijn
Overeenkomstig artikel 1, vijfde tot achtste lid, van het koninklijk besluit van 27 december 2004 ter uitvoering van artikel 1409, § 1, vierde lid, en 1409, § 1bis, vierde lid, van het Gerechtelijk Wetboek inzake de beperking van de inbeslagneming wanneer er kinderen ten laste zijn, vervangen bij het koninklijk besluit van 23 november 2006, worden de bedragen vermeld in artikel 1, vierde lid, van voormeld koninklijk besluit aangepast met de volgende formule, rekening houdend met de prijsindex die daartoe berekend en benoemd wordt van de maand oktober 2026;
Overwegende dat de formule als aanvangsindex de afgevlakte gezondheidsindex van de maand oktober 2006 (basisjaar 2004=100) hanteert;
Overwegende de conversiecoëfficiënten gepubliceerd door de Federale overheidsdienst Economie;
a) 2,610 x 166,55/104,32 = 4.166,943060 EUR
b) 3.770 x 166,55/104,32 = 6.018,917753 EUR
c) 4.780 x 166,55/104,32 = 7.631,412960 EUR
Deze bedragen worden afgerond op de hogere euro als volgt: 4.167 EUR, 6.019 EUR en 7.632 EUR.
Dit bericht heeft uitwerking met ingang van 1 december 2026. De nieuwe bedragen worden van kracht vanaf 1 januari 2027.
```

### wage-seizure-amounts-royal-decree-2026-12-09 p-745798df6049aa96cd7e1ff1 (context by lk-7df35a1d-3368-4b4a-a707-5ecb639d1ac4)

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
Belgisch Staatsblad
Inhoudstafel van 17 december 2026
Numac : 2026009383
2026009383
```

### wage-seizure-amounts-royal-decree-2026-12-09 p-cf77055152ef42e822494be7 (context by lk-7df35a1d-3368-4b4a-a707-5ecb639d1ac4)

```text
Links :
https://www.ejustice.just.fgov.be/eli/besluit/2026/12/09/2026009383/staatsblad Link kopiëren
Beeld van het Belgisch Staatsblad (pdf) van 17 december 2026
JUSTEL - Geconsolideerde wetgeving
```

### judicial-code-part-5-seizure-1967 p-4a1cfe32fbc709e52ef3c59d (context by lk-7df35a1d-3368-4b4a-a707-5ecb639d1ac4)

```text
Art. 1675/6.<Ingevoegd bij W 1998-07-05/57, art. 2, Inwerkingtreding : 01-01-1999> § 1. [2 De rechter onderzoekt de vordering. Hij kan te dien einde de verzoeker in raadkamer oproepen.
Binnen de acht dagen na de neerlegging van het verzoekschrift, na de zitting in raadkamer, of na neerlegging van het vervolledigde verzoekschrift overeenkomstig artikel 1675/4, § 3, doet de rechter uitspraak over de toelaatbaarheid van de vordering.]2
§ 2 Als de rechter het verzoek toelaatbaar acht, stelt hij in zijn beschikking, met diens akkoord, een schuldbemiddelaar aan en, in voorkomend geval, een gerechtsdeurwaarder en/of een notaris.
§ 3. In zijn beschikking doet de rechter ambtshalve uitspraak over de eventuele toekenning van volledige of gedeeltelijke rechtsbijstand.
§ 4. [1 [2 De griffie voert de beschikking van toelaatbaarheid in het register bedoeld in artikel 1675/20 in, en deelt deze beschikking mee aan de griffies [3 van de rechtbanken en van de hoven]3 waarbij de in artikel 1675/5 bedoelde procedures aanhangig zijn gemaakt.]2]1
----------
(1)<W 2010-04-06/20, art. 3, 070; Inwerkingtreding : 03-05-2010>
(2)<W 2019-05-05/19, art. 36, 117; Inwerkingtreding : 01-01-2023>
(3)<W 2023-12-19/05, art. 65, 134; Inwerkingtreding : 06-01-2024>
```

### judicial-code-part-5-seizure-1967 p-a6f2804a015898004e0124fe (cited by lk-7df35a1d-3368-4b4a-a707-5ecb639d1ac4)

```text
Art. 1675/7.<Ingevoegd bij W 1998-07-05/57, art. 2, Inwerkingtreding : 01-01-1999> § 1. Onverminderd de toepassing van § 3, doet de beschikking van toelaatbaarheid een toestand van samenloop ontstaan tussen de schuldeisers en heeft de opschorting van de loop van de interesten en de onbeschikbaarheid van het vermogen van de verzoeker tot gevolg.
Tot de boedel behoren alle goederen van de verzoeker op het ogenblik van de beschikking, alsmede de goederen die hij tijdens de uitvoering van de collectieve aanzuiveringsregeling verkrijgt.
(De gevolgen van de overdrachten van schuldvordering worden geschorst tot het einde, de verwerping of de herroeping van de aanzuiveringsregeling. Op dezelfde wijze, behalve in geval van tegeldemaking van het vermogen, worden de gevolgen van de zakelijke zekerheden en van de voorrechten geschorst tot het einde, de verwerping of de herroeping van de aanzuiveringsregeling.) <W 2005-12-13/35, art. 7, 051; Inwerkingtreding : 31-12-2005>
§ 2. [2 Alle middelen van tenuitvoerlegging die strekken tot de betaling van een geldsom worden geschorst. Hetzelfde geldt voor de beslagen die vóór de beschikking van toelaatbaarheid gelegd werden. Deze laatste behouden evenwel hun bewarend karakter.
Echter, indien de dag van de gedwongen verkoop van de in beslag genomen roerende goederen reeds vóór de beschikking van toelaatbaarheid was bepaald en door aanplakking bekendgemaakt, geschiedt deze verkoop voor rekening van de boedel. Indien het belang van de boedel zulks vereist, kan de arbeidsrechtbank, op verzoek van de schuldenaar of de schuldbemiddelaar die handelt in het kader van een gerechtelijke aanzuiveringsregeling, uitstel of afstel van de verkoop toestaan.
Indien voorafgaand aan deze beschikking van toelaatbaarheid, de beschikking gewezen overeenkomstig de artikelen 1580, 1580bis en 1580ter, niet langer vatbaar is voor het verzet bedoeld in de artikelen 1033 en 1034, kunnen de verkoopverrichtingen na uitvoerend onroerend beslag eveneens voor rekening van de boedel worden voortgezet. Indien het belang van de boedel zulks vereist, kan de arbeidsrechtbank, op verzoek van de schuldenaar of de schuldbemiddelaar die handelt in het kader van een gerechtelijke aanzuiveringsregeling en na oproeping van de ingeschreven hypothecaire [4 schuldeisers, de ingeschreven bevoorrechte schuldeisers, desgevallend de in het Pandregister geregistreerde schuldeisers, de beslagleggende schuldeiser en de schuldeisers die een vordering ingesteld krachtens artikel 5.243 van het Burgerlijk Wetboek hebben laten kantmelden]4, ten minste acht dagen voor de zitting bij gerechtsbrief, uitstel of afstel van de verkoop toestaan. De schuldenaar of de schuldbemiddelaar dient de notaris belast met de verkoop van het goed schriftelijk te informeren van zijn verzoek tot uitstel of afstel. Dit verzoek tot uitstel of afstel van de verkoop is niet langer ontvankelijk na aanmaning aan de schuldenaar die plaatsvindt overeenkomstig artikel 1582.
In geval van beslag gevoerd tegen meerdere schuldenaars waarvan slechts één tot de collectieve schuldenregeling werd toegelaten, wordt de gedwongen verkoop van de roerende of onroerende goederen voortgezet overeenkomstig de regels van het roerend of onroerend beslag. Na betaling van de hypothecaire en bijzonder bevoorrechte schuldeisers, stort de notaris desgevallend het saldo van het gedeelte van de verkoopprijs dat aan de schuldenaar toekomt, aan de schuldbemiddelaar. Deze storting is bevrijdend net zoals de storting gedaan door de koper overeenkomstig artikel 1641.
Ten aanzien van personen die zich persoonlijk [4 zeker]4 hebben gesteld voor een schuld van de schuldenaar, worden de middelen van tenuitvoerlegging geschorst tot de homologatie van de minnelijke aanzuiveringsregeling, tot de neerlegging van het in artikel 1675/11, § 1, bedoelde proces-verbaal of tot de verwerping van de aanzuiveringsregeling. Ten aanzien van personen die de in artikel 1675/16bis, § 2, bedoelde verklaring hebben neergelegd, worden de uitvoeringsmaatregelen geschorst tot de rechter uitspraak heeft gedaan over de bevrijding.]2
[3 § 2bis. De beschikking van toelaatbaarheid brengt van rechtswege de schrapping [4 mee]4 van de vorderingen ingediend op basis van de procedure bedoeld in artikel 1675/5.]3
§ 3. De beschikking van toelaatbaarheid houdt voor de verzoeker het verbod in om, behoudens toestemming van de rechter :
- enige daad te stellen die een normaal vermogensbeheer te buiten gaat;
- enige daad te stellen die een schuldeiser zou bevoordelen, behoudens de betaling van een onderhoudsschuld voor zover deze geen achterstallen betreft;
- zijn onvermogen te vergroten.
§ 4. De gevolgen van de beschikking van toelaatbaarheid lopen verder, onder voorbehoud van de bepalingen van de aanzuiveringsregeling, tot de verwerping, het einde of de herroeping van de aanzuiveringsregeling.
§ 5. Onverminderd de toepassing van artikel 1675/15 is iedere daad gesteld door de schuldenaar in weerwil van de gevolgen verbonden aan de beschikking van toelaatbaarheid niet tegenwerpbaar aan de schuldeisers.
§ 6. De gevolgen van de beschikking van toelaatbaarheid vangen aan de eerste dag die volgt op het opmaken van het bericht van collectieve schuldenregeling bedoeld in [3 1390quater]3.
(NOTA : op een datum vastgesteld door de Koning zal § 6 zo zijn :
§ 6. (De gevolgen van de beschikking van toelaatbaarheid vangen aan de eerste dag die volgt op de ontvangst in het bestand van berichten van het bericht van collectieve schuldenregeling als bedoeld in artikel 1390quater.) <W 2000-05-29/36, art. 24, 035; Inwerkingtreding : 29-01-2011>)
----------
(1)<W 2017-08-11/14, art. 50, 102; Inwerkingtreding : 01-05-2018>
```

### judicial-code-part-5-seizure-1967 p-714c3087d9d05bc27e035e78 (context by lk-7df35a1d-3368-4b4a-a707-5ecb639d1ac4)

```text
(2)<W 2018-04-15/14, art. 3, 103; Inwerkingtreding : 01-05-2018>
(3)<W 2019-05-05/19, art. 37, 117; Inwerkingtreding : 01-01-2023>
(4)<W 2023-12-19/05, art. 66, 134; Inwerkingtreding : 06-01-2024>
```

### judicial-code-part-5-seizure-1967 p-ea3a503e609f19841ab32620 (context by lk-7df35a1d-3368-4b4a-a707-5ecb639d1ac4)

```text
Art. 1675/8bis.[1 In geval van niet-toelaatbaarheid, geeft de griffier binnen de drie dagen [2 na de uitspraak]2 kennis van de beschikking aan de verzoeker en aan zijn echtgenoot of wettelijk samenwonende, onder toevoeging van de tekst van artikel 1675/16ter en, in voorkomend geval, aan zijn raadsman.]1
----------
(1)<Ingevoegd bij W 2019-05-05/19, art. 39, 117; Inwerkingtreding : 01-01-2023>
(2)<W 2023-12-19/05, art. 67, 134; Inwerkingtreding : 06-01-2024>
```

### judicial-code-part-5-seizure-1967 p-968afc9bcc06a47fb3e40ceb (cited by lk-7df35a1d-3368-4b4a-a707-5ecb639d1ac4)

```text
Art. 1675/9.<Ingevoegd bij W 1998-07-05/57, art. 2, Inwerkingtreding : 01-01-1999> § 1. [7 Uiterlijk vijf dagen na de uitspraak van de beschikking van toelaatbaarheid moet de griffier deze ter kennis brengen van:
1° de verzoeker en zijn echtgenoot of de wettelijk samenwonende, onder toevoeging van de tekst van artikel 1675/7 en, in voorkomend geval, aan zijn raadsman;
2° de schuldeisers en de personen die een persoonlijke zekerheid hebben gesteld onder toevoeging van de tekst van paragraaf 2 van dit artikel, alsook van de tekst van artikel 1675/7 en, in voorkomend geval, van een formulier van aangifte van schuldvordering;
3° de schuldbemiddelaar;
4° de betrokken schuldenaars onder toevoeging van de tekst van artikel 1675/7. Zij worden ervan op de hoogte gebracht dat iedere betaling, vanaf ontvangst van de beschikking, op een door de schuldbemiddelaar daartoe geopende rekening moet worden gestort, waarop alle betalingen aan de verzoeker worden gestort. De schuldbemiddelaar stelt de verzoeker in staat doorlopend te worden geïnformeerd over de rekening, de verrichtingen erop en het saldo ervan.
De griffie deelt zowel de nadere regels van inschrijving in het register bedoeld in artikel 1675/20 als de tekst van artikel 1675/15bis, § 1, mee.]7
[4 § 1bis. [7 ...]7]4
§ 2. [4 De aangifte van schuldvordering moet uiterlijk een maand na kennisgeving van de beschikking van toelaatbaarheid aan de schuldbemiddelaar worden meegedeeld [8 ...]8.]4 [5 Indien de schuldenaar en de schuldeiser in twee verschillende Staten binnen de Europese Unie verblijven is deze termijn drie maanden; verblijven zij in twee verschillende Staten buiten de Europese Unie, dan is de termijn vijf maanden.]5
Die aangifte omschrijft de aard van de schuldvordering alsmede de verantwoording ervan, het bedrag ervan in hoofdsom, interesten en kosten, de eventuele redenen van voorrang, alsook de procedures waartoe ze aanleiding kan geven.
(§ 3. [4 Wanneer een schuldeiser geen aangifte van schuldvordering doet binnen de termijn bedoeld in paragraaf 2, eerste lid, deelt de schuldbemiddelaar hem mee dat hij over een laatste termijn van vijftien dagen beschikt, te rekenen vanaf ontvangst van deze mededeling, om alsnog aangifte te doen. [5 Indien de schuldenaar en de schuldeiser in twee verschillende Staten binnen de Europese Unie verblijven, is deze termijn dertig dagen; verblijven zij in twee verschillende Staten buiten de Europese Unie, dan is deze termijn vijfenvijftig dagen.]5 Wanneer de aangifte niet wordt meegedeeld binnen deze termijn, wordt de betreffende schuldeiser geacht afstand te doen van zijn schuldvordering. In dat geval verliest de schuldeiser zijn recht om zich te verhalen op de schuldenaar en de personen die voor hem een persoonlijke zekerheid hebben gesteld. Hij herwint dit recht in geval van afwijzing of herroeping van de aanzuiveringsregeling.
De tekst van dit artikel en van de [9 kennisgeving bedoeld in paragraaf 1]9 wordt gevoegd bij de mededeling bedoeld in het eerste lid.]4) <W 2005-12-13/35, art. 9, 051; Inwerkingtreding : 31-12-2005>
§ 4. [2 De schuldbemiddelaar stelt, uit de bedragen die hij met toepassing van § 1, 4°, ontvangt, een leefgeld ter beschikking van de verzoeker dat [6 tenminste]6 gelijk is aan het bedrag dat met toepassing van de artikelen [7 1409 tot 1412]7 wordt beschermd. Met de uitdrukkelijke schriftelijke instemming van de verzoeker mag dit leefgeld tijdelijk worden verminderd, maar moet het altijd hoger zijn, zowel in de minnelijke als in de gerechtelijke aanzuiveringsregeling, dan de in artikel 14 van de wet van 26 mei 2002 betreffende het recht op maatschappelijke integratie bedoelde bedragen, vermeerderd met de som van de in artikel 1410, § 2, 1°, bedoelde bedragen.]2
----------
(1)<W 2010-04-06/20, art. 5, 070; Inwerkingtreding : 03-05-2010>
(2)<W 2012-03-26/01, art. 2, 074; Inwerkingtreding : 23-04-2012>
(3)<W 2013-01-14/16, art. 80, 076; Inwerkingtreding : 01-09-2013>
(4)<W 2019-05-05/19, art. 40, 117; Inwerkingtreding : 01-01-2023>
(5)<W 2022-12-26/05, art. 15, 131; Inwerkingtreding : 09-01-2023>
(6)<W 2023-12-19/05, art. 68, 134; Inwerkingtreding : 06-01-2024>
(7)<W 2019-05-05/19, art. 117, 131; Inwerkingtreding : 08-11-2023>
```

### judicial-code-part-5-seizure-1967 p-0fadd5916d96008c3ec0dd8d (context by lk-7df35a1d-3368-4b4a-a707-5ecb639d1ac4)

```text
(8)<W 2024-05-15/03, art. 77, 138; Inwerkingtreding : 07-06-2024>
(9)<W 2026-02-08/04, art. 56, 147; Inwerkingtreding : 26-02-2026>
Afdeling 3. - Minnelijke aanzuiveringsregeling. <Ingevoegd bij W 1998-07-05/57, art. 2, Inwerkingtreding : 01-01-1999>
```

### economic-law-code-2013 p-27baa1cffeed00317cdfa227 (context by lk-7df35a1d-3368-4b4a-a707-5ecb639d1ac4)

```text
Art. VII.147.[1 � 1. [2 Koppelverkoop is verboden. Het is de kredietgever en de kredietbemiddelaar eveneens verboden om de consument te verplichten in het raam van het sluiten van een kredietovereenkomst, een andere overeenkomst te ondertekenen bij de kredietgever, de kredietbemiddelaar of een door hen aangewezen derde, tenzij het een gebundelde verkoop betreft.]2
[3 � 1/1. De voorwaardelijke vermindering op de kost van het krediet, en in het bijzonder op de debetrentevoet, toegekend in het raam van een gebundelde verkoop is enkel toegestaan voor een van de verzekeringen bedoeld in artikel VII.146, � 1, tweede lid, zonder dat het noodzakelijk een aangehecht contract moet zijn, en voor een betaalrekening als bedoeld in artikel I.9, 8�.
De voorwaardelijke vermindering wordt voor elke voorwaarde afzonderlijk aangeboden en in de kredietovereenkomst vastgelegd.
De kredietgever of, in voorkomend geval, de kredietbemiddelaar mag de consument geen bemiddelaar voor de aangeduide dienstverlener opleggen om de voorwaardelijke vermindering van een gebundelde verkoop bij het sluiten van de kredietovereenkomst te kunnen behouden.
In het raam van een voorwaardelijke vermindering is de kredietgever verplicht het verlaagde tarief van de kredietovereenkomst zonder extra kosten te handhaven indien de consument gebruik maakt van zijn recht om te veranderen naar een dienstverlener van zijn keuze:
1� na het eerste derde deel van de duur van de kredietovereenkomst;
2� voor het eerste derde deel van de duur van de kredietovereenkomst, indien gedurende die periode:
a) de verzekeraar een tariefverhoging toepast, met dien verstande dat de toepassing van de ABEX-index op de verzekerde waarde geen tariefverhoging vormt in de betekenis van deze bepaling;
b) de verzekering bedoeld in het eerste lid is opgezegd nadat een schadegeval is ontstaan;
c) de consument de kaderovereenkomst van zijn betaalrekening, die deel uitmaakt van de gebundelde verkoop die recht geeft op een voorwaardelijke vermindering, be�indigt in het raam van een overstapdienst betaalrekeningen als bepaald in boek VII, titel 3, hoofdstuk 9/1.
De duur van de kredietovereenkomst in het vierde lid betreft de oorspronkelijk overeengekomen duur vanaf de ondertekening van de kredietovereenkomst.
De consument handhaaft de domicili�ring die de betaling van de termijnbedragen op de vervaldata van zijn kredietovereenkomst waarborgt indien dit een voorwaarde is van de kredietovereenkomst.
De kredietovereenkomst vermeldt vanaf wanneer de consument kan veranderen van dienstverlener van elke verzekering en van de betaalrekening die deel uitmaakt van de gebundelde verkoop bedoeld in het vierde lid, met behoud van het verlaagde tarief.
De kredietgever is gehouden de consument tijdens de duur van de kredietovereenkomst de exacte datum van het eerste derde deel van de duur van de kredietovereenkomst bedoeld in het vierde lid mee te delen op diens eenvoudig verzoek.
De vermelding in het zevende lid en de plicht van de kredietgever in het achtste lid staan duidelijk en beknopt in de buurt van het verlaagde tarief bedoeld in het vierde lid.]3
[2 � 1/2. Indien de kredietgever, of, in voorkomend geval, de kredietbemiddelaar, het afsluiten van een nevendienst of een aangehecht contract bedingt, is hij gehouden de door de consument voorgestelde dienstverlener, die verschillend is van de dienstverlener die werd verkozen door de kredietgever, te aanvaarden, indien die een gelijkwaardige nevendienst aanbiedt of, in voorkomend geval, een gelijkwaardig aangehecht contract aanbiedt voor eenzelfde of een lagere prijs. De kredietgever stelt de consument zo spoedig mogelijk en uiterlijk binnen dertig kalenderdagen na ontvangst van het verzoek van de consument op een duurzame drager in kennis van zijn besluit tot aanvaarding of weigering van de dienstverlener, voorgesteld door de consument. Elke beslissing tot weigering door de kredietgever van de dienstverlener, voorgesteld door de consument, is expliciet en omvat de volledige motivering van de weigering alsook, in voorkomend geval, de ontbrekende informatie en garanties. De bewijslast dat de consument de vrije keuze heeft gehad met betrekking tot het sluiten van ieder nevendienstovereenkomst, die bijkomend met de kredietovereenkomst wordt gesloten, komt toe aan de kredietgever en de kredietbemiddelaar.]2
� 2. Het is de kredietgever en de kredietbemiddelaar eveneens verboden om bij het sluiten van een kredietovereenkomst, van de consument te bedingen om het ontleende kapitaal, geheel of gedeeltelijk, in pand te geven, of om het, geheel of gedeeltelijk, te bestemmen als deposito of voor de aankoop van effecten of andere financi�le instrumenten.]1
----------
(1)<W 2016-04-22/01, art. 24, 038; Inwerkingtreding : 01-12-2016>
(2)<W 2023-11-05/07, art. 21, 123; Inwerkingtreding : 01-06-2024>
```

### economic-law-code-2013 p-fcc6e0a24c80aca99337e212 (cited by lk-7df35a1d-3368-4b4a-a707-5ecb639d1ac4)

```text
(3)<W 2024-05-03/21, art. 18, 135; Inwerkingtreding : 01-06-2024>
Onderafdeling 4. - [1 Ongeoorloofde waarborgen]1
----------
(1)<W 2016-04-22/01, art. 24, 038; Inwerkingtreding : 01-12-2016>
Art. VII.147/1. [1 In het raam van een kredietovereenkomst is het de consument, of, desgevallend, de steller van een zekerheid verboden, op een wisselbrief of orderbriefje de betaling te beloven of te waarborgen van de verbintenissen die hij naar aanleiding van een kredietovereenkomst heeft aangegaan. Het is eveneens verboden een cheque te laten ondertekenen als zekerheid van de volledige of gedeeltelijke terugbetaling van het verschuldigde bedrag.]1
----------
(1)<W 2016-04-22/01, art. 24, 038; Inwerkingtreding : 01-12-2016>
Art. VII.147/2.[1 � 1. Elke afstand van rechten betreffende de bedragen bepaald [2 in de artikelen 1409, 1409bis en 1410, � 1, van het Gerechtelijk Wetboek]2, gedaan in het raam van een kredietovereenkomst beheerst door dit boek, is onderworpen aan de bepalingen van de artikelen 27 tot 35, met uitzondering van artikel 34, van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers en kan slechts uitgevoerd en aangewend worden tot beloop van de op de dag van de kennisgeving van de overdracht krachtens de kredietovereenkomst opeisbare bedragen.
� 2. De inkomsten of het loon van de minderjarigen, ontvoogd of niet, zijn niet vatbaar voor overdracht en beslag uit hoofde van kredietovereenkomsten.]1
----------
(1)<W 2016-04-22/01, art. 24, 038; Inwerkingtreding : 01-12-2016>
(2)<W 2018-07-30/47, art. 15, 065; Inwerkingtreding : 15-09-2018>
Afdeling 6. - [1 Uitvoering van de kredietovereenkomst]1
----------
(1)<W 2016-04-22/01, art. 24, 038; Inwerkingtreding : 01-12-2016>
Onderafdeling 1. - [1 Terbeschikkingstelling van het kredietbedrag]1
----------
(1)<W 2016-04-22/01, art. 24, 038; Inwerkingtreding : 01-12-2016>
Art. VII.147/3. [1 � 1. Zolang de kredietovereenkomst niet door alle partijen is ondertekend, mag geen betaling worden gedaan, noch door de kredietgever aan de consument of voor diens rekening, noch door de consument aan de kredietgever, tenzij het schattingskosten betreft.
Behoudens andersluidend beding in de kredietovereenkomst stelt de kredietgever het kredietbedrag met een overschrijving onmiddellijk ter beschikking op de rekening van de consument of op de rekening van een door de consument aangewezen derde of met een cheque.
```

### economic-law-code-2013 p-11ed90fade99ee01dc70fd89 (context by lk-7df35a1d-3368-4b4a-a707-5ecb639d1ac4)

```text
Het kredietbedrag noch het kapitaal mag aan een index gekoppeld worden.
De terbeschikkingstelling van het kredietbedrag in baar geld of contant kan slechts geschieden in de gevallen aangeduid door de Koning bij een besluit vastgesteld na overleg in de Ministerraad, rekening houdend met het kredietbedrag, het soort krediet, het oogmerk en het tijdstip van het sluiten van de kredietovereenkomst.
� 2. Voor de gelden die de kredietgever aan de kredietbemiddelaar heeft overgemaakt ter uitvoering van de kredietovereenkomst, blijft hij instaan tot deze volledig zijn ter beschikking gesteld van de consument of aan een door de consument aangewezen derde.]1
----------
(1)<W 2016-04-22/01, art. 24, 038; Inwerkingtreding : 01-12-2016>
Onderafdeling 2. - [1 Financiering van goederen en diensten]1
----------
(1)<W 2016-04-22/01, art. 24, 038; Inwerkingtreding : 01-12-2016>
Art. VII.147/4. [1 De bepalingen van deze onderafdeling hebben betrekking op de hypothecaire kredieten met een roerende bestemming.]1
----------
(1)<W 2016-04-22/01, art. 24, 038; Inwerkingtreding : 01-12-2016>
Art. VII.147/5.[1 Wanneer het gefinancierde goed of de gefinancierde dienstverlening in de kredietovereenkomst wordt vermeld, of wanneer het bedrag van de kredietovereenkomst rechtstreeks door de kredietgever aan de verkoper of de dienstverlener wordt gestort, krijgen de verplichtingen van de consument slechts uitwerking vanaf de levering van het goed of de verlening van de dienst, ingeval van een verkoop of dienstverlening met opeenvolgende uitvoeringen, krijgen de verplichtingen uitwerking vanaf de aanvang van de leveringen van het goed of de verlening van de dienst en houden ze op te werken wanneer deze onderbroken worden, tenzij de consument zelf het kredietbedrag ontvangt en de identiteit van de verkoper of de dienstverlener niet gekend is door de kredietgever.
Het kredietbedrag mag pas aan de verkoper of de dienstverlener overgemaakt worden na kennisgeving aan de kredietgever van de levering van het goed of de verlening van de dienst.
De kennisgeving bedoeld in het tweede lid gebeurt op een [2 duurzame gegevensdrager]2, onder meer een leveringsbewijs, dat door de consument gedagtekend en ondertekend moet zijn.
De krachtens de kredietovereenkomst verschuldigde rente gaat eerst in op de dag van deze kennisgeving.]1
----------
(1)<W 2016-04-22/01, art. 24, 038; Inwerkingtreding : 01-12-2016>
(2)<W 2018-09-20/14, art. 12, 067; Inwerkingtreding : 20-10-2018>
Art. VII.147/6. [1 Indien de consument een contract voor de levering van een goed of de verrichting van een dienst heeft herroepen, is hij niet langer gebonden aan de daarmee gelieerde kredietovereenkomst.
Indien de onder de gelieerde kredietovereenkomst vallende goederen of diensten niet of slechts gedeeltelijk geleverd, respectievelijk verricht worden of niet met de voorwaarden van het contract voor de levering van een goed of het verrichten van een dienst in overeenstemming zijn, heeft de consument het recht om verhaal uit te oefenen bij de kredietgever, indien hij niet de genoegdoening heeft gekregen waarop hij overeenkomstig de wet of het contract voor de levering van een goed of het verrichten van een dienst recht heeft, na zijn rechten te hebben doen gelden jegens de leverancier, respectievelijk de dienstverrichter.
```

### economic-law-code-2013 p-aa3518853be798493d58d31c (context by lk-7df35a1d-3368-4b4a-a707-5ecb639d1ac4)

```text
Art. VII.88. [1 In het raam van een kredietovereenkomst is het de consument, of, desgevallend, de steller van een zekerheid verboden, op een wisselbrief of orderbriefje de betaling te beloven of te waarborgen van de verbintenissen die hij naar aanleiding van een kredietovereenkomst heeft aangegaan. Het is eveneens verboden een cheque te laten ondertekenen als zekerheid van de volledige of gedeeltelijke terugbetaling van het verschuldigde bedrag.]1
----------
(1)<Ingevoegd bij W 2014-04-19/39, art. 3, 021; Inwerkingtreding : 01-04-2015 (zie KB 2014-04-19/40, art. 2)>
```

### economic-law-code-2013 p-70470f4fbc7fa899e3ac5861 (cited by lk-7df35a1d-3368-4b4a-a707-5ecb639d1ac4)

```text
Art. VII.89. [1 � 1. Elke afstand van rechten betreffende de bedragen bepaald in artikel 1410, � 1, van het Gerechtelijk Wetboek, gedaan in het raam van een kredietovereenkomst beheerst door dit boek, is onderworpen aan de bepalingen van de artikelen 27 tot 35 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers en kan slechts uitgevoerd en aangewend worden tot beloop van de op de dag van de kennisgeving van de overdracht krachtens de kredietovereenkomst opeisbare bedragen.
� 2. De inkomsten of het loon van de minderjarigen, ontvoogd of niet, zijn niet vatbaar voor overdracht en beslag uit hoofde van kredietovereenkomsten.]1
----------
(1)<Ingevoegd bij W 2014-04-19/39, art. 3, 021; Inwerkingtreding : 01-04-2015 (zie KB 2014-04-19/40, art. 2)>
Afdeling 5. - [1 Uitvoering van de kredietovereenkomst.]1
----------
(1)<Ingevoegd bij W 2014-04-19/39, art. 3, 021; Inwerkingtreding : 01-04-2015 (zie KB 2014-04-19/40, art. 2)>
Onderafdeling 1. - [1 Terbeschikkingstelling van het kredietbedrag.]1
----------
(1)<Ingevoegd bij W 2014-04-19/39, art. 3, 021; Inwerkingtreding : 01-04-2015 (zie KB 2014-04-19/40, art. 2)>
```

### economic-law-code-2013 p-378b5a1e4e41743313023759 (context by lk-7df35a1d-3368-4b4a-a707-5ecb639d1ac4)

```text
Art. VII.90. [1 � 1. Zolang de kredietovereenkomst niet door alle partijen is ondertekend, mag geen betaling worden gedaan, noch door de kredietgever aan de consument of voor diens rekening, noch door de consument aan de kredietgever.
Behoudens andersluidend beding in de kredietovereenkomst stelt de kredietgever het kredietbedrag met een overschrijving onmiddellijk ter beschikking op de rekening van de consument of op de rekening van een door de consument aangewezen derde of met een cheque.
De terbeschikkingstelling van het kredietbedrag in baar geld of contant kan slechts geschieden in de gevallen aangeduid door de Koning bij een in Ministerraad overlegd besluit, rekeninghoudend met het kredietbedrag, het soort krediet, het oogmerk en het tijdstip van het sluiten de kredietovereenkomst.
� 2. Voor de gelden die de kredietgever aan de kredietbemiddelaar heeft overgemaakt ter uitvoering van de kredietovereenkomst, blijft hij instaan tot deze volledig zijn ter beschikking gesteld van de consument of aan een door de consument aangewezen derde.]1
----------
(1)<Ingevoegd bij W 2014-04-19/39, art. 3, 021; Inwerkingtreding : 01-04-2015 (zie KB 2014-04-19/40, art. 2)>
Onderafdeling 2. - [1 Financiering van goederen en diensten]1
----------
(1)<Ingevoegd bij W 2014-04-19/39, art. 3, 021; Inwerkingtreding : 01-04-2015 (zie KB 2014-04-19/40, art. 2)>
```

### pc124-agency-work-binding-2015-10-26 p-678d0f38b769f0c626480bac (context by lk-9d60611f-e0dc-492d-9e4f-2109e5797208, lk-a4b22e9a-3809-4d73-8ef9-d658e546e175)

```text
Art. 16. Het Paritair Comité voor het bouwbedrijf dient jaarlijks het activiteitenverslag, opgesteld door de uitzendkantoren, te ontvangen. Deze verslagen dienen als basis voor de evaluatie van de uitzendarbeid bouw.
Het Paritair Comité voor het bouwbedrijf zal de uitzendarbeid in de bouwsector evalueren.
HOOFDSTUK VI. - Geldigheidsduur
```

### temporary-work-act-1987-recopy-2026-12 p-f9f1432145494899631dbfce (context by lk-9d60611f-e0dc-492d-9e4f-2109e5797208)

```text
Tekst
HOOFDSTUK I. - Reglementering van de tijdelijke arbeid en van de arbeidsovereenkomst voor uitvoering van tijdelijke arbeid.
Afdeling 1. - De tijdelijke arbeid.
```

### temporary-work-act-1987-recopy-2026-12 p-b9d68836c526187c0ac97194 (cited by lk-9d60611f-e0dc-492d-9e4f-2109e5797208)

```text
Artikel 1.§ 1. Tijdelijke arbeid in de zin van deze wet is de activiteit die op grond van een arbeidsovereenkomst wordt uitgeoefend en tot doel heeft in de vervanging van een vaste werknemer te voorzien of te beantwoorden aan een (tijdelijke vermeerdering van werk) of te zorgen voor de uitvoering van een uitzonderlijk werk. <W 1996-07-26/32, art. 46, 006; Inwerkingtreding : 01-05-1997>
[1 § 1bis. Tijdelijke arbeid is tevens de activiteit die op grond van een arbeidsovereenkomst voor uitzendarbeid wordt uitgeoefend en die tot doel heeft een uitzendkracht ter beschikking te stellen van een gebruiker voor de invulling van een vacante betrekking, met de bedoeling om na afloop van de periode van terbeschikkingstelling de uitzendkracht vast in dienst te laten nemen door de gebruiker voor diezelfde betrekking.]1
§ 2. Onder vervanging van een vaste werknemer wordt verstaan :
1° de tijdelijke vervanging van een werknemer wiens arbeidsovereenkomst in haar uitvoering is geschorst, behoudens bij gebrek aan werk wegens economische oorzaken of bij slechte weersomstandigheden;
2° de tijdelijke vervanging van een werknemer wiens arbeidsovereenkomst is beëindigd.
(3° de tijdelijke vervanging van een persoon wiens rechtspositie eenzijdig door de overheid is geregeld en die zijn functie niet of slechts deeltijds uitoefent;) <W 1994-03-30/31, art. 75, 004; Inwerkingtreding : 10-04-1994>
(4° de tijdelijke vervanging van een werknemer die met toepassing van artikel 102 van de herstelwet van 22 januari 1985 houdende sociale bepalingen, zijn arbeidsprestaties heeft verminderd voor zover de wijziging van de arbeidsvoorwaarden niet voor een onbepaalde tijd werd gesloten.) <W 1996-07-26/32, art. 47, 006; Inwerkingtreding : 01-05-1997>
§ 3. In geval van tijdelijke vervanging van een vaste werknemer dient de tijdelijke werknemer tot dezelfde beroepscategorie te behoren.
Voor de toepassing van deze wet wordt onder beroepscategorie enkel de categorie arbeiders en de categorie bedienden bedoeld.
§ 4. (Onder uitzonderlijk werk worden verstaan de werkzaamheden bepaald in een collectieve arbeidsovereenkomst gesloten in de Nationale Arbeidsraad en door de Koning algemeen verbindend verklaard of bepaald door de Koning wanneer de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités niet van toepassing is.) <W 2001-09-05/32, art. 19, 010; Inwerkingtreding : 30-09-2000>
§ 5. De na te leven procedure en de duur van de tijdelijke arbeid worden geregeld bij een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst, afgesloten in de Nationale Arbeidsraad, in de volgende gevallen :
- de vervanging van een werknemer waarvan de arbeidsovereenkomst beëindigd werd;
- bij (tijdelijke vermeerdering van werk);
- bij staking of lock-out bij de gebruiker bedoeld door de bepalingen vervat in de hoofdstukken II en III van deze wet. <W 1996-07-26/32, art. 46, 006; Inwerkingtreding : 01-05-1997>
[1 § 5bis. In geval van terbeschikkingstelling van een uitzendkracht aan een gebruiker voor de invulling van een vacante betrekking, met de bedoeling om na afloop van de periode van terbeschikkingstelling de uitzendkracht vast in dienst te laten nemen door de gebruiker voor diezelfde betrekking, worden de na te leven procedure, de duur van de tijdelijke arbeid, het maximaal aantal verschillende uitzendkrachten dat per vacante betrekking mag worden ter beschikking gesteld van de gebruiker, de minimale duur van tewerkstelling door het uitzendbureau en de minimale duur van elke arbeidsovereenkomst voor uitzendarbeid geregeld bij een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst, afgesloten in de Nationale Arbeidsraad.]1
(§ 6. De artistieke prestaties die worden geleverd en/of de artistieke werken die worden geproduceerd tegen betaling van een loon, ten bate van een occasionele werkgever of een occasionele gebruiker, kunnen tijdelijke arbeid uitmaken.
Voor de toepassing van het voorgaande lid wordt onder " het leveren van artistieke prestaties en/of het produceren van artistieke werken " verstaan de creatie en/of uitvoering of interpretatie van artistieke oeuvres in de audiovisuele en de beeldende kunsten, in de muziek, de literatuur, het spektakel, het theater en de choreografie.
De prestaties uitgevoerd door podiumtechnici kunnen ook beschouwd worden als artistieke prestaties, die tijdelijke arbeid kunnen uitmaken.
De Koning bepaalt bij een besluit vastgesteld na overleg in de Ministerraad wat moet worden verstaan onder occasionele werkgever en occasionele gebruiker.) <W 2002-12-24/31, art. 182, 011; Inwerkingtreding : 01-07-2003>
(§ 7. De tewerkstelling in het kader van een tewerkstellingstraject erkend door het gewest waar de vestiging ligt waarin de werknemer tewerkgesteld wordt kan tijdelijke arbeid uitmaken voorzover zij met een arbeidsovereenkomst voor uitzendarbeid wordt uitgevoerd en mits voorafgaandelijk wordt ter kennis gebracht volgens door de Koning bepaalde procedure.
```

### temporary-work-act-1987-recopy-2026-12 p-724010f7078cfeb44b4529a0 (context by lk-9d60611f-e0dc-492d-9e4f-2109e5797208)

```text
De duur van de tijdelijke arbeid is beperkt tot een periode van zes maand, verlenging met een totale duur van zes maand is mogelijk mits volgens de procedure nader bepaald door de Koning.
De doelgroepen die in aanmerking komen voor de toepassing van een tewerkstellingstraject bepaald in het eerste lid, betreffen de niet-werkende werkzoekende en de leefloontrekkers. De Koning kan de doelgroepen wijzigen na overleg in de Ministerraad.) <W 2005-12-23/30, art. 56, 013 ; Inwerkingtreding : 01-08-2006>
----------
(1)<W 2013-06-26/04, art. 2, 018; Inwerkingtreding : 01-09-2013>
Art. 1_DUITSTALIGE_GEMEENSCHAP.
§ 1. Tijdelijke arbeid in de zin van deze wet is de activiteit die op grond van een arbeidsovereenkomst wordt uitgeoefend en tot doel heeft in de vervanging van een vaste werknemer te voorzien of te beantwoorden aan een (tijdelijke vermeerdering van werk) of te zorgen voor de uitvoering van een uitzonderlijk werk. <W 1996-07-26/32, art. 46, 006; Inwerkingtreding : 01-05-1997>
[1 § 1bis. Tijdelijke arbeid is tevens de activiteit die op grond van een arbeidsovereenkomst voor uitzendarbeid wordt uitgeoefend en die tot doel heeft een uitzendkracht ter beschikking te stellen van een gebruiker voor de invulling van een vacante betrekking, met de bedoeling om na afloop van de periode van terbeschikkingstelling de uitzendkracht vast in dienst te laten nemen door de gebruiker voor diezelfde betrekking.]1
§ 2. Onder vervanging van een vaste werknemer wordt verstaan :
1° de tijdelijke vervanging van een werknemer wiens arbeidsovereenkomst in haar uitvoering is geschorst, behoudens bij gebrek aan werk wegens economische oorzaken of bij slechte weersomstandigheden;
2° de tijdelijke vervanging van een werknemer wiens arbeidsovereenkomst is beëindigd.
(3° de tijdelijke vervanging van een persoon wiens rechtspositie eenzijdig door de overheid is geregeld en die zijn functie niet of slechts deeltijds uitoefent;) <W 1994-03-30/31, art. 75, 004; Inwerkingtreding : 10-04-1994>
(4° de tijdelijke vervanging van een werknemer die met toepassing van artikel 102 van de herstelwet van 22 januari 1985 houdende sociale bepalingen, zijn arbeidsprestaties heeft verminderd voor zover de wijziging van de arbeidsvoorwaarden niet voor een onbepaalde tijd werd gesloten.) <W 1996-07-26/32, art. 47, 006; Inwerkingtreding : 01-05-1997>
§ 3. In geval van tijdelijke vervanging van een vaste werknemer dient de tijdelijke werknemer tot dezelfde beroepscategorie te behoren.
Voor de toepassing van deze wet wordt onder beroepscategorie enkel de categorie arbeiders en de categorie bedienden bedoeld.
§ 4. (Onder uitzonderlijk werk worden verstaan de werkzaamheden bepaald in een collectieve arbeidsovereenkomst gesloten in de Nationale Arbeidsraad en door de Koning algemeen verbindend verklaard of bepaald door de Koning wanneer de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités niet van toepassing is.) <W 2001-09-05/32, art. 19, 010; Inwerkingtreding : 30-09-2000>
§ 5. De na te leven procedure en de duur van de tijdelijke arbeid worden geregeld bij een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst, afgesloten in de Nationale Arbeidsraad, in de volgende gevallen :
- de vervanging van een werknemer waarvan de arbeidsovereenkomst beëindigd werd;
- bij (tijdelijke vermeerdering van werk);
- bij staking of lock-out bij de gebruiker bedoeld door de bepalingen vervat in de hoofdstukken II en III van deze wet. <W 1996-07-26/32, art. 46, 006; Inwerkingtreding : 01-05-1997>
[1 § 5bis. In geval van terbeschikkingstelling van een uitzendkracht aan een gebruiker voor de invulling van een vacante betrekking, met de bedoeling om na afloop van de periode van terbeschikkingstelling de uitzendkracht vast in dienst te laten nemen door de gebruiker voor diezelfde betrekking, worden de na te leven procedure, de duur van de tijdelijke arbeid, het maximaal aantal verschillende uitzendkrachten dat per vacante betrekking mag worden ter beschikking gesteld van de gebruiker, de minimale duur van tewerkstelling door het uitzendbureau en de minimale duur van elke arbeidsovereenkomst voor uitzendarbeid geregeld bij een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst, afgesloten in de Nationale Arbeidsraad.]1
```

### nar-cao-table-2026-04 p-bc3071e3eb4d9977404cc140 (context by lk-9d60611f-e0dc-492d-9e4f-2109e5797208)

```text
met nachtprestaties of andere vormen van arbeid met nachtprestaties
50 29.10.1991 Cao betreffende de waarborg van een gemiddeld minimum 21.11.1991 Algemeen verbindend verklaard bij KB van 17
maandinkomen voor werknemers onder de 21 jaar december 1991 (BS van 10 januari 1992)
50 bis 28.03.2013 Cao tot wijziging van de cao nr. 50 van 29 oktober 1991 betreffende 10.04.2013 Algemeen verbindend verklaard bij KB van 10
de waarborg van een gemiddeld minimum maandinkomen voor oktober 2013 (BS van 22 oktober 2013)
werknemers onder de 21 jaar
50 ter 26.05.2015 Cao tot wijziging van de cao nr. 50 van 29 oktober 1991 05.06.2015 Algemeen verbindend verklaard bij KB van 10
betreffende de waarborg van een gemiddeld minimummaandinko- augustus 2015 (BS van 24 augustus 2015)
men voor werknemers onder de 21 jaar
50/4 15.07.2021 Cao tot wijziging van de cao nr. 50 van 29 oktober 1991 07/09/2021 Algemeen verbindend verklaard bij KB van 27
betreffende de waarborg van een gemiddeld minimummaandinko- oktober 2021 (BS van 29 november 2021)
men voor werknemers onder de 21 jaar, gewijzigd door de cao nr.
50 bis van 28 maart 2013, en nr. 50 ter van 26 mei 2015
36.
Nr. Datum van ONDERWERP Datum van Eventuele algemeenverbindendverklaring
de cao registratie bij koninklijk besluit
51 10.02.1992 Cao betreffende outplacement 20.02.1992 Algemeen verbindend verklaard bij KB van 10
april 1992 (BS van 1 mei 1992)
52 03.03.1992 Cao betreffende de toekenning van een eenmalige aanvullende 13.03.1992 Algemeen verbindend verklaard bij KB van 10
vergoeding gelijk aan het dubbel vakantiegeld voor de derde dag van april 1992 (BS van 1 mei 1992)
```

### nar-cao-table-2026-04 p-5e0009738bd8d8dac917098e (cited by lk-9d60611f-e0dc-492d-9e4f-2109e5797208)

```text
de vierde vakantieweek
53 23.02.1993 Cao betreffende de tijdelijke werkloosheid 05.03.1993 Algemeen verbindend verklaard bij KB van 2
april 1993 (BS van 29 april 1993)
54 23.02.1993 Cao betreffende de toekenning in 1993 en 1994 van een aanvullende 05.03.1993 Algemeen verbindend verklaard bij KB van 2
vergoeding gelijk aan het dubbel vakantiegeld voor de derde dag van april 1993 (BS van 23 april 1993)
de vierde vakantieweek
55 13.07.1993 Cao tot instelling van een regeling van aanvullende vergoeding voor 26.07.1993 Algemeen verbindend verklaard bij KB van 17
sommige oudere werknemers, in geval van halvering van de november 1993 (BS van 4 december 1993)
arbeidsprestaties
55 bis 07.02.1995 Cao tot wijziging van de cao nr. 55 van 13 juli 1993 tot instelling 23.02.1995 Algemeen verbindend verklaard bij KB van 16
van een regeling van aanvullende vergoeding voor sommige oudere maart 1995 (BS van 26 april 1995)
werknemers, in geval van halvering van de arbeidsprestaties
55 ter 10.03.1998 Cao tot aanvulling van de cao nr. 55 van 13 juli 1993 tot instelling 24.03.1998 Algemeen verbindend verklaard bij KB van 26
van een regeling van aanvullende vergoeding voor sommige mei 1998 (BS van 17 juni 1998)
oudere werknemers, in geval van halvering van de
arbeidsprestaties, gewijzigd door de cao nr. 55 bis van 7 februari
1995
37.
Nr. Datum van ONDERWERP Datum van Eventuele algemeenverbindendverklaring
de cao registratie bij koninklijk besluit
```

### nar-cao-table-2026-04 p-9dc80dff8e3affc0c1865c8c (context by lk-9d60611f-e0dc-492d-9e4f-2109e5797208)

```text
56 13.07.1993 Cao tot instelling van een beperkt recht op onderbreking van de 26.07.1993 Algemeen verbindend verklaard bij KB van 17
beroepsloopbaan november 1993 (BS van 11 december 1993)
57 13.07.1993 Cao tot wijziging van de cao nr. 47 van 18 december 1990 26.07.1993 Algemeen verbindend verklaard bij KB van 17
betreffende de na te leven procedure en de duur van de tijdelijke november 1993 (BS van 4 december 1993)
arbeid
58 07.07.1994 Cao tot vervanging van de cao nr. 47 van 18 december 1990 18.07.1994 Algemeen verbindend verklaard bij KB van 23
betreffende de na te leven procedure en de duur van de tijdelijke september 1994 (BS van 18 oktober 1994)
arbeid (opgeheven door de cao nr. 108 van 16.07.2013 cf. hieronder)
58 bis 25.06.1997 Cao tot wijziging van de cao nr. 58 van 7 juli 1994 tot vervanging 17.07.1997 De artikelen 1, 2, 3, 5 en 6 werden algemeen
van de cao nr. 47 van 18 december 1990 betreffende de na te leven verbindend verklaard bij KB van 14 september
procedure en de duur van de tijdelijke arbeid (opgeheven door de 1997 (BS van 15 november 1997)
cao nr. 108 van 16.07.2013 cf. hieronder)
58 ter 19.12.2001 Cao tot wijziging van de cao nr. 58 van 7 juli 1994 tot vervanging 11.01.2002 Algemeen verbindend verklaard bij KB van 4
van de cao nr. 47 van 18 december 1990 betreffende de na te leven februari 2002 (BS van 12 maart 2002)
procedure en de duur van de tijdelijke arbeid (opgeheven door de
cao nr. 108 van 16.07.2013 cf. hieronder)
59 20.12.1994 Cao betreffende de toekenning in 1995 en 1996 van een aanvullende 30.12.1994 Algemeen verbindend verklaard bij KB van 27
vergoeding gelijk aan het dubbel vakantiegeld voor de derde dag van januari 1995 (BS van 15 maart 1995)
de vierde vakantieweek
60 20.12.1994 Cao tot bepaling van de doelstellingen en de procedure voor het 30.12.1994 Algemeen verbindend verklaard bij KB van 27
```

### pc124-agency-work-binding-2015-10-26 p-f5954f81477001ba9dd045d4 (cited by lk-a4b22e9a-3809-4d73-8ef9-d658e546e175)

```text
Art. 17. Deze collectieve arbeidsovereenkomst vervangt deze van 24 juni 2005, gesloten in het Paritair Comité voor het bouwbedrijf, houdende vaststelling van de voorwaarden en modaliteiten van de uitzendarbeid in het bouwbedrijf (registratienummer : 76243/CO/124) en deze van 13 juni 2013, gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van de collectieve arbeidsovereenkomst van 24 juni 2005 houdende vaststelling van de voorwaarden en modaliteiten van de uitzendarbeid in het bouwbedrijf (registratienummer : 116030/CO/124).
Deze collectieve arbeidsovereenkomst wordt van kracht op 1 oktober 2014 en wordt gesloten voor een onbepaalde duur.
Zij kan door elk van de ondertekenende partijen worden opgezegd mits inachtneming van een opzeggingstermijn van 12 maanden bij een ter post aangetekende brief gericht aan de voorzitter van het Paritair Comité voor het bouwbedrijf.
Gezien om te worden gevoegd bij het koninklijk besluit van 26 oktober 2015.
De Minister van Werk,
K. PEETERS
```

### pc124-agency-work-binding-2015-10-26 p-ef84c562e88cba7c27aa44d6 (context by lk-a4b22e9a-3809-4d73-8ef9-d658e546e175)

```text
Links :
https://www.ejustice.just.fgov.be/cgi/article.pl?language=nl&sum_date=2015-11-24&lg_txt=n&numac_search=2015204214 Link kopiëren
Beeld van het Belgisch Staatsblad (pdf) van 24 november 2015
Naar boven
Algemene informatie
Gebruiksvoorwaarden
Nuttige links
FOD Justitie
Openbaar Ministerie
Rechtbanken en Hoven
Hof van Cassatie
Copyright © 2024 Belgische Federale Overheidsdiensten
```

### pc124-agency-work-binding-2015-10-26 p-3dc95ee99b1598d91ac941d2 (cited by lk-a4b22e9a-3809-4d73-8ef9-d658e546e175)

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
Belgisch Staatsblad
Inhoudstafel van 24 november 2015
Numac : 2015204214
2015204214
```

### pc124-agency-work-binding-2015-10-26 p-63336353d48f250131c92cca (context by lk-a4b22e9a-3809-4d73-8ef9-d658e546e175)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
26 OKTOBER 2015. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 4 december 2014, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de vaststelling van de voorwaarden en modaliteiten van de uitzendarbeid in het bouwbedrijf (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van Paritair Comité voor het bouwbedrijf;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### collective-agreements-act-1968 p-577d811dd337a771f8867700 (context by lk-a4b22e9a-3809-4d73-8ef9-d658e546e175)

```text
Art. 31. De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald.
```

### collective-agreements-act-1968 p-0bdd4ed71d11f396d4bbc92d (cited by lk-a4b22e9a-3809-4d73-8ef9-d658e546e175)

```text
Art. 32. Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken.
```

### collective-agreements-act-1968 p-6f9801d9ef90a1d85a94b6e4 (context by lk-a4b22e9a-3809-4d73-8ef9-d658e546e175)

```text
Art. 33. Het koninklijk besluit tot algemeen verbindend verklaring van een overeenkomst voor bepaalde tijd houdt op uitwerking te hebben bij het verstrijken van die tijd.
Wanneer een overeenkomst voor onbepaalde tijd of voor bepaalde tijd met verlengingsbeding regelmatig wordt opgezegd, heft de Koning het besluit tot algemeen verbindend verklaring op met ingang van de datum waarop de overeenkomst een einde neemt.
```

### collective-agreements-act-1968 p-a3ad05756a53178d34f9bc2b (context by lk-a4b22e9a-3809-4d73-8ef9-d658e546e175)

```text
Art. 18.[1 § 1. De overeenkomst, de toetreding van een organisatie of een werkgever tot de overeenkomst en de opzegging van een overeenkomst voor onbepaalde tijd of van een overeenkomst voor bepaalde tijd met verlengingsbeding, worden neergelegd bij de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg.
De neerlegging van een overeenkomst, toetreding of opzegging, op papier opgemaakt en ondertekend met de handgeschreven handtekening, moet gebeuren bij de Griffie van de Algemene Directie Collectieve Arbeidsbetrekkingen, via post of aanbieding ter Griffie.
De neerlegging van een overeenkomst, toetreding of opzegging die werd ondertekend met de elektronische handtekening, zoals bepaald in artikel 2, § 1, tweede lid, punt 6, moet gebeuren op elektronische wijze op de door de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg op haar website gepreciseerde manier.
§ 2. De neerlegging wordt geweigerd, wanneer de overeenkomst niet voldoet aan het bepaalde in de artikelen 13, 14 en 16.
§ 3. De Koning regelt alle nadere modaliteiten van de neerlegging.]1
----------
(1)<KB 37 2020-06-24/10, art. 2, 030; Inwerkingtreding : 01-03-2020>
AFDELING III. _ BINDING.
```

### collective-agreements-act-1968 p-384076158ee5caffb9ca3388 (cited by lk-a4b22e9a-3809-4d73-8ef9-d658e546e175)

```text
Art. 19. De overeenkomst is bindend voor :
1. de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;
2. de organisaties en werkgevers die tot de overeenkomst toetreden en de werkgevers die lid van die organisaties zijn, vanaf de toetreding;
3. de werkgevers die lid worden van een gebonden organisatie, vanaf de datum van hun lidmaatschap;
4. alle werknemers van een gebonden werkgever.
```

### collective-agreements-act-1968 p-f7af872a5b2e30a00d83a99b (context by lk-a4b22e9a-3809-4d73-8ef9-d658e546e175)

```text
Art. 20. Wanneer een onderneming geheel of gedeeltelijk wordt overgedragen, moet de nieuwe werkgever de overeenkomst die de vroegere werkgever bond, eerbiedigen totdat zij ophoudt uitwerking te hebben.
```

### social-security-act-1969 p-d256381376ae461ceb970f84 (context by lk-a4b22e9a-3809-4d73-8ef9-d658e546e175)

```text
[9 De]9 aannemer die de in § 4, tweede lid, bedoelde storting niet verricht heeft, [9 is,]9 benevens de betaling van het te storten bedrag, aan de voormelde Rijksdienst bovendien een bijslag verschuldigd gelijk aan het te betalen bedrag.
[13 De opdrachtgever bedoeld in het eerste lid of de aannemer bedoeld in het tweede lid kan zijn verweermiddelen indienen binnen dertig dagen na de kennisgeving van de beslissing.
De Rijksdienst voor Sociale Zekerheid kan in functie van de elementen van het dossier een vermindering tot 20 procent van het oorspronkelijke bedrag van de bijslag verlenen.
De Rijksdienst voor Sociale Zekerheid kan gehele vrijstelling van de bijslag verlenen ingeval van overmacht of wanneer de opdrachtgever en de aannemer of de aannemer en de onderaannemer geen sociale schulden hebben op het ogenblik van de toepassing van de bijslag.
Het beroep tegen de beslissing van de Rijksdienst voor Sociale Zekerheid dient, op straffe van verval, te worden ingesteld binnen drie maanden na de kennisgeving van de beslissing.]13
§ 6. De vennoten van een tijdelijke handelsvennootschap, een stille handelsvennootschap of een maatschap zijn onderling hoofdelijk aansprakelijk voor de betaling van de sommen die in uitvoering van dit artikel door de tijdelijke handelsvennootschap, de stille handelsvennootschap of de maatschap verschuldigd zijn.
§ 7. Alvorens de werken aan te vatten, moet de aannemer, op wie de opdrachtgever beroep heeft gedaan, volgens de door de Koning bepaalde modaliteiten, aan voormelde Rijksdienst alle juiste inlichtingen verstrekken die nodig zijn om de aard en de belangrijkheid van de werken te ramen en er de opdrachtgever en, in voorkomend geval, in welk stadium ook, de onderaannemers van te identificeren. Indien tijdens de uitvoering van de werken andere onderaannemers tussenkomen, moet deze aannemer voorafgaandelijk de voormelde Rijksdienst hiervan verwittigen.
Daartoe moet iedere onderaannemer die op zijn beurt een beroep doet op een andere onderaannemer, voorafgaandelijk de aannemer daarvan schriftelijk in kennis stellen en hem alle juiste inlichtingen verstrekken, zoals bepaald door de Koning, die nodig zijn om de voormelde Rijksdienst in te lichten.
[1 De aannemer licht de voormelde Rijksdienst in over de begin- en einddatum van de werken. De Koning bepaalt wat moet worden verstaan onder begin- en einddatum van de werken.]1
Op dezelfde wijze, wanneer de aan de voormelde Rijksdienst gemelde tussenkomst van een onderaannemer wordt afgezegd, licht de aannemer de voormelde Rijksdienst hiervan in [1 ...]1.
[7 Voor de toepassing van deze paragraaf, wordt met de aannemer gelijkgesteld :
a) iedere aannemer die zijn eigen opdrachtgever is, dat wil zeggen de in § 1, 1°, a) bedoelde werken zelf uitvoert of laat uitvoeren voor eigen rekening om daarna dat onroerend goed geheel of gedeeltelijk te vervreemden;
b) iedere aannemer [14 , met uitzondering van de Staat, de federale instellingen van openbaar nut, de Gewesten, de Gemeenschappen, de provincies, de gemeenten, de openbare instellingen van sociale zekerheid en andere publiekrechtelijke rechtspersonen die geen enkele economische activiteit uitoefenen,]14 die de in § 1, 1°, a), bedoelde werken voor eigen rekening uitvoert [14 , met uitzondering van de activiteiten van reiniging en/of onderhoud in de zin van artikel 1, § 1, zesde lid, van het koninklijk besluit van 9 februari 1971 tot oprichting van sommige paritaire comités en tot vaststelling van hun benaming en bevoegdheid die ook werk in onroerende staat zijn in de zin van artikel 19, § 2, 2°, derde lid, van het Wetboek van de belasting over de toegevoegde waarde.]14;
c) voor de werken bedoeld in § 1, 1°, b), de persoon die een voorafgaande aangifte moet doen met het oog op de bescherming van de veiligheid en de gezondheid van de werknemers krachtens voormelde wet van 4 augustus 1996.]7
De voormelde Rijksdienst stelt een elektronische kopie van de ontvangen meldingen ter beschikking van de bevoegde diensten van de Federale overheidsdienst Financiën.
Deze meldingen worden ter beschikking gesteld van de inspectiediensten, bedoeld in [2 artikel 16, 1°, van het Sociaal Strafwetboek]2, die er om vragen.
§ 8. De aannemer of diegene die met hem wordt gelijkgesteld, die zich niet schikt naar de verplichtingen van § 7, eerste lid, is aan voormelde Rijksdienst een som verschuldigd gelijk aan 5 pct. van het totaal bedrag van de werken, exclusief de belasting over de toegevoegde waarde, die niet aan de Rijksdienst werden gemeld. De som die bij de aannemer gevorderd wordt, wordt verminderd met het bedrag dat daadwerkelijk werd betaald aan de Rijksdienst door de onderaannemer met toepassing van de bepaling van het hierna volgende lid.
De onderaannemer die zich niet schikt naar de bepalingen van § 7, tweede lid, is aan de Rijksdienst een som verschuldigd gelijk aan 5 pct. van het totaal bedrag van de werken, exclusief de belasting over de toegevoegde waarde, die hij heeft toevertrouwd aan zijn onderaannemer of aan zijn onderaannemers.
[1 ...]1
§ 9. [7 De Koning kan de toepassing van de §§ 7 en 8 beperken tot de werken waarvan het totaal bedrag hoger is dan een door Hem te bepalen bedrag en waarvoor geen beroep is gedaan op een onderaannemer.
```

### recovery-code-art-55 p-0092b24d6492a5a0f04cfbbd (context by lk-a4b22e9a-3809-4d73-8ef9-d658e546e175)

```text
§ 1. De opdrachtgever die voor de in artikel 53, eerste lid, 1°, vermelde werken, een deel of het geheel van de prijs betaalt aan een aannemer die op het ogenblik van de betaling fiscale en niet-fiscale schulden heeft, is verplicht bij die betaling 15 percent van het door hem verschuldigde bedrag, exclusief belasting over de toegevoegde waarde, in te houden en te storten aan de door de Koning aangewezen ambtenaar volgens de door Hem bepaalde modaliteiten.
```

### recovery-code-art-55 p-0efd8e5d3aecc5d521db4e14 (cited by lk-a4b22e9a-3809-4d73-8ef9-d658e546e175)

```text
§ 2. De aannemer die voor de in artikel 53, eerste lid, 1°, vermelde werken, een deel of het geheel van de prijs betaalt aan een onderaannemer die op het ogenblik van de betaling fiscale en niet-fiscale schulden heeft, is verplicht bij die betaling 15 percent van het door hem verschuldigde bedrag, exclusief belasting over de toegevoegde waarde, in te houden en te storten aan de door de Koning aangewezen ambtenaar volgens de door Hem bepaalde modaliteiten.
```

### recovery-code-art-55 p-ca666b97bb201a4a20e8cb9b (context by lk-a4b22e9a-3809-4d73-8ef9-d658e546e175)

```text
§ 3. De in dit artikel bedoelde inhoudingen en stortingen worden in voorkomend geval beperkt tot het bedrag van de schulden van de aannemer of onderaannemer op het ogenblik van de betaling.
```

### recovery-code-art-55 p-1674d3dee3407de61808d70b (context by lk-a4b22e9a-3809-4d73-8ef9-d658e546e175)

```text
Artikel 55, Wetboek Invordering
```

### recovery-code-art-55 p-09cd636441a49a7fcd17daae (cited by lk-a4b22e9a-3809-4d73-8ef9-d658e546e175)

```text
Art. 55 treedt in werking op 01.01.2020 (art. 2 en 139, 1ste lid, W 13.04.2019 - B.S. 30.04.2019; Numac: 2019041000)
[De Koning kan voor iedere categorie van schuldvordering een vroegere datum van inwerkingtreding bepalen (art. 139, 2de lid, W 13.04.2019 - B.S. 30.04.2019; Numac: 2019041000)]
```

### fod-withholding-summary p-59fec9d82d85eaa7892ee225 (context by lk-a4b22e9a-3809-4d73-8ef9-d658e546e175)

```text
Wat gebeurt er bij het niet naleven van de inhoudingsplicht?
De opdrachtgevers, aannemers en onderaannemers riskeren:
een administratieve geldboete gelijk aan het dubbel van het bedrag dat had moeten worden ingehouden en doorgestort5,
hoofdelijk aansprakelijk gesteld te worden (in zekere mate) voor de betaling van de fiscale en niet-fiscale schulden van hun medecontractant6.
Voor meer informatie: MyMinfin(externe link) (pagina 'Interactievediensten').
```

### fod-withholding-summary p-b369cdfc92fec052536787f2 (cited by lk-a4b22e9a-3809-4d73-8ef9-d658e546e175)

```text
Voetnoten
1 Artikel 20, §2 van het koninklijk besluit nr. 1 van 29 december 1992 met betrekking tot de regeling voor de voldoening van de btw.
2 Artikel 1 van het koninklijk besluit van 27 december 2007 tot uitvoering van artikel 53 van het Wetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen, hierna WMGI, en/of de artikelen 400, 403, 404 en 406 van het Wetboek van de inkomstenbelastingen 1992, hierna WIB 92, oud, en van de artikelen 12, 30bis en 30ter van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, zoals gewijzigd bij het koninklijk besluit van 20.12.2019 tot uitvoering van het WMGI, en van artikel 6ter van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk.
3 Artikel 2 van het voornoemde koninklijk besluit van 27 december 2007.
4 Artikel 55 WMGI en/of het artikel 403 WIB 92, oud.
5 Artikel 393, §1 en 2 WIB 92 en/of artikel 404 WIB 92, oud.
6 Artikel 54 WMGI en/of artikel 402 WIB 92, oud.
```

### fod-withholding-summary p-e68feaa3cde47573efd4cb06 (context by lk-a4b22e9a-3809-4d73-8ef9-d658e546e175)

```text
Bouwsector
Lees Meer
```

### royal-decree-2007-12-27 p-a6ed944058d8be9e80fc7d9b (context by lk-f838fc1a-9be7-4798-aa47-1a8415c9ec61)

```text
Art. 42. Het koninklijk besluit van 26 december 1998 tot uitvoering van de artikelen 400, 401, 403, 404 en 406
van het Wetboek van de inkomstenbelastingen 1992 en van artikel 30bis van de wet van 27 juni 1969 tot
herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders,
wordt opgeheven.
HOOFDSTUK IX. - Inwerkingtreding.
```

### royal-decree-2007-12-27 p-0daa2fb36853f22c49081309 (cited by lk-f838fc1a-9be7-4798-aa47-1a8415c9ec61)

```text
Art. 43. Dit besluit treedt in werking op 1 januari 2008 met uitsluiting van de artikelen 2, § 5, 3, laatste lid, en 9, §
1, laatste lid, die slechts van toepassing zijn op de aanvragen die worden ingediend vanaf de datum van
oprichting van de centrale registratiecommissie als bedoeld in het genoemde artikel 9, § 1, laatste lid.
```

### royal-decree-2007-12-27 p-9c6eb27dab8ed6bcdf683428 (context by lk-f838fc1a-9be7-4798-aa47-1a8415c9ec61)

```text
Art. 44. Onze Minister die bevoegd is voor Financiën, Onze Minister die bevoegd is voor de Kruispuntbank van
Ondernemingen, Onze Minister die bevoegd is voor Sociale Zaken, Onze Minister die bevoegd is voor de
Ondernemingsloketten en Onze Minister die bevoegd is voor Werk zijn, ieder wat hem betreft, belast met de
uitvoering van dit besluit.
Pagina 9 van 9 Copyright Belgisch S taatsblad 18-02-2026
```

