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
  "seconds": 11.4,
  "detail": "run by the remote factory executor at 71a16d1787ec422f7412a50b85d1ed81b461c33c"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 7.5,
  "detail": "run by the remote factory executor at 71a16d1787ec422f7412a50b85d1ed81b461c33c"
 }
]
```

## lk-1a8ff38e-abec-443a-af85-2af7d5816c8f

- inputSha256: `49d10166f7d2a858caff5a795f31714a4339d6a35a30acf2955953bf31586c38`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978-recopy-2026-12/p-ccf359ce17276a7123e1e7a8 (context), employment-contracts-act-1978-recopy-2026-12/p-827086bae4f59c54e076af18 (cited), employment-contracts-act-1978-recopy-2026-12/p-c6be9f3fdc99b1dfdf3f9dd6 (cited), employment-contracts-act-1978-recopy-2026-12/p-7f2844d1873c27e96b83d69e (cited), notice-periods-act-2026-06-03/p-b57cc5ba3d42dee95cfef2d1 (context), notice-periods-act-2026-06-03/p-5924b8ff13a9595089b4c1ac (cited), notice-periods-act-2026-06-03/p-a1c66ca599918dddd4a37320 (context), notice-periods-act-2026-06-03/p-8f6ddfbd2569525680e0a833 (context), notice-periods-act-2026-06-03/p-d3c8f9a36e52ed883cc9a477 (cited), notice-periods-act-2026-06-03/p-6ed6a3e11f7bc9913bb85ce6 (cited), notice-periods-act-2026-06-03/p-5e2f9c5b1f177cf11446d2bf (context), notice-periods-act-2026-06-03/p-ecd43189223350b647dbfd44 (context), notice-periods-act-2026-06-03/p-230115811614637416317aae (cited), notice-periods-act-2026-06-03/p-1da7cae447e3176d6d4514e5 (cited), unified-status-act-2013-12-26/p-cee909f21de8182fbac08cee (context), unified-status-act-2013-12-26/p-127dbfd51e6ad65aef7922ea (cited), unified-status-act-2013-12-26/p-143605cc87fbda2795384171 (cited), unified-status-act-2013-12-26/p-edf99391c00c44c565054b5d (context), unified-status-act-2013-12-26/p-5c4a9b47f4d1d138bbea1eca (cited), unified-status-act-2013-12-26/p-47141779587a13949be5ac3f (context), unified-status-act-2013-12-26/p-259cbe16b268befac66c9bd3 (context), unified-status-act-2013-12-26/p-121cac168b882ef0e255ed53 (cited), unified-status-act-2013-12-26/p-685c522352731d4143c80b7f (cited), unified-status-act-2013-12-26/p-4d493570f69d3307b88bc988 (cited), unified-status-act-2013-12-26/p-550aad9ed9b25c6984267dea (context), economic-growth-social-cohesion-act-2018-03-26/p-05a8188a9f5958e25e091162 (context), economic-growth-social-cohesion-act-2018-03-26/p-32fa47e567caad6a41a17bc4 (cited), economic-growth-social-cohesion-act-2018-03-26/p-6bee939b0777ada28605c66b (cited), economic-growth-social-cohesion-act-2018-03-26/p-8a3a8d9bc83da0e0a96e7d51 (cited), economic-growth-social-cohesion-act-2018-03-26/p-eb95eb4300233878edb21057 (context), economic-growth-social-cohesion-act-2018-03-26/p-9c1dd34612dd5edbcf79a246 (context), economic-growth-social-cohesion-act-2018-03-26/p-6b5533515547a569f75a1064 (cited), economic-growth-social-cohesion-act-2018-03-26/p-9e0a478e383b35ce0a15cdba (context), employment-contracts-act-1978-recopy-2026-12/p-8442325fe3c77869af4cc4c3 (cited), employment-contracts-act-1978-recopy-2026-12/p-1d53243d974bb86b9828ef47 (cited), employment-contracts-act-1978-recopy-2026-12/p-e095f834432d080527937f37 (cited), employment-contracts-act-1978-recopy-2026-12/p-60251dea6eca9b9e343c279f (context), employment-contracts-act-1978-recopy-2026-12/p-012fed62ddf71e1f665977e8 (cited), employment-contracts-act-1978-recopy-2026-12/p-8c9e292b3e7c36c11e5e7fd9 (context), employment-contracts-act-1978-recopy-2026-12/p-21e4c127deca6a76388d5d3a (cited), employment-contracts-act-1978-recopy-2026-12/p-4193835a7f64c2751dff64d4 (context), employment-contracts-act-1978-recopy-2026-12/p-4d3e2d9035b659d357c9bc1a (cited), employment-contracts-act-1978-recopy-2026-12/p-4dd0280a6e1553a5699fcdd1 (context), employment-contracts-act-1978-recopy-2026-12/p-a6120d8e02f04f2b12b849f6 (cited), employment-contracts-act-1978-recopy-2026-12/p-638bf1e82e5e03cc312039c9 (cited), employment-contracts-act-1978-recopy-2026-12/p-90c710bf01982876c4d3850a (context), employment-contracts-act-1978-recopy-2026-12/p-4ae8aa2a281314333f6f349f (context), employment-contracts-act-1978-recopy-2026-12/p-f15a9a60a7cea4e37ef7aab0 (context), employment-contracts-act-1978-recopy-2026-12/p-e0939b533a03a3e41ab1caf9 (cited), employment-contracts-act-1978-recopy-2026-12/p-3f8f1312406a9590e3564e0a (context), employment-contracts-act-1978-recopy-2026-12/p-ff344a3bcaea2f28763e27e1 (context), employment-contracts-act-1978-recopy-2026-12/p-0fba22ef30c84a2e4765b228 (cited), employment-contracts-act-1978-recopy-2026-12/p-dffcaf1c169ee4f877187075 (context), employment-contracts-act-1978-recopy-2026-12/p-3222154e907f934a806f2c01 (context), employment-contracts-act-1978-recopy-2026-12/p-7143b5e61767c963e7b0c3c5 (cited), employment-contracts-act-1978-recopy-2026-12/p-5cbcce2ebe8773570a1f2e73 (context), unified-status-act-2013-12-26/p-e6b33f8f336cd7bb5baa80f7 (context), employment-contracts-act-1978-recopy-2026-12/p-ada54242bd381129218c6317 (context), employment-contracts-act-1978-recopy-2026-12/p-a072eff1b1d9ee2f9ca33ec3 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-1a8ff38e-abec-443a-af85-2af7d5816c8f","kind":"threshold","title":"Statutory notice periods by seniority (employer and employee notice; not for student contracts, see the exceptions), capped at 52 weeks for contracts starting from 1 June 2026","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-827086bae4f59c54e076af18","quote":"Wanneer de opzegging wordt gegeven door de werkgever, wordt de opzeggingstermijn vastgesteld op:"},{"id":"e2","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-827086bae4f59c54e076af18","quote":"- vijftien weken wat de werknemers betreft die tussen vier jaar en minder dan vijf jaar"},{"id":"e3","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-827086bae4f59c54e076af18","quote":"wordt de opzeggingstermijn verder opgebouwd met drie weken per begonnen jaar"},{"id":"e4","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-827086bae4f59c54e076af18","quote":"bedraagt de opzeggingstermijn voor werknemers met zeventien jaar of meer"},{"id":"e5","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-827086bae4f59c54e076af18","quote":"52 weken en wordt hij niet meer verder opgebouwd."},{"id":"e6","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-827086bae4f59c54e076af18","quote":"Wanneer de opzegging wordt gegeven door de werknemer, wordt de opzeggingstermijn vastgesteld op:"},{"id":"e7","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-c6be9f3fdc99b1dfdf3f9dd6","quote":"(3)<W 2026-05-18/10, art. 24, 119; Inwerkingtreding : 01-06-2026>"},{"id":"e8","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-c6be9f3fdc99b1dfdf3f9dd6","quote":"(4)<W 2026-06-03/04, art. 2, 120; Inwerkingtreding : 01-08-2026>"},{"id":"e9","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-c6be9f3fdc99b1dfdf3f9dd6","quote":"(5)<W 2026-06-03/04, art. 3, 120; Inwerkingtreding : 01-08-2026>"},{"id":"e10","sourceId":"notice-periods-act-2026-06-03","passageId":"p-5924b8ff13a9595089b4c1ac","quote":"Publicatie: 15 juni 2026"},{"id":"e11","sourceId":"notice-periods-act-2026-06-03","passageId":"p-5924b8ff13a9595089b4c1ac","quote":"Inwerkingtreding : 1 augustus 2026"},{"id":"e12","sourceId":"notice-periods-act-2026-06-03","passageId":"p-d3c8f9a36e52ed883cc9a477","quote":"De opzeggingstermijnen die ingevolge de door deze wet voorziene wijzigingen gelden wanneer de werknemer minder dan zes maanden"},{"id":"e13","sourceId":"notice-periods-act-2026-06-03","passageId":"p-d3c8f9a36e52ed883cc9a477","quote":"zijn slechts van toepassing op de arbeidsovereenkomsten, waarvan de uitvoering, zoals overeengekomen door de werkgever en de werknemer, aanvangt vanaf de datum van inwerkingtreding van deze wet."},{"id":"e14","sourceId":"notice-periods-act-2026-06-03","passageId":"p-6ed6a3e11f7bc9913bb85ce6","quote":"Deze wet treedt in werking op de eerste dag van de tweede maand die volgt op de bekendmaking van deze wet in het Belgisch Staatsblad."},{"id":"e15","sourceId":"notice-periods-act-2026-06-03","passageId":"p-230115811614637416317aae","quote":"ingevoegd bij de wet van 26 december 2013 en vervangen bij de wet van 26 maart 2018, wordt vervangen als volgt:"},{"id":"e16","sourceId":"notice-periods-act-2026-06-03","passageId":"p-1da7cae447e3176d6d4514e5","quote":"ingevoegd bij de wet van 26 december 2013, wordt vervangen als volgt:"},{"id":"e17","sourceId":"unified-status-act-2013-12-26","passageId":"p-127dbfd51e6ad65aef7922ea","quote":"- twee weken wat de werknemers betreft die minder dan drie maanden"},{"id":"e18","sourceId":"unified-status-act-2013-12-26","passageId":"p-127dbfd51e6ad65aef7922ea","quote":"- vier weken wat de werknemers betreft die tussen drie maanden en minder dan zes maanden"},{"id":"e19","sourceId":"unified-status-act-2013-12-26","passageId":"p-127dbfd51e6ad65aef7922ea","quote":"- twee weken wat de werknemers betreft die tussen drie maanden en minder dan zes maanden"},{"id":"e20","sourceId":"unified-status-act-2013-12-26","passageId":"p-5c4a9b47f4d1d138bbea1eca","quote":"Deze wet treedt in werking op 1 januari 2014, met uitzondering van artikel 96"},{"id":"e21","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-c6be9f3fdc99b1dfdf3f9dd6","quote":"(2)<W 2018-03-26/01, art. 2, 087; Inwerkingtreding : 01-05-2018>"},{"id":"e22","sourceId":"unified-status-act-2013-12-26","passageId":"p-121cac168b882ef0e255ed53","quote":"wordt vastgesteld door de twee termijnen die berekend worden zoals respectievelijk bepaald in de artikelen 68 en 69, op te tellen."},{"id":"e23","sourceId":"unified-status-act-2013-12-26","passageId":"p-685c522352731d4143c80b7f","quote":"Het eerste deel wordt berekend in functie van de ononderbroken dienstanci"},{"id":"e24","sourceId":"unified-status-act-2013-12-26","passageId":"p-685c522352731d4143c80b7f","quote":"Die termijn wordt vastgesteld op basis van de wettelijke, reglementaire en conventionele regels die gelden op 31 december 2013 en die van toepassing zijn in geval van opzegging ter kennis gebracht op deze datum."},{"id":"e25","sourceId":"unified-status-act-2013-12-26","passageId":"p-4d493570f69d3307b88bc988","quote":"De termijn wordt vastgesteld volgens de wettelijke of reglementaire regels die gelden op het ogenblik van de kennisgeving van de opzegging."},{"id":"e26","sourceId":"economic-growth-social-cohesion-act-2018-03-26","passageId":"p-32fa47e567caad6a41a17bc4","quote":"Art. 2. Artikel 37/2, § 1, eerste lid, van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, ingevoegd bij de wet van 26 december 2013, wordt vervangen als volgt :"},{"id":"e27","sourceId":"economic-growth-social-cohesion-act-2018-03-26","passageId":"p-32fa47e567caad6a41a17bc4","quote":"- een week wat de werknemers betreft die minder dan drie maanden anciënniteit tellen;"},{"id":"e28","sourceId":"economic-growth-social-cohesion-act-2018-03-26","passageId":"p-32fa47e567caad6a41a17bc4","quote":"- drie weken wat de werknemers betreft die tussen drie maanden en minder dan vier maanden anciënniteit tellen;"},{"id":"e29","sourceId":"economic-growth-social-cohesion-act-2018-03-26","passageId":"p-32fa47e567caad6a41a17bc4","quote":"- vier weken wat de werknemers betreft die tussen vier maanden en minder dan vijf maanden anciënniteit tellen;"},{"id":"e30","sourceId":"economic-growth-social-cohesion-act-2018-03-26","passageId":"p-32fa47e567caad6a41a17bc4","quote":"- vijf weken wat de werknemers betreft die tussen vijf maanden en minder dan zes maanden anciënniteit tellen;"},{"id":"e31","sourceId":"economic-growth-social-cohesion-act-2018-03-26","passageId":"p-32fa47e567caad6a41a17bc4","quote":"- zes weken wat de werknemers betreft die tussen zes maanden en minder dan negen maanden anciënniteit tellen;"},{"id":"e32","sourceId":"economic-growth-social-cohesion-act-2018-03-26","passageId":"p-6bee939b0777ada28605c66b","quote":"Art. 3. De opzeggingen betekend vóór de inwerkingtreding van deze afdeling blijven al hun gevolgen behouden."},{"id":"e33","sourceId":"economic-growth-social-cohesion-act-2018-03-26","passageId":"p-8a3a8d9bc83da0e0a96e7d51","quote":"Art. 4. Deze afdeling treedt in werking op de eerste dag van de tweede maand die volgt op die waarin deze wet is bekendgemaakt in het Belgisch Staatsblad."},{"id":"e34","sourceId":"economic-growth-social-cohesion-act-2018-03-26","passageId":"p-6b5533515547a569f75a1064","quote":"Publicatie: 30 maart 2018"},{"id":"e35","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-827086bae4f59c54e076af18","quote":"- zes weken wat de werknemers betreft die tussen zes maanden en minder dan negen maanden"},{"id":"e36","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-827086bae4f59c54e076af18","quote":"- zeven weken wat de werknemers betreft die tussen negen maanden en minder dan twaalf maanden"},{"id":"e37","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-827086bae4f59c54e076af18","quote":"- acht weken wat de werknemers betreft die tussen twaalf maanden en minder dan vijftien maanden"},{"id":"e38","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-827086bae4f59c54e076af18","quote":"- negen weken wat de werknemers betreft die tussen vijftien maanden en minder dan achttien maanden"},{"id":"e39","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-827086bae4f59c54e076af18","quote":"- tien weken wat de werknemers betreft die tussen achttien maanden en minder dan eenentwintig maanden"},{"id":"e40","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-827086bae4f59c54e076af18","quote":"- elf weken wat de werknemers betreft die tussen eenentwintig maanden en minder dan vierentwintig maanden"},{"id":"e41","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-827086bae4f59c54e076af18","quote":"- twaalf weken wat de werknemers betreft die tussen twee jaar en minder dan drie jaar"},{"id":"e42","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-827086bae4f59c54e076af18","quote":"- dertien weken wat de werknemers betreft die tussen drie jaar en minder dan vier jaar"},{"id":"e43","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-827086bae4f59c54e076af18","quote":"wordt de opzeggingstermijn verder opgebouwd met twee weken per begonnen jaar"},{"id":"e44","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-827086bae4f59c54e076af18","quote":"n week wat de werknemers betreft die minder dan zes maanden"},{"id":"e45","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-827086bae4f59c54e076af18","quote":"- drie weken wat de werknemers betreft die tussen zes maanden en minder dan twaalf maanden"},{"id":"e46","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-827086bae4f59c54e076af18","quote":"- vier weken wat de werknemers betreft die tussen twaalf maanden en minder dan achttien maanden"},{"id":"e47","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-827086bae4f59c54e076af18","quote":"- vijf weken wat de werknemers betreft die tussen achttien maanden en minder dan vierentwintig maanden"},{"id":"e48","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-c6be9f3fdc99b1dfdf3f9dd6","quote":"- zes weken wat de werknemers betreft die tussen twee jaar en minder dan vier jaar"},{"id":"e49","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-c6be9f3fdc99b1dfdf3f9dd6","quote":"- zeven weken wat de werknemers betreft die tussen vier jaar en minder dan vijf jaar"},{"id":"e50","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-c6be9f3fdc99b1dfdf3f9dd6","quote":"- negen weken wat de werknemers betreft die tussen vijf jaar en minder dan zes jaar"},{"id":"e51","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-c6be9f3fdc99b1dfdf3f9dd6","quote":"- tien weken wat de werknemers betreft die tussen zes jaar en minder dan zeven jaar"},{"id":"e52","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-c6be9f3fdc99b1dfdf3f9dd6","quote":"- twaalf weken wat de werknemers betreft die tussen zeven jaar en minder dan acht jaar"},{"id":"e53","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-c6be9f3fdc99b1dfdf3f9dd6","quote":"- dertien weken wat de werknemers betreft die acht jaar of meer"},{"id":"e54","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-1d53243d974bb86b9828ef47","quote":"Indien het ontslag gegeven wordt om aan de voor onbepaalde tijd gesloten arbeidsovereenkomst een einde te maken vanaf de eerste dag van de maand volgend op de maand waarin de werknemer de wettelijke pensioenleeftijd bereikt, bedraagt de opzeggingstermijn maximaal zesentwintig weken wanneer het ontslag van de werkgever uitgaat."},{"id":"e55","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-1d53243d974bb86b9828ef47","quote":"(1)<Ingevoegd bij W 2013-12-26/08, art. 7, 080; Inwerkingtreding : 01-01-2014>"},{"id":"e56","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-e095f834432d080527937f37","quote":"heeft de werknemer het recht de overeenkomst zonder opzegging te"},{"id":"e57","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-e095f834432d080527937f37","quote":"Als de in het artikel 50 bedoelde schorsing"},{"id":"e58","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-e095f834432d080527937f37","quote":"maand overschrijdt, heeft de werknemer hetzelfde recht."},{"id":"e59","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-012fed62ddf71e1f665977e8","quote":"Als de overeenkomst is gesloten voor een bepaalde tijd van minder dan drie maanden of voor een duidelijk omschreven werk waarvan de uitvoering normaal een tewerkstelling van minder dan drie maanden vergt, mag de werkgever, bij arbeidsongeschiktheid wegens ziekte of ongeval die meer dan zeven dagen duurt"},{"id":"e60","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-c6be9f3fdc99b1dfdf3f9dd6","quote":"De werknemer die door zijn werkgever werd ontslagen door middel van een opzeggingstermijn, kan aan de overeenkomst een einde maken mits een verkorte opzeggingstermijn wanneer hij een andere dienstbetrekking heeft gevonden."},{"id":"e61","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-c6be9f3fdc99b1dfdf3f9dd6","quote":"week wat de werknemer betreft die minder dan zes maanden"},{"id":"e62","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-c6be9f3fdc99b1dfdf3f9dd6","quote":"- drie weken wat de werknemer betreft die tussen zes maanden en minder dan een jaar"},{"id":"e63","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-c6be9f3fdc99b1dfdf3f9dd6","quote":"- vier weken wat de werknemer betreft die een jaar of meer"},{"id":"e64","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-c6be9f3fdc99b1dfdf3f9dd6","quote":"(6)<W 2026-06-03/04, art. 4, 120; Inwerkingtreding : 01-08-2026>"},{"id":"e65","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-8442325fe3c77869af4cc4c3","quote":"De opzeggingstermijn die de werknemer moet naleven, wordt verkort tot zeven dagen in het kader van wedertewerkstellingsprogramma's bedoeld in artikel 6,"},{"id":"e66","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-21e4c127deca6a76388d5d3a","quote":"De opzeggingstermijnen worden berekend met inachtneming van de verworven anci"},{"id":"e67","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-21e4c127deca6a76388d5d3a","quote":"wordt verstaan de periode gedurende dewelke de werknemer ononderbroken in dienst is gebleven van dezelfde onderneming."},{"id":"e68","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-21e4c127deca6a76388d5d3a","quote":"Wanneer de opzegging wordt gegeven door de werkgever, komt bovendien de vroegere periode van tewerkstelling, die een werknemer als uitzendkracht heeft verricht bij de werkgever in de hoedanigheid van gebruiker, in aanmerking voor de berekening van de anci"},{"id":"e69","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-21e4c127deca6a76388d5d3a","quote":"voor zover de aanwerving volgt op de periode van uitzendarbeid en de functie uitgeoefend bij de werkgever identiek is aan deze die als uitzendkracht werd uitgeoefend. Elke periode van inactiviteit van zeven dagen of minder geldt als een periode van tewerkstelling als uitzendkracht."},{"id":"e70","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-4d3e2d9035b659d357c9bc1a","quote":"Wanneer de duur van de verbintenis één maand niet overschrijdt, bedraagt de opzeggingstermijn welke door de werkgever moet in acht genomen worden drie dagen en diegene die moet in acht genomen worden door de student één dag. Deze termijnen zijn respectievelijk zeven en drie dagen wanneer de duur van de verbintenis één maand overschrijdt."},{"id":"e71","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-638bf1e82e5e03cc312039c9","quote":"De eerste drie arbeidsdagen worden als proeftijd beschouwd."},{"id":"e72","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-638bf1e82e5e03cc312039c9","quote":"zonder opzegging noch vergoeding"},{"id":"e73","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-a6120d8e02f04f2b12b849f6","quote":"dan gelden voor de werkgever inzake deze overeenkomst dezelfde voorwaarden als voor de arbeidsovereenkomst voor onbepaalde tijd"},{"id":"e74","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-e0939b533a03a3e41ab1caf9","quote":"tijdens de eerste helft van de overeengekomen duurtijd en zonder dat de periode waarin opzegging mogelijk is zes maanden kan overschrijden, mits naleving van de opzeggingstermijnen bepaald in artikel 37/2."},{"id":"e75","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-e0939b533a03a3e41ab1caf9","quote":"slechts worden toegepast op de eerste overeenkomst die de partijen hebben gesloten."},{"id":"e76","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-0fba22ef30c84a2e4765b228","quote":"kan in dienst worden genomen onder voorwaarden die afwijken van deze wet, wat de duur van de overeenkomst en de opzeggingstermijn betreft."},{"id":"e77","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-0fba22ef30c84a2e4765b228","quote":"moeten schriftelijk voor elke werknemer afzonderlijk worden vastgesteld uiterlijk op het tijdstip waarop deze werknemer in dienst treedt."},{"id":"e78","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-7143b5e61767c963e7b0c3c5","quote":"Elke partij kan de overeenkomst zonder opzegging of"},{"id":"e79","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-7143b5e61767c963e7b0c3c5","quote":"om een dringende reden die aan het oordeel van de rechter wordt overgelaten"},{"id":"e80","sourceId":"unified-status-act-2013-12-26","passageId":"p-143605cc87fbda2795384171","quote":"- één week wat de werknemer betreft die minder dan drie maanden anciënniteit telt;\n- twee weken wat de werknemer betreft die tussen drie maanden en minder dan zes maanden anciënniteit telt;"},{"id":"e81","sourceId":"unified-status-act-2013-12-26","passageId":"p-685c522352731d4143c80b7f","quote":"Voor de bedienden van wie het jaarlijks loon 32.254 euro overschrijdt op 31 december 2013, wordt die termijn, in afwijking van het tweede lid, vastgesteld op een maand per begonnen jaar"},{"id":"e82","sourceId":"unified-status-act-2013-12-26","passageId":"p-685c522352731d4143c80b7f","quote":"bij opzegging door de werkgever, met een minimum van drie maanden, tenzij op die datum van 31 december 2013 een geldige clausule inzake de opzeggingstermijn bestaat, in welk geval toepassing wordt gemaakt van die clausule."},{"id":"e83","sourceId":"unified-status-act-2013-12-26","passageId":"p-685c522352731d4143c80b7f","quote":"(2)<W 2023-11-05/04, art. 19, 004; Inwerkingtreding : 28-10-2023>"},{"id":"e84","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-a6120d8e02f04f2b12b849f6","quote":"Het vorige lid is niet van toepassing wanneer de werkgever kan bewijzen dat het ontbreken van de vermelding van het werkrooster of van de verwijzing naar het toepasselijk werkrooster in het arbeidsreglement de student geen enkele schade berokkent."},{"id":"e85","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-7f2844d1873c27e96b83d69e","quote":"Van de opzeggingstermijnen bepaald in artikel 37/2, kan niet worden afgeweken bij een collectieve arbeidsovereenkomst"},{"id":"e86","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-a072eff1b1d9ee2f9ca33ec3","quote":"[2 § 3. Is de overeenkomst voor onbepaalde tijd gesloten in toepassing van artikel 17, § 1, eerste lid, 1° en 3° tot 7°, van het koninklijk besluit van 28 november 1969"},{"id":"e87","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-a072eff1b1d9ee2f9ca33ec3","quote":"dan wordt de opzeggingstermijn in geval van opzegging door de werkgever of de werknemer bepaald in de overeenkomst en bedraagt deze minstens:\n1° 14 dagen wat de werknemer betreft die minder dan zes maanden anciënniteit telt;\n2° een maand wat de werknemer betreft die minstens zes maanden anciënniteit telt.\nVan de opzeggingstermijnen bepaald in het eerste lid, 1° en 2°, kan worden afgeweken door een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst."},{"id":"e88","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-a072eff1b1d9ee2f9ca33ec3","quote":"(2)<W 2022-03-17/11, art. 4, 102; Inwerkingtreding : 01-01-2022>"}],"actor":{"text":"Employer or employee giving notice, except under a student contract (see the exceptions).","evidenceIds":["e1","e6","e70"]},"action":{"text":"Subject to the exceptions below, must observe the art. 37/2 notice period based on seniority: employer notice from one week (< 6 months, for contracts starting from 1 August 2026; earlier contracts keep the older rows below 6 months, see timing) rising stepwise to 15 weeks (4-5 years), then +3 weeks per started year, +2 from 20 years, +1 from 21 years, with a 52-week cap for contracts starting from 1 June 2026; employee notice on a shorter separate scale.","evidenceIds":["e1","e2","e3","e6","e70","e4","e5","e7","e12","e13"]},"conditions":[{"text":"Seniority is the period in which the worker stayed in the service of the same undertaking without interruption, taken at the moment the notice period starts. For notice by the employer, earlier work as an agency worker at that employer also counts, up to one year, if the recruitment follows that period and the function is identical; an inactive period of seven days or less counts as agency work (art. 37/4).","evidenceIds":["e66","e67","e68","e69"]},{"text":"A collective agreement concluded in a joint committee or subcommittee cannot derogate from the notice periods of art. 37/2 (art. 37/3).","evidenceIds":["e85"]}],"exceptions":[{"text":"A worker who was dismissed with notice and has found other employment may end the contract with a shorter notice: one week under 6 months of seniority, three weeks from 6 months to under 1 year, four weeks from 1 year (art. 37/2, § 3). The one-week row below 6 months applies only to contracts whose performance starts from 1 August 2026 (art. 5 of the Act of 3 June 2026). For contracts whose performance started earlier, the rows of the Act of 26 December 2013 still apply: one week under 3 months of seniority and two weeks from 3 to under 6 months.","evidenceIds":["e60","e61","e62","e63","e64","e12","e13","e80"]},{"text":"The notice the worker must observe is shortened to seven days within the re-employment programmes referred to in art. 6, § 1, IX, 2° of the Special Act of 8 August 1980 (art. 37/5).","evidenceIds":["e65"]},{"text":"Employer notice is at most 26 weeks when it is given to end a contract of indefinite duration from the first day of the month after the month in which the worker reaches the statutory pension age (art. 37/6, in force 1 January 2014).","evidenceIds":["e54","e55"]},{"text":"The worker may end the contract without notice during the periods of full suspension or partial work under arts. 51 and 77/4, and when a suspension under art. 50 lasts more than one month (art. 37/7, § 1). For a contract for a fixed term or a clearly defined work of less than three months, the employer may end it without compensation when incapacity through illness or accident lasts more than seven days, once the notice period of art. 40, § 2, first paragraph, has passed (art. 37/9).","evidenceIds":["e56","e57","e58","e59"]},{"text":"Workers whose employment contract began before 1 January 2014 (Act of 26 December 2013, arts. 67 to 69, as the text reads since 28 October 2023): on dismissal by the employer the notice period is the sum of two parts. Part one is calculated on the uninterrupted seniority acquired on 31 December 2013 under the statutory, regulatory and collectively agreed rules in force on that date for a notice notified on that date. For white-collar workers whose yearly pay exceeded EUR 32,254 on 31 December 2013, part one is instead one month per started year of seniority, with a minimum of three months, unless a valid clause on the notice period existed on 31 December 2013; then that clause applies (art. 68, third paragraph). Part two is calculated on the seniority acquired from 1 January 2014 under the rules in force when notice is given, that is the art. 37/2 scale.","evidenceIds":["e22","e23","e24","e25","e81","e82","e83"]},{"text":"Student contracts (title VII of the Act) do not follow the art. 37/2 scale. Where the engagement does not exceed one month, the notice is three days for the employer and one day for the student; where it exceeds one month, seven days for the employer and three days for the student (art. 130). During the first three working days, a trial period, either party may end the contract without notice or compensation (art. 127). Where there is no written contract under art. 123, or it lacks the start and end dates or the work schedule, the employer is bound by the conditions of an open-ended contract; this does not apply where the employer proves that the missing work schedule, or the missing reference to the applicable schedule in the work rules, caused the student no harm (art. 126, second and third paragraphs). Details are in lk-d669b23c-e04d-46f2-95a1-aca2c01fd825.","evidenceIds":["e70","e71","e72","e73","e84"]},{"text":"Contracts for a fixed term or a clearly defined work can be ended with art. 37/2 notice only during the first half of the agreed term and for at most six months, and only the first of successive contracts (art. 40, §§ 2 and 3); afterwards ending the contract early without urgent reason costs an indemnity (see lk-2e634006-dfbf-4305-a627-793dff04b422).","evidenceIds":["e74","e75"]},{"text":"Replacement contracts (for a worker whose contract is suspended for a reason other than lack of work for economic reasons, bad weather, strike or lock-out) may set a notice period that departs from the Act, if the reason, the identity of the replaced worker and the conditions are put in writing at the latest when the replacement starts (art. 11ter, § 1; see lk-4a87503f-a2c6-45c5-a806-049693287cd9).","evidenceIds":["e76","e77"]},{"text":"Urgent reason: either party may end the contract without notice, or before the notice period has run out, for an urgent reason, which the court assesses (art. 35, with its three-working-day limits).","evidenceIds":["e78","e79"]},{"text":"Open-ended contracts concluded under art. 17, § 1, first paragraph, 1° and 3° to 7°, of the royal decree of 28 November 1969, in compliance with all conditions of that article: the contract itself sets the notice period for employer and employee. It is at least 14 days under six months of seniority and at least one month from six months. A collective agreement declared generally binding may depart from this (art. 37, § 3, in force 1 January 2022).","evidenceIds":["e86","e87","e88"]}],"timing":[{"text":"For contracts whose performance starts from 1 June 2026: 52 weeks for 17 or more years of seniority, without further build-up.","evidenceIds":["e4","e5","e7"]},{"text":"The employer scale of § 1 and the employee scale of § 2 as archived carry amendment markers 4 and 5: Act of 3 June 2026, arts. 2 and 3, in force 1 August 2026. § 1/1 (52-week cap) carries marker 3: Act of 18 May 2026, art. 24, in force 1 June 2026.","evidenceIds":["e8","e9","e7"]},{"text":"Transitional rule of the Act of 3 June 2026 (art. 5): the notice periods that its changes introduce for workers with less than six months of seniority apply only to employment contracts whose performance, as agreed by employer and worker, starts from the date the Act enters into force. The Act was published on 15 June 2026 and enters into force on the first day of the second month after publication (art. 6), which Justel records as 1 August 2026. For contracts whose performance started before 1 August 2026, notice with less than six months of seniority therefore still follows the wording that applied before that date, whenever the notice is given: for employer notice the wording of the Act of 26 March 2018 and for employee notice the wording of the Act of 26 December 2013 (both in the next entry).","evidenceIds":["e10","e11","e12","e13","e14"]},{"text":"Earlier wording below six months of seniority: art. 37/2 as inserted by art. 3 of the Act of 26 December 2013 (in force 1 January 2014) set employer notice at two weeks under three months and four weeks from three to under six months, and employee notice at one week under three months and two weeks from three to under six months. The employee scale of § 2 kept that wording until the Act of 3 June 2026 replaced it. The first paragraph of § 1 (employer scale) was replaced in between by art. 2 of the Act of 26 March 2018 on the strengthening of economic growth and social cohesion: one week under three months of seniority, three weeks from three to under four months, four weeks from four to under five months and five weeks from five to under six months; from six months upwards its rows repeat the 2013 rows (six weeks from six to under nine months, up to fifteen weeks from four to under five years). That section of the Act entered into force on the first day of the second month after the month of publication (art. 4; published 30 March 2018, so 1 May 2018, as Justel also records), and notices notified before that date keep all their effects (art. 3): the 2018 employer rows apply by the date of the notice, to notices given from 1 May 2018. They remain the employer rows below six months for contracts whose performance started before 1 August 2026. From six months of seniority upwards the 2013 rows, the 2018 rows and the rows in force from 1 August 2026 are the same.","evidenceIds":["e15","e16","e17","e18","e19","e20","e21","e26","e27","e28","e29","e30","e31","e32","e33","e34"]}],"quantities":[{"text":"Employer notice (§ 1): 1 week under 6 months of seniority for contracts starting from 1 August 2026 (for earlier contracts 1 week under 3 months, 3 weeks from 3 to under 4 months, 4 from 4 to under 5 and 5 from 5 to under 6); 6 weeks from 6 to under 9 months; 7 from 9 to under 12 months; 8 from 12 to under 15 months; 9 from 15 to under 18 months; 10 from 18 to under 21 months; 11 from 21 to under 24 months; 12 from 2 to under 3 years; 13 from 3 to under 4 years; 15 from 4 to under 5 years; from 5 years 3 more weeks per started year, from 20 years 2 more, from 21 years 1 more. For contracts starting from 1 June 2026 the period stays at 52 weeks from 17 years of seniority. Contracts that began before 2014: see the exceptions.","evidenceIds":["e1","e44","e35","e36","e37","e38","e39","e40","e41","e42","e43","e2","e3","e27","e28","e29","e30","e12","e13","e4","e5","e7"]},{"text":"Employee notice (§ 2): 1 week under 6 months of seniority for contracts starting from 1 August 2026 (for earlier contracts 1 week under 3 months and 2 weeks from 3 to under 6 months); 3 weeks from 6 to under 12 months; 4 from 12 to under 18 months; 5 from 18 to under 24 months; 6 from 2 to under 4 years; 7 from 4 to under 5 years; 9 from 5 to under 6 years; 10 from 6 to under 7 years; 12 from 7 to under 8 years; 13 from 8 years.","evidenceIds":["e6","e44","e45","e46","e47","e48","e49","e50","e51","e52","e53","e19","e12","e13"]}],"limitations":["Research package rq-c40633f1c74f5c00fb08d289bf0d25dd; reading of the archived Justel consolidated text of the Act of 3 July 1978 on employment contracts (law), text updated to 15 June 2026.","Amendments after 15 June 2026, implementing royal decrees, sector agreements, current applicability and effective period are unverified except where the footnoted entry-into-force dates are quoted.","Art. 37/1 (start of the notice on the Monday after the week in which it was notified) does not change the length of the notice period. Arts. 37/6 to 37/9 were read: 37/6, 37/7, § 1, and 37/9 are stated as exceptions; art. 37/7, § 2 (whether notice runs during a suspension) and art. 37/8 (compensation when the employer ends the contract during incapacity that began after notice) do not change the length of the notice period. Art. 37/11 lets notice be shortened to at least 26 weeks for unemployment with company supplement in a recognised undertaking in difficulties or restructuring; its conditions are set by royal decree and are not described here.","No executable rule; the conditions and exceptions stated are not necessarily complete.","The scales rest on four Acts: the Act of 26 December 2013 (unified-status-act-2013-12-26, Justel text updated to 23 November 2023), the Act of 26 March 2018 (economic-growth-social-cohesion-act-2018-03-26, Justel text updated to 10 November 2022, arts. 2 to 4 only), the Act of 18 May 2026 (labour-act-2026-05-18, art. 24, passage p-a0babd7ba82737b2e2054fbc) and the Act of 3 June 2026 (notice-periods-act-2026-06-03). The Act of 3 June 2026 changes only the rows below six months of seniority. That its art. 5 also keeps the old rows of the counter-notice of § 3 for older contracts follows from its wording ('the changes provided by this Act'); the parliamentary documents were not read.","The 2018 employer rows applied by the date of the notice, to every employer notice given from 1 May 2018 whatever the start date of the contract; since 1 August 2026 they apply only to contracts whose performance started before that date.","Not worked out here: art. 70 of the Act of 26 December 2013, which set shorter periods for notices given until 31 December 2017 in sectors whose notice periods had been fixed by royal decree, with a § 4 for workers on temporary and mobile work sites that the Constitutional Court annulled (judgment no. 116/2015, effects kept until 31 December 2017, according to Justel's note).","Update 2026-12-10: two PC 124 notice decrees are now archived. The royal decree of 10 December 2012 (pc124-notice-periods-royal-decree-2012-12-10, in force 1 January 2013, based on arts. 61, § 1 and 64 of the Employment Contracts Act) set employer notice for PC 124 manual workers to whom the former art. 65/1 applied at four working days (under six months of seniority), sixteen days (six months to under three years), thirty-two days (three to under twenty years) and sixty-four days (twenty years or more), art. 3, passage p-29227defb532b364e6fda99e. The royal decree of 2 June 2013 (pc124-notice-periods-royal-decree-2013-06-02) only repeals art. 3 of the royal decree of 13 January 1982 for PC 124 from 27 June 2013; the 1982 decree itself is not archived. No claim is added: whether and how these sector periods form part one of the two-part calculation for PC 124 manual workers hired before 2014 (together with art. 70 of the Act of 26 December 2013, not worked out here) is a legal judgement outside this proposition, which states the general art. 37/2 scale. Do not compute a PC 124 part one from this proposition.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from economic-growth-social-cohesion-act-2018-03-26 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: the 26-week maximum from the statutory pension age (art. 37/6) and the derogations of arts. 37/7 and 37/9 were added, and all rows of both scales are stated.","Who works under art. 17, § 1, of the royal decree of 28 November 1969 was not described here, nor whether such contracts occur in construction.","Evidence repair, 29 December 2026: the quotations from employment-contracts-act-1978 now cite the fresh official Justel copy archived as employment-contracts-act-1978-recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-08-01","evidenceIds":["e8","e9","e64","e11","e14"],"note":"Latest start among the parts: the rows below six months of seniority (art. 37/2, §§ 1 to 3) as replaced by the Act of 3 June 2026, in force on 1 August 2026 and only for contracts whose performance starts from that day (art. 5). The maximum of 52 weeks applies to contracts whose performance starts from 1 June 2026. The other rows are older: employer rows from 1 May 2018 and employee rows from 1 January 2014, with the same periods. For contracts that started earlier, the record states the older rows that still apply."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-2e634006-dfbf-4305-a627-793dff04b422

- inputSha256: `86642cf674d0191be9477403ea2d0251646c3cd03e1e5d45e9f67eadb3d120fa`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978-recopy-2026-12/p-f15a9a60a7cea4e37ef7aab0 (context), employment-contracts-act-1978-recopy-2026-12/p-e0939b533a03a3e41ab1caf9 (cited), employment-contracts-act-1978-recopy-2026-12/p-3f8f1312406a9590e3564e0a (context), employment-contracts-act-1978-recopy-2026-12/p-60251dea6eca9b9e343c279f (context), employment-contracts-act-1978-recopy-2026-12/p-012fed62ddf71e1f665977e8 (cited), employment-contracts-act-1978-recopy-2026-12/p-8c9e292b3e7c36c11e5e7fd9 (cited), employment-contracts-act-1978-recopy-2026-12/p-4351803a1ee17ab657459684 (context), employment-contracts-act-1978-recopy-2026-12/p-d0829336c5cb9ed919f6e385 (context), employment-contracts-act-1978-recopy-2026-12/p-629f1c9093320d4be582811d (cited), employment-contracts-act-1978-recopy-2026-12/p-898ee9d36a1d6fc809a54f91 (context), employment-contracts-act-1978-recopy-2026-12/p-4193835a7f64c2751dff64d4 (cited), employment-contracts-act-1978-recopy-2026-12/p-4d3e2d9035b659d357c9bc1a (cited), employment-contracts-act-1978-recopy-2026-12/p-4dd0280a6e1553a5699fcdd1 (context), employment-contracts-act-1978-recopy-2026-12/p-a6120d8e02f04f2b12b849f6 (cited), employment-contracts-act-1978-recopy-2026-12/p-638bf1e82e5e03cc312039c9 (cited), employment-contracts-act-1978-recopy-2026-12/p-90c710bf01982876c4d3850a (context), employment-contracts-act-1978-recopy-2026-12/p-4ae8aa2a281314333f6f349f (context), employment-contracts-act-1978-recopy-2026-12/p-1d53243d974bb86b9828ef47 (context), employment-contracts-act-1978-recopy-2026-12/p-e095f834432d080527937f37 (cited), employment-contracts-act-1978-recopy-2026-12/p-ff344a3bcaea2f28763e27e1 (context), employment-contracts-act-1978-recopy-2026-12/p-0fba22ef30c84a2e4765b228 (cited), employment-contracts-act-1978-recopy-2026-12/p-dffcaf1c169ee4f877187075 (context), temporary-work-act-1987/p-d048651c742be8156407bc54 (context), temporary-work-act-1987/p-3c05ae97a4d6be648e8c1bcb (cited), temporary-work-act-1987/p-eddad8ff3baf7756a324d0fa (context), labour-act-1971/p-3a095c551bbc51bfe5690552 (context), labour-act-1971/p-24b8107523ffe4cde0dd8232 (cited), labour-act-1971/p-0465b9ea7747191e34329882 (context), employment-contracts-act-1978-recopy-2026-12/p-ada54242bd381129218c6317 (context), employment-contracts-act-1978-recopy-2026-12/p-a072eff1b1d9ee2f9ca33ec3 (cited), employment-contracts-act-1978-recopy-2026-12/p-ccf359ce17276a7123e1e7a8 (context), employment-contracts-act-1978-recopy-2026-12/p-21e4c127deca6a76388d5d3a (context), employment-contracts-act-1978-recopy-2026-12/p-8442325fe3c77869af4cc4c3 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-2e634006-dfbf-4305-a627-793dff04b422","kind":"obligation","title":"Early termination of fixed-term contracts: indemnity up to double the notice pay; notice allowed in the first half (max six months) of the first contract, where a party that ends without that notice owes only the pay for the notice period; student contracts have their own short notice (art. 130)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-e0939b533a03a3e41ab1caf9","quote":"die gelijk is aan het bedrag van het loon dat verschuldigd is tot het bereiken van die termijn, zonder echter het dubbel te mogen overtreffen"},{"id":"e2","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-e0939b533a03a3e41ab1caf9","quote":"tijdens de eerste helft van de overeengekomen duurtijd en zonder dat de periode waarin opzegging mogelijk is zes maanden kan overschrijden, mits naleving van de opzeggingstermijnen bepaald in artikel 37/2."},{"id":"e3","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-e0939b533a03a3e41ab1caf9","quote":"slechts worden toegepast op de eerste overeenkomst die de partijen hebben gesloten."},{"id":"e4","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-e0939b533a03a3e41ab1caf9","quote":"<W 2013-12-26/08, art. 15, 080; Inwerkingtreding : 01-01-2014>"},{"sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-e0939b533a03a3e41ab1caf9","quote":"tijdens de eerste helft van de overeengekomen duurtijd van de overeenkomst en zonder dat de periode van zes maanden is overschreden","id":"e5"},{"sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-e0939b533a03a3e41ab1caf9","quote":"indigt zonder dringende reden en zonder inachtneming van de opzeggingstermijn vastgesteld in het eerste lid, is gehouden de andere partij een vergoeding te betalen die gelijk is aan het loon dat overeenstemt met hetzij de duur van de opzeggingstermijn bepaald in het eerste lid, hetzij het resterende gedeelte van die termijn.","id":"e6"},{"sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-012fed62ddf71e1f665977e8","quote":"Als de overeenkomst is gesloten voor een bepaalde tijd van minder dan drie maanden of voor een duidelijk omschreven werk waarvan de uitvoering normaal een tewerkstelling van minder dan drie maanden vergt, mag de werkgever, bij arbeidsongeschiktheid wegens ziekte of ongeval die meer dan zeven dagen duurt, de overeenkomst zonder vergoeding beëindigen, indien de periode van opzegging bedoeld in artikel 40, § 2, eerste lid is verstreken.","id":"e7"},{"sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-8c9e292b3e7c36c11e5e7fd9","quote":"Indien de arbeidsongeschiktheid ten gevolge van ziekte of ongeval van de werknemer aangeworven voor een bepaalde tijd van ten minste drie maanden of voor een duidelijk omschreven werk waarvan de uitvoering normaal een tewerkstelling van ten minste drie maanden vergt, zes maanden overtreft en indien de bij de overeenkomst vastgestelde tijd niet is verstreken of indien het werk dat het voorwerp van de overeenkomst uitmaakt niet werd verwezenlijkt, dan kan de werkgever te allen tijde aan de overeenkomst een einde maken mits vergoeding.","id":"e8"},{"sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-8c9e292b3e7c36c11e5e7fd9","quote":"Deze is gelijk aan het loon dat nog moest worden uitbetaald tijdens de overeengekomen tijd of tijdens de termijn die nog nodig is voor de verwezenlijking van het werk waarvoor de werknemer werd aangeworven met een maximum van drie maanden loon en onder aftrek van hetgeen betaald werd sedert het begin van de arbeidsongeschiktheid.","id":"e9"},{"sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-012fed62ddf71e1f665977e8","quote":"(1)<Ingevoegd bij W 2013-12-26/08, art. 10, 080; Inwerkingtreding : 01-01-2014>","id":"e10"},{"sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-8c9e292b3e7c36c11e5e7fd9","quote":"(1)<Ingevoegd bij W 2013-12-26/08, art. 11, 080; Inwerkingtreding : 01-01-2014>","id":"e11"},{"id":"e12","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-629f1c9093320d4be582811d","quote":"Deze titel regelt de tewerkstelling van studenten die tegen loon arbeid verrichten onder het gezag van een werkgever."},{"id":"e13","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-4d3e2d9035b659d357c9bc1a","quote":"Ieder van de partijen heeft het recht de overeenkomst te beëindigen door opzegging aan de andere partij."},{"id":"e14","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-4d3e2d9035b659d357c9bc1a","quote":"Wanneer de duur van de verbintenis één maand niet overschrijdt, bedraagt de opzeggingstermijn welke door de werkgever moet in acht genomen worden drie dagen en diegene die moet in acht genomen worden door de student één dag. Deze termijnen zijn respectievelijk zeven en drie dagen wanneer de duur van de verbintenis één maand overschrijdt."},{"id":"e15","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-638bf1e82e5e03cc312039c9","quote":"De eerste drie arbeidsdagen worden als proeftijd beschouwd. Tot bij het verstrijken van die tijdsduur mag ieder van de partijen de overeenkomst beëindigen, zonder opzegging noch vergoeding."},{"id":"e16","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-4193835a7f64c2751dff64d4","quote":"In geval van arbeidsongeschiktheid ten gevolge van ziekte of ongeval kan de werkgever een einde maken aan de overeenkomst indien de ongeschiktheid langer duurt dan zeven dagen, mits betaling van een vergoeding gelijk aan het loon overeenkomend hetzij met de duur van de opzeggingstermijn, hetzij met het nog te lopen gedeelte van die termijn."},{"id":"e17","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-a6120d8e02f04f2b12b849f6","quote":"Wanneer er geen geschrift is overeenkomstig de bepalingen van artikel 123, of wanneer in het opgestelde geschrift de vermeldingen ontbreken inzake de datum van het begin en van het einde van de uitvoering van de overeenkomst, het werkrooster of inzake de verwijzing naar het toepasselijke werkrooster in het arbeidsreglement, dan gelden voor de werkgever inzake deze overeenkomst dezelfde voorwaarden als voor de arbeidsovereenkomst voor onbepaalde tijd."},{"id":"e18","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-638bf1e82e5e03cc312039c9","quote":"zijn opeenvolgende proefperiodes verboden."},{"id":"e19","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-e095f834432d080527937f37","quote":"Gedurende de bij artikel 51 en 77/4 bedoelde periodes van volledige schorsing van de uitvoering van de overeenkomst of van gedeeltelijke arbeid heeft de werknemer het recht de overeenkomst zonder opzegging te beëindigen."},{"id":"e20","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-e095f834432d080527937f37","quote":"Als de in het artikel 50 bedoelde schorsing één maand overschrijdt, heeft de werknemer hetzelfde recht."},{"id":"e21","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-0fba22ef30c84a2e4765b228","quote":"kan in dienst worden genomen onder voorwaarden die afwijken van deze wet, wat de duur van de overeenkomst en de opzeggingstermijn betreft."},{"id":"e22","sourceId":"temporary-work-act-1987","passageId":"p-3c05ae97a4d6be648e8c1bcb","quote":"Behoudens strijdige overeenkomst worden de eerste drie arbeidsdagen als proeftijd beschouwd."},{"id":"e23","sourceId":"temporary-work-act-1987","passageId":"p-3c05ae97a4d6be648e8c1bcb","quote":"zonder opzegging noch vergoeding."},{"id":"e24","sourceId":"temporary-work-act-1987","passageId":"p-3c05ae97a4d6be648e8c1bcb","quote":"Wanneer een werknemer via opeenvolgende arbeidsovereenkomsten voor uitvoering van tijdelijke arbeid in dezelfde functie wordt tewerkgesteld, zijn opeenvolgende proefperiodes verboden."},{"id":"e25","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-e0939b533a03a3e41ab1caf9","quote":"Onverminderd het bepaalde in paragrafen 1 en 2, betaalt de werkgever die het bepaalde in artikel 40 van de arbeidswet van 16 maart 1971 niet in acht neemt, de in het derde lid van voormeld artikel 40 voorziene vergoeding."},{"id":"e26","sourceId":"labour-act-1971","passageId":"p-24b8107523ffe4cde0dd8232","quote":"een forfaitaire vergoeding betalen welke gelijk is aan het brutoloon voor zes maanden, onverminderd de vergoedingen aan de werkneemster verschuldigd in geval van verbreking van de arbeidsovereenkomst."},{"id":"e27","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-a072eff1b1d9ee2f9ca33ec3","quote":"§ 4. Is de overeenkomst voor bepaalde tijd gesloten in toepassing van op artikel 17, § 1, eerste lid, 1° en 3° tot 7°, van het koninklijk besluit van 28 november 1969"},{"id":"e28","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-a072eff1b1d9ee2f9ca33ec3","quote":"dan wordt de opzeggingstermijn in geval van opzegging door de werkgever of de werknemer bepaald in de overeenkomst en bedraagt deze minstens:\n1° 14 dagen indien de overeenkomst is gesloten voor een duur van minder dan zes maanden;\n2° een maand indien de overeenkomst is gesloten voor een duur van minstens zes maanden.\nVan de opzeggingstermijnen bepaald in het eerste lid, 1° en 2°, kan worden afgeweken door een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst."},{"id":"e29","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-a072eff1b1d9ee2f9ca33ec3","quote":"(2)<W 2022-03-17/11, art. 4, 102; Inwerkingtreding : 01-01-2022>"},{"id":"e30","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-a072eff1b1d9ee2f9ca33ec3","quote":"(§ 2. Is de overeenkomst voor bepaalde tijd gesloten in het kader van wedertewerkstellingsprogramma's, bedoeld in artikel 6, § 1, IX, 2°, van de bijzondere wet van 8 augustus 1980 tot hervorming der instellingen, dan heeft de werknemer het recht om die op te zeggen."},{"id":"e31","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-8442325fe3c77869af4cc4c3","quote":"De opzeggingstermijn die de werknemer moet naleven, wordt verkort tot zeven dagen in het kader van wedertewerkstellingsprogramma's"}],"actor":{"text":"Party ending a fixed-term or specific-work contract early without urgent reason (student contracts follow their own rules, see the exceptions).","evidenceIds":["e1","e12"]},"action":{"text":"Subject to the exceptions below, owes an indemnity equal to the pay until the end of the term, capped at double the pay for the notice period that would apply to an open-ended contract.","evidenceIds":["e1"]},"exceptions":[{"text":"Either party may end it with art. 37/2 notice during the first half of the agreed term, for at most six months; for successive contracts only the first one.","evidenceIds":["e2","e3"]},{"text":"A party that ends the contract without urgent reason in that same period (first half of the agreed term, at most six months; first contract only) without observing the notice does not owe the indemnity up to the end of the term, but only the pay for the notice period or for the part of it still to run (art. 40, § 2, fourth paragraph).","evidenceIds":["e5","e6","e3"]},{"text":"Incapacity for work through illness or accident, contract for a fixed term of less than three months (or specific work that normally takes less than three months): the employer may end the contract without indemnity when the incapacity lasts more than seven days and the period in which notice is possible under art. 40, § 2, first paragraph, has passed (art. 37/9).","evidenceIds":["e7","e10"]},{"text":"Incapacity for work through illness or accident, contract for a fixed term of at least three months (or specific work that normally takes at least three months): once the incapacity exceeds six months, the employer may end the contract at any time against an indemnity equal to the pay still due for the agreed term or for the time needed to complete the work, at most three months' pay, less what was paid since the incapacity began (art. 37/10).","evidenceIds":["e8","e9","e11"]},{"text":"Student contracts (title VII of the Act) have their own rules. Either party may end the contract by notice, and art. 130 does not limit this to the first half of the term: three days for the employer and one day for the student where the engagement does not exceed one month, seven and three days where it does. During the first three working days either party may end it without notice or compensation, but successive trial periods in the same function are prohibited (art. 127). When incapacity through illness or accident lasts more than seven days, the employer may end it against an indemnity equal to the pay for the notice period or for the part of it still to run (art. 129, the special rule for students). An employer whose student contract lacks the required writing is bound as under an open-ended contract (art. 126). See lk-d669b23c-e04d-46f2-95a1-aca2c01fd825 and lk-e53ded3a-6476-4e41-b038-181dc63802c4.","evidenceIds":["e12","e13","e14","e15","e16","e17","e18"]},{"text":"A worker may end the contract without notice during full suspension or partial work for lack of work for economic reasons (arts. 51 and 77/4), and also when suspension for bad weather (art. 50) exceeds one month (art. 37/7, § 1). The text gives this right without distinguishing open-ended from fixed-term contracts.","evidenceIds":["e19","e20"]},{"text":"A replacement contract may contain its own terms on duration and notice (art. 11ter; see lk-4a87503f-a2c6-45c5-a806-049693287cd9).","evidenceIds":["e21"]},{"text":"Contracts for temporary work under the Act of 24 July 1987: unless otherwise agreed, the first three working days are a trial period in which either party may end the contract without notice or compensation (art. 5 of that Act; successive trial periods in the same function are prohibited).","evidenceIds":["e22","e23","e24"]},{"text":"Special dismissal protection is not set aside by these rules. An employer that ends the contract of a pregnant employee in breach of art. 40 of the Labour Act pays six months' gross pay on top (art. 40, § 5; see lk-bcb9134e-2986-48e7-b0f6-4bd3bb337d6e).","evidenceIds":["e25","e26"]},{"text":"Fixed-term contracts concluded under art. 17, § 1, first paragraph, 1° and 3° to 7°, of the royal decree of 28 November 1969, in compliance with all conditions of that article: employer and employee can end the contract by notice. The contract sets the period, at least 14 days where the contract is for less than six months and at least one month where it is for six months or more. A collective agreement declared generally binding may depart from this (art. 37, § 4, in force 1 January 2022).","evidenceIds":["e27","e28","e29"]},{"text":"Fixed-term contracts in a re-employment programme referred to in art. 6, § 1, IX, 2°, of the Special Act of 8 August 1980: the worker may end the contract by notice (art. 37, § 2), of seven days (art. 37/5).","evidenceIds":["e30","e31"]}],"limitations":["Research package rq-c40633f1c74f5c00fb08d289bf0d25dd; reading of the archived Justel consolidated text of the Act of 3 July 1978 on employment contracts (law), text updated to 15 June 2026.","Amendments after 15 June 2026, implementing royal decrees, sector agreements, current applicability and effective period are unverified except where the footnoted entry-into-force dates are quoted.","Indemnity computed under art. 39.","No executable rule; empty collections do not imply absence.","Title VII does not say in so many words what is owed when a student contract is ended without the notice of art. 130 and outside art. 129; that is not settled here.","Evidence repair, 29 December 2026: the quotations from employment-contracts-act-1978 now cite the fresh official Justel copy archived as employment-contracts-act-1978-recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-01-01","evidenceIds":["e4","e10","e11"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 40, Art. 37/9, Art. 37/10. An earlier wording may have applied before this date. The exception of art. 37, § 4, applies from 1 January 2022."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-3da30e99-69ab-4ba0-8671-9585238db164

- inputSha256: `9199f32b9d5d083c8b0e8ee6cb9948be1ec612feea01ab1219337ff12bef27e5`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978-recopy-2026-12/p-4ae8aa2a281314333f6f349f (context), employment-contracts-act-1978-recopy-2026-12/p-a6120d8e02f04f2b12b849f6 (cited), employment-contracts-act-1978-recopy-2026-12/p-638bf1e82e5e03cc312039c9 (context), employment-contracts-act-1978-recopy-2026-12/p-84cb47c1f964c71563711595 (context), employment-contracts-act-1978-recopy-2026-12/p-1479940fe2896f923ad29af6 (cited), employment-contracts-act-1978-recopy-2026-12/p-35846d3fa7b5fd11dd394afa (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3da30e99-69ab-4ba0-8671-9585238db164","kind":"obligation","title":"Employment Contracts Act art. 126, second and third paragraphs: without a written student contract, or without its start and end dates or the work schedule or a reference to it in the work rules, the employer is bound as under an open-ended contract","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-a6120d8e02f04f2b12b849f6","quote":"Wanneer er geen geschrift is overeenkomstig de bepalingen van artikel 123, of wanneer in het opgestelde geschrift de vermeldingen ontbreken inzake de datum van het begin en van het einde van de uitvoering van de overeenkomst, het werkrooster of inzake de verwijzing naar het toepasselijke werkrooster in het arbeidsreglement, dan gelden voor de werkgever inzake deze overeenkomst dezelfde voorwaarden als voor de arbeidsovereenkomst voor onbepaalde tijd."},{"id":"e2","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-a6120d8e02f04f2b12b849f6","quote":"Het vorige lid is niet van toepassing wanneer de werkgever kan bewijzen dat het ontbreken van de vermelding van het werkrooster of van de verwijzing naar het toepasselijk werkrooster in het arbeidsreglement de student geen enkele schade berokkent."},{"id":"e3","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-a6120d8e02f04f2b12b849f6","quote":"Art. 126. <W 1995-03-21/32, art. 3, 034; Inwerkingtreding : 01-05-1995>"},{"id":"e4","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-a6120d8e02f04f2b12b849f6","quote":"dan kunnen de overeenkomsten voor een tewerkstelling welke bij deze wet is bedoeld, door de studenten te allen tijde worden beëindigd zonder naleving van een opzeggingstermijn en zonder vergoeding.) <W 2002-02-21/39, art. 4, 052; Inwerkingtreding : onbepaald >"},{"id":"e5","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-1479940fe2896f923ad29af6","quote":"moet voor ieder student afzonderlijk schriftelijk worden vastgesteld uiterlijk op het tijdstip waarop hij in dienst treedt."}],"actor":{"text":"Employer of a student.","evidenceIds":["e1"]},"action":{"text":"Is bound, for that contract, by the same conditions as under an open-ended employment contract.","evidenceIds":["e1"]},"conditions":[{"text":"This applies where there is no writing as art. 123 requires (for each student separately, at the latest when the student starts).","evidenceIds":["e1","e5"]},{"text":"It also applies where the writing lacks the start and end dates of performance, or lacks both the work schedule and a reference to the applicable schedule in the work rules. On this reading of the text, a reference to the schedule in the work rules is enough.","evidenceIds":["e1"]}],"exceptions":[{"text":"It does not apply where the employer proves that the missing work schedule, or the missing reference to the schedule in the work rules, causes the student no harm. The Act gives no such proof for missing dates or a missing writing.","evidenceIds":["e2"]}],"timing":[{"text":"The archived first paragraph of art. 126, in the version of the Act of 21 February 2002, lets the student end the contract at any time without notice or compensation where there is no writing or the data were not declared to social security. Its entry into force is marked as undetermined, so it is not stated as a rule in force.","evidenceIds":["e4"]}],"limitations":["Read in the archived Justel consolidation of the Employment Contracts Act of 3 July 1978 (employment-contracts-act-1978-recopy-2026-12, Dutch, text updated to 15 June 2026). The Belgian Official Gazette was not checked.","Which version of the first paragraph of art. 126 is in force today is UNKNOWN; the archive shows only the version with an undetermined start.","The notice periods of the student contract are in lk-d669b23c-e04d-46f2-95a1-aca2c01fd825.","The duty to send copies is in lk-ac6d166f-d453-41fe-9d81-51298c94f6c1.","Split on 29 December 2026 from lk-de593022-dac8-4286-97ca-44c8d7b64efb; this record states only the consequences of a missing or incomplete student contract.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"1995-05-01","evidenceIds":["e3"],"note":"Start of art. 126 as replaced by the Act of 21 March 1995; the second and third paragraphs carry no later marker."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-29"},"relationships":[{"type":"SPLIT_FROM","target":"lk-de593022-dac8-4286-97ca-44c8d7b64efb","evidenceIds":["e1"],"note":"Atomic successor: the consequences of a missing or incomplete student contract."}]}
```

