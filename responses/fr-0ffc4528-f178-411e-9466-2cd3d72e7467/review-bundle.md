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
  "seconds": 13.4,
  "detail": "run by the remote factory executor at 369f21c876acc140621c8d8d92d6afaa9d5ba692"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 8.3,
  "detail": "run by the remote factory executor at 369f21c876acc140621c8d8d92d6afaa9d5ba692"
 }
]
```

## lk-1a8ff38e-abec-443a-af85-2af7d5816c8f

- inputSha256: `92bc251eebce26c0d289e36692361038a9ae57554cbbc402420854f19ee0405a`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978/p-b8f90bb5e16cc97e4971b681 (context), employment-contracts-act-1978/p-c31e1b75796fc2a909e390ed (cited), employment-contracts-act-1978/p-338c65a89b82c464c2010fef (cited), employment-contracts-act-1978/p-1f301fb5cb41c4ecdc16a91e (cited), notice-periods-act-2026-06-03/p-b57cc5ba3d42dee95cfef2d1 (context), notice-periods-act-2026-06-03/p-5924b8ff13a9595089b4c1ac (cited), notice-periods-act-2026-06-03/p-a1c66ca599918dddd4a37320 (context), notice-periods-act-2026-06-03/p-8f6ddfbd2569525680e0a833 (context), notice-periods-act-2026-06-03/p-d3c8f9a36e52ed883cc9a477 (cited), notice-periods-act-2026-06-03/p-6ed6a3e11f7bc9913bb85ce6 (cited), notice-periods-act-2026-06-03/p-5e2f9c5b1f177cf11446d2bf (context), notice-periods-act-2026-06-03/p-ecd43189223350b647dbfd44 (context), notice-periods-act-2026-06-03/p-230115811614637416317aae (cited), notice-periods-act-2026-06-03/p-1da7cae447e3176d6d4514e5 (cited), unified-status-act-2013-12-26/p-cee909f21de8182fbac08cee (context), unified-status-act-2013-12-26/p-127dbfd51e6ad65aef7922ea (cited), unified-status-act-2013-12-26/p-143605cc87fbda2795384171 (cited), unified-status-act-2013-12-26/p-edf99391c00c44c565054b5d (context), unified-status-act-2013-12-26/p-5c4a9b47f4d1d138bbea1eca (cited), unified-status-act-2013-12-26/p-47141779587a13949be5ac3f (context), unified-status-act-2013-12-26/p-259cbe16b268befac66c9bd3 (context), unified-status-act-2013-12-26/p-121cac168b882ef0e255ed53 (cited), unified-status-act-2013-12-26/p-685c522352731d4143c80b7f (cited), unified-status-act-2013-12-26/p-4d493570f69d3307b88bc988 (cited), unified-status-act-2013-12-26/p-550aad9ed9b25c6984267dea (context), economic-growth-social-cohesion-act-2018-03-26/p-05a8188a9f5958e25e091162 (context), economic-growth-social-cohesion-act-2018-03-26/p-32fa47e567caad6a41a17bc4 (cited), economic-growth-social-cohesion-act-2018-03-26/p-6bee939b0777ada28605c66b (cited), economic-growth-social-cohesion-act-2018-03-26/p-8a3a8d9bc83da0e0a96e7d51 (cited), economic-growth-social-cohesion-act-2018-03-26/p-eb95eb4300233878edb21057 (context), economic-growth-social-cohesion-act-2018-03-26/p-9c1dd34612dd5edbcf79a246 (context), economic-growth-social-cohesion-act-2018-03-26/p-6b5533515547a569f75a1064 (cited), economic-growth-social-cohesion-act-2018-03-26/p-9e0a478e383b35ce0a15cdba (context), employment-contracts-act-1978/p-39beb5ef41a41f434b5ce2b0 (cited), employment-contracts-act-1978/p-e61844f8077ddb2905fab5e4 (cited), employment-contracts-act-1978/p-08d8ea4057b8711c0d292ae6 (cited), employment-contracts-act-1978/p-b491d1a09e7b1a08d4fc1536 (context), employment-contracts-act-1978/p-8dc2df2af5f63adea9f49d6b (cited), employment-contracts-act-1978/p-856f01a076de808c8f0e307c (context), employment-contracts-act-1978/p-48db36317e5d7756c02bcdec (cited), employment-contracts-act-1978/p-f219dc6de6b8fd8e22efb4ef (context), employment-contracts-act-1978/p-17175eab05756527b42e3ac6 (cited), employment-contracts-act-1978/p-f7caadc6745767241fb03ec2 (context), employment-contracts-act-1978/p-de9dc74577365114457ab1a0 (cited), employment-contracts-act-1978/p-c275dc6a28bdc368696469ea (cited), employment-contracts-act-1978/p-c86ff20ac22c38d41a6b4147 (context), employment-contracts-act-1978/p-07d92cd5d30ad2ceba99e8f4 (context), employment-contracts-act-1978/p-20783b362f9a378287671cab (context), employment-contracts-act-1978/p-d4d34dbfd942098e8af3e421 (cited), employment-contracts-act-1978/p-2f9d561492d4dde211c469bc (context), employment-contracts-act-1978/p-f77167a08001748b66b18ced (context), employment-contracts-act-1978/p-b909ef42984111f801179c22 (cited), employment-contracts-act-1978/p-39e2e9df92a433190e7978c6 (context), employment-contracts-act-1978/p-b7f0f1e0981122290032a7cc (context), employment-contracts-act-1978/p-13374d765bda058856fcebb7 (cited), employment-contracts-act-1978/p-d0935fc0b74e442f23361c29 (context), unified-status-act-2013-12-26/p-e6b33f8f336cd7bb5baa80f7 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1a8ff38e-abec-443a-af85-2af7d5816c8f","kind":"threshold","title":"Statutory notice periods by seniority (employer and employee notice; not for student contracts, see the exceptions), capped at 52 weeks for contracts starting from 1 June 2026","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978","passageId":"p-c31e1b75796fc2a909e390ed","quote":"Wanneer de opzegging wordt gegeven door de werkgever, wordt de opzeggingstermijn vastgesteld op:"},{"id":"e2","sourceId":"employment-contracts-act-1978","passageId":"p-c31e1b75796fc2a909e390ed","quote":"- vijftien weken wat de werknemers betreft die tussen vier jaar en minder dan vijf jaar"},{"id":"e3","sourceId":"employment-contracts-act-1978","passageId":"p-c31e1b75796fc2a909e390ed","quote":"wordt de opzeggingstermijn verder opgebouwd met drie weken per begonnen jaar"},{"id":"e4","sourceId":"employment-contracts-act-1978","passageId":"p-c31e1b75796fc2a909e390ed","quote":"bedraagt de opzeggingstermijn voor werknemers met zeventien jaar of meer"},{"id":"e5","sourceId":"employment-contracts-act-1978","passageId":"p-c31e1b75796fc2a909e390ed","quote":"52 weken en wordt hij niet meer verder opgebouwd."},{"id":"e6","sourceId":"employment-contracts-act-1978","passageId":"p-c31e1b75796fc2a909e390ed","quote":"Wanneer de opzegging wordt gegeven door de werknemer, wordt de opzeggingstermijn vastgesteld op:"},{"id":"e7","sourceId":"employment-contracts-act-1978","passageId":"p-338c65a89b82c464c2010fef","quote":"(3)<W 2026-05-18/10, art. 24, 119; Inwerkingtreding : 01-06-2026>"},{"id":"e8","sourceId":"employment-contracts-act-1978","passageId":"p-338c65a89b82c464c2010fef","quote":"(4)<W 2026-06-03/04, art. 2, 120; Inwerkingtreding : 01-08-2026>"},{"id":"e9","sourceId":"employment-contracts-act-1978","passageId":"p-338c65a89b82c464c2010fef","quote":"(5)<W 2026-06-03/04, art. 3, 120; Inwerkingtreding : 01-08-2026>"},{"id":"e10","sourceId":"notice-periods-act-2026-06-03","passageId":"p-5924b8ff13a9595089b4c1ac","quote":"Publicatie: 15 juni 2026"},{"id":"e11","sourceId":"notice-periods-act-2026-06-03","passageId":"p-5924b8ff13a9595089b4c1ac","quote":"Inwerkingtreding : 1 augustus 2026"},{"id":"e12","sourceId":"notice-periods-act-2026-06-03","passageId":"p-d3c8f9a36e52ed883cc9a477","quote":"De opzeggingstermijnen die ingevolge de door deze wet voorziene wijzigingen gelden wanneer de werknemer minder dan zes maanden"},{"id":"e13","sourceId":"notice-periods-act-2026-06-03","passageId":"p-d3c8f9a36e52ed883cc9a477","quote":"zijn slechts van toepassing op de arbeidsovereenkomsten, waarvan de uitvoering, zoals overeengekomen door de werkgever en de werknemer, aanvangt vanaf de datum van inwerkingtreding van deze wet."},{"id":"e14","sourceId":"notice-periods-act-2026-06-03","passageId":"p-6ed6a3e11f7bc9913bb85ce6","quote":"Deze wet treedt in werking op de eerste dag van de tweede maand die volgt op de bekendmaking van deze wet in het Belgisch Staatsblad."},{"id":"e15","sourceId":"notice-periods-act-2026-06-03","passageId":"p-230115811614637416317aae","quote":"ingevoegd bij de wet van 26 december 2013 en vervangen bij de wet van 26 maart 2018, wordt vervangen als volgt:"},{"id":"e16","sourceId":"notice-periods-act-2026-06-03","passageId":"p-1da7cae447e3176d6d4514e5","quote":"ingevoegd bij de wet van 26 december 2013, wordt vervangen als volgt:"},{"id":"e17","sourceId":"unified-status-act-2013-12-26","passageId":"p-127dbfd51e6ad65aef7922ea","quote":"- twee weken wat de werknemers betreft die minder dan drie maanden"},{"id":"e18","sourceId":"unified-status-act-2013-12-26","passageId":"p-127dbfd51e6ad65aef7922ea","quote":"- vier weken wat de werknemers betreft die tussen drie maanden en minder dan zes maanden"},{"id":"e19","sourceId":"unified-status-act-2013-12-26","passageId":"p-127dbfd51e6ad65aef7922ea","quote":"- twee weken wat de werknemers betreft die tussen drie maanden en minder dan zes maanden"},{"id":"e20","sourceId":"unified-status-act-2013-12-26","passageId":"p-5c4a9b47f4d1d138bbea1eca","quote":"Deze wet treedt in werking op 1 januari 2014, met uitzondering van artikel 96"},{"id":"e21","sourceId":"employment-contracts-act-1978","passageId":"p-338c65a89b82c464c2010fef","quote":"(2)<W 2018-03-26/01, art. 2, 087; Inwerkingtreding : 01-05-2018>"},{"id":"e22","sourceId":"unified-status-act-2013-12-26","passageId":"p-121cac168b882ef0e255ed53","quote":"wordt vastgesteld door de twee termijnen die berekend worden zoals respectievelijk bepaald in de artikelen 68 en 69, op te tellen."},{"id":"e23","sourceId":"unified-status-act-2013-12-26","passageId":"p-685c522352731d4143c80b7f","quote":"Het eerste deel wordt berekend in functie van de ononderbroken dienstanci"},{"id":"e24","sourceId":"unified-status-act-2013-12-26","passageId":"p-685c522352731d4143c80b7f","quote":"Die termijn wordt vastgesteld op basis van de wettelijke, reglementaire en conventionele regels die gelden op 31 december 2013 en die van toepassing zijn in geval van opzegging ter kennis gebracht op deze datum."},{"id":"e25","sourceId":"unified-status-act-2013-12-26","passageId":"p-4d493570f69d3307b88bc988","quote":"De termijn wordt vastgesteld volgens de wettelijke of reglementaire regels die gelden op het ogenblik van de kennisgeving van de opzegging."},{"id":"e26","sourceId":"economic-growth-social-cohesion-act-2018-03-26","passageId":"p-32fa47e567caad6a41a17bc4","quote":"Art. 2. Artikel 37/2, § 1, eerste lid, van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, ingevoegd bij de wet van 26 december 2013, wordt vervangen als volgt :"},{"id":"e27","sourceId":"economic-growth-social-cohesion-act-2018-03-26","passageId":"p-32fa47e567caad6a41a17bc4","quote":"- een week wat de werknemers betreft die minder dan drie maanden anciënniteit tellen;"},{"id":"e28","sourceId":"economic-growth-social-cohesion-act-2018-03-26","passageId":"p-32fa47e567caad6a41a17bc4","quote":"- drie weken wat de werknemers betreft die tussen drie maanden en minder dan vier maanden anciënniteit tellen;"},{"id":"e29","sourceId":"economic-growth-social-cohesion-act-2018-03-26","passageId":"p-32fa47e567caad6a41a17bc4","quote":"- vier weken wat de werknemers betreft die tussen vier maanden en minder dan vijf maanden anciënniteit tellen;"},{"id":"e30","sourceId":"economic-growth-social-cohesion-act-2018-03-26","passageId":"p-32fa47e567caad6a41a17bc4","quote":"- vijf weken wat de werknemers betreft die tussen vijf maanden en minder dan zes maanden anciënniteit tellen;"},{"id":"e31","sourceId":"economic-growth-social-cohesion-act-2018-03-26","passageId":"p-32fa47e567caad6a41a17bc4","quote":"- zes weken wat de werknemers betreft die tussen zes maanden en minder dan negen maanden anciënniteit tellen;"},{"id":"e32","sourceId":"economic-growth-social-cohesion-act-2018-03-26","passageId":"p-6bee939b0777ada28605c66b","quote":"Art. 3. De opzeggingen betekend vóór de inwerkingtreding van deze afdeling blijven al hun gevolgen behouden."},{"id":"e33","sourceId":"economic-growth-social-cohesion-act-2018-03-26","passageId":"p-8a3a8d9bc83da0e0a96e7d51","quote":"Art. 4. Deze afdeling treedt in werking op de eerste dag van de tweede maand die volgt op die waarin deze wet is bekendgemaakt in het Belgisch Staatsblad."},{"id":"e34","sourceId":"economic-growth-social-cohesion-act-2018-03-26","passageId":"p-6b5533515547a569f75a1064","quote":"Publicatie: 30 maart 2018"},{"id":"e35","sourceId":"employment-contracts-act-1978","passageId":"p-c31e1b75796fc2a909e390ed","quote":"- zes weken wat de werknemers betreft die tussen zes maanden en minder dan negen maanden"},{"id":"e36","sourceId":"employment-contracts-act-1978","passageId":"p-c31e1b75796fc2a909e390ed","quote":"- zeven weken wat de werknemers betreft die tussen negen maanden en minder dan twaalf maanden"},{"id":"e37","sourceId":"employment-contracts-act-1978","passageId":"p-c31e1b75796fc2a909e390ed","quote":"- acht weken wat de werknemers betreft die tussen twaalf maanden en minder dan vijftien maanden"},{"id":"e38","sourceId":"employment-contracts-act-1978","passageId":"p-c31e1b75796fc2a909e390ed","quote":"- negen weken wat de werknemers betreft die tussen vijftien maanden en minder dan achttien maanden"},{"id":"e39","sourceId":"employment-contracts-act-1978","passageId":"p-c31e1b75796fc2a909e390ed","quote":"- tien weken wat de werknemers betreft die tussen achttien maanden en minder dan eenentwintig maanden"},{"id":"e40","sourceId":"employment-contracts-act-1978","passageId":"p-c31e1b75796fc2a909e390ed","quote":"- elf weken wat de werknemers betreft die tussen eenentwintig maanden en minder dan vierentwintig maanden"},{"id":"e41","sourceId":"employment-contracts-act-1978","passageId":"p-c31e1b75796fc2a909e390ed","quote":"- twaalf weken wat de werknemers betreft die tussen twee jaar en minder dan drie jaar"},{"id":"e42","sourceId":"employment-contracts-act-1978","passageId":"p-c31e1b75796fc2a909e390ed","quote":"- dertien weken wat de werknemers betreft die tussen drie jaar en minder dan vier jaar"},{"id":"e43","sourceId":"employment-contracts-act-1978","passageId":"p-c31e1b75796fc2a909e390ed","quote":"wordt de opzeggingstermijn verder opgebouwd met twee weken per begonnen jaar"},{"id":"e44","sourceId":"employment-contracts-act-1978","passageId":"p-c31e1b75796fc2a909e390ed","quote":"n week wat de werknemers betreft die minder dan zes maanden"},{"id":"e45","sourceId":"employment-contracts-act-1978","passageId":"p-c31e1b75796fc2a909e390ed","quote":"- drie weken wat de werknemers betreft die tussen zes maanden en minder dan twaalf maanden"},{"id":"e46","sourceId":"employment-contracts-act-1978","passageId":"p-c31e1b75796fc2a909e390ed","quote":"- vier weken wat de werknemers betreft die tussen twaalf maanden en minder dan achttien maanden"},{"id":"e47","sourceId":"employment-contracts-act-1978","passageId":"p-c31e1b75796fc2a909e390ed","quote":"- vijf weken wat de werknemers betreft die tussen achttien maanden en minder dan vierentwintig maanden"},{"id":"e48","sourceId":"employment-contracts-act-1978","passageId":"p-338c65a89b82c464c2010fef","quote":"- zes weken wat de werknemers betreft die tussen twee jaar en minder dan vier jaar"},{"id":"e49","sourceId":"employment-contracts-act-1978","passageId":"p-338c65a89b82c464c2010fef","quote":"- zeven weken wat de werknemers betreft die tussen vier jaar en minder dan vijf jaar"},{"id":"e50","sourceId":"employment-contracts-act-1978","passageId":"p-338c65a89b82c464c2010fef","quote":"- negen weken wat de werknemers betreft die tussen vijf jaar en minder dan zes jaar"},{"id":"e51","sourceId":"employment-contracts-act-1978","passageId":"p-338c65a89b82c464c2010fef","quote":"- tien weken wat de werknemers betreft die tussen zes jaar en minder dan zeven jaar"},{"id":"e52","sourceId":"employment-contracts-act-1978","passageId":"p-338c65a89b82c464c2010fef","quote":"- twaalf weken wat de werknemers betreft die tussen zeven jaar en minder dan acht jaar"},{"id":"e53","sourceId":"employment-contracts-act-1978","passageId":"p-338c65a89b82c464c2010fef","quote":"- dertien weken wat de werknemers betreft die acht jaar of meer"},{"id":"e54","sourceId":"employment-contracts-act-1978","passageId":"p-e61844f8077ddb2905fab5e4","quote":"Indien het ontslag gegeven wordt om aan de voor onbepaalde tijd gesloten arbeidsovereenkomst een einde te maken vanaf de eerste dag van de maand volgend op de maand waarin de werknemer de wettelijke pensioenleeftijd bereikt, bedraagt de opzeggingstermijn maximaal zesentwintig weken wanneer het ontslag van de werkgever uitgaat."},{"id":"e55","sourceId":"employment-contracts-act-1978","passageId":"p-e61844f8077ddb2905fab5e4","quote":"(1)<Ingevoegd bij W 2013-12-26/08, art. 7, 080; Inwerkingtreding : 01-01-2014>"},{"id":"e56","sourceId":"employment-contracts-act-1978","passageId":"p-08d8ea4057b8711c0d292ae6","quote":"heeft de werknemer het recht de overeenkomst zonder opzegging te"},{"id":"e57","sourceId":"employment-contracts-act-1978","passageId":"p-08d8ea4057b8711c0d292ae6","quote":"Als de in het artikel 50 bedoelde schorsing"},{"id":"e58","sourceId":"employment-contracts-act-1978","passageId":"p-08d8ea4057b8711c0d292ae6","quote":"maand overschrijdt, heeft de werknemer hetzelfde recht."},{"id":"e59","sourceId":"employment-contracts-act-1978","passageId":"p-8dc2df2af5f63adea9f49d6b","quote":"Als de overeenkomst is gesloten voor een bepaalde tijd van minder dan drie maanden of voor een duidelijk omschreven werk waarvan de uitvoering normaal een tewerkstelling van minder dan drie maanden vergt, mag de werkgever, bij arbeidsongeschiktheid wegens ziekte of ongeval die meer dan zeven dagen duurt"},{"id":"e60","sourceId":"employment-contracts-act-1978","passageId":"p-338c65a89b82c464c2010fef","quote":"De werknemer die door zijn werkgever werd ontslagen door middel van een opzeggingstermijn, kan aan de overeenkomst een einde maken mits een verkorte opzeggingstermijn wanneer hij een andere dienstbetrekking heeft gevonden."},{"id":"e61","sourceId":"employment-contracts-act-1978","passageId":"p-338c65a89b82c464c2010fef","quote":"week wat de werknemer betreft die minder dan zes maanden"},{"id":"e62","sourceId":"employment-contracts-act-1978","passageId":"p-338c65a89b82c464c2010fef","quote":"- drie weken wat de werknemer betreft die tussen zes maanden en minder dan een jaar"},{"id":"e63","sourceId":"employment-contracts-act-1978","passageId":"p-338c65a89b82c464c2010fef","quote":"- vier weken wat de werknemer betreft die een jaar of meer"},{"id":"e64","sourceId":"employment-contracts-act-1978","passageId":"p-338c65a89b82c464c2010fef","quote":"(6)<W 2026-06-03/04, art. 4, 120; Inwerkingtreding : 01-08-2026>"},{"id":"e65","sourceId":"employment-contracts-act-1978","passageId":"p-39beb5ef41a41f434b5ce2b0","quote":"De opzeggingstermijn die de werknemer moet naleven, wordt verkort tot zeven dagen in het kader van wedertewerkstellingsprogramma's bedoeld in artikel 6,"},{"id":"e66","sourceId":"employment-contracts-act-1978","passageId":"p-48db36317e5d7756c02bcdec","quote":"De opzeggingstermijnen worden berekend met inachtneming van de verworven anci"},{"id":"e67","sourceId":"employment-contracts-act-1978","passageId":"p-48db36317e5d7756c02bcdec","quote":"wordt verstaan de periode gedurende dewelke de werknemer ononderbroken in dienst is gebleven van dezelfde onderneming."},{"id":"e68","sourceId":"employment-contracts-act-1978","passageId":"p-48db36317e5d7756c02bcdec","quote":"Wanneer de opzegging wordt gegeven door de werkgever, komt bovendien de vroegere periode van tewerkstelling, die een werknemer als uitzendkracht heeft verricht bij de werkgever in de hoedanigheid van gebruiker, in aanmerking voor de berekening van de anci"},{"id":"e69","sourceId":"employment-contracts-act-1978","passageId":"p-48db36317e5d7756c02bcdec","quote":"voor zover de aanwerving volgt op de periode van uitzendarbeid en de functie uitgeoefend bij de werkgever identiek is aan deze die als uitzendkracht werd uitgeoefend. Elke periode van inactiviteit van zeven dagen of minder geldt als een periode van tewerkstelling als uitzendkracht."},{"id":"e70","sourceId":"employment-contracts-act-1978","passageId":"p-17175eab05756527b42e3ac6","quote":"Wanneer de duur van de verbintenis ��n maand niet overschrijdt, bedraagt de opzeggingstermijn welke door de werkgever moet in acht genomen worden drie dagen en diegene die moet in acht genomen worden door de student ��n dag. Deze termijnen zijn respectievelijk zeven en drie dagen wanneer de duur van de verbintenis ��n maand overschrijdt."},{"id":"e71","sourceId":"employment-contracts-act-1978","passageId":"p-c275dc6a28bdc368696469ea","quote":"De eerste drie arbeidsdagen worden als proeftijd beschouwd."},{"id":"e72","sourceId":"employment-contracts-act-1978","passageId":"p-c275dc6a28bdc368696469ea","quote":"zonder opzegging noch vergoeding"},{"id":"e73","sourceId":"employment-contracts-act-1978","passageId":"p-de9dc74577365114457ab1a0","quote":"dan gelden voor de werkgever inzake deze overeenkomst dezelfde voorwaarden als voor de arbeidsovereenkomst voor onbepaalde tijd"},{"id":"e74","sourceId":"employment-contracts-act-1978","passageId":"p-d4d34dbfd942098e8af3e421","quote":"tijdens de eerste helft van de overeengekomen duurtijd en zonder dat de periode waarin opzegging mogelijk is zes maanden kan overschrijden, mits naleving van de opzeggingstermijnen bepaald in artikel 37/2."},{"id":"e75","sourceId":"employment-contracts-act-1978","passageId":"p-d4d34dbfd942098e8af3e421","quote":"slechts worden toegepast op de eerste overeenkomst die de partijen hebben gesloten."},{"id":"e76","sourceId":"employment-contracts-act-1978","passageId":"p-b909ef42984111f801179c22","quote":"kan in dienst worden genomen onder voorwaarden die afwijken van deze wet, wat de duur van de overeenkomst en de opzeggingstermijn betreft."},{"id":"e77","sourceId":"employment-contracts-act-1978","passageId":"p-b909ef42984111f801179c22","quote":"moeten schriftelijk voor elke werknemer afzonderlijk worden vastgesteld uiterlijk op het tijdstip waarop deze werknemer in dienst treedt."},{"id":"e78","sourceId":"employment-contracts-act-1978","passageId":"p-13374d765bda058856fcebb7","quote":"Elke partij kan de overeenkomst zonder opzegging of"},{"id":"e79","sourceId":"employment-contracts-act-1978","passageId":"p-13374d765bda058856fcebb7","quote":"om een dringende reden die aan het oordeel van de rechter wordt overgelaten"},{"id":"e80","sourceId":"unified-status-act-2013-12-26","passageId":"p-143605cc87fbda2795384171","quote":"- één week wat de werknemer betreft die minder dan drie maanden anciënniteit telt;\n- twee weken wat de werknemer betreft die tussen drie maanden en minder dan zes maanden anciënniteit telt;"},{"id":"e81","sourceId":"unified-status-act-2013-12-26","passageId":"p-685c522352731d4143c80b7f","quote":"Voor de bedienden van wie het jaarlijks loon 32.254 euro overschrijdt op 31 december 2013, wordt die termijn, in afwijking van het tweede lid, vastgesteld op een maand per begonnen jaar"},{"id":"e82","sourceId":"unified-status-act-2013-12-26","passageId":"p-685c522352731d4143c80b7f","quote":"bij opzegging door de werkgever, met een minimum van drie maanden, tenzij op die datum van 31 december 2013 een geldige clausule inzake de opzeggingstermijn bestaat, in welk geval toepassing wordt gemaakt van die clausule."},{"id":"e83","sourceId":"unified-status-act-2013-12-26","passageId":"p-685c522352731d4143c80b7f","quote":"(2)<W 2023-11-05/04, art. 19, 004; Inwerkingtreding : 28-10-2023>"},{"id":"e84","sourceId":"employment-contracts-act-1978","passageId":"p-de9dc74577365114457ab1a0","quote":"Het vorige lid is niet van toepassing wanneer de werkgever kan bewijzen dat het ontbreken van de vermelding van het werkrooster of van de verwijzing naar het toepasselijk werkrooster in het arbeidsreglement de student geen enkele schade berokkent."},{"id":"e85","sourceId":"employment-contracts-act-1978","passageId":"p-1f301fb5cb41c4ecdc16a91e","quote":"Van de opzeggingstermijnen bepaald in artikel 37/2, kan niet worden afgeweken bij een collectieve arbeidsovereenkomst"}],"actor":{"text":"Employer or employee giving notice, except under a student contract (see the exceptions).","evidenceIds":["e1","e6","e70"]},"action":{"text":"Subject to the exceptions below, must observe the art. 37/2 notice period based on seniority: employer notice from one week (< 6 months, for contracts starting from 1 August 2026; earlier contracts keep the older rows below 6 months, see timing) rising stepwise to 15 weeks (4-5 years), then +3 weeks per started year, +2 from 20 years, +1 from 21 years, with a 52-week cap for contracts starting from 1 June 2026; employee notice on a shorter separate scale.","evidenceIds":["e1","e2","e3","e6","e70","e4","e5","e7","e12","e13"]},"conditions":[{"text":"Seniority is the period in which the worker stayed in the service of the same undertaking without interruption, taken at the moment the notice period starts. For notice by the employer, earlier work as an agency worker at that employer also counts, up to one year, if the recruitment follows that period and the function is identical; an inactive period of seven days or less counts as agency work (art. 37/4).","evidenceIds":["e66","e67","e68","e69"]},{"text":"A collective agreement concluded in a joint committee or subcommittee cannot derogate from the notice periods of art. 37/2 (art. 37/3).","evidenceIds":["e85"]}],"exceptions":[{"text":"A worker who was dismissed with notice and has found other employment may end the contract with a shorter notice: one week under 6 months of seniority, three weeks from 6 months to under 1 year, four weeks from 1 year (art. 37/2, § 3). The one-week row below 6 months applies only to contracts whose performance starts from 1 August 2026 (art. 5 of the Act of 3 June 2026). For contracts whose performance started earlier, the rows of the Act of 26 December 2013 still apply: one week under 3 months of seniority and two weeks from 3 to under 6 months.","evidenceIds":["e60","e61","e62","e63","e64","e12","e13","e80"]},{"text":"The notice the worker must observe is shortened to seven days within the re-employment programmes referred to in art. 6, § 1, IX, 2° of the Special Act of 8 August 1980 (art. 37/5).","evidenceIds":["e65"]},{"text":"Employer notice is at most 26 weeks when it is given to end a contract of indefinite duration from the first day of the month after the month in which the worker reaches the statutory pension age (art. 37/6, in force 1 January 2014).","evidenceIds":["e54","e55"]},{"text":"The worker may end the contract without notice during the periods of full suspension or partial work under arts. 51 and 77/4, and when a suspension under art. 50 lasts more than one month (art. 37/7, § 1). For a contract for a fixed term or a clearly defined work of less than three months, the employer may end it without compensation when incapacity through illness or accident lasts more than seven days, once the notice period of art. 40, § 2, first paragraph, has passed (art. 37/9).","evidenceIds":["e56","e57","e58","e59"]},{"text":"Workers whose employment contract began before 1 January 2014 (Act of 26 December 2013, arts. 67 to 69, as the text reads since 28 October 2023): on dismissal by the employer the notice period is the sum of two parts. Part one is calculated on the uninterrupted seniority acquired on 31 December 2013 under the statutory, regulatory and collectively agreed rules in force on that date for a notice notified on that date. For white-collar workers whose yearly pay exceeded EUR 32,254 on 31 December 2013, part one is instead one month per started year of seniority, with a minimum of three months, unless a valid clause on the notice period existed on 31 December 2013; then that clause applies (art. 68, third paragraph). Part two is calculated on the seniority acquired from 1 January 2014 under the rules in force when notice is given, that is the art. 37/2 scale.","evidenceIds":["e22","e23","e24","e25","e81","e82","e83"]},{"text":"Student contracts (title VII of the Act) do not follow the art. 37/2 scale. Where the engagement does not exceed one month, the notice is three days for the employer and one day for the student; where it exceeds one month, seven days for the employer and three days for the student (art. 130). During the first three working days, a trial period, either party may end the contract without notice or compensation (art. 127). Where there is no written contract under art. 123, or it lacks the start and end dates or the work schedule, the employer is bound by the conditions of an open-ended contract; this does not apply where the employer proves that the missing work schedule, or the missing reference to the applicable schedule in the work rules, caused the student no harm (art. 126, second and third paragraphs). Details are in lk-d669b23c-e04d-46f2-95a1-aca2c01fd825.","evidenceIds":["e70","e71","e72","e73","e84"]},{"text":"Contracts for a fixed term or a clearly defined work can be ended with art. 37/2 notice only during the first half of the agreed term and for at most six months, and only the first of successive contracts (art. 40, §§ 2 and 3); afterwards ending the contract early without urgent reason costs an indemnity (see lk-2e634006-dfbf-4305-a627-793dff04b422).","evidenceIds":["e74","e75"]},{"text":"Replacement contracts (for a worker whose contract is suspended for a reason other than lack of work for economic reasons, bad weather, strike or lock-out) may set a notice period that departs from the Act, if the reason, the identity of the replaced worker and the conditions are put in writing at the latest when the replacement starts (art. 11ter, § 1; see lk-4a87503f-a2c6-45c5-a806-049693287cd9).","evidenceIds":["e76","e77"]},{"text":"Urgent reason: either party may end the contract without notice, or before the notice period has run out, for an urgent reason, which the court assesses (art. 35, with its three-working-day limits).","evidenceIds":["e78","e79"]}],"timing":[{"text":"For contracts whose performance starts from 1 June 2026: 52 weeks for 17 or more years of seniority, without further build-up.","evidenceIds":["e4","e5","e7"]},{"text":"The employer scale of § 1 and the employee scale of § 2 as archived carry amendment markers 4 and 5: Act of 3 June 2026, arts. 2 and 3, in force 1 August 2026. § 1/1 (52-week cap) carries marker 3: Act of 18 May 2026, art. 24, in force 1 June 2026.","evidenceIds":["e8","e9","e7"]},{"text":"Transitional rule of the Act of 3 June 2026 (art. 5): the notice periods that its changes introduce for workers with less than six months of seniority apply only to employment contracts whose performance, as agreed by employer and worker, starts from the date the Act enters into force. The Act was published on 15 June 2026 and enters into force on the first day of the second month after publication (art. 6), which Justel records as 1 August 2026. For contracts whose performance started before 1 August 2026, notice with less than six months of seniority therefore still follows the wording that applied before that date, whenever the notice is given: for employer notice the wording of the Act of 26 March 2018 and for employee notice the wording of the Act of 26 December 2013 (both in the next entry).","evidenceIds":["e10","e11","e12","e13","e14"]},{"text":"Earlier wording below six months of seniority: art. 37/2 as inserted by art. 3 of the Act of 26 December 2013 (in force 1 January 2014) set employer notice at two weeks under three months and four weeks from three to under six months, and employee notice at one week under three months and two weeks from three to under six months. The employee scale of § 2 kept that wording until the Act of 3 June 2026 replaced it. The first paragraph of § 1 (employer scale) was replaced in between by art. 2 of the Act of 26 March 2018 on the strengthening of economic growth and social cohesion: one week under three months of seniority, three weeks from three to under four months, four weeks from four to under five months and five weeks from five to under six months; from six months upwards its rows repeat the 2013 rows (six weeks from six to under nine months, up to fifteen weeks from four to under five years). That section of the Act entered into force on the first day of the second month after the month of publication (art. 4; published 30 March 2018, so 1 May 2018, as Justel also records), and notices notified before that date keep all their effects (art. 3): the 2018 employer rows apply by the date of the notice, to notices given from 1 May 2018. They remain the employer rows below six months for contracts whose performance started before 1 August 2026. From six months of seniority upwards the 2013 rows, the 2018 rows and the rows in force from 1 August 2026 are the same.","evidenceIds":["e15","e16","e17","e18","e19","e20","e21","e26","e27","e28","e29","e30","e31","e32","e33","e34"]}],"quantities":[{"text":"Employer notice (§ 1): 1 week under 6 months of seniority for contracts starting from 1 August 2026 (for earlier contracts 1 week under 3 months, 3 weeks from 3 to under 4 months, 4 from 4 to under 5 and 5 from 5 to under 6); 6 weeks from 6 to under 9 months; 7 from 9 to under 12 months; 8 from 12 to under 15 months; 9 from 15 to under 18 months; 10 from 18 to under 21 months; 11 from 21 to under 24 months; 12 from 2 to under 3 years; 13 from 3 to under 4 years; 15 from 4 to under 5 years; from 5 years 3 more weeks per started year, from 20 years 2 more, from 21 years 1 more. For contracts starting from 1 June 2026 the period stays at 52 weeks from 17 years of seniority. Contracts that began before 2014: see the exceptions.","evidenceIds":["e1","e44","e35","e36","e37","e38","e39","e40","e41","e42","e43","e2","e3","e27","e28","e29","e30","e12","e13","e4","e5","e7"]},{"text":"Employee notice (§ 2): 1 week under 6 months of seniority for contracts starting from 1 August 2026 (for earlier contracts 1 week under 3 months and 2 weeks from 3 to under 6 months); 3 weeks from 6 to under 12 months; 4 from 12 to under 18 months; 5 from 18 to under 24 months; 6 from 2 to under 4 years; 7 from 4 to under 5 years; 9 from 5 to under 6 years; 10 from 6 to under 7 years; 12 from 7 to under 8 years; 13 from 8 years.","evidenceIds":["e6","e44","e45","e46","e47","e48","e49","e50","e51","e52","e53","e19","e12","e13"]}],"limitations":["Research package rq-c40633f1c74f5c00fb08d289bf0d25dd; reading of the archived Justel consolidated text of the Act of 3 July 1978 on employment contracts (law), text updated to 15 June 2026.","Amendments after 15 June 2026, implementing royal decrees, sector agreements, current applicability and effective period are unverified except where the footnoted entry-into-force dates are quoted.","Art. 37/1 (start of the notice on the Monday after the week in which it was notified) does not change the length of the notice period. Arts. 37/6 to 37/9 were read: 37/6, 37/7, § 1, and 37/9 are stated as exceptions; art. 37/7, § 2 (whether notice runs during a suspension) and art. 37/8 (compensation when the employer ends the contract during incapacity that began after notice) do not change the length of the notice period. Art. 37/11 lets notice be shortened to at least 26 weeks for unemployment with company supplement in a recognised undertaking in difficulties or restructuring; its conditions are set by royal decree and are not described here.","No executable rule; the conditions and exceptions stated are not necessarily complete.","The scales rest on four Acts: the Act of 26 December 2013 (unified-status-act-2013-12-26, Justel text updated to 23 November 2023), the Act of 26 March 2018 (economic-growth-social-cohesion-act-2018-03-26, Justel text updated to 10 November 2022, arts. 2 to 4 only), the Act of 18 May 2026 (labour-act-2026-05-18, art. 24, passage p-a0babd7ba82737b2e2054fbc) and the Act of 3 June 2026 (notice-periods-act-2026-06-03). The Act of 3 June 2026 changes only the rows below six months of seniority. That its art. 5 also keeps the old rows of the counter-notice of § 3 for older contracts follows from its wording ('the changes provided by this Act'); the parliamentary documents were not read.","The 2018 employer rows applied by the date of the notice, to every employer notice given from 1 May 2018 whatever the start date of the contract; since 1 August 2026 they apply only to contracts whose performance started before that date.","Not worked out here: art. 70 of the Act of 26 December 2013, which set shorter periods for notices given until 31 December 2017 in sectors whose notice periods had been fixed by royal decree, with a § 4 for workers on temporary and mobile work sites that the Constitutional Court annulled (judgment no. 116/2015, effects kept until 31 December 2017, according to Justel's note).","Update 2026-12-10: two PC 124 notice decrees are now archived. The royal decree of 10 December 2012 (pc124-notice-periods-royal-decree-2012-12-10, in force 1 January 2013, based on arts. 61, § 1 and 64 of the Employment Contracts Act) set employer notice for PC 124 manual workers to whom the former art. 65/1 applied at four working days (under six months of seniority), sixteen days (six months to under three years), thirty-two days (three to under twenty years) and sixty-four days (twenty years or more), art. 3, passage p-29227defb532b364e6fda99e. The royal decree of 2 June 2013 (pc124-notice-periods-royal-decree-2013-06-02) only repeals art. 3 of the royal decree of 13 January 1982 for PC 124 from 27 June 2013; the 1982 decree itself is not archived. No claim is added: whether and how these sector periods form part one of the two-part calculation for PC 124 manual workers hired before 2014 (together with art. 70 of the Act of 26 December 2013, not worked out here) is a legal judgement outside this proposition, which states the general art. 37/2 scale. Do not compute a PC 124 part one from this proposition.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from economic-growth-social-cohesion-act-2018-03-26 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: the 26-week maximum from the statutory pension age (art. 37/6) and the derogations of arts. 37/7 and 37/9 were added, and all rows of both scales are stated."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-08-01","evidenceIds":["e8","e9","e64","e11","e14"],"note":"Latest start among the parts: the rows below six months of seniority (art. 37/2, §§ 1 to 3) as replaced by the Act of 3 June 2026, in force on 1 August 2026 and only for contracts whose performance starts from that day (art. 5). The maximum of 52 weeks applies to contracts whose performance starts from 1 June 2026. The other rows are older: employer rows from 1 May 2018 and employee rows from 1 January 2014, with the same periods. For contracts that started earlier, the record states the older rows that still apply."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-1e0a77f8-2b09-4a89-9c29-13ef04dbfcbd

- inputSha256: `680ebac211155cef96dba0706259eaebda11378a1c78b635c5e7e2ab6171be5b`
- dependencyDigests: `{}`
- passages: construction-works-act-1960/p-0c102377645fc933f9e8f671 (context), construction-works-act-1960/p-986609faabbe7913c762783c (cited), construction-works-act-1960/p-971950b6d9bd33b7075df9f9 (cited), construction-works-act-1960/p-fe1d1ca5e81626ec3fc990c0 (cited), construction-works-act-1960/p-66615fc5718399624c7d620f (cited), construction-works-act-1960/p-975d7e2cb4a7c33ccbc7c28b (context), labour-act-2026-05-18/p-0e2672651bd0c1030ac0dcd7 (context), labour-act-2026-05-18/p-f3bbac31fd30bbde2ace9ece (cited), labour-act-2026-05-18/p-85e756603e1922d816b60b99 (cited), labour-act-2026-05-18/p-ddac4ba095c1cfb9a5c6b7ed (context), labour-act-2026-05-18/p-c7941fd8be18b89d8707f501 (cited), labour-act-2026-05-18/p-478bf5d4b733f9310fa538a1 (context), labour-act-2026-05-18/p-1716dd217ba265e7c67b0859 (context), labour-act-2026-05-18/p-f8b8c21d2b3ecefc6036adf2 (cited), labour-act-2026-05-18/p-133366f3c17fbe7a268d210a (context), labour-act-2026-05-18/p-1fbc7e78e4b43d985f8c49e7 (context), labour-act-2026-05-18/p-ee2ac9d30f1dd5f007cf45eb (cited), labour-act-2026-05-18/p-a0babd7ba82737b2e2054fbc (context), labour-act-2026-05-18/p-76ba830dd18525c1bbaad57c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1e0a77f8-2b09-4a89-9c29-13ef04dbfcbd","kind":"prohibition","title":"Ban on construction works on Saturdays, Sundays and public holidays (Act of 6 April 1960, art. 4, 2° to 4°, as in force from 1 June 2026): works covered by the Act may not be carried out on Saturday (or the part of Saturday on which construction workers have rest under the law or a generally binding joint-committee agreement), on Sunday, or on a public holiday or replacement day for which the person concerned is paid under the Public Holidays Act of 4 January 1974; derogations under working-time and rest-day legislation remain possible (art. 5) and infringements are handled under the Social Penal Code (art. 6); art. 4, 1° and art. 4bis were repealed from 1 June 2026 by arts. 19 and 20 of the Act of 18 May 2026, which leave 2° to 4° unchanged","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"construction-works-act-1960","passageId":"p-986609faabbe7913c762783c","quote":"Art. 4.De werken waarop deze wet van toepassing is mogen niet uitgevoerd worden :"},{"id":"e2","sourceId":"construction-works-act-1960","passageId":"p-986609faabbe7913c762783c","quote":"'s zaterdags of gedurende het gedeelte van de zaterdag tijdens hetwelk, door of krachtens de wet of bij toepassing van een bij koninklijk besluit algemeen verbindend verklaarde"},{"id":"e3","sourceId":"construction-works-act-1960","passageId":"p-986609faabbe7913c762783c","quote":"aan de werknemers van de bouwnijverheid of van een tak ervan rust is toegestaan;"},{"id":"e4","sourceId":"construction-works-act-1960","passageId":"p-986609faabbe7913c762783c","quote":"'s zondags;"},{"id":"e5","sourceId":"construction-works-act-1960","passageId":"p-986609faabbe7913c762783c","quote":"op een feestdag of een dag ter vervanging voor de welke belanghebbende zijn loon ontvangt bij toepassing of krachtens (de wet van 4 januari 1974 betreffende de feestdagen.)"},{"id":"e6","sourceId":"construction-works-act-1960","passageId":"p-986609faabbe7913c762783c","quote":"(1)<W 2026-05-18/10, art. 19, 005; Inwerkingtreding : 01-06-2026>"},{"id":"e7","sourceId":"construction-works-act-1960","passageId":"p-fe1d1ca5e81626ec3fc990c0","quote":"Er wordt geen afbreuk gedaan aan de afwijkende bepalingen, vervat in de wetten en besluiten betreffende de arbeidsduur en de rustdagen."},{"id":"e8","sourceId":"construction-works-act-1960","passageId":"p-66615fc5718399624c7d620f","quote":"De inbreuken op de bepalingen van deze wet en van de uitvoeringsbesluiten ervan worden opgespoord, vastgesteld en bestraft overeenkomstig het Sociaal Strafwetboek."},{"id":"e9","sourceId":"labour-act-2026-05-18","passageId":"p-f3bbac31fd30bbde2ace9ece","quote":"Art. 19. In artikel 4 van de wet van 6 april 1960 betreffende de uitvoering van bouwwerken wordt de bepaling onder 1° opgeheven."},{"id":"e10","sourceId":"labour-act-2026-05-18","passageId":"p-c7941fd8be18b89d8707f501","quote":"De afdelingen 1, 2, en 4 treden in werking op 1 juni 2026."},{"id":"e11","sourceId":"labour-act-2026-05-18","passageId":"p-f8b8c21d2b3ecefc6036adf2","quote":"Afdeling 4. - Nachtarbeid"},{"id":"e12","sourceId":"labour-act-2026-05-18","passageId":"p-ee2ac9d30f1dd5f007cf45eb","quote":"Afdeling 5. - Beperking van de maximale duur van de opzeggingstermijn"},{"id":"e13","sourceId":"labour-act-2026-05-18","passageId":"p-85e756603e1922d816b60b99","quote":"Art. 20. Artikel 4bis van dezelfde wet, ingevoegd bij koninklijk besluit van 23 oktober 1978, wordt opgeheven."},{"id":"e14","sourceId":"construction-works-act-1960","passageId":"p-971950b6d9bd33b7075df9f9","quote":"<Opgeheven bij W 2026-05-18/10, art. 20, 005; Inwerkingtreding : 01-06-2026>"},{"id":"e15","sourceId":"construction-works-act-1960","passageId":"p-fe1d1ca5e81626ec3fc990c0","quote":"moet de Minister tot wiens bevoegdheid de arbeid behoort, op de hoogte worden gebracht op de wijze en binnen de termijn door de Koning vastgesteld, tenzij het een in het (arbeidsreglement) voorziene arbeidsregeling betreft."},{"id":"e16","sourceId":"construction-works-act-1960","passageId":"p-fe1d1ca5e81626ec3fc990c0","quote":"De werkgever die geen arbeidsreglement ter beschikking heeft op de plaats waar de werken worden uitgevoerd waarop deze wet van toepassing is, kan de afwijkingen bedoeld in het eerste lid niet inroepen."}],"actor":{"text":"Anyone carrying out works covered by the Act of 6 April 1960 (see its arts. 1-3).","evidenceIds":["e1"]},"action":{"text":"Do not carry out the covered works on Saturdays (or the part of Saturday that is rest time for construction workers by law or a generally binding collective agreement), on Sundays, or on public holidays or paid replacement days.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"Infringements of the Act and its implementing decrees are detected, established and punished under the Social Penal Code.","evidenceIds":["e8"]}],"exceptions":[{"text":"Derogations in the laws and decrees on working time and rest days remain applicable (art. 5; see the separate proposition on notifying them).","evidenceIds":["e7"]},{"text":"Limits of art. 5: work done under these derogations outside the bounds of art. 4 must be reported to the competent minister unless it follows a schedule in the work rules, and an employer that has no work rules available at the place where the works are carried out cannot rely on the derogations (notification: lk-c03b8859-b6b8-4bd6-ba52-5a53312477cb).","evidenceIds":["e15","e16"]}],"timing":[{"text":"Art. 4, 1° was repealed by art. 19 of the Act of 18 May 2026, which repeals point 1° only, so points 2° to 4° keep their wording. Art. 19 sits in section 4 (night work) of that Act, between the headings of sections 4 and 5, and art. 27 brings section 4 into force on 1 June 2026; the Justel note under art. 4 gives the same date. Art. 19 does not touch 2° to 4°; on the saved texts their wording, last amended in 1971 and 1978, is the one in force on 10 December 2026.","evidenceIds":["e6","e9","e10","e11","e12"]},{"text":"Art. 4bis was repealed by art. 20 of the same Act, in the same section, also from 1 June 2026.","evidenceIds":["e13","e14","e10"]}],"limitations":["Research package rq-19c247afa707564800fa3d06d170cac8 (construction-works-act-1960). Assigned passages p-986609faabbe7913c762783c, p-fe1d1ca5e81626ec3fc990c0; art. 6 (p-66615fc5718399624c7d620f) is neighbouring context. Added on 10 December 2026 for the repeals: art. 4bis of the 1960 Act (p-971950b6d9bd33b7075df9f9) and arts. 19, 20 and 27 and the headings of sections 4 and 5 of the Act of 18 May 2026 (labour-act-2026-05-18, p-f3bbac31fd30bbde2ace9ece, p-85e756603e1922d816b60b99, p-c7941fd8be18b89d8707f501, p-f8b8c21d2b3ecefc6036adf2, p-ee2ac9d30f1dd5f007cf45eb).","Source: Justel consolidated Dutch text of the Act of 6 April 1960 on the execution of construction works, updated to 1 June 2026; its list of amendments ends with the Act of 18 May 2026 (arts. 4 and 4bis). The wording of art. 4, 1° and art. 4bis before 1 June 2026 is not in the copy or in the Act of 18 May 2026; that the repeals sit in that Act's section on night work does not say what they provided, so no claim is made about them. Amendments published after the copies' update date of 1 June 2026 could not be checked on 10 December 2026 (the Justel site answered this environment with a bot check); on the saved texts the quoted provisions are the version in force on 10 December 2026, so far as no later amendment exists.","The exemptions of art. 3 (owner, mutual help, household works, ancillary works, self-employed working alone) limit who the ban reaches. Joint-committee 124 agreements allow specific Saturday work (for example students and up to 96 hours a year in listed cases), already proposed from other sources; how they interact with art. 4 is outside this proposition. The level of sanction in the Social Penal Code was not read. The royal decree of 17 January 2002 (pc124-working-day-limits-royal-decree-2002), which makes binding the PC 124 agreement extending the start and end limits of the working day, cites art. 4 of this Act as its basis; since the Saturday, Sunday and holiday points remain and point 1° is gone, whether those working-day limits still rest on the Act after 1 June 2026 was not checked here.","For Flie: an office warning when work is planned, or a worker records time, on a Saturday, Sunday or public holiday on a site the administrator marked as covered. The warning must not block the worker or rewrite the record, and must say that derogations may apply.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from labour-act-2026-05-18 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: the limits of art. 5 on the derogations are stated."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-06-01","evidenceIds":["e6","e9","e10"],"note":"Start of art. 4 in the wording stated here, without 1°: arts. 19 and 20 of the Act of 18 May 2026, in force on 1 June 2026 (art. 27). The ban on work on Saturdays, Sundays and public holidays (2° to 4°) is much older; its archived wording was last changed in 1978, and it was not changed on 1 June 2026."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-251e81ce-8b55-458e-bb92-00471f68b53e

- inputSha256: `36ef86aab2146d7671e6081d66c2fbad96f7259c4effff6ae90b06645700d7f2`
- dependencyDigests: `{}`
- passages: circular-2020-c-38-withholding-exemption-construction-teams/p-d30da88df3cd0277dbb441b3 (context), circular-2020-c-38-withholding-exemption-construction-teams/p-b48bf6f85b557ca01570ac17 (cited), circular-2020-c-38-withholding-exemption-construction-teams/p-32b36fa593396f42b8bf341e (context), circular-2020-c-38-withholding-exemption-construction-teams/p-d0fe7b2ba960b90ab893cc41 (context), circular-2020-c-38-withholding-exemption-construction-teams/p-6490e9c4b767e939e1318d64 (cited), circular-2020-c-38-withholding-exemption-construction-teams/p-4378bc5f9a5a0216fceb0c33 (context), itc-royal-decree-annex-iiiter-income-2026/p-46a8eda6f295537358608914 (context), itc-royal-decree-annex-iiiter-income-2026/p-1a304bfcedca2274bf8d636c (cited), itc-royal-decree-annex-iiiter-income-2026/p-b1b11550d7a851c63c68f4d2 (cited), itc-royal-decree-annex-iiiter-income-2026/p-c758c1a81aa0c8237f5b51fd (context), kb-wib-92-amendment-royal-decree-2022-05-19-art-95-2/p-b9ddc3f78ce1c643153cad80 (context), kb-wib-92-amendment-royal-decree-2022-05-19-art-95-2/p-55f322ab5f93bc0494595b75 (cited), kb-wib-92-amendment-royal-decree-2022-05-19-art-95-2/p-1e5ecad694676ac0b849ae3d (context), income-tax-code-art-275-5-income-2026/p-4500cac5b5f4a47e21e163d6 (context), income-tax-code-art-275-5-income-2026/p-8e67ee0e9ea68f8ac2f18d59 (cited), income-tax-code-art-275-5-income-2026/p-5df3128b5bbbadbb8420ed5f (cited), various-fiscal-provisions-act-2022-12-21/p-2a5a30e9cecc3477a0f0e8d4 (context), various-fiscal-provisions-act-2022-12-21/p-ccf12a835df92647c7290ca6 (cited), various-fiscal-provisions-act-2022-12-21/p-a42c9244ff3dead8efe5a3c6 (context), various-fiscal-provisions-act-2022-12-21/p-ba4816977349efc010a2c153 (context), various-fiscal-provisions-act-2022-12-21/p-8a973d72eaf3434e15de1e4b (cited), various-fiscal-provisions-act-2022-12-21/p-6b1bbb5e4f86596d5f98baaa (context), various-fiscal-provisions-act-2022-12-21/p-479d72bc07c2501585e9d58e (context), various-fiscal-provisions-act-2022-12-21/p-d2b08c8dcff17159cff4cab5 (cited), various-fiscal-provisions-act-2022-12-21/p-c52de86e4e48fa72e60af32b (context), agency-agreement-team-work-royal-decree-2024-09-16/p-572a05b3e164d7fb6793e897 (context), agency-agreement-team-work-royal-decree-2024-09-16/p-3058c4c742a1c9db7fdc8eda (cited), agency-agreement-team-work-royal-decree-2024-09-16/p-5d888860d67a6632312d46d2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-251e81ce-8b55-458e-bb92-00471f68b53e","kind":"obligation","title":"Burden of proof and records for the construction team-work withholding exemption","actor":{"text":"Employer or temporary work agency claiming the exemption.","evidenceIds":["e1","e5"]},"action":{"text":"The employer or temporary work agency claiming the exemption bears the burden of proof of the factual elements giving rise to it (circular 2020/C/38, guidance). The team-work paragraph of art. 275/5 WIB 92 (§ 5) has no proof clause of its own beyond the agency clause (an agency is treated like the user undertaking only if it can prove that it meets all conditions of the article); § 6 leaves the formalities of the article to the King. For remuneration paid or granted from 1 April 2022 those formalities are in point V/3 of annex IIIter KB/WIB 92 (art. 95², § 4): the employer must keep a monthly nominative list per worker, and per site proof of the art. 30bis declaration, available to the administration (see the conditions). The proof clause of § 1 (shift work with shift premiums) is not applied to § 5 here; whether it reaches § 5 through the deeming provisions is not stated in § 5 itself.","evidenceIds":["e1","e5","e12","e14","e6","e11"]},"conditions":[{"text":"Per circular 2020/C/38 (guidance, not law), registration on the worksites (registratie op de werven) is one possible means of proof.","evidenceIds":["e1"]},{"text":"Context from circular 2020/C/38 (guidance, not law): the circular reproduces the proof clause of § 1 of art. 275/5 (the employer proves, on the occasion of the withholding tax return, that the workers did the work in the return period, the King setting the modalities). That is the § 1 clause on shift work, in a wording the current consolidated § 1 has replaced (it now also requires proof of shift premiums received); it is not stated as a rule of § 5.","evidenceIds":["e4"]},{"text":"Legislation (annex IIIter KB/WIB 92, point V/3, inserted by the royal decree of 19 May 2022): for each worker who did team work in immovable property on location, the employer must keep at the administration's disposal a nominative list per month with the full identity; the hours actually worked in such team work; where applicable the paid suspended hours in which the worker would have done such work; the total hours actually worked; the total paid suspended hours; the identification of the site or sites; the taxable remuneration under art. 31, second paragraph, 1° and 2°, excluding double holiday pay, end-of-year bonus and arrears; the withholding tax withheld; and the gross hourly wage before personal social security contribution.","evidenceIds":["e6","e7"]},{"text":"Legislation (same point V/3): for each site where the team work in immovable property is done, the employer keeps at the administration's disposal proof either that the work was declared to RSZ under art. 30bis of the Act of 27 June 1969 or that art. 30bis requires no declaration.","evidenceIds":["e8","e9","e10"]},{"text":"Legislation (art. 275/5, § 5): a recognised temporary work agency is treated like the user undertaking only on condition that it can prove that it meets all conditions of the article and, for remuneration of agency workers paid or granted from 1 October 2022, that it has obtained the user's agreement in the manner set by the King.","evidenceIds":["e12","e13"]},{"text":"Guidance only, and only for remuneration paid or granted before 1 April 2022 (before point V/3 existed): circular 2020/C/38 describes an optional ('kunnen') nominative list per employee with full identity and the period of the year in which team work was done; the administration may verify it and request supporting documents. From 1 April 2022 the monthly list of point V/3 is required instead (see the limitations).","evidenceIds":["e2","e3"]}],"timing":[{"text":"Legislation: point V/3 of annex IIIter applies to remuneration paid or granted from 1 April 2022 (royal decree of 19 May 2022, art. 4), and its list is kept per month.","evidenceIds":["e6","e11"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","FOD Financien circulars 2018/C/73 (11.06.2018) and 2020/C/38 (02.03.2020) are administrative guidance (FisconetPlus), not law; they bind the administration's interpretation only and do not bind courts. The operative rule is article 275/5 WIB 92 (extracted as 'Artikel 2755'), as inserted by article 74 of the law of 26.03.2018 and amended by article 5 of the law of 28.04.2019; Cross-check 2026-12-08: FisconetPlus consolidated versions of art. 275/5 for income 2026 and income 2027 are now archived (income-tax-code-art-275-5-income-2026, income-tax-code-art-275-5-income-2027; see the consolidated-text cross-check below); the authentic Belgian Official Gazette texts of the 2018 and 2019 amending acts are still not archived.","The circular does not state that worksite registration (for example Checkinatwork/CIAW presence registration) is required or sufficient; it calls it a possible means of proof. The KB/WIB 92 (art. 95² and annexes IIIbis and IIIter, where proof formalities are set) is not archived as an authentic consolidated text; art. 95² and annex IIIter are archived as FisconetPlus administrative publications (the annex IIIbis code list is reproduced in circular 2026/C/40; see the cross-check below); withholding-exemption-amendment-royal-decree-2024-12-20 (arts. 1 to 3: p-937f57b53049c12c6c380756, p-2a18768ecc7480fcd23b5f2e, p-b3345a16e9a0b9bd58730c9c) amends only entries for §§ 1/1 and 3/1, overtime and natural disasters, not § 5.","The nominative list is described as optional ('kunnen'); data in such a list is personal data and must be limited to what is needed (see privacy register). Flie must not claim its records prove entitlement.","Cross-check 2026-12-08: consolidated art. 275/5 WIB 92 is now archived in two FisconetPlus versions (administrative publication, not the authentic Gazette text): income-tax-code-art-275-5-income-2026 (indexed amounts for income 2026; § 5 at p-8e67ee0e9ea68f8ac2f18d59) and income-tax-code-art-275-5-income-2027 (version with the paragraphs in force from 1 January 2027; § 5 at p-42491392f68060728172f5e4). In both, § 5 treats as undertakings where shift work is performed those that owe the withholding tax under art. 270, first paragraph, 1°, withhold it in full, work in one or more teams of at least two persons (students under title VII of the Act of 3 July 1978 and alternating-training learners not counted) doing the same or complementary work in content and extent, carry out works within art. 20, § 2, of VAT royal decree no. 1 that, where art. 30bis of the Act of 27 June 1969 applies, were declared to RSZ, and pay the team members a gross hourly wage, before personal social security contribution, of at least the § 5 amount, which is deemed a shift premium. The exemption is 18 pct. of the total taxable remuneration of the workers concerned, applies only to remuneration of workers doing team works in immovable property on location, and only where those workers spend at least one third of their working time in the month on such work; it cannot be granted where another art. 275/5 exemption is applied to the same remuneration. The hourly amount reads EUR 17.64 (indexed amount) in the income 2026 version and EUR 13.75 (base amount) in the income 2027 version; it is linked to the smoothed health index of September 2017 (103.42) and adjusted each 1 January, and the King may raise it by at most 10 pct. at a time, subject to confirmation by law. The circulars' EUR 13.75 (2018), 13.99 (2019) and 14.19 (2020) and their 18 pct. match this base amount and percentage; the indexed amount for income 2027 is not in the archive. The income 2027 version adds (Programme Act 2026 arts. 24 and 33) that the amount not paid over, which may in no case exceed the withholding tax withheld on the remuneration of the workers concerned, is reduced in proportion to the correction factor of art. 275/0/2. The Act of 21 December 2022 is now archived: various-fiscal-provisions-act-2022-12-21 art. 30, 4° (p-ccf12a835df92647c7290ca6) only requires agencies to obtain the user's agreement 'in the manner set by the King' and does not change the § 5 percentage or amount. Current force not certified.","Cross-check 2026-12-08: consolidated § 5 (income-tax-code-art-275-5-income-2026, p-8e67ee0e9ea68f8ac2f18d59) has no proof clause of its own except that agencies must prove they meet all conditions; § 6 leaves the formalities to the King (p-5df3128b5bbbadbb8420ed5f). overtime-withholding-royal-decree-2026-07-22 amends art. 95² and annex IIIbis of the KB/WIB 92 only for overtime and seasonal fruit and vegetable work (arts. 1 and 3, p-de2c815ea5778b759e45521d, p-04d36f9705bd1ab1fca0244d), not for § 5; its report to the King cites a royal decree of 16 September 2024 on how agencies prove the user's agreement under art. 275/5 (p-6badeb4bff1d7ded2fefee5c); that decree is described below.","Cross-check 2026-12-08: circular-2026-c-40-overtime-road-rail-works (FOD Financiën, 16 March 2026, guidance, not law) para. 60 reproduces the coordinated annex IIIbis KB/WIB 92 as amended by the royal decree of 20 December 2024 (p-5d29ce4be3b072cfdd13b7d6), whose code list includes '57 ploegenarbeid werken in onroerende staat (Art. 2755, § 5, WIB 92)' next to codes 06, 53, 63, 74 and 75 for the other art. 275/5 exemptions (p-6834a826670c0ed95d380228). The special rules reproduced with that annex concern only the overtime codes (p-5adc2d9a0d53cde05d68883c); no proof formality for § 5 appears in it. The formalities for § 5 are in annex IIIter, point V/3 (see the conditions). belcotax-on-web-brochure-income-2026 (guidance) has no entry on the team-work exemption (searches for 'ploeg', 'onroerende staat', '275/5'). Current force not certified.","Cross-check 2026-12-08 (guidance, not law): fin-overtime-immovable-works-page requires, for the overtime exemption only, a nominative list (identity, overtime hours, calculation base, period) and, for the 50 extra hours, proof that an electronic attendance registration system was used on the sites and in the period concerned (p-fa9de019f89d3f1fb77d21ee); it does not mention team work, so it does not make attendance registration a condition or proof for § 5. Contradiction: the same page says attendance registration is mandatory on sites with works from EUR 800,000 excluding VAT (p-b992be0994d592688fa8c107), whereas beswic-check-out-at-work-2026-10-09 (guidance, p-2dba88609328825894a05e79) states that the EUR 800,000 threshold applied from 1 April 2014 to 29 February 2016 and was lowered to EUR 500,000 from 1 March 2016; the FIN page is outdated on this point, and neither guidance settles the statutory threshold.","Cross-check 2026-12-09: the agency proof condition noted above comes from labour-charges-reduction-act-2022-03-28 (Act of 28 March 2022 lowering charges on labour, archived Justel text) art. 10, 8° (p-8ee59ea2849ecd2a10535bf0), applicable to remuneration paid or granted from 1 April 2022 (art. 11, p-2f063f58156e46bcdaf8b45b), with the user's-agreement condition for agency workers' remuneration from 1 October 2022. For §§ 1 and 2 the same act requires the employer to prove, with its withholding tax return, that the workers concerned did shift or night work and received the premiums, with the King to set the details (art. 10, 1° and 2°, p-943f579cb25197a054d3a7a0, p-8ee59ea2849ecd2a10535bf0); it adds no such clause to § 5. Current force not certified.","Cross-check 2026-12-09: this answers in part the statement above that the 2018 and 2019 amending acts are not archived: both are now archived as Justel texts (consolidated database, text updated by Justel); the authentic Gazette images are still not archived. economic-growth-social-cohesion-act-2018-03-26 (Act of 26 March 2018, published 30 March 2018, p-6b5533515547a569f75a1064) art. 74, 4° (p-2a1735492197e926af86c112) added § 5 to art. 275/5 WIB 92 in its first form: undertakings working in one or more teams of at least two persons doing the same or complementary work in content and extent, for works within art. 20, § 2, of VAT royal decree no. 1; a gross hourly wage of at least EUR 13.75 assimilated to a shift premium, indexed yearly under art. 178, § 4; an exemption of 3 pct. of the total taxable remuneration of all workers concerned, 6 pct. from 1 January 2019 and 18 pct. from 1 January 2020; only for the taxable remuneration of workers doing team works in immovable property on location, determined under art. 31, second paragraph, 1° and 2°, shift premiums included but premiums, holiday pay, end-of-year bonus and arrears excluded; and recognised temporary work agencies assimilated to the user undertakings without further condition. Its art. 75 (p-3e5318dd317914cb8317a67e) applies that chapter to remuneration paid or granted from 1 January 2018. various-tax-provisions-act-2019-04-28 (Act of 28 April 2019, published 6 May 2019, p-2931da5a3843555110e48b38) art. 5, 6° to 11° (p-4fad49bc37918d611a6e22f7, p-0c953f93306c3908c6670e80) leaves students and alternating-training learners out of the team count, adds the indent requiring a gross hourly wage, before personal social security contribution, of at least EUR 13.75, rewrites the second paragraph on the deemed shift premium, links the amount to the smoothed health index of September 2017 (103.42) adjusted each 1 January, and lets the King raise it by at most 10 pct. at a time, the decree lapsing if not confirmed by law within twelve months; its art. 7 (p-95f24975b37324cb2eb091f1, p-7b184f43cf9283808e2336ab) applies art. 5, 5° to 9°, to remuneration paid or granted from 1 January 2018 (and art. 4 and art. 5, 1° to 4°, which concern art. 275/1 and § 2 of art. 275/5, from 1 January 2017; art. 7 gives no earlier date for art. 5, 10° and 11°, the King's power to raise the amount). Neither act contains the RSZ-declaration condition, the agency proof and user's-agreement conditions or the bar on applying another art. 275/5 exemption to the same remuneration, and neither puts a one-third norm of its own in § 5; these appear only in later versions. The 2018 § 5 does set 'de vrijstelling bedoeld in paragraaf 1' at 3 pct., and art. 74, 3° amends § 1, fourth paragraph ('wordt enkel toegekend voor zover het bezoldigingen betreft voor werknemers die'), the paragraph that holds the one-third norm in the 2022 replacement of § 1 (labour-charges-reduction-act-2022-03-28, p-943f579cb25197a054d3a7a0). The version of § 1 for remuneration from 1 January 2018 (income-tax-code-art-275-5-historical, FisconetPlus administrative publication, p-de48088fafd7c76cc789f292, p-c4950aafd65aada4a1129a34) already holds the norm in its fourth paragraph ('tenminste een derde van hun arbeidstijd in ploegen- of nachtarbeid'). That is consistent with the circulars' reading that the § 1 norm applied to construction team work from 2018. The one-third paragraph of § 5 itself was inserted by art. 50, 4° of the Act of 20 November 2022 (tax-financial-provisions-act-2022-11-20, p-0aa0eaf49c8a3796dbdc04f4), published on 30 November 2022 and in force on 10 December 2022 (Justel header, p-5fc6eecc39d4fc0066e4fe66; the FisconetPlus note gives the same date, income-tax-code-art-275-5-income-2022, p-b6a18067a114c33bf0161af8). The archived Act of 28 March 2022 (art. 10, 7° to 9°) accounts for the other three items. Before 10 December 2022 circular 2021/C/99 applied the norm to § 5 on the basis of circular 2020/C/38 (guidance). The 'wet van 2 mei 2019' that the Act of 28 March 2022 names as the last amendment of art. 275/5 is a different act: various-tax-provisions-act-2019-05-02 (published 15 May 2019, p-d129f24acb3f24d0fe739ce5) art. 16 (p-f03f8dc0b5c26ac55cb7b962) only replaces 'règlement de travail' by 'régime de travail' in the French text of § 2, 2°, and does not touch § 5. Current force not certified.","Cross-check 2026-12-09: the royal decree of 16 September 2024 is archived as agency-agreement-team-work-royal-decree-2024-09-16 (Justel text; published 23 September 2024, p-4a6f1f98a93ea61d9f329ce0). Its art. 2 (p-891e7b192044f67c52e647e4) inserts art. 954/2 KB/WIB 92: a recognised temporary work agency placing agency workers with an undertaking within art. 275/5, § 5, that has them do team works in immovable property on location shows, for the work they do, that it has obtained that undertaking's agreement to apply the exemption. The agency and the user conclude a written agreement, or clauses in their commercial agreement, setting the procedure; it must at least provide that the agency applies the exemption only for work for which the user, after the work, has drawn up a declaration stating unambiguously that the agency worker actually did team works in immovable property on location and confirming that the user can prove the conditions are met; how the agency can show the tax administration in writing that the declaration exists and when it was made; the user's cooperation in providing proof; and the user's liability to the agency for damage where it declared such work but does not prove it. If the administration finds the procedure is not actually applied, the agreement is deemed not obtained. Art. 3 (p-572a05b3e164d7fb6793e897) adds to annex IIIter KB/WIB 92 that an agency keeps the agreement and the declarations available to the administration. Art. 4 (p-3058c4c742a1c9db7fdc8eda) applies arts. 2 and 3 to remuneration paid or granted from 1 January 2025 (art. 1, which amends art. 95² KB/WIB 92, applies from 1 April 2022: its points a) to d) correct the Dutch text only, replacing 'vakantiegeld' by 'dubbel vakantiegeld' in § 3, first paragraph, c), 7° to 7°/3; its point e), p-6fe2a00225364278eca4cabd, is not limited to the Dutch text and makes the exclusions in 7°/4, the return item for § 5, premiums, double holiday pay, the end-of-year bonus and arrears). Flie could at most prepare such a post-work declaration for the user company to review; it must not issue it as proof. Current force not certified.","Cross-check 2026-12-09 (new text): art. 95² KB/WIB 92 is now archived in its first form (royal decree of 22 August 2006, kb-wib-92-amendment-royal-decree-2006-08-22, art. 2; p-b99e8f917fc38605f4d2fff3, p-14819a1ffb608d41d127c5c6). Its § 4 requires the debtors of § 1, then including art. 275/5 undertakings with shift or night work, to follow 'ter staving van hun aangiften' the modalities of annex IIIter, which art. 4 of the same decree adds (p-e4d210b7e97219b9d7ff6bf8). Part V of that annex, for those undertakings, requires a nominative list kept at the administration's disposal with, for each employee, the full identity, 'het aantal uren overwerk, de berekeningsgrondslag van de overwerktoeslag en de periode', wording that repeats part I on overtime and does not fit shift work; how it reads for construction team work is not shown. This 2006 text predates the team-work paragraph of 2018. The current texts are archived as FisconetPlus administrative publications, not as authentic consolidated texts: itc-royal-decree-art-95-2-income-2026 (§ 4, p-d6d86681e09a0b7a847709bd, requires the debtors of § 1 to follow the modalities of annex IIIter) and itc-royal-decree-annex-iiiter-income-2026 (point V/3 for construction team work, p-1a304bfcedca2274bf8d636c, p-b1b11550d7a851c63c68f4d2). Current force not certified.","Contradiction (guidance against law; new text): the conditions above, taken from circular 2020/C/38, say the employer 'may' keep a nominative list with identity and period. Annex IIIter KB/WIB 92 in its version for income 2026 (itc-royal-decree-annex-iiiter-income-2026, FisconetPlus administrative publication), point V/3, applying art. 95², § 4, says the employers of art. 95², § 1, third paragraph, 5°, e) 'moeten een nominatieve lijst ter beschikking van de administratie houden met daarin per maand', for each worker who did team work in immovable property on site: the full identity; the hours actually worked in such team work; where applicable the hours of suspension with continued pay in which the worker would, under his work schedule, have done such work; the total hours actually worked; the total suspended hours with continued pay; the site or sites; the taxable remuneration under art. 31 excluding double holiday pay, end-of-year bonus and arrears; the tax withheld; and the gross hourly wage before personal social security contribution (p-1a304bfcedca2274bf8d636c, p-b1b11550d7a851c63c68f4d2). For each site they must also keep proof that it was declared to RSZ under art. 30bis of the Act of 27 June 1969, or that art. 30bis requires no declaration (p-b1b11550d7a851c63c68f4d2). The royal decree governs: the list is required, not optional. This supersedes the 2006 annex IIIter wording noted above for team work. Flie's records could feed such a list but must not be presented as proof of entitlement. Current force not certified.","Cross-check 2026-12-09 (amending decree now archived as a Justel text): point V/3 of annex IIIter, with the required monthly nominative list, was inserted by kb-wib-92-amendment-royal-decree-2022-05-19-art-95-2 art. 3 (p-c518f90fca711a7b6ff23143) for pay from 1 April 2022 (art. 4, p-55f322ab5f93bc0494595b75). The historical versions of annex IIIter (itc-royal-decree-annex-iiiter-historical, FisconetPlus) show no point for construction team work before that date, so from 2018 to 31 March 2022 no royal decree set a proof list for it and the circulars' optional list stood alone. Current force not certified.","LR5 improvement 2026-12-10: the action no longer applies the § 1 proof clause (shift work with shift premiums, quoted from the circular's reproduction of § 1 in e4) to the team-work paragraph; § 5 has only the agency proof clause and § 6 delegates the formalities to the King, so the statutory basis is now cited from the income 2026 consolidation of art. 275/5 (FisconetPlus, administrative publication, current force not certified). The annex IIIter V/3 monthly list and the per-site art. 30bis proof are conditions with evidence, applicable from 1 April 2022; the circular's optional list is kept only as guidance for earlier remuneration; the circular's burden-of-proof sentence and its worksite-registration sentence are labelled guidance. Evidence e4 (the circular's § 1 clause) is now cited only as labelled context in a condition, not as the basis of the action. Whether the § 1 proof clause reaches § 5 through the deeming provisions of § 5 is not settled by the archived texts and stays unknown. Not split: the agency agreement and post-work declaration (art. 95²/2 KB/WIB 92, from 1 January 2025) stay described in the limitations only."],"jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181","REG-2c4bad74-a7af-4510-89b3-81d0c6065a48"],"evidence":[{"id":"e1","sourceId":"circular-2020-c-38-withholding-exemption-construction-teams","passageId":"p-b48bf6f85b557ca01570ac17","quote":"De werkgever of het uitzendkantoor moet het bewijs kunnen leveren van de feitelijke elementen die aanleiding geven voor de vrijstelling. Registratie op de werven is daarbij een mogelijk bewijsmiddel."},{"id":"e2","sourceId":"circular-2020-c-38-withholding-exemption-construction-teams","passageId":"p-b48bf6f85b557ca01570ac17","quote":"De werkgever en het uitzendkantoor kunnen ook een nominatieve lijst ter beschikking van de administratie houden met daarin, voor elke werknemer, de volledige identiteit en de periode van het jaar gedurende dewelke die werknemer ploegenarbeid heeft verricht."},{"id":"e3","sourceId":"circular-2020-c-38-withholding-exemption-construction-teams","passageId":"p-b48bf6f85b557ca01570ac17","quote":"De administratie kan steeds de juistheid van de gegevens vermeld in dit document nagaan en daartoe de nodige bewijsstukken opvragen en onderzoeken."},{"id":"e4","sourceId":"circular-2020-c-38-withholding-exemption-construction-teams","passageId":"p-6490e9c4b767e939e1318d64","quote":"moet de werkgever, ter gelegenheid van zijn aangifte in de bedrijfsvoorheffing, het bewijs leveren dat de werknemers voor wie de vrijstelling voorzien in dit artikel wordt gevraagd ploegenarbeid hebben verricht tijdens de periode waarop die aangifte betrekking heeft. De Koning bepaalt de nadere modaliteiten voor het leveren van dit bewijs."},{"id":"e5","sourceId":"circular-2020-c-38-withholding-exemption-construction-teams","passageId":"p-b48bf6f85b557ca01570ac17","quote":"draagt de bewijslast ervan."},{"id":"e6","sourceId":"itc-royal-decree-annex-iiiter-income-2026","passageId":"p-1a304bfcedca2274bf8d636c","quote":"Deze schuldenaars moeten een nominatieve lijst ter beschikking van de administratie houden met daarin per maand, voor elke werknemer die in ploegverband werken in onroerende staat op locatie heeft verricht:"},{"id":"e7","sourceId":"itc-royal-decree-annex-iiiter-income-2026","passageId":"p-1a304bfcedca2274bf8d636c","quote":"het aantal effectief gepresteerde arbeidsuren waarin in ploegverband werken in onroerende staat op locatie werden verricht"},{"id":"e8","sourceId":"itc-royal-decree-annex-iiiter-income-2026","passageId":"p-b1b11550d7a851c63c68f4d2","quote":"Deze schuldenaars houden voor elke locatie waar in ploegverband de werken in onroerende staat worden verricht, het bewijs ter beschikking van de administratie dat:"},{"id":"e9","sourceId":"itc-royal-decree-annex-iiiter-income-2026","passageId":"p-b1b11550d7a851c63c68f4d2","quote":"ofwel de aanmelding bij de Rijksdienst van Sociale Zekerheid werd gedaan overeenkomstig artikel 30bis van de wet van 27 juni 1969"},{"id":"e10","sourceId":"itc-royal-decree-annex-iiiter-income-2026","passageId":"p-b1b11550d7a851c63c68f4d2","quote":"ofwel artikel 30bis van de voormelde wet van 27 juni 1969 geen aanmelding vereist."},{"id":"e11","sourceId":"kb-wib-92-amendment-royal-decree-2022-05-19-art-95-2","passageId":"p-55f322ab5f93bc0494595b75","quote":"zijn van toepassing op de vanaf 1 april 2022 betaalde of toegekende bezoldigingen"},{"id":"e12","sourceId":"income-tax-code-art-275-5-income-2026","passageId":"p-8e67ee0e9ea68f8ac2f18d59","quote":"op voorwaarde dat zij het bewijs kunnen leveren dat zij aan al de toepassingsvoorwaarden van dit artikel voldoen"},{"id":"e13","sourceId":"income-tax-code-art-275-5-income-2026","passageId":"p-8e67ee0e9ea68f8ac2f18d59","quote":"het akkoord hebben gekregen van de onderneming waarin de uitzendkrachten zijn tewerkgesteld"},{"id":"e14","sourceId":"income-tax-code-art-275-5-income-2026","passageId":"p-5df3128b5bbbadbb8420ed5f","quote":"De Koning bepaalt de formaliteiten die moeten worden vervuld voor de toepassing van dit artikel."},{"id":"e15","sourceId":"income-tax-code-art-275-5-income-2026","passageId":"p-8e67ee0e9ea68f8ac2f18d59","quote":"wordt voor de belastbare bezoldigingen van uitzendkrachten die vanaf 1 oktober 2022 worden betaald of toegekend bovendien enkel toegestaan op voorwaarde dat zij op de door de Koning bepaalde wijze"},{"id":"e16","sourceId":"various-fiscal-provisions-act-2022-12-21","passageId":"p-ccf12a835df92647c7290ca6","quote":"4° in paragraaf 5, zesde lid, worden de woorden \"op voorwaarde dat zij het akkoord hebben gekregen\" vervangen door de woorden \"op voorwaarde dat zij op de door de Koning bepaalde wijze het akkoord hebben gekregen\"."},{"id":"e17","sourceId":"various-fiscal-provisions-act-2022-12-21","passageId":"p-8a973d72eaf3434e15de1e4b","quote":"Artikel 30 is van toepassing op de bezoldigingen die worden betaald of toegekend vanaf de eerste dag van de maand die volgt op de maand waarin deze wet in het Belgisch Staatsblad wordt bekendgemaakt."},{"id":"e18","sourceId":"various-fiscal-provisions-act-2022-12-21","passageId":"p-d2b08c8dcff17159cff4cab5","quote":"Publicatie: 29 december 2022"},{"id":"e19","sourceId":"agency-agreement-team-work-royal-decree-2024-09-16","passageId":"p-3058c4c742a1c9db7fdc8eda","quote":"De overige artikelen van dit koninklijk besluit zijn van toepassing op de vanaf 1 januari 2025 betaalde of toegekende bezoldigingen."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e16","e17","e18","e19","e11","e12","e15"],"note":"Latest start among the parts: that an agency has the agreement of the user \"in the manner set by the King\" was added by art. 30, 4° of the Act of 21 December 2022, for remuneration paid or granted from the first day of the month after its publication on 29 December 2022, so from 1 January 2023. For October to December 2022 the agreement was already required, without a set manner. The King set the manner only for remuneration from 1 January 2025 (royal decree of 16 September 2024, art. 4). The monthly list and the proof per site (annex IIIter, point V/3 KB/WIB 92) apply from 1 April 2022."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked. From 1 January 2027 § 5 gets an extra paragraph that reduces the amount by a correction factor (Programme Act of 30 May 2026, arts. 24 and 33); the parts stated in this record do not change."},"verifiedOn":"2026-12-25"}}
```

