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
  "seconds": 14.0,
  "detail": "run by the remote factory executor at 1d62ee97f563589cd1338b58fbf7d3a781420ed3"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 9.0,
  "detail": "run by the remote factory executor at 1d62ee97f563589cd1338b58fbf7d3a781420ed3"
 }
]
```

## lk-1a8ff38e-abec-443a-af85-2af7d5816c8f

- inputSha256: `c30e00d7f00de2af7a8bb956b90d2103599c30f372aa38e79cef828da15d1644`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978-recopy-2026-12/p-ccf359ce17276a7123e1e7a8 (context), employment-contracts-act-1978-recopy-2026-12/p-827086bae4f59c54e076af18 (cited), employment-contracts-act-1978-recopy-2026-12/p-c6be9f3fdc99b1dfdf3f9dd6 (cited), employment-contracts-act-1978-recopy-2026-12/p-7f2844d1873c27e96b83d69e (cited), notice-periods-act-2026-06-03/p-b57cc5ba3d42dee95cfef2d1 (context), notice-periods-act-2026-06-03/p-5924b8ff13a9595089b4c1ac (cited), notice-periods-act-2026-06-03/p-a1c66ca599918dddd4a37320 (context), notice-periods-act-2026-06-03/p-8f6ddfbd2569525680e0a833 (context), notice-periods-act-2026-06-03/p-d3c8f9a36e52ed883cc9a477 (cited), notice-periods-act-2026-06-03/p-6ed6a3e11f7bc9913bb85ce6 (cited), notice-periods-act-2026-06-03/p-5e2f9c5b1f177cf11446d2bf (context), notice-periods-act-2026-06-03/p-ecd43189223350b647dbfd44 (context), notice-periods-act-2026-06-03/p-230115811614637416317aae (cited), notice-periods-act-2026-06-03/p-1da7cae447e3176d6d4514e5 (cited), unified-status-act-2013-12-26/p-cee909f21de8182fbac08cee (context), unified-status-act-2013-12-26/p-127dbfd51e6ad65aef7922ea (cited), unified-status-act-2013-12-26/p-143605cc87fbda2795384171 (cited), unified-status-act-2013-12-26/p-edf99391c00c44c565054b5d (context), unified-status-act-2013-12-26/p-5c4a9b47f4d1d138bbea1eca (cited), unified-status-act-2013-12-26/p-47141779587a13949be5ac3f (context), unified-status-act-2013-12-26/p-259cbe16b268befac66c9bd3 (context), unified-status-act-2013-12-26/p-121cac168b882ef0e255ed53 (cited), unified-status-act-2013-12-26/p-685c522352731d4143c80b7f (cited), unified-status-act-2013-12-26/p-4d493570f69d3307b88bc988 (cited), unified-status-act-2013-12-26/p-550aad9ed9b25c6984267dea (context), economic-growth-social-cohesion-act-2018-03-26/p-05a8188a9f5958e25e091162 (context), economic-growth-social-cohesion-act-2018-03-26/p-32fa47e567caad6a41a17bc4 (cited), economic-growth-social-cohesion-act-2018-03-26/p-6bee939b0777ada28605c66b (cited), economic-growth-social-cohesion-act-2018-03-26/p-8a3a8d9bc83da0e0a96e7d51 (cited), economic-growth-social-cohesion-act-2018-03-26/p-eb95eb4300233878edb21057 (context), economic-growth-social-cohesion-act-2018-03-26/p-9c1dd34612dd5edbcf79a246 (context), economic-growth-social-cohesion-act-2018-03-26/p-6b5533515547a569f75a1064 (cited), economic-growth-social-cohesion-act-2018-03-26/p-9e0a478e383b35ce0a15cdba (context), employment-contracts-act-1978-recopy-2026-12/p-8442325fe3c77869af4cc4c3 (cited), employment-contracts-act-1978-recopy-2026-12/p-1d53243d974bb86b9828ef47 (cited), employment-contracts-act-1978-recopy-2026-12/p-e095f834432d080527937f37 (cited), employment-contracts-act-1978-recopy-2026-12/p-60251dea6eca9b9e343c279f (context), employment-contracts-act-1978-recopy-2026-12/p-012fed62ddf71e1f665977e8 (cited), employment-contracts-act-1978-recopy-2026-12/p-8c9e292b3e7c36c11e5e7fd9 (context), employment-contracts-act-1978-recopy-2026-12/p-21e4c127deca6a76388d5d3a (cited), employment-contracts-act-1978-recopy-2026-12/p-4193835a7f64c2751dff64d4 (context), employment-contracts-act-1978-recopy-2026-12/p-4d3e2d9035b659d357c9bc1a (cited), employment-contracts-act-1978-recopy-2026-12/p-4dd0280a6e1553a5699fcdd1 (context), employment-contracts-act-1978-recopy-2026-12/p-a6120d8e02f04f2b12b849f6 (cited), employment-contracts-act-1978-recopy-2026-12/p-638bf1e82e5e03cc312039c9 (cited), employment-contracts-act-1978-recopy-2026-12/p-90c710bf01982876c4d3850a (context), employment-contracts-act-1978-recopy-2026-12/p-4ae8aa2a281314333f6f349f (context), employment-contracts-act-1978-recopy-2026-12/p-f15a9a60a7cea4e37ef7aab0 (context), employment-contracts-act-1978-recopy-2026-12/p-e0939b533a03a3e41ab1caf9 (cited), employment-contracts-act-1978-recopy-2026-12/p-3f8f1312406a9590e3564e0a (context), employment-contracts-act-1978-recopy-2026-12/p-ff344a3bcaea2f28763e27e1 (context), employment-contracts-act-1978-recopy-2026-12/p-0fba22ef30c84a2e4765b228 (cited), employment-contracts-act-1978-recopy-2026-12/p-dffcaf1c169ee4f877187075 (context), employment-contracts-act-1978-recopy-2026-12/p-3222154e907f934a806f2c01 (context), employment-contracts-act-1978-recopy-2026-12/p-7143b5e61767c963e7b0c3c5 (cited), employment-contracts-act-1978-recopy-2026-12/p-5cbcce2ebe8773570a1f2e73 (context), unified-status-act-2013-12-26/p-e6b33f8f336cd7bb5baa80f7 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1a8ff38e-abec-443a-af85-2af7d5816c8f","kind":"threshold","title":"Statutory notice periods by seniority (employer and employee notice; not for student contracts, see the exceptions), capped at 52 weeks for contracts starting from 1 June 2026","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-827086bae4f59c54e076af18","quote":"Wanneer de opzegging wordt gegeven door de werkgever, wordt de opzeggingstermijn vastgesteld op:"},{"id":"e2","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-827086bae4f59c54e076af18","quote":"- vijftien weken wat de werknemers betreft die tussen vier jaar en minder dan vijf jaar"},{"id":"e3","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-827086bae4f59c54e076af18","quote":"wordt de opzeggingstermijn verder opgebouwd met drie weken per begonnen jaar"},{"id":"e4","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-827086bae4f59c54e076af18","quote":"bedraagt de opzeggingstermijn voor werknemers met zeventien jaar of meer"},{"id":"e5","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-827086bae4f59c54e076af18","quote":"52 weken en wordt hij niet meer verder opgebouwd."},{"id":"e6","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-827086bae4f59c54e076af18","quote":"Wanneer de opzegging wordt gegeven door de werknemer, wordt de opzeggingstermijn vastgesteld op:"},{"id":"e7","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-c6be9f3fdc99b1dfdf3f9dd6","quote":"(3)<W 2026-05-18/10, art. 24, 119; Inwerkingtreding : 01-06-2026>"},{"id":"e8","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-c6be9f3fdc99b1dfdf3f9dd6","quote":"(4)<W 2026-06-03/04, art. 2, 120; Inwerkingtreding : 01-08-2026>"},{"id":"e9","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-c6be9f3fdc99b1dfdf3f9dd6","quote":"(5)<W 2026-06-03/04, art. 3, 120; Inwerkingtreding : 01-08-2026>"},{"id":"e10","sourceId":"notice-periods-act-2026-06-03","passageId":"p-5924b8ff13a9595089b4c1ac","quote":"Publicatie: 15 juni 2026"},{"id":"e11","sourceId":"notice-periods-act-2026-06-03","passageId":"p-5924b8ff13a9595089b4c1ac","quote":"Inwerkingtreding : 1 augustus 2026"},{"id":"e12","sourceId":"notice-periods-act-2026-06-03","passageId":"p-d3c8f9a36e52ed883cc9a477","quote":"De opzeggingstermijnen die ingevolge de door deze wet voorziene wijzigingen gelden wanneer de werknemer minder dan zes maanden"},{"id":"e13","sourceId":"notice-periods-act-2026-06-03","passageId":"p-d3c8f9a36e52ed883cc9a477","quote":"zijn slechts van toepassing op de arbeidsovereenkomsten, waarvan de uitvoering, zoals overeengekomen door de werkgever en de werknemer, aanvangt vanaf de datum van inwerkingtreding van deze wet."},{"id":"e14","sourceId":"notice-periods-act-2026-06-03","passageId":"p-6ed6a3e11f7bc9913bb85ce6","quote":"Deze wet treedt in werking op de eerste dag van de tweede maand die volgt op de bekendmaking van deze wet in het Belgisch Staatsblad."},{"id":"e15","sourceId":"notice-periods-act-2026-06-03","passageId":"p-230115811614637416317aae","quote":"ingevoegd bij de wet van 26 december 2013 en vervangen bij de wet van 26 maart 2018, wordt vervangen als volgt:"},{"id":"e16","sourceId":"notice-periods-act-2026-06-03","passageId":"p-1da7cae447e3176d6d4514e5","quote":"ingevoegd bij de wet van 26 december 2013, wordt vervangen als volgt:"},{"id":"e17","sourceId":"unified-status-act-2013-12-26","passageId":"p-127dbfd51e6ad65aef7922ea","quote":"- twee weken wat de werknemers betreft die minder dan drie maanden"},{"id":"e18","sourceId":"unified-status-act-2013-12-26","passageId":"p-127dbfd51e6ad65aef7922ea","quote":"- vier weken wat de werknemers betreft die tussen drie maanden en minder dan zes maanden"},{"id":"e19","sourceId":"unified-status-act-2013-12-26","passageId":"p-127dbfd51e6ad65aef7922ea","quote":"- twee weken wat de werknemers betreft die tussen drie maanden en minder dan zes maanden"},{"id":"e20","sourceId":"unified-status-act-2013-12-26","passageId":"p-5c4a9b47f4d1d138bbea1eca","quote":"Deze wet treedt in werking op 1 januari 2014, met uitzondering van artikel 96"},{"id":"e21","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-c6be9f3fdc99b1dfdf3f9dd6","quote":"(2)<W 2018-03-26/01, art. 2, 087; Inwerkingtreding : 01-05-2018>"},{"id":"e22","sourceId":"unified-status-act-2013-12-26","passageId":"p-121cac168b882ef0e255ed53","quote":"wordt vastgesteld door de twee termijnen die berekend worden zoals respectievelijk bepaald in de artikelen 68 en 69, op te tellen."},{"id":"e23","sourceId":"unified-status-act-2013-12-26","passageId":"p-685c522352731d4143c80b7f","quote":"Het eerste deel wordt berekend in functie van de ononderbroken dienstanci"},{"id":"e24","sourceId":"unified-status-act-2013-12-26","passageId":"p-685c522352731d4143c80b7f","quote":"Die termijn wordt vastgesteld op basis van de wettelijke, reglementaire en conventionele regels die gelden op 31 december 2013 en die van toepassing zijn in geval van opzegging ter kennis gebracht op deze datum."},{"id":"e25","sourceId":"unified-status-act-2013-12-26","passageId":"p-4d493570f69d3307b88bc988","quote":"De termijn wordt vastgesteld volgens de wettelijke of reglementaire regels die gelden op het ogenblik van de kennisgeving van de opzegging."},{"id":"e26","sourceId":"economic-growth-social-cohesion-act-2018-03-26","passageId":"p-32fa47e567caad6a41a17bc4","quote":"Art. 2. Artikel 37/2, § 1, eerste lid, van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, ingevoegd bij de wet van 26 december 2013, wordt vervangen als volgt :"},{"id":"e27","sourceId":"economic-growth-social-cohesion-act-2018-03-26","passageId":"p-32fa47e567caad6a41a17bc4","quote":"- een week wat de werknemers betreft die minder dan drie maanden anciënniteit tellen;"},{"id":"e28","sourceId":"economic-growth-social-cohesion-act-2018-03-26","passageId":"p-32fa47e567caad6a41a17bc4","quote":"- drie weken wat de werknemers betreft die tussen drie maanden en minder dan vier maanden anciënniteit tellen;"},{"id":"e29","sourceId":"economic-growth-social-cohesion-act-2018-03-26","passageId":"p-32fa47e567caad6a41a17bc4","quote":"- vier weken wat de werknemers betreft die tussen vier maanden en minder dan vijf maanden anciënniteit tellen;"},{"id":"e30","sourceId":"economic-growth-social-cohesion-act-2018-03-26","passageId":"p-32fa47e567caad6a41a17bc4","quote":"- vijf weken wat de werknemers betreft die tussen vijf maanden en minder dan zes maanden anciënniteit tellen;"},{"id":"e31","sourceId":"economic-growth-social-cohesion-act-2018-03-26","passageId":"p-32fa47e567caad6a41a17bc4","quote":"- zes weken wat de werknemers betreft die tussen zes maanden en minder dan negen maanden anciënniteit tellen;"},{"id":"e32","sourceId":"economic-growth-social-cohesion-act-2018-03-26","passageId":"p-6bee939b0777ada28605c66b","quote":"Art. 3. De opzeggingen betekend vóór de inwerkingtreding van deze afdeling blijven al hun gevolgen behouden."},{"id":"e33","sourceId":"economic-growth-social-cohesion-act-2018-03-26","passageId":"p-8a3a8d9bc83da0e0a96e7d51","quote":"Art. 4. Deze afdeling treedt in werking op de eerste dag van de tweede maand die volgt op die waarin deze wet is bekendgemaakt in het Belgisch Staatsblad."},{"id":"e34","sourceId":"economic-growth-social-cohesion-act-2018-03-26","passageId":"p-6b5533515547a569f75a1064","quote":"Publicatie: 30 maart 2018"},{"id":"e35","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-827086bae4f59c54e076af18","quote":"- zes weken wat de werknemers betreft die tussen zes maanden en minder dan negen maanden"},{"id":"e36","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-827086bae4f59c54e076af18","quote":"- zeven weken wat de werknemers betreft die tussen negen maanden en minder dan twaalf maanden"},{"id":"e37","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-827086bae4f59c54e076af18","quote":"- acht weken wat de werknemers betreft die tussen twaalf maanden en minder dan vijftien maanden"},{"id":"e38","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-827086bae4f59c54e076af18","quote":"- negen weken wat de werknemers betreft die tussen vijftien maanden en minder dan achttien maanden"},{"id":"e39","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-827086bae4f59c54e076af18","quote":"- tien weken wat de werknemers betreft die tussen achttien maanden en minder dan eenentwintig maanden"},{"id":"e40","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-827086bae4f59c54e076af18","quote":"- elf weken wat de werknemers betreft die tussen eenentwintig maanden en minder dan vierentwintig maanden"},{"id":"e41","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-827086bae4f59c54e076af18","quote":"- twaalf weken wat de werknemers betreft die tussen twee jaar en minder dan drie jaar"},{"id":"e42","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-827086bae4f59c54e076af18","quote":"- dertien weken wat de werknemers betreft die tussen drie jaar en minder dan vier jaar"},{"id":"e43","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-827086bae4f59c54e076af18","quote":"wordt de opzeggingstermijn verder opgebouwd met twee weken per begonnen jaar"},{"id":"e44","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-827086bae4f59c54e076af18","quote":"n week wat de werknemers betreft die minder dan zes maanden"},{"id":"e45","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-827086bae4f59c54e076af18","quote":"- drie weken wat de werknemers betreft die tussen zes maanden en minder dan twaalf maanden"},{"id":"e46","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-827086bae4f59c54e076af18","quote":"- vier weken wat de werknemers betreft die tussen twaalf maanden en minder dan achttien maanden"},{"id":"e47","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-827086bae4f59c54e076af18","quote":"- vijf weken wat de werknemers betreft die tussen achttien maanden en minder dan vierentwintig maanden"},{"id":"e48","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-c6be9f3fdc99b1dfdf3f9dd6","quote":"- zes weken wat de werknemers betreft die tussen twee jaar en minder dan vier jaar"},{"id":"e49","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-c6be9f3fdc99b1dfdf3f9dd6","quote":"- zeven weken wat de werknemers betreft die tussen vier jaar en minder dan vijf jaar"},{"id":"e50","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-c6be9f3fdc99b1dfdf3f9dd6","quote":"- negen weken wat de werknemers betreft die tussen vijf jaar en minder dan zes jaar"},{"id":"e51","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-c6be9f3fdc99b1dfdf3f9dd6","quote":"- tien weken wat de werknemers betreft die tussen zes jaar en minder dan zeven jaar"},{"id":"e52","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-c6be9f3fdc99b1dfdf3f9dd6","quote":"- twaalf weken wat de werknemers betreft die tussen zeven jaar en minder dan acht jaar"},{"id":"e53","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-c6be9f3fdc99b1dfdf3f9dd6","quote":"- dertien weken wat de werknemers betreft die acht jaar of meer"},{"id":"e54","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-1d53243d974bb86b9828ef47","quote":"Indien het ontslag gegeven wordt om aan de voor onbepaalde tijd gesloten arbeidsovereenkomst een einde te maken vanaf de eerste dag van de maand volgend op de maand waarin de werknemer de wettelijke pensioenleeftijd bereikt, bedraagt de opzeggingstermijn maximaal zesentwintig weken wanneer het ontslag van de werkgever uitgaat."},{"id":"e55","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-1d53243d974bb86b9828ef47","quote":"(1)<Ingevoegd bij W 2013-12-26/08, art. 7, 080; Inwerkingtreding : 01-01-2014>"},{"id":"e56","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-e095f834432d080527937f37","quote":"heeft de werknemer het recht de overeenkomst zonder opzegging te"},{"id":"e57","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-e095f834432d080527937f37","quote":"Als de in het artikel 50 bedoelde schorsing"},{"id":"e58","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-e095f834432d080527937f37","quote":"maand overschrijdt, heeft de werknemer hetzelfde recht."},{"id":"e59","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-012fed62ddf71e1f665977e8","quote":"Als de overeenkomst is gesloten voor een bepaalde tijd van minder dan drie maanden of voor een duidelijk omschreven werk waarvan de uitvoering normaal een tewerkstelling van minder dan drie maanden vergt, mag de werkgever, bij arbeidsongeschiktheid wegens ziekte of ongeval die meer dan zeven dagen duurt"},{"id":"e60","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-c6be9f3fdc99b1dfdf3f9dd6","quote":"De werknemer die door zijn werkgever werd ontslagen door middel van een opzeggingstermijn, kan aan de overeenkomst een einde maken mits een verkorte opzeggingstermijn wanneer hij een andere dienstbetrekking heeft gevonden."},{"id":"e61","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-c6be9f3fdc99b1dfdf3f9dd6","quote":"week wat de werknemer betreft die minder dan zes maanden"},{"id":"e62","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-c6be9f3fdc99b1dfdf3f9dd6","quote":"- drie weken wat de werknemer betreft die tussen zes maanden en minder dan een jaar"},{"id":"e63","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-c6be9f3fdc99b1dfdf3f9dd6","quote":"- vier weken wat de werknemer betreft die een jaar of meer"},{"id":"e64","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-c6be9f3fdc99b1dfdf3f9dd6","quote":"(6)<W 2026-06-03/04, art. 4, 120; Inwerkingtreding : 01-08-2026>"},{"id":"e65","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-8442325fe3c77869af4cc4c3","quote":"De opzeggingstermijn die de werknemer moet naleven, wordt verkort tot zeven dagen in het kader van wedertewerkstellingsprogramma's bedoeld in artikel 6,"},{"id":"e66","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-21e4c127deca6a76388d5d3a","quote":"De opzeggingstermijnen worden berekend met inachtneming van de verworven anci"},{"id":"e67","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-21e4c127deca6a76388d5d3a","quote":"wordt verstaan de periode gedurende dewelke de werknemer ononderbroken in dienst is gebleven van dezelfde onderneming."},{"id":"e68","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-21e4c127deca6a76388d5d3a","quote":"Wanneer de opzegging wordt gegeven door de werkgever, komt bovendien de vroegere periode van tewerkstelling, die een werknemer als uitzendkracht heeft verricht bij de werkgever in de hoedanigheid van gebruiker, in aanmerking voor de berekening van de anci"},{"id":"e69","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-21e4c127deca6a76388d5d3a","quote":"voor zover de aanwerving volgt op de periode van uitzendarbeid en de functie uitgeoefend bij de werkgever identiek is aan deze die als uitzendkracht werd uitgeoefend. Elke periode van inactiviteit van zeven dagen of minder geldt als een periode van tewerkstelling als uitzendkracht."},{"id":"e70","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-4d3e2d9035b659d357c9bc1a","quote":"Wanneer de duur van de verbintenis één maand niet overschrijdt, bedraagt de opzeggingstermijn welke door de werkgever moet in acht genomen worden drie dagen en diegene die moet in acht genomen worden door de student één dag. Deze termijnen zijn respectievelijk zeven en drie dagen wanneer de duur van de verbintenis één maand overschrijdt."},{"id":"e71","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-638bf1e82e5e03cc312039c9","quote":"De eerste drie arbeidsdagen worden als proeftijd beschouwd."},{"id":"e72","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-638bf1e82e5e03cc312039c9","quote":"zonder opzegging noch vergoeding"},{"id":"e73","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-a6120d8e02f04f2b12b849f6","quote":"dan gelden voor de werkgever inzake deze overeenkomst dezelfde voorwaarden als voor de arbeidsovereenkomst voor onbepaalde tijd"},{"id":"e74","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-e0939b533a03a3e41ab1caf9","quote":"tijdens de eerste helft van de overeengekomen duurtijd en zonder dat de periode waarin opzegging mogelijk is zes maanden kan overschrijden, mits naleving van de opzeggingstermijnen bepaald in artikel 37/2."},{"id":"e75","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-e0939b533a03a3e41ab1caf9","quote":"slechts worden toegepast op de eerste overeenkomst die de partijen hebben gesloten."},{"id":"e76","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-0fba22ef30c84a2e4765b228","quote":"kan in dienst worden genomen onder voorwaarden die afwijken van deze wet, wat de duur van de overeenkomst en de opzeggingstermijn betreft."},{"id":"e77","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-0fba22ef30c84a2e4765b228","quote":"moeten schriftelijk voor elke werknemer afzonderlijk worden vastgesteld uiterlijk op het tijdstip waarop deze werknemer in dienst treedt."},{"id":"e78","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-7143b5e61767c963e7b0c3c5","quote":"Elke partij kan de overeenkomst zonder opzegging of"},{"id":"e79","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-7143b5e61767c963e7b0c3c5","quote":"om een dringende reden die aan het oordeel van de rechter wordt overgelaten"},{"id":"e80","sourceId":"unified-status-act-2013-12-26","passageId":"p-143605cc87fbda2795384171","quote":"- één week wat de werknemer betreft die minder dan drie maanden anciënniteit telt;\n- twee weken wat de werknemer betreft die tussen drie maanden en minder dan zes maanden anciënniteit telt;"},{"id":"e81","sourceId":"unified-status-act-2013-12-26","passageId":"p-685c522352731d4143c80b7f","quote":"Voor de bedienden van wie het jaarlijks loon 32.254 euro overschrijdt op 31 december 2013, wordt die termijn, in afwijking van het tweede lid, vastgesteld op een maand per begonnen jaar"},{"id":"e82","sourceId":"unified-status-act-2013-12-26","passageId":"p-685c522352731d4143c80b7f","quote":"bij opzegging door de werkgever, met een minimum van drie maanden, tenzij op die datum van 31 december 2013 een geldige clausule inzake de opzeggingstermijn bestaat, in welk geval toepassing wordt gemaakt van die clausule."},{"id":"e83","sourceId":"unified-status-act-2013-12-26","passageId":"p-685c522352731d4143c80b7f","quote":"(2)<W 2023-11-05/04, art. 19, 004; Inwerkingtreding : 28-10-2023>"},{"id":"e84","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-a6120d8e02f04f2b12b849f6","quote":"Het vorige lid is niet van toepassing wanneer de werkgever kan bewijzen dat het ontbreken van de vermelding van het werkrooster of van de verwijzing naar het toepasselijk werkrooster in het arbeidsreglement de student geen enkele schade berokkent."},{"id":"e85","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-7f2844d1873c27e96b83d69e","quote":"Van de opzeggingstermijnen bepaald in artikel 37/2, kan niet worden afgeweken bij een collectieve arbeidsovereenkomst"}],"actor":{"text":"Employer or employee giving notice, except under a student contract (see the exceptions).","evidenceIds":["e1","e6","e70"]},"action":{"text":"Subject to the exceptions below, must observe the art. 37/2 notice period based on seniority: employer notice from one week (< 6 months, for contracts starting from 1 August 2026; earlier contracts keep the older rows below 6 months, see timing) rising stepwise to 15 weeks (4-5 years), then +3 weeks per started year, +2 from 20 years, +1 from 21 years, with a 52-week cap for contracts starting from 1 June 2026; employee notice on a shorter separate scale.","evidenceIds":["e1","e2","e3","e6","e70","e4","e5","e7","e12","e13"]},"conditions":[{"text":"Seniority is the period in which the worker stayed in the service of the same undertaking without interruption, taken at the moment the notice period starts. For notice by the employer, earlier work as an agency worker at that employer also counts, up to one year, if the recruitment follows that period and the function is identical; an inactive period of seven days or less counts as agency work (art. 37/4).","evidenceIds":["e66","e67","e68","e69"]},{"text":"A collective agreement concluded in a joint committee or subcommittee cannot derogate from the notice periods of art. 37/2 (art. 37/3).","evidenceIds":["e85"]}],"exceptions":[{"text":"A worker who was dismissed with notice and has found other employment may end the contract with a shorter notice: one week under 6 months of seniority, three weeks from 6 months to under 1 year, four weeks from 1 year (art. 37/2, § 3). The one-week row below 6 months applies only to contracts whose performance starts from 1 August 2026 (art. 5 of the Act of 3 June 2026). For contracts whose performance started earlier, the rows of the Act of 26 December 2013 still apply: one week under 3 months of seniority and two weeks from 3 to under 6 months.","evidenceIds":["e60","e61","e62","e63","e64","e12","e13","e80"]},{"text":"The notice the worker must observe is shortened to seven days within the re-employment programmes referred to in art. 6, § 1, IX, 2° of the Special Act of 8 August 1980 (art. 37/5).","evidenceIds":["e65"]},{"text":"Employer notice is at most 26 weeks when it is given to end a contract of indefinite duration from the first day of the month after the month in which the worker reaches the statutory pension age (art. 37/6, in force 1 January 2014).","evidenceIds":["e54","e55"]},{"text":"The worker may end the contract without notice during the periods of full suspension or partial work under arts. 51 and 77/4, and when a suspension under art. 50 lasts more than one month (art. 37/7, § 1). For a contract for a fixed term or a clearly defined work of less than three months, the employer may end it without compensation when incapacity through illness or accident lasts more than seven days, once the notice period of art. 40, § 2, first paragraph, has passed (art. 37/9).","evidenceIds":["e56","e57","e58","e59"]},{"text":"Workers whose employment contract began before 1 January 2014 (Act of 26 December 2013, arts. 67 to 69, as the text reads since 28 October 2023): on dismissal by the employer the notice period is the sum of two parts. Part one is calculated on the uninterrupted seniority acquired on 31 December 2013 under the statutory, regulatory and collectively agreed rules in force on that date for a notice notified on that date. For white-collar workers whose yearly pay exceeded EUR 32,254 on 31 December 2013, part one is instead one month per started year of seniority, with a minimum of three months, unless a valid clause on the notice period existed on 31 December 2013; then that clause applies (art. 68, third paragraph). Part two is calculated on the seniority acquired from 1 January 2014 under the rules in force when notice is given, that is the art. 37/2 scale.","evidenceIds":["e22","e23","e24","e25","e81","e82","e83"]},{"text":"Student contracts (title VII of the Act) do not follow the art. 37/2 scale. Where the engagement does not exceed one month, the notice is three days for the employer and one day for the student; where it exceeds one month, seven days for the employer and three days for the student (art. 130). During the first three working days, a trial period, either party may end the contract without notice or compensation (art. 127). Where there is no written contract under art. 123, or it lacks the start and end dates or the work schedule, the employer is bound by the conditions of an open-ended contract; this does not apply where the employer proves that the missing work schedule, or the missing reference to the applicable schedule in the work rules, caused the student no harm (art. 126, second and third paragraphs). Details are in lk-d669b23c-e04d-46f2-95a1-aca2c01fd825.","evidenceIds":["e70","e71","e72","e73","e84"]},{"text":"Contracts for a fixed term or a clearly defined work can be ended with art. 37/2 notice only during the first half of the agreed term and for at most six months, and only the first of successive contracts (art. 40, §§ 2 and 3); afterwards ending the contract early without urgent reason costs an indemnity (see lk-2e634006-dfbf-4305-a627-793dff04b422).","evidenceIds":["e74","e75"]},{"text":"Replacement contracts (for a worker whose contract is suspended for a reason other than lack of work for economic reasons, bad weather, strike or lock-out) may set a notice period that departs from the Act, if the reason, the identity of the replaced worker and the conditions are put in writing at the latest when the replacement starts (art. 11ter, § 1; see lk-4a87503f-a2c6-45c5-a806-049693287cd9).","evidenceIds":["e76","e77"]},{"text":"Urgent reason: either party may end the contract without notice, or before the notice period has run out, for an urgent reason, which the court assesses (art. 35, with its three-working-day limits).","evidenceIds":["e78","e79"]}],"timing":[{"text":"For contracts whose performance starts from 1 June 2026: 52 weeks for 17 or more years of seniority, without further build-up.","evidenceIds":["e4","e5","e7"]},{"text":"The employer scale of § 1 and the employee scale of § 2 as archived carry amendment markers 4 and 5: Act of 3 June 2026, arts. 2 and 3, in force 1 August 2026. § 1/1 (52-week cap) carries marker 3: Act of 18 May 2026, art. 24, in force 1 June 2026.","evidenceIds":["e8","e9","e7"]},{"text":"Transitional rule of the Act of 3 June 2026 (art. 5): the notice periods that its changes introduce for workers with less than six months of seniority apply only to employment contracts whose performance, as agreed by employer and worker, starts from the date the Act enters into force. The Act was published on 15 June 2026 and enters into force on the first day of the second month after publication (art. 6), which Justel records as 1 August 2026. For contracts whose performance started before 1 August 2026, notice with less than six months of seniority therefore still follows the wording that applied before that date, whenever the notice is given: for employer notice the wording of the Act of 26 March 2018 and for employee notice the wording of the Act of 26 December 2013 (both in the next entry).","evidenceIds":["e10","e11","e12","e13","e14"]},{"text":"Earlier wording below six months of seniority: art. 37/2 as inserted by art. 3 of the Act of 26 December 2013 (in force 1 January 2014) set employer notice at two weeks under three months and four weeks from three to under six months, and employee notice at one week under three months and two weeks from three to under six months. The employee scale of § 2 kept that wording until the Act of 3 June 2026 replaced it. The first paragraph of § 1 (employer scale) was replaced in between by art. 2 of the Act of 26 March 2018 on the strengthening of economic growth and social cohesion: one week under three months of seniority, three weeks from three to under four months, four weeks from four to under five months and five weeks from five to under six months; from six months upwards its rows repeat the 2013 rows (six weeks from six to under nine months, up to fifteen weeks from four to under five years). That section of the Act entered into force on the first day of the second month after the month of publication (art. 4; published 30 March 2018, so 1 May 2018, as Justel also records), and notices notified before that date keep all their effects (art. 3): the 2018 employer rows apply by the date of the notice, to notices given from 1 May 2018. They remain the employer rows below six months for contracts whose performance started before 1 August 2026. From six months of seniority upwards the 2013 rows, the 2018 rows and the rows in force from 1 August 2026 are the same.","evidenceIds":["e15","e16","e17","e18","e19","e20","e21","e26","e27","e28","e29","e30","e31","e32","e33","e34"]}],"quantities":[{"text":"Employer notice (§ 1): 1 week under 6 months of seniority for contracts starting from 1 August 2026 (for earlier contracts 1 week under 3 months, 3 weeks from 3 to under 4 months, 4 from 4 to under 5 and 5 from 5 to under 6); 6 weeks from 6 to under 9 months; 7 from 9 to under 12 months; 8 from 12 to under 15 months; 9 from 15 to under 18 months; 10 from 18 to under 21 months; 11 from 21 to under 24 months; 12 from 2 to under 3 years; 13 from 3 to under 4 years; 15 from 4 to under 5 years; from 5 years 3 more weeks per started year, from 20 years 2 more, from 21 years 1 more. For contracts starting from 1 June 2026 the period stays at 52 weeks from 17 years of seniority. Contracts that began before 2014: see the exceptions.","evidenceIds":["e1","e44","e35","e36","e37","e38","e39","e40","e41","e42","e43","e2","e3","e27","e28","e29","e30","e12","e13","e4","e5","e7"]},{"text":"Employee notice (§ 2): 1 week under 6 months of seniority for contracts starting from 1 August 2026 (for earlier contracts 1 week under 3 months and 2 weeks from 3 to under 6 months); 3 weeks from 6 to under 12 months; 4 from 12 to under 18 months; 5 from 18 to under 24 months; 6 from 2 to under 4 years; 7 from 4 to under 5 years; 9 from 5 to under 6 years; 10 from 6 to under 7 years; 12 from 7 to under 8 years; 13 from 8 years.","evidenceIds":["e6","e44","e45","e46","e47","e48","e49","e50","e51","e52","e53","e19","e12","e13"]}],"limitations":["Research package rq-c40633f1c74f5c00fb08d289bf0d25dd; reading of the archived Justel consolidated text of the Act of 3 July 1978 on employment contracts (law), text updated to 15 June 2026.","Amendments after 15 June 2026, implementing royal decrees, sector agreements, current applicability and effective period are unverified except where the footnoted entry-into-force dates are quoted.","Art. 37/1 (start of the notice on the Monday after the week in which it was notified) does not change the length of the notice period. Arts. 37/6 to 37/9 were read: 37/6, 37/7, § 1, and 37/9 are stated as exceptions; art. 37/7, § 2 (whether notice runs during a suspension) and art. 37/8 (compensation when the employer ends the contract during incapacity that began after notice) do not change the length of the notice period. Art. 37/11 lets notice be shortened to at least 26 weeks for unemployment with company supplement in a recognised undertaking in difficulties or restructuring; its conditions are set by royal decree and are not described here.","No executable rule; the conditions and exceptions stated are not necessarily complete.","The scales rest on four Acts: the Act of 26 December 2013 (unified-status-act-2013-12-26, Justel text updated to 23 November 2023), the Act of 26 March 2018 (economic-growth-social-cohesion-act-2018-03-26, Justel text updated to 10 November 2022, arts. 2 to 4 only), the Act of 18 May 2026 (labour-act-2026-05-18, art. 24, passage p-a0babd7ba82737b2e2054fbc) and the Act of 3 June 2026 (notice-periods-act-2026-06-03). The Act of 3 June 2026 changes only the rows below six months of seniority. That its art. 5 also keeps the old rows of the counter-notice of § 3 for older contracts follows from its wording ('the changes provided by this Act'); the parliamentary documents were not read.","The 2018 employer rows applied by the date of the notice, to every employer notice given from 1 May 2018 whatever the start date of the contract; since 1 August 2026 they apply only to contracts whose performance started before that date.","Not worked out here: art. 70 of the Act of 26 December 2013, which set shorter periods for notices given until 31 December 2017 in sectors whose notice periods had been fixed by royal decree, with a § 4 for workers on temporary and mobile work sites that the Constitutional Court annulled (judgment no. 116/2015, effects kept until 31 December 2017, according to Justel's note).","Update 2026-12-10: two PC 124 notice decrees are now archived. The royal decree of 10 December 2012 (pc124-notice-periods-royal-decree-2012-12-10, in force 1 January 2013, based on arts. 61, § 1 and 64 of the Employment Contracts Act) set employer notice for PC 124 manual workers to whom the former art. 65/1 applied at four working days (under six months of seniority), sixteen days (six months to under three years), thirty-two days (three to under twenty years) and sixty-four days (twenty years or more), art. 3, passage p-29227defb532b364e6fda99e. The royal decree of 2 June 2013 (pc124-notice-periods-royal-decree-2013-06-02) only repeals art. 3 of the royal decree of 13 January 1982 for PC 124 from 27 June 2013; the 1982 decree itself is not archived. No claim is added: whether and how these sector periods form part one of the two-part calculation for PC 124 manual workers hired before 2014 (together with art. 70 of the Act of 26 December 2013, not worked out here) is a legal judgement outside this proposition, which states the general art. 37/2 scale. Do not compute a PC 124 part one from this proposition.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from economic-growth-social-cohesion-act-2018-03-26 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: the 26-week maximum from the statutory pension age (art. 37/6) and the derogations of arts. 37/7 and 37/9 were added, and all rows of both scales are stated.","Evidence repair, 29 December 2026: the quotations from employment-contracts-act-1978 now cite the fresh official Justel copy archived as employment-contracts-act-1978-recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-08-01","evidenceIds":["e8","e9","e64","e11","e14"],"note":"Latest start among the parts: the rows below six months of seniority (art. 37/2, §§ 1 to 3) as replaced by the Act of 3 June 2026, in force on 1 August 2026 and only for contracts whose performance starts from that day (art. 5). The maximum of 52 weeks applies to contracts whose performance starts from 1 June 2026. The other rows are older: employer rows from 1 May 2018 and employee rows from 1 January 2014, with the same periods. For contracts that started earlier, the record states the older rows that still apply."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-228eea22-b377-41e6-b6d4-39a5ade3e5bb

- inputSha256: `ee0a75afd35869e35818e65ec1789afc628c8db60c8b846266445c8c1af20c71`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978-recopy-2026-12/p-738a85d05509270b4cd739b3 (context), employment-contracts-act-1978-recopy-2026-12/p-48ffa781d2b3d3fd16b56aaa (cited), employment-contracts-act-1978-recopy-2026-12/p-467fcdd554cf299c343debc6 (context), employment-contracts-act-1978-recopy-2026-12/p-c306b6652645cb47a4c6b43f (context), employment-contracts-act-1978-recopy-2026-12/p-f95308f099429ce76abbbfe9 (cited), employment-contracts-act-1978-recopy-2026-12/p-5c884887b5315d44bf1efc03 (context), employment-contracts-act-1978-recopy-2026-12/p-afab4b4a0761b5a329647668 (context), employment-contracts-act-1978-recopy-2026-12/p-de9fd65be2fb90befd11ddbb (cited), employment-contracts-act-1978-recopy-2026-12/p-9206c05e2de15eb75ff2a5ee (context), unified-status-act-2013-12-26/p-47141779587a13949be5ac3f (context), unified-status-act-2013-12-26/p-410555a40393beaa1a6aa1c1 (cited), unified-status-act-2013-12-26/p-03bcdd9e4ff062efd4da28e8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-228eea22-b377-41e6-b6d4-39a5ade3e5bb","kind":"exception","title":"Non-compete rules apply to white-collar employees; a national agreement may allow a derogation clause in international or research undertakings","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-48ffa781d2b3d3fd16b56aaa","quote":"De bepalingen van artikel 65 zijn toepasselijk op de arbeidsovereenkomst voor bedienden."},{"id":"e2","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-48ffa781d2b3d3fd16b56aaa","quote":"a) een internationaal activiteitsveld hebben of belangrijke economische, technische of financiële belangen hebben op de internationale markten;"},{"id":"e3","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-48ffa781d2b3d3fd16b56aaa","quote":"b) over een eigen dienst voor onderzoek beschikken."},{"id":"e4","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-48ffa781d2b3d3fd16b56aaa","quote":"Deze afwijkingen geven recht op het betalen van een vergoeding door de werkgever tenzij hij aan de effectieve toepassing van het concurrentiebeding verzaakt."},{"id":"e5","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-48ffa781d2b3d3fd16b56aaa","quote":"In deze ondernemingen kan het afwijkingsbeding worden toegepast op de bedienden die zijn tewerkgesteld aan werken die hen rechtstreeks of onrechtstreeks in staat stellen kennis te verkrijgen van praktijken die eigen zijn aan de onderneming en waarvan het benutten, buiten de onderneming, voor deze laatste nadelig kan zijn."},{"id":"e6","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-48ffa781d2b3d3fd16b56aaa","quote":"worden afgeweken van het bepaalde in artikel 65"},{"id":"e7","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-48ffa781d2b3d3fd16b56aaa","quote":"ofwel na deze periode door de werkgever zonder dringende reden"},{"id":"e8","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-f95308f099429ce76abbbfe9","quote":"het moet geografisch worden beperkt tot de plaatsen waar de werkman de werkgever werkelijk concurrentie kan aandoen"},{"id":"e9","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-f95308f099429ce76abbbfe9","quote":"het mag niet langer lopen dan twaalf maanden vanaf de dag dat de dienstbetrekking een einde heeft genomen"},{"id":"e10","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-48ffa781d2b3d3fd16b56aaa","quote":"<W 2013-12-26/08, art. 19, 080; Inwerkingtreding : 01-01-2014>"},{"id":"e11","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-de9fd65be2fb90befd11ddbb","quote":"Inwerkingtreding : 1 september 1978"},{"id":"e12","sourceId":"unified-status-act-2013-12-26","passageId":"p-410555a40393beaa1a6aa1c1","quote":"De artikelen 13, 18 tot 20, 22 en 74 zijn van toepassing op de arbeidsovereenkomsten waarvan de uitvoering, zoals overeengekomen door de werkgever en de werknemer, aanvangt vanaf 1 januari 2014."}],"actor":{"text":"Employer of white-collar employees.","evidenceIds":["e1"]},"action":{"text":"Article 65 non-compete rules apply; under a National Labour Council agreement, a derogation clause may depart from the geographic limit (art. 65, § 2, fifth paragraph, 2°), the twelve-month limit (3°) and the rule that the clause has no effect when the contract ends in the first six months or later by the employer without urgent reason.","evidenceIds":["e1","e6","e7","e8","e9"]},"conditions":[{"text":"Undertaking has an international field of activity or important international interests, or its own research department; the employee's work gives access to practices whose use outside would harm the undertaking.","evidenceIds":["e2","e3","e5"]}],"quantities":[{"text":"The derogation gives the employee a right to compensation unless the employer waives the clause.","evidenceIds":["e4"]}],"limitations":["Research package rq-e7f8a3cc3cfcb7bb897526d65ffdb0bc. Source: archived Justel consolidated Dutch text of the Act of 3 July 1978 on employment contracts (law, LEGISLATION).","Article 86. The National Labour Council agreement on the derogation clause (12 February 1970, referred to in art. 65) was not read. Of little relevance to small construction companies.","Current applicability and effective period for this proposition are unverified beyond the amendment footnotes in the archived consolidated text; check the authentic publication, later amendments and applicable collective agreements. No executable rule; empty collections do not imply absence.","Register entry, 10 December 2026: REG-f8914123-76ae-408a-ad42-755998d8c635 (Employment, PC 124 and mobility) was added because it concerns non-compete clauses in employment contracts of white-collar employees, part of the employment and payroll scope of that entry, as for the other propositions on this Act. The action now names the limits of art. 65 that may be departed from, quoted from art. 65 (geographic limit, twelve months) and art. 86 (the no-effect rule also covers dismissal by the employer without urgent reason after six months), and the employee condition is quoted.","Evidence repair, 29 December 2026: the quotations from employment-contracts-act-1978 now cite the fresh official Justel copy archived as employment-contracts-act-1978-recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-01-01","evidenceIds":["e10","e11","e12"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 86, Art. 65. An earlier wording may have applied before this date. The words on the first six months (arts. 18 and 19 of the Act of 26 December 2013) apply only to contracts whose performance, as agreed, starts from 1 January 2014 (art. 112 of that Act)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-2e634006-dfbf-4305-a627-793dff04b422

- inputSha256: `8a5c004056fcee69ce57421e6541038ce1880965b4f1e1fa727a727d00e4a6ed`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978-recopy-2026-12/p-f15a9a60a7cea4e37ef7aab0 (context), employment-contracts-act-1978-recopy-2026-12/p-e0939b533a03a3e41ab1caf9 (cited), employment-contracts-act-1978-recopy-2026-12/p-3f8f1312406a9590e3564e0a (context), employment-contracts-act-1978-recopy-2026-12/p-60251dea6eca9b9e343c279f (context), employment-contracts-act-1978-recopy-2026-12/p-012fed62ddf71e1f665977e8 (cited), employment-contracts-act-1978-recopy-2026-12/p-8c9e292b3e7c36c11e5e7fd9 (cited), employment-contracts-act-1978-recopy-2026-12/p-4351803a1ee17ab657459684 (context), employment-contracts-act-1978-recopy-2026-12/p-d0829336c5cb9ed919f6e385 (context), employment-contracts-act-1978-recopy-2026-12/p-629f1c9093320d4be582811d (cited), employment-contracts-act-1978-recopy-2026-12/p-898ee9d36a1d6fc809a54f91 (context), employment-contracts-act-1978-recopy-2026-12/p-4193835a7f64c2751dff64d4 (cited), employment-contracts-act-1978-recopy-2026-12/p-4d3e2d9035b659d357c9bc1a (cited), employment-contracts-act-1978-recopy-2026-12/p-4dd0280a6e1553a5699fcdd1 (context), employment-contracts-act-1978-recopy-2026-12/p-a6120d8e02f04f2b12b849f6 (cited), employment-contracts-act-1978-recopy-2026-12/p-638bf1e82e5e03cc312039c9 (cited), employment-contracts-act-1978-recopy-2026-12/p-90c710bf01982876c4d3850a (context), employment-contracts-act-1978-recopy-2026-12/p-4ae8aa2a281314333f6f349f (context), employment-contracts-act-1978-recopy-2026-12/p-1d53243d974bb86b9828ef47 (context), employment-contracts-act-1978-recopy-2026-12/p-e095f834432d080527937f37 (cited), employment-contracts-act-1978-recopy-2026-12/p-ff344a3bcaea2f28763e27e1 (context), employment-contracts-act-1978-recopy-2026-12/p-0fba22ef30c84a2e4765b228 (cited), employment-contracts-act-1978-recopy-2026-12/p-dffcaf1c169ee4f877187075 (context), temporary-work-act-1987/p-d048651c742be8156407bc54 (context), temporary-work-act-1987/p-3c05ae97a4d6be648e8c1bcb (cited), temporary-work-act-1987/p-eddad8ff3baf7756a324d0fa (context), labour-act-1971/p-3a095c551bbc51bfe5690552 (context), labour-act-1971/p-24b8107523ffe4cde0dd8232 (cited), labour-act-1971/p-0465b9ea7747191e34329882 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2e634006-dfbf-4305-a627-793dff04b422","kind":"obligation","title":"Early termination of fixed-term contracts: indemnity up to double the notice pay; notice allowed in the first half (max six months) of the first contract, where a party that ends without that notice owes only the pay for the notice period; student contracts have their own short notice (art. 130)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-e0939b533a03a3e41ab1caf9","quote":"die gelijk is aan het bedrag van het loon dat verschuldigd is tot het bereiken van die termijn, zonder echter het dubbel te mogen overtreffen"},{"id":"e2","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-e0939b533a03a3e41ab1caf9","quote":"tijdens de eerste helft van de overeengekomen duurtijd en zonder dat de periode waarin opzegging mogelijk is zes maanden kan overschrijden, mits naleving van de opzeggingstermijnen bepaald in artikel 37/2."},{"id":"e3","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-e0939b533a03a3e41ab1caf9","quote":"slechts worden toegepast op de eerste overeenkomst die de partijen hebben gesloten."},{"id":"e4","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-e0939b533a03a3e41ab1caf9","quote":"<W 2013-12-26/08, art. 15, 080; Inwerkingtreding : 01-01-2014>"},{"sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-e0939b533a03a3e41ab1caf9","quote":"tijdens de eerste helft van de overeengekomen duurtijd van de overeenkomst en zonder dat de periode van zes maanden is overschreden","id":"e5"},{"sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-e0939b533a03a3e41ab1caf9","quote":"indigt zonder dringende reden en zonder inachtneming van de opzeggingstermijn vastgesteld in het eerste lid, is gehouden de andere partij een vergoeding te betalen die gelijk is aan het loon dat overeenstemt met hetzij de duur van de opzeggingstermijn bepaald in het eerste lid, hetzij het resterende gedeelte van die termijn.","id":"e6"},{"sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-012fed62ddf71e1f665977e8","quote":"Als de overeenkomst is gesloten voor een bepaalde tijd van minder dan drie maanden of voor een duidelijk omschreven werk waarvan de uitvoering normaal een tewerkstelling van minder dan drie maanden vergt, mag de werkgever, bij arbeidsongeschiktheid wegens ziekte of ongeval die meer dan zeven dagen duurt, de overeenkomst zonder vergoeding beëindigen, indien de periode van opzegging bedoeld in artikel 40, § 2, eerste lid is verstreken.","id":"e7"},{"sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-8c9e292b3e7c36c11e5e7fd9","quote":"Indien de arbeidsongeschiktheid ten gevolge van ziekte of ongeval van de werknemer aangeworven voor een bepaalde tijd van ten minste drie maanden of voor een duidelijk omschreven werk waarvan de uitvoering normaal een tewerkstelling van ten minste drie maanden vergt, zes maanden overtreft en indien de bij de overeenkomst vastgestelde tijd niet is verstreken of indien het werk dat het voorwerp van de overeenkomst uitmaakt niet werd verwezenlijkt, dan kan de werkgever te allen tijde aan de overeenkomst een einde maken mits vergoeding.","id":"e8"},{"sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-8c9e292b3e7c36c11e5e7fd9","quote":"Deze is gelijk aan het loon dat nog moest worden uitbetaald tijdens de overeengekomen tijd of tijdens de termijn die nog nodig is voor de verwezenlijking van het werk waarvoor de werknemer werd aangeworven met een maximum van drie maanden loon en onder aftrek van hetgeen betaald werd sedert het begin van de arbeidsongeschiktheid.","id":"e9"},{"sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-012fed62ddf71e1f665977e8","quote":"(1)<Ingevoegd bij W 2013-12-26/08, art. 10, 080; Inwerkingtreding : 01-01-2014>","id":"e10"},{"sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-8c9e292b3e7c36c11e5e7fd9","quote":"(1)<Ingevoegd bij W 2013-12-26/08, art. 11, 080; Inwerkingtreding : 01-01-2014>","id":"e11"},{"id":"e12","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-629f1c9093320d4be582811d","quote":"Deze titel regelt de tewerkstelling van studenten die tegen loon arbeid verrichten onder het gezag van een werkgever."},{"id":"e13","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-4d3e2d9035b659d357c9bc1a","quote":"Ieder van de partijen heeft het recht de overeenkomst te beëindigen door opzegging aan de andere partij."},{"id":"e14","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-4d3e2d9035b659d357c9bc1a","quote":"Wanneer de duur van de verbintenis één maand niet overschrijdt, bedraagt de opzeggingstermijn welke door de werkgever moet in acht genomen worden drie dagen en diegene die moet in acht genomen worden door de student één dag. Deze termijnen zijn respectievelijk zeven en drie dagen wanneer de duur van de verbintenis één maand overschrijdt."},{"id":"e15","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-638bf1e82e5e03cc312039c9","quote":"De eerste drie arbeidsdagen worden als proeftijd beschouwd. Tot bij het verstrijken van die tijdsduur mag ieder van de partijen de overeenkomst beëindigen, zonder opzegging noch vergoeding."},{"id":"e16","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-4193835a7f64c2751dff64d4","quote":"In geval van arbeidsongeschiktheid ten gevolge van ziekte of ongeval kan de werkgever een einde maken aan de overeenkomst indien de ongeschiktheid langer duurt dan zeven dagen, mits betaling van een vergoeding gelijk aan het loon overeenkomend hetzij met de duur van de opzeggingstermijn, hetzij met het nog te lopen gedeelte van die termijn."},{"id":"e17","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-a6120d8e02f04f2b12b849f6","quote":"Wanneer er geen geschrift is overeenkomstig de bepalingen van artikel 123, of wanneer in het opgestelde geschrift de vermeldingen ontbreken inzake de datum van het begin en van het einde van de uitvoering van de overeenkomst, het werkrooster of inzake de verwijzing naar het toepasselijke werkrooster in het arbeidsreglement, dan gelden voor de werkgever inzake deze overeenkomst dezelfde voorwaarden als voor de arbeidsovereenkomst voor onbepaalde tijd."},{"id":"e18","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-638bf1e82e5e03cc312039c9","quote":"zijn opeenvolgende proefperiodes verboden."},{"id":"e19","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-e095f834432d080527937f37","quote":"Gedurende de bij artikel 51 en 77/4 bedoelde periodes van volledige schorsing van de uitvoering van de overeenkomst of van gedeeltelijke arbeid heeft de werknemer het recht de overeenkomst zonder opzegging te beëindigen."},{"id":"e20","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-e095f834432d080527937f37","quote":"Als de in het artikel 50 bedoelde schorsing één maand overschrijdt, heeft de werknemer hetzelfde recht."},{"id":"e21","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-0fba22ef30c84a2e4765b228","quote":"kan in dienst worden genomen onder voorwaarden die afwijken van deze wet, wat de duur van de overeenkomst en de opzeggingstermijn betreft."},{"id":"e22","sourceId":"temporary-work-act-1987","passageId":"p-3c05ae97a4d6be648e8c1bcb","quote":"Behoudens strijdige overeenkomst worden de eerste drie arbeidsdagen als proeftijd beschouwd."},{"id":"e23","sourceId":"temporary-work-act-1987","passageId":"p-3c05ae97a4d6be648e8c1bcb","quote":"zonder opzegging noch vergoeding."},{"id":"e24","sourceId":"temporary-work-act-1987","passageId":"p-3c05ae97a4d6be648e8c1bcb","quote":"Wanneer een werknemer via opeenvolgende arbeidsovereenkomsten voor uitvoering van tijdelijke arbeid in dezelfde functie wordt tewerkgesteld, zijn opeenvolgende proefperiodes verboden."},{"id":"e25","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-e0939b533a03a3e41ab1caf9","quote":"Onverminderd het bepaalde in paragrafen 1 en 2, betaalt de werkgever die het bepaalde in artikel 40 van de arbeidswet van 16 maart 1971 niet in acht neemt, de in het derde lid van voormeld artikel 40 voorziene vergoeding."},{"id":"e26","sourceId":"labour-act-1971","passageId":"p-24b8107523ffe4cde0dd8232","quote":"een forfaitaire vergoeding betalen welke gelijk is aan het brutoloon voor zes maanden, onverminderd de vergoedingen aan de werkneemster verschuldigd in geval van verbreking van de arbeidsovereenkomst."}],"actor":{"text":"Party ending a fixed-term or specific-work contract early without urgent reason (student contracts follow their own rules, see the exceptions).","evidenceIds":["e1","e12"]},"action":{"text":"Subject to the exceptions below, owes an indemnity equal to the pay until the end of the term, capped at double the pay for the notice period that would apply to an open-ended contract.","evidenceIds":["e1"]},"exceptions":[{"text":"Either party may end it with art. 37/2 notice during the first half of the agreed term, for at most six months; for successive contracts only the first one.","evidenceIds":["e2","e3"]},{"text":"A party that ends the contract without urgent reason in that same period (first half of the agreed term, at most six months; first contract only) without observing the notice does not owe the indemnity up to the end of the term, but only the pay for the notice period or for the part of it still to run (art. 40, § 2, fourth paragraph).","evidenceIds":["e5","e6","e3"]},{"text":"Incapacity for work through illness or accident, contract for a fixed term of less than three months (or specific work that normally takes less than three months): the employer may end the contract without indemnity when the incapacity lasts more than seven days and the period in which notice is possible under art. 40, § 2, first paragraph, has passed (art. 37/9).","evidenceIds":["e7","e10"]},{"text":"Incapacity for work through illness or accident, contract for a fixed term of at least three months (or specific work that normally takes at least three months): once the incapacity exceeds six months, the employer may end the contract at any time against an indemnity equal to the pay still due for the agreed term or for the time needed to complete the work, at most three months' pay, less what was paid since the incapacity began (art. 37/10).","evidenceIds":["e8","e9","e11"]},{"text":"Student contracts (title VII of the Act) have their own rules. Either party may end the contract by notice, and art. 130 does not limit this to the first half of the term: three days for the employer and one day for the student where the engagement does not exceed one month, seven and three days where it does. During the first three working days either party may end it without notice or compensation, but successive trial periods in the same function are prohibited (art. 127). When incapacity through illness or accident lasts more than seven days, the employer may end it against an indemnity equal to the pay for the notice period or for the part of it still to run (art. 129, the special rule for students). An employer whose student contract lacks the required writing is bound as under an open-ended contract (art. 126). See lk-d669b23c-e04d-46f2-95a1-aca2c01fd825 and lk-e53ded3a-6476-4e41-b038-181dc63802c4.","evidenceIds":["e12","e13","e14","e15","e16","e17","e18"]},{"text":"A worker may end the contract without notice during full suspension or partial work for lack of work for economic reasons (arts. 51 and 77/4), and also when suspension for bad weather (art. 50) exceeds one month (art. 37/7, § 1). The text gives this right without distinguishing open-ended from fixed-term contracts.","evidenceIds":["e19","e20"]},{"text":"A replacement contract may contain its own terms on duration and notice (art. 11ter; see lk-4a87503f-a2c6-45c5-a806-049693287cd9).","evidenceIds":["e21"]},{"text":"Contracts for temporary work under the Act of 24 July 1987: unless otherwise agreed, the first three working days are a trial period in which either party may end the contract without notice or compensation (art. 5 of that Act; successive trial periods in the same function are prohibited).","evidenceIds":["e22","e23","e24"]},{"text":"Special dismissal protection is not set aside by these rules. An employer that ends the contract of a pregnant employee in breach of art. 40 of the Labour Act pays six months' gross pay on top (art. 40, § 5; see lk-bcb9134e-2986-48e7-b0f6-4bd3bb337d6e).","evidenceIds":["e25","e26"]}],"limitations":["Research package rq-c40633f1c74f5c00fb08d289bf0d25dd; reading of the archived Justel consolidated text of the Act of 3 July 1978 on employment contracts (law), text updated to 15 June 2026.","Amendments after 15 June 2026, implementing royal decrees, sector agreements, current applicability and effective period are unverified except where the footnoted entry-into-force dates are quoted.","Indemnity computed under art. 39.","No executable rule; empty collections do not imply absence.","Title VII does not say in so many words what is owed when a student contract is ended without the notice of art. 130 and outside art. 129; that is not settled here.","Evidence repair, 29 December 2026: the quotations from employment-contracts-act-1978 now cite the fresh official Justel copy archived as employment-contracts-act-1978-recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-01-01","evidenceIds":["e4","e10","e11"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 40, Art. 37/9, Art. 37/10. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-3dfbee39-2b7e-4685-9df5-34ecc66199cb

- inputSha256: `ca7b91f6c67490510acbcb3026a96d904cff5a2081d8a8274768754c82b6c790`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978-recopy-2026-12/p-e0939b533a03a3e41ab1caf9 (context), employment-contracts-act-1978-recopy-2026-12/p-3f8f1312406a9590e3564e0a (cited), employment-contracts-act-1978-recopy-2026-12/p-6a6e3656004858526df9ce7c (context), employment-rate-outplacement-act-2001-09-05/p-26d8645c61a151589361c500 (context), employment-rate-outplacement-act-2001-09-05/p-fe8540e0ece8047cbe237769 (cited), employment-rate-outplacement-act-2001-09-05/p-ea64daa6cc8e1070b359d99f (context), pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01/p-3ded8916a024bcddd03c9fd6 (context), pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01/p-0b878b415bae24256ef2479b (cited), pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01/p-dd6d9f4f925924ef38ada47a (context), pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01/p-866bc7abacc2acd323f1d8af (context), pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01/p-41f78b25fbc12f2017e5e2d7 (cited), pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01/p-539e1c2df114f347df85d533 (context), pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01/p-1eb2a3c6dc9aa0f6ae1c7595 (context), pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01/p-06db199d5746754c256112d9 (cited), pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01/p-1c22162b047433d3c85d1c9f (cited), pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01/p-009f716ae960c5abc928a8c5 (context), pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01/p-cee405e355afe2724b130933 (cited), pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01/p-756ad077f3e3ea466692ed3e (context), pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01/p-a270bfe29fb49d05465928cd (cited), pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01/p-fe3f18ff4737f949c64ade3a (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-17033e0032462715d4293e1c (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-b6ca515416c651065e621c86 (cited), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-0ebf6cebaec868fc0a59dfe9 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-b9fb6dfb444d47445cce1e82 (cited), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-34f784e3a90d957b73674d61 (cited), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-0501b979864c994a65b40cda (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-c7eab7fa81c14d1aa65787b9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3dfbee39-2b7e-4685-9df5-34ecc66199cb","kind":"obligation","title":"During notice the worker may be absent with pay to seek a new job: one day a week in the last 26 weeks, half a day before; outplacement hours count towards it","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-3f8f1312406a9590e3564e0a","quote":"Tijdens de opzeggingstermijn mag de werknemer, binnen de grenzen bepaald in de paragrafen 2 tot 4, met behoud van loon van het werk wegblijven om een nieuwe dienstbetrekking te zoeken."},{"id":"e2","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-3f8f1312406a9590e3564e0a","quote":"Tijdens de laatste zesentwintig weken van de opzeggingstermijn mag de werknemer van dit recht om van het werk afwezig te zijn een- of tweemaal per week gebruik maken mits de duur van deze afwezigheid in totaal niet meer dan een arbeidsdag per week bedraagt."},{"id":"e3","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-3f8f1312406a9590e3564e0a","quote":"in verhouding tot de duur van zijn arbeidsprestaties."},{"id":"e4","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-3f8f1312406a9590e3564e0a","quote":"Tijdens de voorafgaande periode mag hij slechts één halve dag per week afwezig zijn."},{"id":"e5","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-3f8f1312406a9590e3564e0a","quote":"tijdens de volledige duur van de opzeggingstermijn een- of tweemaal per week van het werk afwezig zijn mits de duur van deze afwezigheid in totaal niet meer dan een arbeidsdag per week bedraagt."},{"id":"e6","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-3f8f1312406a9590e3564e0a","quote":"<W 2013-12-26/08, art. 16, 080; Inwerkingtreding : 01-01-2014>"},{"id":"e7","sourceId":"employment-rate-outplacement-act-2001-09-05","passageId":"p-fe8540e0ece8047cbe237769","quote":"van minstens 30 weken, heeft de werknemer recht op een ontslagpakket bestaande uit :"},{"id":"e8","sourceId":"employment-rate-outplacement-act-2001-09-05","passageId":"p-fe8540e0ece8047cbe237769","quote":"De tijd die wordt besteed aan deze outplacementbegeleiding wordt aangerekend op de tijd gedurende dewelke de werknemer met behoud van loon van het werk mag wegblijven om een nieuwe dienstbetrekking te zoeken krachtens artikel 41 van voormelde wet van 3 juli 1978;"},{"id":"e9","sourceId":"employment-rate-outplacement-act-2001-09-05","passageId":"p-fe8540e0ece8047cbe237769","quote":"een outplacementbegeleiding van 60 uren."},{"id":"e10","sourceId":"pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01","passageId":"p-0b878b415bae24256ef2479b","quote":"waarop het ontslag is gegeven en die geniet van een opzegtermijn of"},{"id":"e11","sourceId":"pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01","passageId":"p-0b878b415bae24256ef2479b","quote":"een compenserende opzegvergoeding van minder dan 30 weken, heeft"},{"id":"e12","sourceId":"pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01","passageId":"p-0b878b415bae24256ef2479b","quote":"beëindigd en die de leeftijd van 45 jaar heeft bereikt op het moment"},{"id":"e13","sourceId":"pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01","passageId":"p-0b878b415bae24256ef2479b","quote":"40 jaar heeft bereikt, die geniet van een opzegtermijn of een compen-"},{"id":"e14","sourceId":"pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01","passageId":"p-0b878b415bae24256ef2479b","quote":"de categorie I en IA."},{"id":"e15","sourceId":"pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01","passageId":"p-41f78b25fbc12f2017e5e2d7","quote":"Art. 15. Wanneer de begeleiding plaatsvindt tijdens de opzegging-"},{"id":"e16","sourceId":"pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01","passageId":"p-41f78b25fbc12f2017e5e2d7","quote":"stermijn worden vanaf het begin van de begeleiding de afwezigheids-"},{"id":"e17","sourceId":"pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01","passageId":"p-41f78b25fbc12f2017e5e2d7","quote":"arbeidsovereenkomsten, om een nieuwe betrekking te zoeken vermin-"},{"id":"e18","sourceId":"pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01","passageId":"p-41f78b25fbc12f2017e5e2d7","quote":"derd met de uren van begeleiding ten belope van, naargelang het geval,"},{"id":"e19","sourceId":"pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01","passageId":"p-41f78b25fbc12f2017e5e2d7","quote":"een halve arbeidsdag of een arbeidsdag per week."},{"id":"e20","sourceId":"pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01","passageId":"p-06db199d5746754c256112d9","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage"},{"id":"e21","sourceId":"pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01","passageId":"p-1c22162b047433d3c85d1c9f","quote":"Gegeven te Brussel, 1 september 2024."},{"id":"e22","sourceId":"pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01","passageId":"p-cee405e355afe2724b130933","quote":"BELGISCH STAATSBLAD — 09.10.2024 — MONITEUR BELGE 118677"},{"id":"e23","sourceId":"pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01","passageId":"p-a270bfe29fb49d05465928cd","quote":"die wordt besteed aan deze outplacementbegeleiding wordt aangere-"},{"id":"e24","sourceId":"pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01","passageId":"p-a270bfe29fb49d05465928cd","quote":"kend op de tijd gedurende dewelke de arbeider met behoud van loon"},{"id":"e25","sourceId":"pc124-training-extension-cao-2026-02-05-binding-2026-08-27","passageId":"p-b6ca515416c651065e621c86","quote":"Deze collectieve arbeidsovereenkomst treedt in werking op 1 juli 2023 en verstrijkt op 31 december 2026."},{"id":"e26","sourceId":"pc124-training-extension-cao-2026-02-05-binding-2026-08-27","passageId":"p-34f784e3a90d957b73674d61","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 5 februari 2026"},{"id":"e27","sourceId":"pc124-training-extension-cao-2026-02-05-binding-2026-08-27","passageId":"p-b9fb6dfb444d47445cce1e82","quote":"27 AUGUSTUS 2026. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard"}],"actor":{"text":"Employee serving a notice period.","evidenceIds":["e1"]},"action":{"text":"May be absent with pay to seek a new job within the limits; outplacement hours count towards that absence as stated in the exceptions.","evidenceIds":["e1","e2","e8"]},"conditions":[{"text":"Part-time workers pro rata.","evidenceIds":["e3"]}],"exceptions":[{"text":"Outplacement, notice of at least 30 weeks given by the employer: the 60 hours of guidance are not extra paid absence. The time spent on them is charged against the paid absence of art. 41 (art. 11/6, § 1, 1°, of the Act of 5 September 2001).","evidenceIds":["e7","e8","e9"]},{"text":"PC 124 manual workers with sectoral outplacement through Constructiv: the same charging applies with notice of at least 30 weeks (art. 17 of the PC 124 agreement of 14 September 2023, 183902/CO/124). It also applies with shorter notice, for the workers whom that agreement gives guidance (from age 45, or from age 40 in wage categories I and IA, among others): from the start of the guidance the art. 41 absence is reduced by the guidance hours, by up to half a working day or one working day a week as the case may be (art. 15). The agreement was made generally binding by the royal decree of 1 September 2024 (Belgian Official Gazette of 9 October 2024); the agreement of 5 February 2026, made generally binding by the royal decree of 27 August 2026, sets its end at 31 December 2026.","evidenceIds":["e10","e11","e12","e13","e14","e15","e16","e17","e18","e19","e20","e21","e22","e23","e24","e25","e26","e27"]}],"quantities":[{"text":"Last 26 weeks: once or twice a week, max one working day a week; before that, half a day a week; with outplacement guidance under chapter V of the Act of 5 September 2001, max one working day a week for the whole notice, and the time spent on the guidance is charged against that absence as stated in the exceptions.","evidenceIds":["e2","e4","e5","e8","e17","e18","e19"]}],"limitations":["Research package rq-c40633f1c74f5c00fb08d289bf0d25dd; reading of the archived Justel consolidated text of the Act of 3 July 1978 on employment contracts (law), text updated to 15 June 2026.","Amendments after 15 June 2026, implementing royal decrees, sector agreements, current applicability and effective period are unverified except where the footnoted entry-into-force dates are quoted.","Absence type for time records and payroll mapping; not a computed rule.","No executable rule; empty collections do not imply absence.","The quotations e4 and e5 support the half day before the last 26 weeks and the outplacement rule of art. 41, § 3.","For notice of less than 30 weeks outside the sectoral outplacement of PC 124, the worker's position during the guidance is set by an agreement of the National Labour Council (art. 14 of the Act of 5 September 2001; agreement no. 82), which is not archived; whether guidance hours are charged against the absence there must be checked in that agreement. No PC 124 rule after 31 December 2026 was found in the archive.","Evidence repair, 29 December 2026: the quotations from employment-contracts-act-1978 now cite the fresh official Justel copy archived as employment-contracts-act-1978-recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-01-01","evidenceIds":["e6"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 41. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-60c39269-9105-4655-8fa2-7c9115176ab7

- inputSha256: `7b9af9ae335fd06b83601862d91aab1351c37103597b998d9320eea2a5f1d45b`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978-recopy-2026-12/p-826cfc99f86c22d016abd69d (context), employment-contracts-act-1978-recopy-2026-12/p-1bad7f3e93cce66c3928c49a (cited), employment-contracts-act-1978-recopy-2026-12/p-ee8b2d0f85d835fb8bffbe51 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-60c39269-9105-4655-8fa2-7c9115176ab7","kind":"deadline","title":"Employee may reclaim a transferred mobile number within one month after the contract ends","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-1bad7f3e93cce66c3928c49a","quote":"binnen de termijn van een maand vanaf de datum van beëindiging van de overeenkomst"},{"id":"e2","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-1bad7f3e93cce66c3928c49a","quote":"dient de werknemer zijn verzoek schriftelijk en met vermelding van de datum in te dienen."},{"id":"e3","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-1bad7f3e93cce66c3928c49a","quote":"De werkgever kan de teruggave van het gebruiksrecht niet weigeren"},{"id":"e4","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-1bad7f3e93cce66c3928c49a","quote":"(1)<Ingevoegd bij W 2023-12-18/08, art. 2, 115; Inwerkingtreding : 01-01-2024>"},{"id":"e5","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-1bad7f3e93cce66c3928c49a","quote":"<Ingevoegd bij W 2023-12-18/08, art. 2, 115; Inwerkingtreding : 01-01-2024>"}],"actor":{"text":"Employee who owned a mobile number before the contract and transferred it to the employer.","evidenceIds":["e1"]},"action":{"text":"May request the right of use back in writing, dated; the employer cannot refuse a compliant request.","evidenceIds":["e2","e3"]},"timing":[{"text":"Within one month from the end of the contract; article in force 1 January 2024.","evidenceIds":["e1","e4"]}],"limitations":["Research package rq-db5a08697a82ca50b51bb98d1b9cf0a0; reading of the archived Justel consolidated text of the Act of 3 July 1978 on employment contracts (law), text updated to 15 June 2026.","Amendments after 15 June 2026, implementing royal decrees, sector agreements, current applicability and effective period are unverified except where the footnoted entry-into-force dates are quoted.","Not construction-specific.","No executable rule; empty collections do not imply absence.","Register entry, 10 December 2026: REG-f8914123-76ae-408a-ad42-755998d8c635 (Employment, PC 124 and mobility) was added because it concerns the return of a mobile number when an employment contract ends, part of the employment and payroll scope of that entry, as for the other propositions on this Act. No claim or quote changed.","Evidence repair, 29 December 2026: the quotations from employment-contracts-act-1978 now cite the fresh official Justel copy archived as employment-contracts-act-1978-recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-01-01","evidenceIds":["e5"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 21/1. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-6cd24916-bd5d-41c3-8a0c-4b6d491147d4

- inputSha256: `c5423df44f22b28a967d4e4f78b5278e2718a6acad192008782f966794309ab0`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978-recopy-2026-12/p-3222154e907f934a806f2c01 (context), employment-contracts-act-1978-recopy-2026-12/p-7143b5e61767c963e7b0c3c5 (cited), employment-contracts-act-1978-recopy-2026-12/p-5cbcce2ebe8773570a1f2e73 (context), pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06/p-b6d862c453a7b753697767f4 (context), pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06/p-dc0f8a05ba6409b5934353ca (cited), pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06/p-ba46353b7e9cf2eb1867ea4b (cited), pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06/p-5a6a002f60a546d68b7a3f2f (cited), pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06/p-19854c31224edc96bc52e0d4 (context), pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06/p-35607ed97a34681c92f80867 (cited), pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06/p-3ed65203b8ed124748fa80a9 (context), welfare-act-1996/p-d69d4f9dff0449e2d535919f (context), welfare-act-1996/p-b5b30a3430e48f925edb56d3 (cited), welfare-act-1996/p-caf16be21a8675f3b111cbbd (context), pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06/p-cf42d347efb6c8188580618f (cited), pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06/p-ec31323c8b493b9fd0e22edc (cited), pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06/p-427e7797bc5dd34934f067cb (context), pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06/p-ceb4a66a16b93fa75ede4fb9 (context), pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06/p-10cde32372a6a084adce8bd4 (cited), pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06/p-531c1ef1ee8f4850f6b263bd (cited), pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06/p-a19ebfe23ec45f46cb65af4c (context), pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06/p-35aba692f88ac19e553d518a (cited), pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06/p-559f8f4d42669008ff2823fa (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), judicial-code-part-3-competence-1967/p-2c22664e9163c1cf46185141 (context), judicial-code-part-3-competence-1967/p-0dad1acd886805f39558a1df (cited), judicial-code-part-3-competence-1967/p-35777dbca29824d673aca680 (context), pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06/p-d531b7ae57d54a75b5699b67 (context), pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06/p-0b909aeca98d96e0ced10ccd (context)

```json
{"schemaVersion":"1.1.0","id":"lk-6cd24916-bd5d-41c3-8a0c-4b6d491147d4","kind":"deadline","title":"Dismissal for urgent reason within three working days of knowledge, reasons notified within three working days by registered letter, bailiff or handing over a writing; protected worker representatives only under a special procedure","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-7143b5e61767c963e7b0c3c5","quote":"Onder dringende reden wordt verstaan de ernstige tekortkoming die elke professionele samenwerking tussen de werkgever en de werknemer onmiddellijk en definitief onmogelijk maakt."},{"id":"e2","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-7143b5e61767c963e7b0c3c5","quote":"wanneer het feit ter rechtvaardiging ervan sedert ten minste drie werkdagen bekend is aan de partij die zich hierop beroept."},{"id":"e3","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-7143b5e61767c963e7b0c3c5","quote":"Alleen de dringende reden waarvan kennis is gegeven binnen drie werkdagen na het ontslag kan worden aangevoerd"},{"id":"e4","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-7143b5e61767c963e7b0c3c5","quote":"Op straffe van nietigheid, geschiedt de kennisgeving van de dringende reden hetzij bij een ter post aangetekende brief, hetzij bij gerechtsdeurwaardersexploot."},{"id":"e5","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-7143b5e61767c963e7b0c3c5","quote":"Deze kennisgeving kan ook geschieden door afgifte van een geschrift aan de andere partij."},{"id":"e6","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-7143b5e61767c963e7b0c3c5","quote":"De partij die een dringende reden inroept, dient hiervan het bewijs te leveren; bovendien moet zij bewijzen dat zij de termijnen voorzien in het derde en vierde lid geëerbiedigd heeft."},{"id":"e7","sourceId":"pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06","passageId":"p-dc0f8a05ba6409b5934353ca","quote":"In dat geval genieten de effectieve en plaatsvervangende leden van"},{"id":"e8","sourceId":"pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06","passageId":"p-dc0f8a05ba6409b5934353ca","quote":"de syndicale afvaardiging dezelfde bescherming als de personeelsafge-"},{"id":"e9","sourceId":"pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06","passageId":"p-ba46353b7e9cf2eb1867ea4b","quote":"vakbondsafgevaardigden slechts worden ontslagen om een dringende"},{"id":"e10","sourceId":"pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06","passageId":"p-ba46353b7e9cf2eb1867ea4b","quote":"reden die vooraf door het arbeidsgerecht aangenomen werd of om"},{"id":"e11","sourceId":"pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06","passageId":"p-ba46353b7e9cf2eb1867ea4b","quote":"economische of technische redenen die vooraf door het bevoegd"},{"id":"e12","sourceId":"pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06","passageId":"p-ba46353b7e9cf2eb1867ea4b","quote":"paritair orgaan werden erkend."},{"id":"e13","sourceId":"pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06","passageId":"p-35607ed97a34681c92f80867","quote":"§ 6. Voor de regelmatig aangewezen kandidaten begint de in de"},{"id":"e14","sourceId":"pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06","passageId":"p-35607ed97a34681c92f80867","quote":"vanaf de postdatum vermeld op het aangetekend schrijven waarvan"},{"id":"e15","sourceId":"welfare-act-1996","passageId":"p-b5b30a3430e48f925edb56d3","quote":"In dat geval genieten de leden van de vakbondsafvaardiging, onverminderd de bepalingen van de collectieve arbeidsovereenkomsten die voor hen gelden, dezelfde bescherming als de personeelsafgevaardigden in de Comités, zoals die wordt bepaald in de wet van 19 maart 1991"},{"id":"e16","sourceId":"pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06","passageId":"p-ec31323c8b493b9fd0e22edc","quote":"1 januari 2016. Zij wordt gesloten voor een onbepaalde tijd."},{"id":"e17","sourceId":"pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06","passageId":"p-10cde32372a6a084adce8bd4","quote":"overgenomen collectieve arbeidsovereenkomst van 19 november 2015,"},{"id":"e18","sourceId":"pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06","passageId":"p-531c1ef1ee8f4850f6b263bd","quote":"Gegeven te Brussel, 6 november 2016."},{"id":"e19","sourceId":"pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06","passageId":"p-35aba692f88ac19e553d518a","quote":"BELGISCH STAATSBLAD — 12.12.2016 − Ed. 2 — MONITEUR BELGE 81911"},{"id":"e20","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e21","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e22","sourceId":"judicial-code-part-3-competence-1967","passageId":"p-0dad1acd886805f39558a1df","quote":"de vorderingen krachtens de artikelen 4 en 5, §§ 3 en 4 van de wet van 19 maart 1991 houdende bijzondere ontslagregeling voor de personeelsafgevaardigden in de ondernemingsraden en in de comités voor veiligheid, gezondheid en verfraaiing van de werkplaatsen alsmede voor de kandidaat-personeelsafgevaardigden;"},{"id":"e23","sourceId":"pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06","passageId":"p-5a6a002f60a546d68b7a3f2f","quote":"Wanneer in de onderneming een comité voor preventie en bescher-"},{"id":"e24","sourceId":"pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06","passageId":"p-cf42d347efb6c8188580618f","quote":"Bij ontslag om dringende redenen wordt de syndicale afvaardiging"},{"id":"e25","sourceId":"pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06","passageId":"p-cf42d347efb6c8188580618f","quote":"alsmede de vakorganisatie die de betrokken afgevaardigde heeft"},{"id":"e26","sourceId":"pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06","passageId":"p-cf42d347efb6c8188580618f","quote":"voorgedragen daarvan onmiddellijk in kennis gesteld."}],"actor":{"text":"Either party ending the contract without notice for urgent reason (an employer may not use this procedure directly against protected worker representatives, see the exceptions).","evidenceIds":["e1","e9","e10"]},"action":{"text":"Subject to the exceptions below, must dismiss within three working days of knowing the facts and notify the reason within three working days after dismissal, on pain of nullity by registered letter, bailiff's writ or handing over a writing; bears the burden of proof.","evidenceIds":["e2","e3","e4","e5","e6"]},"exceptions":[{"text":"PC 124 union delegates in an undertaking without a committee for prevention and protection at work: the employer may not dismiss a full or substitute delegate of the manual workers directly under art. 35. The delegate may be dismissed only for an urgent reason that the labour court has accepted beforehand, or for economic or technical reasons that the competent joint body has recognised beforehand (art. 27 of the PC 124 agreement of 19 November 2015, 131215/CO/124; Welfare Act of 4 August 1996, art. 52). For a regularly nominated candidate the protection already starts on the postmark date of the registered nomination letter (art. 11, § 6). The agreement was made generally binding by the royal decree of 6 November 2016 (Belgian Official Gazette of 12 December 2016) and has general binding force from its start on 1 January 2016, for an indefinite period.","evidenceIds":["e7","e8","e9","e10","e11","e12","e13","e14","e15","e16","e17","e18","e19","e20","e21"]},{"text":"Staff representatives on the works council or the committee for prevention and protection at work, and candidates for those bodies, fall under the special dismissal rules of the Act of 19 March 1991, with proceedings before the labour court. That Act is not archived; its procedure and time limits must be read before any dismissal of such a worker, also for urgent reason.","evidenceIds":["e22"]},{"text":"PC 124 union delegates in an undertaking with a committee for prevention and protection at work: art. 35 applies as to the time limits, but the union delegation and the union that nominated the delegate must be informed immediately of a dismissal for urgent reason (art. 28, § 3, of the same agreement). A delegate who is also a member of, or candidate for, the works council or the committee falls under the previous exception.","evidenceIds":["e23","e24","e25","e26"]}],"timing":[{"text":"Three working days for both steps; the special procedures for protected worker representatives are not covered by this.","evidenceIds":["e2","e3","e9","e10"]}],"limitations":["Research package rq-5a14abf0831c6c1f48774f3c820fd756; reading of the archived Justel consolidated text of the Act of 3 July 1978 on employment contracts (law), text updated to 15 June 2026.","Amendments after 15 June 2026, implementing royal decrees, sector agreements, current applicability and effective period are unverified except where the footnoted entry-into-force dates are quoted.","For Flie: attendance or GPS-free time records may be evidence but Flie must not suggest urgent-reason dismissals.","No executable rule; empty collections do not imply absence.","The quotation e6 supports the burden of proof, including proof that both three-day terms were respected.","REG-f8914123-76ae-408a-ad42-755998d8c635 (Employment, PC 124 and mobility) covers this record because it concerns dismissal for urgent reason.","The statement that a delegate who also sits on, or stood for, the works council or the committee follows the Act of 19 March 1991 rests on the title of that Act and on references to it, not on its own text. In the archive no later agreement on the PC 124 union delegation than that of 19 November 2015 was found.","Evidence repair, 29 December 2026: the quotations from employment-contracts-act-1978 now cite the fresh official Justel copy archived as employment-contracts-act-1978-recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### employment-contracts-act-1978-recopy-2026-12 p-ccf359ce17276a7123e1e7a8 (context by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
Art. 37/1.[1 De bij artikel 37 bepaalde opzeggingstermijn gaat in de maandag volgend op de week waarin de opzeggingstermijn ter kennis werd gegeven.]1
----------
(1)<Ingevoegd bij W 2013-12-26/08, art. 2, 080; Inwerkingtreding : 01-01-2014>
```

### employment-contracts-act-1978-recopy-2026-12 p-827086bae4f59c54e076af18 (cited by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
Art. 37/2.[1 § 1. [2 [4 Wanneer de opzegging wordt gegeven door de werkgever, wordt de opzeggingstermijn vastgesteld op:
- één week wat de werknemers betreft die minder dan zes maanden anciënniteit tellen;
- zes weken wat de werknemers betreft die tussen zes maanden en minder dan negen maanden anciënniteit tellen;
- zeven weken wat de werknemers betreft die tussen negen maanden en minder dan twaalf maanden anciënniteit tellen;
- acht weken wat de werknemers betreft die tussen twaalf maanden en minder dan vijftien maanden anciënniteit tellen;
- negen weken wat de werknemers betreft die tussen vijftien maanden en minder dan achttien maanden anciënniteit tellen;
- tien weken wat de werknemers betreft die tussen achttien maanden en minder dan eenentwintig maanden anciënniteit tellen;
- elf weken wat de werknemers betreft die tussen eenentwintig maanden en minder dan vierentwintig maanden anciënniteit tellen;
- twaalf weken wat de werknemers betreft die tussen twee jaar en minder dan drie jaar anciënniteit tellen;
- dertien weken wat de werknemers betreft die tussen drie jaar en minder dan vier jaar anciënniteit tellen;
- vijftien weken wat de werknemers betreft die tussen vier jaar en minder dan vijf jaar anciënniteit tellen.]4]2
Vanaf vijf jaar anciënniteit wordt de opzeggingstermijn verder opgebouwd met drie weken per begonnen jaar anciënniteit.
Vanaf twintig jaar anciënniteit wordt de opzeggingstermijn verder opgebouwd met twee weken per begonnen jaar anciënniteit.
Vanaf eenentwintig jaar anciënniteit wordt de opzeggingstermijn verder opgebouwd met één week per begonnen jaar anciënniteit.
[3 § 1/1. Voor arbeidsovereenkomsten waarvan de uitvoering, zoals overeengekomen door de werkgever en de werknemer, aanvangt vanaf 1 juni 2026, bedraagt de opzeggingstermijn voor werknemers met zeventien jaar of meer anciënniteit, in afwijking van paragraaf 1, 52 weken en wordt hij niet meer verder opgebouwd.]3
§ 2. [5 Wanneer de opzegging wordt gegeven door de werknemer, wordt de opzeggingstermijn vastgesteld op:
- één week wat de werknemers betreft die minder dan zes maanden anciënniteit tellen;
- drie weken wat de werknemers betreft die tussen zes maanden en minder dan twaalf maanden anciënniteit tellen;
- vier weken wat de werknemers betreft die tussen twaalf maanden en minder dan achttien maanden anciënniteit tellen;
- vijf weken wat de werknemers betreft die tussen achttien maanden en minder dan vierentwintig maanden anciënniteit tellen;
```

### employment-contracts-act-1978-recopy-2026-12 p-c6be9f3fdc99b1dfdf3f9dd6 (cited by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
- zes weken wat de werknemers betreft die tussen twee jaar en minder dan vier jaar anciënniteit tellen;
- zeven weken wat de werknemers betreft die tussen vier jaar en minder dan vijf jaar anciënniteit tellen;
- negen weken wat de werknemers betreft die tussen vijf jaar en minder dan zes jaar anciënniteit tellen;
- tien weken wat de werknemers betreft die tussen zes jaar en minder dan zeven jaar anciënniteit tellen;
- twaalf weken wat de werknemers betreft die tussen zeven jaar en minder dan acht jaar anciënniteit tellen;
- dertien weken wat de werknemers betreft die acht jaar of meer anciënniteit tellen.]5
§ 3. De werknemer die door zijn werkgever werd ontslagen door middel van een opzeggingstermijn, kan aan de overeenkomst een einde maken mits een verkorte opzeggingstermijn wanneer hij een andere dienstbetrekking heeft gevonden.
Deze opzegging wordt ter kennis gebracht overeenkomstig artikel 37, § 1, tweede tot derde lid.
[6 De opzeggingstermijn wordt vastgesteld op:
- één week wat de werknemer betreft die minder dan zes maanden anciënniteit telt;
- drie weken wat de werknemer betreft die tussen zes maanden en minder dan een jaar anciënniteit telt;
- vier weken wat de werknemer betreft die een jaar of meer anciënniteit telt.]6
De opzeggingstermijnen, bedoeld in vorig lid, nemen een aanvang overeenkomstig artikel 37/1.]1
----------
(1)<Ingevoegd bij W 2013-12-26/08, art. 3, 080; Inwerkingtreding : 01-01-2014>
(2)<W 2018-03-26/01, art. 2, 087; Inwerkingtreding : 01-05-2018>
(3)<W 2026-05-18/10, art. 24, 119; Inwerkingtreding : 01-06-2026>
(4)<W 2026-06-03/04, art. 2, 120; Inwerkingtreding : 01-08-2026>
(5)<W 2026-06-03/04, art. 3, 120; Inwerkingtreding : 01-08-2026>
(6)<W 2026-06-03/04, art. 4, 120; Inwerkingtreding : 01-08-2026>
```

### employment-contracts-act-1978-recopy-2026-12 p-7f2844d1873c27e96b83d69e (cited by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
Art. 37/3. [1 Van de opzeggingstermijnen bepaald in artikel 37/2, kan niet worden afgeweken bij een collectieve arbeidsovereenkomst gesloten in een paritair comité of paritair subcomité.]1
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

### unified-status-act-2013-12-26 p-47141779587a13949be5ac3f (context by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f, lk-228eea22-b377-41e6-b6d4-39a5ade3e5bb)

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

### employment-contracts-act-1978-recopy-2026-12 p-8442325fe3c77869af4cc4c3 (cited by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
Art. 37/5. [1 De opzeggingstermijn die de werknemer moet naleven, wordt verkort tot zeven dagen in het kader van wedertewerkstellingsprogramma's bedoeld in artikel 6, § 1, IX, 2°, van de bijzondere wet van 8 augustus 1980 tot hervorming der instellingen.]1
----------
(1)<Ingevoegd bij W 2013-12-26/08, art. 6, 080; Inwerkingtreding : 01-01-2014>
```

