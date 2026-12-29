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
  "seconds": 17.3,
  "detail": "run by the remote factory executor at f42cc1d14f097cc758b1c4e48b36851b17162b23"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 11.7,
  "detail": "run by the remote factory executor at f42cc1d14f097cc758b1c4e48b36851b17162b23"
 }
]
```

## lk-1a8ff38e-abec-443a-af85-2af7d5816c8f

- inputSha256: `ea6e598b3b10e90a74c7a0d7f3c88f63ed3ba3ee439f4acccc1b3d511a96debc`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978-recopy-2026-12/p-ccf359ce17276a7123e1e7a8 (context), employment-contracts-act-1978-recopy-2026-12/p-827086bae4f59c54e076af18 (cited), employment-contracts-act-1978-recopy-2026-12/p-c6be9f3fdc99b1dfdf3f9dd6 (cited), employment-contracts-act-1978-recopy-2026-12/p-7f2844d1873c27e96b83d69e (cited), notice-periods-act-2026-06-03/p-b57cc5ba3d42dee95cfef2d1 (context), notice-periods-act-2026-06-03/p-5924b8ff13a9595089b4c1ac (cited), notice-periods-act-2026-06-03/p-a1c66ca599918dddd4a37320 (context), notice-periods-act-2026-06-03/p-8f6ddfbd2569525680e0a833 (context), notice-periods-act-2026-06-03/p-d3c8f9a36e52ed883cc9a477 (cited), notice-periods-act-2026-06-03/p-6ed6a3e11f7bc9913bb85ce6 (cited), notice-periods-act-2026-06-03/p-5e2f9c5b1f177cf11446d2bf (context), notice-periods-act-2026-06-03/p-ecd43189223350b647dbfd44 (context), notice-periods-act-2026-06-03/p-230115811614637416317aae (cited), notice-periods-act-2026-06-03/p-1da7cae447e3176d6d4514e5 (cited), unified-status-act-2013-12-26/p-cee909f21de8182fbac08cee (context), unified-status-act-2013-12-26/p-127dbfd51e6ad65aef7922ea (cited), unified-status-act-2013-12-26/p-143605cc87fbda2795384171 (cited), unified-status-act-2013-12-26/p-edf99391c00c44c565054b5d (context), unified-status-act-2013-12-26/p-5c4a9b47f4d1d138bbea1eca (cited), unified-status-act-2013-12-26/p-47141779587a13949be5ac3f (context), unified-status-act-2013-12-26/p-259cbe16b268befac66c9bd3 (context), unified-status-act-2013-12-26/p-121cac168b882ef0e255ed53 (cited), unified-status-act-2013-12-26/p-685c522352731d4143c80b7f (cited), unified-status-act-2013-12-26/p-4d493570f69d3307b88bc988 (cited), unified-status-act-2013-12-26/p-550aad9ed9b25c6984267dea (context), economic-growth-social-cohesion-act-2018-03-26/p-05a8188a9f5958e25e091162 (context), economic-growth-social-cohesion-act-2018-03-26/p-32fa47e567caad6a41a17bc4 (cited), economic-growth-social-cohesion-act-2018-03-26/p-6bee939b0777ada28605c66b (cited), economic-growth-social-cohesion-act-2018-03-26/p-8a3a8d9bc83da0e0a96e7d51 (cited), economic-growth-social-cohesion-act-2018-03-26/p-eb95eb4300233878edb21057 (context), economic-growth-social-cohesion-act-2018-03-26/p-9c1dd34612dd5edbcf79a246 (context), economic-growth-social-cohesion-act-2018-03-26/p-6b5533515547a569f75a1064 (cited), economic-growth-social-cohesion-act-2018-03-26/p-9e0a478e383b35ce0a15cdba (context), employment-contracts-act-1978-recopy-2026-12/p-8442325fe3c77869af4cc4c3 (cited), employment-contracts-act-1978-recopy-2026-12/p-1d53243d974bb86b9828ef47 (cited), employment-contracts-act-1978-recopy-2026-12/p-e095f834432d080527937f37 (cited), employment-contracts-act-1978-recopy-2026-12/p-60251dea6eca9b9e343c279f (context), employment-contracts-act-1978-recopy-2026-12/p-012fed62ddf71e1f665977e8 (cited), employment-contracts-act-1978-recopy-2026-12/p-8c9e292b3e7c36c11e5e7fd9 (context), employment-contracts-act-1978-recopy-2026-12/p-21e4c127deca6a76388d5d3a (cited), employment-contracts-act-1978-recopy-2026-12/p-4193835a7f64c2751dff64d4 (context), employment-contracts-act-1978-recopy-2026-12/p-4d3e2d9035b659d357c9bc1a (cited), employment-contracts-act-1978-recopy-2026-12/p-4dd0280a6e1553a5699fcdd1 (context), employment-contracts-act-1978-recopy-2026-12/p-a6120d8e02f04f2b12b849f6 (cited), employment-contracts-act-1978-recopy-2026-12/p-638bf1e82e5e03cc312039c9 (cited), employment-contracts-act-1978-recopy-2026-12/p-90c710bf01982876c4d3850a (context), employment-contracts-act-1978-recopy-2026-12/p-4ae8aa2a281314333f6f349f (context), employment-contracts-act-1978-recopy-2026-12/p-f15a9a60a7cea4e37ef7aab0 (context), employment-contracts-act-1978-recopy-2026-12/p-e0939b533a03a3e41ab1caf9 (cited), employment-contracts-act-1978-recopy-2026-12/p-3f8f1312406a9590e3564e0a (context), employment-contracts-act-1978-recopy-2026-12/p-ff344a3bcaea2f28763e27e1 (context), employment-contracts-act-1978-recopy-2026-12/p-0fba22ef30c84a2e4765b228 (cited), employment-contracts-act-1978-recopy-2026-12/p-dffcaf1c169ee4f877187075 (context), employment-contracts-act-1978-recopy-2026-12/p-3222154e907f934a806f2c01 (context), employment-contracts-act-1978-recopy-2026-12/p-7143b5e61767c963e7b0c3c5 (cited), employment-contracts-act-1978-recopy-2026-12/p-5cbcce2ebe8773570a1f2e73 (context), unified-status-act-2013-12-26/p-e6b33f8f336cd7bb5baa80f7 (context), employment-contracts-act-1978-recopy-2026-12/p-ada54242bd381129218c6317 (context), employment-contracts-act-1978-recopy-2026-12/p-a072eff1b1d9ee2f9ca33ec3 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-1a8ff38e-abec-443a-af85-2af7d5816c8f","kind":"threshold","title":"Statutory notice periods by seniority (employer and employee notice; not for student contracts, see the exceptions), capped at 52 weeks for contracts starting from 1 June 2026","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-827086bae4f59c54e076af18","quote":"Wanneer de opzegging wordt gegeven door de werkgever, wordt de opzeggingstermijn vastgesteld op:"},{"id":"e2","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-827086bae4f59c54e076af18","quote":"- vijftien weken wat de werknemers betreft die tussen vier jaar en minder dan vijf jaar"},{"id":"e3","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-827086bae4f59c54e076af18","quote":"wordt de opzeggingstermijn verder opgebouwd met drie weken per begonnen jaar"},{"id":"e4","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-827086bae4f59c54e076af18","quote":"bedraagt de opzeggingstermijn voor werknemers met zeventien jaar of meer"},{"id":"e5","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-827086bae4f59c54e076af18","quote":"52 weken en wordt hij niet meer verder opgebouwd."},{"id":"e6","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-827086bae4f59c54e076af18","quote":"Wanneer de opzegging wordt gegeven door de werknemer, wordt de opzeggingstermijn vastgesteld op:"},{"id":"e7","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-c6be9f3fdc99b1dfdf3f9dd6","quote":"(3)<W 2026-05-18/10, art. 24, 119; Inwerkingtreding : 01-06-2026>"},{"id":"e8","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-c6be9f3fdc99b1dfdf3f9dd6","quote":"(4)<W 2026-06-03/04, art. 2, 120; Inwerkingtreding : 01-08-2026>"},{"id":"e9","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-c6be9f3fdc99b1dfdf3f9dd6","quote":"(5)<W 2026-06-03/04, art. 3, 120; Inwerkingtreding : 01-08-2026>"},{"id":"e10","sourceId":"notice-periods-act-2026-06-03","passageId":"p-5924b8ff13a9595089b4c1ac","quote":"Publicatie: 15 juni 2026"},{"id":"e11","sourceId":"notice-periods-act-2026-06-03","passageId":"p-5924b8ff13a9595089b4c1ac","quote":"Inwerkingtreding : 1 augustus 2026"},{"id":"e12","sourceId":"notice-periods-act-2026-06-03","passageId":"p-d3c8f9a36e52ed883cc9a477","quote":"De opzeggingstermijnen die ingevolge de door deze wet voorziene wijzigingen gelden wanneer de werknemer minder dan zes maanden"},{"id":"e13","sourceId":"notice-periods-act-2026-06-03","passageId":"p-d3c8f9a36e52ed883cc9a477","quote":"zijn slechts van toepassing op de arbeidsovereenkomsten, waarvan de uitvoering, zoals overeengekomen door de werkgever en de werknemer, aanvangt vanaf de datum van inwerkingtreding van deze wet."},{"id":"e14","sourceId":"notice-periods-act-2026-06-03","passageId":"p-6ed6a3e11f7bc9913bb85ce6","quote":"Deze wet treedt in werking op de eerste dag van de tweede maand die volgt op de bekendmaking van deze wet in het Belgisch Staatsblad."},{"id":"e15","sourceId":"notice-periods-act-2026-06-03","passageId":"p-230115811614637416317aae","quote":"ingevoegd bij de wet van 26 december 2013 en vervangen bij de wet van 26 maart 2018, wordt vervangen als volgt:"},{"id":"e16","sourceId":"notice-periods-act-2026-06-03","passageId":"p-1da7cae447e3176d6d4514e5","quote":"ingevoegd bij de wet van 26 december 2013, wordt vervangen als volgt:"},{"id":"e17","sourceId":"unified-status-act-2013-12-26","passageId":"p-127dbfd51e6ad65aef7922ea","quote":"- twee weken wat de werknemers betreft die minder dan drie maanden"},{"id":"e18","sourceId":"unified-status-act-2013-12-26","passageId":"p-127dbfd51e6ad65aef7922ea","quote":"- vier weken wat de werknemers betreft die tussen drie maanden en minder dan zes maanden"},{"id":"e19","sourceId":"unified-status-act-2013-12-26","passageId":"p-127dbfd51e6ad65aef7922ea","quote":"- twee weken wat de werknemers betreft die tussen drie maanden en minder dan zes maanden"},{"id":"e20","sourceId":"unified-status-act-2013-12-26","passageId":"p-5c4a9b47f4d1d138bbea1eca","quote":"Deze wet treedt in werking op 1 januari 2014, met uitzondering van artikel 96"},{"id":"e21","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-c6be9f3fdc99b1dfdf3f9dd6","quote":"(2)<W 2018-03-26/01, art. 2, 087; Inwerkingtreding : 01-05-2018>"},{"id":"e22","sourceId":"unified-status-act-2013-12-26","passageId":"p-121cac168b882ef0e255ed53","quote":"wordt vastgesteld door de twee termijnen die berekend worden zoals respectievelijk bepaald in de artikelen 68 en 69, op te tellen."},{"id":"e23","sourceId":"unified-status-act-2013-12-26","passageId":"p-685c522352731d4143c80b7f","quote":"Het eerste deel wordt berekend in functie van de ononderbroken dienstanci"},{"id":"e24","sourceId":"unified-status-act-2013-12-26","passageId":"p-685c522352731d4143c80b7f","quote":"Die termijn wordt vastgesteld op basis van de wettelijke, reglementaire en conventionele regels die gelden op 31 december 2013 en die van toepassing zijn in geval van opzegging ter kennis gebracht op deze datum."},{"id":"e25","sourceId":"unified-status-act-2013-12-26","passageId":"p-4d493570f69d3307b88bc988","quote":"De termijn wordt vastgesteld volgens de wettelijke of reglementaire regels die gelden op het ogenblik van de kennisgeving van de opzegging."},{"id":"e26","sourceId":"economic-growth-social-cohesion-act-2018-03-26","passageId":"p-32fa47e567caad6a41a17bc4","quote":"Art. 2. Artikel 37/2, § 1, eerste lid, van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, ingevoegd bij de wet van 26 december 2013, wordt vervangen als volgt :"},{"id":"e27","sourceId":"economic-growth-social-cohesion-act-2018-03-26","passageId":"p-32fa47e567caad6a41a17bc4","quote":"- een week wat de werknemers betreft die minder dan drie maanden anciënniteit tellen;"},{"id":"e28","sourceId":"economic-growth-social-cohesion-act-2018-03-26","passageId":"p-32fa47e567caad6a41a17bc4","quote":"- drie weken wat de werknemers betreft die tussen drie maanden en minder dan vier maanden anciënniteit tellen;"},{"id":"e29","sourceId":"economic-growth-social-cohesion-act-2018-03-26","passageId":"p-32fa47e567caad6a41a17bc4","quote":"- vier weken wat de werknemers betreft die tussen vier maanden en minder dan vijf maanden anciënniteit tellen;"},{"id":"e30","sourceId":"economic-growth-social-cohesion-act-2018-03-26","passageId":"p-32fa47e567caad6a41a17bc4","quote":"- vijf weken wat de werknemers betreft die tussen vijf maanden en minder dan zes maanden anciënniteit tellen;"},{"id":"e31","sourceId":"economic-growth-social-cohesion-act-2018-03-26","passageId":"p-32fa47e567caad6a41a17bc4","quote":"- zes weken wat de werknemers betreft die tussen zes maanden en minder dan negen maanden anciënniteit tellen;"},{"id":"e32","sourceId":"economic-growth-social-cohesion-act-2018-03-26","passageId":"p-6bee939b0777ada28605c66b","quote":"Art. 3. De opzeggingen betekend vóór de inwerkingtreding van deze afdeling blijven al hun gevolgen behouden."},{"id":"e33","sourceId":"economic-growth-social-cohesion-act-2018-03-26","passageId":"p-8a3a8d9bc83da0e0a96e7d51","quote":"Art. 4. Deze afdeling treedt in werking op de eerste dag van de tweede maand die volgt op die waarin deze wet is bekendgemaakt in het Belgisch Staatsblad."},{"id":"e34","sourceId":"economic-growth-social-cohesion-act-2018-03-26","passageId":"p-6b5533515547a569f75a1064","quote":"Publicatie: 30 maart 2018"},{"id":"e35","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-827086bae4f59c54e076af18","quote":"- zes weken wat de werknemers betreft die tussen zes maanden en minder dan negen maanden"},{"id":"e36","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-827086bae4f59c54e076af18","quote":"- zeven weken wat de werknemers betreft die tussen negen maanden en minder dan twaalf maanden"},{"id":"e37","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-827086bae4f59c54e076af18","quote":"- acht weken wat de werknemers betreft die tussen twaalf maanden en minder dan vijftien maanden"},{"id":"e38","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-827086bae4f59c54e076af18","quote":"- negen weken wat de werknemers betreft die tussen vijftien maanden en minder dan achttien maanden"},{"id":"e39","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-827086bae4f59c54e076af18","quote":"- tien weken wat de werknemers betreft die tussen achttien maanden en minder dan eenentwintig maanden"},{"id":"e40","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-827086bae4f59c54e076af18","quote":"- elf weken wat de werknemers betreft die tussen eenentwintig maanden en minder dan vierentwintig maanden"},{"id":"e41","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-827086bae4f59c54e076af18","quote":"- twaalf weken wat de werknemers betreft die tussen twee jaar en minder dan drie jaar"},{"id":"e42","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-827086bae4f59c54e076af18","quote":"- dertien weken wat de werknemers betreft die tussen drie jaar en minder dan vier jaar"},{"id":"e43","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-827086bae4f59c54e076af18","quote":"wordt de opzeggingstermijn verder opgebouwd met twee weken per begonnen jaar"},{"id":"e44","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-827086bae4f59c54e076af18","quote":"n week wat de werknemers betreft die minder dan zes maanden"},{"id":"e45","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-827086bae4f59c54e076af18","quote":"- drie weken wat de werknemers betreft die tussen zes maanden en minder dan twaalf maanden"},{"id":"e46","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-827086bae4f59c54e076af18","quote":"- vier weken wat de werknemers betreft die tussen twaalf maanden en minder dan achttien maanden"},{"id":"e47","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-827086bae4f59c54e076af18","quote":"- vijf weken wat de werknemers betreft die tussen achttien maanden en minder dan vierentwintig maanden"},{"id":"e48","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-c6be9f3fdc99b1dfdf3f9dd6","quote":"- zes weken wat de werknemers betreft die tussen twee jaar en minder dan vier jaar"},{"id":"e49","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-c6be9f3fdc99b1dfdf3f9dd6","quote":"- zeven weken wat de werknemers betreft die tussen vier jaar en minder dan vijf jaar"},{"id":"e50","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-c6be9f3fdc99b1dfdf3f9dd6","quote":"- negen weken wat de werknemers betreft die tussen vijf jaar en minder dan zes jaar"},{"id":"e51","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-c6be9f3fdc99b1dfdf3f9dd6","quote":"- tien weken wat de werknemers betreft die tussen zes jaar en minder dan zeven jaar"},{"id":"e52","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-c6be9f3fdc99b1dfdf3f9dd6","quote":"- twaalf weken wat de werknemers betreft die tussen zeven jaar en minder dan acht jaar"},{"id":"e53","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-c6be9f3fdc99b1dfdf3f9dd6","quote":"- dertien weken wat de werknemers betreft die acht jaar of meer"},{"id":"e54","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-1d53243d974bb86b9828ef47","quote":"Indien het ontslag gegeven wordt om aan de voor onbepaalde tijd gesloten arbeidsovereenkomst een einde te maken vanaf de eerste dag van de maand volgend op de maand waarin de werknemer de wettelijke pensioenleeftijd bereikt, bedraagt de opzeggingstermijn maximaal zesentwintig weken wanneer het ontslag van de werkgever uitgaat."},{"id":"e55","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-1d53243d974bb86b9828ef47","quote":"(1)<Ingevoegd bij W 2013-12-26/08, art. 7, 080; Inwerkingtreding : 01-01-2014>"},{"id":"e56","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-e095f834432d080527937f37","quote":"heeft de werknemer het recht de overeenkomst zonder opzegging te"},{"id":"e57","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-e095f834432d080527937f37","quote":"Als de in het artikel 50 bedoelde schorsing"},{"id":"e58","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-e095f834432d080527937f37","quote":"maand overschrijdt, heeft de werknemer hetzelfde recht."},{"id":"e59","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-012fed62ddf71e1f665977e8","quote":"Als de overeenkomst is gesloten voor een bepaalde tijd van minder dan drie maanden of voor een duidelijk omschreven werk waarvan de uitvoering normaal een tewerkstelling van minder dan drie maanden vergt, mag de werkgever, bij arbeidsongeschiktheid wegens ziekte of ongeval die meer dan zeven dagen duurt, de overeenkomst zonder vergoeding beëindigen, indien de periode van opzegging bedoeld in artikel 40, § 2, eerste lid is verstreken."},{"id":"e60","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-c6be9f3fdc99b1dfdf3f9dd6","quote":"De werknemer die door zijn werkgever werd ontslagen door middel van een opzeggingstermijn, kan aan de overeenkomst een einde maken mits een verkorte opzeggingstermijn wanneer hij een andere dienstbetrekking heeft gevonden."},{"id":"e61","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-c6be9f3fdc99b1dfdf3f9dd6","quote":"week wat de werknemer betreft die minder dan zes maanden"},{"id":"e62","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-c6be9f3fdc99b1dfdf3f9dd6","quote":"- drie weken wat de werknemer betreft die tussen zes maanden en minder dan een jaar"},{"id":"e63","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-c6be9f3fdc99b1dfdf3f9dd6","quote":"- vier weken wat de werknemer betreft die een jaar of meer"},{"id":"e64","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-c6be9f3fdc99b1dfdf3f9dd6","quote":"(6)<W 2026-06-03/04, art. 4, 120; Inwerkingtreding : 01-08-2026>"},{"id":"e65","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-8442325fe3c77869af4cc4c3","quote":"De opzeggingstermijn die de werknemer moet naleven, wordt verkort tot zeven dagen in het kader van wedertewerkstellingsprogramma's bedoeld in artikel 6,"},{"id":"e66","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-21e4c127deca6a76388d5d3a","quote":"De opzeggingstermijnen worden berekend met inachtneming van de verworven anci"},{"id":"e67","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-21e4c127deca6a76388d5d3a","quote":"wordt verstaan de periode gedurende dewelke de werknemer ononderbroken in dienst is gebleven van dezelfde onderneming."},{"id":"e68","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-21e4c127deca6a76388d5d3a","quote":"Wanneer de opzegging wordt gegeven door de werkgever, komt bovendien de vroegere periode van tewerkstelling, die een werknemer als uitzendkracht heeft verricht bij de werkgever in de hoedanigheid van gebruiker, in aanmerking voor de berekening van de anci"},{"id":"e69","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-21e4c127deca6a76388d5d3a","quote":"voor zover de aanwerving volgt op de periode van uitzendarbeid en de functie uitgeoefend bij de werkgever identiek is aan deze die als uitzendkracht werd uitgeoefend. Elke periode van inactiviteit van zeven dagen of minder geldt als een periode van tewerkstelling als uitzendkracht."},{"id":"e70","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-4d3e2d9035b659d357c9bc1a","quote":"Wanneer de duur van de verbintenis één maand niet overschrijdt, bedraagt de opzeggingstermijn welke door de werkgever moet in acht genomen worden drie dagen en diegene die moet in acht genomen worden door de student één dag. Deze termijnen zijn respectievelijk zeven en drie dagen wanneer de duur van de verbintenis één maand overschrijdt."},{"id":"e71","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-638bf1e82e5e03cc312039c9","quote":"De eerste drie arbeidsdagen worden als proeftijd beschouwd."},{"id":"e72","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-638bf1e82e5e03cc312039c9","quote":"zonder opzegging noch vergoeding"},{"id":"e73","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-a6120d8e02f04f2b12b849f6","quote":"dan gelden voor de werkgever inzake deze overeenkomst dezelfde voorwaarden als voor de arbeidsovereenkomst voor onbepaalde tijd"},{"id":"e74","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-e0939b533a03a3e41ab1caf9","quote":"tijdens de eerste helft van de overeengekomen duurtijd en zonder dat de periode waarin opzegging mogelijk is zes maanden kan overschrijden, mits naleving van de opzeggingstermijnen bepaald in artikel 37/2."},{"id":"e75","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-e0939b533a03a3e41ab1caf9","quote":"slechts worden toegepast op de eerste overeenkomst die de partijen hebben gesloten."},{"id":"e76","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-0fba22ef30c84a2e4765b228","quote":"kan in dienst worden genomen onder voorwaarden die afwijken van deze wet, wat de duur van de overeenkomst en de opzeggingstermijn betreft."},{"id":"e77","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-0fba22ef30c84a2e4765b228","quote":"moeten schriftelijk voor elke werknemer afzonderlijk worden vastgesteld uiterlijk op het tijdstip waarop deze werknemer in dienst treedt."},{"id":"e78","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-7143b5e61767c963e7b0c3c5","quote":"Elke partij kan de overeenkomst zonder opzegging of"},{"id":"e79","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-7143b5e61767c963e7b0c3c5","quote":"om een dringende reden die aan het oordeel van de rechter wordt overgelaten"},{"id":"e80","sourceId":"unified-status-act-2013-12-26","passageId":"p-143605cc87fbda2795384171","quote":"- één week wat de werknemer betreft die minder dan drie maanden anciënniteit telt;\n- twee weken wat de werknemer betreft die tussen drie maanden en minder dan zes maanden anciënniteit telt;"},{"id":"e81","sourceId":"unified-status-act-2013-12-26","passageId":"p-685c522352731d4143c80b7f","quote":"Voor de bedienden van wie het jaarlijks loon 32.254 euro overschrijdt op 31 december 2013, wordt die termijn, in afwijking van het tweede lid, vastgesteld op een maand per begonnen jaar"},{"id":"e82","sourceId":"unified-status-act-2013-12-26","passageId":"p-685c522352731d4143c80b7f","quote":"bij opzegging door de werkgever, met een minimum van drie maanden, tenzij op die datum van 31 december 2013 een geldige clausule inzake de opzeggingstermijn bestaat, in welk geval toepassing wordt gemaakt van die clausule."},{"id":"e83","sourceId":"unified-status-act-2013-12-26","passageId":"p-685c522352731d4143c80b7f","quote":"(2)<W 2023-11-05/04, art. 19, 004; Inwerkingtreding : 28-10-2023>"},{"id":"e84","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-a6120d8e02f04f2b12b849f6","quote":"Het vorige lid is niet van toepassing wanneer de werkgever kan bewijzen dat het ontbreken van de vermelding van het werkrooster of van de verwijzing naar het toepasselijk werkrooster in het arbeidsreglement de student geen enkele schade berokkent."},{"id":"e85","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-7f2844d1873c27e96b83d69e","quote":"Van de opzeggingstermijnen bepaald in artikel 37/2, kan niet worden afgeweken bij een collectieve arbeidsovereenkomst"},{"id":"e86","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-a072eff1b1d9ee2f9ca33ec3","quote":"[2 § 3. Is de overeenkomst voor onbepaalde tijd gesloten in toepassing van artikel 17, § 1, eerste lid, 1° en 3° tot 7°, van het koninklijk besluit van 28 november 1969"},{"id":"e87","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-a072eff1b1d9ee2f9ca33ec3","quote":"dan wordt de opzeggingstermijn in geval van opzegging door de werkgever of de werknemer bepaald in de overeenkomst en bedraagt deze minstens:\n1° 14 dagen wat de werknemer betreft die minder dan zes maanden anciënniteit telt;\n2° een maand wat de werknemer betreft die minstens zes maanden anciënniteit telt.\nVan de opzeggingstermijnen bepaald in het eerste lid, 1° en 2°, kan worden afgeweken door een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst."},{"id":"e88","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-a072eff1b1d9ee2f9ca33ec3","quote":"(2)<W 2022-03-17/11, art. 4, 102; Inwerkingtreding : 01-01-2022>"},{"id":"e89","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-a6120d8e02f04f2b12b849f6","quote":"het werkrooster of inzake de verwijzing naar het toepasselijke werkrooster in het arbeidsreglement"},{"id":"e90","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-827086bae4f59c54e076af18","quote":"Vanaf twintig jaar anciënniteit wordt de opzeggingstermijn verder opgebouwd met twee weken per begonnen jaar anciënniteit.\nVanaf eenentwintig jaar anciënniteit wordt de opzeggingstermijn verder opgebouwd met één week per begonnen jaar anciënniteit."}],"actor":{"text":"Employer or employee giving notice, except under a student contract (see the exceptions).","evidenceIds":["e1","e6","e70"]},"action":{"text":"Subject to the exceptions below, must observe the art. 37/2 notice period based on seniority: employer notice from one week (< 6 months, for contracts starting from 1 August 2026; earlier contracts keep the older rows below 6 months, see timing) rising stepwise to 15 weeks (4-5 years), then +3 weeks per started year, +2 from 20 years, +1 from 21 years, with a 52-week cap for contracts starting from 1 June 2026; employee notice on a shorter separate scale.","evidenceIds":["e1","e2","e3","e6","e70","e4","e5","e7","e12","e13"]},"conditions":[{"text":"Seniority is the period in which the worker stayed in the service of the same undertaking without interruption, taken at the moment the notice period starts. For notice by the employer, earlier work as an agency worker at that employer also counts, up to one year, if the recruitment follows that period and the function is identical; an inactive period of seven days or less counts as agency work (art. 37/4).","evidenceIds":["e66","e67","e68","e69"]},{"text":"A collective agreement concluded in a joint committee or subcommittee cannot derogate from the notice periods of art. 37/2 (art. 37/3).","evidenceIds":["e85"]}],"exceptions":[{"text":"A worker who was dismissed with notice and has found other employment may end the contract with a shorter notice: one week under 6 months of seniority, three weeks from 6 months to under 1 year, four weeks from 1 year (art. 37/2, § 3). The one-week row below 6 months applies only to contracts whose performance starts from 1 August 2026 (art. 5 of the Act of 3 June 2026). For contracts whose performance started earlier, the rows of the Act of 26 December 2013 still apply: one week under 3 months of seniority and two weeks from 3 to under 6 months.","evidenceIds":["e60","e61","e62","e63","e64","e12","e13","e80"]},{"text":"The notice the worker must observe is shortened to seven days within the re-employment programmes referred to in art. 6, § 1, IX, 2° of the Special Act of 8 August 1980 (art. 37/5).","evidenceIds":["e65"]},{"text":"Employer notice is at most 26 weeks when it is given to end a contract of indefinite duration from the first day of the month after the month in which the worker reaches the statutory pension age (art. 37/6, in force 1 January 2014).","evidenceIds":["e54","e55"]},{"text":"The worker may end the contract without notice during the periods of full suspension or partial work under arts. 51 and 77/4, and when a suspension under art. 50 lasts more than one month (art. 37/7, § 1). For a contract for a fixed term or a clearly defined work of less than three months, the employer may end it without compensation when incapacity through illness or accident lasts more than seven days, once the period in which notice is possible under art. 40, § 2, first paragraph (the first half of the term, at most six months), has passed (art. 37/9).","evidenceIds":["e56","e57","e58","e59","e74"]},{"text":"Workers whose employment contract began before 1 January 2014 (Act of 26 December 2013, arts. 67 to 69, as the text reads since 28 October 2023): on dismissal by the employer the notice period is the sum of two parts. Part one is calculated on the uninterrupted seniority acquired on 31 December 2013 under the statutory, regulatory and collectively agreed rules in force on that date for a notice notified on that date. For white-collar workers whose yearly pay exceeded EUR 32,254 on 31 December 2013, part one is instead one month per started year of seniority, with a minimum of three months, unless a valid clause on the notice period existed on 31 December 2013; then that clause applies (art. 68, third paragraph). Part two is calculated on the seniority acquired from 1 January 2014 under the rules in force when notice is given, that is the art. 37/2 scale.","evidenceIds":["e22","e23","e24","e25","e81","e82","e83"]},{"text":"Student contracts (title VII of the Act) do not follow the art. 37/2 scale. Where the engagement does not exceed one month, the notice is three days for the employer and one day for the student; where it exceeds one month, seven days for the employer and three days for the student (art. 130). During the first three working days, a trial period, either party may end the contract without notice or compensation (art. 127). Where there is no written contract under art. 123, or it lacks the start and end dates, or both the work schedule and a reference to the applicable schedule in the work rules, the employer is bound by the conditions of an open-ended contract; this does not apply where the employer proves that the missing work schedule, or the missing reference to the applicable schedule in the work rules, caused the student no harm (art. 126, second and third paragraphs). Details are in lk-d669b23c-e04d-46f2-95a1-aca2c01fd825.","evidenceIds":["e70","e71","e72","e73","e84","e89"]},{"text":"Contracts for a fixed term or a clearly defined work can be ended with art. 37/2 notice only during the first half of the agreed term and for at most six months, and only the first of successive contracts (art. 40, §§ 2 and 3); afterwards ending the contract early without urgent reason costs an indemnity (see lk-2e634006-dfbf-4305-a627-793dff04b422).","evidenceIds":["e74","e75"]},{"text":"Replacement contracts (for a worker whose contract is suspended for a reason other than lack of work for economic reasons, bad weather, strike or lock-out) may set a notice period that departs from the Act, if the reason, the identity of the replaced worker and the conditions are put in writing at the latest when the replacement starts (art. 11ter, § 1; see lk-4a87503f-a2c6-45c5-a806-049693287cd9).","evidenceIds":["e76","e77"]},{"text":"Urgent reason: either party may end the contract without notice, or before the notice period has run out, for an urgent reason, which the court assesses (art. 35, with its three-working-day limits).","evidenceIds":["e78","e79"]},{"text":"Open-ended contracts concluded under art. 17, § 1, first paragraph, 1° and 3° to 7°, of the royal decree of 28 November 1969, in compliance with all conditions of that article: the contract itself sets the notice period for employer and employee. It is at least 14 days under six months of seniority and at least one month from six months. A collective agreement declared generally binding may depart from this (art. 37, § 3, in force 1 January 2022).","evidenceIds":["e86","e87","e88"]}],"timing":[{"text":"For contracts whose performance starts from 1 June 2026: 52 weeks for 17 or more years of seniority, without further build-up.","evidenceIds":["e4","e5","e7"]},{"text":"The employer scale of § 1 and the employee scale of § 2 as archived carry amendment markers 4 and 5: Act of 3 June 2026, arts. 2 and 3, in force 1 August 2026. § 1/1 (52-week cap) carries marker 3: Act of 18 May 2026, art. 24, in force 1 June 2026.","evidenceIds":["e8","e9","e7"]},{"text":"Transitional rule of the Act of 3 June 2026 (art. 5): the notice periods that its changes introduce for workers with less than six months of seniority apply only to employment contracts whose performance, as agreed by employer and worker, starts from the date the Act enters into force. The Act was published on 15 June 2026 and enters into force on the first day of the second month after publication (art. 6), which Justel records as 1 August 2026. For contracts whose performance started before 1 August 2026, notice with less than six months of seniority therefore still follows the wording that applied before that date, whenever the notice is given: for employer notice the wording of the Act of 26 March 2018 and for employee notice the wording of the Act of 26 December 2013 (both in the next entry).","evidenceIds":["e10","e11","e12","e13","e14"]},{"text":"Earlier wording below six months of seniority: art. 37/2 as inserted by art. 3 of the Act of 26 December 2013 (in force 1 January 2014) set employer notice at two weeks under three months and four weeks from three to under six months, and employee notice at one week under three months and two weeks from three to under six months. The employee scale of § 2 kept that wording until the Act of 3 June 2026 replaced it. The first paragraph of § 1 (employer scale) was replaced in between by art. 2 of the Act of 26 March 2018 on the strengthening of economic growth and social cohesion: one week under three months of seniority, three weeks from three to under four months, four weeks from four to under five months and five weeks from five to under six months; from six months upwards its rows repeat the 2013 rows (six weeks from six to under nine months, up to fifteen weeks from four to under five years). That section of the Act entered into force on the first day of the second month after the month of publication (art. 4; published 30 March 2018, so 1 May 2018, as Justel also records), and notices notified before that date keep all their effects (art. 3): the 2018 employer rows apply by the date of the notice, to notices given from 1 May 2018. They remain the employer rows below six months for contracts whose performance started before 1 August 2026. From six months of seniority upwards the 2013 rows, the 2018 rows and the rows in force from 1 August 2026 are the same.","evidenceIds":["e15","e16","e17","e18","e19","e20","e21","e26","e27","e28","e29","e30","e31","e32","e33","e34"]}],"quantities":[{"text":"Employer notice (§ 1): 1 week under 6 months of seniority for contracts starting from 1 August 2026 (for earlier contracts 1 week under 3 months, 3 weeks from 3 to under 4 months, 4 from 4 to under 5 and 5 from 5 to under 6); 6 weeks from 6 to under 9 months; 7 from 9 to under 12 months; 8 from 12 to under 15 months; 9 from 15 to under 18 months; 10 from 18 to under 21 months; 11 from 21 to under 24 months; 12 from 2 to under 3 years; 13 from 3 to under 4 years; 15 from 4 to under 5 years; from 5 years 3 more weeks per started year, from 20 years 2 more, from 21 years 1 more. For contracts starting from 1 June 2026 the period stays at 52 weeks from 17 years of seniority. Contracts that began before 2014: see the exceptions.","evidenceIds":["e1","e44","e35","e36","e37","e38","e39","e40","e41","e42","e43","e2","e3","e27","e28","e29","e30","e12","e13","e4","e5","e7","e90"]},{"text":"Employee notice (§ 2): 1 week under 6 months of seniority for contracts starting from 1 August 2026 (for earlier contracts 1 week under 3 months and 2 weeks from 3 to under 6 months); 3 weeks from 6 to under 12 months; 4 from 12 to under 18 months; 5 from 18 to under 24 months; 6 from 2 to under 4 years; 7 from 4 to under 5 years; 9 from 5 to under 6 years; 10 from 6 to under 7 years; 12 from 7 to under 8 years; 13 from 8 years.","evidenceIds":["e6","e44","e45","e46","e47","e48","e49","e50","e51","e52","e53","e19","e12","e13"]}],"limitations":["Research package rq-c40633f1c74f5c00fb08d289bf0d25dd; reading of the archived Justel consolidated text of the Act of 3 July 1978 on employment contracts (law), text updated to 15 June 2026.","Amendments after 15 June 2026, implementing royal decrees, sector agreements, current applicability and effective period are unverified except where the footnoted entry-into-force dates are quoted.","Art. 37/1 (start of the notice on the Monday after the week in which it was notified) does not change the length of the notice period. Arts. 37/6 to 37/9 were read: 37/6, 37/7, § 1, and 37/9 are stated as exceptions; art. 37/7, § 2 (whether notice runs during a suspension) and art. 37/8 (compensation when the employer ends the contract during incapacity that began after notice) do not change the length of the notice period. Art. 37/11 lets notice be shortened to at least 26 weeks for unemployment with company supplement in a recognised undertaking in difficulties or restructuring; its conditions are set by royal decree and are not described here.","No executable rule; the conditions and exceptions stated are not necessarily complete.","The scales rest on four Acts: the Act of 26 December 2013 (unified-status-act-2013-12-26, Justel text updated to 23 November 2023), the Act of 26 March 2018 (economic-growth-social-cohesion-act-2018-03-26, Justel text updated to 10 November 2022, arts. 2 to 4 only), the Act of 18 May 2026 (labour-act-2026-05-18, art. 24, passage p-a0babd7ba82737b2e2054fbc) and the Act of 3 June 2026 (notice-periods-act-2026-06-03). The Act of 3 June 2026 changes only the rows below six months of seniority. That its art. 5 also keeps the old rows of the counter-notice of § 3 for older contracts follows from its wording ('the changes provided by this Act'); the parliamentary documents were not read.","The 2018 employer rows applied by the date of the notice, to every employer notice given from 1 May 2018 whatever the start date of the contract; since 1 August 2026 they apply only to contracts whose performance started before that date.","Not worked out here: art. 70 of the Act of 26 December 2013, which set shorter periods for notices given until 31 December 2017 in sectors whose notice periods had been fixed by royal decree, with a § 4 for workers on temporary and mobile work sites that the Constitutional Court annulled (judgment no. 116/2015, effects kept until 31 December 2017, according to Justel's note).","Update 2026-12-10: two PC 124 notice decrees are now archived. The royal decree of 10 December 2012 (pc124-notice-periods-royal-decree-2012-12-10, in force 1 January 2013, based on arts. 61, § 1 and 64 of the Employment Contracts Act) set employer notice for PC 124 manual workers to whom the former art. 65/1 applied at four working days (under six months of seniority), sixteen days (six months to under three years), thirty-two days (three to under twenty years) and sixty-four days (twenty years or more), art. 3, passage p-29227defb532b364e6fda99e. The royal decree of 2 June 2013 (pc124-notice-periods-royal-decree-2013-06-02) only repeals art. 3 of the royal decree of 13 January 1982 for PC 124 from 27 June 2013; the 1982 decree itself is not archived. No claim is added: whether and how these sector periods form part one of the two-part calculation for PC 124 manual workers hired before 2014 (together with art. 70 of the Act of 26 December 2013, not worked out here) is a legal judgement outside this proposition, which states the general art. 37/2 scale. Do not compute a PC 124 part one from this proposition.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from economic-growth-social-cohesion-act-2018-03-26 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: the 26-week maximum from the statutory pension age (art. 37/6) and the derogations of arts. 37/7 and 37/9 were added, and all rows of both scales are stated.","Who works under art. 17, § 1, of the royal decree of 28 November 1969 was not described here, nor whether such contracts occur in construction.","Evidence repair, 29 December 2026: the quotations from employment-contracts-act-1978 now cite the fresh official Justel copy archived as employment-contracts-act-1978-recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived.","Art. 37/13 (a transition path during the notice period) has its own rules and is not described here."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-08-01","evidenceIds":["e8","e9","e64","e11","e14"],"note":"Latest start among the parts: the rows below six months of seniority (art. 37/2, §§ 1 to 3) as replaced by the Act of 3 June 2026, in force on 1 August 2026 and only for contracts whose performance starts from that day (art. 5). The maximum of 52 weeks applies to contracts whose performance starts from 1 June 2026. The other rows are older: employer rows from 1 May 2018 and employee rows from 1 January 2014, with the same periods. For contracts that started earlier, the record states the older rows that still apply."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-2e634006-dfbf-4305-a627-793dff04b422

- inputSha256: `bc269cd0994b820f1f3b1875f103626b5f89b949811e4013f7b87fd5658d9eee`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978-recopy-2026-12/p-f15a9a60a7cea4e37ef7aab0 (context), employment-contracts-act-1978-recopy-2026-12/p-e0939b533a03a3e41ab1caf9 (cited), employment-contracts-act-1978-recopy-2026-12/p-3f8f1312406a9590e3564e0a (context), employment-contracts-act-1978-recopy-2026-12/p-60251dea6eca9b9e343c279f (context), employment-contracts-act-1978-recopy-2026-12/p-012fed62ddf71e1f665977e8 (cited), employment-contracts-act-1978-recopy-2026-12/p-8c9e292b3e7c36c11e5e7fd9 (cited), employment-contracts-act-1978-recopy-2026-12/p-4351803a1ee17ab657459684 (context), employment-contracts-act-1978-recopy-2026-12/p-d0829336c5cb9ed919f6e385 (context), employment-contracts-act-1978-recopy-2026-12/p-629f1c9093320d4be582811d (cited), employment-contracts-act-1978-recopy-2026-12/p-898ee9d36a1d6fc809a54f91 (context), employment-contracts-act-1978-recopy-2026-12/p-4193835a7f64c2751dff64d4 (cited), employment-contracts-act-1978-recopy-2026-12/p-4d3e2d9035b659d357c9bc1a (cited), employment-contracts-act-1978-recopy-2026-12/p-4dd0280a6e1553a5699fcdd1 (context), employment-contracts-act-1978-recopy-2026-12/p-a6120d8e02f04f2b12b849f6 (cited), employment-contracts-act-1978-recopy-2026-12/p-638bf1e82e5e03cc312039c9 (cited), employment-contracts-act-1978-recopy-2026-12/p-90c710bf01982876c4d3850a (context), employment-contracts-act-1978-recopy-2026-12/p-4ae8aa2a281314333f6f349f (context), employment-contracts-act-1978-recopy-2026-12/p-1d53243d974bb86b9828ef47 (context), employment-contracts-act-1978-recopy-2026-12/p-e095f834432d080527937f37 (cited), employment-contracts-act-1978-recopy-2026-12/p-ff344a3bcaea2f28763e27e1 (context), employment-contracts-act-1978-recopy-2026-12/p-0fba22ef30c84a2e4765b228 (cited), employment-contracts-act-1978-recopy-2026-12/p-dffcaf1c169ee4f877187075 (context), temporary-work-act-1987-recopy-2026-12/p-ba20600c9b24bbc92ae04aa0 (context), temporary-work-act-1987-recopy-2026-12/p-e0b391030540aa808bfc3c8d (cited), temporary-work-act-1987-recopy-2026-12/p-d3bf8d3e6aeba27b4bbdac5e (context), labour-act-1971/p-3a095c551bbc51bfe5690552 (context), labour-act-1971/p-24b8107523ffe4cde0dd8232 (cited), labour-act-1971/p-0465b9ea7747191e34329882 (context), employment-contracts-act-1978-recopy-2026-12/p-ada54242bd381129218c6317 (context), employment-contracts-act-1978-recopy-2026-12/p-a072eff1b1d9ee2f9ca33ec3 (cited), employment-contracts-act-1978-recopy-2026-12/p-ccf359ce17276a7123e1e7a8 (context), employment-contracts-act-1978-recopy-2026-12/p-21e4c127deca6a76388d5d3a (context), employment-contracts-act-1978-recopy-2026-12/p-8442325fe3c77869af4cc4c3 (cited), unified-status-act-2013-12-26/p-410555a40393beaa1a6aa1c1 (context), unified-status-act-2013-12-26/p-03bcdd9e4ff062efd4da28e8 (cited), unified-status-act-2013-12-26/p-d39a6553c06f67a72c05eeac (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2e634006-dfbf-4305-a627-793dff04b422","kind":"obligation","title":"Early termination of fixed-term contracts: indemnity up to double the notice pay; notice allowed in the first half (max six months) of the first contract, where a party that ends without that notice owes only the pay for the notice period; student contracts have their own short notice (art. 130)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-e0939b533a03a3e41ab1caf9","quote":"die gelijk is aan het bedrag van het loon dat verschuldigd is tot het bereiken van die termijn, zonder echter het dubbel te mogen overtreffen"},{"id":"e2","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-e0939b533a03a3e41ab1caf9","quote":"tijdens de eerste helft van de overeengekomen duurtijd en zonder dat de periode waarin opzegging mogelijk is zes maanden kan overschrijden, mits naleving van de opzeggingstermijnen bepaald in artikel 37/2."},{"id":"e3","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-e0939b533a03a3e41ab1caf9","quote":"slechts worden toegepast op de eerste overeenkomst die de partijen hebben gesloten."},{"id":"e4","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-e0939b533a03a3e41ab1caf9","quote":"<W 2013-12-26/08, art. 15, 080; Inwerkingtreding : 01-01-2014>"},{"sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-e0939b533a03a3e41ab1caf9","quote":"tijdens de eerste helft van de overeengekomen duurtijd van de overeenkomst en zonder dat de periode van zes maanden is overschreden","id":"e5"},{"sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-e0939b533a03a3e41ab1caf9","quote":"indigt zonder dringende reden en zonder inachtneming van de opzeggingstermijn vastgesteld in het eerste lid, is gehouden de andere partij een vergoeding te betalen die gelijk is aan het loon dat overeenstemt met hetzij de duur van de opzeggingstermijn bepaald in het eerste lid, hetzij het resterende gedeelte van die termijn.","id":"e6"},{"sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-012fed62ddf71e1f665977e8","quote":"Als de overeenkomst is gesloten voor een bepaalde tijd van minder dan drie maanden of voor een duidelijk omschreven werk waarvan de uitvoering normaal een tewerkstelling van minder dan drie maanden vergt, mag de werkgever, bij arbeidsongeschiktheid wegens ziekte of ongeval die meer dan zeven dagen duurt, de overeenkomst zonder vergoeding beëindigen, indien de periode van opzegging bedoeld in artikel 40, § 2, eerste lid is verstreken.","id":"e7"},{"sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-8c9e292b3e7c36c11e5e7fd9","quote":"Indien de arbeidsongeschiktheid ten gevolge van ziekte of ongeval van de werknemer aangeworven voor een bepaalde tijd van ten minste drie maanden of voor een duidelijk omschreven werk waarvan de uitvoering normaal een tewerkstelling van ten minste drie maanden vergt, zes maanden overtreft en indien de bij de overeenkomst vastgestelde tijd niet is verstreken of indien het werk dat het voorwerp van de overeenkomst uitmaakt niet werd verwezenlijkt, dan kan de werkgever te allen tijde aan de overeenkomst een einde maken mits vergoeding.","id":"e8"},{"sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-8c9e292b3e7c36c11e5e7fd9","quote":"Deze is gelijk aan het loon dat nog moest worden uitbetaald tijdens de overeengekomen tijd of tijdens de termijn die nog nodig is voor de verwezenlijking van het werk waarvoor de werknemer werd aangeworven met een maximum van drie maanden loon en onder aftrek van hetgeen betaald werd sedert het begin van de arbeidsongeschiktheid.","id":"e9"},{"sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-012fed62ddf71e1f665977e8","quote":"(1)<Ingevoegd bij W 2013-12-26/08, art. 10, 080; Inwerkingtreding : 01-01-2014>","id":"e10"},{"sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-8c9e292b3e7c36c11e5e7fd9","quote":"(1)<Ingevoegd bij W 2013-12-26/08, art. 11, 080; Inwerkingtreding : 01-01-2014>","id":"e11"},{"id":"e12","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-629f1c9093320d4be582811d","quote":"Deze titel regelt de tewerkstelling van studenten die tegen loon arbeid verrichten onder het gezag van een werkgever."},{"id":"e13","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-4d3e2d9035b659d357c9bc1a","quote":"Ieder van de partijen heeft het recht de overeenkomst te beëindigen door opzegging aan de andere partij."},{"id":"e14","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-4d3e2d9035b659d357c9bc1a","quote":"Wanneer de duur van de verbintenis één maand niet overschrijdt, bedraagt de opzeggingstermijn welke door de werkgever moet in acht genomen worden drie dagen en diegene die moet in acht genomen worden door de student één dag. Deze termijnen zijn respectievelijk zeven en drie dagen wanneer de duur van de verbintenis één maand overschrijdt."},{"id":"e15","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-638bf1e82e5e03cc312039c9","quote":"De eerste drie arbeidsdagen worden als proeftijd beschouwd. Tot bij het verstrijken van die tijdsduur mag ieder van de partijen de overeenkomst beëindigen, zonder opzegging noch vergoeding."},{"id":"e16","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-4193835a7f64c2751dff64d4","quote":"In geval van arbeidsongeschiktheid ten gevolge van ziekte of ongeval kan de werkgever een einde maken aan de overeenkomst indien de ongeschiktheid langer duurt dan zeven dagen, mits betaling van een vergoeding gelijk aan het loon overeenkomend hetzij met de duur van de opzeggingstermijn, hetzij met het nog te lopen gedeelte van die termijn."},{"id":"e17","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-a6120d8e02f04f2b12b849f6","quote":"Wanneer er geen geschrift is overeenkomstig de bepalingen van artikel 123, of wanneer in het opgestelde geschrift de vermeldingen ontbreken inzake de datum van het begin en van het einde van de uitvoering van de overeenkomst, het werkrooster of inzake de verwijzing naar het toepasselijke werkrooster in het arbeidsreglement, dan gelden voor de werkgever inzake deze overeenkomst dezelfde voorwaarden als voor de arbeidsovereenkomst voor onbepaalde tijd."},{"id":"e18","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-638bf1e82e5e03cc312039c9","quote":"zijn opeenvolgende proefperiodes verboden."},{"id":"e19","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-e095f834432d080527937f37","quote":"Gedurende de bij artikel 51 en 77/4 bedoelde periodes van volledige schorsing van de uitvoering van de overeenkomst of van gedeeltelijke arbeid heeft de werknemer het recht de overeenkomst zonder opzegging te beëindigen."},{"id":"e20","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-e095f834432d080527937f37","quote":"Als de in het artikel 50 bedoelde schorsing één maand overschrijdt, heeft de werknemer hetzelfde recht."},{"id":"e21","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-0fba22ef30c84a2e4765b228","quote":"kan in dienst worden genomen onder voorwaarden die afwijken van deze wet, wat de duur van de overeenkomst en de opzeggingstermijn betreft."},{"id":"e22","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-e0b391030540aa808bfc3c8d","quote":"Behoudens strijdige overeenkomst worden de eerste drie arbeidsdagen als proeftijd beschouwd."},{"id":"e23","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-e0b391030540aa808bfc3c8d","quote":"zonder opzegging noch vergoeding."},{"id":"e24","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-e0b391030540aa808bfc3c8d","quote":"Wanneer een werknemer via opeenvolgende arbeidsovereenkomsten voor uitvoering van tijdelijke arbeid in dezelfde functie wordt tewerkgesteld, zijn opeenvolgende proefperiodes verboden."},{"id":"e25","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-e0939b533a03a3e41ab1caf9","quote":"Onverminderd het bepaalde in paragrafen 1 en 2, betaalt de werkgever die het bepaalde in artikel 40 van de arbeidswet van 16 maart 1971 niet in acht neemt, de in het derde lid van voormeld artikel 40 voorziene vergoeding."},{"id":"e26","sourceId":"labour-act-1971","passageId":"p-24b8107523ffe4cde0dd8232","quote":"een forfaitaire vergoeding betalen welke gelijk is aan het brutoloon voor zes maanden, onverminderd de vergoedingen aan de werkneemster verschuldigd in geval van verbreking van de arbeidsovereenkomst."},{"id":"e27","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-a072eff1b1d9ee2f9ca33ec3","quote":"§ 4. Is de overeenkomst voor bepaalde tijd gesloten in toepassing van op artikel 17, § 1, eerste lid, 1° en 3° tot 7°, van het koninklijk besluit van 28 november 1969"},{"id":"e28","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-a072eff1b1d9ee2f9ca33ec3","quote":"dan wordt de opzeggingstermijn in geval van opzegging door de werkgever of de werknemer bepaald in de overeenkomst en bedraagt deze minstens:\n1° 14 dagen indien de overeenkomst is gesloten voor een duur van minder dan zes maanden;\n2° een maand indien de overeenkomst is gesloten voor een duur van minstens zes maanden.\nVan de opzeggingstermijnen bepaald in het eerste lid, 1° en 2°, kan worden afgeweken door een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst."},{"id":"e29","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-a072eff1b1d9ee2f9ca33ec3","quote":"(2)<W 2022-03-17/11, art. 4, 102; Inwerkingtreding : 01-01-2022>"},{"id":"e30","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-a072eff1b1d9ee2f9ca33ec3","quote":"(§ 2. Is de overeenkomst voor bepaalde tijd gesloten in het kader van wedertewerkstellingsprogramma's, bedoeld in artikel 6, § 1, IX, 2°, van de bijzondere wet van 8 augustus 1980 tot hervorming der instellingen, dan heeft de werknemer het recht om die op te zeggen."},{"id":"e31","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-8442325fe3c77869af4cc4c3","quote":"De opzeggingstermijn die de werknemer moet naleven, wordt verkort tot zeven dagen in het kader van wedertewerkstellingsprogramma's"},{"id":"e32","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-a6120d8e02f04f2b12b849f6","quote":"Het vorige lid is niet van toepassing wanneer de werkgever kan bewijzen dat het ontbreken van de vermelding van het werkrooster of van de verwijzing naar het toepasselijk werkrooster in het arbeidsreglement de student geen enkele schade berokkent."},{"id":"e33","sourceId":"unified-status-act-2013-12-26","passageId":"p-03bcdd9e4ff062efd4da28e8","quote":"is slechts van toepassing op dergelijke overeenkomsten gesloten vanaf 1 januari 2014."}],"actor":{"text":"Party ending a fixed-term or specific-work contract early without urgent reason (student contracts follow their own rules, see the exceptions).","evidenceIds":["e1","e12"]},"action":{"text":"Subject to the exceptions below, owes an indemnity equal to the pay until the end of the term, capped at double the pay for the notice period that would apply to an open-ended contract.","evidenceIds":["e1"]},"exceptions":[{"text":"Either party may end it with art. 37/2 notice during the first half of the agreed term, for at most six months; for successive contracts only the first one.","evidenceIds":["e2","e3"]},{"text":"A party that ends the contract without urgent reason in that same period (first half of the agreed term, at most six months; first contract only) without observing the notice does not owe the indemnity up to the end of the term, but only the pay for the notice period or for the part of it still to run (art. 40, § 2, fourth paragraph).","evidenceIds":["e5","e6","e3"]},{"text":"Incapacity for work through illness or accident, contract for a fixed term of less than three months (or specific work that normally takes less than three months): the employer may end the contract without indemnity when the incapacity lasts more than seven days and the period in which notice is possible under art. 40, § 2, first paragraph, has passed (art. 37/9).","evidenceIds":["e7","e10"]},{"text":"Incapacity for work through illness or accident, contract for a fixed term of at least three months (or specific work that normally takes at least three months): once the incapacity exceeds six months, the employer may end the contract at any time against an indemnity equal to the pay still due for the agreed term or for the time needed to complete the work, at most three months' pay, less what was paid since the incapacity began (art. 37/10).","evidenceIds":["e8","e9","e11"]},{"text":"Student contracts (title VII of the Act) have their own rules. Either party may end the contract by notice, and art. 130 does not limit this to the first half of the term: three days for the employer and one day for the student where the engagement does not exceed one month, seven and three days where it does. During the first three working days either party may end it without notice or compensation, but successive trial periods in the same function are prohibited (art. 127). When incapacity through illness or accident lasts more than seven days, the employer may end it against an indemnity equal to the pay for the notice period or for the part of it still to run (art. 129, the special rule for students). An employer whose student contract is not in writing, or lacks the start and end dates, or lacks both the work schedule and a reference to the applicable schedule in the work rules, is bound as under an open-ended contract; this does not apply where the employer proves that the missing schedule or reference caused the student no harm (art. 126, second and third paragraphs). See lk-d669b23c-e04d-46f2-95a1-aca2c01fd825 and lk-e53ded3a-6476-4e41-b038-181dc63802c4.","evidenceIds":["e12","e13","e14","e15","e16","e17","e18","e32"]},{"text":"A worker may end the contract without notice during full suspension or partial work for lack of work for economic reasons (arts. 51 and 77/4), and also when suspension for bad weather (art. 50) exceeds one month (art. 37/7, § 1). The text gives this right without distinguishing open-ended from fixed-term contracts.","evidenceIds":["e19","e20"]},{"text":"A replacement contract may contain its own terms on duration and notice (art. 11ter; see lk-4a87503f-a2c6-45c5-a806-049693287cd9).","evidenceIds":["e21"]},{"text":"Contracts for temporary work under the Act of 24 July 1987: unless otherwise agreed, the first three working days are a trial period in which either party may end the contract without notice or compensation (art. 5 of that Act; successive trial periods in the same function are prohibited).","evidenceIds":["e22","e23","e24"]},{"text":"Special dismissal protection is not set aside by these rules. An employer that ends the contract of a pregnant employee in breach of art. 40 of the Labour Act pays six months' gross pay on top (art. 40, § 5; see lk-bcb9134e-2986-48e7-b0f6-4bd3bb337d6e).","evidenceIds":["e25","e26"]},{"text":"Fixed-term contracts concluded under art. 17, § 1, first paragraph, 1° and 3° to 7°, of the royal decree of 28 November 1969, in compliance with all conditions of that article: employer and employee can end the contract by notice. The contract sets the period, at least 14 days where the contract is for less than six months and at least one month where it is for six months or more. A collective agreement declared generally binding may depart from this (art. 37, § 4, in force 1 January 2022).","evidenceIds":["e27","e28","e29"]},{"text":"Fixed-term contracts in a re-employment programme referred to in art. 6, § 1, IX, 2°, of the Special Act of 8 August 1980: the worker may end the contract by notice (art. 37, § 2), of seven days (art. 37/5).","evidenceIds":["e30","e31"]}],"timing":[{"text":"The possibility of ending the contract by notice under art. 40, § 2, exists only for contracts concluded from 1 January 2014 (Act of 26 December 2013, art. 113).","evidenceIds":["e33"]}],"limitations":["Research package rq-c40633f1c74f5c00fb08d289bf0d25dd; reading of the archived Justel consolidated text of the Act of 3 July 1978 on employment contracts (law), text updated to 15 June 2026.","Amendments after 15 June 2026, implementing royal decrees, sector agreements, current applicability and effective period are unverified except where the footnoted entry-into-force dates are quoted.","Indemnity computed under art. 39.","No executable rule; empty collections do not imply absence.","Title VII does not say in so many words what is owed when a student contract is ended without the notice of art. 130 and outside art. 129; that is not settled here.","Evidence repair, 29 December 2026: the quotations from employment-contracts-act-1978 now cite the fresh official Justel copy archived as employment-contracts-act-1978-recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived.","Evidence repair, 29 December 2026: the quotations from temporary-work-act-1987 now cite the fresh official Justel copy archived as temporary-work-act-1987-recopy-2026-12, because the earlier file had permanently lost characters. The quoted wording is the same; the earlier file stays archived.","Fixed-term contracts to which the Act applies the conditions of an open-ended contract, among others arts. 9, 10, 11 and 11quater, are not covered here."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-01-01","evidenceIds":["e4","e10","e11"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 40, Art. 37/9, Art. 37/10. An earlier wording may have applied before this date. The exception of art. 37, § 4, applies from 1 January 2022."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-41b4413e-b2e0-4eb6-988c-dd250bb86702

- inputSha256: `c6e6940df50a5bc2d73f5c731fa04899cd0c441e1fb05e4d999d869323cbbc6b`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978-recopy-2026-12/p-46c576217fa5677f118497c6 (context), employment-contracts-act-1978-recopy-2026-12/p-1c972e5af98b8af4c7ce8661 (cited), employment-contracts-act-1978-recopy-2026-12/p-9d3c9032c2c633a8e3b973d3 (context), employment-contracts-act-1978-recopy-2026-12/p-9e7c9e430e17720af7781bea (context), employment-contracts-act-1978-recopy-2026-12/p-f3d72cf7751f3ec3490241cc (cited), employment-contracts-act-1978-recopy-2026-12/p-037c62ae90534de70fcbb520 (context), employment-contracts-act-1978-recopy-2026-12/p-2cf9ecffb008376d058bd630 (context), employment-contracts-act-1978-recopy-2026-12/p-fa9c5ab55e537e8e426b61a0 (cited), employment-contracts-act-1978-recopy-2026-12/p-eb5296b83a2b69866f78ab65 (cited), employment-contracts-act-1978-recopy-2026-12/p-766175df14c185591d15bd7b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-41b4413e-b2e0-4eb6-988c-dd250bb86702","kind":"deadline","title":"Homeworker unfit for work: inform the employer immediately and deliver a medical certificate within two working days","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-1c972e5af98b8af4c7ce8661","quote":"1° onmiddellijk zijn werkgever op de hoogte brengen van zijn arbeidsongeschiktheid :"},{"id":"e2","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-1c972e5af98b8af4c7ce8661","quote":"2° binnen 2 werkdagen vanaf de dag van de ongeschiktheid aan de werkgever een geneeskundig getuigschrift sturen of overhandigen."},{"id":"e3","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-1c972e5af98b8af4c7ce8661","quote":"Van deze termijn kan bij collectieve arbeidsovereenkomst of in het arbeidsreglement worden afgeweken."},{"id":"e4","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-1c972e5af98b8af4c7ce8661","quote":"dan kan aan de werknemer het recht worden ontzegd op de in de artikelen 52, 54, 55, 70, 71, 73, 119.10 en 119.12 bedoeld loon voor de dagen van ongeschiktheid die de dag van het overhandigen of het sturen van het getuigschrift voorafgaan."},{"id":"e5","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-1c972e5af98b8af4c7ce8661","quote":"bij arbeidsongeschiktheid ingevolge ziekte of ongeval en behoudens geval van overmacht"},{"id":"e6","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-f3d72cf7751f3ec3490241cc","quote":"De artikelen 119.3 tot 119.12 zijn niet van toepassing op de werknemers op wie de collectieve arbeidsovereenkomst betreffende het telewerk, gesloten in de schoot van de Nationale Arbeidsraad, van toepassing is."},{"id":"e8","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-f3d72cf7751f3ec3490241cc","quote":"<W 2006-07-20/39, art. 241, 062; Inwerkingtreding : 28-07-2006>"},{"id":"e9","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-f3d72cf7751f3ec3490241cc","quote":"De artikelen bedoeld in het eerste lid zijn niet van toepassing op de werknemers op wie de wet van 5 december 1968 over de collectieve arbeidsovereenkomsten en de paritaire comités niet van toepassing is, wanneer dezen door de Koning onderworpen zijn aan een bijzonder stelsel van telewerk."},{"id":"e10","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-fa9c5ab55e537e8e426b61a0","quote":"In afwijking van § 2, tweede en derde lid, is de werknemer er [3 tweemaal]3 per kalenderjaar niet toe gehouden een geneeskundig getuigschrift voor te leggen voor de eerste dag van een arbeidsongeschiktheid."},{"id":"e11","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-1c972e5af98b8af4c7ce8661","quote":"In afwijking van artikel 31, § 2, eerste en tweede lid, moet de huisarbeider"},{"id":"e12","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-eb5296b83a2b69866f78ab65","quote":"(3)<W 2025-12-19/20, art. 33, 118; Inwerkingtreding : 01-01-2026>"}],"actor":{"text":"Homeworker unfit for work due to illness or accident.","evidenceIds":["e1"]},"action":{"text":"Informs the employer immediately and sends or hands over a medical certificate within two working days of the start of incapacity.","evidenceIds":["e1","e2"]},"exceptions":[{"text":"Force majeure; a collective agreement or work rules may set another term.","evidenceIds":["e3","e5"]},{"text":"Arts. 119.3 to 119.12, including this article, do not apply to employees covered by the National Labour Council collective agreement on telework (art. 119.1, § 2).","evidenceIds":["e6"]},{"text":"The same articles do not apply to employees outside the Act of 5 December 1968 on collective agreements whom the King has placed under a special telework scheme (art. 119.1, § 2, second paragraph).","evidenceIds":["e9"]},{"text":"UNKNOWN whether this applies to homeworkers: art. 31, § 2/1, releases the worker twice a calendar year from presenting a certificate for the first day of incapacity (twice since 1 January 2026). It derogates from art. 31, § 2, second and third paragraphs. Art. 119.9 derogates only from art. 31, § 2, first and second paragraphs, and does not mention § 2/1. One reading: § 2/1 speaks of 'the worker' in general and art. 119.9 does not set it aside, so homeworkers have the exemption. Other reading: § 2/1 lifts only the certificate duty of art. 31, § 2, and the homeworker's duty comes from art. 119.9, so the exemption does not reach it. The texts read do not settle this.","evidenceIds":["e10","e11","e12"]}],"timing":[{"text":"Certificate within 2 working days from the day of incapacity.","evidenceIds":["e2"]}],"quantities":[{"text":"Certificate after the prescribed time: pay may be refused for the days of incapacity before the day on which the certificate is handed over or sent.","evidenceIds":["e4"]}],"limitations":["Research package rq-89fab2f93cdb1efc93503b82af4f507f. Source: archived Justel consolidated Dutch text of the Act of 3 July 1978 on employment contracts (law, LEGISLATION).","Article 119.9 derogates from art. 31, § 2, first and second paragraphs. Under that general rule a certificate is due only where a collective agreement, the work rules or the employer asks for it. Art. 119.9 requires it from the homeworker without such a rule or request, subject to force majeure and to the open question on art. 31, § 2/1 (see the exceptions). Do not apply this record to other workers; their rule is in lk-5a9b2e15-d768-4124-95d3-d6ce682831ea.","Current applicability and effective period for this proposition are unverified beyond the amendment footnotes in the archived consolidated text; check the authentic publication, later amendments and applicable collective agreements. No executable rule; empty collections do not imply absence.","Check 2026-12-08: added supporting quote(s) from the cited archived passage for claim details that were stated but not quoted (force majeure). No claim text changed.","Register entry, 10 December 2026: REG-f8914123-76ae-408a-ad42-755998d8c635 (Employment, PC 124 and mobility) was added because it concerns sickness notice and guaranteed wage of homeworkers, part of the employment and payroll scope of that entry, as for the other propositions on this Act. Added the telework exclusion of art. 119.1, § 2, with its quote, because it limits who this article reaches.","Evidence repair, 29 December 2026: the quotations from employment-contracts-act-1978 now cite the fresh official Justel copy archived as employment-contracts-act-1978-recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2006-07-28","evidenceIds":["e8"],"note":"Start of the telework exclusion in Art. 119.1, para. 2, the latest part of the wording in this record. The notification rule of Art. 119.9 itself has applied since 1 March 1997."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-4e5334ab-3fe6-4d9b-9f5a-209252f9260a

- inputSha256: `452ce47743319ecab599d81fa517ce00cf550cb4bb91f34b6133cb760eb93a7d`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978-recopy-2026-12/p-919e14292599ce4d64ae846b (context), employment-contracts-act-1978-recopy-2026-12/p-47cdaeaaee240bbd957b2d1d (cited), employment-contracts-act-1978-recopy-2026-12/p-c36be5b4828df968126626c8 (cited), employment-contracts-act-1978-recopy-2026-12/p-cf00da17e5ab15ff1222d893 (context), employment-contracts-act-1978-recopy-2026-12/p-4929ab6f3cc6f96fe9876bd5 (cited), employment-contracts-act-1978-recopy-2026-12/p-5fb8367692d17969307336fd (context), employment-contracts-act-1978-recopy-2026-12/p-b64de2e2abb64cbfdcdd3d87 (context), incapacity-return-to-work-act-2025-12-19/p-f010ae2b81cece2aed969ff9 (context), incapacity-return-to-work-act-2025-12-19/p-77ef0f9480dc152ee49523b6 (cited), incapacity-return-to-work-act-2025-12-19/p-d82f105ea780fdf6e9f32c62 (cited), incapacity-return-to-work-act-2025-12-19/p-8ee9ab378bd83844d113fcc7 (cited), incapacity-return-to-work-act-2025-12-19/p-92c7e7c522d99bf1941b0b62 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4e5334ab-3fe6-4d9b-9f5a-209252f9260a","kind":"exception","title":"No guaranteed wage from the employer for a new incapacity that arises during adapted or other work under art. 100 § 2 of the health insurance law, if it is due to an illness that is not an occupational illness or to an accident that is neither a work accident nor an accident on the way to or from work","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-47cdaeaaee240bbd957b2d1d","quote":"van een aangepast of ander werk met toepassing van artikel 100, § 2, van de wet betreffende de verplichte verzekering voor geneeskundige verzorging en uitkeringen, gecoördineerd op 14 juli 1994, geen loon ten laste van de werkgever in geval van arbeidsongeschiktheid wegens een ziekte, andere dan een beroepsziekte, die is opgetreden tijdens deze periode, of wegens een ongeval dat geen arbeidsongeval is of een ongeval op de weg naar of van het werk, dat is opgetreden tijdens dezelfde periode"},{"id":"e2","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-4929ab6f3cc6f96fe9876bd5","quote":"geen loon ten laste van de werkgever in geval van arbeidsongeschiktheid wegens een ziekte die geen beroepsziekte is, die is opgetreden tijdens deze periode, of wegens een ongeval dat geen arbeidsongeval is of een ongeval op de weg naar of van het werk, dat is opgetreden tijdens dezelfde periode"},{"id":"e3","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-4929ab6f3cc6f96fe9876bd5","quote":"(3)<W 2025-12-19/20, art. 41, 118; Inwerkingtreding : 01-01-2026>"},{"id":"e4","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-c36be5b4828df968126626c8","quote":"<W 2025-12-19/20, art. 40, 118; Inwerkingtreding : 01-01-2026>"},{"id":"e5","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-4929ab6f3cc6f96fe9876bd5","quote":"<W 2025-12-19/20, art. 41, 118; Inwerkingtreding : 01-01-2026>"},{"id":"e6","sourceId":"incapacity-return-to-work-act-2025-12-19","passageId":"p-77ef0f9480dc152ee49523b6","quote":"Art. 40. In artikel 52, § 5, van dezelfde wet, ingevoegd bij de wet van 20 december 2016 en gewijzigd bij de wet van 30 oktober 2022, worden de woorden \"tijdens een periode van twintig weken vanaf de aanvang van de uitvoering\" vervangen door de woorden \"tijdens de periode van uitvoering\"."},{"id":"e7","sourceId":"incapacity-return-to-work-act-2025-12-19","passageId":"p-d82f105ea780fdf6e9f32c62","quote":"Art. 41. In artikel 73/1 van dezelfde wet, ingevoegd bij de wet van 20 december 2016 en gewijzigd bij de wet van 30 oktober 2022, worden de woorden \"tijdens een periode van twintig weken vanaf de aanvang van de uitvoering\" vervangen door de woorden \"tijdens de periode van uitvoering\"."},{"id":"e8","sourceId":"incapacity-return-to-work-act-2025-12-19","passageId":"p-8ee9ab378bd83844d113fcc7","quote":"Art. 42. De artikelen 40 et 41 treden in werking op 1 januari 2026 en zijn van toepassing op de arbeidsongeschiktheden die zich voordoen vanaf deze datum."}],"actor":{"text":"Employer of a manual worker (art. 52 § 5) or white-collar employee (art. 73/1) performing adapted or other work with the authorisation provided by art. 100 § 2 of the coordinated health insurance law of 14 July 1994.","evidenceIds":["e1","e2"]},"action":{"text":"Owes no guaranteed wage for an incapacity due to an illness that is not an occupational illness, or an accident that is neither a work accident nor an accident on the way to or from work, where the illness or accident arises during the period of adapted or other work.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The new incapacity arises during the period in which the adapted or other work is performed.","evidenceIds":["e1","e2"]},{"text":"The exclusion covers only those causes. For an incapacity due to an occupational illness, a work accident or an accident on the way to or from work, arts. 52, § 5, and 73/1 do not take the wage away; the other wage rules decide what is due.","evidenceIds":["e1","e2"]}],"timing":[{"text":"The words 'tijdens de periode van uitvoering' come from the Act of 19 December 2025, art. 40 for art. 52, § 5, and art. 41 for art. 73/1. They are in force from 1 January 2026 and apply to incapacities that occur from that date (art. 42). Before that the exclusion covered a period of twenty weeks from the start of the work.","evidenceIds":["e3","e4","e6","e7","e8"]}],"limitations":["Research package rq-e7f8a3cc3cfcb7bb897526d65ffdb0bc. Source: archived Justel consolidated Dutch text of the Act of 3 July 1978 on employment contracts (law, LEGISLATION).","Articles 52, paragraph 5, and 73/1. Who pays instead (the health insurer) is not stated in this source. Article 100 § 2 of the 1994 law was not read.","Current applicability and effective period for this proposition are unverified beyond the amendment footnotes in the archived consolidated text; check the authentic publication, later amendments and applicable collective agreements. No executable rule; empty collections do not imply absence.","Register entry, 10 December 2026: REG-f8914123-76ae-408a-ad42-755998d8c635 (Employment, PC 124 and mobility) was added because it concerns guaranteed wage during adapted work, which is part of the employment and payroll scope of that entry, as for the other propositions on this Act. No claim or quote changed.","Evidence repair, 29 December 2026: the quotations from employment-contracts-act-1978 now cite the fresh official Justel copy archived as employment-contracts-act-1978-recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e4","e5","e6","e7","e8"],"note":"Start of the wording quoted in this record (arts. 52, § 5, and 73/1). It applies to incapacities that occur from 1 January 2026 (Act of 19 December 2025, art. 42). Before that the exclusion covered twenty weeks from the start of the adapted or other work (arts. 40 and 41 of that Act)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-5a9b2e15-d768-4124-95d3-d6ce682831ea

- inputSha256: `3aba19b99aafd949948cd0fd488244368c45c059674f14c7d35447c8a6127c66`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978-recopy-2026-12/p-2cf9ecffb008376d058bd630 (context), employment-contracts-act-1978-recopy-2026-12/p-fa9c5ab55e537e8e426b61a0 (cited), employment-contracts-act-1978-recopy-2026-12/p-eb5296b83a2b69866f78ab65 (cited), employment-contracts-act-1978-recopy-2026-12/p-766175df14c185591d15bd7b (context), employment-contracts-act-1978-recopy-2026-12/p-1087d9b13835873bdda46fce (cited), employment-contracts-act-1978-recopy-2026-12/p-67b075ce9ed54cdccace3661 (context), employment-contracts-act-1978-recopy-2026-12/p-46c576217fa5677f118497c6 (context), employment-contracts-act-1978-recopy-2026-12/p-1c972e5af98b8af4c7ce8661 (cited), employment-contracts-act-1978-recopy-2026-12/p-9d3c9032c2c633a8e3b973d3 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5a9b2e15-d768-4124-95d3-d6ce682831ea","kind":"deadline","title":"Incapacity: inform the employer immediately and submit a medical certificate within two working days if required; two certificate-free first days a year, but not during annual holiday","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-fa9c5ab55e537e8e426b61a0","quote":"De werknemer is verplicht zijn werkgever onmiddellijk op de hoogte te brengen van zijn arbeidsongeschiktheid."},{"id":"e2","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-fa9c5ab55e537e8e426b61a0","quote":"binnen twee werkdagen vanaf de dag van de ongeschiktheid of de dag van de ontvangst van het verzoek"},{"id":"e3","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-fa9c5ab55e537e8e426b61a0","quote":"per kalenderjaar niet toe gehouden een geneeskundig getuigschrift voor te leggen voor de eerste dag van een arbeidsongeschiktheid."},{"id":"e4","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-fa9c5ab55e537e8e426b61a0","quote":"De ondernemingen die minder dan 50 werknemers tewerkstellen op 1 januari van het kalenderjaar waarin de arbeidsongeschiktheid zich voordoet, kunnen afwijken van het eerste lid"},{"id":"e5","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-fa9c5ab55e537e8e426b61a0","quote":"gedurende hetwelk de werknemer zich in zijn woonplaats of een aan de werkgever meegedeelde verblijfplaats ter beschikking houdt voor een bezoek van een controlearts."},{"id":"e6","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-fa9c5ab55e537e8e426b61a0","quote":"kan het recht worden ontzegd op het in de artikelen 52, 70, 71 en 112 bedoelde loon"},{"id":"e7","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-fa9c5ab55e537e8e426b61a0","quote":"De onmogelijkheid voor de werknemer om zijn werk te verrichten ten gevolge van ziekte of ongeval, schorst de uitvoering van de overeenkomst."},{"id":"e8","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-fa9c5ab55e537e8e426b61a0","quote":"is de werknemer er [3 tweemaal]3 per kalenderjaar niet toe gehouden een geneeskundig getuigschrift voor te leggen voor de eerste dag van een arbeidsongeschiktheid."},{"id":"e9","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-fa9c5ab55e537e8e426b61a0","quote":"een dagdeel bepalen van maximum 4 aaneengesloten uren die zich tussen 7 uur en 20 uur bevinden"},{"id":"e10","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-fa9c5ab55e537e8e426b61a0","quote":"mag de werknemer niet weigeren een door de werkgever gemachtigd en betaald arts"},{"id":"e11","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-eb5296b83a2b69866f78ab65","quote":"(3)<W 2025-12-19/20, art. 33, 118; Inwerkingtreding : 01-01-2026>"},{"id":"e12","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-fa9c5ab55e537e8e426b61a0","quote":"Behoudens in geval van overmacht zendt de werknemer het geneeskundig getuigschrift op of geeft hij het af op de onderneming"},{"id":"e13","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-fa9c5ab55e537e8e426b61a0","quote":"In voorkomend geval deelt hij de werkgever onmiddellijk mee op welk adres hij zal verblijven tijdens deze eerste dag van arbeidsongeschiktheid, tenzij dit adres overeenstemt met zijn gewoonlijke verblijfplaats die bij de werkgever gekend is."},{"id":"e14","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-1087d9b13835873bdda46fce","quote":"Wanneer een arbeidsongeschiktheid wegens ziekte of ongeval zich voordoet tijdens een periode van jaarlijkse vakantie, brengt de werknemer zijn werkgever onmiddellijk op de hoogte van zijn verblijfsadres indien hij zich niet op zijn thuisadres bevindt"},{"id":"e15","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-1087d9b13835873bdda46fce","quote":"steeds een geneeskundig getuigschrift voor aan de werkgever"},{"id":"e16","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-1087d9b13835873bdda46fce","quote":"In geval van overmacht maakt de werknemer het geneeskundig getuigschrift over binnen een redelijke termijn."},{"id":"e17","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-1087d9b13835873bdda46fce","quote":"(1)<Ingevoegd bij W 2023-07-17/08, art. 2, 114; Inwerkingtreding : 01-01-2024>"},{"id":"e18","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-1c972e5af98b8af4c7ce8661","quote":"moet de huisarbeider, bij arbeidsongeschiktheid ingevolge ziekte of ongeval en behoudens geval van overmacht"},{"id":"e19","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-eb5296b83a2b69866f78ab65","quote":"<W 2025-12-19/20, art. 33, 118; Inwerkingtreding : 01-01-2026>"},{"id":"e20","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-1087d9b13835873bdda46fce","quote":"<Ingevoegd bij W 2023-07-17/08, art. 2, 114; Inwerkingtreding : 01-01-2024>"},{"id":"e21","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-1c972e5af98b8af4c7ce8661","quote":"<Ingevoegd bij W 1996-12-06/30, art. 4; Inwerkingtreding : 1997-03-01>"},{"id":"e22","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-1c972e5af98b8af4c7ce8661","quote":"2° binnen 2 werkdagen vanaf de dag van de ongeschiktheid aan de werkgever een geneeskundig getuigschrift sturen of overhandigen."},{"id":"e23","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-1c972e5af98b8af4c7ce8661","quote":"Van deze termijn kan bij collectieve arbeidsovereenkomst of in het arbeidsreglement worden afgeweken."}],"actor":{"text":"Employee unable to work due to illness or accident (contract suspended).","evidenceIds":["e7"]},"action":{"text":"Must inform the employer immediately; must provide a medical certificate when a collective agreement or work rules require it or the employer asks; must accept a control doctor.","evidenceIds":["e1","e2","e5","e10"]},"conditions":[{"text":"Non-compliance can cost guaranteed wage for days before the notice, certificate or control.","evidenceIds":["e6"]}],"exceptions":[{"text":"Twice per calendar year no certificate for the first day of incapacity (undertakings with fewer than 50 workers on 1 January may derogate by collective agreement or work rules); when using it, the worker immediately tells the employer the address where he stays that day unless it is his usual residence known to the employer.","evidenceIds":["e3","e4","e8","e13"]},{"text":"Not during annual holiday (art. 31/2, from 1 January 2024): when incapacity occurs during a period of annual holiday, the worker always presents a medical certificate, whether or not an agreement, work rules or the employer require it, and the first-day exemption does not apply; he immediately reports his stay address if not at home; under force majeure the certificate follows within a reasonable time. Pay and the request to keep holiday days are covered by lk-743f70c5-4d32-4360-8d6f-678420f71758.","evidenceIds":["e14","e15","e16","e17"]},{"text":"Homeworkers follow art. 119.9 instead of § 2, first and second paragraphs: they owe a certificate within two working days without a rule or request, save force majeure; a collective agreement or the work rules may set another term. Whether the first-day exemption of § 2/1 also applies to them is UNKNOWN (see lk-41b4413e-b2e0-4eb6-988c-dd250bb86702).","evidenceIds":["e18","e22","e23"]}],"timing":[{"text":"Save force majeure, certificate within two working days from the incapacity or the request, unless an agreement or work rules set another term.","evidenceIds":["e2","e12"]},{"text":"The word 'tweemaal' (twice) in § 2/1 carries amendment marker 3: Act of 19 December 2025, art. 33, in force 1 January 2026 per the archived footnote.","evidenceIds":["e8","e11"]}],"quantities":[{"text":"2 working days; 2 exempt first days per year; control availability window max 4 consecutive hours between 07:00 and 20:00.","evidenceIds":["e2","e3","e5","e8","e9"]}],"limitations":["Research package rq-5a14abf0831c6c1f48774f3c820fd756; reading of the archived Justel consolidated text of the Act of 3 July 1978 on employment contracts (law), text updated to 15 June 2026.","Amendments after 15 June 2026, implementing royal decrees, sector agreements, current applicability and effective period are unverified except where the footnoted entry-into-force dates are quoted.","For Flie: record the fact and dates of a certificate only; never medical content.","No executable rule; empty collections do not imply absence.","The number of certificate-free first days that applied before 1 January 2026 is not in the archive.","LR5 improvement 2026-12-11: added the art. 31/2 derogation for incapacity during annual holiday (passage p-d9f49dd33ecdedb93741bc29, in force 1 January 2024) and the art. 119.9 homeworker rule as exceptions, and the title now says the first-day exemption does not apply during holiday. The matching EXCEPTION_TO edges belong on lk-743f70c5-4d32-4360-8d6f-678420f71758 and lk-41b4413e-b2e0-4eb6-988c-dd250bb86702, which this session may not edit; no edge was added here because its direction would be wrong.","LR5 improvement 2026-12-11: added the address notice that goes with the first-day exemption (§ 2/1) and the force-majeure qualifier on the two-working-day term.","Evidence repair, 29 December 2026: the quotations from employment-contracts-act-1978 now cite the fresh official Justel copy archived as employment-contracts-act-1978-recopy-2026-12, because the earlier file had permanently lost characters. The quoted wording is the same; the earlier file stays archived."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e19","e20","e21"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 31, Art. 31/2, Art. 119.9. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-9e084cd6-adbe-47bd-971f-faa71e0311ae

- inputSha256: `1679fa92f2a4db9dec3c0b5134258cdad030d1cf134d6e3e41c2e27cb0c54244`
- dependencyDigests: `{}`
- passages: normal-wage-economic-unemployment-royal-decree-1999-05-03/p-6c6b76ed41ce718d7db95f45 (context), normal-wage-economic-unemployment-royal-decree-1999-05-03/p-72bb3360559ae8b088937b7e (cited), normal-wage-economic-unemployment-royal-decree-1999-05-03/p-1987e33ea5989f40f4481755 (cited), normal-wage-economic-unemployment-royal-decree-1999-05-03/p-ad04da36f1ab1ed76026bcbd (context), normal-wage-economic-unemployment-royal-decree-1999-05-03/p-7efe7040072c97d8690e0a87 (cited), normal-wage-economic-unemployment-royal-decree-1999-05-03/p-3f335ebb50353caef4f52e16 (context), normal-wage-economic-unemployment-royal-decree-1999-05-03/p-efe0fea9da9f85170e17e22f (cited), employment-contracts-act-1978-recopy-2026-12/p-6ec5aac7c38660c45f086607 (cited), employment-contracts-act-1978-recopy-2026-12/p-12f1f784d99167a8ef655d55 (cited), employment-contracts-act-1978-recopy-2026-12/p-1c7ab48c45bf2c17af9af3d6 (context), employment-contracts-act-1978-recopy-2026-12/p-98724888ed0aa3d04568cd3d (context), employment-contracts-act-1978-recopy-2026-12/p-c9d6654cfd0e261e05ff81ee (context), employment-contracts-act-1978-recopy-2026-12/p-cf9fc511be76eb0ee0e5b67f (cited), employment-contracts-act-1978-recopy-2026-12/p-3019e10605dd5c7789217332 (context), rva-infosheet-t66-temporary-unemployment-benefit-amount/p-4d16087473c60ef80c6e9091 (context), rva-infosheet-t66-temporary-unemployment-benefit-amount/p-96f2fd1f660ca49c6a139648 (cited), rva-infosheet-t66-temporary-unemployment-benefit-amount/p-524144880a6043c368bc9a6a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9e084cd6-adbe-47bd-971f-faa71e0311ae","kind":"financial","title":"Royal decree of 3 May 1999 (economic unemployment): \"normal wage\" under art. 51, § 7, third and fourth paragraphs, Employment Contracts Act — a period of 7 days full, then capped (after a combined failure a second period of 7 days full first)","actor":{"text":"Employer of a manual worker whose contract is suspended for lack of work for economic reasons (art. 51 of the Employment Contracts Act) and that owes the \"normal wage\" as a sanction under art. 51, § 7, third paragraph (it did not make, or made late, the monthly first-day communication to the RVA of § 3quater) or fourth paragraph (it also failed the notice formalities). Not a wage owed on every economic-unemployment day.","evidenceIds":["e1","e4","e9","e10","e12"]},"action":{"text":"For those paragraphs, \"normal wage\" means: for seven days from the first day of actual suspension under art. 51, the art. 56 normal wage; thereafter, for the days of actual suspension, the art. 56 normal wage capped at the unemployment-benefit wage ceiling.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Only for days of actual suspension under art. 51 of the Act of 3 July 1978.","evidenceIds":["e2","e3"]},{"text":"Trigger (art. 51, § 7, third paragraph): the employer did not comply with § 3quater, i.e. did not communicate immediately and electronically to the RVA the first day of actual suspension in each calendar month; the Act then makes the normal wage owed for the days actually suspended, and leaves its definition to the King (this decree, art. 1).","evidenceIds":["e9","e10","e1"]},{"text":"Late compliance: if the employer makes the § 3quater communication late, the obligation to pay the wage covers only the period before the communication (art. 51, § 7, third paragraph; the fourth paragraph has the same limit).","evidenceIds":["e11","e24"]},{"text":"Under art. 56, to which the decree refers, the normal wage is due only for the days of ordinary activity for which the worker could have claimed wages had he been able to work, so days on which he would not have worked carry no wage. The normal wage is calculated under the legislation on public holidays. The King may derogate from the first rule and may set another method of calculation (art. 56).","evidenceIds":["e19","e18","e20","e21","e22"]}],"exceptions":[{"text":"No § 3quater communication (and so no sanction for its absence) is required for a worker for whom a communication under art. 49, § 2, first paragraph, or art. 50, third paragraph, was already made in that calendar month.","evidenceIds":["e14"]},{"text":"Combined failure (art. 51, § 7, fourth paragraph): an employer that failed both the notice formalities of §§ 1, 2 and 5 (first paragraph) and § 3quater (third paragraph) owes the normal wage during a period of seven days from the first day of actual suspension and, afterwards, for the days actually suspended, a normal wage whose amount the King sets. Art. 2 of this decree sets that scale: art. 56 normal wage during a first period of seven days, again during the following period of seven days for the days actually suspended in it, and only then capped at the unemployment-benefit wage ceiling. Art. 1 also names the fourth paragraph; reading art. 2 as the specific scale for the combined failure is ours.","evidenceIds":["e12","e13","e7","e8"]}],"timing":[{"text":"In force on 1 October 1999 (art. 3); the preamble cites art. 51, § 7, third and fourth paragraphs, inserted by the Act of 26 March 1999, and the urgency of informing employers and workers. The consolidated Act gives those paragraphs an entry into force of 1 January 1999.","evidenceIds":["e4","e5","e6","e15"]}],"quantities":[{"text":"Failure of the monthly communication alone (art. 1): a period of seven days at full art. 56 normal wage, then capped at the unemployment-benefit wage ceiling (amount not stated).","evidenceIds":["e2","e3"]},{"text":"Failure of both the notice formalities and the monthly communication (art. 2): two successive periods of seven days at full art. 56 normal wage, then capped at the same ceiling.","evidenceIds":["e7","e8","e17"]},{"text":"Guidance only, not law: RVA sheet T66 gives the wage ceiling for unemployment benefits as EUR 3,571.18 a month, indexed on 1 September 2026.","evidenceIds":["e23"]}],"limitations":["Research package rq-2fe8b20383e7285dc34b192cae0a27f9; archived Justel text of the royal decree of 3 May 1999 (NUMAC 1999012341, Gazette 23 June 1999), a generally binding royal decree. Arts. 2 and 3 (e6-e8) are context passages outside the package.","Art. 51, § 3quater and § 7 were read in the archived consolidated Act of 3 July 1978 (employment-contracts-act-1978): the sanction paragraphs still carry the 1999 wording and still refer to the King's definition of normal wage. Art. 77/4, § 6, third and fourth paragraphs, applies the normal wage as determined by the King for art. 51, § 7, third paragraph, to white-collar employees (record lk-e723b887). The archived Justel text of this decree lists no amendments. The day and window of the § 3quater communication are set by the royal decree of 14 November 2011, art. 1ter (record lk-3b38bf97).","The PC 124 royal decree of 30 July 2010 (archived as pc124-economic-unemployment-royal-decree-2010) implements art. 51, § 1 (notice, durations, notice contents) and contains no normal-wage rule, so it does not displace art. 51, § 7 or this decree for construction manual workers. For the current unemployment-benefit wage ceiling only RVA guidance is archived; the legal source of the amount was not read and stays UNKNOWN. Flie computes no pay; no executable rule. Empty collections do not imply absence.","LR5 improvement 2026-12-16: The actor now states the art. 51, § 7, third and fourth paragraph triggers, conditions add the § 3quater duty and the late-communication limit, an exception adds the same-month exemption, and art. 2 is placed as the scale for the combined failure (e9 to e15 from the archived Act); the 'not verified' and PC 124 limitations were replaced.","Evidence repair, 29 December 2026: the quotations from employment-contracts-act-1978 now cite the fresh official Justel copy archived as employment-contracts-act-1978-recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived.","Art. 56 of the Act: its first paragraph has the quoted rule from 25 July 2004; the only later change, from 1 January 2019, added art. 30sexies to the listed articles. Whether a royal decree sets a derogation or another calculation for this case was not checked."],"jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"normal-wage-economic-unemployment-royal-decree-1999-05-03","passageId":"p-72bb3360559ae8b088937b7e","quote":"van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, dient onder normaal loon te worden verstaan :"},{"id":"e2","sourceId":"normal-wage-economic-unemployment-royal-decree-1999-05-03","passageId":"p-72bb3360559ae8b088937b7e","quote":"- tijdens een periode van zeven dagen vanaf de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst krachtens artikel 51 van de wet van 3 juli 1978, het normaal loon in de zin van artikel 56 van dezelfde wet;"},{"id":"e3","sourceId":"normal-wage-economic-unemployment-royal-decree-1999-05-03","passageId":"p-72bb3360559ae8b088937b7e","quote":"- in de daaropvolgende periode, voor de dagen tijdens welke de uitvoering van de overeenkomst krachtens artikel 51 van de wet van 3 juli 1978 werkelijk geschorst is, het normaal loon in de zin van artikel 56 van dezelfde wet, met een maximum gelijk aan de grens tot beloop waarvan het loon in aanmerking wordt genomen voor de berekening van de werkloosheidsuitkeringen."},{"id":"e4","sourceId":"normal-wage-economic-unemployment-royal-decree-1999-05-03","passageId":"p-7efe7040072c97d8690e0a87","quote":"derde en vierde lid, ingevoegd door de wet van 26 maart 1999;"},{"id":"e5","sourceId":"normal-wage-economic-unemployment-royal-decree-1999-05-03","passageId":"p-7efe7040072c97d8690e0a87","quote":"Overwegende dat het noodzakelijk is de werkgevers en de werknemers die zij tewerkstellen onverwijld op de hoogte te brengen van wat"},{"id":"e6","sourceId":"normal-wage-economic-unemployment-royal-decree-1999-05-03","passageId":"p-efe0fea9da9f85170e17e22f","quote":"Art. 3. Dit besluit treedt in werking op 1 oktober 1999."},{"id":"e7","sourceId":"normal-wage-economic-unemployment-royal-decree-1999-05-03","passageId":"p-1987e33ea5989f40f4481755","quote":"Art. 2. De werkgever die zich niet gedraagt naar de in artikel 51,"},{"id":"e8","sourceId":"normal-wage-economic-unemployment-royal-decree-1999-05-03","passageId":"p-1987e33ea5989f40f4481755","quote":"- in de daaropvolgende periode van zeven dagen, voor de dagen tijdens welke de uitvoering van de overeenkomst krachtens artikel 51 van de wet van 3 juli 1978 werkelijk geschorst is, het normaal loon in de zin van artikel 56 van dezelfde wet te betalen;"},{"id":"e9","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-12f1f784d99167a8ef655d55","quote":"De werkgever die zich niet gedraagt naar de bepalingen van § 3quater is verplicht aan de werkman zijn normaal loon te betalen voor de dagen tijdens welke de uitvoering van de overeenkomst krachtens dit artikel werkelijk geschorst is."},{"id":"e10","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-6ec5aac7c38660c45f086607","quote":"De werkgever is verplicht de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst, krachtens dit artikel, in elke kalendermaand onmiddellijk op elektronische wijze mee te delen aan de Rijksdienst voor Arbeidsvoorziening."},{"id":"e11","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-12f1f784d99167a8ef655d55","quote":"Leeft de werkgever de in § 3quater bedoelde verplichtingen laattijdig na, dan geldt de verplichting om het loon te betalen enkel gedurende de periode voorafgaand aan de mededeling."},{"id":"e12","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-12f1f784d99167a8ef655d55","quote":"De werkgever die zich niet gedraagt naar de in het eerste en het derde lid bedoelde bepalingen, is gehouden aan de werkman zijn normaal loon te betalen tijdens een periode van zeven dagen vanaf de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst; hij is tevens gehouden aan de werkman, in de daaropvolgende periode, voor de dagen tijdens welke de uitvoering van de overeenkomst krachtens dit artikel werkelijk geschorst is, een normaal loon te betalen waarvan de Koning het bedrag bepaalt."},{"id":"e13","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-6ec5aac7c38660c45f086607","quote":"De werkgever die zich niet gedraagt naar de bepalingen van §§ 1, 2 en 5 betreffende de formaliteiten van kennisgeving, is gehouden aan de werkman zijn normaal loon te betalen tijdens een periode van zeven dagen vanaf de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst."},{"id":"e14","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-6ec5aac7c38660c45f086607","quote":"De werkgever wordt van deze mededeling vrijgesteld indien gedurende de kalendermaand voor de betrokken werknemer reeds mededeling werd gedaan met toepassing [3 van artikel 49, § 2, eerste lid, of]3 van artikel 50, derde lid."},{"id":"e15","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-12f1f784d99167a8ef655d55","quote":"<W 1999-03-26/30, art. 125, 042; Inwerkingtreding : 01-01-1999>"},{"id":"e16","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-12f1f784d99167a8ef655d55","quote":"(3)<W 2012-06-22/02, art. 12, 076; Inwerkingtreding : Inwerkingtreding : 01-10-2012"},{"id":"e17","sourceId":"normal-wage-economic-unemployment-royal-decree-1999-05-03","passageId":"p-1987e33ea5989f40f4481755","quote":"- in de daaropvolgende periode, voor de dagen tijdens welke de uitvoering van de overeenkomst krachtens artikel 51 van de wet van 3 juli 1978 werkelijk geschorst is, zijn normaal loon in de zin van artikel 56 van dezelfde wet te betalen, met een maximum gelijk aan de grens tot beloop waarvan het loon in aanmerking wordt genomen voor de berekening van de werkloosheidsuitkeringen."},{"id":"e18","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-cf9fc511be76eb0ee0e5b67f","quote":"heeft de werkman enkel recht op het normale loon voor de dagen van gewone activiteit waarvoor hij aanspraak had kunnen maken op loon, indien hij niet in de onmogelijkheid had verkeerd om te werken. <W 2004-07-09/30, art. 294, 058; Inwerkingtreding : 25-07-2004>"},{"id":"e19","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-cf9fc511be76eb0ee0e5b67f","quote":"Tijdens de periodes en verloven, vastgesteld bij (de bepalingen van de artikelen 28, 2°bis, 30, 30ter, [1 30sexies,]1 49, 51, 52, 54 en 55)"},{"id":"e20","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-cf9fc511be76eb0ee0e5b67f","quote":"Het normale loon wordt berekend volgens de wetgeving op de feestdagen."},{"id":"e21","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-cf9fc511be76eb0ee0e5b67f","quote":"(De Koning kan op advies van de Nationale Arbeidsraad afwijken van de regel voorzien in het eerste lid.)"},{"id":"e22","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-cf9fc511be76eb0ee0e5b67f","quote":"De Koning kan, na advies van het bevoegde paritair comité of van de Nationale Arbeidsraad, een andere wijze van berekening van het normale loon vaststellen."},{"id":"e23","sourceId":"rva-infosheet-t66-temporary-unemployment-benefit-amount","passageId":"p-96f2fd1f660ca49c6a139648","quote":"er wordt rekening gehouden met een bedrag van hoogstens 3571,18 euro per maand (bedrag geïndexeerd op 01.09.2026)"},{"id":"e24","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-12f1f784d99167a8ef655d55","quote":"Leeft de werkgever de in het derde lid bedoelde verplichtingen laattijdig na, dan geldt de verplichting om het loon te betalen enkel gedurende de periode voorafgaand aan de mededeling."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2012-10-01","evidenceIds":["e16","e6"],"note":"Latest start of the parts: art. 51 of the Act of 3 July 1978 has the wording used here from 1 October 2012 (Act of 22 June 2012, art. 12). The definition of normal wage in the royal decree of 3 May 1999 applies from 1 October 1999."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### employment-contracts-act-1978-recopy-2026-12 p-ccf359ce17276a7123e1e7a8 (context by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f, lk-2e634006-dfbf-4305-a627-793dff04b422)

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

### employment-contracts-act-1978-recopy-2026-12 p-8442325fe3c77869af4cc4c3 (cited by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f, lk-2e634006-dfbf-4305-a627-793dff04b422)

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

### employment-contracts-act-1978-recopy-2026-12 p-21e4c127deca6a76388d5d3a (cited by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f, lk-2e634006-dfbf-4305-a627-793dff04b422)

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

### employment-contracts-act-1978-recopy-2026-12 p-e0939b533a03a3e41ab1caf9 (cited by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f, lk-2e634006-dfbf-4305-a627-793dff04b422)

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

### employment-contracts-act-1978-recopy-2026-12 p-3f8f1312406a9590e3564e0a (context by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f, lk-2e634006-dfbf-4305-a627-793dff04b422)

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

### employment-contracts-act-1978-recopy-2026-12 p-3222154e907f934a806f2c01 (context by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f; excerpt; retrieve the complete passage with source.passages)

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

### employment-contracts-act-1978-recopy-2026-12 p-7143b5e61767c963e7b0c3c5 (cited by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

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

### employment-contracts-act-1978-recopy-2026-12 p-5cbcce2ebe8773570a1f2e73 (context by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
Art. 36. Nietig zijn de bedingen waarbij wordt bepaald dat het huwelijk, het moederschap en het bereiken van de wettelijke of conventionele pensioengerechtigde leeftijd een einde maken aan de overeenkomst.
```