## lk-4833cb9e-c86b-4e86-b635-ad0bf33e50f5

- inputSha256: `72ebe686dc2b72573ade90b7f392e058531c4897eedca1e0d52690d6dcc2e2d9`
- dependencyDigests: `{}`
- passages: pc124-agency-work-binding-2015-10-26/p-eddb7dfe007bab49258fe4d4 (cited), pc124-agency-work-binding-2015-10-26/p-b8253394cb8ee94ef9ec5fbd (cited), pc124-agency-work-binding-2015-10-26/p-502fe3da9537254ce449a857 (cited), pc124-agency-work-binding-2015-10-26/p-b17925d98682f03f4cfb403c (context), nar-cao-108-temporary-work-coordinated/p-a90ef5b76a9d191c6b8ce31d (context), nar-cao-108-temporary-work-coordinated/p-19d98034bd3bfb7678527945 (cited), nar-cao-108-temporary-work-coordinated/p-4ba7748618e8ec327cf0b572 (context), nar-cao-108-temporary-work-coordinated/p-e0a8e7dc3ebd6aace781b787 (context), nar-cao-108-temporary-work-coordinated/p-250f2dee20ae3823a1c11069 (cited), nar-cao-108-temporary-work-coordinated/p-3f42e6502d22a659f9a8bdda (context), pc124-agency-work-binding-2015-10-26/p-df21f1cf70ab7f9226add393 (context), pc124-agency-work-binding-2015-10-26/p-099f8d255a46c42b477cfa7e (cited), pc124-agency-work-binding-2015-10-26/p-15bd395b4ba12898092f47ff (context), pc124-agency-work-binding-2015-10-26/p-8fda164f08f57466303ad630 (cited), pc124-agency-work-binding-2015-10-26/p-c198da84ead0a28a907b5eee (context), pc124-agency-work-binding-2015-10-26/p-05327ad65df6b7beca0dec82 (cited), pc124-agency-work-binding-2015-10-26/p-6d469053bd19b9c942a87a5d (cited), pc124-agency-work-binding-2015-10-26/p-f22077f6985fe543f1326528 (context), pc124-agency-work-binding-2015-10-26/p-885245650cdeb31b65484f99 (cited), pc124-agency-work-binding-2015-10-26/p-df0003c42b20e391a06576f5 (cited), pc124-agency-work-binding-2015-10-26/p-258fb3e61696574336d6bee5 (cited), pc124-agency-work-binding-2015-10-26/p-9f893a01906e298c9311c594 (cited), pc124-agency-work-binding-2015-10-26/p-8948372cbdd1714f4734e43e (cited), pc124-agency-work-binding-2015-10-26/p-8f31fbdc11c6f97d4e641d8a (cited), pc124-agency-work-binding-2015-10-26/p-31d75e5b863cdd6875d7c201 (cited), nar-cao-108-temporary-work-coordinated/p-0bb63667885595a02d36714a (context), nar-cao-108-temporary-work-coordinated/p-0f47bc3fc09a20bb78d27ca8 (cited), nar-cao-108-temporary-work-coordinated/p-9c4d9f2f7bbaeb911a91c4a6 (context), pc124-agency-work-binding-2015-10-26/p-2eddfc6f108e84c0434cd3f5 (context), nar-cao-108-temporary-work-coordinated/p-301c604c0e1bde1c7dae28e8 (context), nar-cao-108-temporary-work-coordinated/p-eb644c969871ccb5b7e2fd5b (cited), nar-cao-108-temporary-work-coordinated/p-a4b85b766fbb5c57039ba74c (context), nar-cao-108-temporary-work-coordinated/p-34a8871027cb8423c8de31ac (context), nar-cao-108-temporary-work-coordinated/p-3ae28d2b76f9698c8c773bc2 (cited), nar-cao-108-temporary-work-coordinated/p-1059d437b5c7e0becb7bbe53 (context), wellbeing-at-work-code-2017/p-1d95737bb46d6bb5a767da25 (context), wellbeing-at-work-code-2017/p-c5017784164864b3b219f11c (cited), wellbeing-at-work-code-2017/p-00bca84a22204d18aa770113 (context), pc124-agency-work-binding-2015-10-26/p-678d0f38b769f0c626480bac (context), pc124-agency-work-binding-2015-10-26/p-f5954f81477001ba9dd045d4 (cited), pc124-agency-work-binding-2015-10-26/p-ef84c562e88cba7c27aa44d6 (context), pc124-agency-work-binding-2015-10-26/p-3dc95ee99b1598d91ac941d2 (cited), pc124-agency-work-binding-2015-10-26/p-63336353d48f250131c92cca (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), nar-cao-108-temporary-work-coordinated/p-a8c3897d91738003654b3b5e (context), nar-cao-108-temporary-work-coordinated/p-0a3fe81f43e9b68c13499ae7 (cited), nar-cao-108-temporary-work-coordinated/p-9c46e56f355fb9393d9ec7d1 (context), temporary-work-act-1987-recopy-2026-12/p-b9d68836c526187c0ac97194 (context), temporary-work-act-1987-recopy-2026-12/p-724010f7078cfeb44b4529a0 (cited), temporary-work-act-1987-recopy-2026-12/p-ca8de52067cd476553ffed1e (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4833cb9e-c86b-4e86-b635-ad0bf33e50f5","kind":"prohibition","title":"PC 124 agency work for manual workers allowed only in three cases","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-b8253394cb8ee94ef9ec5fbd","quote":"Deze collectieve arbeidsovereenkomst stelt de voorwaarden en de modaliteiten vast waarbij uitzendarbeid in het bouwbedrijf toegelaten is en bepaalt de voorwaarden waaraan de gebruikers moeten voldoen."},{"id":"e2","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-502fe3da9537254ce449a857","quote":"Art. 3. Uitzendarbeid is in het bouwbedrijf enkel toegelaten in de volgende drie gevallen :"},{"id":"e3","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-502fe3da9537254ce449a857","quote":"- bij vervanging van een werkonbekwame vaste arbeider die met een arbeidsovereenkomst verbonden is met een onderneming bedoeld in artikel 1 van deze collectieve arbeidsovereenkomst;"},{"id":"e4","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-502fe3da9537254ce449a857","quote":"- bij tijdelijke vermeerdering van het werkvolume;"},{"id":"e5","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-502fe3da9537254ce449a857","quote":"- bij invulling van een vacante betrekking bij de gebruiker met de bedoeling om na afloop van de periode van terbeschikkingstelling de uitzendkracht vast in dienst te laten nemen door de gebruiker voor diezelfde betrekking (instroom)."},{"id":"e6","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-19d98034bd3bfb7678527945","quote":"§ 4. De bepalingen van deze afdeling kunnen niet toegepast worden op de uitzendarbeid voor de ondernemin-"},{"id":"e7","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-19d98034bd3bfb7678527945","quote":"gen die ressorteren onder het paritair comité nr. 124 voor het bouwbedrijf."},{"id":"e8","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-250f2dee20ae3823a1c11069","quote":"moeten de navolgende bijzondere voorwaarden en modaliteiten in acht worden genomen"},{"id":"e9","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-eddb7dfe007bab49258fe4d4","quote":"Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing op de werkgevers van de ondernemingen die ressorteren onder de bevoegdheid van het Paritair Comité voor het bouwbedrijf en op de arbeiders die zij tewerkstellen."},{"id":"e10","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-eddb7dfe007bab49258fe4d4","quote":"- \"arbeiders\" : de arbeiders en arbeidsters;"},{"id":"e11","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-099f8d255a46c42b477cfa7e","quote":"kan hij vervangen worden, binnen de 12 maanden na aanvang van de werkonbekwaamheid, voor de duur van deze werkonbekwaamheid door een uitzendkracht."},{"id":"e12","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-8fda164f08f57466303ad630","quote":"kan de werkgever een beroep doen op uitzendarbeid indien hij daaromtrent de toestemming heeft van de meerderheid van de syndicale afvaardiging van de onderneming. Bij ontstentenis van een syndicale afvaardiging, dient het uitzendkantoor aan het sociaal fonds van de uitzendarbeid te melden dat er een beroep wordt gedaan op uitzendarbeid."},{"id":"e13","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-6d469053bd19b9c942a87a5d","quote":"In het kader van de tijdelijke vermeerdering van het werkvolume mag een uitzendkracht maximaal 6 maanden tewerkgesteld worden als uitzendkracht in dezelfde onderneming."},{"id":"e14","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-05327ad65df6b7beca0dec82","quote":"Voor de ondernemingen die meer dan 10 arbeiders tewerkstellen op het ogenblik van de aanvraag voor uitzendkrachten"},{"id":"e15","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-05327ad65df6b7beca0dec82","quote":"Het maximale aantal toegelaten dagprestaties bedraagt 10 pct. van de totale werkbare mandagen van het voorafgaande kalenderjaar."},{"id":"e16","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-df0003c42b20e391a06576f5","quote":"kan de werkgever een beroep doen op uitzendarbeid indien hij de vakbondsafvaardiging heeft geïnformeerd en geraadpleegd vooraleer een beroep wordt gedaan op het motief instroom."},{"id":"e17","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-258fb3e61696574336d6bee5","quote":"dient hij te ressorteren onder het Paritair Comité voor het bouwbedrijf."},{"id":"e18","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-9f893a01906e298c9311c594","quote":"kunnen de bouwondernemingen enkel een beroep doen op een bouwuitzendkantoor die over een aparte juridische structuur beschikt en die erkend is door de bevoegde overheden om uitzendactiviteiten in de bouwsector te verrichten."},{"id":"e19","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-8948372cbdd1714f4734e43e","quote":"kan in geval van tijdelijke werkloosheid in de onderneming geen beroep gedaan worden op uitzendkrachten voor het werk dat normaal verricht wordt door de werknemers die tijdelijk werkloos gesteld zijn."},{"id":"e20","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-8948372cbdd1714f4734e43e","quote":"Bij collectief ontslag in de onderneming kan deze geen beroep doen op uitzendkrachten binnen een termijn van 6 maanden volgend op dit collectief ontslag."},{"id":"e21","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-8f31fbdc11c6f97d4e641d8a","quote":"Een bouwonderneming kan een arbeider niet als uitzendkracht tewerkstellen indien hij in de loop van de 12 maanden voorafgaand aan de aanvraag, door deze onderneming werd ontslagen."},{"id":"e22","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-6d469053bd19b9c942a87a5d","quote":"kan geen prestaties omvatten voor slechts één dag."},{"id":"e23","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-0f47bc3fc09a20bb78d27ca8","quote":"Een uitzendbureau mag geen uitzendkrachten bij een gebruiker tewerkstellen of aan het werk houden in geval van\nstaking of lock-out."},{"id":"e24","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-502fe3da9537254ce449a857","quote":"In ieder geval dient de gebruiker er op toe te zien dat de uitzendkracht een attest (veiligheidspas) kan voorleggen waaruit blijkt dat hij een veiligheidsopleiding heeft genoten van ten minste 16 uur."},{"id":"e25","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-502fe3da9537254ce449a857","quote":"Dit attest is niet vereist voor de uitzendkrachten"},{"id":"e26","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-885245650cdeb31b65484f99","quote":"Art. 9. Uitzendarbeid is slechts mogelijk in de normale functies van de normale activiteit van de bouwonderneming en volgens de bepalingen van het arbeidsreglement met inbegrip van de daarin vermelde uurregelingen"},{"id":"e27","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-885245650cdeb31b65484f99","quote":"De normale activiteit van de onderneming wordt onder andere bepaald door statuten van de onderneming, de inschrijving in de Kruispuntbank van Ondernemingen (KBO)."},{"id":"e28","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-885245650cdeb31b65484f99","quote":"een functie die kadert in de gereglementeerde beroepen kan enkel ter beschikking gesteld worden van een gebruiker die de voorwaarden van toegang tot het beroep bezit vastgesteld door de raad van bestuur van fbz-fse Constructiv."},{"id":"e29","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-31d75e5b863cdd6875d7c201","quote":"Meer bepaald, moet de gebruiker vóór de terbeschikkingstelling van een uitzendkracht, aan het uitzendkantoor bouw een nauwkeurige omschrijving geven"},{"id":"e30","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-eb644c969871ccb5b7e2fd5b","quote":"§ 1. Per werkpost zijn niet meer dan drie pogingen voor maximaal zes maanden per uitzendkracht toegestaan\nbinnen een periode die in totaal niet langer mag zijn dan negen maanden."},{"id":"e31","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-3ae28d2b76f9698c8c773bc2","quote":"De overeenkomst voor uitzendarbeid onder het motief instroom moet schriftelijk worden vastgesteld. Ze moet\nvoor minstens een week en voor ten hoogste zes maanden worden gesloten."},{"id":"e32","sourceId":"wellbeing-at-work-code-2017","passageId":"p-c5017784164864b3b219f11c","quote":"aan afbraakwerken van asbest en verwijdering van asbest;"},{"id":"e33","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-f5954f81477001ba9dd045d4","quote":"Deze collectieve arbeidsovereenkomst wordt van kracht op 1 oktober 2014"},{"id":"e34","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-3dc95ee99b1598d91ac941d2","quote":"Inhoudstafel van 24 november 2015"},{"id":"e35","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e36","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e37","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-0a3fe81f43e9b68c13499ae7","quote":"Ze treedt in werking op dezelfde datum als de bepalingen tot wijziging van de wet van 24 juli 1987 betreffende"},{"id":"e38","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-724010f7078cfeb44b4529a0","quote":"(1)<W 2013-06-26/04, art. 2, 018; Inwerkingtreding : 01-09-2013>"},{"id":"e39","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"}],"actor":{"text":"User undertakings falling under the Joint Committee for construction (PC 124), for agency work done by manual workers (arbeiders and arbeidsters). Art. 1 limits the agreement to PC 124 employers and the manual workers they employ.","evidenceIds":["e1","e2","e9","e10"]},"action":{"text":"May use agency work for manual workers only in the three listed cases, and only under the conditions and exceptions below.","evidenceIds":["e2","e24","e26"]},"conditions":[{"text":"Case 1: replacing a permanent worker who is unfit for work and bound by an employment contract with a PC 124 undertaking.","evidenceIds":["e3"]},{"text":"Case 2: a temporary increase in workload.","evidenceIds":["e4"]},{"text":"Case 3: filling a vacant post with the intention that the user hires the agency worker permanently for the same post after the assignment (inflow).","evidenceIds":["e5"]},{"text":"National agreement no. 108, art. 7, § 4: the national rules allowing agency work to replace a worker whose contract has ended (art. 7) do not apply to agency work for PC 124 undertakings; art. 11 sets special conditions on duration and procedure for PC 124.","evidenceIds":["e6","e7","e8"]},{"text":"Each case has its own further conditions. Case 1: only within 12 months after the incapacity began and for its duration (art. 4; lk-d9eacadf-df53-4e65-b61e-03662c16d2c8). Case 2: consent of the majority of the union delegation or, without one, a notice by the agency to the social fund for agency work (art. 5; lk-2e855129-66b8-459f-a097-dd8b58d67281), at most six months per agency worker in the same undertaking (art. 11), and in undertakings with more than 10 manual workers a cap of 10 percent on day performances (art. 10; lk-c57b1226-2002-431e-b058-16c0da28ef1b). Case 3: prior information and consultation of the union delegation (art. 6), and under national agreement no. 108 at most three attempts per workstation, six months per agency worker and nine months in total, with a written contract of at least one week (arts. 26 and 27; lk-11177a4b-92b9-4ac8-8d68-ce708e0aed9d).","evidenceIds":["e11","e12","e13","e14","e15","e16","e30","e31"]},{"text":"Conditions in every case: (1) the user sees to it that the agency worker can show a certificate (safety passport) of safety training of at least 16 hours, unless an exemption of art. 3 applies (lk-ead865ae-4144-42bb-9548-0e029e1a46fd); (2) the user and the agency meet the conditions of arts. 7 and 8 (lk-a4b22e9a-3809-4d73-8ef9-d658e546e175); (3) agency work is possible only in the normal functions of the normal activity of the undertaking and under its work rules, including their timetables, and a function within the regulated professions only at a user that meets the access conditions set by the board of fbz-fse Constructiv (art. 9; lk-3fc62f94-3334-47ce-a677-9050d3724155 for the last rule); (4) before the assignment the user describes the qualifications, the workstation and the risk-analysis result to the agency (art. 14; lk-ac3fabb5-fdee-4f2c-b0e9-cd1d858f80b6).","evidenceIds":["e24","e25","e17","e18","e26","e27","e28","e29"]}],"exceptions":[{"text":"Agency work in white-collar functions is not covered by this limit of the PC 124 agreement (art. 1); the general rules of the Act of 24 July 1987 and of national agreement no. 108 apply to it (see the limitations on art. 7, § 4 of no. 108).","evidenceIds":["e9"]},{"text":"Even in the three cases no agency worker may be used: for the work of temporarily unemployed workers (art. 12; lk-9d60611f-e0dc-492d-9e4f-2109e5797208); within six months after a collective dismissal in the undertaking (art. 12; lk-76c47799-2c71-4dab-9ea7-f3847ac2b7ce); if the undertaking dismissed that manual worker in the 12 months before the request (art. 13; lk-58f62193-c9f4-47ed-8873-368de4650e07); under a contract for a single day (art. 11; lk-077899a7-dee1-4cd0-a5bf-de027c56ea6e); and during a strike or lock-out at the user (art. 19 of agreement no. 108).","evidenceIds":["e19","e20","e21","e22","e23"]},{"text":"Agency workers may never be put on asbestos demolition or asbestos removal (Code on well-being at work, art. X.2-16, 1°; lk-b775567a-c5d0-4056-9001-7078b1bfd2c6).","evidenceIds":["e32"]}],"limitations":["Archived Belgisch Staatsblad text of the royal decree of 26 October 2015 making binding the PC 124 collective agreement of 4 December 2014 (in force 1 October 2014, indefinite duration per Art. 17). Later amendments, replacement or termination of the agreement, and the current consolidated version were not verified.","Interaction with national CAO No. 108: see the follow-up of 2026-12-10; with the Temporary Work Act of 24 July 1987 (now archived as temporary-work-act-1987): see lk-c6511ff1-f178-42db-a812-00269de912c9; breach of art. 3 creates an open-ended contract with the user and bars the user from agency work for 12 months (art. 15 of the PC 124 agreement; lk-7617a483-8306-4b02-a0d1-0e82138c4c13).","The agreement does not mention white-collar functions. That it does not cover them follows from its art. 1, which names only PC 124 employers and the manual workers they employ. National agreement no. 108, art. 7, § 4 and art. 11, speak of undertakings under PC 124 without that limit; whether they also reach agency work in white-collar functions there is not settled by the texts.","Research proposition only; empty arrays do not establish absence of conditions or exceptions. Not legal advice and no executable rule.","Follow-up 2026-12-10: the national agreement no. 108 is now archived and was read; a condition quotes art. 7, § 4 (no agency replacement of a worker whose contract has ended in PC 124) and art. 11 (special PC 124 conditions). This is consistent with the sector's first case, which covers only an unfit permanent worker whose contract continues. Whether the sector's limit to three cases survives art. 23 of the Temporary Work Act (no general sector bans from 9 April 2018) is not settled by these texts; the open-question register notes it as a later law overriding an agreement (Q-e694eb3e-46b8-4934-af39-ec38bd4aeb8d, note under the table). The national agreement no. 108 is read in the NAR's coordinated text (nar-cao-108-temporary-work-coordinated: no. 108 of 16 July 2013 as amended by no. 108/2 of 24 July 2018; status CAO). Its own amendment no. 108/3 of 29 November 2022 (nar-cao-108-3-temporary-agency-work-2022, in force 1 January 2023) only replaces art. 34, § 1, 2° on successive daily contracts and does not touch the articles cited here. According to the Council's own table (nar-cao-table-2026-04) no. 108 was made generally binding by the royal decree of 26 January 2014, no. 108/2 by that of 20 January 2019 and no. 108/3 by that of 15 January 2023; the decrees themselves were not read; the 'Commentaar' paragraphs of the NAR text are explanation, not operative provisions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-12","evidenceIds":["e39","e33","e34","e35","e36","e37","e38"],"note":"Latest start among the parts: the ban on asbestos work for agency workers in art. X.2-16 of the Code on well-being at work, in force on 12 June 2017; an earlier text may have held the same ban. The limit to three cases itself is older: the PC 124 agreement of 4 December 2014 starts on 1 October 2014 (art. 17), and binds employers who are not members of the signing organisations from 24 November 2014 at the earliest, because the royal decree was published on 24 November 2015 and reaches back at most one year (art. 32 of the Act of 5 December 1968). Art. 43 of national agreement no. 108 ties its start to the change of the Act of 24 July 1987, read here as 1 September 2013, and the coordinated text shows no later change to the articles quoted."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-640a0db1-87e2-4e0e-9acc-d52f1c5a9b73

- inputSha256: `0d0b6fec687a278a050624cf7732bca7e74a9a3af9d3d1c173270d84112cf861`
- dependencyDigests: `{}`
- passages: construction-works-act-1960/p-676237caa4f6d0aa10833fab (context), construction-works-act-1960/p-65c89598b89d2464a4f3e90a (cited), construction-works-act-1960/p-fee80bd5b667f5d08508ac73 (context), construction-works-act-1960/p-1cf998ca07adf6d29e91b4d9 (context), construction-works-act-1960/p-429078831b051d27fa3e9ae8 (cited), construction-works-act-1960/p-2c69dabf6c1f15420fa59e66 (cited), construction-works-act-1960/p-4a521767c701965a47644925 (cited), construction-works-act-1960/p-0c102377645fc933f9e8f671 (cited), construction-works-act-1960/p-986609faabbe7913c762783c (context), construction-works-royal-decree-1960-05-30/p-2d45b8b46753ec4f7c5cbf22 (context), construction-works-royal-decree-1960-05-30/p-7f5d2994b4b36454c4b1b754 (cited), construction-works-royal-decree-1960-05-30/p-9c57da9b23a6f8e43487692d (context), social-documents-royal-decree-5-1978-justel-2026-12-09/p-fb4b4c46563c6a6714f0b259 (context), social-documents-royal-decree-5-1978-justel-2026-12-09/p-422ee9d26bcc1840ff472cb6 (cited), social-documents-royal-decree-5-1978-justel-2026-12-09/p-06ed8069a4edb1584a2a76c9 (context), social-documents-royal-decree-5-1978-justel-2026-12-09/p-868272a1a94786a0025dc430 (context), social-documents-royal-decree-5-1978-justel-2026-12-09/p-310acc48706a5ead2e510cd4 (cited), social-documents-royal-decree-5-1978-justel-2026-12-09/p-e4716fd14f33749f2f7b9f19 (context), social-documents-royal-decree-5-1978-justel-2026-12-09/p-146228e2e93f307060340114 (context), social-documents-royal-decree-5-1978-justel-2026-12-09/p-27844b92e1ec7025e027307e (cited), social-documents-royal-decree-5-1978-justel-2026-12-09/p-6a07fc673846f06971e52fbb (context)

```json
{"schemaVersion":"1.2.0","id":"lk-640a0db1-87e2-4e0e-9acc-d52f1c5a9b73","kind":"definition","title":"Scope of the Act of 6 April 1960 on the execution of construction works (arts. 1-3; royal decree of 30 May 1960 art. 1): the Act covers the listed works, from ground, foundation, road, masonry and concrete, demolition, roofing, carpentry, glazing, painting, heating, ventilation and sanitary works, scaffolding and underground pipes to electrical installations and metal construction in the building industry, and the King may change the list; it does not apply to works by the owner alone or with spouse or relatives up to the fourth degree, unpaid mutual help or social service, occasional household works within royal maxima (four days a year per owner), ancillary works by own staff of a non-construction business not for third parties, and self-employed persons working alone or with family helpers who are registered or present themselves as contractors","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"construction-works-act-1960","passageId":"p-65c89598b89d2464a4f3e90a","quote":"6 APRIL 1960. - Wet betreffende de uitvoering van bouwwerken."},{"id":"e2","sourceId":"construction-works-act-1960","passageId":"p-429078831b051d27fa3e9ae8","quote":"Artikel 1. Deze wet is van toepassing op de hierna opgesomde werken :"},{"id":"e3","sourceId":"construction-works-act-1960","passageId":"p-429078831b051d27fa3e9ae8","quote":"De grondwerken, daaronder begrepen de werken voor het boren, diepboren, uitgraven van putten en draineren;"},{"id":"e4","sourceId":"construction-works-act-1960","passageId":"p-429078831b051d27fa3e9ae8","quote":"De werken voor het aanleggen van verwarming, verluchting en luchtverversing;"},{"id":"e5","sourceId":"construction-works-act-1960","passageId":"p-2c69dabf6c1f15420fa59e66","quote":"De werken voor het aanleggen en herstellen van elektrische leidingen en installaties in het bouwbedrijf.(25° De metaalbouwwerken in het bouwbedrijf.)"},{"id":"e6","sourceId":"construction-works-act-1960","passageId":"p-4a521767c701965a47644925","quote":"kan de Koning sommige werken van de in artikel 1 vermelde lijst weglaten of die lijst aanvullen met andere werken"},{"id":"e7","sourceId":"construction-works-act-1960","passageId":"p-0c102377645fc933f9e8f671","quote":"Art. 3. Deze wet is niet van toepassing op :"},{"id":"e8","sourceId":"construction-works-act-1960","passageId":"p-0c102377645fc933f9e8f671","quote":"De werken uitgevoerd door de meester van het werk zelf, alleen of slechts bijgestaan door zijn echtgenote of bloed- of aanverwanten tot en met de 4"},{"id":"e9","sourceId":"construction-works-act-1960","passageId":"p-0c102377645fc933f9e8f671","quote":"De gelegenheidswerken die uitgevoerd worden met een medewerking welke verleend wordt om niet hetzij als onderlinge hulp bij het bouwen, het verbeteren of het onderhoud van de eigen woning, hetzij uit sociaal dienstbetoon;"},{"id":"e10","sourceId":"construction-works-act-1960","passageId":"p-0c102377645fc933f9e8f671","quote":"De gelegenheidswerken van huishoudelijke aard, waarvan de waarde, duur en herhaling de door de Koning vast te stellen maxima niet overschrijden;"},{"id":"e11","sourceId":"construction-works-act-1960","passageId":"p-0c102377645fc933f9e8f671","quote":"De werken die als bijkomende bedrijvigheid worden uitgevoerd in een onderneming waarvan de hoofdzakelijke bedrijvigheid niet bestaat in de onder het eerste artikel van deze wet genoemde werken, voor zover zij door het personeel van die onderneming worden uitgevoerd (en het geen werken betreft voor rekening van derden;)"},{"id":"e12","sourceId":"construction-works-act-1960","passageId":"p-0c102377645fc933f9e8f671","quote":"de prestaties die door de zelfstandige arbeider alleen of bijgestaan door gezinsleden-helpers verricht worden, zo hij ingeschreven is in het handels- of ambachtsregister als aannemer of zich als zodanig aan het publiek voorstelt door middel van een uithangbord, van publiciteit of op een andere wijze."},{"id":"e13","sourceId":"construction-works-royal-decree-1960-05-30","passageId":"p-7f5d2994b4b36454c4b1b754","quote":"mogen in hoofde van de meester van het werk, vier dagen per jaar niet overschrijden."},{"id":"e14","sourceId":"construction-works-act-1960","passageId":"p-2c69dabf6c1f15420fa59e66","quote":"<KBN5 23-10-1978, art. 20.>"},{"id":"e15","sourceId":"construction-works-act-1960","passageId":"p-0c102377645fc933f9e8f671","quote":"<KBN5 23-10-1978, art. 21.>"},{"id":"e16","sourceId":"social-documents-royal-decree-5-1978-justel-2026-12-09","passageId":"p-422ee9d26bcc1840ff472cb6","quote":"Dit besluit treedt in werking op een door de Koning vast te stellen datum, met uitzondering van de secties I en III van hoofdstuk V evenals van artikel 17 die in werking treden de tiende dag nadat dit besluit in het \"Belgisch Staatsblad\" is bekendgemaakt."},{"id":"e17","sourceId":"social-documents-royal-decree-5-1978-justel-2026-12-09","passageId":"p-310acc48706a5ead2e510cd4","quote":"Afdeling 3_ <Bepalingen tot wijziging van de wet van 6 april 1960 betreffende de uitvoering van bouwwerken>"},{"id":"e18","sourceId":"social-documents-royal-decree-5-1978-justel-2026-12-09","passageId":"p-27844b92e1ec7025e027307e","quote":"Publicatie: 2 december 1978"}],"actor":{"text":"Anyone carrying out the construction works listed in art. 1 of the Act of 6 April 1960.","evidenceIds":["e1","e2"]},"action":{"text":"The Act applies to the works listed in art. 1, 1° to 25° (for example ground works, heating and ventilation works, electrical installations and metal construction in the building industry).","evidenceIds":["e2","e3","e4","e5"]},"conditions":[{"text":"The King may remove works from the list or add other works within the competence of the joint committee for construction, after the proposal or advice of the listed bodies.","evidenceIds":["e6"]}],"exceptions":[{"text":"Works by the owner (meester van het werk) alone or helped only by spouse or relatives up to the fourth degree.","evidenceIds":["e7","e8"]},{"text":"Occasional works with unpaid help as mutual aid for one's own home or as social service.","evidenceIds":["e9"]},{"text":"Occasional household works within the maxima set by the King: four days a year per owner (royal decree of 30 May 1960, art. 1).","evidenceIds":["e10","e13"]},{"text":"Ancillary works in a business whose main activity is not listed construction works, carried out by its own staff and not for third parties.","evidenceIds":["e11"]},{"text":"Work by a self-employed person alone or with family helpers, if registered as contractor or presenting itself as such to the public.","evidenceIds":["e12"]}],"limitations":["Research packages rq-19c247afa707564800fa3d06d170cac8 (construction-works-act-1960; assigned passages p-65c89598b89d2464a4f3e90a, p-4a521767c701965a47644925, p-0c102377645fc933f9e8f671) and rq-087de8588abbbcafc57e68d4e6f68d0e (construction-works-royal-decree-1960-05-30). Art. 1 (p-429078831b051d27fa3e9ae8, p-2c69dabf6c1f15420fa59e66) and the decree's art. 1 (p-7f5d2994b4b36454c4b1b754) are neighbouring context.","Source: Justel consolidated Dutch text of the Act of 6 April 1960 on the execution of construction works, updated to 1 June 2026. Art. 4, 1° and art. 4bis were repealed by the Act of 18 May 2026 from 1 June 2026; their earlier wording is not in the copy. Force on 9 December 2026 and later amendments were not verified.","Only some of the 25 listed works are quoted; the full list is in art. 1. The reference to the 'handels- of ambachtsregister' is historic (now the Crossroads Bank for Enterprises); how that maps today was not verified. Wording '(en het geen werken betreft voor rekening van derden;)' was inserted by royal decree no. 5 of 23 October 1978.","For Flie: the company administrator could mark which work types or sites fall under the Act, as the company's own value, so that Flie can warn (never block) when work is planned or recorded on a Saturday, Sunday or public holiday.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from construction-works-act-1960 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: wording about the record's editing history was shortened; no legal content changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"1978-12-12","evidenceIds":["e14","e15","e16","e17","e18"],"note":"Latest start among the parts: point 25° of art. 1 (metal construction) and the words on works for third parties in art. 3, 4° come from arts. 20 and 21 of Royal Decree no. 5 of 23 October 1978. Its art. 29 puts section III of chapter V, which changes the Act of 6 April 1960, in force on the tenth day after publication on 2 December 1978, so on 12 December 1978. The date of 1 January 1981 in the Justel heading of that decree is for its other parts. The other parts of arts. 1 to 3 and the limit of four days (royal decree of 30 May 1960) show no later change; an earlier wording applied from 1960."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-9d60611f-e0dc-492d-9e4f-2109e5797208

- inputSha256: `eb2e3d341187ad11cc17041a87ae214b7b0c1ba0d460823fa907f98d533aa2c6`
- dependencyDigests: `{}`
- passages: pc124-agency-work-binding-2015-10-26/p-f22077f6985fe543f1326528 (context), pc124-agency-work-binding-2015-10-26/p-8948372cbdd1714f4734e43e (cited), pc124-agency-work-binding-2015-10-26/p-8f31fbdc11c6f97d4e641d8a (context), pc124-agency-work-binding-2015-10-26/p-df21f1cf70ab7f9226add393 (context), pc124-agency-work-binding-2015-10-26/p-eddb7dfe007bab49258fe4d4 (cited), pc124-agency-work-binding-2015-10-26/p-b8253394cb8ee94ef9ec5fbd (context), pc124-agency-work-binding-2015-10-26/p-502fe3da9537254ce449a857 (cited), pc124-agency-work-binding-2015-10-26/p-b17925d98682f03f4cfb403c (context), pc124-agency-work-binding-2015-10-26/p-31d75e5b863cdd6875d7c201 (context), pc124-agency-work-binding-2015-10-26/p-2eddfc6f108e84c0434cd3f5 (cited), pc124-agency-work-binding-2015-10-26/p-678d0f38b769f0c626480bac (context), temporary-work-act-1987-recopy-2026-12/p-f9f1432145494899631dbfce (context), temporary-work-act-1987-recopy-2026-12/p-b9d68836c526187c0ac97194 (cited), temporary-work-act-1987-recopy-2026-12/p-724010f7078cfeb44b4529a0 (context), nar-cao-table-2026-04/p-bc3071e3eb4d9977404cc140 (context), nar-cao-table-2026-04/p-5e0009738bd8d8dac917098e (cited), nar-cao-table-2026-04/p-9dc80dff8e3affc0c1865c8c (context), pc124-agency-work-binding-2015-10-26/p-f5954f81477001ba9dd045d4 (cited), pc124-agency-work-binding-2015-10-26/p-ef84c562e88cba7c27aa44d6 (context), pc124-agency-work-binding-2015-10-26/p-3dc95ee99b1598d91ac941d2 (cited), pc124-agency-work-binding-2015-10-26/p-63336353d48f250131c92cca (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9d60611f-e0dc-492d-9e4f-2109e5797208","kind":"prohibition","title":"PC 124 agency-work agreement of 4 December 2014, art. 12, first paragraph: during temporary unemployment in the undertaking, no agency workers may be used for manual-worker functions for the work normally done by the temporarily unemployed workers","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-8948372cbdd1714f4734e43e","quote":"kan in geval van tijdelijke werkloosheid in de onderneming geen beroep gedaan worden op uitzendkrachten voor het werk dat normaal verricht wordt door de werknemers die tijdelijk werkloos gesteld zijn."},{"id":"e2","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-8948372cbdd1714f4734e43e","quote":"Overeenkomstig de bepalingen van de collectieve arbeidsovereenkomst nr. 53 van de Nationale Arbeidsraad van 23 februari 1993"},{"id":"e3","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-eddb7dfe007bab49258fe4d4","quote":"Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing op de werkgevers van de ondernemingen die ressorteren onder de bevoegdheid van het Paritair Comité voor het bouwbedrijf en op de arbeiders die zij tewerkstellen."},{"id":"e4","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-eddb7dfe007bab49258fe4d4","quote":"- \"arbeiders\" : de arbeiders en arbeidsters;"},{"id":"e5","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-502fe3da9537254ce449a857","quote":"Art. 3. Uitzendarbeid is in het bouwbedrijf enkel toegelaten in de volgende drie gevallen :"},{"id":"e6","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-2eddfc6f108e84c0434cd3f5","quote":"Art. 15. De arbeidsovereenkomst tussen het uitzendkantoor bouw en de uitzendkracht is beëindigd en deze laatste en de gebruiker zijn verbonden door een arbeidsovereenkomst van onbepaalde duur in de navolgende gevallen :"},{"id":"e7","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-2eddfc6f108e84c0434cd3f5","quote":"- indien de gebruiker, in strijd met de bepalingen van artikelen 3, 5, 7, 8, 11 en 12 van onderhavige collectieve arbeidsovereenkomst een uitzendkracht tewerkstelt."},{"id":"e8","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-2eddfc6f108e84c0434cd3f5","quote":"In deze gevallen kan een gebruiker geen beroep meer doen op uitzendarbeid gedurende een periode van 12 maanden."},{"id":"e9","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-b9d68836c526187c0ac97194","quote":"behoudens bij gebrek aan werk wegens economische oorzaken of bij slechte weersomstandigheden;"},{"id":"e10","sourceId":"nar-cao-table-2026-04","passageId":"p-5e0009738bd8d8dac917098e","quote":"53 23.02.1993 Cao betreffende de tijdelijke werkloosheid 05.03.1993 Algemeen verbindend verklaard bij KB van"},{"id":"e11","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-b9d68836c526187c0ac97194","quote":"de tijdelijke vervanging van een werknemer wiens arbeidsovereenkomst in haar uitvoering is geschorst, behoudens"},{"id":"e12","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-f5954f81477001ba9dd045d4","quote":"Deze collectieve arbeidsovereenkomst wordt van kracht op 1 oktober 2014"},{"id":"e13","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-3dc95ee99b1598d91ac941d2","quote":"Inhoudstafel van 24 november 2015"},{"id":"e14","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e15","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."}],"actor":{"text":"An undertaking that falls under Joint Committee 124 (construction) and has temporary unemployment, for agency work done by manual workers (arbeiders and arbeidsters). Art. 1 limits the agreement to PC 124 employers and the manual workers they employ.","evidenceIds":["e1","e3","e4"]},"action":{"text":"May not use agency workers for manual-worker functions for the work that is normally done by the workers who are temporarily unemployed, not even in the three cases in which art. 3 of the agreement otherwise permits agency work (lk-4833cb9e-c86b-4e86-b635-ad0bf33e50f5).","evidenceIds":["e1","e3","e5"]},"conditions":[{"text":"The article applies in the event of temporary unemployment in the undertaking and does not name its cause. It applies \"in accordance with the provisions of\" National Labour Council agreement no. 53 of 23 February 1993 on temporary unemployment. Whether it covers only temporary unemployment for lack of work for economic reasons, or also other causes such as bad weather or a technical failure, is not settled by the texts read (see the limitations).","evidenceIds":["e1","e2","e10"]},{"text":"Consequence of a breach (art. 15): the agency contract ends, the agency worker and the user are bound by an open-ended employment contract, and the user may not use agency work for 12 months.","evidenceIds":["e6","e7","e8"]}],"exceptions":[{"text":"Agency work in white-collar functions is not covered by this ban of the PC 124 agreement (art. 1); the general rules of the Act of 24 July 1987 and of national agreement no. 108 apply to it. Under art. 1, § 2, 1° of that Act an employee whose contract is suspended for lack of work for economic reasons or because of bad weather may not be replaced by temporary work in any function.","evidenceIds":["e3","e9","e11"]}],"limitations":["Read in the archived Gazette text of the royal decree of 26 October 2015 that makes the agreement generally binding. National Labour Council agreement no. 53 is not archived. Later amendments of the agreement were not verified.","Which causes of temporary unemployment art. 12 covers is UNKNOWN. Reading A: only suspension for lack of work for economic reasons. According to the text on the National Labour Council's website (guidance here, not checked in the archive), art. 1 of agreement no. 53, with which art. 12 says it accords, defines temporary unemployment as full or partial suspension of the contract under art. 51 of the Act of 3 July 1978. Reading B: every cause, because art. 12 itself names none. Apart from art. 12, art. 1, § 2, 1° of the Act of 24 July 1987 does not count the replacement of a worker whose contract is suspended for lack of work for economic reasons or because of bad weather as permitted temporary work.","Whether agency workers may do other work in the undertaking during that period is not stated in the article.","The agreement does not mention white-collar functions. That it does not cover them follows from its art. 1, which names only PC 124 employers and the manual workers they employ. According to the same website text, art. 2 of agreement no. 53 forbids the employer to contract out to third parties, during the temporary unemployment, the work normally done by the workers concerned; whether that reaches agency workers in white-collar functions is not settled here.","Split on 24 December 2026 from lk-ae6219ed-7174-4c30-9f2a-d7c5bb5dc21d; this record states only the ban during temporary unemployment.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-ae6219ed-7174-4c30-9f2a-d7c5bb5dc21d","evidenceIds":["e1"],"note":"Atomic successor: the ban during temporary unemployment."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-11-24","evidenceIds":["e12","e13","e14","e15"],"note":"The PC 124 agreement of 4 December 2014 starts on 1 October 2014 (art. 17), but the royal decree making it generally binding was published on 24 November 2015 and, under art. 32 of the Act of 5 December 1968, reaches back at most one year. All parts taken from this agreement (arts. 1, 3, 12 and 15) share this start. The organisations that signed it and their members were bound from 1 October 2014. The quoted rule of art. 1, § 2, 1° of the Act of 24 July 1987 shows no later change."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-f386f890-6de1-4aec-931c-1f300c10c705

- inputSha256: `b56cb90c1fe989399ac4794f0d30484961c7bb7e3036a2ee3096a5b6b0f75044`
- dependencyDigests: `{}`
- passages: social-documents-royal-decree-5-1978/p-dd17952e04340ed04357a556 (context), social-documents-royal-decree-5-1978/p-2721b2268f7c34ea0c131f7d (cited), social-documents-royal-decree-5-1978/p-8e68d695bc29f708a419597f (context), programme-act-2006-12-27/p-aba640a41a729a653285cbbf (context), programme-act-2006-12-27/p-b7e6698841eecec6d50484ab (cited), programme-act-2006-12-27/p-c308957dbae2eae3979e2ff3 (context), temporary-work-act-1987-recopy-2026-12/p-a623cfed67fe2aa4855f623c (context), temporary-work-act-1987-recopy-2026-12/p-ba20600c9b24bbc92ae04aa0 (cited), temporary-work-act-1987-recopy-2026-12/p-e0b391030540aa808bfc3c8d (context), social-documents-royal-decree-5-1978/p-b04323817756abfdd55d3f4b (cited), social-documents-royal-decree-5-1978/p-c99ccdd889dd94338146e3a0 (context), social-documents-royal-decree-5-1978/p-d7a296d10f012ecd0391c386 (context), social-documents-royal-decree-5-1978/p-ba0f2772ec9c9232b3a3ee76 (cited), social-documents-royal-decree-5-1978/p-4eba4fa6ee3364e37106d347 (cited), social-documents-royal-decree-5-1978/p-509c0bca5ea367f578f531a9 (context), work-transparency-directive-transposition-act-2022-10-07/p-0ce63d34d81bea3502263cf9 (context), work-transparency-directive-transposition-act-2022-10-07/p-f0c47c85993cca91ca12cc36 (cited), work-transparency-directive-transposition-act-2022-10-07/p-c6e2909bca0ed78178c0a625 (context), work-transparency-directive-transposition-act-2022-10-07/p-ad10e2da447e9a470afa0fd4 (context), work-transparency-directive-transposition-act-2022-10-07/p-f5232fa07f53f1dc6816cb10 (cited), work-transparency-directive-transposition-act-2022-10-07/p-bf6c430627d3fa7a070ac6dc (context), work-transparency-directive-transposition-act-2022-10-07/p-51f4c5cacf85efa13a070620 (context), work-transparency-directive-transposition-act-2022-10-07/p-8962ebd4a678fda9be6a8c55 (cited), work-transparency-directive-transposition-act-2022-10-07/p-a21c27dd65474446768b1376 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f386f890-6de1-4aec-931c-1f300c10c705","kind":"obligation","title":"Royal Decree No. 5 of 1978 art. 6bis, c) (inserted by Programme Act (I) 2006 art. 182): the written temporary-work contract under art. 4 of the Act of 24 July 1987 is a social document to be kept (from 1 January 2007)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-2721b2268f7c34ea0c131f7d","quote":"Worden eveneens beschouwd als sociale documenten waarvan het bijhouden voorgeschreven is door dit besluit"},{"id":"e2","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-2721b2268f7c34ea0c131f7d","quote":"(c) het geschrift bedoeld in artikel 4 van de wet van 24 juli 1987 betreffende de tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van gebruikers, en opgesteld overeenkomstig ditzelfde artikel 4.)"},{"id":"e3","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-2721b2268f7c34ea0c131f7d","quote":"<W 2006-12-27/30, art. 182, 012; Inwerkingtreding : 01-01-2007>"},{"id":"e4","sourceId":"programme-act-2006-12-27","passageId":"p-b7e6698841eecec6d50484ab","quote":"Artikel 6bis van het koninklijk besluit nr 5 van 23 oktober 1978 betreffende het bijhouden van sociale documenten"},{"id":"e5","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-ba20600c9b24bbc92ae04aa0","quote":"Een exemplaar van de door middel van een elektronische handtekening aangegane arbeidsovereenkomst voor uitvoering van tijdelijke arbeid wordt eveneens bij een verlener van een elektronische archiveringsdienst opgeslagen. Deze elektronische opslag is kosteloos in hoofde van de werknemer en dient ten minste gewaarborgd te worden totdat een termijn van vijf jaar te rekenen vanaf het eindigen van de arbeidsovereenkomst voor uitvoering van tijdelijke arbeid is verstreken."},{"id":"e6","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-b04323817756abfdd55d3f4b","quote":"zijn gedurende een door de Koning vastgestelde periode vrijgesteld van het opstellen en het bijhouden van de sociale documenten bepaald bij of krachtens hoofdstuk II van dit besluit, met uitzondering van de individuele rekening bedoeld bij artikel 4, § 1, 2, van dit besluit."},{"id":"e7","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-b04323817756abfdd55d3f4b","quote":"De werkgevers die de voorafgaande aangifte, bedoeld bij het artikel 139 van de programmawet (I) van 27 december 2006 hebben verricht, en de werkgevers die ervan vrijgesteld zijn krachtens artikel 138, tweede lid, van dezelfde wet"},{"id":"e8","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-ba0f2772ec9c9232b3a3ee76","quote":"Na afloop van de door de Koning krachtens de artikelen 6quater en 6quinquies vastgestelde periode zijn de werkgevers verplicht de bij of krachtens hoofdstuk II bepaalde sociale documenten op te stellen en bij te houden."},{"id":"e9","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-4eba4fa6ee3364e37106d347","quote":"zijn vrijgesteld van het opstellen en bijhouden van de sociale documenten bepaald bij of krachtens hoofdstuk II van dit besluit."},{"id":"e10","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-4eba4fa6ee3364e37106d347","quote":"(1)<Ingevoegd bij W 2022-06-19/01, art. 24, 023; Inwerkingtreding : 11-07-2022>"},{"id":"e11","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-b04323817756abfdd55d3f4b","quote":"(1)<W 2022-06-19/01, art. 20, 023; Inwerkingtreding : 11-07-2022>"},{"id":"e12","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-ba20600c9b24bbc92ae04aa0","quote":"(2)<W 2022-10-07/09, art. 11, 032; Inwerkingtreding : 10-11-2022>"},{"id":"e13","sourceId":"work-transparency-directive-transposition-act-2022-10-07","passageId":"p-f0c47c85993cca91ca12cc36","quote":"Inwerkingtreding : 10 november 2022"},{"id":"e14","sourceId":"work-transparency-directive-transposition-act-2022-10-07","passageId":"p-f5232fa07f53f1dc6816cb10","quote":"\"Deze overeenkomst vermeldt ook de duur en de nadere regels betreffende de proeftijd.\""},{"id":"e15","sourceId":"work-transparency-directive-transposition-act-2022-10-07","passageId":"p-8962ebd4a678fda9be6a8c55","quote":"De bepalingen van hoofdstuk 2 zijn slechts van toepassing op de arbeidsrelaties die worden aangegaan vanaf de datum van inwerkingtreding van deze wet."}],"actor":{"text":"An employer that concludes a written contract for temporary work under art. 4 of the Act of 24 July 1987.","evidenceIds":["e2"]},"action":{"text":"Keeps that written contract as a social document under Royal Decree No. 5 of 23 October 1978, with the other social documents whose keeping the decree prescribes.","evidenceIds":["e1","e2"]},"exceptions":[{"text":"Employers posting workers to Belgium that made the prior declaration of art. 139 of the Programme Act (I) of 27 December 2006, or that are exempt from it under art. 138, second paragraph, of that Act, are exempt for a period set by the King from drawing up and keeping the social documents of chapter II of Royal Decree No. 5, except the individual account (art. 6quater); after that period they must draw up and keep them (art. 6septies). For employers that employ posted drivers in road transport, arts. 6quater and 6septies do not apply; art. 6octies exempts them from the chapter II social documents.","evidenceIds":["e7","e6","e8","e9"]}],"timing":[{"text":"Item c) was inserted by art. 182 of the Programme Act (I) 2006, in force 1 January 2007.","evidenceIds":["e3","e4"]},{"text":"Where the temporary-work contract was concluded with an electronic signature, a copy is also stored with a provider of an electronic archiving service, at least until five years after the end of the contract (art. 4, § 2, of the Act of 24 July 1987).","evidenceIds":["e5"]}],"limitations":["Research package rq-961af47ce79863919bdd4fd6384f98d6. Real articles: Programme Act art. 182 amending art. 6bis of Royal Decree No. 5 of 23 October 1978; the consolidated decree text shows item c) still in force, with items d) and e) added in 2018 and 2019.","Source: Justel consolidated Dutch text of the Programme Act (I) of 27 December 2006 (dossier 2006-12-27/30), text updated to 4 June 2024 (header of the archived copy); amendments after that date were not checked. It is legislation (an Act), so no generally-binding royal decree is involved. Royal Decree No. 5 is a special-powers decree with force of law.","Royal Decree No. 5 does not itself set where and how long social documents must be kept: its art. 5 leaves that to the King (social-documents-royal-decree-5-1978, p-cb6a4bd79e910ba3b9198a62). The implementing royal decree of 8 August 1980 (social-documents-royal-decree-1980, text updated to 29 July 2019) lists the documents whose keeping it governs in art. 1 (p-eb14a224bdfdc42fabdc7e7f) and those to be kept for five years in art. 25 (p-eec69824dbb5009ec0310eab); neither list names the contract of art. 4 of the Act of 24 July 1987. Apart from the storage of electronically signed contracts under art. 4, § 2, of that Act (see timing), no place or keeping period for this contract was found. Art. 4, § 1, requires the contract in writing at the latest when the worker starts, stating the reason, where applicable the duration and the reason for the replacement, and the length and rules of the trial period (temporary-work-act-1987-recopy-2026-12, p-ba20600c9b24bbc92ae04aa0).","For Flie: if Flie stores employment documents, a written temporary-work contract should be classed as a social document. The five-year period of art. 25 of the royal decree of 8 August 1980 does not name this contract, so applying the same period to a paper contract is a company choice, not a period set by that article.","Research proposition based on the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-11-10","evidenceIds":["e12","e13","e14","e15","e10","e11","e3"],"note":"Latest part: the contract must also state the length and rules of the trial period (art. 4, § 1 of the Act of 24 July 1987, as completed by art. 11 of the Act of 7 October 2022), in force on 10 November 2022; art. 47 of that Act limits it to employment relationships entered into from that day. The duty to keep the contract as a social document (Royal Decree no. 5 of 1978, art. 6bis, c) applies from 1 January 2007, and the road transport exceptions (arts. 6quater, 6septies and 6octies) from 11 July 2022."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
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

### construction-works-act-1960 p-0c102377645fc933f9e8f671 (cited by lk-1e0a77f8-2b09-4a89-9c29-13ef04dbfcbd, lk-640a0db1-87e2-4e0e-9acc-d52f1c5a9b73)

```text
Art. 3. Deze wet is niet van toepassing op :
1° De werken uitgevoerd door de meester van het werk zelf, alleen of slechts bijgestaan door zijn echtgenote of bloed- of aanverwanten tot en met de 4° graad;
2° De gelegenheidswerken die uitgevoerd worden met een medewerking welke verleend wordt om niet hetzij als onderlinge hulp bij het bouwen, het verbeteren of het onderhoud van de eigen woning, hetzij uit sociaal dienstbetoon;
3° De gelegenheidswerken van huishoudelijke aard, waarvan de waarde, duur en herhaling de door de Koning vast te stellen maxima niet overschrijden;
4° De werken die als bijkomende bedrijvigheid worden uitgevoerd in een onderneming waarvan de hoofdzakelijke bedrijvigheid niet bestaat in de onder het eerste artikel van deze wet genoemde werken, voor zover zij door het personeel van die onderneming worden uitgevoerd (en het geen werken betreft voor rekening van derden;) <KBN5 23-10-1978, art. 21.>5° de prestaties die door de zelfstandige arbeider alleen of bijgestaan door gezinsleden-helpers verricht worden, zo hij ingeschreven is in het handels- of ambachtsregister als aannemer of zich als zodanig aan het publiek voorstelt door middel van een uithangbord, van publiciteit of op een andere wijze.
```

### construction-works-act-1960 p-986609faabbe7913c762783c (cited by lk-1e0a77f8-2b09-4a89-9c29-13ef04dbfcbd, lk-640a0db1-87e2-4e0e-9acc-d52f1c5a9b73)

```text
Art. 4.De werken waarop deze wet van toepassing is mogen niet uitgevoerd worden :
1°[1 ...]1
2° 's zaterdags of gedurende het gedeelte van de zaterdag tijdens hetwelk, door of krachtens de wet of bij toepassing van een bij koninklijk besluit algemeen verbindend verklaarde (in het paritair comité gesloten collectieve arbeidsovereenkomst) aan de werknemers van de bouwnijverheid of van een tak ervan rust is toegestaan; <KB 01-03-1971, art. 11>
3° 's zondags;
4° op een feestdag of een dag ter vervanging voor de welke belanghebbende zijn loon ontvangt bij toepassing of krachtens (de wet van 4 januari 1974 betreffende de feestdagen.) <KBN5 23-10-1978, art. 22.>
----------
(1)<W 2026-05-18/10, art. 19, 005; Inwerkingtreding : 01-06-2026>
```

### construction-works-act-1960 p-971950b6d9bd33b7075df9f9 (cited by lk-1e0a77f8-2b09-4a89-9c29-13ef04dbfcbd)

```text
Art. 4bis.
<Opgeheven bij W 2026-05-18/10, art. 20, 005; Inwerkingtreding : 01-06-2026>
```

### construction-works-act-1960 p-fe1d1ca5e81626ec3fc990c0 (cited by lk-1e0a77f8-2b09-4a89-9c29-13ef04dbfcbd)

```text
Art. 5. Er wordt geen afbreuk gedaan aan de afwijkende bepalingen, vervat in de wetten en besluiten betreffende de arbeidsduur en de rustdagen.
Wanneer bij toepassing van deze afwijkende bepalingen het werk wordt uitgevoerd buiten de in artikel 4 gestelde perken, moet de Minister tot wiens bevoegdheid de arbeid behoort, op de hoogte worden gebracht op de wijze en binnen de termijn door de Koning vastgesteld, tenzij het een in het (arbeidsreglement) voorziene arbeidsregeling betreft. <KBN5 23-10-1978, art. 24, § 1>
(De werkgever die geen arbeidsreglement ter beschikking heeft op de plaats waar de werken worden uitgevoerd waarop deze wet van toepassing is, kan de afwijkingen bedoeld in het eerste lid niet inroepen.) <KBN5 23-10-1978, art. 24, § 2.>
```

### construction-works-act-1960 p-66615fc5718399624c7d620f (cited by lk-1e0a77f8-2b09-4a89-9c29-13ef04dbfcbd)

```text
Art. 6.[1 De inbreuken op de bepalingen van deze wet en van de uitvoeringsbesluiten ervan worden opgespoord, vastgesteld en bestraft overeenkomstig het Sociaal Strafwetboek.
De sociaal inspecteurs beschikken over de in de artikelen 23 tot 39 van het Sociaal Strafwetboek bedoelde bevoegdheden wanneer zij, ambtshalve of op verzoek, optreden in het kader van hun opdracht tot informatie, bemiddeling en toezicht inzake de naleving van de bepalingen van deze wet en de uitvoeringsbesluiten ervan.]1
----------
(1)<W 2010-06-06/06, art. 42, 004; Inwerkingtreding : 01-07-2011>
```

### construction-works-act-1960 p-975d7e2cb4a7c33ccbc7c28b (context by lk-1e0a77f8-2b09-4a89-9c29-13ef04dbfcbd)

```text
Art. 7.[1 opgeheven]1
----------
(1)<W 2010-06-06/06, art. 109, 15°, 004; Inwerkingtreding : 01-07-2011>
```

### labour-act-2026-05-18 p-0e2672651bd0c1030ac0dcd7 (context by lk-1e0a77f8-2b09-4a89-9c29-13ef04dbfcbd)

```text
Art. 18. Hoofdstuk 7 van de wet van 3 oktober 2022 houdende diverse arbeidsbepalingen, dat de artikelen 27 en 28 bevat, wordt opgeheven.
Onderafdeling 4. - Wijziging van de wet van 6 april 1960 betreffende de uitvoering van bouwwerken
```

### labour-act-2026-05-18 p-f3bbac31fd30bbde2ace9ece (cited by lk-1e0a77f8-2b09-4a89-9c29-13ef04dbfcbd)

```text
Art. 19. In artikel 4 van de wet van 6 april 1960 betreffende de uitvoering van bouwwerken wordt de bepaling onder 1° opgeheven.
```

### labour-act-2026-05-18 p-85e756603e1922d816b60b99 (cited by lk-1e0a77f8-2b09-4a89-9c29-13ef04dbfcbd)

```text
Art. 20. Artikel 4bis van dezelfde wet, ingevoegd bij koninklijk besluit van 23 oktober 1978, wordt opgeheven.
Onderafdeling 5. - Wijziging van het koninklijk besluit van 30 mei 1960 getroffen in uitvoering van de wet van 6 april 1960 betreffende de uitvoering van bouwwerken
```

### labour-act-2026-05-18 p-ddac4ba095c1cfb9a5c6b7ed (context by lk-1e0a77f8-2b09-4a89-9c29-13ef04dbfcbd)

```text
Art. 26. In artikel 8 van de wet van 24 juli 1987 betreffende de tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van gebruikers, vervangen bij de wet van 30 augustus 2016, worden de volgende wijzigingen aangebracht:
a) in paragraaf 2 wordt het eerste lid opgeheven;
b) in paragraaf 2, derde lid, worden de woorden "de vorige twee leden" vervangen door de woorden "het eerste lid";
c) in paragraaf 3, tweede lid, wordt de bepaling onder 1° opgeheven.
Afdeling 7. - Inwerkingtreding
```

### labour-act-2026-05-18 p-c7941fd8be18b89d8707f501 (cited by lk-1e0a77f8-2b09-4a89-9c29-13ef04dbfcbd)

```text
Art. 27. De afdelingen 1, 2, en 4 treden in werking op 1 juni 2026.
In afwijking van het vorige lid, heeft artikel 6 uitwerking met ingang van 1 maart 2026.
HOOFDSTUK 3. - Collectieve arbeidsbetrekkingen
```

### labour-act-2026-05-18 p-478bf5d4b733f9310fa538a1 (context by lk-1e0a77f8-2b09-4a89-9c29-13ef04dbfcbd)

```text
Art. 28. In artikel 8, § 1 van de wet van 21 december 2007 betreffende de uitvoering van het interprofessioneel akkoord 2007-2008 wordt de volgende aanpassing aangebracht:
Aan het einde van de eerste paragraaf worden de volgende woorden toegevoegd: "via een digitale applicatie die de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg daartoe ter beschikking stelt op zijn website".
```

### labour-act-2026-05-18 p-1716dd217ba265e7c67b0859 (context by lk-1e0a77f8-2b09-4a89-9c29-13ef04dbfcbd)

```text
Art. 9. Bij besluit vastgesteld na overleg in de Ministerraad kan de Koning de bij artikel 8 gewijzigde bepaling opheffen, aanvullen, wijzigen of vervangen.
Afdeling 3. - Bevordering van de inzetbaarheid van de ontslagen werknemer bedoeld in artikel 39ter van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten
```

### labour-act-2026-05-18 p-f8b8c21d2b3ecefc6036adf2 (cited by lk-1e0a77f8-2b09-4a89-9c29-13ef04dbfcbd)

```text
Art. 10. In artikel 39ter van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, ingevoegd bij de wet van 26 december 2013 en vervangen bij de wet van 15 mei 2024, worden de volgende wijzigingen aangebracht:
1° in paragraaf 2, tweede lid, worden de woorden "op het loon" opgeheven;
2° in paragraaf 2, tweede lid, wordt in de Franse tekst het woord "déduites" vervangen door het woord "retenues";
3° in paragraaf 5 worden de woorden "binnen een termijn van twee jaar te rekenen vanaf de inwerkingtreding ervan" vervangen door de woorden "voor 1 juni 2026".
Afdeling 4. - Nachtarbeid
Onderafdeling 1. - Wijzigingen van de Arbeidswet van 16 maart 1971
```

### labour-act-2026-05-18 p-133366f3c17fbe7a268d210a (context by lk-1e0a77f8-2b09-4a89-9c29-13ef04dbfcbd)

```text
Art. 11. In hoofdstuk III, afdeling 4, van de arbeidswet van 16 maart 1971, wordt het opschrift van onderafdeling 1, ingevoegd bij de wet van 17 februari 1997, vervangen als volgt:
"Onderafdeling 1. Definitie van nachtarbeid".
```

### labour-act-2026-05-18 p-1fbc7e78e4b43d985f8c49e7 (context by lk-1e0a77f8-2b09-4a89-9c29-13ef04dbfcbd)

```text
Art. 22. In artikel 2 van de wet van 17 maart 1987 betreffende de invoering van nieuwe arbeidsregelingen in de ondernemingen, laatstelijk gewijzigd bij de wet van 15 januari 2018, wordt de bepaling onder 2° opgeheven.
Onderafdeling 7. - Evaluatie
```

### labour-act-2026-05-18 p-ee2ac9d30f1dd5f007cf45eb (cited by lk-1e0a77f8-2b09-4a89-9c29-13ef04dbfcbd)

```text
Art. 23. De bepalingen van deze afdeling maken het voorwerp uit van een evaluatie door de Nationale Arbeidsraad en door de Centrale Raad voor het Bedrijfsleven voor 30 juni 2027.
Afdeling 5. - Beperking van de maximale duur van de opzeggingstermijn
```

### labour-act-2026-05-18 p-a0babd7ba82737b2e2054fbc (context by lk-1e0a77f8-2b09-4a89-9c29-13ef04dbfcbd)

```text
Art. 24. In artikel 37/2 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, ingevoegd bij de wet van 26 december 2013 en gewijzigd bij de wet van 26 maart 2018, wordt een paragraaf 1/1 ingevoegd, luidende:
" § 1/1. Voor arbeidsovereenkomsten waarvan de uitvoering, zoals overeengekomen door de werkgever en de werknemer, aanvangt vanaf 1 juni 2026, bedraagt de opzeggingstermijn voor werknemers met zeventien jaar of meer anciënniteit, in afwijking van paragraaf 1, 52 weken en wordt hij niet meer verder opgebouwd.".
```

### labour-act-2026-05-18 p-76ba830dd18525c1bbaad57c (context by lk-1e0a77f8-2b09-4a89-9c29-13ef04dbfcbd)

```text
Art. 21. Artikel 1bis van het koninklijk besluit van 30 mei 1960, getroffen in uitvoering van de wet van 6 april 1960 betreffende de uitvoering van bouwwerken, ingevoegd bij koninklijk besluit van 20 mei 1980, wordt opgeheven.
Onderafdeling 6. - Wijziging van de wet van 17 maart 1987 betreffende de invoering van nieuwe arbeidsregelingen in de ondernemingen
```

### circular-2020-c-38-withholding-exemption-construction-teams p-d30da88df3cd0277dbb441b3 (context by lk-251e81ce-8b55-458e-bb92-00471f68b53e)

```text
21. Hoe moet deze vrijstelling van doorstorting worden verwerkt in de aangifte bedrijfsvoorheffing?
Er moeten twee aangiftes in de bedrijfsvoorheffing worden opgesteld.
1ste aangifte
In de eerste aangifte die betrekking heeft op alle werknemers komt in het vak 'belastbare inkomsten' de door de werkgever voor die periode betaalde of toegekende belastbare bezoldigingen en in het vak 'verschuldigde BV', de ingehouden BV.
2de aangifte
De tweede aangifte heeft betrekking op de werknemers waarvoor de vrijstelling van doorstorting van de bedrijfsvoorheffing voor ploegenarbeid voor werken in onroerende staat gevraagd wordt.
In het vak 'belastbare inkomsten' komen de belastbare bezoldigingen die in aanmerking komen voor deze steunmaatregel en die betrekking hebben op de werknemers die ploegenarbeid voor werken in onroerende staat verrichten.
In het vak 'verschuldigde BV' komt een negatief bedrag, gelijk aan 3 % van al de belastbare bezoldigingen van de werknemers die in aanmerking komen voor deze steunmaatregel (8).
(8) Vanaf 01.01.2019 bedraagt dit percentage 6 % en vanaf 01.01.2020 bedraagt dit percentage 18 % (zie FAQ 17).
De te gebruiken code in het vak 'aard inkomen' is 57.
```

### circular-2020-c-38-withholding-exemption-construction-teams p-b48bf6f85b557ca01570ac17 (cited by lk-251e81ce-8b55-458e-bb92-00471f68b53e)

```text
22. Welke bewijsstukken moet de werkgever of het uitzendkantoor kunnen voorleggen?
De werkgever die of het uitzendkantoor dat aanspraak wenst te maken op de vrijstelling van doorstorting van de bedrijfsvoorheffing voor ploegenarbeid, draagt de bewijslast ervan. De werkgever of het uitzendkantoor moet het bewijs kunnen leveren van de feitelijke elementen die aanleiding geven voor de vrijstelling. Registratie op de werven is daarbij een mogelijk bewijsmiddel.
De werkgever en het uitzendkantoor kunnen ook een nominatieve lijst ter beschikking van de administratie houden met daarin, voor elke werknemer, de volledige identiteit en de periode van het jaar gedurende dewelke die werknemer ploegenarbeid heeft verricht. De administratie kan steeds de juistheid van de gegevens vermeld in dit document nagaan en daartoe de nodige bewijsstukken opvragen en onderzoeken.
```

### circular-2020-c-38-withholding-exemption-construction-teams p-32b36fa593396f42b8bf341e (context by lk-251e81ce-8b55-458e-bb92-00471f68b53e)

```text
23. Vanaf wanneer kan deze steunmaatregel worden toegepast?
Deze nieuwe steunmaatregel is van toepassing op de bezoldigingen betaald of toegekend vanaf 01.01.2018.
Interne ref.: 713.455/3
```

### circular-2020-c-38-withholding-exemption-construction-teams p-d0fe7b2ba960b90ab893cc41 (context by lk-251e81ce-8b55-458e-bb92-00471f68b53e)

```text
Artikel 2755, WIB 92
```

### circular-2020-c-38-withholding-exemption-construction-teams p-6490e9c4b767e939e1318d64 (cited by lk-251e81ce-8b55-458e-bb92-00471f68b53e)

```text
§ 1. De ondernemingen waarin ploegenarbeid of nachtarbeid wordt verricht, die een ploegenpremie betalen of toekennen en die krachtens artikel 270, eerste lid, 1°, schuldenaar zijn van de bedrijfsvoorheffing op die premie, worden ervan vrijgesteld een bedrag aan bedrijfsvoorheffing gelijk aan 22,8 pct. van het totaal van de belastbare bezoldigingen van al de werknemers op wie deze paragraaf van toepassing is samen waarin die ploegenpremies zijn begrepen, in de Schatkist te storten, op voorwaarde dat de genoemde voorheffing volledig op die bezoldigingen en premies wordt ingehouden.
De in het vorige lid bedoelde belastbare bezoldigingen, ploegenpremies inbegrepen, zijn de overeenkomstig artikel 31, tweede lid, 1° en 2°, vastgestelde belastbare bezoldigingen van de werknemers met uitsluiting van het vakantiegeld, de eindejaarspremie en de achterstallige bezoldigingen.
Om de in het eerste lid bedoelde vrijstelling van storting van de bedrijfsvoorheffing te verkrijgen, moet de werkgever, ter gelegenheid van zijn aangifte in de bedrijfsvoorheffing, het bewijs leveren dat de werknemers voor wie de vrijstelling voorzien in dit artikel wordt gevraagd ploegenarbeid hebben verricht tijdens de periode waarop die aangifte betrekking heeft. De Koning bepaalt de nadere modaliteiten voor het leveren van dit bewijs.
Deze vrijstelling van doorstorting van de bedrijfsvoorheffing wordt enkel toegekend voor zover het bezoldigingen betreft voor werknemers die, overeenkomstig de arbeidsregeling waarin zij tewerkgesteld zijn, over de betrokken maand waarvoor het voordeel wordt gevraagd, tenminste een derde van hun arbeidstijd in ploegen- of nachtarbeid zijn tewerkgesteld. Voor de toepassing van deze norm worden, naast de effectieve arbeidsprestaties, ook de schorsingen van de uitvoering van de arbeidsovereenkomst waarvoor het loon wordt doorbetaald, mee in de teller opgenomen. Perioden van schorsing van de uitvoering van de arbeidsovereenkomst zonder loon, worden niet meegerekend in de noemer.
…
```

### circular-2020-c-38-withholding-exemption-construction-teams p-4378bc5f9a5a0216fceb0c33 (context by lk-251e81ce-8b55-458e-bb92-00471f68b53e)

```text
§ 5. In afwijking van de vorige paragrafen worden voor de toepassing van dit artikel eveneens verstaan onder ondernemingen waar ploegenarbeid wordt verricht:
- de ondernemingen waar het werk wordt verricht in één of meerdere ploegen van minstens twee personen, zonder rekening te houden met studenten zoals bedoeld in titel VII van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten en leerlingen in een alternerende opleiding als bedoeld in artikel 1bis van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, die hetzelfde of complementair werk doen zowel qua inhoud als qua omvang
- en in zover het gaat om werken bedoeld in artikel 20, § 2, van het koninklijk besluit nr. 1 van 29 december 1992 met betrekking tot de regeling voor de voldoening van de belasting over de toegevoegde waarde
- en in zover deze ondernemingen aan de betrokken werknemers in de voormelde ploeg een bruto-uurloon toekennen of betalen, voor inhouding van de persoonlijke sociale zekerheidsbijdrage, van minstens 13,75 euro.
Indien deze ondernemingen het in het vorige lid beoogde bruto uurloon, voor inhouding van de persoonlijke sociale zekerheidsbijdrage, van minstens 13,75 euro, betalen of toekennen, worden zij geacht een ploegenpremie als bedoeld in § 1, eerste lid te hebben betaald of toegekend.
Voor de ondernemingen bedoeld in het eerste lid wordt de vrijstelling bedoeld in paragraaf 1 bepaald op 3 pct. van het totaal van de belastbare bezoldigingen van al de betrokken werknemers samen.
In afwijking van paragraaf 1 geldt de vrijstelling van bedrijfsvoorheffing enkel voor de belastbare bezoldigingen van de werknemers die in ploegverband werken in onroerende staat verrichten op locatie.
De in het vorige lid bedoelde belastbare bezoldigingen, ploegenpremies inbegrepen, zijn de overeenkomstig artikel 31, tweede lid, 1° en 2°, vastgestelde belastbare bezoldigingen van de werknemers met uitsluiting van de premies, het vakantiegeld, de eindejaarspremie en de achterstallige bezoldigingen.
De ondernemingen die erkend zijn voor uitzendarbeid die uitzendkrachten ter beschikking stellen van ondernemingen bedoeld in het eerste lid, zijn voor wat betreft de vrijstelling van doorstorting van bedrijfsvoorheffing op de belastbare bezoldigingen van deze uitzendkrachten, gelijkgesteld met die ondernemingen.
Het in het eerste lid, derde streepje, en tweede lid vermelde bedrag is gekoppeld aan de afgevlakte gezondheidsindex als bedoeld in artikel 2, § 2, van het koninklijk besluit van 24 december 1993 ter uitvoering van de wet van 6 januari 1989 tot vrijwaring van ’s lands concurrentievermogen, bekrachtigd bij de wet van 30 maart 1994 houdende sociale bepalingen voor de maand september 2017 (103,42). Op 1 januari van elk jaar wordt dat bedrag, desgevallend verhoogd bij toepassing van het achtste lid, aangepast door het te vermenigvuldigen met het cijfer van de afgevlakte gezondheidsindex voor de maand september van het jaar voorafgaand aan het jaar waarin het nieuwe bedrag van toepassing zal zijn en gedeeld door het cijfer van de afgevlakte gezondheidsindex voor de maand september 2017. Het aldus bekomen bedrag wordt afgerond tot de hogere of lagere eurocent naargelang het cijfer van de duizendsten al dan niet 5 bereikt.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, het in het eerste lid, derde streepje, en tweede lid vermelde bedrag, verhogen. Die verhoging mag telkens niet meer bedragen dan 10 pct. van het in het eerste lid, derde streepje en tweede lid vermelde bedrag, desgevallend na toepassing van reeds in uitvoering van dit lid toegepaste verhogingen die overeenkomstig het volgende lid zijn bekrachtigd.
De Koning zal bij de Kamer van volksvertegenwoordigers, onmiddellijk indien ze in zitting is, zo niet bij de opening van de eerstvolgende zitting, een wetsontwerp indienen tot bekrachtiging van de ter uitvoering van het vorige lid genomen besluiten. Deze besluiten worden geacht geen uitwerking te hebben gehad indien ze niet bij wet zijn bekrachtigd binnen twaalf maanden na de datum van hun bekendmaking in het Belgisch Staatsblad.
Vanaf 1 januari 2019 bedraagt het percentage bedoeld in het derde lid 6 pct. en vanaf 1 januari 2020 bedraagt het percentage 18 pct.
…
```

### itc-royal-decree-annex-iiiter-income-2026 p-46a8eda6f295537358608914 (context by lk-251e81ce-8b55-458e-bb92-00471f68b53e)

```text
d) het bedrag van de betaalde bruto belastbare bezoldigingen;
e) het bedrag van de op die bezoldigingen ingehouden bedrijfsvoorheffing en een gedetailleerde berekening van die bedrijfsvoorheffing;
f) een gedetailleerde berekening van de in artikel 2754, tweede lid van het voormelde Wetboek bedoelde fictieve bedrijfsvoorheffing;
3° het totaal bedrag van de bezoldigingen en van de ingehouden bedrijfsvoorheffing;
4° het totaal bedrag van de forfaitaire bezoldigingen en van de fictieve bedrijfsvoorheffing;
2. wat de in een andere lidstaat van de Europese Unie geregistreerde schepen betreft:
- een afschrift van de zeebrief die voor elk van de betrokken schepen is uitgereikt of een document vergelijkbaar met die zeebrief, waaruit onomstotelijk blijkt dat het betreffende schip in een lidstaat van de Europese Unie is geregistreerd. Dit document moet steeds worden toegevoegd;
- een nominatieve lijst per schip met daarop dezelfde gegevens als vermeld onder 1, tweede streepje hiervoor.
V. De in artikel 952, § 1, derde lid, 5°, a) en c) bedoelde schuldenaars:
Deze schuldenaars moeten een nominatieve lijst ter beschikking van de administratie houden met daarin per maand, voor elke werknemer die ploegenarbeid heeft verricht:
- de volledige identiteit;
- het aantal effectief in ploegenarbeid gepresteerde arbeidsuren waarvoor de werknemer eveneens een ploegenpremie heeft verkregen;
- in voorkomend geval, het aantal uren waarvoor de uitvoering van de arbeidsovereenkomst werd geschorst en waarvoor het loon door de werkgever werd doorbetaald, indien kan worden aangetoond dat de betrokken werknemer, overeenkomstig zijn arbeidsregeling, zou tewerkgesteld zijn in ploegenarbeid en hiervoor eveneens een ploegenpremie zou hebben verkregen;
- het totaal aantal effectief gepresteerde arbeidsuren;
- in voorkomend geval, het totaal aantal uren waarvoor de uitvoering van de arbeidsovereenkomst werd geschorst maar waarvoor het loon wordt doorbetaald;
- de overeenkomstig artikel 31, tweede lid, 1° en 2°, van het Wetboek van de inkomstenbelastingen 1992, vastgestelde belastbare bezoldigingen die aan de werknemer wordt betaald of toegekend, met uitsluiting van het dubbel vakantiegeld, de eindejaarspremie en de achterstallige bezoldigingen;
- het bedrag van de op die bezoldigingen ingehouden bedrijfsvoorheffing;
- het bedrag van de ploegenpremie die voor de geleverde prestaties van die maand werd betaald of toegekend.
V/1. De in artikel 952, § 1, derde lid, 5°, b, bedoelde schuldenaars:
Deze schuldenaars moeten een nominatieve lijst ter beschikking van de administratie houden met daarin per maand, voor elke werknemer die nachtarbeid heeft verricht:
```

### itc-royal-decree-annex-iiiter-income-2026 p-1a304bfcedca2274bf8d636c (cited by lk-251e81ce-8b55-458e-bb92-00471f68b53e)

```text
- de volledige identiteit;
- het aantal effectief in nachtarbeid gepresteerde arbeidsuren waarvoor de werknemer eveneens een nachtpremie heeft verkregen;
- het aantal uren waarvoor de uitvoering van de arbeidsovereenkomst werd geschorst en waarvoor het loon door de werkgever werd doorbetaald, indien kan worden aangetoond dat de betrokken werknemer, overeenkomstig zijn arbeidsregeling, zou tewerkgesteld zijn in nachtarbeid en hiervoor eveneens een nachtpremie zou hebben verkregen;
- het totaal aantal effectief gepresteerde arbeidsuren;
- het totale aantal uren waarvoor de uitvoering van de arbeidsovereenkomst werd geschorst maar waarvoor het loon wordt doorbetaald;
- de overeenkomstig artikel 31, tweede lid, 1° en 2°, van het Wetboek van de inkomstenbelastingen 1992, vastgestelde belastbare bezoldigingen die aan de werknemer wordt betaald of toegekend, met uitsluiting van het dubbel vakantiegeld, de eindejaarspremie en de achterstallige bezoldigingen;
- het bedrag van de op die bezoldigingen ingehouden bedrijfsvoorheffing;
- het bedrag van de nachtpremie die voor de geleverde prestaties van die maand werd betaald of toegekend.
V/2. De in artikel 952, § 1, derde lid, 5°, d), bedoelde schuldenaars:
Deze schuldenaars moeten een nominatieve lijst ter beschikking van de administratie houden met daarin per maand, voor elke werknemer die in de systeemvaart is tewerkgesteld:
- de volledige identiteit;
- het percentage van de werktijd waarin de werknemer in het regime van de systeemvaart is tewerkgesteld;
- de overeenkomstig artikel 31, tweede lid, 1° en 2°, van het Wetboek van de inkomstenbelastingen 1992, vastgestelde belastbare bezoldigingen die aan de werknemer wordt betaald of toegekend, met uitsluiting van het dubbel vakantiegeld, de eindejaarspremie en de achterstallige bezoldigingen;
- het bedrag van de op die bezoldigingen ingehouden bedrijfsvoorheffing;
- het bedrag van de systeemvaartpremie die voor de geleverde prestaties van die maand werd betaald of toegekend.
V/3. De in artikel 952, § 1, derde lid, 5°, e), bedoelde schuldenaars:
Deze schuldenaars moeten een nominatieve lijst ter beschikking van de administratie houden met daarin per maand, voor elke werknemer die in ploegverband werken in onroerende staat op locatie heeft verricht:
- de volledige identiteit;
- het aantal effectief gepresteerde arbeidsuren waarin in ploegverband werken in onroerende staat op locatie werden verricht;
- in voorkomend geval, het aantal uur waarvoor de uitvoering van de arbeidsovereenkomst werd geschorst, indien kan worden aangetoond dat de betrokken werknemer, overeenkomstig zijn arbeidsregeling, werken in onroerende staat op locatie zou hebben verricht, en waarvoor het loon door de werkgever werd doorbetaald;
```

### itc-royal-decree-annex-iiiter-income-2026 p-b1b11550d7a851c63c68f4d2 (cited by lk-251e81ce-8b55-458e-bb92-00471f68b53e)

```text
- het totaal aantal effectief gepresteerde arbeidsuren;
- in voorkomend geval het totale aantal uren waarvoor de uitvoering van de arbeidsovereenkomst werd geschorst maar waarvoor het loon wordt doorbetaald;
- de identificatie van de locatie of locaties waar de werknemer in ploegverband de werken in onroerende staat op locatie heeft verricht;
- de overeenkomstig artikel 31, tweede lid, 1° en 2°, van het Wetboek van de inkomstenbelastingen 1992, vastgestelde belastbare bezoldigingen die aan de werknemer wordt betaald of toegekend, met uitsluiting van het dubbel vakantiegeld, de eindejaarspremie en de achterstallige bezoldigingen;
- het bedrag van de op die bezoldigingen ingehouden bedrijfsvoorheffing;
- het bedrag van het betaalde of toegekende bruto-uurloon, voor inhouding van de persoonlijke sociale zekerheidsbijdrage.
Deze schuldenaars houden voor elke locatie waar in ploegverband de werken in onroerende staat worden verricht, het bewijs ter beschikking van de administratie dat:
- ofwel de aanmelding bij de Rijksdienst van Sociale Zekerheid werd gedaan overeenkomstig artikel 30bis van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders;
- ofwel artikel 30bis van de voormelde wet van 27 juni 1969 geen aanmelding vereist.
VI. De in artikel 952, § 1, derde lid, 6°, bedoelde schuldenaars:
Deze schuldenaars moeten ter beschikking houden van de administratie:
1° wat de sportbeoefenaars betreft die op 1 januari van het jaar dat volgt op dat waarin de vrijstelling wordt gevraagd, niet de leeftijd van 26 jaar hebben bereikt:
- de volledige identiteit;
- in voorkomend geval, het nationaal nummer;
- het bedrag van de betaalde bruto belastbare bezoldigingen;
- het bedrag van de op die bezoldigingen ingehouden bedrijfsvoorheffing en een gedetailleerde berekening van die bedrijfsvoorheffing;
- het bewijs dat gedurende de periode waarop de vrijstelling betrekking heeft, de sportbeoefenaars aan wie die bezoldigingen werden betaald of toegekend, sportprestaties hebben geleverd voor de schuldenaar van de bedrijfsvoorheffing.
- in voorkomend geval, het bedrag van de bedrijfsvoorheffing dat aanvullend wordt ingehouden bovenop de bedrijfsvoorheffing die reglementair minimaal op deze bezoldigingen verschuldigd is;
2° wat de niet in 1° bedoelde sportbeoefenaars betreft:
- de volledige identiteit;
```

### itc-royal-decree-annex-iiiter-income-2026 p-c758c1a81aa0c8237f5b51fd (context by lk-251e81ce-8b55-458e-bb92-00471f68b53e)

```text
- in voorkomend geval, het nationaal nummer;
- het bedrag van de betaalde bruto belastbare bezoldigingen;
- het bedrag van de op die bezoldigingen ingehouden bedrijfsvoorheffing en een gedetailleerde berekening van die bedrijfsvoorheffing;
- het bewijs dat gedurende de periode waarop de vrijstelling betrekking heeft, de sportbeoefenaars aan wie die bezoldigingen werden betaald of toegekend, sportprestaties hebben geleverd voor de schuldenaar van de bedrijfsvoorheffing;
- het bewijs dat 55 % van de vrijstelling van doorstorting van bedrijfsvoorheffing werd besteed aan de opleiding van jonge sportbeoefenaars zoals omschreven in artikel 2756, tweede en derde lid, van het Wetboek van de inkomstenbelastingen 1992.
- in voorkomend geval, het bedrag van de bedrijfsvoorheffing dat aanvullend wordt ingehouden bovenop de bedrijfsvoorheffing die reglementair minimaal op deze bezoldigingen verschuldigd is.
VII. Deze schuldenaars moeten een nominatieve lijst ter beschikking van de administratie houden met daarin voor elke werknemer:
- de volledige identiteit;
- het nationaal nummer;
- het totaal bedrag van de bruto bezoldigingen vóór inhouding van de persoonlijke bijdragen voor de sociale zekerheid wanneer die bezoldigingen of een deel ervan aan de sociale zekerheid zijn onderworpen;
- het totaal bedrag van de bruto belastbare bezoldigingen zoals die in aanmerking worden genomen voor de berekening van de bedrijfsvoorheffing wanneer die bezoldigingen niet aan de sociale zekerheid zijn onderworpen;
In voorkomend geval moeten deze schuldenaars de nominatieve lijst opsplitsen in een lijst met de werknemers beoogd in artikel 952, § 1, tweede lid, en een lijst met de andere werknemers.
VIII. De in artikel 952, § 1, derde lid, 8° en 9°, bedoelde werkgevers, hiermee gelijkgestelde vennootschappen en ondernemingen die erkend zijn voor uitzendarbeid:
De werkgevers, de hiermee gelijkgestelde vennootschappen, evenals de ondernemingen die erkend zijn voor uitzendarbeid die in de plaats van de werkgever de tijdelijke vrijstelling van doorstorting van de bedrijfsvoorheffing verkrijgen, houden voor elke investering waarvoor een formulier als bedoeld in artikel 2758, § 5, van het Wetboek van de inkomstenbelastingen 1992 is overgelegd de volgende gegevens en documenten ter beschikking van de administratie:
a) de volledige identiteit van de werkgever of in voorkomend geval de hiermee gelijkgestelde vennootschap met vermelding van het nationaal nummer of het refertenummer als schuldenaar inzake bedrijfsvoorheffing;
b) een kopie van het geldig overgelegde formulier, bedoeld in artikel 2758, § 5, van het hetzelfde Wetboek;
c) een overzicht van het gemiddelde aantal werknemers, uitgedrukt in voltijds equivalenten, die zijn tewerkgesteld in de inrichting waar de investering is verricht, met inbegrip van de uitzendkrachten die door een onderneming die erkend is voor uitzendarbeid in deze inrichting worden tewerkgesteld, voor elk belastbaar tijdperk dat werd afgesloten vanaf de 12de maand voorafgaand aan de overlegging van het in artikel 2758, § 5, van hetzelfde Wetboek, bedoelde formulier.
De werkgevers, de hiermee gelijkgestelde vennootschappen en de ondernemingen die erkend zijn voor uitzendarbeid houden een nominatieve lijst ter beschikking van de administratie met daarin voor elke werknemer die een door hen betaalde of toegekende in artikel 952, § 1, derde lid, 8° en 9°, bedoelde bezoldiging ontvangt:
a) de volledige identiteit alsmede, in voorkomend geval, het nationaal nummer;
b) de datum van indiensttreding en in voorkomend geval de datum van uitdiensttreding zoals die in de onmiddellijke aangifte van tewerkstelling (DIMONA) zijn vermeld;
```

### kb-wib-92-amendment-royal-decree-2022-05-19-art-95-2 p-b9ddc3f78ce1c643153cad80 (context by lk-251e81ce-8b55-458e-bb92-00471f68b53e)

```text
e) het bedrag van de op die bezoldigingen ingehouden bedrijfsvoorheffing;
f) in voorkomend geval, het bedrag van de bedrijfsvoorheffing dat aanvullend wordt ingehouden bovenop de bedrijfsvoorheffing die reglementair minimaal op deze bezoldigingen verschuldigd is.";
k) in het punt VIII, derde lid, wordt de bepaling onder a) opgeheven;
l) het punt IX, eerste lid, wordt aangevuld met een streepje, luidende:
"- in voorkomend geval, het bedrag van de bedrijfsvoorheffing dat aanvullend wordt ingehouden bovenop de bedrijfsvoorheffing die reglementair minimaal op deze bezoldigingen verschuldigd is.".
```

### kb-wib-92-amendment-royal-decree-2022-05-19-art-95-2 p-55f322ab5f93bc0494595b75 (cited by lk-251e81ce-8b55-458e-bb92-00471f68b53e)

```text
Art. 4. De artikelen 1, 2, b) tot d) en f) tot g) en 3, b) tot l) van dit koninklijk besluit zijn van toepassing op de vanaf 1 april 2022 betaalde of toegekende bezoldigingen.
```

### kb-wib-92-amendment-royal-decree-2022-05-19-art-95-2 p-1e5ecad694676ac0b849ae3d (context by lk-251e81ce-8b55-458e-bb92-00471f68b53e)

```text
Artikel 2, a) en e) van dit koninklijk besluit zijn van toepassing op de vanaf 1 juli 2022 betaalde of toegekende bezoldigingen.
```

### income-tax-code-art-275-5-income-2026 p-4500cac5b5f4a47e21e163d6 (context by lk-251e81ce-8b55-458e-bb92-00471f68b53e)

```text
§ 4. In afwijking van de paragrafen worden 1 tot 3 voor de toepassing van dit artikel eveneens verstaan onder ondernemingen waar ploegenarbeid wordt verricht:
- de ondernemingen die onder het paritair comité voor de binnenscheepvaart ressorteren, met uitzondering van hun sleepdienstactiviteit;
- en in zover het gaat om werken onder het regime van systeemvaart, waar werknemers, die evenveel rustdagen als arbeidsdagen hebben, worden tewerkgesteld overeenkomstig de collectieve arbeidsovereenkomst van 3 oktober 2012 met betrekking tot het invoeren van een regime van systeemvaart en waarbij de periode aan boord niet meer bedraagt dan 30 opeenvolgende dagen.
De in paragraaf 1 bedoelde vrijstelling wordt aan ondernemingen bedoeld in het eerste lid enkel toegekend voor de werknemers aan wie een premie van 18,5 % van het basisloon wordt toegekend, zoals bepaald door de in het eerste lid vermelde collectieve arbeidsovereenkomst, en die overeenkomstig voormelde collectieve arbeidsovereenkomst over de betrokken maand waarvoor het voordeel wordt gevraagd, minstens een derde van hun werktijd in het regime van de systeemvaart tewerkgesteld zijn.
Voor de in het eerste lid bedoelde ondernemingen wordt de in paragraaf 1 bedoelde vrijstelling berekend op het totaal van de belastbare bezoldigingen van al de betrokken werknemers samen, met uitzondering van de belastbare bezoldigingen van de werknemers die niet voldoen aan de in het eerste en tweede lid bedoelde voorwaarden.
De in deze paragraaf bedoelde vrijstelling kan niet worden toegekend aan een in het eerste lid bedoelde onderneming, indien het totaal van de krachtens deze paragraaf toegekende vrijstelling en andere door de federale overheid of door een gewest toegekende steun die onder het toepassingsgebied valt van Verordening (EU) nr. 1407/2013 van de Commissie van 18 december 2013 betreffende de toepassing van de artikelen 107 en 108 van het Verdrag betreffende de werking van de Europese Unie op de-minimissteun, en die in de loop van het huidige en de laatste twee afgesloten belastbare tijdperken werd toegekend aan deze onderneming of aan een vennootschap die deel uitmaakt van dezelfde groep van vennootschappen als deze onderneming, meer bedraagt dan 200.000 euro.
De in het derde lid bedoelde belastbare bezoldigingen, premie inbegrepen, zijn de overeenkomstig artikel 31, tweede lid, 1° en 2°, vastgestelde belastbare bezoldigingen van de werknemers met uitsluiting van het vakantiegeld, de eindejaarspremie en de achterstallige bezoldigingen.
De ondernemingen die erkend zijn voor uitzendarbeid die uitzendkrachten ter beschikking stellen van ondernemingen die voldoen aan de in het eerste lid bedoelde voorwaarden, worden voor wat betreft de vrijstelling van doorstorting van bedrijfsvoorheffing op de in het derde lid bedoelde belastbare bezoldigingen van deze uitzendkrachten gelijkgesteld met de in het eerste lid bedoelde ondernemingen waarvoor zij uitzendkrachten ter beschikking stellen op voorwaarde dat zij het bewijs kunnen leveren dat zij aan al de toepassingsvoorwaarden van dit artikel voldoen. De in dit lid bedoelde gelijkstelling van de ondernemingen die erkend zijn voor uitzendarbeid wordt voor de belastbare bezoldigingen van uitzendkrachten die vanaf 1 oktober 2022 worden betaald of toegekend bovendien enkel toegestaan op voorwaarde dat zij op de door de Koning bepaalde wijze het akkoord hebben gekregen van de onderneming waarin de uitzendkrachten zijn tewerkgesteld om de in deze paragraaf bedoelde vrijstelling toe te passen.
De in deze paragraaf bedoelde vrijstelling kan slechts worden toegekend indien samen met de aangifte een verklaring wordt overgemaakt, waarvan het model door de Koning wordt vastgelegd, en waarin het geheel is opgenomen van de krachtens deze paragraaf toegekende vrijstelling en andere door de federale overheid of door een gewest toegekende steun die onder het toepassingsgebied valt van de in het vierde lid bedoelde Verordening, en die in de loop van het huidige en de laatste twee afgesloten belastbare tijdperken werd toegekend aan deze onderneming of aan een vennootschap die deel uitmaakt van dezelfde groep van vennootschappen als deze onderneming.
De in deze paragraaf bedoelde vrijstelling van doorstorting kan niet worden verleend indien een andere in dit artikel bedoelde vrijstelling op dezelfde bezoldiging wordt toegepast.
```

### income-tax-code-art-275-5-income-2026 p-8e67ee0e9ea68f8ac2f18d59 (cited by lk-251e81ce-8b55-458e-bb92-00471f68b53e; excerpt; retrieve the complete passage with source.passages)

```text
[... 2676 characters before]
indejaarspremie en de achterstallige bezoldigingen.
De in deze paragraaf bedoelde vrijstelling van doorstorting van bedrijfsvoorheffing wordt enkel toegekend voor zover het bezoldigingen betreft voor werknemers die, overeenkomstig de arbeidsregeling waarin zij tewerkgesteld zijn, over de betrokken maand waarvoor het voordeel wordt gevraagd, tenminste een derde van hun arbeidstijd in ploegverband werken in onroerende staat verrichten op locatie. Perioden van schorsing van de uitvoering van de arbeidsovereenkomst zonder loon, worden niet in aanmerking genomen. Voor de toepassing van deze norm omvat:
- de teller: het aantal effectief in ploegverband gepresteerde arbeidsuren evenals de uren waarvoor de uitvoering van de arbeidsovereenkomst werd geschorst en waarvoor het loon door de werkgever werd doorbetaald, indien kan worden aangetoond dat de betrokken werknemer, overeenkomstig zijn arbeidsregeling, in ploegverband werken in onroerende staat op locatie zou verrichten;
- de noemer: het totaal aantal effectief gepresteerde arbeidsuren evenals het totale aantal uren waarvoor de uitvoering van de arbeidsovereenkomst werd geschorst maar waarvoor het loon wordt doorbetaald.
De ondernemingen die erkend zijn voor uitzendarbeid die uitzendkrachten ter beschikking stellen van ondernemingen bedoeld in het eerste lid, zijn voor wat betreft de vrijstelling van doorstorting van bedrijfsvoorheffing op de belastbare bezoldigingen van deze uitzendkrachten, gelijkgesteld met die ondernemingen, op voorwaarde dat zij het bewijs kunnen leveren dat zij aan al de toepassingsvoorwaarden van dit artikel voldoen. De in dit lid bedoelde gelijkstelling van de ondernemingen die erkend zijn voor uitzendarbeid wordt voor de belastbare bezoldigingen van uitzendkrachten die vanaf 1 oktober 2022 worden betaald of toegekend bovendien enkel toegestaan op voorwaarde dat zij op de door de Koning bepaalde wijze het akkoord hebben gekregen van de onderneming waarin de uitzendkrachten zijn tewerkgesteld om de in deze paragraaf bedoelde vrijstelling toe te passen.
Het in het eerste lid, derde streepje, en tweede lid vermelde bedrag is gekoppeld aan de afgevlakte gezondheidsindex als bedoeld in artikel 2, § 2, van het koninklijk besluit van 24 december 1993 ter uitvoering van de wet van 6 januari 1989 tot vrijwaring van `s lands concurrentievermogen, bekrachtigd bij de wet van 30 maart 1994 houdende sociale bepalingen voor de maand september 2017 (103,42). Op 1 januari van elk jaar wordt dat bedrag, desgevallend verhoogd bij toepassing van het achtste lid, aangepast door het te vermenigvuldigen met het cijfer van de afgevlakte gezondheidsindex voor de maand september van het jaar voorafgaand aan het jaar waarin het nieuwe bedrag van toepassing zal zijn en gedeeld door het cijfer van de afgevlakte gezondheidsindex voor de maand september 2017. Het aldus bekomen bedrag wordt afgerond tot de hogere of lagere eurocent naargelang het cijfer van de duizendsten al dan niet 5 bereikt.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, het in het eerste lid, derde streepje, en tweede lid vermelde bedrag, verhogen. Die verhoging mag telkens niet meer bedragen dan 10 % van het in het eerste lid, derde streepje en tweede lid vermelde bedrag, desgevallend na toepassing van reeds in uitvoering van dit lid toegepaste verhogingen die overeenkomstig het volgende lid zijn bekrachtigd.
De Koning zal bij de Kamer van volksvertegenwoordigers, onmiddellijk indien ze in zitti
[... 527 characters after]
```