### employment-contracts-act-1978-recopy-2026-12 p-1d53243d974bb86b9828ef47 (cited by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f, lk-2e634006-dfbf-4305-a627-793dff04b422)

```text
Art. 37/6. [1 Indien het ontslag gegeven wordt om aan de voor onbepaalde tijd gesloten arbeidsovereenkomst een einde te maken vanaf de eerste dag van de maand volgend op de maand waarin de werknemer de wettelijke pensioenleeftijd bereikt, bedraagt de opzeggingstermijn maximaal zesentwintig weken wanneer het ontslag van de werkgever uitgaat.
Wanneer de opzegging wordt gegeven aan de werknemer bedoeld in het eerste lid, geniet deze het voordeel van het bepaalde in artikel 41.]1
----------
(1)<Ingevoegd bij W 2013-12-26/08, art. 7, 080; Inwerkingtreding : 01-01-2014>
```

### employment-contracts-act-1978-recopy-2026-12 p-e095f834432d080527937f37 (cited by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f, lk-2e634006-dfbf-4305-a627-793dff04b422)

```text
Art. 37/7. [1 § 1. Gedurende de bij artikel 51 en 77/4 bedoelde periodes van volledige schorsing van de uitvoering van de overeenkomst of van gedeeltelijke arbeid heeft de werknemer het recht de overeenkomst zonder opzegging te beëindigen.
Als de in het artikel 50 bedoelde schorsing één maand overschrijdt, heeft de werknemer hetzelfde recht.
§ 2. Zowel de werknemer als de werkgever kunnen de overeenkomst opzeggen tijdens de schorsing van de uitvoering van de overeenkomst bij toepassing van artikel 50, 51 of 77/4.
Bij opzegging door de werknemer gegeven vóór of tijdens de schorsing, loopt de opzeggingstermijn tijdens die schorsing.
Bij opzegging door de werkgever gegeven vóór of tijdens de schorsing, houdt de opzeggingstermijn op te lopen tijdens de schorsing.]1
----------
(1)<Ingevoegd bij W 2013-12-26/08, art. 8, 080; Inwerkingtreding : 01-01-2014>
```