## lk-3dfbee39-2b7e-4685-9df5-34ecc66199cb

- inputSha256: `9814535cd4f00a17fdcc83732447f319ac50aee772b856e31d672278724cafd2`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978-recopy-2026-12/p-e0939b533a03a3e41ab1caf9 (context), employment-contracts-act-1978-recopy-2026-12/p-3f8f1312406a9590e3564e0a (cited), employment-contracts-act-1978-recopy-2026-12/p-6a6e3656004858526df9ce7c (context), employment-rate-outplacement-act-2001-09-05/p-26d8645c61a151589361c500 (context), employment-rate-outplacement-act-2001-09-05/p-fe8540e0ece8047cbe237769 (cited), employment-rate-outplacement-act-2001-09-05/p-ea64daa6cc8e1070b359d99f (context), pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01/p-3ded8916a024bcddd03c9fd6 (context), pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01/p-0b878b415bae24256ef2479b (cited), pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01/p-dd6d9f4f925924ef38ada47a (context), pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01/p-866bc7abacc2acd323f1d8af (context), pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01/p-41f78b25fbc12f2017e5e2d7 (cited), pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01/p-539e1c2df114f347df85d533 (context), pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01/p-1eb2a3c6dc9aa0f6ae1c7595 (context), pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01/p-06db199d5746754c256112d9 (cited), pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01/p-1c22162b047433d3c85d1c9f (cited), pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01/p-009f716ae960c5abc928a8c5 (context), pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01/p-cee405e355afe2724b130933 (cited), pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01/p-756ad077f3e3ea466692ed3e (context), pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01/p-a270bfe29fb49d05465928cd (cited), pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01/p-fe3f18ff4737f949c64ade3a (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-17033e0032462715d4293e1c (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-b6ca515416c651065e621c86 (cited), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-0ebf6cebaec868fc0a59dfe9 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-b9fb6dfb444d47445cce1e82 (cited), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-34f784e3a90d957b73674d61 (cited), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-0501b979864c994a65b40cda (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-c7eab7fa81c14d1aa65787b9 (context), nlc-cba-82-outplacement-45-plus/p-c27f9292f4d774c3451985ef (context), nlc-cba-82-outplacement-45-plus/p-b50b5852d4424fe372806b71 (cited), nlc-cba-82-outplacement-45-plus/p-c7039adeb67aaa1ea7e4eaec (context), nlc-cba-82-outplacement-45-plus/p-f33a142bc7709f0e26d5b9db (context), nlc-cba-82-outplacement-45-plus/p-435a18bc52b5d36c866a01ab (cited), nlc-cba-82-outplacement-45-plus/p-1b507e636399fa6f160f7556 (cited), nlc-cba-82-outplacement-45-plus/p-fce6e65ca398457bbfa21fcb (context), employment-rate-outplacement-act-2001-09-05/p-4635cb65472e233388b7025b (context), employment-rate-outplacement-act-2001-09-05/p-3768614cc70d51f9428cd71f (cited), employment-rate-outplacement-act-2001-09-05/p-3409c21bd8fff6e0ad5cb059 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3dfbee39-2b7e-4685-9df5-34ecc66199cb","kind":"obligation","title":"During notice the worker may be absent with pay to seek a new job: one day a week in the last 26 weeks, half a day before; outplacement hours count towards it","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-3f8f1312406a9590e3564e0a","quote":"Tijdens de opzeggingstermijn mag de werknemer, binnen de grenzen bepaald in de paragrafen 2 tot 4, met behoud van loon van het werk wegblijven om een nieuwe dienstbetrekking te zoeken."},{"id":"e2","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-3f8f1312406a9590e3564e0a","quote":"Tijdens de laatste zesentwintig weken van de opzeggingstermijn mag de werknemer van dit recht om van het werk afwezig te zijn een- of tweemaal per week gebruik maken mits de duur van deze afwezigheid in totaal niet meer dan een arbeidsdag per week bedraagt."},{"id":"e3","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-3f8f1312406a9590e3564e0a","quote":"in verhouding tot de duur van zijn arbeidsprestaties."},{"id":"e4","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-3f8f1312406a9590e3564e0a","quote":"Tijdens de voorafgaande periode mag hij slechts één halve dag per week afwezig zijn."},{"id":"e5","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-3f8f1312406a9590e3564e0a","quote":"tijdens de volledige duur van de opzeggingstermijn een- of tweemaal per week van het werk afwezig zijn mits de duur van deze afwezigheid in totaal niet meer dan een arbeidsdag per week bedraagt."},{"id":"e6","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-3f8f1312406a9590e3564e0a","quote":"<W 2013-12-26/08, art. 16, 080; Inwerkingtreding : 01-01-2014>"},{"id":"e7","sourceId":"employment-rate-outplacement-act-2001-09-05","passageId":"p-fe8540e0ece8047cbe237769","quote":"van minstens 30 weken, heeft de werknemer recht op een ontslagpakket bestaande uit :"},{"id":"e8","sourceId":"employment-rate-outplacement-act-2001-09-05","passageId":"p-fe8540e0ece8047cbe237769","quote":"De tijd die wordt besteed aan deze outplacementbegeleiding wordt aangerekend op de tijd gedurende dewelke de werknemer met behoud van loon van het werk mag wegblijven om een nieuwe dienstbetrekking te zoeken krachtens artikel 41 van voormelde wet van 3 juli 1978;"},{"id":"e9","sourceId":"employment-rate-outplacement-act-2001-09-05","passageId":"p-fe8540e0ece8047cbe237769","quote":"een outplacementbegeleiding van 60 uren."},{"id":"e10","sourceId":"pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01","passageId":"p-0b878b415bae24256ef2479b","quote":"waarop het ontslag is gegeven en die geniet van een opzegtermijn of"},{"id":"e11","sourceId":"pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01","passageId":"p-0b878b415bae24256ef2479b","quote":"een compenserende opzegvergoeding van minder dan 30 weken, heeft"},{"id":"e12","sourceId":"pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01","passageId":"p-0b878b415bae24256ef2479b","quote":"beëindigd en die de leeftijd van 45 jaar heeft bereikt op het moment"},{"id":"e13","sourceId":"pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01","passageId":"p-0b878b415bae24256ef2479b","quote":"40 jaar heeft bereikt, die geniet van een opzegtermijn of een compen-"},{"id":"e14","sourceId":"pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01","passageId":"p-0b878b415bae24256ef2479b","quote":"de categorie I en IA."},{"id":"e15","sourceId":"pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01","passageId":"p-41f78b25fbc12f2017e5e2d7","quote":"Art. 15. Wanneer de begeleiding plaatsvindt tijdens de opzegging-"},{"id":"e16","sourceId":"pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01","passageId":"p-41f78b25fbc12f2017e5e2d7","quote":"stermijn worden vanaf het begin van de begeleiding de afwezigheids-"},{"id":"e17","sourceId":"pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01","passageId":"p-41f78b25fbc12f2017e5e2d7","quote":"arbeidsovereenkomsten, om een nieuwe betrekking te zoeken vermin-"},{"id":"e18","sourceId":"pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01","passageId":"p-41f78b25fbc12f2017e5e2d7","quote":"derd met de uren van begeleiding ten belope van, naargelang het geval,"},{"id":"e19","sourceId":"pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01","passageId":"p-41f78b25fbc12f2017e5e2d7","quote":"een halve arbeidsdag of een arbeidsdag per week."},{"id":"e20","sourceId":"pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01","passageId":"p-06db199d5746754c256112d9","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage"},{"id":"e21","sourceId":"pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01","passageId":"p-1c22162b047433d3c85d1c9f","quote":"Gegeven te Brussel, 1 september 2024."},{"id":"e22","sourceId":"pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01","passageId":"p-cee405e355afe2724b130933","quote":"BELGISCH STAATSBLAD — 09.10.2024 — MONITEUR BELGE 118677"},{"id":"e23","sourceId":"pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01","passageId":"p-a270bfe29fb49d05465928cd","quote":"die wordt besteed aan deze outplacementbegeleiding wordt aangere-"},{"id":"e24","sourceId":"pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01","passageId":"p-a270bfe29fb49d05465928cd","quote":"kend op de tijd gedurende dewelke de arbeider met behoud van loon"},{"id":"e25","sourceId":"pc124-training-extension-cao-2026-02-05-binding-2026-08-27","passageId":"p-b6ca515416c651065e621c86","quote":"Deze collectieve arbeidsovereenkomst treedt in werking op 1 juli 2023 en verstrijkt op 31 december 2026."},{"id":"e26","sourceId":"pc124-training-extension-cao-2026-02-05-binding-2026-08-27","passageId":"p-34f784e3a90d957b73674d61","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 5 februari 2026"},{"id":"e27","sourceId":"pc124-training-extension-cao-2026-02-05-binding-2026-08-27","passageId":"p-b9fb6dfb444d47445cce1e82","quote":"27 AUGUSTUS 2026. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard"},{"id":"e28","sourceId":"nlc-cba-82-outplacement-45-plus","passageId":"p-b50b5852d4424fe372806b71","quote":"Wanneer de outplacementbegeleiding plaatsvindt tijdens de opzeggingstermijn, worden de begeleidingsuren aan-\ngerekend op de tijd dat de werknemer op grond van artikel 41 van de arbeidsovereenkomstenwet van 3 juli 1978\nafwezig mag zijn om een nieuwe betrekking te zoeken ten belope van :\n- een arbeidsdag per week in de gevallen waarin door de artikelen 64, 85 en 115 van die wet een afwezigheid\nvan maximum een arbeidsdag per week wordt toegestaan;\n- een halve arbeidsdag per week in de gevallen waarin door genoemde artikelen een afwezigheid van maximum\neen halve arbeidsdag per week wordt toegestaan."},{"id":"e29","sourceId":"nlc-cba-82-outplacement-45-plus","passageId":"p-435a18bc52b5d36c866a01ab","quote":"deze collectieve arbeidsovereenkomst van toepassing op de werknemers die verbonden zijn\nmet een arbeidsovereenkomst en onderworpen zijn aan de bepalingen van de wet van 5 december 1968"},{"id":"e30","sourceId":"nlc-cba-82-outplacement-45-plus","passageId":"p-1b507e636399fa6f160f7556","quote":"2° op het ogenblik van het ontslag is hij minstens vijfenveertig jaar;\n3° op het ogenblik van het ontslag heeft hij ten minste één jaar ononderbroken dienstanciënniteit bij de\nwerkgever."},{"id":"e31","sourceId":"employment-rate-outplacement-act-2001-09-05","passageId":"p-3768614cc70d51f9428cd71f","quote":"Deze afdeling is van toepassing op de werknemers die niet genieten van de bepalingen van afdeling 1"}],"actor":{"text":"Employee serving a notice period.","evidenceIds":["e1"]},"action":{"text":"May be absent with pay to seek a new job within the limits; outplacement hours count towards that absence as stated in the exceptions.","evidenceIds":["e1","e2","e8"]},"conditions":[{"text":"Part-time workers pro rata.","evidenceIds":["e3"]}],"exceptions":[{"text":"Outplacement, notice of at least 30 weeks given by the employer: the 60 hours of guidance are not extra paid absence. The time spent on them is charged against the paid absence of art. 41 (art. 11/6, § 1, 1°, of the Act of 5 September 2001).","evidenceIds":["e7","e8","e9"]},{"text":"PC 124 manual workers with sectoral outplacement through Constructiv: the same charging applies with notice of at least 30 weeks (art. 17 of the PC 124 agreement of 14 September 2023, 183902/CO/124). It also applies with shorter notice, for the workers whom that agreement gives guidance (from age 45, or from age 40 in wage categories I and IA, among others): from the start of the guidance the art. 41 absence is reduced by the guidance hours, by up to half a working day or one working day a week as the case may be (art. 15). The agreement was made generally binding by the royal decree of 1 September 2024 (Belgian Official Gazette of 9 October 2024); the agreement of 5 February 2026, made generally binding by the royal decree of 27 August 2026, sets its end at 31 December 2026.","evidenceIds":["e10","e11","e12","e13","e14","e15","e16","e17","e18","e19","e20","e21","e22","e23","e24","e25","e26","e27"]},{"text":"Workers with outplacement under National Labour Council agreement no. 82 (among other conditions: at least 45 years old and one year of uninterrupted service at dismissal, and not covered by the scheme for notice of at least 30 weeks): guidance hours during the notice period are charged against the art. 41 absence, up to one working day or half a working day a week, depending on which absence art. 41 allows (art. 11 of the agreement).","evidenceIds":["e28","e29","e30","e31"]}],"quantities":[{"text":"Last 26 weeks: once or twice a week, max one working day a week; before that, half a day a week; with outplacement guidance under chapter V of the Act of 5 September 2001, max one working day a week for the whole notice, and the time spent on the guidance is charged against that absence as stated in the exceptions.","evidenceIds":["e2","e4","e5","e8","e17","e18","e19"]}],"limitations":["Research package rq-c40633f1c74f5c00fb08d289bf0d25dd; reading of the archived Justel consolidated text of the Act of 3 July 1978 on employment contracts (law), text updated to 15 June 2026.","Amendments after 15 June 2026, implementing royal decrees, sector agreements, current applicability and effective period are unverified except where the footnoted entry-into-force dates are quoted.","Absence type for time records and payroll mapping; not a computed rule.","No executable rule; empty collections do not imply absence.","The quotations e4 and e5 support the half day before the last 26 weeks and the outplacement rule of art. 41, § 3.","Agreement no. 82 is archived in a coordinated text up to agreement no. 82bis of 17 July 2007 (nlc-cba-82-outplacement-45-plus). Its art. 11 still names arts. 64, 85 and 115 of the Employment Contracts Act for the absence limits. The royal decrees that declared the agreement generally binding, and any later amendment, were not read. No PC 124 rule after 31 December 2026 was found in the archive.","Evidence repair, 29 December 2026: the quotations from employment-contracts-act-1978 now cite the fresh official Justel copy archived as employment-contracts-act-1978-recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-01-01","evidenceIds":["e6"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 41. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-6e09bd43-bdd9-45c7-ab8e-9228361e0b03

- inputSha256: `66588b797ed408cf142f579242a0d29e63c1056d652e9b6598ca62001909ae0d`
- dependencyDigests: `{"lk-f7cb768c-bbd0-4c04-a624-bc6afec56219": "c6080623cf2a6dbb9160245fd6c0c64445c1675e56cc331c37685deef1bd1cd8"}`
- passages: employment-contracts-act-1978-recopy-2026-12/p-04f6c8284be252cc71db278d (context), employment-contracts-act-1978-recopy-2026-12/p-d493bc2161fbf74de7a68238 (cited), employment-contracts-act-1978-recopy-2026-12/p-31d9ac01945dff6c62706898 (context), employment-contracts-act-1978-recopy-2026-12/p-12f1f784d99167a8ef655d55 (context), employment-contracts-act-1978-recopy-2026-12/p-1c7ab48c45bf2c17af9af3d6 (cited), employment-contracts-act-1978-recopy-2026-12/p-919e14292599ce4d64ae846b (context), employment-contracts-act-1978-recopy-2026-12/p-145d86fa06a41355bf2f0453 (context), employment-contracts-act-1978-recopy-2026-12/p-5e90c29e78d79bc7187961fe (cited), employment-contracts-act-1978-recopy-2026-12/p-93a6aa025365ae55f007b75f (cited), employment-contracts-act-1978-recopy-2026-12/p-33761c146c9f54f6f45484a7 (cited), employment-contracts-act-1978-recopy-2026-12/p-92278fa94c3197b996434662 (context), employment-contracts-act-1978-recopy-2026-12/p-4e5463d1eae91163b8291f2c (context), employment-contracts-act-1978-recopy-2026-12/p-afab4b4a0761b5a329647668 (context), employment-contracts-act-1978-recopy-2026-12/p-de9fd65be2fb90befd11ddbb (cited), employment-contracts-act-1978-recopy-2026-12/p-9206c05e2de15eb75ff2a5ee (context), association-work-act-2020-12-24/p-3945f685b62929a9bd8a72cf (context), association-work-act-2020-12-24/p-e54550060ba14eee90adb94c (cited), association-work-act-2020-12-24/p-dfb0d78a200c88573eedf6fe (context), employment-contracts-act-1978-recopy-2026-12/p-c9d6654cfd0e261e05ff81ee (context), employment-contracts-act-1978-recopy-2026-12/p-cf9fc511be76eb0ee0e5b67f (cited), employment-contracts-act-1978-recopy-2026-12/p-3019e10605dd5c7789217332 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6e09bd43-bdd9-45c7-ab8e-9228361e0b03","kind":"financial","title":"Technical disruption in the undertaking suspends a manual worker's contract; the worker keeps the normal wage during a period of seven days from the date of the disruption, for the days of ordinary activity in it (art. 56), the day interrupted and paid under art. 27 counting as the first, and loses it by refusing suitable replacement work (Employment Contracts Act art. 49, section 1, first to third paragraphs)","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-d493bc2161fbf74de7a68238","quote":"In geval van technische stoornis in de onderneming wordt de uitvoering van de overeenkomst geschorst. Tijdens een periode van zeven dagen te rekenen vanaf de datum van deze technische stoornis, behoudt de werkman zijn recht op het normale loon."},{"id":"e2","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-d493bc2161fbf74de7a68238","quote":"De arbeidsdag die onderbroken werd wegens deze technische stoornis en die aan de werkman betaald wordt ingevolge het bepaalde in artikel 27, moet beschouwd worden als de eerste dag van de periode van zeven dagen."},{"id":"e3","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-d493bc2161fbf74de7a68238","quote":"De werkman verliest zijn recht op het bij het eerste lid vastgestelde loon, wanneer hij weigert elk vervangingswerk te aanvaarden dat overeenstemt met zijn lichamelijke en verstandelijke geschiktheden en verenigbaar is met zijn beroepskwalificatie."},{"id":"e4","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-d493bc2161fbf74de7a68238","quote":"Nochtans is die weigering op zichzelf geen dringende reden"},{"id":"e5","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-1c7ab48c45bf2c17af9af3d6","quote":"De uitvoering van de arbeidsovereenkomst kan bij toepassing van de artikelen 49, 50 en 51 maar worden geschorst, wanneer de werknemer al zijn volledige dagen inhaalrust waarop hij recht heeft"},{"id":"e6","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-5e90c29e78d79bc7187961fe","quote":"De bepalingen van deze titel gelden voor de arbeidsovereenkomst voor werklieden."},{"id":"e7","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-33761c146c9f54f6f45484a7","quote":"De arbeidsovereenkomst voor werklieden is de overeenkomst waarbij een werknemer, de werkman, zich verbindt, tegen loon, onder gezag"},{"id":"e8","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-93a6aa025365ae55f007b75f","quote":"Zij is niet van toepassing op de personen die onder de toepassing vallen van de wet van 24 december 2020 betreffende het verenigingswerk"},{"id":"e9","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-93a6aa025365ae55f007b75f","quote":"<W 2020-12-24/08, art. 44, 099; Inwerkingtreding : 01-01-2021>"},{"id":"e10","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-d493bc2161fbf74de7a68238","quote":"<W 2012-06-22/02, art. 10, 076; Inwerkingtreding : 01-10-2012 (zie KB 2012-09-20/23, art. 7, 1°)>"},{"id":"e11","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-1c7ab48c45bf2c17af9af3d6","quote":"<W 2003-04-22/40, art. 3, 056; Inwerkingtreding : 13-05-2003>"},{"id":"e12","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-de9fd65be2fb90befd11ddbb","quote":"Inwerkingtreding : 1 september 1978"},{"id":"e13","sourceId":"association-work-act-2020-12-24","passageId":"p-e54550060ba14eee90adb94c","quote":"Deze wet treedt in werking op 1 januari 2021 en treedt buiten werking op 31 december 2021."},{"id":"e14","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-1c7ab48c45bf2c17af9af3d6","quote":"moet eveneens worden verdaagd zolang"},{"id":"e15","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-cf9fc511be76eb0ee0e5b67f","quote":"heeft de werkman enkel recht op het normale loon voor de dagen van gewone activiteit waarvoor hij aanspraak had kunnen maken op loon, indien hij niet in de onmogelijkheid had verkeerd om te werken. <W 2004-07-09/30, art. 294, 058; Inwerkingtreding : 25-07-2004>"},{"id":"e16","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-cf9fc511be76eb0ee0e5b67f","quote":"Tijdens de periodes en verloven, vastgesteld bij (de bepalingen van de artikelen 28, 2°bis, 30, 30ter, [1 30sexies,]1 49, 51, 52, 54 en 55)"},{"id":"e17","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-cf9fc511be76eb0ee0e5b67f","quote":"Het normale loon wordt berekend volgens de wetgeving op de feestdagen."},{"id":"e18","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-cf9fc511be76eb0ee0e5b67f","quote":"(De Koning kan op advies van de Nationale Arbeidsraad afwijken van de regel voorzien in het eerste lid.)"},{"id":"e19","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-cf9fc511be76eb0ee0e5b67f","quote":"De Koning kan, na advies van het bevoegde paritair comité of van de Nationale Arbeidsraad, een andere wijze van berekening van het normale loon vaststellen."}],"actor":{"text":"Employer of a manual worker whose contract is suspended because of a technical disruption in the undertaking.","evidenceIds":["e1","e6"]},"action":{"text":"The performance of the contract is suspended in case of a technical disruption in the undertaking; during a period of seven days from the date of the disruption the worker keeps the right to the normal wage, within the limit of art. 56 (see the conditions) (art. 49, section 1, first paragraph).","evidenceIds":["e1"]},"conditions":[{"text":"Scope: art. 49 belongs to the title of the Act whose provisions apply to the employment contract for manual workers (art. 47); that contract is one by which a worker undertakes, for wages and under an employer's authority, to perform mainly manual work (art. 2). Art. 1, third paragraph, still excludes persons under the Act of 24 December 2020 on association work, where the conditions of its article 42 are met; that Act ceased to have effect on 31 December 2021 (its art. 72), so the exclusion has no practical effect for work after that date.","evidenceIds":["e6","e7","e8","e13"]},{"text":"Art. 51bis (cumulative): a suspension under art. 49 is possible only once the worker has been granted all the full days of compensatory rest due, and, where art. 20bis of the Labour Act of 16 March 1971 applies, must also be postponed as long as the worker's hours exceed the average weekly working time over the period before the suspension (record lk-f7cb768c-bbd0-4c04-a624-bc6afec56219).","evidenceIds":["e5","e14"]},{"text":"Within the period of seven days the normal wage is due only for the days of ordinary activity for which the worker could have claimed wages had he been able to work, so days on which he would not have worked carry no wage. The normal wage is calculated under the legislation on public holidays. The King may derogate from the first rule and may set another method of calculation (art. 56).","evidenceIds":["e16","e15","e17","e18","e19"]}],"exceptions":[{"text":"The worker loses the seven days' wage if he refuses any replacement work that matches his physical and intellectual abilities and is compatible with his professional qualification; that refusal is not in itself an urgent reason justifying termination of the contract (art. 49, section 1, third paragraph).","evidenceIds":["e3","e4"]}],"timing":[{"text":"The seven days run from the date of the technical disruption; the working day interrupted by the disruption and paid to the worker under art. 27 counts as the first of the seven days (art. 49, section 1, second paragraph).","evidenceIds":["e1","e2"]}],"limitations":["Text read in the archived Justel consolidation of the Employment Contracts Act of 3 July 1978 (employment-contracts-act-1978, Dutch; text updates to 15 June 2026); force on 16 December 2026 was not verified against the Belgian Official Gazette.","These paragraphs carry no amendment footnote in the consolidation (the section number '1' was added by the Act of 22 June 2012, in force 1 October 2012); their original entry into force was not read. Art. 49 does not say whether the seven days of the period are calendar days or working days; that stays unknown here. Art. 56 settles only which days in the period are paid.","The notices to the RVA and their six-day wage sanction (record lk-9f951b8b-0e76-472d-a2ee-a0c01df27704), the director's refusal of recognition (lk-7823248d-f82c-451b-a357-277e5dd9182c), the works-council information (lk-3c3205df-d0b1-4d97-a559-66fc9e84750b) and the monthly first-day notice of section 2 (lk-5773e314-e4ff-483e-a247-4d7e4060ecfb; its sanction lk-fc92807d-2576-445a-a9fe-c919678c198a) are separate records. Sector agreements of PC 124 on technical disruption, if any, were not read.","LR5 improvement 2026-12-16: split from the compound record lk-5cc8baa7-45fa-4bec-b0ba-b8e393623055, which joined several independently amendable rules of the same article. This successor states only the suspension and the seven days' normal wage with the art. 27 first day and the replacement-work exception.","Research proposition, not validated; not legal advice and not an executable rule; empty collections mean not recorded, not that none exist.","Evidence repair, 29 December 2026: the quotations from employment-contracts-act-1978 now cite the fresh official Justel copy archived as employment-contracts-act-1978-recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived.","Art. 56 of the Act: its first paragraph has the quoted rule from 25 July 2004; the only later change, from 1 January 2019, added art. 30sexies to the listed articles. Whether a royal decree sets a derogation or another calculation for this case was not checked."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-5cc8baa7-45fa-4bec-b0ba-b8e393623055","evidenceIds":["e1"],"note":"Atomic successor: suspension and seven days' normal wage under art. 49, section 1, first to third paragraphs."},{"type":"DEPENDS_ON","target":"lk-f7cb768c-bbd0-4c04-a624-bc6afec56219","evidenceIds":["e5"],"note":"Art. 51bis: a suspension under art. 49 is possible only after all full compensatory rest days due have been granted (target record)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-01-01","evidenceIds":["e9","e10","e11","e12"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 1, Art. 49, Art. 51bis, Art. 47, Art. 2. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-9f951b8b-0e76-472d-a2ee-a0c01df27704

- inputSha256: `e0ab953a4b517a3ee4239d6ccc392c64e6f4ce70fd4bdebdc0cf0587abf0cb94`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978-recopy-2026-12/p-04f6c8284be252cc71db278d (context), employment-contracts-act-1978-recopy-2026-12/p-d493bc2161fbf74de7a68238 (cited), employment-contracts-act-1978-recopy-2026-12/p-31d9ac01945dff6c62706898 (context), rva-communications-royal-decree-2011/p-2f9920b1d692f59a3ec504fc (context), rva-communications-royal-decree-2011/p-f76744394b2b52d6650bacea (cited), rva-communications-royal-decree-2011/p-4dca780e033145e94c78620e (context), employment-contracts-act-1978-recopy-2026-12/p-145d86fa06a41355bf2f0453 (context), employment-contracts-act-1978-recopy-2026-12/p-5e90c29e78d79bc7187961fe (cited), employment-contracts-act-1978-recopy-2026-12/p-93a6aa025365ae55f007b75f (cited), employment-contracts-act-1978-recopy-2026-12/p-33761c146c9f54f6f45484a7 (cited), employment-contracts-act-1978-recopy-2026-12/p-92278fa94c3197b996434662 (context), employment-contracts-act-1978-recopy-2026-12/p-4e5463d1eae91163b8291f2c (context), employment-contracts-act-1978-recopy-2026-12/p-afab4b4a0761b5a329647668 (context), employment-contracts-act-1978-recopy-2026-12/p-de9fd65be2fb90befd11ddbb (cited), employment-contracts-act-1978-recopy-2026-12/p-9206c05e2de15eb75ff2a5ee (context), association-work-act-2020-12-24/p-3945f685b62929a9bd8a72cf (context), association-work-act-2020-12-24/p-e54550060ba14eee90adb94c (cited), association-work-act-2020-12-24/p-dfb0d78a200c88573eedf6fe (context), employment-contracts-act-1978-recopy-2026-12/p-c9d6654cfd0e261e05ff81ee (context), employment-contracts-act-1978-recopy-2026-12/p-cf9fc511be76eb0ee0e5b67f (cited), employment-contracts-act-1978-recopy-2026-12/p-3019e10605dd5c7789217332 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9f951b8b-0e76-472d-a2ee-a0c01df27704","kind":"deadline","title":"Technical disruption: the employer notifies the RVA electronically of the date and nature of the disruption and the start of the suspension by the first working day after it, and the list of suspended manual workers within six days; late or missing notices cost the normal wage during a period of six days, for the days of ordinary activity in it (Employment Contracts Act art. 49, section 1, fourth, fifth and eighth paragraphs)","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-d493bc2161fbf74de7a68238","quote":"Uiterlijk de eerste werkdag na de dag van de technische stoornis deelt de werkgever op elektronische wijze, overeenkomstig de nadere regelen die door de Koning worden bepaald, het volgende mee aan de Rijksdienst voor Arbeidsvoorziening :"},{"id":"e2","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-d493bc2161fbf74de7a68238","quote":"de datum en de aard van de technische stoornis;"},{"id":"e3","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-d493bc2161fbf74de7a68238","quote":"de datum van het begin van de schorsing van de uitvoering van de arbeidsovereenkomst."},{"id":"e4","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-d493bc2161fbf74de7a68238","quote":"Binnen zes dagen na de dag van de technische stoornis deelt de werkgever op elektronische wijze, overeenkomstig de nadere regelen die door de Koning worden bepaald, aan de Rijksdienst voor Arbeidsvoorziening een lijst mee met de naam, de voornamen en het identificatienummer van de sociale zekerheid van de werklieden van wie de arbeidsovereenkomst in haar uitvoering is geschorst."},{"id":"e5","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-d493bc2161fbf74de7a68238","quote":"De werkgever die zich niet gedraagt naar de bepalingen van het vierde en het vijfde lid betreffende de formaliteiten van mededeling of die er zich te laat naar gedraagt, is gehouden aan de werkman zijn normaal loon te betalen tijdens een periode van zes dagen die aanvangt de eerste dag van het werkloos stellen."},{"id":"e6","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-d493bc2161fbf74de7a68238","quote":"De Koning bepaalt de voorwaarden waaronder de elektronische mededeling, bedoeld in het vierde en het vijfde lid, vervangen kan worden door een mededeling bij een ter post aangetekende brief"},{"id":"e7","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-d493bc2161fbf74de7a68238","quote":"(1)<W 2011-07-04/03, art. 5, 073; Inwerkingtreding : 01-10-2011>"},{"id":"e8","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-d493bc2161fbf74de7a68238","quote":"<W 1992-06-26/30, art. 97, 028; Inwerkingtreding : 10-07-1992>"},{"id":"e9","sourceId":"rva-communications-royal-decree-2011","passageId":"p-f76744394b2b52d6650bacea","quote":"kan de mededeling bedoeld bij het eerste lid eveneens gelden als mededeling in de zin van artikel 49,"},{"id":"e10","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-d493bc2161fbf74de7a68238","quote":"In geval van technische stoornis in de onderneming wordt de uitvoering van de overeenkomst geschorst. Tijdens een periode van zeven dagen te rekenen vanaf de datum van deze technische stoornis, behoudt de werkman zijn recht op het normale loon."},{"id":"e11","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-5e90c29e78d79bc7187961fe","quote":"De bepalingen van deze titel gelden voor de arbeidsovereenkomst voor werklieden."},{"id":"e12","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-33761c146c9f54f6f45484a7","quote":"De arbeidsovereenkomst voor werklieden is de overeenkomst waarbij een werknemer, de werkman, zich verbindt, tegen loon, onder gezag"},{"id":"e13","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-93a6aa025365ae55f007b75f","quote":"Zij is niet van toepassing op de personen die onder de toepassing vallen van de wet van 24 december 2020 betreffende het verenigingswerk"},{"id":"e14","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-93a6aa025365ae55f007b75f","quote":"<W 2020-12-24/08, art. 44, 099; Inwerkingtreding : 01-01-2021>"},{"id":"e15","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-d493bc2161fbf74de7a68238","quote":"<W 2012-06-22/02, art. 10, 076; Inwerkingtreding : 01-10-2012 (zie KB 2012-09-20/23, art. 7, 1°)>"},{"id":"e16","sourceId":"rva-communications-royal-decree-2011","passageId":"p-f76744394b2b52d6650bacea","quote":"<KB 2012-09-20/23, art. 1, 002; Inwerkingtreding : 01-10-2012>"},{"id":"e17","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-de9fd65be2fb90befd11ddbb","quote":"Inwerkingtreding : 1 september 1978"},{"id":"e18","sourceId":"association-work-act-2020-12-24","passageId":"p-e54550060ba14eee90adb94c","quote":"Deze wet treedt in werking op 1 januari 2021 en treedt buiten werking op 31 december 2021."},{"id":"e19","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-cf9fc511be76eb0ee0e5b67f","quote":"heeft de werkman enkel recht op het normale loon voor de dagen van gewone activiteit waarvoor hij aanspraak had kunnen maken op loon, indien hij niet in de onmogelijkheid had verkeerd om te werken. <W 2004-07-09/30, art. 294, 058; Inwerkingtreding : 25-07-2004>"},{"id":"e20","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-cf9fc511be76eb0ee0e5b67f","quote":"Tijdens de periodes en verloven, vastgesteld bij (de bepalingen van de artikelen 28, 2°bis, 30, 30ter, [1 30sexies,]1 49, 51, 52, 54 en 55)"},{"id":"e21","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-cf9fc511be76eb0ee0e5b67f","quote":"Het normale loon wordt berekend volgens de wetgeving op de feestdagen."},{"id":"e22","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-cf9fc511be76eb0ee0e5b67f","quote":"(De Koning kan op advies van de Nationale Arbeidsraad afwijken van de regel voorzien in het eerste lid.)"},{"id":"e23","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-cf9fc511be76eb0ee0e5b67f","quote":"De Koning kan, na advies van het bevoegde paritair comité of van de Nationale Arbeidsraad, een andere wijze van berekening van het normale loon vaststellen."}],"actor":{"text":"Employer of manual workers whose contracts are suspended because of a technical disruption in the undertaking.","evidenceIds":["e1","e10","e11"]},"action":{"text":"Must communicate electronically to the National Employment Office (RVA), under the detailed rules set by the King: (1) by the first working day after the day of the disruption, the date and nature of the disruption and the date the suspension began; (2) within six days after the day of the disruption, a list with the name, first names and social-security identification number of the manual workers whose contracts are suspended (art. 49, section 1, fourth and fifth paragraphs).","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Scope: art. 49 belongs to the title of the Act whose provisions apply to the employment contract for manual workers (art. 47); that contract is one by which a worker undertakes, for wages and under an employer's authority, to perform mainly manual work (art. 2). Art. 1, third paragraph, still excludes persons under the Act of 24 December 2020 on association work, where the conditions of its article 42 are met; that Act ceased to have effect on 31 December 2021 (its art. 72), so the exclusion has no practical effect for work after that date.","evidenceIds":["e11","e12","e13","e18"]},{"text":"Sanction: an employer that does not comply with these two communication formalities, or complies late, must pay the worker his normal wage during a period of six days that starts on the first day of unemployment (art. 49, section 1, eighth paragraph). This sanction covers only the fourth- and fifth-paragraph communications.","evidenceIds":["e5"]},{"text":"The King sets the conditions under which these electronic communications may be replaced by a registered letter to the unemployment office of the place where the undertaking is established (art. 49, section 1, tenth paragraph); see record lk-3a59ab79-4eb5-4a28-91fa-f130da600156 for art. 3 of the royal decree of 14 November 2011.","evidenceIds":["e6"]},{"text":"Within that period of six days the normal wage is due only for the days of ordinary activity for which the worker could have claimed wages had he been able to work, so days on which he would not have worked carry no wage. The normal wage is calculated under the legislation on public holidays. The King may derogate from the first rule and may set another method of calculation (art. 56).","evidenceIds":["e20","e19","e21","e22","e23"]}],"exceptions":[{"text":"For the first month of unemployment for technical disruption, the monthly first-day communication of art. 49, section 2, may also count as the fifth-paragraph list (royal decree of 14 November 2011, art. 1, second paragraph; record lk-5773e314-e4ff-483e-a247-4d7e4060ecfb).","evidenceIds":["e9"]}],"timing":[{"text":"First communication at the latest on the first working day after the day of the disruption; list within six days after the day of the disruption. Both paragraphs have their wording from the Act of 4 July 2011 (in force 1 October 2011); the six-day sanction dates from the Act of 26 June 1992 (in force 10 July 1992).","evidenceIds":["e1","e4","e7","e8"]}],"limitations":["Text read in the archived Justel consolidation of the Employment Contracts Act of 3 July 1978 (employment-contracts-act-1978, Dutch; text updates to 15 June 2026); force on 16 December 2026 was not verified against the Belgian Official Gazette.","Royal decree of 14 November 2011 (rva-communications-royal-decree-2011) read in the archived Justel consolidation with text updates to 20 July 2016; later amendments, if any, were not verified.","The detailed rules of the King on the content and channel of these communications beyond art. 1 and art. 3 of the royal decree of 14 November 2011 were not read for this record. Whether the six days of the list are calendar days is not stated in art. 49 and stays unknown.","For Flie: the RVA communications are official acts outside Flie; Flie never claims them made, and a missing communication is shown to the office as a warning, never as a block on a worker.","LR5 improvement 2026-12-16: split from the compound record lk-5cc8baa7-45fa-4bec-b0ba-b8e393623055, which joined several independently amendable rules of the same article. This successor states only the first-working-day communication, the six-day list and their six-day wage sanction.","Research proposition, not validated; not legal advice and not an executable rule; empty collections mean not recorded, not that none exist.","Evidence repair, 29 December 2026: the quotations from employment-contracts-act-1978 now cite the fresh official Justel copy archived as employment-contracts-act-1978-recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived.","Art. 56 of the Act: its first paragraph has the quoted rule from 25 July 2004; the only later change, from 1 January 2019, added art. 30sexies to the listed articles. Whether a royal decree sets a derogation or another calculation for this case was not checked."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-5cc8baa7-45fa-4bec-b0ba-b8e393623055","evidenceIds":["e1","e4","e5"],"note":"Atomic successor: the two communications of art. 49, section 1, fourth and fifth paragraphs, and their sanction (eighth paragraph)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-01-01","evidenceIds":["e14","e15","e16","e17"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 1, Art. 49, Art. 47, Art. 2. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-ac6d166f-d453-41fe-9d81-51298c94f6c1

- inputSha256: `1fdef123b0ac61156851cc1238a30a4c27638a7704c9d5811930941eeb89c497`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978-recopy-2026-12/p-7797da723d6d5eb727650178 (context), employment-contracts-act-1978-recopy-2026-12/p-4ae8aa2a281314333f6f349f (cited), employment-contracts-act-1978-recopy-2026-12/p-a6120d8e02f04f2b12b849f6 (context), dimona-royal-decree-2002-recopy-2026-12/p-c853d16bdc6bb72302deda07 (context), dimona-royal-decree-2002-recopy-2026-12/p-43466fcadae227899e930923 (cited), dimona-royal-decree-2002-recopy-2026-12/p-2ab64161192e2c7cd12e682d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ac6d166f-d453-41fe-9d81-51298c94f6c1","kind":"deadline","title":"Employment Contracts Act art. 125: the employer of a student sends a copy of the student contract and of the receipt for the work rules to the designated official within seven days after the start of performance, unless the prescribed data were declared to social security","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-4ae8aa2a281314333f6f349f","quote":"Een afschrift van de in artikel 123 bedoelde overeenkomst wordt binnen zeven dagen, volgend op het begin van de uitvoering van de overeenkomst, door de werkgever meegedeeld aan de door de Koning aangewezen ambtenaar, samen met het afschrift van het bewijsschrift van ontvangst door de student van het arbeidsreglement"},{"id":"e2","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-4ae8aa2a281314333f6f349f","quote":"(De werkgever die de gegevens zoals door de Koning bepaald krachtens artikel 38 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels, heeft medegedeeld aan de instelling, die belast is met de inning van de sociale zekerheidsbijdragen, overeenkomstig de door de Koning bepaalde nadere regelen, is vrijgesteld van de verplichting tot het meedelen aan de overeenkomstig het eerste lid door de Koning aangewezen ambtenaar van de afschriften bedoeld in hetzelfde lid.) <W 2002-02-21/39, art. 2, 051; Inwerkingtreding : 01-10-2001>"},{"id":"e3","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-4ae8aa2a281314333f6f349f","quote":"Na advies van het bevoegde paritair comité kan de Koning bijzondere modaliteiten vaststellen voor de mededeling van het afschrift van de overeenkomst."},{"id":"e4","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-43466fcadae227899e930923","quote":"Samen met de gegevens opgesomd in de artikelen 4 tot en met 6, deelt de werkgever voor de personen, bedoeld in artikel 120 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, de volgende gegevens mee :\n1° een aanduiding van de hoedanigheid van student;"},{"id":"e5","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-43466fcadae227899e930923","quote":"3° de datum van het einde van de uitvoering van de overeenkomst."},{"id":"e6","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-43466fcadae227899e930923","quote":"4° ingedeeld per kalenderkwartaal, het aantal uren, bedoeld in artikel 17bis van voormeld koninklijk besluit van 28 november 1969, waarop de student zal worden tewerkgesteld."}],"actor":{"text":"Employer of a student under a student contract (title VII of the Act).","evidenceIds":["e1"]},"action":{"text":"Sends a copy of the contract, with a copy of the receipt for the work rules signed by the student, to the official designated by the King.","evidenceIds":["e1"]},"conditions":[{"text":"The King may set special arrangements for sending the copy, on the advice of the joint committee.","evidenceIds":["e3"]}],"exceptions":[{"text":"Exempt is the employer that communicated the data set by the King under art. 38 of the Act of 26 July 1996 to the institution that collects the social security contributions. For students the royal decree of 5 November 2002 (Dimona), art. 7, adds to the general data: the capacity of student, the address of the place of work if it differs from the registered office, the end date of the contract and the hours planned per quarter.","evidenceIds":["e2","e4","e5","e6"]}],"timing":[{"text":"Within seven days after the start of the performance of the contract, not after its signature.","evidenceIds":["e1"]}],"limitations":["Read in the archived Justel consolidation of the Employment Contracts Act of 3 July 1978 (employment-contracts-act-1978-recopy-2026-12, Dutch, text updated to 15 June 2026). The Belgian Official Gazette was not checked.","The data of arts. 4 to 6 of the royal decree of 5 November 2002, which the student declaration also needs, are not described here.","The consequences of a missing or incomplete student contract are in lk-3da30e99-69ab-4ba0-8671-9585238db164.","Split on 29 December 2026 from lk-de593022-dac8-4286-97ca-44c8d7b64efb; this record states only the duty to send copies.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2001-10-01","evidenceIds":["e2"],"note":"Start of the exemption (Act of 21 February 2002, art. 2). The duty to send the copies applies from 1 May 1995. The archived student data of the Dimona decree have later start dates."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-29"},"relationships":[{"type":"SPLIT_FROM","target":"lk-de593022-dac8-4286-97ca-44c8d7b64efb","evidenceIds":["e1"],"note":"Atomic successor: the duty to send copies."}]}
```

## lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff

- inputSha256: `146e936b15f207bdd20ae4863d2a252e1c8cfd0c91ecb1b0937c4b09b2bd34a7`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978-recopy-2026-12/p-b347b80d5d4aa0bf68482a0f (context), employment-contracts-act-1978-recopy-2026-12/p-3ab0087e69161397c2035a5f (cited), employment-contracts-act-1978-recopy-2026-12/p-3059d93f15fd968f86804121 (cited), employment-contracts-act-1978-recopy-2026-12/p-3be9e4e8ed77da626ecc1883 (context), nar-cao-109-dismissal-reasons/p-36859db499de89a68ad1d5b2 (context), nar-cao-109-dismissal-reasons/p-208e795a7c32474db21f15f4 (cited), nar-cao-109-dismissal-reasons/p-d39da17e794af514572cdda7 (context), nar-cao-109-dismissal-reasons/p-840ed908412a804d28794948 (context), nar-cao-109-dismissal-reasons/p-ae65c5808c6452481b27a4c6 (cited), nar-cao-109-dismissal-reasons/p-b73a39b9a5b6a5a186d632b4 (context), nar-cao-109-dismissal-reasons/p-a509baabd1c7420ec511d431 (context), nar-cao-109-dismissal-reasons/p-98689c7ea4e988a7caf6f0fe (cited), nar-cao-109-dismissal-reasons/p-8f5afe53e5d2c9cdd3e3ae91 (cited), unified-status-act-2013-12-26/p-6efb3adcc3ce869b178623ed (context), unified-status-act-2013-12-26/p-e82ddfc15d8441bdd1e2682b (cited), unified-status-act-2013-12-26/p-4c027d84e4578f15233aa089 (context), nar-cao-109-binding-royal-decree-2014/p-3a24d59f036d073436036dac (cited), nar-cao-109-binding-royal-decree-2014/p-da3b5e1e460203e411b387e7 (context), nar-cao-109-binding-royal-decree-2014/p-f2cb1514f2744d57181fc38c (cited), nar-cao-109-binding-royal-decree-2014/p-2ca2aaa81c304d77a957baaa (context), nar-cao-109-binding-royal-decree-2014/p-98c9e184f691e891dd0e6460 (context), nar-cao-109-binding-royal-decree-2014/p-a2dab88958050437ee185623 (cited), nar-cao-109-binding-royal-decree-2014/p-0e566c6a583f800a6c8993a7 (context), nar-cao-109-binding-royal-decree-2014/p-441fd2be0a1b3982a1d9788c (cited), nar-cao-109-binding-royal-decree-2014/p-90f332eff092f6f8dafae858 (context), nar-cao-109-binding-royal-decree-2014/p-6696a03341862c57c3549c1a (context), nar-cao-109-binding-royal-decree-2014/p-1b854b9991a4b249d511fe95 (cited), unified-status-act-2013-12-26/p-4d493570f69d3307b88bc988 (context), unified-status-act-2013-12-26/p-550aad9ed9b25c6984267dea (cited), unified-status-act-2013-12-26/p-c9cd0a92de19154975e37885 (cited), unified-status-act-2013-12-26/p-68cf02870ed91a1991a423aa (cited), unified-status-act-2013-12-26/p-2185028e0bced4241a3cb164 (context), unified-status-act-2013-12-26/p-edf99391c00c44c565054b5d (context), unified-status-act-2013-12-26/p-5c4a9b47f4d1d138bbea1eca (cited), unified-status-act-2013-12-26/p-47141779587a13949be5ac3f (context), constitutional-court-2015-116/p-88779b5e1217cd4d5e8ce74d (context), constitutional-court-2015-116/p-3041e85f02dd30bae228e576 (cited), constitutional-court-2015-116/p-32179704e45a5f775762fa7c (context), constitutional-court-2015-116/p-4b1ccc6a444fcf524d21d737 (cited), constitutional-court-2015-116/p-244a23eedb0ee4a2d1f06acf (context), constitutional-court-2015-116/p-b755c158de6423e079a6d212 (cited), constitutional-court-2015-116/p-e088739f40863104e812e940 (cited), constitutional-court-2015-116/p-04f2eac140e5506cc09c02e7 (context), constitutional-court-2015-116/p-ccad7cc2c821ba34e3fa8dcd (context), pc124-notice-periods-royal-decree-2012-12-10/p-1e057708ac0fd05e2eec56ea (context), pc124-notice-periods-royal-decree-2012-12-10/p-676732458d29506b6de052a1 (cited), pc124-notice-periods-royal-decree-2012-12-10/p-7c5f1fb00b86ec934fb4eb8d (context), pc124-notice-periods-royal-decree-2012-12-10/p-f06ab04bd63ccfcf82a88f9c (context), pc124-notice-periods-royal-decree-2012-12-10/p-e8d4f85cd8962edc7235f595 (cited), pc124-notice-periods-royal-decree-2012-12-10/p-af5aa594a086e68e700c36ca (context), pc124-notice-periods-royal-decree-2012-12-10/p-992ffe177a4a1bda34ca0446 (context), pc124-notice-periods-royal-decree-2012-12-10/p-29227defb532b364e6fda99e (cited), pc124-notice-periods-royal-decree-2012-12-10/p-2b23f06e9cb8cb77e06104d2 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff","kind":"financial","title":"Arbitrary dismissal of a blue-collar worker: six months' wage, burden of proof on employer (art. 63; for employers under the Act of 5 December 1968 and their workers art. 63 itself no longer applies from 1 April 2014 under art. 38, 1°, of the Act of 26 December 2013 and NLC agreement no. 109, made binding by royal decree of 9 March 2014; art. 11 of the agreement kept the same rule for workers with a temporarily shortened notice under art. 70 § 1 of that Act until 31 December 2015 and for workers with a structurally shortened notice under its art. 70 § 4, which was annulled with effects until 31 December 2017)","jurisdiction":"BE","evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-3ab0087e69161397c2035a5f","quote":"het ontslag van een werkman die is aangeworven voor een onbepaalde tijd, om redenen die geen verband houden met de geschiktheid of het gedrag van de werkman of die niet berusten op de noodwendigheden inzake de werking van de onderneming, de instelling of de dienst."},{"id":"e2","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-3ab0087e69161397c2035a5f","quote":"Bij betwisting behoort het aan de werkgever het bewijs te leveren van de voor het ontslag ingeroepen redenen."},{"id":"e3","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-3ab0087e69161397c2035a5f","quote":"een vergoeding moeten betalen die overeenstemt met het loon van zes maanden, behalve indien een andere vergoeding is vastgesteld door een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst."},{"id":"e4","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-3059d93f15fd968f86804121","quote":"1° voor wat betreft de werkgevers die onder het toepassingsgebied van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités vallen en hun werknemers, vanaf de inwerkingtreding van een collectieve arbeidsovereenkomst gesloten in de Nationale Arbeidsraad"},{"id":"e5","sourceId":"nar-cao-109-dismissal-reasons","passageId":"p-208e795a7c32474db21f15f4","quote":"wet van 3 juli 1978 met betrekking tot de willekeurige afdanking, dat alleen voor de werklieden gold, zal hier-"},{"id":"e6","sourceId":"nar-cao-109-dismissal-reasons","passageId":"p-208e795a7c32474db21f15f4","quote":"verkorte opzegging van toepassing is in het kader van artikel 70, § 4 van de wet van 26 december 2013, blijft de"},{"id":"e7","sourceId":"nar-cao-109-dismissal-reasons","passageId":"p-208e795a7c32474db21f15f4","quote":"inhoud van artikel 63 van de wet van 3 juli 1978 verder gelden."},{"id":"e8","sourceId":"nar-cao-109-dismissal-reasons","passageId":"p-ae65c5808c6452481b27a4c6","quote":"alleen hoofdstuk V van deze collectieve arbeidsovereenkomst van toepassing."},{"id":"e9","sourceId":"nar-cao-109-dismissal-reasons","passageId":"p-ae65c5808c6452481b27a4c6","quote":"70, § 1 van de wet van 26 december 2013 is tot 31 december 2015 alleen hoofdstuk V van deze collectie-"},{"id":"e10","sourceId":"nar-cao-109-dismissal-reasons","passageId":"p-98689c7ea4e988a7caf6f0fe","quote":"overeenstemt met het loon van 6 maanden, behalve indien een andere vergoeding is vastgesteld door een door de"},{"id":"e11","sourceId":"nar-cao-109-dismissal-reasons","passageId":"p-98689c7ea4e988a7caf6f0fe","quote":"Bij betwisting behoort het aan de werkgever het bewijs te leveren van de voor het ontslag ingeroepen redenen."},{"id":"e12","sourceId":"nar-cao-109-dismissal-reasons","passageId":"p-8f5afe53e5d2c9cdd3e3ae91","quote":"Deze collectieve arbeidsovereenkomst wordt gesloten voor onbepaalde duur. Zij treedt in werking op 1 april"},{"id":"e13","sourceId":"nar-cao-109-dismissal-reasons","passageId":"p-8f5afe53e5d2c9cdd3e3ae91","quote":"2014 voor de ontslagen gegeven of betekend vanaf die datum."},{"id":"e14","sourceId":"nar-cao-109-dismissal-reasons","passageId":"p-8f5afe53e5d2c9cdd3e3ae91","quote":"paritaire comités, vraagt de Nationale Arbeidsraad dat deze overeenkomst bij koninklijk besluit algemeen ver-"},{"id":"e15","sourceId":"unified-status-act-2013-12-26","passageId":"p-e82ddfc15d8441bdd1e2682b","quote":"Artikel 63 van dezelfde wet, gewijzigd bij de wet van 22 januari 1985 en het koninklijk besluit van 21 mei 1991, houdt op van toepassing te zijn :"},{"id":"e16","sourceId":"unified-status-act-2013-12-26","passageId":"p-e82ddfc15d8441bdd1e2682b","quote":"vanaf de inwerkingtreding van een collectieve arbeidsovereenkomst gesloten in de Nationale Arbeidsraad, algemeen verbindend verklaard door de Koning, betreffende de motivering van het ontslag door de werkgever;"},{"id":"e17","sourceId":"nar-cao-109-binding-royal-decree-2014","passageId":"p-3a24d59f036d073436036dac","quote":"9 MAART 2014. — Koninklijk besluit waarbij algemeen verbindend"},{"id":"e18","sourceId":"nar-cao-109-binding-royal-decree-2014","passageId":"p-f2cb1514f2744d57181fc38c","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage"},{"id":"e19","sourceId":"nar-cao-109-binding-royal-decree-2014","passageId":"p-f2cb1514f2744d57181fc38c","quote":"overgenomen collectieve arbeidsovereenkomst nr. 109 van"},{"id":"e20","sourceId":"nar-cao-109-binding-royal-decree-2014","passageId":"p-3a24d59f036d073436036dac","quote":"BELGISCH STAATSBLAD — 20.03.2014 − Ed. 2 — MONITEUR BELGE"},{"id":"e21","sourceId":"nar-cao-109-binding-royal-decree-2014","passageId":"p-a2dab88958050437ee185623","quote":"onbepaalde duur. Zij treedt in werking op 1 april 2014 voor de"},{"id":"e22","sourceId":"nar-cao-109-binding-royal-decree-2014","passageId":"p-441fd2be0a1b3982a1d9788c","quote":"§ 5. Voor de werknemers waarvoor structureel een verkorte opzeg-"},{"id":"e23","sourceId":"nar-cao-109-binding-royal-decree-2014","passageId":"p-441fd2be0a1b3982a1d9788c","quote":"carenzdag en begeleidende maatregelen is alleen hoofdstuk V van deze"},{"id":"e24","sourceId":"nar-cao-109-binding-royal-decree-2014","passageId":"p-1b854b9991a4b249d511fe95","quote":"Art. 11. Voor de bij artikel 2, § 5, bedoelde werknemers waarop dit"},{"id":"e25","sourceId":"unified-status-act-2013-12-26","passageId":"p-550aad9ed9b25c6984267dea","quote":"In afwijking van paragraaf 1, zijn de opzeggingstermijnen bepaald in paragraaf 2 van toepassing, op de werkgevers en de werknemers, indien cumulatief aan de volgende voorwaarden is voldaan :"},{"id":"e26","sourceId":"unified-status-act-2013-12-26","passageId":"p-c9cd0a92de19154975e37885","quote":"de opzeggingstermijn werd op 31 december 2013 vastgesteld door de Koning op basis van de artikelen 61 of 65/3,"},{"id":"e27","sourceId":"unified-status-act-2013-12-26","passageId":"p-c9cd0a92de19154975e37885","quote":"de werknemer heeft geen vaste plaats van tewerkstelling;"},{"id":"e28","sourceId":"unified-status-act-2013-12-26","passageId":"p-c9cd0a92de19154975e37885","quote":"de werknemer voert gewoonlijk op tijdelijke en mobiele werkplaatsen"},{"id":"e29","sourceId":"unified-status-act-2013-12-26","passageId":"p-c9cd0a92de19154975e37885","quote":"h) bouwwerken;"},{"id":"e30","sourceId":"unified-status-act-2013-12-26","passageId":"p-68cf02870ed91a1991a423aa","quote":"bij arrest nr 116/2015 van 17-09-2015"},{"id":"e31","sourceId":"unified-status-act-2013-12-26","passageId":"p-68cf02870ed91a1991a423aa","quote":"handhaaft de gevolgen van de vernietigde bepalingen tot 31 december 2017"},{"id":"e32","sourceId":"unified-status-act-2013-12-26","passageId":"p-550aad9ed9b25c6984267dea","quote":"voor de opzeggingen ter kennis gebracht tussen 1 januari 2014 en 31 december 2017"},{"id":"e33","sourceId":"unified-status-act-2013-12-26","passageId":"p-5c4a9b47f4d1d138bbea1eca","quote":"Deze wet treedt in werking op 1 januari 2014, met uitzondering van artikel 96"},{"id":"e34","sourceId":"constitutional-court-2015-116","passageId":"p-3041e85f02dd30bae228e576","quote":"- vernietigt artikel 70, § 4, van de wet van 26 december 2013 betreffende de invoering"},{"id":"e35","sourceId":"constitutional-court-2015-116","passageId":"p-3041e85f02dd30bae228e576","quote":"- vernietigt in artikel 97 van dezelfde wet, het lid « De werknemer op wie artikel 70 van"},{"id":"e36","sourceId":"constitutional-court-2015-116","passageId":"p-3041e85f02dd30bae228e576","quote":"- handhaaft de gevolgen van de vernietigde bepalingen tot 31 december 2017."},{"id":"e37","sourceId":"constitutional-court-2015-116","passageId":"p-4b1ccc6a444fcf524d21d737","quote":"B.19. De gevolgen van het vernietigde artikel 70, § 4, moeten derhalve tot uiterlijk\n31 december 2017 worden gehandhaafd."},{"id":"e38","sourceId":"constitutional-court-2015-116","passageId":"p-e088739f40863104e812e940","quote":"Voor de arbeiders die ressorteerden uit de bouwsector (paritair comité nr. 124) waren er\ndus op 31 december 2013 opzeggingstermijnen die lager waren dan die welke zijn vastgesteld\nbij artikel 70, § 2, van de Wet Eenheidsstatuut."},{"id":"e39","sourceId":"constitutional-court-2015-116","passageId":"p-b755c158de6423e079a6d212","quote":"Bij koninklijk besluit van 10 december 2012 « tot vaststelling van de"},{"id":"e40","sourceId":"pc124-notice-periods-royal-decree-2012-12-10","passageId":"p-676732458d29506b6de052a1","quote":"10 DECEMBER 2012. - Koninklijk besluit tot vaststelling van de opzeggingstermijnen voor de werklieden, waarop artikel 65/1 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten van toepassing is, van de ondernemingen die onder het Paritair Comité voor het bouwbedrijf ressorteren (PC 124)"},{"id":"e41","sourceId":"pc124-notice-periods-royal-decree-2012-12-10","passageId":"p-676732458d29506b6de052a1","quote":"Inwerkingtreding : 1 januari 2013"},{"id":"e42","sourceId":"pc124-notice-periods-royal-decree-2012-12-10","passageId":"p-e8d4f85cd8962edc7235f595","quote":"Gelet op de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, de artikelen 61, § 1 en 64, genummerd bij de wet van 20 juli 1991;"},{"id":"e43","sourceId":"pc124-notice-periods-royal-decree-2012-12-10","passageId":"p-29227defb532b364e6fda99e","quote":"wanneer de opzegging van de werkgever uitgaat, de te geven opzeggingstermijn bij het beëindigen van de arbeidsovereenkomst voor werklieden, gesloten voor onbepaalde tijd, vastgesteld op :"},{"id":"e44","sourceId":"pc124-notice-periods-royal-decree-2012-12-10","passageId":"p-29227defb532b364e6fda99e","quote":"a) vier werkdagen wat de werklieden betreft die minder dan zes maanden anciënniteit in de onderneming tellen"},{"id":"e45","sourceId":"pc124-notice-periods-royal-decree-2012-12-10","passageId":"p-29227defb532b364e6fda99e","quote":"b) zestien dagen wat de werklieden betreft die tussen zes maanden en minder dan drie jaren anciënniteit in de onderneming tellen"},{"id":"e46","sourceId":"pc124-notice-periods-royal-decree-2012-12-10","passageId":"p-29227defb532b364e6fda99e","quote":"c) tweeëndertig dagen wat de werklieden betreft die tussen drie en minder dan twintig jaren anciënniteit in de onderneming tellen"},{"id":"e47","sourceId":"pc124-notice-periods-royal-decree-2012-12-10","passageId":"p-29227defb532b364e6fda99e","quote":"d) vierenzestig dagen wat de werklieden betreft die twintig of meer jaren anciënniteit in de onderneming tellen"},{"id":"e48","sourceId":"unified-status-act-2013-12-26","passageId":"p-550aad9ed9b25c6984267dea","quote":"- twee weken wat de werknemers betreft die minder dan drie maanden anciënniteit tellen;"},{"id":"e49","sourceId":"unified-status-act-2013-12-26","passageId":"p-550aad9ed9b25c6984267dea","quote":"- vier weken wat de werknemers betreft die tussen drie maanden en minder dan zes maanden anciënniteit tellen;"},{"id":"e50","sourceId":"unified-status-act-2013-12-26","passageId":"p-550aad9ed9b25c6984267dea","quote":"- vijf weken wat de werknemers betreft die tussen zes maanden en minder dan vijf jaar anciënniteit tellen;"},{"id":"e51","sourceId":"unified-status-act-2013-12-26","passageId":"p-550aad9ed9b25c6984267dea","quote":"- zestien weken wat de werknemers betreft die minstens twintig jaar anciënniteit tellen.\nDe na te leven opzeggingstermijnen in geval van kennisgeving van een opzegging door de werknemer in de omstandigheden bedoeld in paragraaf 1, zijn de volgende :\n- een week wat de werknemers betreft die minder dan drie maanden anciënniteit tellen;"},{"id":"e52","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-3ab0087e69161397c2035a5f","quote":"om redenen die geen verband houden met de geschiktheid of het gedrag van de werkman of die niet berusten op de noodwendigheden inzake de werking van de onderneming, de instelling of de dienst."},{"id":"e53","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-3ab0087e69161397c2035a5f","quote":"De in het derde lid bedoelde vergoeding is verschuldigd onafgezien van het feit of de werkman al dan niet met inachtneming van een opzeggingstermijn werd afgedankt; zij kan niet samen genoten worden met de vergoedingen bedoeld in artikel 39"},{"id":"e54","sourceId":"unified-status-act-2013-12-26","passageId":"p-e82ddfc15d8441bdd1e2682b","quote":"2° voor wat betreft de werkgevers die niet onder het toepassingsgebied van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités vallen en hun werknemers, vanaf de inwerkingtreding van een regeling vergelijkbaar met deze bepaald bij de collectieve arbeidsovereenkomst bedoeld in 1°."}],"actor":{"text":"Employer that dismisses a manual worker hired for an indefinite period.","evidenceIds":["e1"]},"action":{"text":"Owes an indemnity equal to six months' wage when the dismissal is arbitrary, and bears the burden of proving the reasons in a dispute.","evidenceIds":["e2","e3"]},"conditions":[{"text":"Arbitrary: dismissal for reasons unrelated to the worker's aptitude or conduct, or not based on the operational needs of the undertaking, institution or service. The text says \"or\" (of); how the two parts relate was not established from case law.","evidenceIds":["e1","e52"]},{"text":"Due whether or not notice was observed; it cannot be combined with the indemnities of art. 39 §§ 2 and 3 of the Act or the other protection indemnities that art. 63 lists.","evidenceIds":["e53"]}],"exceptions":[{"text":"Another amount may be set by a collective agreement made binding by royal decree.","evidenceIds":["e3"]},{"text":"Article 63 ceases to apply to employers within the 1968 collective agreements law, and their workers, from the entry into force of a binding National Labour Council agreement on the motivation of dismissal (Act of 26 December 2013, art. 38). NLC agreement no. 109 of 12 February 2014 says it implements that provision and that art. 63 will thereby cease to apply; it enters into force on 1 April 2014 for dismissals given or notified from that date. The royal decree of 9 March 2014 (Belgian Official Gazette of 20 March 2014, second edition) declared agreement no. 109 generally binding, before the agreement's start. The condition of art. 38, 1° was therefore met on 1 April 2014: for dismissals given or notified from that date art. 63 of the Employment Contracts Act itself no longer applies to employers under the 1968 Act and their workers, which includes the employers and manual workers of joint committee 124.","evidenceIds":["e4","e5","e12","e13","e14","e15","e16","e17","e18","e19","e20","e21"]},{"text":"Employers outside the Act of 5 December 1968, and their workers: art. 63 stops applying only when a scheme comparable to that collective agreement enters into force (Act of 26 December 2013, art. 38, 2°).","evidenceIds":["e54"]},{"text":"Agreement no. 109 keeps the content of art. 63 for two groups, through its chapter V (art. 11: same definition of arbitrary dismissal, burden of proof on the employer, six months' wage): workers to whom a structurally shortened notice applies under art. 70 § 4 of the Act of 26 December 2013, for whom only chapter V applies; and, until 31 December 2015 only, workers with a temporarily shortened notice under art. 70 § 1 of that Act, who fall under the rest of the agreement from 1 January 2016.","evidenceIds":["e6","e7","e8","e9","e10","e11"]},{"text":"Who has a structurally shortened notice under art. 70 § 4 of the Act of 26 December 2013 (the group for which art. 2 § 5 and art. 11 of agreement no. 109, as published with the royal decree, keep the art. 63 rule): three cumulative conditions. (1) On 31 December 2013 the notice period was fixed by royal decree under art. 61 or art. 65/3 § 2 of the Employment Contracts Act and was shorter than the periods of art. 70 § 2. (2) The worker has no fixed place of work. (3) The worker habitually carries out, on temporary and mobile work sites, one or more listed activities, among them excavation, earthworks, foundation works, road works, construction works ('bouwwerken'), assembly of prefabricated elements, renovation, repair, demolition, maintenance, painting and cleaning works. The Constitutional Court annulled art. 70 § 4 by judgment no. 116/2015 of 17 September 2015 (recorded in Justel's note under art. 70 and read in the archived judgment): the operative part annuls art. 70 § 4 and, in art. 97 of the same Act, the paragraph that excluded workers under art. 70 from the dismissal compensation indemnity, and keeps the effects of the annulled provisions until 31 December 2017. In its reasoning the Court finds that condition (1) was met for the manual workers of joint committee 124: their notice periods, fixed by the royal decrees of 13 January 1982 and 10 December 2012, were on 31 December 2013 lower than those of art. 70 § 2. The judgment decides on notice periods and the dismissal compensation indemnity only; it does not rule on art. 63, art. 38 of the Act or agreement no. 109. Art. 70 § 1 (temporarily shortened notice) only covers notices given between 1 January 2014 and 31 December 2017. The royal decree of 10 December 2012 (in force 1 January 2013), issued under art. 61 § 1 of the Employment Contracts Act, fixed the employer's notice for PC 124 manual workers to whom art. 65/1 of that Act applied at four working days (under six months of seniority), sixteen days (six months to under three years), thirty-two days (three to under twenty years) and sixty-four days (twenty years or more); each is shorter than the corresponding art. 70 § 2 period (two weeks under three months, four weeks from three to under six months, five weeks from six months to under five years, rising to sixteen weeks from twenty years).","evidenceIds":["e22","e23","e24","e25","e26","e27","e28","e29","e30","e31","e32","e34","e35","e36","e37","e38","e39","e40","e41","e42","e43","e44","e45","e46","e47","e48","e49","e50","e51"]}],"timing":[{"text":"NLC agreement no. 109 applies to dismissals given or notified from 1 April 2014.","evidenceIds":["e12","e13"]},{"text":"Art. 63 ceased to apply on 1 April 2014 to employers under the Act of 5 December 1968 and their workers: the Act of 26 December 2013 (in force 1 January 2014) ties the end of art. 63 to the entry into force of a generally binding National Labour Council agreement on the motivation of dismissal; agreement no. 109 was declared binding by the royal decree of 9 March 2014 and entered into force on 1 April 2014.","evidenceIds":["e15","e16","e17","e18","e19","e20","e21","e33"]}],"quantities":[{"text":"Six months' wage.","evidenceIds":["e3"]}],"limitations":["Research package rq-e7f8a3cc3cfcb7bb897526d65ffdb0bc. Source: archived Justel consolidated Dutch text of the Act of 3 July 1978 on employment contracts (law, LEGISLATION).","Article 63 and the note following it. The note is the only transitional rule on art. 63 in the archived text of the Act; it refers to art. 38 of the Act of 26 December 2013, which is archived since 9 December 2026 as unified-status-act-2013-12-26 and has the same wording.","Current applicability and effective period for this proposition are unverified beyond the amendment footnotes in the archived consolidated text; check the authentic publication, later amendments and applicable collective agreements. No executable rule; empty collections do not imply absence.","Agreement no. 109's own rules on manifestly unreasonable dismissal (chapters III and IV), which replace art. 63 for most manual workers, are not described here. Whether and when a comparable scheme under art. 38, 2°, entered into force for employers outside the Act of 5 December 1968 was not checked. Do not use this record alone to decide which regime applies to a given dismissal.","Update 2026-12-09: two texts are now archived and were read: the Act of 26 December 2013 (unified-status-act-2013-12-26, Justel consolidated text updated to 23 November 2023), the royal decree of 9 March 2014 declaring NLC agreement no. 109 generally binding with the agreement as annex (nar-cao-109-binding-royal-decree-2014, Gazette of 20 March 2014, second edition, pages 22613 and following). They settle the three points left open on 8 December. (1) The binding royal decree exists and predates 1 April 2014, so art. 38, 1° of the Act took effect on that date: art. 63 of the Employment Contracts Act as such no longer applies to joint committee 124 employers and workers for dismissals from 1 April 2014. (2) Art. 70 § 4 covers workers without a fixed place of work who habitually do listed works on temporary and mobile sites, construction works included, when their notice had been fixed by royal decree on 31 December 2013 below the art. 70 § 2 periods; for them agreement no. 109 kept the same rule as art. 63 in its own art. 11 (same definition, burden of proof on the employer, six months' wage), not art. 63 itself. (3) Art. 70 § 4 is no longer in force: Justel notes its annulment by the Constitutional Court (no. 116/2015) with effects kept until 31 December 2017. Title, exceptions and timing were updated with quotes. Still open, and left as a legal judgement for the reviewer: (a) [settled by the second update of 2026-12-09 below] the royal decree that fixed the notice periods of joint committee 124 on 31 December 2013 is not archived, so that construction workers in fact met condition (1) between 2014 and 2017 is likely from the activity list but not shown; (b) what applies to such workers dismissed from 1 January 2018: art. 2 § 5 of agreement no. 109 still refers to art. 70 § 4, and the archive holds neither an amended version of the agreement, nor case law (the judgment is archived since the second update below and is silent on this), so whether they now fall under the general regime of chapters III and IV (reasons on request, manifestly unreasonable dismissal, 3 to 17 weeks' wage) or still under art. 11 cannot be decided from the texts; (c) [settled by the second update below] Justel's note on the annulment is garbled in the archived copy and the judgment itself was not read. The earlier instruction stands: do not use this proposition to decide which regime applies to a given dismissal.","Update 2026-12-09 (second): Constitutional Court judgment no. 116/2015 of 17 September 2015 is now archived (constitutional-court-2015-116, Dutch text) and was read in full. It settles two of the three points left open earlier that day. Point (c): the operative part annuls art. 70 § 4 of the Act of 26 December 2013 and, in art. 97, only the paragraph excluding workers under art. 70 from the dismissal compensation indemnity, and keeps the effects of both until 31 December 2017 (B.19 and B.30); art. 70 § 1 was not challenged and is untouched. Point (a): the Court itself states (B.9) that the notice periods of joint committee 124 manual workers were fixed by the royal decrees of 13 January 1982 and 10 December 2012 and were lower on 31 December 2013 than those of art. 70 § 2, so condition (1) of art. 70 § 4 was met for them; conditions (2) and (3) (no fixed place of work, habitual work on temporary and mobile sites) remain facts of each case, and the Court notes that art. 70 § 1 will in any case apply to most construction workers. Quotes were added to the exception on art. 70 § 4. Point (b) is NOT settled and stays a legal judgement for the reviewer: the judgment says nothing on the motivation of dismissal. Art. 63, art. 38 of the Act and agreement no. 109 appear only once, in the summary of an intervening party's argument (A.9, page 13 of the judgment: workers under art. 70 § 4 keep the protection against arbitrary dismissal now in art. 11 of agreement no. 109; workers under art. 70 § 1 keep it until 31 December 2015 and then fall under the rules on manifestly unreasonable dismissal); the Court does not take this up in part B and neither annuls nor interprets art. 38 or the agreement. What follows for dismissals from 1 January 2018 is therefore an inference, not a finding in any archived text: once art. 70 § 4 has no effects, no worker has a shortened notice 'under art. 70 § 4', so on its wording art. 2 § 5 and art. 11 of agreement no. 109 would no longer cover anyone and the general regime of chapters III and IV would apply to construction workers as well; whether the National Labour Council amended the agreement, and how the labour courts read it, is not in the archive. The earlier instruction stands: do not use this proposition to decide which regime applies to a given dismissal.","LR5 improvement 2026-12-25: the title names both groups; the literal \"or\", the rule on notice and the ban on combination added.","Update 2026-12-10: the royal decree of 10 December 2012 fixing the notice periods of PC 124 manual workers (pc124-notice-periods-royal-decree-2012-12-10, Justel, numac 2012206733, Gazette of 2 January 2013, in force 1 January 2013) and the royal decree of 2 June 2013 (pc124-notice-periods-royal-decree-2013-06-02, in force 27 June 2013, which repeals art. 3 of the royal decree of 13 January 1982 fixing notice periods in PC 124) are now archived and were read. The 2012 decree confirms from the decree itself what the Constitutional Court stated in B.9 for condition (1) of art. 70 § 4: it is based on art. 61 § 1 of the Employment Contracts Act (one of the two bases art. 70 names) and each of its employer notice periods is below the art. 70 § 2 period for the same seniority; quotes were added to the exception on art. 70 § 4. Limits: the 2012 decree covers only manual workers to whom art. 65/1 of the Act applied (a provision inserted in 2011 and repealed from 1 January 2014; its wording is not archived, so which workers it covered is not shown here); the royal decree of 13 January 1982 for the other PC 124 manual workers is not archived, and the 2013 decree only repeals its art. 3 without stating its content; nothing in the archive shows a later amendment or repeal of the 2012 decree before 31 December 2013. Point (b) of the update of 9 December (which regime applies to such workers dismissed from 1 January 2018) is not touched by these decrees and remains a legal judgement for the reviewer.","Evidence repair, 29 December 2026: the quotations from employment-contracts-act-1978 now cite the fresh official Justel copy archived as employment-contracts-act-1978-recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived. Quotations from pc124-notice-periods-royal-decree-2012-12-10, unified-status-act-2013-12-26 keep their source and passage; only characters that an earlier extraction had decoded wrongly are corrected."]}
```

## lk-e723b887-29ed-403b-a23e-b5db1349fd5f

- inputSha256: `065f3057776232c1a96021f604c828e5b0c05c37c9d1b57c4dfe5015af7f0b5c`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978-recopy-2026-12/p-25e94b8840417e58ae3334f7 (context), employment-contracts-act-1978-recopy-2026-12/p-3e9e65a1d5f3dc52f3c5ac84 (cited), employment-contracts-act-1978-recopy-2026-12/p-971537648acec870271398cf (cited), employment-contracts-act-1978-recopy-2026-12/p-5dc92cbe5924a21c544a3228 (context), normal-wage-economic-unemployment-royal-decree-1999-05-03/p-6c6b76ed41ce718d7db95f45 (context), normal-wage-economic-unemployment-royal-decree-1999-05-03/p-72bb3360559ae8b088937b7e (cited), normal-wage-economic-unemployment-royal-decree-1999-05-03/p-1987e33ea5989f40f4481755 (cited), normal-wage-economic-unemployment-royal-decree-1999-05-03/p-efe0fea9da9f85170e17e22f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e723b887-29ed-403b-a23e-b5db1349fd5f","kind":"financial","title":"White-collar economic suspension: normal wage owed when notice formalities, duration limits or monthly reporting are not respected","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-3e9e65a1d5f3dc52f3c5ac84","quote":"De werkgever die zich niet gedraagt naar de bepalingen van § 1, betreffende de formaliteiten van de kennisgeving, is gehouden aan de bediende zijn normaal loon te betalen tijdens een periode van zeven dagen vanaf de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst."},{"id":"e2","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-3e9e65a1d5f3dc52f3c5ac84","quote":"is verplicht het normaal loon aan de bediende te betalen gedurende de periode die deze grenzen te buiten gaat."},{"id":"e3","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-3e9e65a1d5f3dc52f3c5ac84","quote":"De werkgever die zich niet gedraagt naar de bepalingen van § 1/1 is verplicht aan de bediende zijn normaal loon te betalen voor de dagen tijdens welke de uitvoering van de overeenkomst krachtens dit artikel werkelijk geschorst is."},{"id":"e4","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-3e9e65a1d5f3dc52f3c5ac84","quote":"Leeft de werkgever de in § 1/1 bedoelde verplichtingen laattijdig na, dan geldt de verplichting om het loon te betalen enkel gedurende de periode voorafgaand aan de mededeling."},{"id":"e5","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-971537648acec870271398cf","quote":"De werkgever die zich niet gedraagt naar de in het eerste en het derde lid bedoelde bepalingen, is gehouden aan de bediende zijn normaal loon te betalen tijdens een periode van zeven dagen vanaf de eerste dag van de werkelijke schorsing"},{"id":"e6","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-971537648acec870271398cf","quote":"(2)<W 2012-06-22/02, art. 13, 076; Inwerkingtreding : Inwerkingtreding : 01-10-2012"},{"id":"e7","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-3e9e65a1d5f3dc52f3c5ac84","quote":"Voor de toepassing van dit lid wordt rekening gehouden met het normaal loon, zoals bepaald door de Koning voor de toepassing van artikel 51, § 7, derde lid."},{"id":"e8","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-971537648acec870271398cf","quote":"Leeft de werkgever de in het derde lid bedoelde verplichtingen laattijdig na, dan geldt de verplichting om het loon te betalen enkel gedurende de periode voorafgaand aan de mededeling."},{"id":"e9","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-3e9e65a1d5f3dc52f3c5ac84","quote":"De werkgever die zich niet gedraagt naar de bepalingen waarbij de duur wordt beperkt van de volledige schorsing van de uitvoering van de overeenkomst of van de regeling van gedeeltelijke arbeid, vastgesteld bij § 1, of door de werkgever ter kennis gebracht,"},{"id":"e10","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-971537648acec870271398cf","quote":"een normaal loon, waarvan het bedrag bepaald is door de Koning voor de toepassing van artikel 51, § 7, derde lid, te betalen."},{"id":"e11","sourceId":"normal-wage-economic-unemployment-royal-decree-1999-05-03","passageId":"p-72bb3360559ae8b088937b7e","quote":"- tijdens een periode van zeven dagen vanaf de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst krachtens artikel 51 van de wet van 3 juli 1978, het normaal loon in de zin van artikel 56 van dezelfde wet;"},{"id":"e12","sourceId":"normal-wage-economic-unemployment-royal-decree-1999-05-03","passageId":"p-72bb3360559ae8b088937b7e","quote":"met een maximum gelijk aan de grens tot beloop waarvan het loon in aanmerking wordt genomen voor de berekening van de werkloosheidsuitkeringen."},{"id":"e13","sourceId":"normal-wage-economic-unemployment-royal-decree-1999-05-03","passageId":"p-1987e33ea5989f40f4481755","quote":"De werkgever die zich niet gedraagt naar de in artikel 51, § 7, eerste en derde lid van de wet van 3 juli 1978 bedoelde bepalingen, is gehouden aan de werkman :"}],"actor":{"text":"Employer applying article 77/4 to white-collar employees.","evidenceIds":["e1"]},"action":{"text":"Owes the employee the normal wage as a sanction for failures in the suspension formalities.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Notice formalities of § 1 not followed: normal wage during a period of seven days from the first day of actual suspension.","evidenceIds":["e1"]},{"text":"Duration limits exceeded, that is the limits on full suspension or partial work set by § 1 or notified by the employer: normal wage for the period beyond the limits.","evidenceIds":["e2","e9"]},{"text":"Monthly report (§ 1/1) missing: normal wage for the days actually suspended; if late, only for the period before the report. The normal wage is the one the King set for art. 51, § 7, third paragraph (see the amounts).","evidenceIds":["e3","e4","e7"]},{"text":"Combined failures (notice formalities and monthly report): normal wage during a period of seven days from the first day of actual suspension and, for the suspended days after it, a normal wage in the amount the King set for art. 51, § 7, third paragraph. If the monthly report was made late, this duty covers only the period before the report.","evidenceIds":["e5","e10","e8"]}],"quantities":[{"text":"Amount set by the King for art. 51, § 7, third paragraph (royal decree of 3 May 1999, art. 1): the normal wage within the meaning of art. 56 of the Act during a period of seven days from the first day of actual suspension; for the days actually suspended after it, that wage capped at the wage ceiling for calculating unemployment benefits. For manual workers with combined failures, art. 2 of the decree sets its own scale; see the limitations.","evidenceIds":["e11","e12","e13"]}],"limitations":["Research package rq-e7f8a3cc3cfcb7bb897526d65ffdb0bc. Source: archived Justel consolidated Dutch text of the Act of 3 July 1978 on employment contracts (law, LEGISLATION).","Article 77/4, § 6. The King's amount is in the royal decree of 3 May 1999 (normal-wage-economic-unemployment-royal-decree-1999-05-03, arts. 1 and 2). Its wording speaks of the manual worker and of a suspension under art. 51; art. 77/4, § 6 makes the amount apply to white-collar employees. Art. 2 of the decree gives manual workers a second period of seven days before the cap where both formalities failed. Art. 77/4, § 6 refers only to the amount for art. 51, § 7, third paragraph; whether that second period also applies to white-collar employees is UNKNOWN.","Current applicability and effective period for this proposition are unverified beyond the amendment footnotes in the archived consolidated text; check the authentic publication, later amendments and applicable collective agreements. No executable rule; empty collections do not imply absence.","Evidence repair, 29 December 2026: the quotations from employment-contracts-act-1978 now cite the fresh official Justel copy archived as employment-contracts-act-1978-recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2012-10-01","evidenceIds":["e6"],"note":"Art. 77/4, § 6, of the Act of 3 July 1978: the sanctions for a missing monthly report and for combined failures come from art. 13 of the Act of 22 June 2012, in force 1 October 2012. That is the latest start among the parts stated. The sanctions on notice and duration apply from 1 January 2012."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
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

### unified-status-act-2013-12-26 p-edf99391c00c44c565054b5d (context by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f, lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
Art. 109. Artikel 103, § 1, 3°, van dezelfde wet, gewijzigd bij het koninklijk besluit van 5 november 2002, wordt aangevuld met de woorden ", of op een ontslagcompensatievergoeding bedoeld in artikel 7, § 1, derde lid, zf), van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders.".
HOOFDSTUK 6. - Inwerkingtreding en slotbepalingen
```

### unified-status-act-2013-12-26 p-5c4a9b47f4d1d138bbea1eca (cited by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f, lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
Art. 110.Deze wet treedt in werking op 1 januari 2014, met uitzondering van artikel 96, dat in werking treedt op een datum bepaald door de Koning.
(NOTA : Inwerkingtreding van art. 96 vastgesteld op 01-01-2016 door KB 2014-04-24/47, art. 6, 1°)
```

### unified-status-act-2013-12-26 p-47141779587a13949be5ac3f (context by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f, lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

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

### unified-status-act-2013-12-26 p-4d493570f69d3307b88bc988 (cited by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f, lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
Art. 69.Het tweede deel wordt berekend in functie van de ononderbroken dienstanciënniteit verworven vanaf 1 januari 2014.
De termijn wordt vastgesteld volgens de wettelijke of reglementaire regels die gelden op het ogenblik van de kennisgeving van de opzegging.
[1 ...]1
----------
(1)<W 2023-03-20/07, art. 4, 003; Inwerkingtreding : 28-10-2023>
```

### unified-status-act-2013-12-26 p-550aad9ed9b25c6984267dea (cited by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f, lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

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

### employment-contracts-act-1978-recopy-2026-12 p-a6120d8e02f04f2b12b849f6 (cited by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f, lk-2e634006-dfbf-4305-a627-793dff04b422, lk-3da30e99-69ab-4ba0-8671-9585238db164, lk-ac6d166f-d453-41fe-9d81-51298c94f6c1)

```text
Art. 126. <W 1995-03-21/32, art. 3, 034; Inwerkingtreding : 01-05-1995> (Wanneer er geen geschrift is overeenkomstig de bepalingen van de artikelen 123 en 124, of geen mededeling van de gegevens zoals door de Koning bepaald krachtens artikel 38 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels, aan de instelling, die belast is met de inning van de sociale zekerheidsbijdragen, overeenkomstig de door de Koning bepaalde nadere regelen, dan kunnen de overeenkomsten voor een tewerkstelling welke bij deze wet is bedoeld, door de studenten te allen tijde worden beëindigd zonder naleving van een opzeggingstermijn en zonder vergoeding.) <W 2002-02-21/39, art. 4, 052; Inwerkingtreding : onbepaald >
Wanneer er geen geschrift is overeenkomstig de bepalingen van artikel 123, of wanneer in het opgestelde geschrift de vermeldingen ontbreken inzake de datum van het begin en van het einde van de uitvoering van de overeenkomst, het werkrooster of inzake de verwijzing naar het toepasselijke werkrooster in het arbeidsreglement, dan gelden voor de werkgever inzake deze overeenkomst dezelfde voorwaarden als voor de arbeidsovereenkomst voor onbepaalde tijd.
Het vorige lid is niet van toepassing wanneer de werkgever kan bewijzen dat het ontbreken van de vermelding van het werkrooster of van de verwijzing naar het toepasselijk werkrooster in het arbeidsreglement de student geen enkele schade berokkent.
```

### employment-contracts-act-1978-recopy-2026-12 p-638bf1e82e5e03cc312039c9 (cited by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f, lk-2e634006-dfbf-4305-a627-793dff04b422, lk-3da30e99-69ab-4ba0-8671-9585238db164)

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

### employment-contracts-act-1978-recopy-2026-12 p-4ae8aa2a281314333f6f349f (cited by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f, lk-2e634006-dfbf-4305-a627-793dff04b422, lk-3da30e99-69ab-4ba0-8671-9585238db164, lk-ac6d166f-d453-41fe-9d81-51298c94f6c1)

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

### employment-contracts-act-1978-recopy-2026-12 p-84cb47c1f964c71563711595 (context by lk-3da30e99-69ab-4ba0-8671-9585238db164)

```text
Art. 122. De Koning kan, op voorstel van de bevoegde paritaire comités en na advies van de Nationale Arbeidsraad of, bij ontstentenis van voorstellen van paritaire comités, op voorstel van de Nationale Arbeidsraad, sommige categorieën studenten, hetzij zonder meer, hetzij mits bepaalde regelen uit het toepassingsgebied van deze wet sluiten.
```

### employment-contracts-act-1978-recopy-2026-12 p-1479940fe2896f923ad29af6 (cited by lk-3da30e99-69ab-4ba0-8671-9585238db164)

```text
Art. 123. De overeenkomst voor een tewerkstelling van studenten welke onder de toepassing van deze titel valt, moet voor ieder student afzonderlijk schriftelijk worden vastgesteld uiterlijk op het tijdstip waarop hij in dienst treedt.
```

### employment-contracts-act-1978-recopy-2026-12 p-35846d3fa7b5fd11dd394afa (context by lk-3da30e99-69ab-4ba0-8671-9585238db164)

```text
Art. 124.Het in artikel 123 bedoelde geschrift moet vermelden :
1° de identiteit, de geboortedatum, de woonplaats en eventueel de verblijfplaats van de partijen;
2° de datum van het begin en het einde van de uitvoering van de overeenkomst;
3° de plaats van de uitvoering van de overeenkomst;
(4° een beknopte beschrijving van de uit te oefenen functie of functies;) <W 1995-03-21/32, art. 1, 034; Inwerkingtreding : 01-05-1995>
(5°) de arbeidsduur per dag en per week;
(6°) de toepasselijkheid van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers;
(7°) het overeengekomen loon, en ingeval dit niet vooraf kan vastgesteld worden, de wijze en de basis van berekening van het loon;
(8°) het tijdstip waarop het loon wordt uitbetaald;
(9°) [2 ...]2
(10°) de plaats van huisvesting wanneer de werkgever er zich toe verbonden heeft de student te huisvesten;
(11°) het bevoegde paritair comité.
(12° de aanvang en het einde van de gewone arbeidsdag, het tijdstip en de duur van de rusttijden, de dagen van regelmatige onderbreking van de arbeid;
13° de plaats waar en de manier waarop de persoon te bereiken is, die overeenkomstig het Algemeen Reglement voor de Arbeidsbescherming is aangewezen om de eerste hulp te verlenen;
14° de plaats waar de bij hetzelfde reglement vereiste verbandkist zich bevindt;
15° in voorkomend geval, de namen en contactmogelijkheden van de werknemersvertegenwoordigers in de ondernemingsraad;
16° in voorkomend geval, de namen en de contactmogelijkheden van de werknemersvertegenwoordigers in het comité [1 voor preventie en bescherming op het werk]1;
17° in voorkomend geval, de namen en contactmogelijkheden van de leden van de vakbondsafvaardiging;
18° het adres en het telefoonnummer van de bedrijfs- of interbedrijfsgeneeskundige dienst;
19° het adres en het telefoonnummer van de Inspectie van de sociale wetten van het district waarin de student wordt tewerkgesteld;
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

### nlc-cba-82-outplacement-45-plus p-c27f9292f4d774c3451985ef (context by lk-3dfbee39-2b7e-4685-9df5-34ecc66199cb)

```text
Artikel 10
[…]15
HOOFDSTUK IX - AFWEZIGHEID TIJDENS DE OPZEGGINGSTERMIJN
```

### nlc-cba-82-outplacement-45-plus p-b50b5852d4424fe372806b71 (cited by lk-3dfbee39-2b7e-4685-9df5-34ecc66199cb)

```text
Artikel 11
Wanneer de outplacementbegeleiding plaatsvindt tijdens de opzeggingstermijn, worden de begeleidingsuren aan-
gerekend op de tijd dat de werknemer op grond van artikel 41 van de arbeidsovereenkomstenwet van 3 juli 1978
afwezig mag zijn om een nieuwe betrekking te zoeken ten belope van :
- een arbeidsdag per week in de gevallen waarin door de artikelen 64, 85 en 115 van die wet een afwezigheid
van maximum een arbeidsdag per week wordt toegestaan;
- een halve arbeidsdag per week in de gevallen waarin door genoemde artikelen een afwezigheid van maximum
een halve arbeidsdag per week wordt toegestaan.
HOOFDSTUK X - BIJDRAGE VAN DE WERKGEVER
```

### nlc-cba-82-outplacement-45-plus p-c7039adeb67aaa1ea7e4eaec (context by lk-3dfbee39-2b7e-4685-9df5-34ecc66199cb)

```text
Artikel 12
[…]16
15
Opgeheven bij collectieve arbeidsovereenkomst nr. 82 bis van 17 juli 2007 (artikel 7).
16
Ingetrokken bij collectieve arbeidsovereenkomst nr. 82 bis van 17 juli 2007 (artikel 8).
c.a.o. 82/11. 01.12.2007
HOOFDSTUK XI - SLOTBEPALING
```

### nlc-cba-82-outplacement-45-plus p-f33a142bc7709f0e26d5b9db (context by lk-3dfbee39-2b7e-4685-9df5-34ecc66199cb)

```text
Artikel 1
Deze collectieve arbeidsovereenkomst strekt ertoe uitvoering te geven aan de bepalingen van hoofdstuk V, Out-
placement, van de wet van 5 september 2001 tot verbetering van de werkgelegenheidsgraad van de werknemers.
Commentaar
In uitvoering van de wet van 5 september 2001 tot verbetering van de werkgelegenheidsgraad van de werkne-
mers wordt in onderhavige collectieve arbeidsovereenkomst een algemeen arbeidsrechtelijk kader vastgesteld
betreffende sommige aspecten van de outplacementbegeleiding.
1
Opschrift aldus gewijzigd bij collectieve arbeidsovereenkomst nr. 82 bis van 17 juli 2007 (artikel 1).
c.a.o. 82/1. 01.12.2007
HOOFDSTUK II - TOEPASSINGSGEBIED
```

### nlc-cba-82-outplacement-45-plus p-435a18bc52b5d36c866a01ab (cited by lk-3dfbee39-2b7e-4685-9df5-34ecc66199cb)

```text
Artikel 2
Overeenkomstig artikel 12 van de wet van 5 september 2001 tot verbetering van de werkgelegenheidsgraad van
de werknemers is deze collectieve arbeidsovereenkomst van toepassing op de werknemers die verbonden zijn
met een arbeidsovereenkomst en onderworpen zijn aan de bepalingen van de wet van 5 december 1968 betref-
fende de collectieve arbeidsovereenkomsten en de paritaire comités alsook op hun werkgevers.
[Artikel 3
```

### nlc-cba-82-outplacement-45-plus p-1b507e636399fa6f160f7556 (cited by lk-3dfbee39-2b7e-4685-9df5-34ecc66199cb)

```text
§1. Conform artikel 13 van de voornoemde wet van 5 september 2001 heeft de bij artikel 2 bedoelde werkne-
mer, wiens arbeidsovereenkomst door de werkgever beëindigd is, recht op een outplacementbegeleiding,
zoals bepaald in deze collectieve arbeidsovereenkomst.
Dit recht wordt evenwel slechts toegekend wanneer de werknemer gelijktijdig aan de volgende voorwaar-
den voldoet :
1° hij is niet ontslagen om dringende redenen;
2° op het ogenblik van het ontslag is hij minstens vijfenveertig jaar;
3° op het ogenblik van het ontslag heeft hij ten minste één jaar ononderbroken dienstanciënniteit bij de
werkgever.
Het recht wordt hem niet langer toegekend vanaf het tijdstip waarop hij het rustpensioen kan vragen.
```

### nlc-cba-82-outplacement-45-plus p-fce6e65ca398457bbfa21fcb (context by lk-3dfbee39-2b7e-4685-9df5-34ecc66199cb)

```text
§2. Overeenkomstig ditzelfde artikel 13 van de wet van 5 september 2001 moet de werkgever, nadat het ont-
slag werd gegeven, de in §1, eerste en tweede lid bedoelde werknemer een outplacementbegeleiding aan-
bieden waarvan de voorwaarden en termijnen bepaald worden door deze collectieve arbeidsovereenkomst.
De werkgever is er evenwel niet toe gehouden een outplacementbegeleiding aan te bieden aan de hierna
opgesomde categorieën werknemers behalve wanneer zij hem uitdrukkelijk daartoe verzoeken :
1° de werknemers die verbonden zijn door een arbeidsovereenkomst met een normaal gemiddelde weke-
lijkse arbeidsduur die niet de helft bedraagt van de arbeidsduur van een voltijdse werknemer in een
vergelijkbare situatie in de zin van artikel 2 van de wet van 5 maart 2002 betreffende het beginsel van
non-discriminatie ten gunste van deeltijdwerkers;
2° de werknemers die, indien zij volledig uitkeringsgerechtigde werkloze zouden worden na het einde van
de opzeggingstermijn of de periode gedekt door een opzeggingsvergoeding, niet beschikbaar zouden
moeten zijn voor de algemene arbeidsmarkt en die als dusdanig worden bepaald bij een koninklijk be-
sluit, dat krachtens § 3, 2° van het voornoemd artikel 13 wordt genomen.]2
[Commentaar
Dit artikel herneemt de inhoud van artikel 13 van de wet van 5 september 2001 tot verbetering van de werkgele-
genheidsgraad van de werknemers, zoals vervangen door de wet van 17 mei 2007 houdende uitvoering van het
interprofessioneel akkoord voor de periode 2007-2008.
2
Aldus gewijzigd bij collectieve arbeidsovereenkomst nr. 82 bis van 17 juli 2007 (artikel 2).
c.a.o. 82/2. 01.12.2007
```

### employment-rate-outplacement-act-2001-09-05 p-4635cb65472e233388b7025b (context by lk-3dfbee39-2b7e-4685-9df5-34ecc66199cb)

```text
Art. 11/12. [1 Tot en met 31 december 2015, heeft de werknemer wiens arbeidsovereenkomst is verbroken mits betaling van een opzeggingsvergoeding, recht op een opzeggingsvergoeding die gelijk is aan het lopend loon dat overeenstemt hetzij met de duur van een opzeggingstermijn, hetzij met het resterende gedeelte van die termijn, verkregen overeenkomstig de bepalingen van de voornoemde wet van 3 juli 1978 betreffende de arbeidsovereenkomsten en de artikelen 67 tot 69, behalve als hij een outplacementaanbod, in overeenstemming met de voorwaarden en nadere regels bepaald bij of krachtens deze afdeling, aanvaardt dat daadwerkelijk wordt uitgevoerd door de werkgever. In dat geval zijn de bepalingen van artikel 11/5 op hem van toepassing.]1
----------
(1)<Ingevoegd bij W 2013-12-26/08, art. 88, 011; Inwerkingtreding : 01-01-2014>
Afdeling 2. [1 - Bijzondere regeling van outplacement voor de werknemers van minstens 45 jaar]1
----------
(1)<Ingevoegd bij W 2013-12-26/08, art. 76, 011; Inwerkingtreding : 01-01-2014>
```

### employment-rate-outplacement-act-2001-09-05 p-3768614cc70d51f9428cd71f (cited by lk-3dfbee39-2b7e-4685-9df5-34ecc66199cb)

```text
Art. 12.[1 Deze afdeling is van toepassing op de werknemers die niet genieten van de bepalingen van afdeling 1 en die tewerkgesteld zijn door een werkgever die onderworpen is aan de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités.]1
----------
(1)<W 2013-12-26/08, art. 89 en 90, 011; Inwerkingtreding : 01-01-2014>
```

### employment-rate-outplacement-act-2001-09-05 p-3409c21bd8fff6e0ad5cb059 (context by lk-3dfbee39-2b7e-4685-9df5-34ecc66199cb)

```text
Art. 13.<W 2007-05-17/48, art. 7, 008; Inwerkingtreding : 01-12-2007> § 1 Een werknemer wiens arbeidsovereenkomst door de werkgever is beëindigd, heeft recht op een outplacementbegeleiding, zoals bepaald in een collectieve arbeidsovereenkomst, gesloten in de Nationale Arbeidsraad en algemeen verbindend verklaard bij koninklijk besluit of vastgesteld door de Koning bij een besluit vastgesteld na overleg in de Ministerraad, bij ontstentenis van een collectieve arbeidsovereenkomst gesloten binnen de twee maanden na de aanhangigmaking van de Nationale Arbeidsraad.
Dit recht wordt evenwel slechts toegekend wanneer de werknemer gelijktijdig aan de volgende voorwaarden voldoet :
1° hij is niet ontslagen om dringende redenen;
2° op het ogenblik van het ontslag is hij minstens 45 jaar;
3° op het ogenblik van het ontslag heeft hij ten minste één jaar ononderbroken dienstanciënniteit bij de werkgever.
Het recht wordt hem niet langer toegekend vanaf het moment waarop hij het rustpensioen kan vragen.
§ 2. De werkgever moet, nadat het ontslag werd gegeven, de in § 1, eerste en tweede lid, bedoelde werknemer een outplacementbegeleiding aanbieden waarvan de voorwaarden en termijnen bepaald worden door het juridisch instrument voorzien in § 1, eerste lid.
§ 3. In afwijking van § 2, is de werkgever er niet toe gehouden een outplacementbegeleiding aan te bieden aan :
1° de werknemer die verbonden is door een arbeidsovereenkomst met een normaal gemiddelde wekelijkse arbeidsduur die niet de helft bedraagt van de arbeidsduur van een voltijdse werknemer in een vergelijkbare situatie in de zin van artikel 2 van de wet van 5 maart 2002 betreffende het beginsel van non-discriminatie ten gunste van deeltijdwerkers;
2° de werknemer die, indien hij volledig uitkeringsgerechtigde werkloze zou worden na het einde van de opzeggingstermijn of de periode gedekt door een opzeggingsvergoeding, niet beschikbaar zou moeten zijn voor de algemene arbeidsmarkt; de Koning bepaalt, na advies van de Nationale Arbeidsraad, de categorieën die niet beschikbaar moeten zijn voor de algemene arbeidsmarkt voor de toepassing van deze bepaling.
§ 4. [1 In afwijking van § 3, 1°, is de werkgever gehouden een outplacementbegeleiding aan te bieden aan de in § 3, 1°, bedoelde werknemers wanneer zij er hem uitdrukkelijk om verzoeken, behalve wanneer deze werknemers zich ook in de in § 3, 2°, bedoelde situatie bevinden.]1
----------
(1)<W 2018-12-14/02, art. 6, 022; Inwerkingtreding : 31-12-2018>
```

### employment-contracts-act-1978-recopy-2026-12 p-04f6c8284be252cc71db278d (context by lk-6e09bd43-bdd9-45c7-ab8e-9228361e0b03, lk-9f951b8b-0e76-472d-a2ee-a0c01df27704)

```text
Art. 48.
<Opgeheven bij W 2013-12-26/08, art. 28, 080; Inwerkingtreding : 01-01-2014>
HOOFDSTUK II. _ Loonregeling bij schorsing van de uitvoering van de overeenkomst.
```

### employment-contracts-act-1978-recopy-2026-12 p-d493bc2161fbf74de7a68238 (cited by lk-6e09bd43-bdd9-45c7-ab8e-9228361e0b03, lk-9f951b8b-0e76-472d-a2ee-a0c01df27704)

```text
Art. 49.[2 § 1.]2 In geval van technische stoornis in de onderneming wordt de uitvoering van de overeenkomst geschorst. Tijdens een periode van zeven dagen te rekenen vanaf de datum van deze technische stoornis, behoudt de werkman zijn recht op het normale loon.
De arbeidsdag die onderbroken werd wegens deze technische stoornis en die aan de werkman betaald wordt ingevolge het bepaalde in artikel 27, moet beschouwd worden als de eerste dag van de periode van zeven dagen.
De werkman verliest zijn recht op het bij het eerste lid vastgestelde loon, wanneer hij weigert elk vervangingswerk te aanvaarden dat overeenstemt met zijn lichamelijke en verstandelijke geschiktheden en verenigbaar is met zijn beroepskwalificatie. Nochtans is die weigering op zichzelf geen dringende reden die de beëindiging van de overeenkomst rechtvaardigt.
(([1 Uiterlijk de eerste werkdag na de dag van de technische stoornis deelt de werkgever op elektronische wijze, overeenkomstig de nadere regelen die door de Koning worden bepaald, het volgende mee aan de Rijksdienst voor Arbeidsvoorziening :
1° de datum en de aard van de technische stoornis;
2° de datum van het begin van de schorsing van de uitvoering van de arbeidsovereenkomst.
Binnen zes dagen na de dag van de technische stoornis deelt de werkgever op elektronische wijze, overeenkomstig de nadere regelen die door de Koning worden bepaald, aan de Rijksdienst voor Arbeidsvoorziening een lijst mee met de naam, de voornamen en het identificatienummer van de sociale zekerheid van de werklieden van wie de arbeidsovereenkomst in haar uitvoering is geschorst.]1
De directeur van het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening van de plaats waar de onderneming gevestigd is betekent, binnen de door de Koning vastgestelde voorwaarden en nadere regelen, zijn weigering tot erkenning van de ingeroepen omstandigheden die een technische stoornis vormen in de zin van deze wet.) <W 2001-12-30/30, art. 69, 050; Inwerkingtreding : 18-11-2002>
In dat geval blijft het loon van de werknemer ten laste van de werkgever voor de volledige duur van de schorsing van de uitvoering van de arbeidsovereenkomst.) <W 1992-06-26/30, art. 97, 028; Inwerkingtreding : 10-07-1992>
(De werkgever die zich niet gedraagt naar de bepalingen van het vierde en het vijfde lid betreffende de formaliteiten van mededeling of die er zich te laat naar gedraagt, is gehouden aan de werkman zijn normaal loon te betalen tijdens een periode van zes dagen die aanvangt de eerste dag van het werkloos stellen.) <W 1992-06-26/30, art. 97, 028; Inwerkingtreding : 10-07-1992>
Uiterlijk de vierde dag die de datum van de technische stoornis volgt, deelt de werkgever aan de ondernemingsraad of, bij onstentenis van een ondernemingsraad aan de vakbondsafvaardiging de aard van de technische stoornis mee die deze periode van werkloosheid rechtvaardigt.) <KB254 1983-12-31/49, art. 1, 007>
[1 De Koning bepaalt de voorwaarden waaronder de elektronische mededeling, bedoeld in het vierde en het vijfde lid, vervangen kan worden door een mededeling bij een ter post aangetekende brief die verzonden wordt aan het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening van de plaats waar de onderneming gevestigd is.]1
[2 § 2. De werkgever is eveneens verplicht de eerste dag van de werkelijke schorsing van de uitvoering van de arbeidsovereenkomst, krachtens dit artikel, in elke kalendermaand onmiddellijk op elektronische wijze mee te delen aan de Rijksdienst voor Arbeidsvoorziening. De Koning bepaalt de nadere regels betreffende deze mededeling. Hij bepaalt eveneens de voorwaarden waaronder de elektronische mededeling vervangen kan worden door een mededeling bij een ter post aangetekende brief of door een faxbericht verzonden aan het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening van de plaats waar de onderneming gevestigd is.
[3 De werkgever duidt in deze mededeling aan of hij al dan niet over een opleidingsplan bedoeld in artikel 51ter beschikt.]3
De werkgever wordt van deze mededeling vrijgesteld indien gedurende de kalendermaand voor de betrokken werknemer reeds mededeling werd gedaan met toepassing van artikel 50, derde lid, of artikel 51, § 3quater, eerste lid.
Als de werkgever zich niet naar de bepalingen van het eerste lid gedraagt of er zich te laat naar gedraagt, zijn de bepalingen van § 1, zevende lid, van toepassing.]2
----------
(1)<W 2011-07-04/03, art. 5, 073; Inwerkingtreding : 01-10-2011>
(2)<W 2012-06-22/02, art. 10, 076; Inwerkingtreding : 01-10-2012 (zie KB 2012-09-20/23, art. 7, 1°)>
(3)<W 2012-12-27/06, art. 45, 077; Inwerkingtreding : onbepaald >
```

### employment-contracts-act-1978-recopy-2026-12 p-31d9ac01945dff6c62706898 (context by lk-6e09bd43-bdd9-45c7-ab8e-9228361e0b03, lk-9f951b8b-0e76-472d-a2ee-a0c01df27704)

```text
Art. 50.Het slechte weder schorst de uitvoering van de overeenkomst, voor zover het werk onmogelijk wordt en op voorwaarde dat de werkman werd verwittigd dat hij zich niet moet aanbieden.
(Voor de toepassing van dit artikel kan de Koning, na advies van het Beheerscomité van het Fonds tot vergoeding van de in geval van sluiting van ondernemingen ontslagen werknemers, opgericht bij artikel [4 27 van de wet van 26 juni 2002 betreffende de sluiting van ondernemingen]4, en van de Nationale Arbeidsraad, bepalen wat moet worden verstaan onder het slechte weer dat het werk onmogelijk maakt.) <W 1992-06-26/30, art. 98, 028; Inwerkingtreding : 10-07-1992>
([1 De werkgever is verplicht de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst, krachtens dit artikel, in elke kalendermaand onmiddellijk op elektronische wijze mede te delen aan de Rijksdienst voor Arbeidsvoorziening. De Koning bepaalt de nadere regelen betreffende het bewijs van het slechte weder en betreffende deze mededeling. Hij bepaalt eveneens de voorwaarden waaronder de elektronische mededeling vervangen kan worden door een mededeling bij een ter post aangetekende brief of door een faxbericht verzonden aan het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening van de plaats waar de onderneming gevestigd is.]1
[3 De werkgever duidt in deze mededeling aan of hij al dan niet over een opleidingsplan bedoeld in artikel 51ter beschikt.]3
De werkgever wordt van deze mededeling vrijgesteld indien gedurende de kalendermaand voor de betrokken werknemer reeds mededeling werd gedaan met toepassing [2 van artikel 49, § 2, eerste lid, of]2 van artikel 51, § 3quater, eerste lid.) <W 1999-03-26/30, art. 124, 042; Inwerkingtreding : 01-01-1999>
Maakt het weder het werk opnieuw mogelijk, dan moet de werkman verwittigd worden dat het werk wordt hervat.
[5 ...]5
(De werkgever die zich niet gedraagt naar de bepalingen van het derde lid is verplicht aan de werkman zijn normaal loon te betalen voor de dagen tijdens welke de uitvoering van de overeenkomst ingevolge het eerste lid werkelijk geschorst is. Leeft de werkgever de in het derde lid bedoelde verplichtingen laattijdig na, dan geldt de verplichting om het loon te betalen enkel gedurende de periode voorafgaand aan de mededeling. Voor de toepassing van dit lid bepaalt de Koning wat dient te worden verstaan onder normaal loon.) <W 1999-03-26/30, art. 124, 042; Inwerkingtreding : 01-01-1999>
----------
(1)<W 2011-07-04/03, art. 6, 073; Inwerkingtreding : 01-10-2011>
(2)<W 2012-06-22/02, art. 11, 076; Inwerkingtreding : Inwerkingtreding : 01-10-2012 (zie KB 2012-09-20/23, art. 7, 1°)>
(3)<W 2012-12-27/06, art. 46, 077; Inwerkingtreding : onbepaald >
(4)<W 2013-12-26/08, art. 17, 080; Inwerkingtreding : 01-01-2014>
(5)<W 2013-12-26/08, art. 29, 080; Inwerkingtreding : 01-01-2014>
```

### employment-contracts-act-1978-recopy-2026-12 p-12f1f784d99167a8ef655d55 (context by lk-6e09bd43-bdd9-45c7-ab8e-9228361e0b03)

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

### employment-contracts-act-1978-recopy-2026-12 p-1c7ab48c45bf2c17af9af3d6 (cited by lk-6e09bd43-bdd9-45c7-ab8e-9228361e0b03)

```text
Art. 51bis. <KB225 1983-12-07/32, art. 16, 005> De uitvoering van de arbeidsovereenkomst kan bij toepassing van de artikelen 49, 50 en 51 maar worden geschorst, wanneer de werknemer al zijn volledige dagen inhaalrust waarop hij recht heeft ingevolge de artikelen 16 en 26bis van de Arbeidswet van 16 maart 1971 (, de artikelen 7, § 3 en 8, § 3 van de wet van 14 december 2000 tot vaststelling van sommige aspecten van de organisatie van de arbeidstijd in de openbare sector) en artikel 11 van de wet van 4 januari 1974 betreffende de feestdagen reeds heeft toegekend gekregen. <W 2003-04-22/40, art. 3, 056; Inwerkingtreding : 13-05-2003>
(De in het eerste lid bedoelde schorsing moet eveneens worden verdaagd zolang, in geval van toepassing van artikel 20bis van de arbeidswet van 16 maart 1971, de prestaties van de werknemer de gemiddelde wekelijkse arbeidsduur over de periode die de schorsing van de uitvoering van de arbeidsovereenkomst voorafgaat, overschrijden.
De werkgever mag volledige rustdagen toekennen om deze gemiddelde wekelijkse arbeidsduur na te leven.) <W 1985-01-22/30, art. 61, 009>
```

### employment-contracts-act-1978-recopy-2026-12 p-919e14292599ce4d64ae846b (context by lk-6e09bd43-bdd9-45c7-ab8e-9228361e0b03)

```text
Art. 51ter. [1 De Koning bepaalt de vorm en de inhoud van het opleidingsplan bedoeld in de artikelen 49, § 2, tweede lid, 50, vierde lid, en 51, § 3quater, tweede lid, evenals de nadere regelen van de bewaring of de verzending ervan aan de Rijksdienst voor Arbeidsvoorziening.
De Koning bepaalt het type van opleidingen die moeten verleend worden in uitvoering van het opleidingsplan.]1
----------
(1)<Ingevoegd bij W 2012-12-27/06, art. 48, 077; Inwerkingtreding : onbepaald >
```

### employment-contracts-act-1978-recopy-2026-12 p-145d86fa06a41355bf2f0453 (context by lk-6e09bd43-bdd9-45c7-ab8e-9228361e0b03, lk-9f951b8b-0e76-472d-a2ee-a0c01df27704)

```text
Art. 46bis. <W 1985-07-17/41, art. 8, 010> De bepalingen van dit hoofdstuk zijn ook toepasselijk op de andere minderjarige werknemers dan die welke in deze wet beoogd zijn.
TITEL II. _ DE ARBEIDSOVEREENKOMST VOOR WERKLIEDEN.
HOOFDSTUK I. _ Algemene bepalingen.
```

### employment-contracts-act-1978-recopy-2026-12 p-5e90c29e78d79bc7187961fe (cited by lk-6e09bd43-bdd9-45c7-ab8e-9228361e0b03, lk-9f951b8b-0e76-472d-a2ee-a0c01df27704)

```text
Art. 47. De bepalingen van deze titel gelden voor de arbeidsovereenkomst voor werklieden.
```

### employment-contracts-act-1978-recopy-2026-12 p-93a6aa025365ae55f007b75f (cited by lk-6e09bd43-bdd9-45c7-ab8e-9228361e0b03, lk-9f951b8b-0e76-472d-a2ee-a0c01df27704)

```text
Artikel 1.Deze wet regelt de arbeidsovereenkomsten voor werklieden, bedienden, handelsvertegenwoordigers en dienstboden.
Zij is ook van toepassing op de bij het eerste lid bedoelde werknemers, tewerkgesteld door het Rijk, de provincies, de agglomeraties, de federaties van gemeenten, de gemeenten, de openbare instellingen welke eronder ressorteren, de instellingen van openbaar nut en de door het Rijk gesubsidieerde inrichtingen van het vrij onderwijs, en wier toestand niet statutair geregeld is.
[2 Zij is niet van toepassing op de personen die onder de toepassing vallen van de wet van 24 december 2020 betreffende het verenigingswerk, voor zover is voldaan aan de voorwaarden van artikel 42 van voormelde wet.]2
----------
(1)<W 2018-07-18/03, art. 28, 088; Inwerkingtreding : 20-02-2018>
(2)<W 2020-12-24/08, art. 44, 099; Inwerkingtreding : 01-01-2021>
```

### employment-contracts-act-1978-recopy-2026-12 p-33761c146c9f54f6f45484a7 (cited by lk-6e09bd43-bdd9-45c7-ab8e-9228361e0b03, lk-9f951b8b-0e76-472d-a2ee-a0c01df27704)

```text
Art. 2. De arbeidsovereenkomst voor werklieden is de overeenkomst waarbij een werknemer, de werkman, zich verbindt, tegen loon, onder gezag (...) van een werkgever in hoofdzaak handarbeid te verrichten. <W 1985-07-17/41, art. 1, 010>
```

### employment-contracts-act-1978-recopy-2026-12 p-92278fa94c3197b996434662 (context by lk-6e09bd43-bdd9-45c7-ab8e-9228361e0b03, lk-9f951b8b-0e76-472d-a2ee-a0c01df27704)

```text
Art. 2bis.<Ingevoegd bij W 2001-05-22/33, art. 34; Inwerkingtreding : 29-12-2001, met dien verstande dat de eerste verdeelbare winst deze is van het boekjaar met afsluitdatum ten vroegste op 31 december 2001> Voor de toepassing van deze wet, moeten niet als loon worden beschouwd : de uitkeringen in speciën of in aandelen, of deelbewijzen die aan de werknemers, overeenkomstig de toepassing van de wet van 22 mei 2001 [1 betreffende de werknemersparticipatie in het kapitaal van de vennootschappen en tot instelling van een winstpremie voor de werknemers]1, worden toegekend.
----------
(1)<W 2018-12-14/02, art. 11, 093; Inwerkingtreding : 01-01-2018>
```

### employment-contracts-act-1978-recopy-2026-12 p-4e5463d1eae91163b8291f2c (context by lk-6e09bd43-bdd9-45c7-ab8e-9228361e0b03, lk-9f951b8b-0e76-472d-a2ee-a0c01df27704)

```text
Tekst
TITEL I. _ DE ARBEIDSOVEREENKOMST IN HET ALGEMEEN.
HOOFDSTUK I. _ Algemene bepalingen.
```

### employment-contracts-act-1978-recopy-2026-12 p-afab4b4a0761b5a329647668 (context by lk-6e09bd43-bdd9-45c7-ab8e-9228361e0b03, lk-9f951b8b-0e76-472d-a2ee-a0c01df27704)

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

### employment-contracts-act-1978-recopy-2026-12 p-de9fd65be2fb90befd11ddbb (cited by lk-6e09bd43-bdd9-45c7-ab8e-9228361e0b03, lk-9f951b8b-0e76-472d-a2ee-a0c01df27704)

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

### employment-contracts-act-1978-recopy-2026-12 p-9206c05e2de15eb75ff2a5ee (context by lk-6e09bd43-bdd9-45c7-ab8e-9228361e0b03, lk-9f951b8b-0e76-472d-a2ee-a0c01df27704)

```text
Inhoudstafel
TITEL I. _ DE ARBEIDSOVEREENKOMST IN HET ALGEMEEN.
HOOFDSTUK I. _ Algemene bepalingen.
```

### association-work-act-2020-12-24 p-3945f685b62929a9bd8a72cf (context by lk-6e09bd43-bdd9-45c7-ab8e-9228361e0b03, lk-9f951b8b-0e76-472d-a2ee-a0c01df27704)

```text
Art. 71. De regelgeving in deze wet valt onder de toepassing van de de-minimissteun zoals vervat in Verordening (EU) 1407/2013 van de Europese Commissie van 18 december 2013 betreffende de toepassing van de artikelen 107 en 108 van het verdrag betreffende de werking van de Europese Unie op de-minimissteun en de eventuele latere wijzigingen van deze verordening.
De toekenning van de regeling als bedoeld in deze wet is verbonden aan de voorwaarde dat de organisatie de verbintenis aangaat dat ze het plafond vermeld in de Verordening (EU) 1407/2013 van de Commissie van 18 december 2013 betreffende de toepassing van de artikelen 107 en 108 van het verdrag betreffende de werking van de Europese Unie op de de-minimissteun, niet zal overschrijden.
```

### association-work-act-2020-12-24 p-e54550060ba14eee90adb94c (cited by lk-6e09bd43-bdd9-45c7-ab8e-9228361e0b03, lk-9f951b8b-0e76-472d-a2ee-a0c01df27704)

```text
Art. 72.Deze wet treedt in werking op 1 januari 2021 en treedt buiten werking op 31 december 2021.
[1 In afwijking van het eerste lid, treden de artikelen 60 tot 66 in werking op 1 januari 2021 en zijn ze]1 van toepassing op de vanaf 1 januari 2021 behaalde of verkregen inkomsten.
[1 In afwijking van het eerste lid, treden de artikelen 67 en 68 in werking op 1 januari 2021.]1
In afwijking van het eerste en tweede lid :
- heeft artikel 64, 1°, uitwerking op de vanaf 1 juli 2016 betaalde of toegekende inkomsten;
- heeft artikel 64, 2°, uitwerking op de inkomsten die zijn verkregen of behaald vanaf 1 januari 2018.
----------
(1)<W 2022-01-21/03, art. 128, 003; Inwerkingtreding : 28-01-2022>
```

### association-work-act-2020-12-24 p-dfb0d78a200c88573eedf6fe (context by lk-6e09bd43-bdd9-45c7-ab8e-9228361e0b03, lk-9f951b8b-0e76-472d-a2ee-a0c01df27704)

```text
Parlementaire werkzaamheden
Kamer van volksvertegenwoordigers (www.dekamer.be) Stukken : 55-1433. Integraal Verslag : 17 december 2020.
```

### employment-contracts-act-1978-recopy-2026-12 p-c9d6654cfd0e261e05ff81ee (context by lk-6e09bd43-bdd9-45c7-ab8e-9228361e0b03, lk-9f951b8b-0e76-472d-a2ee-a0c01df27704)

```text
Art. 55. <W 1989-12-22/31, art. 241, 019; Inwerkingtreding : 09-01-1990> Zo de werkster buiten de periodes van verlof of van arbeidsonderbreking vastgesteld bij artikel 39 van de arbeidswet van 16 maart 1971 arbeidsongeschikt is ten gevolge van zwangerschap of bevalling, zijn de bepalingen van artikel 52 van toepassing.
```

### employment-contracts-act-1978-recopy-2026-12 p-cf9fc511be76eb0ee0e5b67f (cited by lk-6e09bd43-bdd9-45c7-ab8e-9228361e0b03, lk-9f951b8b-0e76-472d-a2ee-a0c01df27704)

```text
Art. 56.Tijdens de periodes en verloven, vastgesteld bij (de bepalingen van de artikelen 28, 2°bis, 30, 30ter, [1 30sexies,]1 49, 51, 52, 54 en 55) heeft de werkman enkel recht op het normale loon voor de dagen van gewone activiteit waarvoor hij aanspraak had kunnen maken op loon, indien hij niet in de onmogelijkheid had verkeerd om te werken. <W 2004-07-09/30, art. 294, 058; Inwerkingtreding : 25-07-2004>
(De Koning kan op advies van de Nationale Arbeidsraad afwijken van de regel voorzien in het eerste lid.) <W 1993-06-10/32, art. 14, 029; Inwerkingtreding : 10-07-1993>
Het normale loon wordt berekend volgens de wetgeving op de feestdagen.
De Koning kan, na advies van het bevoegde paritair comité of van de Nationale Arbeidsraad, een andere wijze van berekening van het normale loon vaststellen.
----------
(1)<W 2018-09-06/12, art. 3/1, 092; Inwerkingtreding : 01-01-2019>
```

### employment-contracts-act-1978-recopy-2026-12 p-3019e10605dd5c7789217332 (context by lk-6e09bd43-bdd9-45c7-ab8e-9228361e0b03, lk-9f951b8b-0e76-472d-a2ee-a0c01df27704)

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

### rva-communications-royal-decree-2011 p-2f9920b1d692f59a3ec504fc (context by lk-9f951b8b-0e76-472d-a2ee-a0c01df27704)

```text
Tekst
```

### rva-communications-royal-decree-2011 p-f76744394b2b52d6650bacea (cited by lk-9f951b8b-0e76-472d-a2ee-a0c01df27704)

```text
Artikel 1.[1 [2 De mededeling aan de Rijksdienst voor Arbeidsvoorziening bedoeld bij artikel 49, § 2, eerste lid, van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, moet verricht worden de eerste dag van de werkelijke schorsing van de uitvoering van de arbeidsovereenkomst in geval van technische stoornis, na de periode van zeven dagen bedoeld bij artikel 49, § 1, eerste lid, van deze wet, in elke kalendermaand of de werkdag die daarop volgt of, indien de werkgever met zekerheid weet dat de uitvoering van de arbeidsovereenkomst werkelijk geschorst zal worden, op de werkdag die voorafgaat aan de voormelde eerste dag.]2
Voor wat betreft de eerste maand waarin de werknemer werkloos wordt gesteld in geval van technische stoornis, kan de mededeling bedoeld bij het eerste lid eveneens gelden als mededeling in de zin van artikel 49, § 1, vijfde lid, van de voornoemde wet van 3 juli 1978.
De mededeling bedoeld bij het eerste lid vermeldt de volgende gegevens :
1° de naam, het adres en het ondernemingsnummer van de werkgever of de onderneming;
2° de naam, de voornaam, het identificatienummer van de sociale zekerheid van de werkloos gestelde werknemer;
3° de eerste dag waarop de arbeidsovereenkomst in de beschouwde maand geschorst wordt in geval van technische stoornis, in voorkomend geval na de periode van zeven dagen bedoeld bij artikel 49, § 1, eerste lid, van de voornoemde wet van 3 juli 1978;
4° het volledig adres van de plaats waar de werkloos gestelde werknemer die dag normaal zou gewerkt hebben;
5° de aard van de technische stoornis.]1
----------
(1)<KB 2012-09-20/23, art. 1, 002; Inwerkingtreding : 01-10-2012>
(2)<KB 2014-02-03/20, art. 1, 003; Inwerkingtreding : 23-03-2014>
```

### rva-communications-royal-decree-2011 p-4dca780e033145e94c78620e (context by lk-9f951b8b-0e76-472d-a2ee-a0c01df27704)

```text
Art. 1bis.[1 [2 De mededeling aan de Rijksdienst voor Arbeidsvoorziening bedoeld in artikel 50, derde lid van de voornoemde wet van 3 juli 1978, moet verricht worden de eerste dag van de werkelijke schorsing van de uitvoering van de arbeidsovereenkomst wegens het slechte weder in elke kalendermaand of de werkdag die daarop volgt of, indien de werkgever met zekerheid weet dat de uitvoering van de arbeidsovereenkomst werkelijk geschorst zal worden, op de werkdag die voorafgaat aan de voormelde eerste dag.]2
De mededeling vermeldt de volgende gegevens :
1° de naam, het adres en het ondernemingsnummer van de werkgever of de onderneming;
2° de naam, de voornaam, het identificatienummer van de sociale zekerheid van de werkloos gestelde werknemer;
3° de eerste dag waarop de arbeidsovereenkomst in de beschouwde maand geschorst wordt wegens het slechte weder;
4° het volledig adres van de plaats waar de werkloos gestelde werkman die dag normaal zou gewerkt hebben;
5° de aard van het slechte weder op dat ogenblik;
6° de aard van het op dat ogenblik in uitvoering zijnde werk;
7° de reden waarom de uitvoering van het werk onmogelijk is, gezien de aard van het slechte weder en van het werk dat moet uitgevoerd worden.]1
----------
(1)<Ingevoegd bij KB 2012-09-20/23, art. 2, 002; Inwerkingtreding : 01-10-2012>
(2)<KB 2014-02-03/20, art. 2, 003; Inwerkingtreding : 23-03-2014>
```

### employment-contracts-act-1978-recopy-2026-12 p-7797da723d6d5eb727650178 (context by lk-ac6d166f-d453-41fe-9d81-51298c94f6c1)

```text
[3 20° de duur en de nadere regels betreffende de proeftijd.]3
Wanneer de in de nummers 12° tot 19° bedoelde vermeldingen voorkomen in het arbeidsreglement, volstaat het in het in artikel 123 bedoelde geschrift uitdrukkelijk daarnaar te verwijzen.) <W 1995-03-21/32, art. 1, 034; Inwerkingtreding : 01-05-1995>
----------
(1)<W 2013-12-26/08, art. 21, 080; Inwerkingtreding : 01-01-2014>
(2)<W 2013-12-26/08, art. 59, 080; Inwerkingtreding : 01-01-2014>
(3)<W 2022-10-07/09, art. 10, 105; Inwerkingtreding : 10-11-2022>
```

### dimona-royal-decree-2002-recopy-2026-12 p-c853d16bdc6bb72302deda07 (context by lk-ac6d166f-d453-41fe-9d81-51298c94f6c1)

```text
Art. 6.[1 § 1.]1 Samen met de gegevens opgesomd in de artikelen 4 en 5 deelt de werkgever die ressorteert onder het Paritair Comité voor de uitzendarbeid de volgende gegevens mee :
1° de datum van aanvang van tewerkstelling bij de gebruiker;
2° de datum van het einde van de tewerkstelling bij de gebruiker;
3° het nummer waaronder de gebruiker is ingeschreven bij de instelling. Zo dit nummer niet voorhanden is, vermeldt de werkgever, indien het een natuurlijk persoon betreft, zijn naam, voornaam en hoofdverblijfplaats, ofwel andere mogelijke identificatiewijzen die worden bepaald door de instelling. Indien het een rechtspersoon betreft, vermeldt hij de maatschappelijke benaming, de rechtsvorm en de maatschappelijke zetel ofwel andere mogelijke identificatiewijzen die worden bepaald door de instelling;
4° het nummer van het Paritair Comité voor de uitzendarbeid;
5° in voorkomend geval, het bewijs zoals bepaald door de instelling dat de sociale identiteitskaart elektronisch werd gelezen.
(6° per dag, indien de uitzendkracht is tewerkgesteld als gelegenheidswerknemer bij een gebruiker die ressorteert onder het paritair comité van het hotelbedrijf, de landbouw of het tuinbouwbedrijf :
1° het tijdstip van het begin van de prestaties;
2° het tijdstip van het einde van de prestaties.) <KB 2005-10-14/38, art. 3, 007; Inwerkingtreding : 01-07-2006>
[1 § 2. In afwijking van paragraaf 1 deelt de werkgever die onder het Paritair Comité voor uitzendarbeid valt en die een werknemer aanwerft met een overeenkomst voor onbepaalde duur met toepassing van artikel 8ter van de wet van 24 juli 1987 betreffende de tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van gebruikers, ten laatste op het moment waarop de werknemer zijn prestaties aanvat, de in artikel 4 en 5 opgesomde gegevens mee.
Voor uitzendopdrachten toevertrouwd aan een werknemer met een overeenkomst voor onbepaalde duur deelt de werkgever het identificatienummer van de werknemer, bedoeld in artikel 8 van de wet van 15 januari 1990 houdende oprichting en organisatie van een Kruispuntbank van de sociale zekerheid, of, indien dit nummer niet bestaat, de naam, de voornamen, de geboorteplaats en -datum en de hoofdverblijfplaats van de werknemer mee, evenals de in § 1 opgesomde gegevens, met uitzondering van de gegevens die reeds in het bezit zijn van de instelling die de bijdragen int.]1
----------
(1)<W 2017-09-30/01, art. 42, 019; Inwerkingtreding : 16-10-2017>
```

### dimona-royal-decree-2002-recopy-2026-12 p-43466fcadae227899e930923 (cited by lk-ac6d166f-d453-41fe-9d81-51298c94f6c1)

```text
Art. 7.Samen met de gegevens opgesomd in de artikelen 4 tot en met 6, deelt de werkgever voor de personen, bedoeld in artikel 120 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, de volgende gegevens mee :
1° een aanduiding van de hoedanigheid van student;
2° het adres van de plaats van de uitvoering van de overeenkomst, indien dit adres verschilt van (het adres van de maatschappelijke zetel van de werkgever dat in de Kruispuntbank van Ondernemingen wordt ingeschreven); <KB 2005-10-14/38, art. 4, 007; Inwerkingtreding : 01-07-2006>
3° de datum van het einde van de uitvoering van de overeenkomst.
[2 4° ingedeeld per kalenderkwartaal, het aantal uren, bedoeld in artikel 17bis van voormeld koninklijk besluit van 28 november 1969, waarop de student zal worden tewerkgesteld.]2
----------
(1)<W 2011-07-28/07, art. 3, 010; Inwerkingtreding : 01-01-2012>
(2)<W 2016-12-01/13, art. 2,1°, 016; Inwerkingtreding : 01-12-2016>
```

### dimona-royal-decree-2002-recopy-2026-12 p-2ab64161192e2c7cd12e682d (context by lk-ac6d166f-d453-41fe-9d81-51298c94f6c1)

```text
Art. 7/1. [1 De werkgever die flexi-jobwerknemers tewerkstelt als bedoeld in artikel 3, 3°, van de wet van 16 november 2015 houdende diverse bepalingen inzake sociale zaken, deelt voor deze werknemers per kwartaal dat vervat is in de duurtijd van de arbeidsovereenkomst, de gegevens mee opgesomd in artikel 4, aangevuld met de hoedanigheid van flexi-jobwerknemer.
Gaat het om een arbeidsovereenkomst van bepaalde duur die mondeling wordt gesloten, dan worden de gegevens opgesomd in artikel 4 meegedeeld per dag, aangevuld met de hoedanigheid van flexi-jobwerknemer en het tijdstip van het begin en einde van de prestatie.]1
----------
(1)<Ingevoegd bij W 2015-11-16/05, art. 23, 015; Inwerkingtreding : 01-12-2015>
```

### employment-contracts-act-1978-recopy-2026-12 p-b347b80d5d4aa0bf68482a0f (context by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
Art. 62.
<Opgeheven bij W 2013-12-26/08, art. 37, 080; Inwerkingtreding : 01-01-2014>
```

### employment-contracts-act-1978-recopy-2026-12 p-3ab0087e69161397c2035a5f (cited by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
Art. 63.Onder willekeurige afdanking wordt, voor de toepassing van dit artikel, verstaan, het ontslag van een werkman die is aangeworven voor een onbepaalde tijd, om redenen die geen verband houden met de geschiktheid of het gedrag van de werkman of die niet berusten op de noodwendigheden inzake de werking van de onderneming, de instelling of de dienst.
Bij betwisting behoort het aan de werkgever het bewijs te leveren van de voor het ontslag ingeroepen redenen.
Onverminderd artikel 39, § 1, zal de werkgever die een voor een onbepaalde tijd aangeworven werkman op willekeurige wijze afdankt, aan deze werkman een vergoeding moeten betalen die overeenstemt met het loon van zes maanden, behalve indien een andere vergoeding is vastgesteld door een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst.
De in het derde lid bedoelde vergoeding is verschuldigd onafgezien van het feit of de werkman al dan niet met inachtneming van een opzeggingstermijn werd afgedankt; zij kan niet samen genoten worden met de vergoedingen bedoeld in artikel 39, §§ 2 en 3, van deze wet, (in de artikelen 16 tot 18 van de wet van 19 maart 1991 houdende bijzondere ontslagregeling voor de personeelsafgevaardigden in de ondernemingsraden en in de comités voor veiligheid, gezondheid en verfraaiing van de werkplaatsen alsmede voor de kandidaat-personeelsafgevaardigden,) (of in artikel 118,§3, van de herstelwet van 22 januari 1985 houdende sociale bepalingen). <KB 1991-05-21/31, art. 7, 022; Inwerkingtreding : 01-05-1991> <W 1985-01-22/30, art. 139, § 2, 009>
(NOTA :
```

### employment-contracts-act-1978-recopy-2026-12 p-3059d93f15fd968f86804121 (cited by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
Artikel 63 , gewijzigd bij de wet van 22 januari 1985 en het koninklijk besluit van 21 mei 1991, houdt op van toepassing te zijn :
1° voor wat betreft de werkgevers die onder het toepassingsgebied van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités vallen en hun werknemers, vanaf de inwerkingtreding van een collectieve arbeidsovereenkomst gesloten in de Nationale Arbeidsraad, algemeen verbindend verklaard door de Koning, betreffende de motivering van het ontslag door de werkgever;
2° voor wat betreft de werkgevers die niet onder het toepassingsgebied van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités vallen en hun werknemers, vanaf de inwerkingtreding van een regeling vergelijkbaar met deze bepaald bij de collectieve arbeidsovereenkomst bedoeld in 1°;
zie <W 2013-12-26/08, art. 38, 080; Inwerkingtreding : 01-01-2014>
```

### employment-contracts-act-1978-recopy-2026-12 p-3be9e4e8ed77da626ecc1883 (context by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
Art. 64.
<Opgeheven bij W 2013-12-26/08, art. 39, 080; Inwerkingtreding : 01-01-2014>
```

### nar-cao-109-dismissal-reasons p-36859db499de89a68ad1d5b2 (context by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
De sociale partners menen dat het recht voor een werknemer om de concrete redenen die geleid hebben tot zijn
ontslag te kennen een preventief effect kan hebben ten aanzien van procedures ter betwisting van een ontslag.
Wanneer de werknemer immers geïnformeerd wordt over de concrete redenen die aan de grondslag liggen van
zijn ontslag, zal hij kunnen beoordelen of hij dit ontslag kan aanvechten op basis van de ervoor gegeven redenen
of dat hij vrede kan nemen met de ontslagbeslissing van de werkgever. De werkgever wordt er toe aangezet om
zijn beweegredenen te verduidelijken en de werknemer zal zich een geïnformeerd oordeel kunnen vormen,
waardoor gerechtelijke procedures kunnen vermeden worden.
Het recht voor een werknemer om de concrete redenen die geleid hebben tot zijn ontslag te kennen, zal er tevens
voor zorgen dat hij meer concrete elementen in handen kan hebben wanneer hij zijn ontslag aanvecht. Het zal
zodoende voor de werknemer die zijn recht geactiveerd heeft door een verzoek aan de werkgever te richten de
rechtstoegang voor een betwisting van zijn ontslag vergemakkelijken.
Het kennelijk onredelijk ontslag
De tweede krachtlijn van onderhavige collectieve arbeidsovereenkomst bestaat er in dat een schadevergoeding
wordt voorzien voor een werknemer die het slachtoffer is van een kennelijk onredelijk ontslag.
Een kennelijk onredelijk ontslag is een ontslag van een werknemer die is aangeworven voor onbepaalde tijd, dat
gebaseerd is op redenen die geen verband houden met de geschiktheid, of het gedrag van de werknemer, of die
niet berusten op de noodwendigheden inzake de werking van de onderneming, de instelling of de dienst en waar-
toe nooit beslist zou zijn door een normale en redelijke werkgever.
Bovendien wordt de uitoefening van het ontslagrecht van de werkgever afgetoetst aan hetgeen de uitoefening
ervan zou zijn door een normale en redelijke werkgever. De werkgever heeft een beleidsvrijheid wat betreft de
```

### nar-cao-109-dismissal-reasons p-208e795a7c32474db21f15f4 (cited by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
leiding van zijn onderneming en kan een keuze maken tussen redelijke beleidsalternatieven. De toevoeging van
het woord “kennelijk” aan de notie “onredelijk” wil precies wijzen op de beleidsvrijheid van de werkgever en de
toetsing in de marge.
Door de notie kennelijk onredelijk ontslag tonen de sociale partners hun wil om te innoveren, daarbij evenwel
aansluitend bij begrippen die reeds in rechtspraak en rechtsleer ingang hadden gevonden. Het artikel 63 van de
wet van 3 juli 1978 met betrekking tot de willekeurige afdanking, dat alleen voor de werklieden gold, zal hier-
mee ophouden van toepassing te zijn. Evenwel blijft de inhoud van artikel 63 van de wet van 3 juli 1978 behou-
den tot 31 december 2015 voor de werknemers waarvoor tijdelijk een verkorte opzegging van toepassing is in
het kader van artikel 70, § 1 van de wet van 26 december 2013. Vanaf 1 januari 2016 zijn de bepalingen van
deze collectieve arbeidsovereenkomst op hen van toepassing. Voor de werknemers waarvoor structureel een
verkorte opzegging van toepassing is in het kader van artikel 70, § 4 van de wet van 26 december 2013, blijft de
inhoud van artikel 63 van de wet van 3 juli 1978 verder gelden.
cao 109/2. 12.02.2014
De werknemer kan evenwel nog steeds misbruik van het ontslagrecht door de werkgever inroepen als toepassing
van de burgerrechtelijke theorie van het rechtsmisbruik indien hij de bestanddelen ervan kan bewijzen. Eveneens
moet de werknemer dan het verband tussen de wijze van het ontslag en de schade en de omvang van de geleden
schade bewijzen.
De collectieve arbeidsovereenkomst is niet van toepassing op de werknemers die het voorwerp uitmaken van een
ontslag waarvoor de werkgever een bijzondere ontslagprocedure vastgelegd bij de wet of een collectieve ar-
beidsovereenkomst moet naleven. Voor de andere ontslagbeschermingen (bv. moederschapsbescherming) geldt
```

### nar-cao-109-dismissal-reasons p-d39da17e794af514572cdda7 (context by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
dat de vergoedingen niet kunnen gecumuleerd worden met de schadevergoeding toegekend voor een kennelijk
onredelijk ontslag. Deze collectieve arbeidsovereenkomst raakt dus uiteraard niet aan de bestaande ontslagbe-
schermingen voorzien in specifieke wetgevingen.
Aangezien de toetsing van de kennelijke onredelijkheid van het ontslag enkel betrekking heeft op de redenen die
geleid hebben tot het ontslag, maakt het recht van de werknemer om de redenen die tot het ontslag hebben geleid
te kennen hier onlosmakelijk deel van uit.
Een aantal specifieke regels ondersteunen, naast de burgerlijke boete die de collectieve arbeidsovereenkomst
hiervoor voorziet, dat de werknemer ook werkelijk kennis krijgt van de redenen die geleid hebben tot zijn ont-
slag, zij het op eigen initiatief van de werkgever of in antwoord op een verzoek van de werknemer.
Bij een betwisting of het ontslag al dan niet kennelijk onredelijk is, wordt een regeling voorzien inzake de be-
wijslast.
Indien de werkgever de redenen van het ontslag heeft meegedeeld met inachtneming van de betreffende bepalin-
gen van de collectieve arbeidsovereenkomst, dan draagt de partij die iets aanvoert daarvan de bewijslast.
Evenwel behoort het aan de werkgever om het bewijs te leveren van de voor het ontslag ingeroepen redenen die
hij niet aan de werknemer heeft meegedeeld met inachtneming van de betreffende bepalingen van de collectieve
arbeidsovereenkomst en die aantonen dat het ontslag niet kennelijk onredelijk is.
Daarnaast behoort het aan de werknemer om het bewijs te leveren van elementen die wijzen op de kennelijke
onredelijkheid van het ontslag wanneer hij geen verzoek heeft ingediend om de redenen van zijn ontslag te ken-
nen met inachtneming van de betreffende bepalingen van de collectieve arbeidsovereenkomst.
x x x
```

### nar-cao-109-dismissal-reasons p-840ed908412a804d28794948 (context by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
§ 5. Voor de werknemers waarvoor structureel een verkorte opzegging van toepassing is in het kader van
```

### nar-cao-109-dismissal-reasons p-ae65c5808c6452481b27a4c6 (cited by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
artikel 70, § 4 van de wet van 26 december 2013 betreffende de invoering van een eenheidsstatuut tussen
arbeiders en bedienden inzake de opzeggingstermijnen en de carenzdag en begeleidende maatregelen is
alleen hoofdstuk V van deze collectieve arbeidsovereenkomst van toepassing.
Voor de werknemers waarvoor tijdelijk een verkorte opzegging van toepassing is in het kader van artikel
70, § 1 van de wet van 26 december 2013 is tot 31 december 2015 alleen hoofdstuk V van deze collectie-
ve arbeidsovereenkomst van toepassing. Vanaf 1 januari 2016 vallen deze werknemers onder de toepas-
sing van deze collectieve arbeidsovereenkomst, met uitzondering van hoofdstuk V.
Commentaar
De uitsluiting van ontslagen met het oog op werkloosheid met bedrijfstoeslag en in het kader van een collectief
ontslag voorzien in § 2 doet geen afbreuk aan de gebruikelijke procedures die terzake voorzien zijn in de toepas-
selijke collectieve arbeidsovereenkomsten en regelgeving.
Met “bijzondere ontslagprocedures vastgelegd bij wet” in § 3 worden bijvoorbeeld bedoeld: de procedure die
dient gevolgd te worden voor een ontslag van de werknemersvertegenwoordigers in de ondernemingsraad of in
het Comité voor Preventie en Bescherming op het Werk of de niet-verkozen kandidaten voor deze organen op
basis van de wet van 19 maart 1991 houdende bijzondere ontslagregeling voor de personeelsafgevaardigden van
de ondernemingsraden en in de comités voor veiligheid, gezondheid en verfraaiing van de werkplaatsen alsmede
voor de kandidaat-personeelsafgevaardigden of de procedure die dient gevolgd te worden voor een ontslag van
de preventieadviseurs op basis van de wet van 20 december 2002 betreffende de bescherming van de preventie-
adviseurs.
HOOFDSTUK III – HET RECHT OM DE CONCRETE REDENEN DIE TOT HET ONTSLAG HEBBEN
```

### nar-cao-109-dismissal-reasons p-b73a39b9a5b6a5a186d632b4 (context by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
GELEID TE KENNEN
```

### nar-cao-109-dismissal-reasons p-a509baabd1c7420ec511d431 (context by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
Artikel 10
Bij betwisting wordt de bewijslast tussen de werkgever en de werknemer als volgt geregeld:
- Indien de werkgever de redenen van het ontslag heeft meegedeeld met inachtneming van artikel 5 of 6, draagt
de partij die iets aanvoert daarvan de bewijslast.
- Het behoort aan de werkgever om het bewijs te leveren van de voor het ontslag ingeroepen redenen die hij
niet aan de werknemer heeft meegedeeld met inachtneming van artikel 5 of 6 en die aantonen dat het ontslag
niet kennelijk onredelijk is.
- Het behoort aan de werknemer om het bewijs te leveren van elementen die wijzen op de kennelijke onrede-
lijkheid van het ontslag wanneer hij geen verzoek heeft ingediend om de redenen van zijn ontslag te kennen
met inachtneming van artikel 4.
cao 109/7. 12.02.2014
HOOFDSTUK V – OVERIGE BEPALINGEN
```

### nar-cao-109-dismissal-reasons p-98689c7ea4e988a7caf6f0fe (cited by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
Artikel 11
Voor de bij artikel 2, § 5 bedoelde werknemers waarop dit hoofdstuk van toepassing is wordt onder willekeurige
afdanking verstaan een ontslag van een werknemer die is aangeworven voor een onbepaalde tijd, om redenen die
geen verband houden met de geschiktheid of het gedrag van de werknemer of die niet berusten op de noodwen-
digheden inzake de werking van de onderneming, de instelling of de dienst.
Bij betwisting behoort het aan de werkgever het bewijs te leveren van de voor het ontslag ingeroepen redenen.
Onverminderd artikel 39, § 1 van de wet van 3 juli 1978, zal de werkgever die een voor een onbepaalde tijd
aangeworven werknemer op willekeurige wijze afdankt, aan deze werknemer een vergoeding moeten betalen die
overeenstemt met het loon van 6 maanden, behalve indien een andere vergoeding is vastgesteld door een door de
Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst.
De in het derde lid bedoelde vergoeding is verschuldigd onafgezien van het feit of de werknemer al dan niet met
inachtneming van een opzeggingstermijn werd afgedankt; zij kan niet samen genoten worden met de vergoeding
voorzien in artikel 40 van de Arbeidswet van 16 maart 1971, in de artikelen 16 tot 18 van de wet van 19 maart
1991 houdende bijzondere ontslagregeling voor de personeelsafgevaardigden in de ondernemingsraden en in de
comités voor veiligheid, gezondheid en verfraaiing van de werkplaatsen alsmede voor de kandidaat-
personeelsafgevaardigden of in artikel 118, § 3, van de herstelwet van 22 januari 1985 houdende sociale bepa-
lingen.
HOOFDSTUK VI – INWERKINGTREDING
```

### nar-cao-109-dismissal-reasons p-8f5afe53e5d2c9cdd3e3ae91 (cited by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
Artikel 12
Deze collectieve arbeidsovereenkomst wordt gesloten voor onbepaalde duur. Zij treedt in werking op 1 april
2014 voor de ontslagen gegeven of betekend vanaf die datum.
Zij kan op verzoek van de meest gerede ondertekenende partij worden herzien of opgezegd met inachtneming
van een opzeggingstermijn van zes maanden.
De organisatie die het initiatief tot herziening of opzegging neemt, moet in een gewone brief aan de Voorzitter
van de Nationale Arbeidsraad de redenen ervan aangeven en amendementsvoorstellen indienen. De andere orga-
nisaties verbinden zich ertoe deze binnen een maand na ontvangst ervan in de Nationale Arbeidsraad te bespre-
ken.
Gedaan te Brussel, op twaalf februari tweeduizend veertien.
x x x
Gelet op artikel 28 van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de
paritaire comités, vraagt de Nationale Arbeidsraad dat deze overeenkomst bij koninklijk besluit algemeen ver-
bindend wordt verklaard.
-----------------------------
cao 109/8. 12.02.2014
```

### unified-status-act-2013-12-26 p-6efb3adcc3ce869b178623ed (context by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
Art. 37. Artikel 62 van dezelfde wet, gewijzigd bij de wet van 17 juli 1985, wordt opgeheven.
```

### unified-status-act-2013-12-26 p-e82ddfc15d8441bdd1e2682b (cited by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
Art. 38. Artikel 63 van dezelfde wet, gewijzigd bij de wet van 22 januari 1985 en het koninklijk besluit van 21 mei 1991, houdt op van toepassing te zijn :
1° voor wat betreft de werkgevers die onder het toepassingsgebied van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités vallen en hun werknemers, vanaf de inwerkingtreding van een collectieve arbeidsovereenkomst gesloten in de Nationale Arbeidsraad, algemeen verbindend verklaard door de Koning, betreffende de motivering van het ontslag door de werkgever;
2° voor wat betreft de werkgevers die niet onder het toepassingsgebied van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités vallen en hun werknemers, vanaf de inwerkingtreding van een regeling vergelijkbaar met deze bepaald bij de collectieve arbeidsovereenkomst bedoeld in 1°.
```

### unified-status-act-2013-12-26 p-4c027d84e4578f15233aa089 (context by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
Art. 39. Artikel 64 van dezelfde wet, gewijzigd bij de wet van 18 juli 1985, wordt opgeheven.
```

### nar-cao-109-binding-royal-decree-2014 p-3a24d59f036d073436036dac (cited by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
BELGISCH STAATSBLAD — 20.03.2014 − Ed. 2 — MONITEUR BELGE 22613
FEDERALE OVERHEIDSDIENST WERKGELEGENHEID, SERVICE PUBLIC FEDERAL EMPLOI,
ARBEID EN SOCIAAL OVERLEG TRAVAIL ET CONCERTATION SOCIALE
[2014/201545] [2014/201545]
9 MAART 2014. — Koninklijk besluit waarbij algemeen verbindend 9 MARS 2014. — Arrêté royal rendant obligatoire la convention
wordt verklaard de collectieve arbeidsovereenkomst nr. 109 van collective de travail n° 109 du 12 février 2014, conclue au sein du
12 februari 2014, gesloten in de Nationale Arbeidsraad, betreffende Conseil national du Travail, concernant la motivation du licencie-
de motivering van het ontslag (1) ment (1)
FILIP, Koning der Belgen, PHILIPPE, Roi des Belges,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet. A tous, présents et à venir, Salut.
Gelet op de wet van 5 december 1968 betreffende de collectieve Vu la loi du 5 décembre 1968 sur les conventions collectives de travail
arbeidsovereenkomsten en de paritaire comités, inzonderheid op et les commissions paritaires, notamment l’article 28;
```

### nar-cao-109-binding-royal-decree-2014 p-da3b5e1e460203e411b387e7 (context by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
artikel 28;
Gelet op het verzoek van de Nationale Arbeidsraad; Vu la demande du Conseil national du Travail;
Op de voordracht van de Minister van Werk, Sur la proposition de la Ministre de l’Emploi,
Hebben Wij besloten en besluiten Wij : Nous avons arrêté et arrêtons :
```

### nar-cao-109-binding-royal-decree-2014 p-f2cb1514f2744d57181fc38c (cited by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage Article 1er. Est rendue obligatoire la convention collective de travail
overgenomen collectieve arbeidsovereenkomst nr. 109 van no 109 du 12 février 2014, reprise en annexe, conclue au sein du Conseil
12 februari 2014, gesloten in de Nationale Arbeidsraad, betreffende de national du Travail, concernant la motivation du licenciement.
motivering van het ontslag.
```

### nar-cao-109-binding-royal-decree-2014 p-2ca2aaa81c304d77a957baaa (context by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering Art. 2. Le ministre qui a l’Emploi dans ses attributions est chargé
van dit besluit. de l’exécution du présent arrêté.
Gegeven te Brussel, 9 maart 2014. Donné à Bruxelles, le 9 mars 2014.
FILIP PHILIPPE
Van Koningswege : Par le Roi :
De Minister van Werk, La Ministre de l’Emploi,
Mevr. M. DE CONINCK Mme M. DE CONINCK
Nota Note
(1) Verwijzing naar het Belgisch Staatsblad : (1) Référence au Moniteur belge :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969. Loi du 5 décembre 1968, Moniteur belge du 15 janvier 1969.
Bijlage Annexe
Nationale Arbeidsraad Conseil national du Travail
Collectieve arbeidsovereenkomst nr. 109 van 12 februari 2014 Convention collective de travail no 109 du 12 février 2014
Motivering van het ontslag Motivation du licenciement
(Overeenkomst geregistreerd op 18 februari 2014 (Convention enregistrée le 18 février 2014
onder het nummer 119415/CO/300) sous le numéro 119415/CO/300)
VERSLAG RAPPORT
Tengevolge van het arrest van het Grondwettelijk Hof van 7 juli 2011 A la suite de l’arrêt de la Cour constitutionnelle du 7 juillet 2011
inzake de opzeggingstermijnen en de carenzdag startten onderhande- relatif aux délais de préavis et au jour de carence, les partenaires
lingen tussen de sociale partners en de regering over het wegwerken sociaux et le gouvernement ont entamé des négociations concernant la
```

### nar-cao-109-binding-royal-decree-2014 p-98c9e184f691e891dd0e6460 (context by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
houdende bijzondere ontslagregeling voor de personeelsafgevaardig- délégués du personnel aux conseils d’entreprise et aux comités de
den in de ondernemingsraden en in de comités voor veiligheid, sécurité, d’hygiène et d’embellissement des lieux de travail, ainsi que
gezondheid en verfraaiing van de werkplaatsen alsmede voor de pour les candidats-délégués du personnel, ou à l’article 118, § 3, de
kandidaat-personeelsafgevaardigden of in artikel 118, § 3, van de la loi de redressement du 22 janvier 1985 portant des dispositions
herstelwet van 22 januari 1985 houdende sociale bepalingen. sociales.
HOOFDSTUK VI. — Inwerkingstreding CHAPITRE VI. — Entrée en vigueur
```

### nar-cao-109-binding-royal-decree-2014 p-a2dab88958050437ee185623 (cited by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
Art. 12. Deze collectieve arbeidsovereenkomst wordt gesloten voor Art. 12. La présente convention collective de travail est conclue
onbepaalde duur. Zij treedt in werking op 1 april 2014 voor de pour une durée indéterminée. Elle entre en vigueur le 1er avril 2014
ontslagen gegeven of betekend vanaf die datum pour les congés donnés ou notifiés à partir de cette date.
Zij kan op verzoek van de meest gerede ondertekenende partij Elle pourra être révisée ou dénoncée à la demande de la partie
worden herzien of opgezegd met inachtneming van een opzeggingster- signataire la plus diligente, moyennant un préavis de six mois.
mijn van zes maanden.
De organisatie die het initiatief tot herziening of opzegging neemt, L’organisation qui prend l’initiative de la révision ou de la dénon-
moet in een gewone brief aan de Voorzitter van de Nationale ciation doit indiquer, par lettre ordinaire adressée au Président du
Arbeidsraad de redenen ervan aangeven en amendementsvoorstellen Conseil national du Travail, les motifs et déposer des propositions
indienen. De andere organisaties verbinden zich ertoe deze binnen een d’amendements que les autres organisations s’engagent à discuter
maand na ontvangst ervan in de Nationale Arbeidsraad te bespreken. au sein du Conseil national du Travail dans le délai d’un mois de
leur réception.
Gezien om te worden gevoegd bij het koninklijk besluit van Vu pour être annexé à l’arrêté royal du 9 mars 2014.
9 maart 2014.
De Minister van Werk, La Ministre de l’Emploi,
Mevr. M. DE CONINCK Mme M. DE CONINCK
```

### nar-cao-109-binding-royal-decree-2014 p-0e566c6a583f800a6c8993a7 (context by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
§ 4. Hoofdstuk III van deze collectieve arbeidsovereenkomst is niet § 4. Le chapitre III de la présente convention collective de travail
van toepassing wanneer toepassing wordt gemaakt van artikel 35 van ne s’applique pas lorsque l’article 35 de la loi du 3 juillet 1978 relative
de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten. aux contrats de travail est appliqué.
```

### nar-cao-109-binding-royal-decree-2014 p-441fd2be0a1b3982a1d9788c (cited by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
§ 5. Voor de werknemers waarvoor structureel een verkorte opzeg- § 5. Pour les travailleurs auxquels s’applique structurellement un
ging van toepassing is in het kader van artikel 70, § 4, van de wet van préavis réduit dans le cadre de l’article 70, § 4, de la loi du
26 december 2013 betreffende de invoering van een eenheidsstatuut 26 décembre 2013 concernant l’introduction d’un statut unique entre
tussen arbeiders en bedienden inzake de opzeggingstermijnen en de ouvriers et employés en ce qui concerne les délais de préavis et le jour
carenzdag en begeleidende maatregelen is alleen hoofdstuk V van deze de carence ainsi que de mesures d’accompagnement, seul le chapitre V
collectieve arbeidsovereenkomst van toepassing. de la présente convention collective de travail s’applique.
Voor de werknemers waarvoor tijdelijk een verkorte opzegging van Pour les travailleurs auxquels s’applique temporairement un préavis
toepassing is in het kader van artikel 70, § 1, van de wet van réduit dans le cadre de l’article 70, § 1er, de la loi du 26 décembre 2013,
26 december 2013 is tot 31 december 2015 alleen hoofdstuk V van deze seul le chapitre V de la présente convention collective de travail
collectieve arbeidsovereenkomst van toepassing. Vanaf 1 januari 2016 s’applique jusqu’au 31 décembre 2015. A partir du 1er janvier 2016,
vallen deze werknemers onder de toepassing van deze collectieve ces travailleurs tombent sous l’application de la présente convention
arbeidsovereenkomst, met uitzondering van hoofdstuk V. collective de travail, à l’exception du chapitre V.
Commentaar Commentaire
De uitsluiting van ontslagen met het oog op werkloosheid met L’exclusion des licenciements en vue du chômage avec complément
bedrijfstoeslag en in het kader van een collectief ontslag voorzien in § 2 d’entreprise et dans le cadre d’un licenciement collectif qui est prévue
doet geen afbreuk aan de gebruikelijke procedures die terzake voorzien au § 2 ne porte pas préjudice aux procédures habituelles prévues en la
zijn in de toepasselijke collectieve arbeidsovereenkomsten en regelge- matière dans les conventions collectives de travail et la réglementation
ving. applicables.
Met ″bijzondere ontslagprocedures vastgelegd bij wet″ in § 3 worden Par « procédure spéciale de licenciement fixée par la loi » au § 3,
bijvoorbeeld bedoeld: de procedure die dient gevolgd te worden voor on entend par exemple : la procédure qui doit être suivie pour le
```

### nar-cao-109-binding-royal-decree-2014 p-90f332eff092f6f8dafae858 (context by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
een ontslag van de werknemersvertegenwoordigers in de onderne- licenciement des représentants des travailleurs au conseil d’entreprise
mingsraad of in het Comité voor Preventie en Bescherming op het Werk et au comité pour la prévention et la protection au travail ainsi que des
of de niet-verkozen kandidaten voor deze organen op basis van de wet candidats non élus à ces organes sur la base de la loi du 19 mars 1991
van 19 maart 1991 houdende bijzondere ontslagregeling voor de portant un régime de licenciement particulier pour les délégués du
personeelsafgevaardigden van de ondernemingsraden en in de comités personnel aux conseils d’entreprise et aux comités de sécurité, d’hygiène
voor veiligheid, gezondheid en verfraaiing van de werkplaatsen et d’embellissement des lieux de travail, ainsi que pour les candidats
alsmede voor de kandidaat-personeelsafgevaardigden of de procedure délégués du personnel, ou la procédure qui doit être suivie pour le
die dient gevolgd te worden voor een ontslag van de preventieadvi- licenciement des conseillers en prévention sur la base de la loi du
seurs op basis van de wet van 20 december 2002 betreffende de 20 décembre 2002 portant protection des conseillers en prévention.
bescherming van de preventieadviseurs.
HOOFDSTUK III. — Het recht om de concrete redenen CHAPITRE III. — Le droit de connaître les motifs concrets
die tot het ontslag hebben geleid te kennen qui ont conduit au licenciement
```

### nar-cao-109-binding-royal-decree-2014 p-6696a03341862c57c3549c1a (context by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
Art. 10. Bij betwisting wordt de bewijslast tussen de werkgever en Art. 10. En cas de contestation, la charge de la preuve entre
de werknemer als volgt geregeld : l’employeur et le travailleur est réglée de la manière suivante :
- Indien de werkgever de redenen van het ontslag heeft meegedeeld - Si l’employeur a communiqué les motifs du licenciement dans le
met inachtneming van artikel 5 of 6, draagt de partij die iets aanvoert respect de l’article 5 ou de l’article 6, la partie qui allègue des faits
daarvan de bewijslast. en assume la charge de la preuve.
- Het behoort aan de werkgever om het bewijs te leveren van de voor - Il appartient à l’employeur de fournir la preuve des motifs du
het ontslag ingeroepen redenen die hij niet aan de werknemer heeft licenciement invoqués qu’il n’a pas communiqués au travailleur dans
meegedeeld met inachtneming van artikel 5 of 6 en die aantonen dat het le respect de l’article 5 ou de l’article 6 et qui démontrent que le
ontslag niet kennelijk onredelijk is. licenciement n’est pas manifestement déraisonnable.
- Het behoort aan de werknemer om het bewijs te leveren van - Il appartient au travailleur de fournir la preuve d’éléments qui
elementen die wijzen op de kennelijke onredelijkheid van het ontslag indiquent le caractère manifestement déraisonnable du licenciement
wanneer hij geen verzoek heeft ingediend om de redenen van zijn lorsqu’il n’a pas introduit de demande visant à connaître les motifs
ontslag te kennen met inachtneming van artikel 4. de son licenciement dans le respect de l’article 4.
HOOFDSTUK V. — Overige bepalingen CHAPITRE V. — Autres dispositions
```

### nar-cao-109-binding-royal-decree-2014 p-1b854b9991a4b249d511fe95 (cited by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
Art. 11. Voor de bij artikel 2, § 5, bedoelde werknemers waarop dit Art. 11. Pour les travailleurs visés à l’article 2, § 5, auxquels le
hoofdstuk van toepassing is wordt onder willekeurige afdanking présent chapitre s’applique, on entend par licenciement abusif le
verstaan een ontslag van een werknemer die is aangeworven voor een licenciement d’un travailleur engagé pour une durée indéterminée
onbepaalde tijd, om redenen die geen verband houden met de pour des motifs qui n’ont aucun lien avec l’aptitude ou la conduite
geschiktheid of het gedrag van de werknemer of die niet berusten op de du travailleur ou qui ne sont pas fondés sur les nécessités du
noodwendigheden inzake de werking van de onderneming, de instel- fonctionnement de l’entreprise, de l’établissement ou du service.
ling of de dienst.
Bij betwisting behoort het aan de werkgever het bewijs te leveren van En cas de contestation, il appartient à l’employeur de fournir la
de voor het ontslag ingeroepen redenen. preuve des motifs invoqués pour le licenciement.
Onverminderd artikel 39, § 1, van de wet van 3 juli 1978, zal de Sans préjudice de l’article 39, § 1er, de la loi du 3 juillet 1978,
werkgever die een voor een onbepaalde tijd aangeworven werknemer l’employeur qui licencie abusivement un travailleur engagé pour une
op willekeurige wijze afdankt, aan deze werknemer een vergoeding durée indéterminée est tenu de payer à ce travailleur une indemnité
moeten betalen die overeenstemt met het loon van 6 maanden, behalve correspondant à six mois de rémunération, sauf si une autre indemni-
indien een andere vergoeding is vastgesteld door een door de Koning sation est prévue par une convention collective de travail rendue
algemeen verbindend verklaarde collectieve arbeidsovereenkomst. obligatoire par le Roi.
De in het derde lid bedoelde vergoeding is verschuldigd onafgezien L’indemnité visée au troisième alinéa est due indépendamment
van het feit of de werknemer al dan niet met inachtneming van een du fait que le travailleur a été licencié avec ou sans préavis; elle ne
opzeggingstermijn werd afgedankt; zij kan niet samen genoten worden peut être cumulée avec l’indemnité prévue à l’article 40 de la loi
met de vergoeding voorzien in artikel 40 van de Arbeidswet van du 16 mars 1971 sur le travail, aux articles 16 à 18 de la loi du
16 maart 1971, in de artikelen 16 tot 18 van de wet van 19 maart 1991 19 mars 1991 portant un régime de licenciement particulier pour les
```

### unified-status-act-2013-12-26 p-c9cd0a92de19154975e37885 (cited by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
1° de opzeggingstermijn werd op 31 december 2013 vastgesteld door de Koning op basis van de artikelen 61 of 65/3, § 2, van voornoemde wet van 3 juli 1978 en was op die datum lager dan de termijn bepaald in de tweede paragraaf;
2° de werknemer heeft geen vaste plaats van tewerkstelling;
3° de werknemer voert gewoonlijk op tijdelijke en mobiele werkplaatsen één of meer van volgende activiteiten uit :
a) graafwerken;
b) grondwerken;
c) funderings- en verstevigingswerken;
d) waterbouwkundige werken;
e) wegenwerken;
f) landbouwwerken;
g) plaatsing van nutsleidingen;
h) bouwwerken;
i) montage en demontage van, inzonderheid geprefabriceerde elementen, liggers en kolommen;
j) inrichtings- of uitrustingswerken;
k) verbouwingswerken;
l) vernieuwbouw;
m) herstellingswerken;
n) ontmantelingswerken;
o) sloopwerken;
p) instandhoudingswerken;
q) onderhouds-, schilder- en reinigingswerken;
```

### unified-status-act-2013-12-26 p-68cf02870ed91a1991a423aa (cited by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
r) saneringswerken;
s) afwerkingswerkzaamheden behorende bij één of meer werken bedoeld in de punten a) tot r).
(NOTA : bij arrest nr 116/2015 van 17-09-2015 (B.St. 13-11-2015,p. 68497), heeft het Grondwettelijk Hof dit artikel 70,§4 vernietigd en bediende inzake de opzegginstermijnen en de carenzdag en handhaaft de gevolgen van de vernietigde bepalingen tot 31 december 2017)
Afdeling 2. - Begeleidende maatregelen
```

### unified-status-act-2013-12-26 p-2185028e0bced4241a3cb164 (context by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
Art. 71. De proefbedingen opgenomen in een arbeidsovereenkomst waarvan de uitvoering een aanvang heeft genomen vóór 1 januari 2014, blijven hun gevolgen behouden tot het verstrijken van deze bedingen en de regels die gelden tot 31 december 2013 worden toegepast op deze proefbedingen tot het verstrijken van deze bedingen.
```