### income-tax-code-art-275-5-income-2026 p-5df3128b5bbbadbb8420ed5f (cited by lk-251e81ce-8b55-458e-bb92-00471f68b53e)

```text
§ 6. De Koning bepaalt de formaliteiten die moeten worden vervuld voor de toepassing van dit artikel. Hij bepaalt inzonderheid de nadere regels en modaliteiten voor het indienen van de in paragraaf 4, zevende lid, bedoelde verklaring.
```

### various-fiscal-provisions-act-2022-12-21 p-2a5a30e9cecc3477a0f0e8d4 (context by lk-251e81ce-8b55-458e-bb92-00471f68b53e)

```text
Art. 29. In artikel 246, tweede lid, tweede streepje, van hetzelfde Wetboek, vervangen bij de wet van 3 augustus 2016, worden de woorden "door de Autoriteit voor financiële Diensten en Markten erkende" ingevoegd tussen de woorden "in een" en het woord "beleggingsvennootschap" en worden de woorden "of in een gereglementeerde vastgoedvennootschap" vervangen door de woorden ", gereglementeerde vastgoedvennootschap, Europese langetermijnbeleggingsinstelling of in een bij de FOD Financiën op de lijst van de gespecialiseerde vastgoedbeleggingsfondsen ingeschreven vennootschap".
```

