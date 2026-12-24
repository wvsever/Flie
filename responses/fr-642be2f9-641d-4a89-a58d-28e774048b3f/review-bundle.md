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
  "seconds": 13.3,
  "detail": "run by the remote factory executor at a75bc59f2ff86d3aeb183d68965fa13c4b55dbb7"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 6.1,
  "detail": "run by the remote factory executor at a75bc59f2ff86d3aeb183d68965fa13c4b55dbb7"
 }
]
```

## lk-1a8ff38e-abec-443a-af85-2af7d5816c8f

- inputSha256: `9ddc4ae0ef4d890f8fc622604785e1517fefdc9be15750ad731a4778e76f326c`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978/p-b8f90bb5e16cc97e4971b681 (context), employment-contracts-act-1978/p-c31e1b75796fc2a909e390ed (cited), employment-contracts-act-1978/p-338c65a89b82c464c2010fef (cited), employment-contracts-act-1978/p-1f301fb5cb41c4ecdc16a91e (context), notice-periods-act-2026-06-03/p-b57cc5ba3d42dee95cfef2d1 (context), notice-periods-act-2026-06-03/p-5924b8ff13a9595089b4c1ac (cited), notice-periods-act-2026-06-03/p-a1c66ca599918dddd4a37320 (context), notice-periods-act-2026-06-03/p-8f6ddfbd2569525680e0a833 (context), notice-periods-act-2026-06-03/p-d3c8f9a36e52ed883cc9a477 (cited), notice-periods-act-2026-06-03/p-6ed6a3e11f7bc9913bb85ce6 (cited), notice-periods-act-2026-06-03/p-5e2f9c5b1f177cf11446d2bf (context), notice-periods-act-2026-06-03/p-ecd43189223350b647dbfd44 (context), notice-periods-act-2026-06-03/p-230115811614637416317aae (cited), notice-periods-act-2026-06-03/p-1da7cae447e3176d6d4514e5 (cited), unified-status-act-2013-12-26/p-cee909f21de8182fbac08cee (context), unified-status-act-2013-12-26/p-127dbfd51e6ad65aef7922ea (cited), unified-status-act-2013-12-26/p-143605cc87fbda2795384171 (context), unified-status-act-2013-12-26/p-edf99391c00c44c565054b5d (context), unified-status-act-2013-12-26/p-5c4a9b47f4d1d138bbea1eca (cited), unified-status-act-2013-12-26/p-47141779587a13949be5ac3f (context), unified-status-act-2013-12-26/p-259cbe16b268befac66c9bd3 (context), unified-status-act-2013-12-26/p-121cac168b882ef0e255ed53 (cited), unified-status-act-2013-12-26/p-685c522352731d4143c80b7f (cited), unified-status-act-2013-12-26/p-4d493570f69d3307b88bc988 (cited), unified-status-act-2013-12-26/p-550aad9ed9b25c6984267dea (context), economic-growth-social-cohesion-act-2018-03-26/p-05a8188a9f5958e25e091162 (context), economic-growth-social-cohesion-act-2018-03-26/p-32fa47e567caad6a41a17bc4 (cited), economic-growth-social-cohesion-act-2018-03-26/p-6bee939b0777ada28605c66b (cited), economic-growth-social-cohesion-act-2018-03-26/p-8a3a8d9bc83da0e0a96e7d51 (cited), economic-growth-social-cohesion-act-2018-03-26/p-eb95eb4300233878edb21057 (context), economic-growth-social-cohesion-act-2018-03-26/p-9c1dd34612dd5edbcf79a246 (context), economic-growth-social-cohesion-act-2018-03-26/p-6b5533515547a569f75a1064 (cited), economic-growth-social-cohesion-act-2018-03-26/p-9e0a478e383b35ce0a15cdba (context), employment-contracts-act-1978/p-39beb5ef41a41f434b5ce2b0 (cited), employment-contracts-act-1978/p-e61844f8077ddb2905fab5e4 (cited), employment-contracts-act-1978/p-08d8ea4057b8711c0d292ae6 (cited), employment-contracts-act-1978/p-b491d1a09e7b1a08d4fc1536 (context), employment-contracts-act-1978/p-8dc2df2af5f63adea9f49d6b (cited), employment-contracts-act-1978/p-856f01a076de808c8f0e307c (context), employment-contracts-act-1978/p-48db36317e5d7756c02bcdec (cited), employment-contracts-act-1978/p-f219dc6de6b8fd8e22efb4ef (context), employment-contracts-act-1978/p-17175eab05756527b42e3ac6 (cited), employment-contracts-act-1978/p-f7caadc6745767241fb03ec2 (context), employment-contracts-act-1978/p-de9dc74577365114457ab1a0 (cited), employment-contracts-act-1978/p-c275dc6a28bdc368696469ea (cited), employment-contracts-act-1978/p-c86ff20ac22c38d41a6b4147 (context), employment-contracts-act-1978/p-07d92cd5d30ad2ceba99e8f4 (context), employment-contracts-act-1978/p-20783b362f9a378287671cab (context), employment-contracts-act-1978/p-d4d34dbfd942098e8af3e421 (cited), employment-contracts-act-1978/p-2f9d561492d4dde211c469bc (context), employment-contracts-act-1978/p-f77167a08001748b66b18ced (context), employment-contracts-act-1978/p-b909ef42984111f801179c22 (cited), employment-contracts-act-1978/p-39e2e9df92a433190e7978c6 (context), employment-contracts-act-1978/p-b7f0f1e0981122290032a7cc (context), employment-contracts-act-1978/p-13374d765bda058856fcebb7 (cited), employment-contracts-act-1978/p-d0935fc0b74e442f23361c29 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-1a8ff38e-abec-443a-af85-2af7d5816c8f","kind":"threshold","title":"Statutory notice periods by seniority (employer and employee notice; not for student contracts, see the exceptions), capped at 52 weeks for contracts starting from 1 June 2026","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978","passageId":"p-c31e1b75796fc2a909e390ed","quote":"Wanneer de opzegging wordt gegeven door de werkgever, wordt de opzeggingstermijn vastgesteld op:"},{"id":"e2","sourceId":"employment-contracts-act-1978","passageId":"p-c31e1b75796fc2a909e390ed","quote":"- vijftien weken wat de werknemers betreft die tussen vier jaar en minder dan vijf jaar"},{"id":"e3","sourceId":"employment-contracts-act-1978","passageId":"p-c31e1b75796fc2a909e390ed","quote":"wordt de opzeggingstermijn verder opgebouwd met drie weken per begonnen jaar"},{"id":"e4","sourceId":"employment-contracts-act-1978","passageId":"p-c31e1b75796fc2a909e390ed","quote":"bedraagt de opzeggingstermijn voor werknemers met zeventien jaar of meer"},{"id":"e5","sourceId":"employment-contracts-act-1978","passageId":"p-c31e1b75796fc2a909e390ed","quote":"52 weken en wordt hij niet meer verder opgebouwd."},{"id":"e6","sourceId":"employment-contracts-act-1978","passageId":"p-c31e1b75796fc2a909e390ed","quote":"Wanneer de opzegging wordt gegeven door de werknemer, wordt de opzeggingstermijn vastgesteld op:"},{"id":"e7","sourceId":"employment-contracts-act-1978","passageId":"p-338c65a89b82c464c2010fef","quote":"(3)<W 2026-05-18/10, art. 24, 119; Inwerkingtreding : 01-06-2026>"},{"id":"e8","sourceId":"employment-contracts-act-1978","passageId":"p-338c65a89b82c464c2010fef","quote":"(4)<W 2026-06-03/04, art. 2, 120; Inwerkingtreding : 01-08-2026>"},{"id":"e9","sourceId":"employment-contracts-act-1978","passageId":"p-338c65a89b82c464c2010fef","quote":"(5)<W 2026-06-03/04, art. 3, 120; Inwerkingtreding : 01-08-2026>"},{"id":"e10","sourceId":"notice-periods-act-2026-06-03","passageId":"p-5924b8ff13a9595089b4c1ac","quote":"Publicatie: 15 juni 2026"},{"id":"e11","sourceId":"notice-periods-act-2026-06-03","passageId":"p-5924b8ff13a9595089b4c1ac","quote":"Inwerkingtreding : 1 augustus 2026"},{"id":"e12","sourceId":"notice-periods-act-2026-06-03","passageId":"p-d3c8f9a36e52ed883cc9a477","quote":"De opzeggingstermijnen die ingevolge de door deze wet voorziene wijzigingen gelden wanneer de werknemer minder dan zes maanden"},{"id":"e13","sourceId":"notice-periods-act-2026-06-03","passageId":"p-d3c8f9a36e52ed883cc9a477","quote":"zijn slechts van toepassing op de arbeidsovereenkomsten, waarvan de uitvoering, zoals overeengekomen door de werkgever en de werknemer, aanvangt vanaf de datum van inwerkingtreding van deze wet."},{"id":"e14","sourceId":"notice-periods-act-2026-06-03","passageId":"p-6ed6a3e11f7bc9913bb85ce6","quote":"Deze wet treedt in werking op de eerste dag van de tweede maand die volgt op de bekendmaking van deze wet in het Belgisch Staatsblad."},{"id":"e15","sourceId":"notice-periods-act-2026-06-03","passageId":"p-230115811614637416317aae","quote":"ingevoegd bij de wet van 26 december 2013 en vervangen bij de wet van 26 maart 2018, wordt vervangen als volgt:"},{"id":"e16","sourceId":"notice-periods-act-2026-06-03","passageId":"p-1da7cae447e3176d6d4514e5","quote":"ingevoegd bij de wet van 26 december 2013, wordt vervangen als volgt:"},{"id":"e17","sourceId":"unified-status-act-2013-12-26","passageId":"p-127dbfd51e6ad65aef7922ea","quote":"- twee weken wat de werknemers betreft die minder dan drie maanden"},{"id":"e18","sourceId":"unified-status-act-2013-12-26","passageId":"p-127dbfd51e6ad65aef7922ea","quote":"- vier weken wat de werknemers betreft die tussen drie maanden en minder dan zes maanden"},{"id":"e19","sourceId":"unified-status-act-2013-12-26","passageId":"p-127dbfd51e6ad65aef7922ea","quote":"- twee weken wat de werknemers betreft die tussen drie maanden en minder dan zes maanden"},{"id":"e20","sourceId":"unified-status-act-2013-12-26","passageId":"p-5c4a9b47f4d1d138bbea1eca","quote":"Deze wet treedt in werking op 1 januari 2014, met uitzondering van artikel 96"},{"id":"e21","sourceId":"employment-contracts-act-1978","passageId":"p-338c65a89b82c464c2010fef","quote":"(2)<W 2018-03-26/01, art. 2, 087; Inwerkingtreding : 01-05-2018>"},{"id":"e22","sourceId":"unified-status-act-2013-12-26","passageId":"p-121cac168b882ef0e255ed53","quote":"wordt vastgesteld door de twee termijnen die berekend worden zoals respectievelijk bepaald in de artikelen 68 en 69, op te tellen."},{"id":"e23","sourceId":"unified-status-act-2013-12-26","passageId":"p-685c522352731d4143c80b7f","quote":"Het eerste deel wordt berekend in functie van de ononderbroken dienstanci"},{"id":"e24","sourceId":"unified-status-act-2013-12-26","passageId":"p-685c522352731d4143c80b7f","quote":"Die termijn wordt vastgesteld op basis van de wettelijke, reglementaire en conventionele regels die gelden op 31 december 2013 en die van toepassing zijn in geval van opzegging ter kennis gebracht op deze datum."},{"id":"e25","sourceId":"unified-status-act-2013-12-26","passageId":"p-4d493570f69d3307b88bc988","quote":"De termijn wordt vastgesteld volgens de wettelijke of reglementaire regels die gelden op het ogenblik van de kennisgeving van de opzegging."},{"id":"e26","sourceId":"economic-growth-social-cohesion-act-2018-03-26","passageId":"p-32fa47e567caad6a41a17bc4","quote":"Art. 2. Artikel 37/2, § 1, eerste lid, van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, ingevoegd bij de wet van 26 december 2013, wordt vervangen als volgt :"},{"id":"e27","sourceId":"economic-growth-social-cohesion-act-2018-03-26","passageId":"p-32fa47e567caad6a41a17bc4","quote":"- een week wat de werknemers betreft die minder dan drie maanden anciënniteit tellen;"},{"id":"e28","sourceId":"economic-growth-social-cohesion-act-2018-03-26","passageId":"p-32fa47e567caad6a41a17bc4","quote":"- drie weken wat de werknemers betreft die tussen drie maanden en minder dan vier maanden anciënniteit tellen;"},{"id":"e29","sourceId":"economic-growth-social-cohesion-act-2018-03-26","passageId":"p-32fa47e567caad6a41a17bc4","quote":"- vier weken wat de werknemers betreft die tussen vier maanden en minder dan vijf maanden anciënniteit tellen;"},{"id":"e30","sourceId":"economic-growth-social-cohesion-act-2018-03-26","passageId":"p-32fa47e567caad6a41a17bc4","quote":"- vijf weken wat de werknemers betreft die tussen vijf maanden en minder dan zes maanden anciënniteit tellen;"},{"id":"e31","sourceId":"economic-growth-social-cohesion-act-2018-03-26","passageId":"p-32fa47e567caad6a41a17bc4","quote":"- zes weken wat de werknemers betreft die tussen zes maanden en minder dan negen maanden anciënniteit tellen;"},{"id":"e32","sourceId":"economic-growth-social-cohesion-act-2018-03-26","passageId":"p-6bee939b0777ada28605c66b","quote":"Art. 3. De opzeggingen betekend vóór de inwerkingtreding van deze afdeling blijven al hun gevolgen behouden."},{"id":"e33","sourceId":"economic-growth-social-cohesion-act-2018-03-26","passageId":"p-8a3a8d9bc83da0e0a96e7d51","quote":"Art. 4. Deze afdeling treedt in werking op de eerste dag van de tweede maand die volgt op die waarin deze wet is bekendgemaakt in het Belgisch Staatsblad."},{"id":"e34","sourceId":"economic-growth-social-cohesion-act-2018-03-26","passageId":"p-6b5533515547a569f75a1064","quote":"Publicatie: 30 maart 2018"},{"id":"e35","sourceId":"employment-contracts-act-1978","passageId":"p-c31e1b75796fc2a909e390ed","quote":"- zes weken wat de werknemers betreft die tussen zes maanden en minder dan negen maanden"},{"id":"e36","sourceId":"employment-contracts-act-1978","passageId":"p-c31e1b75796fc2a909e390ed","quote":"- zeven weken wat de werknemers betreft die tussen negen maanden en minder dan twaalf maanden"},{"id":"e37","sourceId":"employment-contracts-act-1978","passageId":"p-c31e1b75796fc2a909e390ed","quote":"- acht weken wat de werknemers betreft die tussen twaalf maanden en minder dan vijftien maanden"},{"id":"e38","sourceId":"employment-contracts-act-1978","passageId":"p-c31e1b75796fc2a909e390ed","quote":"- negen weken wat de werknemers betreft die tussen vijftien maanden en minder dan achttien maanden"},{"id":"e39","sourceId":"employment-contracts-act-1978","passageId":"p-c31e1b75796fc2a909e390ed","quote":"- tien weken wat de werknemers betreft die tussen achttien maanden en minder dan eenentwintig maanden"},{"id":"e40","sourceId":"employment-contracts-act-1978","passageId":"p-c31e1b75796fc2a909e390ed","quote":"- elf weken wat de werknemers betreft die tussen eenentwintig maanden en minder dan vierentwintig maanden"},{"id":"e41","sourceId":"employment-contracts-act-1978","passageId":"p-c31e1b75796fc2a909e390ed","quote":"- twaalf weken wat de werknemers betreft die tussen twee jaar en minder dan drie jaar"},{"id":"e42","sourceId":"employment-contracts-act-1978","passageId":"p-c31e1b75796fc2a909e390ed","quote":"- dertien weken wat de werknemers betreft die tussen drie jaar en minder dan vier jaar"},{"id":"e43","sourceId":"employment-contracts-act-1978","passageId":"p-c31e1b75796fc2a909e390ed","quote":"wordt de opzeggingstermijn verder opgebouwd met twee weken per begonnen jaar"},{"id":"e44","sourceId":"employment-contracts-act-1978","passageId":"p-c31e1b75796fc2a909e390ed","quote":"n week wat de werknemers betreft die minder dan zes maanden"},{"id":"e45","sourceId":"employment-contracts-act-1978","passageId":"p-c31e1b75796fc2a909e390ed","quote":"- drie weken wat de werknemers betreft die tussen zes maanden en minder dan twaalf maanden"},{"id":"e46","sourceId":"employment-contracts-act-1978","passageId":"p-c31e1b75796fc2a909e390ed","quote":"- vier weken wat de werknemers betreft die tussen twaalf maanden en minder dan achttien maanden"},{"id":"e47","sourceId":"employment-contracts-act-1978","passageId":"p-c31e1b75796fc2a909e390ed","quote":"- vijf weken wat de werknemers betreft die tussen achttien maanden en minder dan vierentwintig maanden"},{"id":"e48","sourceId":"employment-contracts-act-1978","passageId":"p-338c65a89b82c464c2010fef","quote":"- zes weken wat de werknemers betreft die tussen twee jaar en minder dan vier jaar"},{"id":"e49","sourceId":"employment-contracts-act-1978","passageId":"p-338c65a89b82c464c2010fef","quote":"- zeven weken wat de werknemers betreft die tussen vier jaar en minder dan vijf jaar"},{"id":"e50","sourceId":"employment-contracts-act-1978","passageId":"p-338c65a89b82c464c2010fef","quote":"- negen weken wat de werknemers betreft die tussen vijf jaar en minder dan zes jaar"},{"id":"e51","sourceId":"employment-contracts-act-1978","passageId":"p-338c65a89b82c464c2010fef","quote":"- tien weken wat de werknemers betreft die tussen zes jaar en minder dan zeven jaar"},{"id":"e52","sourceId":"employment-contracts-act-1978","passageId":"p-338c65a89b82c464c2010fef","quote":"- twaalf weken wat de werknemers betreft die tussen zeven jaar en minder dan acht jaar"},{"id":"e53","sourceId":"employment-contracts-act-1978","passageId":"p-338c65a89b82c464c2010fef","quote":"- dertien weken wat de werknemers betreft die acht jaar of meer"},{"id":"e54","sourceId":"employment-contracts-act-1978","passageId":"p-e61844f8077ddb2905fab5e4","quote":"Indien het ontslag gegeven wordt om aan de voor onbepaalde tijd gesloten arbeidsovereenkomst een einde te maken vanaf de eerste dag van de maand volgend op de maand waarin de werknemer de wettelijke pensioenleeftijd bereikt, bedraagt de opzeggingstermijn maximaal zesentwintig weken wanneer het ontslag van de werkgever uitgaat."},{"id":"e55","sourceId":"employment-contracts-act-1978","passageId":"p-e61844f8077ddb2905fab5e4","quote":"(1)<Ingevoegd bij W 2013-12-26/08, art. 7, 080; Inwerkingtreding : 01-01-2014>"},{"id":"e56","sourceId":"employment-contracts-act-1978","passageId":"p-08d8ea4057b8711c0d292ae6","quote":"heeft de werknemer het recht de overeenkomst zonder opzegging te"},{"id":"e57","sourceId":"employment-contracts-act-1978","passageId":"p-08d8ea4057b8711c0d292ae6","quote":"Als de in het artikel 50 bedoelde schorsing"},{"id":"e58","sourceId":"employment-contracts-act-1978","passageId":"p-08d8ea4057b8711c0d292ae6","quote":"maand overschrijdt, heeft de werknemer hetzelfde recht."},{"id":"e59","sourceId":"employment-contracts-act-1978","passageId":"p-8dc2df2af5f63adea9f49d6b","quote":"Als de overeenkomst is gesloten voor een bepaalde tijd van minder dan drie maanden of voor een duidelijk omschreven werk waarvan de uitvoering normaal een tewerkstelling van minder dan drie maanden vergt, mag de werkgever, bij arbeidsongeschiktheid wegens ziekte of ongeval die meer dan zeven dagen duurt"},{"id":"e60","sourceId":"employment-contracts-act-1978","passageId":"p-338c65a89b82c464c2010fef","quote":"De werknemer die door zijn werkgever werd ontslagen door middel van een opzeggingstermijn, kan aan de overeenkomst een einde maken mits een verkorte opzeggingstermijn wanneer hij een andere dienstbetrekking heeft gevonden."},{"id":"e61","sourceId":"employment-contracts-act-1978","passageId":"p-338c65a89b82c464c2010fef","quote":"week wat de werknemer betreft die minder dan zes maanden"},{"id":"e62","sourceId":"employment-contracts-act-1978","passageId":"p-338c65a89b82c464c2010fef","quote":"- drie weken wat de werknemer betreft die tussen zes maanden en minder dan een jaar"},{"id":"e63","sourceId":"employment-contracts-act-1978","passageId":"p-338c65a89b82c464c2010fef","quote":"- vier weken wat de werknemer betreft die een jaar of meer"},{"id":"e64","sourceId":"employment-contracts-act-1978","passageId":"p-338c65a89b82c464c2010fef","quote":"(6)<W 2026-06-03/04, art. 4, 120; Inwerkingtreding : 01-08-2026>"},{"id":"e65","sourceId":"employment-contracts-act-1978","passageId":"p-39beb5ef41a41f434b5ce2b0","quote":"De opzeggingstermijn die de werknemer moet naleven, wordt verkort tot zeven dagen in het kader van wedertewerkstellingsprogramma's bedoeld in artikel 6,"},{"id":"e66","sourceId":"employment-contracts-act-1978","passageId":"p-48db36317e5d7756c02bcdec","quote":"De opzeggingstermijnen worden berekend met inachtneming van de verworven anci"},{"id":"e67","sourceId":"employment-contracts-act-1978","passageId":"p-48db36317e5d7756c02bcdec","quote":"wordt verstaan de periode gedurende dewelke de werknemer ononderbroken in dienst is gebleven van dezelfde onderneming."},{"id":"e68","sourceId":"employment-contracts-act-1978","passageId":"p-48db36317e5d7756c02bcdec","quote":"Wanneer de opzegging wordt gegeven door de werkgever, komt bovendien de vroegere periode van tewerkstelling, die een werknemer als uitzendkracht heeft verricht bij de werkgever in de hoedanigheid van gebruiker, in aanmerking voor de berekening van de anci"},{"id":"e69","sourceId":"employment-contracts-act-1978","passageId":"p-48db36317e5d7756c02bcdec","quote":"voor zover de aanwerving volgt op de periode van uitzendarbeid en de functie uitgeoefend bij de werkgever identiek is aan deze die als uitzendkracht werd uitgeoefend. Elke periode van inactiviteit van zeven dagen of minder geldt als een periode van tewerkstelling als uitzendkracht."},{"id":"e70","sourceId":"employment-contracts-act-1978","passageId":"p-17175eab05756527b42e3ac6","quote":"Wanneer de duur van de verbintenis ��n maand niet overschrijdt, bedraagt de opzeggingstermijn welke door de werkgever moet in acht genomen worden drie dagen en diegene die moet in acht genomen worden door de student ��n dag. Deze termijnen zijn respectievelijk zeven en drie dagen wanneer de duur van de verbintenis ��n maand overschrijdt."},{"id":"e71","sourceId":"employment-contracts-act-1978","passageId":"p-c275dc6a28bdc368696469ea","quote":"De eerste drie arbeidsdagen worden als proeftijd beschouwd."},{"id":"e72","sourceId":"employment-contracts-act-1978","passageId":"p-c275dc6a28bdc368696469ea","quote":"zonder opzegging noch vergoeding"},{"id":"e73","sourceId":"employment-contracts-act-1978","passageId":"p-de9dc74577365114457ab1a0","quote":"dan gelden voor de werkgever inzake deze overeenkomst dezelfde voorwaarden als voor de arbeidsovereenkomst voor onbepaalde tijd"},{"id":"e74","sourceId":"employment-contracts-act-1978","passageId":"p-d4d34dbfd942098e8af3e421","quote":"tijdens de eerste helft van de overeengekomen duurtijd en zonder dat de periode waarin opzegging mogelijk is zes maanden kan overschrijden, mits naleving van de opzeggingstermijnen bepaald in artikel 37/2."},{"id":"e75","sourceId":"employment-contracts-act-1978","passageId":"p-d4d34dbfd942098e8af3e421","quote":"slechts worden toegepast op de eerste overeenkomst die de partijen hebben gesloten."},{"id":"e76","sourceId":"employment-contracts-act-1978","passageId":"p-b909ef42984111f801179c22","quote":"kan in dienst worden genomen onder voorwaarden die afwijken van deze wet, wat de duur van de overeenkomst en de opzeggingstermijn betreft."},{"id":"e77","sourceId":"employment-contracts-act-1978","passageId":"p-b909ef42984111f801179c22","quote":"moeten schriftelijk voor elke werknemer afzonderlijk worden vastgesteld uiterlijk op het tijdstip waarop deze werknemer in dienst treedt."},{"id":"e78","sourceId":"employment-contracts-act-1978","passageId":"p-13374d765bda058856fcebb7","quote":"Elke partij kan de overeenkomst zonder opzegging of"},{"id":"e79","sourceId":"employment-contracts-act-1978","passageId":"p-13374d765bda058856fcebb7","quote":"om een dringende reden die aan het oordeel van de rechter wordt overgelaten"}],"actor":{"text":"Employer or employee giving notice, except under a student contract (see the exceptions).","evidenceIds":["e1","e6","e70"]},"action":{"text":"Subject to the exceptions below, must observe the art. 37/2 notice period based on seniority: employer notice from one week (< 6 months) rising stepwise to 15 weeks (4-5 years), then +3 weeks per started year, +2 from 20 years, +1 from 21 years; employee notice on a shorter separate scale.","evidenceIds":["e1","e2","e3","e6","e70"]},"conditions":[{"text":"Seniority is the period in which the worker stayed in the service of the same undertaking without interruption, taken at the moment the notice period starts. For notice by the employer, earlier work as an agency worker at that employer also counts, up to one year, if the recruitment follows that period and the function is identical; an inactive period of seven days or less counts as agency work (art. 37/4).","evidenceIds":["e66","e67","e68","e69"]}],"exceptions":[{"text":"A worker who was dismissed with notice and has found other employment may end the contract with a shorter notice: one week under 6 months of seniority, three weeks from 6 months to under 1 year, four weeks from 1 year (art. 37/2, § 3; these rows as amended with effect from 1 August 2026).","evidenceIds":["e60","e61","e62","e63","e64"]},{"text":"The notice the worker must observe is shortened to seven days within the re-employment programmes referred to in art. 6, § 1, IX, 2° of the Special Act of 8 August 1980 (art. 37/5).","evidenceIds":["e65"]},{"text":"Employer notice is at most 26 weeks when it is given to end a contract of indefinite duration from the first day of the month after the month in which the worker reaches the statutory pension age (art. 37/6, in force 1 January 2014).","evidenceIds":["e54","e55"]},{"text":"The worker may end the contract without notice during the periods of full suspension or partial work under arts. 51 and 77/4, and when a suspension under art. 50 lasts more than one month (art. 37/7, § 1). For a contract for a fixed term or a clearly defined work of less than three months, the employer may end it without compensation when incapacity through illness or accident lasts more than seven days, once the notice period of art. 40, § 2, first paragraph, has passed (art. 37/9).","evidenceIds":["e56","e57","e58","e59"]},{"text":"Workers whose employment contract began before 1 January 2014 (Act of 26 December 2013, arts. 67 to 69, as the text reads since 28 October 2023): on dismissal by the employer the notice period is the sum of two parts. Part one is calculated on the uninterrupted seniority acquired on 31 December 2013 under the statutory, regulatory and collectively agreed rules of that date; part two on the seniority acquired from 1 January 2014 under the rules in force when notice is given, that is the art. 37/2 scale.","evidenceIds":["e22","e23","e24","e25"]},{"text":"Student contracts (title VII of the Act) do not follow the art. 37/2 scale. Where the engagement does not exceed one month, the notice is three days for the employer and one day for the student; where it exceeds one month, seven days for the employer and three days for the student (art. 130). During the first three working days, a trial period, either party may end the contract without notice or compensation (art. 127). Where there is no written contract under art. 123, or it lacks the start and end dates or the work schedule, the employer is bound by the conditions of an open-ended contract (art. 126). Details are in lk-d669b23c-e04d-46f2-95a1-aca2c01fd825.","evidenceIds":["e70","e71","e72","e73"]},{"text":"Contracts for a fixed term or a clearly defined work can be ended with art. 37/2 notice only during the first half of the agreed term and for at most six months, and only the first of successive contracts (art. 40, §§ 2 and 3); afterwards ending the contract early without urgent reason costs an indemnity (see lk-2e634006-dfbf-4305-a627-793dff04b422).","evidenceIds":["e74","e75"]},{"text":"Replacement contracts (for a worker whose contract is suspended for a reason other than lack of work for economic reasons, bad weather, strike or lock-out) may set a notice period that departs from the Act, if the reason, the identity of the replaced worker and the conditions are put in writing at the latest when the replacement starts (art. 11ter, § 1; see lk-4a87503f-a2c6-45c5-a806-049693287cd9).","evidenceIds":["e76","e77"]},{"text":"Urgent reason: either party may end the contract without notice, or before the notice period has run out, for an urgent reason, which the court assesses (art. 35, with its three-working-day limits).","evidenceIds":["e78","e79"]}],"timing":[{"text":"For contracts whose performance starts from 1 June 2026: 52 weeks for 17 or more years of seniority, without further build-up.","evidenceIds":["e4","e5","e7"]},{"text":"The employer scale of § 1 and the employee scale of § 2 as archived carry amendment markers 4 and 5: Act of 3 June 2026, arts. 2 and 3, in force 1 August 2026. § 1/1 (52-week cap) carries marker 3: Act of 18 May 2026, art. 24, in force 1 June 2026.","evidenceIds":["e8","e9","e7"]},{"text":"Transitional rule of the Act of 3 June 2026 (art. 5): the notice periods that its changes introduce for workers with less than six months of seniority apply only to employment contracts whose performance, as agreed by employer and worker, starts from the date the Act enters into force. The Act was published on 15 June 2026 and enters into force on the first day of the second month after publication (art. 6), which Justel records as 1 August 2026. For contracts whose performance started before 1 August 2026, notice with less than six months of seniority therefore still follows the wording that applied before that date, whenever the notice is given: for employer notice the wording of the Act of 26 March 2018 and for employee notice the wording of the Act of 26 December 2013 (both in the next entry).","evidenceIds":["e10","e11","e12","e13","e14"]},{"text":"Earlier wording below six months of seniority: art. 37/2 as inserted by art. 3 of the Act of 26 December 2013 (in force 1 January 2014) set employer notice at two weeks under three months and four weeks from three to under six months, and employee notice at one week under three months and two weeks from three to under six months. The employee scale of § 2 kept that wording until the Act of 3 June 2026 replaced it. The first paragraph of § 1 (employer scale) was replaced in between by art. 2 of the Act of 26 March 2018 on the strengthening of economic growth and social cohesion: one week under three months of seniority, three weeks from three to under four months, four weeks from four to under five months and five weeks from five to under six months; from six months upwards its rows repeat the 2013 rows (six weeks from six to under nine months, up to fifteen weeks from four to under five years). That section of the Act entered into force on the first day of the second month after the month of publication (art. 4; published 30 March 2018, so 1 May 2018, as Justel also records), and notices notified before that date keep all their effects (art. 3): the 2018 employer rows apply by the date of the notice, to notices given from 1 May 2018. They remain the employer rows below six months for contracts whose performance started before 1 August 2026. From six months of seniority upwards the 2013 rows, the 2018 rows and the rows in force from 1 August 2026 are the same.","evidenceIds":["e15","e16","e17","e18","e19","e20","e21","e26","e27","e28","e29","e30","e31","e32","e33","e34"]}],"quantities":[{"text":"Employer notice (§ 1): 1 week under 6 months of seniority; 6 weeks from 6 to under 9 months; 7 from 9 to under 12 months; 8 from 12 to under 15 months; 9 from 15 to under 18 months; 10 from 18 to under 21 months; 11 from 21 to under 24 months; 12 from 2 to under 3 years; 13 from 3 to under 4 years; 15 from 4 to under 5 years; from 5 years 3 more weeks per started year, from 20 years 2 more, from 21 years 1 more.","evidenceIds":["e1","e44","e35","e36","e37","e38","e39","e40","e41","e42","e43","e2","e3"]},{"text":"Employee notice (§ 2): 1 week under 6 months of seniority; 3 weeks from 6 to under 12 months; 4 from 12 to under 18 months; 5 from 18 to under 24 months; 6 from 2 to under 4 years; 7 from 4 to under 5 years; 9 from 5 to under 6 years; 10 from 6 to under 7 years; 12 from 7 to under 8 years; 13 from 8 years.","evidenceIds":["e6","e44","e45","e46","e47","e48","e49","e50","e51","e52","e53"]}],"limitations":["Research package rq-c40633f1c74f5c00fb08d289bf0d25dd; reading of the archived Justel consolidated text of the Act of 3 July 1978 on employment contracts (law), text updated to 15 June 2026.","Amendments after 15 June 2026, implementing royal decrees, sector agreements, current applicability and effective period are unverified except where the footnoted entry-into-force dates are quoted.","Arts. 37/1 and 37/3 were not read for this record. The wording of art. 37/2, § 3 before 1 August 2026 is not recorded. Arts. 37/6 to 37/9 were read: 37/6, 37/7, § 1, and 37/9 are stated as exceptions; art. 37/7, § 2 (whether notice runs during a suspension) and art. 37/8 (compensation when the employer ends the contract during incapacity that began after notice) do not change the length of the notice period. Art. 37/11 lets notice be shortened to at least 26 weeks for unemployment with company supplement in a recognised undertaking in difficulties or restructuring; its conditions are set by royal decree and are not described here.","No executable rule; the conditions and exceptions stated are not necessarily complete.","Change 2026-12-08: added the entry-into-force footnotes from neighbouring passage p-338c65a89b82c464c2010fef (same article). The scales described here are the wording in force from 1 August 2026 (one week below six months of seniority); the scales that applied before that date and the Act of 3 June 2026 with its transitional rules (which notices or contracts the new scales apply to) were not found in the archive. Do not apply these figures to notices given before 1 August 2026 without reading that Act. The Act of 18 May 2026 is archived as source labour-act-2026-05-18 (art. 24, passage p-a0babd7ba82737b2e2054fbc) and matches § 1/1. The rest of the employee scale (up to thirteen weeks from eight years) and the § 3 counter-notice are in p-338c65a89b82c464c2010fef.","Update 2026-12-09: the Act of 3 June 2026 (notice-periods-act-2026-06-03) and the Act of 26 December 2013 (unified-status-act-2013-12-26, Justel consolidated text updated to 23 November 2023) are now archived and were read. They settle the point left open on 8 December: the Act of 3 June 2026 changes only the rows below six months of seniority (art. 37/2 § 1 first paragraph, § 2 and § 3 third paragraph: one week), and its art. 5 limits the new rows to contracts whose performance starts from 1 August 2026, not to notices given from that date. So the one-week figures in this proposition must not be applied to a contract that started before 1 August 2026. Two timing entries and one exception (two-part calculation for contracts from before 2014) were added with quotes. Still open: [settled by the second update of 2026-12-09 below] the Act of 26 March 2018 is not archived, so the employer periods below six months that apply to contracts started between 1 May 2018 and 31 July 2026 cannot be read from the archive (only the 2014 wording and the wording from 1 August 2026 can); whether art. 5 also keeps the old § 3 counter-notice rows for older contracts follows from its wording ('the changes provided by this Act') but was not tested against the parliamentary documents. Not described here: art. 68, third paragraph (white-collar workers earning more than EUR 32,254 on 31 December 2013); art. 70 of the Act of 26 December 2013, which set shorter periods until 31 December 2017 for sectors whose notice periods had been fixed by royal decree, with a § 4 for workers on temporary and mobile work sites that the Constitutional Court annulled (judgment no. 116/2015, effects kept until 31 December 2017, according to Justel's note); art. 37/3 (no derogation by sector agreement).","Update 2026-12-09 (second): the Act of 26 March 2018 on the strengthening of economic growth and social cohesion is now archived (economic-growth-social-cohesion-act-2018-03-26, Justel Dutch text updated to 10 November 2022) and its title 2, chapter 1, section 1 (arts. 2 to 4, 'Wijziging opzeggingstermijnen') was read. It settles the point left open earlier that day: art. 2 replaced only the first paragraph of art. 37/2 § 1 (employer notice) and changed only the rows below six months of seniority, to one, three, four and five weeks (under three months, three to under four, four to under five, five to under six months); the section entered into force on 1 May 2018 (art. 4, publication of 30 March 2018) and applies by the date of the notice, since art. 3 only preserves notices notified before that date. The earlier statement that these periods 'cannot be read from the archive' is superseded, and its framing by contract start date was imprecise for the 2018 change: the 2018 rows applied to every employer notice given from 1 May 2018, whatever the start date of the contract, and since 1 August 2026 they continue to apply only to contracts whose performance started before that date (art. 5 of the Act of 3 June 2026). The timing entry on the earlier wording was corrected with quotes. The header date of the Act in Justel (9 April 2018) is the general commencement, not that of this section. Still open: the two-part calculation for contracts from before 2014 and the points listed as not described in the first update of 9 December are unchanged; the other sections of the 2018 Act were not read for this proposition.","Update 2026-12-10: two PC 124 notice decrees are now archived. The royal decree of 10 December 2012 (pc124-notice-periods-royal-decree-2012-12-10, in force 1 January 2013, based on arts. 61, § 1 and 64 of the Employment Contracts Act) set employer notice for PC 124 manual workers to whom the former art. 65/1 applied at four working days (under six months of seniority), sixteen days (six months to under three years), thirty-two days (three to under twenty years) and sixty-four days (twenty years or more), art. 3, passage p-29227defb532b364e6fda99e. The royal decree of 2 June 2013 (pc124-notice-periods-royal-decree-2013-06-02) only repeals art. 3 of the royal decree of 13 January 1982 for PC 124 from 27 June 2013; the 1982 decree itself is not archived. No claim is added: whether and how these sector periods form part one of the two-part calculation for PC 124 manual workers hired before 2014 (together with art. 70 of the Act of 26 December 2013, still not described here) is a legal judgement outside this proposition, which states the general art. 37/2 scale. Do not compute a PC 124 part one from this proposition.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from economic-growth-social-cohesion-act-2018-03-26 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: the 26-week maximum from the statutory pension age (art. 37/6) and the derogations of arts. 37/7 and 37/9 were added, and all rows of both scales are stated."]}
```

## lk-1bfd87fe-7b67-436b-8c60-d93733da988d

- inputSha256: `25dd70390eaf1eafd349091814fc513f25fa96bdec14c533ce880b3b573196fe`
- dependencyDigests: `{}`
- passages: circular-2024-c-88/p-d27fdf22af37700d64270665 (context), circular-2024-c-88/p-6dec674ddf54dd15530b4453 (cited), circular-2024-c-88/p-de8450766563a41f3df0231a (context), judicial-code-part-5-seizure-1967/p-4a1cfe32fbc709e52ef3c59d (context), judicial-code-part-5-seizure-1967/p-a6f2804a015898004e0124fe (cited), judicial-code-part-5-seizure-1967/p-714c3087d9d05bc27e035e78 (context), judicial-code-part-5-seizure-1967/p-ea3a503e609f19841ab32620 (context), judicial-code-part-5-seizure-1967/p-968afc9bcc06a47fb3e40ceb (cited), judicial-code-part-5-seizure-1967/p-0fadd5916d96008c3ec0dd8d (context), judicial-code-part-5-seizure-1967/p-a382efc5f2bbe466a19fedac (context), judicial-code-part-5-seizure-1967/p-909881aa5c4c86e7ca8eabb9 (cited), judicial-code-part-5-seizure-1967/p-26e1b88d6bcb31a794dc8db1 (context), judicial-code-part-5-seizure-1967/p-360138e10449a51d10bfe325 (context), judicial-code-part-5-seizure-1967/p-74941d99224006d7d4dc1895 (cited), judicial-code-part-5-seizure-1967/p-e7aab21dcedf02984885f3e1 (context), recovery-code-art-21/p-ea76e0925be59c83d5e82771 (context), recovery-code-art-21/p-867cfde659a837b390bcbae5 (cited), recovery-code-art-21/p-bdb381f59f30ae3dec986e7e (context), economic-law-code-2013/p-ac5052ec792e7bd776aec4c0 (context), economic-law-code-2013/p-2bac61191c9b3cdb73c6e6fd (cited), economic-law-code-2013/p-10aac9517e60cb5170fa8019 (cited), economic-law-code-2013/p-33d2d43eccade4864c63f061 (context), economic-law-code-2013/p-a6a2e37d83de1d98a0e2d32b (context), economic-law-code-2013/p-e6b58a772c6c2b3517057ca2 (cited), economic-law-code-2013/p-9cf52b22f2baeb0d509639bd (context), economic-law-code-2013/p-19ee32343bde835dead3952d (context), economic-law-code-2013/p-e66f3c187208becbf03be632 (cited), economic-law-code-2013/p-68485e6c6d3f4455c667a417 (context), economic-law-code-2013/p-3483944cf247ce5853127409 (cited), economic-law-code-2013/p-cda55cbe9b1d4f85d02fca9f (context)

```json
{"schemaVersion":"1.1.0","id":"lk-1bfd87fe-7b67-436b-8c60-d93733da988d","kind":"obligation","title":"Circular: simplified third-party garnishment by registered letter; garnishee declaration within 15 days and payment over to the receiver (wages only up to the attachable part; no payment over while a collective debt settlement, judicial reorganisation or bankruptcy suspends the garnishment)","actor":{"text":"Third party garnishee (derde-beslagene) holding sums owed to a debtor or co-debtor, for example an employer owing wages or a principal owing a contractor.","evidenceIds":["e1"]},"action":{"text":"Must not release the garnished sums from the moment the garnishment takes effect; must make a garnishee declaration to the receiver and the debtor; must pay the sums over to the receiver against a copy of the notification to the debtor, subject to the conditions and exceptions below (for wages only the attachable part).","evidenceIds":["e2","e3","e4","e12"]},"conditions":[{"text":"Garnishment takes effect when the document is handed to the addressee (or on electronic acknowledgement where laid electronically).","evidenceIds":["e6"]},{"text":"Payment over is due only where the garnishee's own debt to the debtor is certain and due, and in accordance with its declaration (Judicial Code, art. 1543, applied by art. 21, § 5 of the Recovery Code).","evidenceIds":["e15","e16"]}],"exceptions":[{"text":"Where the garnishee cannot pay over because the debtor or co-debtor opposes the simplified garnishment, the garnishee disputes its debt to the debtor or co-debtor, another creditor has earlier opposed or garnished the sums or items, or items must be realised, the receiver must proceed by ordinary bailiff garnishment within one month from the posting of the opposition or of the garnishee declaration; the simplified garnishment then keeps its conservatory effect and the garnished sums and items remain unavailable.","evidenceIds":["e5","e7","e8","e9","e10"]},{"text":"Wages (Judicial Code, arts. 1409 to 1412): an employer may not withhold and pay over the whole wage. The net monthly wage up to a protected amount cannot be seized at all, the next slices only in part and only the part above the highest amount without limit; the remainder is paid to the worker. The slices, the indexed amounts, the reduction per dependent child and the exceptions, mainly for maintenance, are in lk-7df35a1d-3368-4b4a-a707-5ecb639d1ac4.","evidenceIds":["e17","e12"]},{"text":"Collective debt settlement of the debtor, for example a worker (Judicial Code, arts. 1675/7 and 1675/9): once the request is declared admissible, all means of enforcement to obtain payment of a sum of money are suspended, also seizures made before; those keep only their conservatory effect. This runs from the day after the notice of collective debt settlement is drawn up (art. 1675/7, § 6). The court registry notifies the debtor's own debtors concerned, such as the employer; from receipt every payment goes into the account that the debt mediator has opened for this, not to the receiver.","evidenceIds":["e11","e13","e14","e18"]},{"text":"Judicial reorganisation or bankruptcy of the debtor, for example a contractor (Code of Economic Law, book XX). During the suspension of a judicial reorganisation no means of enforcement may be continued or used for claims in the suspension, and earlier seizures keep only their conservatory character (arts. XX.50 and XX.51, § 1). After a bankruptcy judgment the seizures made before it are suspended, enforcement can continue only against the bankruptcy trustees, and payments made to the bankrupt cannot be relied on against the estate (arts. XX.110, § 2, XX.118 and XX.120, § 1).","evidenceIds":["e19","e20","e21","e22","e23"]}],"timing":[{"text":"Garnishee declaration within 15 days of the garnishment; payment over at the earliest 2 days after expiry of the 15-day opposition period of the debtor, unless an exception below prevents it.","evidenceIds":["e3","e4"]},{"text":"Debtor opposition within 15 days from posting of the notification.","evidenceIds":["e5"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Source is FOD Financiën circular 2024/C/88 of 23.12.2024 (replacing circular 2024/C/11): administrative guidance of the General Administration for Collection and Recovery, not law. It paraphrases the Code on amicable and forced recovery of fiscal and non-fiscal claims (WMGI, law of 13 April 2019), here art. 21, and its royal decree; check their current consolidated versions before any reliance.","Recorded effective period of the archived circular is unknown; current force, later amendments and replacement by a newer circular are unverified.","The passage of the circular does not mention the limits on the garnishment of wages, a collective debt settlement, a judicial reorganisation or a bankruptcy; the exceptions on these points rest on the Judicial Code and the Code of Economic Law. The example actors (employer, principal) are a research reading, not stated in the passage. Flie does not process garnishments.","Statutory basis: recovery-code-art-21 (FisconetPlus; in force 1 January 2020 according to its note, p-f20f9d75b088bcf538055aa0) § 1 lets the receiver lay an executory garnishment with a third party by registered letter, effective from the handing of the document to the addressee (p-7bf625a65f7affbf6103eb11); § 3 requires notice to the debtor or co-debtor by registered letter, gives the debtor or co-debtor 15 days from posting to oppose, and, where the garnishment concerns income within arts. 1409, §§ 1 and 1bis, and 1410 of the Judicial Code, requires the notice to include, on pain of nullity, the dependent-child declaration form of art. 1409ter (p-dc965d9cdb4dcb31f4c13287), which refers to that income but does not itself say that the limits apply (art. 1409 does that in general terms); § 5 applies Judicial Code arts. 1539, 1540, 1542, first and second paragraphs, and 1543, with payment over into the receiver's hands (p-867cfde659a837b390bcbae5). Art. 21 does not itself state the 15-day period for the garnishee declaration; it follows from the Judicial Code articles that § 5 applies: art. 1539, fourth paragraph, applies arts. 1452 to 1455 (judicial-code-part-5-seizure-1967 p-4911d46653085f38af8a1eb3), art. 1452 requires the declaration within fifteen days of the garnishment (p-deea7e6cdd3102e45e10ec94), and art. 1543 requires payment over at the earliest two days after the fifteen days counted from the notice to the debtor (p-74941d99224006d7d4dc1895); Justel consolidation, current force not certified. This matches the circular. The archived text shows future wording ('Toekomstig recht') from the Act of 26 January 2021, given as in force on 1 January 2025, and the Act of 12 May 2024, in force 1 January 2028, notably on garnishment through a secured electronic platform (p-f20f9d75b088bcf538055aa0, p-3a9ce814d42eee873cb294eb); which wording applies on a given date is not certified. Flie does not process garnishments. Current force not certified.","The archived articles on judicial reorganisation and bankruptcy do not say what a garnishee must do with sums that were already garnished but not yet paid over when the suspension or the bankruptcy begins; this is UNKNOWN here.","The exception on payments that cannot be made lists the circular's four grounds, with the one-month period for the bailiff garnishment and the conservatory effect of the simplified garnishment (p-6dec674ddf54dd15530b4453)."],"jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"circular-2024-c-88","passageId":"p-6dec674ddf54dd15530b4453","quote":"Ongeacht de aard van de fiscale en niet-fiscale schuldvorderingen, kan de ontvanger (de beslaglegger) bij aangetekende zending, uitvoerend beslag onder derden (de derde-beslagene) leggen op de aan de schuldenaar of de medeschuldenaar (de beslagene) verschuldigde of toebehorende sommen en zaken"},{"id":"e2","sourceId":"circular-2024-c-88","passageId":"p-6dec674ddf54dd15530b4453","quote":"Vanaf dat ogenblik zijn de sommen en zaken die in beslag zijn genomen in handen van de derde-beslagene onbeschikbaar en mag hij ze niet meer uit handen geven."},{"id":"e3","sourceId":"circular-2024-c-88","passageId":"p-6dec674ddf54dd15530b4453","quote":"- de derde-beslagene moet zijn verklaring van derde-beslagene in principe bij aangetekende zending (of afgifte tegen ontvangstbewijs) doen aan de beslagleggende ontvanger en aan de beslagen schuldenaar/medeschuldenaar binnen 15 dagen vanaf het beslag."},{"id":"e4","sourceId":"circular-2024-c-88","passageId":"p-6dec674ddf54dd15530b4453","quote":"- de derde-beslagene is ertoe gehouden – ten vroegste 2 dagen na het verstrijken van de termijn van 15 dagen voor het verzet van de beslagen schuldenaar/medeschuldenaar – afgifte te doen in handen van de ontvanger op overlegging van een afschrift van de aanzegging van het beslag aan de beslagen schuldenaar/medeschuldenaar (= tegenaanzegging)."},{"id":"e5","sourceId":"circular-2024-c-88","passageId":"p-6dec674ddf54dd15530b4453","quote":"- de schuldenaar/medeschuldenaar kan tegen het beslag bij aangetekende zending verzet aantekenen bij de ontvanger binnen de 15 dagen vanaf de afgifte bij bpost"},{"id":"e6","sourceId":"circular-2024-c-88","passageId":"p-6dec674ddf54dd15530b4453","quote":"Het beslag heeft uitwerking vanaf de overhandiging van het stuk aan de geadresseerde."},{"id":"e7","sourceId":"circular-2024-c-88","passageId":"p-6dec674ddf54dd15530b4453","quote":"geen afgifte kan doen, moet de ontvanger doen overgaan tot een gemeenrechtelijk uitvoerend beslag onder derden bij gerechtsdeurwaardersexploot"},{"id":"e8","sourceId":"circular-2024-c-88","passageId":"p-6dec674ddf54dd15530b4453","quote":"(verzet van de schuldenaar/medeschuldenaar tegen het vereenvoudigd derdenbeslag, betwisting door de derde-beslagene van zijn schuld tegenover de schuldenaar/medeschuldenaar, eerder verzet of beslag onder derden door een andere schuldeiser op de sommen en zaken, zaken die moeten te gelde worden gemaakt)"},{"id":"e9","sourceId":"circular-2024-c-88","passageId":"p-6dec674ddf54dd15530b4453","quote":"binnen de termijn van een maand te rekenen vanaf de afgifte bij bpost van het verzet van de schuldenaar/medeschuldenaar of van de verklaring van derde-beslagene"},{"id":"e10","sourceId":"circular-2024-c-88","passageId":"p-6dec674ddf54dd15530b4453","quote":"In dat geval behoudt het vereenvoudigd derdenbeslag van de ontvanger zijn bewarend effect en blijft de onbeschikbaarheid van de beslagen sommen en zaken voortduren."},{"id":"e11","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-a6f2804a015898004e0124fe","quote":"Alle middelen van tenuitvoerlegging die strekken tot de betaling van een geldsom worden geschorst. Hetzelfde geldt voor de beslagen die vóór de beschikking van toelaatbaarheid gelegd werden."},{"id":"e13","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-a6f2804a015898004e0124fe","quote":"De gevolgen van de beschikking van toelaatbaarheid vangen aan de eerste dag die volgt op het opmaken van het bericht van collectieve schuldenregeling"},{"id":"e14","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-968afc9bcc06a47fb3e40ceb","quote":"Zij worden ervan op de hoogte gebracht dat iedere betaling, vanaf ontvangst van de beschikking, op een door de schuldbemiddelaar daartoe geopende rekening moet worden gestort"},{"id":"e12","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-909881aa5c4c86e7ca8eabb9","quote":"per kalendermaand niet te boven gaat, is niet vatbaar voor overdracht of beslag."},{"id":"e15","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-74941d99224006d7d4dc1895","quote":"is de derde beslagene wiens schuld vaststaande en eisbaar is, ertoe gehouden, overeenkomstig zijn verklaring"},{"id":"e16","sourceId":"recovery-code-art-21","passageId":"p-867cfde659a837b390bcbae5","quote":"zijn op dit beslag onder derden de bepalingen toepasselijk van de artikelen 1539, 1540, 1542, eerste en tweede lid en 1543 van het Gerechtelijk Wetboek"},{"id":"e17","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-909881aa5c4c86e7ca8eabb9","quote":"kunnen onbeperkt overgedragen of in beslag genomen worden voor het gedeelte van hun totaal bedrag boven"},{"id":"e18","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-a6f2804a015898004e0124fe","quote":"Deze laatste behouden evenwel hun bewarend karakter."},{"id":"e19","sourceId":"economic-law-code-2013","passageId":"p-2bac61191c9b3cdb73c6e6fd","quote":"kan voor schuldvorderingen in de opschorting geen enkel middel van tenuitvoerlegging op de roerende of onroerende goederen van de schuldenaar worden voortgezet of aangewend."},{"id":"e20","sourceId":"economic-law-code-2013","passageId":"p-10aac9517e60cb5170fa8019","quote":"De reeds eerder gelegde beslagen behouden hun bewarend karakter"},{"id":"e21","sourceId":"economic-law-code-2013","passageId":"p-e6b58a772c6c2b3517057ca2","quote":"het vonnis van faillietverklaring worden geschorst."},{"id":"e22","sourceId":"economic-law-code-2013","passageId":"p-e66f3c187208becbf03be632","quote":"een middel van tenuitvoerlegging op de roerende of onroerende goederen niet voortgezet, ingesteld of aangewend worden dan tegen de curatoren."},{"id":"e23","sourceId":"economic-law-code-2013","passageId":"p-3483944cf247ce5853127409","quote":"alle betalingen aan de gefailleerde gedaan vanaf de dag van het vonnis van faillietverklaring, kunnen niet aan de boedel worden tegengeworpen."}]}
```

## lk-2e634006-dfbf-4305-a627-793dff04b422

- inputSha256: `917b03d3e303996fcea46e34f1638fc0f6fbf88c7ed112e9eb756f5139b8ecf0`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978/p-20783b362f9a378287671cab (context), employment-contracts-act-1978/p-d4d34dbfd942098e8af3e421 (cited), employment-contracts-act-1978/p-2f9d561492d4dde211c469bc (context), employment-contracts-act-1978/p-b491d1a09e7b1a08d4fc1536 (context), employment-contracts-act-1978/p-8dc2df2af5f63adea9f49d6b (cited), employment-contracts-act-1978/p-856f01a076de808c8f0e307c (cited), employment-contracts-act-1978/p-204db68025dc91e7fa88a320 (context), employment-contracts-act-1978/p-5ddf8daf2bec52a17192db28 (context), employment-contracts-act-1978/p-80a6efc2a312b2e2dc3efff5 (cited), employment-contracts-act-1978/p-aac0d29a697e9e01706c77e5 (context), employment-contracts-act-1978/p-f219dc6de6b8fd8e22efb4ef (cited), employment-contracts-act-1978/p-17175eab05756527b42e3ac6 (cited), employment-contracts-act-1978/p-f7caadc6745767241fb03ec2 (context), employment-contracts-act-1978/p-de9dc74577365114457ab1a0 (cited), employment-contracts-act-1978/p-c275dc6a28bdc368696469ea (cited), employment-contracts-act-1978/p-c86ff20ac22c38d41a6b4147 (context), employment-contracts-act-1978/p-07d92cd5d30ad2ceba99e8f4 (context), employment-contracts-act-1978/p-e61844f8077ddb2905fab5e4 (context), employment-contracts-act-1978/p-08d8ea4057b8711c0d292ae6 (cited), employment-contracts-act-1978/p-f77167a08001748b66b18ced (context), employment-contracts-act-1978/p-b909ef42984111f801179c22 (cited), employment-contracts-act-1978/p-39e2e9df92a433190e7978c6 (context), temporary-work-act-1987/p-d048651c742be8156407bc54 (context), temporary-work-act-1987/p-3c05ae97a4d6be648e8c1bcb (cited), temporary-work-act-1987/p-eddad8ff3baf7756a324d0fa (context), labour-act-1971/p-3a095c551bbc51bfe5690552 (context), labour-act-1971/p-24b8107523ffe4cde0dd8232 (cited), labour-act-1971/p-0465b9ea7747191e34329882 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2e634006-dfbf-4305-a627-793dff04b422","kind":"obligation","title":"Early termination of fixed-term contracts: indemnity up to double the notice pay; notice allowed in the first half (max six months) of the first contract, where a party that ends without that notice owes only the pay for the notice period; student contracts have their own short notice (art. 130)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978","passageId":"p-d4d34dbfd942098e8af3e421","quote":"die gelijk is aan het bedrag van het loon dat verschuldigd is tot het bereiken van die termijn, zonder echter het dubbel te mogen overtreffen"},{"id":"e2","sourceId":"employment-contracts-act-1978","passageId":"p-d4d34dbfd942098e8af3e421","quote":"tijdens de eerste helft van de overeengekomen duurtijd en zonder dat de periode waarin opzegging mogelijk is zes maanden kan overschrijden, mits naleving van de opzeggingstermijnen bepaald in artikel 37/2."},{"id":"e3","sourceId":"employment-contracts-act-1978","passageId":"p-d4d34dbfd942098e8af3e421","quote":"slechts worden toegepast op de eerste overeenkomst die de partijen hebben gesloten."},{"id":"e4","sourceId":"employment-contracts-act-1978","passageId":"p-d4d34dbfd942098e8af3e421","quote":"<W 2013-12-26/08, art. 15, 080; Inwerkingtreding : 01-01-2014>"},{"sourceId":"employment-contracts-act-1978","passageId":"p-d4d34dbfd942098e8af3e421","quote":"tijdens de eerste helft van de overeengekomen duurtijd van de overeenkomst en zonder dat de periode van zes maanden is overschreden","id":"e5"},{"sourceId":"employment-contracts-act-1978","passageId":"p-d4d34dbfd942098e8af3e421","quote":"indigt zonder dringende reden en zonder inachtneming van de opzeggingstermijn vastgesteld in het eerste lid, is gehouden de andere partij een vergoeding te betalen die gelijk is aan het loon dat overeenstemt met hetzij de duur van de opzeggingstermijn bepaald in het eerste lid, hetzij het resterende gedeelte van die termijn.","id":"e6"},{"sourceId":"employment-contracts-act-1978","passageId":"p-8dc2df2af5f63adea9f49d6b","quote":"Als de overeenkomst is gesloten voor een bepaalde tijd van minder dan drie maanden of voor een duidelijk omschreven werk waarvan de uitvoering normaal een tewerkstelling van minder dan drie maanden vergt, mag de werkgever, bij arbeidsongeschiktheid wegens ziekte of ongeval die meer dan zeven dagen duurt, de overeenkomst zonder vergoeding be�indigen, indien de periode van opzegging bedoeld in artikel 40, � 2, eerste lid is verstreken.","id":"e7"},{"sourceId":"employment-contracts-act-1978","passageId":"p-856f01a076de808c8f0e307c","quote":"Indien de arbeidsongeschiktheid ten gevolge van ziekte of ongeval van de werknemer aangeworven voor een bepaalde tijd van ten minste drie maanden of voor een duidelijk omschreven werk waarvan de uitvoering normaal een tewerkstelling van ten minste drie maanden vergt, zes maanden overtreft en indien de bij de overeenkomst vastgestelde tijd niet is verstreken of indien het werk dat het voorwerp van de overeenkomst uitmaakt niet werd verwezenlijkt, dan kan de werkgever te allen tijde aan de overeenkomst een einde maken mits vergoeding.","id":"e8"},{"sourceId":"employment-contracts-act-1978","passageId":"p-856f01a076de808c8f0e307c","quote":"Deze is gelijk aan het loon dat nog moest worden uitbetaald tijdens de overeengekomen tijd of tijdens de termijn die nog nodig is voor de verwezenlijking van het werk waarvoor de werknemer werd aangeworven met een maximum van drie maanden loon en onder aftrek van hetgeen betaald werd sedert het begin van de arbeidsongeschiktheid.","id":"e9"},{"sourceId":"employment-contracts-act-1978","passageId":"p-8dc2df2af5f63adea9f49d6b","quote":"(1)<Ingevoegd bij W 2013-12-26/08, art. 10, 080; Inwerkingtreding : 01-01-2014>","id":"e10"},{"sourceId":"employment-contracts-act-1978","passageId":"p-856f01a076de808c8f0e307c","quote":"(1)<Ingevoegd bij W 2013-12-26/08, art. 11, 080; Inwerkingtreding : 01-01-2014>","id":"e11"},{"id":"e12","sourceId":"employment-contracts-act-1978","passageId":"p-80a6efc2a312b2e2dc3efff5","quote":"Deze titel regelt de tewerkstelling van studenten die tegen loon arbeid verrichten onder het gezag van een werkgever."},{"id":"e13","sourceId":"employment-contracts-act-1978","passageId":"p-17175eab05756527b42e3ac6","quote":"Ieder van de partijen heeft het recht de overeenkomst te be�indigen door opzegging aan de andere partij."},{"id":"e14","sourceId":"employment-contracts-act-1978","passageId":"p-17175eab05756527b42e3ac6","quote":"Wanneer de duur van de verbintenis ��n maand niet overschrijdt, bedraagt de opzeggingstermijn welke door de werkgever moet in acht genomen worden drie dagen en diegene die moet in acht genomen worden door de student ��n dag. Deze termijnen zijn respectievelijk zeven en drie dagen wanneer de duur van de verbintenis ��n maand overschrijdt."},{"id":"e15","sourceId":"employment-contracts-act-1978","passageId":"p-c275dc6a28bdc368696469ea","quote":"De eerste drie arbeidsdagen worden als proeftijd beschouwd. Tot bij het verstrijken van die tijdsduur mag ieder van de partijen de overeenkomst be�indigen, zonder opzegging noch vergoeding."},{"id":"e16","sourceId":"employment-contracts-act-1978","passageId":"p-f219dc6de6b8fd8e22efb4ef","quote":"In geval van arbeidsongeschiktheid ten gevolge van ziekte of ongeval kan de werkgever een einde maken aan de overeenkomst indien de ongeschiktheid langer duurt dan zeven dagen, mits betaling van een vergoeding gelijk aan het loon overeenkomend hetzij met de duur van de opzeggingstermijn, hetzij met het nog te lopen gedeelte van die termijn."},{"id":"e17","sourceId":"employment-contracts-act-1978","passageId":"p-de9dc74577365114457ab1a0","quote":"Wanneer er geen geschrift is overeenkomstig de bepalingen van artikel 123, of wanneer in het opgestelde geschrift de vermeldingen ontbreken inzake de datum van het begin en van het einde van de uitvoering van de overeenkomst, het werkrooster of inzake de verwijzing naar het toepasselijke werkrooster in het arbeidsreglement, dan gelden voor de werkgever inzake deze overeenkomst dezelfde voorwaarden als voor de arbeidsovereenkomst voor onbepaalde tijd."},{"id":"e18","sourceId":"employment-contracts-act-1978","passageId":"p-c275dc6a28bdc368696469ea","quote":"zijn opeenvolgende proefperiodes verboden."},{"id":"e19","sourceId":"employment-contracts-act-1978","passageId":"p-08d8ea4057b8711c0d292ae6","quote":"Gedurende de bij artikel 51 en 77/4 bedoelde periodes van volledige schorsing van de uitvoering van de overeenkomst of van gedeeltelijke arbeid heeft de werknemer het recht de overeenkomst zonder opzegging te be�indigen."},{"id":"e20","sourceId":"employment-contracts-act-1978","passageId":"p-08d8ea4057b8711c0d292ae6","quote":"Als de in het artikel 50 bedoelde schorsing ��n maand overschrijdt, heeft de werknemer hetzelfde recht."},{"id":"e21","sourceId":"employment-contracts-act-1978","passageId":"p-b909ef42984111f801179c22","quote":"kan in dienst worden genomen onder voorwaarden die afwijken van deze wet, wat de duur van de overeenkomst en de opzeggingstermijn betreft."},{"id":"e22","sourceId":"temporary-work-act-1987","passageId":"p-3c05ae97a4d6be648e8c1bcb","quote":"Behoudens strijdige overeenkomst worden de eerste drie arbeidsdagen als proeftijd beschouwd."},{"id":"e23","sourceId":"temporary-work-act-1987","passageId":"p-3c05ae97a4d6be648e8c1bcb","quote":"zonder opzegging noch vergoeding."},{"id":"e24","sourceId":"temporary-work-act-1987","passageId":"p-3c05ae97a4d6be648e8c1bcb","quote":"Wanneer een werknemer via opeenvolgende arbeidsovereenkomsten voor uitvoering van tijdelijke arbeid in dezelfde functie wordt tewerkgesteld, zijn opeenvolgende proefperiodes verboden."},{"id":"e25","sourceId":"employment-contracts-act-1978","passageId":"p-d4d34dbfd942098e8af3e421","quote":"Onverminderd het bepaalde in paragrafen 1 en 2, betaalt de werkgever die het bepaalde in artikel 40 van de arbeidswet van 16 maart 1971 niet in acht neemt, de in het derde lid van voormeld artikel 40 voorziene vergoeding."},{"id":"e26","sourceId":"labour-act-1971","passageId":"p-24b8107523ffe4cde0dd8232","quote":"een forfaitaire vergoeding betalen welke gelijk is aan het brutoloon voor zes maanden, onverminderd de vergoedingen aan de werkneemster verschuldigd in geval van verbreking van de arbeidsovereenkomst."}],"actor":{"text":"Party ending a fixed-term or specific-work contract early without urgent reason (student contracts follow their own rules, see the exceptions).","evidenceIds":["e1","e12"]},"action":{"text":"Subject to the exceptions below, owes an indemnity equal to the pay until the end of the term, capped at double the pay for the notice period that would apply to an open-ended contract.","evidenceIds":["e1"]},"exceptions":[{"text":"Either party may end it with art. 37/2 notice during the first half of the agreed term, for at most six months; for successive contracts only the first one.","evidenceIds":["e2","e3"]},{"text":"A party that ends the contract without urgent reason in that same period (first half of the agreed term, at most six months; first contract only) without observing the notice does not owe the indemnity up to the end of the term, but only the pay for the notice period or for the part of it still to run (art. 40, § 2, fourth paragraph).","evidenceIds":["e5","e6","e3"]},{"text":"Incapacity for work through illness or accident, contract for a fixed term of less than three months (or specific work that normally takes less than three months): the employer may end the contract without indemnity when the incapacity lasts more than seven days and the period in which notice is possible under art. 40, § 2, first paragraph, has passed (art. 37/9).","evidenceIds":["e7","e10"]},{"text":"Incapacity for work through illness or accident, contract for a fixed term of at least three months (or specific work that normally takes at least three months): once the incapacity exceeds six months, the employer may end the contract at any time against an indemnity equal to the pay still due for the agreed term or for the time needed to complete the work, at most three months' pay, less what was paid since the incapacity began (art. 37/10).","evidenceIds":["e8","e9","e11"]},{"text":"Student contracts (title VII of the Act) have their own rules. Either party may end the contract by notice, and art. 130 does not limit this to the first half of the term: three days for the employer and one day for the student where the engagement does not exceed one month, seven and three days where it does. During the first three working days either party may end it without notice or compensation, but successive trial periods in the same function are prohibited (art. 127). When incapacity through illness or accident lasts more than seven days, the employer may end it against an indemnity equal to the pay for the notice period or for the part of it still to run (art. 129, the special rule for students). An employer whose student contract lacks the required writing is bound as under an open-ended contract (art. 126). See lk-d669b23c-e04d-46f2-95a1-aca2c01fd825 and lk-e53ded3a-6476-4e41-b038-181dc63802c4.","evidenceIds":["e12","e13","e14","e15","e16","e17","e18"]},{"text":"A worker may end the contract without notice during full suspension or partial work for lack of work for economic reasons (arts. 51 and 77/4), and also when suspension for bad weather (art. 50) exceeds one month (art. 37/7, § 1). The text gives this right without distinguishing open-ended from fixed-term contracts.","evidenceIds":["e19","e20"]},{"text":"A replacement contract may contain its own terms on duration and notice (art. 11ter; see lk-4a87503f-a2c6-45c5-a806-049693287cd9).","evidenceIds":["e21"]},{"text":"Contracts for temporary work under the Act of 24 July 1987: unless otherwise agreed, the first three working days are a trial period in which either party may end the contract without notice or compensation (art. 5 of that Act; successive trial periods in the same function are prohibited).","evidenceIds":["e22","e23","e24"]},{"text":"Special dismissal protection is not set aside by these rules. An employer that ends the contract of a pregnant employee in breach of art. 40 of the Labour Act pays six months' gross pay on top (art. 40, § 5; see lk-bcb9134e-2986-48e7-b0f6-4bd3bb337d6e).","evidenceIds":["e25","e26"]}],"limitations":["Research package rq-c40633f1c74f5c00fb08d289bf0d25dd; reading of the archived Justel consolidated text of the Act of 3 July 1978 on employment contracts (law), text updated to 15 June 2026.","Amendments after 15 June 2026, implementing royal decrees, sector agreements, current applicability and effective period are unverified except where the footnoted entry-into-force dates are quoted. The archived HTML renders legacy-encoded characters as U+FFFD; quotes avoid or keep them.","Indemnity computed under art. 39.","No executable rule; empty collections do not imply absence.","Title VII does not say in so many words what is owed when a student contract is ended without the notice of art. 130 and outside art. 129; that is not settled here."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-01-01","evidenceIds":["e4","e10","e11"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 40, Art. 37/9, Art. 37/10. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-2faf3176-51fd-49de-aea1-860f1411fcf1

- inputSha256: `80f9bf74aa0ab271d4f3e05f3e1fa534516ba6db8ac254fd9ba6bb0d7bb8a7e8`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978/p-9a274f2adab4901f1697823c (context), employment-contracts-act-1978/p-5790a50c273391848dfa73b1 (cited), employment-contracts-act-1978/p-2c0fc8ccebccaa5327cf0782 (cited), employment-contracts-act-1978/p-feb3ba863fa5dda3151d40d2 (context), employment-contracts-act-1978/p-eca1716041c4fb19970a9bd4 (context), employment-contracts-act-1978/p-2b10fc13a6f64d1d363ca44e (cited), employment-contracts-act-1978/p-32c9c58e199dddc19d845599 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-2faf3176-51fd-49de-aea1-860f1411fcf1","kind":"obligation","title":"Adoption leave: six weeks plus additional weeks phased in to 2027, written notice one month ahead, protection against dismissal","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978","passageId":"p-5790a50c273391848dfa73b1","quote":"recht op een adoptieverlof gedurende een aaneengesloten periode van maximum zes weken"},{"id":"e2","sourceId":"employment-contracts-act-1978","passageId":"p-5790a50c273391848dfa73b1","quote":"met vijf weken vanaf 1 januari 2027."},{"id":"e3","sourceId":"employment-contracts-act-1978","passageId":"p-5790a50c273391848dfa73b1","quote":"moet dit verlof een aanvang nemen binnen twee maanden volgend op de inschrijving van het kind"},{"id":"e4","sourceId":"employment-contracts-act-1978","passageId":"p-5790a50c273391848dfa73b1","quote":"dient zijn werkgever ten minste ��n maand v��r de opname van het verlof hiervan schriftelijk op de hoogte te brengen."},{"id":"e5","sourceId":"employment-contracts-act-1978","passageId":"p-2c0fc8ccebccaa5327cf0782","quote":"gedurende een periode die ingaat twee maanden v��r de opname van dit verlof en eindigt ��n maand na het einde ervan"},{"id":"e6","sourceId":"employment-contracts-act-1978","passageId":"p-2c0fc8ccebccaa5327cf0782","quote":"wordt deze niet-hernieuwing geacht verband te houden met de opname van het adoptieverlof."},{"id":"e7","sourceId":"employment-contracts-act-1978","passageId":"p-5790a50c273391848dfa73b1","quote":"De maximumduur van het adoptieverlof wordt verdubbeld wanneer het kind getroffen is door een lichamelijke of geestelijke ongeschiktheid van ten minste 66 pct"},{"id":"e8","sourceId":"employment-contracts-act-1978","passageId":"p-5790a50c273391848dfa73b1","quote":"De maximumduur van het adoptieverlof wordt met twee weken per adoptieouder verlengd bij de gelijktijdige adoptie van meerdere minderjarige kinderen."},{"id":"e9","sourceId":"employment-contracts-act-1978","passageId":"p-2c0fc8ccebccaa5327cf0782","quote":"zal de werkgever aan de werknemer een forfaitaire vergoeding betalen die gelijk is aan het brutoloon voor drie maanden."},{"id":"e10","sourceId":"employment-contracts-act-1978","passageId":"p-5790a50c273391848dfa73b1","quote":"Tijdens het adoptieverlof geniet de werknemer een uitkering, waarvan het bedrag wordt bepaald door de Koning, en die de werknemer wordt uitbetaald in het raam van de verzekering voor geneeskundige verzorging en uitkeringen."},{"id":"e11","sourceId":"employment-contracts-act-1978","passageId":"p-5790a50c273391848dfa73b1","quote":"Niettemin, in geval van een interlandelijke adoptie, kan het adoptieverlof al een aanvang nemen vanaf de dag na de goedkeuring van de beslissing door de bevoegde centrale autoriteit van de gemeenschap om het kind aan de adoptant toe te vertrouwen"},{"id":"e12","sourceId":"employment-contracts-act-1978","passageId":"p-5790a50c273391848dfa73b1","quote":"teneinde het kind op te halen in de Staat van herkomst met het oog op zijn daadwerkelijke onthaal in het gezin."},{"id":"e13","sourceId":"employment-contracts-act-1978","passageId":"p-5790a50c273391848dfa73b1","quote":"Het adoptieverlof van zes weken per adoptieouder wordt als volgt opgetrokken voor de adoptieouder of voor beide adoptieouders samen :\n1� met ��n week vanaf 1 januari 2019;\n2� met twee weken vanaf 1 januari 2021;\n3� met drie weken vanaf 1 januari 2023;\n4� met vier weken vanaf 1 januari 2025;\n5� met vijf weken vanaf 1 januari 2027."},{"id":"e14","sourceId":"employment-contracts-act-1978","passageId":"p-5790a50c273391848dfa73b1","quote":"Het tweede lid is enkel van toepassing op aanvragen gebeurd overeenkomstig paragraaf 3 vanaf de inwerkingtreding van de betrokken optrekking en voor zover het adoptieverlof ten vroegste aanvangt vanaf diezelfde datum van inwerkingtreding."},{"id":"e15","sourceId":"employment-contracts-act-1978","passageId":"p-5790a50c273391848dfa73b1","quote":"De Koning kan een vroegere datum van inwerkingtreding vastleggen voor het recht op de bijkomende weken"},{"id":"e16","sourceId":"employment-contracts-act-1978","passageId":"p-5790a50c273391848dfa73b1","quote":"Deze termijn kan in overeenstemming tussen de werkgever en de werknemer worden ingekort."},{"id":"e17","sourceId":"employment-contracts-act-1978","passageId":"p-5790a50c273391848dfa73b1","quote":"De Koning kan evenwel bepalen dat de werknemer voor een gedeelte van het adoptieverlof zijn recht op loon blijft behouden ten laste van de werkgever."},{"id":"e18","sourceId":"employment-contracts-act-1978","passageId":"p-5790a50c273391848dfa73b1","quote":"Indien de werknemer ervoor kiest om niet het toegestane maximum aantal weken adoptieverlof op te nemen, dient het verlof ten minste een week of een veelvoud van een week te bedragen."},{"id":"e19","sourceId":"employment-contracts-act-1978","passageId":"p-5790a50c273391848dfa73b1","quote":"De kennisgeving gebeurt door middel van een aangetekend schrijven of door overhandiging van een geschrift, waarvan het duplicaat voor ontvangst wordt ondertekend door de werkgever. De kennisgeving dient de begin- en einddatum van het adoptieverlof te vermelden."},{"id":"e20","sourceId":"employment-contracts-act-1978","passageId":"p-5790a50c273391848dfa73b1","quote":"dient uiterlijk op het ogenblik waarop het adoptieverlof ingaat, aan de werkgever de documenten te verstrekken ter staving van de gebeurtenis die het recht op adoptieverlof doet ontstaan."},{"id":"e21","sourceId":"employment-contracts-act-1978","passageId":"p-2c0fc8ccebccaa5327cf0782","quote":"moet de werkgever aan de werknemer een forfaitaire vergoeding betalen gelijk aan het [6 brutoloon voor zes maanden]6"},{"id":"e22","sourceId":"employment-contracts-act-1978","passageId":"p-2c0fc8ccebccaa5327cf0782","quote":"De werkgever dient te bewijzen dat de niet-hernieuwing van de betrokken arbeidsovereenkomst vreemd is aan de opname van het adoptieverlof."},{"id":"e23","sourceId":"employment-contracts-act-1978","passageId":"p-2c0fc8ccebccaa5327cf0782","quote":"behalve om redenen die vreemd zijn aan de opname van het adoptieverlof.\nDe werkgever dient te bewijzen dat zulke redenen voorhanden zijn."},{"id":"e24","sourceId":"employment-contracts-act-1978","passageId":"p-2c0fc8ccebccaa5327cf0782","quote":"Op verzoek van de werknemer stelt de werkgever hem schriftelijk in kennis van de redenen voor de niet-hernieuwing."},{"id":"e25","sourceId":"employment-contracts-act-1978","passageId":"p-2c0fc8ccebccaa5327cf0782","quote":"Voor de toepassing van deze paragraaf wordt de gebruiker van een uitzendkracht beschouwd als de werkgever."},{"id":"e26","sourceId":"employment-contracts-act-1978","passageId":"p-2c0fc8ccebccaa5327cf0782","quote":"onverminderd de vergoedingen verschuldigd in geval van verbreking van de arbeidsovereenkomst.\nDeze vergoeding mag evenwel niet worden samen genoten met andere vergoedingen die zijn bepaald in het kader van een bijzondere beschermingsprocedure tegen ontslag."},{"id":"e27","sourceId":"employment-contracts-act-1978","passageId":"p-2b10fc13a6f64d1d363ca44e","quote":"Bij ontstentenis van een werknemer bedoeld in het [3 eerste lid]3, komt datzelfde recht toe aan de werknemer die op het ogenblik van geboorte :"},{"id":"e28","sourceId":"employment-contracts-act-1978","passageId":"p-2b10fc13a6f64d1d363ca44e","quote":"wettelijk samenwoont met diegene ten aanzien van wie de afstamming vaststaat en bij wie het kind zijn hoofdverblijfplaats heeft"},{"id":"e29","sourceId":"employment-contracts-act-1978","passageId":"p-2b10fc13a6f64d1d363ca44e","quote":"sedert een onafgebroken periode van drie jaar voorafgaand aan de geboorte op permanente en affectieve wijze samenwoont met diegene ten aanzien van wie de afstamming vaststaat en bij wie het kind zijn hoofdverblijfplaats heeft"},{"id":"e30","sourceId":"employment-contracts-act-1978","passageId":"p-2b10fc13a6f64d1d363ca44e","quote":"Het recht op [4 geboorteverlof]4, dat wordt geopend door het [3 derde lid]3, wordt, in voorkomend geval, in mindering gebracht van het recht op adoptieverlof, zoals bedoeld in artikel 30ter."},{"id":"e31","sourceId":"employment-contracts-act-1978","passageId":"p-2b10fc13a6f64d1d363ca44e","quote":"Het recht op vijftien dagen geboorteverlof, zoals bedoeld in het eerste lid, wordt opgetrokken tot twintig dagen voor de geboortes die plaatsvinden vanaf 1 januari 2023."},{"id":"e32","sourceId":"employment-contracts-act-1978","passageId":"p-5790a50c273391848dfa73b1","quote":"Met betrekking tot de interlandelijke adoptie kan de Koning bepalen in welke gevallen en onder welke voorwaarden en nadere regels er kan worden afgeweken van het aaneengesloten karakter van het adoptieverlof"},{"id":"e33","sourceId":"employment-contracts-act-1978","passageId":"p-5790a50c273391848dfa73b1","quote":"rekening wordt gehouden met het recht op adoptieverlof van de andere adoptieouder bedoeld in artikel 18bis, � 2, van het koninklijk besluit nr. 38 van 27 juli 1967"}],"actor":{"text":"Employee welcoming a minor child through adoption.","evidenceIds":["e1"]},"action":{"text":"May take continuous adoption leave (subject to the exceptions below), notifying the employer in writing at least one month ahead (employer and employee may agree on a shorter period) with start and end dates. During the leave the worker receives a health-insurance benefit, except for any part for which the King keeps the right to wages at the employer's expense (art. 30ter, § 2; see the exception and the limitations). During the protected period the employer may not act to end the contract unilaterally, except for reasons unrelated to the leave, which the employer must prove.","evidenceIds":["e1","e4","e5","e10","e16","e17","e19","e23"]},"conditions":[{"text":"The notice is given by registered letter or by handing over a document whose duplicate the employer signs for receipt; at the latest when the leave starts, the worker gives the employer the documents proving the event that gives the right to the leave (art. 30ter, § 3).","evidenceIds":["e19","e20"]}],"exceptions":[{"text":"Non-renewal of a fixed-term or agency contract after notice is presumed linked to the leave; unless the employer proves that it is unrelated, the employer pays a lump sum of three months' gross pay, and the employer states the reasons in writing at the worker's request. For an agency worker the user undertaking counts as the employer for this rule (art. 30ter, § 5).","evidenceIds":["e6","e9","e22","e24","e25"]},{"text":"The benefit does not necessarily cover the whole leave: the King may decide that the worker keeps the right to wages for part of the leave at the employer's expense (art. 30ter, § 2, second paragraph).","evidenceIds":["e17"]},{"text":"Birth leave to which the worker was entitled as co-parent is deducted from the adoption leave (art. 30, § 2). This concerns the worker without legal parentage who had the right to birth leave (twenty days for births from 1 January 2023) because, at the birth, he or she was the legal cohabitant of the child's legal parent, or had lived with that parent for three years without interruption, the child having its main residence with that parent. The birth leave of a worker whose own legal parentage was established is not covered by this deduction.","evidenceIds":["e27","e28","e29","e30","e31"]},{"text":"For intercountry adoption the King may allow the leave to be taken in separate periods (art. 30ter, § 1/1, third paragraph).","evidenceIds":["e32"]}],"timing":[{"text":"Start within two months after the child's registration in the population or aliens register as part of the employee's family; protection from two months before until one month after the leave.","evidenceIds":["e3","e5"]},{"text":"Intercountry adoption: the leave may already start from the day after the competent central authority of the community approves the decision to entrust the child to the adopter, in order to collect the child in the State of origin.","evidenceIds":["e11","e12"]}],"quantities":[{"text":"Six weeks per adoptive parent, plus extra weeks for the adoptive parent or for both together (shared between them, taking into account the adoption leave of a self-employed co-adopter): one from 1 January 2019, two from 1 January 2021, three from 1 January 2023, four from 1 January 2025 and five from 1 January 2027; the maximum is doubled for a disabled child; +2 weeks per adoptive parent for the simultaneous adoption of several minor children. Birth leave taken as co-parent without legal parentage is deducted (see the exceptions).","evidenceIds":["e1","e2","e7","e8","e13","e33","e30"]},{"text":"Each increase applies only to requests made from its start date and only to leave that starts on or after that date; the fifth extra week therefore needs both a request and a start on or after 1 January 2027. The King may set an earlier start date for the second to fifth extra week.","evidenceIds":["e14","e15","e13"]},{"text":"A worker who does not take the maximum number of weeks takes at least one week or a multiple of a week.","evidenceIds":["e18"]},{"text":"Dismissal during the protected period without a reason unrelated to the leave: a lump sum of six months' gross pay, on top of the indemnities for ending the contract but not combined with those of another special dismissal protection (art. 30ter, § 4).","evidenceIds":["e21","e26"]}],"limitations":["Research package rq-5a14abf0831c6c1f48774f3c820fd756; reading of the archived Justel consolidated text of the Act of 3 July 1978 on employment contracts (law), text updated to 15 June 2026.","Amendments after 15 June 2026, implementing royal decrees, sector agreements, current applicability and effective period are unverified except where the footnoted entry-into-force dates are quoted. The archived HTML renders legacy-encoded characters as U+FFFD; quotes avoid or keep them.","Wages paid by the employer during the leave: reported by secondary sources, not verified in the archive: the FOD WASO page on adoption leave (read on its website on 24 December 2026) states that the worker keeps the normal wage at the employer's expense during the first three calendar days and that a health-insurance benefit is paid for the rest; it lists a royal decree of 21 September 2004 on that wage. That royal decree is not archived and was not read. An employer must therefore check this duty before treating the whole leave as paid by health insurance.","No executable rule; empty collections do not imply absence.","The doubling also applies on the medico-social scale criteria (at least 4 points in pillar 1 or 9 points in all three pillars), not only at 66% incapacity.","Whether a royal decree set an earlier start date for one of the extra weeks was not checked.","Art. 30, § 2, does not say how days of birth leave are converted into weeks of adoption leave; that is not settled here. Whether a royal decree allows separate periods for intercountry adoption was not checked."]}
```

## lk-3d5b81a2-d57b-4f18-bb1f-5579f5402d0b

- inputSha256: `5dc897f0dedf9ac6da8afe655c21064f226ae2420f133454e14767ba3e256106`
- dependencyDigests: `{}`
- passages: annual-holidays-royal-decree-1967/p-b7ee548cc312a08296f8ac7e (context), annual-holidays-royal-decree-1967/p-774c94e04414badb26e18144 (cited), annual-holidays-royal-decree-1967/p-bd9b0845db93614fff882821 (cited), social-security-principles-act-1981/p-d48fdc9b893a024b32ece90c (context), social-security-principles-act-1981/p-98d4334e48577c8559e3f01d (cited), social-security-principles-act-1981/p-60fb0cad2dc58da9692e1136 (context), annual-holidays-royal-decree-1967/p-4be42df2de7fbf5dae671720 (context), annual-holidays-royal-decree-1967/p-b91f1a86835650338c6caeba (cited), annual-holidays-royal-decree-1967/p-03cfc7f53187f9f1dea30a03 (context), annual-holidays-royal-decree-1967/p-4eb1c4824bccd0468c942afe (context), annual-holidays-royal-decree-1967/p-e1c8a0f79c94a6128df858a2 (context), annual-holidays-royal-decree-1967/p-7d6747837059091324eb5b5f (cited), annual-holidays-royal-decree-1967/p-ac12092e720cf7628d87a75d (cited), annual-holidays-royal-decree-1967/p-d8a3df87a90e91d87bb53f14 (context), annual-holidays-laws-1971/p-79149387101701d4544feb11 (context), annual-holidays-laws-1971/p-f1fa640e9528b2542b5f049e (cited), annual-holidays-laws-1971/p-cb49f6570902d07fba1f17bf (context), annual-holidays-laws-1971/p-936e0c5bb5e3dd7f9fde7d2c (context), annual-holidays-laws-1971/p-567b0b5bb6ff7c0d176ee65a (cited), annual-holidays-laws-1971/p-6d0d6f6dd9798d7c19cdc3a6 (context), flexi-job-act-2015-11-16/p-f6d788e72396472b37b7e3fc (context), flexi-job-act-2015-11-16/p-f8eae5c28d960c8654cbb1c3 (cited), flexi-job-act-2015-11-16/p-e120ea10299a8aedf7039e1f (context), rsz-dmfa-working-time-codification/p-86134ec69646b0ed06219fce (context), rsz-dmfa-working-time-codification/p-65da66fa58cbab6683f4e04a (cited), rsz-dmfa-working-time-codification/p-a43dfaf5965ebda9f0d42810 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-3d5b81a2-d57b-4f18-bb1f-5579f5402d0b","kind":"financial","title":"Royal decree 30 March 1967 art. 46, para. 1: departing white-collar worker receives departure holiday pay of 15.34% of gross earnings of the current (and, if untaken, previous) service year (subject to the exceptions below)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-774c94e04414badb26e18144","quote":"of wanneer zijn contract een einde neemt, betaalt zijn werkgever hem, bij zijn vertrek, 15,34 pct. der bij hem tijdens het lopend vakantiedienstjaar verdiende brutowedde, eventueel verhoogd met een fictieve wedde voor met dagen normale werkelijke arbeid gelijkgestelde dagen van arbeidsonderbreking."},{"id":"e2","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-774c94e04414badb26e18144","quote":"Heeft de bediende of de leerling-bediende de op vorig dienstjaar betrekking hebbende vakantie nog niet genoten, dan betaalt de werkgever hem bovendien 15,34 pct. der bij hem tijdens dat vakantiedienstjaar verdiende brutowedden"},{"id":"e3","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-774c94e04414badb26e18144","quote":"Wanneer een bediende of de leerling-bediende onder de wapens geroepen wordt of wanneer de beroepsloopbaanonderbreking"},{"id":"e4","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-774c94e04414badb26e18144","quote":"De vorige leden zijn ook van toepassing op de bedienden tewerkgesteld in het kader van de wet van 24 juli 1987"},{"id":"e5","sourceId":"social-security-principles-act-1981","passageId":"p-98d4334e48577c8559e3f01d","quote":"vertrekvakantiegeld : het vakantiegeld betaald aan een bediende in uitvoering van artikel 46 van het koninklijk besluit van 30 maart 1967"},{"id":"e6","sourceId":"social-security-principles-act-1981","passageId":"p-98d4334e48577c8559e3f01d","quote":"enkel vertrekvakantiegeld : het gedeelte van het vertrekvakantiegeld dat overeenstemt met 7,67 pct."},{"id":"e7","sourceId":"social-security-principles-act-1981","passageId":"p-98d4334e48577c8559e3f01d","quote":"dubbel vertrekvakantiegeld : het deel van het vertrekvakantiegeld dat overeenstemt met 7,67 pct."},{"id":"e8","sourceId":"social-security-principles-act-1981","passageId":"p-98d4334e48577c8559e3f01d","quote":"is het enkel vertrekvakantiegeld betaald aan een bediende loon in de zin van artikel 23 van deze wet op het moment dat het wordt uitbetaald"},{"id":"e9","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-774c94e04414badb26e18144","quote":"15,34 pct. der bij hem tijdens dat vakantiedienstjaar verdiende brutowedden, eventueel verhoogd met een fictieve wedde voor met dagen normale werkelijke arbeid gelijkgestelde dagen van arbeidsonderbreking."},{"id":"e10","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-b91f1a86835650338c6caeba","quote":"Voor de toepassing van deze afdeling wordt het deel van de bezoldiging dat niet als basis dient voor de berekening van de sociale zekerheidsbijdragen bedoeld in artikel 38, § 2 of § 3, van de wet van 29 juni 1981 houdende de algemene beginselen van de sociale zekerheid voor werknemers niet in aanmerking genomen voor het berekenen van het bedrag van het vakantiegeld"},{"id":"e11","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-bd9b0845db93614fff882821","quote":"De vaste eindejaarpremies worden niet in aanmerking genomen, dit wil zeggen de premies waarvan de toekenning niet gekoppeld is aan een beoordeling van de prestaties van de bediende, aan zijn productiviteit, aan het resultaat van de onderneming of van een afdeling ervan of aan ieder criterium dat de betaling ervan onzeker en wisselend maakt."},{"id":"e12","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-7d6747837059091324eb5b5f","quote":"betaalt de werkgever aan de werknemer op de gewone datum voor uitbetaling van het loon een bedrag gelijk aan zijn normaal loon voor de dagen aanvullende vakantie."},{"id":"e13","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-ac12092e720cf7628d87a75d","quote":"De aftrek moet gebeuren op het vakantiegeld van het jaar die volgt op de opname van de aanvullende vakantie of in voorkomend geval, de vakantiegelden zoals voorzien in artikel 46."},{"id":"e14","sourceId":"annual-holidays-laws-1971","passageId":"p-f1fa640e9528b2542b5f049e","quote":"wordt de flexi-jobwerknemer als bedoeld in artikel 3, 3°, van de wet van 16 november 2015 houdende diverse bepalingen inzake sociale zaken beschouwd als hoofdarbeider."},{"id":"e15","sourceId":"annual-holidays-laws-1971","passageId":"p-567b0b5bb6ff7c0d176ee65a","quote":"wordt het flexivakantiegeld als bedoeld in artikel 3, 6°, van de wet van 16 november 2015 houdende diverse bepalingen inzake sociale zaken, bepaald overeenkomstig artikel 5, § 3, van dezelfde wet"},{"id":"e16","sourceId":"flexi-job-act-2015-11-16","passageId":"p-f8eae5c28d960c8654cbb1c3","quote":"Het flexivakantiegeld als bedoeld in artikel 3, 6°, bedraagt 7,67 % van het flexiloon als bedoeld in artikel 3, 2°, en dient samen met het flexiloon te worden uitbetaald aan de werknemer."},{"id":"e17","sourceId":"rsz-dmfa-working-time-codification","passageId":"p-65da66fa58cbab6683f4e04a","quote":"Evenmin is bij vertrek vertrekvakantiegeld verschuldigd (looncodes 7 en 11)."}],"actor":{"text":"The employer of a white-collar worker or apprentice white-collar worker; for flexi-job workers see the exceptions.","evidenceIds":["e1","e14"]},"action":{"text":"On departure, pays 15.34% of the gross salary earned with that employer in the current holiday service year, possibly increased by a fictitious salary for assimilated days; and, if the previous year's holiday was not yet taken, also 15.34% of the gross salary earned with that employer in that service year, likewise possibly increased by a fictitious salary for assimilated days. Not all pay counts in the gross salary, and amounts already paid may have to be deducted: see the exceptions.","evidenceIds":["e1","e2","e9","e10","e13"]},"conditions":[{"text":"Applies when the contract ends, and also when the worker is called to arms or starts a career break or full time-credit; also applies to agency white-collar workers.","evidenceIds":["e1","e3","e4"]},{"text":"For social security, the single departure holiday pay is wages within art. 23 of the Act of 29 June 1981 when it is paid (art. 23bis, § 2), with exceptions listed there (agency workers and certain public-sector contract staff); the full treatment is in lk-b1ae1a11.","evidenceIds":["e8"]}],"exceptions":[{"text":"Pay that is left out of the calculation: the part of the pay on which the social security contributions of art. 38, § 2 or § 3, of the Act of 29 June 1981 are not calculated does not count for the amount of the holiday pay (art. 38bis, which covers the whole section that contains art. 46).","evidenceIds":["e10"]},{"text":"Fixed year-end bonuses are not counted, i.e. bonuses whose grant is not linked to an assessment of the worker's performance, to productivity, to the result of the undertaking or of a department, or to any criterion that makes payment uncertain and variable (art. 46, § 3). The sentence stands in the paragraph on the settlement after a reduction of working hours; that it also governs the 15.34% of § 1 is a reading, not stated in the text.","evidenceIds":["e11"]},{"text":"Supplementary holiday: the pay that the employer has paid for supplementary holiday days (art. 62bis) is deducted from later holiday pay, either from that of the year after the supplementary holiday was taken or, where applicable, from the departure holiday pay of art. 46 (art. 62ter).","evidenceIds":["e12","e13"]},{"text":"Flexi-job workers, also when they do manual work, are deemed white-collar workers for the annual holidays laws (art. 2ter of the coordinated laws), but their holiday pay is fixed separately: 7.67% of the flexi-wage, paid together with that wage (art. 9, § 2, of those laws; Act of 16 November 2015, art. 5, § 3). The RSZ DmfA instructions (guidance, not law) say that no departure holiday pay is due to them.","evidenceIds":["e14","e15","e16","e17"]}],"timing":[{"text":"At the worker's departure.","evidenceIds":["e1"]}],"quantities":[{"text":"15.34% of gross earnings, possibly increased by a fictitious salary for assimilated days, per holiday service year concerned; the pay named in the exceptions is not counted.","evidenceIds":["e1","e2","e9","e10"]},{"text":"Art. 23bis, § 1, of the Act of 29 June 1981 defines departure holiday pay as the pay under art. 46 of the royal decree of 30 March 1967 and splits it into a single part and a double part of 7.67% each of the salary amounts referred to in art. 46 (together the 15.34%).","evidenceIds":["e5","e6","e7"]},{"text":"Flexi-job workers: 7.67% of the flexi-wage, paid with the wage, instead of the 15.34% on departure (see the exceptions).","evidenceIds":["e16","e17"]}],"limitations":["Justel consolidated Dutch text of the royal decree of 30 March 1967 as archived (text updated to 18 October 2023). Amendments after that date, the current consolidated version, effective dates of each insertion and the authentic Belgian Official Gazette publication were not verified.","Research proposition only, not legal advice; the conditions and exceptions stated are not necessarily complete. No executable rule.","Title III concerns white-collar workers (bedienden), e.g. office or site-management staff of a construction company; it does not govern manual construction workers, whose holiday pay comes from the holiday funds, except flexi-job workers (see the exceptions).","Para. 1/1 (professional footballers) ignored. The 15.34% figure is from the archived royal decree updated to 18 October 2023; the Act of 29 June 1981 (Justel text updated to 1 June 2026) still splits it into 7.67% single and 7.67% double departure pay. A change to art. 46 after October 2023 was not checked in a newer copy of the royal decree.","Follow-up 2026-12-10: art. 23bis of the Act of 29 June 1981 (social-security-principles-act-1981, text updated to 1 June 2026) was read for the contribution treatment: it confirms the 7.67% + 7.67% split of the 15.34% and that single departure pay is wages for contributions when paid. Detailed rules stay in lk-b1ae1a11 (P1-021 to P1-025, not edited here).","Art. 38bis also leaves out the wage supplement under collective agreements on the temporary crisis adjustment of working time (art. 353bis/4 of the Programme Act of 24 December 2002). Holiday taken with a new employer on the basis of the departure certificate (arts. 48 and 49) is not described here."]}
```

## lk-3f2939f6-96f3-4e51-894a-1451b3282d8d

- inputSha256: `8b405aea350e1aed181b17ab60b118efda7504dae0a7a2ae02c060f9cef12111`
- dependencyDigests: `{"lk-52cf6067-c3a7-4d1a-a839-714cd82ead08": "41f10ec8bd65929677e182df01d5a85e0c15708e16ec0f9f8c9b7edbdac774b4"}`
- passages: civil-code-book-6-extracontractual-liability-2024/p-14b82c705a9619f2b4d14511 (cited), civil-code-book-6-extracontractual-liability-2024/p-b69d524c23a6890f49b0a568 (cited), civil-code-book-6-extracontractual-liability-2024/p-c80d4a0404880fcc02827137 (cited), civil-code-book-6-extracontractual-liability-2024/p-24e83ade47b98628b706335a (cited), civil-code-book-6-extracontractual-liability-2024/p-a11c78fba16677e765ec1000 (cited), civil-code-book-6-extracontractual-liability-2024/p-d8905a30fe264c5530272ffc (context), employment-contracts-act-1978/p-8c81ac5a2bc15b9ad8c438b6 (context), employment-contracts-act-1978/p-eb7fcbc704b29d2f528c793a (cited), employment-contracts-act-1978/p-fabf00aeff98e132c05b5dc8 (context), civil-code-book-6-extracontractual-liability-2024/p-c12be7c6df30225ad66203a0 (context), civil-code-book-6-extracontractual-liability-2024/p-85177db561baa04e1858b5e6 (cited), civil-code-book-6-extracontractual-liability-2024/p-d63b41ef1d9c9dbb31a1cc4c (cited), civil-code-book-6-extracontractual-liability-2024/p-d81baa1f4204da378bbfefa8 (context), civil-code-book-6-extracontractual-liability-2024/p-5c1b86978080b012ff456302 (cited), civil-code-book-6-extracontractual-liability-2024/p-b2596cb3964db4383b81eb82 (context), civil-code-book-6-extracontractual-liability-2024/p-252f6a2654b7b6b762bb0ba3 (context), civil-code-book-6-extracontractual-liability-2024/p-6b3cd3df0a6fc1feb985525f (cited), civil-code-book-6-extracontractual-liability-2024/p-1a0a1bad4f2307dbb9de23c1 (context), employment-contracts-act-1978/p-45afdad22fd4bd8305d241e2 (context), employment-contracts-act-1978/p-7624e41109c28d34f01f6afb (cited), employment-contracts-act-1978/p-f347f80fa509adfc5c59ed7e (context), accidents-at-work-act-1971/p-c5e5d1de26d963a298963808 (context), accidents-at-work-act-1971/p-da948117dc4c844aaa1a1a98 (cited), accidents-at-work-act-1971/p-9f9f6f8f74f1d266cd92758c (context), civil-code-book-6-extracontractual-liability-2024/p-05aae465b963bdf588447cd7 (context), civil-code-book-6-extracontractual-liability-2024/p-db79b83c9a7fec6b4d5640b5 (cited), civil-code-book-6-extracontractual-liability-2024/p-128a22fdb0f5fda5745ce057 (context), civil-code-book-6-extracontractual-liability-2024/p-7142d40368205f7964594d2a (context), civil-code-book-6-extracontractual-liability-2024/p-bcb334764c06fe82d821d13c (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-3f2939f6-96f3-4e51-894a-1451b3282d8d","kind":"definition","title":"Fault-based extracontractual liability and its exclusion grounds (Civil Code arts. 6.5-6.8): everyone is, subject to the exceptions below (in particular for accidents at work), liable for damage caused to another by their fault, which is a breach of a statutory rule of conduct or of the general duty of care of a prudent and reasonable person in the same circumstances, assessed among others by the requirements of good craftsmanship and good professional practice; there is no liability for fault under force majeure (impossibility to comply with the rule, unless due to one's own fault) or other listed grounds such as invincible error, acting on a command of law or authority unless manifestly unlawful, or valid consent of the injured party","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"civil-code-book-6-extracontractual-liability-2024","passageId":"p-b69d524c23a6890f49b0a568","quote":"Eenieder is aansprakelijk voor de schade die hij door zijn fout aan een ander veroorzaakt."},{"id":"e2","sourceId":"civil-code-book-6-extracontractual-liability-2024","passageId":"p-c80d4a0404880fcc02827137","quote":"De fout bestaat uit de schending van een wettelijke regel die een bepaald gedrag oplegt of verbiedt of van de algemene zorgvuldigheidsnorm die geldt in het maatschappelijk verkeer."},{"id":"e3","sourceId":"civil-code-book-6-extracontractual-liability-2024","passageId":"p-c80d4a0404880fcc02827137","quote":"De algemene zorgvuldigheidsnorm vereist een gedrag dat overeenkomt met dat van een voorzichtig en redelijk persoon in dezelfde omstandigheden geplaatst."},{"id":"e4","sourceId":"civil-code-book-6-extracontractual-liability-2024","passageId":"p-c80d4a0404880fcc02827137","quote":"de eisen van goed vakmanschap en goede beroepspraktijken;"},{"id":"e5","sourceId":"civil-code-book-6-extracontractual-liability-2024","passageId":"p-24e83ade47b98628b706335a","quote":"Er is overmacht wanneer het onmogelijk is de toepasselijke gedragsregel na te leven."},{"id":"e6","sourceId":"civil-code-book-6-extracontractual-liability-2024","passageId":"p-24e83ade47b98628b706335a","quote":"De persoon die zich in de onmogelijkheid bevindt de toepasselijke gedragsregel na te leven is niet aansprakelijk op grond van artikel 6.5, tenzij deze onmogelijkheid te wijten is aan zijn fout."},{"id":"e7","sourceId":"civil-code-book-6-extracontractual-liability-2024","passageId":"p-24e83ade47b98628b706335a","quote":"Bij de beoordeling van deze onmogelijkheid wordt rekening gehouden met het onvoorzienbare of onvermijdbare karakter van het feit dat de naleving van de regel verhindert."},{"id":"e8","sourceId":"civil-code-book-6-extracontractual-liability-2024","passageId":"p-a11c78fba16677e765ec1000","quote":"wanneer hij een onoverwinnelijke dwaling begaat, in feite of in rechte;"},{"id":"e9","sourceId":"civil-code-book-6-extracontractual-liability-2024","passageId":"p-a11c78fba16677e765ec1000","quote":"wanneer hij handelt op grond van een bevel van de wet of van de overheid, tenzij dit bevel klaarblijkelijk onwettig is;"},{"id":"e10","sourceId":"civil-code-book-6-extracontractual-liability-2024","passageId":"p-a11c78fba16677e765ec1000","quote":"wanneer de benadeelde geldig heeft toegestemd in de aantasting van belangen waarover deze kon beschikken."},{"id":"e11","sourceId":"employment-contracts-act-1978","passageId":"p-eb7fcbc704b29d2f528c793a","quote":"Ingeval de werknemer bij de uitvoering van zijn overeenkomst de werkgever of derden schade berokkent, is hij enkel aansprakelijk voor zijn bedrog en zijn zware schuld."},{"id":"e12","sourceId":"employment-contracts-act-1978","passageId":"p-eb7fcbc704b29d2f528c793a","quote":"Voor lichte schuld is hij enkel aansprakelijk als die bij hem eerder gewoonlijk dan toevallig voorkomt."},{"id":"e13","sourceId":"employment-contracts-act-1978","passageId":"p-eb7fcbc704b29d2f528c793a","quote":"Op straffe van nietigheid mag niet worden afgeweken van de bij het eerste en het tweede lid vastgestelde aansprakelijkheid, tenzij, en alleen wat de aansprakelijkheid tegenover de werkgever betreft, bij een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst."},{"id":"e14","sourceId":"civil-code-book-6-extracontractual-liability-2024","passageId":"p-85177db561baa04e1858b5e6","quote":"Tenzij de wet of het contract anders bepaalt, belet de toepassing van een bepaling van dit boek niet de toepassing van andere bepalingen van dit boek, van andere delen van dit Wetboek of van andere wetten."},{"id":"e15","sourceId":"civil-code-book-6-extracontractual-liability-2024","passageId":"p-5c1b86978080b012ff456302","quote":"De bepalingen van boek 6 van het Burgerlijk Wetboek zijn van toepassing op feiten die tot aansprakelijkheid kunnen leiden en die zich hebben voorgedaan na de inwerkingtreding van deze wet."},{"id":"e16","sourceId":"civil-code-book-6-extracontractual-liability-2024","passageId":"p-5c1b86978080b012ff456302","quote":"Deze bepalingen zijn niet van toepassing op de toekomstige gevolgen van feiten die zich hebben voorgedaan voor de inwerkingtreding van deze wet."},{"id":"e17","sourceId":"civil-code-book-6-extracontractual-liability-2024","passageId":"p-6b3cd3df0a6fc1feb985525f","quote":"Inwerkingtreding : 1 januari 2025"},{"id":"e18","sourceId":"civil-code-book-6-extracontractual-liability-2024","passageId":"p-14b82c705a9619f2b4d14511","quote":"Tenzij de wet anders bepaalt, zijn de bepalingen van dit boek van toepassing op zowel private en publieke rechtspersonen als natuurlijke personen."},{"id":"e19","sourceId":"civil-code-book-6-extracontractual-liability-2024","passageId":"p-6b3cd3df0a6fc1feb985525f","quote":"Inwerkingtreding : 1 januari 2025"},{"id":"e20","sourceId":"employment-contracts-act-1978","passageId":"p-7624e41109c28d34f01f6afb","quote":"Inwerkingtreding : 1 september 1978"},{"id":"e21","sourceId":"accidents-at-work-act-1971","passageId":"p-da948117dc4c844aaa1a1a98","quote":"Ongeacht de uit deze wet voortvloeiende rechten blijft de rechtsvordering inzake burgerlijke aansprakelijkheid mogelijk voor de getroffene of zijn rechthebbenden:\n1° tegen de werkgever die het arbeidsongeval opzettelijk heeft veroorzaakt of die opzettelijk een ongeval heeft veroorzaakt dat een arbeidsongeval tot gevolg heeft;\n2° tegen de werkgever wanneer het arbeidsongeval schade aan goederen van de werknemer heeft veroorzaakt;\n3° tegen de lasthebber of aangestelde van de werkgever die het arbeidsongeval opzettelijk heeft veroorzaakt;\n4° tegen de personen, andere dan de werkgever, zijn lasthebbers of aangestelden, die voor het ongeval aansprakelijk zijn;\n5° tegen de werkgever, zijn lasthebbers of aangestelden, wanneer het ongeval zich voordoet op de weg naar en van het werk."},{"id":"e22","sourceId":"accidents-at-work-act-1971","passageId":"p-da948117dc4c844aaa1a1a98","quote":"tegen de werkgever, zijn lasthebbers of aangestelden, wanneer het ongeval een verkeersongeval betreft."},{"id":"e23","sourceId":"accidents-at-work-act-1971","passageId":"p-da948117dc4c844aaa1a1a98","quote":"tegen de werkgever die de wettelijke en reglementaire bepalingen betreffende het welzijn van de werknemers bij de uitvoering van hun werk zwaarwichtig heeft overtreden en die daardoor de werknemers aan het risico van arbeidsongevallen heeft blootgesteld"},{"id":"e24","sourceId":"accidents-at-work-act-1971","passageId":"p-da948117dc4c844aaa1a1a98","quote":"De burgerlijke aansprakelijkheidsvordering wordt niet toegelaten tegen de werkgever die bewijst dat het ongeval mede is toe te schrijven aan de niet naleving door de getroffen werknemer van de hem voorafgaandelijk door de werkgever schriftelijk ter kennis gebrachte veiligheidsinstructies terwijl de nodige veiligheidsmiddelen hem ter beschikking werden gesteld."},{"id":"e25","sourceId":"accidents-at-work-act-1971","passageId":"p-da948117dc4c844aaa1a1a98","quote":"De volgens het gemeen recht toegekende vergoeding, die geen betrekking kan hebben op de vergoeding van de lichamelijke schade zoals zij gedekt is door deze wet, mag samengevoegd worden"},{"id":"e26","sourceId":"civil-code-book-6-extracontractual-liability-2024","passageId":"p-d63b41ef1d9c9dbb31a1cc4c","quote":"kan deze medecontractant de verweermiddelen inroepen die voortvloeien uit zijn contract met de benadeelde, uit de wetgeving inzake bijzondere contracten en uit de bijzondere verjaringsregels van toepassing op het contract. Dit is niet het geval bij vorderingen tot schadeloosstelling voor schade als gevolg van een aantasting van de fysieke of psychische integriteit of van een fout begaan met het opzet schade te veroorzaken."},{"id":"e27","sourceId":"civil-code-book-6-extracontractual-liability-2024","passageId":"p-d63b41ef1d9c9dbb31a1cc4c","quote":"kan deze laatste dezelfde verweermiddelen inroepen als zijn opdrachtgever op grond van paragraaf 1 kan inroepen"},{"id":"e28","sourceId":"civil-code-book-6-extracontractual-liability-2024","passageId":"p-db79b83c9a7fec6b4d5640b5","quote":"wordt zijn recht op schadeloosstelling verminderd in de mate waarin dit feit heeft bijgedragen tot het ontstaan van deze schade."},{"id":"e29","sourceId":"civil-code-book-6-extracontractual-liability-2024","passageId":"p-db79b83c9a7fec6b4d5640b5","quote":"De benadeelde heeft geen recht op schadeloosstelling indien een fout die hij zelf beging met het opzet schade te veroorzaken een van de oorzaken is van de schade die hij lijdt."},{"id":"e30","sourceId":"civil-code-book-6-extracontractual-liability-2024","passageId":"p-bcb334764c06fe82d821d13c","quote":"Er is evenwel geen aansprakelijkheid indien het verband tussen het tot aansprakelijkheid leidende feit en de schade dermate verwijderd is dat het kennelijk onredelijk zou zijn de schade toe te rekenen aan de persoon die wordt aangesproken."}],"actor":{"text":"Everyone: natural persons and private and public legal persons, including companies (art. 6.4); for employees acting in performance of their employment contract and for employers of a worker injured in an accident at work, see the exceptions.","evidenceIds":["e1","e18","e11","e21"]},"action":{"text":"Liable for damage caused to another by their fault, subject to the exceptions below; towards a worker injured in an accident at work the employer is open to a civil liability action only in the listed cases.","evidenceIds":["e1","e21"]},"conditions":[{"text":"Fault is a breach of a statutory rule imposing or forbidding certain conduct, or of the general duty of care.","evidenceIds":["e2"]},{"text":"The general duty of care requires the conduct of a prudent and reasonable person in the same circumstances; the requirements of good craftsmanship and good professional practice may be taken into account, among other factors.","evidenceIds":["e3","e4"]}],"exceptions":[{"text":"Force majeure: no liability under art. 6.5 when it is impossible to comply with the rule of conduct, unless the impossibility is due to one's own fault; its unforeseeable or unavoidable character is considered.","evidenceIds":["e5","e6","e7"]},{"text":"Other exclusion grounds include invincible error of fact or law, acting on a command of law or authority unless manifestly unlawful, and valid consent of the injured party to harm to interests it could dispose of (art. 6.8 also lists duress, necessity and self-defence).","evidenceIds":["e8","e9","e10"]},{"text":"An employee who causes damage to the employer or third parties in performing the employment contract is liable only for fraud, gross fault and light fault that occurs habitually rather than accidentally; this limit is mandatory (deviation only by a collective labour agreement declared generally binding, and only for liability towards the employer) (Employment Contracts Act 1978 art. 18, which art. 6.2 leaves applicable).","evidenceIds":["e11","e12","e13","e14"]},{"text":"Accident at work: whatever the rights under the Accidents at Work Act of 10 April 1971, the victim or the victim's beneficiaries keep the civil liability action only in the cases of its art. 46, § 1. Against the employer: the accident was caused intentionally; damage to the worker's goods; an accident on the way to or from work; a road traffic accident; or a serious breach of the welfare-at-work rules that exposed workers to the risk of accidents at work, after the inspectors had, in writing, pointed out the danger, notified the breaches found and prescribed suitable measures. Against the employer's agents or appointees, such as a colleague: intent, an accident on the way to or from work, or a road traffic accident. Against other persons liable for the accident (for example another company on the site) the action stays open. The action against the employer is not admitted where the employer proves that the accident is partly due to the injured worker's failure to follow safety instructions notified beforehand in writing, while the necessary safety equipment was made available. Compensation under general law cannot cover bodily harm as covered by that Act (art. 46, § 2).","evidenceIds":["e21","e22","e23","e24","e25"]},{"text":"Contracting parties: a party who claims under these rules for damage caused by non-performance of a contract can be met with the defences from that contract, from the rules on special contracts and from their special limitation periods; the auxiliary persons of the contracting party may use the same defences. This does not apply to harm to physical or psychological integrity or to a fault committed with intent to cause damage. The law or the contract may provide otherwise (art. 6.3).","evidenceIds":["e26","e27"]},{"text":"Causation and the injured party's own share: no liability where the link between the fact and the damage is so remote that attributing the damage would be manifestly unreasonable (art. 6.18, § 2); compensation is reduced to the extent that a fact for which the injured party is liable contributed to the damage, and is excluded where the injured party's own fault with intent to cause damage is one of the causes (art. 6.20, §§ 1 and 3, with further rules where both sides acted with intent).","evidenceIds":["e30","e28","e29"]}],"timing":[{"text":"Book 6 applies only to facts giving rise to liability that occurred after the Act of 7 February 2024 entered into force (1 January 2025 per the Justel header), not to future consequences of earlier facts (Act art. 44).","evidenceIds":["e15","e16","e17"]}],"limitations":["Research package rq-b57a03d0ad9718aba716879b5d681b83 (civil-code-book-6-extracontractual-liability-2024). Assigned passages p-24e83ade47b98628b706335a, p-a11c78fba16677e765ec1000; arts. 6.5-6.6 (p-b69d524c23a6890f49b0a568, p-c80d4a0404880fcc02827137) are neighbouring context.","Source: Act of 7 February 2024 inserting Book 6 into the Civil Code (Justel Dutch text; Gazette 1 July 2024, in force 1 January 2025 per the source register). Later amendments and force on 9 December 2026 were not verified.","Art. 6.6 § 2 lists five non-exhaustive factors; only good craftsmanship is quoted. Liability of employers for employees (art. 6.14) and of legal persons for their organs (art. 6.15) is liability without fault of their own and is not stated here.","For Flie: safety instructions, toolbox talks and inspection records kept per site may later show the care taken; Flie does not assess fault.","Arts. 6.9-6.11 further limit fault liability of minors (a minor under twelve is not liable; for a minor of twelve or more and for a person with a mental disorder the court may reduce or refuse compensation on equity grounds) and are not stated here.","Research proposition, not validated; the conditions and exceptions stated are not necessarily complete. Not legal advice and no executable rule.","The employee liability limit of art. 18 of the Employment Contracts Act 1978 is also recorded in lk-bd45fcae-a818-4a8a-9c71-895ba921368c. Art. 18, fifth and sixth paragraphs (a whistleblowing report under the Acts of 8 December 2022 and 28 November 2022 is not fraud, gross fault or habitual light fault) are not stated.","Occupational diseases: the coordinated laws of 3 June 1970 are not archived, so whether and how they limit the civil liability action against the employer is not stated here. The recourse of the accident insurer against the liable person (art. 47 of the Accidents at Work Act) is not described."],"authorityType":"LEGISLATION","relationships":[{"type":"DEPENDS_ON","target":"lk-52cf6067-c3a7-4d1a-a839-714cd82ead08","evidenceIds":["e15"],"note":"Applies only within the temporal scope of Book 6 (Act of 7 February 2024 art. 44)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e19","e20"],"note":"Start date that Justel shows for the text itself; it shows no later amendment for the quoted parts of Art. 6.5, Art. 6.6, Art. 6.7, Art. 6.8, Art. 6.2, Art. 44, Art. 6.4, Art. 18. The exceptions quote other provisions (Accidents at Work Act art. 46, older; Book 6 arts. 6.3, 6.18 and 6.20)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-684a2e0a-a34e-43bc-96f9-35140f02993c

- inputSha256: `e4d826f4a33b320f80f73f43df28ec59d8d7f4995d2e251e006b003bccebdb34`
- dependencyDigests: `{}`
- passages: cao-deposit-notice-2026-04-23/p-664e6f1c5e1c55e1c0fab0b9 (context), cao-deposit-notice-2026-04-23/p-9320b1da518dc0c7b8915b98 (cited), cao-deposit-notice-2026-04-23/p-a231cf63d9211762fbeb98bd (cited), cao-deposit-notice-2026-04-23/p-3814198bbd8a916ea18cc203 (context), pc124-time-credit-cao-binding-2026-09-15/p-03278e7473ef1a459dc11485 (cited), pc124-time-credit-cao-binding-2026-09-15/p-856723367ca35130e24da9d4 (context), pc124-time-credit-cao-binding-2026-09-15/p-f2f7df8c9a4c79654a8dfd7b (cited), pc124-time-credit-cao-binding-2026-09-15/p-6765519db709e65265f43f35 (context), pc124-time-credit-cao-binding-2026-09-15/p-fa9530e0ee3298dba839e8dc (cited), pc124-time-credit-cao-binding-2026-09-15/p-329a9af00daf696d667f1e18 (context), pc124-time-credit-cao-binding-2026-09-15/p-6ace070b8041b840114a18cf (cited), pc124-time-credit-cao-binding-2026-09-15/p-811f4d6e6ac2efc2cc081080 (cited), pc124-time-credit-cao-binding-2026-09-15/p-4867c8ee7756d3530dc4f0ba (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context), nar-cao-103-time-credit-coordinated/p-8b80e9391f7d0198d1269cc2 (context), nar-cao-103-time-credit-coordinated/p-dc39208605a52588abc6e84d (cited), nar-cao-103-time-credit-coordinated/p-7b9e680d568ef31643e86019 (context), nar-cao-table-2026-04/p-3612a7f32e2381cbcfe76265 (context), nar-cao-table-2026-04/p-bf0095c26c6b80d1ba89603b (cited), nar-cao-table-2026-04/p-e9b29f8ab1f67c39c515832d (context), pc124-cao-2015-12-10-time-credit-binding-royal-decree-2017-01-08/p-32506614a9cc4acd36c7ddd1 (context), pc124-cao-2015-12-10-time-credit-binding-royal-decree-2017-01-08/p-793fd2e47977112f100a43dd (cited), pc124-cao-2015-12-10-time-credit-binding-royal-decree-2017-01-08/p-c756768665405a96afd3094d (context), pc124-cao-2015-12-10-time-credit-binding-royal-decree-2017-01-08/p-0ca7cdf14e76f59ce95a2ed1 (context), pc124-cao-2015-12-10-time-credit-binding-royal-decree-2017-01-08/p-a107d2ce414eda5f9ebfe002 (cited), pc124-cao-2015-12-10-time-credit-binding-royal-decree-2017-01-08/p-813443a9ec77ef5e3a994d84 (context), pc124-cao-2015-12-10-time-credit-binding-royal-decree-2017-01-08/p-6af607565b08046a0c4aa977 (context), pc124-cao-2015-12-10-time-credit-binding-royal-decree-2017-01-08/p-e538f809a4e4b85b61e8572c (cited), pc124-cao-2023-06-26-time-credit-motive-binding-royal-decree-2023-12-25/p-ada9b3a79a59f80af6cbadea (context), pc124-cao-2023-06-26-time-credit-motive-binding-royal-decree-2023-12-25/p-b9288f5824146fa2b83926b6 (cited), pc124-cao-2023-06-26-time-credit-motive-binding-royal-decree-2023-12-25/p-52ed319e7f2503bce49e6497 (cited), pc124-cao-2023-06-26-time-credit-motive-binding-royal-decree-2023-12-25/p-96371dd91ef2b747cc8f07a5 (cited), pc124-cao-2023-06-26-time-credit-motive-binding-royal-decree-2023-12-25/p-791ca93dcbadec9833b57a02 (context), pc124-cao-2023-06-26-time-credit-motive-binding-royal-decree-2023-12-25/p-3956b09cd21ca4563e4c2df1 (cited), pc124-cao-2023-06-26-time-credit-motive-binding-royal-decree-2023-12-25/p-b69a492fbbcc386be085eb3e (context), pc124-cao-2023-06-26-time-credit-motive-binding-royal-decree-2023-12-25/p-ff2ef95d3f5a50e230ec6f40 (context), nar-cao-103-time-credit-coordinated/p-fb3781f0840112ea53e56771 (context), nar-cao-103-time-credit-coordinated/p-3086a13a61060c3e0901326d (cited), nar-cao-103-time-credit-coordinated/p-44d1eb5607305a0016896b27 (cited), nar-cao-103-time-credit-coordinated/p-4df8701e1431d1c29693d31e (context), nar-cao-103-ter-time-credit-2016/p-10efa3c6df965db4bcce7e3f (context), nar-cao-103-ter-time-credit-2016/p-f9ce0b13a036bf9989e94453 (cited), nar-cao-103-ter-time-credit-2016/p-579f6522acc043f440f2e0bc (context), nar-cao-103-ter-time-credit-2016/p-95df5a7adb4050ee63344f1c (cited), nar-cao-103-ter-time-credit-2016/p-9bef808176ddf1be4f13d37b (cited), nar-cao-103-ter-time-credit-2016/p-62199782bb57a4babf91ced3 (context), nar-cao-103-ter-time-credit-2016/p-416c8a3ce1ed12b9b2b51f80 (context), nar-cao-103-ter-time-credit-2016/p-7b8dbc47a47b1650ad8cdbd6 (context), nar-cao-103-ter-time-credit-2016/p-6a41240aee0c8a75c311d1e7 (cited), nar-cao-103-time-credit-coordinated/p-6ab8eaf13064cd5cd5fa7bf9 (context), nar-cao-103-time-credit-coordinated/p-d1548f222b9894a3bb5179c9 (cited), nar-cao-103-time-credit-coordinated/p-71b35ae6e7935e60eaae3717 (context), nar-cao-103-time-credit-coordinated/p-2f8b026652ec47da5f3f5d5d (context), nar-cao-103-time-credit-coordinated/p-e1c5e8a131e5ccf285295b40 (cited), nar-cao-103-time-credit-coordinated/p-9284aa7db57d0c498458123f (context), nar-cao-103-time-credit-coordinated/p-3a7540ad95a571809071769a (context), nar-cao-103-time-credit-coordinated/p-85f2e3c300cb7f7c8014e773 (cited), nar-cao-103-time-credit-coordinated/p-38c5046d5ec00ed801e12bb4 (cited), nar-cao-103-time-credit-coordinated/p-72c9d2df27ed5b828e10020a (context), nar-cao-103-time-credit-coordinated/p-e0d3694a821aa065e4ef7fd1 (context), nar-cao-103-time-credit-coordinated/p-d3998df8726b8dbbcec14840 (cited), nar-cao-103-time-credit-coordinated/p-4608c5ddedd596a1f4f81bd3 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-684a2e0a-a34e-43bc-96f9-35140f02993c","kind":"reference","title":"PC 124 deposit notice (2026) identifies agreement 199119 on time credit with motive, 1 July 2025 to 31 December 2026","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"cao-deposit-notice-2026-04-23","passageId":"p-9320b1da518dc0c7b8915b98","quote":"- onderwerp : Tijdskrediet met motief"},{"id":"e2","sourceId":"cao-deposit-notice-2026-04-23","passageId":"p-a231cf63d9211762fbeb98bd","quote":"- uitvoering van overeenkomst nummer 110211 van 27/06/2012\n- wijziging van overeenkomst nummer 181695 van 26/06/2023\n- geldigheidsduur : van 01/07/2025 tot 31/12/2026\n- registratienummer : 199119/CO/1240000."},{"id":"e3","sourceId":"pc124-time-credit-cao-binding-2026-09-15","passageId":"p-03278e7473ef1a459dc11485","quote":"Inhoudstafel van 7 oktober 2026\nNumac : 2026202182"},{"id":"e4","sourceId":"pc124-time-credit-cao-binding-2026-09-15","passageId":"p-f2f7df8c9a4c79654a8dfd7b","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 5 februari 2026, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende het tijdskrediet met motief."},{"id":"e5","sourceId":"pc124-time-credit-cao-binding-2026-09-15","passageId":"p-fa9530e0ee3298dba839e8dc","quote":"Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing op de werkgevers en de arbeiders van de ondernemingen die behoren tot het Paritair Comité voor het bouwbedrijf."},{"id":"e6","sourceId":"pc124-time-credit-cao-binding-2026-09-15","passageId":"p-6ace070b8041b840114a18cf","quote":"Art. 3. In toepassing van artikel 4, § 4 van de voormelde collectieve arbeidsovereenkomst nr. 103, hebben de in artikel 1 bedoelde arbeiders recht op een voltijds tijdskrediet of een halftijdse loopbaanvermindering :\n- tot maximaal 51 maanden voor de motieven bepaald in artikel 4, § 1, a°, b° en c° van de voormelde collectieve arbeidsovereenkomst nr. 103;\n- tot maximaal 36 maanden voor het volgen van een opleiding zoals bepaald in artikel 4, § 2 van de voormelde collectieve arbeidsovereenkomst nr. 103.\nHOOFDSTUK III. - Geldigheidsduur"},{"id":"e7","sourceId":"pc124-time-credit-cao-binding-2026-09-15","passageId":"p-811f4d6e6ac2efc2cc081080","quote":"Art. 4. Deze collectieve arbeidsovereenkomst is gesloten voor een bepaalde duur. Zij treedt in werking op 1 juli 2025 en houdt op van kracht te zijn op 31 december 2026.\nDeze collectieve arbeidsovereenkomst heft vanaf 1 juli 2025 de collectieve arbeidsovereenkomst van 26 juni 2023 betreffende het tijdskrediet met motief (registratienummer 181695/CO/124) op, met uitzondering van hoofdstukken I en III (wijziging van de collectieve arbeidsovereenkomst van 10 december 2015 betreffende het tijdskrediet; registratienummer : 132264/CO/124) dat van toepassing blijft met dezelfde geldigheidsduur en opzegmodaliteiten als de voormelde collectieve arbeidsovereenkomst van 10 december 2015 die het wijzigt."},{"id":"e8","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e9","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan"},{"id":"e10","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"},{"id":"e11","sourceId":"nar-cao-103-time-credit-coordinated","passageId":"p-dc39208605a52588abc6e84d","quote":"is de instemming van de werkge-\nver vereist wanneer deze ten hoogste 10 werknemers tewerkstelt op 30 juni van het jaar voorafgaand aan\nhet jaar tijdens hetwelk de schriftelijke kennisgeving overeenkomstig artikel 12 wordt verricht."},{"id":"e12","sourceId":"nar-cao-table-2026-04","passageId":"p-bf0095c26c6b80d1ba89603b","quote":"Algemeen verbindend verklaard bij KB van 25\nbaanvermindering en landingsbanen augustus 2012 (BS van 31 augustus 2012)"},{"id":"e13","sourceId":"pc124-cao-2015-12-10-time-credit-binding-royal-decree-2017-01-08","passageId":"p-793fd2e47977112f100a43dd","quote":"zijn de werknemers met\nindépendante à titre complémentaire sont exclus du champ d’applica- een zelfstandige activiteit in bijberoep uitgesloten van het toepassings-\ntion du droit au crédit-temps. gebied van het recht op tijdskrediet."},{"id":"e14","sourceId":"pc124-cao-2015-12-10-time-credit-binding-royal-decree-2017-01-08","passageId":"p-a107d2ce414eda5f9ebfe002","quote":"overgenomen collectieve arbeidsovereenkomst van 10 december 2015,"},{"id":"e15","sourceId":"pc124-cao-2015-12-10-time-credit-binding-royal-decree-2017-01-08","passageId":"p-e538f809a4e4b85b61e8572c","quote":"Elle est conclue pour une durée indéterminée, étant entendu qu’elle Zij wordt gesloten voor een onbepaalde tijd met dien verstande dat"},{"id":"e16","sourceId":"pc124-cao-2023-06-26-time-credit-motive-binding-royal-decree-2023-12-25","passageId":"p-b9288f5824146fa2b83926b6","quote":"- van voltijds tijdskrediet en halftijdse loopbaanvermindering voor - du crédit-temps à temps plein et d’une diminution de carrière à"},{"id":"e17","sourceId":"pc124-cao-2023-06-26-time-credit-motive-binding-royal-decree-2023-12-25","passageId":"p-b9288f5824146fa2b83926b6","quote":"geschieden door de werkgever in de onderneming zelf."},{"id":"e18","sourceId":"pc124-cao-2023-06-26-time-credit-motive-binding-royal-decree-2023-12-25","passageId":"p-52ed319e7f2503bce49e6497","quote":"syndicale delegatie of, bij ontstentenis, via aanplakking ter kennis"},{"id":"e19","sourceId":"pc124-cao-2023-06-26-time-credit-motive-binding-royal-decree-2023-12-25","passageId":"p-3956b09cd21ca4563e4c2df1","quote":"overgenomen collectieve arbeidsovereenkomst van 26 juni 2023,"},{"id":"e20","sourceId":"pc124-cao-2023-06-26-time-credit-motive-binding-royal-decree-2023-12-25","passageId":"p-96371dd91ef2b747cc8f07a5","quote":"geldigheidsduur en opzegmodaliteiten als de voormelde collectieve"},{"id":"e21","sourceId":"nar-cao-103-time-credit-coordinated","passageId":"p-3086a13a61060c3e0901326d","quote":"moet de werknemer door een arbeidsover-\neenkomst met de werkgever verbonden zijn geweest gedurende 24 maanden die voorafgaan aan de schrif-\ntelijke kennisgeving"},{"id":"e22","sourceId":"nar-cao-103-time-credit-coordinated","passageId":"p-44d1eb5607305a0016896b27","quote":"laten\naansluiten op een ouderschapsverlof"},{"id":"e23","sourceId":"nar-cao-103-ter-time-credit-2016","passageId":"p-f9ce0b13a036bf9989e94453","quote":"2) hun arbeidsprestaties verminderen tot een halftijdse betrekking voor zover zij ten\nminste 3/4de van een voltijdse betrekking in de onderneming tewerkgesteld zijn ge-\ndurende de 12 maanden die voorafgaan aan de schriftelijke kennisgeving"},{"id":"e24","sourceId":"nar-cao-103-ter-time-credit-2016","passageId":"p-9bef808176ddf1be4f13d37b","quote":"“36 of 48 maanden” gewijzigd in “36 of 51 maanden”"},{"id":"e25","sourceId":"nar-cao-103-ter-time-credit-2016","passageId":"p-95df5a7adb4050ee63344f1c","quote":"De perioden vermeld in § 1 en § 2 mogen samen niet meer dan 51 maanden bedra-\ngen."},{"id":"e26","sourceId":"nar-cao-103-ter-time-credit-2016","passageId":"p-6a41240aee0c8a75c311d1e7","quote":"kan niet worden opge-\nnomen in combinatie met een niet-toegelaten bezoldigde of zelfstandige activiteit die\nde werknemer aanvangt of uitbreidt."},{"id":"e27","sourceId":"nar-cao-103-time-credit-coordinated","passageId":"p-d1548f222b9894a3bb5179c9","quote":"wordt evenwel verminderd tot 2 weken"},{"id":"e28","sourceId":"nar-cao-103-time-credit-coordinated","passageId":"p-e1c5e8a131e5ccf285295b40","quote":"1) 3 maanden vooraf wanneer de werkgever meer dan 20 werknemers tewerkstelt;\n2) 6 maanden vooraf wanneer de werkgever ten hoogste 20 werknemers tewerkstelt."},{"id":"e29","sourceId":"nar-cao-103-time-credit-coordinated","passageId":"p-85f2e3c300cb7f7c8014e773","quote":"Binnen een maand na de schriftelijke kennisgeving als verricht overeenkomstig artikel 12, kan de werk-\ngever de uitoefening van het recht op voltijds tijdskrediet, halftijdse of 1/5de loopbaanvermindering, als\nbedoeld in de artikelen 3, 4 en 8, uitstellen om ernstige interne of externe redenen."},{"id":"e30","sourceId":"nar-cao-103-time-credit-coordinated","passageId":"p-38c5046d5ec00ed801e12bb4","quote":"gaat in uiterlijk 6 maanden te rekenen vanaf de dag waarop het uitgeoefend zou zijn als er geen uit-\nstel was geweest."},{"id":"e31","sourceId":"nar-cao-103-time-credit-coordinated","passageId":"p-d3998df8726b8dbbcec14840","quote":"meer bedraagt dan 5 % van het totale aantal van de in de onderneming of\nde dienst tewerkgestelde werknemers, wordt voor de afwezigheden een voorkeur- en planningsmecha-\nnisme toegepast"}],"actor":{"text":"PC 124 joint committee for the construction industry.","evidenceIds":["e1"]},"action":{"text":"The notice identifies agreement 199119 of 5 February 2026 on time credit with motive, implementing NAR agreement 110211 and amending 181695 of 26 June 2023. The royal decree of 15 September 2026 (Gazette of 7 October 2026, numac 2026202182) makes the agreement generally binding; under art. 4, § 4 of NLC agreement no. 103 it gives the manual workers of PC 124 undertakings a right to full-time time credit or half-time career reduction with motive. That right depends on the conditions below and is limited by the exceptions: employers with at most 10 workers, workers with a self-employed secondary activity and functions excluded by the employer.","evidenceIds":["e1","e2","e3","e4","e5","e6","e11","e13","e16"]},"conditions":[{"text":"Worker: bound by an employment contract with the employer for the 24 months before the written notification, unless the time credit directly follows parental leave that is used up for all entitled children (NLC agreement no. 103, art. 5, §§ 2 and 3); for the half-time reduction also employed for at least three quarters of full time in the 12 months before the notification (art. 4, § 5, as replaced by agreement no. 103 ter). The time credit cannot be combined with a non-permitted paid or self-employed activity that the worker starts or extends (art. 4, § 3, for the motives of § 1, a), b) and c), and for training).","evidenceIds":["e21","e22","e23","e24","e26"]},{"text":"Notification and start: the worker gives written notice 3 months ahead where the employer has more than 20 workers, 6 months ahead where it has at most 20, unless they agree otherwise in writing (art. 12, § 1); 2 weeks where time credit under art. 4 directly follows used-up palliative leave (art. 12, § 4). Within one month the employer may postpone the exercise for serious internal or external reasons; the right then starts at the latest 6 months after the day on which it would have been exercised (art. 14, §§ 1 and 2). Where more than 5% of the workers of the undertaking or service use such rights at the same time, a preference and planning mechanism applies (art. 16, § 1).","evidenceIds":["e27","e28","e29","e30","e31"]}],"exceptions":[{"text":"Small employers: an employer who employed at most 10 workers on 30 June of the year before the year of the written notification must consent before the right can be exercised (art. 11, § 4, of NLC agreement no. 103, generally binding under the royal decree of 25 August 2012 according to the NLC list of agreements).","evidenceIds":["e11","e12"]},{"text":"Workers with a self-employed secondary activity are excluded from the right to time credit (art. 3, § 1, of the PC 124 agreement of 10 December 2015, 132264/CO/124, for an indefinite period, generally binding under the royal decree of 8 January 2017).","evidenceIds":["e13","e14","e15"]},{"text":"Functions excluded by the employer: the employer may draw up a list of functions that are excluded from full-time time credit and half-time reduction for the motives of art. 4, § 1, a), b) and c), and § 2, of NLC agreement no. 103 (and from the 1/5 reduction), and makes it known through the trade-union delegation or, failing that, by posting it up. A dispute about the list can be brought before the conciliation office of the joint committee. (Art. 3, § 2, of agreement 132264, as replaced by art. 4 of agreement 181695 of 26 June 2023, generally binding under the royal decree of 25 December 2023; that chapter III stays in force under art. 4 of agreement 199119.)","evidenceIds":["e16","e17","e18","e19","e20","e7"]}],"timing":[{"text":"Valid 1 July 2025 to 31 December 2026 (notice and art. 4 of the agreement). From 1 July 2025 it repeals agreement 181695 of 26 June 2023 except its chapters I and III, which amend the time-credit agreement of 10 December 2015 (132264/CO/124) and stay in force with that agreement's term and notice rules.","evidenceIds":["e2","e7"]},{"text":"General binding effect: the royal decree of 15 September 2026 was published in the Official Gazette of 7 October 2026. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the agreement's entry into force but never more than one year before its publication, so the agreement, valid from 1 July 2025, is generally binding from 7 October 2025. From 1 July to 6 October 2025 it bound the signatory organisations and their member employers (art. 19); whether it bound other PC 124 employers for that period (for example under art. 26 of the Act) is not established.","evidenceIds":["e3","e8","e9","e10","e7"]}],"quantities":[{"text":"Up to 51 months for the motives of art. 4, § 1, a), b) and c) of NLC agreement no. 103; up to 36 months for training under art. 4, § 2 of that agreement (art. 3).","evidenceIds":["e6"]},{"text":"The periods for the motives of art. 4, § 1, and for training (§ 2) may together not exceed 51 months (art. 4, § 8, of NLC agreement no. 103, as replaced by agreement no. 103 ter).","evidenceIds":["e25"]}],"limitations":["Research package rq-8cc5dd3e200b6facd4a75d2139e8c229; Belgian Official Gazette notice of 23 April 2026 (NUMAC 2026201144, per the source manifest) listing deposited collective agreements under art. 25 of the Act of 5 December 1968. A deposit notice (CAO deposit notice) records subject, dates, scope and registration number; it is not the text of the collective agreement.","Later amendments, a successor agreement from 1 January 2027 and current applicability are unverified. The agreement is generally binding by royal decree of 15 September 2026 (see the update below). NLC agreement no. 103 itself is summarised only for the conditions and exceptions stated here; the motives of art. 4, § 1, the documents that prove them, the minimum periods, the deduction of earlier periods (art. 7) and the interruption benefits are not described. Its arts. 5, 11, 12, 14 and 16 are quoted from the coordinated text of 27 April 2015; the archived amending agreements nos. 103 ter, 103/4, 103/5, 103/6 and 103/7 do not change the consent rule of art. 11, § 4.","The entry continues in passage p-a231cf63d9211762fbeb98bd, outside this package; it was read only to complete this entry. Textile, chemical, coachwork, non-ferrous and other committee entries in this package are outside scope.","Update 2026-12-10: the royal decree of 15 September 2026 making agreement 199119 generally binding, with the agreement annexed (pc124-time-credit-cao-binding-2026-09-15, Gazette of 7 October 2026), is now archived; evidence e3-e7 quote it. It settles the binding status and the content that the notice did not give (51 and 36 months). The notice calls the effect on 181695 an amendment; the agreement text repeals 181695 except chapters I and III. The agreement ends on 31 December 2026; nothing later is archived.","No executable rule; the conditions and exceptions stated are not necessarily complete.","LR5 improvement 2026-12-11: added the start of the general binding effect (7 October 2025, art. 32 of the Act of 5 December 1968, one year before the Gazette of 7 October 2026), quoted in e8, e9, e10; the agreement itself is valid from 1 July 2025.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from pc124-time-credit-cao-binding-2026-09-15 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-a152829a-8c45-46fc-bb89-cc7000f202b0

- inputSha256: `2aee9cd3d65547aad660ae0db2f05711dfbc3a6828d7dadc9a7f5e86319dbcb5`
- dependencyDigests: `{}`
- passages: constructiv-statutes-cao-2016/p-f0ac010e995acf3a9139700e (context), constructiv-statutes-cao-2016/p-ffd5b64ded0b67d5c52ca873 (cited), constructiv-statutes-cao-2016/p-4b23c9f0177075da41d696ab (cited), constructiv-statutes-cao-2016/p-5294988411f1501e59beb78a (cited), constructiv-statutes-cao-2016/p-f08b538c951fd7ea03bb2605 (context), constructiv-statutes-cao-2016/p-9038edb5d8182f1d4d83f28b (context), constructiv-statutes-cao-2016/p-2fdfba92833b0ebbe21c9624 (cited), constructiv-statutes-cao-2016/p-4f97826d90cc980fe9736584 (context), constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11/p-6ee9b98ca4e33f7e140a7fb4 (context), constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11/p-ad41b42967da3c1081679444 (cited), constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11/p-dbcd90176cb96568fdda19c1 (context), constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11/p-709f2f04ea5fa5326245041c (cited), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03/p-47214855143fd3676d202ff0 (context), constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03/p-b6560837f44889b97e619711 (cited), constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03/p-4e7c30784d3b74ed24b6d0ab (context), constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03/p-513fbebe137d3401f59a5072 (cited), constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03/p-6b5a167b51b51c7924a42bb4 (context), constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03/p-8ff9d35300c0a405aa66fdd8 (cited), constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03/p-bcd089dfdbbc01f8287841ea (context), constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03/p-90e1cd85c384c02939c518f5 (context), constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03/p-e1b32dab4b0c2f889f679ca8 (cited), pc124-cao-2026-10-15-flexi-jobs/p-634b20584378e56a2efb9a54 (context), pc124-cao-2026-10-15-flexi-jobs/p-e14c380063eee24b2bc23893 (cited), pc124-cao-2026-10-15-flexi-jobs/p-2e2a59ea9e9e8f7313ec3eae (context), pc124-cao-2026-10-15-flexi-jobs/p-7fba6b603f381e55e7e74f7c (context), pc124-cao-2026-10-15-flexi-jobs/p-aa28c3572e19e38f7dad0588 (cited), pc124-cao-2026-10-15-flexi-jobs/p-81adee40570179287ab541c3 (cited), pc124-cao-2026-10-15-flexi-jobs/p-b8fbfff853629a0e54116226 (context), pc124-cao-2026-10-15-flexi-jobs/p-43803c41e23c3814476710f5 (cited), pc124-cao-2026-10-15-flexi-jobs/p-f1240f4a203a0decb3b246ad (context), pc124-cao-2026-10-15-flexi-jobs/p-e94e3231a2fd2049aec1685c (cited), pc124-cao-2026-07-16-flexi-jobs/p-21bf352c5b2fae000b3f8bb1 (context), pc124-cao-2026-07-16-flexi-jobs/p-d0887930aeafcb8e61b6de9f (cited), pc124-cao-2026-07-16-flexi-jobs/p-a039de929563cba248f2d3cd (context), rsz-fbz-table-2027-1/p-e5faa90d231c9c411bc0b653 (context), rsz-fbz-table-2027-1/p-e193ee9a801d2969ed8c7dda (cited), rsz-fbz-table-2027-1/p-b23d576641723cb8ce5c2895 (context), pc124-stamps-cao-binding-2014-04-28/p-f9b1e9865fdddb8948c9df9f (context), pc124-stamps-cao-binding-2014-04-28/p-31707deff862c801a993673a (cited), pc124-stamps-cao-binding-2014-04-28/p-cbbfd004b1bb9fd6d0c72915 (context), pc124-stamps-cao-binding-2014-04-28/p-3225c4af9b6ef6a930554311 (context), pc124-stamps-cao-binding-2014-04-28/p-e95e3a7d1f0bdd36b33230ed (cited), pc124-stamps-cao-binding-2014-04-28/p-5eb2f120467431459045c8c6 (cited), pc124-stamps-cao-binding-2014-04-28/p-7c7d6cfbf113ba5f296173bb (cited), pc124-stamps-cao-binding-2014-04-28/p-f06f5131033f6a84e4ac64cf (context), pc124-cao-2006-02-09-fbz-contribution-binding-royal-decree-2006-08-05/p-1c03b2465496a3f867e6b7fd (context), pc124-cao-2006-02-09-fbz-contribution-binding-royal-decree-2006-08-05/p-54a45c9dc22841b49021946f (cited), pc124-cao-2006-02-09-fbz-contribution-binding-royal-decree-2006-08-05/p-afa9a84d7aecffce3f4adb75 (context), pc124-cao-2006-02-09-fbz-contribution-binding-royal-decree-2006-08-05/p-3298a2af99686c98c6c4200a (context), pc124-cao-2006-02-09-fbz-contribution-binding-royal-decree-2006-08-05/p-8206f6ad6663c1d3fcea4358 (cited), pc124-cao-2006-02-09-fbz-contribution-binding-royal-decree-2006-08-05/p-91bac9621be7294ddc7e3267 (context), pc124-stamps-cao-binding-2019-06-23/p-2ecbccdeb1170620c0bd7927 (context), pc124-stamps-cao-binding-2019-06-23/p-ab1a72d8fbd8ce333f618f10 (cited), pc124-stamps-cao-binding-2019-06-23/p-257c643c8b6e1dc4a214595e (context), pc124-stamps-cao-binding-2019-06-23/p-12025d501fb8151fe7cfe714 (context), pc124-stamps-cao-binding-2019-06-23/p-c2837441aa5b614180ada3f4 (cited), pc124-stamps-cao-binding-2019-06-23/p-f46e3b0039289c694e3cc7de (context), pc124-stamps-cao-binding-2019-06-23/p-817354f82bc777940b4e16b2 (cited), pc124-stamps-cao-binding-2019-06-23/p-0471cc1b388e8664578b6ceb (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a152829a-8c45-46fc-bb89-cc7000f202b0","kind":"obligation","title":"PC 124 employers must pay Constructiv contributions for their manual workers according to their category (with exceptions for flexi-job workers from 1 July 2026 to 30 June 2027 and, for some of the contributions, for students, apprentices and foreign employers, see the exceptions)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"constructiv-statutes-cao-2016","passageId":"p-ffd5b64ded0b67d5c52ca873","quote":"Artikel 27 § 1. De werkgevers, die conform het"},{"id":"e2","sourceId":"constructiv-statutes-cao-2016","passageId":"p-ffd5b64ded0b67d5c52ca873","quote":"Koninklijk besluit van 4 maart 1975 houdende"},{"id":"e3","sourceId":"constructiv-statutes-cao-2016","passageId":"p-ffd5b64ded0b67d5c52ca873","quote":"de arbeiders die ze tewerkstellen, de bijdragen te"},{"id":"e4","sourceId":"constructiv-statutes-cao-2016","passageId":"p-ffd5b64ded0b67d5c52ca873","quote":"waarin ze zijn gerangschikt, volgens de aard van"},{"id":"e5","sourceId":"constructiv-statutes-cao-2016","passageId":"p-ffd5b64ded0b67d5c52ca873","quote":"hun activiteit en het aantal tewerkgestelde"},{"id":"e6","sourceId":"constructiv-statutes-cao-2016","passageId":"p-5294988411f1501e59beb78a","quote":"Artikel 28 § 1. Het is deze werkgevers niet"},{"id":"e7","sourceId":"constructiv-statutes-cao-2016","passageId":"p-5294988411f1501e59beb78a","quote":"arbeidsovereenkomst in te roepen om de"},{"id":"e8","sourceId":"constructiv-statutes-cao-2016","passageId":"p-2fdfba92833b0ebbe21c9624","quote":"treedt in werking op 1 oktober 2016 en wordt entre en vigueur le 1er octobre 2016 et est conclue"},{"id":"e9","sourceId":"constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11","passageId":"p-ad41b42967da3c1081679444","quote":"Article 1er. Est rendue obligatoire la convention collective de travail Artikel 1. Algemeen verbindend wordt verklaard de als bijlage\ndu 30 juin 2016, reprise en annexe, conclue au sein de la Commission overgenomen collectieve arbeidsovereenkomst van 30 juni 2016,\nparitaire de la construction, relative à la modification et la coordination gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de\ndes statuts du ″Fonds de sécurité d’existence des ouvriers de la wijziging en de coördinatie van de statuten van het ″Fonds voor\nconstruction - fbz-fse Constructiv″ dans le cadre de l’intégration des bestaanszekerheid van de werklieden uit het bouwbedrijf - fbz-fse\nfonds sectoriels. Constructiv″ in het kader van de integratie van de sectorfondsen."},{"id":"e10","sourceId":"constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11","passageId":"p-709f2f04ea5fa5326245041c","quote":"MONITEUR BELGE — 07.09.2017 — BELGISCH STAATSBLAD 82473"},{"id":"e11","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e12","sourceId":"constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03","passageId":"p-b6560837f44889b97e619711","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 19 maart 2026, gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van de statuten van het fonds voor bestaanszekerheid \"Constructiv\"."},{"id":"e13","sourceId":"constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03","passageId":"p-513fbebe137d3401f59a5072","quote":"Inhoudstafel van 18 december 2026"},{"id":"e14","sourceId":"constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03","passageId":"p-8ff9d35300c0a405aa66fdd8","quote":"Artikel 4, § 1 van de statuten van Constructiv wordt aangevuld met een punt 16° dat als volgt luidt :\n\"16° een aanvullende vergoeding ten voordele van de arbeiders in een landingsbaan.\""},{"id":"e15","sourceId":"constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03","passageId":"p-e1b32dab4b0c2f889f679ca8","quote":"De als bijlage opgenomen wijziging treedt in werking op 1 januari 2026."},{"sourceId":"constructiv-statutes-cao-2016","passageId":"p-4b23c9f0177075da41d696ab","quote":"juli 1987 betreffende de tijdelijke arbeid, oe du 24 juillet 1987 sur le travail temporaire, le travail\nuitzendarbeid en het ter beschikking stellen van intérimaire et la mise de travailleurs à disposition\nwerknemers ten behoeve van gebruikers, zijn de d'utilisateurs, les agences d'intérim agréées qui\nerkende uitzendkantoren die uitzendkrachten ter mettent des intérimaires à la disposition\nbeschikking stellen van bouwbedrijven ertoe d'entreprises de construction sont tenues, pour les\ngehouden voor de arbeiders die zij ter beschikking ouvriers qu'elles mettent à disposition, de payer les\nstellen, de bijdragen te betalen die geldig zijn voor cotisations s'appliquant à ces entreprises de\ndie bouwbedrijven, overeenkomstig de regel","id":"e16"},{"id":"e17","sourceId":"pc124-cao-2026-10-15-flexi-jobs","passageId":"p-e14c380063eee24b2bc23893","quote":"voor het Bouwbedrijf ressorteren en op de paritaire de la Construction et aux ouvriers qu'ils"},{"id":"e18","sourceId":"pc124-cao-2026-10-15-flexi-jobs","passageId":"p-aa28c3572e19e38f7dad0588","quote":"Artikel 6. Voor de arbeiders tewerkgesteld met Article 6. Pour les ouvriers occupés sous\neen flexi-job overeenkomst door een contrat flexi-job par une entreprise visée à\nonderneming bedoeld in artikel 1 zijn de l'article 1er, les cotisations sectorielles de\nsectorale bestaanszekerheidsbijdragen, sécurité d'existence, y compris les cotisations\ninclusief de bijdragen voor getrouwheidszegels pour les timbres fidélité et les timbres\nen weerverletzegels, niet verschuldigd. intempéries, ne sont pas dues."},{"id":"e19","sourceId":"pc124-cao-2026-10-15-flexi-jobs","passageId":"p-81adee40570179287ab541c3","quote":"artikel 1 zijn bijgevolg uitgesloten van alle conséquent exclus de tous les avantages\nsectorale bestaanszekerheidsvoordelen. sectoriels de sécurité d'existence."},{"id":"e20","sourceId":"pc124-cao-2026-10-15-flexi-jobs","passageId":"p-43803c41e23c3814476710f5","quote":"Ze treedt in werking op 1juli 2026 en verstrijkt op entre en vigueur le 1er juillet 2026 et expire le 30\n30juni 2027. juin 2027."},{"id":"e21","sourceId":"pc124-cao-2026-10-15-flexi-jobs","passageId":"p-e94e3231a2fd2049aec1685c","quote":"komst van 16juli 2026 betreffende de flexi-jobs travail du 16 juillet 2026 relative aux flexi-jobs"},{"id":"e22","sourceId":"pc124-cao-2026-07-16-flexi-jobs","passageId":"p-d0887930aeafcb8e61b6de9f","quote":"inclusief de bijdragen voor getrouwheidszegels pour les timbres fidélité et les timbres"},{"id":"e23","sourceId":"rsz-fbz-table-2027-1","passageId":"p-e193ee9a801d2969ed8c7dda","quote":"De forfaitaire en procentuele bestaanszekerheidsbijdragen worden niet geïnd voor de flexi werknemers. (CAO van 16 juli 2026)"},{"id":"e24","sourceId":"pc124-stamps-cao-binding-2014-04-28","passageId":"p-31707deff862c801a993673a","quote":"Deze collectieve arbeidsovereenkomst is niet van toepassing op de tewerkstellingen van personen met een arbeidsovereenkomst voor studenten, bedoeld in titel VII van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten."},{"id":"e25","sourceId":"pc124-stamps-cao-binding-2014-04-28","passageId":"p-e95e3a7d1f0bdd36b33230ed","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 12 september 2013"},{"id":"e26","sourceId":"pc124-stamps-cao-binding-2014-04-28","passageId":"p-5eb2f120467431459045c8c6","quote":"een globale bijdrage van 9,12 pct. verschuldigd"},{"id":"e27","sourceId":"pc124-stamps-cao-binding-2014-04-28","passageId":"p-7c7d6cfbf113ba5f296173bb","quote":"zijn aan dit fonds bovendien een bijdrage verschuldigd van 2,10 pct"},{"id":"e28","sourceId":"pc124-cao-2006-02-09-fbz-contribution-binding-royal-decree-2006-08-05","passageId":"p-54a45c9dc22841b49021946f","quote":"gelijk is aan 024, 026, 044, 054, 224, 226, 244 of 254 en met uitzondering pour lesquelles la caractéristique ″type de contrat d’apprentissage″\nvan de tewerkstellingen waarvoor het kenmerk ″type leercontract″ is est mentionnée, comme suit :"},{"id":"e29","sourceId":"pc124-cao-2006-02-09-fbz-contribution-binding-royal-decree-2006-08-05","passageId":"p-8206f6ad6663c1d3fcea4358","quote":"overgenomen collectieve arbeidsovereenkomst van 9 februari 2006, du 9 février 2006, reprise en annexe, conclue au sein de la Commission"},{"id":"e30","sourceId":"pc124-stamps-cao-binding-2019-06-23","passageId":"p-ab1a72d8fbd8ce333f618f10","quote":"De bepalingen van deze overeenkomst over de betaling van de bijdragen en de uitgifte en de valorisatie van de getrouwheidszegels zijn evenwel niet van toepassing op de buitenlandse werkgever gevestigd in één van de Lidstaten van de Europese Unie en op de arbeiders die zij tijdelijk in België tewerkstellen, wanneer deze arbeiders, voor de periode van tewerkstelling in België, reeds voordelen genieten, die vergelijkbaar zijn met de getrouwheidszegels."},{"id":"e31","sourceId":"pc124-stamps-cao-binding-2019-06-23","passageId":"p-ab1a72d8fbd8ce333f618f10","quote":"De bepalingen van deze overeenkomst over de betaling van de bijdragen en de uitgifte en de valorisatie van de weerverletzegels zijn niet van toepassing op buitenlandse werkgevers en op de arbeiders die zij tijdelijk in België tewerkstellen."},{"id":"e32","sourceId":"pc124-stamps-cao-binding-2019-06-23","passageId":"p-c2837441aa5b614180ada3f4","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 14 februari 2019"},{"id":"e33","sourceId":"pc124-stamps-cao-binding-2019-06-23","passageId":"p-817354f82bc777940b4e16b2","quote":"Deze collectieve arbeidsovereenkomst treedt in werking op 1 januari 2019."}],"actor":{"text":"Employers falling under PC 124 under the royal decree of 4 March 1975 establishing the joint committee, as amended.","evidenceIds":["e1","e2"]},"action":{"text":"Must pay, for the manual workers they employ, the contributions fixed for the category in which they are classified according to the nature of their activity and number of employees. For workers under a flexi-job contract see the exception that applies from 1 July 2026; for students, apprentices and workers of foreign employers some of the contributions are not due (see the exceptions).","evidenceIds":["e3","e4","e5","e24","e28","e30"]},"conditions":[{"text":"For manual workers whom a recognised temporary-work agency places with construction firms, the agency, not the construction firm, pays the contributions that apply to those firms, under the rule of § 1 (art. 27, § 2, which refers to art. 12 of the Act of 24 July 1987; recorded with its conditions in lk-042f87eb-a061-40cf-b0d0-143c00d0d6e0).","evidenceIds":["e16"]}],"exceptions":[{"text":"They may not invoke nullity of the employment contract (e.g. through breach of labour police rules) to avoid art. 27 (art. 28, § 1).","evidenceIds":["e6","e7"]},{"text":"Manual workers employed by a PC 124 undertaking under a flexi-job contract: the sectoral subsistence-security contributions, including those for fidelity and bad-weather stamps, are not due for them, and they are excluded from all sectoral subsistence-security benefits (art. 6 of the PC 124 agreement of 15 October 2026 on flexi-jobs, 202768/CO/124, in force from 1 July 2026 to 30 June 2027 under its art. 8; it replaces the agreement of 16 July 2026, 201194/CO/124, which had the same clause). The RSZ table for the first quarter of 2027 (instruction, not law) says that neither the flat-rate nor the percentage contributions are collected for flexi-job workers. On the binding force of the agreement, see the limitations.","evidenceIds":["e17","e18","e19","e20","e21","e22","e23"]},{"text":"Persons employed under a student contract (title VII of the Act of 3 July 1978): the agreement on fidelity and bad-weather stamps does not apply to them, so its contributions (9.12%, and 2.10% in categories A and B) are not due for them (art. 1, § 1, last paragraph, of the PC 124 agreement of 12 September 2013, 117345/CO/124, generally binding under the royal decree of 28 April 2014; also lk-43ec42ea-fc19-493d-87ed-fc4bd86b0e63). This exception covers the stamp contributions only; for the contributions collected by the RSZ see the limitations.","evidenceIds":["e24","e25","e26","e27"]},{"text":"Employments for which the DmfA characteristic 'type of apprenticeship contract' ('type leercontract') is indicated are left out of the flat-rate contribution: art. 3, first paragraph, of the agreement of 3 June 2004, as replaced by art. 2 of the agreement of 9 February 2006 (78902/CO/124), generally binding under the royal decree of 5 August 2006. This exception covers the flat-rate contribution only (also recorded in lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45).","evidenceIds":["e28","e29"]},{"text":"Foreign employers with workers temporarily in Belgium: the bad-weather stamp contribution is not due. The fidelity stamp contribution is not due either where the employer is established in an EU Member State and the workers already enjoy, for the period in Belgium, benefits comparable to the fidelity stamps (art. 1, § 2, of agreement 117345/CO/124, as replaced from 1 January 2019 by art. 2 of the agreement of 14 February 2019, 151099/CO/124, generally binding under the royal decree of 23 June 2019; also lk-df7970ae-cc93-4ff3-b7e8-aa0c6708e87c).","evidenceIds":["e30","e31","e32","e33"]}],"timing":[{"text":"The agreement is generally binding under the royal decree of 11 August 2017 (Gazette 7 September 2017), with effect from 1 October 2016: under art. 32 of the Act of 5 December 1968 such a decree takes effect on the day the agreement enters into force, but never more than one year before its publication.","evidenceIds":["e9","e10","e11","e8"]},{"text":"The agreement of 19 March 2026, made generally binding by the royal decree of 3 December 2026 (Gazette 18 December 2026), only adds point 16° (a supplementary allowance for workers in an end-of-career job) to art. 4, § 1, of the statutes from 1 January 2026; it does not change the rule recorded here.","evidenceIds":["e12","e13","e14","e15"]}],"limitations":["Research package rq-e929ab12b9da432196f0751d6e640ea5; reading of the deposited PC 124 collective agreement of 30 June 2016 (134501/CO/124, deposited 6 July 2016, registered 10 August 2016) amending and coordinating the statutes of the subsistence-security fund fbz-fse Constructiv (CAO text with annexes; bilingual two-column PDF, Dutch quoted).","The agreement entered into force on 1 October 2016 for an indefinite period and is generally binding from that date (royal decree of 11 August 2017, archived as constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11). The agreement of 19 March 2026 (199672/CO/124, archived as constructiv-statutes-cao-2026) states in its art. 2 that the statutes were last amended by the agreement of 30 June 2016; amendments after 19 March 2026 were not checked.","Two-column extraction interleaves Dutch and French on each line and has OCR errors (e.g. '9°' rendered as 'go', '1°' as 't,'); quotes keep the extracted characters.","Contribution rates are set in separate generally binding agreements (art. 29) and are not in this text. Passage p-5294988411f1501e59beb78a (art. 28) read as neighbouring context.","Flexi-job workers: no royal decree making agreement 202768/CO/124 or 201194/CO/124 generally binding was found in the archive, so whether art. 6 binds employers that are not members of a signatory organisation is not settled here; the RSZ table makes no distinction between employers.","No executable rule; the conditions and exceptions stated are not necessarily complete.","Students and apprentices: whether the wage-based contributions collected by the RSZ are due for them, and the flat-rate contribution for students, is not settled here. Art. 32, § 1, of the statutes calculates the wage-based contributions on the pay that counts for the holiday-pay contribution of manual workers, so the answer depends on the social security status of the student or apprentice."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2016-10-01","evidenceIds":["e8"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 27, Art. 28."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; the agreement of 19 March 2026 does not change the quoted parts of the statutes; other later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-ba7a5c93-76ad-4980-aecd-ff3509a56d13

- inputSha256: `39a9a2ce5675d210779a0980a3c63803e84805ac24d8a822ad31fad1d9b9917f`
- dependencyDigests: `{}`
- passages: annual-holidays-royal-decree-1967/p-774c94e04414badb26e18144 (context), annual-holidays-royal-decree-1967/p-bd9b0845db93614fff882821 (cited), annual-holidays-royal-decree-1967/p-4eb1c4824bccd0468c942afe (context), annual-holidays-royal-decree-1967/p-4be42df2de7fbf5dae671720 (context), annual-holidays-royal-decree-1967/p-b91f1a86835650338c6caeba (cited), annual-holidays-royal-decree-1967/p-03cfc7f53187f9f1dea30a03 (context), annual-holidays-royal-decree-1967/p-e1c8a0f79c94a6128df858a2 (context), annual-holidays-royal-decree-1967/p-7d6747837059091324eb5b5f (cited), annual-holidays-royal-decree-1967/p-ac12092e720cf7628d87a75d (cited), annual-holidays-royal-decree-1967/p-d8a3df87a90e91d87bb53f14 (context), annual-holidays-laws-1971/p-79149387101701d4544feb11 (context), annual-holidays-laws-1971/p-f1fa640e9528b2542b5f049e (cited), annual-holidays-laws-1971/p-cb49f6570902d07fba1f17bf (context), annual-holidays-laws-1971/p-936e0c5bb5e3dd7f9fde7d2c (context), annual-holidays-laws-1971/p-567b0b5bb6ff7c0d176ee65a (cited), annual-holidays-laws-1971/p-6d0d6f6dd9798d7c19cdc3a6 (context), flexi-job-act-2015-11-16/p-f6d788e72396472b37b7e3fc (context), flexi-job-act-2015-11-16/p-f8eae5c28d960c8654cbb1c3 (cited), flexi-job-act-2015-11-16/p-e120ea10299a8aedf7039e1f (context)

```json
{"schemaVersion":"1.1.0","id":"lk-ba7a5c93-76ad-4980-aecd-ff3509a56d13","kind":"financial","title":"Royal decree 30 March 1967 art. 46, para. 3: when a white-collar worker reduces weekly hours with the same employer, holiday pay is regularised with the December pay of the holiday year (7.67% simple and 7.67% double, subject to the exceptions below)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-bd9b0845db93614fff882821","quote":"Wanneer een bediende, die tewerkgesteld is bij een zelfde werkgever, zijn gemiddeld aantal te presteren uren per week verlaagt, behandelt deze werkgever, met de uitbetaling van de maand december van het vakantiejaar, de betaling van het vakantiegeld zoals vermeld in de volgende leden."},{"id":"e2","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-bd9b0845db93614fff882821","quote":"Dit enkel vakantiegeld is gelijk aan 7,67 pct. van de bij deze werkgever gedurende het vakantiedienstjaar verdiende brutowedden"},{"id":"e3","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-bd9b0845db93614fff882821","quote":"Dit dubbel vakantiegeld is gelijk aan 7,67 pct. van de bij deze werkgever gedurende het vakantiedienstjaar verdiende brutowedden"},{"id":"e4","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-bd9b0845db93614fff882821","quote":"De vaste eindejaarpremies worden niet in aanmerking genomen"},{"id":"e5","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-bd9b0845db93614fff882821","quote":"De vorige leden zijn niet van toepassing op de maatregelen voor arbeidsduurverkorting vermeld in de wet van 19 juni 2009"},{"id":"e6","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-bd9b0845db93614fff882821","quote":"verdiende brutowedden, eventueel verhoogd met een fictieve wedde voor met dagen normale werkelijke arbeid gelijkgestelde dagen van arbeidsonderbreking, verminderd met het enkel vakantiegeld dat de bediende reeds ontvangen heeft en dat berekend werd op basis van het arbeidsregime waarin de bediende is tewerkgesteld op het ogenblik dat hij zijn vakantie opneemt."},{"id":"e7","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-bd9b0845db93614fff882821","quote":"verdiende brutowedden, eventueel verhoogd met een fictieve wedde voor met dagen normale werkelijke arbeid gelijkgestelde dagen, verminderd met het dubbel vakantiegeld dat de bediende reeds ontvangen heeft en dat berekend werd op basis van het arbeidsregime waarin de bediende is tewerkgesteld op het ogenblik dat hij zijn vakantie opneemt."},{"id":"e8","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-bd9b0845db93614fff882821","quote":"De werkgever betaalt de bediende het enkel vakantiegeld met betrekking tot de niet opgenomen vakantiedagen."},{"id":"e9","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-b91f1a86835650338c6caeba","quote":"Voor de toepassing van deze afdeling wordt het deel van de bezoldiging dat niet als basis dient voor de berekening van de sociale zekerheidsbijdragen bedoeld in artikel 38, § 2 of § 3, van de wet van 29 juni 1981 houdende de algemene beginselen van de sociale zekerheid voor werknemers niet in aanmerking genomen voor het berekenen van het bedrag van het vakantiegeld"},{"id":"e10","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-bd9b0845db93614fff882821","quote":"De vaste eindejaarpremies worden niet in aanmerking genomen, dit wil zeggen de premies waarvan de toekenning niet gekoppeld is aan een beoordeling van de prestaties van de bediende, aan zijn productiviteit, aan het resultaat van de onderneming of van een afdeling ervan of aan ieder criterium dat de betaling ervan onzeker en wisselend maakt."},{"id":"e11","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-7d6747837059091324eb5b5f","quote":"betaalt de werkgever aan de werknemer op de gewone datum voor uitbetaling van het loon een bedrag gelijk aan zijn normaal loon voor de dagen aanvullende vakantie."},{"id":"e12","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-ac12092e720cf7628d87a75d","quote":"De aftrek moet gebeuren op het vakantiegeld van het jaar die volgt op de opname van de aanvullende vakantie of in voorkomend geval, de vakantiegelden zoals voorzien in artikel 46."},{"id":"e13","sourceId":"annual-holidays-laws-1971","passageId":"p-f1fa640e9528b2542b5f049e","quote":"wordt de flexi-jobwerknemer als bedoeld in artikel 3, 3°, van de wet van 16 november 2015 houdende diverse bepalingen inzake sociale zaken beschouwd als hoofdarbeider."},{"id":"e14","sourceId":"annual-holidays-laws-1971","passageId":"p-567b0b5bb6ff7c0d176ee65a","quote":"wordt het flexivakantiegeld als bedoeld in artikel 3, 6°, van de wet van 16 november 2015 houdende diverse bepalingen inzake sociale zaken, bepaald overeenkomstig artikel 5, § 3, van dezelfde wet"},{"id":"e15","sourceId":"flexi-job-act-2015-11-16","passageId":"p-f8eae5c28d960c8654cbb1c3","quote":"Het flexivakantiegeld als bedoeld in artikel 3, 6°, bedraagt 7,67 % van het flexiloon als bedoeld in artikel 3, 2°, en dient samen met het flexiloon te worden uitbetaald aan de werknemer."}],"actor":{"text":"The employer of a white-collar worker who reduces average weekly hours while staying with the same employer; for flexi-job workers see the exceptions.","evidenceIds":["e1","e13"]},"action":{"text":"With the December pay of the holiday year, pays simple holiday pay for untaken days and double holiday pay, each computed as 7.67% of the gross salary earned with this employer in the holiday service year, possibly increased by a fictitious salary for assimilated days, minus the simple or double holiday pay already received, which was calculated on the working regime in which the worker was employed when taking the holiday. Not all pay counts in the gross salary, and supplementary holiday pay already paid may have to be deducted: see the exceptions.","evidenceIds":["e1","e2","e3","e6","e7","e8","e9","e12"]},"exceptions":[{"text":"Fixed year-end bonuses are excluded, i.e. bonuses whose grant is not linked to an assessment of the worker's performance, to productivity, to the result of the undertaking or of a department, or to any criterion that makes payment uncertain and variable; the rule does not apply to crisis working-time reductions or reductions under chapter II/1 of title III of the Act of 3 July 1978.","evidenceIds":["e4","e5","e10"]},{"text":"Pay that is left out of the calculation: the part of the pay on which the social security contributions of art. 38, § 2 or § 3, of the Act of 29 June 1981 are not calculated does not count for the amount of the holiday pay (art. 38bis, which covers the whole section that contains art. 46).","evidenceIds":["e9"]},{"text":"Supplementary holiday: the pay that the employer has paid for supplementary holiday days (art. 62bis) is deducted from later holiday pay, either from that of the year after the supplementary holiday was taken or, where applicable, from the holiday pay of art. 46 (art. 62ter; see lk-f5c99bb7-c589-4512-a9a2-9de865c8881c). Art. 62ter names art. 46 as a whole, so also its § 3, without saying more about the settlement in December.","evidenceIds":["e11","e12"]},{"text":"Flexi-job workers, also when they do manual work, are deemed white-collar workers for the annual holidays laws (art. 2ter of the coordinated laws), but their holiday pay is fixed separately: 7.67% of the flexi-wage, paid together with that wage (art. 9, § 2, of those laws; Act of 16 November 2015, art. 5, § 3). That no settlement in December is therefore due on that pay is a reading, not stated in the texts.","evidenceIds":["e13","e14","e15"]}],"timing":[{"text":"With the payment for December of the holiday year.","evidenceIds":["e1"]}],"quantities":[{"text":"7.67% for simple and 7.67% for double holiday pay, each on the service-year gross salary possibly increased by a fictitious salary for assimilated days and less the holiday pay already received; the pay named in the exceptions is not counted.","evidenceIds":["e2","e3","e6","e7","e9","e10"]}],"limitations":["Justel consolidated Dutch text of the royal decree of 30 March 1967 as archived (text updated to 18 October 2023). Amendments after that date, the current consolidated version, effective dates of each insertion and the authentic Belgian Official Gazette publication were not verified.","Research proposition only, not legal advice; the conditions and exceptions stated are not necessarily complete. No executable rule.","Title III concerns white-collar workers (bedienden), e.g. office or site-management staff of a construction company; it does not govern manual construction workers, whose holiday pay comes from the holiday funds, except flexi-job workers (see the exceptions).","Art. 38bis also leaves out the wage supplement under collective agreements on the temporary crisis adjustment of working time (art. 353bis/4 of the Programme Act of 24 December 2002). For holiday that the worker could not take by the end of the holiday year, arts. 67 and 67bis prescribe payment by 31 December at the pay of December; how that relates to the 7.67% on untaken days of art. 46, § 3, is not settled by the texts read."]}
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

### employment-contracts-act-1978 p-1f301fb5cb41c4ecdc16a91e (context by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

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

### unified-status-act-2013-12-26 p-143605cc87fbda2795384171 (context by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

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

### employment-contracts-act-1978 p-e61844f8077ddb2905fab5e4 (cited by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f, lk-2e634006-dfbf-4305-a627-793dff04b422)

```text
Art. 37/6. [1 Indien het ontslag gegeven wordt om aan de voor onbepaalde tijd gesloten arbeidsovereenkomst een einde te maken vanaf de eerste dag van de maand volgend op de maand waarin de werknemer de wettelijke pensioenleeftijd bereikt, bedraagt de opzeggingstermijn maximaal zesentwintig weken wanneer het ontslag van de werkgever uitgaat.
Wanneer de opzegging wordt gegeven aan de werknemer bedoeld in het eerste lid, geniet deze het voordeel van het bepaalde in artikel 41.]1
----------
(1)<Ingevoegd bij W 2013-12-26/08, art. 7, 080; Inwerkingtreding : 01-01-2014>
```

### employment-contracts-act-1978 p-08d8ea4057b8711c0d292ae6 (cited by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f, lk-2e634006-dfbf-4305-a627-793dff04b422)

```text
Art. 37/7. [1 � 1. Gedurende de bij artikel 51 en 77/4 bedoelde periodes van volledige schorsing van de uitvoering van de overeenkomst of van gedeeltelijke arbeid heeft de werknemer het recht de overeenkomst zonder opzegging te be�indigen.
Als de in het artikel 50 bedoelde schorsing ��n maand overschrijdt, heeft de werknemer hetzelfde recht.
� 2. Zowel de werknemer als de werkgever kunnen de overeenkomst opzeggen tijdens de schorsing van de uitvoering van de overeenkomst bij toepassing van artikel 50, 51 of 77/4.
Bij opzegging door de werknemer gegeven v��r of tijdens de schorsing, loopt de opzeggingstermijn tijdens die schorsing.
Bij opzegging door de werkgever gegeven v��r of tijdens de schorsing, houdt de opzeggingstermijn op te lopen tijdens de schorsing.]1
----------
(1)<Ingevoegd bij W 2013-12-26/08, art. 8, 080; Inwerkingtreding : 01-01-2014>
```

### employment-contracts-act-1978 p-b491d1a09e7b1a08d4fc1536 (context by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f, lk-2e634006-dfbf-4305-a627-793dff04b422)

```text
Art. 37/8. [1 In geval van arbeidsongeschiktheid die het gevolg is van een ziekte die of een ongeval dat zich voordoet na de kennisgeving door de werkgever van een ontslag door middel van een opzeggingstermijn, geeft de verbreking van de arbeidsovereenkomst door de werkgever tijdens deze periode van arbeidsongeschiktheid aanleiding tot de betaling van een vergoeding die overeenstemt met de nog te lopen opzeggingstermijn. Voor de berekening van deze vergoeding, wordt de periode gedekt door het gewaarborgd loon dat op basis van deze wet werd betaald in het begin van deze arbeidsongeschiktheid, afgetrokken van de nog te lopen opzeggingstermijn.]1
----------
(1)<Ingevoegd bij W 2013-12-26/08, art. 9, 080; Inwerkingtreding : 01-01-2014>
```

### employment-contracts-act-1978 p-8dc2df2af5f63adea9f49d6b (cited by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f, lk-2e634006-dfbf-4305-a627-793dff04b422)

```text
Art. 37/9. [1 Als de overeenkomst is gesloten voor een bepaalde tijd van minder dan drie maanden of voor een duidelijk omschreven werk waarvan de uitvoering normaal een tewerkstelling van minder dan drie maanden vergt, mag de werkgever, bij arbeidsongeschiktheid wegens ziekte of ongeval die meer dan zeven dagen duurt, de overeenkomst zonder vergoeding be�indigen, indien de periode van opzegging bedoeld in artikel 40, � 2, eerste lid is verstreken.]1
----------
(1)<Ingevoegd bij W 2013-12-26/08, art. 10, 080; Inwerkingtreding : 01-01-2014>
```

### employment-contracts-act-1978 p-856f01a076de808c8f0e307c (cited by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f, lk-2e634006-dfbf-4305-a627-793dff04b422)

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

### employment-contracts-act-1978 p-f219dc6de6b8fd8e22efb4ef (cited by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f, lk-2e634006-dfbf-4305-a627-793dff04b422)

```text
Art. 129. In geval van arbeidsongeschiktheid ten gevolge van ziekte of ongeval kan de werkgever een einde maken aan de overeenkomst indien de ongeschiktheid langer duurt dan zeven dagen, mits betaling van een vergoeding gelijk aan het loon overeenkomend hetzij met de duur van de opzeggingstermijn, hetzij met het nog te lopen gedeelte van die termijn.
```

### employment-contracts-act-1978 p-17175eab05756527b42e3ac6 (cited by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f, lk-2e634006-dfbf-4305-a627-793dff04b422)

```text
Art. 130.Ieder van de partijen heeft het recht de overeenkomst te be�indigen door opzegging aan de andere partij.
Wanneer de duur van de verbintenis ��n maand niet overschrijdt, bedraagt de opzeggingstermijn welke door de werkgever moet in acht genomen worden drie dagen en diegene die moet in acht genomen worden door de student ��n dag. Deze termijnen zijn respectievelijk zeven en drie dagen wanneer de duur van de verbintenis ��n maand overschrijdt.
De bepalingen van de artikelen [1 37, 37/1 en 37/4, eerste en tweede lid]1, gelden voor de bij het tweede lid bedoelde opzeggingstermijnen.
[2 ...]2
----------
(1)<W 2013-12-26/08, art. 23, 080; Inwerkingtreding : 01-01-2014>
(2)<W 2013-12-26/08, art. 60, 080; Inwerkingtreding : 01-01-2014>
```

### employment-contracts-act-1978 p-f7caadc6745767241fb03ec2 (context by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f, lk-2e634006-dfbf-4305-a627-793dff04b422)

```text
Art. 130bis.<W 1983-06-29/31, art. 10, � 2, 004> De Koning bepaalt de voorwaarden en de modaliteiten waaronder minderjarigen van (vijftien jaar en meer [1 ...]1), overeenkomsten voor de tewerkstelling van studenten kunnen sluiten. <W 1995-03-21/32, art. 4, 034; Inwerkingtreding : 01-05-1995>
----------
(1)<W 2025-12-18/06, art. 123, 117; Inwerkingtreding : 09-01-2026>
```

### employment-contracts-act-1978 p-de9dc74577365114457ab1a0 (cited by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f, lk-2e634006-dfbf-4305-a627-793dff04b422)

```text
Art. 126. <W 1995-03-21/32, art. 3, 034; Inwerkingtreding : 01-05-1995> (Wanneer er geen geschrift is overeenkomstig de bepalingen van de artikelen 123 en 124, of geen mededeling van de gegevens zoals door de Koning bepaald krachtens artikel 38 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels, aan de instelling, die belast is met de inning van de sociale zekerheidsbijdragen, overeenkomstig de door de Koning bepaalde nadere regelen, dan kunnen de overeenkomsten voor een tewerkstelling welke bij deze wet is bedoeld, door de studenten te allen tijde worden be�indigd zonder naleving van een opzeggingstermijn en zonder vergoeding.) <W 2002-02-21/39, art. 4, 052; Inwerkingtreding : onbepaald >
Wanneer er geen geschrift is overeenkomstig de bepalingen van artikel 123, of wanneer in het opgestelde geschrift de vermeldingen ontbreken inzake de datum van het begin en van het einde van de uitvoering van de overeenkomst, het werkrooster of inzake de verwijzing naar het toepasselijke werkrooster in het arbeidsreglement, dan gelden voor de werkgever inzake deze overeenkomst dezelfde voorwaarden als voor de arbeidsovereenkomst voor onbepaalde tijd.
Het vorige lid is niet van toepassing wanneer de werkgever kan bewijzen dat het ontbreken van de vermelding van het werkrooster of van de verwijzing naar het toepasselijk werkrooster in het arbeidsreglement de student geen enkele schade berokkent.
```

### employment-contracts-act-1978 p-c275dc6a28bdc368696469ea (cited by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f, lk-2e634006-dfbf-4305-a627-793dff04b422)

```text
Art. 127.[1 De eerste drie arbeidsdagen worden als proeftijd beschouwd. Tot bij het verstrijken van die tijdsduur mag ieder van de partijen de overeenkomst be�indigen, zonder opzegging noch vergoeding.]1
[2 Wanneer een student via opeenvolgende arbeidsovereenkomsten voor tewerkstelling van studenten in dezelfde functie wordt tewerkgesteld, zijn opeenvolgende proefperiodes verboden.]2
----------
(1)<W 2013-12-26/08, art. 22, 080; Inwerkingtreding : 01-01-2014>
(2)<W 2022-10-07/09, art. 25, 105; Inwerkingtreding : 10-11-2022>
```

### employment-contracts-act-1978 p-c86ff20ac22c38d41a6b4147 (context by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f, lk-2e634006-dfbf-4305-a627-793dff04b422)

```text
Art. 128. De werkgever moet aan de inwonende student die arbeidsongeschikt is, een behoorlijke huisvesting en passende verzorging verstrekken, zolang zulks nodig is.
De kosten van dokter, chirurg, apotheker en ziekenhuisverpleging komen niet ten laste van de werkgever, onverminderd de bepalingen van de wetgeving op de arbeidsongevallen.
Indien de student hierom vraagt, is de werkgever gehouden bij ziekte of ongeval van de student de door deze aangewezen persoon daarvan in kennis te stellen; indien de student een niet-ontvoogde minderjarige is, moet de werkgever de persoon verwittigen die de student gewoonlijk onder zijn hoede heeft.
```

### employment-contracts-act-1978 p-07d92cd5d30ad2ceba99e8f4 (context by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f, lk-2e634006-dfbf-4305-a627-793dff04b422)

```text
Art. 125. (Een afschrift van de in artikel 123 bedoelde overeenkomst wordt binnen zeven dagen, volgend op het begin van de uitvoering van de overeenkomst, door de werkgever meegedeeld aan de door de Koning aangewezen ambtenaar, samen met het afschrift van het bewijsschrift van ontvangst door de student van het arbeidsreglement bedoeld in artikel 15 van de wet van 8 april 1965 tot instelling van de arbeidsreglementen.) <W 1995-03-21/32, art. 2, 034; Inwerkingtreding : 01-05-1995>
Na advies van het bevoegde paritair comit� kan de Koning bijzondere modaliteiten vaststellen voor de mededeling van het afschrift van de overeenkomst.
(De werkgever die de gegevens zoals door de Koning bepaald krachtens artikel 38 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels, heeft medegedeeld aan de instelling, die belast is met de inning van de sociale zekerheidsbijdragen, overeenkomstig de door de Koning bepaalde nadere regelen, is vrijgesteld van de verplichting tot het meedelen aan de overeenkomstig het eerste lid door de Koning aangewezen ambtenaar van de afschriften bedoeld in hetzelfde lid.) <W 2002-02-21/39, art. 2, 051; Inwerkingtreding : 01-10-2001>
```

### employment-contracts-act-1978 p-20783b362f9a378287671cab (context by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f, lk-2e634006-dfbf-4305-a627-793dff04b422)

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

### employment-contracts-act-1978 p-d4d34dbfd942098e8af3e421 (cited by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f, lk-2e634006-dfbf-4305-a627-793dff04b422)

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

### employment-contracts-act-1978 p-2f9d561492d4dde211c469bc (context by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f, lk-2e634006-dfbf-4305-a627-793dff04b422)

```text
Art. 41.[1 � 1. Tijdens de opzeggingstermijn mag de werknemer, binnen de grenzen bepaald in de paragrafen 2 tot 4, met behoud van loon van het werk wegblijven om een nieuwe dienstbetrekking te zoeken.
� 2. Tijdens de laatste zesentwintig weken van de opzeggingstermijn mag de werknemer van dit recht om van het werk afwezig te zijn een- of tweemaal per week gebruik maken mits de duur van deze afwezigheid in totaal niet meer dan een arbeidsdag per week bedraagt. Tijdens de voorafgaande periode mag hij slechts ��n halve dag per week afwezig zijn.
� 3. In afwijking van paragraaf 2, mag de werknemer die geniet van een outplacementbegeleiding bedoeld in hoofdstuk V van de wet van 5 september 2001 tot verbetering van de werkgelegenheidsgraad van de werknemers, tijdens de volledige duur van de opzeggingstermijn een- of tweemaal per week van het werk afwezig zijn mits de duur van deze afwezigheid in totaal niet meer dan een arbeidsdag per week bedraagt.
� 4. De bepalingen van de paragrafen 2 en 3 zijn van toepassing op de deeltijds tewerkgestelde werknemer, evenwel in verhouding tot de duur van zijn arbeidsprestaties.]1
----------
(1)<W 2013-12-26/08, art. 16, 080; Inwerkingtreding : 01-01-2014>
```

### employment-contracts-act-1978 p-f77167a08001748b66b18ced (context by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f, lk-2e634006-dfbf-4305-a627-793dff04b422)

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

### employment-contracts-act-1978 p-b909ef42984111f801179c22 (cited by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f, lk-2e634006-dfbf-4305-a627-793dff04b422)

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

### employment-contracts-act-1978 p-39e2e9df92a433190e7978c6 (context by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f, lk-2e634006-dfbf-4305-a627-793dff04b422)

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

### circular-2024-c-88 p-d27fdf22af37700d64270665 (context by lk-1bfd87fe-7b67-436b-8c60-d93733da988d)

```text
Kosten van aangetekende zendingen
Alle kosten van de aangetekende zendingen vermeld in het WMGI worden ten laste gelegd van de schuldenaar of medeschuldenaar, partij tegen wie de tenuitvoerlegging wordt gevorderd (toepassing van artikel 1024, Ger.W) (61).
(61) Art. 20, WMGI.
Voorbeelden: kosten van de aangetekende zendingen in het kader van de procedure van het vereenvoudigd derdenbeslag, naar aanleiding van een verjaringstuitende aanmaning tot betaling, enz.
```

### circular-2024-c-88 p-6dec674ddf54dd15530b4453 (cited by lk-1bfd87fe-7b67-436b-8c60-d93733da988d)

```text
Vereenvoudigd derdenbeslag
De procedure van het vereenvoudigd derdenbeslag, zoals zij tot op heden bestaat inzake IB, btw en niet-fiscale schuldvorderingen is overgebracht naar het WMGI (62).
(62) Art. 21, WMGI.
Ongeacht de aard van de fiscale en niet-fiscale schuldvorderingen, kan de ontvanger (de beslaglegger) bij aangetekende zending, uitvoerend beslag onder derden (de derde-beslagene) leggen op de aan de schuldenaar of de medeschuldenaar (de beslagene) verschuldigde of toebehorende sommen en zaken, tot beloop van het geheel of een deel van het bedrag van de fiscale en niet-fiscale schuldvorderingen dat door de schuldenaar verschuldigd is of tot betaling van hetgeen waartoe de medeschuldenaar gehouden is.
Dit beslag kan eveneens op elektronische wijze worden gelegd in handen van een derde, middels het sluiten van een voorafgaand akkoord tussen de FOD Financiën en deze derde (63).
(63) Dit akkoord mag slechts worden gesloten met derden die gemachtigd zijn gebruik te maken van het identificatienummer van het Rijksregister, het identificatienummer van de Kruispuntbank van de Sociale Zekerheid en het identificatienummer van de Kruispuntbank van Ondernemingen.
Het beslag heeft uitwerking vanaf de overhandiging van het stuk aan de geadresseerde. Dit is de datum van de ontvangstmelding verzonden op elektronische wijze door de derde-beslagene wanneer het beslag op deze wijze werd gelegd.
Vanaf dat ogenblik zijn de sommen en zaken die in beslag zijn genomen in handen van de derde-beslagene onbeschikbaar en mag hij ze niet meer uit handen geven.
Voor het overige blijft de procedure van het vereenvoudigd derdenbeslag ongewijzigd:
- het beslag wordt bij aangetekende zending aangezegd aan de schuldenaar/medeschuldenaar of aan de procureur des Konings te Brussel bij gebrek aan gekende woonplaats;
- de ontvanger verzendt een beslagbericht zoals voorzien in artikel 1390, Ger.W;
- de schuldenaar/medeschuldenaar kan tegen het beslag bij aangetekende zending verzet aantekenen bij de ontvanger binnen de 15 dagen vanaf de afgifte bij bpost (huidige aanbieder van de universele postdienst) van de aanzegging van het beslag en licht binnen dezelfde termijn bij aangetekende zending de derde-beslagene in;
- de derde-beslagene moet zijn verklaring van derde-beslagene in principe bij aangetekende zending (of afgifte tegen ontvangstbewijs) doen aan de beslagleggende ontvanger en aan de beslagen schuldenaar/medeschuldenaar binnen 15 dagen vanaf het beslag. Zij kan eveneens worden verzonden op elektronische wijze wanneer het beslag op dezelfde wijze werd gelegd, maar enkel aan de beslagleggende ontvanger. In dat geval is de datum van de verklaring van derde-beslagene de datum van de ontvangstmelding die door het systeem van de FOD Financiën wordt verzonden;
- de derde-beslagene is ertoe gehouden – ten vroegste 2 dagen na het verstrijken van de termijn van 15 dagen voor het verzet van de beslagen schuldenaar/medeschuldenaar – afgifte te doen in handen van de ontvanger op overlegging van een afschrift van de aanzegging van het beslag aan de beslagen schuldenaar/medeschuldenaar (= tegenaanzegging). Wanneer het beslag is gelegd op elektronische wijze, gebeurt de tegenaanzegging door de mededeling aan de derde-beslagene, op dezelfde wijze, van de datum van afgifte van de aanzegging van het beslag bij bpost;
- indien de derde-beslagene omwille van bepaalde redenen (verzet van de schuldenaar/medeschuldenaar tegen het vereenvoudigd derdenbeslag, betwisting door de derde-beslagene van zijn schuld tegenover de schuldenaar/medeschuldenaar, eerder verzet of beslag onder derden door een andere schuldeiser op de sommen en zaken, zaken die moeten te gelde worden gemaakt) geen afgifte kan doen, moet de ontvanger doen overgaan tot een gemeenrechtelijk uitvoerend beslag onder derden bij gerechtsdeurwaardersexploot, binnen de termijn van een maand te rekenen vanaf de afgifte bij bpost van het verzet van de schuldenaar/medeschuldenaar of van de verklaring van derde-beslagene (of van de datum van de ontvangstmelding ervan in geval van elektronische verzending). In dat geval behoudt het vereenvoudigd derdenbeslag van de ontvanger zijn bewarend effect en blijft de onbeschikbaarheid van de beslagen sommen en zaken voortduren.
```

### circular-2024-c-88 p-de8450766563a41f3df0231a (context by lk-1bfd87fe-7b67-436b-8c60-d93733da988d)

```text
Schorsing van de tenuitvoerlegging van de rechterlijke beslissingen inzake invordering
In afwijking van het gemeen recht, en zoals dit reeds het geval was inzake de IB, de btw of de niet-fiscale schuldvorderingen, schorsen de termijnen van verzet, hoger beroep en cassatie, alsmede het verzet, het hoger beroep en de voorziening in cassatie, ongeacht de aard van de schuldvorderingen, de tenuitvoerlegging van de desbetreffende rechterlijke beslissing die, zelfs gedeeltelijk, maatregelen betreffen die ertoe strekken de invordering van de fiscale en niet-fiscale schuldvorderingen te verwezenlijken of te waarborgen (64).
(64) Art. 22, WMGI.
Zo zullen bijvoorbeeld inzake bewarend beslag, wanneer de beslagrechter de handlichting van het beslag en de teruggave van een bedrag door de Belgische Staat beveelt, de termijn van hoger beroep en het hoger beroep de tenuitvoerlegging van de beslissing schorsen. Dit maakt het mogelijk om te vermijden dat de Belgische Staat gedwongen wordt om soms aanzienlijke bedragen vrij te geven indien in eerste aanleg een handlichting werd uitgesproken.
Om de door de beslagrechter toegestane bewarende maatregelen niet zinloos te maken, worden de termijn en de procedure van derdenverzet evenwel niet bedoeld.
```

### judicial-code-part-5-seizure-1967 p-4a1cfe32fbc709e52ef3c59d (context by lk-1bfd87fe-7b67-436b-8c60-d93733da988d)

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

### judicial-code-part-5-seizure-1967 p-a6f2804a015898004e0124fe (cited by lk-1bfd87fe-7b67-436b-8c60-d93733da988d)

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

### judicial-code-part-5-seizure-1967 p-714c3087d9d05bc27e035e78 (context by lk-1bfd87fe-7b67-436b-8c60-d93733da988d)

```text
(2)<W 2018-04-15/14, art. 3, 103; Inwerkingtreding : 01-05-2018>
(3)<W 2019-05-05/19, art. 37, 117; Inwerkingtreding : 01-01-2023>
(4)<W 2023-12-19/05, art. 66, 134; Inwerkingtreding : 06-01-2024>
```

### judicial-code-part-5-seizure-1967 p-ea3a503e609f19841ab32620 (context by lk-1bfd87fe-7b67-436b-8c60-d93733da988d)

```text
Art. 1675/8bis.[1 In geval van niet-toelaatbaarheid, geeft de griffier binnen de drie dagen [2 na de uitspraak]2 kennis van de beschikking aan de verzoeker en aan zijn echtgenoot of wettelijk samenwonende, onder toevoeging van de tekst van artikel 1675/16ter en, in voorkomend geval, aan zijn raadsman.]1
----------
(1)<Ingevoegd bij W 2019-05-05/19, art. 39, 117; Inwerkingtreding : 01-01-2023>
(2)<W 2023-12-19/05, art. 67, 134; Inwerkingtreding : 06-01-2024>
```

### judicial-code-part-5-seizure-1967 p-968afc9bcc06a47fb3e40ceb (cited by lk-1bfd87fe-7b67-436b-8c60-d93733da988d)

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

### judicial-code-part-5-seizure-1967 p-0fadd5916d96008c3ec0dd8d (context by lk-1bfd87fe-7b67-436b-8c60-d93733da988d)

```text
(8)<W 2024-05-15/03, art. 77, 138; Inwerkingtreding : 07-06-2024>
(9)<W 2026-02-08/04, art. 56, 147; Inwerkingtreding : 26-02-2026>
Afdeling 3. - Minnelijke aanzuiveringsregeling. <Ingevoegd bij W 1998-07-05/57, art. 2, Inwerkingtreding : 01-01-1999>
```

### judicial-code-part-5-seizure-1967 p-a382efc5f2bbe466a19fedac (context by lk-1bfd87fe-7b67-436b-8c60-d93733da988d)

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

### judicial-code-part-5-seizure-1967 p-909881aa5c4c86e7ca8eabb9 (cited by lk-1bfd87fe-7b67-436b-8c60-d93733da988d; excerpt; retrieve the complete passage with source.passages)

```text
Art. 1409.< KB 2000-12-06/32, art. 1-3, 036; Inwerkingtreding : 01-01-2001> (Zie NOTA'S onder ARTIKEL) § 1. Bedragen uitgekeerd ter uitvoering van een arbeidsovereenkomst, een leerovereenkomst, een statuut, een abonnement, alsmede die welke worden uitgekeerd aan personen die tegen loon onder het gezag van een ander persoon arbeid verrichten buiten een arbeidsovereenkomst, [en het vakantiegeld betaald krachtens de wetgeving op de jaarlijkse vakantie] kunnen onbeperkt overgedragen of in beslag genomen worden voor het gedeelte van hun totaal bedrag boven [2 1.706 euro]2 per kalendermaand. <W 2005-12-27/31, art. 2, 054; Inwerkingtreding : 09-01-2006>
Het gedeelte van die bedragen boven [2 1.414 euro]2 en tot ten hoogste [2 1.560 euro]2 per kalendermaand, kan niet worden overgedragen of in beslag genomen voor meer dan 30 % in totaal, het gedeelte boven [2 1.560 euro]2 en tot ten hoogste [2 1.706 euro]2 per kalendermaand, kan niet worden overgedragen of in beslag genomen voor meer dan 40 % in totaal; het gedeelte boven [2 1.316 euro]2 en tot ten hoogste [2 1.414 euro]2 per kalendermaand, kan niet worden overgedragen of in beslag genomen voor meer dan een vijfde in totaal.
Het gedeelte van genoemde bedragen dat [2 1.316 euro]2 per kalendermaand niet te boven gaat, is niet vatbaar voor overdracht of beslag.
[Wanneer personen die inkomsten genieten bedoeld in het eerste lid één of meer kinderen ten laste hebben, wordt het voor beslag of overdracht vatbare bedrag, binnen de grenzen ervan, verminderd met [2 81 euro]2 per kind ten laste.] De Koning bepaalt [bij een besluit vastgesteld na overleg in de Ministerraad] wat moet verstaan worden onder kind ten laste. <W 2003-12-22/42, art. 377, 044; Inwerkingtreding : 10-01-2004> <W 2006-07-20/39, art. 15, 1°, 056; Inwerkingtreding : 30-01-2007; zie ook W 2006-07-20/39, art. 29>
[Hij bepaalt bij een besluit vastgesteld na overleg in de Ministerraad eveneens de regels voor de bewijsvoering, erin begrepen de bewijskracht en de geldigheidsduur van de bewijzen alsook de regels van rechtspleging. Daartoe kan Hij, tot 31 december 2004, wettelijke bepalingen uitvaardigen en wijzigen, zelfs inzake aangelegenheden die de Grondwet uitdrukkelijk aan de wet voorbehoudt, met uitsluiting van de aangelegenheden waarvoor de meerderheid voorgeschreven in artikel 4, derde lid, van de Grondwet wordt vereist. Vóór 1 januari 2005 dient de Koning bij de Kamer van volksvertegenwoordigers een wetsontwerp in ter bekrachtiging van de besluiten uitgevaardigd krachtens dit lid en die wettelijke bepalingen uitvaardigen of wijzigen. De besluiten die vóór 1 januari 2006 niet worden bekrachtigd hebben geen uitwerking.] <W 2003-12-22/42, art. 377, 044; Inwerkingtreding : 10-01-2004>
§ 1bis. Inkomsten uit andere activiteiten dan deze bedoeld in § 1, kunnen onbeperkt over
[... 4508 characters after]
```

### judicial-code-part-5-seizure-1967 p-26e1b88d6bcb31a794dc8db1 (context by lk-1bfd87fe-7b67-436b-8c60-d93733da988d)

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

### judicial-code-part-5-seizure-1967 p-360138e10449a51d10bfe325 (context by lk-1bfd87fe-7b67-436b-8c60-d93733da988d)

```text
Art. 1542. Indien hij zijn verklaring niet doet binnen vijftien dagen na het derden-beslag of ze niet met nauwkeurigheid heeft gedaan en zoals gezegd wordt in artikel 1452, kan de derde-beslagene die daartoe voor de beslagrechter wordt gedagvaard, schuldenaar verklaard worden, voor het geheel of voor een gedeelte van de oorzaken van het beslag, alsmede voor de kosten daarvan, onverminderd de kosten van de tegen hem ingestelde rechtspleging, die in die gevallen te zijnen laste zijn.
Betwist de derde-beslagene de schuld waarvan de beslaglegger voor zichzelf betaling wil bekomen, dan wordt de zaak gebracht voor de bevoegde rechter of wordt zij hem, in voorkomend geval, door de beslagrechter teruggezonden.
Wordt de verklaring niet betwist, dan moet er geen andere rechtspleging gevolgd worden, noch door de derde-beslagene, noch tegen hem.
```

### judicial-code-part-5-seizure-1967 p-74941d99224006d7d4dc1895 (cited by lk-1bfd87fe-7b67-436b-8c60-d93733da988d)

```text
Art. 1543. Ten vroegste twee dagen na het verstrijken van die termijn van vijftien dagen te rekenen van de aanzegging van het beslag aan de persoon of aan de werkelijke of gekozen woonplaats van de beslagen schuldenaar, is de derde beslagene wiens schuld vaststaande en eisbaar is, ertoe gehouden, overeenkomstig zijn verklaring, op overlegging van het exploot van aanzegging, afgifte te doen in handen van de gerechtsdeurwaarder, van het bedrag van het beslag, bij gebreke waarvan hij daartoe zal veroordeeld worden op dagvaarding door de beslaglegger, voor de beslagrechter. Slaat het derden-beslag op zaken dan worden deze te gelde gemaakt zoals in zake uitvoerend beslag op roerend goed.
In geval van verzet door de beslagen schuldenaar, neemt de verplichting van de derde beslagene een aanvang, in voorkomend geval, op de dag waarop de beslissing op het verzet hem is betekend, onverminderd de werking van de voorzieningen tegen die beslissing.
```

### judicial-code-part-5-seizure-1967 p-e7aab21dcedf02984885f3e1 (context by lk-1bfd87fe-7b67-436b-8c60-d93733da988d)

```text
Art. 1543bis. <Ingevoegd bij W 2000-05-29/36, art. 12; Inwerkingtreding : 29-01-2011> De verzetdoende schuldeiser die over een uitvoerbare titel beschikt, kan, na aanmaning aan de beslaglegger en zonder enige vordering tot indeplaatsstelling, doen overgaan door de instrumenterende gerechtsdeurwaarder tot de afgifte door de derde-beslagene overeenkomstig artikel 1543.
```

### recovery-code-art-21 p-ea76e0925be59c83d5e82771 (context by lk-1bfd87fe-7b67-436b-8c60-d93733da988d)

```text
§ 4. Het in paragrafen 1 en 2 bedoelde beslag onder derden ([Toekomstig recht: Het in paragraaf 1 bedoelde beslag onder derden] geeft aanleiding tot het opmaken en het verzenden, door de ontvanger, van een bericht van beslag zoals voorzien in artikel 1390 van het Gerechtelijk Wetboek.
```

### recovery-code-art-21 p-867cfde659a837b390bcbae5 (cited by lk-1bfd87fe-7b67-436b-8c60-d93733da988d)

```text
§ 5. Onder voorbehoud van het bepaalde in paragrafen 1, 2 en 3, zijn op dit beslag onder derden de bepalingen toepasselijk van de artikelen 1539, 1540, 1542, eerste en tweede lid en 1543 van het Gerechtelijk Wetboek, met dien verstande dat:
1° de derde-beslagene zijn verklaring van de sommen of zaken die het voorwerp zijn van het beslag eveneens op elektronische wijze aan de ontvanger kan doen wanneer het beslag onder derden volgens de procedure voorzien in paragraaf 2, eerste lid, werd gelegd; in dit geval is de datum van de verklaring van de sommen of zaken die het voorwerp zijn van het beslag de datum van ontvangstmelding die door de bevoegde dienst van de Federale Overheidsdienst Financiën wordt meegedeeld;
[Toekomstig recht vervangen door: 1° de derde-beslagene zijn verklaring van de sommen of zaken die het voorwerp zijn van het beslag eveneens op elektronische wijze aan de ontvanger kan doen wanneer het beslag onder derden volgens de procedure voorzien in paragraaf 1, door middel van een beveiligd elektronisch platform, werd gelegd;]
2° de derde-beslagene er overeenkomstig artikel 1543 van het Gerechtelijk Wetboek toe gehouden is op overlegging van een afschrift van de aanzegging van het beslag, afgifte te doen van het in § 3, eerste lid bedoelde beslag. Wanneer het beslag onder derden wordt gelegd volgens de in § 2, eerste lid, bepaalde procedure, wordt de overlegging van een afschrift van de aanzegging van het beslag geacht vervuld te zijn door de mededeling aan de derde-beslagene, op elektronische wijze, van de datum van afgifte bij de aanbieder van de universele postdienst van de aanzegging van het beslag [Toekomstig recht vervangen door: 2° de derde-beslagene er overeenkomstig artikel 1543 van het Gerechtelijk Wetboek toe gehouden is op overlegging van een afschrift van de aanzegging van het beslag, afgifte te doen van het in § 3, eerste lid bedoelde beslag. Wanneer het beslag onder derden wordt gelegd volgens de in § 1, derde lid, bepaalde procedure, wordt de overlegging van een afschrift van de aanzegging van het beslag geacht vervuld te zijn door de mededeling aan de derde-beslagene, op elektronische wijze, van de datum van de verzending van de aanzegging van het beslag;];
3° de afgifte van het bedrag van het beslag geschiedt in handen van de ontvanger.
Met als enig doel de in deze paragraaf vermelde bepalingen uit te voeren, wordt de beslagen schuldenaar of de beslagen medeschuldenaar geïdentificeerd ofwel door het identificatienummer van het Rijksregister [Toekom​stig recht: wanneer de derde-beslagene gemachtigd is om er gebruik van te maken​] of, bij gebrek daaraan, het identificatienummer van de Kruispuntbank van de Sociale Zekerheid, wanneer het een natuurlijke persoon betreft, ofwel door het identificatienummer van de Kruispuntbank van Ondernemingen wanneer het een rechtspersoon betreft.
```

### recovery-code-art-21 p-bdb381f59f30ae3dec986e7e (context by lk-1bfd87fe-7b67-436b-8c60-d93733da988d)

```text
§ 6. De schuldenaar of medeschuldenaar wordt op de hoogte gebracht van de bestemming van de betalingen en van het saldo na de betalingen.
```

### economic-law-code-2013 p-ac5052ec792e7bd776aec4c0 (context by lk-1bfd87fe-7b67-436b-8c60-d93733da988d)

```text
� 3. Op elk ogenblik tijdens de opschorting kan de rechtbank, die op dezelfde wijze wordt aangezocht en uitspraak doet, op verslag van de voorlopige bewindvoerder, de met toepassing van de paragrafen 1 en 2 genomen beslissing intrekken of de bevoegdheden van de voorlopige bewindvoerder wijzigen.]1
----------
(1)<Ingevoegd bij W 2023-06-07/07, art. 68, 122; Inwerkingtreding : 01-09-2023>
Art. XX.49/2. [1 Op verzoek van elke belanghebbende en voor zover de reorganisatie een collectief akkoord beoogt, kan de rechtbank, op tegensprekelijk verzoekschrift dat in het register wordt neergelegd, indien nodig om de belangen van de betrokken partijen te vrijwaren, de aanstelling bevelen van een herstructureringsdeskundige om de schuldenaar en de schuldeisers bij te staan bij de onderhandelingen over en het opstellen van het plan.
Het verzoek wordt toegewezen als het is ingediend door de schuldenaar zelf of gesteund wordt door de meerderheid van alle op dat tijdstip in het register opgenomen schuldeisers die aanbieden de kosten van de herstructureringsdeskundige te dragen.]1
----------
(1)<Ingevoegd bij W 2023-06-07/07, art. 69, 122; Inwerkingtreding : 01-09-2023>
Art. XX.49/3. [1 De beslissingen bedoeld in de artikelen XX.49/1 en XX.49/2 worden opgenomen in het register en worden door toedoen van de griffier bekendgemaakt in het Belgisch Staatsblad.
De Koning kan de inhoud van de bekendmaking bepalen.]1
----------
(1)<Ingevoegd bij W 2023-06-07/07, art. 70, 122; Inwerkingtreding : 01-09-2023>
Art. XX.49/4. [1 Verzet tegen de beslissingen gewezen met toepassing van de artikelen XX.49/1 en XX.49/2 is niet toegelaten.]1
----------
(1)<Ingevoegd bij W 2023-06-07/07, art. 71, 122; Inwerkingtreding : 01-09-2023>
Art. XX.49/5. [1 Onverminderd artikel XX.2, 2�, wordt hoger beroep tegen de beslissingen bedoeld in de artikelen XX.49/1 en XX.49/2 ingesteld bij verzoekschrift dat ter griffie van het hof van beroep wordt neergelegd binnen een termijn van acht dagen na bekendmaking van het vonnis of bevelschrift. De griffier van het hof van beroep geeft kennis van het verzoekschrift per gerechtsbrief aan de gebeurlijke ge�ntimeerde en, in voorkomend geval, bij gewone brief of elektronische mededeling aan zijn advocaat, uiterlijk op de eerste werkdag die volgt op de neerlegging van het verzoekschrift.]1
----------
(1)<Ingevoegd bij W 2023-06-07/07, art. 72, 122; Inwerkingtreding : 01-09-2023>
Afdeling 5. [1 - Gevolgen van de beslissing tot reorganisatie of overdracht onder gerechtelijk gezag]1
----------
(1)<W 2023-06-07/07, art. 73, 122; Inwerkingtreding : 01-09-2023>
```

### economic-law-code-2013 p-2bac61191c9b3cdb73c6e6fd (cited by lk-1bfd87fe-7b67-436b-8c60-d93733da988d)

```text
Art. XX.50. [1 Tijdens de duur van de opschorting kan voor schuldvorderingen in de opschorting geen enkel middel van tenuitvoerlegging op de roerende of onroerende goederen van de schuldenaar worden voortgezet of aangewend.
Tijdens dezelfde periode kan de schuldenaar niet worden failliet verklaard behoudens op aangifte van de schuldenaar zelf en, indien de schuldenaar een rechtspersoon is, kan deze niet gerechtelijk worden ontbonden.]1
----------
(1)<Ingevoegd bij W 2017-08-11/14, art. 3, 058; Inwerkingtreding : 01-05-2018>
```

### economic-law-code-2013 p-10aac9517e60cb5170fa8019 (cited by lk-1bfd87fe-7b67-436b-8c60-d93733da988d; excerpt; retrieve the complete passage with source.passages)

```text
Art. XX.51.[1 � 1. Tijdens de opschorting kan voor schuldvorderingen in de opschorting geen enkel beslag worden gelegd, onverminderd het recht van de schuldeiser om een wettelijke of conventionele zekerheid te vestigen. Op dergelijke zekerheden is artikel XX.111, 3�, niet van toepassing.
[3 De reeds eerder gelegde beslagen behouden hun bewarend karakter, maar de rechtbank kan, naar gelang van de omstandigheden en in zoverre de handlichting geen beduidend nadeel veroorzaakt aan de schuldeiser, er handlichting van geven op verslag van de gedelegeerd rechter na de schuldeiser en de schuldenaar gehoord te hebben. Het verzoek tot handlichting wordt ingeleid bij verzoekschrift dat in het register wordt neergelegd.]3
� 2. Indien de dag die vastgesteld is om over te gaan tot de gedwongen verkoop van roerende goederen afloopt binnen een termijn van twee maanden na het neerleggen van het verzoekschrift tot gerechtelijke reorganisatie, en indien de schuldenaar, in voorkomend geval, geen gebruik gemaakt heeft van het recht tot schorsing in toepassing van artikel XX.44, � 2, of indien zijn verzoek werd verworpen, kunnen de werkzaamheden van verkoop op beslag worden verdergezet, ondanks het vonnis tot opening [3 van de procedure]3. De schuldenaar die geen gebruik gemaakt heeft van het recht tot schorsing in toepassing van artikel XX.44, � 2, kan alsnog aan de rechtbank vragen de schorsing uit te spreken na de gedelegeerd rechter te hebben gehoord in zijn verslag, en de schuldenaar. Het verzoek tot schorsing van de verkoop heeft geen schorsende werking. Indien de schorsing van de verkoop is uitgesproken, zullen de kosten voortgebracht uit deze schorsing ten laste zijn van de verzoeker. De termijnen worden berekend overeenkomstig de artikelen 52 en volgende van het Gerechtelijk Wetboek.
� 3. Indien de dag die vastgesteld werd om over te ga
[... 4171 characters after]
```

### economic-law-code-2013 p-33d2d43eccade4864c63f061 (context by lk-1bfd87fe-7b67-436b-8c60-d93733da988d)

```text
Art. XX.52. [1 De opschorting heeft geen weerslag op het pand dat specifiek betrekking heeft op schuldvorderingen. Een pand op een handelsfonds, op een landbouwexploitatie of op een algemeenheid van goederen dat schuldvorderingen omvat, is geen pand dat specifiek betrekking heeft op schuldvorderingen.]1
----------
(1)<Ingevoegd bij W 2017-08-11/14, art. 3, 058; Inwerkingtreding : 01-05-2018>
```

### economic-law-code-2013 p-a6a2e37d83de1d98a0e2d32b (context by lk-1bfd87fe-7b67-436b-8c60-d93733da988d)

```text
Art. XX.119.[1 Alle gedingen met betrekking tot de boedel, aanhangig op datum van het faillissement, waarin de gefailleerde betrokken is, worden van rechtswege geschorst tot aangifte van de schuldvordering is gedaan. Zij blijven geschorst tot na het registreren van het eerste proces-verbaal van verificatie, tenzij de curator de gedingen hervat in het belang van de boedel.
Indien de aldus ingediende schuldvordering in het eerste proces-verbaal van verificatie wordt aanvaard, worden de voormelde hangende gedingen zonder voorwerp ten aanzien van de boedel.
Indien de aldus ingediende schuldvordering in het [2 tweede]2 proces-verbaal van verificatie wordt betwist of aangehouden ten aanzien van de boedel, dan wordt de curator verondersteld de hangende gedingen te hervatten, minstens voor de beslechting van het betwiste of aangehouden gedeelte.]1
----------
(1)<Ingevoegd bij W 2017-08-11/14, art. 3, 058; Inwerkingtreding : 01-05-2018>
(2)<W 2023-06-07/07, art. 212, 122; Inwerkingtreding : 01-09-2023>
```

### economic-law-code-2013 p-e6b58a772c6c2b3517057ca2 (cited by lk-1bfd87fe-7b67-436b-8c60-d93733da988d)

```text
Art. XX.120.[1 � 1. Alle beslagen gelegd v��r het vonnis van faillietverklaring worden geschorst.
Indien evenwel de dag van de gedwongen verkoop van de in beslag genomen roerende goederen voor dat vonnis was bepaald en door aanplakking bekendgemaakt, geschiedt die verkoop voor rekening van de boedel. Wanneer het belang van de boedel het vereist, kan de [3 rechtbank]3 op verzoek van de curatoren, en na de oproeping van [2 de ingeschreven of geregistreerde hypothecaire en bevoorrechte schuldeisers, de beslagleggende schuldeiser]2 bij gerechtsbrief ten minste acht dagen voor de zitting, uitstel of afstel van de verkoop toestaan.
Indien voorafgaand aan dit vonnis, de beschikking gewezen overeenkomstig de artikelen 1580, 1580bis en 1580ter van het Gerechtelijk Wetboek, niet langer vatbaar is voor het verzet bedoeld in de artikelen 1033 en 1034 van hetzelfde Wetboek, kunnen de verkoopverrichtingen na uitvoerend onroerend beslag eveneens voor rekening van de boedel worden voortgezet.
Wanneer het belang van de boedel het vereist, kan de rechter-commissaris op verzoek van de curator, en na de oproeping van [2 de ingeschreven [4 hypothecaire schuldeisers, de ingeschreven bevoorrechte schuldeisers, desgevallend de in het Pandregister geregistreerde schuldeisers, de beslagleggende schuldeiser en de schuldeisers die een vordering ingesteld krachtens artikel 5.243 van het Burgerlijk Wetboek hebben laten kantmelden]4]2 bij gerechtsbrief ten minste acht dagen voor de zitting, uitstel of afstel van de verkoop toestaan. De curator dient de notaris belast met de verkoop van het goed schriftelijk te informeren van zijn verzoek tot uitstel of afstel. Dit verzoek tot uitstel of afstel van de verkoop is niet langer ontvankelijk na de aanmaning gedaan aan de beslagene overeenkomstig artikel 1582 van het Gerechtelijk Wetboek.
De werkelijke kosten waaraan de notaris werd blootgesteld in het kader van de gedwongen verkoop, tussen zijn aanstelling en het neerleggen van het verzoekschrift tot uitstel of afstel, zijn [3 bevoorrecht als gerechtskosten, indien de rechtbank het]3 uitstel of het afstel van de verkoop toelaat. [3 ...]3
[3 ...]3
� 2. In geval van beslag gevoerd tegen meerdere schuldenaren waarvan slechts ��n failliet werd verklaard, wordt de gedwongen verkoop van de roerende of onroerende goederen voortgezet overeenkomstig de regels van het roerend of onroerend beslag naargelang het geval. Na betaling van de hypothecaire en bijzonder bevoorrechte schuldeisers, stort [3 de gerechtsdeurwaarder of]3 de notaris het saldo van het gedeelte van de verkoopprijs dat aan de gefailleerde toekomt, aan de curator. Deze storting is bevrijdend net zoals de storting gedaan door de koper overeenkomstig artikel 1641 van het Gerechtelijk Wetboek.]1
----------
(1)<Ingevoegd bij W 2017-08-11/14, art. 3, 058; Inwerkingtreding : 01-05-2018>
(2)<W 2018-04-15/14, art. 234, 059; Inwerkingtreding : 01-05-2018>
(3)<W 2023-06-07/07, art. 213, 122; Inwerkingtreding : 01-09-2023>
(4)<W 2023-12-19/05, art. 80, 125; Inwerkingtreding : 06-01-2024>
```

### economic-law-code-2013 p-9cf52b22f2baeb0d509639bd (context by lk-1bfd87fe-7b67-436b-8c60-d93733da988d)

```text
Art. XX.121. [1 Alle middelen van tenuitvoerlegging strekkende tot betaling van de schuldvorderingen gewaarborgd door een roerende zekerheid of bijzonder voorrecht op de roerende goederen die tot de failliete boedel behoren, worden geschorst tot aan de neerlegging van het eerste proces-verbaal van verificatie van de schuldvorderingen, behoudens alle maatregelen tot bewaring van recht en het door de eigenaar verkregen recht om verhuurde onroerende goederen weer in bezit te nemen. In dit laatste geval houdt de bij dit artikel bepaalde schorsing van de middelen van tenuitvoerlegging van rechtswege op ten voordele van de eigenaar.
Wanneer evenwel het belang van de boedel het vereist en op voorwaarde dat een tegeldemaking van de roerende goederen kan worden verwacht die de bevoorrechte schuldeisers niet benadeelt, kan de rechtbank op verzoekschrift van de curatoren, na de betrokken bijzonder bevoorrechte schuldeiser bij gerechtsbrief te hebben opgeroepen, de schorsing van de tenuitvoerlegging bevelen en dit voor een maximumtermijn van een jaar te rekenen van de faillietverklaring.]1
----------
(1)<Ingevoegd bij W 2017-08-11/14, art. 3, 058; Inwerkingtreding : 01-05-2018>
HOOFDSTUK 3. [1 - Beheer en vereffening van de boedel]1
----------
(1)<Ingevoegd bij W 2017-08-11/14, art. 3, 058; Inwerkingtreding : 01-05-2018>
Afdeling 1. [1 - Aanstelling en wettelijke taken van curatoren en van rechters-commissarissen]1
----------
(1)<Ingevoegd bij W 2017-08-11/14, art. 3, 058; Inwerkingtreding : 01-05-2018>
```

### economic-law-code-2013 p-19ee32343bde835dead3952d (context by lk-1bfd87fe-7b67-436b-8c60-d93733da988d)

```text
Art. XX.117. [1 De rente van schuldvorderingen die niet gewaarborgd zijn door een bijzonder voorrecht, pand of hypotheek, houdt op te lopen vanaf het vonnis van faillietverklaring, doch alleen ten aanzien van de boedel.
De rente van de gewaarborgde schuldvorderingen kan niet worden gevorderd dan van de opbrengst van de goederen die verbonden zijn voor het voorrecht, het pand of de hypotheek.]1
----------
(1)<Ingevoegd bij W 2017-08-11/14, art. 3, 058; Inwerkingtreding : 01-05-2018>
```

### economic-law-code-2013 p-e66f3c187208becbf03be632 (cited by lk-1bfd87fe-7b67-436b-8c60-d93733da988d)

```text
Art. XX.118. [1 Na hetzelfde vonnis kan een roerende of onroerende rechtsvordering of een middel van tenuitvoerlegging op de roerende of onroerende goederen niet voortgezet, ingesteld of aangewend worden dan tegen de curatoren. De rechtbank kan de gefailleerde niettemin als tussenkomende partij toelaten.
De beslissingen die worden gewezen omtrent de rechtsvorderingen voortgezet of ingesteld tegen de gefailleerde persoonlijk, kunnen niet aan de boedel worden tegengeworpen.]1
----------
(1)<Ingevoegd bij W 2017-08-11/14, art. 3, 058; Inwerkingtreding : 01-05-2018>
```

### economic-law-code-2013 p-68485e6c6d3f4455c667a417 (context by lk-1bfd87fe-7b67-436b-8c60-d93733da988d)

```text
Art. XX.109. [1 Hoger beroep, verzet of derdenverzet tegen het vonnis van faillietverklaring of tegen het vonnis dat de faillietverklaring afwijst, worden zonder verwijl in staat gesteld.
De curator dient in de zaak te worden betrokken voor het sluiten van de debatten.
Op verzoek van de meest gerede partij wordt de zaak vastgesteld om gepleit te worden binnen een maand volgend op het verzoek tot bepaling van de rechtsdag.]1
----------
(1)<Ingevoegd bij W 2017-08-11/14, art. 3, 058; Inwerkingtreding : 01-05-2018>
Art. XX.109/1. [1 In afwijking van de artikelen XX.108 en XX.109 kan tegen de beslissing bedoeld in artikel XX.100, vierde lid, beroep worden ingesteld zoals bepaald in de artikelen 2:75, 2:113, � 3/1, en 2:114, � 3/1, van het Wetboek van vennootschappen en verenigingen.
De schuldeiser die niet tussenkomt in het geding, kan binnen een termijn van vijf jaar vanaf de bekendmaking van de beslissing bedoeld in artikel XX.100, vierde lid, derden verzet aantekenen, zelfs indien hij zich niet beroept op fraude van de schuldenaar of geen gewag kan maken van een hypotheek, een voorrecht of enig ander recht los van zijn vorderingsrecht.]1
----------
(1)<Ingevoegd bij W 2023-06-07/07, art. 209, 122; Inwerkingtreding : 01-09-2023>
HOOFDSTUK 2. [1 - Gevolgen van de faillietverklaring]1
----------
(1)<Ingevoegd bij W 2017-08-11/14, art. 3, 058; Inwerkingtreding : 01-05-2018>
```

### economic-law-code-2013 p-3483944cf247ce5853127409 (cited by lk-1bfd87fe-7b67-436b-8c60-d93733da988d)

```text
Art. XX.110. [1 � 1. Te rekenen van de dag van het vonnis van faillietverklaring verliest de gefailleerde van rechtswege het beheer over al zijn goederen evenals over de goederen die hij tijdens de procedure verkrijgt op grond van een oorzaak die het faillissement voorafgaat.
� 2. Alle betalingen, verrichtingen en handelingen van de gefailleerde en alle betalingen aan de gefailleerde gedaan vanaf de dag van het vonnis van faillietverklaring, kunnen niet aan de boedel worden tegengeworpen.
� 3. De goederen bedoeld in artikel 1408 van het Gerechtelijk Wetboek, met uitzondering van de goederen die de beslagene volstrekt nodig heeft voor zijn beroep, bedoeld in het 3� van dit artikel, worden uit het actief van het faillissement gesloten en blijven onder het beheer en ter beschikking van de gefailleerde.
Uit het actief van het faillissement worden eveneens uitgesloten de goederen, de bedragen, sommen en uitkeringen die de gefailleerde ontvangt sinds de faillietverklaring op grond van een oorzaak die dateert van na het faillissement.
Uit het actief van het faillissement wordt eveneens uitgesloten, de vergoeding voor schade die aan de persoon is verbonden en die aan de gefailleerde toekomt uit onrechtmatige daad.
De gefailleerde beheert eveneens de in het tweede en derde lid bedoelde goederen en bedragen en beschikt erover.]1
----------
(1)<Ingevoegd bij W 2017-08-11/14, art. 3, 058; Inwerkingtreding : 01-05-2018>
```

### economic-law-code-2013 p-cda55cbe9b1d4f85d02fca9f (context by lk-1bfd87fe-7b67-436b-8c60-d93733da988d)

```text
Art. XX.111.[1 Aan de boedel kunnen niet worden tegengeworpen, wanneer zij door de schuldenaar zijn verricht sinds het door de rechtbank bepaalde tijdstip van staking van betaling, onverminderd de artikelen XX.37, XX.53, XX.65 [2 , XX.82, XX.83/20 en XX.83/40]2:
1� alle handelingen waarbij om niet wordt beschikt over roerende of onroerende goederen, alsmede handelingen, verrichtingen of overeenkomsten, vergeldend of onder bezwarende titel, indien de waarde van hetgeen de gefailleerde heeft gegeven, de waarde van hetgeen hij daarvoor heeft ontvangen, aanmerkelijk overtreft;
2� alle betalingen, hetzij in geld, hetzij bij overdracht, verkoop, of anderszins, wegens niet vervallen schulden, en alle betalingen anders dan in geld of in handelspapier, wegens vervallen schulden;
3� alle bedongen hypotheken en alle rechten van gebruikspand of van pand, op de goederen van de schuldenaar gevestigd wegens voordien aangegane schulden.]1
----------
(1)<Ingevoegd bij W 2017-08-11/14, art. 3, 058; Inwerkingtreding : 01-05-2018>
(2)<W 2023-06-07/07, art. 210, 122; Inwerkingtreding : 01-09-2023>
```

### employment-contracts-act-1978 p-204db68025dc91e7fa88a320 (context by lk-2e634006-dfbf-4305-a627-793dff04b422)

```text
Art. 37/11. [1 In geval van opzegging door de werkgever met het oog op een stelsel van werkloosheid met bedrijfstoeslag, kunnen de opzeggingstermijnen worden verkort tot minimaal 26 weken als de onderneming erkend is als onderneming in moeilijkheden of in herstructurering overeenkomstig hoofdstuk VII van het koninklijk besluit van 3 mei 2007 tot regeling van het stelsel van werkloosheid met bedrijfstoeslag.
De Koning bepaalt, bij een besluit vastgesteld na overleg in de Ministerraad, de nadere regels en voorwaarden van deze mogelijkheid.]1
----------
(1)<Ingevoegd bij W 2013-12-26/08, art. 12, 080; Inwerkingtreding : 01-01-2014>
```

### employment-contracts-act-1978 p-5ddf8daf2bec52a17192db28 (context by lk-2e634006-dfbf-4305-a627-793dff04b422)

```text
Art. 119.12.<Ingevoegd bij W 1996-12-06/30, art. 4; Inwerkingtreding : 1997-03-01> [1 ...]1 [1 ...]1
[1 ...]1 Voor de in de artikelen 70, 71 en 73 bedoelde periodes heeft de huisarbeider die niet forfaitair betaald wordt, recht op een dagelijks forfaitair loon gelijk aan 1/7e van zijn normaal wekelijks loon behalve als de uitvoering van de arbeidsovereenkomst al geschorst is of als de werknemer op een ander loon recht heeft.
Het loon wordt overeenkomstig de wetgeving inzake de feestdagen berekend.
Na advies van het bevoegd paritair orgaan kan de Koning een andere berekeningswijze van het normaal loon bepalen.
----------
(1)<W 2013-12-26/08, art. 64, 080; Inwerkingtreding : 01-01-2014>
TITEL VII. _ (Oude TITEL VI) DE OVEREENKOMST VOOR TEWERKSTELLING VAN STUDENTEN. <W 1996-12-06/30, art. 3, 039; Inwerkingtreding : 1997-03-01>
```

### employment-contracts-act-1978 p-80a6efc2a312b2e2dc3efff5 (cited by lk-2e634006-dfbf-4305-a627-793dff04b422)

```text
Art. 120. Deze titel regelt de tewerkstelling van studenten die tegen loon arbeid verrichten onder het gezag van een werkgever.
```

### employment-contracts-act-1978 p-aac0d29a697e9e01706c77e5 (context by lk-2e634006-dfbf-4305-a627-793dff04b422)

```text
Art. 121. Niettegenstaande elke uitdrukkelijke bepaling, wordt de overeenkomst die tussen een werkgever en een student is gesloten, welke benaming daaraan ook is gegeven, vermoed een arbeidsovereenkomst te zijn, tenzij het tegendeel wordt bewezen. Naargelang van het gevalbetreft het een arbeidsovereenkomst voor werklieden, arbeidsovereenkomst voor bedienden, een arbeidsovereenkomst voor handelsvertegenwoordigers of een arbeidsovereenkomst voor dienstboden, zoals die door deze wet zijn geregeld.
```

### temporary-work-act-1987 p-d048651c742be8156407bc54 (context by lk-2e634006-dfbf-4305-a627-793dff04b422; excerpt; retrieve the complete passage with source.passages)

```text
Art. 4.(� 1.) Deze overeenkomst moet schriftelijk worden vastgesteld uiterlijk op het tijdstip waarop de werknemer in dienst treedt. <W 2007-06-03/81, art. 8, 014; Inwerkingtreding : 02-08-2007>
De reden, alsmede in voorkomend geval, de duur van de overeenkomst en de reden van de vervanging moeten in de bij het eerste lid bedoelde overeenkomst worden opgenomen. [2 Deze overeenkomst vermeldt ook de duur en de nadere regels betreffende de proeftijd.]2
Bij ontstentenis van een geschrift overeenkomstig het eerste en tweede lid, gelden voor deze overeenkomst uitsluitend de regels inzake de voor onbepaalde tijd gesloten arbeidsovereenkomsten. In dat geval kan de werknemer echter binnen zeven dagen na de indiensttreding zonder opzegging noch vergoeding een einde maken aan de overeenkomst.
(� 2. De arbeidsovereenkomst voor uitvoering van tijdelijke arbeid ondertekend met behulp van de elektronische handtekening die wordt gecre�erd door de elektronische identiteitskaart of door middel van een elektronische handtekening die voldoet aan dezelfde veiligheidswaarborgen als de elektronische handtekening die door de elektronische identiteitskaart wordt gecre�erd, wordt gelijkgesteld met de papieren arbeidsovereenkomst voor uitvoering van tijdelijke arbeid ondertekend door middel van een handgeschreven handtekening.
De Koning kan bij een besluit vastgesteld na overleg in de Ministerraad en na advies van de Nationale Arbeidsraad bepalen aan welke veiligheidswaarborgen andere systemen van elektronische handtekening dan de elektronische handtekening die door de elektronische identiteitskaart wordt gecre�erd dienen te voldoen.
Alle aanbieders van een systeem voor het gebruik van de elektronische handtekening kunnen door het Beheerscomit� van de Kruispuntbank voor Sociale Zekerheid laten vaststellen dat hun systeem beantwoordt aan de voorwaarden gesteld door het in het vorige lid genoemd koninklijk besluit. Een lijst van aanbieders van een systeem voor het gebruik van de elektronische handtekening die hun vrijwillige aangifte voor een opname op deze lijst hebben gedaan en wier aangifte aanvaard is wordt door het Beheerscomit� van de Kruispuntbank voor Sociale Zekerheid opgemaakt en ter bekrachtiging doorgestuurd naar de minister die Werk onder zijn bevoegdheid heeft. Indien de minister die Werk onder zijn bevoegdheid heeft, geen opmerkingen formuleert binnen een termijn van vijftien dagen te rekenen vanaf de datum van het versturen van de lijst, wordt ze als bekrachtigd beschouwd. De lijst wordt bekendgemaakt op de website van de Kruispuntbank voor Sociale Zekerheid.
Voor de toepassing van deze paragraaf worden verstaan onder :
1� " aanbieder van een systeem voor het gebruik van een elektronische handtekening " : elke natuurlijke of rechtspersoon die een systeem voor het gebruik van de elektronische handtekening aanbiedt, waarbij het gebruik van de elektronische handtekening een essentieel element vormt van de aangeboden dienst;
2� " systeem voor het gebruik van een elektronische handtekening " : het geheel van middelen, gegevens, processen en technieken aan de hand waarvan een elektronische handtekening kan worden aangemaakt en geverifieerd.
De werkgever kan niet worden verplicht om het elektronisch afsluiten van arbeidsovereenkomsten voor uitvoering van tijdelijke arbeid in te voeren.
De werknemer kan niet worden verplicht om een arbeidsovereenkomst voor uitvoering van tijdelijke arbeid door middel van een elektronische handtekening aan te gaan.
Een exemplaar van de door middel van een elektronische handtekening aangegane arbeidsovereenkomst voor uitvoering van tijdelijke arbeid wordt eveneens bij een verlener van een elektronische archiveringsdienst opgeslagen. Deze elektronische opslag is kosteloos in hoofde van de werknemer en dient ten minste gewaarborgd te worden totdat een termijn van vijf jaar te rekenen vanaf het eindigen van de arbeidsovereenkomst voor uitvoering van tijdelijke arbeid is verstreken. De toegang van de werknemer tot het bewaarde exemplaar is te allen tijde gewaarborgd. Drie maanden voor het verstrijken van deze periode vraagt de verlener van de elektronische archiveringsdienst aan de werknemer, via aangetekende zending, wat er dient te gebeuren met het bij hem bewaarde exemplaar van de door middel van een elektronische handtekening aangegane arbeidsovereenkomst voor uitvoering van tijdelijke arbeid. Wanneer de werknemer dit wenst, maakt de verlener van de elektronische archiveringsdienst dit document, in een leesbare en gebruiksklare vorm, over aan de vzw SIGeDIS, opgericht overeenkomstig artikel 12 van het koninklijk besluit van 12 juni 2006 tot uitvoering van Titel III, hoofdstuk II, van de wet van 23 december 2005 betreffende het generatiepact, met het oog op een overname van de elektronische archiveringsdienst.
Indien de door de Koning aangewezen ambtenaren erom verzoeken en de werkgever niet beschikt over een eigen elektronisch opgeslagen exemplaar van dezelfde arbeidsovereenkomst dat onmiddellijk kan worden voorgelegd, dan moet de werkgever onmiddellijk het exemplaar van de door middel van een elektronische handtekening aangegane arbeidsovereenkomst aan de door de Koning aangewezen ambtenaren kunnen voorleggen dat opgeslagen wordt bij de verlener van een elektronische archiveringsdienst die aangewezen is conform artikel 6, � 1, 17�, van de wet van 8 april 1965 tot instelling van de arbeidsreglementen.
Voor de toepassing van deze paragraaf wordt onder " verlener van een elektronische archiveringsdienst " verstaan : elke natuurlijke of rechtspersoon die, op verzoek van de werkgever, een dienst verleent in verband met het bewaren van elektronische gegevens, waarbij het bewaren van die elektronische gegevens een essentieel element uitmaakt van de aangeboden dienst.
De verlener van een elektronische archiveringsdienst dient te voldoen aan de voorwaarden inzake het verlenen van diensten [1 van gekwalificeerde elektronische archivering die gesteld worden door boek XII, titel 2, van h
[... 267 more characters]
```

### temporary-work-act-1987 p-3c05ae97a4d6be648e8c1bcb (cited by lk-2e634006-dfbf-4305-a627-793dff04b422)

```text
Art. 5.Behoudens strijdige overeenkomst worden de eerste drie arbeidsdagen als proeftijd beschouwd. Tot bij het verstrijken van die tijdsduur mag ieder van de partijen de overeenkomst be�indigen, zonder opzegging noch vergoeding.
[2 De overeenkomst bedoeld in het eerste lid kan een afwijkende proeftijd voorzien op voorwaarde dat de duur van de overeengekomen proeftijd in verhouding staat tot de verwachte duur van de overeenkomst en de aard van het werk.]2
[1 Ingeval een uitzendkracht, via opeenvolgende arbeidsovereenkomsten voor uitzendarbeid, in dezelfde functie [2 ...]2 en bij dezelfde gebruiker tewerkgesteld wordt, zijn opeenvolgende proeftermijnen verboden.]1
[2 Wanneer een werknemer via opeenvolgende arbeidsovereenkomsten voor uitvoering van tijdelijke arbeid in dezelfde functie wordt tewerkgesteld, zijn opeenvolgende proefperiodes verboden.]2
----------
(1)<W 2013-12-26/08, art. 74, 019; Inwerkingtreding : 01-01-2014>
(2)<W 2022-10-07/09, art. 24, 032; Inwerkingtreding : 10-11-2022>
```

### temporary-work-act-1987 p-eddad8ff3baf7756a324d0fa (context by lk-2e634006-dfbf-4305-a627-793dff04b422)

```text
Art. 6. De bepalingen van dit hoofdstuk zijn niet van toepassing op de arbeidsovereenkomst die de uitvoering van de bij artikel 1 bedoelde tijdelijke arbeid tot doel heeft wanneer de partijen overeenkomen toepassing te maken van de algemene regelingen ingesteld door andere wetten inzake arbeidsovereenkomsten.
HOOFDSTUK II. - Reglementering van de uitzendarbeid.
Afdeling 1. - Arbeidsovereenkomst voor uitzendarbeid.
```

### labour-act-1971 p-3a095c551bbc51bfe5690552 (context by lk-2e634006-dfbf-4305-a627-793dff04b422)

```text
Art. 39bis. <ingevoegd bij W 1995-04-03/44, art. 1, 014; Inwerkingtreding : 10-05-1995> De zwangere werkneemster, die de werkgever heeft op de hoogte gebracht van haar toestand heeft het recht om van het werk afwezig te zijn, met behoud van haar normaal loon, gedurende de tijd die nodig is om zwangerschapsonderzoeken te kunnen ondergaan, wanneer deze niet kunnen plaatsvinden buiten de arbeidsuren. Om gerechtigd te zijn op het loon, moet de werkneemster de werkgever vooraf op de hoogte stellen van haar afwezigheid.
Indien een collectieve arbeidsovereenkomst of het arbeidsreglement zulks voorschrijft, of bij ontstentenis van zodanig voorschrift, op verzoek van de werkgever, legt de werkneemster aan deze laatste een geneeskundig getuigschrift voor dat haar afwezigheid rechtvaardigt.
```

### labour-act-1971 p-24b8107523ffe4cde0dd8232 (cited by lk-2e634006-dfbf-4305-a627-793dff04b422)

```text
Art. 40.(Behalve om redenen die vreemd zijn aan de lichamelijke toestand als gevolg van de zwangerschap of van de bevalling, mag een werkgever die een zwangere werkneemster tewerkstelt, geen handeling stellen die ertoe strekt eenzijdig een einde te maken aan de dienstbetrekking vanaf het ogenblik waarop hij werd ingelicht omtrent de zwangerschap tot een maand na het einde van de postnatale rustperiode, de periode van acht weken gedurende dewelke de werkneemster in voorkomend geval haar verlofdagen van postnatale rust moet opnemen inbegrepen.) <W 2008-12-22/32, art. 130, 027; Inwerkingtreding : 01-04-2009; zie ook art. 132>
De werkgever dient te bewijzen dat zulke redenen voorhanden zijn. (Op verzoek van de werkneemster stelt de werkgever haar er schriftelijk van in kennis.) <W 1995-04-03/44, art. 2, 014; Inwerkingtreding : 10-05-1995>
(Zo de ingeroepen reden tot staving van het ontslag niet beantwoordt aan het bepaalde in het eerste lid of bij ontstentenis van reden, zal de werkgever aan de werkneemster een forfaitaire vergoeding betalen welke gelijk is aan het brutoloon voor zes maanden, onverminderd de vergoedingen aan de werkneemster verschuldigd in geval van verbreking van de arbeidsovereenkomst.) <W 1995-04-03/45, art. 1, 013; Inwerkingtreding : 20-05-1995>
[1 Voor de toepassing van dit artikel wordt gelijkgesteld met een ontslag door de werkgever tijdens de periode van bescherming zoals bedoeld in het eerste lid, elke handeling van de werkgever na afloop van deze periode die ertoe strekt eenzijdig een einde te maken aan de dienstbetrekking en waarvoor tijdens deze periode enige voorbereiding werd getroffen. Onder het treffen van enige voorbereiding wordt eveneens begrepen, het nemen van de ontslagbeslissing.]1
----------
(1)<W 2022-10-07/08, art. 4, 046; Inwerkingtreding : 10-11-2022>
```

### labour-act-1971 p-0465b9ea7747191e34329882 (context by lk-2e634006-dfbf-4305-a627-793dff04b422)

```text
Art. 40bis. [1 § 1. Wanneer de werkneemster wiens werkgever op de hoogte is van haar zwangerschap of bevalling, haar arbeidsovereenkomst voor uitvoering van tijdelijke arbeid of dienstbetrekking voor een bepaalde tijd niet hernieuwd ziet, wordt deze niet-hernieuwing geacht verband te houden met de zwangerschap of bevalling.
Op verzoek van de werkneemster stelt de werkgever haar schriftelijk in kennis van de redenen voor de niet-hernieuwing. De werkgever dient te bewijzen dat de niet-hernieuwing van de betrokken arbeidsovereenkomst of dienstbetrekking vreemd is aan de zwangerschap of de bevalling.
Zo de ingeroepen reden tot staving van de niet-hernieuwing van de betrokken arbeidsovereenkomst of dienstbetrekking niet vreemd is aan de zwangerschap of de bevalling, of bij ontstentenis van reden, zal de werkgever aan de werkneemster een forfaitaire vergoeding betalen die gelijk is aan het brutoloon voor drie maanden.
§ 2. Wanneer de werknemer die zijn werkgever in kennis heeft gesteld van de omzetting van het moederschapsverlof bedoeld in artikel 39, zesde lid, zijn arbeidsovereenkomst voor uitvoering van tijdelijke arbeid of dienstbetrekking voor een bepaalde tijd niet hernieuwd ziet, wordt deze niet-hernieuwing geacht verband te houden met de opname van het omgezet moederschapsverlof.
Op verzoek van de werknemer stelt de werkgever hem schriftelijk in kennis van de redenen voor de niet-hernieuwing. De werkgever dient te bewijzen dat de niet-hernieuwing van de betrokken arbeidsovereenkomst of dienstbetrekking vreemd is aan de opname van het omgezet moederschapsverlof.
Zo de ingeroepen reden tot staving van de niet-hernieuwing van de betrokken arbeidsovereenkomst of dienstbetrekking niet vreemd is aan de opname van het omgezet moederschapsverlof, of bij ontstentenis van reden, zal de werkgever aan de werknemer een forfaitaire vergoeding betalen die gelijk is aan het brutoloon voor drie maanden.
§ 3. Voor de toepassing van dit artikel wordt de gebruiker van een uitzendkracht beschouwd als de werkgever.]1
----------
(1)<Ingevoegd bij W 2022-10-07/08, art. 5, 046; Inwerkingtreding : 10-11-2022>
```

### employment-contracts-act-1978 p-9a274f2adab4901f1697823c (context by lk-2faf3176-51fd-49de-aea1-860f1411fcf1)

```text
Art. 30bis.<Ingevoegd bij W 1991-05-29/31, art. 1, 023; Inwerkingtreding : 20-07-1991> [1 � 1.]1 De werknemer heeft het recht om van het werk afwezig te zijn om dwingende redenen.
De nadere regelen voor de uitoefening van dat recht en inzonderheid de duur van de afwezigheid, de ervoor in aanmerking komende gebeurtenissen en gebeurlijk het aantal dagen van die afwezigheid worden vastgesteld bij een collectieve arbeidsovereenkomst gesloten in de Nationale Arbeidsraad en, wat de werknemers betreft waarop voornoemde collectieve arbeidsovereenkomst niet van toepassing is door de Koning. [1 De aldus vastgestelde duur van de afwezigheid bedraagt minstens tien arbeidsdagen per kalenderjaar.]1
Onverminderd gunstiger bepalingen kan de Koning voor de werknemers die niet worden bedoeld door de collectieve arbeidsovereenkomst gesloten in de Nationale Arbeidsraad het aantal dagen vaststellen gedurende welke de werknemer van het werk mag wegblijven met behoud van loon.
[1 � 2. De werknemer heeft het recht om, in het kader van paragraaf 1, van het werk afwezig te zijn gedurende maximaal vijf, al dan niet aaneensluitende, dagen per kalenderjaar, met het oog op het verlenen van persoonlijke zorg of steun aan een gezinslid of een familielid dat om een ernstige medische reden behoefte heeft aan aanzienlijke zorg of steun, volgens de voorwaarden en regels waarin deze paragraaf voorziet.
Voor de toepassing van deze paragraaf wordt verstaan onder:
1� gezinslid: elke persoon die samenwoont met de werknemer;
2� familielid: de echtgenoot van de werknemer of de persoon met wie de werknemer wettelijk samenwoont, zoals geregeld door de artikelen 1475 en volgende van het oud Burgerlijk Wetboek, alsook de bloedverwanten tot de eerste graad van de werknemer;
3� een ernstige medische reden als gevolg waarvan men behoefte heeft aan aanzienlijke zorg of steun: elke gezondheidstoestand, al dan niet het gevolg van een ziekte of medische ingreep, die door de behandelende arts als dusdanig wordt beschouwd en waarbij de arts oordeelt dat er behoefte is aan aanzienlijke zorg of steun;
4� zorg of steun: elke vorm van sociale, familiale of emotionele bijstand of verzorging.
De werknemer die gebruik wenst te maken van het recht op zorgverlof, zoals bedoeld in deze paragraaf, stelt zijn werkgever hier vooraf van in kennis.
De werknemer bezorgt de werkgever ter staving van zijn afwezigheid zo spoedig mogelijk een attest dat in het kalenderjaar waarin het zorgverlof wordt opgenomen door de behandelend arts van het betrokken gezinslid of familielid is afgeleverd en waaruit blijkt dat dit gezinslid of familielid om een ernstige medische reden behoefte heeft aan aanzienlijke zorg of steun. Dit attest mag de medische reden zelf niet vermelden.
Het recht op zorgverlof dat op basis van deze paragraaf wordt opgenomen, wordt aangerekend op het verlof om dwingende redenen bedoeld in paragraaf 1.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, een uitkering toekennen voor elke dag zorgverlof, als bedoeld in deze paragraaf, waarvoor de werknemer niet gerechtigd is op loon in het kader van paragraaf 1, het bedrag van deze uitkering bepalen, alsmede de nadere voorwaarden en regelen tot toekenning ervan.
De werkgever stelt geen handelingen die ertoe strekken eenzijdig een einde te maken aan de arbeidsovereenkomst van de werknemer die gebruik maakt van zijn recht op zorgverlof, zoals bedoeld in deze paragraaf, gedurende een periode die ingaat op het ogenblik van de kennisgeving aan de werkgever, en uiterlijk op de dag van de opname van dit zorgverlof, en eindigt een maand na de opname ervan, behalve om redenen die vreemd zijn aan de opname van het zorgverlof.
De werkgever dient te bewijzen dat zulke redenen voorhanden zijn. Op verzoek van de werknemer stelt de werkgever hem er schriftelijk van in kennis.
Zo de ingeroepen reden tot staving van het ontslag niet beantwoordt aan het bepaalde in het zevende lid, of bij ontstentenis van reden, betaalt de werkgever aan de werknemer een forfaitaire vergoeding gelijk aan het brutoloon voor zes maanden, onverminderd de vergoedingen verschuldigd in geval van verbreking van de arbeidsovereenkomst.
Voor de toepassing van het zevende tot en met het negende lid wordt gelijkgesteld met een ontslag door de werkgever tijdens de periode van bescherming zoals bedoeld in het zevende lid, elke handeling van de werkgever na afloop van deze periode die ertoe strekt eenzijdig een einde te maken aan de arbeidsovereenkomst van de werknemer en waarvoor tijdens deze periode enige voorbereiding werd getroffen. Onder het treffen van enige voorbereiding wordt eveneens begrepen, het nemen van de ontslagbeslissing.]1
----------
(1)<W 2022-10-07/08, art. 7, 104; Inwerkingtreding : 10-11-2022>
```

### employment-contracts-act-1978 p-5790a50c273391848dfa73b1 (cited by lk-2faf3176-51fd-49de-aea1-860f1411fcf1)

```text
Art. 30ter.<Ingevoegd bij W 2004-07-09/30, art. 293; Inwerkingtreding : 25-07-2004> � 1. De werknemer die in het kader van een adoptie een [3 minderjarig]3 kind in zijn gezin onthaalt, heeft, met het oog op de zorg voor dit kind, recht op een adoptieverlof gedurende een aaneengesloten periode van maximum zes weken [3 ...]3. Indien de werknemer ervoor kiest om niet het toegestane maximum aantal weken adoptieverlof op te nemen, dient het verlof ten minste een week of een veelvoud van een week te bedragen.
[3 Het adoptieverlof van zes weken per adoptieouder wordt als volgt opgetrokken voor de adoptieouder of voor beide adoptieouders samen :
1� met ��n week vanaf 1 januari 2019;
2� met twee weken vanaf 1 januari 2021;
3� met drie weken vanaf 1 januari 2023;
4� met vier weken vanaf 1 januari 2025;
5� met vijf weken vanaf 1 januari 2027.]3
[3 De Koning kan een vroegere datum van inwerkingtreding vastleggen voor het recht op de bijkomende weken als bedoeld in het tweede lid, 2� tot en met 5�.
Het tweede lid is enkel van toepassing op aanvragen gebeurd overeenkomstig paragraaf 3 vanaf de inwerkingtreding van de betrokken optrekking en voor zover het adoptieverlof ten vroegste aanvangt vanaf diezelfde datum van inwerkingtreding.
In geval van twee adoptieouders worden de bijkomende weken bedoeld in het tweede lid onderling tussen hen verdeeld, waarbij er, in voorkomend geval, rekening wordt gehouden met het recht op adoptieverlof van de andere adoptieouder bedoeld in artikel 18bis, � 2, van het koninklijk besluit nr. 38 van 27 juli 1967 houdende inrichting van het sociaal statuut der zelfstandigen. De Koning kan bepalen op welke wijze de werknemer hiervan het bewijs levert.]3
De maximumduur van het adoptieverlof wordt verdubbeld wanneer het kind getroffen is door een lichamelijke of geestelijke ongeschiktheid van ten minste 66 pct of een aandoening heeft die tot gevolg heeft dat ten minste 4 punten toegekend worden in pijler 1 van de medisch-sociale schaal in de zin van de regelgeving betreffende de kinderbijslag [4 of dat ten minste 9 punten toegekend worden in alle drie de pijlers samen van de medisch-sociale schaal in de zin van de regelgeving betreffende de kinderbijslag]4.
[3 De maximumduur van het adoptieverlof wordt met twee weken per adoptieouder verlengd bij de gelijktijdige adoptie van meerdere minderjarige kinderen.]3
[5 � 1/1. Om het recht op adoptieverlof te kunnen uitoefenen, moet dit verlof een aanvang nemen binnen twee maanden volgend op de inschrijving van het kind als deel uitmakend van het gezin van de werknemer in het bevolkingsregister of in het vreemdelingenregister van de gemeente waar hij zijn verblijfplaats heeft.
Niettemin, in geval van een interlandelijke adoptie, kan het adoptieverlof al een aanvang nemen vanaf de dag na de goedkeuring van de beslissing door de bevoegde centrale autoriteit van de gemeenschap om het kind aan de adoptant toe te vertrouwen overeenkomstig artikel 361-3, 5� of artikel 361-5, 4� van het Burgerlijk Wetboek, teneinde het kind op te halen in de Staat van herkomst met het oog op zijn daadwerkelijke onthaal in het gezin.
Met betrekking tot de interlandelijke adoptie kan de Koning bepalen in welke gevallen en onder welke voorwaarden en nadere regels er kan worden afgeweken van het aaneengesloten karakter van het adoptieverlof zoals bepaald bij � 1, eerste lid.]5
� 2. Tijdens het adoptieverlof geniet de werknemer een uitkering, waarvan het bedrag wordt bepaald door de Koning, en die de werknemer wordt uitbetaald in het raam van de verzekering voor geneeskundige verzorging en uitkeringen.
De Koning kan evenwel bepalen dat de werknemer voor een gedeelte van het adoptieverlof zijn recht op loon blijft behouden ten laste van de werkgever.
� 3. De werknemer die gebruik wenst te maken van het recht op adoptieverlof dient zijn werkgever ten minste ��n maand v��r de opname van het verlof hiervan schriftelijk op de hoogte te brengen. [5 Deze termijn kan in overeenstemming tussen de werkgever en de werknemer worden ingekort.]5
De kennisgeving gebeurt door middel van een aangetekend schrijven of door overhandiging van een geschrift, waarvan het duplicaat voor ontvangst wordt ondertekend door de werkgever. De kennisgeving dient de begin- en einddatum van het adoptieverlof te vermelden.
De werknemer dient uiterlijk op het ogenblik waarop het adoptieverlof ingaat, aan de werkgever de documenten te verstrekken ter staving van de gebeurtenis die het recht op adoptieverlof doet ontstaan.
```

### employment-contracts-act-1978 p-2c0fc8ccebccaa5327cf0782 (cited by lk-2faf3176-51fd-49de-aea1-860f1411fcf1)

```text
� 4. De werkgever mag geen handeling stellen die tot ertoe strekt eenzijdig een einde te maken aan de arbeidsovereenkomst van de werknemer die gebruik maakt van zijn recht op adoptieverlof, gedurende een periode die ingaat twee maanden v��r de opname van dit verlof en eindigt ��n maand na het einde ervan, behalve om redenen die vreemd zijn aan de opname van het adoptieverlof.
De werkgever dient te bewijzen dat zulke redenen voorhanden zijn.
Zo de ingeroepen reden tot staving van het ontslag niet beantwoordt aan het bepaalde in het eerste lid of bij ontstentenis van reden, moet de werkgever aan de werknemer een forfaitaire vergoeding betalen gelijk aan het [6 brutoloon voor zes maanden]6, onverminderd de vergoedingen verschuldigd in geval van verbreking van de arbeidsovereenkomst.
Deze vergoeding mag evenwel niet worden samen genoten met andere vergoedingen die zijn bepaald in het kader van een bijzondere beschermingsprocedure tegen ontslag.
[6 � 5. Wanneer de werknemer die zijn werkgever overeenkomstig paragraaf 3, eerste en tweede lid, op de hoogte heeft gebracht van de opname van het adoptieverlof, zijn arbeidsovereenkomst voor uitvoering van tijdelijke arbeid of zijn arbeidsovereenkomst voor een bepaalde tijd niet hernieuwd ziet, wordt deze niet-hernieuwing geacht verband te houden met de opname van het adoptieverlof.
Op verzoek van de werknemer stelt de werkgever hem schriftelijk in kennis van de redenen voor de niet-hernieuwing. De werkgever dient te bewijzen dat de niet-hernieuwing van de betrokken arbeidsovereenkomst vreemd is aan de opname van het adoptieverlof.
Zo de ingeroepen reden tot staving van de niet-hernieuwing van de betrokken arbeidsovereenkomst niet vreemd is aan de opname van het adoptieverlof, of bij ontstentenis van reden, zal de werkgever aan de werknemer een forfaitaire vergoeding betalen die gelijk is aan het brutoloon voor drie maanden.
Voor de toepassing van deze paragraaf wordt de gebruiker van een uitzendkracht beschouwd als de werkgever.]6
----------
(3)<W 2018-09-06/12, art. 2, 092; Inwerkingtreding : 01-01-2019>
(4)<W 2018-12-14/02, art. 2, 093; Inwerkingtreding : 31-12-2018>
(5)<W 2018-09-06/12, art. 2/1, 092; Inwerkingtreding : 01-01-2019>
(6)<W 2022-10-07/08, art. 8, 104; Inwerkingtreding : 10-11-2022>
```

### employment-contracts-act-1978 p-feb3ba863fa5dda3151d40d2 (context by lk-2faf3176-51fd-49de-aea1-860f1411fcf1)

```text
Art. 30quater.<Ingevoegd bij W 2007-04-27/35, art. 57, Inwerkingtreding : 08-05-2007> � 1. De werknemer die is aangesteld als pleegouder door de rechtbank, door een door de gemeenschap erkende dienst voor pleegzorg, door de diensten van l'Aide � la Jeunesse of door het Comit� Bijzondere Jeugdbijstand heeft het recht om van het werk afwezig te zijn voor de vervulling van verplichtingen en opdrachten of om het hoofd te bieden aan situaties die voortvloeien uit de plaatsing in zijn gezin van ��n of meerdere personen die in het kader van die pleegzorg aan hem zijn toevertrouwd. De duur van de afwezigheid mag 5 dagen per jaar niet overschrijden. Indien het pleeggezin bestaat uit twee werknemers, die beiden zijn aangesteld als pleegouder, dienen deze dagen onder hen te worden verdeeld.
� 2. Onverminderd gunstiger regelingen kan de Koning, na advies van de Nationale Arbeidsraad, op algemene wijze, het aantal dagen, bedoeld in � 1, verhogen.
Vanaf 1 januari 2008 verhoogt de Koning, na advies van de Nationale Arbeidsraad, het aantal dagen, bedoeld in � 1, tot maximum 10 per kalenderjaar en per gezin.
De Koning bepaalt tevens, na advies van de Nationale Arbeidsraad, wat moet worden begrepen onder pleegouder en pleeggezin en stelt de nadere regelen vast voor de uitoefening van het recht op afwezigheid van het werk, inzonderheid de soort plaatsing, de soort verplichtingen, opdrachten en situaties die voortvloeien uit de plaatsing in zijn gezin en de wijze en het tijdstip waarop de werkgever moet verwittigd worden. De Koning kan eveneens het in � 1 bedoelde aantal dagen aanpassen ten aanzien van sommige categorie�n van werknemers.
```

### employment-contracts-act-1978 p-eca1716041c4fb19970a9bd4 (context by lk-2faf3176-51fd-49de-aea1-860f1411fcf1)

```text
Art. 29.[1 In alle gevallen waarin de uitvoering van de arbeidsovereenkomst wordt geschorst en de werknemer recht heeft op uitkeringen wegens tijdelijke werkloosheid, met uitzondering van de schorsing van de uitvoering van de arbeidsovereenkomst wegens overmacht, heeft de werknemer waarvan het maandloon niet hoger is dan 4.000 euro, voor iedere dag die wordt gedekt door een tijdelijke werkloosheidsuitkering, recht op een toeslag van 5 euro, dit onverminderd de wettelijke of conventionele supplementen bedoeld in artikel 51, � 8, en artikel 77/4, � 7. De werknemer waarvan het maandloon hoger is dan 4.000 euro heeft recht op die toeslag van zodra hij in hetzelfde jaar bij dezelfde werkgever meer dan 26 dagen tijdelijke werkloosheid telt, [2 en dit voor elke dag gedekt door een tijdelijke werkloosheidsuitkering vanaf de 27e dag]2, de dagen tijdelijke werkloosheid wegens overmacht buiten beschouwing gelaten.
Het bedrag van de in het eerste lid bedoelde toeslag is gekoppeld aan de spilindex geldend op 1 januari 2024 en wordt verhoogd of verminderd overeenkomstig de bepalingen van de wet van 2 augustus 1971 houdende inrichting van een stelsel waarbij de wedden, lonen, pensioenen, toelagen en tegemoetkomingen ten laste van de openbare schatkist, sommige sociale uitkeringen, de bezoldigingsgrenzen waarmee rekening dient gehouden bij de berekening van sommige bijdragen van de sociale zekerheid der arbeiders, alsmede de verplichtingen op sociaal gebied opgelegd aan de zelfstandigen, aan het indexcijfer van de consumptieprijzen worden gekoppeld.
De werkgever is ertoe gehouden deze toeslag te betalen, tenzij de betaling daarvan door een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst ten laste wordt gelegd van het Fonds voor Bestaanszekerheid.
[3 De werkgever is er niet toe gehouden deze toeslag te betalen indien de werknemer de toepassing geniet van een collectieve arbeidsovereenkomst die hem, in geval van tijdelijke werkloosheid, de betaling van een percentage van zijn loon waarborgt en alleen voor zover dit percentage de werknemer een bedrag waarborgt dat ten minste gelijkwaardig is aan datgene waarop hij krachtens het eerste lid recht zou hebben.]3]1
----------
(1)<W 2023-11-05/04, art. 21, 113; Inwerkingtreding : 01-01-2024>
(2)<W 2023-12-22/06, art. 100, 112; Inwerkingtreding : 01-01-2024>
(3)<W 2023-12-22/06, art. 101, 112; Inwerkingtreding : 01-01-2024>
```

### employment-contracts-act-1978 p-2b10fc13a6f64d1d363ca44e (cited by lk-2faf3176-51fd-49de-aea1-860f1411fcf1)

```text
Art. 30.(� 1.) De werknemer heeft het recht om van het werk afwezig te zijn, met behoud van zijn normaal loon, ter gelegenheid van familiegebeurtenissen, voor de vervulling van staatsburgerlijke verplichtingen of van burgerlijke opdrachten en in geval van (verschijning voor het gerecht). <W 1985-07-18/33, art. 6, 011> <W 2001-08-10/59, art. 27, 047; Inwerkingtreding : 01-07-2002>
Om gerechtigd te zijn op het loon moet de werknemer de werkgever vooraf verwittigen; indien dit hem niet mogelijk is, moet hij de werkgever zo spoedig mogelijk verwittigen; hij moet het verlof gebruiken voor het doel waarvoor het is toegestaan.
Onverminderd gunstiger bepalingen van individuele of collectieve arbeidsovereenkomsten, bepaalt de Koning, na advies van de Nationale Arbeidsraad welke familiegebeurtenissen, staatsburgerlijke verplichtingen en burgerlijke opdrachten alsmede welke verschijningen voor het gerecht in aanmerking komen voor de toepassing van het eerste lid. Onder dezelfde voorwaarden stelt de Koning voor alle werknemers het aantal dagen vast gedurende welke de werknemer van het werk mag wegblijven met behoud van loon. Daarenboven kan Hij de vereisten inzake de regelmatige aanwezigheid vaststellen.
[� 2. [4 De werknemer heeft het recht om van het werk afwezig te zijn, ter gelegenheid van de geboorte van een kind waarvan de afstamming langs zijn zijde vaststaat, gedurende vijftien dagen, door hem te kiezen binnen vier maanden te rekenen vanaf de dag van de bevalling.
Het recht op vijftien dagen geboorteverlof, zoals bedoeld in het eerste lid, wordt opgetrokken tot twintig dagen voor de geboortes die plaatsvinden vanaf 1 januari 2023.]4
[1 Bij ontstentenis van een werknemer bedoeld in het [3 eerste lid]3, komt datzelfde recht toe aan de werknemer die op het ogenblik van geboorte :
1� [4 ...]4
2� wettelijk samenwoont met diegene ten aanzien van wie de afstamming vaststaat en bij wie het kind zijn hoofdverblijfplaats heeft, en niet is verbonden door een band van bloedverwantschap die leidt tot een huwelijksverbod waarvoor de Koning geen ontheffing kan verlenen;
3� sedert een onafgebroken periode van drie jaar voorafgaand aan de geboorte op permanente en affectieve wijze samenwoont met diegene ten aanzien van wie de afstamming vaststaat en bij wie het kind zijn hoofdverblijfplaats heeft, en niet is verbonden door een band van bloedverwantschap die leidt tot een huwelijksverbod waarvoor de Koning geen ontheffing kan verlenen. Het bewijs van samenwoning en hoofdverblijf wordt geleverd aan de hand van een uittreksel uit het bevolkingsregister. [4 De voorwaarde onder 2� en 3� inzake de hoofdverblijfplaats van het kind is niet van toepassing wanneer het kind levenloos wordt geboren.]4
Slechts ��n werknemer heeft het recht op [4 geboorteverlof]4, zoals bedoeld in het vorige lid, ter gelegenheid van de geboorte van eenzelfde kind. De werknemers, die recht op [4 geboorteverlof]4 openen door het [3 derde lid]3 respectievelijk [4 ...]4 2� en 3�, hebben achtereenvolgens voorrang op elkaar.
Het recht op moederschapsverlof, zoals bedoeld in artikel 39 van de arbeidswet van 16 maart 1971, sluit, in voorkomend geval, voor een zelfde ouder het recht op [4 geboorteverlof]4 uit, dat wordt geopend door de vorige leden.
Het recht op [4 geboorteverlof]4, dat wordt geopend door het [3 derde lid]3, wordt, in voorkomend geval, in mindering gebracht van het recht op adoptieverlof, zoals bedoeld in artikel 30ter. Het brengt in voorkomend geval, evenmin andere burgerlijke, sociale of economische rechten met zich mee.
De Koning bepaalt, bij een besluit vastgesteld na overleg in de Ministerraad, de nadere regels inzake de toekenning van [4 geboorteverlof]4, bij voldoen aan de voorwaarden zoals omschreven in het [3 derde lid]3.]1
Gedurende de eerste drie dagen afwezigheid geniet de werknemer het behoud van zijn loon. <W 2008-12-22/32, art. 131, 069; Inwerkingtreding : 01-04-2009; zie ook art. 135>
Gedurende de volgende [4 twaalf dagen]4 [3 en de bijkomende dagen als bedoeld in het tweede lid, [4 ...]4]3 geniet de werknemer een uitkering waarvan het bedrag wordt bepaald door de Koning en die hem wordt uitbetaald in het raam van de verzekering voor geneeskundige verzorging en uitkeringen.] <W 2001-08-10/59, art. 27, 047; Inwerkingtreding : 01-07-2002>
� 3. (oude � 3) (...) <W 2004-07-09/30, art. 292, 058; Inwerkingtreding : 25-07-2004>
(� 3. (oude � 4) De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, (nadere regels vastleggen) inzake toepassing van het in (� 2) bedoelde recht ten aanzien van bepaalde werknemers die niet worden tewerkgesteld in een arbeidsregeling gespreid over 5 dagen per week. In dit geval kan de Koning de bepaling van artikel 4, � 2 van de wet van 17 maart 1987 betreffende de invoering van nieuwe arbeidsregelingen in de ondernemingen niet toepasselijk verklaren. <Erratum, zie B.St. 04.10.2002, p. 45091>) <W 2002-08-02/45, art. 95, 054 Inwerkingtreding : 29-08-2002> <W 2004-07-09/30, art. 292, 058; Inwerkingtreding : 25-07-2004>
[4 � 3/1. De werknemer die gebruik wenst te maken van het recht op geboorteverlof, zoals bedoeld in paragraaf 2, stelt zijn werkgever hier vooraf van in kennis.]4
[2 � 4. De werkgever stelt geen handelingen die ertoe strekken eenzijdig een einde te maken aan de arbeidsovereenkomst van de werknemer die gebruik maakt van zijn recht op [4 geboorteverlof]4, gedurende een periode die ingaat op het ogenblik [4 van de kennisgeving aan de werkgever en uiterlijk op de eerste dag van het geboorteverlof en eindigt vijf maanden te rekenen vanaf de dag van de bevalling]4, behalve om redenen die vreemd zijn aan de opname van het [4 geboorteverlof]4.
De werkgever levert het bewijs dat zulke redenen voorhanden zijn. [4 Op verzoek van de werknemer stelt de werkgever hem er schriftelijk van in kennis.]4
```

### employment-contracts-act-1978 p-32c9c58e199dddc19d845599 (context by lk-2faf3176-51fd-49de-aea1-860f1411fcf1)

```text
Zo de ingeroepen reden tot staving van het ontslag niet beantwoordt aan het bepaalde in het eerste lid of bij ontstentenis van reden, betaalt de werkgever aan de werknemer een forfaitaire vergoeding gelijk aan het [4 brutoloon voor zes maanden]4, onverminderd de vergoedingen verschuldigd in geval van verbreking van de arbeidsovereenkomst.
Deze vergoeding wordt evenwel niet samen genoten met andere vergoedingen die zijn bepaald in het kader van een bijzondere beschermingsprocedure tegen ontslag.]2
[4 Voor de toepassing van deze paragraaf wordt gelijkgesteld met een ontslag door de werkgever tijdens de periode van bescherming zoals bedoeld in het eerste lid, elke handeling van de werkgever na afloop van deze periode die ertoe strekt eenzijdig een einde te maken aan de arbeidsovereenkomst van de werknemer en waarvoor tijdens deze periode enige voorbereiding werd getroffen. Onder het treffen van enige voorbereiding wordt eveneens begrepen, het nemen van de ontslagbeslissing.]4
[4 � 5. Wanneer de werknemer wiens werkgever op de hoogte is van de geboorte van een kind voor wie de werknemer gerechtigd is op geboorteverlof als bedoeld in paragraaf 2, zijn arbeidsovereenkomst voor uitvoering van tijdelijke arbeid of zijn arbeidsovereenkomst voor een bepaalde tijd niet hernieuwd ziet, wordt deze niet-hernieuwing geacht verband te houden met de geboorte van het kind.
Op verzoek van de werknemer stelt de werkgever hem schriftelijk in kennis van de redenen voor de niet-hernieuwing. De werkgever dient te bewijzen dat de niet-hernieuwing van de betrokken arbeidsovereenkomst vreemd is aan de geboorte van het kind.
Zo de ingeroepen reden tot staving van de niet-hernieuwing van de betrokken arbeidsovereenkomst niet vreemd is aan de geboorte van het kind, of bij ontstentenis van reden, zal de werkgever aan de werknemer een forfaitaire vergoeding betalen die gelijk is aan het brutoloon voor drie maanden.
Voor de toepassing van deze paragraaf wordt de gebruiker van een uitzendkracht beschouwd als de werkgever.]4
----------
(1)<W 2011-04-13/09, art. 5, 072; Inwerkingtreding : 20-05-2011>
(2)<W 2011-06-11/17, art. 2, 074; Inwerkingtreding : 30-07-2011>
(3)<W 2020-12-20/09, art. 63, 098; Inwerkingtreding : 01-01-2021>
(4)<W 2022-10-07/08, art. 6, 104; Inwerkingtreding : 10-11-2022>
```

### annual-holidays-royal-decree-1967 p-b7ee548cc312a08296f8ac7e (context by lk-3d5b81a2-d57b-4f18-bb1f-5579f5402d0b)

```text
Art. 45. Behalve in de gevallen bedoeld bij de artikelen 46 en 47, betaalt de werkgever aan zijn bediende (of aan zijn leerling-bediende) : <KB 1995-05-15/48, art. 7, 019; Inwerkingtreding : 10-12-1995>
op de gewone datum het deel van het vakantiegeld beoogd bij artikel 38, 1°, en/of met de andere commissiegelden der maand waarin de hoofdvakantie ingaat, het deel bedoeld bij artikel 39, eerste lid;
wanneer de hoofdvakantie wordt verleend, het deel van het vakantiegeld bedoeld bij artikel 38, 2°, (en/of artikel 39, derde lid.) <KB 1993-12-23/46, art. 2, 017; Inwerkingtreding : 20-05-1990>
```

### annual-holidays-royal-decree-1967 p-774c94e04414badb26e18144 (cited by lk-3d5b81a2-d57b-4f18-bb1f-5579f5402d0b, lk-ba7a5c93-76ad-4980-aecd-ff3509a56d13)

```text
Art. 46.<W 2006-12-27/30, art. 179, 043; Inwerkingtreding : 01-01-2007, voor wat het vertrekvakantiegeld uitbetaald na 31 december 2006 betreft, zie W 2006-12-27/30, art. 187> § 1. Wanneer een bediende of de leerling-bediende onder de wapens geroepen wordt of wanneer de beroepsloopbaanonderbreking zoals bepaald bij artikel 100 van de herstelwet van 22 januari 1985 houdende sociale bepalingen een aanvang neemt, of wanneer een periode van tijdskrediet zoals bepaald in artikel 3, § 1, 1°, van de collectieve arbeidsovereenkomst nr. 77bis van 19 december 2001 in vervanging van de collectieve arbeidsovereenkomst nr 77 van 14 februari 2001 tot invoering van een stelsel van tijdskrediet, loopbaanvermindering en vermindering van de arbeidsprestaties tot een halftijdse betrekking, zoals beoogd in artikel 103bis van de herstelwet van 22 januari 1985 houdende sociale bepalingen een aanvang neemt of wanneer zijn contract een einde neemt, betaalt zijn werkgever hem, bij zijn vertrek, 15,34 pct. der bij hem tijdens het lopend vakantiedienstjaar verdiende brutowedde, eventueel verhoogd met een fictieve wedde voor met dagen normale werkelijke arbeid gelijkgestelde dagen van arbeidsonderbreking.
Heeft de bediende of de leerling-bediende de op vorig dienstjaar betrekking hebbende vakantie nog niet genoten, dan betaalt de werkgever hem bovendien 15,34 pct. der bij hem tijdens dat vakantiedienstjaar verdiende brutowedden, eventueel verhoogd met een fictieve wedde voor met dagen normale werkelijke arbeid gelijkgestelde dagen van arbeidsonderbreking.
De vorige leden zijn ook van toepassing op de bedienden tewerkgesteld in het kader van de wet van 24 juli 1987 betreffende de tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van gebruikers.
[6 § 1/1. Voor de betaalde voetbalspelers die gebonden zijn door een arbeidsovereenkomst volgens de wet van 24 februari 1978 betreffende de arbeidsovereenkomst voor betaalde sportbeoefenaars wordt het enkel vertrekvakantiegeld en het dubbel vertrekvakantiegeld als volgt berekend:
1° Het enkel vertrekvakantiegeld is gelijk aan de helft van:
- Voor het vast gedeelte van de wedde: per werkelijk gepresteerde of ermee gelijkgestelde maand in de loop van het vakantiejaar bij de huidige werkgever een toeslag gelijk aan 1/12 van 100 pct. van de normaal verdiende vaste brutowedde van de maand van vertrek;
- Voor het veranderlijk gedeelte van de wedde: per gepresteerde of daarmee gelijkgestelde maand tijdens het vakantiejaar bij de huidige werkgever een toeslag van 1/12 van de volledige contractuele of overeengekomen bruto winstpremie van de eerste ploeg in de Belgische nationale competitie van toepassing op de eerste competitiewedstrijd van het nieuwe seizoen in het vakantiedienstjaar, ongeacht het feit of de speler effectief aan deze wedstrijd heeft deelgenomen. In geval de betaalde voetbalspeler op dat ogenblik niet in dienst was van de huidige werkgever dient de berekening te gebeuren op de eerste normale verschuldigde winstpremie.
Het enkel vertrekvakantiegeld bedraagt echter minimum 1/12 van het minimumloon voor betaalde voetbalspelers.
In geval van onvolledige prestaties tijdens een maand gebeurt de berekening pro rata de werkelijke gepresteerde of gelijkgestelde dagen in de loop van die maand.
2° Het bedrag van het dubbel vertrekvakantiegeld is gelijk aan het bedrag van het enkel vertrekvakantiegeld.]6
§ 2. In de in § 1 bedoelde gevallen overhandigt de werkgever aan de bediende of aan de leerling-bediende voor elk dezer vakantiedienstjaren een attest, met vermelding van :
1° de periode gedurende welke de bediende of de leerling-bediende bij hem in dienst was en eventueel de gelijkgestelde periode;
2° de overeengekomen arbeidsduur en, in voorkomend geval zowel de wijziging(en), zoals bedoeld in § 3;
3° de brutobedragen van het uitgekeerde enkel en dubbel vakantiegeld en, in voorkomend geval de periodes waarop deze bedragen betrekking hebben;
4° de bijdragen betaald door de werkgever op de aangegeven bedragen in toepassing van artikel 23bis van de wet van 29 juni 1981 houdende de algemene beginselen van de sociale zekerheid voor werknemers;
5° in voorkomend geval het aantal vakantiedagen die door de bediende reeds werden opgenomen en het regime waarin hij deze vakantiedagen heeft opgenomen.
[3 6° de brutobedragen van het uitbetaald aanvullend vakantiegeld;
7° het aantal dagen aanvullende vakantie reeds opgenomen door de bediende en het arbeidsstelsel waarin deze vakantiedagen werden opgenomen;]3
[7 8° het aantal overgedragen vakantiedagen krachtens artikel 64, 1°/1;]7
[8 9° het gedeelte van het vakantiegeld dat overeenkomt met het normale loon van de vakantiedagen is een voorafbetaling voor bij een andere werkgever op te nemen vakantie. De op basis van het vakantieattest bij de nieuwe werkgever opgenomen vakantiedagen zullen bij hem worden betaald, met aftrek van een forfaitair bedrag van 90 % van het bruto dagloon voor de maand waarin hij zijn vakantiedagen zal opnemen. In de maand december van het vakantiejaar of ten vroegste op het einde van de arbeidsovereenkomst zal de werkgever eventuele correcties aanbrengen die voortvloeien uit het verschil tussen het enkel vakantiegeld van 10 % dat tijdens het vakantiejaar door de werkgever werd betaald, de bij de vorige werkgever verworven vakantiedagen en het effectief door de nieuwe werkgever verschuldigde enkel vakantiegeld, waarvan het reeds door de vorige werkgever betaalde enkel vakantiegeld werd afgetrokken. De werkgever brengt de werknemer als gevolg van de aangebrachte correcties. door middel van de loonfiche op de hoogte van het ingehouden/uitbetaalde bedrag.]8
```

### annual-holidays-royal-decree-1967 p-bd9b0845db93614fff882821 (cited by lk-3d5b81a2-d57b-4f18-bb1f-5579f5402d0b, lk-ba7a5c93-76ad-4980-aecd-ff3509a56d13)

```text
Wat de bediende interimaris betreft bedoeld bij artikel 3, 3°, van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, dient het attest met betrekking tot de jaarlijkse vakantie slechts afgeleverd bij het einde van het vakantiedienstjaar; indien zijn laatste tewerkstelling in hoedanigheid van interimaris echter voorkomt voor het einde van het vakantiedienstjaar, dient het attest hem afgeleverd bij het einde van deze tewerkstelling.
§ 3. [5 Wanneer een bediende, die tewerkgesteld is bij een zelfde werkgever, zijn gemiddeld aantal te presteren uren per week verlaagt, behandelt deze werkgever, met de uitbetaling van de maand december van het vakantiejaar, de betaling van het vakantiegeld zoals vermeld in de volgende leden.
De werkgever betaalt de bediende het enkel vakantiegeld met betrekking tot de niet opgenomen vakantiedagen. Dit enkel vakantiegeld is gelijk aan 7,67 pct. van de bij deze werkgever gedurende het vakantiedienstjaar verdiende brutowedden, eventueel verhoogd met een fictieve wedde voor met dagen normale werkelijke arbeid gelijkgestelde dagen van arbeidsonderbreking, verminderd met het enkel vakantiegeld dat de bediende reeds ontvangen heeft en dat berekend werd op basis van het arbeidsregime waarin de bediende is tewerkgesteld op het ogenblik dat hij zijn vakantie opneemt.
De werkgever betaalt eveneens met de uitbetaling van de maand december van het vakantiejaar, het dubbel vakantiegeld. Dit dubbel vakantiegeld is gelijk aan 7,67 pct. van de bij deze werkgever gedurende het vakantiedienstjaar verdiende brutowedden, eventueel verhoogd met een fictieve wedde voor met dagen normale werkelijke arbeid gelijkgestelde dagen, verminderd met het dubbel vakantiegeld dat de bediende reeds ontvangen heeft en dat berekend werd op basis van het arbeidsregime waarin de bediende is tewerkgesteld op het ogenblik dat hij zijn vakantie opneemt.]5
De vaste eindejaarpremies worden niet in aanmerking genomen, dit wil zeggen de premies waarvan de toekenning niet gekoppeld is aan een beoordeling van de prestaties van de bediende, aan zijn productiviteit, aan het resultaat van de onderneming of van een afdeling ervan of aan ieder criterium dat de betaling ervan onzeker en wisselend maakt.
[1 De vorige leden zijn niet van toepassing op de maatregelen voor arbeidsduurverkorting vermeld in de wet van 19 juni 2009 houdende diverse bepalingen over tewerkstelling in tijden van crisis [2 en op de maatregelen inzake arbeidsduurvermindering zoals [4 bedoeld in hoofdstuk II/1 van Titel III van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten]4.]2]1
----------
(1)<KB 2009-12-30/06, art. 9, 044; Inwerkingtreding : 01-07-2009>
(2)<KB 2012-03-04/15, art. 3, 047; Inwerkingtreding : 01-02-2011>
(3)<KB 2012-06-19/03, art. 3, 048; Inwerkingtreding : 01-04-2012>
(4)<KB 2013-08-30/31, art. 7, 051; Inwerkingtreding : 01-01-2012>
(5)<KB 2013-11-07/26, art. 1, 052; Inwerkingtreding : 01-01-2014>
(6)<KB 2022-11-23/02, art. 1, 062; Inwerkingtreding : 01-01-2022; Opheffing : 01-01-2023>
(7)<KB 2023-02-08/08, art. 3, 063; Inwerkingtreding : 01-01-2023>
(8)<KB 2023-09-28/06, art. 1, 064; Inwerkingtreding : 01-01-2023>
```

### social-security-principles-act-1981 p-d48fdc9b893a024b32ece90c (context by lk-3d5b81a2-d57b-4f18-bb1f-5579f5402d0b)

```text
Art. 23.De sociale zekerheidsbijdragen worden berekend op basis van het loon van de werknemer.
Het begrip loon wordt bepaald bij artikel 2 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers. Evenwel kan de Koning het aldus bepaalde begrip, bij een in Ministerraad overlegd besluit, verruimen of beperken. (De voordelen zoals bedoeld in hoofdstuk II van de wet van 21 december 2007 betreffende de uitvoering van het interprofessioneel akkoord 2007-2008, en in Titel XIII, Enig Hoofdstuk " Invoering van een stelsel van niet-recurrente resultaatsgebonden voordelen voor de autonome overheidsbedrijven " van de wet van 24 juli 2008 houdende diverse bepalingen (I) zijn uitgesloten uit het loonbegrip ten belope van het in artikel 38, § 3novies, bepaalde bedrag.) <W 2008-07-24/35, art. 165, 080; Inwerkingtreding : 01-01-2008>
[3 Het flexiloon als bedoeld in artikel 3, 2°, van de wet van 16 november 2015 houdende diverse bepalingen inzake sociale zaken, het flexivakantiegeld als bedoeld in artikel 3, 6°, van dezelfde wet en de netto-vergoedingen voor de overuren in de horecasector, zoals omschreven in artikel 3, 5°, van dezelfde wet, zijn uitgesloten uit het loonbegrip.]3
[4 De bedragen die toegekend worden als mobiliteitsvergoeding overeenkomstig de bepalingen van de wet van 30 maart 2018 betreffende de invoering van een mobiliteitsvergoeding zijn uitgesloten uit het loonbegrip.]4
[5 Het saldo van het mobiliteitsbudget dat overeenkomstig artikel 8, § 3, van de wet van 17 maart 2019 betreffende de invoering van een mobiliteitsbudget ter beschikking wordt gesteld van de werknemer, wordt uitgesloten uit het loonbegrip.]5
[1 Bij betwisting van de realiteit van de kosten ten laste van de werkgever, dient de werkgever de realiteit van deze kosten aan te tonen door middel van bewijsstukken of, ingeval zulks niet mogelijk is, door alle andere door het gemeen recht toegelaten bewijsmiddelen, met uitzondering van de eed.
Bij gebreke aan bewijskrachtige gegevens aangeleverd door de werkgever, kan de Rijksdienst voor sociale zekerheid, op voorstel van de bevoegde inspectiediensten die de werkgever gehoord hebben, ambtshalve een bijkomende aangifte uitvoeren, rekening houdende met alle nuttige inlichtingen waarover hij beschikt.]1
Bij wet kan het loon echter voor het geheel van de sociale zekerheid of voor één of meer regelingen ervan of voor bepaalde categorieën van werknemers worden aangepast door toepassing van een coëfficiënt, die rekening houdt met het belang van de factor arbeid in het geheel van de produktiekosten. Het loon kan ook geheel of gedeeltelijk worden vervangen door een andere basis van berekening op grond van de aangewende produktiefaktoren in de onderneming of de resultaten ervan.
(De bijdragen bedoeld in artikel 38, § 2, 1° tot 4° en [2 § 3, 1° of 2° of 3°]2 worden met het oog op de verdeling onder de regelingen en takken bedoeld in artikel 21, § 2 samengevoegd tot een globale bijdrage, met uitzondering van de patronale sociale zekerheidsbijdragen [6 , met uitzondering van de patronale sociale zekerheidsbijdragen, berekend op het tweede deel van de vergoeding bedoeld in artikel 39ter van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten.]6. (...).) <KB 1997-08-08/42, art. 7, 037; Inwerkingtreding : 01-07-1997> <W 2002-12-24/31, art. 217, 059; Inwerkingtreding : 01-01-2005>
----------
(1)<W 2009-12-23/04, art. 65, 087; Inwerkingtreding : 01-01-2010>
(2)<W 2014-04-25/77, art. 50, 106; Inwerkingtreding : 01-01-2015>
(3)<W 2015-11-16/05, art. 15, 113; Inwerkingtreding : 01-12-2015>
(4)<W 2018-03-30/32, art. 21, 128; Inwerkingtreding : 01-01-2018>
(5)<W 2019-03-17/05, art. 21, 132; Inwerkingtreding : 01-03-2019>
(6)<W 2022-10-03/06, art. 25, 144; Inwerkingtreding : 01-01-2023>
```

### social-security-principles-act-1981 p-98d4334e48577c8559e3f01d (cited by lk-3d5b81a2-d57b-4f18-bb1f-5579f5402d0b)

```text
Art. 23bis.<Ingevoegd bij W 2006-12-27/30, art. 176; Inwerkingtreding : 01-01-2007, voor wat het vertrekvakantiegeld uitbetaald na 31 december 2006 betreft, zie W 2006-12-27/30, art. 187> § 1. Voor de toepassing van dit artikel dient te worden verstaan onder :
1° bediende : de hoofdarbeider bedoeld in artikel 9 van de wetten betreffende de jaarlijkse vakantie van de werknemers, gecoördineerd op 28 juni 1971;
2° vertrekvakantiegeld : het vakantiegeld betaald aan een bediende in uitvoering van artikel 46 van het koninklijk besluit van 30 maart 1967 tot bepaling van de algemene uitvoeringsmodaliteiten van de wetten betreffende de jaarlijkse vakantie van de werknemers;
3° enkel vertrekvakantiegeld : het gedeelte van het vertrekvakantiegeld dat overeenstemt met 7,67 pct. van de bedragen en voordelen die de wedden vormen bedoeld bij artikel 46 van het voornoemd koninklijk besluit van 30 maart 1967;
4° dubbel vertrekvakantiegeld : het deel van het vertrekvakantiegeld dat overeenstemt met 7,67 pct. van de bedragen en voordelen die wedden zijn bedoeld bij artikel 46 van voormeld koninklijk besluit van 30 maart 1967.
§ 2. In afwijking van artikel 2 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers, is het enkel vertrekvakantiegeld betaald aan een bediende loon in de zin van artikel 23 van deze wet op het moment dat het wordt uitbetaald, met uitzondering van het enkel vertrekvakantiegeld uitbetaald aan [1 1° de bedienden tewerkgesteld in het kader van een overeenkomst bedoeld bij de wet van 24 juli 1987 betreffende de tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van gebruikers;
2° de bedienden tewerkgesteld als gesubsidieerde contractuele onder de voorwaarden van hoofdstuk 2 van titel III van de programmawet van 30 december 1988;
3° de bedienden tewerkgesteld ter vervanging van de ambtenaren die de loopbaanonderbreking genieten, ingevoerd door de artikelen 99 tot 107 van de herstelwet van 22 januari 1985 houdende sociale bepalingen;
4° de bedienden bedoeld in artikel 9, § 1, artikel 10quater, § 1, en artikel 12, § 1, van de wet van 10 april 1995 betreffende de herverdeling van de arbeid in de openbare sector;
5° de bedienden tewerkgesteld ter vervanging van de personeelsleden bedoeld in artikel 4 van de wet van 19 juli 2012 betreffende de vierdagenweek en het halftijds werken vanaf 50 of 55 jaar in de openbare sector;
6° de gesubsidieerde contractuelen tewerkgesteld onder de voorwaarden van het koninklijk besluit nr. 474 van 28 oktober 1986 tot opzetting van een stelsel van door de Staat gesubsidieerde contractuelen bij sommige plaatselijke besturen;
7° de werknemers tewerkgesteld met toepassing van artikel 60, § 7, van de organieke wet van 8 juli 1976 betreffende de openbare centra voor maatschappelijk welzijn onder de voorwaarden van het koninklijk besluit van 2 april 1998 tot uitvoering van artikel 33 van de wet van 22 december 1995 houdende maatregelen tot uitvoering van het meerjarenplan voor werkgelegenheid.]1
[1 Wanneer de bediende die valt onder de uitzonderingen bedoeld in het eerste lid, vakantie neemt, wordt het normale loon betreffende de vakantiedagen dat door het enkel vertrekvakantiegeld is gedekt, evenwel beschouwd als loon.]1
§ 3. Het enkel vertrekvakantiegeld betaald aan de bediende moet aangegeven worden zowel door de werkgever die het betaalt alsook door de werkgever die de bediende tewerkstelt op het ogenblik van de opname van alle of een gedeelte van de vakantiedagen gedekt door het vertrekvakantiegeld, onder de voorwaarden bedoeld in artikel 21 van wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders.
§ 4. Zonder afbreuk te doen aan de toepassing van artikel 2, eerste lid, van de wetten betreffende de jaarlijkse vakantie van de werknemers gecoördineerd op 28 juni 1971, wat de bedienden betreft voor wie de aftrek werd verricht bedoeld bij de artikelen 48 of 49 van het voornoemd koninklijk besluit van 30 maart 1967, zijn de bijdragen verschuldigd op het bedrag van het normaal loon voor de vakantiedagen, verminderd met :
1° het bedrag van het enkel vertrekvakantiegeld dat hierop in mindering werd gebracht;
2° het bedrag waarop reeds bijdragen zijn betaald bij toepassing van artikel 19, § 1, tweede lid, van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders.
De bepalingen van het vorig lid zijn niet van toepassing op werknemers [1 die vallen onder de uitzonderingen vermeld in paragraaf 2]1.
§ 5. De in artikel 39 bedoelde inhouding is eveneens van toepassing op het in § 1, 4°, bedoelde deel van het vakantiegeld, met uitzondering van het deel dat overeenstemt met het dubbel vertrekvakantiegeld vanaf de derde dag van de vierde week.
§ 6. De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad en na advies van de Nationale Arbeidsraad, de bepalingen van dit artikel wijzigen, aanvullen en opheffen.
```

### social-security-principles-act-1981 p-60fb0cad2dc58da9692e1136 (context by lk-3d5b81a2-d57b-4f18-bb1f-5579f5402d0b)

```text
----------
(1)<W 2015-07-20/13, art. 12, 112; Inwerkingtreding : 01-01-2014>
```

### annual-holidays-royal-decree-1967 p-4be42df2de7fbf5dae671720 (context by lk-3d5b81a2-d57b-4f18-bb1f-5579f5402d0b, lk-ba7a5c93-76ad-4980-aecd-ff3509a56d13)

```text
Art. 38. De werkgever betaalt aan de bediende (en aan de leerling-bediende) die vakantie neemt : <KB 1995-05-15/48, art. 4, 019; Inwerkingtreding : 10-12-1995>
1° de normale bezoldiging in overeenkomst met de vakantiedagen;
2° per maand in de loop van het vakantiedienstjaar gepresteerde of daarmede gelijkgestelde dienst, een toeslag die gelijk is aan (1/12 van 92 pct.) van de brutowedde der maand waarin de vakantie ingaat. <KB 2001-06-13/32, art. 4, 032; Inwerkingtreding : 01-01-2001>
```

### annual-holidays-royal-decree-1967 p-b91f1a86835650338c6caeba (cited by lk-3d5b81a2-d57b-4f18-bb1f-5579f5402d0b, lk-ba7a5c93-76ad-4980-aecd-ff3509a56d13)

```text
Art. 38bis.<ingevoegd bij KB 2003-02-18/35, art. 1 ; Inwerkingtreding : 16-03-2003> Voor de toepassing van deze afdeling wordt het deel van de bezoldiging dat niet als basis dient voor de berekening van de sociale zekerheidsbijdragen bedoeld in artikel 38, § 2 of § 3, van de wet van 29 juni 1981 houdende de algemene beginselen van de sociale zekerheid voor werknemers niet in aanmerking genomen voor het berekenen van het bedrag van het vakantiegeld [1 evenals de loontoeslag voorzien bij de collectieve arbeidsovereenkomst gesloten krachtens artikel 353bis /4 van de programmawet van 24 december 2002 gedurende de periodes van tijdelijke aanpassing van de crisisarbeidsduur]1.
----------
(1)<KB 2009-12-30/06, art. 6, 044; Inwerkingtreding : 01-07-2009>
```

### annual-holidays-royal-decree-1967 p-03cfc7f53187f9f1dea30a03 (context by lk-3d5b81a2-d57b-4f18-bb1f-5579f5402d0b, lk-ba7a5c93-76ad-4980-aecd-ff3509a56d13)

```text
Art. 39.De bedienden wier wedde geheel veranderlijk is (provisies, premiën, percenten, kortingen, enz.) hebben per vakantiedag, recht op een vakantiegeld dat gelijk is aan het dagelijks gemiddelde der brutobezoldigingen die verdiend werden gedurende elk der twaalf maanden die de maand waarin de vakantie genomen wordt voorafgaan of in voorkomend geval gedurende het gedeelte van die twaalf maanden dat zij in dienst geweest zijn, eventueel verhoogd met een fictieve wedde voor met effectief gewerkte dagen gelijkgestelde dagen van arbeidsonderbreking.
(Het maximum aantal (dagen) per maand, de met effectieve arbeid gelijkgestelde dagen inbegrepen, wordt vastgesteld op vijfentwintig voor de bedienden die tewerkgesteld zijn in het arbeidsstelsel van zes dagen per week, en op een breuk van vijfentwintig, in verhouding tot het arbeidsstelsel voor de bedienden die tewerkgesteld zijn in een arbeidsstelsel van minder dan zes dagen per week. Voor elke tewerkstelling gedurende een maandgedeelte, wordt rekening gehouden met het aantal (dagen normale werkelijke arbeid) alsook met de dagen van arbeidsonderbreking die met (dagen normale werkelijke arbeid) zijn gelijkgesteld, zonder dat het vastgestelde maximum aantal arbeidsdagen per maand kan worden overschreden.) <KB 1990-03-14/34, art. 1, 012; Inwerkingtreding : 20-05-1990>
De in artikel 38, 2°, bedoelde toeslag, waarop de bedienden bovendien recht hebben, wordt berekend op basis van de gemiddelde maandwedde van dezelfde bezoldigingen.
Ingeval de vakantie gespreid wordt, is de in aanmerking te nemen periode van twaalf maanden die welke de maand voorafgaat waarin de bediende zijn hoofdvakantie neemt.
[1 Voor de bedienden wier wedde slechts voor een gedeelte veranderlijk is, worden voor het vast gedeelte de bepalingen van artikel 38 toegepast en voor het veranderlijk gedeelte de bepalingen van de vorige alinea's van dit artikel onder voorbehoud van andere beschikkingen die bij sectorale collectieve overeenkomst worden getroffen.]1
(Worden eveneens in aanmerking genomen als een veranderlijke wedde in de zin van het eerste lid, de veranderlijke premies waarvan de toekenning gekoppeld is aan een beoordeling van de prestaties van de bediende, aan zijn productiviteit, aan het resultaat van de onderneming of van een afdeling ervan of aan ieder criterium dat de betaling ervan onzeker en wisselend maakt, ongeacht de periodiciteit of het ogenblik van de betaling van deze premies.) <KB 1999-04-28/33, art. 1, 030; Inwerkingtreding : 01-12-1998>
----------
(1)<KB 2022-04-24/04, art. 1, 059; Inwerkingtreding : 19-05-2022>
```

### annual-holidays-royal-decree-1967 p-4eb1c4824bccd0468c942afe (context by lk-3d5b81a2-d57b-4f18-bb1f-5579f5402d0b, lk-ba7a5c93-76ad-4980-aecd-ff3509a56d13)

```text
Art. 47. Het dagelijks bedrag der fictieve wedde voor met (dagen normale werkelijke arbeid) gelijkgestelde dagen van arbeidsonderbreking is gelijk aan de aan de bediende (of aan de leerling-bediende) verschuldigde dagelijkse wedde op het ogenblik dat de tot gelijkstelling aanleiding gevende gebeurtenis zich voordoet. <KB 1995-05-15/48, art. 9, 019; Inwerkingtreding : 10-12-1995> <KB 2001-06-10/60, art. 27, 034; Inwerkingtreding : 01-01-2003>
Voor de bedienden wier wedde evenwel volledig veranderlijk is (provisies, premiën, percenten, kortingen, enz.), is de fictieve dagelijkse wedde gelijk aan de gemiddelde dagelijkse wedde die effectief verdiend werd in de loop der twaalf maanden die voorafgaan aan de maand waarin de gebeurtenis die tot gelijkstelling aanleiding geeft, zich voordoet. <KB 1995-05-15/48, art. 9, 019; Inwerkingtreding : 10-12-1995>
Is de bediende minder dan twaalf maanden werkzaam geweest bij de werkgever die hem op het ogenblik van de tot gelijkstelling aanleiding gevende gebeurtenis in dienst heeft, dan is de fictieve dagelijkse wedde gelijk aan de gemiddelde dagelijkse wedde bij deze werkgever verdiend gedurende de maanden die de maand voorafgaan waarin de tot gelijkstelling aanleiding gevende gebeurtenis zich voorgedaan heeft.
Voor de bedienden wier wedde slechts voor een gedeelte veranderlijk is, worden voor het vast gedeelte de bepalingen van het eerste lid van dit artikel toegepast en voor het veranderlijk gedeelte de bepalingen van het tweede en het derde lid, onder voorbehoud van andere bepalingen die bij collectieve overeenkomst worden getroffen.
```

### annual-holidays-royal-decree-1967 p-e1c8a0f79c94a6128df858a2 (context by lk-3d5b81a2-d57b-4f18-bb1f-5579f5402d0b, lk-ba7a5c93-76ad-4980-aecd-ff3509a56d13)

```text
Art. 62. (Opgeheven) <KB 2001-06-13/32, art. 10, 032; Inwerkingtreding : 01-01-2001>
HOOFDSTUK III. - [1 Aanvullende vakantie.]1
----------
(1)<Ingevoegd bij KB 2012-06-19/03, art. 7, 048; Inwerkingtreding : 01-04-2012>
Afdeling 1. [1 Aanvullend vakantiegeld.]1
----------
(1)<Ingevoegd bij KB 2012-06-19/03, art. 8, 048; Inwerkingtreding : 01-04-2012>
```

### annual-holidays-royal-decree-1967 p-7d6747837059091324eb5b5f (cited by lk-3d5b81a2-d57b-4f18-bb1f-5579f5402d0b, lk-ba7a5c93-76ad-4980-aecd-ff3509a56d13)

```text
Art. 62bis. [1 Overeenkomstig de bepalingen van artikel 38, 1° betaalt de werkgever aan de werknemer op de gewone datum voor uitbetaling van het loon een bedrag gelijk aan zijn normaal loon voor de dagen aanvullende vakantie.]1
----------
(1)<Ingevoegd bij KB 2012-06-19/03, art. 8, 048; Inwerkingtreding : 01-04-2012>
```

### annual-holidays-royal-decree-1967 p-ac12092e720cf7628d87a75d (cited by lk-3d5b81a2-d57b-4f18-bb1f-5579f5402d0b, lk-ba7a5c93-76ad-4980-aecd-ff3509a56d13)

```text
Art. 62ter. [1 Het vakantiegeld bedoeld in artikel 62bis komt in mindering van latere uitbetalingen van vakantiegeld bedoeld in artikel 38, 2°.
De aftrek moet gebeuren op het vakantiegeld van het jaar die volgt op de opname van de aanvullende vakantie of in voorkomend geval, de vakantiegelden zoals voorzien in artikel 46.]1
----------
(1)<Ingevoegd bij KB 2012-06-19/03, art. 8, 048; Inwerkingtreding : 01-04-2012>
```

### annual-holidays-royal-decree-1967 p-d8a3df87a90e91d87bb53f14 (context by lk-3d5b81a2-d57b-4f18-bb1f-5579f5402d0b, lk-ba7a5c93-76ad-4980-aecd-ff3509a56d13)

```text
Art. 62quater. [1 Voor de berekening van het bedrag van het aanvullend vakantiegeld, worden beschouwd als arbeidsdagen :
1° de dagen arbeidsonderbreking bedoeld in artikel 41 volgens de modaliteiten, bedoeld in artikelen 42 tot en met 44;
2° de jaarlijkse vakantiedagen bedoeld in artikel 3 alsook de aanvullende vakantie.]1
----------
(1)<Ingevoegd bij KB 2012-06-19/03, art. 8, 048; Inwerkingtreding : 01-04-2012>
Afdeling 2. [1 Duur van de aanvullende vakantie.]1
----------
(1)<Ingevoegd bij KB 2012-06-19/03, art. 9, 048; Inwerkingtreding : 01-04-2012>
```

### annual-holidays-laws-1971 p-79149387101701d4544feb11 (context by lk-3d5b81a2-d57b-4f18-bb1f-5579f5402d0b, lk-ba7a5c93-76ad-4980-aecd-ff3509a56d13)

```text
Art. 2bis. <ingevoegd bij KB 2001-06-10/58, art. 11; Inwerkingtreding : 01-01-2003> Voor de toepassing van deze gecoördineerde wetten en de uitvoeringsbesluiten ervan gelden de definities van de arbeidstijdgegevens zoals vastgesteld bij koninklijk besluit van 10 juni 2001 tot eenvormige definiëring van begrippen met betrekking tot arbeidstijdgegevens ten behoeve van de sociale zekerheid, met toepassing van artikel 39 van de wet 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels.
```

### annual-holidays-laws-1971 p-f1fa640e9528b2542b5f049e (cited by lk-3d5b81a2-d57b-4f18-bb1f-5579f5402d0b, lk-ba7a5c93-76ad-4980-aecd-ff3509a56d13)

```text
Art. 2ter. [1 Voor de toepassing van deze wet wordt de flexi-jobwerknemer als bedoeld in artikel 3, 3°, van de wet van 16 november 2015 houdende diverse bepalingen inzake sociale zaken beschouwd als hoofdarbeider.]1
----------
(1)<Ingevoegd bij W 2015-11-16/05, art. 21, 034; Inwerkingtreding : 01-12-2015>
HOOFDSTUK II_ Duur en tijdstip van de vakantie.
```

### annual-holidays-laws-1971 p-cb49f6570902d07fba1f17bf (context by lk-3d5b81a2-d57b-4f18-bb1f-5579f5402d0b, lk-ba7a5c93-76ad-4980-aecd-ff3509a56d13)

```text
Art. 3. De duur van de vakantie wordt bepaald per vakantiedienstjaar op basis van de duur van de in de loop van dit dienstjaar verrichte prestaties. De Koning mag nochtans voor sommige bedrijfstakken of voor sommige categorieën werknemers waarop deze berekeningsbasis van de duur van de vakantie niet toepasselijk is, de berekening toelaten volgens het tijdens het vakantiedienstjaar verdiende loon.
De vakantieduur moet ten minste (vierentwintig) dagen bedragen voor twaalf maanden arbeid, met inbegrip van de inactiviteitsdagen die bij koninklijk besluit met (de dagen normale werkelijke arbeid) zijn gelijkgesteld. Wordt als dienstjaar beschouwd voor de berekening van deze duur het kalenderjaar dat het jaar voorafgaat waarin de vakantie dient toegekend. <W. 28-3-1975, art. 1> <KB 2001-06-10/58, art. 12, 020; Inwerkingtreding : 01-01-2003>
(Ten aanzien van de werknemers die zijn overgegaan van het stelsel van deeltijdse arbeid naar dat van voltijdse of omgekeerd, kan de Koning, in de gevallen en voorwaarden die Hij bepaalt, vaststellen in welke mate deze overgang een weerslag heeft op de berekeningswijze van de duurtijd van de vakantie.)<KB4 1982-02-15/02,art. 2, 003> (Nota : artikel 3 van KB4 1982-02-15/02 bepaalt : "Dit besluit is van toepassing op de vakanties die moeten genomen worden vanaf 1983")
```

### annual-holidays-laws-1971 p-936e0c5bb5e3dd7f9fde7d2c (context by lk-3d5b81a2-d57b-4f18-bb1f-5579f5402d0b, lk-ba7a5c93-76ad-4980-aecd-ff3509a56d13)

```text
Art. 8. De algemene toepassingsmodaliteiten van bovenstaande bepalingen worden bij koninklijk besluit bepaald.
De Koning kan de beslissingen algemeen verbindend verklaren die door een paritair orgaan getroffen zijn en waarbij worden aangenomen hetzij modaliteiten voor de verdeling van de vakantie hetzij een periode of data van de vakantie die afwijken van deze, op grond van voorgaand lid, vastgesteld.
HOOFDSTUK III- Vakantiegeld.
```

### annual-holidays-laws-1971 p-567b0b5bb6ff7c0d176ee65a (cited by lk-3d5b81a2-d57b-4f18-bb1f-5579f5402d0b, lk-ba7a5c93-76ad-4980-aecd-ff3509a56d13)

```text
Art. 9.[1 § 1.]1 (Het bedrag van het vakantiegeld wordt door de Koning vastgelegd, na advies van de Nationale Arbeidsraad en van het bevoegde Beheerscomité, onder de vorm van een percentage van de bezoldigingen van het vakantiedienstjaar, die als basis gediend hebben voor de berekening van de verschuldigde bijdrage voor de samenstelling van bedoeld vakantiegeld, eventueel vermeerderd door een fictieve bezoldiging voor de inactiviteitsdagen die met (dagen normale werkelijke arbeid) gelijkgesteld zijn.) <W 2001-05-22/36, art. 5, 019; Inwerkingtreding : 01-01-2001> <KB 2002-11-05/43, art. 12, 022; Inwerkingtreding : 01-01-2003>
Voor de hoofdarbeiders, (met uitzondering van de personen onderworpen aan de sociale zekerheidsregeling voor werknemers ingevolge de door hen geleverde artistieke prestaties en/of de door hen geproduceerde artistieke werken,) de zeevarende officieren en daarmede gelijkgestelde personen (...), mag de Koning in de door Hem bepaalde gevallen en onder de door Hem vastgestelde voorwaarden een andere basis of wijze van berekening voorschrijven dan deze welke bepaald zijn bij het vorig lid. <W 2001-05-22/36, art. 5, 019; Inwerkingtreding : 01-01-2001> <W 2002-12-24/31, art. 176, 023; Inwerkingtreding : 01-07-2003>
De rechthebbenden van een overleden (hoofdarbeider) (,behalve wanneer het gaat om een persoon onderworpen aan de sociale zekerheidsregeling voor werknemers ingevolge de door hem geleverde artistieke prestaties en/of de door hem geproduceerde artistieke werken,) kunnen onmiddellijk betaling vragen van elk vakantiegeld verworven gedurende het lopend dienstjaar en van dat verworven gedurende het verlopen dienstjaar, indien ze hem nog niet werden uitbetaald. <W 1998-02-22/43, art. 187, 013; Inwerkingtreding : 13-03-1998> <W 2002-12-24/31, art. 176, 023; Inwerkingtreding : 01-07-2003>
[1 § 2. In afwijking van § 1, wordt het vakantiegeld van de gelegenheidsarbeiders, in de zin van artikel 31ter, tweede lid, van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot her-ziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, van de werkgevers die onder het paritair comité voor het hotelbedrijf ressorteren of die onder het paritair comité voor de uitzendarbeid ressorteren, wanneer de gebruiker ressorteert onder het paritair comité voor het hotelbedrijf, berekend overeenkomstig artikel 41bis van het voornoemd koninklijk besluit van 28 november 1969 [2 en wordt het flexivakantiegeld als bedoeld in artikel 3, 6°, van de wet van 16 november 2015 houdende diverse bepalingen inzake sociale zaken, bepaald overeenkomstig artikel 5, § 3, van dezelfde wet]2.]1
----------
(1)<W 2014-04-25/77, art. 33, 032; Inwerkingtreding : 01-10-2013>
(2)<W 2015-11-16/05, art. 22, 034; Inwerkingtreding : 01-12-2015>
```

### annual-holidays-laws-1971 p-6d0d6f6dd9798d7c19cdc3a6 (context by lk-3d5b81a2-d57b-4f18-bb1f-5579f5402d0b, lk-ba7a5c93-76ad-4980-aecd-ff3509a56d13)

```text
Art. 9bis. <W 2002-12-24/31, art. 169, 023; Inwerkingtreding : 10-01-2003> De Koning bepaalt de personen aan wie het vakantiegeld van een overleden arbeider of leerling-arbeider wordt uitbetaald, de volgorde waarin die personen dat voordeel kunnen genieten, alsmede de na te leven vormvereisten voor het verkrijgen van kwestieuze betaling en de termijn waarin de eventuele aanvraag moet worden ingediend.
```

### flexi-job-act-2015-11-16 p-f6d788e72396472b37b7e3fc (context by lk-3d5b81a2-d57b-4f18-bb1f-5579f5402d0b, lk-ba7a5c93-76ad-4980-aecd-ff3509a56d13)

```text
(2)<W 2022-04-01/09, art. 2, 009; Inwerkingtreding : 07-05-2022>
(3)<W 2023-12-22/06, art. 183, 014; Inwerkingtreding : 01-01-2024>
(4)<W 2026-06-28/03, art. 6, 019; Inwerkingtreding : 01-07-2026>
```

### flexi-job-act-2015-11-16 p-f8eae5c28d960c8654cbb1c3 (cited by lk-3d5b81a2-d57b-4f18-bb1f-5579f5402d0b, lk-ba7a5c93-76ad-4980-aecd-ff3509a56d13)

```text
Art. 5.§ 1. [6 Het flexiloon als bedoeld in artikel 3, 2°, met uitsluiting van de vergoedingen, premies en voordelen toegekend bij wettelijke of reglementaire bepalingen of collectieve arbeidsovereenkomsten, mag niet meer bedragen dan 150 % van het minimale basisloon zoals bepaald in paragraaf 2.
In afwijking van het eerste lid mag, voor activiteiten uitgevoerd binnen het paritair comité voor het hotelbedrijf (PC 302), het flexiloon niet meer bedragen dan 21 euro per uur. Dit bedrag wordt aangepast aan het indexcijfer der consumptieprijzen, overeenkomstig de bepalingen van de wet van 2 augustus 1971 houdende inrichting van een stelsel waarbij de wedden, lonen, pensioenen, toelagen en tegemoetkomingen ten laste van de Openbare Schatkist, sommige sociale uitkeringen, de bezoldigingsgrenzen waarmede rekening dient gehouden bij de berekening van sommige bijdragen van de sociale zekerheid der arbeiders, alsmede de verplichtingen op sociaal gebied opgelegd aan de zelfstandigen, aan het indexcijfer van de consumptieprijzen worden gekoppeld. Het aanvangsindexcijfer is dat van de maand van inwerkingtreding van deze bepaling]6.
§ 2. [4 Het basisloon als bedoeld in artikel 3, 2°, is minimaal gelijk aan het uurloon bepaald op basis van het baremieke loon dat geldt voor de door de flexi-jobwerknemer uitgeoefende functie en dat is bepaald door een collectieve arbeidsovereenkomst.
Voor de flexi-jobwerknemers die niet onderworpen zijn aan de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités is het basisloon minimaal gelijk aan het uurloon bepaald op basis van het baremieke loon dat geldt voor de door de werknemer uitgeoefende functie overeenkomstig de rechtspositieregeling die op hem van toepassing is.
Voor de flexi-jobwerknemers waarvoor geen baremiek loon is vastgesteld, is het basisloon minimaal gelijk aan het uurloon bepaald op basis van het gewaarborgd gemiddeld minimum maandinkomen zoals bepaald in de collectieve arbeidsovereenkomst nr. 43 van 2 mei 1988 betreffende de waarborg van een gemiddeld minimum maandinkomen.
In afwijking van het eerste lid bedraagt het basisloon als bedoeld in artikel 3, 2°, minimaal [5 11,19]5 euro per uur voor activiteiten uitgevoerd binnen het paritair comité voor het hotelbedrijf (PC 302). [6 Dit minimaal bedrag wordt aangepast aan het indexcijfer der consumptieprijzen, overeenkomstig de bepalingen van de voormelde wet van 2 augustus 1971. Het aanvangsindexcijfer is dat van de maand januari 2024]6.]4
§ 3. Het flexivakantiegeld als bedoeld in artikel 3, 6°, bedraagt 7,67 % van het flexiloon als bedoeld in artikel 3, 2°, en dient samen met het flexiloon te worden uitbetaald aan de werknemer.
----------
(1)<W 2015-12-26/03, art. 91, 002; Inwerkingtreding : 01-12-2015>
(2)<W 2022-12-26/01, art. 147, 011; Inwerkingtreding : 01-01-2023>
(3)<W 2023-10-16/03, art. 17, 013; Inwerkingtreding : 01-01-2023>
(4)<W 2023-12-22/06, art. 184, 014; Inwerkingtreding : 01-01-2024>
(5)<W 2024-03-21/22, art. 31, 015; Inwerkingtreding : 01-01-2024>
(6)<W 2026-06-28/03, art. 7, 019; Inwerkingtreding : 01-07-2026>
Afdeling 2/1. [1 - Toezicht van het toepassingsgebied]1
----------
(1)<Ingevoegd bij W 2022-12-26/01, art. 148, 011; Inwerkingtreding : 01-01-2023>
```

### flexi-job-act-2015-11-16 p-e120ea10299a8aedf7039e1f (context by lk-3d5b81a2-d57b-4f18-bb1f-5579f5402d0b, lk-ba7a5c93-76ad-4980-aecd-ff3509a56d13)

```text
Art. 5/1. [1 De Rijksdienst voor Sociale Zekerheid controleert of de werknemer, aangeworven in het kader van een flexi-job, niet wordt aangeworven bij een werkgever of voor functies die vallen buiten het toepassingsgebied zoals bepaald in artikel 2.
Daartoe kan de Rijksdienst voor Sociale Zekerheid de databanken raadplegen van de werknemers die een artistieke, artistiek-technische of artistiek-ondersteunende functie uitoefenen of een activiteit die onder het materiële toepassingsgebied van de gecoördineerde wet van 10 mei 2015 betreffende de uitoefening van de gezondheidszorgberoepen valt.
De Rijksdienst voor Sociale Zekerheid verwerkt de volgende persoonsgegevens en categorieën van persoonsgegevens van de werknemer:
- de naam;
- de voornaam;
- het geslacht;
- de geboortedatum;
- de taal;
- het identificatienummer van de sociale zekerheid INSZ (rijksregisternummer of nummer in het BIS-register);
- het adres;
- het e-mailadres;
- het telefoonnummer;
- de categorieën van gegevens betreffende de uitgevoerde activiteit binnen het paritair comité voor het vermakelijkheidsbedrijf (PC 304) of het paritair comité voor gezondheidsinrichtingen en diensten (PC 330) en van de publieke zorgsector.
De verwerking van deze gegevens is noodzakelijk voor de adequate uitoefening van de wettelijke opdrachten van de Rijksdienst van Sociale Zekerheid.
Deze persoonsgegevens evenals de categorieën van persoonsgegevens worden bewaard gedurende een periode die niet langer is dan de verjaringstermijn voor de erkenning van de rechten van de flexi-jobwerknemer of voor de vorderingen tot terugvordering van onverschuldigde betalingen.
De in het derde lid vermelde persoonsgegevens en categorieën van persoonsgegevens worden geschrapt na het verstrijken van de verjaringstermijn, bedoeld in het vijfde lid.
De Rijksdienst voor Sociale Zekerheid is verantwoordelijk voor de naleving van het in artikel 2 bepaalde materiële toepassingsgebied.]1
----------
(1)<Ingevoegd bij W 2022-12-26/01, art. 149, 011; Inwerkingtreding : 01-01-2023>
Afdeling 3. - Wijzigingen inzake het arbeidsrecht [1 betreffende de uitoefening van een flexi-job]1
```

### rsz-dmfa-working-time-codification p-86134ec69646b0ed06219fce (context by lk-3d5b81a2-d57b-4f18-bb1f-5579f5402d0b)

```text
CODE 11
arbeidsongeschiktheid met aanvulling of voorschot overeenkomstig de C.A.O. 12bis/13bis
Hier gaat het:
om de dagen na de tweede week ziekte of ongeval van gemeen recht, waarvoor de werkgever een supplement betaalt bovenop de uitkering van de ziekteverzekering;
om de dagen na de eerste week in geval van arbeidsongeval of beroepsziekte, waarvoor de werkgever een supplement betaalt bovenop de uitkering in het kader van de arbeidsongevallen- of beroepsziekteverzekering.
De 7 dagen die volgen op de eerste zeven dagen arbeidsongeschiktheid ingevolge ziekte of ongeval van gemeen recht worden niet vermeld onder deze code, maar zoals gezegd onder code 10. Het gaat dan namelijk over dagen " arbeidsongeschiktheid met gewaarborgd loon tweede week".
CODE 12
vakantie krachtens algemeen verbindend verklaarde C.A.O.;
inhaalrust bouwbedrijf
Deze code bevat uitsluitend:
de niet door de werkgever betaalde vakantiedagen toegekend bij algemeen verbindend verklaarde CAO (=in de textielsector, de landbouwsector waarvan de hoofdactiviteit bestaat uit de teelt en eerste verwerking van vlas en/of hennep, de diamantsector en de binnenscheepvaart);
de dagen van inhaalrust die in de bouwsector worden toegekend in het kader van de arbeidsduurvermindering;
de door het fonds voor bestaanszekerheid betaalde inhaalrust in de sector van de handel in brandstoffen en in de diamantsector.
U mag deze code dan ook enkel gebruiken indien u actief bent in één van deze sectoren. Het gaat hier enkel om de dagen die de werknemer in het kwartaal effectief opnam.
In de "bijkomende informatie" onderaan, vindt u de datums waarop de inhaalrustdagen in de bouwsector vallen.
CODE 13
sociale promotie
Het gaat hier om een schorsing van de arbeidsovereenkomst wegens het volgen van cursussen sociale promotie.
CODE 14
aanvullende vakantiedagen bij activiteitsaanvang of -hervatting
```

### rsz-dmfa-working-time-codification p-65da66fa58cbab6683f4e04a (cited by lk-3d5b81a2-d57b-4f18-bb1f-5579f5402d0b)

```text
De prestatiecode 14 geldt voor arbeiders en bedienden. Bedienden krijgen voor deze dagen een vakantiegeld bij activiteitsaanvang of -hervatting van hun werkgever. Arbeiders ontvangen dit vakantiegeld van de RJV of van een vakantiefonds.
CODE 15
flexivakantiedagen
Gezien het eigen specifieke systeem van vakantiegeld is de gewone prestatiecode die met vakantie te maken heeft (2) niet toepasselijk voor de flexi-jobwerknemers. Evenmin is bij vertrek vertrekvakantiegeld verschuldigd (looncodes 7 en 11). De flexivakantiedagen moeten dan ook aangegeven worden met deze aparte prestatiecode.
CODE 16 (vanaf 1 januari 2025)
Binnen de 12 maanden opgenomen overgedragen vakantiedagen
Het gaat om vakantiedagen opgenomen gedurende de eerste 12 maanden na het vakantiejaar, gedekt door enkel vakantiegeld uitbetaald op het einde van het vakantiejaar of door de vakantiecheque, in het geval de vakantie bijvoorbeeld wegens ziekte of arbeidsongeschiktheid niet opgenomen kan worden tijdens het vakantiejaar zelf (enkel vakantieregeling privé-sector). De prestatiecode 16 mag dus enkel gebruikt worden voor de opname van dagen gedekt door dit specifieke enkel vakantiegeld (looncode 15 of 16 voor bedienden).
CODE 17 (vanaf 1 januari 2026)
Tijdens de periode van 13 tot 24 maanden opgenomen overgedragen vakantiedagen
Deze prestatiecode staat voor de opname van de eventueel resterende overgedragen vakantiedagen vanaf de 13de maand tot en met de 24ste maand na het vakantiejaar; de prestatiecode 17 kan dus enkel vanaf het 1ste kwartaal 2026 worden toegepast (enkel vakantieregeling privé-sector). De prestatiecode 17 mag dus enkel gebruikt worden voor de opname van dagen gedekt door dit specifieke enkel vakantiegeld (looncode 15 of 16 voor bedienden).
CODE 20
inhaalrust in het kader van arbeidsduurvermindering
Onder deze code plaatst u de opgenomen inhaalrustdagen die kaderen in een systeem waarbij een vermindering van de arbeidstijd verwezenlijkt wordt door de toekenning van compensatiedagen die niet betaald worden op het moment dat deze dagen effectief genomen worden, maar indirect door de techniek van het verhoogde uurloon. Deze techniek houdt in dat het uurloon dat aangegeven wordt, eigenlijk een langere periode dekt dan louter dat uur. De werknemer creëert immers een aan de arbeidsduurvermindering overeenkomstige periode van niet-betaalde recuperatie.
Samengevat kan men dus twee verschillende systemen gebruiken om via recuperatiedagen een arbeidsduurvermindering in te voeren:
enerzijds het systeem waarbij de recuperatiedag betaald wordt op het moment dat de werknemer zijn recuperatie neemt: deze dagen moeten aangegeven worden met prestatiecode 1;
anderzijds het systeem waarbij de recuperatiedag niet betaald wordt op het moment dat de werknemer zijn recuperatie neemt: deze dagen moeten aangegeven worden met prestatiecode 20; de code 20 moet dus ook gebruikt worden indien de arbeidsduurvermindering gepaard gaat met gedeeltelijk of volledig loonverlies.
Het is voor dit systeem van recuperatie in het kader van een arbeidsduurvermindering waarbij de recuperatiedag niet betaald wordt op het moment dat hij wordt opgenomen, dat tevens het percentage bezoldiging op jaarbasis moet worden vermeld.
Let op: enkel de dagen die werkelijk werden opgenomen in de loop van het kwartaal mogen onder deze code worden aangegeven.
De inhaalrust die wel degelijk betaald wordt op het moment dat de inhaalrust genomen wordt, geeft u aan onder code 1 (met uitzondering van de inhaalrust in de sector bouwbedrijf, waarvoor een aparte code (code 12) voorzien is.
CODE 21
```

### rsz-dmfa-working-time-codification p-a43dfaf5965ebda9f0d42810 (context by lk-3d5b81a2-d57b-4f18-bb1f-5579f5402d0b)

```text
de dagen staking/lock-out
Onder deze code plaatst u de dagen van staking waaraan de werknemer heeft deelgenomen en de dagen waarop de werknemer van het werk afwezig was ingevolge een lock-out. Indien er sprake is van tijdelijke werkloosheid voor volledige dagen ingevolge een staking waaraan de werknemers niet hebben deelgenomen, worden die dagen aangegeven onder de indicatieve code voor tijdelijke werkloosheid.
CODE 22
syndicale opdracht
Onder deze code plaatst u de dagen van syndicale opdracht, waarvoor u geen loon heeft uitbetaald. Heeft u voor deze periode wel een loon betaald, dan plaatst u ze onder code 1.
CODE 24
verlof om dwingende redenen zonder behoud van loon
Het gaat hier om afwezigheid op het werk ingevolge de schorsing van de uitvoering van de arbeidsovereenkomst in toepassing van artikel 30bis van de arbeidsovereenkomstenwet van 3 juli 1978, wegens een niet voorziene gebeurtenis die losstaat van het werk. Dit omvat onder andere het zorgverlof.
Voor de contractuelen in het federaal openbaar ambt gaat het om 5 dagen onbetaald zorgverlof en maximum 10 dagen verlof om dwingende redenen.
De werkgevers van onthaalouders moeten deze code gebruiken voor de maximum 20 onbezoldigde vakantiedagen en de wettelijke feestdagen zonder opvang van kinderen.
CODE 25
schorsing van de arbeidsovereenkomst voor het vervullen van burgerplichten zonder behoud van loon voor de afwezigheden bovenop de door de werkgever te betalen afwezigheden (zoals oproeping als getuige voor de rechtbank, uitoefening van het ambt van bijzitter in een stembureau, …)
afwezigheden op het werk van werknemers in de openbare sector voor het bekleden van een openbare functie, uitgeoefend krachtens een benoeming door de overheid of krachtens verkiezing
afwezigheden op het werk van werknemers van het vrij gesubsidieerd onderwijs voor het bekleden van een openbare functie, uitgeoefend krachtens een benoeming door de overheid of krachtens verkiezing.
Ook hier gaat het uitsluitend om de dagen waarvoor u geen loon uitbetaalt.
CODE 26
militieverplichtingen
Het gaat hier om een schorsing van de arbeidsovereenkomst wegens militieverplichtingen.
CODE 30
verlof zonder wedde;
```

### civil-code-book-6-extracontractual-liability-2024 p-14b82c705a9619f2b4d14511 (cited by lk-3f2939f6-96f3-4e51-894a-1451b3282d8d)

```text
Art. 6.4. Gelijke behandeling van rechtspersonen en natuurlijke personen
Tenzij de wet anders bepaalt, zijn de bepalingen van dit boek van toepassing op zowel private en publieke rechtspersonen als natuurlijke personen.
HOOFDSTUK 2. - Feiten die tot aansprakelijkheid leiden
Afdeling 1. - Aansprakelijkheid voor eigen daad
Onderafdeling 1. - Fout
```

### civil-code-book-6-extracontractual-liability-2024 p-b69d524c23a6890f49b0a568 (cited by lk-3f2939f6-96f3-4e51-894a-1451b3282d8d)

```text
Art. 6.5. Beginsel
Eenieder is aansprakelijk voor de schade die hij door zijn fout aan een ander veroorzaakt.
```

### civil-code-book-6-extracontractual-liability-2024 p-c80d4a0404880fcc02827137 (cited by lk-3f2939f6-96f3-4e51-894a-1451b3282d8d)

```text
Art. 6.6. Definitie
§ 1. De fout bestaat uit de schending van een wettelijke regel die een bepaald gedrag oplegt of verbiedt of van de algemene zorgvuldigheidsnorm die geldt in het maatschappelijk verkeer.
§ 2. De algemene zorgvuldigheidsnorm vereist een gedrag dat overeenkomt met dat van een voorzichtig en redelijk persoon in dezelfde omstandigheden geplaatst.
Bij de toepassing ervan kan onder meer rekening gehouden worden met:
1° de redelijkerwijze voorzienbare gevolgen van het gedrag;
2° de evenredigheid van het risico dat de schade zich voordoet, haar aard en haar omvang ten opzichte van de inspanningen en maatregelen nodig om haar te vermijden;
3° de stand van de techniek en van de wetenschappelijke kennis;
4° de eisen van goed vakmanschap en goede beroepspraktijken;
5° de beginselen van goed bestuur en goede organisatie.
Onderafdeling 2. - Gronden van uitsluiting van aansprakelijkheid voor fout
```

### civil-code-book-6-extracontractual-liability-2024 p-24e83ade47b98628b706335a (cited by lk-3f2939f6-96f3-4e51-894a-1451b3282d8d)

```text
Art. 6.7. Overmacht
Er is overmacht wanneer het onmogelijk is de toepasselijke gedragsregel na te leven.
De persoon die zich in de onmogelijkheid bevindt de toepasselijke gedragsregel na te leven is niet aansprakelijk op grond van artikel 6.5, tenzij deze onmogelijkheid te wijten is aan zijn fout.
Bij de beoordeling van deze onmogelijkheid wordt rekening gehouden met het onvoorzienbare of onvermijdbare karakter van het feit dat de naleving van de regel verhindert.
```

### civil-code-book-6-extracontractual-liability-2024 p-a11c78fba16677e765ec1000 (cited by lk-3f2939f6-96f3-4e51-894a-1451b3282d8d)

```text
Art. 6.8. Andere gronden van uitsluiting van aansprakelijkheid voor fout
De persoon die de toepasselijke gedragsregel niet naleeft, is niet aansprakelijk op grond van artikel 6.5:
1° wanneer hij een onoverwinnelijke dwaling begaat, in feite of in rechte;
2° wanneer hij ingevolge fysieke of psychische dwang onmogelijk de in de wet bepaalde gedragsregels kan naleven;
3° wanneer een noodtoestand hem ertoe brengt een belang te vrijwaren dat aan een ernstig en dreigend gevaar is blootgesteld en waarvan de waarde hoger is dan het belang dat hij prijsgeeft;
4° wanneer hij handelt op grond van een bevel van de wet of van de overheid, tenzij dit bevel klaarblijkelijk onwettig is;
5° wanneer hij handelt uit wettige verdediging doordat een verweer noodzakelijk is ingevolge een onrechtmatige aantasting van zijn fysieke integriteit of een acute dreiging hiervan en dit verweer proportioneel is aan deze aantasting of dreiging;
6° wanneer de benadeelde geldig heeft toegestemd in de aantasting van belangen waarover deze kon beschikken.
Onderafdeling 3. - Aansprakelijkheid van minderjarigen en geestesgestoorden
```

### civil-code-book-6-extracontractual-liability-2024 p-d8905a30fe264c5530272ffc (context by lk-3f2939f6-96f3-4e51-894a-1451b3282d8d)

```text
Art. 6.9. Minderjarigen van minder dan twaalf jaar
De minderjarige van minder dan twaalf jaar is niet aansprakelijk voor schade veroorzaakt door zijn fout of door een ander tot aansprakelijkheid leidend feit.
```

### employment-contracts-act-1978 p-8c81ac5a2bc15b9ad8c438b6 (context by lk-3f2939f6-96f3-4e51-894a-1451b3282d8d)

```text
Art. 17.De werknemer is verplicht :
1� zijn werk zorgvuldig, eerlijk en nauwkeurig te verrichten, op tijd, plaats en wijze zoals is overeengekomen;
2� te handelen volgens de bevelen en de instructies die hem worden gegeven door de werkgever, zijn lasthebbers of zijn aangestelden met het oog op de uitvoering van de overeenkomst;
3� [1 zowel gedurende de overeenkomst als na het be�indigen daarvan, zich ervan te onthouden:
a) een bedrijfsgeheim in de zin van artikel I.17/1, 1�, van het Wetboek van economisch recht, waarvan hij in de uitoefening van zijn beroepsarbeid kennis kan krijgen, op onrechtmatige wijze te verkrijgen, te gebruiken of openbaar te maken in de zin van artikel XI.332/4 van hetzelfde Wetboek, alsook geheimen in verband met persoonlijke of vertrouwelijke aangelegenheden, waarvan hij in de uitoefening van zijn beroepsarbeid kennis kan hebben, bekend te maken;
b) daden van oneerlijke concurrentie te verrichten of daaraan mede te werken;]1
4� zich te onthouden van al wat schade kan berokkenen hetzij aan zijn eigen veiligheid, hetzij aan die van zijn medearbeiders, van zijn werkgever, of van derden;
5� het hem toevertrouwde arbeidsgereedschap en de ongebruikte grondstoffen in goede staat aan de werkgever terug te geven.
----------
(1)<W 2018-07-30/18, art. 43, 089; Inwerkingtreding : 24-08-2018>
```

### employment-contracts-act-1978 p-eb7fcbc704b29d2f528c793a (cited by lk-3f2939f6-96f3-4e51-894a-1451b3282d8d)

```text
Art. 18.Ingeval de werknemer bij de uitvoering van zijn overeenkomst de werkgever of derden schade berokkent, is hij enkel aansprakelijk voor zijn bedrog en zijn zware schuld.
Voor lichte schuld is hij enkel aansprakelijk als die bij hem eerder gewoonlijk dan toevallig voorkomt.
Op straffe van nietigheid mag niet worden afgeweken van de bij het eerste en het tweede lid vastgestelde aansprakelijkheid, tenzij, en alleen wat de aansprakelijkheid tegenover de werkgever betreft, bij een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst.
De werkgever kan de vergoedingen en de schadeloosstellingen die hem krachtens dit artikel verschuldigd zijn en die na de feiten met de werknemer zijn overeengekomen of door de rechter vastgesteld, op het loon inhouden in de voorwaarden als bepaald bij artikel 23 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers.
[1 Een melding of openbaarmaking, overeenkomstig de wet van 20 december 2022 betreffende de meldingskanalen en de bescherming van de melders van integriteitsschendingen in de federale overheidsinstanties en bij de ge�ntegreerde politie, vormt geen zware schuld, noch bedrog, noch gewoonlijke lichte schuld waarvoor de werknemer burgerlijk aansprakelijk kan worden gesteld, dit ongeacht de motivering van de werknemer.]1
[2 Een melding of openbaarmaking overeenkomstig de wet van 28 november 2022 betreffende de bescherming van melders van inbreuken op het Unie- of nationale recht vastgesteld binnen een juridische entiteit in de private sector maakt geen zware schuld, noch bedrog, noch gewoonlijke lichte schuld uit waarvoor de werknemer burgerlijk aansprakelijk kan worden gesteld, dit ongeacht de motivering van de werknemer.]2
----------
(1)<W 2022-12-08/09, art. 68, 108; Inwerkingtreding : 02-01-2023>
(2)<W 2022-11-28/02, art. 35, 110; Inwerkingtreding : 15-02-2023>
```

### employment-contracts-act-1978 p-fabf00aeff98e132c05b5dc8 (context by lk-3f2939f6-96f3-4e51-894a-1451b3282d8d)

```text
Art. 19. De werknemer is niet verantwoordelijk voor de beschadigingen of de sleet toe te schrijven aan het regelmatig gebruik van het voorwerp, noch voor het toevallig verlies ervan.
Is het werk eenmaal in ontvangst genomen dan is hij niet meer aansprakelijk voor het gebrekkig werk.
```

### civil-code-book-6-extracontractual-liability-2024 p-c12be7c6df30225ad66203a0 (context by lk-3f2939f6-96f3-4e51-894a-1451b3282d8d)

```text
Art. 6.1. Aanvullend recht
De bepalingen van dit boek zijn van aanvullend recht tenzij uit de tekst of de draagwijdte ervan blijkt dat ze geheel of gedeeltelijk een karakter van dwingend recht of van openbare orde hebben.
Afdeling 2. - Samenloop
```

### civil-code-book-6-extracontractual-liability-2024 p-85177db561baa04e1858b5e6 (cited by lk-3f2939f6-96f3-4e51-894a-1451b3282d8d)

```text
Art. 6.2. Niet-exclusieve werking
Tenzij de wet of het contract anders bepaalt, belet de toepassing van een bepaling van dit boek niet de toepassing van andere bepalingen van dit boek, van andere delen van dit Wetboek of van andere wetten.
```

### civil-code-book-6-extracontractual-liability-2024 p-d63b41ef1d9c9dbb31a1cc4c (cited by lk-3f2939f6-96f3-4e51-894a-1451b3282d8d)

```text
Art. 6.3. Buitencontractuele en contractuele aansprakelijkheid
§ 1. Tenzij de wet of het contract anders bepaalt, zijn de wettelijke bepalingen inzake buitencontractuele aansprakelijkheid van toepassing tussen medecontractanten.
Indien de benadeelde echter op grond van de buitencontractuele aansprakelijkheid schadeloosstelling voor schade veroorzaakt door de niet-nakoming van een contractuele verbintenis vordert van zijn medecontractant, kan deze medecontractant de verweermiddelen inroepen die voortvloeien uit zijn contract met de benadeelde, uit de wetgeving inzake bijzondere contracten en uit de bijzondere verjaringsregels van toepassing op het contract. Dit is niet het geval bij vorderingen tot schadeloosstelling voor schade als gevolg van een aantasting van de fysieke of psychische integriteit of van een fout begaan met het opzet schade te veroorzaken.
§ 2. Tenzij de wet of het contract anders bepaalt, zijn de wetsbepalingen inzake buitencontractuele aansprakelijkheid van toepassing tussen de benadeelde en de hulppersoon van zijn medecontractanten.
Indien de benadeelde echter op grond van de buitencontractuele aansprakelijkheid schadeloosstelling voor schade veroorzaakt door de niet-nakoming van een contractuele verbintenis vordert van een hulppersoon van zijn medecontractant, kan deze laatste dezelfde verweermiddelen inroepen als zijn opdrachtgever op grond van paragraaf 1 kan inroepen met betrekking tot de verbintenissen aan de uitvoering waarvan de hulppersoon meewerkt.
De hulppersoon kan eveneens de verweermiddelen inroepen die hij zelf in dit verband tegen zijn medecontractant kan inroepen op grond van paragraaf 1.
Afdeling 3. - Rechtspersonen
```

### civil-code-book-6-extracontractual-liability-2024 p-d81baa1f4204da378bbfefa8 (context by lk-3f2939f6-96f3-4e51-894a-1451b3282d8d)

```text
Art. 43. De wet van 25 februari 1991 betreffende de aansprakelijkheid voor produkten met gebreken wordt opgeheven.
HOOFDSTUK 5. - Overgangsbepaling
```

### civil-code-book-6-extracontractual-liability-2024 p-5c1b86978080b012ff456302 (cited by lk-3f2939f6-96f3-4e51-894a-1451b3282d8d)

```text
Art. 44. De bepalingen van boek 6 van het Burgerlijk Wetboek zijn van toepassing op feiten die tot aansprakelijkheid kunnen leiden en die zich hebben voorgedaan na de inwerkingtreding van deze wet.
Deze bepalingen zijn niet van toepassing op de toekomstige gevolgen van feiten die zich hebben voorgedaan voor de inwerkingtreding van deze wet.
HOOFDSTUK 6. - Inwerkingtreding
```

### civil-code-book-6-extracontractual-liability-2024 p-b2596cb3964db4383b81eb82 (context by lk-3f2939f6-96f3-4e51-894a-1451b3282d8d)

```text
Art. 45. Deze wet treedt in werking op de eerste dag van de zesde maand na die waarin ze is bekendgemaakt in het Belgisch Staatsblad.
```

### civil-code-book-6-extracontractual-liability-2024 p-252f6a2654b7b6b762bb0ba3 (context by lk-3f2939f6-96f3-4e51-894a-1451b3282d8d)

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
Dossiernummer : 2024020718
Naar boven
Naar boven
```

### civil-code-book-6-extracontractual-liability-2024 p-6b3cd3df0a6fc1feb985525f (cited by lk-3f2939f6-96f3-4e51-894a-1451b3282d8d)

```text
Titel
2024001600
7 FEBRUARI 2024. - Wet houdende boek 6 "Buitencontractuele aansprakelijkheid" van het Burgerlijk Wetboek
Bron: Justitie
Publicatie: 1 juli 2024
Nummer: 2024001600
bladzijde: 79393
Dossiernummer: 2024-02-07/18
Inwerkingtreding : 1 januari 2025
Deze tekst heeft de volgende teksten gewijzigd:
1935021450 1960071501 1964070106 1969021803 1976071205 1980022050 2003002035 2012021063 2014011326 2021040269 1967062604 1991009354 2019A41000 1804032153 2007000663 1987022077 1965040806 2022A32058 2002021488 1968031601 2014009316 2014011239 2019A12565 1926072350 2007007077 1867060850 1991021064 2002A21488
```

### civil-code-book-6-extracontractual-liability-2024 p-1a0a1bad4f2307dbb9de23c1 (context by lk-3f2939f6-96f3-4e51-894a-1451b3282d8d)

```text
Inhoudstafel
HOOFDSTUK 1. - Inleidende bepaling
```

### employment-contracts-act-1978 p-45afdad22fd4bd8305d241e2 (context by lk-3f2939f6-96f3-4e51-894a-1451b3282d8d)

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
Dossiernummer : 1978070301
Naar boven
Naar boven
```

### employment-contracts-act-1978 p-7624e41109c28d34f01f6afb (cited by lk-3f2939f6-96f3-4e51-894a-1451b3282d8d)

```text
Titel
1978070303
3 JULI 1978. - Wet betreffende de arbeidsovereenkomsten. (NOTA : art. 3bis-3ter gewijzigd met ingang op een onbepaalde datum bij W 2018-01-15/02, art. 11 en 18; Inwerkingtreding : onbepaald )(NOTA : Raadpleging van vroegere versies vanaf 28-04-1981 en tekstbijwerking tot 15-06-2026)
Publicatie: 22 augustus 1978
Nummer: 1978070303
bladzijde: 9277
Dossiernummer: 1978-07-03/01
Inwerkingtreding : 1 september 1978
119 gearchiveerde versies
1786 uitvoeringbesluiten
```

### employment-contracts-act-1978 p-f347f80fa509adfc5c59ed7e (context by lk-3f2939f6-96f3-4e51-894a-1451b3282d8d)

```text
Inhoudstafel
TITEL I. _ DE ARBEIDSOVEREENKOMST IN HET ALGEMEEN.
HOOFDSTUK I. _ Algemene bepalingen.
```

### accidents-at-work-act-1971 p-c5e5d1de26d963a298963808 (context by lk-3f2939f6-96f3-4e51-894a-1451b3282d8d)

```text
Art. 45quinquies. <Ingevoegd bij W 2006-07-13/68, art. 53; Inwerkingtreding : 01-09-2006> Mits de schuldenaar te goeder trouw is, ziet de verzekeringsonderneming af van de ten onrechte betaalde bedragen in de door de Koning bepaalde behartenswaardige gevallen of categorieën van gevallen.
Afdeling 6- Burgerlijke aansprakelijkheid.
```

### accidents-at-work-act-1971 p-da948117dc4c844aaa1a1a98 (cited by lk-3f2939f6-96f3-4e51-894a-1451b3282d8d)

```text
Art. 46.§ 1. Ongeacht de uit deze wet voortvloeiende rechten blijft de rechtsvordering inzake burgerlijke aansprakelijkheid mogelijk voor de getroffene of zijn rechthebbenden:
1° tegen de werkgever die het arbeidsongeval opzettelijk heeft veroorzaakt of die opzettelijk een ongeval heeft veroorzaakt dat een arbeidsongeval tot gevolg heeft;
2° tegen de werkgever wanneer het arbeidsongeval schade aan goederen van de werknemer heeft veroorzaakt;
3° tegen de lasthebber of aangestelde van de werkgever die het arbeidsongeval opzettelijk heeft veroorzaakt;
4° tegen de personen, andere dan de werkgever, zijn lasthebbers of aangestelden, die voor het ongeval aansprakelijk zijn;
5° tegen de werkgever, zijn lasthebbers of aangestelden, wanneer het ongeval zich voordoet op de weg naar en van het werk.
6° [tegen de werkgever, zijn lasthebbers of aangestelden, wanneer het ongeval een verkeersongeval betreft. Onder verkeersongeval wordt verstaan ieder ongeval in het wegverkeer waarbij één of meer al dan niet gemotoriseerde voertuigen zijn betrokken en dat verband houdt met het verkeer op de openbare weg.] <W 1999-01-25/32, art. 7, 029; Inwerkingtreding : 16-02-1999>
[7° tegen de werkgever die de wettelijke en reglementaire bepalingen betreffende het welzijn van de werknemers bij de uitvoering van hun werk zwaarwichtig heeft overtreden en die daardoor de werknemers aan het risico van arbeidsongevallen heeft blootgesteld, terwijl de ambtenaren die zijn aangewezen om toezicht te houden op de naleving van die bepalingen, in toepassing van [1 artikelen 43 tot 49 van het Sociaal Strafwetboek]1 hem schriftelijk :
a) hebben gewezen op het gevaar waaraan hij deze werknemers blootstelt;
b) hebben medegedeeld welke overtredingen werden vastgesteld;
c) passende maatregelen hebben voorgeschreven;
d) [2 ...]2 ] <W 2004-12-27/30, art. 153, 048; Inwerkingtreding : 10-01-2005>
[De burgerlijke aansprakelijkheidsvordering wordt niet toegelaten tegen de werkgever die bewijst dat het ongeval mede is toe te schrijven aan de niet naleving door de getroffen werknemer van de hem voorafgaandelijk door de werkgever schriftelijk ter kennis gebrachte veiligheidsinstructies terwijl de nodige veiligheidsmiddelen hem ter beschikking werden gesteld.] <W 1999-12-24/36, art. 97, 032; Inwerkingtreding : 10-01-2000>
§ 2. Onverminderd de bepalingen van § 1, is de [verzekeringsonderneming] verplicht de vergoedingen, die voortvloeien uit deze wet te betalen binnen de bij de artikelen 41 en 42 gestelde termijn. <W 2001-08-10/54, art. 35, 040; Inwerkingtreding : 17-09-2001>
[De volgens het gemeen recht toegekende vergoeding, die geen betrekking kan hebben op de vergoeding van de lichamelijke schade zoals zij gedekt is door deze wet, mag samengevoegd worden met de krachtens deze wet toegekende vergoedingen.] <W 07-07-1978, art. 4>
----------
(1)<W 2010-06-06/06, art. 55, 068; Inwerkingtreding : 01-07-2011>
(2)<W 2016-05-16/01, art. 7, 085; Inwerkingtreding : 02-06-2016>
(NOTA : bij arrest nr 149/2016 van 24 november 2016 (B.St. 13-01-2017, p. 1770), heeft het Grondwettelijk Hof dit artikel 46, §1, eerste lid, 7°, d) vernietigd, zoals het van toepassing was voor de opheffing ervan bij de wet van 16 mei 2016 houdende diverse bepalingen inzake sociale zaken)
```

### accidents-at-work-act-1971 p-9f9f6f8f74f1d266cd92758c (context by lk-3f2939f6-96f3-4e51-894a-1451b3282d8d)

```text
Art. 47.<W 07-07-1978, art. 5> (De (verzekeringsonderneming) en [1 Fedris]1 kunnen een rechtsvordering instellen tegen de voor het arbeidsongeval aansprakelijke tot beloop van de krachtens artikel 46, § 2, eerste lid, gedane uitkeringen, de ermee overeenstemmende kapitalen, alsmede de bedragen en kapitalen bedoeld bij (de artikelen (...), 51bis, 51ter en 59quinquies).) <W 1985-08-01/31, art. 95, 010> <KB 1996-12-16/33, art. 5, 024; Inwerkingtreding : 01-01-1997, met uitzonderingen; zie KB 1997-08-08/30> <W 2000-08-12/62, art. 47, 033; Inwerkingtreding : 10-09-2000> <W 2001-08-10/54, art. 35, 040; Inwerkingtreding : 17-09-2001>
Zij kunnen die burgerlijke vordering instellen op dezelfde wijze als het slachtoffer of zijn rechthebbenden en worden gesubrogeerd in de rechten die de getroffene of zijn rechthebbenden bij niet-vergoeding overeenkomstig, artikel 46, § 2, eerste lid, krachtens het gemene recht, hadden kunnen uitoefenen.
----------
(1)<KB 2017-11-23/22, art. 101, 090; Inwerkingtreding : 01-01-2017>
```

### civil-code-book-6-extracontractual-liability-2024 p-05aae465b963bdf588447cd7 (context by lk-3f2939f6-96f3-4e51-894a-1451b3282d8d)

```text
Art. 6.19. Aansprakelijkheid in solidum
§ 1. Meerdere personen die aansprakelijk zijn voor onderscheiden tot aansprakelijkheid leidende feiten die oorzaak zijn van eenzelfde schade, zijn in solidum aansprakelijk voor deze schade.
§ 2. Meerdere personen die aansprakelijk zijn voor eenzelfde tot aansprakelijkheid leidend feit zijn in solidum aansprakelijk voor de door dit feit veroorzaakte schade.
Wie een andere persoon aanzet om een fout te begaan of hem met dit doel helpt, is met deze persoon in solidum aansprakelijk voor de door deze fout veroorzaakte schade.
```

### civil-code-book-6-extracontractual-liability-2024 p-db79b83c9a7fec6b4d5640b5 (cited by lk-3f2939f6-96f3-4e51-894a-1451b3282d8d)

```text
Art. 6.20. Feiten waarvoor de benadeelde aansprakelijk is en die een van de oorzaken zijn van de schade die hij lijdt
§ 1. Indien een feit waarvoor de benadeelde aansprakelijk is, een van de oorzaken is van de schade die hij lijdt, wordt zijn recht op schadeloosstelling verminderd in de mate waarin dit feit heeft bijgedragen tot het ontstaan van deze schade.
§ 2. Een persoon voor wie een ander aansprakelijk is op grond van de bepalingen over aansprakelijkheid voor andermans daad kan deze bepalingen niet inroepen tegen de persoon die op grond ervan voor hem aansprakelijk is.
Een persoon door wiens fout de voorwaarden vervuld zijn op grond waarvan een ander foutloos aansprakelijk is, kan deze foutloze aansprakelijkheid niet inroepen tegen de persoon die foutloos aansprakelijk is.
§ 3. De benadeelde heeft geen recht op schadeloosstelling indien een fout die hij zelf beging met het opzet schade te veroorzaken een van de oorzaken is van de schade die hij lijdt. Hetzelfde is het geval indien deze fout begaan werd door een persoon voor dewelke de benadeelde aansprakelijk is.
De benadeelde heeft recht op schadeloosstelling voor het geheel indien een van de oorzaken van de schade die hij lijdt een fout is die een aansprakelijke derde beging met het opzet schade te veroorzaken. Hetzelfde is het geval indien deze fout begaan werd door een persoon voor dewelke de derde aansprakelijk is.
Indien zowel de benadeelde als de aansprakelijke derde of een persoon voor wie zij aansprakelijk zijn een fout begingen met het opzet schade te veroorzaken, is paragraaf 1 van toepassing.
§ 4. Wanneer de benadeelde minder dan twaalf jaar is, wordt zijn recht op schadeloosstelling niet verminderd.
```

### civil-code-book-6-extracontractual-liability-2024 p-128a22fdb0f5fda5745ce057 (context by lk-3f2939f6-96f3-4e51-894a-1451b3282d8d)

```text
Art. 6.21. Regresvorderingen onder medeaansprakelijken
§ 1. Wanneer meerdere personen aansprakelijk zijn voor eenzelfde schade, kan degene die de benadeelde heeft schadeloosgesteld regres uitoefenen tegen elke medeaansprakelijke in de mate waarin het feit waarop diens aansprakelijkheid berust heeft bijgedragen tot het ontstaan van de schade.
§ 2. Een persoon voor wie een ander aansprakelijk is op grond van een aansprakelijkheid voor andermans daad kan tegen de persoon die voor hem aansprakelijk is geen regres uitoefenen op basis van deze aansprakelijkheid.
Een persoon die foutloos aansprakelijk is kan regres uitoefenen voor het geheel tegen de persoon door wiens fout de voorwaarden voor deze aansprakelijkheid vervuld zijn.
§ 3. Degene die de benadeelde heeft schadeloosgesteld, kan geen regres tegen een medeaansprakelijke uitoefenen indien hij aansprakelijk is op grond van een fout die hijzelf of een persoon voor wie hij aansprakelijk is, beging met het opzet schade te veroorzaken.
Degene die de benadeelde heeft schadeloosgesteld, kan regres uitoefenen voor het geheel tegen elke medeaansprakelijke die aansprakelijk is op grond van een fout die hijzelf of een persoon voor wie hij aansprakelijk is, beging met het opzet schade te veroorzaken.
Indien zowel degene die de benadeelde heeft schadeloosgesteld als de medeaansprakelijke of een persoon voor wie zij aansprakelijk zijn, een fout begingen met het opzet schade te veroorzaken, is paragraaf 1 van toepassing.
Afdeling 3. - Causale onzekerheid - Proportionele aansprakelijkheid
```

### civil-code-book-6-extracontractual-liability-2024 p-7142d40368205f7964594d2a (context by lk-3f2939f6-96f3-4e51-894a-1451b3282d8d)

```text
Art. 6.17. Aansprakelijkheid voor dieren
De bewaarder van een dier is foutloos aansprakelijk voor de schade veroorzaakt door dit dier.
De bewaarder is de persoon die de niet-ondergeschikte macht van leiding en controle heeft over het dier. De eigenaar wordt vermoed bewaarder van het dier te zijn, tenzij hij bewijst dat de bewaring bij een ander berust.
HOOFDSTUK 3. - Oorzakelijk verband
Afdeling 1. - Basisregels
```

### civil-code-book-6-extracontractual-liability-2024 p-bcb334764c06fe82d821d13c (cited by lk-3f2939f6-96f3-4e51-894a-1451b3282d8d)

```text
Art. 6.18. Noodzakelijke voorwaarde
§ 1. Een tot aansprakelijkheid leidend feit is oorzaak van de schade indien het een noodzakelijke voorwaarde is voor deze laatste. Een feit is een noodzakelijke voorwaarde voor de schade indien de schade zich zonder dit feit, in de concrete omstandigheden die bestonden ten tijde van het schadegeval, niet zou hebben voorgedaan zoals deze zich heeft voorgedaan.
Indien een tot aansprakelijkheid leidend feit geen noodzakelijke voorwaarde is voor de schade om de enkele reden dat een of meer andere gelijktijdige feiten, afzonderlijk of samen, een voldoende voorwaarde zijn voor de schade, is het niettemin ook een oorzaak.
§ 2. Er is evenwel geen aansprakelijkheid indien het verband tussen het tot aansprakelijkheid leidende feit en de schade dermate verwijderd is dat het kennelijk onredelijk zou zijn de schade toe te rekenen aan de persoon die wordt aangesproken. Bij deze beoordeling wordt in het bijzonder rekening gehouden met het onwaarschijnlijke karakter van de schade in het licht van de normale gevolgen van het tot aansprakelijkheid leidende feit en met de omstandigheid dat dit feit niet op betekenisvolle wijze heeft bijgedragen tot het ontstaan van de schade.
Afdeling 2. - Pluraliteit van aansprakelijken
```

### cao-deposit-notice-2026-04-23 p-664e6f1c5e1c55e1c0fab0b9 (context by lk-684a2e0a-a34e-43bc-96f9-35140f02993c)

```text
- onderwerp : Aanvullende vergoeding in het kader van de werkloosheid met bedrijfstoeslag voor sommige oudere mindervalide bedienden en bedienden met ernstige lichamelijke problemen indien zij worden ontslagen
- geldigheidsduur : van 01/01/2026 tot 31/12/2027
- registratienummer : 199113/CO/2140000.
PARITAIR COMITE VOOR DE TEXTIELNIJVERHEID
Collectieve arbeidsovereenkomst gesloten op 25/02/2026, neergelegd op 18/03/2026 en geregistreerd op 07/04/2026.
- niet van toepassing op :
- PSC voor de textielnijverheid uit het administratief arrondissement Verviers (PSC 120.01)
- PSC voor het vervaardigen van en de handel in zakken in jute of in vervangingsmaterialen (PSC 120.03)
- onderwerp : Aanvullende vergoeding in het kader van de werkloosheid met bedrijfstoeslag voor sommige oudere mindervalide arbeiders en arbeiders met ernstige lichamelijke problemen indien zij worden ontslagen
- geldigheidsduur : van 01/01/2026 tot 31/12/2027
- registratienummer : 199114/CO/1200000.
PARITAIR SUBCOMITE VOOR HET KOETSWERK
Collectieve arbeidsovereenkomst gesloten op 19/12/2025, neergelegd op 24/03/2026 en geregistreerd op 07/04/2026.
- niet van toepassing op :
- arbeiders van wie de arbeidsovereenkomst door de werkgever wordt beëindigd door middel van een vergoeding, arbeiders aan wiens arbeidsovereenkomst een einde komt door overmacht, arbeiders die ontslagen worden om dringende reden
- onderwerp : Outplacement
- uitvoering van overeenkomst nummer 063401 van 10/07/2002
- geldigheidsduur : van 01/01/2026 tot 30/06/2026
- registratienummer : 199115/CO/1490200.
PARITAIR SUBCOMITE VOOR HET KOETSWERK
```

### cao-deposit-notice-2026-04-23 p-9320b1da518dc0c7b8915b98 (cited by lk-684a2e0a-a34e-43bc-96f9-35140f02993c)

```text
Collectieve arbeidsovereenkomst gesloten op 19/12/2025, neergelegd op 24/03/2026 en geregistreerd op 07/04/2026.
- onderwerp : Werkbaar werk en instroom
- vervanging van overeenkomst nummer 195305 van 30/06/2025
- geldigheidsduur : m.i.v. 01/01/2026, voor onbepaalde duur, behoudens andersluidende bepalingen
- registratienummer : 199116/CO/1490200.
PARITAIR COMITE VOOR HET BOUWBEDRIJF
Collectieve arbeidsovereenkomst gesloten op 05/02/2026, neergelegd op 26/02/2026 en geregistreerd op 07/04/2026.
- onderwerp : Sociale vrede
- opheffing van overeenkomst nummer 181684 van 26/06/2023
- geldigheidsduur : van 01/01/2025 tot 31/12/2026
- registratienummer : 199117/CO/1240000.
PARITAIR COMITE VOOR HET BOUWBEDRIJF
Collectieve arbeidsovereenkomst gesloten op 05/02/2026, neergelegd op 26/02/2026 en geregistreerd op 07/04/2026.
- onderwerp : Toekenning door Constructiv van een bijzondere aanvullende vorstvergoeding
- opheffing van overeenkomst nummer 181716 van 26/06/2023
- geldigheidsduur : van 01/10/2025 tot 30/09/2027
- registratienummer : 199118/CO/1240000.
PARITAIR COMITE VOOR HET BOUWBEDRIJF
Collectieve arbeidsovereenkomst gesloten op 05/02/2026, neergelegd op 26/02/2026 en geregistreerd op 07/04/2026.
- onderwerp : Tijdskrediet met motief
```

### cao-deposit-notice-2026-04-23 p-a231cf63d9211762fbeb98bd (cited by lk-684a2e0a-a34e-43bc-96f9-35140f02993c)

```text
- uitvoering van overeenkomst nummer 110211 van 27/06/2012
- wijziging van overeenkomst nummer 181695 van 26/06/2023
- geldigheidsduur : van 01/07/2025 tot 31/12/2026
- registratienummer : 199119/CO/1240000.
PARITAIR COMITE VOOR HET BOUWBEDRIJF
Collectieve arbeidsovereenkomst gesloten op 05/02/2026, neergelegd op 26/02/2026 en geregistreerd op 07/04/2026.
- onderwerp : Toekenning van aanvullende werkloosheidsuitkeringen en van de wettelijke vergoeding
- opheffing van overeenkomst nummer 181715 van 26/06/2023
- geldigheidsduur : van 01/10/2025 tot 30/09/2027
- registratienummer : 199120/CO/1240000.
PARITAIR COMITE VOOR HET BOUWBEDRIJF
Collectieve arbeidsovereenkomst gesloten op 05/02/2026, neergelegd op 26/02/2026 en geregistreerd op 07/04/2026.
- toepassingsgebied :
- Arbeiders die, op het ogenblik waarop de arbeidsonderbreking die voorafging aan hun toestand van invaliditeit een aanvraag nam, werden tewerkgesteld door een werkgever die onder het PC ressorteert
- onderwerp : Toekenning van een vakantiegeld aan sommige invalide arbeiders
- opheffing van overeenkomst nummer 181719 van 26/06/2023
- geldigheidsduur : van 01/01/2025 tot 31/12/2026
- registratienummer : 199121/CO/1240000.
PARITAIR SUBCOMITE VOOR HET WEGVERVOER EN DE LOGISTIEK VOOR REKENING VAN DERDEN
Collectieve arbeidsovereenkomst gesloten op 19/03/2026, neergelegd op 31/03/2026 en geregistreerd op 15/04/2026.
```

### cao-deposit-notice-2026-04-23 p-3814198bbd8a916ea18cc203 (context by lk-684a2e0a-a34e-43bc-96f9-35140f02993c)

```text
- toepassingsgebied :
- Arbeiders en arbeidsters aangegeven in de RSZ-categorie 083 behorende tot het rijdend en niet-rijdend personeel
- onderwerp : Handleiding en minimale voorschriften waaraan een alcohol- en drugsbeleid in de onderneming moet voldoen
- uitvoering van overeenkomst nummer 091788 van 01/04/2009
- geldigheidsduur : m.i.v. 01/04/2026, voor onbepaalde duur
- registratienummer : 199167/CO/1400300.
PARITAIR SUBCOMITE VOOR HET KOETSWERK
Collectieve arbeidsovereenkomst gesloten op 30/06/2025, neergelegd op 28/07/2025 en geregistreerd op 15/04/2026.
- onderwerp : Wijziging en coördinatie van de statuten van het sociaal fonds
- vervanging van overeenkomst nummer 196776 van 22/05/2025
- geldigheidsduur : m.i.v. 01/07/2025, voor onbepaalde duur
- registratienummer : 199168/CO/1490200.
PARITAIR SUBCOMITE VOOR HET KOETSWERK
Collectieve arbeidsovereenkomst gesloten op 01/10/2025, neergelegd op 02/10/2025 en geregistreerd op 15/04/2026.
- onderwerp : Syndicale premie 2025
- uitvoering van overeenkomst nummer 199168 van 30/06/2025
- geldigheidsduur : van 01/01/2025 tot 31/12/2025
- registratienummer : 199169/CO/1490200.
PARITAIR SUBCOMITE VOOR HET KOETSWERK
Collectieve arbeidsovereenkomst gesloten op 19/12/2025, neergelegd op 02/04/2026 en geregistreerd op 15/04/2026.
```

### pc124-time-credit-cao-binding-2026-09-15 p-03278e7473ef1a459dc11485 (cited by lk-684a2e0a-a34e-43bc-96f9-35140f02993c)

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
Inhoudstafel van 7 oktober 2026
Numac : 2026202182
2026202182
```

### pc124-time-credit-cao-binding-2026-09-15 p-856723367ca35130e24da9d4 (context by lk-684a2e0a-a34e-43bc-96f9-35140f02993c)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
15 SEPTEMBER 2026. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 5 februari 2026, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende het tijdskrediet met motief (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### pc124-time-credit-cao-binding-2026-09-15 p-f2f7df8c9a4c79654a8dfd7b (cited by lk-684a2e0a-a34e-43bc-96f9-35140f02993c)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 5 februari 2026, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende het tijdskrediet met motief.
```

### pc124-time-credit-cao-binding-2026-09-15 p-6765519db709e65265f43f35 (context by lk-684a2e0a-a34e-43bc-96f9-35140f02993c)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 15 september 2026.
FILIP
Van Koningswege :
De Minister van Werk,
D. CLARINVAL
_______
Nota
(1) Verwijzing naar het Belgisch Staatsblad :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Bijlage
Paritair Comité voor het bouwbedrijf
Collectieve arbeidsovereenkomst van 5 februari 2026
Tijdskrediet met motief (Overeenkomst geregistreerd op 7 april 2026 onder het nummer 199119/CO/124)
HOOFDSTUK I. - Toepassingsgebied
```

### pc124-time-credit-cao-binding-2026-09-15 p-fa9530e0ee3298dba839e8dc (cited by lk-684a2e0a-a34e-43bc-96f9-35140f02993c)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing op de werkgevers en de arbeiders van de ondernemingen die behoren tot het Paritair Comité voor het bouwbedrijf.
Onder "arbeiders" wordt verstaan : de arbeiders en de arbeidsters.
```

### pc124-time-credit-cao-binding-2026-09-15 p-329a9af00daf696d667f1e18 (context by lk-684a2e0a-a34e-43bc-96f9-35140f02993c)

```text
Art. 2. Deze collectieve arbeidsovereenkomst wordt gesloten in uitvoering van de collectieve arbeidsovereenkomst nr. 103 tot invoering van een stelsel van tijdskrediet, loopbaanvermindering en landingsbanen, gesloten in de Nationale Arbeidsraad op 27 juni 2012.
HOOFDSTUK II. - Recht op voltijds tijdskrediet of halftijdse loopbaanvermindering met motief
```

### pc124-time-credit-cao-binding-2026-09-15 p-6ace070b8041b840114a18cf (cited by lk-684a2e0a-a34e-43bc-96f9-35140f02993c)

```text
Art. 3. In toepassing van artikel 4, § 4 van de voormelde collectieve arbeidsovereenkomst nr. 103, hebben de in artikel 1 bedoelde arbeiders recht op een voltijds tijdskrediet of een halftijdse loopbaanvermindering :
- tot maximaal 51 maanden voor de motieven bepaald in artikel 4, § 1, a°, b° en c° van de voormelde collectieve arbeidsovereenkomst nr. 103;
- tot maximaal 36 maanden voor het volgen van een opleiding zoals bepaald in artikel 4, § 2 van de voormelde collectieve arbeidsovereenkomst nr. 103.
HOOFDSTUK III. - Geldigheidsduur
```

### pc124-time-credit-cao-binding-2026-09-15 p-811f4d6e6ac2efc2cc081080 (cited by lk-684a2e0a-a34e-43bc-96f9-35140f02993c)

```text
Art. 4. Deze collectieve arbeidsovereenkomst is gesloten voor een bepaalde duur. Zij treedt in werking op 1 juli 2025 en houdt op van kracht te zijn op 31 december 2026.
Deze collectieve arbeidsovereenkomst heft vanaf 1 juli 2025 de collectieve arbeidsovereenkomst van 26 juni 2023 betreffende het tijdskrediet met motief (registratienummer 181695/CO/124) op, met uitzondering van hoofdstukken I en III (wijziging van de collectieve arbeidsovereenkomst van 10 december 2015 betreffende het tijdskrediet; registratienummer : 132264/CO/124) dat van toepassing blijft met dezelfde geldigheidsduur en opzegmodaliteiten als de voormelde collectieve arbeidsovereenkomst van 10 december 2015 die het wijzigt.
Gezien om te worden gevoegd bij het koninklijk besluit van 15 september 2026.
De Minister van Werk,
D. CLARINVAL
```

### pc124-time-credit-cao-binding-2026-09-15 p-4867c8ee7756d3530dc4f0ba (context by lk-684a2e0a-a34e-43bc-96f9-35140f02993c)

```text
Links :
https://www.ejustice.just.fgov.be/cgi/article.pl?language=nl&sum_date=2026-10-07&lg_txt=n&numac_search=2026202182 Link kopiëren
Beeld van het Belgisch Staatsblad (pdf) van 7 oktober 2026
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

### collective-agreements-act-1968 p-577d811dd337a771f8867700 (context by lk-684a2e0a-a34e-43bc-96f9-35140f02993c, lk-a152829a-8c45-46fc-bb89-cc7000f202b0)

```text
Art. 31. De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald.
```

### collective-agreements-act-1968 p-0bdd4ed71d11f396d4bbc92d (cited by lk-684a2e0a-a34e-43bc-96f9-35140f02993c, lk-a152829a-8c45-46fc-bb89-cc7000f202b0)

```text
Art. 32. Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken.
```

### collective-agreements-act-1968 p-6f9801d9ef90a1d85a94b6e4 (context by lk-684a2e0a-a34e-43bc-96f9-35140f02993c, lk-a152829a-8c45-46fc-bb89-cc7000f202b0)

```text
Art. 33. Het koninklijk besluit tot algemeen verbindend verklaring van een overeenkomst voor bepaalde tijd houdt op uitwerking te hebben bij het verstrijken van die tijd.
Wanneer een overeenkomst voor onbepaalde tijd of voor bepaalde tijd met verlengingsbeding regelmatig wordt opgezegd, heft de Koning het besluit tot algemeen verbindend verklaring op met ingang van de datum waarop de overeenkomst een einde neemt.
```

### collective-agreements-act-1968 p-a3ad05756a53178d34f9bc2b (context by lk-684a2e0a-a34e-43bc-96f9-35140f02993c)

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

### collective-agreements-act-1968 p-384076158ee5caffb9ca3388 (cited by lk-684a2e0a-a34e-43bc-96f9-35140f02993c)

```text
Art. 19. De overeenkomst is bindend voor :
1. de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;
2. de organisaties en werkgevers die tot de overeenkomst toetreden en de werkgevers die lid van die organisaties zijn, vanaf de toetreding;
3. de werkgevers die lid worden van een gebonden organisatie, vanaf de datum van hun lidmaatschap;
4. alle werknemers van een gebonden werkgever.
```

### collective-agreements-act-1968 p-f7af872a5b2e30a00d83a99b (context by lk-684a2e0a-a34e-43bc-96f9-35140f02993c)

```text
Art. 20. Wanneer een onderneming geheel of gedeeltelijk wordt overgedragen, moet de nieuwe werkgever de overeenkomst die de vroegere werkgever bond, eerbiedigen totdat zij ophoudt uitwerking te hebben.
```

### nar-cao-103-time-credit-coordinated p-8b80e9391f7d0198d1269cc2 (context by lk-684a2e0a-a34e-43bc-96f9-35140f02993c)

```text
§ 1, artikel 4, § 3 en artikel 10, § 1 bepaalde voorwaarden vervuld zijn op het ogenblik van de schriftelijke
kennisgeving zoals aanvankelijk verricht overeenkomstig artikel 12, § 1.
```

### nar-cao-103-time-credit-coordinated p-dc39208605a52588abc6e84d (cited by lk-684a2e0a-a34e-43bc-96f9-35140f02993c)

```text
§ 4. Voor de uitoefening van de rechten als bedoeld in de artikelen 3, 4 en 8 is de instemming van de werkge-
ver vereist wanneer deze ten hoogste 10 werknemers tewerkstelt op 30 juni van het jaar voorafgaand aan
het jaar tijdens hetwelk de schriftelijke kennisgeving overeenkomstig artikel 12 wordt verricht.
```

### nar-cao-103-time-credit-coordinated p-7b9e680d568ef31643e86019 (context by lk-684a2e0a-a34e-43bc-96f9-35140f02993c)

```text
§ 5. De instemming of niet-instemming van de werkgever ingevolge § 4 zal aan de werknemer meegedeeld
worden uiterlijk de laatste dag van de maand volgend op de maand tijdens welke de schriftelijke kennis-
geving overeenkomstig artikel 12 wordt verricht.
Commentaar
Paragraaf 1 van deze bepaling regelt voor de berekening van de voorwaarde van tewerkstelling van 12 of 24
maanden, als bedoeld in artikel 3, § 1, artikel 4, § 3 en artikel 10, § 1 de perioden van schorsing van de arbeids-
overeenkomst die worden gelijkgesteld met een tewerkstelling en dus in deze berekening worden meegeteld.
Naar analogie met de perioden van tijdelijke werkloosheid voor arbeiders, zijn de perioden van tijdelijke crisis-
werkloosheid voor bedienden ingevolge de wet van 19 juni 2009 voor de periode tijdens dewelke deze regeling
van toepassing is aan deze lijst toegevoegd.
Paragraaf 2, 1), 2) en 3) van deze bepaling regelt eveneens voor de berekening van de voorwaarde van tewerk-
stelling van 12 of 24 maanden, als bedoeld in artikel 3, § 1, artikel 4, § 3 en artikel 10, § 1 de perioden van
schorsing die geneutraliseerd worden en die dus in deze berekening niet worden meegeteld. Met andere woor-
den, deze perioden van schorsing of vermindering van de arbeidsprestaties verlengen voor dezelfde duur de
periode die in aanmerking wordt genomen om te bepalen of de werknemer recht heeft op voltijds tijdskrediet of
halftijdse of 1/5de loopbaanvermindering, als bedoeld in de artikelen 3, 4 en 8. Hetzelfde geldt voor werknemers
die na een langdurige ziekteperiode of na een progressieve werkhervatting wensen over te stappen naar een stel-
sel van tijdskrediet of loopbaanvermindering.
Deze perioden zijn:
- de perioden tijdens dewelke de werknemer gebruik heeft gemaakt van:
```

### nar-cao-table-2026-04 p-3612a7f32e2381cbcfe76265 (context by lk-684a2e0a-a34e-43bc-96f9-35140f02993c)

```text
betreffende de ecocheques
48.
Nr. Datum van ONDERWERP Datum van Eventuele algemeenverbindendverklaring
de cao registratie bij koninklijk besluit
99 20.02.2009 Cao betreffende het bezoldigingspeil van de werknemers met een 23.03.2009 Algemeen verbindend verklaard bij KB van 28
handicap en de vervanging van de cao nr. 26 van 15 oktober 1975 juni 2009 (BS van 13 juli 2009)
betreffende het bezoldigingspeil van de mindervaliden die in een
normaal arbeidsregime zijn tewerkgesteld
100 01.04.2009 Cao betreffende een preventief alcohol- en drugsbeleid in de 14.04.2009 Algemeen verbindend verklaard bij KB van 28
onderneming juni 2009 (BS van 13 juli 2009).
101 21.12.2010 Cao betreffende de informatie en raadpleging van de werknemers 18.01.2011 Algemeen verbindend verklaard bij KB van 24
in ondernemingen of concerns met een communautaire dimensie maart 2011 (BS van 8 april 2011)
102 05.10.2011 Cao betreffende het behoud van de rechten van de werknemers bij 04.11.2011 Algemeen verbindend verklaard bij KB van 14
wijziging van werkgever ten gevolge van een gerechtelijke april 2013 (BS van 25 april 2013)
reorganisatie door overdracht onder gerechtelijk gezag
102 bis 27.09.2016 Cao tot wijziging van de cao nr. 102 van 5 oktober 2011 07.10.2016 Algemeen verbindend verklaard bij KB van 22
betreffende het behoud van de rechten van de werknemers bij december 2016 (BS van 16 januari 2017)
wijziging van werkgever ten gevolge van een gerechtelijke
reorganisatie door overdracht onder gerechtelijk gezag
102/2 19.12.2023 Cao tot wijziging van de cao nr. 102 van 5 oktober 2011 27.02.2024 Algemeen verbindend verklaard bij KB van 23
```

### nar-cao-table-2026-04 p-bf0095c26c6b80d1ba89603b (cited by lk-684a2e0a-a34e-43bc-96f9-35140f02993c)

```text
betreffende het behoud van de rechten van de werknemers bij maart 2024 (BS van 8 april 2024)
wijziging van werkgever ten gevolge van een gerechtelijke
reorganisatie door overdracht onder gerechtelijk gezag
103 27.06.2012 Cao tot invoering van een stelsel van tijdskrediet, loop– 18.07.2012 Algemeen verbindend verklaard bij KB van 25
baanvermindering en landingsbanen augustus 2012 (BS van 31 augustus 2012)
49.
Nr. Datum van ONDERWERP Datum van Eventuele algemeenverbindendverklaring
de cao registratie bij koninklijk besluit
103 bis 27.04.2015 Cao aanpassing van de cao nr. 103 van 27 juni 2012 tot invoering 19.05.2015 Algemeen verbindend verklaard bij KB van 19
van een stelsel van tijdskrediet, loopbaanvermindering en juni 2015 (BS van 15 juli 2015)
landingsbanen
103 ter 20.12.2016 Cao tot aanpassing van de cao nr. 103 van 27 juni 2012 tot 24.01.2017 Algemeen verbindend verklaard bij KB van 5
invoering van een stelsel van tijdskrediet, loopbaanvermindering maart 2017 (BS van 20 maart 2017)
en landingsbanen
103/4 29.01.2018 Cao tot aanpassing van de cao nr. 103 van 27 juni 2012 tot 09.03.2018 Algemeen verbindend verklaard bij KB van 30
invoering van een stelsel van tijdskrediet, loopbaanvermindering maart 2018 (BS van 12 april 2018)
en landingsbanen
103/5 07.10.2020 Cao tot aanpassing van de cao nr. 103 van 27 juni 2012 tot 15.10.2020 Algemeen verbindend verklaard bij KB van 23
invoering van een stelsel van tijdskrediet, loopbaanvermindering november 2020 (BS van 15 januari 2021)
en landingsbanen
```

### nar-cao-table-2026-04 p-e9b29f8ab1f67c39c515832d (context by lk-684a2e0a-a34e-43bc-96f9-35140f02993c)

```text
103/6 27.09.2022 Cao tot aanpassing van de cao nr. 103 van 27 juni 2012 tot 19.10.2022 Algemeen verbindend verklaard bij KB van 7
invoering van een stelsel van tijdskrediet, loopbaanvermindering november 2022 (BS van 19 december 2022)
en landingsbanen
103/7 21.10.2025 Cao tot aanpassing van de cao nr. 103 van 27 juni 2012 tot 14.11.2025 Algemeen verbindend verklaard bij KB van 19
invoering van een stelsel van tijdskrediet, loopbaanvermindering december 2025 (BS van 31 december 2025)
en landingsbanen
104 27.06.2012 Cao over de uitvoering van een werkgelegenheidsplan oudere 18.07.2012 Algemeen verbindend verklaard bij KB van 24
werknemers in de onderneming oktober 2012 (BS van 8 november 2012)
105 28.03.2013 Cao tot vaststelling van de voorwaarden voor de toekenning van een 10.04.2013 Algemeen verbindend verklaard bij KB van 14
aanvullende vergoeding in het kader van de werkloosheid met oktober 2013 (BS van 24 oktober 2013)
bedrijfstoeslag voor sommige oudere mindervalide werknemers en
werknemers met ernstige lichamelijke problemen, indien zij worden
ontslagen
50.
Nr. Datum van ONDERWERP Datum van Eventuele algemeenverbindendverklaring
de cao registratie bij koninklijk besluit
106 28.03.2013 Cao tot vaststelling, voor 2013 en 2014, van de voorwaarden voor 10.04.2013 Algemeen verbindend verklaard bij KB van 14
de toekenning van een aanvullende vergoeding in het kader van de oktober 2013 (BS van 24 oktober 2013)
regeling van werkloosheid met bedrijfstoeslag voor sommige
oudere werknemers die worden ontslagen en die 20 jaar
```

### pc124-cao-2015-12-10-time-credit-binding-royal-decree-2017-01-08 p-32506614a9cc4acd36c7ddd1 (context by lk-684a2e0a-a34e-43bc-96f9-35140f02993c)

```text
Art. 3. Exclusions Art. 3. Uitsluitingen
```

### pc124-cao-2015-12-10-time-credit-binding-royal-decree-2017-01-08 p-793fd2e47977112f100a43dd (cited by lk-684a2e0a-a34e-43bc-96f9-35140f02993c)

```text
§ 1er. En conformité avec l’article 2, § 3 de la convention collective de § 1. In overeenstemming met artikel 2, § 3 van de collectieve
travail no 103 du 27 juin 2012, les travailleurs exerçant une activité arbeidsovereenkomst nr. 103 van 27 juni 2012, zijn de werknemers met
indépendante à titre complémentaire sont exclus du champ d’applica- een zelfstandige activiteit in bijberoep uitgesloten van het toepassings-
tion du droit au crédit-temps. gebied van het recht op tijdskrediet.
MONITEUR BELGE — 20.02.2017 − Ed. 2 — BELGISCH STAATSBLAD 25415
```

### pc124-cao-2015-12-10-time-credit-binding-royal-decree-2017-01-08 p-c756768665405a96afd3094d (context by lk-684a2e0a-a34e-43bc-96f9-35140f02993c)

```text
§ 2. Considérant que l’absence des titulaires de certaines fonctions § 2. Overwegende dat de afwezigheid van bepaalde functies in de
peut difficilement être compensée dans l’organisation du travail et, plus arbeidsorganisatie moeilijk kan ondervangen worden en dat, meer in
précisément, que la diminution des prestations de ces travailleurs het bijzonder, het recht op vermindering van de arbeidsprestaties met
d’1/5ème peut provoquer de sérieuses perturbations dans l’organisa- 1/5de aanleiding kan geven tot een grondige verstoring van de
tion du travail sur les chantiers, certaines fonctions pourront être arbeidsorganisatie op de bouwplaatsen, zullen, overeenkomstig arti-
exclues du système précité de réduction des prestations, et ce kel 2, § 3 van de collectieve arbeidsovereenkomst nr. 103 van
conformément à l’article 2, § 3 de la convention collective de travail 27 juni 2012, bepaalde functies van het voornoemde stelsel van
no 103 du 27 juin 2012. vermindering van prestaties kunnen uitgesloten worden.
Vu la diversité au sein du secteur de la construction, la détermination Gezien de grote diversiteit binnen de bouwsector, zal de bepaling van
des fonctions qui sont exclues du droit à la réduction des prestations à de functies, die van het recht op vermindering van de prestaties met
raison d’1/5ème est du ressort de l’employeur au sein même de 1/5de worden uitgesloten, geschieden door de werkgever in de
l’entreprise. onderneming zelf.
A cet effet, l’employeur peut dresser une lister de fonctions qu’il Hiertoe kan de werkgever een lijst van functies opstellen die via de
communiquera aux travailleurs via la délégation syndicale ou, à défaut, syndicale delegatie of, bij ontstentenis, via aanplakking ter kennis
par affichage. wordt gebracht van de werknemers.
Si des contestations surviennent au niveau de l’entreprise concernant Indien over de door de werkgever voorgelegde lijst van functies op
la liste des fonctions proposée par l’employeur, la partie la plus ondernemingsvlak betwisting zou ontstaan, kan de meest gerede partij
diligente peut soumettre le litige au bureau de conciliation de la dit geschil voorleggen aan het verzoeningsbureau in de schoot van het
commission paritaire. paritair comité.
```

### pc124-cao-2015-12-10-time-credit-binding-royal-decree-2017-01-08 p-0ca7cdf14e76f59ce95a2ed1 (context by lk-684a2e0a-a34e-43bc-96f9-35140f02993c)

```text
artikel 28;
Vu la demande de la Commission paritaire de la construction; Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Sur la proposition du Ministre de l’Emploi, Op de voordracht van de Minister van Werk,
Nous avons arrêté et arrêtons : Hebben Wij besloten en besluiten Wij :
```

### pc124-cao-2015-12-10-time-credit-binding-royal-decree-2017-01-08 p-a107d2ce414eda5f9ebfe002 (cited by lk-684a2e0a-a34e-43bc-96f9-35140f02993c)

```text
Article 1er. Est rendue obligatoire la convention collective de travail Artikel 1. Algemeen verbindend wordt verklaard de als bijlage
du 10 décembre 2015, reprise en annexe, conclue au sein de la overgenomen collectieve arbeidsovereenkomst van 10 december 2015,
Commission paritaire de la construction, relative au crédit-temps. gesloten in het Paritair Comité voor het bouwbedrijf, betreffende het
tijdskrediet.
```

### pc124-cao-2015-12-10-time-credit-binding-royal-decree-2017-01-08 p-813443a9ec77ef5e3a994d84 (context by lk-684a2e0a-a34e-43bc-96f9-35140f02993c)

```text
Art. 2. Le ministre qui a l’Emploi dans ses attributions est chargé de Art. 2. De minister bevoegd voor Werk is belast met de uitvoering
l’exécution du présent arrêté. van dit besluit.
Donné à Bruxelles, le 8 janvier 2017. Gegeven te Brussel, 8 januari 2017.
PHILIPPE FILIP
Par le Roi : Van Koningswege :
Le Ministre de l’Emploi, De Minister van Werk,
K. PEETERS K. PEETERS
Note Nota
(1) Référence au Moniteur belge : (1) Verwijzing naar het Belgisch Staatsblad :
Loi du 5 décembre 1968, Moniteur belge du 15 janvier 1969. Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Annexe Bijlage
Commission paritaire de la construction Paritair Comité voor het bouwbedrijf
Convention collective de travail du 10 décembre 2015 Collectieve arbeidsovereenkomst van 10 december 2015
Crédit-temps Tijdskrediet
(Convention enregistrée le 18 mars 2016 (Overeenkomst geregistreerd op 18 maart 2016
sous le numéro 132264/CO/124) onder het nummer 132264/CO/124)
CHAPITRE Ier. — Champ d’application HOOFDSTUK I.— Toepassingsgebied
er
```

### pc124-cao-2015-12-10-time-credit-binding-royal-decree-2017-01-08 p-6af607565b08046a0c4aa977 (context by lk-684a2e0a-a34e-43bc-96f9-35140f02993c)

```text
Art. 6. Primes Art. 6. Premies
En exécution de cette convention collective de travail, les parties In uitvoering van deze collectieve arbeidsovereenkomst, verklaren de
signataires déclarent que les ouvriers peuvent avoir recours aux primes ondertekenende partijen dat de arbeiders gebruik kunnen maken van
d’encouragement octroyées par les régions ou les communautés. de aanmoedigingspremies toegekend door de gewesten of de gemeen-
schappen.
CHAPITRE III. — Durée de validité HOOFDSTUK III. — Geldigheidsduur
```

### pc124-cao-2015-12-10-time-credit-binding-royal-decree-2017-01-08 p-e538f809a4e4b85b61e8572c (cited by lk-684a2e0a-a34e-43bc-96f9-35140f02993c)

```text
Art. 7. La présente convention collective de travail entre en vigueur Art. 7. Deze collectieve arbeidsovereenkomst treedt in werking op
le 1er janvier 2016. 1 januari 2016.
Elle remplace la convention collective de travail du 4 décembre 2014 Zij vervangt de collectieve arbeidsovereenkomst van 4 decem-
relative au crédit-temps et aux emplois fin de carrière (numéro ber 2014 betreffende het tijdskrediet en de landingsbanen (registratienum-
d’enregistrement : 127088/CO/124) et le chapitre III (crédit-temps) de mer : 127088/CO/124) en hoofdstuk III (tijdskrediet) van de collectieve
la convention collective de travail du 4 octobre 2001 portant exécution arbeidsovereenkomst van 4 oktober 2001 tot uitvoering van sommige
de certaines dispositions de l’accord sectoriel 2001-2002 (numéro bepalingen van het sectoraal akkoord 2001-2002 (registratienummer :
d’enregistrement : 59962/CO/124). 59962/CO/124).
Elle est conclue pour une durée indéterminée, étant entendu qu’elle Zij wordt gesloten voor een onbepaalde tijd met dien verstande dat
peut, en tout temps, être mise en concordance avec les dispositions ze te allen tijde kan worden aangepast aan bepalingen van andere in het
d’autres conventions collectives de travail conclues au sein de la Paritair Comité voor het bouwbedrijf gesloten collectieve arbeidsover-
Commission paritaire de la construction. eenkomsten.
Elle peut être dénoncée par une des parties, moyennant un préavis de Zij kan door één der partijen worden opgezegd met in achtneming
six mois. La dénonciation est signifiée par lettre recommandée, adressée van een opzeggingstermijn van zes maanden. De opzegging wordt
au président de la Commission paritaire de la construction. betekend bij aangetekend schrijven, gericht aan de voorzitter van het
Paritair Comité voor het bouwbedrijf.
Vu pour être annexé à l’arrêté royal du 8 janvier 2017. Gezien om te worden gevoegd bij het koninklijk besluit van
8 januari 2017.
Le Ministre de l’Emploi, De Minister van Werk,
K. PEETERS K. PEETERS
```

### pc124-cao-2023-06-26-time-credit-motive-binding-royal-decree-2023-12-25 p-ada9b3a79a59f80af6cbadea (context by lk-684a2e0a-a34e-43bc-96f9-35140f02993c)

```text
§ 1, ao, bo en co van de voormelde collectieve arbeidsovereenkomst nr. de la convention collective de travail no 103 précitée;
103;
- Tot maximaal 36 maanden voor het volgen van een opleiding zoals - Jusqu’à 36 mois pour suivre une formation, tel que prévu à l’article
bepaald in artikel 4, § 2 van de voormelde collectieve arbeidsovereen- 4, § 2 de la convention collective de travail no 103 précitée.
komst nr. 103.
HOOFDSTUK III. — Wijziging van de collectieve arbeidsovereenkomst van CHAPITRE III. — Modification de la convention collective de travail du 10
10 december 2015 betreffende het tijdskrediet décembre 2015 relative au crédit-temps
```

### pc124-cao-2023-06-26-time-credit-motive-binding-royal-decree-2023-12-25 p-b9288f5824146fa2b83926b6 (cited by lk-684a2e0a-a34e-43bc-96f9-35140f02993c)

```text
Art. 4. Artikel 3, § 2 van de collectieve arbeidsovereenkomst van Art. 4. L’article 3, § 2 de la convention collective de travail du 10
10 december 2015 betreffende het tijdskrediet wordt vervangen door de décembre 2015 relative au crédit-temps est remplacé par la disposition
volgende bepaling : suivante :
″ § 2. Overwegende dat de afwezigheid van bepaalde functies in de ″ § 2. Considérant que l’absence des titulaires de certaines fonctions
arbeidsorganisatie moeilijk kan ondervangen worden en dat, meer in peut difficilement être compensée dans l’organisation du travail et, plus
het bijzonder, het opnemen van tijdskrediet, halftijdse of 1/5de précisément, que la prise de crédit-temps ou de la diminution de
loopbaanvermindering door deze werknemers aanleiding kan geven carrière à mi-temps ou d’1/5ème par ces travailleurs peut provoquer de
tot een grondige verstoring van de arbeidsorganisatie op de bouwplaat- sérieuses perturbations dans l’organisation du travail sur les chantiers,
sen, zullen, overeenkomstig artikel 2, § 3 van de collectieve arbeids- certaines fonctions pourront être exclues, conformément à l’article 2,
overeenkomst nr. 103 van 27 juni 2012, bepaalde functies kunnen § 3 de la convention collective de travail no 103 du 27 juin 2012 :
uitgesloten worden :
- van voltijds tijdskrediet en halftijdse loopbaanvermindering voor - du crédit-temps à temps plein et d’une diminution de carrière à
de motieven bepaald in artikel 4, § l, ao, bo en co en § 2 van de mi-temps pour les motifs prévus à l’article 4, § 1er, ao, bo et co et § 2 de
voormelde collectieve arbeidsovereenkomst nr. 103; la convention collective de travail no 103 précitée;
- van een 1/5de loopbaanvermindering. - d’une diminution de carrière d’1/5ème.
Gezien de grote diversiteit binnen de bouwsector, zal de bepaling van Vu la diversité au sein du secteur de la construction, la détermination
de functies, die van het recht op tijdskrediet, halftijdse of 1/5de des fonctions qui sont exclues du droit au crédit-temps ou à la
loopbaanvermindering, bedoeld in het vorige lid, worden uitgesloten, diminution de carrière à mi-temps ou d’1/5ème, visé à l’alinéa
geschieden door de werkgever in de onderneming zelf. précédent, est du ressort de l’employeur au sein même de l’entreprise.
Hiertoe kan de werkgever een lijst van functies opstellen die via de A cet effet, l’employeur peut dresser une liste de fonctions qu’il
```

### pc124-cao-2023-06-26-time-credit-motive-binding-royal-decree-2023-12-25 p-52ed319e7f2503bce49e6497 (cited by lk-684a2e0a-a34e-43bc-96f9-35140f02993c)

```text
syndicale delegatie of, bij ontstentenis, via aanplakking ter kennis communiquera aux travailleurs via la délégation syndicale ou, à défaut,
wordt gebracht van de werknemers. par affichage.
8888 BELGISCH STAATSBLAD — 23.01.2024 — MONITEUR BELGE
Indien over de door de werkgever voorgelegde lijst van functies op Si des contestations surviennent au niveau de l’entreprise concernant
ondernemingsvlak betwisting zou ontstaan, kan de meest gerede partij la liste des fonctions proposée par l’employeur, la partie la plus
dit geschil voorleggen aan het verzoeningsbureau in de schoot van het diligente peut soumettre le litige au bureau de conciliation de la
paritair comité.″. commission paritaire.″.
HOOFDSTUK IV. — Geldigheidsduur CHAPITRE IV. — Durée de validité
```

### pc124-cao-2023-06-26-time-credit-motive-binding-royal-decree-2023-12-25 p-96371dd91ef2b747cc8f07a5 (cited by lk-684a2e0a-a34e-43bc-96f9-35140f02993c)

```text
Art. 5. Deze collectieve arbeidsovereenkomst is gesloten voor een Art. 5. La présente convention collective de travail est conclue pour
bepaalde duur. Zij treedt in werking op 1 juli 2023 en houdt op van une durée déterminée. Elle entre en vigueur le 1er juillet 2023 et expire
kracht te zijn op 30 juni 2025. le 30 juin 2025.
In afwijking op het voorgaande lid, treedt hoofdstuk III van deze Par dérogation à l’alinéa précédent, le chapitre III de cette convention
collectieve arbeidsovereenkomst in werking op 1 juli 2023 met dezelfde collective de travail entre en vigueur au 1er juillet 2023 avec une durée
geldigheidsduur en opzegmodaliteiten als de voormelde collectieve de validité et des modalités de dénonciation identiques à celles de la
arbeidsovereenkomst van 10 december 2015 betreffende het tijdskrediet convention collective de travail précitée du 10 décembre 2015 relative
die het wijzigt. au crédit-temps qu’elle modifie.
Gezien om te worden gevoegd bij het koninklijk besluit van Vu pour être annexé à l’arrêté royal du 25 décembre 2023.
25 december 2023.
De Minister van Werk, Le Ministre du Travail,
P.-Y. DERMAGNE P.-Y. DERMAGNE
*
FEDERALE OVERHEIDSDIENST WERKGELEGENHEID, SERVICE PUBLIC FEDERAL EMPLOI,
ARBEID EN SOCIAAL OVERLEG TRAVAIL ET CONCERTATION SOCIALE
[2023/206413] [2023/206413]
25 DECEMBER 2023. — Koninklijk besluit waarbij algemeen verbin- 25 DECEMBRE 2023. — Arrêté royal rendant obligatoire la conven-
dend wordt verklaard de collectieve arbeidsovereenkomst van tion collective de travail du 26 juin 2023, conclue au sein de la
26 juni 2023, gesloten in het Paritair Comité voor het bouwbedrijf, Commission paritaire de la construction, relative à la modification
betreffende de wijziging van verschillende collectieve arbeidsover- de différentes conventions collectives de travail relatives à l’orga-
```

### pc124-cao-2023-06-26-time-credit-motive-binding-royal-decree-2023-12-25 p-791ca93dcbadec9833b57a02 (context by lk-684a2e0a-a34e-43bc-96f9-35140f02993c)

```text
artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf; Vu la demande de la Commission paritaire de la construction;
Op de voordracht van de Minister van Werk, Sur la proposition du Ministre du Travail,
Hebben Wij besloten en besluiten Wij : Nous avons arrêté et arrêtons :
```

### pc124-cao-2023-06-26-time-credit-motive-binding-royal-decree-2023-12-25 p-3956b09cd21ca4563e4c2df1 (cited by lk-684a2e0a-a34e-43bc-96f9-35140f02993c)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage Article 1er. Est rendue obligatoire la convention collective de travail
overgenomen collectieve arbeidsovereenkomst van 26 juni 2023, geslo- du 26 juin 2023, reprise en annexe, conclue au sein de la Commission
ten in het Paritair Comité voor het bouwbedrijf, betreffende het paritaire de la construction, relative au crédit-temps avec motif.
tijdskrediet met motief.
BELGISCH STAATSBLAD — 23.01.2024 — MONITEUR BELGE 8887
```

### pc124-cao-2023-06-26-time-credit-motive-binding-royal-decree-2023-12-25 p-b69a492fbbcc386be085eb3e (context by lk-684a2e0a-a34e-43bc-96f9-35140f02993c)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering Art. 2. Le ministre qui a le Travail dans ses attributions est chargé de
van dit besluit. l’exécution du présent arrêté.
Gegeven te Brussel, 25 december 2023. Donné à Bruxelles, le 25 décembre 2023.
FILIP PHILIPPE
Van Koningswege : Par le Roi :
De Minister van Werk, Le Ministre du Travail,
P.-Y. DERMAGNE P.-Y. DERMAGNE
Nota Note
(1) Verwijzing naar het Belgisch Staatsblad : (1) Référence au Moniteur belge :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969. Loi du 5 décembre 1968, Moniteur belge du 15 janvier 1969.
Bijlage Annexe
Paritair Comité voor het bouwbedrijf Commission paritaire de la construction
Collectieve arbeidsovereenkomst van 26 juni 2023 Convention collective de travail du 26 juin 2023
Tijdskrediet met motief (Overeenkomst geregistreerd op 21 augustus Crédit-temps avec motif (Convention enregistrée le 21 août 2023 sous le
2023 onder het nummer 181695/CO/124) numéro 181695/CO/124)
HOOFDSTUK I. — Toepassingsgebied CHAPITRE Ier. — Champ d’application
er
```

### pc124-cao-2023-06-26-time-credit-motive-binding-royal-decree-2023-12-25 p-ff2ef95d3f5a50e230ec6f40 (context by lk-684a2e0a-a34e-43bc-96f9-35140f02993c)

```text
eenkomsten over arbeidstijdorganisatie in de ondernemingen die nisation du temps de travail dans les entreprises qui ressortissent
ressorteren onder het Paritair Comité voor het bouwbedrijf (1) à la Commission paritaire de la construction (1)
FILIP, Koning der Belgen, PHILIPPE, Roi des Belges,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet. A tous, présents et à venir, Salut.
Gelet op de wet van 5 december 1968 betreffende de collectieve Vu la loi du 5 décembre 1968 sur les conventions collectives de travail
arbeidsovereenkomsten en de paritaire comités, inzonderheid op et les commissions paritaires, notamment l’article 28;
```

### nar-cao-103-time-credit-coordinated p-fb3781f0840112ea53e56771 (context by lk-684a2e0a-a34e-43bc-96f9-35140f02993c)

```text
§ 1 van artikel 3 moet de werknemer gelijktijdig de volgende voorwaarden vervullen:
1) door een arbeidsovereenkomst met de werkgever verbonden zijn geweest gedurende 24 maanden die
voorafgaan aan de schriftelijke kennisgeving als verricht overeenkomstig artikel 12;
2) een loopbaan van 5 jaar als werknemer hebben op het ogenblik van de schriftelijke kennisgeving als
verricht overeenkomstig artikel 12.
De loopbaan van 5 jaar wordt berekend zoals de loopbaan van 25 jaar, zoals bedoeld in artikel 10, § 3.
```

### nar-cao-103-time-credit-coordinated p-3086a13a61060c3e0901326d (cited by lk-684a2e0a-a34e-43bc-96f9-35140f02993c)

```text
§ 2. Om recht te hebben op het bijkomend recht van 36 of 48 maanden voltijds tijdskrediet, halftijdse of 1/5de
loopbaanvermindering als bedoeld in § 1 en § 2 van artikel 4, moet de werknemer door een arbeidsover-
eenkomst met de werkgever verbonden zijn geweest gedurende 24 maanden die voorafgaan aan de schrif-
telijke kennisgeving als verricht overeenkomstig artikel 12;
```

### nar-cao-103-time-credit-coordinated p-44d1eb5607305a0016896b27 (cited by lk-684a2e0a-a34e-43bc-96f9-35140f02993c)

```text
§ 3. In afwijking hiervan gelden de hierboven vermelde voorwaarden niet voor werknemers die hun voltijds
tijdskrediet, halftijdse of 1/5de loopbaanvermindering, als bedoeld in artikel 3 en 4, onmiddellijk laten
aansluiten op een ouderschapsverlof, zoals gedefinieerd in het koninklijk besluit van 29 oktober 1997 tot
invoering van een recht op ouderschapsverlof in het kader van de onderbreking van de beroepsloopbaan
en de collectieve arbeidsovereenkomst nr. 64, en die hun rechten in toepassing van voornoemd koninklijk
besluit of collectieve arbeidsovereenkomst nr. 64, voor alle rechthebbende kinderen hebben uitgeput.
Commentaar
In uitvoering van het Regeerakkoord van 1 december 2011 is het recht op uitkering voor voltijds tijdskrediet,
halftijdse of 1/5de loopbaanvermindering zonder motief beperkt tot werknemers die een loopbaan hebben van 5
jaar waarvan 2 jaar anciënniteit in dienst van de onderneming. Voor het tijdskrediet en de loopbaanvermindering
met motief, geldt geen loopbaanvoorwaarde, enkel 2 jaar anciënniteit in dienst van de onderneming. Om de dis-
crepantie die hierdoor is ontstaan tussen het recht op uitkeringen en het recht op afwezigheid op te heffen en
omwille van de duidelijkheid en rechtszekerheid, worden dezelfde beroepsloopbaanvoorwaarden voorzien in
onderhavige collectieve arbeidsovereenkomst.
Deze bepaling geldt onverminderd de bepalingen van de collectieve arbeidsovereenkomst nr. 32 bis van 7 juni
1985 betreffende het behoud van de rechten van de werknemers bij wijziging van werkgever ingevolge de over-
gang van ondernemingen krachtens overeenkomst en tot regeling van de rechten van de werknemers die overgeno-
men worden bij overname van activa na faillissement of gerechtelijk akkoord door boedelafstand, gewijzigd door
de collectieve arbeidsovereenkomsten nr. 32 ter van 2 december 1986, nr. 32 quater van 19 december 1989 en
nr.32 quinquies van 13 maart 2002.
```

### nar-cao-103-time-credit-coordinated p-4df8701e1431d1c29693d31e (context by lk-684a2e0a-a34e-43bc-96f9-35140f02993c)

```text
De werkgever zal hier dus, naar gelang het geval, worden beschouwd met verwijzing naar de juridische entiteit of
de technische bedrijfseenheid, in de zin van de wetgeving betreffende de ondernemingsraden.
```

### nar-cao-103-ter-time-credit-2016 p-10efa3c6df965db4bcce7e3f (context by lk-684a2e0a-a34e-43bc-96f9-35140f02993c)

```text
§4 Voor het recht van 51 of 36 maanden zoals bedoeld in § 1, a), b) en c) en § 2, kan een
voltijds tijdskrediet of de halftijdse loopbaanvermindering maar worden opgenomen in-
dien de sector of onderneming hierover een collectieve arbeidsovereenkomst heeft af-
gesloten.
cao nr. 103 ter
-8-
De collectieve arbeidsovereenkomsten die, voor de inwerkingtre-
ding van onderhavige collectieve arbeidsovereenkomst, op sector- of ondernemingsni-
veau, in het kader van artikel 3, § 2 van de collectieve arbeidsovereenkomst nr. 77 bis,
werden gesloten, blijven gelden voor de toepassing van deze paragraaf.
```

### nar-cao-103-ter-time-credit-2016 p-f9ce0b13a036bf9989e94453 (cited by lk-684a2e0a-a34e-43bc-96f9-35140f02993c)

```text
§ 5. De in artikel 2 genoemde werknemers kunnen ingevolge § 1 en 2:
1) hun arbeidsprestaties volledig schorsen ongeacht de arbeidsregeling waarin zij in de
onderneming tewerkgesteld zijn op het ogenblik van de schriftelijke kennisgeving als
verricht overeenkomstig artikel 12;
2) hun arbeidsprestaties verminderen tot een halftijdse betrekking voor zover zij ten
minste 3/4de van een voltijdse betrekking in de onderneming tewerkgesteld zijn ge-
durende de 12 maanden die voorafgaan aan de schriftelijke kennisgeving als ver-
richt overeenkomstig artikel 12;
3) hun arbeidsprestaties verminderen ten belope van een dag of twee halve dagen per
week voor zover zij gewoonlijk tewerkgesteld zijn in een arbeidsregeling gespreid
over 5 dagen of meer en gedurende de 12 maanden die voorafgaan aan de schrifte-
lijke kennisgeving als bedoeld in artikel 12 in een voltijdse arbeidsregeling tewerk-
gesteld zijn.
```

### nar-cao-103-ter-time-credit-2016 p-579f6522acc043f440f2e0bc (context by lk-684a2e0a-a34e-43bc-96f9-35140f02993c)

```text
§6 In afwijking van bovenvermelde minimumperioden in § 1 en § 2, kan het eventueel
overblijvend saldo voor een kortere periode worden opgenomen.
```

### nar-cao-103-ter-time-credit-2016 p-95df5a7adb4050ee63344f1c (cited by lk-684a2e0a-a34e-43bc-96f9-35140f02993c)

```text
§8. De perioden vermeld in § 1 en § 2 mogen samen niet meer dan 51 maanden bedra-
gen.”
```

### nar-cao-103-ter-time-credit-2016 p-9bef808176ddf1be4f13d37b (cited by lk-684a2e0a-a34e-43bc-96f9-35140f02993c)

```text
Artikel 4
In artikel 5 van de collectieve arbeidsovereenkomst nr. 103 wordt
paragraaf 1 opgeheven, in paragraaf 2 van dezelfde bepaling worden de woorden “bijko-
mend” geschrapt en “36 of 48 maanden” gewijzigd in “36 of 51 maanden”. In paragraaf 3 van
die bepaling worden de woorden “artikel 3 en 4” vervangen door de woorden "artikel 4".
cao nr. 103 ter
-9-
```

### nar-cao-103-ter-time-credit-2016 p-62199782bb57a4babf91ced3 (context by lk-684a2e0a-a34e-43bc-96f9-35140f02993c)

```text
Artikel 5
```

### nar-cao-103-ter-time-credit-2016 p-416c8a3ce1ed12b9b2b51f80 (context by lk-684a2e0a-a34e-43bc-96f9-35140f02993c)

```text
§7 Het recht van 36 en 51 maanden wordt niet proportioneel verrekend bij het opnemen
van een deeltijdse formule.
```

### nar-cao-103-ter-time-credit-2016 p-7b8dbc47a47b1650ad8cdbd6 (context by lk-684a2e0a-a34e-43bc-96f9-35140f02993c)

```text
ding in dat kwartaal. De dagen schoolvakantie in de loop van of aansluitend op een pe-
riode van opleiding worden gelijkgesteld met regelmatige aanwezigheid bij een oplei-
ding. Regelmatige aanwezigheid betekent dat de werknemer niet meer dan één tiende
van de duur van de opleiding in dat kwartaal ongewettigd afwezig mag zijn.
```

### nar-cao-103-ter-time-credit-2016 p-6a41240aee0c8a75c311d1e7 (cited by lk-684a2e0a-a34e-43bc-96f9-35140f02993c)

```text
§3 Het recht op tijdskrediet zoals bedoeld in § 1, a), b) en c) en § 2 kan niet worden opge-
nomen in combinatie met een niet-toegelaten bezoldigde of zelfstandige activiteit die
de werknemer aanvangt of uitbreidt.
```

### nar-cao-103-time-credit-coordinated p-6ab8eaf13064cd5cd5fa7bf9 (context by lk-684a2e0a-a34e-43bc-96f9-35140f02993c)

```text
§3 De schriftelijke kennisgeving en de termijnen bepaald in § 1 zijn eveneens van toepassing op de werkne-
mer die van de ene vorm van tijdskrediet of loopbaanvermindering, als bedoeld in de artikelen 3, 4 en 8,
wenst over te stappen naar een andere vorm van tijdskrediet en loopbaanvermindering, als bedoeld in de
artikelen 3, 4 en 8.
De werknemer die van de ene vorm van tijdskrediet en loopbaanvermindering naar de andere vorm over-
stapt wordt in aanmerking genomen voor de berekening van de drempel als bedoeld in § 1 van artikel 16,
eventueel gewijzigd met toepassing van § 8 van diezelfde bepaling.
```

### nar-cao-103-time-credit-coordinated p-d1548f222b9894a3bb5179c9 (cited by lk-684a2e0a-a34e-43bc-96f9-35140f02993c)

```text
§ 4. De in § 1 bepaalde termijn van 3 of 6 maanden wordt evenwel verminderd tot 2 weken wanneer de werk-
nemer het recht op tijdskrediet of loopbaanvermindering, als bedoeld in artikel 4 zonder onderbreking
wenst uit te oefenen nadat hij het recht heeft opgebruikt in het kader van het koninklijk besluit van 22
maart 1995 inzake palliatief verlof en houdende uitvoering van artikel 100 bis, § 4 van de herstelwet van
22 januari 1985 houdende sociale bepalingen en tot wijziging van het koninklijk besluit van 2 januari
1991 betreffende de toekenning van onderbrekingsuitkeringen.
```

### nar-cao-103-time-credit-coordinated p-71b35ae6e7935e60eaae3717 (context by lk-684a2e0a-a34e-43bc-96f9-35140f02993c)

```text
§ 5. Het aantal werknemers dat voor de toepassing van § 1 in aanmerking wordt genomen, is het aantal te-
werkgestelde werknemers op 30 juni van het jaar voorafgaand aan het jaar tijdens hetwelk de schriftelijke
kennisgeving overeenkomstig dit artikel wordt verricht.
```

### nar-cao-103-time-credit-coordinated p-2f8b026652ec47da5f3f5d5d (context by lk-684a2e0a-a34e-43bc-96f9-35140f02993c)

```text
Artikel 12
```

### nar-cao-103-time-credit-coordinated p-e1c5e8a131e5ccf285295b40 (cited by lk-684a2e0a-a34e-43bc-96f9-35140f02993c)

```text
§ 1. De werknemer die het recht op tijdskrediet of loopbaanvermindering, als bedoeld in de artikelen 3, 4 en 8,
wenst uit te oefenen, brengt zijn werkgever hiervan schriftelijk op de hoogte:
1) 3 maanden vooraf wanneer de werkgever meer dan 20 werknemers tewerkstelt;
2) 6 maanden vooraf wanneer de werkgever ten hoogste 20 werknemers tewerkstelt.
De termijn van 3 en 6 maanden is een vaste termijn. De werkgever en de werknemer kunnen evenwel
schriftelijk andere regelingen overeenkomen.
```

### nar-cao-103-time-credit-coordinated p-9284aa7db57d0c498458123f (context by lk-684a2e0a-a34e-43bc-96f9-35140f02993c)

```text
§ 2. De schriftelijke kennisgeving en de termijnen bepaald in § 1 zijn van toepassing op de werknemer die de
uitoefening van het recht op voltijds tijdskrediet, halftijds of 1/5de loopbaanvermindering, als bedoeld in
de artikelen 3, 4 en 8 wenst te verlengen.
De uitoefening van het recht op tijdskrediet en loopbaanvermindering wordt verlengd volgens de nadere
regels als bepaald in de artikelen 3, 4 en 8 en de werknemer die de uitoefening van die rechten verlengt
wordt in aanmerking genomen voor de berekening van de drempel als bedoeld in § 1 van artikel 16, even-
tueel gewijzigd met toepassing van § 8 van diezelfde bepaling.
```

### nar-cao-103-time-credit-coordinated p-3a7540ad95a571809071769a (context by lk-684a2e0a-a34e-43bc-96f9-35140f02993c)

```text
Artikel 14
```

### nar-cao-103-time-credit-coordinated p-85f2e3c300cb7f7c8014e773 (cited by lk-684a2e0a-a34e-43bc-96f9-35140f02993c)

```text
§ 1. Binnen een maand na de schriftelijke kennisgeving als verricht overeenkomstig artikel 12, kan de werk-
gever de uitoefening van het recht op voltijds tijdskrediet, halftijdse of 1/5de loopbaanvermindering, als
bedoeld in de artikelen 3, 4 en 8, uitstellen om ernstige interne of externe redenen.
De ondernemingsraad kan deze redenen voor de onderneming verduidelijken.
Bij individuele problemen geldt de normale procedure voor het behandelen van klachten.
```

### nar-cao-103-time-credit-coordinated p-38c5046d5ec00ed801e12bb4 (cited by lk-684a2e0a-a34e-43bc-96f9-35140f02993c)

```text
§ 2. Het recht op voltijds tijdskrediet, halftijdse of 1/5de loopbaanvermindering, als bedoeld in de artikelen 3, 4
en 8, gaat in uiterlijk 6 maanden te rekenen vanaf de dag waarop het uitgeoefend zou zijn als er geen uit-
stel was geweest.
cao 103/20. 27.04.2015
De werkgever en de werknemer kunnen evenwel andere regelingen overeenkomen.
```

### nar-cao-103-time-credit-coordinated p-72c9d2df27ed5b828e10020a (context by lk-684a2e0a-a34e-43bc-96f9-35140f02993c)

```text
§ 3. Het uitstel als bedoeld in § 1 is begrepen in de termijn die voortvloeit uit de toepassing van het voorkeur-
en planningsmechanisme als geregeld in de artikelen 17 tot 19.
```

### nar-cao-103-time-credit-coordinated p-e0d3694a821aa065e4ef7fd1 (context by lk-684a2e0a-a34e-43bc-96f9-35140f02993c)

```text
Artikel 16
```

### nar-cao-103-time-credit-coordinated p-d3998df8726b8dbbcec14840 (cited by lk-684a2e0a-a34e-43bc-96f9-35140f02993c)

```text
§ 1. Wanneer het totale aantal van de werknemers die in de onderneming of een dienst gelijktijdig het recht op
voltijds tijdskrediet, halftijdse of 1/5de loopbaanvermindering, als bedoeld in de artikelen 3, 4 en 8, uitoe-
fenen of zullen uitoefenen, alsook van de werknemers die hun beroepsloopbaan onderbreken ingevolge de
herstelwet van 22 januari 1985 houdende sociale bepalingen of de artikelen 3, 6 en 9 van de collectieve
arbeidsovereenkomst nr. 77 bis, meer bedraagt dan 5 % van het totale aantal van de in de onderneming of
de dienst tewerkgestelde werknemers, wordt voor de afwezigheden een voorkeur- en planningsmecha-
nisme toegepast teneinde de continuïteit van de arbeidsorganisatie te waarborgen.
Worden niet geacht werknemers te zijn die hun beroepsloopbaan onderbreken of verminderen ingevolge
de herstelwet van 22 januari 1985 houdende sociale bepalingen, de werknemers die de bepalingen genie-
ten van:
- het koninklijk besluit van 22 maart 1995 inzake palliatief verlof en houdende uitvoering van artikel
100 bis, § 4 van de herstelwet van 22 januari 1985 houdende sociale bepalingen en tot wijziging van
het koninklijk besluit van 2 januari 1991 betreffende de toekenning van onderbrekingsuitkeringen;
- de collectieve arbeidsovereenkomst nr. 64 van 29 april 1997 tot instelling van een recht op ouder-
schapsverlof;
cao 103/22. 27.04.2015
- het koninklijk besluit van 29 oktober 1997 tot invoering van een recht op ouderschapsverlof in het ka-
der van de onderbreking van de beroepsloopbaan;
- het koninklijk besluit van 10 augustus 1998 tot invoering van een recht op loopbaanonderbreking voor
bijstand of verzorging van een zwaar ziek gezins- of familielid.
```

### nar-cao-103-time-credit-coordinated p-4608c5ddedd596a1f4f81bd3 (context by lk-684a2e0a-a34e-43bc-96f9-35140f02993c)

```text
Worden voor de toepassing van het eerste lid niet geacht werknemers te zijn die het recht op loopbaan-
vermindering uitoefenen of zullen uitoefenen, de werknemers van 55 jaar of ouder die een 1/5de loop-
baanvermindering uitoefenen of hebben aangevraagd, op grond van de artikelen 3, 4 en 8 van onderhavi-
ge collectieve arbeidsovereenkomst of ingevolge de artikelen 6 en 9 van de collectieve arbeidsovereen-
komst nr. 77 bis.
```

### constructiv-statutes-cao-2016 p-f0ac010e995acf3a9139700e (context by lk-a152829a-8c45-46fc-bb89-cc7000f202b0)

```text
Artikel 26. De raad van bestuur duidt twee Article 26. Le conseil d'administration désigne deux
directeurs-generaal aan die gelast worden met de directeurs généraux qui sont chargés de l'exécution
uitvoering van de handelingen van dagelijks bestuur des actes de gestion journalière qui concernent
die specifiek één van de twee operationele spécifiquement une des deux structures
structuren voorzien in artikel 3 aanbelangen. opérationnelles visées à l'article 3.
Deze handelingen van dagelijks bestuur worden Ces actes de gestion journalière sont décrits dans
beschreven in het huishoudelijk reglement beoogd le règlement d'ordre intérieur visé à l'article 19 § 4.
onder artikel 19 § 4.
TitellV - Financiering Titre IV - Financement
```

### constructiv-statutes-cao-2016 p-ffd5b64ded0b67d5c52ca873 (cited by lk-a152829a-8c45-46fc-bb89-cc7000f202b0)

```text
Artikel 27 § 1. De werkgevers, die conform het Article 27 § 1. Les employeurs relevant de la
Koninklijk besluit van 4 maart 1975 houdende compétence de la Commission paritaire de la
oprichting, benaming en bevoegdheid van het construction, conformément à l'arrêté royal
Paritair Comité voor het bouwbedrijf, zoals het later du 4 mars 1975 portant institution, dénomination et
werd gewijzigd, onder het Paritair Comité voor het compétence de la Commission paritaire de la
bouwbedrijf ressorteren, zijn ertoe gehouden voor construction tel qu'il a été modifié ultérieurement,
de arbeiders die ze tewerkstellen, de bijdragen te sont tenus de payer pour les ouvriers qu'ils
betalen die zijn vastgesteld voor de categorie occupent les cotisations fixées pour la catégorie
waarin ze zijn gerangschikt, volgens de aard van dans laquelle ils sont classés, suivant la nature de
hun activiteit en het aantal tewerkgestelde leur activité et le nombre de travailleurs occupés.
werknemers.
```

### constructiv-statutes-cao-2016 p-4b23c9f0177075da41d696ab (cited by lk-a152829a-8c45-46fc-bb89-cc7000f202b0)

```text
§ 2. Overeenkomstig artikel 12 van de wet van 24 § 2. Conformément à l'article 12 de la loi
juli 1987 betreffende de tijdelijke arbeid, oe du 24 juillet 1987 sur le travail temporaire, le travail
uitzendarbeid en het ter beschikking stellen van intérimaire et la mise de travailleurs à disposition
werknemers ten behoeve van gebruikers, zijn de d'utilisateurs, les agences d'intérim agréées qui
erkende uitzendkantoren die uitzendkrachten ter mettent des intérimaires à la disposition
beschikking stellen van bouwbedrijven ertoe d'entreprises de construction sont tenues, pour les
gehouden voor de arbeiders die zij ter beschikking ouvriers qu'elles mettent à disposition, de payer les
stellen, de bijdragen te betalen die geldig zijn voor cotisations s'appliquant à ces entreprises de
die bouwbedrijven, overeenkomstig de regel construction, conformément à la règle fixée au § t",
vastgesteld onder § 1.
```

### constructiv-statutes-cao-2016 p-5294988411f1501e59beb78a (cited by lk-a152829a-8c45-46fc-bb89-cc7000f202b0)

```text
Artikel 28 § 1. Het is deze werkgevers niet Article 28 § 1. Ces employeurs ne peuvent, en vue
toegestaan de nietigheid van de d'écarter l'application de l'article 27, se prévaloir de
arbeidsovereenkomst in te roepen om de la nullité du contrat de travail, notamment lorsque
toepassing van artikel 27 te omzeilen, meer bepaald cette nullité provient de la violation, même
wanneer deze nietigheid is ontstaan omdat ze, zelfs involontaire dans leur chef, des lois et des arrêtés
onvrijwillig, de wetten en besluiten betreffende de relatifs à la police et à la réglementation du travail.
arbeidspolitie en -reglementering hebben
overtreden.
```

### constructiv-statutes-cao-2016 p-f08b538c951fd7ea03bb2605 (context by lk-a152829a-8c45-46fc-bb89-cc7000f202b0)

```text
§ 2. Constructiv kan evenzeer voor de § 2. Constructiv peut aussi bénéficier de
verwezenlijking van zijn doelstelling voorzien in subventions et libéralités qui lui sont accordées
artikelen 14 en 15, verleende subsidies en giften pour la réalisation de son objet visé aux articles 14
aanvaarden. et 15.
Constructiv _ statuten_ 30.06.2016 Constructiv_statuts_30.06.2016 20/23
Titel V - Bedrag en inning van de Titre V - Montant et perception
bijdragen des cotisations
```

### constructiv-statutes-cao-2016 p-9038edb5d8182f1d4d83f28b (context by lk-a152829a-8c45-46fc-bb89-cc7000f202b0)

```text
Artikel 4. De statuten van het fonds voor Article 4. Les statuts du fonds de sécurité
bestaanszekerheid, "Fonds voor bestaanszekerheid d'existence, dénommé «Fonds de sécurité
van de werklieden uit het bouwbedrijf - fbz-fse d'existence des ouvriers de la construction - fbz-fse
Constructiv" genaamd, opgericht bij beslissing van Constructiv», institué par décision du 29 septembre
29 september 1960 van het Paritair Comité voor het 1960 de la Commission paritaire de la construction,
bouwbedrijf, algemeen verbindend verklaard bij rendue obligatoire par arrêté royal du 25 octobre
koninklijk besluit van 25 oktober 1960, zoals 1960, telle que modifiée par des décisions et
gewijzigd bij latere algemeen verbindend verklaarde conventions collectives de travail rendues obligatoires
beslissingen en collectieve arbeidsovereenkomsten, ultérieurement, sont modifiés et coordonnés tels qu'ils
worden gewijzigd en gecoördineerd zoals figurent à l'annexe 2 de la présente convention
opgenomen in bijlage 2 bij deze collectieve collective de travail.
arbeidsovereenkomst.
```

### constructiv-statutes-cao-2016 p-2fdfba92833b0ebbe21c9624 (cited by lk-a152829a-8c45-46fc-bb89-cc7000f202b0)

```text
Artikel 5. Deze collectieve arbeidsovereenkomst Article 5. La présente convention collective de travail
treedt in werking op 1 oktober 2016 en wordt entre en vigueur le 1er octobre 2016 et est conclue
gesloten voor onbepaalde duur. pour une durée indéterminée.
```

### constructiv-statutes-cao-2016 p-4f97826d90cc980fe9736584 (context by lk-a152829a-8c45-46fc-bb89-cc7000f202b0)

```text
Artikel 6. Deze collectieve arbeidsovereenkomst Article 6. La présente convention collective de travail
kan slechts opgezegd worden volgens de ne peut être dénoncée que selon les modalités
Constructiv _statuten_ 30.06.2016 Constructiv_statuts_30.06.2016 2/23
,,/
modaliteiten voorzien bij de initiële beslissing tot prévues par la décision initiale d'institution du fonds
oprichting van het fonds voor bestaanszekerheid de sécurité d'existence dénommé {( Fonds de
genaamd "Fonds voor bestaanszekerheid van de sécurité d'existence des ouvriers de la construction ».
werklieden uit het bouwbedrijf'.
***** *****
Constructiv_statuten_30.06.2016 Constructiv_statuts_30.06.2016 3/23
Bijlage 1 bij de CAO van 30 juni Annexe 1 à la CCT du 30 juin 2016
2016 houdende wijziging en portant modification et
coördinatie van de statuten van coordination des statuts du Fonds
het Fonds voor bestaanszekerheid de sécurité d'existence des
van de werklieden uit het ouvriers de la construction - fbz-
bouwbedrijf - fbz-fse Constructiv fse Constructiv dans Ie cadre de
in het kader van de integratie van l'intégration des fonds sectoriels
de sectorfondsen
```

### constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11 p-6ee9b98ca4e33f7e140a7fb4 (context by lk-a152829a-8c45-46fc-bb89-cc7000f202b0)

```text
artikel 28;
Vu la demande de la Commission paritaire de la construction; Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Sur la proposition du Ministre de l’Emploi, Op de voordracht van de Minister van Werk,
Nous avons arrêté et arrêtons : Hebben Wij besloten en besluiten Wij :
```

### constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11 p-ad41b42967da3c1081679444 (cited by lk-a152829a-8c45-46fc-bb89-cc7000f202b0)

```text
Article 1er. Est rendue obligatoire la convention collective de travail Artikel 1. Algemeen verbindend wordt verklaard de als bijlage
du 30 juin 2016, reprise en annexe, conclue au sein de la Commission overgenomen collectieve arbeidsovereenkomst van 30 juni 2016,
paritaire de la construction, relative à la modification et la coordination gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de
des statuts du ″Fonds de sécurité d’existence des ouvriers de la wijziging en de coördinatie van de statuten van het ″Fonds voor
construction - fbz-fse Constructiv″ dans le cadre de l’intégration des bestaanszekerheid van de werklieden uit het bouwbedrijf - fbz-fse
fonds sectoriels. Constructiv″ in het kader van de integratie van de sectorfondsen.
```

### constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11 p-dbcd90176cb96568fdda19c1 (context by lk-a152829a-8c45-46fc-bb89-cc7000f202b0)

```text
Art. 2. Le ministre qui a l’Emploi dans ses attributions est chargé de Art. 2. De minister bevoegd voor Werk is belast met de uitvoering
l’exécution du présent arrêté. van dit besluit.
Donné à Bruxelles, le 11 août 2017. Gegeven te Brussel, 11 augustus 2017.
PHILIPPE FILIP
Par le Roi : Van Koningswege :
Le Ministre de l’Emploi, De Minister van Werk,
K. PEETERS K. PEETERS
Note Nota
(1) Référence au Moniteur belge : (1) Verwijzing naar het Belgisch Staatsblad :
Loi du 5 décembre 1968, Moniteur belge du 15 janvier 1969. Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Annexe Bijlage
Commission paritaire de la construction Paritair Comité voor het bouwbedrijf
Convention collective de travail du 30 juin 2016 Collectieve arbeidsovereenkomst van 30 juni 2016
Modification et coordination des statuts du ″Fonds de sécurité d’exis- Wijziging en coördinatie van de statuten van het ″Fonds voor
tence des ouvriers de la construction - fbz-fse Constructiv″ dans le bestaanszekerheid van de werklieden uit het bouwbedrijf -
cadre de l’intégration des fonds sectoriels (Convention enregistrée le fbz-fse Constructiv″ in het kader van de integratie van de
10 août 2016 sous le numéro 134501/CO/124) sectorfondsen (Overeenkomst geregistreerd op 10 augustus 2016
onder het nummer 134501/CO/124)
```

### constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11 p-709f2f04ea5fa5326245041c (cited by lk-a152829a-8c45-46fc-bb89-cc7000f202b0)

```text
MONITEUR BELGE — 07.09.2017 — BELGISCH STAATSBLAD 82473
SERVICE PUBLIC FEDERAL EMPLOI, FEDERALE OVERHEIDSDIENST WERKGELEGENHEID,
TRAVAIL ET CONCERTATION SOCIALE ARBEID EN SOCIAAL OVERLEG
[2017/200915] [2017/200915]
11 AOUT 2017. — Arrêté royal rendant obligatoire la convention 11 AUGUSTUS 2017. — Koninklijk besluit waarbij algemeen verbin-
collective de travail du 30 juin 2016, conclue au sein de la dend wordt verklaard de collectieve arbeidsovereenkomst van
Commission paritaire de la construction, relative à la modification 30 juni 2016, gesloten in het Paritair Comité voor het bouwbedrijf,
et la coordination des statuts du ″Fonds de sécurité d’existence des betreffende de wijziging en de coördinatie van de statuten van het
ouvriers de la construction - fbz-fse Constructiv″ dans le cadre de ″Fonds voor bestaanszekerheid van de werklieden uit het bouw-
l’intégration des fonds sectoriels (1) bedrijf - fbz-fse Constructiv″ in het kader van de integratie van de
sectorfondsen (1)
PHILIPPE, Roi des Belges, FILIP, Koning der Belgen,
A tous, présents et à venir, Salut. Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Vu la loi du 5 décembre 1968 sur les conventions collectives de travail Gelet op de wet van 5 december 1968 betreffende de collectieve
et les commissions paritaires, notamment l’article 28; arbeidsovereenkomsten en de paritaire comités, inzonderheid op
```

### constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03 p-47214855143fd3676d202ff0 (context by lk-a152829a-8c45-46fc-bb89-cc7000f202b0)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
3 DECEMBER 2026. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 19 maart 2026, gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van de statuten van het fonds voor bestaanszekerheid "Constructiv" (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03 p-b6560837f44889b97e619711 (cited by lk-a152829a-8c45-46fc-bb89-cc7000f202b0)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 19 maart 2026, gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van de statuten van het fonds voor bestaanszekerheid "Constructiv".
```

### constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03 p-4e7c30784d3b74ed24b6d0ab (context by lk-a152829a-8c45-46fc-bb89-cc7000f202b0)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 3 december 2026.
FILIP
Van Koningswege :
De Minister van Werk,
D. CLARINVAL
_______
Nota
(1) Verwijzing naar het Belgisch Staatsblad :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Bijlage
Paritair Comité voor het bouwbedrijf
Collectieve arbeidsovereenkomst van 19 maart 2026
Wijziging van de statuten van het fonds voor bestaanszekerheid "Constructiv" (Overeenkomst geregistreerd op 8 mei 2026 onder het nummer 199672/CO/124)
```

### constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03 p-513fbebe137d3401f59a5072 (cited by lk-a152829a-8c45-46fc-bb89-cc7000f202b0)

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
Inhoudstafel van 18 december 2026
Numac : 2026202652
2026202652
```

### constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03 p-6b5a167b51b51c7924a42bb4 (context by lk-a152829a-8c45-46fc-bb89-cc7000f202b0)

```text
Art. 4. Deze collectieve arbeidsovereenkomst treedt in werking op 1 januari 2026 en wordt gesloten voor onbepaalde duur en kan slechts opgezegd worden volgens de modaliteiten voorzien bij de initiële beslissing tot oprichting van het fonds voor bestaanszekerheid.
Gezien om te worden gevoegd bij het koninklijk besluit van 3 december 2026.
De Minister van Werk,
D. CLARINVAL
Bijlage aan de collectieve arbeidsovereenkomst van 19 maart 2026, gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van de statuten van het fonds voor bestaanszekerheid "Constructiv"
```

### constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03 p-8ff9d35300c0a405aa66fdd8 (cited by lk-a152829a-8c45-46fc-bb89-cc7000f202b0)

```text
Artikel 1. Artikel 4, § 1 van de statuten van Constructiv wordt aangevuld met een punt 16° dat als volgt luidt :
"16° een aanvullende vergoeding ten voordele van de arbeiders in een landingsbaan."
Gezien om te worden gevoegd bij het koninklijk besluit van 3 december 2026.
De Minister van Werk,
D. CLARINVAL
```

### constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03 p-bcd089dfdbbc01f8287841ea (context by lk-a152829a-8c45-46fc-bb89-cc7000f202b0)

```text
Links :
https://www.ejustice.just.fgov.be/cgi/article.pl?language=nl&sum_date=2026-12-18&lg_txt=n&numac_search=2026202652 Link kopiëren
Beeld van het Belgisch Staatsblad (pdf) van 18 december 2026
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

### constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03 p-90e1cd85c384c02939c518f5 (context by lk-a152829a-8c45-46fc-bb89-cc7000f202b0)

```text
Art. 2. Deze collectieve arbeidsovereenkomst heeft tot doel de statuten te wijzigen van het fonds voor bestaanszekerheid "Constructiv". Het voornoemde fonds voor bestaanszekerheid werd opgericht bij beslissing van 29 september 1960 van het Nationaal Paritair Comité voor het bouwbedrijf, algemeen verbindend verklaard bij koninklijk besluit van 25 oktober 1960. Zijn statuten werden het laatst gewijzigd en gecoördineerd bij de collectieve arbeidsovereenkomst van 30 juni 2016 tot wijziging en coördinatie van de statuten van het "Fonds voor bestaanszekerheid van de werklieden uit het bouwbedrijf - fbz-fse Constructiv" in het kader van de integratie van de sectorfondsen (registratienummer : 134501/CO/124). Deze statuten worden nu gewijzigd zoals opgenomen als bijlage tot deze collectieve arbeidsovereenkomst.
```

### constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03 p-e1b32dab4b0c2f889f679ca8 (cited by lk-a152829a-8c45-46fc-bb89-cc7000f202b0)

```text
Art. 3. De als bijlage opgenomen wijziging treedt in werking op 1 januari 2026.
```

### pc124-cao-2026-10-15-flexi-jobs p-634b20584378e56a2efb9a54 (context by lk-a152829a-8c45-46fc-bb89-cc7000f202b0)

```text
Neerlegging-Dépôt: 15/10/2026
Regist.-Enregistr.: 05/11/2026
N°: 202768/CO/124
PARITAIR COMITE VOOR HET COMMISSION PARITAIRE DE LA
BOUWBEDRIJF CONSTRUCTION
Collectieve arbeidsovereenkomst Convention collective de travail du
van 15 oktober 2026 15 octobre 2026
Flexi-jobs Flexi-jobs
Hoofdstuk 1 -Toepassingsgebied Chapitre 1er- Champ d'application
```

### pc124-cao-2026-10-15-flexi-jobs p-e14c380063eee24b2bc23893 (cited by lk-a152829a-8c45-46fc-bb89-cc7000f202b0)

```text
Artikel 1. Deze collectieve arbeidsovereen­ Article 1er. La présente convention collective de
komst is van toepassing op de werkgevers van de travail s'applique aux employeurs des
ondernemingen die onder het Paritair Comité entreprises ressortissant à la Commission
voor het Bouwbedrijf ressorteren en op de paritaire de la Construction et aux ouvriers qu'ils
arbeiders die zij tewerkstellen. occupent.
In deze collectieve arbeidsovereenkomst Dans cette convention collective de travail, on
verstaat men onder arbeiders: de arbeiders en entend par ouvrier : les ouvriers et les ouvrières.
arbeidsters.
Deze collectieve arbeidsovereenkomst is Cette convention collective de travail s'applique
eveneens van toepassing op de uitzendkrachten également aux intérimaires occupés chez une
tewerkgesteld bij een onderneming bedoeld in entreprise visée à l'alinéa 1er, et aux agences
het 1e lid, en op het uitzendkantoor dat hen ter d'intérim qui les mettent à disposition.
beschikking stelt.
```

### pc124-cao-2026-10-15-flexi-jobs p-2e2a59ea9e9e8f7313ec3eae (context by lk-a152829a-8c45-46fc-bb89-cc7000f202b0)

```text
Artikel 2. Deze collectieve arbeidsovereen­ Article 2. La présente convention collective de
komst heeft tot doel om de flexi-job travail a pour objectif de limiter l'occupation
tewerkstelling te beperken voor de dans le cadre de flexi-jobs pour les entreprises
ondernemingen die ressorteren onder het ressortissant à la Commission paritaire de la
Paritair Comité voor het Bouwbedrijf en stelt Construction et fixe à cet effet des critères
daartoe criteria van gedeeltelijke uitsluiting vast. d'exclusion partielle.
In overeenstemming met artikel2 van de wet van Conformément à l'article 2 de la loi du 16
16 november 2015 houdende diverse novembre 2015 portant des dispositions
bepalingen inzake sociale zaken, zoals gewijzigd diverses en matière sociale, telle que modifiée
door de wet van 28juni 2026 houdende diverse par la loi du 28 juin 2026 portant des dispositions
bepalingen inzake flexi-jobs, wordt een diverses en matière de flexi-jobs, une exclusion
(gedeeltelijke) uitsluiting in principe opgenomen (partielle) est en principe reprise dans un arrêté
in een koninklijk besluit. royal.
Indien, om welke reden ook, de in deze Si, pour quelque raison que ce soit, les critères
overeenkomst bepaalde criteria niet zouden prévus par la présente convention ne
voldoen om de gedeeltelijke uitsluiting op te permettaient pas de prévoir l'exclusion partielle
nemen in een in het vorig lid bedoeld koninklijk dans un arrêté royal visé à l'alinéa précédent,
besluit, belet dit niet dat de beperkingen cela n'empêcherait pas que les limitations
bepaald in deze overeenkomst van toepassing prévues par la présente convention soient
zijn en kunnen afgedwongen worden door de applicables et puissent être imposées par la
```

### pc124-cao-2026-10-15-flexi-jobs p-7fba6b603f381e55e7e74f7c (context by lk-a152829a-8c45-46fc-bb89-cc7000f202b0)

```text
Artikel 5. De arbeiders tewerkgesteld met een Article 5. Les ouvriers occupés sous contrat
flexi-job overeenkomst door een onderneming flexi-job par une entreprise visée à l'article 1er
bedoeld in artikel 1 zijn uitgesloten van de sont exclus de l'octroi de chèques-repas tel que
toekenning van maaltijdcheques zoals bepaald prévu dans la convention collective de travail du
in de collectieve arbeidsovereenkomst van 19 19 mars 2026 relative à l'octroi de chèques-
maart 2026 betreffende de toekenning van repas et à la suppression des écochèques
maaltijdcheques en de opheffing van sectorale sectoriels (numéro d'enregistrement : 199088/
ecocheques (registratienummer: 199088/00/ CO/1240000).
1240000).
```

### pc124-cao-2026-10-15-flexi-jobs p-aa28c3572e19e38f7dad0588 (cited by lk-a152829a-8c45-46fc-bb89-cc7000f202b0)

```text
Artikel 6. Voor de arbeiders tewerkgesteld met Article 6. Pour les ouvriers occupés sous
een flexi-job overeenkomst door een contrat flexi-job par une entreprise visée à
onderneming bedoeld in artikel 1 zijn de l'article 1er, les cotisations sectorielles de
sectorale bestaanszekerheidsbijdragen, sécurité d'existence, y compris les cotisations
inclusief de bijdragen voor getrouwheidszegels pour les timbres fidélité et les timbres
en weerverletzegels, niet verschuldigd. intempéries, ne sont pas dues.
De arbeiders tewerkgesteld met een flexi-job Les ouvriers occupés sous contrat flexi-job par
overeenkomst door een onderneming bedoeld in une entreprise visée à l'article 1er sont par
```

### pc124-cao-2026-10-15-flexi-jobs p-81adee40570179287ab541c3 (cited by lk-a152829a-8c45-46fc-bb89-cc7000f202b0)

```text
artikel 1 zijn bijgevolg uitgesloten van alle conséquent exclus de tous les avantages
sectorale bestaanszekerheidsvoordelen. sectoriels de sécurité d'existence.
CAO flexi-jobs -15/10/2026 — CCT flexi-jobs - 4
```

### pc124-cao-2026-10-15-flexi-jobs p-b8fbfff853629a0e54116226 (context by lk-a152829a-8c45-46fc-bb89-cc7000f202b0)

```text
Artikel 7. In de ondernemingen met een Article 7. Dans les entreprises disposant d'une
syndicale afvaardiging, wordt deze afvaardiging délégation syndicale, cette délégation est
geïnformeerd over het inzetten van flexi-jobs in informée du recours aux flexi-jobs dans
de onderneming. l'entreprise.
Hoofdstuk 4 - Geldigheidsduur Chapitre 4- Durée de validité
```

### pc124-cao-2026-10-15-flexi-jobs p-43803c41e23c3814476710f5 (cited by lk-a152829a-8c45-46fc-bb89-cc7000f202b0)

```text
Artikel 8. Deze collectieve arbeidsovereen­ Article 8. Cette convention collective de travail
komst wordt gesloten voor een bepaalde duur. est conclue pour une durée déterminée. Elle
Ze treedt in werking op 1juli 2026 en verstrijkt op entre en vigueur le 1er juillet 2026 et expire le 30
30juni 2027. juin 2027.
Zij kan voor het verstrijken van de Elle peut toutefois être dénoncée par l'une des
geldigheidsduur evenwel door één der partijen parties avant l'expiration de sa durée de validité,
worden opgezegd met in achtneming van een moyennant le respect d'un délai de préavis d'un
opzeggingstermijn van één maand. De opzegging mois. La dénonciation est notifiée par lettre
wordt betekend bij aangetekend schrijven, recommandée adressée au Président de la
gericht aan de Voorzitter van het Paritair Comité Commission paritaire de la Construction.
voor het Bouwbedrijf.
De ondertekenende partijen evalueren uiterlijk Les parties signataires évaluent au plus tard au
in de maand mei 2027 de toepassing van deze cours du mois de mai 2027 l'application de cette
collectieve arbeidsovereenkomst met het oog convention collective de travail en vue de
op het sluiten van een nieuwe collectieve conclure une nouvelle convention collective de
arbeidsovereenkomst ten einde de in deze travail afin de confirmer, d'adapter ou de
overeenkomst bepaalde uitsluitingen te supprimer les exclusions prévues par la
bevestigen, aan te passen of op te heffen. présente convention.
Bij gebrek aan een nieuwe collectieve À défaut d'une nouvelle convention collective de
arbeidsovereenkomst komen de in deze travail, les exclusions prévues par la présente
```

### pc124-cao-2026-10-15-flexi-jobs p-f1240f4a203a0decb3b246ad (context by lk-a152829a-8c45-46fc-bb89-cc7000f202b0)

```text
overeenkomst bepaalde uitsluitingen in elk convention cessent en tout état de cause de
gevalte vervallen. produire leurs effets.
```

### pc124-cao-2026-10-15-flexi-jobs p-e94e3231a2fd2049aec1685c (cited by lk-a152829a-8c45-46fc-bb89-cc7000f202b0)

```text
Artikel 9. Deze collectieve arbeidsovereen­ Article 9. La présente convention collective de
komst vervangt de collectieve arbeidsovereen­ travail remplace la convention collective de
komst van 16juli 2026 betreffende de flexi-jobs travail du 16 juillet 2026 relative aux flexi-jobs
(registratienummer: 201194/CO/1240000). (numéro d'enregistrement : 201194/CO/
1240000).
CAO flexi-jobs -15/10/2026 — CCT flexi-jobs - 5
```

### pc124-cao-2026-07-16-flexi-jobs p-21bf352c5b2fae000b3f8bb1 (context by lk-a152829a-8c45-46fc-bb89-cc7000f202b0)

```text
Artikel 5. De arbeiders tewerkgesteld met een Article 5. Les ouvriers occupés sous contrat
flexi-job overeenkomst door een onderneming flexi-job par une entreprise visée à l'article 1er
bedoeld in artikel 1 zijn uitgesloten van de sont exclus de l'octroi de chèques-repas tel que
toekenning van maaltijdcheques zoals bepaald prévu dans la convention collective de travail du
in de collectieve arbeidsovereenkomst van 19 19 mars 2026 relative à l'octroi de chèques-
maart 2026 betreffende de toekenning van repas et à la suppression des écochèques
maaltijdcheques en de opheffing van sectorale sectoriels (numéro d'enregistrement : 199088/
ecocheques (registratienummer: 199088/CO/ CO/1240000).
1240000).
```

### pc124-cao-2026-07-16-flexi-jobs p-d0887930aeafcb8e61b6de9f (cited by lk-a152829a-8c45-46fc-bb89-cc7000f202b0)

```text
Artikel 6. Voor de arbeiders tewerkgesteld met Article 6. Pour les ouvriers occupés sous
een flexi-job overeenkomst door een contrat flexi-job par une entreprise visée à
onderneming bedoeld in artikel 1 zijn de l'article 1er, les cotisations sectorielles de
sectorale bestaanszekerheidsbijdragen, sécurité d'existence, y compris les cotisations
inclusief de bijdragen voor getrouwheidszegels pour les timbres fidélité et les timbres
en weerverletzegels, niet verschuldigd. intempéries, ne sont pas dues.
CAO flexi-jobs -16/07/2026 - CCT flexi-jobs - 4
De arbeiders tewerkgesteld met een flexi-job Les ouvriers occupés sous contrat flexi-job par
overeenkomstdooreen ondernemingbedoeld in une entreprise visée à l'article 1er sont par
```

### pc124-cao-2026-07-16-flexi-jobs p-a039de929563cba248f2d3cd (context by lk-a152829a-8c45-46fc-bb89-cc7000f202b0)

```text
artikel 1 zijn bijgevolg uitgesloten van aile conséquent exclus de tous les avantages
sectorale bestaanszekerheidsvoordelen. sectoriels de sécurité d'existence.
```

### rsz-fbz-table-2027-1 p-e5faa90d231c9c411bc0b653 (context by lk-a152829a-8c45-46fc-bb89-cc7000f202b0)

```text
423 | Audiovisuele sector | Secteur audiovisuel | F.V./F.F. | 0.14000000000000001
430 | Dentaaltechniek | Technique dentaire | 0.5 | 0.5
Notariaat | Notaires | F.V. / F.F. | 2.48
434 - 435 | +
Sectoraal aanvullend pensioen | Pension sectorielle complémentaire | - | 6.5
530 | Makelarij en verzekeringsagentschappen | Entreprises de courtage et agences d'assurances | 0.62 | 0.62
561 | Sociaal Fonds podiumkunsten | Fonds social des arts scéniques | 0.2 | 0.2
Vlaamse Gemeenschap - commerciële werkgevers | Communauté flamande - employeurs commerciaux | + | +
Sectoraal aanvullend pensioen volledige bijdrage | Pension sectorielle complémentaire cotisation complète | 1, 50 | 1, 50
562 | Sociaal Fonds podiumkunsten | Fonds social des arts scéniques | 0.1 | 0.1
Vlaamse Gemeenschap | Communauté flamande | + | +
Sectoraal aanvullend pensioen volledige bijdrage | Pension sectorielle complémentaire cotisation complète | 1, 50 | 1, 50
597 | Ondernemingen voor buurtwerken of -diensten | Services ou travaux de proximité | 6.99 | 6.99
632 | Vlaamse huisvestingsmaatschappijen | Sociétés de logement social agréées de la Région Flamande | 0.16 | 0.16
662 | Podiumkunsten Franse Gemeenschap | Arts scéniques Communauté française | 0.1 | 0.1
NIEUW DIT KWARTAAL | TERUG | NOUVEAU CE TRIMESTRE | RETOUR
VOLGENDE | SUIVANT
FORFAITAIRE BIJDRAGE – BOUW | COTISATION FORFAITAIRE – CONSTRUCTION
WERKGEVERSCATEGORIEËN 024-026-044-054 | CATÉGORIE EMPLOYEURS 024-026-044-054
Het Paritair Comité voor de bouwsector (PC 124) voert vanaf het eerste kwartaal 2027 een nieuwe verlaagde forfaitaire bijdrage in. | La commission paritaire du secteur de la construction (CP 124) instaure une nouvelle cotisation forfaitaire réduite à partir du premier trimestre 2027.
```

### rsz-fbz-table-2027-1 p-e193ee9a801d2969ed8c7dda (cited by lk-a152829a-8c45-46fc-bb89-cc7000f202b0; excerpt; retrieve the complete passage with source.passages)

```text
[... 2254 characters before]
1 januari van het jaar waarin ze 19 worden, aangegeven worden onder het werknemerskengetal 015 (met vermelding van type leerling). Deze forfaitaire bijdrage wordt niet geïnd voor de flexi werknemers. | À partir du 1er trimestre 2027, un type 3 sera prévu en DmfA sous le code cotisation 826. La nouvelle cotisation forfaitaire réduite n’est pas perçue pour les apprentis déclarés avec l’indice travailleur 035 ni pour les apprentis qui sont déclarés sous l’indice travailleur 015 à partir du 1er janvier de l’année au cours de laquelle ils atteignent 19 ans (avec indication du type d'apprenti). Cette cotisation forfaitaire n'est pas perçue pour les flexi-travailleurs.
De bestaande verlaagde forfaitaire bijdrage voor arbeiders -25 jaar die na 30 juni 2007 in dienst zijn getreden, wordt in alle werkgeverscategorieën (024/224/026/226/044/054/244/254) geleidelijk uitgefaseerd. Deze bijdrage geldt uitsluitend nog voor indiensttredingen tot uiterlijk 31 december 2026 en dit voor het kwartaal van indiensttreding bij de betrokken werkgever en de 7 daaropvolgende kwartalen. | La cotisation forfaitaire réduite existante pour les ouvriers de moins de 25 ans entrés en service après le 30/06/2007 est progressivement supprimée dans toutes les catégories d'employeurs (024/224/026/226/044/054/244/254). Cette cotisation ne reste valable que pour les entrées en service jusqu'au 31/12/2026, ce pour le trimestre d'entrée en service auprès de l'employeur concerné et au cours des 7 trimestres suivants.
De forfaitaire en procentuele bestaanszekerheidsbijdragen worden niet geïnd voor de flexi werknemers. (CAO van 16 juli 2026) | Les cotisations de sécurité d'existence forfaitaires et exprimées en pourcentage ne sont pas perçues pour les flexi-travailleurs (CCT du 16 juillet 2026).
BIJDRAGE BESTAANSZEKERHEID – COMMERCIËLE NEDERLANDSTALIGE WERKGEVERS PODIUMKUNSTEN | COTISATION DE SÉCURITÉ D'EXISTENCE – EMPLOYEURS COMMERCIAUX NEÉRLANDOPHONE
WERKGEVERSCATEGORIE 561 | CATÉGORIE EMPLOYEUR 561
Vanaf het eerste kwartaal 2027 wordt de RSZ belast met een extra inning voor de Nederlandstalige commerciële werkgevers van de podiumkunsten (PC 304). Deze bijdrage komt bovenop de reeds bestaande bijdragen binnen de sector. | À partir du premier trimestre 2027, l'ONSS sera chargé d'assurer une perception supplémentaire à l'encontre des employeurs commerciaux néerlandophones des arts de la scène (CP 304). Cette cotisation s'ajoute aux cotisations existantes dans le secteur.
Om de commerciële werkgevers van de podiumkunsten te kunnen onderscheiden van de andere werkgevers binnen de sector is een nieuwe werkgeverscategorie “561” gecreëerd. Het sociaal Fonds voor de Podiumkunsten van de Vlaamse Gemeenschap is de authentieke bron om de lijst van werkgevers samen te stellen. | Une nouvelle catégorie d'employeurs « 561 » a été créée afin de distinguer les employeurs commerciaux des arts de la scène des autres employeurs du secteur. Le sociaal Fonds voor de Podiumkunsten van de Vlaamse Gemeenschap fait office de source authentique en vue de constituer la liste des employeurs.
In de DmfA worden vanaf het eerste kwartaal 20
[... 2333 characters after]
```

### rsz-fbz-table-2027-1 p-b23d576641723cb8ce5c2895 (context by lk-a152829a-8c45-46fc-bb89-cc7000f202b0)

```text
Vanaf 1 juli 2026 is het systeem van flexi-jobs uitgebreid naar de gehele private en publieke sector, rekening houdend met de regels voor de toegang tot beschermde beroepen (Wet van 28 juni 2026 houdende diverse bepalingen inzake flexi-jobs BS 2 juli 2026). | À partir du premier juillet 2026, le système des flexi-jobs sera étendu à l'ensemble des secteurs privé et public, en tenant compte des règles pour l'accès aux professions protégées (loi du 28 juin 2026 portant dispositions diverses concernant les flexi-jobs MB 2 juillet 2026).
De RSZ zal op vraag van de sector papier- en kartonbewerking (PC 136 en PC 222) vanaf het eerste kwartaal 2027 de bestaanszekerheidsbijdrage innen voor de flexi werknemers. | À la demande du secteur de la transformation du papier et du carton (CP 136 et CP 222), l'ONSS percevra, à partir du premier trimestre 2027, la cotisation de sécurité d'existence pour les travailleurs flexi.
Op de DmfA zal voor het werknemerskengetal 050 (arbeiders) de bestaanszekerheidsbijdrage onder bijdragecode “820” en voor het werknemerskengetal 450 (bedienden) de bestaanszekerheidsbijdrage onder de bijdragecode “830” verschuldigd zijn. | Dans le DmfA, la cotisation de sécurité d'existence sera due sous le code de cotisation « 820 » pour le code de travailleur 050 (ouvriers) et sous le code de cotisation « 830 » pour le code de travailleur 450 (employés).
De bijdrage voor de flexi werknemers zal berekend worden op alle brutolonen aan 100% aangegeven onder de looncodes 22 en 23. | La cotisation pour les travailleurs flexi sera calculée sur tous les salaires brut déclarés à 100% sous les codes de rémunération 22 et 23.
GEWIJZIGDE BIJDRAGEN | TERUG | COTISATIONS MODIFIEES | RETOUR
Met onderstaande tabel worden enkel de werkgeverscategorieën weergegeven waarvoor wijzigingen optreden. Onder de werkgeverscategorie bevindt zich een cijfer dat aangeeft of de bijdragen van toepassing zijn op handarbeiders (1), bedienden (2) of beiden (3). | Le tableau ci-dessous reprend uniquement les catégories d'employeurs pour lesquelles des modifications ont été apportées. Sous la catégorie employeur se trouve un chiffre qui indique si les cotisations sont d'application pour: les ouvriers (1), les employés (2) ou les deux (3).
S.F. = Sociaal Fonds van het Aanvullend Nationaal Paritair Comité voor de bedienden (PC 200) | F.S. = Fonds Social de la Commission paritaire nationale auxilliaire pour les employés (CP 200)
S.F. 201 = Sociaal Fonds voor de Zelfstandige Kleinhandel (PC 201) | F.S. 201 = Fonds Social pour le Commerce de détail indépendant (CP 201)
F.V. ARB. = Fonds voor de vorming van de arbeiders in het aanvullend paritair comité van de werklieden (PC 100) | F.F. OUV = Fonds pour la formation des ouvriers dans la commission paritaire auxilliaire des ouvriers (CP 100)
Werkgeverscategorie | 024 | Catégorie employeur | 024
Arbeiders/Bedienden | Ouvriers/Employés
ff x µ (c) | Basis 20+ | Basis 20- | ff x µ (c) nw intreder | ff x µ (c) [-25] | ff x µ (c) | Base 20+ | Base 20- | ff x µ (c) nouv entrée | ff x µ (c) [-25]
S.F. / S.F. 201 | F.S. / F.S. 201
F.V. | F.F.
vierde kwartaal 2026 | 644 | 0.13270000000000001 | 0.1477 | - | 444 | 4° trimestre 2026 | 644 | 0.13270000000000001 | 0.1477 | - | 444
eerste kwartaal 2027 | 644 | 0.13270000000000001 | 0.1477 | 384 | 444 | 1° trimestre 2027 | 644 | 0.13270000000000001 | 0.1477 | 384 | 444
Werkgeverscategorie | 026 | Catégorie employeur | 026
Arbeiders/Bedienden | Ouvriers/Employés
ff x µ (c) | Basis 20+ | Basis 20- | ff x µ (c) nw intreder | ff x µ (c) [-25] | ff x µ (c) | Base 20+ | Base 20- | ff x µ (c) nouv entrée | ff x µ (c) [-25]
S.F. / S.F. 201 | F.S. / F.S. 201
```

### pc124-stamps-cao-binding-2014-04-28 p-f9b1e9865fdddb8948c9df9f (context by lk-a152829a-8c45-46fc-bb89-cc7000f202b0)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 28 april 2014.
FILIP
Van Koningswege :
De Minister van Werk,
Mevr. M. DE CONINCK
_______
Nota
(1) Verwijzing naar het Belgisch Staatsblad :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Bijlage
Paritair Comité voor het bouwbedrijf
Collectieve arbeidsovereenkomst van 12 september 2013
Toekenning van getrouwheidszegels en weerverletzegels (Overeenkomst geregistreerd op 11 oktober 2013 onder het nummer 117345/CO/124)
HOOFDSTUK I. - Toepassingsgebied
```

### pc124-stamps-cao-binding-2014-04-28 p-31707deff862c801a993673a (cited by lk-a152829a-8c45-46fc-bb89-cc7000f202b0)

```text
Artikel 1. § 1. Deze collectieve arbeidsovereenkomst is van toepassing op de werkgevers en de arbeiders van de ondernemingen die onder de bevoegdheid van het Paritair Comité voor het bouwbedrijf ressorteren.
Onder "arbeiders" wordt verstaan : de arbeiders en de arbeidsters.
Deze overeenkomst is eveneens van toepassing op de uitzendkrachten tewerkgesteld bij een onderneming bedoeld in het 1e lid, en op het uitzendkantoor dat hen ter beschikking stelt.
In overeenstemming met de bepaling van artikel 12 van de wet van 24 juli 1987 betreffende de tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van gebruikers, is deze overeenkomst eveneens van toepassing op de uitzendkrachten tewerkgesteld bij een onderneming bedoeld in het 1e lid, en op het uitzendkantoor dat hen ter beschikking stelt.
Deze collectieve arbeidsovereenkomst is niet van toepassing op de tewerkstellingen van personen met een arbeidsovereenkomst voor studenten, bedoeld in titel VII van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten.
```

### pc124-stamps-cao-binding-2014-04-28 p-cbbfd004b1bb9fd6d0c72915 (context by lk-a152829a-8c45-46fc-bb89-cc7000f202b0)

```text
§ 2. In overeenstemming met artikel 5 van de wet van 5 maart 2002 tot omzetting van een Richtlijn 96/71/EG van het Europees Parlement en de Raad van 16 december 1996 betreffende de terbeschikkingstelling van werknemers met het oog op het verrichten van diensten, en tot invoering van een vereenvoudigd stelsel betreffende het bijhouden van sociale documenten door ondernemingen die in België werknemers ter beschikking stellen, maken de getrouwheidszegels en weerverletzegels bedoeld bij deze overeenkomst deel uit van de arbeids- en loonvoorwaarden na te leven door een buitenlandse werkgever die in België gedetacheerde werknemers tewerkstelt en wiens activiteit onder de bevoegdheid van het Paritair Comité voor het bouwbedrijf ressorteert.
De bepalingen van deze overeenkomst over de betaling van de bijdragen en de uitgifte en de valorisatie van de zegels zijn evenwel niet van toepassing op de buitenlandse werkgever gevestigd in één van de lidstaten van de Europese Unie, en op de arbeiders die zij tijdelijk in de periode van tewerkstelling in België reeds voordelen genieten, die vergelijkbaar zijn met de weerverlet- en de getrouwheidszegels in toepassing van de regelingen waaraan hun werkgever in zijn land van vestiging is onderworpen.
De buitenlandse werkgever is gehouden zich in te schrijven bij het in artikel 6 bepaalde inningsorganisme via het aanmeldingsformulier beschikbaar op de Limosa-website (rubriek "andere verplichtingen waaraan moet voldaan worden") of te verkrijgen bij het voormelde inningsorganisme. De werkgever duidt in het formulier aan of een vergelijkbare regeling al dan niet van toepassing is. Hij bezorgt, in voorkomend geval, alle nodige inlichtingen aan het voormelde inningsorganisme.
Wanneer de buitenlandse werkgevers een vergelijkbare regeling inroept, beoordeelt het voormelde inningsorganisme of die regeling aan niet vergelijkbaar is. Het deelt zijn bevindingen mee aan de buitenlandse werkgever die slechts gelden onder voorbehoud dat de Inspectie Toezicht Sociale Wetten geen vaststelling doet waaruit zou blijken dat zijn arbeiders niet het voordeel ontvangen waarop zij recht hebben.
HOOFDSTUK II. - Bijdragen bestemd voor de toekenning van zegels
```

### pc124-stamps-cao-binding-2014-04-28 p-3225c4af9b6ef6a930554311 (context by lk-a152829a-8c45-46fc-bb89-cc7000f202b0)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
28 APRIL 2014. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 12 september 2013, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de toekenning van getrouwheidszegels en weerverletzegels (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### pc124-stamps-cao-binding-2014-04-28 p-e95e3a7d1f0bdd36b33230ed (cited by lk-a152829a-8c45-46fc-bb89-cc7000f202b0)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 12 september 2013, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de toekenning van getrouwheidszegels en weerverletzegels.
```

### pc124-stamps-cao-binding-2014-04-28 p-5eb2f120467431459045c8c6 (cited by lk-a152829a-8c45-46fc-bb89-cc7000f202b0)

```text
Art. 2. De in artikel 1 bedoelde ondernemingen en uitzendkantoren zijn het "Fonds voor bestaanszekerheid van de werklieden uit het bouwbedrijf" een globale bijdrage van 9,12 pct. verschuldigd, waarvan 9 pct. bestemd is voor de toekenning van getrouwheidszegels aan hun arbeiders en 0,12 pct. om de beheerskosten te dekken.
```

### pc124-stamps-cao-binding-2014-04-28 p-7c7d6cfbf113ba5f296173bb (cited by lk-a152829a-8c45-46fc-bb89-cc7000f202b0)

```text
Art. 3. De ondernemingen die bevoegd zijn onder artikel 1, 1e lid, en die gerangschikt zijn in de categorie A, kengetal-bouw 024 of in de categorie B, kengetal-bouw 054, overeenkomstig artikel 5, 1° en 2° van de collectieve arbeidsovereenkomst van 5 juli 2001 tot vaststelling van het bedrag van de bijdrage aan het "Fonds voor bestaanszekerheid van de werklieden uit het bouwbedrijf", zijn aan dit fonds bovendien een bijdrage verschuldigd van 2,10 pct, waarvan 2 pct. bestemd is voor de toekenning van de weerverletzegels aan hun arbeiders en 0,10 pct. om de beheerskosten te dekken.
Deze bijdrage is ook verschuldigd door de uitzendkantoren voor de arbeiders die zij ter beschikking stellen van gebruikers die gerangschikt zijn in de categorie A, kengetal-bouw 024 of in de categorie B, kengetal-bouw 054, overeenkomstig artikel 5, 1° en 2° van de collectieve arbeidsovereenkomst van 5 juli 2001 tot vaststelling van het bedrag van de bijdrage aan het "Fonds voor bestaanszekerheid van de werklieden uit het bouwbedrijf".
```

### pc124-stamps-cao-binding-2014-04-28 p-f06f5131033f6a84e4ac64cf (context by lk-a152829a-8c45-46fc-bb89-cc7000f202b0)

```text
Art. 4. § 1. De in artikel 2 en 3 bedoelde bijdragen worden berekend op de brutobezoldiging aan 100 pct. van de arbeiders en uitzendkrachten vermeld op de driemaandelijkse DMFA-aangifte.
De gegevens uit de DMFA-aangiften worden voor het "Fonds voor bestaanszekerheid van de werklieden uit het bouwbedrijf" opgehaald via de Kruispuntbank van de Sociale Zekerheid aan het in artikel 6 bedoelde inningsorganisme bezorgd.
De wijzigingen van deze gegevens die een vermindering van de brutobezoldigingen tot gevolg hebben worden niet meer in aanmerking genomen, noch voor de berekening van de verschuldigde bijdragen, noch voor de berekening van de waarde van de weerverletzegel of de getrouwheidszegel, wanneer deze wijzigingen pas beschikbaar zijn op het ogenblik dat het in artikel 6 bedoelde inningsorganisme, met betrekking tot het kwartaal waarop de wijziging betrekking heeft, hetzij de weerverletzegel, hetzij de getrouwheidszegel al uitgegeven heeft.
```

### pc124-cao-2006-02-09-fbz-contribution-binding-royal-decree-2006-08-05 p-1c03b2465496a3f867e6b7fd (context by lk-a152829a-8c45-46fc-bb89-cc7000f202b0)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing op Article 1er. La présente convention collective de travail est applicable
de ondernemingen die onder het Paritair Comité voor het bouwbedrijf aux employeurs des entreprises ressortissant à la Commission paritaire
ressorteren en op de arbeiders die zij tewerkstellen, alsook op de de la construction et aux ouvriers qu’ils occupent, ainsi qu’aux agences
uitzendkantoren voor de arbeiders die zij ter beschikking stellen van de d’intérim qui mettent des intérimaires à la disposition des entreprises
bouwbedrijven. de construction.
Ze heeft tot doel de berekeningswijze van de forfaitaire bijdrage, Elle a pour but de modifier le mode de calcul de la cotisation
bepaald in artikel 3 van de collectieve arbeidsovereenkomst van forfaitaire, défini par l’article 3 de la convention collective de travail du
3 juni 2004 tot vaststelling van de forfaitaire bijdrage aan het ″Fonds 3 juin 2004 fixant la cotisation forfaitaire due au ″Fonds de sécurité
voor bestaanszekerheid van de werklieden uit het bouwbedrijf″ te d’existence des ouvriers de la construction″.
wijzigen.
Ze stelt eveneens in uitvoering van artikel 4 van vermelde collectieve Elle fixe également, en exécution de l’article 4 de la convention
arbeidsovereenkomst van 3 juni 2004, het kwartaalbedrag vast van de collective de travail du 3 juin 2004 précitée, le montant trimestriel de la
forfaitaire bijdrage aan het ″Fonds voor bestaanszekerheid van de cotisation forfaitaire due au ″Fonds de sécurité d’existence des ouvriers
werklieden uit het bouwbedrijf″ voor het 2e, 3e, en 4e kwartaal de la construction″ pour les 2e, 3e et 4e trimestres de 2006.
van 2006.
```

### pc124-cao-2006-02-09-fbz-contribution-binding-royal-decree-2006-08-05 p-54a45c9dc22841b49021946f (cited by lk-a152829a-8c45-46fc-bb89-cc7000f202b0)

```text
Art. 2. Artikel 3 van de collectieve arbeidsovereenkomst van Art. 2. L’article 3 de la convention collective de travail du 3 juin 2004
3 juni 2004 tot vaststelling van de forfaitaire bijdrage aan het ″Fonds fixant la cotisation forfaitaire due au ″Fonds de sécurité d’existence des
voor bestaanszekerheid van de werklieden uit het bouwbedrijf″ wordt ouvriers de la construction″ est remplacé par les dispositions suivantes :
vervangen door de volgende bepalingen :
″De verschuldigde bijdrage wordt voor het geheel van de tewerk- ″La cotisation due est calculée pour l’ensemble des occupations, au
stellingen, in de zin van artikel 2, 1o, van het koninklijk besluit van sens de l’article 2, 1o, de l’arrêté royal du 16 mai 2003 pris en exécution
16 mei 2003 tot uitvoering van hoofdstuk VII van titel IV van de du chapitre VII du titre IV de la loi-programme du 24 décembre 2002 (I),
programmawet van 24 november 2002 (I), betreffende de harmonise- visant à harmoniser et à simplifier les régimes de réductions de
ring en vereenvoudiging van de regelingen inzake verminderingen van cotisations de sécurité sociale, dont la catégorie d’employeur est égale
de sociale zekerheidsbijdragen, waarvoor de werkgeverscategorie à 024, 026, 044, 054, 224, 226, 244 ou 254 et à l’exception des occupations
gelijk is aan 024, 026, 044, 054, 224, 226, 244 of 254 en met uitzondering pour lesquelles la caractéristique ″type de contrat d’apprentissage″
van de tewerkstellingen waarvoor het kenmerk ″type leercontract″ is est mentionnée, comme suit :
aangeduid, als volgt berekend :
F x u (c) F x u (c)
waarbij : dont :
- F = het kwartaalbedrag van de forfaitaire bijdrage bedoeld in - F = le montant trimestriel de la cotisation forfaitaire, visé à l’article 4
```

### pc124-cao-2006-02-09-fbz-contribution-binding-royal-decree-2006-08-05 p-afa9a84d7aecffce3f4adb75 (context by lk-a152829a-8c45-46fc-bb89-cc7000f202b0)

```text
artikel 4 van deze overeenkomst; de la présente convention;
- u = de prestatiebreuk bedoeld in artikel 2, 2o, van het koninklijk - u = la fraction des prestations visée à l’article 2, 2o, de l’arrêté royal
besluit van 16 mei 2003 tot uitvoering van hoofdstuk VII van titel IV du 16 mai 2003 pris en exécution du chapitre VII du titre IV de la
van de programmawet van 24 december 2002 (I), betreffende de loi-programme du 24 décembre 2002 (I), visant à harmoniser et à
harmonisering en vereenvoudiging van de regelingen inzake vermin- simplifier les régimes de réductions de cotisations de sécurité sociale;
deringen van de sociale zekerheidsbijdragen;
- u (c) = de som, per werkgeverscategorie, van alle tewerkstellingen - u (c) = la somme, par catégorie d’employeur, de toutes les
bedoeld in dit artikel u (c) kan niet groter zijn dan 1. occupations visées au présent article, u (c) ne peut être supérieure à 1.
In afwijking echter op de bepalingen van voormeld artikel 2, 2o, van Toutefois, par dérogation aux dispositions de l’article 2, 2o, de l’arrêté
het koninklijk besluit van 16 mei 2003, worden voor de berekening van royal du 16 mai 2003 précité, les formules pour le calcul de la fraction
de forfaitaire bijdrage de formules voor de berekening van de des prestations ″u″ sont, pour le calcul de la cotisation forfaitaire,
prestatiebreuk ″u″ als volgt aangepast : adaptées comme suit :
- voor de tewerkstellingen die uitsluitend in dagen worden aange- - pour les occupations qui sont exclusivement déclarées en jours, le
geven, wordt de factor ″X″ in de formule voor de berekening van de facteur ″X″ de la formule pour le calcul de la fraction des prestations
prestatiebreuk ″u″ verhoogd met alle andere dagen aangegeven als ″u″, est augmenté de tous les autres jours déclarés comme données
prestatiegegeven in de DmfA, met inbegrip van de dagen gedekt door relatives aux prestations dans la DmfA, y compris les jours couverts par
een verbrekingsvergoeding, maar met uitzondering van de dagen die une indemnité de rupture, mais à l’exception des jours déclarés,
in overeenstemming met de codificatie van de arbeidstijdgegevens conformément à la codification des données de temps de travail sous
worden aangegeven onder de codes 10 (gewaarborgd loon 2e week en les codes 10 (rémunération garantie 2e semaine et autres), 11 (incapacité
47394 BELGISCH STAATSBLAD — 18.09.2006 − Ed. 2 — MONITEUR BELGE
```

### pc124-cao-2006-02-09-fbz-contribution-binding-royal-decree-2006-08-05 p-3298a2af99686c98c6c4200a (context by lk-a152829a-8c45-46fc-bb89-cc7000f202b0)

```text
artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf; Vu la demande de la Commission paritaire de la construction;
Op de voordracht van Onze Minister van Werk, Sur la proposition de Notre Ministre de l’Emploi,
Hebben Wij besloten en besluiten Wij : Nous avons arrêté et arrêtons :
```

### pc124-cao-2006-02-09-fbz-contribution-binding-royal-decree-2006-08-05 p-8206f6ad6663c1d3fcea4358 (cited by lk-a152829a-8c45-46fc-bb89-cc7000f202b0)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage Article 1er. Est rendue obligatoire la convention collective de travail
overgenomen collectieve arbeidsovereenkomst van 9 februari 2006, du 9 février 2006, reprise en annexe, conclue au sein de la Commission
gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van paritaire de la construction, modifiant la convention collective de
de collectieve arbeidsovereenkomst van 3 juni 2004 tot vaststelling van travail du 3 juin 2004 fixant la cotisation forfaitaire due au ″Fonds
de forfaitaire bijdrage aan het ″Fonds voor bestaanszekerheid van de de sécurité d’existence des ouvriers de la construction″.
werklieden uit het bouwbedrijf″.
BELGISCH STAATSBLAD — 18.09.2006 − Ed. 2 — MONITEUR BELGE 47393
```

### pc124-cao-2006-02-09-fbz-contribution-binding-royal-decree-2006-08-05 p-91bac9621be7294ddc7e3267 (context by lk-a152829a-8c45-46fc-bb89-cc7000f202b0)

```text
Art. 2. Onze Minister van Werk is belast met de uitvoering van dit Art. 2. Notre Ministre de l’Emploi est chargé de l’exécution du
besluit. présent arrêté.
Gegeven te Brussel, 5 augustus 2006. Donné à Bruxelles, le 5 août 2006.
ALBERT ALBERT
Van Koningswege : Par le Roi :
De Minister van Werk, Le Ministre de l’Emploi,
P. VANVELTHOVEN P. VANVELTHOVEN
Nota Note
(1) Verwijzing naar het Belgisch Staatsblad : (1) Référence au Moniteur belge :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969. Loi du 5 décembre 1968, Moniteur belge du 15 janvier 1969.
Bijlage Annexe
Paritair Comité voor het bouwbedrijf Commission paritaire de la construction
Collectieve arbeidsovereenkomst van 9 februari 2006 Convention collective de travail du 9 février 2006
Wijziging van de collectieve arbeidsovereenkomst van 3 juni 2004 tot Modification de la convention collective de travail du 3 juin 2004 fixant
vaststelling van de forfaitaire bijdrage aan het ″Fonds voor bestaans- la cotisation forfaitaire due au ″Fonds de sécurité d’existence des
zekerheid van de werklieden uit het bouwbedrijf″ (Overeenkomst ouvriers de la construction″ (Convention enregistrée le 7 mars 2006
geregistreerd op 7 maart 2006 onder het nummer 78902/CO/124) sous le numéro 78902/CO/124)
```

### pc124-stamps-cao-binding-2019-06-23 p-2ecbccdeb1170620c0bd7927 (context by lk-a152829a-8c45-46fc-bb89-cc7000f202b0)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing op de werkgevers en de arbeiders van de ondernemingen die behoren tot het Paritair Comité voor het bouwbedrijf.
Onder "arbeiders" wordt verstaan : de arbeiders en de arbeidsters.
Deze collectieve arbeidsovereenkomst heeft tot doel de collectieve arbeidsovereenkomst van 12 september 2013 betreffende de toekenning van getrouwheidszegels en weerverletzegels (registratienummer : 117345/CO/124) te wijzigen ten einde te bepalen dat buitenlandse werkgevers door het verrichten van de Limosa-aangifte automatisch voldoen aan hun inschrijvingsplicht bij PDOK.
HOOFDSTUK II. - Wijzigende bepaling
```

### pc124-stamps-cao-binding-2019-06-23 p-ab1a72d8fbd8ce333f618f10 (cited by lk-a152829a-8c45-46fc-bb89-cc7000f202b0)

```text
Art. 2. Artikel 1, § 2 van de voormelde collectieve arbeidsovereenkomst van 12 september 2013 wordt vervangen door de volgende bepalingen :
" § 2. In overeenstemming met artikel 5 van de wet van 5 maart 2002 tot omzetting van de richtlijn 96/71/EG van het Europees Parlement en de Raad van 16 december 1996 betreffende de terbeschikkingstelling van werknemers met het oog op het verrichten van diensten en tot invoering van een vereenvoudigd stelsel betreffende het bijhouden van sociale documenten door ondernemingen die in België werknemers ter beschikking stellen, maken de getrouwheidszegels en weerverletzegels bedoeld bij deze overeenkomst deel uit van de arbeids- en loonvoorwaarden na te leven door een buitenlandse werkgever die in België gedetacheerde werknemers tewerkstelt en wiens activiteit onder de bevoegdheid van het Paritair Comité voor het bouwbedrijf ressorteert.
De bepalingen van deze overeenkomst over de betaling van de bijdragen en de uitgifte en de valorisatie van de getrouwheidszegels zijn evenwel niet van toepassing op de buitenlandse werkgever gevestigd in één van de Lidstaten van de Europese Unie en op de arbeiders die zij tijdelijk in België tewerkstellen, wanneer deze arbeiders, voor de periode van tewerkstelling in België, reeds voordelen genieten, die vergelijkbaar zijn met de getrouwheidszegels.
Een vergelijkbare regeling aan de getrouwheidszegels houdt in dat de werkgever, in toepassing van de regelingen van kracht in zijn land, verplicht is om bovenop het normale loon een premie te betalen (eindejaarspremie, kerstpremie of 13de maand). Gewoonlijk gaat het om een premie die jaarlijks wordt toegekend en waarvan het bedrag ongeveer overeenstemt met een maandwedde. Niet bedoeld zijn vergoedingen met betrekking tot de jaarlijkse vakantie van de werknemer en detacheringsvergoedingen.
De bepalingen van deze overeenkomst over de betaling van de bijdragen en de uitgifte en de valorisatie van de weerverletzegels zijn niet van toepassing op buitenlandse werkgevers en op de arbeiders die zij tijdelijk in België tewerkstellen. De buitenlandse werkgever blijft wel gehouden de algemene Belgische wettelijke bepalingen die de toekenning van een volledig gewaarborgd dagloon garanderen bij onderbreking van de arbeidsdag wegens weerverlet te respecteren.".
```

### pc124-stamps-cao-binding-2019-06-23 p-257c643c8b6e1dc4a214595e (context by lk-a152829a-8c45-46fc-bb89-cc7000f202b0)

```text
Art. 3. Artikel 1 van de voormelde collectieve arbeidsovereenkomst van 12 september 2013 wordt aangevuld met een § 3 die als volgt luidt :
"Een buitenlandse werkgever is gehouden zich in te schrijven bij het in artikel 6 bedoelde inningsorganisme.
Een buitenlandse werkgever voldoet automatisch aan voormelde verplichting door het verrichten van de Limosa-aangifte, in toepassing van hoofdstuk 8 van titel IV van de programmawet (I) van 27 december 2006, waarin "bouw" is aangeduid als aard van de diensten verricht in het kader van de detachering in België en de vraag beantwoord is of aan de arbeider een premie betaald wordt die vergelijkbaar is met het in deze collectieve arbeidsovereenkomst bedoelde voordeel van de getrouwheidszegel.
Wanneer een buitenlandse werkgever een vergelijkbare regeling inroept, beoordeelt het voormelde inningsorganisme of die regeling al dan niet vergelijkbaar is overeenkomstig het voorgaande lid en deelt zijn bevindingen mee aan de buitenlandse werkgever. In voorkomend geval bezorgt de buitenlandse werkgever aan het voormelde inningsorganisme, op verzoek van deze laatste, de nodige bijkomende inlichtingen.
De bevinding van het voormelde inningsorganisme dat de bepalingen van deze overeenkomst over de betaling van de bijdragen en de uitgifte en de valorisatie van de getrouwheidszegels niet van toepassing zijn op een buitenlandse werkgever, geldt slechts onder voorbehoud dat de Inspectie Toezicht Sociale Wetten geen vaststellingen doet waaruit zou blijken dat die buitenlandse werkgever toch geen vergelijkbare premie betaalt.".
HOOFDSTUK III. - Geldigheidsduur
```

### pc124-stamps-cao-binding-2019-06-23 p-12025d501fb8151fe7cfe714 (context by lk-a152829a-8c45-46fc-bb89-cc7000f202b0)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
23 JUNI 2019. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 14 februari 2019, gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van de collectieve arbeidsovereenkomst van 12 september 2013 betreffende de toekenning van getrouwheidszegels en weerverletzegels (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### pc124-stamps-cao-binding-2019-06-23 p-c2837441aa5b614180ada3f4 (cited by lk-a152829a-8c45-46fc-bb89-cc7000f202b0)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 14 februari 2019, gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van de collectieve arbeidsovereenkomst van 12 september 2013 betreffende de toekenning van getrouwheidszegels en weerverletzegels.
```

### pc124-stamps-cao-binding-2019-06-23 p-f46e3b0039289c694e3cc7de (context by lk-a152829a-8c45-46fc-bb89-cc7000f202b0)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 23 juni 2019.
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
Collectieve arbeidsovereenkomst van 14 februari 2019
Wijziging van de collectieve arbeidsovereenkomst van 12 september 2013 betreffende de toekenning van getrouwheidszegels en weerverletzegels (Overeenkomst geregistreerd op 22 maart 2019 onder het nummer 151099/CO/124)
HOOFDSTUK I. - Toepassingsgebied
```

### pc124-stamps-cao-binding-2019-06-23 p-817354f82bc777940b4e16b2 (cited by lk-a152829a-8c45-46fc-bb89-cc7000f202b0)

```text
Art. 4. Deze collectieve arbeidsovereenkomst treedt in werking op 1 januari 2019.
Zij heeft dezelfde geldigheidsduur en opzegmodaliteiten als de voormelde collectieve arbeidsovereenkomst van 12 september 2013 die zij wijzigt.
Gezien om te worden gevoegd bij het koninklijk besluit van 23 juni 2019.
De Minister van Werk,
K. PEETERS
```

### pc124-stamps-cao-binding-2019-06-23 p-0471cc1b388e8664578b6ceb (context by lk-a152829a-8c45-46fc-bb89-cc7000f202b0)

```text
Links :
https://www.ejustice.just.fgov.be/cgi/article.pl?language=nl&sum_date=2019-07-11&lg_txt=n&numac_search=2019202458 Link kopiëren
Beeld van het Belgisch Staatsblad (pdf) van 11 juli 2019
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