### constitutional-court-2015-116 p-88779b5e1217cd4d5e8ce74d (context by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
ertoe strekt de niet-toepassing van de nieuwe termijnen voor de periode die aan die datum
voorafgaat, te compenseren.
B.26.4. De Ministerraad voert nog aan dat de arbeiders die vallen onder de afwijkende
regeling van artikel 70 van de Wet Eenheidsstatuut bepaalde voordelen blijven genieten, zoals
de bij de wet van 12 april 2011 ingevoerde ontslaguitkering (artikel 98 van de Wet
Eenheidsstatuut) en eventuele aanvullende vergoedingen (artikel 94 van de Wet
Eenheidsstatuut). Het volstaat evenwel niet om te wijzen op een aantal maatregelen die in
45
bepaalde omstandigheden in het voordeel kunnen zijn van die werknemers om te dezen het
verschil in behandeling wat de ontslagcompensatievergoeding betreft te kunnen
verantwoorden.
B.27. De bestreden maatregel berust derhalve niet op een redelijke verantwoording.
Het tweede middel is gegrond in zoverre het de schending aanvoert van de artikelen 10 en
11 van de Grondwet. In artikel 97 van de Wet Eenheidsstatuut dient het volgende lid te
worden vernietigd : « De werknemer op wie artikel 70 van voormelde wet van toepassing is,
is uitgesloten van het toepassingsgebied van de ontslagcompensatievergoeding ».
B.28. Nu een onderzoek van de overige in het tweede middel aangehaalde
referentienormen niet kan leiden tot een ruimere vernietiging, is er geen aanleiding om het
middel in dat opzicht te onderzoeken.
B.29. De Ministerraad en de tussenkomende partij vragen dat het Hof, indien het zou
```

### constitutional-court-2015-116 p-3041e85f02dd30bae228e576 (cited by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
besluiten tot de vernietiging van de bestreden bepaling, de gevolgen ervan zou handhaven
gedurende een zekere tijd.
B.30. Rekening houdend met het feit dat de gevolgen van artikel 70, § 4, van de Wet
Eenheidsstatuut worden gehandhaafd tot 31 december 2017, dienen de gevolgen van het
vernietigde lid van artikel 97 tot die datum te worden gehandhaafd.
46
Om die redenen,
het Hof
- vernietigt artikel 70, § 4, van de wet van 26 december 2013 betreffende de invoering
van een eenheidsstatuut tussen arbeiders en bedienden inzake de opzeggingstermijnen en de
carenzdag en begeleidende maatregelen;
- vernietigt in artikel 97 van dezelfde wet, het lid « De werknemer op wie artikel 70 van
voormelde wet van toepassing is, is uitgesloten van het toepassingsgebied van de
ontslagcompensatievergoeding. »;
- handhaaft de gevolgen van de vernietigde bepalingen tot 31 december 2017.
Aldus gewezen in het Nederlands, het Frans en het Duits, overeenkomstig artikel 65 van
de bijzondere wet van 6 januari 1989 op het Grondwettelijk Hof, op 17 september 2015.
De griffier, De voorzitter,
P.-Y. Dutilleux A. Alen
```