### various-fiscal-provisions-act-2022-12-21 p-ccf12a835df92647c7290ca6 (cited by lk-251e81ce-8b55-458e-bb92-00471f68b53e)

```text
Art. 30. In artikel 2755 van hetzelfde Wetboek, laatstelijk gewijzigd bij de wet van 28 maart 2022, worden de volgende wijzigingen aangebracht:
1° in paragraaf 1, achtste lid, worden de woorden "op voorwaarde dat zij het akkoord hebben gekregen" vervangen door de woorden "op voorwaarde dat zij op de door de Koning bepaalde wijze het akkoord hebben gekregen";
2° in paragraaf 2, zevende lid, worden de woorden "op voorwaarde dat zij het akkoord hebben gekregen" vervangen door de woorden "op voorwaarde dat zij op de door de Koning bepaalde wijze het akkoord hebben gekregen";
3° in paragraaf 4, zesde lid, worden de woorden "op voorwaarde dat zij het akkoord hebben gekregen" vervangen door de woorden "op voorwaarde dat zij op de door de Koning bepaalde wijze het akkoord hebben gekregen";
4° in paragraaf 5, zesde lid, worden de woorden "op voorwaarde dat zij het akkoord hebben gekregen" vervangen door de woorden "op voorwaarde dat zij op de door de Koning bepaalde wijze het akkoord hebben gekregen".
```