### employment-contracts-act-1978-recopy-2026-12 p-60251dea6eca9b9e343c279f (context by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f, lk-2e634006-dfbf-4305-a627-793dff04b422)

```text
Art. 37/8. [1 In geval van arbeidsongeschiktheid die het gevolg is van een ziekte die of een ongeval dat zich voordoet na de kennisgeving door de werkgever van een ontslag door middel van een opzeggingstermijn, geeft de verbreking van de arbeidsovereenkomst door de werkgever tijdens deze periode van arbeidsongeschiktheid aanleiding tot de betaling van een vergoeding die overeenstemt met de nog te lopen opzeggingstermijn. Voor de berekening van deze vergoeding, wordt de periode gedekt door het gewaarborgd loon dat op basis van deze wet werd betaald in het begin van deze arbeidsongeschiktheid, afgetrokken van de nog te lopen opzeggingstermijn.]1
----------
(1)<Ingevoegd bij W 2013-12-26/08, art. 9, 080; Inwerkingtreding : 01-01-2014>
```

### employment-contracts-act-1978-recopy-2026-12 p-012fed62ddf71e1f665977e8 (cited by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f, lk-2e634006-dfbf-4305-a627-793dff04b422)

```text
Art. 37/9. [1 Als de overeenkomst is gesloten voor een bepaalde tijd van minder dan drie maanden of voor een duidelijk omschreven werk waarvan de uitvoering normaal een tewerkstelling van minder dan drie maanden vergt, mag de werkgever, bij arbeidsongeschiktheid wegens ziekte of ongeval die meer dan zeven dagen duurt, de overeenkomst zonder vergoeding beëindigen, indien de periode van opzegging bedoeld in artikel 40, § 2, eerste lid is verstreken.]1
----------
(1)<Ingevoegd bij W 2013-12-26/08, art. 10, 080; Inwerkingtreding : 01-01-2014>
```