### constitutional-court-2015-116 p-32179704e45a5f775762fa7c (context by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
gesloten in een paritair comité of in een paritair subcomité « sneller [kunnen] evolueren in de
richting van de opzeggingstermijnen bepaald in artikel 37/2, §§ 1 en 2 van voornoemde wet
van 3 juli 1978 », maar met die loutere mogelijkheid wordt de discriminatie van de overige
arbeiders nochtans niet verholpen.
B.16. De bestreden maatregel van artikel 70, § 4, van de Wet Eenheidsstatuut – die een
permanent verschil in behandeling laat voortbestaan tussen arbeiders en bedienden wat de
opzeggingstermijnen betreft – berust niet op een redelijke verantwoording.
Het eerste middel is gegrond in zoverre het de schending aanvoert van de artikelen 10 en
11 van de Grondwet. Artikel 70, § 4, van de Wet Eenheidsstatuut dient te worden vernietigd.
B.17. Nu een onderzoek van de overige in het eerste middel aangehaalde
referentienormen niet kan leiden tot een ruimere vernietiging, is er geen aanleiding om het
middel in dat opzicht te onderzoeken.
38
B.18.1. De Ministerraad en de tussenkomende partij vragen dat het Hof, indien het zou
besluiten tot de vernietiging van de bestreden bepaling, de gevolgen ervan zou handhaven
gedurende een zekere tijd.
B.18.2. Er blijft krachtens de huidige regeling van artikel 70, § 1, van de Wet
Eenheidsstatuut nog altijd een substantieel verschil bestaan tussen arbeiders en bedienden wat
hun opzeggingstermijnen betreft, maar dat verschil houdt ten minste op te bestaan op
1 januari 2018. De regeling van dat artikel zal in ieder geval op de meeste arbeiders uit de
```

### constitutional-court-2015-116 p-4b1ccc6a444fcf524d21d737 (cited by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
bouwsector van toepassing zijn.
Wat het voorliggende verschil in behandeling betreft, zou een niet-gemoduleerde
vernietiging van het bestreden artikel 70, § 4, leiden tot een aanzienlijke rechtsonzekerheid en
een groot aantal werkgevers die, door die vernietiging, onmiddellijk zouden worden
geconfronteerd met de verplichting om heel wat langere opzeggingstermijnen dan die welke
bij de bestreden bepaling zijn vastgesteld in acht te nemen, in ernstige financiële
moeilijkheden kunnen brengen.
B.19. De gevolgen van het vernietigde artikel 70, § 4, moeten derhalve tot uiterlijk
31 december 2017 worden gehandhaafd.
Ten aanzien van artikel 97 van de wet van 26 december 2013
Wat de bestreden bepaling betreft
B.20. In het tweede middel, gericht tegen artikel 97 van de Wet Eenheidsstatuut, klagen
de verzoekende partijen aan dat zowel de werknemers die vallen onder de regeling van
```