### various-fiscal-provisions-act-2022-12-21 p-a42c9244ff3dead8efe5a3c6 (context by lk-251e81ce-8b55-458e-bb92-00471f68b53e)

```text
Art. 31. In artikel 289ter/1, derde lid, van hetzelfde Wetboek, ingevoegd bij de wet van 29 juni 2011 en laatstelijk gewijzigd bij de wet van 5 juli 2022, worden de woorden "530 euro" vervangen door de woorden "540 euro".
```

### various-fiscal-provisions-act-2022-12-21 p-ba4816977349efc010a2c153 (context by lk-251e81ce-8b55-458e-bb92-00471f68b53e)

```text
Artikel 11 heeft uitwerking met ingang van 1 oktober 2022.
De artikelen 12, 13, 28 en 31 zijn van toepassing vanaf aanslagjaar 2023.
```

### various-fiscal-provisions-act-2022-12-21 p-8a973d72eaf3434e15de1e4b (cited by lk-251e81ce-8b55-458e-bb92-00471f68b53e)

```text
Artikel 30 is van toepassing op de bezoldigingen die worden betaald of toegekend vanaf de eerste dag van de maand die volgt op de maand waarin deze wet in het Belgisch Staatsblad wordt bekendgemaakt.
De artikelen 42 tot 45 hebben uitwerking met ingang van 1 juli 2022.
TITEL 3. - WIJZIGINGEN BETREFFENDE ACCIJNZEN
HOOFDSTUK 1. - Algemene bepalingen
```