### unified-status-act-2013-12-26 p-e6b33f8f336cd7bb5baa80f7 (context by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
Art. 4. In dezelfde wet wordt een artikel 37/3 ingevoegd, luidende :
"Art. 37/3. Van de opzeggingstermijnen bepaald in artikel 37/2, kan niet worden afgeweken bij een collectieve arbeidsovereenkomst gesloten in een paritair comité of paritair subcomité.".
```

### employment-contracts-act-1978-recopy-2026-12 p-ada54242bd381129218c6317 (context by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f, lk-2e634006-dfbf-4305-a627-793dff04b422)

```text
Art. 36bis. <ingevoegd bij W 1991-06-12/30, art. 112, Inwerkingtreding : onbepaald , uiterlijk op 09-07-1992> Nietig zijn alle bedingen van de arbeidsovereenkomst waarbij de werkgever ertoe wordt gemachtigd de arbeidsovereenkomst zonder opzegging of vóór het verstrijken van de termijn te beëindigen wanneer beslag gelegd is op het loon van de werknemer ten gevolge van een kredietovereenkomst bepaald door de wet van 12 juni 1991 op het consumentenkrediet.
```

### employment-contracts-act-1978-recopy-2026-12 p-a072eff1b1d9ee2f9ca33ec3 (cited by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f, lk-2e634006-dfbf-4305-a627-793dff04b422)

```text
Art. 37.(§ 1.) Is de overeenkomst voor onbepaalde tijd gesloten, dan heeft ieder der partijen het recht om die te beëindigen door opzegging aan de andere.
(Op straffe van nietigheid dient de kennisgeving van de opzegging het begin en de duur van de opzeggingstermijn te vermelden.
Indien de opzegging uitgaat van de werknemer, geschiedt de kennisgeving van de opzegging, op straffe van nietigheid, door afgifte aan de werkgever van een geschrift. De handtekening van de werkgever op het duplicaat van dit geschrift geldt enkel als bericht van ontvangst van de kennisgeving. De kennisgeving kan ook geschieden hetzij bij een ter post aangetekende brief die uitwerking heeft de derde werkdag na de datum van verzending, hetzij bij gerechtsdeurwaardersexploot.
Indien de opzegging uitgaat van de werkgever, kan de kennisgeving van de opzegging, op straffe van nietigheid enkel geschieden hetzij bij een ter post aangetekende brief die uitwerking heeft de derde werkdag na de datum van verzending, hetzij bij gerechtsdeurwaardersexploot, met dien verstande dat de werknemer die nietigheid niet kan dekken en dat ze door de rechter van ambtswege wordt vastgesteld.) <W 1987-11-07/30, art. 73, 015; Inwerkingtreding : 01-01-1988>
[1 In afwijking van het vorige lid kan in de ondernemingen die onder het Paritair Comité voor de binnenscheepvaart ressorteren de kennisgeving van de opzegging door de werkgever evenwel ook geschieden door afgifte aan de werknemer van een geschrift. De handtekening van de werknemer op het duplicaat van dit geschrift geldt enkel als bericht van ontvangst van de kennisgeving.]1
(§ 2. Is de overeenkomst voor bepaalde tijd gesloten in het kader van wedertewerkstellingsprogramma's, bedoeld in artikel 6, § 1, IX, 2°, van de bijzondere wet van 8 augustus 1980 tot hervorming der instellingen, dan heeft de werknemer het recht om die op te zeggen. De vermeldingen die in die opzegging moeten voorkomen en de kennisgevingsmodaliteiten ervan, zijn in overeenstemming met § 1.) <W 1991-07-20/31, art. 115, 025; Inwerkingtreding : 1991-09-01>
[2 § 3. Is de overeenkomst voor onbepaalde tijd gesloten in toepassing van artikel 17, § 1, eerste lid, 1° en 3° tot 7°, van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en met naleving van alle voorwaarden bepaald in artikel 17 van voormeld koninklijk besluit van 28 november 1969 dan wordt de opzeggingstermijn in geval van opzegging door de werkgever of de werknemer bepaald in de overeenkomst en bedraagt deze minstens:
1° 14 dagen wat de werknemer betreft die minder dan zes maanden anciënniteit telt;
2° een maand wat de werknemer betreft die minstens zes maanden anciënniteit telt.
Van de opzeggingstermijnen bepaald in het eerste lid, 1° en 2°, kan worden afgeweken door een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst.
§ 4. Is de overeenkomst voor bepaalde tijd gesloten in toepassing van op artikel 17, § 1, eerste lid, 1° en 3° tot 7°, van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en met naleving van alle voorwaarden bepaald in artikel 17 van voormeld koninklijk besluit van 28 november 1969 dan wordt de opzeggingstermijn in geval van opzegging door de werkgever of de werknemer bepaald in de overeenkomst en bedraagt deze minstens:
1° 14 dagen indien de overeenkomst is gesloten voor een duur van minder dan zes maanden;
2° een maand indien de overeenkomst is gesloten voor een duur van minstens zes maanden.
Van de opzeggingstermijnen bepaald in het eerste lid, 1° en 2°, kan worden afgeweken door een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst.]2
----------
(1)<W 2013-07-30/01, art. 6, 078; Inwerkingtreding : 11-08-2013>
(2)<W 2022-03-17/11, art. 4, 102; Inwerkingtreding : 01-01-2022>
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

### temporary-work-act-1987-recopy-2026-12 p-ba20600c9b24bbc92ae04aa0 (context by lk-2e634006-dfbf-4305-a627-793dff04b422; excerpt; retrieve the complete passage with source.passages)

```text
Art. 4.(§ 1.) Deze overeenkomst moet schriftelijk worden vastgesteld uiterlijk op het tijdstip waarop de werknemer in dienst treedt. <W 2007-06-03/81, art. 8, 014; Inwerkingtreding : 02-08-2007>
De reden, alsmede in voorkomend geval, de duur van de overeenkomst en de reden van de vervanging moeten in de bij het eerste lid bedoelde overeenkomst worden opgenomen. [2 Deze overeenkomst vermeldt ook de duur en de nadere regels betreffende de proeftijd.]2
Bij ontstentenis van een geschrift overeenkomstig het eerste en tweede lid, gelden voor deze overeenkomst uitsluitend de regels inzake de voor onbepaalde tijd gesloten arbeidsovereenkomsten. In dat geval kan de werknemer echter binnen zeven dagen na de indiensttreding zonder opzegging noch vergoeding een einde maken aan de overeenkomst.
(§ 2. De arbeidsovereenkomst voor uitvoering van tijdelijke arbeid ondertekend met behulp van de elektronische handtekening die wordt gecreëerd door de elektronische identiteitskaart of door middel van een elektronische handtekening die voldoet aan dezelfde veiligheidswaarborgen als de elektronische handtekening die door de elektronische identiteitskaart wordt gecreëerd, wordt gelijkgesteld met de papieren arbeidsovereenkomst voor uitvoering van tijdelijke arbeid ondertekend door middel van een handgeschreven handtekening.
De Koning kan bij een besluit vastgesteld na overleg in de Ministerraad en na advies van de Nationale Arbeidsraad bepalen aan welke veiligheidswaarborgen andere systemen van elektronische handtekening dan de elektronische handtekening die door de elektronische identiteitskaart wordt gecreëerd dienen te voldoen.
Alle aanbieders van een systeem voor het gebruik van de elektronische handtekening kunnen door het Beheerscomité van de Kruispuntbank voor Sociale Zekerheid laten vaststellen dat hun systeem beantwoordt aan de voorwaarden gesteld door het in het vorige lid genoemd koninklijk besluit. Een lijst van aanbieders van een systeem voor het gebruik van de elektronische handtekening die hun vrijwillige aangifte voor een opname op deze lijst hebben gedaan en wier aangifte aanvaard is wordt door het Beheerscomité van de Kruispuntbank voor Sociale Zekerheid opgemaakt en ter bekrachtiging doorgestuurd naar de minister die Werk onder zijn bevoegdheid heeft. Indien de minister die Werk onder zijn bevoegdheid heeft, geen opmerkingen formuleert binnen een termijn van vijftien dagen te rekenen vanaf de datum van het versturen van de lijst, wordt ze als bekrachtigd beschouwd. De lijst wordt bekendgemaakt op de website van de Kruispuntbank voor Sociale Zekerheid.
Voor de toepassing van deze paragraaf worden verstaan onder :
1° " aanbieder van een systeem voor het gebruik van een elektronische handtekening " : elke natuurlijke of rechtspersoon die een systeem voor het gebruik van de elektronische handtekening aanbiedt, waarbij het gebruik van de elektronische handtekening een essentieel element vormt van de aangeboden dienst;
2° " systeem voor het gebruik van een elektronische handtekening " : het geheel van middelen, gegevens, processen en technieken aan de hand waarvan een elektronische handtekening kan worden aangemaakt en geverifieerd.
De werkgever kan niet worden verplicht om het elektronisch afsluiten van arbeidsovereenkomsten voor uitvoering van tijdelijke arbeid in te voeren.
De werknemer kan niet worden verplicht om een arbeidsovereenkomst voor uitvoering van tijdelijke arbeid door middel van een elektronische handtekening aan te gaan.
Een exemplaar van de door middel van een elektronische handtekening aangegane arbeidsovereenkomst voor uitvoering van tijdelijke arbeid wordt eveneens bij een verlener van een elektronische archiveringsdienst opgeslagen. Deze elektronische opslag is kosteloos in hoofde van de werknemer en dient ten minste gewaarborgd te worden totdat een termijn van vijf jaar te rekenen vanaf het eindigen van de arbeidsovereenkomst voor uitvoering van tijdelijke arbeid is verstreken. De toegang van de werknemer tot het bewaarde exemplaar is te allen tijde gewaarborgd. Drie maanden voor het verstrijken van deze periode vraagt de verlener van de elektronische archiveringsdienst aan de werknemer, via aangetekende zending, wat er dient te gebeuren met het bij hem bewaarde exemplaar van de door middel van een elektronische handtekening aangegane arbeidsovereenkomst voor uitvoering van tijdelijke arbeid. Wanneer de werknemer dit wenst, maakt de verlener van de elektronische archiveringsdienst dit document, in een leesbare en gebruiksklare vorm, over aan de vzw SIGeDIS, opgericht overeenkomstig artikel 12 van het koninklijk besluit van 12 juni 2006 tot uitvoering van Titel III, hoofdstuk II, van de wet van 23 december 2005 betreffende het generatiepact, met het oog op een overname van de elektronische archiveringsdienst.
Indien de door de Koning aangewezen ambtenaren erom verzoeken en de werkgever niet beschikt over een eigen elektronisch opgeslagen exemplaar van dezelfde arbeidsovereenkomst dat onmiddellijk kan worden voorgelegd, dan moet de werkgever onmiddellijk het exemplaar van de door middel van een elektronische handtekening aangegane arbeidsovereenkomst aan de door de Koning aangewezen ambtenaren kunnen voorleggen dat opgeslagen wordt bij de verlener van een elektronische archiveringsdienst die aangewezen is conform artikel 6, § 1, 17°, van de wet van 8 april 1965 tot instelling van de arbeidsreglementen.
Voor de toepassing van deze paragraaf wordt onder " verlener van een elektronische archiveringsdienst " verstaan : elke natuurlijke of rechtspersoon die, op verzoek van de werkgever, een dienst verleent in verband met het bewaren van elektronische gegevens, waarbij het bewaren van die elektronische gegevens een essentieel element uitmaakt van de aangeboden dienst.
De verlener van een elektronische archiveringsdienst dient te voldoen aan de voorwaarden inzake het verlenen van diensten [1 van gekwalificeerde elektronische archivering die gesteld worden door boek XII, titel 2, van h
[... 267 more characters]
```

### temporary-work-act-1987-recopy-2026-12 p-e0b391030540aa808bfc3c8d (cited by lk-2e634006-dfbf-4305-a627-793dff04b422)

```text
Art. 5.Behoudens strijdige overeenkomst worden de eerste drie arbeidsdagen als proeftijd beschouwd. Tot bij het verstrijken van die tijdsduur mag ieder van de partijen de overeenkomst beëindigen, zonder opzegging noch vergoeding.
[2 De overeenkomst bedoeld in het eerste lid kan een afwijkende proeftijd voorzien op voorwaarde dat de duur van de overeengekomen proeftijd in verhouding staat tot de verwachte duur van de overeenkomst en de aard van het werk.]2
[1 Ingeval een uitzendkracht, via opeenvolgende arbeidsovereenkomsten voor uitzendarbeid, in dezelfde functie [2 ...]2 en bij dezelfde gebruiker tewerkgesteld wordt, zijn opeenvolgende proeftermijnen verboden.]1
[2 Wanneer een werknemer via opeenvolgende arbeidsovereenkomsten voor uitvoering van tijdelijke arbeid in dezelfde functie wordt tewerkgesteld, zijn opeenvolgende proefperiodes verboden.]2
----------
(1)<W 2013-12-26/08, art. 74, 019; Inwerkingtreding : 01-01-2014>
(2)<W 2022-10-07/09, art. 24, 032; Inwerkingtreding : 10-11-2022>
```

### temporary-work-act-1987-recopy-2026-12 p-d3bf8d3e6aeba27b4bbdac5e (context by lk-2e634006-dfbf-4305-a627-793dff04b422)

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

### unified-status-act-2013-12-26 p-410555a40393beaa1a6aa1c1 (context by lk-2e634006-dfbf-4305-a627-793dff04b422)

```text
Art. 112. De artikelen 13, 18 tot 20, 22 en 74 zijn van toepassing op de arbeidsovereenkomsten waarvan de uitvoering, zoals overeengekomen door de werkgever en de werknemer, aanvangt vanaf 1 januari 2014.
```

### unified-status-act-2013-12-26 p-03bcdd9e4ff062efd4da28e8 (cited by lk-2e634006-dfbf-4305-a627-793dff04b422)

```text
Art. 113. De mogelijkheid van opzegging van een arbeidsovereenkomst voor een bepaalde tijd of voor een duidelijk omschreven werk, bepaald bij artikel 40, § 2, van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, gewijzigd door artikel 15, is slechts van toepassing op dergelijke overeenkomsten gesloten vanaf 1 januari 2014.
```

### unified-status-act-2013-12-26 p-d39a6553c06f67a72c05eeac (context by lk-2e634006-dfbf-4305-a627-793dff04b422)

```text
Parlementaire werkzaamheden
Verwijzingen : Zitting 2013-2014. Kamer van volksvertegenwoordigers Stukken. - Wetsontwerp, 53-3144/001. - Amendementen, 53-3144/002. - Verslagen, 53-3144/003 en 53-3144/004. - Tekst aangenomen door de commissie, 53-3144/005. - Tekst aangenomen in plenaire vergadering en overgezonden aan de Senaat, 53-3144/006. Integraal verslag. - 12 december 2013. [Senaat
Stukken.
Nr. 1 : Ontwerp geëvoceerd door de Senaat.
Nr. 2 : Amendementen.
Nr. 3 : Verslag.
Nr. 4 : Beslissing om niet te amenderen.
Integraal verslag Senaat : 18 en 19 december 2013].
.
```

### employment-contracts-act-1978-recopy-2026-12 p-46c576217fa5677f118497c6 (context by lk-41b4413e-b2e0-4eb6-988c-dd250bb86702, lk-5a9b2e15-d768-4124-95d3-d6ce682831ea)

```text
Art. 119.8. <Ingevoegd bij W 1996-12-06/30, art. 4; Inwerkingtreding : 1997-03-01> In afwijking van artikel 27, heeft recht op het loon dat hem zou zijn toegekomen indien hij zijn dagtaak normaal had kunnen volbrengen, de arbeidsgeschikte werknemer, die forfaitair wordt betaald, die de arbeid niet kan beginnen of de arbeid, waaraan hij bezig was, niet kan voortzetten, om een reden die onafhankelijk is van zijn wil.
```

### employment-contracts-act-1978-recopy-2026-12 p-1c972e5af98b8af4c7ce8661 (cited by lk-41b4413e-b2e0-4eb6-988c-dd250bb86702, lk-5a9b2e15-d768-4124-95d3-d6ce682831ea)

```text
Art. 119.9. <Ingevoegd bij W 1996-12-06/30, art. 4; Inwerkingtreding : 1997-03-01> In afwijking van artikel 31, § 2, eerste en tweede lid, moet de huisarbeider, bij arbeidsongeschiktheid ingevolge ziekte of ongeval en behoudens geval van overmacht :
1° onmiddellijk zijn werkgever op de hoogte brengen van zijn arbeidsongeschiktheid :
2° binnen 2 werkdagen vanaf de dag van de ongeschiktheid aan de werkgever een geneeskundig getuigschrift sturen of overhandigen. Van deze termijn kan bij collectieve arbeidsovereenkomst of in het arbeidsreglement worden afgeweken. Wordt het getuigschrift na de voorgeschreven termijn overgelegd, dan kan aan de werknemer het recht worden ontzegd op de in de artikelen 52, 54, 55, 70, 71, 73, 119.10 en 119.12 bedoeld loon voor de dagen van ongeschiktheid die de dag van het overhandigen of het sturen van het getuigschrift voorafgaan.
```

### employment-contracts-act-1978-recopy-2026-12 p-9d3c9032c2c633a8e3b973d3 (context by lk-41b4413e-b2e0-4eb6-988c-dd250bb86702, lk-5a9b2e15-d768-4124-95d3-d6ce682831ea)

```text
Art. 119.10.<Ingevoegd bij W 1996-12-06/30, art. 4; Inwerkingtreding : 1997-03-01> [1 ...]1 [1 ...]1
[1 ...]1 In afwijking van artikel 56, heeft de huisarbeider die niet forfaitair betaald wordt, gedurende de periodes en de verloven die in de bepalingen van de artikelen 51, 52, 54 en 55 vastgesteld zijn, recht op een dagelijks forfaitair loon gelijk aan 1/7e van zijn normaal wekelijks loon behalve indien de uitvoering van de arbeidsovereenkomst al geschorst is of indien de werknemer op een ander loon recht heeft.
Het loon wordt berekend overeenkomstig de wetgeving inzake de feestdagen.
Na advies van het bevoegd paritair orgaan kan de Koning een andere berekeningswijze van het normaal loon bepalen.
----------
(1)<W 2013-12-26/08, art. 63, 080; Inwerkingtreding : 01-01-2014>
```

### employment-contracts-act-1978-recopy-2026-12 p-9e7c9e430e17720af7781bea (context by lk-41b4413e-b2e0-4eb6-988c-dd250bb86702)

```text
Art. 118. (oude artikel 119) Wanneer de arbeidsovereenkomst van een inwonende niet-ontvoogde minderjarige dienstbode beëindigd wordt, moet de werkgever onmiddellijk de persoon verwittigen onder wiens hoede bedoelde dienstbode gewoonlijk is gesteld.
TITEL VI. _ DE OVEREENKOMST VOOR TEWERKSTELLING VAN HUISARBEIDERS <Ingevoegd bij W 1996-12-06/30, art. 4; Inwerkingtreding : 1997-03-01>
```

### employment-contracts-act-1978-recopy-2026-12 p-f3d72cf7751f3ec3490241cc (cited by lk-41b4413e-b2e0-4eb6-988c-dd250bb86702)

```text
Art. 119.1. <Ingevoegd bij W 1996-12-06/30, art. 4; Inwerkingtreding : 1997-03-01> (§ 1.) Deze titel regelt de tewerkstelling van huisarbeiders die tegen loon arbeid verrichten onder het gezag van een werkgever, in hun woonplaats of op elke andere door hen gekozen plaats, zonder dat zij onder het toezicht of de rechtstreekse controle van deze werkgever staan. Naargelang het geval betreft het een arbeidsovereenkomst voor werklieden of een arbeidsovereenkomst voor bedienden, zoals geregeld door deze wet. <W 2006-07-20/39, art. 241, 062; Inwerkingtreding : 28-07-2006>
(§ 2. De artikelen 119.3 tot 119.12 zijn niet van toepassing op de werknemers op wie de collectieve arbeidsovereenkomst betreffende het telewerk, gesloten in de schoot van de Nationale Arbeidsraad, van toepassing is.
De artikelen bedoeld in het eerste lid zijn niet van toepassing op de werknemers op wie de wet van 5 december 1968 over de collectieve arbeidsovereenkomsten en de paritaire comités niet van toepassing is, wanneer dezen door de Koning onderworpen zijn aan een bijzonder stelsel van telewerk.) <W 2006-07-20/39, art. 241, 062; Inwerkingtreding : 28-07-2006>
```

### employment-contracts-act-1978-recopy-2026-12 p-037c62ae90534de70fcbb520 (context by lk-41b4413e-b2e0-4eb6-988c-dd250bb86702)

```text
Art. 119.2. <Ingevoegd bij W 1996-12-06/30, art. 4; Inwerkingtreding : 1997-03-01> § 1. Voor zover er in deze titel (of in de collectieve arbeidsovereenkomst bedoeld in artikel 119.1, § 2, eerste lid, of van de reglementaire bepalingen die zijn vastgesteld conform artikel 119.1, § 2, tweede lid,) niet wordt van afgeweken, zijn op de overeenkomst voor tewerkstelling van huisarbeiders, naargelang het geval, de bepalingen betreffende de arbeidsovereenkomst voor werklieden of de arbeidsovereenkomst voor bedienden van toepassing. <W 2006-07-20/39, art. 242, 062; Inwerkingtreding : 28-07-2006>
§ 2. (Wanneer in het kader van eenzelfde overeenkomst slechts een gedeelte van de prestaties van een werknemer onder de toepassing van deze titel valt, dan zijn de bepalingen van deze titel of van de collectieve arbeidsovereenkomst bedoeld in artikel 119.1, § 2, eerste lid, of van de reglementaire bepalingen die zijn vastgesteld conform artikel 119.1, § 2, tweede lid, van toepassing op de prestaties die in zijn woonplaats of op de door de werknemer gekozen plaats moeten worden of zouden moeten worden verricht, terwijl de andere prestaties onder de toepassing vallen van de bepalingen betreffende de arbeidsovereenkomsten voor werklieden of bedienden. Op deze overeenkomst zijn, naargelang het geval, de bepalingen van de artikelen 119.4 en 119.5 van toepassing.) <W 2006-07-20/39, art. 243, 062; Inwerkingtreding : 28-07-2006>
```

### employment-contracts-act-1978-recopy-2026-12 p-2cf9ecffb008376d058bd630 (context by lk-41b4413e-b2e0-4eb6-988c-dd250bb86702, lk-5a9b2e15-d768-4124-95d3-d6ce682831ea)

```text
De werkgever dient te bewijzen dat zulke redenen voorhanden zijn.
indien de ingeroepen reden tot staving van het ontslag niet beantwoordt aan het bepaalde in het eerste lid of bij ontstentenis van reden, moet de werkgever aan de werknemer een forfaitaire vergoeding betalen gelijk aan het loon voor drie maanden, onverminderd de vergoedingen verschuldigd in geval van verbreking van de arbeidsovereenkomst.
Deze vergoeding mag evenwel niet worden samen genoten met andere vergoedingen die zijn bepaald in het kader van een bijzondere beschermingsprocedure tegen ontslag.
§ 6. Voor de toepassing van dit artikel wordt onder langdurige pleegzorg verstaan : pleegzorg waarvan bij aanvang duidelijk is dat het kind voor minstens zes maanden in hetzelfde pleeggezin bij dezelfde pleegouder of dezelfde pleegouders zal verblijven.
De Koning kan voor de toepassing van dit artikel de begrippen onthaal en langdurige pleegzorg verder verduidelijken.]1
----------
(1)<Ingevoegd bij W 2018-09-06/12, art. 3, 092; Inwerkingtreding : 01-01-2019>
```

### employment-contracts-act-1978-recopy-2026-12 p-fa9c5ab55e537e8e426b61a0 (cited by lk-41b4413e-b2e0-4eb6-988c-dd250bb86702, lk-5a9b2e15-d768-4124-95d3-d6ce682831ea; excerpt; retrieve the complete passage with source.passages)

```text
Art. 31.<W 1999-06-13/61, art. 8, 043; Inwerkingtreding : 01-12-2002> § 1. De onmogelijkheid voor de werknemer om zijn werk te verrichten ten gevolge van ziekte of ongeval, schorst de uitvoering van de overeenkomst.
§ 2. De werknemer is verplicht zijn werkgever onmiddellijk op de hoogte te brengen van zijn arbeidsongeschiktheid.
Indien een collectieve arbeidsovereenkomst of het arbeidsreglement dit voorschrijft of bij ontstentenis van dergelijk voorschrift, op verzoek van de werkgever, legt de werknemer aan deze laatste een geneeskundig getuigschrift voor. Het geneeskundig getuigschrift maakt melding van de arbeidsongeschiktheid, alsmede van de waarschijnlijke duur ervan, en of de werknemer zich met het oog op de controle al dan niet naar een andere plaats mag begeven.
Behoudens in geval van overmacht zendt de werknemer het geneeskundig getuigschrift op of geeft hij het af op de onderneming, binnen twee werkdagen vanaf de dag van de ongeschiktheid of de dag van de ontvangst van het verzoek, tenzij een andere termijn bij collectieve arbeidsovereenkomst of door het arbeidsreglement is bepaald. [1 ...]1
[2 § 2/1. In afwijking van § 2, tweede en derde lid, is de werknemer er [3 tweemaal]3 per kalenderjaar niet toe gehouden een geneeskundig getuigschrift voor te leggen voor de eerste dag van een arbeidsongeschiktheid. In voorkomend geval deelt hij de werkgever onmiddellijk mee op welk adres hij zal verblijven tijdens deze eerste dag van arbeidsongeschiktheid, tenzij dit adres overeenstemt met zijn gewoonlijke verblijfplaats die bij de werkgever gekend is.
De ondernemingen die minder dan 50 werknemers tewerkstellen op 1 januari van het kalenderjaar waarin de arbeidsongeschiktheid zich voordoet, kunnen afwijken van het eerste lid door middel van een collectieve arbeidsovereenkomst of het arbeidsreglement.]2
§ 3. Bovendien mag de werknemer niet weigeren een door de werkgever gemachtigd en betaald arts die voldoet aan de bepalingen van de wet van 13 juni 1999 betreffende de controlegeneeskunde, hierna controlearts genoemd, te ontvangen, noch zich door deze te laten onderzoeken. Behoudens wanneer diegene die het geneeskundig getuigschrift aan de werknemer heeft afgeleverd oordeelt dat zijn gezondheidstoestand hem niet toelaat zich naar een andere plaats te begeven, moet de werknemer zich desgevraagd bij de controlearts aanbieden. De reiskosten van de werknemer zijn ten laste van de werkgever.
[1 Een collectieve arbeidsovereenkomst gesloten hetzij in een paritair comité of subcomité, hetzij buiten een paritair orgaan, of het arbeidsreglement kan een dagdeel bepalen van maximum 4 aaneengesloten uren die zich tussen 7 uur en 20 uur bevinden, gedurende hetwelk de werknemer zich in zijn woonplaats of een aan de werkgever meegedeelde verblijfplaats ter beschikking houdt voor een bezoek van een controlearts.]1
De controlearts gaat na of de werknemer werkelijk arbeidsongeschikt is, verifieert de waarschijnlijke duur van de arbeidsongeschiktheid en, in voorkomend geval, de andere medische gegevens voorzover die noodzakelijk zijn voor de toepassing van de bepalingen van deze wet; alle andere vaststellingen blijven onder het beroepsgeheim.
De controlearts oefent zijn opdracht uit overeenkomstig de bepalingen van artikel 3 van de wet van 13 juni 1999 betreffende de controlegeneeskunde.
[1 § 3/1. De werknemer die :
- in strijd met paragraaf 2, eerste lid, behoudens overmacht, nalaat zijn werkgever onmiddellijk op de hoogte te brengen van zijn arbeidsongeschiktheid of;
- in strijd met paragraaf 2, derde lid, nalaat om het geneeskundig getuigschrift binnen de voorgeschreven termijn voor te leggen of;
- in strijd met paragraaf 3, behoudens wettige reden, zich aan de controle onttrekt,
kan het recht worden ontzegd op het in de artikelen 52, 70, 71 en 112 bedoelde loon voor de dagen van ongeschiktheid die de dag van deze verwittiging, voorlegging of controle voorafgaan.]1
§ 4. De controlearts overhandigt zo spoedig mogelijk, eventueel na raadpleging van diegene die het in § 2 bedoelde geneeskundig getuigschrift heeft afgeleverd, zijn bevindingen schriftelijk aan de werknemer. Indien de werknemer op dat ogenblik kenbaar maakt dat hij niet akkoord gaat met de bevindingen van de controlearts, wordt dit door deze laatste vermeld op voornoemd geschrift. Vanaf de datum van het eerste controleonderzoek waartoe de werknemer werd uitgenodigd of de datum van het eerste huisbezoek van de controlearts, kan aan de werknemer het recht worden ontzegd op het in de artikelen 52, 70, 71, 112, 119.10 en 119.12 bedoelde loon, met uitzondering van de periode van arbeidsongeschiktheid waarover er geen betwisting is.
§ 5. Onverminderd de bevoegdheid van de hoven en rechtbanken worden de geschillen van medische aard welke rijzen tussen de werknemer en de controlearts bij wijze van scheidsrechterlijke procedure beslecht. De beslissing die voortvloeit uit deze scheidsrechterlijke procedure is definitief en bindt de partijen.
Binnen twee werkdagen na de overhandiging van de in § 4 bedoelde bevindingen door de controlearts, kan de meest gerede partij met het oog op het beslechten van het medisch geschil een arts-scheidsrechter aanwijzen die voldoet aan de bepalingen van de wet van 13 juni 1999 betreffende de controlegeneeskunde en voorkomt op de lijst die in uitvoeri
[... 711 characters after]
```

### employment-contracts-act-1978-recopy-2026-12 p-eb5296b83a2b69866f78ab65 (cited by lk-41b4413e-b2e0-4eb6-988c-dd250bb86702, lk-5a9b2e15-d768-4124-95d3-d6ce682831ea)

```text
De arts-scheidsrechter brengt diegene die het geneeskundig getuigschrift heeft afgeleverd en de controlearts op de hoogte van zijn beslissing. De werkgever en de werknemer worden schriftelijk bij een ter post aangetekende brief verwittigd.
§ 6. Onverminderd het bepaalde in § 4, is het recht op het in de artikelen 52, 70, 71, 112, 119.10 en 119.12 bedoelde loon verschuldigd voor de periode dat de werknemer als arbeidsongeschikt werd erkend naar aanleiding van de beslechting van het geschil.
§ 7. De Koning kan na advies van het bevoegd paritair orgaan een scheidsrechterlijke procedure instellen die afwijkt van het bepaalde in § 5.
§ 8. Voor de werkgevers en hun werknemers die niet vallen onder de bepalingen van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, kan de Koning een procedure instellen die afwijkt van het bepaalde in § 2.
----------
(1)<W 2013-12-26/08, art. 61, 080; Inwerkingtreding : 01-01-2014>
(2)<W 2022-10-30/03, art. 2, 107; Inwerkingtreding : 28-11-2022>
(3)<W 2025-12-19/20, art. 33, 118; Inwerkingtreding : 01-01-2026>
```

### employment-contracts-act-1978-recopy-2026-12 p-766175df14c185591d15bd7b (context by lk-41b4413e-b2e0-4eb6-988c-dd250bb86702, lk-5a9b2e15-d768-4124-95d3-d6ce682831ea)

```text
Art. 31/1. [1 § 1. De uitvoering van de arbeidsovereenkomst wordt niet geschorst wanneer de werknemer, die als arbeidsongeschikte werknemer is erkend overeenkomstig artikel 100, § 2, van de wet betreffende de verplichte verzekering voor geneeskundige verzorging en uitkeringen, gecoördineerd op 14 juli 1994, en die de toelating heeft gekregen om het werk te hervatten overeenkomstig deze bepalingen, tijdelijk met akkoord van de werkgever een aangepast of ander werk uitvoert.
§ 2. De arbeidsrelatie die bestond vóór de uitvoering van het aangepast of ander werk wordt op weerlegbare wijze vermoed te zijn behouden, ondanks de uitvoering van het aangepast of ander werk of het sluiten of uitvoeren van de bijlage bedoeld in paragraaf 3.
Tijdens de uitvoering van het aangepast of ander werk behoudt de werknemer alle bij de werkgever verworven voordelen verbonden aan de arbeidsrelatie bedoeld in het eerste lid, behoudens andersluidende bepalingen overeengekomen tussen werkgever en werknemer met toepassing van paragraaf 3.
§ 3. Voor de periode van het uitvoeren van het aangepast of ander werk kunnen de werknemer en de werkgever, als daar reden toe is, een bijlage bij de arbeidsovereenkomst afsluiten die de nadere regels bevat die ze hebben overeengekomen met betrekking tot bijvoorbeeld de volgende punten :
- het volume van het aangepast of ander werk;
- de uurroosters van het aangepast of ander werk;
- de aard van het aangepast of ander werk;
- het loon voor het aangepast of ander werk;
- de duur van de geldigheid van de bijlage.
De bijlage eindigt onmiddellijk wanneer de werknemer niet langer voldoet aan de voorwaarden bepaald bij artikel 100, § 2, van de wet betreffende de verplichte verzekering voor geneeskundige verzorging en uitkeringen, gecoördineerd op 14 juli 1994. Van zodra de werknemer niet meer voldoet aan deze voorwaarden informeert hij zijn werkgever over deze toestand.]1
----------
(1)<Ingevoegd bij W 2016-12-20/03, art. 2, 084; Inwerkingtreding : 09-01-2017>
```

### employment-contracts-act-1978-recopy-2026-12 p-919e14292599ce4d64ae846b (context by lk-4e5334ab-3fe6-4d9b-9f5a-209252f9260a)

```text
Art. 51ter. [1 De Koning bepaalt de vorm en de inhoud van het opleidingsplan bedoeld in de artikelen 49, § 2, tweede lid, 50, vierde lid, en 51, § 3quater, tweede lid, evenals de nadere regelen van de bewaring of de verzending ervan aan de Rijksdienst voor Arbeidsvoorziening.
De Koning bepaalt het type van opleidingen die moeten verleend worden in uitvoering van het opleidingsplan.]1
----------
(1)<Ingevoegd bij W 2012-12-27/06, art. 48, 077; Inwerkingtreding : onbepaald >
```

### employment-contracts-act-1978-recopy-2026-12 p-47cdaeaaee240bbd957b2d1d (cited by lk-4e5334ab-3fe6-4d9b-9f5a-209252f9260a)

```text
Art. 52.§ 1. (In geval van arbeidsongeschiktheid wegens ziekte, andere dan een beroepsziekte, of wegens ongeval, ander dan een arbeidsongeval of een ongeval op de weg naar of van het werk, heeft de werkman ten laste van zijn werkgever recht op zijn normaal loon gedurende een periode van zeven dagen (en op 60 pct. van het gedeelte van dat loon dat de loongrens die in aanmerking komt voor de berekening van de uitkeringen van de ziekte- en invaliditeitsverzekering niet overschrijdt, gedurende de zeven daaropvolgende dagen). <KB465 1986-10-01/30, art. 1, a, 013> <nota: de bepalingen van dit besluit zijn enkel van toepassing op de werknemers die na de inwerkingtreding arbeidsongeschikt zijn geworden : 01-11-1986>
[1 lid 2 opgeheven]1
[1 lid 3 opgeheven]1
[1 lid 4 opgeheven, met oude lid 4 al opgeheven]1
Het recht op loon gaat in wanneer de werkman zonder onderbreking gedurende ten minste één maand in dienst van dezelfde onderneming is gebleven.
Wanneer de werkman die anciënniteit bereikt tijdens (de periode van gewaarborgd loon), kan hij op het eerste lid bedoelde loon aanspraak maken voor de overblijvende dagen. <KB465 1986-10-01/30, art. 1, c, 013> <nota : de bepalingen van dit besluit zijn enkel van toepassing op de werknemers die na de inwerkingtreding arbeidsongeschikt zijn geworden : 01-11-1986>
§ 2. Het in § 1 bedoelde loon is niet opnieuw verschuldigd, wanneer zich een nieuwe arbeidsongeschiktheid voordoet binnen de eerste [7 acht weken]7 die volgen op het einde van de periode van arbeidsongeschiktheid welke aanleiding heeft gegeven tot de uitbetaling van het bij § 1 voorgeschreven loon.
Het in § 1 bedoelde loon is echter verschuldigd:
1° voor het nog te lopen gedeelte van de periode van (veertien) dagen, indien de eerste periode van arbeidsongeschiktheid geen aanleiding heeft gegeven tot de uitbetaling van het bij § 1 voorgeschreven loon gedurende een periode van (veertien) dagen; <KB465 1986-10-01/30, art. 1, d, 013> <nota : de bepalingen van dit besluit zijn enkel van toepassing op de werknemers die na de inwerkingtreding arbeidsongeschikt zijn geworden : 01-11-1986>
2° wanneer de werkman door middel van een geneeskundig getuigschrift bewijst dat deze nieuwe arbeidsongeschiktheid te wijten is aan een andere ziekte of aan een ander ongeval.
§ 3. Het in § 1 bedoelde loon is niet verschuldigd aan de werkman :
1° die een ongeval heeft opgelopen naar aanleiding van een lichaamsoefening uitgevoerd tijdens een sportcompetitie of -exhibitie waarvoor de inrichter toegangsgeld ontvangt en waarvoor de deelnemers in om het even welke vorm een loon ontvangen;
2° wiens arbeidsongeschiktheid voortspruit uit een door hem gepleegde zware fout.
§ 4. De werkgever kan tegen derden die aansprakelijk zijn voor het in § 1 bedoelde ongeval, een rechtsvordering instellen tot terugbetaling van het loon dat aan het slachtoffer werd betaald en van de sociale bijdragen waartoe de werkgever door de wet of door een individuele of collectieve arbeidsovereenkomst is gehouden.
[2 § 5. In afwijking van de voorgaande paragrafen, is [8 tijdens de periode van uitvoering]8 van een aangepast of ander werk met toepassing van artikel 100, § 2, van de wet betreffende de verplichte verzekering voor geneeskundige verzorging en uitkeringen, gecoördineerd op 14 juli 1994, geen loon ten laste van de werkgever in geval van arbeidsongeschiktheid wegens een ziekte, andere dan een beroepsziekte, die is opgetreden tijdens deze periode, of wegens een ongeval dat geen arbeidsongeval is of een ongeval op de weg naar of van het werk, dat is opgetreden tijdens dezelfde periode.]2
[3 § 6. In geval de arbeidsongeschiktheid aansluit op de afwezigheid wegens het overlijden van de echtgenoot of echtgenote of samenwonende partner, van een kind van de werknemer of van zijn echtgeno(o)t(e) of samenwonende partner, worden de dagen van afwezigheid die op grond van artikel 2, 5°, van het koninklijk besluit van 28 augustus 1963 betreffende het behoud van het normaal loon van werknemers voor afwezigheidsdagen ter gelegenheid van familiegebeurtenissen of voor de vervulling van staatsburgerlijke verplichtingen of van burgerlijke opdrachten worden toegekend, vanaf de vierde dag aangerekend op de periode van het gewaarborgd loon zoals bepaald in dit artikel, op voorwaarde dat deze vierde dag aansluit op een derde dag afwezigheid toegestaan op grond van artikel 2, 5°, van het voormelde koninklijk besluit.]3
[6 Met betrekking tot de werknemers die niet onder het toepassingsgebied vallen van het voormelde koninklijk besluit, bepaalt de Koning de aanrekening op de periode van het gewaarborgd loon, alsook de nadere regelen van de betrokken aanrekening. De aanrekening mag niet minder voordelig zijn dan deze bedoeld in het eerste lid.]6
[4 § 7. In afwijking van de voorgaande paragrafen heeft de werkman die wordt tewerkgesteld in toepassing van artikel 17, § 1, eerste lid, 1° en 3° tot 7°, van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en met naleving van alle voorwaarden bepaald in artikel 17 van voormeld koninklijk besluit van 28 november 1969, geen recht op loon verschuldigd in geval van arbeidsongeschiktheid wegens een ziekte, andere dan een beroepsziekte, of wegens een ongeval, dat geen arbeidsongeval is of een ongeval op de weg naar of van het werk, tenzij dit loon wordt voorzien door een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst.]4
----------
(1)<W 2013-12-26/08, art. 62, 080; Inwerkingtreding : 01-01-2014>
```

### employment-contracts-act-1978-recopy-2026-12 p-c36be5b4828df968126626c8 (cited by lk-4e5334ab-3fe6-4d9b-9f5a-209252f9260a)

```text
(2)<W 2016-12-20/03, art. 4, 084; Inwerkingtreding : 09-01-2017>
(3)<W 2021-06-27/18, art. 6, 100; Inwerkingtreding : 25-07-2021>
(4)<W 2022-03-17/11, art. 5, 102; Inwerkingtreding : 01-01-2022>
(5)<W 2022-10-30/03, art. 4, 107; Inwerkingtreding : 28-11-2022>
(6)<W 2022-11-28/01, art. 1, 109; Inwerkingtreding : 01-03-2023>
(7)<W 2025-12-19/20, art. 37, 118; Inwerkingtreding : 01-01-2026>
(8)<W 2025-12-19/20, art. 40, 118; Inwerkingtreding : 01-01-2026>
```

### employment-contracts-act-1978-recopy-2026-12 p-cf00da17e5ab15ff1222d893 (context by lk-4e5334ab-3fe6-4d9b-9f5a-209252f9260a)

```text
Art. 73.§ 1. In geval van arbeidsongeschiktheid wegens ziekte, ander dan een beroepsziekte, of wegens ongeval, ander dan arbeidsongeval of een ongeval op de weg naar of van het werk, is het in de artikelen 70 en 71 bedoelde loon niet opnieuw verschuldigd als een nieuwe arbeidsongeschiktheid zich voordoet in de eerste [1 acht weken]1 na het einde van een periode van arbeidsongeschiktheid waarvoor het in de artikelen 70 en 71 bedoelde loon wordt betaald.
Het in de artikelen 70 en 71 bedoelde loon is echter verschuldigd :
1° voor het nog te lopen gedeelte van de periode van dertig of (veertien) dagen, als de eerste periode van arbeidsongeschiktheid geen aanleiding gaf tot betaling van het in de artikelen 70 en 71 bedoelde loon tijdens de periode van dertig of (veertien) dagen; <KB465 1986-10-01/30, art. 4, 013> <nota : de bepalingen van dit besluit zijn enkel van toepassing op de werknemers die na de inwerkingtreding arbeidsongeschikt zijn geworden : 01-11-1986>
2° als de bediende een geneeskundig getuigschrift overlegt waaruit blijkt dat de nieuwe arbeidsongeschiktheid aan een andere ziekte of een ander ongeval is te wijten.
§ 2. In geval van arbeidsongeschiktheid wegens ziekte ander dan een beroepsziekte, of wegens ongeval, ander dan een arbeidsongeval of een ongeval op de weg naar of van het werk, is het in de artikelen 70 en 71 bedoelde loon niet verschuldigd aan de bediende :
a) die een ongeval heeft opgelopen naar aanleiding van een lichaamsoefening uitgevoerd tijdens een sportcompetitie of -exhibitie waarvoor de inrichter toegangsgeld ontvangt en waarvoor de deelnemers in om het even welke vorm een loon ontvangen;
b) wiens arbeidsongeschiktheid voortspruit uit een door hem gepleegde zware fout.
----------
(1)<W 2025-12-19/20, art. 38, 118; Inwerkingtreding : 01-01-2026>
```

### employment-contracts-act-1978-recopy-2026-12 p-4929ab6f3cc6f96fe9876bd5 (cited by lk-4e5334ab-3fe6-4d9b-9f5a-209252f9260a)

```text
Art. 73/1.[1 In afwijking van de voorgaande bepalingen van dit hoofdstuk is [3 tijdens de periode van uitvoering]3 van een aangepast of ander werk met toepassing van artikel 100, § 2, van de wet betreffende de verplichte verzekering voor geneeskundige verzorging en uitkeringen, gecoördineerd op 14 juli 1994, geen loon ten laste van de werkgever in geval van arbeidsongeschiktheid wegens een ziekte die geen beroepsziekte is, die is opgetreden tijdens deze periode, of wegens een ongeval dat geen arbeidsongeval is of een ongeval op de weg naar of van het werk, dat is opgetreden tijdens dezelfde periode.]1
----------
(1)<Ingevoegd bij W 2016-12-20/03, art. 5, 084; Inwerkingtreding : 09-01-2017>
(2)<W 2022-10-30/03, art. 5, 107; Inwerkingtreding : 28-11-2022>
(3)<W 2025-12-19/20, art. 41, 118; Inwerkingtreding : 01-01-2026>
```

### employment-contracts-act-1978-recopy-2026-12 p-5fb8367692d17969307336fd (context by lk-4e5334ab-3fe6-4d9b-9f5a-209252f9260a)

```text
Art. 74. In geval van arbeidsongeschiktheid wegens een arbeidsongeval, een ongeval op de weg naar of van het werk, of een beroepsziekte gelden de bepalingen van artikel 54, § 2, eerste en tweede lid, voor het loon waarop de bediende als bedoeld in artikel 70, recht heeft.
```

### employment-contracts-act-1978-recopy-2026-12 p-b64de2e2abb64cbfdcdd3d87 (context by lk-4e5334ab-3fe6-4d9b-9f5a-209252f9260a)

```text
Art. 53. De Koning kan, na advies van het bevoegde paritair comité en bij een in Ministerraad overlegd besluit :
1° de anciënniteit, bepaald bij artikel 52, § 1, laatste lid, wijzigen;
2° de voorwaarde van anciënniteit in de onderneming door andere voorwaarden vervangen;
3° bijkomende voorwaarden buiten die gesteld in de artikelen 31 en 52 opleggen.
Het paritair comité deelt zijn advies mede binnen twee maanden na verzoek daartoe; na het verstrijken van deze termijn mag een beslissing worden genomen.
```

### incapacity-return-to-work-act-2025-12-19 p-f010ae2b81cece2aed969ff9 (context by lk-4e5334ab-3fe6-4d9b-9f5a-209252f9260a)

```text
Art. 39. De artikelen 37 en 38 treden in werking op 1 januari 2026 en zijn van toepassing op de arbeidsongeschiktheden die zich voordoen vanaf deze datum.
Afdeling 5. - Gewaarborgd loon - neutralisatie
```

### incapacity-return-to-work-act-2025-12-19 p-77ef0f9480dc152ee49523b6 (cited by lk-4e5334ab-3fe6-4d9b-9f5a-209252f9260a)

```text
Art. 40. In artikel 52, § 5, van dezelfde wet, ingevoegd bij de wet van 20 december 2016 en gewijzigd bij de wet van 30 oktober 2022, worden de woorden "tijdens een periode van twintig weken vanaf de aanvang van de uitvoering" vervangen door de woorden "tijdens de periode van uitvoering".
```

### incapacity-return-to-work-act-2025-12-19 p-d82f105ea780fdf6e9f32c62 (cited by lk-4e5334ab-3fe6-4d9b-9f5a-209252f9260a)

```text
Art. 41. In artikel 73/1 van dezelfde wet, ingevoegd bij de wet van 20 december 2016 en gewijzigd bij de wet van 30 oktober 2022, worden de woorden "tijdens een periode van twintig weken vanaf de aanvang van de uitvoering" vervangen door de woorden "tijdens de periode van uitvoering".
```

### incapacity-return-to-work-act-2025-12-19 p-8ee9ab378bd83844d113fcc7 (cited by lk-4e5334ab-3fe6-4d9b-9f5a-209252f9260a)

```text
Art. 42. De artikelen 40 et 41 treden in werking op 1 januari 2026 en zijn van toepassing op de arbeidsongeschiktheden die zich voordoen vanaf deze datum.
HOOFDSTUK 2. - Wijziging van het Sociaal Strafwetboek
```

### incapacity-return-to-work-act-2025-12-19 p-92c7e7c522d99bf1941b0b62 (context by lk-4e5334ab-3fe6-4d9b-9f5a-209252f9260a)

```text
Art. 43. In artikel 127, eerste lid, van het Sociaal Strafwetboek worden de woorden "Onverminderd de bepalingen van de artikelen 119 tot 126 en 128 tot 133" vervangen door de woorden "Onverminderd de bepalingen van de artikelen 119 tot 126, 127/1 en 128 tot 133".
```

### employment-contracts-act-1978-recopy-2026-12 p-1087d9b13835873bdda46fce (cited by lk-5a9b2e15-d768-4124-95d3-d6ce682831ea)

```text
Art. 31/2. [1 Wanneer een arbeidsongeschiktheid wegens ziekte of ongeval zich voordoet tijdens een periode van jaarlijkse vakantie, brengt de werknemer zijn werkgever onmiddellijk op de hoogte van zijn verblijfsadres indien hij zich niet op zijn thuisadres bevindt en legt hij, in afwijking van artikel 31, § 2, tweede lid, en § 2/1, steeds een geneeskundig getuigschrift voor aan de werkgever. Het geneeskundig getuigschrift maakt melding van de arbeidsongeschiktheid, alsmede van de waarschijnlijke duur ervan, en of de werknemer zich met het oog op de controle al dan niet naar een andere plaats mag begeven. In geval van overmacht maakt de werknemer het geneeskundig getuigschrift over binnen een redelijke termijn.
Voor de dagen van arbeidsongeschiktheid die samenvallen met een periode van jaarlijkse vakantie als bedoeld in het eerste lid, heeft de werknemer ten laste van zijn werkgever recht op zijn normale loon overeenkomstig de artikelen 52, 70, 71 en 112.
Uiterlijk op het moment dat hij het geneeskundig getuigschrift bedoeld in het eerste lid voorlegt overeenkomstig artikel 31, § 2, derde lid, deelt de werknemer die gebruik wenst te maken van zijn recht op behoud van zijn vakantiedagen vanaf het einde van de periode van arbeidsongeschiktheid, deze vraag aan de werkgever mee, onverminderd zijn recht op behoud van zijn vakantiedagen die samenvallen met deze arbeidsongeschiktheid, zoals bepaald in het koninklijk besluit van 30 maart 1967 tot bepaling van de algemene uitvoeringsmodaliteiten van de wetten betreffende de jaarlijkse vakantie van de werknemers.
De Koning kan, na advies van de Nationale Arbeidsraad, een specifiek model van geneeskundig getuigschrift vaststellen voor de arbeidsongeschiktheid die zich voordoet tijdens een periode van jaarlijkse vakantie. Het gebruik van dit specifiek model van geneeskundig getuigschrift is facultatief.]1
----------
(1)<Ingevoegd bij W 2023-07-17/08, art. 2, 114; Inwerkingtreding : 01-01-2024>
HOOFDSTUK IV. - Einde van de overeenkomst.
```

### employment-contracts-act-1978-recopy-2026-12 p-67b075ce9ed54cdccace3661 (context by lk-5a9b2e15-d768-4124-95d3-d6ce682831ea)

```text
Art. 32. Behoudens de algemene wijzen waarop de verbintenissen te niet gaan, nemen de verbintenissen voortspruitende uit de door deze wet geregelde overeenkomsten een einde :
1° door afloop van de termijn;
2° door voltooiing van het werk, waarvoor de overeenkomst werd gesloten;
3° door de wil van een der partijen, wanneer de overeenkomst voor onbepaalde tijd werd gesloten, of ingeval een dringende reden tot beëindiging voorhanden is;
4° door de dood van de werknemer;
5° door overmacht.
```

### normal-wage-economic-unemployment-royal-decree-1999-05-03 p-6c6b76ed41ce718d7db95f45 (context by lk-9e084cd6-adbe-47bd-971f-faa71e0311ae)

```text
Tekst
```

### normal-wage-economic-unemployment-royal-decree-1999-05-03 p-72bb3360559ae8b088937b7e (cited by lk-9e084cd6-adbe-47bd-971f-faa71e0311ae)

```text
Artikel 1. Voor de toepassing van artikel 51, § 7, derde en vierde lid van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, dient onder normaal loon te worden verstaan :
- tijdens een periode van zeven dagen vanaf de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst krachtens artikel 51 van de wet van 3 juli 1978, het normaal loon in de zin van artikel 56 van dezelfde wet;
- in de daaropvolgende periode, voor de dagen tijdens welke de uitvoering van de overeenkomst krachtens artikel 51 van de wet van 3 juli 1978 werkelijk geschorst is, het normaal loon in de zin van artikel 56 van dezelfde wet, met een maximum gelijk aan de grens tot beloop waarvan het loon in aanmerking wordt genomen voor de berekening van de werkloosheidsuitkeringen.
```

### normal-wage-economic-unemployment-royal-decree-1999-05-03 p-1987e33ea5989f40f4481755 (cited by lk-9e084cd6-adbe-47bd-971f-faa71e0311ae)

```text
Art. 2. De werkgever die zich niet gedraagt naar de in artikel 51, § 7, eerste en derde lid van de wet van 3 juli 1978 bedoelde bepalingen, is gehouden aan de werkman :
- tijdens een periode van zeven dagen vanaf de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst krachtens artikel 51 van de wet van 3 juli 1978, het normaal loon in de zin van artikel 56 van dezelfde wet te betalen;
- in de daaropvolgende periode van zeven dagen, voor de dagen tijdens welke de uitvoering van de overeenkomst krachtens artikel 51 van de wet van 3 juli 1978 werkelijk geschorst is, het normaal loon in de zin van artikel 56 van dezelfde wet te betalen;
- in de daaropvolgende periode, voor de dagen tijdens welke de uitvoering van de overeenkomst krachtens artikel 51 van de wet van 3 juli 1978 werkelijk geschorst is, zijn normaal loon in de zin van artikel 56 van dezelfde wet te betalen, met een maximum gelijk aan de grens tot beloop waarvan het loon in aanmerking wordt genomen voor de berekening van de werkloosheidsuitkeringen.
```

### normal-wage-economic-unemployment-royal-decree-1999-05-03 p-ad04da36f1ab1ed76026bcbd (context by lk-9e084cd6-adbe-47bd-971f-faa71e0311ae)

```text
Art. 4. Onze Minister van Tewerkstelling en Arbeid is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 3 mei 1999.
ALBERT
Van Koningswege :
De Minister van Tewerkstelling en Arbeid,
Mevr. M. SMET
```

### normal-wage-economic-unemployment-royal-decree-1999-05-03 p-7efe7040072c97d8690e0a87 (cited by lk-9e084cd6-adbe-47bd-971f-faa71e0311ae)

```text
Aanhef
ALBERT II, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, inzonderheid op artikel 51, § 7, derde en vierde lid, ingevoegd door de wet van 26 maart 1999;
Gelet op de wetten op de Raad van State, gecoördineerd op 12 januari 1973, inzonderheid op artikel 3, § 1, vervangen door de wet van 4 juli 1989 en gewijzigd bij de wet van 4 augustus 1996;
Gelet op de dringende noodzakelijkheid;
Overwegende dat het noodzakelijk is de werkgevers en de werknemers die zij tewerkstellen onverwijld op de hoogte te brengen van wat, voor de toepassing van artikel 51, § 7, derde en vierde lid van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, onder normaal loon moet worden verstaan;
Op de voordracht van Onze Minister van Tewerkstelling en Arbeid,
Hebben Wij besloten en besluiten Wij :
```

### normal-wage-economic-unemployment-royal-decree-1999-05-03 p-3f335ebb50353caef4f52e16 (context by lk-9e084cd6-adbe-47bd-971f-faa71e0311ae)

```text
Links
https://www.ejustice.just.fgov.be/eli/besluit/1999/05/03/1999012341/justel Link kopiëren
Beeld van de officiële publicatie
```

### normal-wage-economic-unemployment-royal-decree-1999-05-03 p-efe0fea9da9f85170e17e22f (cited by lk-9e084cd6-adbe-47bd-971f-faa71e0311ae)

```text
Art. 3. Dit besluit treedt in werking op 1 oktober 1999.
```

### employment-contracts-act-1978-recopy-2026-12 p-6ec5aac7c38660c45f086607 (cited by lk-9e084cd6-adbe-47bd-971f-faa71e0311ae; excerpt; retrieve the complete passage with source.passages)

```text
[... 2908 characters before]
an de arbeidsovereenkomst. Dit is eveneens het geval wanneer de regeling wordt beheerst door een koninklijk besluit genomen met toepassing van § 1.) ((De Koning kan, na advies van het Beheerscomité van het Fonds tot vergoeding van de ingeval van sluiting van ondernemingen ontslagen werknemers en van de Nationale Arbeidsraad, een maximumtermijn vastleggen voor deze regeling van gedeeltelijke arbeid.)) <W 1990-12-29/30, art. 147, 021; Inwerkingtreding : 1991-01-19> <W 1992-06-26/30, art. 99, 028; Inwerkingtreding : 10-07-1992>
Wanneer de in §§ 1 en 2 bedoelde regeling van gedeeltelijke arbeid ten minste drie arbeidsdagen per week of één arbeidsweek per twee weken omvat, kan zij worden ingevoerd voor een duur die drie maanden kan overschrijden.
(§ 3bis. De Koning kan bepalen wat voor de toepassing van dit artikel en de uitvoeringsbesluiten ervan onder het opnieuw invoeren gedurende een volledige arbeidsweek van de regeling van volledige arbeid, wordt verstaan.) <W 1989-12-22/31, art. 151, 019; Inwerkingtreding : 09-01-1990>
(§ 3ter. Na advies van het Beheerscomité van het Fonds tot vergoeding van de ingeval van sluiting van ondernemingen ontslagen werknemers en van de Nationale Arbeidsraad, kan de Koning, per jaar, de duur beperken van de periodes van volledige schorsing van de uitvoering van de arbeidsovereenkomst en van de regelingen van gedeeltelijke arbeid, geregeld door of krachtens dit artikel.) <W 1992-06-26/30, art. 99, 028; Inwerkingtreding : 10-07-1992>
(§ 3quater. [3 De werkgever is verplicht de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst, krachtens dit artikel, in elke kalendermaand onmiddellijk op elektronische wijze mee te delen aan de Rijksdienst voor Arbeidsvoorziening. De Koning bepaalt de nadere regels betreffende deze mededeling. Hij bepaalt eveneens de voorwaarden waaronder de elektronische mededeling vervangen kan worden door een mededeling bij een ter post aangetekende brief of door een faxbericht verzonden aan het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening van de plaats waar de onderneming gevestigd is.]3
[4 De werkgever duidt in deze mededeling aan of hij al dan niet over een opleidingsplan bedoeld in artikel 51ter beschikt.]4
De werkgever wordt van deze mededeling vrijgesteld indien gedurende de kalendermaand voor de betrokken werknemer reeds mededeling werd gedaan met toepassing [3 van artikel 49, § 2, eerste lid, of]3 van artikel 50, derde lid.) <W 1999-03-26/30, art. 125, 042; Inwerkingtreding : 01-01-1999>
§ 4. [5 ...]5
§ 5. Telkens als de werkgever het oorspronkelijk voorziene aantal werkloosheidsdagen verhoogt of van een regeling van gedeeltelijke arbeid overgaat naar een volledige schorsing van de uitvoering van de overeenkomst, is hij verplicht de bepalingen van §§ 1 of 2 van dit artikel na te leven.
§ 5bis. [2 ...]2.
§ 6. Voor de berekening van de duur van de volledige schorsing van de uitvoering van de overeenkomst of van de regeling van gedeeltelijke arbeid, wordt er rekening gehouden met de duur welke door de werkgever in zijn kennisgeving wordt aangeduid.
De werkgever mag nochtans aan de uitwerking van zijn kennisgeving een einde maken, indien hij hiervan door aanplakking of individuele kennisgeving aan de werklieden mededeling doet, en indien hij ten minste zeven dagen vóór het verstrijken van de bij of krachtens § 1, § 2, eerste lid en § 3, eerste lid, bepaalde periodes de regeling van volledige arbeid opnieuw invoert. Mededeling van de aanplakking of van de individuele kennisgeving moet in de bij (§ 2, vijfde lid), bepaalde vormen aan de Rijksdienst voor Arbeidsvoorziening worden gezonden. <W 2001-12-30/30, art. 71, 050; Inwerkingtreding : 18-11-2002>
§ 7. De werkgever die zich niet gedraagt naar de bepalingen van §§ 1, 2 en 5 betreffende de formaliteiten van kennisgeving, is gehouden aan de werkman zijn normaal loon te betalen tijdens een periode van zeven dagen vanaf de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst.
De werkgever die zich niet gedraagt naar de bepalingen waarbij de duur wordt beperkt van volledige schorsing van de uitvoering van de overeenkomst of van de regeling van gedeeltelijke arbeid, vastgesteld bij of ter uitvoering van § 1, § 2, eerste lid, en § 3, eerste lid, of door de werkgever ter kennis gebracht, is verplicht het normaal loon aan de werkman te betalen gedurende de periode die deze grenzen te buiten gaat.
```

### employment-contracts-act-1978-recopy-2026-12 p-12f1f784d99167a8ef655d55 (cited by lk-9e084cd6-adbe-47bd-971f-faa71e0311ae)

```text
(De werkgever die zich niet gedraagt naar de bepalingen van § 3quater is verplicht aan de werkman zijn normaal loon te betalen voor de dagen tijdens welke de uitvoering van de overeenkomst krachtens dit artikel werkelijk geschorst is. Leeft de werkgever de in § 3quater bedoelde verplichtingen laattijdig na, dan geldt de verplichting om het loon te betalen enkel gedurende de periode voorafgaand aan de mededeling. Voor de toepassing van dit lid bepaalt de Koning wat dient te worden verstaan onder normaal loon.
De werkgever die zich niet gedraagt naar de in het eerste en het derde lid bedoelde bepalingen, is gehouden aan de werkman zijn normaal loon te betalen tijdens een periode van zeven dagen vanaf de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst; hij is tevens gehouden aan de werkman, in de daaropvolgende periode, voor de dagen tijdens welke de uitvoering van de overeenkomst krachtens dit artikel werkelijk geschorst is, een normaal loon te betalen waarvan de Koning het bedrag bepaalt. Leeft de werkgever de in het derde lid bedoelde verplichtingen laattijdig na, dan geldt de verplichting om het loon te betalen enkel gedurende de periode voorafgaand aan de mededeling.) <W 1999-03-26/30, art. 125, 042; Inwerkingtreding : 01-01-1999>
[1 § 8. De werkman heeft recht op een supplement bovenop de werkloosheidsuitkeringen wegens schorsing van de uitvoering van zijn overeenkomst, voor elke dag waarop hij niet heeft gewerkt in toepassing van dit artikel.
Het minimumbedrag van het supplement wordt bepaald op 2 euro per dag waarop hij niet heeft gewerkt in toepassing van dit artikel.
De werkgever is ertoe gehouden dit supplement te betalen, tenzij de betaling daarvan door een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst ten laste wordt gelegd van het Fonds voor Bestaanszekerheid.
De Koning kan, bij een in Ministerraad overlegd besluit, het minimumbedrag van het supplement bedoeld in het tweede lid verhogen.
Dit supplement is eveneens verschuldigd in geval van toepassing van artikel 49 en artikel 50.]1
[4De werkgever moet aan de werkman minstens het dubbele betalen van het minimumbedrag van het supplement bedoeld in het tweede en het vijfde lid voor elke werkloosheidsdag in toepassing van de artikelen 49, 50 of dit artikel tijdens de welke de werkman geen recht heeft gehad uit hoofde van de werkgever op de in artikel 51ter, tweede lid, bedoelde opleiding]4
----------
(1)<W 2011-04-12/05, art. 9, 071; Inwerkingtreding : 01-01-2012>
(2)<W 2011-07-04/03, art. 7, 073; Inwerkingtreding : 01-10-2011>
(3)<W 2012-06-22/02, art. 12, 076; Inwerkingtreding : Inwerkingtreding : 01-10-2012 (zie KB 2012-09-20/23, art. 7, 1°)>
(4)<W 2012-12-27/06, art. 47, 077; Inwerkingtreding : onbepaald >
(5)<W 2013-12-26/08, art. 30, 080; Inwerkingtreding : 01-01-2014>
(6)<W 2018-01-15/02, art. 9, 086; Inwerkingtreding : 15-02-2018>
```

### employment-contracts-act-1978-recopy-2026-12 p-1c7ab48c45bf2c17af9af3d6 (context by lk-9e084cd6-adbe-47bd-971f-faa71e0311ae)

```text
Art. 51bis. <KB225 1983-12-07/32, art. 16, 005> De uitvoering van de arbeidsovereenkomst kan bij toepassing van de artikelen 49, 50 en 51 maar worden geschorst, wanneer de werknemer al zijn volledige dagen inhaalrust waarop hij recht heeft ingevolge de artikelen 16 en 26bis van de Arbeidswet van 16 maart 1971 (, de artikelen 7, § 3 en 8, § 3 van de wet van 14 december 2000 tot vaststelling van sommige aspecten van de organisatie van de arbeidstijd in de openbare sector) en artikel 11 van de wet van 4 januari 1974 betreffende de feestdagen reeds heeft toegekend gekregen. <W 2003-04-22/40, art. 3, 056; Inwerkingtreding : 13-05-2003>
(De in het eerste lid bedoelde schorsing moet eveneens worden verdaagd zolang, in geval van toepassing van artikel 20bis van de arbeidswet van 16 maart 1971, de prestaties van de werknemer de gemiddelde wekelijkse arbeidsduur over de periode die de schorsing van de uitvoering van de arbeidsovereenkomst voorafgaat, overschrijden.
De werkgever mag volledige rustdagen toekennen om deze gemiddelde wekelijkse arbeidsduur na te leven.) <W 1985-01-22/30, art. 61, 009>
```

### employment-contracts-act-1978-recopy-2026-12 p-98724888ed0aa3d04568cd3d (context by lk-9e084cd6-adbe-47bd-971f-faa71e0311ae)

```text
Art. 51.§ 1. (Op advies van het paritair comité of van de Nationale Arbeidsraad, kan de Koning de voorwaarden bepalen waaronder bij gebrek aan werk wegens economische oorzaken, de uitvoering van de overeenkomst geheel wordt geschorst of een regeling van gedeeltelijke arbeid wordt ingevoerd.
Het koninklijk besluit vermeldt :
1° de wijze waarop en de termijn waarbinnen de nieuwe arbeidsregeling wordt ter kennis gebracht;
2° de duur van de nieuwe regeling;
3° het maximum aantal werkloosheidsdagen.
[2 Mededeling van de aanplakking of van de individuele kennisgeving moet de dag zelf van de aanplakking of van de individuele kennisgeving door de werkgever op elektronische wijze worden meegedeeld aan de Rijksdienst voor Arbeidsvoorziening. De Koning bepaalt de nadere regelen betreffende deze mededeling. Hij bepaalt eveneens de voorwaarden waaronder de elektronische mededeling vervangen kan worden door een mededeling bij een ter post aangetekende brief, verzonden aan het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening van de plaats waar de onderneming gevestigd is.]2.
De Koning kan, na advies van het Beheerscomité van het Fonds tot vergoeding van de in geval van sluiting van ondernemingen ontslagen werknemers en de Nationale Arbeidsraad, de minimale termijn bepalen waarbinnen de nieuwe arbeidsregeling wordt ter kennis gebracht.
[2 De in het tweede lid, 1°, bedoelde kennisgeving en de in het derde lid bedoelde mededeling vermelden :
1° de datum waarop de volledige schorsing van de uitvoering van de overeenkomst of de regeling van gedeeltelijke arbeid zal ingaan en de datum waarop die schorsing of die regeling een einde zal nemen;
2° de data waarop de werklieden werkloos zullen zijn. De in het derde lid bedoelde mededeling aan de Rijksdienst voor Arbeidsvoorziening bevat evenwel slechts de voorziene regeling inzake schorsing van de uitvoering van de arbeidsovereenkomst.]2
[2 De in het derde lid bedoelde mededeling vermeldt daarenboven :
1° de economische redenen die de volledige schorsing van de uitvoering van de overeenkomst of het instellen van een regeling van gedeeltelijke arbeid rechtvaardigen;
2° hetzij de naam, de voornamen en het identificatienummer van de sociale zekerheid van de werkloos gestelde werklieden, hetzij de afdeling(en) van de onderneming waar de arbeid wordt geschorst;]2) <W 2001-12-30/30, art. 71, 050; Inwerkingtreding : 18-11-2002>
[6 3° De verbintenis van de werkgever om de bepalingen van artikel 30quinquies, tweede lid, na te leven.]6
§ 2. Bij ontstentenis van de bij § 1 getroffen regeling kan bij gebrek aan werk wegens economische oorzaken de uitvoering van de overeenkomst ten hoogste vier weken geheel worden geschorst of kan een regeling van gedeeltelijke arbeid worden ingevoerd. Wanneer de volledige schorsing van de uitvoering van de overeenkomst de maximumduur van vier weken heeft bereikt, moet de werkgever gedurende een volledige arbeidsweek de regeling van volledige arbeid opnieuw invoeren, alvorens een nieuwe volledige schorsing of een regeling van gedeeltelijke arbeid kan ingaan.
Van de in het eerste lid geboden mogelijkheid mag enkel gebruik worden gemaakt, mits kennisgeving wordt gedaan door aanplakking op een goed zichtbare plaats in de lokalen van de onderneming, ten minste zeven dagen vooraf, de dag van aanplakking niet inbegrepen.
[2 De kennisgeving moet vermelden :
1° hetzij de naam, de voornamen en het identificatienummer van de sociale zekerheid van de werkloos gestelde werklieden, hetzij de afdeling(en) van de onderneming waar de arbeid wordt geschorst;
2° het aantal werkloosheidsdagen en de data waarop elke werkman werkloos zal zijn; de in het vijfde lid bedoelde mededeling aan de Rijksdienst voor Arbeidsvoorziening bevat evenwel slechts de voorziene regeling inzake schorsing van de uitvoering van de arbeidsovereenkomst;
3° de datum waarop de volledige schorsing van de uitvoering van de overeenkomst of de regeling van gedeeltelijke arbeid zal ingaan, en de datum waarop die schorsing of die regeling een einde zal nemen;]2
```

### employment-contracts-act-1978-recopy-2026-12 p-c9d6654cfd0e261e05ff81ee (context by lk-9e084cd6-adbe-47bd-971f-faa71e0311ae)

```text
Art. 55. <W 1989-12-22/31, art. 241, 019; Inwerkingtreding : 09-01-1990> Zo de werkster buiten de periodes van verlof of van arbeidsonderbreking vastgesteld bij artikel 39 van de arbeidswet van 16 maart 1971 arbeidsongeschikt is ten gevolge van zwangerschap of bevalling, zijn de bepalingen van artikel 52 van toepassing.
```

### employment-contracts-act-1978-recopy-2026-12 p-cf9fc511be76eb0ee0e5b67f (cited by lk-9e084cd6-adbe-47bd-971f-faa71e0311ae)

```text
Art. 56.Tijdens de periodes en verloven, vastgesteld bij (de bepalingen van de artikelen 28, 2°bis, 30, 30ter, [1 30sexies,]1 49, 51, 52, 54 en 55) heeft de werkman enkel recht op het normale loon voor de dagen van gewone activiteit waarvoor hij aanspraak had kunnen maken op loon, indien hij niet in de onmogelijkheid had verkeerd om te werken. <W 2004-07-09/30, art. 294, 058; Inwerkingtreding : 25-07-2004>
(De Koning kan op advies van de Nationale Arbeidsraad afwijken van de regel voorzien in het eerste lid.) <W 1993-06-10/32, art. 14, 029; Inwerkingtreding : 10-07-1993>
Het normale loon wordt berekend volgens de wetgeving op de feestdagen.
De Koning kan, na advies van het bevoegde paritair comité of van de Nationale Arbeidsraad, een andere wijze van berekening van het normale loon vaststellen.
----------
(1)<W 2018-09-06/12, art. 3/1, 092; Inwerkingtreding : 01-01-2019>
```

### employment-contracts-act-1978-recopy-2026-12 p-3019e10605dd5c7789217332 (context by lk-9e084cd6-adbe-47bd-971f-faa71e0311ae)

```text
Art. 57.In de bedrijfstakken waar een fonds voor bestaanszekerheid bestaat, is de werkgever geheel of gedeeltelijk ontslagen van de verplichtingen betreffende het behoud van het loon, (zoals bepaald bij [2 of krachtens]2 de artikelen 27, [1 ...]1 30, [2 30ter, 30sexies]2, 49 tot 52, 54 en 55), voor zover bij een collectieve arbeidsovereenkomst, door de Koning algemeen verbindend verklaard, het Fonds voor bestaanszekerheid met die verplichting wordt belast. <W 2004-07-09/30, art. 295, 058; Inwerkingtreding : 25-07-2004>
----------
(1)<W 2013-12-26/08, art. 31, 080; Inwerkingtreding : 01-01-2014>
(2)<W 2022-10-07/08, art. 11, 104; Inwerkingtreding : 10-11-2022>
HOOFDSTUK III. - Einde van de overeenkomst.
Afdeling 1. - [1 ...]1
----------
(1)<W 2013-12-26/08, art. 32, 080; Inwerkingtreding : 01-01-2014>
```

### rva-infosheet-t66-temporary-unemployment-benefit-amount p-4d16087473c60ef80c6e9091 (context by lk-9e084cd6-adbe-47bd-971f-faa71e0311ae)

```text
Inhoud van deze pagina
T66
Laatste update : 1.09.2026
```

### rva-infosheet-t66-temporary-unemployment-benefit-amount p-96f2fd1f660ca49c6a139648 (cited by lk-9e084cd6-adbe-47bd-971f-faa71e0311ae)

```text
Op welk loon wordt uw uitkering berekend?
Indien u een voltijdse werknemer bent, een deeltijdse werknemer gelijkgesteld met een voltijdse of een vrijwillig deeltijdse werknemer wordt er rekening gehouden met het laatst verdiende loon tijdens de lopende arbeidscyclus. Het loon dat in aanmerking genomen wordt is evenwel geplafonneerd: er wordt rekening gehouden met een bedrag van hoogstens 3571,18 euro per maand (bedrag geïndexeerd op 01.09.2026). Indien u meer verdient, zal uw uitkering berekend worden op dit begrensd loon.
Indien u op het ogenblik van de werkhervatting minstens 45 jaar was, kunt u kiezen tussen de meest voordelige uitkering (berekend op basis van het loon van de lopende arbeidscyclus of op grond van het laatst verdiende voltijdse loon).
Indien u deeltijdse werknemer met behoud van rechten bent (met of zonder bijkomende uitkering) wordt rekening gehouden met het laatst verdiende voltijds loon dat u ontving voordat u deeltijds begon te werken.
Zolang u in dienst blijft bij dezelfde werkgever, blijft het bedrag van uw uitkering in principe behouden.
Het bedrag van uw uitkering wordt evenwel herzien indien u:
van werkgever verandert;
opnieuw tijdelijk werkloos wordt indien u langer dan 36 maanden niet tijdelijk werkloos bent geweest;
opnieuw tijdelijk werkloos wordt na een wijziging van uw contractuele arbeidsduur (bijv. indien u minder uren werkt of in loopbaanonderbreking of tijdskrediet gaat);
een hogere uitkering wenst te bekomen aangezien u bij uw huidige werkgever een loonsverhoging heeft gekregen.
Indien u zich in een van de eerste 2 situaties bevindt, moet u een nieuwe uitkeringsaanvraag indienen (voor meer inlichtingen lees het infoblad "Hebt u recht op uitkeringen tijdelijke werkloosheid?” nr. T32).
Als u zich in een van de laatste 2 situaties bevindt, wordt de aanvraag automatisch ingediend door uw uitbetalingsinstelling (vakbond of Hulpkas voor Werkloosheidsuitkeringen) en moet u zelf geen uitkeringsaanvraag indienen.
Als u zich in de laatste situatie bevindt, zal uw uitbetalingsinstelling nagaan of u aanspraak kan maken op een hogere uitkering bij de eerste tijdelijke werkloosheid die zich voordoet van 1 oktober van een jaar tot 30 september van het volgend jaar.
Als u een leerling bent beoogd in artikel 1bis van het KB van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders (meer bepaald een leerling met een alternerende overeenkomst in de Franse Gemeenschap en met een overeenkomst van alternerende opleiding in de Vlaamse Gemeenschap), ontvangt u een forfaitair bedrag als uitkering.
```

### rva-infosheet-t66-temporary-unemployment-benefit-amount p-524144880a6043c368bc9a6a (context by lk-9e084cd6-adbe-47bd-971f-faa71e0311ae)

```text
Hoeveel bedraagt uw uitkering?
Vanaf 01.01.2024 ontvangt u:
voor alle vormen van tijdelijke werkloosheid (behalve tijdelijke werkloosheid wegens overmacht) 60% van uw (eventueel begrensd) loon.
In geval van tijdelijke werkloosheid wegens overmacht 65% van uw (eventueel begrensd) loon.
Deze bedragen worden toegekend, ongeacht uw gezinstoestand.
In tegenstelling tot de uitkeringen die worden betaald in geval van volledige werkloosheid, kennen de uitkeringen tijdelijke werkloosheid geen dalend verloop.
Indien u deeltijdse werknemer met behoud van rechten met inkomensgarantie-uitkering bent, wordt rekening gehouden met de referte-uitkering op basis waarvan de inkomensgarantie-uitkering wordt berekend.
```