### constitutional-court-2015-116 p-244a23eedb0ee4a2d1f06acf (context by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
artikel 70, § 4, van die wet als de werknemers die vallen onder de regeling van artikel 70, § 1
ervan worden uitgesloten van de ontslagcompensatievergoeding die krachtens de bestreden
bepaling aan andere werknemers wordt toegekend. Werknemers die vallen onder de regeling
van artikel 70, § 1, van de Wet Eenheidsstatuut, blijven tot 31 december 2017 verstoken van
die vergoeding, terwijl werknemers die vallen onder de regeling van artikel 70, § 4, van die
wet voor onbepaalde tijd worden uitgesloten.
39
De verzoekende partijen voeren een schending aan van de artikelen 10, 11 en 23 van de
Grondwet, al dan niet in samenhang gelezen met artikel 26 van het Internationaal Verdrag
inzake burgerrechten en politieke rechten, met artikel 4, lid 4, van het herziene Europees
Sociaal Handvest, met artikel 31 van het Handvest van de grondrechten van de Europese Unie
en met artikel 7 van het Internationaal Verdrag inzake economische, sociale en culturele
rechten.
B.21. Artikel 97 van de Wet Eenheidsstatuut bepaalt :
« In artikel 7 van de besluitwet van 28 december 1944 betreffende de maatschappelijke
zekerheid der arbeiders, laatstelijk gewijzigd bij de wet van 1 februari 2011, worden de
volgende wijzigingen aangebracht :
1° § 1, derde lid, wordt aangevuld met de bepalingen onder zf), luidende :
‘ zf) met behulp van de instellingen opgericht krachtens punt i), onder de voorwaarden
en de nadere regels die door de Koning worden vastgesteld, de uitbetaling verzekeren van een
```

### constitutional-court-2015-116 p-b755c158de6423e079a6d212 (cited by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
Artikel 2 van het koninklijk besluit van 13 januari 1982 « tot vaststelling van de
opzeggingstermijnen in de ondernemingen die onder het Paritair Comité voor het bouwbedrijf
ressorteren » bepaalde :
« Is de overeenkomst voor onbepaalde tijd gesloten, dan heeft ieder der partijen het recht
om die te beëindigen door opzegging aan de andere onder de volgende voorwaarden :
a) wanneer het werklieden betreft die minder dan zes maand ononderbroken in dienst
van dezelfde onderneming zijn, is de door de werkgever in acht te nemen opzeggingstermijn
op drie dagen en deze welke door de werkman dient nageleefd, op één werkdag vastgesteld;
b) wanneer het werklieden betreft die van zes maand tot minder dan drie jaar
ononderbroken in dienst van dezelfde onderneming zijn, is de door de werkgever in acht te
nemen opzeggingstermijn op veertien dagen en deze welke door de werkman dient nageleefd,
op zeven dagen vastgesteld.
[…] ».
Bij koninklijk besluit van 10 december 2012 « tot vaststelling van de
opzeggingstermijnen voor de werklieden, waarop artikel 65/1 van de wet van 3 juli 1978
betreffende de arbeidsovereenkomsten van toepassing is, van de ondernemingen die onder het
Paritair Comité voor het bouwbedrijf ressorteren (PC 124) », dat in werking is getreden op
1 januari 2013, werden de opzeggingstermijnen voor die arbeiders bepaald als volgt :
« Art. 3. In afwijking van de bepalingen van artikel 59, tweede en derde lid, van de wet
van 3 juli 1978 betreffende de arbeidsovereenkomsten wordt, wanneer de opzegging van de
```