### various-fiscal-provisions-act-2022-12-21 p-6b1bbb5e4f86596d5f98baaa (context by lk-251e81ce-8b55-458e-bb92-00471f68b53e)

```text
Art. 47. Hoofdstuk 5 van deze titel voorziet in een gedeeltelijke omzetting van Richtlijn 92/83/EEG van de Raad van 19 oktober 1992 betreffende de harmonisatie van de structuur van de accijns op alcohol en alcoholhoudende dranken en van Richtlijn (EU) 2020/1151 van de Raad van 29 juli 2020 betreffende de harmonisatie van de structuur van de accijns op alcohol en alcoholhoudende dranken.
```

### various-fiscal-provisions-act-2022-12-21 p-479d72bc07c2501585e9d58e (context by lk-251e81ce-8b55-458e-bb92-00471f68b53e)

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
Dossiernummer : 2022122111
Naar boven
Naar boven
```

### various-fiscal-provisions-act-2022-12-21 p-d2b08c8dcff17159cff4cab5 (cited by lk-251e81ce-8b55-458e-bb92-00471f68b53e)

```text
Titel
2022043130
21 DECEMBER 2022. - Wet houdende diverse fiscale bepalingen
Bron: Financiën
Publicatie: 29 december 2022
Nummer: 2022043130
bladzijde: 102555
Dossiernummer: 2022-12-21/11
Inwerkingtreding : 8 januari 2023
Deze tekst heeft de volgende teksten gewijzigd:
1999012205 2001003254 2020015194 2022033385 2022042479 2021021157 2021021520 2020044510 1998003047 2021033910 1970072012 2021043625 1969070305 2004021170 2009003493
1 uitvoeringbesluit
```

### various-fiscal-provisions-act-2022-12-21 p-c52de86e4e48fa72e60af32b (context by lk-251e81ce-8b55-458e-bb92-00471f68b53e)

```text
Inhoudstafel
TITEL 1. - ALGEMENE BEPALING
```

### agency-agreement-team-work-royal-decree-2024-09-16 p-572a05b3e164d7fb6793e897 (context by lk-251e81ce-8b55-458e-bb92-00471f68b53e)

```text
Art. 3. In bijlage IIIter, van hetzelfde besluit, ingevoegd bij het koninklijk besluit van 22 augustus 2006 en laatstelijk gewijzigd bij het koninklijk besluit van 9 april 2024, worden de volgende wijzigingen aangebracht:
a) het punt V wordt aangevuld met een lid, luidende:
"Indien de schuldenaar een onderneming is die erkend is voor uitzendarbeid, houdt deze de in artikel 954/2, tweede lid, bedoelde overeenkomst evenals de in artikel 954/2, tweede lid, eerste streepje, bedoelde verklaringen ter beschikking van de administratie.";
b) het punt V/1 wordt aangevuld met een lid, luidende:
"Indien de schuldenaar een onderneming is die erkend is voor uitzendarbeid, houdt deze de in artikel 954/2, tweede lid, bedoelde overeenkomst evenals de in artikel 954/2, tweede lid, eerste streepje bedoelde verklaringen ter beschikking van de administratie.";
c) het punt V/2 wordt aangevuld met een lid, luidende:
"Indien de schuldenaar een onderneming is die erkend is voor uitzendarbeid, houdt deze de in artikel 954/2, tweede lid, bedoelde overeenkomst evenals de in artikel 954/2, tweede lid, eerste streepje bedoelde verklaringen ter beschikking van de administratie.";
d) het punt V/3 wordt aangevuld met een lid, luidende:
"Indien de schuldenaar een onderneming is die erkend is voor uitzendarbeid, houdt deze de in artikel 954/2, tweede lid, bedoelde overeenkomst evenals de in artikel 954/2, tweede lid, eerste streepje bedoelde verklaringen ter beschikking van de administratie.".
```

### agency-agreement-team-work-royal-decree-2024-09-16 p-3058c4c742a1c9db7fdc8eda (cited by lk-251e81ce-8b55-458e-bb92-00471f68b53e)

```text
Art. 4. Artikel 1 is van toepassing op de vanaf 1 april 2022 betaalde of toegekende bezoldigingen.
De overige artikelen van dit koninklijk besluit zijn van toepassing op de vanaf 1 januari 2025 betaalde of toegekende bezoldigingen.
```

### agency-agreement-team-work-royal-decree-2024-09-16 p-5d888860d67a6632312d46d2 (context by lk-251e81ce-8b55-458e-bb92-00471f68b53e)

```text
Art. 5. De minister die bevoegd is voor Financiën is belast met de uitvoering van dit besluit.
```

### pc124-agency-work-binding-2015-10-26 p-eddb7dfe007bab49258fe4d4 (cited by lk-4833cb9e-c86b-4e86-b635-ad0bf33e50f5, lk-9d60611f-e0dc-492d-9e4f-2109e5797208)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing op de werkgevers van de ondernemingen die ressorteren onder de bevoegdheid van het Paritair Comité voor het bouwbedrijf en op de arbeiders die zij tewerkstellen.
In deze collectieve arbeidsovereenkomst verstaat men onder :
- "arbeiders" : de arbeiders en arbeidsters;
- "fbz-fse Constructiv" : het "Fonds voor bestaanszekerheid van de werklieden uit het bouwbedrijf - fbz-fse Constructiv";
- "navb-cnac Constructiv" : het Nationaal Actiecomité voor Veiligheid en Hygiëne in het Bouwbedrijf - navb-cnac Constructiv.
Voor de toepassing van deze collectieve arbeidsovereenkomst worden met werknemers gelijkgesteld de personen die, anders dan krachtens een arbeidsovereenkomst, arbeid verrichten onder het gezag van een ander persoon. Worden met werkgevers gelijkgesteld, de personen die de hierboven genoemde met werknemers gelijkgestelde personen tewerkstellen.
HOOFDSTUK II. - Gevallen waarin uitzendarbeid toegelaten is in het bouwbedrijf
```