### employment-contracts-act-1978-recopy-2026-12 p-8c9e292b3e7c36c11e5e7fd9 (cited by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f, lk-2e634006-dfbf-4305-a627-793dff04b422)

```text
Art. 37/10. [1 Indien de arbeidsongeschiktheid ten gevolge van ziekte of ongeval van de werknemer aangeworven voor een bepaalde tijd van ten minste drie maanden of voor een duidelijk omschreven werk waarvan de uitvoering normaal een tewerkstelling van ten minste drie maanden vergt, zes maanden overtreft en indien de bij de overeenkomst vastgestelde tijd niet is verstreken of indien het werk dat het voorwerp van de overeenkomst uitmaakt niet werd verwezenlijkt, dan kan de werkgever te allen tijde aan de overeenkomst een einde maken mits vergoeding. Deze is gelijk aan het loon dat nog moest worden uitbetaald tijdens de overeengekomen tijd of tijdens de termijn die nog nodig is voor de verwezenlijking van het werk waarvoor de werknemer werd aangeworven met een maximum van drie maanden loon en onder aftrek van hetgeen betaald werd sedert het begin van de arbeidsongeschiktheid.]1
----------
(1)<Ingevoegd bij W 2013-12-26/08, art. 11, 080; Inwerkingtreding : 01-01-2014>
```