### constitutional-court-2015-116 p-e088739f40863104e812e940 (cited by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
werkgever uitgaat, de te geven opzeggingstermijn bij het beëindigen van de
arbeidsovereenkomst voor werklieden, gesloten voor onbepaalde tijd, vastgesteld op :
a) vier werkdagen wat de werklieden betreft die minder dan zes maanden anciënniteit in
de onderneming tellen;
b) zestien dagen wat de werklieden betreft die tussen zes maanden en minder dan drie
jaren anciënniteit in de onderneming tellen;
c) tweeëndertig dagen wat de werklieden betreft die tussen drie en minder dan twintig
jaren anciënniteit in de onderneming tellen;
33
d) vierenzestig dagen wat de werklieden betreft die twintig of meer jaren anciënniteit in
de onderneming tellen. Voor de toepassing van dit artikel wordt als werkdag beschouwd,
iedere kalenderdag, met uitzondering van de zondagen, feestdagen en dagen waarop,
krachtens de voor de bouwnijverheid geldende reglementering, niet mag worden gewerkt ».
Voor de arbeiders die ressorteerden uit de bouwsector (paritair comité nr. 124) waren er
dus op 31 december 2013 opzeggingstermijnen die lager waren dan die welke zijn vastgesteld
bij artikel 70, § 2, van de Wet Eenheidsstatuut.
B.10. De toepassing van het eerste criterium van artikel 70, § 4, van de Wet
Eenheidsstatuut heeft betrekking op werknemers die ressorteren onder een van de paritaire
comités in sectoren waarvoor opzeggingstermijnen zijn vastgesteld die op 31 december 2013
lager waren dan die van de sectoren waarvoor de op 10 februari 2000 bij koninklijk besluit
```

### constitutional-court-2015-116 p-04f2eac140e5506cc09c02e7 (context by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
algemeen bindend verklaarde collectieve arbeidsovereenkomst nr. 75, gesloten in de
Nationale Arbeidsraad, betreffende de opzeggingstermijnen van de werklieden (Belgisch
Staatsblad, 26 februari 2000), van toepassing was, nu de opzeggingstermijnen van die cao
nr. 75 bij ontslag door de werkgever voor een arbeider met een anciënniteit van zes maanden
of meer, dezelfde zijn als die van artikel 70, § 2, van de Wet Eenheidsstatuut alsook van het
vroegere artikel 59 van de Arbeidsovereenkomstenwet, zoals aangevuld bij artikel 4 van de
wet van 22 april 2003, wanneer de opzegging uitging van een werkgever die niet onder het
toepassingsgebied valt van de wet van 5 december 1968 betreffende de collectieve
arbeidsovereenkomsten en de paritaire comités.
Die regelingen hebben alle gemeen dat zij betrekking hebben op de situatie van arbeiders
(werklieden), niet van bedienden, wat de opzeggingstermijnen betreft.
Het door de wetgever gekozen eerste criterium van artikel 70, § 4, van de Wet
Eenheidsstatuut blijft derhalve, zij het onrechtstreeks, gebaseerd op het onderscheid tussen
arbeiders en bedienden.
B.11. Het eerste criterium van artikel 70, § 4, van de Wet Eenheidsstatuut, in de
hypothese van een opzegging door de werkgever, is hetzelfde als dat voor de toepassing van
```