### pc124-agency-work-binding-2015-10-26 p-b8253394cb8ee94ef9ec5fbd (cited by lk-4833cb9e-c86b-4e86-b635-ad0bf33e50f5, lk-9d60611f-e0dc-492d-9e4f-2109e5797208)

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

### pc124-agency-work-binding-2015-10-26 p-df21f1cf70ab7f9226add393 (context by lk-4833cb9e-c86b-4e86-b635-ad0bf33e50f5, lk-9d60611f-e0dc-492d-9e4f-2109e5797208)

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

### pc124-agency-work-binding-2015-10-26 p-05327ad65df6b7beca0dec82 (cited by lk-4833cb9e-c86b-4e86-b635-ad0bf33e50f5)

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

### pc124-agency-work-binding-2015-10-26 p-885245650cdeb31b65484f99 (cited by lk-4833cb9e-c86b-4e86-b635-ad0bf33e50f5)

```text
Art. 9. Uitzendarbeid is slechts mogelijk in de normale functies van de normale activiteit van de bouwonderneming en volgens de bepalingen van het arbeidsreglement met inbegrip van de daarin vermelde uurregelingen, eventueel impliciet gewijzigd door een overeenkomst inzake de arbeidstijdorganisatie, gesloten overeenkomstig de bepalingen van de collectieve arbeidsovereenkomst nr. 42 van de Nationale Arbeidsraad of via de toetreding tot het sectoraal stelsel van de flexibele arbeidsweek.
De normale activiteit van de onderneming wordt onder andere bepaald door statuten van de onderneming, de inschrijving in de Kruispuntbank van Ondernemingen (KBO).
In ieder geval, een functie die kadert in de gereglementeerde beroepen kan enkel ter beschikking gesteld worden van een gebruiker die de voorwaarden van toegang tot het beroep bezit vastgesteld door de raad van bestuur van fbz-fse Constructiv.
```

### pc124-agency-work-binding-2015-10-26 p-df0003c42b20e391a06576f5 (cited by lk-4833cb9e-c86b-4e86-b635-ad0bf33e50f5)

```text
Art. 6. Bij uitzendarbeid met het oog op het invullen van een vacante betrekking met de bedoeling om na afloop van de periode van terbeschikkingstelling de uitzendkracht vast in dienst te laten nemen door de ondernemingen bedoeld in artikel 1, kan de werkgever een beroep doen op uitzendarbeid indien hij de vakbondsafvaardiging heeft geïnformeerd en geraadpleegd vooraleer een beroep wordt gedaan op het motief instroom.
Die informatieverstrekking en raadpleging hebben betrekking op de motivering om een beroep te doen op dat motief, op de betrokken werkpost(en) en op de betrokken functie(s) die duidelijk moeten worden beschreven.
Onverminderd is de werkgever ertoe gehouden om aan de syndicale afvaardiging de informatie te bezorgen vermeld in artikelen 22 en 26 van collectieve arbeidsovereenkomst nr. 108 van de Nationale Arbeidsraad van 16 juli 2013 betreffende de tijdelijke arbeid en de uitzendarbeid die voorziet in bijzondere voorwaarden en modaliteiten die in acht moeten genomen worden wat de duur en de procedure van uitzendarbeid in het kader van tijdelijke vermeerdering van het werkvolume betreft.
HOOFDSTUK III. - Voorwaarden waaraan de onderneming moet voldoen
```

### pc124-agency-work-binding-2015-10-26 p-258fb3e61696574336d6bee5 (cited by lk-4833cb9e-c86b-4e86-b635-ad0bf33e50f5)

```text
Art. 7. Opdat een werkgever van een onderneming een beroep kan doen op uitzendkrachten, ter beschikking gesteld door een uitzendkantoor bouw, dient hij te ressorteren onder het Paritair Comité voor het bouwbedrijf.
Bovendien dient deze onderneming aan te tonen dat de voorwaarden betreffende de toegang tot het beroep in voorkomend geval vervuld zijn volgens de bepalingen van het koninklijk besluit van 29 januari 2007.
Deze onderneming mag ook niet het voorwerp uitmaken van een inhoudingsplicht zoals bepaald door het artikel 30bis, § 4, 1ste lid van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en het artikel 403, § 1 van het Wetboek van inkomstenbelasting 1992.
De bouwondernemingen kunnen enkel een beroep doen op een bouwuitzendkantoor dat op het ogenblik van het afsluiten van de overeenkomst in het bezit is van de vereiste gewestelijke erkenning als uitzendkantoor, zo deze erkenning voorgeschreven is. De overeenkomst tussen het bouwuitzendkantoor en de bouwonderneming vermeldt het erkenningsnummer van het uitzendkantoor.
Voor de toepassing van artikel 30bis van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en artikel 400 en volgende van het Wetboek van inkomstenbelasting 1992 heeft het bouwuitzendkantoor dat uitzendkrachten ter beschikking stelt van een bouwonderneming voor het uitvoeren van werken in onroerende staat, de hoedanigheid van onderaannemer van die bouwonderneming.
```

### pc124-agency-work-binding-2015-10-26 p-9f893a01906e298c9311c594 (cited by lk-4833cb9e-c86b-4e86-b635-ad0bf33e50f5)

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

### pc124-agency-work-binding-2015-10-26 p-31d75e5b863cdd6875d7c201 (cited by lk-4833cb9e-c86b-4e86-b635-ad0bf33e50f5, lk-9d60611f-e0dc-492d-9e4f-2109e5797208)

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

### pc124-agency-work-binding-2015-10-26 p-2eddfc6f108e84c0434cd3f5 (cited by lk-4833cb9e-c86b-4e86-b635-ad0bf33e50f5, lk-9d60611f-e0dc-492d-9e4f-2109e5797208)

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

### pc124-agency-work-binding-2015-10-26 p-678d0f38b769f0c626480bac (context by lk-4833cb9e-c86b-4e86-b635-ad0bf33e50f5, lk-9d60611f-e0dc-492d-9e4f-2109e5797208)

```text
Art. 16. Het Paritair Comité voor het bouwbedrijf dient jaarlijks het activiteitenverslag, opgesteld door de uitzendkantoren, te ontvangen. Deze verslagen dienen als basis voor de evaluatie van de uitzendarbeid bouw.
Het Paritair Comité voor het bouwbedrijf zal de uitzendarbeid in de bouwsector evalueren.
HOOFDSTUK VI. - Geldigheidsduur
```

### pc124-agency-work-binding-2015-10-26 p-f5954f81477001ba9dd045d4 (cited by lk-4833cb9e-c86b-4e86-b635-ad0bf33e50f5, lk-9d60611f-e0dc-492d-9e4f-2109e5797208)

```text
Art. 17. Deze collectieve arbeidsovereenkomst vervangt deze van 24 juni 2005, gesloten in het Paritair Comité voor het bouwbedrijf, houdende vaststelling van de voorwaarden en modaliteiten van de uitzendarbeid in het bouwbedrijf (registratienummer : 76243/CO/124) en deze van 13 juni 2013, gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van de collectieve arbeidsovereenkomst van 24 juni 2005 houdende vaststelling van de voorwaarden en modaliteiten van de uitzendarbeid in het bouwbedrijf (registratienummer : 116030/CO/124).
Deze collectieve arbeidsovereenkomst wordt van kracht op 1 oktober 2014 en wordt gesloten voor een onbepaalde duur.
Zij kan door elk van de ondertekenende partijen worden opgezegd mits inachtneming van een opzeggingstermijn van 12 maanden bij een ter post aangetekende brief gericht aan de voorzitter van het Paritair Comité voor het bouwbedrijf.
Gezien om te worden gevoegd bij het koninklijk besluit van 26 oktober 2015.
De Minister van Werk,
K. PEETERS
```

### pc124-agency-work-binding-2015-10-26 p-ef84c562e88cba7c27aa44d6 (context by lk-4833cb9e-c86b-4e86-b635-ad0bf33e50f5, lk-9d60611f-e0dc-492d-9e4f-2109e5797208)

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

### pc124-agency-work-binding-2015-10-26 p-3dc95ee99b1598d91ac941d2 (cited by lk-4833cb9e-c86b-4e86-b635-ad0bf33e50f5, lk-9d60611f-e0dc-492d-9e4f-2109e5797208)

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

### pc124-agency-work-binding-2015-10-26 p-63336353d48f250131c92cca (context by lk-4833cb9e-c86b-4e86-b635-ad0bf33e50f5, lk-9d60611f-e0dc-492d-9e4f-2109e5797208)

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

### collective-agreements-act-1968 p-577d811dd337a771f8867700 (context by lk-4833cb9e-c86b-4e86-b635-ad0bf33e50f5, lk-9d60611f-e0dc-492d-9e4f-2109e5797208)

```text
Art. 31. De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald.
```

### collective-agreements-act-1968 p-0bdd4ed71d11f396d4bbc92d (cited by lk-4833cb9e-c86b-4e86-b635-ad0bf33e50f5, lk-9d60611f-e0dc-492d-9e4f-2109e5797208)

```text
Art. 32. Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken.
```

### collective-agreements-act-1968 p-6f9801d9ef90a1d85a94b6e4 (context by lk-4833cb9e-c86b-4e86-b635-ad0bf33e50f5, lk-9d60611f-e0dc-492d-9e4f-2109e5797208)

```text
Art. 33. Het koninklijk besluit tot algemeen verbindend verklaring van een overeenkomst voor bepaalde tijd houdt op uitwerking te hebben bij het verstrijken van die tijd.
Wanneer een overeenkomst voor onbepaalde tijd of voor bepaalde tijd met verlengingsbeding regelmatig wordt opgezegd, heft de Koning het besluit tot algemeen verbindend verklaring op met ingang van de datum waarop de overeenkomst een einde neemt.
```

### nar-cao-108-temporary-work-coordinated p-a8c3897d91738003654b3b5e (context by lk-4833cb9e-c86b-4e86-b635-ad0bf33e50f5)

```text
§ 2. De collectieve arbeidsovereenkomst nr. 58 van 7 juli 1994 tot vervanging van de collectieve arbeidsover-
eenkomst nr. 47 van 18 december 1990 betreffende de na te leven procedure en de duur van de tijdelijke
arbeid, gewijzigd door de collectieve arbeidsovereenkomsten nr. 58 bis van 25 juni 1997 en nr. 58 ter van
19 december 2001, wordt opgeheven en vervangen door deze overeenkomst.
6
Ingevoegd door de collectieve arbeidsovereenkomst nr. 108/2 van 24 juli 2018 (artikel 4).
cao 108/20. 24.07.2018
HOOFDSTUK IX - SLOTBEPALINGEN
```

### nar-cao-108-temporary-work-coordinated p-0a3fe81f43e9b68c13499ae7 (cited by lk-4833cb9e-c86b-4e86-b635-ad0bf33e50f5)

```text
Artikel 43
Deze collectieve arbeidsovereenkomst is gesloten voor onbepaalde tijd.
Ze treedt in werking op dezelfde datum als de bepalingen tot wijziging van de wet van 24 juli 1987 betreffende
de tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van gebruikers,
met uitzondering van § 2 van artikel 28, die in werking zal treden op hetzelfde ogenblik als de wetsbepalingen
die zijn aangenomen naar aanleiding van arrest nr. 125/2011 van 7 juli 2011 van het Grondwettelijk Hof.
Zij kan op verzoek van de meest gerede ondertekenende partij worden herzien of opgezegd, met inachtneming
van een opzeggingstermijn van zes maanden.
Gedaan te Brussel, op zestien juli tweeduizend dertien.
x x x
Gelet op artikel 28 van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de
paritaire comités vraagt de Nationale Arbeidsraad dat deze overeenkomst bij koninklijk besluit algemeen verbin-
dend wordt verklaard, met uitzondering van de artikelen 9 en 40.
------------------------
cao 108/21. 24.07.2018
BIJLAGE 1: OVEREENSTEMMINGSTABEL
Cao nr. 108 Cao nr. 36/cao nr. 58/nieuwe bepalingen
```

### nar-cao-108-temporary-work-coordinated p-9c46e56f355fb9393d9ec7d1 (context by lk-4833cb9e-c86b-4e86-b635-ad0bf33e50f5)

```text
Artikel 1, § 1 Artikel 2, § 5 I.A cao nr. 36 (opschrift) ; artikel 1
cao nr. 58 ; nieuwe bepaling
```

### temporary-work-act-1987-recopy-2026-12 p-b9d68836c526187c0ac97194 (cited by lk-4833cb9e-c86b-4e86-b635-ad0bf33e50f5, lk-9d60611f-e0dc-492d-9e4f-2109e5797208)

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

### temporary-work-act-1987-recopy-2026-12 p-724010f7078cfeb44b4529a0 (cited by lk-4833cb9e-c86b-4e86-b635-ad0bf33e50f5, lk-9d60611f-e0dc-492d-9e4f-2109e5797208)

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

### temporary-work-act-1987-recopy-2026-12 p-ca8de52067cd476553ffed1e (context by lk-4833cb9e-c86b-4e86-b635-ad0bf33e50f5)

```text
(§ 6. De artistieke prestaties die worden geleverd en/of de artistieke werken die worden geproduceerd tegen betaling van een loon, ten bate van een occasionele werkgever of een occasionele gebruiker, kunnen tijdelijke arbeid uitmaken.
Voor de toepassing van het voorgaande lid wordt onder " het leveren van artistieke prestaties en/of het produceren van artistieke werken " verstaan de creatie en/of uitvoering of interpretatie van artistieke oeuvres in de audiovisuele en de beeldende kunsten, in de muziek, de literatuur, het spektakel, het theater en de choreografie.
De prestaties uitgevoerd door podiumtechnici kunnen ook beschouwd worden als artistieke prestaties, die tijdelijke arbeid kunnen uitmaken.
De Koning bepaalt bij een besluit vastgesteld na overleg in de Ministerraad wat moet worden verstaan onder occasionele werkgever en occasionele gebruiker.) <W 2002-12-24/31, art. 182, 011; Inwerkingtreding : 01-07-2003>
(§ 7. [2 De tewerkstelling in het kader van een tewerkstellingstraject erkend door de [3 door de Regering bepaalde dienst]3 kan tijdelijke arbeid uitmaken voor zover zij met een arbeidsovereenkomst voor uitzendarbeid wordt uitgevoerd en op voorwaarde dat zij voorafgaandelijk ter kennis wordt gebracht volgens de door de Regering bepaalde procedure.]2
[2 De duur van de tijdelijke arbeid is beperkt tot een periode van zes maanden; verlenging met een totale duur van zes maanden is mogelijk volgens de door de Regering bepaalde procedure.]2
[2 De doelgroepen die in aanmerking komen voor de toepassing van een tewerkstellingstraject bepaald in het eerste lid, zijn de niet-werkende werkzoekenden en de leefloontrekkers. De Regering kan de doelgroepen wijzigen.]2) <W 2005-12-23/30, art. 56, 013 ; Inwerkingtreding : 01-08-2006>
----------
(1)<W 2013-06-26/04, art. 2, 018; Inwerkingtreding : 01-09-2013>
(2)<DDG 2016-04-25/10, art. 31, 022; Inwerkingtreding : 01-01-2016>
(3)<DDG 2023-11-13/19, art. 9, 034; Inwerkingtreding : 01-01-2024>
Afdeling 2. - De arbeidsovereenkomst voor uitvoering van tijdelijke arbeid.
```

### wellbeing-at-work-code-2017 p-f708e3f8567fb96ca0372518 (context by lk-4833cb9e-c86b-4e86-b635-ad0bf33e50f5)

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

### wellbeing-at-work-code-2017 p-bb19f0c489db9f3087b57d4d (cited by lk-4833cb9e-c86b-4e86-b635-ad0bf33e50f5)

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

### wellbeing-at-work-code-2017 p-27b0bec4def42d8a7cd9b9e0 (context by lk-4833cb9e-c86b-4e86-b635-ad0bf33e50f5)

```text
Inhoudstafel
BOEK I. - ALGEMENE BEGINSELEN
TITEL 1. - INLEIDENDE BEPALINGEN
HOOFDSTUK I. - Oorsprong van de bepalingen
```

### construction-works-act-1960 p-676237caa4f6d0aa10833fab (context by lk-640a0db1-87e2-4e0e-9acc-d52f1c5a9b73)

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
Dossiernummer : 1960040601
Naar boven
Naar boven
```

### construction-works-act-1960 p-65c89598b89d2464a4f3e90a (cited by lk-640a0db1-87e2-4e0e-9acc-d52f1c5a9b73)

```text
Titel
1960040602
6 APRIL 1960. - Wet betreffende de uitvoering van bouwwerken. (NOTA : Raadpleging van vroegere versies vanaf 30-12-1989 en tekstbijwerking tot 01-06-2026)
Publicatie: 7 mei 1960
Nummer: 1960040602
bladzijde: 3394
Dossiernummer: 1960-04-06/01
Inwerkingtreding : 17 mei 1960
Erratum :Publicatie van 25 mei 1960, nummer 1960040603, ERRATUM
4 gearchiveerde versies
3 uitvoeringbesluiten
```

### construction-works-act-1960 p-fee80bd5b667f5d08508ac73 (context by lk-640a0db1-87e2-4e0e-9acc-d52f1c5a9b73)

```text
Inhoudstafel
```

### construction-works-act-1960 p-1cf998ca07adf6d29e91b4d9 (context by lk-640a0db1-87e2-4e0e-9acc-d52f1c5a9b73)

```text
Tekst
```

### construction-works-act-1960 p-429078831b051d27fa3e9ae8 (cited by lk-640a0db1-87e2-4e0e-9acc-d52f1c5a9b73)

```text
Artikel 1. Deze wet is van toepassing op de hierna opgesomde werken :
1° De grondwerken, daaronder begrepen de werken voor het boren, diepboren, uitgraven van putten en draineren;
2° De funderingswerken, daaronder begrepen heipalen, paalplanken en werken tot versteviging van de grond door alle stelsels;
3° De werken aan wegen, fietspaden, voeging van bestrating en aanlegging van verkeerssignalen;
4° De metsel- en betonwerken, daaronder begrepen het metselen van ketels, nijverheidsovens en ander dergelijke werken, het aanleggen van riolen en bouwen van fabrieksschoorstenen en het plaatsen van geprefabriceerde elementen;
5° De slopings- en effeningswerken;
6° De werken voor het bestrijken met asfalt en aardpek;
7° De tegel- en mozaïekvloering en alle andere werken voor muur- en grondbedekking, hout uitgezonderd;
8° Het stukadoors- en pleisterwerk;
9° Het voegwerk;
10° Het stuc- en staffwerk;
11° De thermische en acoustische isoleringswerken;
12° De werken voor het bedekken van gebouwen;
13° De timmerwerken, uitgezonderd het monteren van metalen gebinten;
14° De glazenmakerij, het plaatsen van spiegels en van gebrande glasramen;
15° Het schilder-, decoratie- en behangerswerk;
16° De marmerbewerking, voor zover zij niet ressorteert onder het Nationaal Paritair Comité van de groefbedrijven en voor zover het geen bewerkingen in groeven en fabrieken geldt;
17° De werken voor het aanleggen van verwarming, verluchting en luchtverversing;
18° De werken voor sanitaire inrichtingen, de inrichtingen voor waterzuivering inbegrepen;
19° De werken voor het plaatsen van stellingen;
```

### construction-works-act-1960 p-2c69dabf6c1f15420fa59e66 (cited by lk-640a0db1-87e2-4e0e-9acc-d52f1c5a9b73)

```text
(20° De werken voor het aanleggen, inplanten en onderhouden van wegbermen, speel- en sportpleinen, vliegpleinen, parken en tuinen;) <KBN5 23-10-1978, art. 19.>
21° De werken voor het aanleggen van allerlei ondergrondse leidingen en inzonderheid van watervoorziening, elektrische kabels, enz.;
22° Het plaatsen van alle houten voorwerpen;
23° De werken voor het houwen van steen, uitgenomen die welke onder de bevoegdheid van het Nationaal Paritair Comité van de groefbedrijven vallen;
24° De werken voor het aanleggen en herstellen van elektrische leidingen en installaties in het bouwbedrijf.(25° De metaalbouwwerken in het bouwbedrijf.) <KBN5 23-10-1978, art. 20.>
```

### construction-works-act-1960 p-4a521767c701965a47644925 (cited by lk-640a0db1-87e2-4e0e-9acc-d52f1c5a9b73)

```text
Art. 2. Op voorstel of na advies van de Centrale Raad voor het bedrijfsleven van het Nationaal Paritair Comité van het bouwbedrijf en van de Bedrijfsraad van het bouwbedrijf, kan de Koning sommige werken van de in artikel 1 vermelde lijst weglaten of die lijst aanvullen met andere werken die onder de bevoegdheid van het Nationaal Paritair Comité van het bouwbedrijf vallen.
Het besluit moet met redenen omkleed zijn, wanneer van die voorstellen of adviezen afgeweken wordt.
De geraadpleegde organismen beschikken over een termijn van twee maanden om hun advies uit te brengen. Na het verstrijken van die termijn, is het advies niet meer vereist.
```

### construction-works-royal-decree-1960-05-30 p-2d45b8b46753ec4f7c5cbf22 (context by lk-640a0db1-87e2-4e0e-9acc-d52f1c5a9b73)

```text
Tekst
```

### construction-works-royal-decree-1960-05-30 p-7f5d2994b4b36454c4b1b754 (cited by lk-640a0db1-87e2-4e0e-9acc-d52f1c5a9b73)

```text
Artikel 1. De gelegenheidswerken van huishoudelijke aard bedoeld in artikel 3, 3°, van de wet van 6 april 1960 betreffende de uitvoering van bouwwerken, mogen in hoofde van de meester van het werk, vier dagen per jaar niet overschrijden.
```

### construction-works-royal-decree-1960-05-30 p-9c57da9b23a6f8e43487692d (context by lk-640a0db1-87e2-4e0e-9acc-d52f1c5a9b73)

```text
Artikel 1bis.
<Opgeheven bij W 2026-05-18/10, art. 21, 002; Inwerkingtreding : 01-06-2026>
```

### social-documents-royal-decree-5-1978-justel-2026-12-09 p-fb4b4c46563c6a6714f0b259 (context by lk-640a0db1-87e2-4e0e-9acc-d52f1c5a9b73)

```text
Art. 28. Onverminderd de overgangsbepalingen door de Koning vast te stellen, worden opgeheven:
1° de wet van 26 januari 1951 betreffende de vereenvoudiging der documenten waarvan het bijhouden door de sociale wetgeving is opgelegd, gewijzigd bij de wet van 28 mei 1953;
2° de wet tot vaststelling van het statuut van het Nationaal Comité voor de huisarbeid;
3° <Opheffingsbepaling>
```

### social-documents-royal-decree-5-1978-justel-2026-12-09 p-422ee9d26bcc1840ff472cb6 (cited by lk-640a0db1-87e2-4e0e-9acc-d52f1c5a9b73)

```text
Art. 29. Dit besluit treedt in werking op een door de Koning vast te stellen datum, met uitzondering van de secties I en III van hoofdstuk V evenals van artikel 17 die in werking treden de tiende dag nadat dit besluit in het "Belgisch Staatsblad" is bekendgemaakt.
De Koning kan verschillende data vaststellen voor bepaalde categorieën van personen waarvoor dit besluit geldt.
```

### social-documents-royal-decree-5-1978-justel-2026-12-09 p-06ed8069a4edb1584a2a76c9 (context by lk-640a0db1-87e2-4e0e-9acc-d52f1c5a9b73)

```text
Art. 30. Onze Minister van Tewerkstelling en Arbeid en Onze Minister van Sociale Voorzorg zijn, ieder wat hem betreft, belast met de uitvoering van dit besluit.
```

### social-documents-royal-decree-5-1978-justel-2026-12-09 p-868272a1a94786a0025dc430 (context by lk-640a0db1-87e2-4e0e-9acc-d52f1c5a9b73)

```text
Art. 17. <wijzigingsbepaling>
```

### social-documents-royal-decree-5-1978-justel-2026-12-09 p-310acc48706a5ead2e510cd4 (cited by lk-640a0db1-87e2-4e0e-9acc-d52f1c5a9b73)

```text
Art. 18. <wijzigingsbepaling>
Afdeling 3_ <Bepalingen tot wijziging van de wet van 6 april 1960 betreffende de uitvoering van bouwwerken>
```

### social-documents-royal-decree-5-1978-justel-2026-12-09 p-e4716fd14f33749f2f7b9f19 (context by lk-640a0db1-87e2-4e0e-9acc-d52f1c5a9b73)

```text
Art. 19. <wijzigingsbepaling>
```

### social-documents-royal-decree-5-1978-justel-2026-12-09 p-146228e2e93f307060340114 (context by lk-640a0db1-87e2-4e0e-9acc-d52f1c5a9b73)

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
Dossiernummer : 1978102301
Naar boven
Naar boven
```