### employment-contracts-act-1978-recopy-2026-12 p-21e4c127deca6a76388d5d3a (cited by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
Art. 37/4. [1 De opzeggingstermijnen worden berekend met inachtneming van de verworven anciënniteit op het ogenblik dat de opzeggingstermijn ingaat.
Onder anciënniteit wordt verstaan de periode gedurende dewelke de werknemer ononderbroken in dienst is gebleven van dezelfde onderneming.
Wanneer de opzegging wordt gegeven door de werkgever, komt bovendien de vroegere periode van tewerkstelling, die een werknemer als uitzendkracht heeft verricht bij de werkgever in de hoedanigheid van gebruiker, in aanmerking voor de berekening van de anciënniteit met een maximum van één jaar, voor zover de aanwerving volgt op de periode van uitzendarbeid en de functie uitgeoefend bij de werkgever identiek is aan deze die als uitzendkracht werd uitgeoefend. Elke periode van inactiviteit van zeven dagen of minder geldt als een periode van tewerkstelling als uitzendkracht.]1
----------
(1)<Ingevoegd bij W 2013-12-26/08, art. 5, 080; Inwerkingtreding : 01-01-2014>
```

### employment-contracts-act-1978-recopy-2026-12 p-4193835a7f64c2751dff64d4 (cited by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f, lk-2e634006-dfbf-4305-a627-793dff04b422)

```text
Art. 129. In geval van arbeidsongeschiktheid ten gevolge van ziekte of ongeval kan de werkgever een einde maken aan de overeenkomst indien de ongeschiktheid langer duurt dan zeven dagen, mits betaling van een vergoeding gelijk aan het loon overeenkomend hetzij met de duur van de opzeggingstermijn, hetzij met het nog te lopen gedeelte van die termijn.
```

### employment-contracts-act-1978-recopy-2026-12 p-4d3e2d9035b659d357c9bc1a (cited by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f, lk-2e634006-dfbf-4305-a627-793dff04b422)

```text
Art. 130.Ieder van de partijen heeft het recht de overeenkomst te beëindigen door opzegging aan de andere partij.
Wanneer de duur van de verbintenis één maand niet overschrijdt, bedraagt de opzeggingstermijn welke door de werkgever moet in acht genomen worden drie dagen en diegene die moet in acht genomen worden door de student één dag. Deze termijnen zijn respectievelijk zeven en drie dagen wanneer de duur van de verbintenis één maand overschrijdt.
De bepalingen van de artikelen [1 37, 37/1 en 37/4, eerste en tweede lid]1, gelden voor de bij het tweede lid bedoelde opzeggingstermijnen.
[2 ...]2
----------
(1)<W 2013-12-26/08, art. 23, 080; Inwerkingtreding : 01-01-2014>
(2)<W 2013-12-26/08, art. 60, 080; Inwerkingtreding : 01-01-2014>
```

### employment-contracts-act-1978-recopy-2026-12 p-4dd0280a6e1553a5699fcdd1 (context by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f, lk-2e634006-dfbf-4305-a627-793dff04b422)

```text
Art. 130bis.<W 1983-06-29/31, art. 10, § 2, 004> De Koning bepaalt de voorwaarden en de modaliteiten waaronder minderjarigen van (vijftien jaar en meer [1 ...]1), overeenkomsten voor de tewerkstelling van studenten kunnen sluiten. <W 1995-03-21/32, art. 4, 034; Inwerkingtreding : 01-05-1995>
----------
(1)<W 2025-12-18/06, art. 123, 117; Inwerkingtreding : 09-01-2026>
```

### employment-contracts-act-1978-recopy-2026-12 p-a6120d8e02f04f2b12b849f6 (cited by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f, lk-2e634006-dfbf-4305-a627-793dff04b422)

```text
Art. 126. <W 1995-03-21/32, art. 3, 034; Inwerkingtreding : 01-05-1995> (Wanneer er geen geschrift is overeenkomstig de bepalingen van de artikelen 123 en 124, of geen mededeling van de gegevens zoals door de Koning bepaald krachtens artikel 38 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels, aan de instelling, die belast is met de inning van de sociale zekerheidsbijdragen, overeenkomstig de door de Koning bepaalde nadere regelen, dan kunnen de overeenkomsten voor een tewerkstelling welke bij deze wet is bedoeld, door de studenten te allen tijde worden beëindigd zonder naleving van een opzeggingstermijn en zonder vergoeding.) <W 2002-02-21/39, art. 4, 052; Inwerkingtreding : onbepaald >
Wanneer er geen geschrift is overeenkomstig de bepalingen van artikel 123, of wanneer in het opgestelde geschrift de vermeldingen ontbreken inzake de datum van het begin en van het einde van de uitvoering van de overeenkomst, het werkrooster of inzake de verwijzing naar het toepasselijke werkrooster in het arbeidsreglement, dan gelden voor de werkgever inzake deze overeenkomst dezelfde voorwaarden als voor de arbeidsovereenkomst voor onbepaalde tijd.
Het vorige lid is niet van toepassing wanneer de werkgever kan bewijzen dat het ontbreken van de vermelding van het werkrooster of van de verwijzing naar het toepasselijk werkrooster in het arbeidsreglement de student geen enkele schade berokkent.
```

### employment-contracts-act-1978-recopy-2026-12 p-638bf1e82e5e03cc312039c9 (cited by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f, lk-2e634006-dfbf-4305-a627-793dff04b422)

```text
Art. 127.[1 De eerste drie arbeidsdagen worden als proeftijd beschouwd. Tot bij het verstrijken van die tijdsduur mag ieder van de partijen de overeenkomst beëindigen, zonder opzegging noch vergoeding.]1
[2 Wanneer een student via opeenvolgende arbeidsovereenkomsten voor tewerkstelling van studenten in dezelfde functie wordt tewerkgesteld, zijn opeenvolgende proefperiodes verboden.]2
----------
(1)<W 2013-12-26/08, art. 22, 080; Inwerkingtreding : 01-01-2014>
(2)<W 2022-10-07/09, art. 25, 105; Inwerkingtreding : 10-11-2022>
```

### employment-contracts-act-1978-recopy-2026-12 p-90c710bf01982876c4d3850a (context by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f, lk-2e634006-dfbf-4305-a627-793dff04b422)

```text
Art. 128. De werkgever moet aan de inwonende student die arbeidsongeschikt is, een behoorlijke huisvesting en passende verzorging verstrekken, zolang zulks nodig is.
De kosten van dokter, chirurg, apotheker en ziekenhuisverpleging komen niet ten laste van de werkgever, onverminderd de bepalingen van de wetgeving op de arbeidsongevallen.
Indien de student hierom vraagt, is de werkgever gehouden bij ziekte of ongeval van de student de door deze aangewezen persoon daarvan in kennis te stellen; indien de student een niet-ontvoogde minderjarige is, moet de werkgever de persoon verwittigen die de student gewoonlijk onder zijn hoede heeft.
```

### employment-contracts-act-1978-recopy-2026-12 p-4ae8aa2a281314333f6f349f (context by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f, lk-2e634006-dfbf-4305-a627-793dff04b422)

```text
Art. 125. (Een afschrift van de in artikel 123 bedoelde overeenkomst wordt binnen zeven dagen, volgend op het begin van de uitvoering van de overeenkomst, door de werkgever meegedeeld aan de door de Koning aangewezen ambtenaar, samen met het afschrift van het bewijsschrift van ontvangst door de student van het arbeidsreglement bedoeld in artikel 15 van de wet van 8 april 1965 tot instelling van de arbeidsreglementen.) <W 1995-03-21/32, art. 2, 034; Inwerkingtreding : 01-05-1995>
Na advies van het bevoegde paritair comité kan de Koning bijzondere modaliteiten vaststellen voor de mededeling van het afschrift van de overeenkomst.
(De werkgever die de gegevens zoals door de Koning bepaald krachtens artikel 38 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels, heeft medegedeeld aan de instelling, die belast is met de inning van de sociale zekerheidsbijdragen, overeenkomstig de door de Koning bepaalde nadere regelen, is vrijgesteld van de verplichting tot het meedelen aan de overeenkomstig het eerste lid door de Koning aangewezen ambtenaar van de afschriften bedoeld in hetzelfde lid.) <W 2002-02-21/39, art. 2, 051; Inwerkingtreding : 01-10-2001>
```

### employment-contracts-act-1978-recopy-2026-12 p-f15a9a60a7cea4e37ef7aab0 (context by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f, lk-2e634006-dfbf-4305-a627-793dff04b422)

```text
Art. 39ter.[1 § 1. Wanneer een werknemer bij ontslag gegeven door de werkgever recht heeft op een opzeggingstermijn die, berekend overeenkomstig de bepalingen van deze wet, theoretisch minstens 30 weken bedraagt op het ogenblik van het door de werkgever gegeven ontslag, heeft hij recht op een eenmalig forfaitair budget van 1.800 euro met het oog op het volgen en bekostigen van inzetbaarheidsbevorderende maatregelen.
Onder inzetbaarheidsbevorderende maatregelen verstaat men elke maatregel, inzonderheid de opleiding en de begeleiding waaraan de werknemer deelneemt, die wordt verstrekt door een professionele dienstverlener en die bedoeld is om de werknemer in staat te stellen zelf binnen een zo kort mogelijke termijn een betrekking bij een nieuwe werkgever te vinden of een beroepsbezigheid als zelfstandige te ontplooien. Tot die maatregelen behoren met name doch niet uitsluitend: bijkomend outplacement bovenop het outplacement waarop de werknemer reeds recht heeft op grond van de bepalingen van de wet van 5 september 2001 tot verbetering van de werkgelegenheidsgraad van de werknemers, een door de bevoegde overheden erkende opleiding of omscholing, loopbaancoaching of -begeleiding.
De Koning kan bij een besluit, vastgesteld na overleg in de Ministerraad, het bedrag van het in het eerste lid bedoelde budget verhogen of verlagen.
§ 2. Het in dit artikel bedoelde budget wordt gefinancierd door middel van de werkgeversbijdragen die verschuldigd zijn op het theoretische gedeelte van de opzeggingstermijn dat meer bedraagt dan twee derden van de opzeggingstermijn, met een minimum evenwel van 26 weken, of op de met dat gedeelte overeenstemmende opzeggingsvergoeding. De Rijksdienst voor Sociale Zekerheid houdt deze werkgeversbijdragen in en stort deze door naar de Rijksdienst voor Arbeidsvoorziening overeenkomstig artikel 38, § 3vicies bis van de wet van 29 juni 1981 houdende de algemene beginselen van de sociale zekerheid voor werknemers.
In geval een opzeggingstermijn wordt toegepast, worden de werkgeversbijdragen die overeenstemmen met het theoretische gedeelte van de opzeggingstermijn dat meer bedraagt dan twee derden van de opzeggingstermijn, met een minimum evenwel van 26 weken, vanaf het begin van de lopende opzeggingstermijn ingehouden [2 ...]2.
§ 3. De werknemer die het budget wil opnemen waarop hij overeenkomstig dit artikel recht heeft, dient daartoe een aanvraag in bij de Rijksdienst voor Arbeidsvoorziening overeenkomstig de door de Koning vastgestelde modaliteiten.
Wanneer de werknemer is ontslagen met toepassing van een opzeggingstermijn heeft hij vanaf het begin van de opzeggingstermijn het recht om, met behoud van loon, van het werk afwezig te zijn om de inzetbaarheidsverhogende maatregelen te volgen waarop hij overeenkomstig dit artikel recht heeft.
In afwijking van het tweede lid, heeft de werknemer die in toepassing van artikel 37/13 een transitietraject volgt, tijdens de duurtijd van dit transitietraject niet het recht om met behoud van loon van het werk afwezig te zijn om inzetbaarheidsbevorderende maatregelen te volgen.
Wanneer de werknemer is ontslagen met toepassing van een opzeggingsvergoeding, dient hij zich beschikbaar te houden om de inzetbaarheidsbevorderende maatregelen te volgen die hem worden voorgesteld. Deze verplichting voor de werknemer vervalt van zodra de werknemer een nieuwe arbeidsrelatie aangaat of een zelfstandige beroepsbezigheid ontplooit.
§ 4. De bepalingen van dit artikel zijn niet van toepassing op de werknemers die worden ontslagen in het kader van een herstructurering, bedoeld bij artikel 31 van de wet van 23 december 2005 betreffende het generatiepact.
§ 5. De bepalingen van dit artikel maken het voorwerp uit van een evaluatie door de Nationale Arbeidsraad en door het Beheerscomité van de Rijksdienst voor Arbeidsvoorziening [2 voor 1 juni 2026]2.]1
----------
(1)<W 2024-05-15/19, art. 139, 116; Inwerkingtreding : 01-04-2025>
(2)<W 2026-05-18/10, art. 10, 119; Inwerkingtreding : 11-06-2026>
```

### employment-contracts-act-1978-recopy-2026-12 p-e0939b533a03a3e41ab1caf9 (cited by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f, lk-2e634006-dfbf-4305-a627-793dff04b422, lk-3dfbee39-2b7e-4685-9df5-34ecc66199cb)

```text
Art. 40.[1 § 1. Is de overeenkomst voor een bepaalde tijd of voor een duidelijk omschreven werk aangegaan, dan is de partij die de overeenkomst beëindigt zonder dringende reden vóór het verstrijken van de termijn gehouden de andere partij een vergoeding te betalen, die gelijk is aan het bedrag van het loon dat verschuldigd is tot het bereiken van die termijn, zonder echter het dubbel te mogen overtreffen van het loon dat overeenstemt met de duur van de opzeggingstermijn die in acht had moeten worden genomen indien de overeenkomst zonder tijdsbepaling was gesloten.
§ 2. In afwijking van paragraaf 1, kan elke partij de overeenkomst die voor een bepaalde tijd of voor een duidelijk omschreven werk is aangegaan vóór het verstrijken van de termijn zonder dringende reden beëindigen tijdens de eerste helft van de overeengekomen duurtijd en zonder dat de periode waarin opzegging mogelijk is zes maanden kan overschrijden, mits naleving van de opzeggingstermijnen bepaald in artikel 37/2.
De bepalingen van artikel 37, § 1, gelden voor de in het eerste lid bedoelde opzeggingstermijnen.
De opzeggingstermijnen bedoeld in het eerste lid nemen een aanvang overeenkomstig artikel 37/1.
De partij die de overeenkomst bedoeld in het eerste lid, vóór het verstrijken van de termijn, tijdens de eerste helft van de overeengekomen duurtijd van de overeenkomst en zonder dat de periode van zes maanden is overschreden, beëindigt zonder dringende reden en zonder inachtneming van de opzeggingstermijn vastgesteld in het eerste lid, is gehouden de andere partij een vergoeding te betalen die gelijk is aan het loon dat overeenstemt met hetzij de duur van de opzeggingstermijn bepaald in het eerste lid, hetzij het resterende gedeelte van die termijn.
§ 3. Wanneer de partijen verscheidene opeenvolgende arbeidsovereenkomsten voor een bepaalde tijd of voor een duidelijk omschreven werk hebben gesloten waarvan de opeenvolging gerechtvaardigd is overeenkomstig artikel 10 of 10bis, kan de mogelijkheid van opzegging bepaald bij paragraaf 2 slechts worden toegepast op de eerste overeenkomst die de partijen hebben gesloten.
§ 4. De opzeggingsvergoeding die verschuldigd is met toepassing van dit artikel, wordt berekend overeenkomstig artikel 39.
§ 5. Onverminderd het bepaalde in paragrafen 1 en 2, betaalt de werkgever die het bepaalde in artikel 40 van de arbeidswet van 16 maart 1971 niet in acht neemt, de in het derde lid van voormeld artikel 40 voorziene vergoeding.]1
----------
(1)<W 2013-12-26/08, art. 15, 080; Inwerkingtreding : 01-01-2014>
```

### employment-contracts-act-1978-recopy-2026-12 p-3f8f1312406a9590e3564e0a (cited by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f, lk-2e634006-dfbf-4305-a627-793dff04b422, lk-3dfbee39-2b7e-4685-9df5-34ecc66199cb)

```text
Art. 41.[1 § 1. Tijdens de opzeggingstermijn mag de werknemer, binnen de grenzen bepaald in de paragrafen 2 tot 4, met behoud van loon van het werk wegblijven om een nieuwe dienstbetrekking te zoeken.
§ 2. Tijdens de laatste zesentwintig weken van de opzeggingstermijn mag de werknemer van dit recht om van het werk afwezig te zijn een- of tweemaal per week gebruik maken mits de duur van deze afwezigheid in totaal niet meer dan een arbeidsdag per week bedraagt. Tijdens de voorafgaande periode mag hij slechts één halve dag per week afwezig zijn.
§ 3. In afwijking van paragraaf 2, mag de werknemer die geniet van een outplacementbegeleiding bedoeld in hoofdstuk V van de wet van 5 september 2001 tot verbetering van de werkgelegenheidsgraad van de werknemers, tijdens de volledige duur van de opzeggingstermijn een- of tweemaal per week van het werk afwezig zijn mits de duur van deze afwezigheid in totaal niet meer dan een arbeidsdag per week bedraagt.
§ 4. De bepalingen van de paragrafen 2 en 3 zijn van toepassing op de deeltijds tewerkgestelde werknemer, evenwel in verhouding tot de duur van zijn arbeidsprestaties.]1
----------
(1)<W 2013-12-26/08, art. 16, 080; Inwerkingtreding : 01-01-2014>
```

### employment-contracts-act-1978-recopy-2026-12 p-ff344a3bcaea2f28763e27e1 (context by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f, lk-2e634006-dfbf-4305-a627-793dff04b422)

```text
Art. 11bis.<W 1981-06-23/04, art. 1, 003> De arbeidsovereenkomst gesloten voor deeltijdse arbeid moet voor iedere werknemer afzonderlijk schriftelijk worden vastgesteld, uiterlijk op het tijdstip waarop de werknemer de uitvoering van zijn overeenkomst aanvangt.
Dit geschrift moet de overeengekomen deeltijdse arbeidsregeling en werkrooster vermelden.
Het werkrooster van deeltijdse arbeid kan variabel zijn. [2 In dat geval wordt het vastgesteld volgens de regels bepaald in het arbeidsreglement. Dit moet blijken uit de in het eerste lid bedoelde overeenkomst, die daarnaast, in afwijking van het tweede lid, slechts de overeengekomen deeltijdse arbeidsregeling moet vermelden.]2 (De wekelijkse arbeidsduur, berekend overeenkomstig de bepalingen vastgesteld door artikel 26bis, § 1, [1 zevende lid]1, van de arbeidswet van 16 maart 1971, moet echter gemiddeld worden gerespecteerd over een periode van maximum één trimester. Een collectieve arbeidsovereenkomst, gesloten overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités (of, bij ontstentenis, het arbeidsreglement) kan de periode verlengen tot maximum één jaar. Ze kan verlengd worden door de Koning voor de werknemers en de werkgevers die niet onderworpen zijn aan de wet van 5 december 1968.) <W 1989-12-22/31, art. 182, 019; Inwerkingtreding : 30-03-1990> <W 1996-07-26/32, art. 40, 038; Inwerkingtreding : onbepaald > <W 1998-12-04/31, art. 10, 041; Inwerkingtreding : 27-12-1998>
[2 Zo er geen overeenkomstig de voorgaande leden gesteld geschrift is, kan de werknemer de deeltijdse arbeidsregeling en werkrooster kiezen die hem het meest gunstig zijn onder dewelke die worden toegepast in de onderneming.]2
(De wekelijkse arbeidsduur van de deeltijds tewerkgestelde werknemer die in de bij het eerste lid bedoelde overeenkomst is overeengekomen, mag niet lager liggen dan een [3 tiende]3 van de wekelijkse arbeidsduur van de voltijds tewerkgestelde werknemers die in de onderneming tot dezelfde categorie behoren. Bij ontstentenis van voltijds tewerkgestelde werknemers die in de onderneming tot dezelfde categorie behoren moet men zich houden aan de arbeidsduur die in dezelfde bedrijfssector van toepassing is.
De Koning kan, bij in Ministerraad overlegd besluit, en onder de voorwaarden die Hij vaststelt, toestaan dat afgeweken wordt van de grens van een [3 tiende]3 in de bedrijfstakken, de bedrijfscategorieën of de ondernemingstakken of voor de categorieën van werknemers of werken waarop deze grens niet kan toegepast worden.
(Een zelfde afwijking kan eveneens worden vastgesteld in een collectieve arbeidsovereenkomst, gesloten overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités.
Indien deze collectieve arbeidsovereenkomst wordt afgesloten buiten het bevoegd paritair orgaan, dient zij te worden goedgekeurd door dit paritair orgaan.) <W 2005-07-20/41, art. 96, 060; Inwerkingtreding : 08-08-2005>
Wanneer de overeenkomst prestaties vastlegt die lager liggen dan de grenzen die door of krachtens deze wet zijn vastgesteld, is het loon nochtans verschuldigd op basis van deze minimumgrenzen.) <W 1989-12-22/31, art. 182, 019; Inwerkingtreding : 30-03-1990>
----------
(1)<W 2013-08-17/26, art. 5, 079; Inwerkingtreding : 01-10-2013 (zie KB 2013-09-11/02, art. 8 >
(2)<W 2017-03-05/03, art. 57, 085; Inwerkingtreding : 01-10-2017>
(3)<W 2026-05-18/10, art. 5, 119; Inwerkingtreding : 01-06-2026>
```

### employment-contracts-act-1978-recopy-2026-12 p-0fba22ef30c84a2e4765b228 (cited by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f, lk-2e634006-dfbf-4305-a627-793dff04b422)

```text
Art. 11ter.(§ 1.) <W 1985-01-22/30,art. 58, 009> Hij die een werknemer vervangt wiens arbeidsovereenkomst is geschorst om een andere reden dan gebrek aan werk wegens economische oorzaken, slecht weer, staking of lock-out, kan in dienst worden genomen onder voorwaarden die afwijken van deze wet, wat de duur van de overeenkomst en de opzeggingstermijn betreft.
De reden, de identiteit van de vervangen werknemer(s) en de voorwaarden van die indienstneming moeten schriftelijk voor elke werknemer afzonderlijk worden vastgesteld uiterlijk op het tijdstip waarop deze werknemer in dienst treedt.
De duur van de overeenkomstig de bepalingen van dit artikel gesloten vervangingsovereenkomst mag niet langer zijn dan twee jaar.
Wanneer de partijen verschillende opeenvolgende vervangingsovereenkomsten hebben gesloten, zonder dat er een onderbreking is, toe te schrijven aan de werknemer, mag de totale duur van die opeenvolgende overeenkomsten niet langer zijn dan twee jaar.
Is er geen geschrift of werd de door het derde en het vierde lid bepaalde termijn van twee jaar overschreden, dan gelden voor die overeenkomst dezelfde voorwaarden als voor de overeenkomst voor onbepaalde tijd.
(§ 2. De bepalingen van § 1 kunnen eveneens toegepast worden wanneer een werknemer wordt in dienst genomen ter vervanging van een persoon wiens rechtspositie eenzijdig door de overheid is geregeld en die zijn ambt niet of slechts deeltijds uitoefent.) <W 1991-07-20/31, art. 114, 025; Inwerkingtreding : 1991-08-11>
[1 § 3. De bepalingen van paragraaf 1 kunnen eveneens worden toegepast wanneer een werknemer wordt in dienst genomen om een arbeidsongeschikte werknemer, die met toepassing van artikel 31/1 van deze wet tijdelijk met akkoord van de werkgever een aangepast of ander werk uitvoert, te vervangen voor de arbeidsuren uit zijn normale arbeidsregeling waarop die arbeidsongeschikte werknemer geen arbeidsprestaties levert.]1
----------
(1)<W 2018-01-15/02, art. 25, 086; Inwerkingtreding : 15-02-2018>
```

### employment-contracts-act-1978-recopy-2026-12 p-dffcaf1c169ee4f877187075 (context by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f, lk-2e634006-dfbf-4305-a627-793dff04b422)

```text
Art. 11quater. [1 Onverminderd de artikelen 10, 10bis en 11ter, en onverminderd artikel 104 van de Herstelwet van 22 januari 1985 houdende sociale bepalingen, mag de totale duur van de opeenvolging van één of meerdere arbeidsovereenkomsten voor een bepaalde tijd of voor een duidelijk omschreven werk en één of meerdere vervangingsovereenkomsten zonder dat er een onderbreking is, toe te schrijven aan de werknemer, niet langer zijn dan twee jaar. Wordt deze duur overschreden, dan gelden voor die overeenkomst dezelfde voorwaarden als voor de overeenkomst voor onbepaalde tijd.
Voor de toepassing van het eerste lid wordt eenmalig buiten beschouwing gelaten, de vervangingsovereenkomst die volgt op verschillende opeenvolgende arbeidsovereenkomsten voor een bepaalde tijd of voor een duidelijk omschreven werk die gerechtvaardigd zijn wegens de aard van het werk of wegens andere wettige redenen zoals bedoeld in artikel 10, zonder dat evenwel de totale duur van deze opeenvolging van overeenkomsten langer mag zijn dan drie jaar.]1
----------
(1)<Ingevoegd bij W 2023-03-20/08, art. 2, 111; Inwerkingtreding : 08-05-2023>
```

### employment-contracts-act-1978-recopy-2026-12 p-3222154e907f934a806f2c01 (context by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f, lk-6cd24916-bd5d-41c3-8a0c-4b6d491147d4; excerpt; retrieve the complete passage with source.passages)

```text
Art. 34.[1 § 1. De arbeidsongeschiktheid ten gevolge van ziekte of ongeval, waardoor het voor de werknemer definitief onmogelijk wordt om het overeengekomen werk te verrichten, kan slechts een einde maken aan de arbeidsovereenkomst wegens overmacht nadat de procedure bepaald in paragraaf 2 gevolgd werd.
De procedure bepaald in paragraaf 2 kan slechts worden opgestart wanneer de werknemer gedurende een termijn van ten minste [2 zes]2 maanden ononderbroken arbeidsongeschikt is, en voor zover voor de werknemer geen re-integratietraject bedoeld in de codex over het welzijn op het werk lopende is. Deze termijn van [2 zes]2 maanden wordt onderbroken wanneer de werknemer effectief het werk hervat, tenzij de werknemer binnen de eerste veertien dagen van deze werkhervatting opnieuw arbeidsongeschikt wordt, in welk geval deze termijn wordt geacht niet onderbroken te zijn.
§ 2. De werknemer of de werkgever geeft aan de andere partij, evenals aan de preventieadviseur-arbeidsarts van de onderneming, door middel van een aangetekende zending, kennis van de intentie om na te gaan of het voor de werknemer definitief onmogelijk is om het overeengekomen werk te verrichten overeenkomstig de bijzondere procedure in boek I, titel 4, hoofdstuk VI, afdeling 3, van de codex over het welzijn op het werk. De kennisgeving die uitgaat van de werkgever maakt melding van het recht van de werknemer om, overeenkomstig deze bijzondere procedure opgenomen in de codex over het welzijn op het werk, aan de preventieadviseur-arbeidsarts te vragen dat de mogelijkheden voor aangepast of ander werk onderzocht worden, indien wordt vastgesteld dat het voor hem onmogelijk is het overeengekomen werk te verrichten. De kennisgeving die uitgaat van de werkgever maakt tevens melding van het recht van de werknemer om zich tijdens deze procedure te laten bijstaan door de vakbondsafvaardiging van de onderneming, overeenkomstig de bepalingen van de collectieve arbeidsovereenkomst nr. 5 van 24 mei 1971 betreffende het statuut van de syndicale afvaardigingen van het personeel der ondernemingen.
Na ontvangst van de kennisgeving bedoeld in het eerste lid, doorloopt de preventieadviseur-arbeidsarts de bijzondere procedure zoals bepaald in boek I, titel 4, hoofdstuk VI, afdeling 3, van de codex over het welzijn op het werk.
De arbeidsovereenkomst kan slechts beëindigd worden wegens medische overmacht wanneer uit de vaststelling van de preventieadviseur-arbeidsarts waartegen geen beroep meer mogelijk is, of uit het resultaat van de beroepsprocedure opgenomen in de codex over het welzijn op het werk, blijkt dat het voor de werknemer definitief onmogelijk is om het overeengekomen werk te verrichten, en:
1° de werknemer niet gevraagd heeft de mogelijkheden voor aangepast of ander werk te onderzoeken overeenkomstig de bijzondere procedure in boek I, titel 4, hoofdstuk VI, afdeling 3, van de codex over het welzijn op het werk, hetzij,
2° de werknemer gevraagd heeft de mogelijkheden voor aangepast of ander werk te onderzoeken en de werkgever, overeenkomstig de bijzondere procedure in boek I, titel 4, hoofdstuk VI, afdeling 3, van de codex over het welzijn op het werk, het gemotiveerd verslag waarin hij toelicht waarom het opmaken van een plan voor aangepast of ander werk technisch of objectief onmogelijk is of om gegronde redenen redelijkerwijze niet kan worden geëist, heeft bezorgd aan de werknemer en aan de preventieadviseur-arbeidsarts, hetzij,
3° de werknemer gevraagd heeft de mogelijkheden voor aangepast of ander werk te onderzoeken en de werkgever, overeenkomstig de bijzondere procedure in boek I, titel 4, hoofdstuk VI, afdeling 3, van de codex over het welzijn op het werk, het plan voor aangepast of ander werk dat door de werknemer geweigerd is, heeft bezorgd aan de werknemer en aan de preventieadviseur-arbeidsarts.
Indien uit de vaststelling van de preventieadviseur-arbeidsarts, of uit het resultaat van de beroepsprocedure opgenomen in de codex over het welzijn op het werk, niet blijkt dat het voor de werknemer definitief onmogelijk is om het overeengekomen werk te verrichten, eindigt deze procedure zonder gevolg. De meest gerede partij kan de procedure bedoeld in deze paragraaf slechts opnieuw opstarten wanneer de werknemer opnieuw gedurende een termijn van ten minste [2 zes]2 maanden ononderbroken arbeidsongeschikt is, zoals bepaald in het eerste lid, te rekenen vanaf de dag na de ontvangst van de vaststelling van de preventieadviseur-arbeidsarts, hetzij, indien de werknemer beroep heeft ingediend tegen deze vaststelling, vanaf de dag na de ontvangst het resultaat van de beroepsprocedure.
§ 3. De preventieadviseur-arbeidsarts kan de persoonsgegevens, met inbegrip van gegevens betreffende de gezondheid van de werknemer, die noodzakelijk zijn voor de vaststellingen en aanbevelingen bedoeld in het kader van de bijzondere procedure opgenomen in boek I, titel 4, hoofdstuk VI, afdeling 3, van de codex over het welzijn op het werk opvragen en verwerken. Hij kan deze gegevens mits toestemming van de werknemer uitwisselen met andere binnen het kader van deze procedure betrokken artsen en derden, zoals bepaald in artikel I.4-73.- § 3 van de codex over het welzijn op het werk, en met de arts-sociaal inspecteur, met respect voor het medisch beroepsgeheim en de vertrouwelijkheid van de gegevens. De preventieadviseur-arbeidsarts is de verwerkingsverantwoordelijke in de zin van de Verordening (EU) 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG. De maximale bewaartermijn van deze persoonsgegevens is vijf jaar na het einde van de arbeidsovereenkomst.
§ 4. Dit artikel doet geen afbreuk aan het recht om de arbeidsovereenkomst te beëindigen mits een opzeggingstermijn wordt nageleefd of een vergoeding wordt betaald overeenkomstig de bepalingen van deze wet.
[... 144 more characters]
```

### employment-contracts-act-1978-recopy-2026-12 p-7143b5e61767c963e7b0c3c5 (cited by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f, lk-6cd24916-bd5d-41c3-8a0c-4b6d491147d4)

```text
Art. 35. Elke partij kan de overeenkomst zonder opzegging of vóór het verstrijken van de termijn beëindigen om een dringende reden die aan het oordeel van de rechter wordt overgelaten en onverminderd alle eventuele schadeloosstellingen.
Onder dringende reden wordt verstaan de ernstige tekortkoming die elke professionele samenwerking tussen de werkgever en de werknemer onmiddellijk en definitief onmogelijk maakt.
Ontslag om een dringende reden mag niet meer zonder opzegging of vóór het verstrijken van de termijn worden gegeven, wanneer het feit ter rechtvaardiging ervan sedert ten minste drie werkdagen bekend is aan de partij die zich hierop beroept.
(Alleen de dringende reden waarvan kennis is gegeven binnen drie werkdagen na het ontslag kan worden aangevoerd ter rechtvaardiging van het ontslag zonder opzegging of vóór het verstrijken van de termijn.
Op straffe van nietigheid, geschiedt de kennisgeving van de dringende reden hetzij bij een ter post aangetekende brief, hetzij bij gerechtsdeurwaardersexploot.
Deze kennisgeving kan ook geschieden door afgifte van een geschrift aan de andere partij.
De handtekening van deze partij op het duplicaat van dit geschrift geldt enkel als bericht van ontvangst van de kennisgeving.
De partij die een dringende reden inroept, dient hiervan het bewijs te leveren; bovendien moet zij bewijzen dat zij de termijnen voorzien in het derde en vierde lid geëerbiedigd heeft.) <W 1985-07-18/33, art. 7, 011>
```

### employment-contracts-act-1978-recopy-2026-12 p-5cbcce2ebe8773570a1f2e73 (context by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f, lk-6cd24916-bd5d-41c3-8a0c-4b6d491147d4)

```text
Art. 36. Nietig zijn de bedingen waarbij wordt bepaald dat het huwelijk, het moederschap en het bereiken van de wettelijke of conventionele pensioengerechtigde leeftijd een einde maken aan de overeenkomst.
```

### unified-status-act-2013-12-26 p-e6b33f8f336cd7bb5baa80f7 (context by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
Art. 4. In dezelfde wet wordt een artikel 37/3 ingevoegd, luidende :
"Art. 37/3. Van de opzeggingstermijnen bepaald in artikel 37/2, kan niet worden afgeweken bij een collectieve arbeidsovereenkomst gesloten in een paritair comité of paritair subcomité.".
```

### employment-contracts-act-1978-recopy-2026-12 p-738a85d05509270b4cd739b3 (context by lk-228eea22-b377-41e6-b6d4-39a5ade3e5bb)

```text
Art. 85.
<Opgeheven bij W 2013-12-26/08, art. 53, 080; Inwerkingtreding : 01-01-2014>
```

### employment-contracts-act-1978-recopy-2026-12 p-48ffa781d2b3d3fd16b56aaa (cited by lk-228eea22-b377-41e6-b6d4-39a5ade3e5bb)

```text
Art. 86.§ 1. De bepalingen van artikel 65 zijn toepasselijk op de arbeidsovereenkomst voor bedienden.
§ 2. Wat de hierna bedoelde ondernemingen en bedienden betreft, kan, in de vormen en onder de voorwaarden vastgesteld in een in de schoot van de Nationale Arbeidsraad afgesloten overeenkomst worden afgeweken van het bepaalde in artikel 65, § 2, vijfde lid, 2° en 3°, alsook van het bepaalde in § 2, negende lid, van hetzelfde artikel, in zoverre daarin voorzien wordt dat het beding geen uitwerking heeft wanneer aan de overeenkomst een einde wordt gemaakt, ofwel [1 gedurende de eerste zes maanden vanaf de aanvang van de overeenkomst]1 ofwel na deze periode door de werkgever zonder dringende reden. Deze afwijkingen geven recht op het betalen van een vergoeding door de werkgever tenzij hij aan de effectieve toepassing van het concurrentiebeding verzaakt.
De ondernemingen waarop dit afwijkingsbeding kan worden toegepast zijn die welke beantwoorden aan een van de twee of aan de twee navolgende voorwaarden :
a) een internationaal activiteitsveld hebben of belangrijke economische, technische of financiële belangen hebben op de internationale markten;
b) over een eigen dienst voor onderzoek beschikken.
In deze ondernemingen kan het afwijkingsbeding worden toegepast op de bedienden die zijn tewerkgesteld aan werken die hen rechtstreeks of onrechtstreeks in staat stellen kennis te verkrijgen van praktijken die eigen zijn aan de onderneming en waarvan het benutten, buiten de onderneming, voor deze laatste nadelig kan zijn.
----------
(1)<W 2013-12-26/08, art. 19, 080; Inwerkingtreding : 01-01-2014>
Afdeling 2.
<Opgeheven bij W 2013-12-26/08, art. 54, 080; Inwerkingtreding : 01-01-2014>
```

### employment-contracts-act-1978-recopy-2026-12 p-467fcdd554cf299c343debc6 (context by lk-228eea22-b377-41e6-b6d4-39a5ade3e5bb)

```text
Art. 86/1.
<Opgeheven bij W 2013-12-26/08, art. 54, 080; Inwerkingtreding : 01-01-2014>
```

### employment-contracts-act-1978-recopy-2026-12 p-c306b6652645cb47a4c6b43f (context by lk-228eea22-b377-41e6-b6d4-39a5ade3e5bb)

```text
(NOTA : de bedragen van 16.100 EUR en 32.200 EUR worden bij indexering gebracht op 26.418 EUR en op 52.836 EUR <VARIA 2003-11-28/30, art. M, 057; Inwerkingtreding : 01-01-2004>)
(NOTA : de bedragen van 16.100 EUR en 32.200 EUR worden bij indexering gebracht op 26.912 EUR en 53.825 EUR <VARIA 2004-12-10/30, art. M, 059; Inwerkingtreding : 01-01-2005>)
(NOTA : de bedragen van 16.100 EUR en 32.200 EUR worden bij indexering gebracht op 27.597 EUR en 55.193 EUR <VARIA 2005-12-02/30, art. M, 061; Inwerkingtreding : 01-01-2006>)
(NOTA : de bedragen van 16.100 EUR en van 32.200 EUR worden bij indexering gebracht op 28.093 EUR en op 56.187 EUR <VARIA 2006-12-07/31, art. M, 063; Inwerkingtreding : 01-01-2007>)
(NOTA : de bedragen van 16.100 EUR en 32.200 EUR worden bij indexering gebracht op 28.580 EUR en 57.162 EUR <VARIA 2007-11-30/31, art. M, Inwerkingtreding : 01-01-2008>>)
(NOTA : de bedragen van 16.100 EUR en 32.200 EUR worden bij indexering gebracht op 29.729 EUR en 59.460 EUR <VARIA 2008-11-12/30, art. M, Inwerkingtreding : 01-01-2009>)
(NOTA : de bedragen van 16.100 EUR en 32.200 EUR worden bij indexering gebracht op 30.327 EUR en 60.654 EUR <VARIA 2009-10-27/01, art. M; Inwerkingtreding : 01-01-2010>)
(NOTA : de bedragen van 16.100 EUR en 32.200 EUR worden bij indexering gebracht op 30.535 EUR en 61.071 EUR)<VARIA 2010-11-12/14, art. M; Inwerkingtreding : 01-01-2011>
(NOTA : de bedragen van 16.100 EUR en 32.200 EUR worden bij indexering gebracht op 31.467 EUR en 62.934 EUR <VARIA 2011-11-22/01, art. M, 075; Inwerkingtreding : 01-01-2012>
(NOTA : de bedragen van 16.100 EUR en 32.200 EUR worden bij indexering gebracht op 32.254 EUR en 64.508 EUR <VARIA 2012-10-23/04, art. M; Inwerkingtreding : 01-01-2013>)
(NOTA : de bedragen van 16.100 EUR en 32.200 EUR worden bij indexering gebracht op 32.886 EUR en 65.771 EUR <VARIA 2013-10-25/01, art. M; Inwerkingtreding : 01-01-2014>)
(NOTA : de bedragen van 16.100 EUR en 32.200 EUR worden bij indexering gebracht op 33.203 EUR en 66.406 EUR <VARIA 2014-12-09/01, art. M; Inwerkingtreding : 01-01-2015>)
(NOTA : het bedrag van 16.100 EUR en 32.200 EUR worden bij indexering gebracht op 33.221 EUR en 66.441 EUR <VARIA 2015-11-04/01, art. M; Inwerkingtreding : 01-01-2016>)
Bij blijvend meningsverschil tussen de werkgever en de representatieve werknemersorganisaties, kan de meest gerede partij het advies inwinnen van de commissie van goede diensten, opgericht bij de collectieve arbeidsovereenkomst van 12 februari 1970 betreffende het afwijkingsbeding van niet-mededinging.
Wanneer het jaarloon ((32 200) EUR) overschrijdt, kan het concurrentiebeding rechtsgeldig in de arbeidsovereenkomsten worden ingeschreven, behalve voor de categorieën van functies of voor de functies die bij een in paritair comité of paritair subcomité gesloten collectieve arbeidsovereenkomst zijn uitgesloten. Bij ontstentenis van bij vorengenoemde paritaire organen gesloten overeenkomst en na mislukking van de verzoeningsprocedure, kunnen deze categorieën van functies of deze functies worden vastgesteld op ondernemingsniveau volgens de in § 2, tweede en derde lid, van onderhavig artikel bepaalde procedure. <KB 1984-12-14/33, art. 1, 008> <KB 2000-07-20/66, art. 1, 046; Inwerkingtreding : 01-01-2002>
(NOTA : het bedrag van 32 200 EUR wordt bij indexering gebracht op 50.554 EUR <VARIA 2001-10-30/30, art. M, 048; Inwerkingtreding : 01-01-2002>)
(NOTA : het bedrag van 32 200 EUR wordt bij indexering gebracht op 51 842 EUR <VARIA 2002-11-07/30, art. M, 055; Inwerkingtreding : 01-01-2003>)
(NOTA : het bedrag van 32 200 EUR wordt bij indexering gebracht op 52.836 EUR <VARIA 2003-11-28/30, art. M, 057; Inwerkingtreding : 01-01-2004>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 53.825 EUR <VARIA 2004-12-10/30, art. M, 059; Inwerkingtreding : 01-01-2005>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 55.193 EUR <VARIA 2005-12-02/30, art. M, 061; Inwerkingtreding : 01-01-2006>)
```

### employment-contracts-act-1978-recopy-2026-12 p-f95308f099429ce76abbbfe9 (cited by lk-228eea22-b377-41e6-b6d4-39a5ade3e5bb)

```text
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 56.187 EUR <VARIA 2006-12-07/31, art. M, 063; Inwerkingtreding : 01-01-2007>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 57.162 EUR <VARIA 2007-11-30/31, art. M, Inwerkingtreding : 01-01-2008>
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 59.460 EUR <VARIA 2008-11-12/30, art. M, Inwerkingtreding : 01-01-2009>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 60.654 EUR <VARIA 2009-10-27/01, art. M; Inwerkingtreding : 01-01-2010>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 61.071 EUR )<VARIA 2010-11-12/14, art. M; Inwerkingtreding : 01-01-2011>
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 62.934 EUR <VARIA 2011-11-22/01, art. M, 075; Inwerkingtreding : 01-01-2012>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 64.508 EUR <VARIA 2012-10-23/04, art. M; Inwerkingtreding : 01-01-2013>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 65.771 EUR <VARIA 2013-10-25/01, art. M; Inwerkingtreding : 01-01-2014>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 66.406 EUR <VARIA 2014-12-09/01, art. M; Inwerkingtreding : 01-01-2015>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 66.441 EUR <VARIA 2015-11-04/01, art. M; Inwerkingtreding : 01-01-2016>)
De geldigheid van elk concurrentiebeding is bovendien ondergeschikt aan de navolgende voorwaarden :
1° het moet betrekking hebben op soortgelijke activiteiten;
2° het moet geografisch worden beperkt tot de plaatsen waar de werkman de werkgever werkelijk concurrentie kan aandoen, gelet op de aard van de onderneming en haar actieradius. Het mag niet verder reiken dan 's lands grondgebied;
3° het mag niet langer lopen dan twaalf maanden vanaf de dag dat de dienstbetrekking een einde heeft genomen;
4° het moet voorzien in de betaling van een enige en forfaitaire compensatoire vergoeding door de werkgever, tenzij hij binnen een termijn van vijftien dagen te rekenen vanaf het ogenblik van de stopzetting van de overeenkomst afziet van de werkelijke toepassing van het concurrentiebeding.
Het minimumbedrag van die vergoeding is gelijk aan de helft van het brutoloon van de werkman dat overeenstemt met de toepassingsduur van het beding. De basis van dat bedrag wordt gevormd door het brutoloon dat de werkman heeft ontvangen gedurende de maand voorafgaand aan de dag waarop de dienstbetrekking een einde heeft genomen.
Voor de werklieden met een geheel of gedeeltelijk veranderlijk loon wordt dat bedrag voor het veranderlijke gedeelte berekend op het gemiddelde brutoloon van de twaalf maanden die de dag van de beëindiging van de overeenkomst voorafgaan.
Het beding moet, op straffe van nietigheid, worden vastgelegd in een geschrift dat de toepassingsmodaliteiten van de hierboven opgesomde voorwaarden bepaalt. De paritaire comités of de paritaire subcomités kunnen deze modaliteiten nader bepalen in het licht van de voorwaarden die eigen zijn aan hun bedrijfstak.
Het beding dat aan de bepalingen van onderhavig artikel voldoet, heeft geen uitwerking wanneer aan de overeenkomst een einde wordt gemaakt, ofwel [1 gedurende de eerste zes maanden vanaf de aanvang van de overeenkomst]1, ofwel na deze periode door de werkgever zonder dringende reden of door de werkman om dringende reden.
Indien de werkman het concurrentiebeding overtreedt, is hij ertoe gehouden aan de werkgever het bedrag terug te storten dat deze laatste ter toepassing van het in § 2, vijfde lid, 4°, van onderhavig artikel neergelegde beginsel heeft uitgekeerd en hij zal hem daarenboven een gelijkwaardig bedrag moeten betalen. Op verzoek van de werkman kan de rechter evenwel het bedrag van de conventioneel vastgestelde vergoeding verminderen, inzonderheid rekening houdend met de veroorzaakte schade en met de werkelijke duur van de periode tijdens welke het beding werd nagekomen. De rechter kan eveneens, op verzoek van de werkgever een hogere schadeloosstelling toewijzen, onder de verplichting het bewijs te leveren van het bestaan en de omvang van de schade.
```

### employment-contracts-act-1978-recopy-2026-12 p-5c884887b5315d44bf1efc03 (context by lk-228eea22-b377-41e6-b6d4-39a5ade3e5bb)

```text
----------
(1)<W 2013-12-26/08, art. 18, 080; Inwerkingtreding : 01-01-2014>
Afdeling 2.
<Opgeheven bij W 2013-12-26/08, art. 40, 080; Inwerkingtreding : 01-01-2014>
```

### employment-contracts-act-1978-recopy-2026-12 p-afab4b4a0761b5a329647668 (context by lk-228eea22-b377-41e6-b6d4-39a5ade3e5bb)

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

### employment-contracts-act-1978-recopy-2026-12 p-de9fd65be2fb90befd11ddbb (cited by lk-228eea22-b377-41e6-b6d4-39a5ade3e5bb)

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

### employment-contracts-act-1978-recopy-2026-12 p-9206c05e2de15eb75ff2a5ee (context by lk-228eea22-b377-41e6-b6d4-39a5ade3e5bb)

```text
Inhoudstafel
TITEL I. _ DE ARBEIDSOVEREENKOMST IN HET ALGEMEEN.
HOOFDSTUK I. _ Algemene bepalingen.
```

### unified-status-act-2013-12-26 p-410555a40393beaa1a6aa1c1 (cited by lk-228eea22-b377-41e6-b6d4-39a5ade3e5bb)

```text
Art. 112. De artikelen 13, 18 tot 20, 22 en 74 zijn van toepassing op de arbeidsovereenkomsten waarvan de uitvoering, zoals overeengekomen door de werkgever en de werknemer, aanvangt vanaf 1 januari 2014.
```

### unified-status-act-2013-12-26 p-03bcdd9e4ff062efd4da28e8 (context by lk-228eea22-b377-41e6-b6d4-39a5ade3e5bb)

```text
Art. 113. De mogelijkheid van opzegging van een arbeidsovereenkomst voor een bepaalde tijd of voor een duidelijk omschreven werk, bepaald bij artikel 40, § 2, van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, gewijzigd door artikel 15, is slechts van toepassing op dergelijke overeenkomsten gesloten vanaf 1 januari 2014.
```

### employment-contracts-act-1978-recopy-2026-12 p-4351803a1ee17ab657459684 (context by lk-2e634006-dfbf-4305-a627-793dff04b422)

```text
Art. 37/11. [1 In geval van opzegging door de werkgever met het oog op een stelsel van werkloosheid met bedrijfstoeslag, kunnen de opzeggingstermijnen worden verkort tot minimaal 26 weken als de onderneming erkend is als onderneming in moeilijkheden of in herstructurering overeenkomstig hoofdstuk VII van het koninklijk besluit van 3 mei 2007 tot regeling van het stelsel van werkloosheid met bedrijfstoeslag.
De Koning bepaalt, bij een besluit vastgesteld na overleg in de Ministerraad, de nadere regels en voorwaarden van deze mogelijkheid.]1
----------
(1)<Ingevoegd bij W 2013-12-26/08, art. 12, 080; Inwerkingtreding : 01-01-2014>
```

### employment-contracts-act-1978-recopy-2026-12 p-d0829336c5cb9ed919f6e385 (context by lk-2e634006-dfbf-4305-a627-793dff04b422)

```text
Art. 119.12.<Ingevoegd bij W 1996-12-06/30, art. 4; Inwerkingtreding : 1997-03-01> [1 ...]1 [1 ...]1
[1 ...]1 Voor de in de artikelen 70, 71 en 73 bedoelde periodes heeft de huisarbeider die niet forfaitair betaald wordt, recht op een dagelijks forfaitair loon gelijk aan 1/7e van zijn normaal wekelijks loon behalve als de uitvoering van de arbeidsovereenkomst al geschorst is of als de werknemer op een ander loon recht heeft.
Het loon wordt overeenkomstig de wetgeving inzake de feestdagen berekend.
Na advies van het bevoegd paritair orgaan kan de Koning een andere berekeningswijze van het normaal loon bepalen.
----------
(1)<W 2013-12-26/08, art. 64, 080; Inwerkingtreding : 01-01-2014>
TITEL VII. _ (Oude TITEL VI) DE OVEREENKOMST VOOR TEWERKSTELLING VAN STUDENTEN. <W 1996-12-06/30, art. 3, 039; Inwerkingtreding : 1997-03-01>
```

### employment-contracts-act-1978-recopy-2026-12 p-629f1c9093320d4be582811d (cited by lk-2e634006-dfbf-4305-a627-793dff04b422)

```text
Art. 120. Deze titel regelt de tewerkstelling van studenten die tegen loon arbeid verrichten onder het gezag van een werkgever.
```

### employment-contracts-act-1978-recopy-2026-12 p-898ee9d36a1d6fc809a54f91 (context by lk-2e634006-dfbf-4305-a627-793dff04b422)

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

### employment-contracts-act-1978-recopy-2026-12 p-6a6e3656004858526df9ce7c (context by lk-3dfbee39-2b7e-4685-9df5-34ecc66199cb)

```text
Art. 42. De kwijting voor saldo van rekening door de werknemer afgegeven op het ogenblik dat de overeenkomst een einde neemt, betekent voor de werknemer niet dat hij van zijn rechten afziet.
HOOFDSTUK V. _ Bijzondere bepalingen betreffende de minderjarige werknemers.
```

### employment-rate-outplacement-act-2001-09-05 p-26d8645c61a151589361c500 (context by lk-3dfbee39-2b7e-4685-9df5-34ecc66199cb)

```text
Art. 11/5.[1 § 1. Wanneer de arbeidsovereenkomst door de werkgever wordt beëindigd met een vergoeding die berekend wordt op het lopend loon dat overeenstemt hetzij met de duur van een opzeggingstermijn van minstens 30 weken, hetzij met het resterende gedeelte van die termijn, heeft de werknemer recht op een ontslagpakket bestaande uit :
1° een outplacementbegeleiding van 60 uren ter waarde van één twaalfde van het jaarloon van het kalenderjaar die het ontslag voorafgaat, met een minimumwaarde van 1.800 euro en een maximumwaarde van 5.500 euro. Ingeval de arbeidsregeling van de werknemer deeltijds is, wordt deze minimum- en maximumvork herleid aan de hand van de tewerkstellingsbreuk. De outplacementbegeleiding wordt gewaardeerd op 4 weken loon;
2° een opzeggingsvergoeding die overeenstemt hetzij met de duur van een opzeggingstermijn van minstens 30 weken, hetzij met het resterende gedeelte van die termijn, waarop vier weken worden aangerekend voor de waarde van de outplacementbegeleiding.
§ 2. De bij § 1 bedoelde werknemer heeft recht op een outplacementbegeleiding gedurende een maximumperiode van twaalf maanden onder de navolgende voorwaarden en nadere regels :
1° gedurende een termijn van maximum twee maanden, te rekenen vanaf de aanvangsdatum van het outplacementprogramma, krijgt de werknemer, in totaal, twintig uren begeleiding behalve wanneer hij de werkgever verwittigd heeft dat hij een betrekking bij een nieuwe werkgever heeft of een beroepsbezigheid als zelfstandige en dat hij die begeleiding niet wenst aan te vatten;
2° de begeleiding wordt voortgezet gedurende een daaropvolgende termijn van maximum vier maanden ten belope van, in totaal, twintig uren behalve wanneer de werknemer de werkgever verwittigd heeft dat hij een betrekking bij een nieuwe werkgever heeft of een beroepsbezigheid als zelfstandige en dat hij de begeleiding niet wenst voort te zetten;
3° de begeleiding wordt nogmaals voortgezet gedurende een daaropvolgende termijn van maximum zes maanden ten belope van, in totaal, twintig uren behalve wanneer de werknemer de werkgever verwittigd heeft dat hij een betrekking bij een nieuwe werkgever of een beroepsbezigheid als zelfstandige heeft en dat hij de begeleiding niet wenst voort te zetten;
4° de bij het tweede en derde lid bedoelde verwittiging onderbreekt de outplacementbegeleiding.
§ 3. Wanneer de werknemer, die de werkgever verwittigd heeft dat hij een betrekking bij een nieuwe werkgever heeft, deze betrekking verliest binnen drie maanden na de indiensttreding, wordt op zijn verzoek de outplacementbegeleiding aangevat of hervat. In geval van hervatting, vangt deze aan in de fase waarin het outplacementprogramma werd onderbroken en voor de nog overblijvende uren. De begeleiding neemt in elk geval een einde bij het verstrijken van de periode van twaalf maanden nadat zij werd aangevat.]1
[2 § 4. In afwijking van paragraaf 1 heeft de werknemer die, aan de hand van geneeskundige getuigschriften van zijn behandelende arts, alsook, indien de werkgever daartoe het initiatief neemt, van een tweede arts die door de werkgever wordt aangesteld, binnen de zeven dagen vanaf de dag waarop hij kennis heeft genomen van zijn ontslag aantoont dat hij medisch ongeschikt is om een outplacementbegeleiding te volgen, geen recht op de in § 1, 1°, bedoelde outplacementbegeleiding. In dat geval mag de werkgever geen vier weken aanrekenen op de in § 1, 2°, bedoelde opzeggingsvergoeding.]2
----------
(1)<Ingevoegd bij W 2013-12-26/08, art. 81, 011; Inwerkingtreding : 01-01-2014>
(2)<W 2018-01-15/02, art. 52, 020; Inwerkingtreding : 15-02-2018>
```

### employment-rate-outplacement-act-2001-09-05 p-fe8540e0ece8047cbe237769 (cited by lk-3dfbee39-2b7e-4685-9df5-34ecc66199cb)

```text
Art. 11/6. [1 § 1. Wanneer een arbeidsovereenkomst door de werkgever wordt beëindigd met inachtneming van een opzeggingstermijn, berekend overeenkomstig de bepalingen van voormelde wet van 3 juli 1978 en de artikelen 67 tot 69, van minstens 30 weken, heeft de werknemer recht op een ontslagpakket bestaande uit :
1° een outplacementbegeleiding van 60 uren. De tijd die wordt besteed aan deze outplacementbegeleiding wordt aangerekend op de tijd gedurende dewelke de werknemer met behoud van loon van het werk mag wegblijven om een nieuwe dienstbetrekking te zoeken krachtens artikel 41 van voormelde wet van 3 juli 1978;
2° een opzeggingstermijn, overeenkomstig de bepalingen van de wet van 3 juli 1978 en de artikelen 67 tot 69, van minstens 30 weken.
§ 2. Wanneer de werknemer, die de werkgever verwittigd heeft dat hij een betrekking bij een nieuwe werkgever heeft, deze betrekking verliest binnen drie maanden na de indiensttreding, wordt op zijn verzoek de outplacementbegeleiding aangevat of hervat. In geval van hervatting, vangt het outplacementprogramma aan voor de nog overblijvende uren. De begeleiding neemt in elk geval een einde bij het verstrijken van de periode van twaalf maanden nadat zij werd aangevat.
§ 3. De werknemer die, tijdens de opzeggingstermijn, aan de arbeidsovereenkomst een einde maakt met een verkorte opzeggingstermijn wanneer hij een andere betrekking heeft gevonden, behoudt het recht op een outplacementbegeleiding tot drie maanden nadat de arbeidsovereenkomst bij zijn vorige werkgever een einde heeft genomen. Indien de begeleiding reeds was aangevat, vangt de hervatting aan voor de nog overblijvende uren. De begeleiding neemt in elk geval een einde bij het verstrijken van de periode van twaalf maanden nadat zij werd aangevat.]1
----------
(1)<Ingevoegd bij W 2013-12-26/08, art. 82, 011; Inwerkingtreding : 01-01-2014>
```

### employment-rate-outplacement-act-2001-09-05 p-ea64daa6cc8e1070b359d99f (context by lk-3dfbee39-2b7e-4685-9df5-34ecc66199cb)

```text
Art. 11/7. [1 § 1. Wanneer de arbeidsovereenkomst door de werkgever wordt beëindigd met een vergoeding die overeenstemt hetzij met de duur van een opzeggingstermijn van minstens 30 weken, hetzij met het resterende gedeelte van die termijn, doet de werkgever binnen een termijn van vijftien dagen nadat de arbeidsovereenkomst een einde heeft genomen, schriftelijk een geldig outplacementaanbod aan de werknemer.
§ 2. Indien de werkgever binnen de voormelde termijn van vijftien dagen geen outplacementbegeleiding aan de werknemer aanbiedt, stelt deze laatste de werkgever binnen 39 weken na het verstrijken van die termijn schriftelijk in gebreke.
§ 3. De werkgever doet binnen een termijn van vier weken na het tijdstip van de ingebrekestelling aan de werknemer schriftelijk een geldig outplacementaanbod.
§ 4. De werknemer beschikt over een termijn van vier weken, te rekenen vanaf het tijdstip van het aanbod door de werkgever, om al dan niet zijn schriftelijke instemming met dit aanbod te geven.
§ 5. De werknemer mag ten vroegste op het ogenblik waarop de opzegging wordt gegeven zijn instemming geven om de outplacementbegeleiding aan te vatten.
Het geschrift, waarbij de werknemer zijn instemming geeft, mag enkel betrekking hebben op outplacement als zodanig.]1
----------
(1)<Ingevoegd bij W 2013-12-26/08, art. 83, 011; Inwerkingtreding : 01-01-2014>
```

### pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01 p-3ded8916a024bcddd03c9fd6 (context by lk-3dfbee39-2b7e-4685-9df5-34ecc66199cb)

```text
om een einde te stellen aan de arbeidsovereenkomst (afdelingen 1 en 3 force majeure médicale pour mettre fin au contrat de travail (sections
van hoofdstuk V van de voormelde wet van 5 september 2001). 1ère et 3 du chapitre V de la loi du 5 septembre 2001) précitée.
HOOFDSTUK II. — Recht op outplacement CHAPITRE II. — Droit au reclassement professionnel
voor sommige oudere werknemers pour certains travailleurs âgés
```

### pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01 p-0b878b415bae24256ef2479b (cited by lk-3dfbee39-2b7e-4685-9df5-34ecc66199cb)

```text
Art. 3. De arbeider wiens werkgever de arbeidsovereenkomst heeft Art. 3. L’ouvrier dont l’employeur a mis fin au contrat de travail et
beëindigd en die de leeftijd van 45 jaar heeft bereikt op het moment qui a atteint l’âge de 45 ans au moment où le congé est donné et qui
waarop het ontslag is gegeven en die geniet van een opzegtermijn of bénéficie d’un préavis inférieur ou d’une indemnité compensatoire de
een compenserende opzegvergoeding van minder dan 30 weken, heeft préavis inférieure à 30 semaines, a droit à une procédure de reclasse-
recht op outplacement-begeleiding zoals bepaald door deze collectieve ment professionnel telle qu’elle est fixée par cette convention collective
arbeidsovereenkomst, zonder afbreuk te doen aan de bepalingen van de travail, sans préjudice des dispositions de la convention collective de
collectieve arbeidsovereenkomst nr. 82bis van 17 juli 2007 en van travail no 82bis du 17 juillet 2007 et de la section 2 du chapitre V de la
afdeling 2 van hoofdstuk V van de wet van 5 september 2001 tot de loi du 5 septembre 2001 visant à améliorer le taux d’emploi des
verbetering van de werkgelegenheidsgraad van de werknemers. travailleurs.
Heeft eveneens recht op een outplacementbegeleiding zoals bepaald A également droit à une procédure de reclassement professionnel
in deze collectieve arbeidsovereenkomst, de arbeider die de leeftijd van telle que fixée par cette convention collective de travail, l’ouvrier qui a
40 jaar heeft bereikt, die geniet van een opzegtermijn of een compen- atteint l’âge de 40 ans, qui bénéficie d’un préavis inférieur ou d’une
serende opzegvergoeding van minder dan 30 weken, en die behoort tot indemnité compensatoire de préavis inférieure à 30 semaines, et qui
de categorie I en IA. Deze maatregel wil voorkomen dat de arbeider appartient à la catégorie salariale I et IA. Cette mesure vise à éviter que
voortijdig de arbeidsmarkt verlaat. l’ouvrier quitte prématurément le marché du travail.
Commentaar bij artikel 3, lid 2 Commentaire sur l’article 3, alinéa 2
De sociale partners in de bouwsector vinden het passend en Les partenaires sociaux du secteur de la construction sont d’avis qu’il
noodzakelijk om de bedoelde 40-plussers van een outplacement te laten est approprié et nécessaire d’offrir le reclassement professionnel aux
genieten. Hierdoor wordt ervoor gezorgd dat ze de arbeidsmarkt niet ouvriers concernés âgés de 40 ans ou plus. De cette manière, il est
voortijdig verlaten, dit door de extra ondersteuning in verband met de assuré qu’ils ne quittent pas prématurément le marché du travail, grâce
```

### pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01 p-dd6d9f4f925924ef38ada47a (context by lk-3dfbee39-2b7e-4685-9df5-34ecc66199cb)

```text
re-integratie in de bouwarbeidsmarkt, die bovendien sterk gekenmerkt au soutien supplémentaire dans la réintégration dans le marché du
wordt door de knelpuntberoepen. travail construction, qui est en plus caractérisé par des fonctions
critiques.
Een lagere leeftijd dan deze vervat in de collectieve arbeidsovereen- Un âge plus bas que dans la convention collective de travail no 82bis
komst nr. 82bis is gerechtvaardigd omdat de loopbaan in de bouwsector est justifié car la carrière professionnelle est plus courte dans le secteur
korter is. De leeftijd van 40 jaar is gekozen als de gemiddelde leeftijd de la construction. L’âge de 40 ans a été choisi comme un âge moyen à
vanaf wanneer de bedoelde arbeiders moeilijkheden ondervinden om partir duquel les ouvriers concernés éprouvent des difficultés à
een nieuwe job te vinden. Deze situatie doet zich in de regel niet voor retrouver un nouvel emploi. Cette situation ne se présente en général
bij arbeiders onder de 40 jaar. pas pour les ouvriers de moins de 40 ans.
Het recht op outplacement wordt uitgebreid tot arbeiders jonger dan Le droit au reclassement professionnel est étendu à des ouvriers de
45 jaar, die genieten van een opzegtermijn of een compenserende moins de 45 ans, qui bénéficient d’un préavis inférieur ou d’une
opzegvergoeding van minder dan 30 weken, op voorwaarde dat indemnité compensatoire de préavis inférieure à 30 semaines, à la
dergelijke begeleiding (1) het voorwerp uitmaakt van een akkoord op condition (1) qu’un tel accompagnement fasse l’objet d’un accord
ondernemingsvlak in geval van herstructurering of (2) bij bedrijven conclu au niveau de l’entreprise dans le cas d’une restructuration, ou
erkend in moeilijkheden of (3) bij sluiting of faling van de onderne- (2) qu’il s’agisse d’une entreprise reconnue comme étant en difficultés
ming. ou (3) en cas de fermeture ou de faillite de l’entreprise.
Voor de herplaatsing van de arbeiders die werden ontslagen ten Pour le reclassement professionnel d’ouvriers licenciés suite à une
gevolge van een faillissement zal Constructiv een beroep doen op de faillite, Constructiv fera appel aux moyens publics mis à disposition
publieke middelen die daarvoor ter beschikking worden gesteld pour ce type de situation (par exemple le ″Sociaal Interventiefonds″ du
(bijvoorbeeld Sociaal Interventiefonds van de VDAB, de Waalse VDAB, les ″cellules de reconversion″ wallonnes,...).
```

### pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01 p-866bc7abacc2acd323f1d8af (context by lk-3dfbee39-2b7e-4685-9df5-34ecc66199cb)

```text
Art. 14. Wanneer de arbeider, die Constructiv verwittigd heeft dat Art. 14. Lorsque l’ouvrier qui a averti Constructiv qu’il a trouvé un
hij een betrekking bij een nieuwe werkgever heeft, deze betrekking emploi auprès d’un nouvel employeur, perd cet emploi dans les trois
verliest binnen drie maanden na de indiensttreding, wordt op zijn mois suivant son entrée en service, la procédure de reclassement
verzoek de outplacementbegeleiding hervat en opnieuw aangevangen professionnel reprend à sa demande. Elle débute alors à la phase
in de fase waarin het outplacementprogramma werd onderbroken en pendant laquelle le programme de reclassement avait été interrompu et
voor de nog overblijvende uren. De arbeider dient zijn verzoek hiertoe pour les heures restantes. L’ouvrier doit adresser à cet effet sa demande
schriftelijk in bij Constructiv binnen een termijn van één maand na het par écrit à Constructiv dans un délai d’un mois suivant la perte de ce
verlies van de nieuwe dienstbetrekking. nouvel emploi.
De arbeider die ontslagen werd en een nieuwe betrekking heeft L’ouvrier qui a été licencié et qui a trouvé un nouvel emploi sans faire
gevonden zonder een beroep te hebben gedaan op het sectorale appel à la procédure sectorielle de reclassement professionnel, conserve
outplacement, behoudt het recht op een volledige outplacementbege- néanmoins le droit au programme complet d’aide au reclassement dans
leiding wanneer hij bij de nieuwe werkgever binnen het jaar ontslagen le cas où il serait licencié dans l’année par son nouvel employeur.
wordt.
```

### pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01 p-41f78b25fbc12f2017e5e2d7 (cited by lk-3dfbee39-2b7e-4685-9df5-34ecc66199cb)

```text
Art. 15. Wanneer de begeleiding plaatsvindt tijdens de opzegging- Art. 15. Lorsque l’aide au reclassement s’effectue pendant la presta-
stermijn worden vanaf het begin van de begeleiding de afwezigheids- tion du préavis, les jours d’absence, pris conformément à l’article 41 de
dagen, bepaald door artikel 41 van de wet van 3 juli 1978 betreffende de la loi du 3 juillet 1978 relative aux contrats de travail, prévus pour
arbeidsovereenkomsten, om een nieuwe betrekking te zoeken vermin- rechercher un nouvel emploi, sont diminués, dès le début de l’aide au
derd met de uren van begeleiding ten belope van, naargelang het geval, reclassement, du nombre d’heures consacrées à l’aide au reclassement,
een halve arbeidsdag of een arbeidsdag per week. ce à concurrence, selon le cas, d’une demi-journée de travail ou d’une
journée de travail par semaine.
HOOFDSTUK V. — Specifieke bepalingen over het sectoraal outplacement in CHAPITRE V. — Dispositions spécifiques pour le reclassement professionnel
toepassing van de algemene regeling van outplacement sectoriel en application du régime général de reclassement professionnel
```

### pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01 p-539e1c2df114f347df85d533 (context by lk-3dfbee39-2b7e-4685-9df5-34ecc66199cb)

```text
Art. 16. Voor de arbeiders die in toepassing van afdeling 1 van Art. 16. Pour les ouvriers qui, en application de la section 1ère du
hoofdstuk V van de voormelde wet van 5 september 2001 recht hebben chapitre V de la loi du 5 septembre 2001 précitée, ont droit à une aide
op een outplacementbegeleiding en waarvan de uitvoering door de au reclassement professionnel et dont la mise en œuvre a été confiée par
werkgever wordt toevertrouwd aan Constructiv, organiseert deze l’employeur à Constructiv, ce dernier organise une aide au reclassement
laatste een outplacementbegeleiding. Tijdens de uitvoering van deze professionnel. Lors de l’exécution de cette mission, Constructiv prendra
opdracht houdt Constructiv rekening met de kwaliteitscriteria die en compte les critères de qualité fixés par ou en vertu de l’article 11/4,
bepaald zijn door of krachtens artikel 11/4, § 2 van bovenvermelde wet § 2 de la loi du 5 septembre 2001 précitée.
van 5 september 2001.
BELGISCH STAATSBLAD — 09.10.2024 — MONITEUR BELGE 118681
```

### pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01 p-1eb2a3c6dc9aa0f6ae1c7595 (context by lk-3dfbee39-2b7e-4685-9df5-34ecc66199cb)

```text
artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf; Vu la demande de la Commission paritaire de la construction;
Op de voordracht van de Minister van Werk, Sur la proposition du Ministre du Travail,
Hebben Wij besloten en besluiten Wij : Nous avons arrêté et arrêtons :
```

### pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01 p-06db199d5746754c256112d9 (cited by lk-3dfbee39-2b7e-4685-9df5-34ecc66199cb)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage Article 1er. Est rendue obligatoire la convention collective de travail
overgenomen collectieve arbeidsovereenkomst van 14 september 2023, du 14 septembre 2023, reprise en annexe, conclue au sein de la
gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de Commission paritaire de la construction, relative à l’organisation d’un
organisatie van een sectoraal outplacement. reclassement professionnel sectoriel.
```

### pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01 p-1c22162b047433d3c85d1c9f (cited by lk-3dfbee39-2b7e-4685-9df5-34ecc66199cb)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering Art. 2. Le ministre qui a le Travail dans ses attributions est chargé de
van dit besluit. l’exécution du présent arrêté.
Gegeven te Brussel, 1 september 2024. Donné à Bruxelles, le 1er septembre 2024.
FILIP PHILIPPE
Van Koningswege : Par le Roi :
De Minister van Werk, Le Ministre du Travail,
P.-Y. DERMAGNE P.-Y. DERMAGNE
Nota Note
(1) Verwijzing naar het Belgisch Staatsblad : (1) Référence au Moniteur belge :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969. Loi du 5 décembre 1968, Moniteur belge du 15 janvier 1969.
Bijlage Annexe
Paritair Comité voor het bouwbedrijf Commission paritaire de la construction
Collectieve arbeidsovereenkomst van 14 september 2023 Convention collective de travail du 14 septembre 2023
Organisatie van een sectoraal outplacement (Overeenkomst geregis- Organisation d’un reclassement professionnel sectoriel (Convention
treerd op 20 november 2023 onder het nummer 183902/CO/124) enregistrée le 20 novembre 2023 sous le numéro 183902/CO/124)
HOOFDSTUK I. — Toepassingsgebied CHAPITRE Ier. — Champ d’application
```

### pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01 p-009f716ae960c5abc928a8c5 (context by lk-3dfbee39-2b7e-4685-9df5-34ecc66199cb)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing Article 1er. Cette convention collective de travail s’applique aux
op de werkgevers en arbeiders van de ondernemingen die tot de employeurs et ouvriers des entreprises relevant de la compétence de la
bevoegdheid behoren van het Paritair Comité voor het bouwbedrijf. Commission paritaire de la construction.
118678 BELGISCH STAATSBLAD — 09.10.2024 — MONITEUR BELGE
In deze collectieve arbeidsovereenkomst verstaat men onder : Dans cette convention collective de travail, on entend par :
- ″arbeiders″ : de arbeiders en arbeidsters; - ″ouvriers″ : les ouvriers et les ouvrières;
- ″Constructiv″ : het fonds voor bestaanszekerheid opgericht voor de - ″Constructiv″ : le fonds de sécurité d’existence institué pour le
sector van het bouwbedrijf (PC 124). secteur de la construction (CP 124).
```

### pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01 p-cee405e355afe2724b130933 (cited by lk-3dfbee39-2b7e-4685-9df5-34ecc66199cb)

```text
BELGISCH STAATSBLAD — 09.10.2024 — MONITEUR BELGE 118677
```

### pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01 p-756ad077f3e3ea466692ed3e (context by lk-3dfbee39-2b7e-4685-9df5-34ecc66199cb)

```text
Art. 4. De aanvullende premie wordt betaald door de werkgever die Art. 4. La prime supplémentaire est payée par l’employeur qui peut
deze kan terugvorderen bij het sociaal fonds, inclusief de verschuldigde la récupérer auprès du fonds social, y compris la cotisation due par
werkgeversbijdrage. l’employeur.
De aanvragen tot terugbetaling kunnen ingediend worden tijdens de Les demandes de remboursement peuvent être introduites au cours
3 kalenderjaren die volgen op het kalenderjaar waarin de premies des 3 années calendriers suivant l’année calendrier au cours de laquelle
werden uitbetaald. les primes ont été payées.
Na afloop van deze periode vervalt het recht op terugbetaling. À l’issue de cette période le droit au remboursement s’éteint.
```

### pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01 p-a270bfe29fb49d05465928cd (cited by lk-3dfbee39-2b7e-4685-9df5-34ecc66199cb)

```text
Art. 17. Indien de arbeidsovereenkomst door de werkgever wordt Art. 17. Lorsque le contrat de travail est résilié par l’employeur
beëindigd met een opzegtermijn van minstens 30 weken, zijn de moyennant un préavis d’au moins 30 semaines, les dispositions
volgende bepalingen van toepassing : suivantes sont d’application :
- De outplacementbegeleiding heeft een duurtijd van 60 uren. De tijd - L’aide au reclassement professionnel a une durée de 60 heures. Le
die wordt besteed aan deze outplacementbegeleiding wordt aangere- temps qui est consacré à cette aide au reclassement professionnel est
kend op de tijd gedurende dewelke de arbeider met behoud van loon imputé sur la durée pendant laquelle le travailleur peut s’absenter du
van het werk mag wegblijven om een nieuwe dienstbetrekking te travail, avec maintien du salaire, afin de chercher un nouvel emploi en
zoeken krachtens artikel 41 van voormelde wet van 3 juli 1978. vertu de l’article 41 de la loi du 3 juillet 1978 précitée.
- Binnen de 4 weken na de aanvang van de opzeggingstermijn doet - Dans un délai de 4 semaines après le début du délai de préavis,
de werkgever een outplacementaanbod door schriftelijk de concrete l’employeur fait par écrit une offre de reclassement reprenant les
gegevens mede te delen over de outplacementbegeleiding bij Constructiv. données concrètes relatives à l’accompagnement proposé par Cons-
tructiv.
- De arbeider beschikt over een termijn van 4 weken, te rekenen vanaf - A compter du moment où l’offre lui a été faite par l’employeur,
het tijdstip van het aanbod door de werkgever, om al dan niet zijn l’ouvrier dispose d’un délai de 4 semaines pour donner ou non son
schriftelijke instemming met dit aanbod te geven. De outplacementbe- consentement par écrit à cette offre. Le programme d’aide au reclasse-
geleiding mag slechts aangevat worden nadat de betrokken arbeider ment ne peut débuter qu’après que l’ouvrier concerné ait donné son
zijn instemming heeft gegeven. accord.
- In geval van instemming stelt de werkgever Constructiv in kennis - En cas d’accord, l’employeur transmet toutes les informations utiles
van alle nuttige gegevens over de ontslagen arbeider. Desgevallend concernant l’ouvrier licencié à Constructiv. Le cas échéant, l’employeur
meldt de werkgever de concrete en nuttige gegevens van de ontslagen transmet les informations concrètes et utiles concernant l’ouvrier
```

### pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01 p-fe3f18ff4737f949c64ade3a (context by lk-3dfbee39-2b7e-4685-9df5-34ecc66199cb)

```text
arbeider aan de plaatselijke werkgeversorganisatie, vertegenwoordigd licencié à l’organisation patronale locale, représentée au sein de la
in het Paritair Comité voor het bouwbedrijf, welke op haar beurt Commission paritaire de la construction, qui à son tour les fait parvenir
Constructiv in kennis stelt. à Constructiv.
- Wanneer de arbeider, die Constructiv verwittigd heeft dat hij een - Lorsque l’ouvrier qui a averti Constructiv qu’il a trouvé un emploi
betrekking bij een nieuwe werkgever heeft, deze betrekking verliest auprès d’un nouvel employeur perd cet emploi dans les trois mois
binnen drie maanden na de indiensttreding, wordt op zijn verzoek de suivant son entrée en service, l’aide au reclassement professionnel
outplacementbegeleiding aangevat of hervat. De arbeider dient zijn débute ou reprend à sa demande. L’ouvrier doit adresser à cet effet sa
verzoek hiertoe schriftelijk in bij Constructiv binnen een termijn van demande par écrit à Constructiv dans un délai d’un mois suivant la
één maand na het verlies van de nieuwe dienstbetrekking. In geval van perte de ce nouvel emploi. En cas de reprise, celle-ci débute à la phase
hervatting, vangt het outplacementprogramma aan voor de nog pendant laquelle le programme de reclassement professionnel avait été
overblijvende uren. De begeleiding neemt in elk geval een einde bij het interrompu et pour les heures encore restantes. L’aide au reclassement
verstrijken van de periode van twaalf maanden nadat zij werd prend en tout cas fin à l’expiration de la période de douze mois après
aangevat. qu’elle a débuté.
- De arbeider die, tijdens de opzeggingstermijn, aan de arbeidsover- - L’ouvrier qui, pendant le délai de préavis, met fin au contrat de
eenkomst een einde maakt met een verkorte opzeggingstermijn travail moyennant un préavis réduit lorsqu’il a trouvé un autre emploi,
wanneer hij een andere betrekking heeft gevonden, behoudt het recht conserve le droit de bénéficier d’une aide au reclassement professionnel
op een outplacementbegeleiding tot drie maanden nadat de arbeids- jusqu’à trois mois après que le contrat de travail chez son employeur
overeenkomst bij zijn vorige werkgever een einde heeft genomen. De précédent a pris fin. L’ouvrier doit adresser par écrit sa demande à cet
arbeider dient zijn verzoek hiertoe schriftelijk in bij Constructiv binnen effet à Constructiv dans un délai d’un mois suivant la perte de ce
een termijn van één maand na het verlies van de nieuwe dienstbetrek- nouvel emploi. Si l’aide au reclassement avait déjà débuté, la reprise
```

### pc124-training-extension-cao-2026-02-05-binding-2026-08-27 p-17033e0032462715d4293e1c (context by lk-3dfbee39-2b7e-4685-9df5-34ecc66199cb)

```text
Art. 8. In de collectieve arbeidsovereenkomst van 17 november 2022 betreffende de uitvoering van hoofdstuk 9 - Opleidingsplannen van de wet van 3 oktober 2022 houdende diverse arbeidsbepalingen (registratienummer : 176761/CO/124), zoals gewijzigd en verlengd bij de collectieve arbeidsovereenkomsten van 26 juni 2023, van 3 juli 2025 en 11 december 2025 (registratienummers : 181721/CO/124, 194542/CO/124 en 197114/CO/124), wordt artikel 8 vervangen door de volgende bepaling :
"Art. 8. Deze collectieve arbeidsovereenkomst wordt gesloten voor een bepaalde duur. Zij treedt in werking op 1 november 2022 en verstrijkt op 31 december 2026.".
HOOFDSTUK III. - Verlenging van de collectieve arbeidsovereenkomst betreffende de organisatie van het sectoraal outplacement
```

### pc124-training-extension-cao-2026-02-05-binding-2026-08-27 p-b6ca515416c651065e621c86 (cited by lk-3dfbee39-2b7e-4685-9df5-34ecc66199cb)

```text
Art. 9. In de collectieve arbeidsovereenkomst van 14 september 2023 betreffende de organisatie van een sectoraal outplacement (registratienummer : 183902/CO/124), waarvan de geldigheidsduur werd verlengd door de collectieve arbeidsovereenkomsten 3 juli 2025 en 11 december 2025 (registratienummers : 194542/CO/124 en 197114/CO/124), wordt artikel 24 vervangen door de volgende bepalingen :
"Art. 24. Deze collectieve arbeidsovereenkomst treedt in werking op 1 juli 2023 en verstrijkt op 31 december 2026.
In afwijking op het vorige lid hebben de specifieke bepalingen over het sectoraal outplacement in toepassing van de bijzondere regeling wanneer de werkgever zich beroept op medische overmacht om een einde te stellen aan de arbeidsovereenkomst, alsook de terugbetaling van de kosten in het kader van deze regeling, een einde genomen op 31 maart 2024, gelet op de inwerkingtreding op 1 april 2024 van artikel 165 van de programmawet van 26 december 2022 (opheffing van afdeling 3 van hoofdstuk V van de wet van 5 september 2001 tot de verbetering van de werkgelegenheidsgraad van de werknemers).
Het paritair comité zal jaarlijks een evaluatie maken over de resultaten van de outplacementbegeleiding. Hiertoe zal Constructiv de nodige gegevens ter beschikking stellen.".
HOOFDSTUK IV. - Geldigheidsduur
```

### pc124-training-extension-cao-2026-02-05-binding-2026-08-27 p-0ebf6cebaec868fc0a59dfe9 (context by lk-3dfbee39-2b7e-4685-9df5-34ecc66199cb)

```text
Art. 10. Deze collectieve arbeidsovereenkomst is gesloten voor een bepaalde duur. Ze treedt in werking op 1 april 2026 en houdt op van kracht te zijn op 31 december 2026.
Gezien om te worden gevoegd bij het koninklijk besluit van 27 augustus 2026.
De Minister van Werk,
D. CLARINVAL
```

### pc124-training-extension-cao-2026-02-05-binding-2026-08-27 p-b9fb6dfb444d47445cce1e82 (cited by lk-3dfbee39-2b7e-4685-9df5-34ecc66199cb)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
27 AUGUSTUS 2026. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 5 februari 2026, gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging en verlenging van de collectieve arbeidsovereenkomsten betreffende de tewerkstelling en opleiding en het sectoraal outplacement (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### pc124-training-extension-cao-2026-02-05-binding-2026-08-27 p-34f784e3a90d957b73674d61 (cited by lk-3dfbee39-2b7e-4685-9df5-34ecc66199cb)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 5 februari 2026, gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging en verlenging van de collectieve arbeidsovereenkomsten betreffende de tewerkstelling en opleiding en het sectoraal outplacement.
```

### pc124-training-extension-cao-2026-02-05-binding-2026-08-27 p-0501b979864c994a65b40cda (context by lk-3dfbee39-2b7e-4685-9df5-34ecc66199cb)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 27 augustus 2026.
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
Wijziging en verlenging van de collectieve arbeidsovereenkomsten betreffende de tewerkstelling en opleiding en het sectoraal outplacement (Overeenkomst geregistreerd op 12 maart 2026 onder het nummer 198497/CO/124)
HOOFDSTUK I. - Toepassingsgebied
```

### pc124-training-extension-cao-2026-02-05-binding-2026-08-27 p-c7eab7fa81c14d1aa65787b9 (context by lk-3dfbee39-2b7e-4685-9df5-34ecc66199cb)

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
Inhoudstafel van 21 september 2026
Numac : 2026201855
2026201855
```

### employment-contracts-act-1978-recopy-2026-12 p-826cfc99f86c22d016abd69d (context by lk-60c39269-9105-4655-8fa2-7c9115176ab7)

```text
Art. 21. Bij het einde van de overeenkomst is de werkgever verplicht de werknemer (...) (alle sociale bescheiden en) een getuigschrift te overhandigen (, hetzij in papieren vorm, hetzij in elektronische vorm,) waarop enkel de begin- en de einddatum van de overeenkomst en de aard van de verrichte arbeid worden vermeld. <W 1985-07-18/33, art. 1, 011> <W 2007-06-03/81, art. 20, 068; Inwerkingtreding : 02-08-2007>
Dat getuigschrift mag geen enkel andere vermelding bevatten, tenzij op uitdrukkelijk verzoek van de werknemer.
```

### employment-contracts-act-1978-recopy-2026-12 p-1bad7f3e93cce66c3928c49a (cited by lk-60c39269-9105-4655-8fa2-7c9115176ab7)

```text
Art. 21/1. [1 Bij het einde van de overeenkomst heeft de werknemer het recht om binnen de termijn van een maand vanaf de datum van beëindiging van de overeenkomst het gebruiksrecht terug te vragen van het mobiele nummer waarvan hijzelf voor het sluiten van de arbeidsovereenkomst het gebruiksrecht bezat, maar dat bij de aanvang of tijdens de uitvoering van de arbeidsovereenkomst werd overgedragen aan de werkgever. Om zijn recht te doen gelden, dient de werknemer zijn verzoek schriftelijk en met vermelding van de datum in te dienen. De werkgever kan de teruggave van het gebruiksrecht niet weigeren wanneer het verzoek conform de nadere voorwaarden is ingediend.]1
----------
(1)<Ingevoegd bij W 2023-12-18/08, art. 2, 115; Inwerkingtreding : 01-01-2024>
```

### employment-contracts-act-1978-recopy-2026-12 p-ee8b2d0f85d835fb8bffbe51 (context by lk-60c39269-9105-4655-8fa2-7c9115176ab7)

```text
Art. 22. De werkgever is aansprakelijk voor het gebrekkig werk, te wijten aan de slechte hoedanigheid van de door hem geleverde grondstoffen, gegevens, gereedschappen of apparatuur.
```

### pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06 p-b6d862c453a7b753697767f4 (context by lk-6cd24916-bd5d-41c3-8a0c-4b6d491147d4)

```text
Art. 26. Tijdens de duur van zijn mandaat geniet de effectieve en Art. 26. Pendant la durée de son mandat, le délégué syndical effectif
plaatsvervangende syndicale afgevaardigde de bescherming tegen et suppléant bénéficie de la protection contre le licenciement prévue par
ontslag bepaald in artikel 27 of 28. Zijn tewerkstelling op een les articles 27 ou 28. Son affectation à un poste ou un lieu de travail
welbepaalde post of werkpunt wordt geregeld door overleg tussen het déterminé fait l’objet d’un contact entre le chef d’entreprise et la
ondernemingshoofd en de syndicale afvaardiging. délégation syndicale.
```

### pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06 p-dc0f8a05ba6409b5934353ca (cited by lk-6cd24916-bd5d-41c3-8a0c-4b6d491147d4)

```text
Art. 27. Procedure wanneer geen comité voor preventie en bescher- Art. 27. Procédure lorsqu’aucun comité pour la prévention et la
ming op het werk wordt opgericht in de onderneming protection au travail n’a été institué dans l’entreprise
Overeenkomstig artikel 52 van de wet van 4 augustus 1996 betref- Conformément à l’article 52 de la loi du 4 août 1996 relative au
fende het welzijn van de werknemers bij de uitvoering van hun werk, bien-être des travailleurs lors de l’exécution de leur travail, la
is de syndicale afvaardiging ermee belast de opdrachten van het comité délégation syndicale est chargée de l’exercice des missions du comité
voor preventie en bescherming op het werk uit te oefenen wanneer in pour la prévention et la protection au travail lorsqu’aucun comité n’est
de onderneming geen comité is opgericht. institué dans l’entreprise.
In dat geval genieten de effectieve en plaatsvervangende leden van Dans cette situation, les membres effectifs et suppléants de la
de syndicale afvaardiging dezelfde bescherming als de personeelsafge- délégation syndicale bénéficient de la même protection contre le
vaardigden in de comités voor preventie en bescherming op het werk, licenciement que les délégués du personnel des comités pour la
zoals die wordt bepaald in de wet van 19 maart 1991 houdende prévention et la protection au travail, telle que prévue par la loi du
bijzondere ontslagregeling voor de personeelsafgevaardigden in de 19 mars 1991 portant un régime de licenciement particulier pour les
ondernemingsraden en in de comités voor veiligheid, gezondheid en délégués du personnel aux conseils d’entreprise et aux comités de
verfraaiing van de werkplaatsen en haar uitvoeringsbesluiten. sécurité, d’hygiène et d’embellissement des lieux de travail et de ses
arrêtés d’exécution.
Deze bescherming vangt aan op het tijdstip bedoeld in artikel 11, § 6 Cette protection débute au moment visé à l’article 11, § 6 et prend fin,
en loopt af overeenkomstig artikel 5, § 8 terzelfdertijd als het mandaat conformément à l’article 5, § 8, en même temps que le mandat du
van de vakbondsafgevaardigde, onverminderd de andersluidende délégué syndical, sous réserve des dispositions contraires de la
bepalingen in deze overeenkomst die tot gevolg hebben dat de présente convention qui ont pour effet de prolonger la protection
bescherming wordt verlengd na afloop van het mandaat. au-delà de l’échéance du mandat.
```

### pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06 p-ba46353b7e9cf2eb1867ea4b (cited by lk-6cd24916-bd5d-41c3-8a0c-4b6d491147d4)

```text
Tijdens de hierboven bedoelde beschermingsperiode kunnen de Pendant la période de protection visée ci-avant, les délégués
vakbondsafgevaardigden slechts worden ontslagen om een dringende syndicaux ne peuvent être licenciés que pour un motif grave préala-
reden die vooraf door het arbeidsgerecht aangenomen werd of om blement reconnu par la juridiction du travail ou pour des raisons
economische of technische redenen die vooraf door het bevoegd d’ordre économique ou technique préalablement reconnues par l’organe
paritair orgaan werden erkend. paritaire compétent.
```

### pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06 p-5a6a002f60a546d68b7a3f2f (cited by lk-6cd24916-bd5d-41c3-8a0c-4b6d491147d4)

```text
Art. 28. § 1. Procedure wanneer een comité voor preventie en Art. 28. § 1er. Procédure lorsqu’un comité pour la prévention et la
bescherming op het werk is opgericht protection au travail est institué
Wanneer in de onderneming een comité voor preventie en bescher- Lorsqu’un comité pour la prévention et la protection au travail est
ming op het werk is opgericht, genieten de effectieve en plaatsvervan- institué dans l’entreprise, les membres effectifs et suppléants de la
gende leden van de syndicale afvaardiging de volgende bescherming délégation syndicale bénéficient de la protection contre le licenciement
tegen ontslag. suivante.
De werkgever die voorneemt een syndicale afgevaardigde te ont- L’employeur qui envisage de licencier un délégué syndical, pour
slaan om gelijk welke reden met uitzondering van dringende redenen, quel que motif que ce soit sauf pour motifs graves, en informe
verwittigt voorafgaandelijk de syndicale afvaardiging en de vakorga- préalablement la délégation syndicale ainsi que l’organisation syndi-
nisatie die de afgevaardigde als kandidaat heeft voorgedragen. Deze cale qui a présenté la candidature de ce délégué. Cette information se
verwittiging geschiedt per aangetekend schrijven dat uitwerking heeft fait par lettre recommandée sortant ses effets le troisième jour ouvrable
op de derde werkdag volgend op de datum van de verzending. suivant la date de son expédition.
De betrokken vakorganisatie beschikt over een termijn van zeven L’organisation syndicale intéressée dispose d’un délai de sept jours
werkdagen om mee te delen dat zij de geldigheid van de voorgenomen ouvrables pour notifier son refus d’admettre la validité du licenciement
afdanking weigert te aanvaarden. Deze mededeling geschiedt per envisagé. Cette notification se fait par lettre recommandée; la période
aangetekend schrijven. De periode van zeven werkdagen neemt een de sept jours ouvrables débute le jour où la lettre envoyée par
aanvang op de dag waarop het door de werkgever verzonden schrijven l’employeur sort ses effets.
uitwerking heeft.
Het uitblijven van reactie van de vakorganisatie moet beschouwd L’absence de réaction de l’organisation syndicale est à considérer
worden als een aanvaarding van de geldigheid van de voorgenomen comme une acceptation de la validité du licenciement envisagé.
```

### pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06 p-19854c31224edc96bc52e0d4 (context by lk-6cd24916-bd5d-41c3-8a0c-4b6d491147d4)

```text
§ 5. De kandidaturen welke worden ingediend zonder de in dit § 5. Les présentations faites sans observer la procédure prévue par le
artikel voorgeschreven regels in acht te nemen, zijn ongeldig en geven présent article ne sont pas valables et ne procurent pas la protection
geen aanleiding tot de in de artikelen 26 tot en met 28 bepaalde contre le licenciement définie aux articles 26 à 28.
bescherming tegen ontslag.
```

### pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06 p-35607ed97a34681c92f80867 (cited by lk-6cd24916-bd5d-41c3-8a0c-4b6d491147d4)

```text
§ 6. Voor de regelmatig aangewezen kandidaten begint de in de § 6. Pour les candidats régulièrement désignés, la protection contre le
artikelen 26 tot en met 28 bepaalde bescherming tegen ontslag te lopen licenciement prévue par les articles 26 à 28 sort ses effets à partir de la
vanaf de postdatum vermeld op het aangetekend schrijven waarvan date postale de la lettre recommandée dont mention au § 1er, 2e alinéa.
sprake in § 1, 2de lid.
Wat de betwiste kandidaturen betreft, blijft de bescherming tegen Pour les candidatures faisant l’objet d’une contestation, la protection
ontslag van kracht gedurende de hele verzoeningsprocedure, zoals contre le licenciement est maintenue pendant toute la durée de la
bepaald in § 7. procédure de conciliation telle que décrite au § 7.
Deze bescherming tegen ontslag eindigt vanaf het ogenblik dat de La protection contre le licenciement cesse à partir du moment où la
verzoeningsprocedure leidt tot het intrekken van de betwiste kandida- procédure de conciliation aboutit au retrait de la candidature en litige.
tuur.
```

### pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06 p-3ed65203b8ed124748fa80a9 (context by lk-6cd24916-bd5d-41c3-8a0c-4b6d491147d4)

```text
§ 7. Zo de moeilijkheden waarvan sprake in de voorafgaande § 7. Si les difficultés auxquelles il est fait état dans les paragraphes
paragrafen, niet op het gewestelijk vlak kunnen worden opgelost précédents ne peuvent être résolues sur le plan régional dans le mois
binnen de daarvoor bepaalde maand, wordt de kwestie ter kennis prévu à cet effet, le problème est porté à la connaissance du président
gebracht van de voorzitter van het paritair comité op initiatief van de de la commission paritaire à l’initiative de la partie la plus diligente.
meest gerede partij.
De voorzitter treft alle nuttig geachte maatregelen, inclusief de Le président prend toutes mesures jugées utiles, y compris la
eventuele samenroeping van een beperkt paritair comité, waarvan de convocation éventuelle d’une commission paritaire restreinte dont la
samenstelling telkens aan de partijen wordt overgelaten, zodat binnen composition est chaque fois laissée aux soins des parties, de façon à ce
de volgende maand uitspraak kan worden gedaan. qu’il soit statué dans le mois qui suit.
```

### welfare-act-1996 p-d69d4f9dff0449e2d535919f (context by lk-6cd24916-bd5d-41c3-8a0c-4b6d491147d4)

```text
Art. 51bis.[1 De berekening van het gemiddeld aantal gewoonlijk tewerkgestelde werknemers, bedoeld in de artikelen 49, 50 en 51, wordt uitgevoerd op basis van een door de Koning vastgestelde referentieperiode; in geval van overgang van onderneming krachtens overeenkomst, in de zin van afdeling 6 van dit hoofdstuk of in geval van overdracht onder gerechtelijk gezag, in de zin van afdeling 7 van dit hoofdstuk, tijdens deze referentieperiode, wordt er enkel rekening gehouden met het deel van de referentieperiode na de overgang krachtens overeenkomst of na de overdracht onder gerechtelijk gezag.]1
----------
(1)<W 2013-05-27/15, art. 53, 024; Inwerkingtreding : 01-08-2013>
```

### welfare-act-1996 p-b5b30a3430e48f925edb56d3 (cited by lk-6cd24916-bd5d-41c3-8a0c-4b6d491147d4)

```text
Art. 52. Wanneer in de onderneming geen Comité is opgericht, is de vakbondsafvaardiging ermee belast de opdrachten van de Comités uit te oefenen.
In dat geval genieten de leden van de vakbondsafvaardiging, onverminderd de bepalingen van de collectieve arbeidsovereenkomsten die voor hen gelden, dezelfde bescherming als de personeelsafgevaardigden in de Comités, zoals die wordt bepaald in de wet van 19 maart 1991 houdende bijzondere ontslagregeling voor de personeelsafgevaardigden in de ondernemingsraden en in de comités voor veiligheid, gezondheid en verfraaiing van de werkplaatsen alsmede voor de kandidaat-personeelsafgevaardigden. Deze bescherming vangt aan op de datum van het begin van hun opdracht en eindigt op de datum waarop de bij de volgende verkiezingen verkozen kandidaten worden aangesteld als lid van het Comité.
(Het eerste lid is niet van toepassing op hoofdstuk VIII, afdeling 4, onderafdeling 2, van deze wet.) <L 2008-04-23/31, art. 2, 018; Inwerkingtreding : 16-05-2008>
```

### welfare-act-1996 p-caf16be21a8675f3b111cbbd (context by lk-6cd24916-bd5d-41c3-8a0c-4b6d491147d4)

```text
Art. 53. In de ondernemingen waar noch een Comité, noch een vakbondsafvaardiging bestaat, nemen de werknemers zelf rechtstreeks deel aan de behandeling van vraagstukken die betrekking hebben op het welzijn van de werknemers bij de uitvoering van hun werk.
De Koning bepaalt, bij een in Ministerraad overlegd besluit, op welke wijze deze deelneming gebeurt.
```

### pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06 p-cf42d347efb6c8188580618f (cited by lk-6cd24916-bd5d-41c3-8a0c-4b6d491147d4)

```text
§ 3. Dringende redenen § 3. Motif grave
Bij ontslag om dringende redenen wordt de syndicale afvaardiging En cas de licenciement pour motifs graves, la délégation syndicale
alsmede de vakorganisatie die de betrokken afgevaardigde heeft ainsi que l’organisation syndicale qui a présenté l’intéressé, en sont
voorgedragen daarvan onmiddellijk in kennis gesteld. informées immédiatement.
Dezelfde vergoeding als bepaald in § 2 moet worden uitbetaald La même indemnité que celle qui est prévue au § 2 doit être payée
wanneer de overeenkomst wordt beëindigd wegens zware fout van de lorsque le contrat prend fin en raison d’une faute grave de l’employeur,
werkgever die voor de afgevaardigde een reden is tot onmiddellijk qui constitue pour le délégué un motif de résiliation immédiate du
beëindigen van de overeenkomst waarvan de geldigheid door de contrat, dont la validité est reconnue par le tribunal du travail.
arbeidsgerechten word erkend.
Dit is eveneens het geval wanneer de werkgever de afgevaardigde Il en est également ainsi lorsque l’employeur a licencié le délégué
wegens dringende redenen heeft ontslagen en de bevoegde rechtbank pour motifs graves et que le tribunal compétent déclare le licenciement
het ontslag ongegrond verklaart. non fondé.
HOOFDSTUK XV. — Slotbepaling CHAPITRE XV. — Disposition finale
er
```

### pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06 p-ec31323c8b493b9fd0e22edc (cited by lk-6cd24916-bd5d-41c3-8a0c-4b6d491147d4)

```text
Art. 29. § 1. Deze collectieve arbeidsovereenkomst vervangt deze Art. 29. § 1 . La présente convention collective de travail remplace
van 10 september 2015 (registratienummer : 129440/CO/124), gesloten celle du 10 septembre 2015 (numéro d’enregistrement : 129440/CO/124),
in het Paritair Comité voor het bouwbedrijf, betreffende het statuut van conclue au sein de la Commission paritaire de la construction, portant
de syndicale afvaardigingen. le statut des délégations syndicales.
Deze collectieve arbeidsovereenkomst treedt in werking op La présente convention collective de travail entre en vigueur le
1 januari 2016. Zij wordt gesloten voor een onbepaalde tijd. 1er janvier 2016. Elle est conclue pour une durée indéterminée.
Zij kan worden opgezegd door één der partijen mits een opzegging Elle peut être dénoncée par une des parties, moyennant un préavis de
van zes maanden betekend bij een ter post aangetekende brief gericht six mois. La dénonciation est signifiée par lettre recommandée à la
aan de voorzitter van het Paritair Comité voor het bouwbedrijf. poste, adressée au président de la Commission paritaire de la
construction.
```

### pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06 p-427e7797bc5dd34934f067cb (context by lk-6cd24916-bd5d-41c3-8a0c-4b6d491147d4)

```text
§ 2. De mandaten van de syndicale afgevaardigden die werden § 2. Les mandats des délégués syndicaux qui avaient été désignés
aangewezen tijdens de geldigheidsduur van de collectieve arbeidsover- pendant la durée de validité de la convention collective de travail du
eenkomst van 29 januari 2004 (registratienummer 71692/CO/124) 29 janvier 2004 (numéro d’enregistrement 71692/CO/124) sont consi-
worden beschouwd als zijnde stilzwijgend hernieuwd voor de termij- dérés comme étant tacitement renouvelés pour les délais fixés par la
nen die zijn vastgesteld door deze collectieve arbeidsovereenkomst als présente convention collective de travail pour autant que l’employeur
de werkgever zich niet heeft verzet tegen deze hernieuwing binnen de ne se soit pas opposé à ce renouvellement dans le délai fixé par
termijn vastgesteld door artikel 5, § 7 van deze collectieve arbeidsover- l’article 5, § 7 de la présente convention collective de travail.
eenkomst.
Gezien om te worden gevoegd bij het koninklijk besluit van Vu pour être annexé à l’arrêté royal du 6 novembre 2016.
6 november 2016.
De Minister van Werk, Le Ministre de l’Emploi,
K. PEETERS K. PEETERS
*
FEDERALE OVERHEIDSDIENST WERKGELEGENHEID, SERVICE PUBLIC FEDERAL EMPLOI,
ARBEID EN SOCIAAL OVERLEG TRAVAIL ET CONCERTATION SOCIALE
[2016/204630] [2016/204630]
6 NOVEMBER 2016. — Koninklijk besluit waarbij algemeen verbin- 6 NOVEMBRE 2016. — Arrêté royal rendant obligatoire la convention
dend wordt verklaard de collectieve arbeidsovereenkomst van collective de travail du 15 octobre 2015, conclue au sein de la
15 oktober 2015, gesloten in het Paritair Subcomité voor het Sous-commission paritaire pour la maintenance technique, l’assis-
technisch onderhoud, bijstand en opleiding in de luchtvaartsector, tance et la formation dans le secteur de l’aviation, relative à
```

### pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06 p-ceb4a66a16b93fa75ede4fb9 (context by lk-6cd24916-bd5d-41c3-8a0c-4b6d491147d4)

```text
artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf; Vu la demande de la Commission paritaire de la construction;
Op de voordracht van de Minister van Werk, Sur la proposition du Ministre de l’Emploi,
Hebben Wij besloten en besluiten Wij : Nous avons arrêté et arrêtons :
```

### pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06 p-10cde32372a6a084adce8bd4 (cited by lk-6cd24916-bd5d-41c3-8a0c-4b6d491147d4)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage Article 1er. Est rendue obligatoire la convention collective de travail
overgenomen collectieve arbeidsovereenkomst van 19 november 2015, du 19 novembre 2015, reprise en annexe, conclue au sein de la
gesloten in het Paritair Comité voor het bouwbedrijf, betreffende het Commission paritaire de la construction, relative au statut des déléga-
statuut van de syndicale afvaardigingen. tions syndicales.
```

### pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06 p-531c1ef1ee8f4850f6b263bd (cited by lk-6cd24916-bd5d-41c3-8a0c-4b6d491147d4)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering Art. 2. Le ministre qui a l’Emploi dans ses attributions est chargé de
van dit besluit. l’exécution du présent arrêté.
Gegeven te Brussel, 6 november 2016. Donné à Bruxelles, le 6 novembre 2016.
FILIP PHILIPPE
Van Koningswege : Par le Roi :
De Minister van Werk, Le Ministre de l’Emploi,
K. PEETERS K. PEETERS
Nota Note
(1) Verwijzing naar het Belgisch Staatsblad : (1) Référence au Moniteur belge :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969. Loi du 5 décembre 1968, Moniteur belge du 15 janvier 1969.
Bijlage Annexe
Paritair Comité voor het bouwbedrijf Commission paritaire de la construction
Collectieve arbeidsovereenkomst van 19 november 2015 Convention collective de travail du 19 novembre 2015
Statuut van de syndicale afvaardigingen Statut des délégations syndicales
(Overeenkomst geregistreerd op 1 februari 2016 (Convention enregistrée le 1er février 2016
onder het nummer 131215/CO/124) sous le numéro 131215/CO/124)
HOOFDSTUK I. — Toepassingsgebied CHAPITRE Ier. — Champ d’application
```

### pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06 p-a19ebfe23ec45f46cb65af4c (context by lk-6cd24916-bd5d-41c3-8a0c-4b6d491147d4)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing Article 1er. Cette convention collective de travail s’applique aux
op de werkgevers van de ondernemingen die ressorteren onder het employeurs des entreprises ressortissant à la Commission paritaire de
Paritair Comité voor het bouwbedrijf en op de arbeiders die zij la construction et aux ouvriers qu’ils occupent.
tewerkstellen.
Onder ″arbeiders″ verstaat men : de arbeiders en arbeidsters. Par ″ouvriers″, on entend : les ouvriers et les ouvrières.
81912 BELGISCH STAATSBLAD — 12.12.2016 − Ed. 2 — MONITEUR BELGE
HOOFDSTUK II. — Algemene bepalingen CHAPITRE II. — Dispositions générales
```

### pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06 p-35aba692f88ac19e553d518a (cited by lk-6cd24916-bd5d-41c3-8a0c-4b6d491147d4)

```text
BELGISCH STAATSBLAD — 12.12.2016 − Ed. 2 — MONITEUR BELGE 81911
```

### pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06 p-559f8f4d42669008ff2823fa (context by lk-6cd24916-bd5d-41c3-8a0c-4b6d491147d4)

```text
Art. 6. De werkgeversbijdrage wordt vanaf het eerste trimester Art. 6. La cotisation des employeurs est fixée, à partir du premier
van 2016 als volgt vastgesteld : trimestre 2016, de la façon suivante :
Basisbijdrage : 0,10 pct. Cotisation de base : 0,10 p.c.
```

### collective-agreements-act-1968 p-577d811dd337a771f8867700 (context by lk-6cd24916-bd5d-41c3-8a0c-4b6d491147d4)

```text
Art. 31. De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald.
```

### collective-agreements-act-1968 p-0bdd4ed71d11f396d4bbc92d (cited by lk-6cd24916-bd5d-41c3-8a0c-4b6d491147d4)

```text
Art. 32. Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken.
```

### collective-agreements-act-1968 p-6f9801d9ef90a1d85a94b6e4 (context by lk-6cd24916-bd5d-41c3-8a0c-4b6d491147d4)

```text
Art. 33. Het koninklijk besluit tot algemeen verbindend verklaring van een overeenkomst voor bepaalde tijd houdt op uitwerking te hebben bij het verstrijken van die tijd.
Wanneer een overeenkomst voor onbepaalde tijd of voor bepaalde tijd met verlengingsbeding regelmatig wordt opgezegd, heft de Koning het besluit tot algemeen verbindend verklaring op met ingang van de datum waarop de overeenkomst een einde neemt.
```

### judicial-code-part-3-competence-1967 p-2c22664e9163c1cf46185141 (context by lk-6cd24916-bd5d-41c3-8a0c-4b6d491147d4)

```text
(2)<W 2013-12-26/36, art. 13, 220; Inwerkingtreding : 31-05-2014>
(3)<W 2014-05-15/06, art. 6, 226; Inwerkingtreding : 31-05-2014>
(4)<W 2014-03-26/33, art. 6, 230; Inwerkingtreding : 01-07-2014>
(5)<W 2013-07-30/23, art. 131, 233; Inwerkingtreding : 01-09-2014>
(6)<W 2018-04-15/14, art. 12, 291; Inwerkingtreding : 01-11-2018>
(7)<W 2018-04-27/18, art. 51,§1, 292; Inwerkingtreding : 01-11-2018>
(8)<W 2022-03-20/05, art. 22,1°, 316; Inwerkingtreding : 01-06-2022>
```

### judicial-code-part-3-competence-1967 p-0dad1acd886805f39558a1df (cited by lk-6cd24916-bd5d-41c3-8a0c-4b6d491147d4)

```text
Art. 587bis.<W 2007-05-10/37, art. 10, 148; Inwerkingtreding : 09-06-2007> De voorzitter van de arbeidsrechtbank, aangezocht bij verzoekschrift, doet uitspraak over :
1° de vorderingen krachtens de artikelen 4 en 5, §§ 3 en 4 van de wet van 19 maart 1991 houdende bijzondere ontslagregeling voor de personeelsafgevaardigden in de ondernemingsraden en in de comités voor veiligheid, gezondheid en verfraaiing van de werkplaatsen alsmede voor de kandidaat-personeelsafgevaardigden;
2° de vorderingen tot staking krachtens artikel 20 van de wet van 10 mei 2007 ter bestrijding van bepaalde vormen van discriminatie;
3° de vorderingen tot staking krachtens artikel 18 van de wet van 30 juli 1981 tot bestraffing van bepaalde door racisme of xenofobie ingegeven daden;
4° de vorderingen tot staking krachtens artikel 25 van de wet van 10 mei 2007 ter bestrijding van discriminatie tussen vrouwen en mannen;
[2 4°bis de vorderingen krachtens artikel 32decies, § § 2 en 3 van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk;]2
[3 5° de vorderingen krachtens de artikelen 165 en 166 §§ 3 en 4 van hoofdstuk 13 inzake de ontslagregeling van de contractuele syndicale afgevaardigden en kandidaat-syndicaal afgevaardigden, bedoeld in de wet van 23 juli 1926 betreffende de NMBS en het personeel van de Belgische Spoorwegen.]3
----------
(2)<W 2014-03-28/21, art. 5, 221; Inwerkingtreding : 01-09-2014>
(3)<W 2018-03-18/01, art. 46, 273; Inwerkingtreding : 01-04-2018>
Art. 587bis_VLAAMS_GEWEST.
<W 2007-05-10/37, art. 10, 148; Inwerkingtreding : 09-06-2007> De voorzitter van de arbeidsrechtbank, aangezocht bij verzoekschrift, doet uitspraak over :
1° de vorderingen krachtens de artikelen 4 en 5, §§ 3 en 4 van de wet van 19 maart 1991 houdende bijzondere ontslagregeling voor de personeelsafgevaardigden in de ondernemingsraden en in de comités voor veiligheid, gezondheid en verfraaiing van de werkplaatsen alsmede voor de kandidaat-personeelsafgevaardigden;
2° de vorderingen tot staking krachtens artikel 20 van de wet van 10 mei 2007 ter bestrijding van bepaalde vormen van discriminatie;
3° de vorderingen tot staking krachtens artikel 18 van de wet van 30 juli 1981 tot bestraffing van bepaalde door racisme of xenofobie ingegeven daden
4° de vorderingen tot staking krachtens artikel 25 van de wet van 10 mei 2007 ter bestrijding van discriminatie tussen vrouwen en mannen.
([1 5°]1 over de vorderingen tot staking en hij legt de maatregelen van openbaarmaking van zijn beslissing op die hij nodig acht, krachtens artikel 30 van het decreet van 10 juli 2008 houdende een kader voor het Vlaamse gelijkekansen- en gelijkebehandelingsbeleid.)<DVR 2008-07-10/56, art. 47, 162; Inwerkingtreding : 03-10-2008>
[3 5° de vorderingen krachtens de artikelen 165 en 166 §§ 3 en 4 van hoofdstuk 13 inzake de ontslagregeling van de contractuele syndicale afgevaardigden en kandidaat-syndicaal afgevaardigden, bedoeld in de wet van 23 juli 1926 betreffende de NMBS en het personeel van de Belgische Spoorwegen.]3
----------
(1)<DVR 2011-06-10/05, art. 5, 190; Inwerkingtreding : 14-07-2011>
```

### judicial-code-part-3-competence-1967 p-35777dbca29824d673aca680 (context by lk-6cd24916-bd5d-41c3-8a0c-4b6d491147d4)

```text
(2)<W 2014-03-28/21, art. 5, 221; Inwerkingtreding : 01-09-2014>
(3)<W 2018-03-18/01, art. 46, 273; Inwerkingtreding : 01-04-2018>
```

### pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06 p-d531b7ae57d54a75b5699b67 (context by lk-6cd24916-bd5d-41c3-8a0c-4b6d491147d4)

```text
afdanking.
Indien de vakorganisatie weigert de geldigheid van de voorgenomen Si l’organisation syndicale refuse d’admettre la validité du licencie-
afdanking te aanvaarden, heeft de meest gerede partij de mogelijkheid ment envisagé, la partie la plus diligente a la faculté de soumettre le cas
het geval voor te leggen aan het Paritair Comité voor het bouwbedrijf. à l’appréciation de la Commission paritaire de la construction; l’exécu-
De maatregel tot afdanking mag niet worden uitgevoerd gedurende tion de la mesure de licenciement ne peut intervenir pendant soixante
zestig dagen vanaf de aanvraag om tussenkomst. jours à partir de la demande d’intervention.
```

### pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06 p-0b909aeca98d96e0ced10ccd (context by lk-6cd24916-bd5d-41c3-8a0c-4b6d491147d4)

```text
§ 2. Sanctie § 2. Sanction
Indien de werkgever een syndicale afgevaardigde onrechtmatig Si l’employeur licencie un délégué syndical de manière abusive, le
ontslaat, heeft de ontslagen afgevaardigde recht op een vaste vergoe- délégué licencié a droit à une indemnité forfaitaire. Cette indemnité
ding. Deze vergoeding is gelijk aan : équivaut à :
- twee jaar loon wanneer de afgevaardigde minder dan 10 jaar in de - deux ans de rémunération lorsque le délégué compte moins de
onderneming werkzaam is; 10 ans de service dans l’entreprise;
BELGISCH STAATSBLAD — 12.12.2016 − Ed. 2 — MONITEUR BELGE 81923
- drie jaar loon wanneer de afgevaardigde van 10 tot minder dan - trois ans de rémunération lorsque le délégué compte de 10 à moins
20 jaar in de onderneming werkzaam is; de 20 ans de service dans l’entreprise;
- vier jaar loon wanneer de afgevaardigde 20 jaar of langer in de - quatre ans de rémunération lorsque le délégué compte 20 années
onderneming werkzaam is. de service ou plus dans l’entreprise.
De vergoeding die verschuldigd is aan de afgevaardigde in de Toutefois, l’indemnité due aux délégués dans les entreprises occu-
onderneming met 30 tot 49 arbeiders wordt evenwel éénvormig pant de 30 à 49 ouvriers est uniformément fixée à deux ans de
bepaald op twee jaar loon. rémunération.
```