### constitutional-court-2015-116 p-ccad7cc2c821ba34e3fa8dcd (context by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
van de artikelen 61 of 65/3, § 2, van de Arbeidsovereenkomstenwet een opzeggingstermijn
was bepaald die lager was dan de termijn bepaald in artikel 70, § 2, van de Wet
Eenheidsstatuut.
32
Op basis van artikel 61 van de Arbeidsovereenkomstenwet waren voor de arbeiders uit de
bouwsector specifieke, van artikel 59, tweede en derde lid, van die wet afwijkende
opzeggingstermijnen vastgesteld.
```

### pc124-notice-periods-royal-decree-2012-12-10 p-1e057708ac0fd05e2eec56ea (context by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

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
Dossiernummer : 2012121009
Naar boven
Naar boven
```

### pc124-notice-periods-royal-decree-2012-12-10 p-676732458d29506b6de052a1 (cited by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
Titel
2012206733
10 DECEMBER 2012. - Koninklijk besluit tot vaststelling van de opzeggingstermijnen voor de werklieden, waarop artikel 65/1 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten van toepassing is, van de ondernemingen die onder het Paritair Comité voor het bouwbedrijf ressorteren (PC 124)
Bron: Werkgelegenheid, Arbeid en Sociaal Overleg
Publicatie: 2 januari 2013
Nummer: 2012206733
bladzijde: 4
Dossiernummer: 2012-12-10/09
Inwerkingtreding : 1 januari 2013
```

### pc124-notice-periods-royal-decree-2012-12-10 p-7c5f1fb00b86ec934fb4eb8d (context by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
Inhoudstafel
```