### social-documents-royal-decree-5-1978-justel-2026-12-09 p-27844b92e1ec7025e027307e (cited by lk-640a0db1-87e2-4e0e-9acc-d52f1c5a9b73)

```text
Titel
1978102310
23 OKTOBER 1978. - Koninklijk besluit nr. 5 betreffende het bijhouden van sociale documenten. (NOTA : Raadpleging van vroegere versies vanaf 08-07-1989 en tekstbijwerking tot 11-07-2022)
Publicatie: 2 december 1978
Nummer: 1978102310
bladzijde: 14952
Dossiernummer: 1978-10-23/01
Inwerkingtreding : 1 januari 1981
22 gearchiveerde versies
60 uitvoeringbesluiten
```

### social-documents-royal-decree-5-1978-justel-2026-12-09 p-6a07fc673846f06971e52fbb (context by lk-640a0db1-87e2-4e0e-9acc-d52f1c5a9b73)

```text
Inhoudstafel
Hoofdstuk I_ Toepassingsgebied.
```

### temporary-work-act-1987-recopy-2026-12 p-f9f1432145494899631dbfce (context by lk-9d60611f-e0dc-492d-9e4f-2109e5797208)

```text
Tekst
HOOFDSTUK I. - Reglementering van de tijdelijke arbeid en van de arbeidsovereenkomst voor uitvoering van tijdelijke arbeid.
Afdeling 1. - De tijdelijke arbeid.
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

### social-documents-royal-decree-5-1978 p-dd17952e04340ed04357a556 (context by lk-f386f890-6de1-4aec-931c-1f300c10c705)

```text
Art. 6. Wordt eveneens beschouwd als sociaal document waarvan het bijhouden voorgeschreven is door dit besluit, het geschrift bedoeld in artikel 123 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten.
(Dit geschrift moet worden opgesteld overeenkomstig de artikelen 123 en 124 van voornoemde wet van 3 juli 1978.) <W 2003-01-24/33, art. 3, 011; Inwerkingtreding : 01-01-2003>
```

### social-documents-royal-decree-5-1978 p-2721b2268f7c34ea0c131f7d (cited by lk-f386f890-6de1-4aec-931c-1f300c10c705)

```text
Art. 6bis.<L 2002-08-02/45, art. 110, 010; Inwerkingtreding : 29-08-2002> Worden eveneens beschouwd als sociale documenten waarvan het bijhouden voorgeschreven is door dit besluit :
a) het geschrift bedoeld in artikel 119.4 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten en opgesteld overeenkomstig de bepalingen van artikel 119.4;
b) het geschrift dat de (beroepsinleverings-overeenkomst) vaststelt bedoeld in artikel 105 van de wet van... en opgesteld overeenkomstig artikel 106 van dezelfde wet. <Erratum, zie B.St. 04.10.2002, p. 45091>
(c) het geschrift bedoeld in artikel 4 van de wet van 24 juli 1987 betreffende de tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van gebruikers, en opgesteld overeenkomstig ditzelfde artikel 4.)
[1 d) de overeenkomst bedoeld in artikel 7 van de wet van 30 maart 2018 betreffende de invoering van een mobiliteitsvergoeding;]1
[2 e) de overeenkomst bedoeld in artikel 7 van de wet van 17 maart 2019 betreffende de invoering van een mobiliteitsbudget.]2 <W 2006-12-27/30, art. 182, 012; Inwerkingtreding : 01-01-2007>
----------
(1)<W 2018-03-30/32, art. 16, 017; Inwerkingtreding : 01-01-2018>
(2)<W 2019-03-17/05, art. 16, 019; Inwerkingtreding : 01-03-2019>
Hoofdstuk IIbis. <Ingevoegd bij W 2002-03-05/30, art. 9; Inwerkingtreding : 01-04-2002> Bijzondere reglementering voor werkgevers die in België werknemers [1 detacheren]1.
----------
(1)<W 2020-06-12/05, art. 12, 020; Inwerkingtreding : 30-07-2020>
```

### social-documents-royal-decree-5-1978 p-8e68d695bc29f708a419597f (context by lk-f386f890-6de1-4aec-931c-1f300c10c705)

```text
Art. 6ter.[1 Voor de toepassing van dit hoofdstuk wordt verstaan onder :
1° werkgevers : de werkgevers, in de zin van artikel 1, van wie de onderneming in een ander land dan België daadwerkelijk substantiële activiteiten verricht, namelijk activiteiten andere dan uitsluitend intern beheer of administratieve activiteiten, in de zin van artikel 2, 3°, van de wet van 5 maart 2002 betreffende de arbeids-, loon- en tewerkstellingsvoorwaarden in geval van detachering van werknemers in België en de naleving ervan, en die op het Belgisch grondgebied één of meerdere werknemers in de zin van de bepaling onder 2° van dit artikel tewerkstellen;
2° werknemers : de werknemers in de zin van artikel 1 die tijdelijk arbeidsprestaties verrichten in België en die, hetzij gewoonlijk werken op het grondgebied van één of meer andere landen dan België, hetzij zijn aangeworven in een ander land dan België.]1
----------
(1)<W 2016-12-11/03, art. 19, 016; Inwerkingtreding : 30-12-2016>
```

### programme-act-2006-12-27 p-aba640a41a729a653285cbbf (context by lk-f386f890-6de1-4aec-931c-1f300c10c705)

```text
Art. 181. De Koning kan de bepalingen van artikelen 177, 179 en 180 wijzigen, aanvullen en opheffen.
Afdeling 3. - Wijziging van het koninklijk besluit nr. 5 van 23 oktober 1978 betreffende het bijhouden van sociale documenten.
```

### programme-act-2006-12-27 p-b7e6698841eecec6d50484ab (cited by lk-f386f890-6de1-4aec-931c-1f300c10c705)

```text
Art. 182. Artikel 6bis van het koninklijk besluit nr 5 van 23 oktober 1978 betreffende het bijhouden van sociale documenten, ingevoegd bij de wet van 6 december 1996 en vervangen bij de wet van 2 augustus 2002, wordt aangevuld als volgt :
" c) het geschrift bedoeld in artikel 4 van de wet van 24 juli 1987 betreffende de tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van gebruikers, en opgesteld overeenkomstig ditzelfde artikel 4. "
Afdeling 4. - Wijziging van het koninklijk besluit van 17 januari 2000 tot uitvoering van artikel 2 van de wet van 20 december 1999 tot toekenning van een werkbonus onder de vorm van een vermindering van de persoonlijke bijdragen van sociale zekerheid aan werknemers met lage lonen en aan sommige werknemers die het slachtoffer waren van een herstructurering.
```

### programme-act-2006-12-27 p-c308957dbae2eae3979e2ff3 (context by lk-f386f890-6de1-4aec-931c-1f300c10c705)

```text
Art. 183. In artikel 1 van het koninklijk besluit van 17 januari 2000 tot uitvoering van artikel 2 van de wet van 20 december 1999 tot toekenning van een werkbonus onder de vorm van een vermindering van de persoonlijke bijdragen van sociale zekerheid aan werknemers met lage lonen en aan sommige werknemers die het slachtoffer waren van een herstructurering laatste gewijzigd bij koninklijk besluit van 10 oktober 2005 worden volgende wijzigingen aangebracht :
1� in � 1, 2�, eerste lid, wordt een vierde streepje toegevoegd, luidend als volgt :
" - Het enkel vertrekvakantiegeld zoals bedoeld in artikel 23bis, � 1, 3�, van de wet van 29 juni 1981 houdende de algemene beginselen van de sociale zekerheid voor werknemers. ";
2� in � 1, 2�, wordt tussen de tweede en derde alinea, een nieuw lid ingevoegd, luidend als volgt :
" De factor W wordt verhoogd met het gedeelte van het vakantiegeld dat overeenstemt met het normale loon voor de vakantiedagen bedoeld bij dit artikel en dat vervroegd werd uitbetaald door de vroegere werkgever. ";
3� � 4 wordt aangevuld met volgende alinea :
" In geval van overschrijding van de verschuldigde bijdragen door de vermindering bedoeld onder � 2, 2�, mag het bedrag van de overschrijding door deze vermindering worden afgetrokken van de verschuldigde bijdragen van de volgende maand, voor zover deze zich in hetzelfde kwartaal bevindt. De overdracht naar de volgende maand is enkel mogelijk indien het niet volledig kunnen toepassen van de vermindering bedoeld onder � 2, 2�, een gevolg is van het in mindering brengen van het gedeelte van het vakantiegeld dat overeenstemt met het normale loon van de vakantiedagen en dat vervroegd werd uitbetaald door de vroegere werkgever. ".
Afdeling 5. - Wijziging van het Hoofdstuk 7 van Titel IV van de programmawet van 24 december 2002 (I), betreffende de harmonisering en vereenvoudiging van de regelingen inzake verminderingen van de sociale zekerheidsbijdragen.
```

### temporary-work-act-1987-recopy-2026-12 p-a623cfed67fe2aa4855f623c (context by lk-f386f890-6de1-4aec-931c-1f300c10c705)

```text
Art. 3. Wanneer de partijen, met inachtneming van de bepalingen van dit hoofdstuk, opeenvolgende arbeidsovereenkomsten sluiten voor de uitvoering van tijdelijke arbeid in de zin van deze wet, worden zij niet verondersteld een overeenkomst voor onbepaalde tijd te hebben aangegaan.
```

### temporary-work-act-1987-recopy-2026-12 p-ba20600c9b24bbc92ae04aa0 (cited by lk-f386f890-6de1-4aec-931c-1f300c10c705; excerpt; retrieve the complete passage with source.passages)

```text
[... 1991 characters before]
onische handtekening die hun vrijwillige aangifte voor een opname op deze lijst hebben gedaan en wier aangifte aanvaard is wordt door het Beheerscomité van de Kruispuntbank voor Sociale Zekerheid opgemaakt en ter bekrachtiging doorgestuurd naar de minister die Werk onder zijn bevoegdheid heeft. Indien de minister die Werk onder zijn bevoegdheid heeft, geen opmerkingen formuleert binnen een termijn van vijftien dagen te rekenen vanaf de datum van het versturen van de lijst, wordt ze als bekrachtigd beschouwd. De lijst wordt bekendgemaakt op de website van de Kruispuntbank voor Sociale Zekerheid.
Voor de toepassing van deze paragraaf worden verstaan onder :
1° " aanbieder van een systeem voor het gebruik van een elektronische handtekening " : elke natuurlijke of rechtspersoon die een systeem voor het gebruik van de elektronische handtekening aanbiedt, waarbij het gebruik van de elektronische handtekening een essentieel element vormt van de aangeboden dienst;
2° " systeem voor het gebruik van een elektronische handtekening " : het geheel van middelen, gegevens, processen en technieken aan de hand waarvan een elektronische handtekening kan worden aangemaakt en geverifieerd.
De werkgever kan niet worden verplicht om het elektronisch afsluiten van arbeidsovereenkomsten voor uitvoering van tijdelijke arbeid in te voeren.
De werknemer kan niet worden verplicht om een arbeidsovereenkomst voor uitvoering van tijdelijke arbeid door middel van een elektronische handtekening aan te gaan.
Een exemplaar van de door middel van een elektronische handtekening aangegane arbeidsovereenkomst voor uitvoering van tijdelijke arbeid wordt eveneens bij een verlener van een elektronische archiveringsdienst opgeslagen. Deze elektronische opslag is kosteloos in hoofde van de werknemer en dient ten minste gewaarborgd te worden totdat een termijn van vijf jaar te rekenen vanaf het eindigen van de arbeidsovereenkomst voor uitvoering van tijdelijke arbeid is verstreken. De toegang van de werknemer tot het bewaarde exemplaar is te allen tijde gewaarborgd. Drie maanden voor het verstrijken van deze periode vraagt de verlener van de elektronische archiveringsdienst aan de werknemer, via aangetekende zending, wat er dient te gebeuren met het bij hem bewaarde exemplaar van de door middel van een elektronische handtekening aangegane arbeidsovereenkomst voor uitvoering van tijdelijke arbeid. Wanneer de werknemer dit wenst, maakt de verlener van de elektronische archiveringsdienst dit document, in een leesbare en gebruiksklare vorm, over aan de vzw SIGeDIS, opgericht overeenkomstig artikel 12 van het koninklijk besluit van 12 juni 2006 tot uitvoering van Titel III, hoofdstuk II, van de wet van 23 december 2005 betreffende het generatiepact, met het oog op een overname van de elektronische archiveringsdienst.
Indien de door de Koning aangewezen ambtenaren erom verzoeken en de werkgever niet beschikt over een eigen elektronisch opgeslagen exemplaar van dezelfde arbeidsovereenkomst dat onmiddellijk kan worden voorgelegd, dan moet de werkgever onmiddellijk het exemplaar van de door middel van een elektronische handtekening aangegane arbeidsovereenkomst aan de door de Koning aangewezen ambtenaren kunnen voorleggen dat opgeslagen wordt bij de verlener van een elektronische archiveringsdienst die aangewezen is conform artikel 6, § 1, 17°, van de wet van 8 april 1965 tot instelling van de arbeidsreglementen.
Voor de toepassing van deze paragraaf wordt onder " verlener van een elektronische archiveringsdienst " verstaan : elke natuurlijke of rechtspersoon die, op verzoek van de werkgever, een dienst verleent in verband met het bewaren van elektronische gegevens, waarbij het bewaren van die elektronische gegevens een essentieel element uitmaakt van de aangeboden dienst.
De verlener van een elektronische archiveringsdienst dient te voldoen aan de voorwaarden inzake het verlenen van diensten [1 van gekwalificeerde elektronische archivering die gesteld worden door boek XII, titel 2, van het Wetboek van economisch recht]1.) <W 2007-06-03/81, art. 8, 014; Inwerkingtreding : 02-08-2007>
----------
(1)<W 2016-07-21/40, art. 38, 026; Inwerkingtreding : 28-09-2016 (KB 2016-09-14/06, art. 1)>
(2)<W 2022-10-07/09, art. 11, 032; Inwerkingtreding : 10-11-2022>
```

### temporary-work-act-1987-recopy-2026-12 p-e0b391030540aa808bfc3c8d (context by lk-f386f890-6de1-4aec-931c-1f300c10c705)

```text
Art. 5.Behoudens strijdige overeenkomst worden de eerste drie arbeidsdagen als proeftijd beschouwd. Tot bij het verstrijken van die tijdsduur mag ieder van de partijen de overeenkomst beëindigen, zonder opzegging noch vergoeding.
[2 De overeenkomst bedoeld in het eerste lid kan een afwijkende proeftijd voorzien op voorwaarde dat de duur van de overeengekomen proeftijd in verhouding staat tot de verwachte duur van de overeenkomst en de aard van het werk.]2
[1 Ingeval een uitzendkracht, via opeenvolgende arbeidsovereenkomsten voor uitzendarbeid, in dezelfde functie [2 ...]2 en bij dezelfde gebruiker tewerkgesteld wordt, zijn opeenvolgende proeftermijnen verboden.]1
[2 Wanneer een werknemer via opeenvolgende arbeidsovereenkomsten voor uitvoering van tijdelijke arbeid in dezelfde functie wordt tewerkgesteld, zijn opeenvolgende proefperiodes verboden.]2
----------
(1)<W 2013-12-26/08, art. 74, 019; Inwerkingtreding : 01-01-2014>
(2)<W 2022-10-07/09, art. 24, 032; Inwerkingtreding : 10-11-2022>
```

### social-documents-royal-decree-5-1978 p-b04323817756abfdd55d3f4b (cited by lk-f386f890-6de1-4aec-931c-1f300c10c705)

```text
Art. 6quater.<W 2006-12-27/30, art. 144, 012; Inwerkingtreding : 01-04-2007> De werkgevers die de voorafgaande aangifte, bedoeld bij het artikel 139 van de programmawet (I) van 27 december 2006 hebben verricht, en de werkgevers die ervan vrijgesteld zijn krachtens artikel 138, tweede lid, van dezelfde wet, zijn gedurende een door de Koning vastgestelde periode vrijgesteld van het opstellen en het bijhouden van de sociale documenten bepaald bij of krachtens hoofdstuk II van dit besluit, met uitzondering van de individuele rekening bedoeld bij artikel 4, § 1, 2, van dit besluit.
[1 Het huidige artikel is niet van toepassing op werkgevers die in het kader van activiteiten in de sector van het wegvervoer zoals gedefinieerd in artikel 2, 5°, van de wet van 5 maart 2002 betreffende de arbeids-, loon- en tewerkstellingsvoorwaarden in geval van detachering van werknemers in België en de naleving ervan, één of meerdere bestuurders tewerkstellen in de zin van de voornoemde wet van 5 maart 2002.]1
----------
(1)<W 2022-06-19/01, art. 20, 023; Inwerkingtreding : 11-07-2022>
```

### social-documents-royal-decree-5-1978 p-c99ccdd889dd94338146e3a0 (context by lk-f386f890-6de1-4aec-931c-1f300c10c705)

```text
Art. 6quinquies.[1 De werkgevers zijn gedurende een door de Koning bepaalde periode vrijgesteld van het opstellen en het bijhouden van de individuele rekening bedoeld in artikel 4, § 1, van dit besluit voor zover zij, gedurende de periode van tewerkstelling bedoeld in artikel 6ter, aan de door de Koning aangewezen ambtenaren, op hun verzoek, bezorgen :
1° een kopie van de documenten betreffende het loon bepaald door de wetgeving van het land waar de werkgever gevestigd is en welke vergelijkbaar zijn met de in artikel 4, § 1, bedoelde individuele rekening en/of;
2° in afwijking van artikel 36 van het Sociaal Strafwetboek, een vertaling, hetzij in één van de landstalen, hetzij in het Engels, van de documenten bedoeld in de bepaling onder 1°.
De werkgevers bedoeld in het eerste lid kunnen door de Koning, volgens de voorwaarden die Hij bepaalt, rekening houdende met de beperkte duur van hun activiteiten in België of de bijzondere aard van deze activiteiten, worden vrijgesteld van de verplichting om de documenten bedoeld in het eerste lid, 1° en 2°, te bezorgen.
De documenten bedoeld in het eerste lid, 1° en 2°, kunnen op papieren drager of in elektronische vorm worden bezorgd.]1
[2 Het huidige artikel is niet van toepassing op werkgevers die in het kader van activiteiten in de sector van het wegvervoer zoals gedefinieerd in artikel 2, 5°, van de wet van 5 maart 2002 betreffende de arbeids-, loon- en tewerkstellingsvoorwaarden in geval van detachering van werknemers in België en de naleving ervan, één of meerdere bestuurders tewerkstellen in de zin van de voornoemde wet van 5 maart 2002.]2
----------
(1)<W 2016-12-11/03, art. 20, 016; Inwerkingtreding : 30-12-2016>
(2)<W 2022-06-19/01, art. 21, 023; Inwerkingtreding : 11-07-2022>
```

### social-documents-royal-decree-5-1978 p-d7a296d10f012ecd0391c386 (context by lk-f386f890-6de1-4aec-931c-1f300c10c705)

```text
Art. 6sexies.[1 § 1. Na afloop van de tewerkstellingsperiode bedoeld in artikel 6ter zijn de werkgevers, gedurende een periode van één jaar, ertoe gehouden de documenten bedoeld in artikel 6quinquies, eerste lid, 1° en 2°, op papieren drager of in elektronische vorm, te bezorgen aan de door de Koning aangewezen ambtenaren, op hun verzoek.
§ 2. Wanneer de werkgevers de in artikel 6quinquies bedoelde documenten niet bezorgen overeenkomstig dit artikel en overeenkomstig § 1 van dit artikel, wanneer het verzoek werd gedaan, zijn zij ertoe gehouden de in artikel 4, § 1, bedoelde individuele rekening op te stellen en bij te houden.]1
[2 § 3. Het huidig artikel is niet van toepassing op werkgevers die in het kader van activiteiten in de sector van het wegvervoer zoals gedefinieerd in artikel 2, 5°, van de wet van 5 maart 2002 betreffende de arbeids-, loon- en tewerkstellingsvoorwaarden in geval van detachering van werknemers in België en de naleving ervan, één of meerdere bestuurders tewerkstellen in de zin van de voornoemde wet van 5 maart 2002.]2
----------
(1)<W 2016-12-11/03, art. 21, 016; Inwerkingtreding : 30-12-2016>
(2)<W 2022-06-19/01, art. 22, 023; Inwerkingtreding : 11-07-2022>
```

### social-documents-royal-decree-5-1978 p-ba0f2772ec9c9232b3a3ee76 (cited by lk-f386f890-6de1-4aec-931c-1f300c10c705)

```text
Art. 6septies.<Ingevoegd bij W 2006-12-27/30, art. 147; Inwerkingtreding : 01-04-2007> Na afloop van de door de Koning krachtens de artikelen 6quater en 6quinquies vastgestelde periode zijn de werkgevers verplicht de bij of krachtens hoofdstuk II bepaalde sociale documenten op te stellen en bij te houden.
[1 Het huidig artikel is niet van toepassing op werkgevers die in het kader van activiteiten in de sector van het wegvervoer zoals gedefinieerd in artikel 2, 5°, van de wet van 5 maart 2002 betreffende de arbeids-, loon- en tewerkstellingsvoorwaarden in geval van detachering van werknemers in België en de naleving ervan, één of meerdere bestuurders tewerkstellen in de zin van de voornoemde wet van 5 maart 2002.]1
----------
(1)<W 2022-06-19/01, art. 23, 023; Inwerkingtreding : 11-07-2022>
```

### social-documents-royal-decree-5-1978 p-4eba4fa6ee3364e37106d347 (cited by lk-f386f890-6de1-4aec-931c-1f300c10c705)

```text
Art. 6octies. [1 De werkgevers, die in het kader van activiteiten in de sector van het wegvervoer zoals gedefinieerd in artikel 2, 5°, van de wet van 5 maart 2002 betreffende de arbeids-, loon- en tewerkstellingsvoorwaarden in geval van detachering van werknemers in België en de naleving ervan, één of meerdere bestuurders tewerkstellen in de zin van de voornoemde wet van 5 maart 2002, zijn vrijgesteld van het opstellen en bijhouden van de sociale documenten bepaald bij of krachtens hoofdstuk II van dit besluit.]1
----------
(1)<Ingevoegd bij W 2022-06-19/01, art. 24, 023; Inwerkingtreding : 11-07-2022>
Hoofdstuk III. _ Toezicht.
```

### social-documents-royal-decree-5-1978 p-509c0bca5ea367f578f531a9 (context by lk-f386f890-6de1-4aec-931c-1f300c10c705)

```text
Art. 7. [1 De inbreuken op de bepalingen van dit koninklijk besluit en van de uitvoeringsbesluiten ervan worden opgespoord, vastgesteld en bestraft overeenkomstig het Sociaal Strafwetboek.
De sociaal inspecteurs beschikken over de in de artikelen 23 tot 39 van het Sociaal Strafwetboek bedoelde bevoegdheden wanneer zij, ambtshalve of op verzoek, optreden in het kader van hun opdracht tot informatie, bemiddeling en toezicht inzake de naleving van de bepalingen van dit koninklijk besluit en de uitvoeringsbesluiten ervan.]1
----------
(1)<W 2010-06-06/06, art. 7, 015; Inwerkingtreding : 01-07-2011>
```

### work-transparency-directive-transposition-act-2022-10-07 p-0ce63d34d81bea3502263cf9 (context by lk-f386f890-6de1-4aec-931c-1f300c10c705)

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
Dossiernummer : 2022100709
Naar boven
Naar boven
```

### work-transparency-directive-transposition-act-2022-10-07 p-f0c47c85993cca91ca12cc36 (cited by lk-f386f890-6de1-4aec-931c-1f300c10c705)

```text
Titel
2022206298
7 OKTOBER 2022. - Wet houdende gedeeltelijke omzetting van Richtlijn (EU) 2019/1152 van het Europees Parlement en de Raad van 20 juni 2019 betreffende transparante en voorspelbare arbeidsvoorwaarden in de Europese Unie
Bron: Werkgelegenheid, Arbeid en Sociaal Overleg
Publicatie: 31 oktober 2022
Nummer: 2022206298
bladzijde: 79155
Dossiernummer: 2022-10-07/09
Inwerkingtreding : 10 november 2022
Deze tekst heeft de volgende teksten gewijzigd:
1989021231 1965040816 1987012597 1978070303 2015205102 2010A09589
```

### work-transparency-directive-transposition-act-2022-10-07 p-c6e2909bca0ed78178c0a625 (context by lk-f386f890-6de1-4aec-931c-1f300c10c705)

```text
Inhoudstafel
Hoofdstuk I. - Inleidende bepalingen
```

### work-transparency-directive-transposition-act-2022-10-07 p-ad10e2da447e9a470afa0fd4 (context by lk-f386f890-6de1-4aec-931c-1f300c10c705)

```text
Art. 10. Artikel 124, eerste lid, van dezelfde wet, laatstelijk gewijzigd bij de wet van 26 december 2013, wordt aangevuld met de bepaling onder 20°, luidende:
"20° de duur en de nadere regels betreffende de proeftijd.".
```

### work-transparency-directive-transposition-act-2022-10-07 p-f5232fa07f53f1dc6816cb10 (cited by lk-f386f890-6de1-4aec-931c-1f300c10c705)

```text
Art. 11. Artikel 4, § 1, tweede lid, van de wet van 24 juli 1987 betreffende de tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van gebruikers wordt aangevuld met de volgende zin:
"Deze overeenkomst vermeldt ook de duur en de nadere regels betreffende de proeftijd.".
```

### work-transparency-directive-transposition-act-2022-10-07 p-bf6c430627d3fa7a070ac6dc (context by lk-f386f890-6de1-4aec-931c-1f300c10c705)

```text
Art. 12. Artikel 9 van dezelfde wet wordt aangevuld met de volgende zin:
"Deze overeenkomst vermeldt ook de duur en de nadere regels betreffende de proeftijd.".
```

### work-transparency-directive-transposition-act-2022-10-07 p-51f4c5cacf85efa13a070620 (context by lk-f386f890-6de1-4aec-931c-1f300c10c705)

```text
Art. 46. In boek 1, hoofdstuk 7, afdeling 6, van hetzelfde Wetboek, wordt een artikel 203/1 ingevoegd, luidende:
"Art. 203/1. De wijzigingen van het arbeidsreglement
Wordt bestraft met een sanctie van niveau 2, de werkgever, zijn aangestelde of zijn lasthebber die, in strijd met de wet van 8 april 1965 tot instelling van de arbeidsreglementen, in geval van wijziging van het arbeidsreglement de door de wet voorziene procedure voor het opstellen of het wijzigen van het reglement niet nageleefd heeft of geen afschrift van dit gewijzigde reglement aan de werknemer gegeven heeft.".
Hoofdstuk VII. - Overgangsbepalingen en inwerkingtreding
```

### work-transparency-directive-transposition-act-2022-10-07 p-8962ebd4a678fda9be6a8c55 (cited by lk-f386f890-6de1-4aec-931c-1f300c10c705)

```text
Art. 47. De bepalingen van hoofdstuk 2 zijn slechts van toepassing op de arbeidsrelaties die worden aangegaan vanaf de datum van inwerkingtreding van deze wet.
Wat betreft de arbeidsrelaties die al bestonden op de datum van inwerkingtreding van deze wet, bezorgt de werkgever de documenten en de informatie bedoeld in hoofdstuk 2 aan de werknemer binnen de termijn voorzien door voormeld hoofdstuk, wanneer de werknemer er uitdrukkelijk om verzoekt. Voor de toepassing van dit lid, vangt deze termijn aan op de dag van het verzoek van de werknemer.
```

### work-transparency-directive-transposition-act-2022-10-07 p-a21c27dd65474446768b1376 (context by lk-f386f890-6de1-4aec-931c-1f300c10c705)

```text
Parlementaire werkzaamheden
Kamer van volksvertegenwoordigers (www.dekamer.be): Stukken: Doc 55 2811/ (2021/2022): 001: Wetsontwerp. 002: Amendement. 003: Verslag van de eerste lezing. 004: Artikelen aangenomen in eerste lezing. 005: Amendementen. 006: Verslag van de tweede lezing. 007: Tekst aangenomen in tweede lezing. 008: Amendement. 009: Tekst aangenomen door de plenaire vergadering en aan de Koning ter bekrachtiging voorgelegd. Integraal verslag: 29 september 2022
```