### pc124-notice-periods-royal-decree-2012-12-10 p-f06ab04bd63ccfcf82a88f9c (context by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
Art. 7. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 10 december 2012.
ALBERT
Van Koningswege :
De Minister van Werk,
Mevr. M. DE CONINCK
```

### pc124-notice-periods-royal-decree-2012-12-10 p-e8d4f85cd8962edc7235f595 (cited by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
Aanhef
ALBERT II, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, de artikelen 61, § 1 en 64, genummerd bij de wet van 20 juli 1991;
Gelet op het voorstel van het Paritair Comité voor het bouwbedrijf;
Gelet op advies 52.017/1 van de Raad van State, gegeven op 4 oktober 2012 met toepassing van artikel 84, § 1, eerste lid, 1°, van de wetten op de Raad van State, gecoördineerd op 12 januari 1973;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### pc124-notice-periods-royal-decree-2012-12-10 p-af5aa594a086e68e700c36ca (context by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
Links
https://www.ejustice.just.fgov.be/eli/besluit/2012/12/10/2012206733/justel Link kopiëren
Beeld van de officiële publicatie
```

### pc124-notice-periods-royal-decree-2012-12-10 p-992ffe177a4a1bda34ca0446 (context by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
Art. 2. Voor de toepassing van dit besluit, verstaat men onder werklieden, de werklieden en de werksters waarop artikel 65/1 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten van toepassing is.
```

### pc124-notice-periods-royal-decree-2012-12-10 p-29227defb532b364e6fda99e (cited by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
Art. 3. In afwijking van de bepalingen van artikel 59, tweede en derde lid, van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten wordt, wanneer de opzegging van de werkgever uitgaat, de te geven opzeggingstermijn bij het beëindigen van de arbeidsovereenkomst voor werklieden, gesloten voor onbepaalde tijd, vastgesteld op :
a) vier werkdagen wat de werklieden betreft die minder dan zes maanden anciënniteit in de onderneming tellen;
b) zestien dagen wat de werklieden betreft die tussen zes maanden en minder dan drie jaren anciënniteit in de onderneming tellen;
c) tweeëndertig dagen wat de werklieden betreft die tussen drie en minder dan twintig jaren anciënniteit in de onderneming tellen;
d) vierenzestig dagen wat de werklieden betreft die twintig of meer jaren anciënniteit in de onderneming tellen. Voor de toepassing van dit artikel wordt als werkdag beschouwd, iedere kalenderdag, met uitzondering van de zondagen, feestdagen en dagen waarop, krachtens de voor de bouwnijverheid geldende reglementering, niet mag worden gewerkt.
```

### pc124-notice-periods-royal-decree-2012-12-10 p-2b23f06e9cb8cb77e06104d2 (context by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
Art. 4. In de gevallen bedoeld onder artikel 3, a., mag de werknemer met behoud van loon van het werk wegblijven gedurende een halve arbeidsdag om een nieuwe dienstbetrekking te zoeken.
```

### employment-contracts-act-1978-recopy-2026-12 p-25e94b8840417e58ae3334f7 (context by lk-e723b887-29ed-403b-a23e-b5db1349fd5f)

```text
Art. 77/3. [1 Ten minste veertien dagen voordat hij artikel 77/4 kan toepassen, moet de werkgever een formulier, overeenkomstig het model vastgelegd door de Minister bevoegd voor Werk, bij aangetekend schrijven ter kennis geven aan het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening van de plaats waar de onderneming gevestigd is, waarbij hij bewijst dat hij aan de voorwaarden voorzien in artikel 77/1 voldoet.
Indien hij zich beroept op de eerste voorwaarde van artikel 77/1, § 4, voegt hij bij dit formulier de btw-aangiften van de betrokken kwartalen.
De dag van de kennisgeving voorzien in lid 1, moet de werkgever aan de ondernemingsraad of, bij ontstentenis van een ondernemingsraad, aan de vakbondsafvaardiging, een kopie van deze kennisgeving meedelen.]1
----------
(1)<Ingevoegd bij W 2011-04-12/05, art. 20, 071; Inwerkingtreding : 01-01-2012>
```

### employment-contracts-act-1978-recopy-2026-12 p-3e9e65a1d5f3dc52f3c5ac84 (cited by lk-e723b887-29ed-403b-a23e-b5db1349fd5f)

```text
Art. 77/4.[1 § 1. Bij gebrek aan werk, wegens economische oorzaken, mag de uitvoering van de overeenkomst geheel worden geschorst of kan een regeling van gedeeltelijke arbeid met ten minste twee arbeidsdagen per week worden ingevoerd.
Van de in het eerste lid geboden mogelijkheid mag enkel gebruik worden gemaakt, mits kennisgeving wordt gedaan door aanplakking op een goed zichtbare plaats in de lokalen van de onderneming, ten minste zeven dagen vooraf, de dag van aanplakking niet inbegrepen.
De kennisgeving moet vermelden :
1° naam, voornamen en gemeente van de woonplaats van de bedienden van wie de uitvoering van de overeenkomst wordt geschorst;
2° het aantal schorsingsdagen en de data waarop de uitvoering van de overeenkomst voor elke bediende geschorst zal zijn;
3° de datum waarop de volledige schorsing van de uitvoering van de overeenkomst of de regeling van gedeeltelijke arbeid zal ingaan, en de datum waarop die schorsing of die regeling een einde zal nemen;
[5 4° De verbintenis van de werkgever om de bepalingen van artikel 30quinquies, tweede lid, na te leven.]5
De aanplakking kan worden vervangen door een geschreven kennisgeving aan iedere bediende van wie de uitvoering van de overeenkomst wordt geschorst, ten minste zeven dagen vooraf, de dag van de kennisgeving niet inbegrepen. Die kennisgeving moet de in het derde lid, 2° [5 , 3° en 4°]5, bedoelde vermeldingen aangeven.
Mededeling van de aanplakking of van de individuele kennisgeving wordt de dag zelf van de aanplakking of van de individuele kennisgeving door de werkgever aan de Rijksdienst voor Arbeidsvoorziening verzonden op elektronische wijze, volgens de nadere regelen vastgesteld door de Koning krachtens artikel 51 van deze wet of volgens de specifieke regelen die Hij voor de toepassing van deze afdeling vaststelt.
[2 § 1/1. De werkgever is bovendien verplicht de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst, krachtens dit artikel, in elke kalendermaand onmiddellijk op elektronische wijze mee te delen aan de Rijksdienst voor Arbeidsvoorziening volgens de nadere regels vastgesteld door de Koning krachtens artikel 51, § 3quater, of volgens de specifieke regels die Hij voor de toepassing van deze afdeling vaststelt.]2
[3 De werkgever duidt in deze mededeling aan of hij al dan niet over een opleidingsplan bedoeld in artikel 77/8 beschikt.]3
§ 2. Dezelfde dag van de bij § 1, tweede lid, voorziene kennisgeving, moet de werkgever aan de ondernemingsraad of, bij ontstentenis van een ondernemingsraad, aan de vakbondsafvaardiging de economische oorzaken meedelen die de volledige schorsing van de uitvoering van de overeenkomst of de instelling van een regeling van gedeeltelijke arbeid rechtvaardigen.
§ 3. [4 ...]4
§ 4. Telkens als de werkgever het oorspronkelijk voorziene aantal schorsingsdagen verhoogt of van een regeling van gedeeltelijke arbeid overgaat naar een volledige schorsing van de uitvoering van de overeenkomst, is hij verplicht de bepalingen van § 1 van dit artikel na te leven.
§ 5. Voor de berekening van de duur van de volledige schorsing van de uitvoering van de overeenkomst of van de regeling van gedeeltelijke arbeid, wordt er rekening gehouden met de duur welke door de werkgever in zijn kennisgeving werd aangeduid.
De werkgever mag nochtans aan de uitwerking van zijn kennisgeving een einde maken en opnieuw de regeling van volledige arbeid invoeren, indien hij hiervan door individuele kennisgeving aan de bedienden mededeling doet.
Voor de toepassing van het eerste lid wordt geen rekening gehouden met de kalenderweken volgend op de beëindiging van de kennisgeving overeenkomstig het tweede lid, indien deze kennisgeving in de bij § 1, vijfde lid, voorziene vormen aan de Rijksdienst voor Arbeidsvoorziening voorafgaandelijk werd meegedeeld.
§ 6. De werkgever die zich niet gedraagt naar de bepalingen van § 1, betreffende de formaliteiten van de kennisgeving, is gehouden aan de bediende zijn normaal loon te betalen tijdens een periode van zeven dagen vanaf de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst.
De werkgever die zich niet gedraagt naar de bepalingen waarbij de duur wordt beperkt van de volledige schorsing van de uitvoering van de overeenkomst of van de regeling van gedeeltelijke arbeid, vastgesteld bij § 1, of door de werkgever ter kennis gebracht, is verplicht het normaal loon aan de bediende te betalen gedurende de periode die deze grenzen te buiten gaat.
[2 De werkgever die zich niet gedraagt naar de bepalingen van § 1/1 is verplicht aan de bediende zijn normaal loon te betalen voor de dagen tijdens welke de uitvoering van de overeenkomst krachtens dit artikel werkelijk geschorst is. Leeft de werkgever de in § 1/1 bedoelde verplichtingen laattijdig na, dan geldt de verplichting om het loon te betalen enkel gedurende de periode voorafgaand aan de mededeling. Voor de toepassing van dit lid wordt rekening gehouden met het normaal loon, zoals bepaald door de Koning voor de toepassing van artikel 51, § 7, derde lid.
```

### employment-contracts-act-1978-recopy-2026-12 p-971537648acec870271398cf (cited by lk-e723b887-29ed-403b-a23e-b5db1349fd5f)

```text
De werkgever die zich niet gedraagt naar de in het eerste en het derde lid bedoelde bepalingen, is gehouden aan de bediende zijn normaal loon te betalen tijdens een periode van zeven dagen vanaf de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst; hij is tevens gehouden aan de bediende, in de daaropvolgende periode, voor de dagen tijdens welke de uitvoering van de overeenkomst krachtens dit artikel werkelijk geschorst is, een normaal loon, waarvan het bedrag bepaald is door de Koning voor de toepassing van artikel 51, § 7, derde lid, te betalen. Leeft de werkgever de in het derde lid bedoelde verplichtingen laattijdig na, dan geldt de verplichting om het loon te betalen enkel gedurende de periode voorafgaand aan de mededeling.]2
§ 7. De werkgever is ertoe gehouden om voor elke dag waarop niet wordt gewerkt in toepassing van dit artikel een supplement te betalen bovenop de werkloosheidsuitkeringen verschuldigd aan de bediende wegens schorsing van de uitvoering van de overeenkomst.
In afwijking van het eerste lid kan de betaling van dit supplement ten laste worden gelegd van het Fonds voor Bestaanszekerheid door een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst.
Het bedrag van dit supplement wordt vastgesteld door de collectieve arbeidsovereenkomst overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités of door het ondernemingsplan zoals voorzien in afdeling 1 van dit hoofdstuk.
Dit supplement is minstens gelijkwaardig aan het supplement toegekend aan de werklieden van dezelfde werkgever die genieten van werkloosheidsuitkeringen in geval van schorsing van de uitvoering van de overeenkomst in toepassing van artikel 51 of, bij ontstentenis van dergelijke werklieden, aan het supplement voorzien door de collectieve arbeidsovereenkomst gesloten in het paritair orgaan waaronder de werkgever zou ressorteren indien hij werklieden zou tewerkstellen of, bij ontstentenis van dergelijke collectieve overeenkomst, aan het minimumbedrag voorzien door of krachtens dit artikel 51.
Bij ontstentenis van een collectieve arbeidsovereenkomst zoals bedoeld in het derde lid, wordt het minimumbedrag van het supplement vastgelegd op 5 euro per dag waarop niet wordt gewerkt in toepassing van dit hoofdstuk, behalve in geval van afwijking toegestaan overeenkomstig artikel 77/1, § 6, door de Commissie bedoeld in artikel 77/1, § 3.]1
[3 De werkgever moet aan de bediende minstens het dubbele betalen van het minimumbedrag van het supplement bedoeld in het vijfde lid voor elke werkloosheidsdag in toepassing van artikel 77/4 tijdens de welke de bediende geen recht heeft gehad uit hoofde van de werkgever op de in artikel 77/8, tweede lid, bedoelde opleiding.]3
----------
(1)<Ingevoegd bij W 2011-04-12/05, art. 21, 071; Inwerkingtreding : 01-01-2012>
(2)<W 2012-06-22/02, art. 13, 076; Inwerkingtreding : Inwerkingtreding : 01-10-2012 (zie KB 2012-09-20/23, art. 7, 1°)>
(3)<W 2012-12-27/06, art. 49, 077; Inwerkingtreding : onbepaald >
(4)<W 2013-12-26/08, art. 43, 080; Inwerkingtreding : 01-01-2014>
(5)<W 2018-01-15/02, art. 10, 086; Inwerkingtreding : 15-02-2018>
```

### employment-contracts-act-1978-recopy-2026-12 p-5dc92cbe5924a21c544a3228 (context by lk-e723b887-29ed-403b-a23e-b5db1349fd5f)

```text
Art. 77/5. [1 § 1. De uitvoering van de overeenkomst kan bij toepassing van artikel 77/4 maar worden geschorst, wanneer de bediende al zijn volledige dagen inhaalrust waarop hij recht heeft ingevolge de artikelen 16 en 26bis van de arbeidswet van 16 maart 1971, de artikelen 7, § 3, en 8, § 3, van de wet van 14 december 2000 tot vaststelling van sommige aspecten van de organisatie van de arbeidstijd in de openbare sector en de artikelen 11 en 12 van de wet van 4 januari 1974 betreffende de feestdagen, reeds heeft toegekend gekregen.
§ 2. De in § 1 bedoelde schorsing moet eveneens worden verdaagd zolang, bij toepassing van artikel 20bis van de arbeidswet van 16 maart 1971, de prestaties van de werknemer de gemiddelde wekelijkse arbeidsduur over de periode die de schorsing van de uitvoering van de overeenkomst voorafgaat, overschrijden.
De werkgever mag volledige rustdagen toekennen om deze gemiddelde wekelijkse arbeidsduur na te leven.]1
----------
(1)<Ingevoegd bij W 2011-04-12/05, art. 22, 071; Inwerkingtreding : 01-01-2012>
```

### normal-wage-economic-unemployment-royal-decree-1999-05-03 p-6c6b76ed41ce718d7db95f45 (context by lk-e723b887-29ed-403b-a23e-b5db1349fd5f)

```text
Tekst
```

### normal-wage-economic-unemployment-royal-decree-1999-05-03 p-72bb3360559ae8b088937b7e (cited by lk-e723b887-29ed-403b-a23e-b5db1349fd5f)

```text
Artikel 1. Voor de toepassing van artikel 51, § 7, derde en vierde lid van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, dient onder normaal loon te worden verstaan :
- tijdens een periode van zeven dagen vanaf de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst krachtens artikel 51 van de wet van 3 juli 1978, het normaal loon in de zin van artikel 56 van dezelfde wet;
- in de daaropvolgende periode, voor de dagen tijdens welke de uitvoering van de overeenkomst krachtens artikel 51 van de wet van 3 juli 1978 werkelijk geschorst is, het normaal loon in de zin van artikel 56 van dezelfde wet, met een maximum gelijk aan de grens tot beloop waarvan het loon in aanmerking wordt genomen voor de berekening van de werkloosheidsuitkeringen.
```

### normal-wage-economic-unemployment-royal-decree-1999-05-03 p-1987e33ea5989f40f4481755 (cited by lk-e723b887-29ed-403b-a23e-b5db1349fd5f)

```text
Art. 2. De werkgever die zich niet gedraagt naar de in artikel 51, § 7, eerste en derde lid van de wet van 3 juli 1978 bedoelde bepalingen, is gehouden aan de werkman :
- tijdens een periode van zeven dagen vanaf de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst krachtens artikel 51 van de wet van 3 juli 1978, het normaal loon in de zin van artikel 56 van dezelfde wet te betalen;
- in de daaropvolgende periode van zeven dagen, voor de dagen tijdens welke de uitvoering van de overeenkomst krachtens artikel 51 van de wet van 3 juli 1978 werkelijk geschorst is, het normaal loon in de zin van artikel 56 van dezelfde wet te betalen;
- in de daaropvolgende periode, voor de dagen tijdens welke de uitvoering van de overeenkomst krachtens artikel 51 van de wet van 3 juli 1978 werkelijk geschorst is, zijn normaal loon in de zin van artikel 56 van dezelfde wet te betalen, met een maximum gelijk aan de grens tot beloop waarvan het loon in aanmerking wordt genomen voor de berekening van de werkloosheidsuitkeringen.
```

### normal-wage-economic-unemployment-royal-decree-1999-05-03 p-efe0fea9da9f85170e17e22f (context by lk-e723b887-29ed-403b-a23e-b5db1349fd5f)

```text
Art. 3. Dit besluit treedt in werking op 1 oktober 1999.
```

