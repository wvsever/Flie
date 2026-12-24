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
  "seconds": 15.8,
  "detail": "run by the remote factory executor at 752622393c7e8d013cf6aebdf30a762fe7cbedf1"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 7.1,
  "detail": "run by the remote factory executor at 752622393c7e8d013cf6aebdf30a762fe7cbedf1"
 }
]
```

## lk-1a8ff38e-abec-443a-af85-2af7d5816c8f

- inputSha256: `a04ba143ea5b1f3d379c62d1492ba1b32306f1325ce9e331edc499407883eb54`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978/p-b8f90bb5e16cc97e4971b681 (context), employment-contracts-act-1978/p-c31e1b75796fc2a909e390ed (cited), employment-contracts-act-1978/p-338c65a89b82c464c2010fef (cited), employment-contracts-act-1978/p-1f301fb5cb41c4ecdc16a91e (context), notice-periods-act-2026-06-03/p-b57cc5ba3d42dee95cfef2d1 (context), notice-periods-act-2026-06-03/p-5924b8ff13a9595089b4c1ac (cited), notice-periods-act-2026-06-03/p-a1c66ca599918dddd4a37320 (context), notice-periods-act-2026-06-03/p-8f6ddfbd2569525680e0a833 (context), notice-periods-act-2026-06-03/p-d3c8f9a36e52ed883cc9a477 (cited), notice-periods-act-2026-06-03/p-6ed6a3e11f7bc9913bb85ce6 (cited), notice-periods-act-2026-06-03/p-5e2f9c5b1f177cf11446d2bf (context), notice-periods-act-2026-06-03/p-ecd43189223350b647dbfd44 (context), notice-periods-act-2026-06-03/p-230115811614637416317aae (cited), notice-periods-act-2026-06-03/p-1da7cae447e3176d6d4514e5 (cited), unified-status-act-2013-12-26/p-cee909f21de8182fbac08cee (context), unified-status-act-2013-12-26/p-127dbfd51e6ad65aef7922ea (cited), unified-status-act-2013-12-26/p-143605cc87fbda2795384171 (context), unified-status-act-2013-12-26/p-edf99391c00c44c565054b5d (context), unified-status-act-2013-12-26/p-5c4a9b47f4d1d138bbea1eca (cited), unified-status-act-2013-12-26/p-47141779587a13949be5ac3f (context), unified-status-act-2013-12-26/p-259cbe16b268befac66c9bd3 (context), unified-status-act-2013-12-26/p-121cac168b882ef0e255ed53 (cited), unified-status-act-2013-12-26/p-685c522352731d4143c80b7f (cited), unified-status-act-2013-12-26/p-4d493570f69d3307b88bc988 (cited), unified-status-act-2013-12-26/p-550aad9ed9b25c6984267dea (context), economic-growth-social-cohesion-act-2018-03-26/p-05a8188a9f5958e25e091162 (context), economic-growth-social-cohesion-act-2018-03-26/p-32fa47e567caad6a41a17bc4 (cited), economic-growth-social-cohesion-act-2018-03-26/p-6bee939b0777ada28605c66b (cited), economic-growth-social-cohesion-act-2018-03-26/p-8a3a8d9bc83da0e0a96e7d51 (cited), economic-growth-social-cohesion-act-2018-03-26/p-eb95eb4300233878edb21057 (context), economic-growth-social-cohesion-act-2018-03-26/p-9c1dd34612dd5edbcf79a246 (context), economic-growth-social-cohesion-act-2018-03-26/p-6b5533515547a569f75a1064 (cited), economic-growth-social-cohesion-act-2018-03-26/p-9e0a478e383b35ce0a15cdba (context), employment-contracts-act-1978/p-39beb5ef41a41f434b5ce2b0 (cited), employment-contracts-act-1978/p-e61844f8077ddb2905fab5e4 (cited), employment-contracts-act-1978/p-08d8ea4057b8711c0d292ae6 (cited), employment-contracts-act-1978/p-b491d1a09e7b1a08d4fc1536 (context), employment-contracts-act-1978/p-8dc2df2af5f63adea9f49d6b (cited), employment-contracts-act-1978/p-856f01a076de808c8f0e307c (context), employment-contracts-act-1978/p-48db36317e5d7756c02bcdec (cited)

```json
{"schemaVersion":"1.1.0","id":"lk-1a8ff38e-abec-443a-af85-2af7d5816c8f","kind":"threshold","title":"Statutory notice periods by seniority (employer and employee notice), capped at 52 weeks for contracts starting from 1 June 2026","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978","passageId":"p-c31e1b75796fc2a909e390ed","quote":"Wanneer de opzegging wordt gegeven door de werkgever, wordt de opzeggingstermijn vastgesteld op:"},{"id":"e2","sourceId":"employment-contracts-act-1978","passageId":"p-c31e1b75796fc2a909e390ed","quote":"- vijftien weken wat de werknemers betreft die tussen vier jaar en minder dan vijf jaar"},{"id":"e3","sourceId":"employment-contracts-act-1978","passageId":"p-c31e1b75796fc2a909e390ed","quote":"wordt de opzeggingstermijn verder opgebouwd met drie weken per begonnen jaar"},{"id":"e4","sourceId":"employment-contracts-act-1978","passageId":"p-c31e1b75796fc2a909e390ed","quote":"bedraagt de opzeggingstermijn voor werknemers met zeventien jaar of meer"},{"id":"e5","sourceId":"employment-contracts-act-1978","passageId":"p-c31e1b75796fc2a909e390ed","quote":"52 weken en wordt hij niet meer verder opgebouwd."},{"id":"e6","sourceId":"employment-contracts-act-1978","passageId":"p-c31e1b75796fc2a909e390ed","quote":"Wanneer de opzegging wordt gegeven door de werknemer, wordt de opzeggingstermijn vastgesteld op:"},{"id":"e7","sourceId":"employment-contracts-act-1978","passageId":"p-338c65a89b82c464c2010fef","quote":"(3)<W 2026-05-18/10, art. 24, 119; Inwerkingtreding : 01-06-2026>"},{"id":"e8","sourceId":"employment-contracts-act-1978","passageId":"p-338c65a89b82c464c2010fef","quote":"(4)<W 2026-06-03/04, art. 2, 120; Inwerkingtreding : 01-08-2026>"},{"id":"e9","sourceId":"employment-contracts-act-1978","passageId":"p-338c65a89b82c464c2010fef","quote":"(5)<W 2026-06-03/04, art. 3, 120; Inwerkingtreding : 01-08-2026>"},{"id":"e10","sourceId":"notice-periods-act-2026-06-03","passageId":"p-5924b8ff13a9595089b4c1ac","quote":"Publicatie: 15 juni 2026"},{"id":"e11","sourceId":"notice-periods-act-2026-06-03","passageId":"p-5924b8ff13a9595089b4c1ac","quote":"Inwerkingtreding : 1 augustus 2026"},{"id":"e12","sourceId":"notice-periods-act-2026-06-03","passageId":"p-d3c8f9a36e52ed883cc9a477","quote":"De opzeggingstermijnen die ingevolge de door deze wet voorziene wijzigingen gelden wanneer de werknemer minder dan zes maanden"},{"id":"e13","sourceId":"notice-periods-act-2026-06-03","passageId":"p-d3c8f9a36e52ed883cc9a477","quote":"zijn slechts van toepassing op de arbeidsovereenkomsten, waarvan de uitvoering, zoals overeengekomen door de werkgever en de werknemer, aanvangt vanaf de datum van inwerkingtreding van deze wet."},{"id":"e14","sourceId":"notice-periods-act-2026-06-03","passageId":"p-6ed6a3e11f7bc9913bb85ce6","quote":"Deze wet treedt in werking op de eerste dag van de tweede maand die volgt op de bekendmaking van deze wet in het Belgisch Staatsblad."},{"id":"e15","sourceId":"notice-periods-act-2026-06-03","passageId":"p-230115811614637416317aae","quote":"ingevoegd bij de wet van 26 december 2013 en vervangen bij de wet van 26 maart 2018, wordt vervangen als volgt:"},{"id":"e16","sourceId":"notice-periods-act-2026-06-03","passageId":"p-1da7cae447e3176d6d4514e5","quote":"ingevoegd bij de wet van 26 december 2013, wordt vervangen als volgt:"},{"id":"e17","sourceId":"unified-status-act-2013-12-26","passageId":"p-127dbfd51e6ad65aef7922ea","quote":"- twee weken wat de werknemers betreft die minder dan drie maanden"},{"id":"e18","sourceId":"unified-status-act-2013-12-26","passageId":"p-127dbfd51e6ad65aef7922ea","quote":"- vier weken wat de werknemers betreft die tussen drie maanden en minder dan zes maanden"},{"id":"e19","sourceId":"unified-status-act-2013-12-26","passageId":"p-127dbfd51e6ad65aef7922ea","quote":"- twee weken wat de werknemers betreft die tussen drie maanden en minder dan zes maanden"},{"id":"e20","sourceId":"unified-status-act-2013-12-26","passageId":"p-5c4a9b47f4d1d138bbea1eca","quote":"Deze wet treedt in werking op 1 januari 2014, met uitzondering van artikel 96"},{"id":"e21","sourceId":"employment-contracts-act-1978","passageId":"p-338c65a89b82c464c2010fef","quote":"(2)<W 2018-03-26/01, art. 2, 087; Inwerkingtreding : 01-05-2018>"},{"id":"e22","sourceId":"unified-status-act-2013-12-26","passageId":"p-121cac168b882ef0e255ed53","quote":"wordt vastgesteld door de twee termijnen die berekend worden zoals respectievelijk bepaald in de artikelen 68 en 69, op te tellen."},{"id":"e23","sourceId":"unified-status-act-2013-12-26","passageId":"p-685c522352731d4143c80b7f","quote":"Het eerste deel wordt berekend in functie van de ononderbroken dienstanci"},{"id":"e24","sourceId":"unified-status-act-2013-12-26","passageId":"p-685c522352731d4143c80b7f","quote":"Die termijn wordt vastgesteld op basis van de wettelijke, reglementaire en conventionele regels die gelden op 31 december 2013 en die van toepassing zijn in geval van opzegging ter kennis gebracht op deze datum."},{"id":"e25","sourceId":"unified-status-act-2013-12-26","passageId":"p-4d493570f69d3307b88bc988","quote":"De termijn wordt vastgesteld volgens de wettelijke of reglementaire regels die gelden op het ogenblik van de kennisgeving van de opzegging."},{"id":"e26","sourceId":"economic-growth-social-cohesion-act-2018-03-26","passageId":"p-32fa47e567caad6a41a17bc4","quote":"Art. 2. Artikel 37/2, § 1, eerste lid, van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, ingevoegd bij de wet van 26 december 2013, wordt vervangen als volgt :"},{"id":"e27","sourceId":"economic-growth-social-cohesion-act-2018-03-26","passageId":"p-32fa47e567caad6a41a17bc4","quote":"- een week wat de werknemers betreft die minder dan drie maanden anciënniteit tellen;"},{"id":"e28","sourceId":"economic-growth-social-cohesion-act-2018-03-26","passageId":"p-32fa47e567caad6a41a17bc4","quote":"- drie weken wat de werknemers betreft die tussen drie maanden en minder dan vier maanden anciënniteit tellen;"},{"id":"e29","sourceId":"economic-growth-social-cohesion-act-2018-03-26","passageId":"p-32fa47e567caad6a41a17bc4","quote":"- vier weken wat de werknemers betreft die tussen vier maanden en minder dan vijf maanden anciënniteit tellen;"},{"id":"e30","sourceId":"economic-growth-social-cohesion-act-2018-03-26","passageId":"p-32fa47e567caad6a41a17bc4","quote":"- vijf weken wat de werknemers betreft die tussen vijf maanden en minder dan zes maanden anciënniteit tellen;"},{"id":"e31","sourceId":"economic-growth-social-cohesion-act-2018-03-26","passageId":"p-32fa47e567caad6a41a17bc4","quote":"- zes weken wat de werknemers betreft die tussen zes maanden en minder dan negen maanden anciënniteit tellen;"},{"id":"e32","sourceId":"economic-growth-social-cohesion-act-2018-03-26","passageId":"p-6bee939b0777ada28605c66b","quote":"Art. 3. De opzeggingen betekend vóór de inwerkingtreding van deze afdeling blijven al hun gevolgen behouden."},{"id":"e33","sourceId":"economic-growth-social-cohesion-act-2018-03-26","passageId":"p-8a3a8d9bc83da0e0a96e7d51","quote":"Art. 4. Deze afdeling treedt in werking op de eerste dag van de tweede maand die volgt op die waarin deze wet is bekendgemaakt in het Belgisch Staatsblad."},{"id":"e34","sourceId":"economic-growth-social-cohesion-act-2018-03-26","passageId":"p-6b5533515547a569f75a1064","quote":"Publicatie: 30 maart 2018"},{"id":"e35","sourceId":"employment-contracts-act-1978","passageId":"p-c31e1b75796fc2a909e390ed","quote":"- zes weken wat de werknemers betreft die tussen zes maanden en minder dan negen maanden"},{"id":"e36","sourceId":"employment-contracts-act-1978","passageId":"p-c31e1b75796fc2a909e390ed","quote":"- zeven weken wat de werknemers betreft die tussen negen maanden en minder dan twaalf maanden"},{"id":"e37","sourceId":"employment-contracts-act-1978","passageId":"p-c31e1b75796fc2a909e390ed","quote":"- acht weken wat de werknemers betreft die tussen twaalf maanden en minder dan vijftien maanden"},{"id":"e38","sourceId":"employment-contracts-act-1978","passageId":"p-c31e1b75796fc2a909e390ed","quote":"- negen weken wat de werknemers betreft die tussen vijftien maanden en minder dan achttien maanden"},{"id":"e39","sourceId":"employment-contracts-act-1978","passageId":"p-c31e1b75796fc2a909e390ed","quote":"- tien weken wat de werknemers betreft die tussen achttien maanden en minder dan eenentwintig maanden"},{"id":"e40","sourceId":"employment-contracts-act-1978","passageId":"p-c31e1b75796fc2a909e390ed","quote":"- elf weken wat de werknemers betreft die tussen eenentwintig maanden en minder dan vierentwintig maanden"},{"id":"e41","sourceId":"employment-contracts-act-1978","passageId":"p-c31e1b75796fc2a909e390ed","quote":"- twaalf weken wat de werknemers betreft die tussen twee jaar en minder dan drie jaar"},{"id":"e42","sourceId":"employment-contracts-act-1978","passageId":"p-c31e1b75796fc2a909e390ed","quote":"- dertien weken wat de werknemers betreft die tussen drie jaar en minder dan vier jaar"},{"id":"e43","sourceId":"employment-contracts-act-1978","passageId":"p-c31e1b75796fc2a909e390ed","quote":"wordt de opzeggingstermijn verder opgebouwd met twee weken per begonnen jaar"},{"id":"e44","sourceId":"employment-contracts-act-1978","passageId":"p-c31e1b75796fc2a909e390ed","quote":"n week wat de werknemers betreft die minder dan zes maanden"},{"id":"e45","sourceId":"employment-contracts-act-1978","passageId":"p-c31e1b75796fc2a909e390ed","quote":"- drie weken wat de werknemers betreft die tussen zes maanden en minder dan twaalf maanden"},{"id":"e46","sourceId":"employment-contracts-act-1978","passageId":"p-c31e1b75796fc2a909e390ed","quote":"- vier weken wat de werknemers betreft die tussen twaalf maanden en minder dan achttien maanden"},{"id":"e47","sourceId":"employment-contracts-act-1978","passageId":"p-c31e1b75796fc2a909e390ed","quote":"- vijf weken wat de werknemers betreft die tussen achttien maanden en minder dan vierentwintig maanden"},{"id":"e48","sourceId":"employment-contracts-act-1978","passageId":"p-338c65a89b82c464c2010fef","quote":"- zes weken wat de werknemers betreft die tussen twee jaar en minder dan vier jaar"},{"id":"e49","sourceId":"employment-contracts-act-1978","passageId":"p-338c65a89b82c464c2010fef","quote":"- zeven weken wat de werknemers betreft die tussen vier jaar en minder dan vijf jaar"},{"id":"e50","sourceId":"employment-contracts-act-1978","passageId":"p-338c65a89b82c464c2010fef","quote":"- negen weken wat de werknemers betreft die tussen vijf jaar en minder dan zes jaar"},{"id":"e51","sourceId":"employment-contracts-act-1978","passageId":"p-338c65a89b82c464c2010fef","quote":"- tien weken wat de werknemers betreft die tussen zes jaar en minder dan zeven jaar"},{"id":"e52","sourceId":"employment-contracts-act-1978","passageId":"p-338c65a89b82c464c2010fef","quote":"- twaalf weken wat de werknemers betreft die tussen zeven jaar en minder dan acht jaar"},{"id":"e53","sourceId":"employment-contracts-act-1978","passageId":"p-338c65a89b82c464c2010fef","quote":"- dertien weken wat de werknemers betreft die acht jaar of meer"},{"id":"e54","sourceId":"employment-contracts-act-1978","passageId":"p-e61844f8077ddb2905fab5e4","quote":"Indien het ontslag gegeven wordt om aan de voor onbepaalde tijd gesloten arbeidsovereenkomst een einde te maken vanaf de eerste dag van de maand volgend op de maand waarin de werknemer de wettelijke pensioenleeftijd bereikt, bedraagt de opzeggingstermijn maximaal zesentwintig weken wanneer het ontslag van de werkgever uitgaat."},{"id":"e55","sourceId":"employment-contracts-act-1978","passageId":"p-e61844f8077ddb2905fab5e4","quote":"(1)<Ingevoegd bij W 2013-12-26/08, art. 7, 080; Inwerkingtreding : 01-01-2014>"},{"id":"e56","sourceId":"employment-contracts-act-1978","passageId":"p-08d8ea4057b8711c0d292ae6","quote":"heeft de werknemer het recht de overeenkomst zonder opzegging te"},{"id":"e57","sourceId":"employment-contracts-act-1978","passageId":"p-08d8ea4057b8711c0d292ae6","quote":"Als de in het artikel 50 bedoelde schorsing"},{"id":"e58","sourceId":"employment-contracts-act-1978","passageId":"p-08d8ea4057b8711c0d292ae6","quote":"maand overschrijdt, heeft de werknemer hetzelfde recht."},{"id":"e59","sourceId":"employment-contracts-act-1978","passageId":"p-8dc2df2af5f63adea9f49d6b","quote":"Als de overeenkomst is gesloten voor een bepaalde tijd van minder dan drie maanden of voor een duidelijk omschreven werk waarvan de uitvoering normaal een tewerkstelling van minder dan drie maanden vergt, mag de werkgever, bij arbeidsongeschiktheid wegens ziekte of ongeval die meer dan zeven dagen duurt"},{"id":"e60","sourceId":"employment-contracts-act-1978","passageId":"p-338c65a89b82c464c2010fef","quote":"De werknemer die door zijn werkgever werd ontslagen door middel van een opzeggingstermijn, kan aan de overeenkomst een einde maken mits een verkorte opzeggingstermijn wanneer hij een andere dienstbetrekking heeft gevonden."},{"id":"e61","sourceId":"employment-contracts-act-1978","passageId":"p-338c65a89b82c464c2010fef","quote":"week wat de werknemer betreft die minder dan zes maanden"},{"id":"e62","sourceId":"employment-contracts-act-1978","passageId":"p-338c65a89b82c464c2010fef","quote":"- drie weken wat de werknemer betreft die tussen zes maanden en minder dan een jaar"},{"id":"e63","sourceId":"employment-contracts-act-1978","passageId":"p-338c65a89b82c464c2010fef","quote":"- vier weken wat de werknemer betreft die een jaar of meer"},{"id":"e64","sourceId":"employment-contracts-act-1978","passageId":"p-338c65a89b82c464c2010fef","quote":"(6)<W 2026-06-03/04, art. 4, 120; Inwerkingtreding : 01-08-2026>"},{"id":"e65","sourceId":"employment-contracts-act-1978","passageId":"p-39beb5ef41a41f434b5ce2b0","quote":"De opzeggingstermijn die de werknemer moet naleven, wordt verkort tot zeven dagen in het kader van wedertewerkstellingsprogramma's bedoeld in artikel 6,"},{"id":"e66","sourceId":"employment-contracts-act-1978","passageId":"p-48db36317e5d7756c02bcdec","quote":"De opzeggingstermijnen worden berekend met inachtneming van de verworven anci"},{"id":"e67","sourceId":"employment-contracts-act-1978","passageId":"p-48db36317e5d7756c02bcdec","quote":"wordt verstaan de periode gedurende dewelke de werknemer ononderbroken in dienst is gebleven van dezelfde onderneming."},{"id":"e68","sourceId":"employment-contracts-act-1978","passageId":"p-48db36317e5d7756c02bcdec","quote":"Wanneer de opzegging wordt gegeven door de werkgever, komt bovendien de vroegere periode van tewerkstelling, die een werknemer als uitzendkracht heeft verricht bij de werkgever in de hoedanigheid van gebruiker, in aanmerking voor de berekening van de anci"},{"id":"e69","sourceId":"employment-contracts-act-1978","passageId":"p-48db36317e5d7756c02bcdec","quote":"voor zover de aanwerving volgt op de periode van uitzendarbeid en de functie uitgeoefend bij de werkgever identiek is aan deze die als uitzendkracht werd uitgeoefend. Elke periode van inactiviteit van zeven dagen of minder geldt als een periode van tewerkstelling als uitzendkracht."}],"actor":{"text":"Employer or employee giving notice.","evidenceIds":["e1","e6"]},"action":{"text":"Must observe the art. 37/2 notice period based on seniority: employer notice from one week (< 6 months) rising stepwise to 15 weeks (4-5 years), then +3 weeks per started year, +2 from 20 years, +1 from 21 years; employee notice on a shorter separate scale.","evidenceIds":["e1","e2","e3","e6"]},"conditions":[{"text":"Seniority is the period in which the worker stayed in the service of the same undertaking without interruption, taken at the moment the notice period starts. For notice by the employer, earlier work as an agency worker at that employer also counts, up to one year, if the recruitment follows that period and the function is identical; an inactive period of seven days or less counts as agency work (art. 37/4).","evidenceIds":["e66","e67","e68","e69"]}],"exceptions":[{"text":"A worker who was dismissed with notice and has found other employment may end the contract with a shorter notice: one week under 6 months of seniority, three weeks from 6 months to under 1 year, four weeks from 1 year (art. 37/2, § 3; these rows as amended with effect from 1 August 2026).","evidenceIds":["e60","e61","e62","e63","e64"]},{"text":"The notice the worker must observe is shortened to seven days within the re-employment programmes referred to in art. 6, § 1, IX, 2° of the Special Act of 8 August 1980 (art. 37/5).","evidenceIds":["e65"]},{"text":"Employer notice is at most 26 weeks when it is given to end a contract of indefinite duration from the first day of the month after the month in which the worker reaches the statutory pension age (art. 37/6, in force 1 January 2014).","evidenceIds":["e54","e55"]},{"text":"The worker may end the contract without notice during the periods of full suspension or partial work under arts. 51 and 77/4, and when a suspension under art. 50 lasts more than one month (art. 37/7, § 1). For a contract for a fixed term or a clearly defined work of less than three months, the employer may end it without compensation when incapacity through illness or accident lasts more than seven days, once the notice period of art. 40, § 2, first paragraph, has passed (art. 37/9).","evidenceIds":["e56","e57","e58","e59"]},{"text":"Workers whose employment contract began before 1 January 2014 (Act of 26 December 2013, arts. 67 to 69, as the text reads since 28 October 2023): on dismissal by the employer the notice period is the sum of two parts. Part one is calculated on the uninterrupted seniority acquired on 31 December 2013 under the statutory, regulatory and collectively agreed rules of that date; part two on the seniority acquired from 1 January 2014 under the rules in force when notice is given, that is the art. 37/2 scale.","evidenceIds":["e22","e23","e24","e25"]}],"timing":[{"text":"For contracts whose performance starts from 1 June 2026: 52 weeks for 17 or more years of seniority, without further build-up.","evidenceIds":["e4","e5","e7"]},{"text":"The employer scale of § 1 and the employee scale of § 2 as archived carry amendment markers 4 and 5: Act of 3 June 2026, arts. 2 and 3, in force 1 August 2026. § 1/1 (52-week cap) carries marker 3: Act of 18 May 2026, art. 24, in force 1 June 2026.","evidenceIds":["e8","e9","e7"]},{"text":"Transitional rule of the Act of 3 June 2026 (art. 5): the notice periods that its changes introduce for workers with less than six months of seniority apply only to employment contracts whose performance, as agreed by employer and worker, starts from the date the Act enters into force. The Act was published on 15 June 2026 and enters into force on the first day of the second month after publication (art. 6), which Justel records as 1 August 2026. For contracts whose performance started before 1 August 2026, notice with less than six months of seniority therefore still follows the wording that applied before that date, whenever the notice is given: for employer notice the wording of the Act of 26 March 2018 and for employee notice the wording of the Act of 26 December 2013 (both in the next entry).","evidenceIds":["e10","e11","e12","e13","e14"]},{"text":"Earlier wording below six months of seniority: art. 37/2 as inserted by art. 3 of the Act of 26 December 2013 (in force 1 January 2014) set employer notice at two weeks under three months and four weeks from three to under six months, and employee notice at one week under three months and two weeks from three to under six months. The employee scale of § 2 kept that wording until the Act of 3 June 2026 replaced it. The first paragraph of § 1 (employer scale) was replaced in between by art. 2 of the Act of 26 March 2018 on the strengthening of economic growth and social cohesion: one week under three months of seniority, three weeks from three to under four months, four weeks from four to under five months and five weeks from five to under six months; from six months upwards its rows repeat the 2013 rows (six weeks from six to under nine months, up to fifteen weeks from four to under five years). That section of the Act entered into force on the first day of the second month after the month of publication (art. 4; published 30 March 2018, so 1 May 2018, as Justel also records), and notices notified before that date keep all their effects (art. 3): the 2018 employer rows apply by the date of the notice, to notices given from 1 May 2018. They remain the employer rows below six months for contracts whose performance started before 1 August 2026. From six months of seniority upwards the 2013 rows, the 2018 rows and the rows in force from 1 August 2026 are the same.","evidenceIds":["e15","e16","e17","e18","e19","e20","e21","e26","e27","e28","e29","e30","e31","e32","e33","e34"]}],"quantities":[{"text":"Employer notice (§ 1): 1 week under 6 months of seniority; 6 weeks from 6 to under 9 months; 7 from 9 to under 12 months; 8 from 12 to under 15 months; 9 from 15 to under 18 months; 10 from 18 to under 21 months; 11 from 21 to under 24 months; 12 from 2 to under 3 years; 13 from 3 to under 4 years; 15 from 4 to under 5 years; from 5 years 3 more weeks per started year, from 20 years 2 more, from 21 years 1 more.","evidenceIds":["e1","e44","e35","e36","e37","e38","e39","e40","e41","e42","e43","e2","e3"]},{"text":"Employee notice (§ 2): 1 week under 6 months of seniority; 3 weeks from 6 to under 12 months; 4 from 12 to under 18 months; 5 from 18 to under 24 months; 6 from 2 to under 4 years; 7 from 4 to under 5 years; 9 from 5 to under 6 years; 10 from 6 to under 7 years; 12 from 7 to under 8 years; 13 from 8 years.","evidenceIds":["e6","e44","e45","e46","e47","e48","e49","e50","e51","e52","e53"]}],"limitations":["Research package rq-c40633f1c74f5c00fb08d289bf0d25dd; reading of the archived Justel consolidated text of the Act of 3 July 1978 on employment contracts (law), text updated to 15 June 2026.","Amendments after 15 June 2026, implementing royal decrees, sector agreements, current applicability and effective period are unverified except where the footnoted entry-into-force dates are quoted.","Arts. 37/1 and 37/3 were not read for this record. The wording of art. 37/2, § 3 before 1 August 2026 is not recorded. Arts. 37/6 to 37/9 were read: 37/6, 37/7, § 1, and 37/9 are stated as exceptions; art. 37/7, § 2 (whether notice runs during a suspension) and art. 37/8 (compensation when the employer ends the contract during incapacity that began after notice) do not change the length of the notice period. Art. 37/11 lets notice be shortened to at least 26 weeks for unemployment with company supplement in a recognised undertaking in difficulties or restructuring; its conditions are set by royal decree and are not described here.","No executable rule; empty collections do not imply absence.","Change 2026-12-08: added the entry-into-force footnotes from neighbouring passage p-338c65a89b82c464c2010fef (same article). The scales described here are the wording in force from 1 August 2026 (one week below six months of seniority); the scales that applied before that date and the Act of 3 June 2026 with its transitional rules (which notices or contracts the new scales apply to) were not found in the archive. Do not apply these figures to notices given before 1 August 2026 without reading that Act. The Act of 18 May 2026 is archived as source labour-act-2026-05-18 (art. 24, passage p-a0babd7ba82737b2e2054fbc) and matches § 1/1. The rest of the employee scale (up to thirteen weeks from eight years) and the § 3 counter-notice are in p-338c65a89b82c464c2010fef.","Update 2026-12-09: the Act of 3 June 2026 (notice-periods-act-2026-06-03) and the Act of 26 December 2013 (unified-status-act-2013-12-26, Justel consolidated text updated to 23 November 2023) are now archived and were read. They settle the point left open on 8 December: the Act of 3 June 2026 changes only the rows below six months of seniority (art. 37/2 § 1 first paragraph, § 2 and § 3 third paragraph: one week), and its art. 5 limits the new rows to contracts whose performance starts from 1 August 2026, not to notices given from that date. So the one-week figures in this proposition must not be applied to a contract that started before 1 August 2026. Two timing entries and one exception (two-part calculation for contracts from before 2014) were added with quotes. Still open: [settled by the second update of 2026-12-09 below] the Act of 26 March 2018 is not archived, so the employer periods below six months that apply to contracts started between 1 May 2018 and 31 July 2026 cannot be read from the archive (only the 2014 wording and the wording from 1 August 2026 can); whether art. 5 also keeps the old § 3 counter-notice rows for older contracts follows from its wording ('the changes provided by this Act') but was not tested against the parliamentary documents. Not described here: art. 68, third paragraph (white-collar workers earning more than EUR 32,254 on 31 December 2013); art. 70 of the Act of 26 December 2013, which set shorter periods until 31 December 2017 for sectors whose notice periods had been fixed by royal decree, with a § 4 for workers on temporary and mobile work sites that the Constitutional Court annulled (judgment no. 116/2015, effects kept until 31 December 2017, according to Justel's note); art. 37/3 (no derogation by sector agreement).","Update 2026-12-09 (second): the Act of 26 March 2018 on the strengthening of economic growth and social cohesion is now archived (economic-growth-social-cohesion-act-2018-03-26, Justel Dutch text updated to 10 November 2022) and its title 2, chapter 1, section 1 (arts. 2 to 4, 'Wijziging opzeggingstermijnen') was read. It settles the point left open earlier that day: art. 2 replaced only the first paragraph of art. 37/2 § 1 (employer notice) and changed only the rows below six months of seniority, to one, three, four and five weeks (under three months, three to under four, four to under five, five to under six months); the section entered into force on 1 May 2018 (art. 4, publication of 30 March 2018) and applies by the date of the notice, since art. 3 only preserves notices notified before that date. The earlier statement that these periods 'cannot be read from the archive' is superseded, and its framing by contract start date was imprecise for the 2018 change: the 2018 rows applied to every employer notice given from 1 May 2018, whatever the start date of the contract, and since 1 August 2026 they continue to apply only to contracts whose performance started before that date (art. 5 of the Act of 3 June 2026). The timing entry on the earlier wording was corrected with quotes. The header date of the Act in Justel (9 April 2018) is the general commencement, not that of this section. Still open: the two-part calculation for contracts from before 2014 and the points listed as not described in the first update of 9 December are unchanged; the other sections of the 2018 Act were not read for this proposition.","Update 2026-12-10: two PC 124 notice decrees are now archived. The royal decree of 10 December 2012 (pc124-notice-periods-royal-decree-2012-12-10, in force 1 January 2013, based on arts. 61, § 1 and 64 of the Employment Contracts Act) set employer notice for PC 124 manual workers to whom the former art. 65/1 applied at four working days (under six months of seniority), sixteen days (six months to under three years), thirty-two days (three to under twenty years) and sixty-four days (twenty years or more), art. 3, passage p-29227defb532b364e6fda99e. The royal decree of 2 June 2013 (pc124-notice-periods-royal-decree-2013-06-02) only repeals art. 3 of the royal decree of 13 January 1982 for PC 124 from 27 June 2013; the 1982 decree itself is not archived. No claim is added: whether and how these sector periods form part one of the two-part calculation for PC 124 manual workers hired before 2014 (together with art. 70 of the Act of 26 December 2013, still not described here) is a legal judgement outside this proposition, which states the general art. 37/2 scale. Do not compute a PC 124 part one from this proposition.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from economic-growth-social-cohesion-act-2018-03-26 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: the 26-week maximum from the statutory pension age (art. 37/6) and the derogations of arts. 37/7 and 37/9 were added, and all rows of both scales are stated."]}
```

## lk-24ca045a-49c6-4a52-8e8b-182f70caabc7

- inputSha256: `bce343bac432ad77b39f4339c4bab402020f7b713d60db8df816c3a4936144d4`
- dependencyDigests: `{"lk-1a8dd339-ff40-47c9-9824-77aeb099ac62": "15356d31559755e64339ca6dbcf44947d1cbb167963b2e61dea8e51b75ad2624", "lk-d4ccb251-f110-495b-a5d5-2fd0277f6009": "1626480c7420ce3952e5bc4643025bda7c4b9ef31d92433931573463239df75f"}`
- passages: temporary-work-act-1987-recopy-2026-12/p-ba20600c9b24bbc92ae04aa0 (cited), temporary-work-act-1987-recopy-2026-12/p-e0b391030540aa808bfc3c8d (cited), temporary-work-act-1987-recopy-2026-12/p-d3bf8d3e6aeba27b4bbdac5e (cited), temporary-work-act-1987-recopy-2026-12/p-526a541b0af27172ebb57bf7 (context), temporary-work-act-1987-recopy-2026-12/p-e2c6661cf82ab083d844f97b (cited), temporary-work-act-1987-recopy-2026-12/p-f4404edfb00680ee60e748e6 (cited), temporary-work-act-1987-recopy-2026-12/p-a623cfed67fe2aa4855f623c (context), temporary-work-act-1987-recopy-2026-12/p-f31e0476c3561a4cfde205b0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-24ca045a-49c6-4a52-8e8b-182f70caabc7","kind":"definition","title":"Temporary Work Act art. 5: for a temporary-work or agency contract recorded in writing by the start (or an agency contract within the art. 8 § 3 electronic-draft carve-out), unless agreed otherwise the first three working days are a trial period; successive trial periods in the same function are prohibited","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-e0b391030540aa808bfc3c8d","quote":"Behoudens strijdige overeenkomst worden de eerste drie arbeidsdagen als proeftijd beschouwd."},{"id":"e2","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-e0b391030540aa808bfc3c8d","quote":"Tot bij het verstrijken van die tijdsduur mag ieder van de partijen de overeenkomst beëindigen, zonder opzegging noch vergoeding."},{"id":"e3","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-e0b391030540aa808bfc3c8d","quote":"op voorwaarde dat de duur van de overeengekomen proeftijd in verhouding staat tot de verwachte duur van de overeenkomst en de aard van het werk."},{"id":"e4","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-e0b391030540aa808bfc3c8d","quote":"Wanneer een werknemer via opeenvolgende arbeidsovereenkomsten voor uitvoering van tijdelijke arbeid in dezelfde functie wordt tewerkgesteld, zijn opeenvolgende proefperiodes verboden."},{"id":"e5","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-e0b391030540aa808bfc3c8d","quote":"en bij dezelfde gebruiker tewerkgesteld wordt, zijn opeenvolgende proeftermijnen verboden."},{"id":"e6","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-e0b391030540aa808bfc3c8d","quote":"(2)<W 2022-10-07/09, art. 24, 032; Inwerkingtreding : 10-11-2022>"},{"id":"e7","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-e2c6661cf82ab083d844f97b","quote":"De bepalingen van de artikelen 2, 3 en 5 zijn van toepassing op de arbeidsovereenkomst voor uitzendarbeid."},{"id":"e8","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-ba20600c9b24bbc92ae04aa0","quote":"Deze overeenkomst moet schriftelijk worden vastgesteld uiterlijk op het tijdstip waarop de werknemer in dienst treedt."},{"id":"e9","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-ba20600c9b24bbc92ae04aa0","quote":"Deze overeenkomst vermeldt ook de duur en de nadere regels betreffende de proeftijd."},{"id":"e10","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-ba20600c9b24bbc92ae04aa0","quote":"gelden voor deze overeenkomst uitsluitend de regels inzake de voor onbepaalde tijd gesloten arbeidsovereenkomsten."},{"id":"e11","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-e2c6661cf82ab083d844f97b","quote":"De arbeidsovereenkomst voor uitzendarbeid moet schriftelijk worden vastgesteld uiterlijk op het tijdstip waarop de uitzendkracht in dienst treedt."},{"id":"e12","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-e2c6661cf82ab083d844f97b","quote":"gelden voor de arbeidsovereenkomst voor uitzendarbeid uitsluitend de regels inzake de voor onbepaalde tijd gesloten arbeidsovereenkomsten."},{"id":"e13","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-d3bf8d3e6aeba27b4bbdac5e","quote":"De bepalingen van dit hoofdstuk zijn niet van toepassing op de arbeidsovereenkomst die de uitvoering van de bij artikel 1 bedoelde tijdelijke arbeid tot doel heeft wanneer de partijen overeenkomen toepassing te maken van de algemene regelingen ingesteld door andere wetten inzake arbeidsovereenkomsten."},{"id":"e14","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-ba20600c9b24bbc92ae04aa0","quote":"(2)<W 2022-10-07/09, art. 11, 032; Inwerkingtreding : 10-11-2022>"},{"id":"e15","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-e2c6661cf82ab083d844f97b","quote":"Het vorige lid is evenwel niet van toepassing wanneer de volgende voorwaarden cumulatief vervuld zijn:"},{"id":"e16","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-e2c6661cf82ab083d844f97b","quote":"het uitzendbureau heeft voorafgaand aan de indiensttreding een ontwerp van elektronische arbeidsovereenkomst ter ondertekening toegezonden aan de uitzendkracht, doch de uitzendkracht heeft dat ontwerp van elektronische arbeidsovereenkomst niet ondertekend uiterlijk op het tijdstip waarop hij in dienst treedt;"},{"id":"e17","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-e2c6661cf82ab083d844f97b","quote":"de uitzendkracht heeft zijn arbeidsprestaties bij de gebruiker aangevat op het tijdstip zoals bepaald in het ontwerp van arbeidsovereenkomst"},{"id":"e18","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-e2c6661cf82ab083d844f97b","quote":"het uitzendbureau heeft de indiensttreding van de uitzendkracht aangegeven, in overeenstemming met het koninklijk besluit van 5 november 2002 tot invoering van een onmiddellijke aangifte van tewerkstelling"},{"id":"e19","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-e2c6661cf82ab083d844f97b","quote":"uiterlijk op het tijdstip waarop de uitzendkracht zijn arbeidsprestaties bij de gebruiker heeft aangevat."},{"id":"e20","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-f4404edfb00680ee60e748e6","quote":"(2)<W 2026-05-18/10, art. 26, 035; Inwerkingtreding : 11-06-2026>"},{"id":"e21","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-ba20600c9b24bbc92ae04aa0","quote":"wordt gelijkgesteld met de papieren arbeidsovereenkomst voor uitvoering van tijdelijke arbeid ondertekend door middel van een handgeschreven handtekening."},{"id":"e22","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-ba20600c9b24bbc92ae04aa0","quote":"door middel van een elektronische handtekening die voldoet aan dezelfde veiligheidswaarborgen als de elektronische handtekening die door de elektronische identiteitskaart wordt gecre"},{"id":"e23","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-e2c6661cf82ab083d844f97b","quote":"wordt de elektronisch ondertekende overeenkomst beschouwd als een schriftelijke overeenkomst, op voorwaarde dat de elektronische ondertekening gebeurt"},{"id":"e24","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-ba20600c9b24bbc92ae04aa0","quote":"In dat geval kan de werknemer echter binnen zeven dagen na de indiensttreding zonder opzegging noch vergoeding een einde maken aan de overeenkomst."},{"id":"e25","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-e2c6661cf82ab083d844f97b","quote":"In dat geval kan de uitzendkracht echter binnen zeven dagen na de indiensttreding, zonder opzegging noch vergoeding, een einde maken aan de overeenkomst."},{"id":"e26","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-ba20600c9b24bbc92ae04aa0","quote":"Bij ontstentenis van een geschrift overeenkomstig het eerste en tweede lid"}],"actor":{"text":"Parties to a contract for temporary work (art. 2) recorded in writing by the start, and to a temporary agency work contract (art. 8 § 1) recorded in writing by the start or falling within the art. 8 § 3, second paragraph, electronic-draft carve-out.","evidenceIds":["e1","e7","e8","e11","e15"]},"action":{"text":"Unless agreed otherwise, the first three working days are a trial period during which either party may end the contract without notice or indemnity.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The contract is recorded in writing at the latest when the worker starts: art. 4 § 1, first paragraph, for a contract for temporary work, where a contract signed with the eID electronic signature or an electronic signature meeting the same safety guarantees is assimilated to a paper contract signed by hand (art. 4 § 2); art. 8 § 2 for a temporary agency work contract, where an electronically signed contract counts as a writing if signed with a qualified electronic signature or seal or another electronic signature ensuring the parties' identity, consent and integrity. Failing such a writing, exclusively the rules on open-ended employment contracts apply to the contract (art. 4 § 1; art. 8 § 3, first paragraph), so the texts leave no room for the art. 5 trial period, subject to the agency carve-out below.","evidenceIds":["e8","e10","e11","e12","e21","e22","e23"]},{"text":"Agency carve-out (art. 8 § 3, second paragraph): the open-ended consequence of art. 8 § 3, first paragraph, does not apply when, cumulatively, (2°) the agency sent the worker an electronic draft contract for signature before the start and the worker had not signed it by the start, (3°) the worker began work at the user at the time set in the draft, and (4°) the agency made the Dimona declaration of the start at the latest when the worker began work at the user. From 11 June 2026 these are the only conditions (item 1° repealed by the Act of 18 May 2026, art. 26); before that date an additional condition 1°, whose text is not in the archive, also applied. In that case art. 8 § 3 does not exclude the art. 5 trial period, which art. 8 § 1 applies to agency contracts; whether the trial-period terms of the unsigned draft bind the parties is not settled by these texts.","evidenceIds":["e15","e16","e17","e18","e19","e20","e7"]},{"text":"A different trial period may be agreed if proportionate to the expected duration of the contract and the nature of the work.","evidenceIds":["e3"]},{"text":"Since 10 November 2022 the written contract for temporary work must also state the duration and rules of the trial period (art. 4 § 1, second paragraph).","evidenceIds":["e9","e14"]},{"text":"The writing that art. 4 § 1 requires is one 'in accordance with the first and second paragraphs'; the effect of an incomplete writing is not settled, see the limitations.","evidenceIds":["e26"]}],"exceptions":[{"text":"No art. 5 trial period where the contract was not recorded in writing by the start: exclusively the open-ended contract rules apply (art. 4 § 1 for temporary-work contracts; art. 8 § 3, first paragraph, for agency contracts, unless the art. 8 § 3, second paragraph, carve-out applies). Negative scenario: an agency worker who starts work at a user without a written (or validly electronically signed) agency contract, where the agency sent no electronic draft for signature before the start (so the carve-out cannot apply), falls under the open-ended contract rules and cannot be dismissed in the first three days without notice or indemnity under art. 5. Likewise a direct temporary-work worker who starts with neither a paper contract nor one signed under art. 4 § 2.","evidenceIds":["e10","e12","e15","e16","e21"]},{"text":"Where the writing is missing and the open-ended rules apply, the worker alone may still end the contract within seven days after starting, without notice or indemnity (art. 4 § 1, third paragraph; art. 8 § 3, first paragraph). The employer or agency has no such right.","evidenceIds":["e24","e25"]},{"text":"For a direct contract for temporary work, chapter I of the Act, including art. 5, does not apply where the parties agree to apply the general rules of other laws on employment contracts (art. 6). Art. 6 does not reach agency contracts, to which art. 8 § 1 applies art. 5 directly.","evidenceIds":["e13","e7"]},{"text":"Successive trial periods are prohibited for successive temporary-work contracts in the same function, and for successive agency contracts in the same function with the same user.","evidenceIds":["e4","e5"]}],"timing":[{"text":"Proportionality rule and prohibition for temporary-work contracts from 10 November 2022.","evidenceIds":["e6"]}],"quantities":[{"text":"Default trial period: first three working days.","evidenceIds":["e1"]}],"limitations":["Consolidated Dutch text of the Act of 24 July 1987 on temporary work, temporary agency work and making workers available to users (Justel, text updated to 1 June 2026) as archived; implementing royal decrees, the National Labour Council and Joint Committee 322 collective agreements the Act refers to, and case law were not read. Legislation.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines.","Not settled by the texts: art. 4 § 1 speaks of a writing 'in accordance with the first and second paragraphs', and the second paragraph also requires the reason, where applicable the duration and the reason for the replacement, and the rules of the trial period. Whether a writing that lacks one of these counts as missing, so that the open-ended rules apply, or keeps the art. 5 trial period, is UNKNOWN. How art. 5 works in an open-ended agency contract under art. 8ter is not recorded either.","Not settled by the texts: what the repealed condition 1° of art. 8 § 3, second paragraph, required before 11 June 2026, and whether the trial-period terms of an unsigned draft bind the parties.","The quotations cite the official Justel copy of 23 December 2026, because the earlier archived copy had permanently lost characters."],"relationships":[{"type":"DEPENDS_ON","target":"lk-1a8dd339-ff40-47c9-9824-77aeb099ac62","evidenceIds":["e8","e10"],"note":"The art. 5 trial period for a contract for temporary work presupposes the writing required by art. 4 § 1; failing it, only the open-ended contract rules apply."},{"type":"DEPENDS_ON","target":"lk-d4ccb251-f110-495b-a5d5-2fd0277f6009","evidenceIds":["e11","e12"],"note":"Art. 8 § 1 applies art. 5 to agency contracts, which art. 8 §§ 2-3 require in writing by the start; failing it, only the open-ended contract rules apply."}]}
```

## lk-3bbabe7a-08ea-4b73-8829-5e0525d80a25

- inputSha256: `1c12f1ce8b7508423cadaa2a207a1ceb32b67fb374b978af0c8d8f744806abf3`
- dependencyDigests: `{"lk-0149e3cd-1bcb-4103-b00b-7ddd83bbf387": "20d37b199508b2201327e6d6d491f50cbbb7ec7104fb2ff38fccf4bd3105028c"}`
- passages: pc124-worker-categories-amendment-cao-binding-2022-10-14/p-1422bea9150c247e10453058 (context), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-d5274df2ba7ffa17e903f607 (cited), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-aa3f24ea4fc3ae1b631f8777 (context), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-db02e47b4ea6e71e7522cf8d (cited), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-e179d7d73ca70c0243586f34 (context), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-6ea26f519e1685aa3a5966e0 (context), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-24216094460bde8cffb9b40e (cited), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-f55e6a8b622e2d2ada6db90b (context), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-7ed1494b280638212ee21ad5 (context), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-4f2e07555a145042635f2497 (cited), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-edac956af605e33e22b2572b (cited), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-5f9ca06baa38584ef901f81b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3bbabe7a-08ea-4b73-8829-5e0525d80a25","kind":"obligation","title":"PC 124 asbestos demolition and removal workers (agreement 123570, art. 6, as replaced from 1 December 2021): category II A pay after the person's certificate and two positive evaluations, then category III after 2 years; new entrants not enrolled in the training within a year move to II A after 1 year, and workers already in service had to be enrolled before 1 April 2023","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-d5274df2ba7ffa17e903f607","quote":"materialen : arbeiders die specifieke beschermingsmiddelen gebruiken"},{"id":"e2","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-d5274df2ba7ffa17e903f607","quote":"en die blootgesteld zijn aan het asbestrisico."},{"id":"e3","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-d5274df2ba7ffa17e903f607","quote":"tot minimaal dat van categorie II A voor zover zij het persoonscertifi-"},{"id":"e4","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-d5274df2ba7ffa17e903f607","quote":"caat hebben behaald na 32 uur basisopleiding en na twee positieve"},{"id":"e5","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-d5274df2ba7ffa17e903f607","quote":"evaluatie gaan ze na 2 jaar over naar categorie III. De evaluatie dient te"},{"id":"e6","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-d5274df2ba7ffa17e903f607","quote":"evaluaties bij dezelfde werkgever (een eerste evaluatie 6 maanden na"},{"id":"e7","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-d5274df2ba7ffa17e903f607","quote":"de opleiding, een tweede evaluatie 1 jaar na de opleiding)."},{"id":"e8","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-d5274df2ba7ffa17e903f607","quote":"gebeuren aan de hand van de criteria om tot een positieve evaluatie te"},{"id":"e9","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-d5274df2ba7ffa17e903f607","quote":"komen opgenomen in het standaard evaluatieformulier opgemaakt"},{"id":"e10","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-d5274df2ba7ffa17e903f607","quote":"De nieuwkomers die binnen het jaar na aanwerving niet werden"},{"id":"e11","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-d5274df2ba7ffa17e903f607","quote":"ingeschreven in een opleiding om het bedoelde persoonscertificaat te"},{"id":"e12","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-d5274df2ba7ffa17e903f607","quote":"halen, gaan na 1 jaar automatisch over naar categorie II A."},{"id":"e13","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-db02e47b4ea6e71e7522cf8d","quote":"14 OKTOBER 2022. — Koninklijk besluit waarbij algemeen verbin-"},{"id":"e14","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-db02e47b4ea6e71e7522cf8d","quote":"BELGISCH STAATSBLAD — 22.12.2022 — MONITEUR BELGE"},{"id":"e15","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-24216094460bde8cffb9b40e","quote":"9 mei 2022 onder het nummer 172483/CO/124)"},{"id":"e16","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-4f2e07555a145042635f2497","quote":"Art. 5. Deze collectieve arbeidsovereenkomst treedt in werking op Art. 5. Cette convention collective de travail entre en vigueur le 1er\n1 december 2021."},{"id":"e17","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e18","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e19","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-edac956af605e33e22b2572b","quote":"Art. 6. De arbeiders bedoeld in artikel 3 van deze collectieve Art. 6. Les ouvriers visés à l’article 3 de la présente convention\narbeidsovereenkomst die in dienst zijn op de datum van inwerkingtre- collective de travail qui sont en service à la date de l’entrée en vigueur\nding van deze collectieve arbeidsovereenkomst, en die het bedoelde de cette convention collective de travail, et qui n’ont pas encore obtenu\npersoonscertificaat nog niet behaald hebben, dienen vóór 1 april 2023 le certificat de personne visé, doivent être inscrits avant le 1er avril 2023\ningeschreven te worden in een opleiding om dit persoonscertificaat te dans une formation afin d’obtenir ce certificat de personne, sinon ils\nhalen, zo niet gaan zij op dat ogenblik automatisch over naar passent automatiquement à ce moment à la catégorie II A.\ncategorie II A."}],"actor":{"text":"PC 124 employer of workers in the demolition and/or removal of asbestos or asbestos-containing materials who use specific protective equipment and are exposed to the asbestos risk.","evidenceIds":["e1","e2"]},"action":{"text":"Raises their wage to at least that of category II A once they have obtained the person's certificate after 32 hours of basic training and two positive evaluations with the same employer; after a positive evaluation they move to category III after 2 years.","evidenceIds":["e3","e4","e5"]},"conditions":[{"text":"The first evaluation takes place 6 months after the training and the second 1 year after the training.","evidenceIds":["e6","e7"]},{"text":"The evaluation uses the criteria in the standard evaluation form of Constructiv.","evidenceIds":["e8","e9"]}],"exceptions":[{"text":"New entrants who were not enrolled, within the year after recruitment, in a training for the person's certificate move automatically to category II A after 1 year.","evidenceIds":["e10","e11","e12"]},{"text":"Transitional rule (art. 6 of agreement 172483): workers already in service when that agreement entered into force who did not yet have the person's certificate had to be enrolled in a training for it before 1 April 2023. Otherwise they moved automatically to category II A at that moment.","evidenceIds":["e19"]}],"timing":[{"text":"The asbestos rule is the third indent of the third paragraph of art. 6 of agreement 123570/CO/124 as replaced by art. 3 of agreement 172483/CO/124 of 20 January 2022, in force from 1 December 2021. That agreement was made generally binding by the royal decree of 14 October 2022 (Gazette of 22 December 2022). Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication, so the replaced rule binds generally from 22 December 2021 at the earliest.","evidenceIds":["e13","e14","e15","e16","e3","e5","e12","e17","e18"]}],"quantities":[{"text":"32 hours of basic training; evaluations at 6 months and 1 year; category III after 2 years.","evidenceIds":["e4","e6","e7","e5"]}],"limitations":["The text does not say whether the 2 years to category III run from the second evaluation or from another moment. For 1 to 21 December 2021 the position of employers not bound through a signatory organisation was not established (art. 26 of the Act of 5 December 1968; the publication date it depends on was not read). The extension to workers who process weakly bound asbestos waste (art. 11bis) is recorded in lk-e9100432-4505-45e0-8f68-dbe1270807b8. Amendments after 2022 were not searched for.","Split on 23 December 2026 from lk-69851fdc-ced9-456e-86f0-5c1685dc143d; this record states only the category steps of asbestos workers.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"CAO","relationships":[{"type":"SPLIT_FROM","target":"lk-69851fdc-ced9-456e-86f0-5c1685dc143d","evidenceIds":["e3"],"note":"Atomic successor: the category steps of asbestos workers."},{"type":"DEPENDS_ON","target":"lk-0149e3cd-1bcb-4103-b00b-7ddd83bbf387","evidenceIds":["e3"],"note":"The asbestos item is part of the category II list of art. 6."}]}
```

## lk-463f2473-456a-4bcd-aec2-3424e28af1d4

- inputSha256: `e1fa55d2bd8714677174c1f92ff4b7179fdccca25637830b484921e3434c9f25`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-5ebf4230e5610c2c0e0eaf06 (context), wellbeing-at-work-code-2017/p-0ecf1865ee92b2d5d6d85987 (cited), wellbeing-at-work-code-2017/p-44781ddc99bef33ea9477538 (context), wellbeing-at-work-code-2017/p-42d5e1f238306a45eb0e9092 (context), wellbeing-at-work-code-2017/p-5a8148887b3828d1b19372f6 (cited), wellbeing-at-work-code-2017/p-e06c189fdf9cfc2e351ba298 (context), wellbeing-at-work-code-2017/p-3f3e8ac18137d616e24b1270 (context), wellbeing-at-work-code-2017/p-b6c52ac87b1b2fb09b9e1124 (cited), wellbeing-at-work-code-2017/p-91f31a1292ea3033c10b6e28 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-463f2473-456a-4bcd-aec2-3424e28af1d4","kind":"threshold","title":"Codex on well-being at work, art. VII.1-21, 1° and 2°: containment level in laboratories and rooms for laboratory animals that work with agents of group 2, 3 or 4","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-0ecf1865ee92b2d5d6d85987","quote":"In laboratoria, met inbegrip van diagnoselaboratoria, en verblijven voor proefdieren die opzettelijk zijn besmet met biologische agentia van de groepen 2, 3 of 4 dan wel dragers zijn of zouden zijn van die agentia, dienen de volgende maatregelen te worden getroffen:"},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-0ecf1865ee92b2d5d6d85987","quote":"op grond van de risicoanalyse moeten in overeenstemming met bijlage VII.1-2 maatregelen worden vastgesteld, nadat het voor de biologische agentia vereiste fysieke beheersingsniveau is vastgesteld op basis van de classificatie bedoeld in artikel VII.1-3."},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-5a8148887b3828d1b19372f6","quote":"Deze titel is van toepassing op werkzaamheden waarbij werknemers ten gevolge van het werk worden of kunnen worden blootgesteld aan biologische agentia."},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-0ecf1865ee92b2d5d6d85987","quote":"in de laboratoria die werkzaamheden verrichten waarbij met biologische agentia van de groepen 2, 3 of 4 wordt gewerkt met het oog op onderzoek, ontwikkeling, onderwijs of diagnose, moeten in overeenstemming met bijlage VII.1-2, beheersingsmaatregelen vastgesteld worden, om de kans op infectie tot een minimum te beperken;"},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-0ecf1865ee92b2d5d6d85987","quote":"- voor een biologisch agens van groep 2, in werkzones met ten minste een beheersingsniveau 2;"},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-0ecf1865ee92b2d5d6d85987","quote":"- voor een biologisch agens van groep 3, in werkzones met ten minste een beheersingsniveau 3;"},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-0ecf1865ee92b2d5d6d85987","quote":"- voor een biologisch agens van groep 4, in werkzones met ten minste een beheersingsniveau 4."},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-0ecf1865ee92b2d5d6d85987","quote":"Activiteiten waarbij wordt gewerkt met meerdere biologische agentia mogen slechts worden uitgevoerd in werkzones met ten minste een beheersingsniveau overeenstemmend met het biologisch agens van de hoogste groep;"},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-b6c52ac87b1b2fb09b9e1124","quote":"Ingeval een stam verzwakt is of bekende virulentiegenen heeft verloren, zijn de uit de classificatie van de hoofdstam voortvloeiende beheersingsmaatregelen mogelijkerwijs niet noodzakelijk, afhankelijk van een nadere risicobeoordeling op de arbeidsplaats."},{"id":"e10","sourceId":"wellbeing-at-work-code-2017","passageId":"p-b6c52ac87b1b2fb09b9e1124","quote":"Dit is het geval wanneer een dergelijke stam gebruikt wordt als een product of deel van een product voor profylactische of therapeutische doeleinden."}],"actor":{"text":"The employer who runs the laboratory or the animal rooms.","evidenceIds":["e1"]},"action":{"text":"Sets measures in line with annex VII.1-2 on the basis of the risk analysis, after the containment level required for the agents has been determined from their classification.","evidenceIds":["e2"]},"conditions":[{"text":"Title 1 of book VII applies to activities in which workers are or can be exposed to biological agents through their work.","evidenceIds":["e3"]},{"text":"The work is done in a laboratory, including a diagnostic laboratory, or in rooms for laboratory animals that were deliberately infected with agents of group 2, 3 or 4 or that are or may be carriers of them.","evidenceIds":["e1"]},{"text":"Laboratories that work with these agents for research, development, teaching or diagnosis set containment measures in line with annex VII.1-2 to keep the risk of infection to a minimum.","evidenceIds":["e4"]}],"exceptions":[{"text":"Where a strain is attenuated or has lost known virulence genes, the containment measures that follow from the classification of the parent strain may not be necessary, depending on a further risk assessment at the workplace. The article gives as a case the use of such a strain as a product, or part of a product, for prophylactic or therapeutic purposes (art. VII.1-24).","evidenceIds":["e9","e10"]}],"quantities":[{"text":"Group 2: work zones with at least containment level 2. Group 3: at least level 3. Group 4: at least level 4.","evidenceIds":["e5","e6","e7"]},{"text":"Work with several agents: at least the level that matches the agent of the highest group.","evidenceIds":["e8"]}],"limitations":["The article does not name who bears the duty; naming the employer is a reading.","The levels are minimum levels, subject to art. VII.1-24 on attenuated strains and strains that lost known virulence genes. The risk analysis remains the basis for the measures.","The tables of the annexes to title 1 are flattened in the archived copy. The individual measures per level were not verified and are not restated.","Read in the archived Dutch consolidation of the Codex, updated to 3 June 2026. The Official Gazette texts and later amendments were not read.","Split on 24 December 2026 from lk-2b7f8030-1a24-4ec8-80c8-235c5d017c7c; this record states only laboratories and animal rooms (art. VII.1-21, 1° and 2°).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-2b7f8030-1a24-4ec8-80c8-235c5d017c7c","evidenceIds":["e2"],"note":"Atomic successor: laboratories and animal rooms (art. VII.1-21, 1° and 2°)."}]}
```

## lk-5120b853-166f-4dfb-95dc-ae10fa0ea05e

- inputSha256: `237d35858b3cc55505fa2cc9df32cdf9b3d7bf7fe9f4829c669dc451d925f188`
- dependencyDigests: `{}`
- passages: nar-cao-108-temporary-work-coordinated/p-9d414fa2ec0ba5d065f66d2d (context), nar-cao-108-temporary-work-coordinated/p-a533d12b2cc87b0e69fa385a (cited), nar-cao-108-temporary-work-coordinated/p-79067585ff06d18e2dad1ae9 (context), nar-cao-table-2026-04/p-e9b29f8ab1f67c39c515832d (context), nar-cao-table-2026-04/p-6e9be9126afa307334abd45a (cited), nar-cao-table-2026-04/p-b237403bf7baf1a15f91e78d (context), nar-cao-108-temporary-work-coordinated/p-a8c3897d91738003654b3b5e (context), nar-cao-108-temporary-work-coordinated/p-0a3fe81f43e9b68c13499ae7 (cited), nar-cao-108-temporary-work-coordinated/p-9c46e56f355fb9393d9ec7d1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5120b853-166f-4dfb-95dc-ae10fa0ea05e","kind":"obligation","title":"National Labour Council agreement no. 108, art. 41: a user who employs an agency worker contrary to listed provisions is bound to that worker by an open-ended employment contract, and the agency contract ends","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-a533d12b2cc87b0e69fa385a","quote":"De arbeidsovereenkomst tussen het uitzendbureau en de uitzendkracht is beëindigd en die werknemer en de ge-\nbruiker zijn verbonden door een arbeidsovereenkomst voor onbepaalde tijd in de navolgende gevallen :"},{"id":"e2","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-a533d12b2cc87b0e69fa385a","quote":"- indien de gebruiker in strijd met de bepalingen van de artikelen 4 en 8 een uitzendkracht tewerkstelt of blijft\ntewerkstellen om een werknemer wiens arbeidsovereenkomst werd beëindigd te vervangen;"},{"id":"e3","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-a533d12b2cc87b0e69fa385a","quote":"- indien de gebruiker in strijd met de bepalingen van de artikelen 5, 10 en 11, § 2 een uitzendkracht tewerkstelt of\nblijft tewerkstellen bij tijdelijke vermeerdering van werk;"},{"id":"e4","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-a533d12b2cc87b0e69fa385a","quote":"- indien de gebruiker een uitzendkracht blijft tewerkstellen nadat het uitzendbureau kennis heeft gegeven van zijn\nbeslissing die werknemer, met toepassing van artikel 19, terug te trekken bij staking of lock-out;"},{"id":"e5","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-a533d12b2cc87b0e69fa385a","quote":"- indien de gebruiker in strijd met de artikelen 26 en 27 een uitzendkracht tewerkstelt of blijft tewerkstellen in\nhet kader van het motief instroom;"},{"id":"e6","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-a533d12b2cc87b0e69fa385a","quote":"- indien de gebruiker in strijd met de bepalingen van artikel 21 van de wet van 24 juli 1987 betreffende de tijde-\nlijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van gebruikers een\nuitzendkracht die hem ter beschikking is gesteld door een uitzendbureau tewerkstelt zonder dat er een arbeids-\novereenkomst is gesloten en/of met het oog op het verrichten van een andere dan de bij artikel 1 van de ge-\nnoemde wet en deze collectieve arbeidsovereenkomst bedoelde of toegelaten tijdelijke arbeid;"},{"id":"e7","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-a533d12b2cc87b0e69fa385a","quote":"- indien de gebruiker een uitzendkracht tewerkstelt in strijd met de bepalingen van artikel 23 van de wet van 24\njuli 1987 betreffende de tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten\nbehoeve van gebruikers.\nHOOFDSTUK VIII - OPHEFFINGSBEPALINGEN"},{"id":"e8","sourceId":"nar-cao-table-2026-04","passageId":"p-6e9be9126afa307334abd45a","quote":"108 16.07.2013 Cao betreffende de tijdelijke arbeid en de uitzendarbeid 25.07.2013 Algemeen verbindend verklaard bij KB van 26"},{"id":"e9","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-0a3fe81f43e9b68c13499ae7","quote":"Deze collectieve arbeidsovereenkomst is gesloten voor onbepaalde tijd."}],"actor":{"text":"A user of temporary agency work and the agency worker concerned.","evidenceIds":["e1"]},"action":{"text":"Are bound by an open-ended employment contract; the contract between the agency and the agency worker is ended.","evidenceIds":["e1"]},"conditions":[{"text":"Replacing a worker whose employment contract has ended, contrary to arts. 4 and 8.","evidenceIds":["e2"]},{"text":"A temporary increase in work, contrary to arts. 5, 10 and 11, § 2.","evidenceIds":["e3"]},{"text":"Continuing to employ the agency worker after the agency has announced that it withdraws the worker under art. 19 because of a strike or lock-out.","evidenceIds":["e4"]},{"text":"Use for the entry reason (instroom), contrary to arts. 26 and 27.","evidenceIds":["e5"]},{"text":"Contrary to art. 21 of the Act of 24 July 1987: employment without a concluded employment contract, or for temporary work other than that referred to or permitted in art. 1 of the Act and in the agreement.","evidenceIds":["e6"]},{"text":"Contrary to art. 23 of the Act of 24 July 1987.","evidenceIds":["e7"]}],"timing":[{"text":"The Council's own table says that agreement no. 108 was registered on 25 July 2013 and made generally binding by royal decree. The agreement was concluded for an indefinite period.","evidenceIds":["e8","e9"]}],"limitations":["Read in the National Labour Council's coordinated text (agreement no. 108 with no. 108/2 of 24 July 2018), not in the Gazette publication of the binding royal decree. The Council's commentary is not part of the binding text.","Agreement no. 108/3 of 29 November 2022 is archived and changes only art. 34, § 1, 2°, so it does not affect this provision. The royal decrees that make nos. 108, 108/2 and 108/3 generally binding are not archived.","The listed cases are alternatives; one is enough. The articles to which the list refers are not restated here.","The Act has its own rule on an open-ended contract with the user in art. 20 (lk-7617a483-8306-4b02-a0d1-0e82138c4c13). How the two rules relate is not settled here.","Split on 24 December 2026 from lk-ae6219ed-7174-4c30-9f2a-d7c5bb5dc21d; this record states only the open-ended contract with the user (art. 41).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-ae6219ed-7174-4c30-9f2a-d7c5bb5dc21d","evidenceIds":["e1"],"note":"Atomic successor: the open-ended contract with the user (art. 41)."}]}
```

## lk-549362eb-1ca2-47ed-9b0a-dd4be7848b09

- inputSha256: `6beb956173ce6f01cf018325fb960543032f386c19b9f42937c2df87f1101ce1`
- dependencyDigests: `{"lk-973f8ede-2f38-43e8-ab1d-c1164f78f106": "ed3dc2435a8df392117f03a0811b0adc0845b16a42d7413fdca7f09b8f1ebb31"}`
- passages: wage-protection-act-1965/p-90e60a778c8216a697caccd1 (context), wage-protection-act-1965/p-1c4839a7bdee55a6279a9b36 (cited), wage-protection-act-1965/p-3df9d7196edbf56881f4aee1 (context), scriptural-wage-payment-royal-decree-1986-03-05/p-904828c5f2299f8b4c74bf22 (context), scriptural-wage-payment-royal-decree-1986-03-05/p-95c9d2c4246e69f302e6fbd9 (cited), scriptural-wage-payment-royal-decree-1986-03-05/p-08d687e7c48e9bba1e238134 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-549362eb-1ca2-47ed-9b0a-dd4be7848b09","kind":"obligation","title":"Wage Protection Act art. 5: wages are paid in scriptural money, by circular cheque or transfer; cash where a sector agreement, implicit agreement or custom provides for it, against a signed receipt, or on request for the part that cannot be attached; no bank charges deducted","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"wage-protection-act-1965","passageId":"p-1c4839a7bdee55a6279a9b36","quote":"Indien de uitbetaling van het loon van hand tot hand gebeurt, moet de werkgever een kwitantie van deze uitbetaling aan de werknemer ter ondertekening voorleggen."},{"id":"e2","sourceId":"wage-protection-act-1965","passageId":"p-1c4839a7bdee55a6279a9b36","quote":"Het loon wordt in giraal geld betaald."},{"id":"e3","sourceId":"scriptural-wage-payment-royal-decree-1986-03-05","passageId":"p-95c9d2c4246e69f302e6fbd9","quote":"2° een circulaire check of"},{"id":"e4","sourceId":"scriptural-wage-payment-royal-decree-1986-03-05","passageId":"p-95c9d2c4246e69f302e6fbd9","quote":"een overschrijving op een bank- of postcheckrekening."},{"id":"e5","sourceId":"scriptural-wage-payment-royal-decree-1986-03-05","passageId":"p-95c9d2c4246e69f302e6fbd9","quote":"heeft de werknemer in ieder geval het recht te kiezen voor een betaling door middel van [1 ...]1 een circulaire check, eerder dan door middel van een overschrijving op een bank- of postcheckrekening."},{"id":"e6","sourceId":"wage-protection-act-1965","passageId":"p-1c4839a7bdee55a6279a9b36","quote":"De post- of banktaks mag niet worden afgetrokken van het loon."},{"id":"e7","sourceId":"wage-protection-act-1965","passageId":"p-1c4839a7bdee55a6279a9b36","quote":"Het loon kan evenwel van hand tot hand worden uitbetaald, voor zover deze modaliteit is bepaald bij een in een paritair orgaan gesloten collectieve arbeidsovereenkomst, of door een impliciet akkoord of een gebruik in de sector."},{"id":"e8","sourceId":"wage-protection-act-1965","passageId":"p-1c4839a7bdee55a6279a9b36","quote":"(2)<W 2015-08-23/23, art. 2, 025; Inwerkingtreding : 01-10-2016; zie ook overgangsbepalingen in art. 4>"},{"id":"e9","sourceId":"scriptural-wage-payment-royal-decree-1986-03-05","passageId":"p-95c9d2c4246e69f302e6fbd9","quote":"(1)<KB 2026-11-19/02, art. 10, 003; Inwerkingtreding : 26-11-2026>"},{"id":"e10","sourceId":"wage-protection-act-1965","passageId":"p-1c4839a7bdee55a6279a9b36","quote":"§ 6. Wanneer het loon van de werknemer of zijn bank- of postcheckrekening waarop zijn loon wordt gestort het voorwerp uitmaakt van beslag of overdracht, gebeurt de uitbetaling van het gedeelte van het loon dat niet voor overdracht of beslag vatbaar is (op verzoek van de werknemer) van hand tot hand, door middel van een [4 circulaire cheque]4 of volgens een andere wijze van betaling die door de Koning wordt bepaald."},{"id":"e11","sourceId":"wage-protection-act-1965","passageId":"p-1c4839a7bdee55a6279a9b36","quote":"§ 4/1. Als de werknemer een illegaal verblijvende onderdaan van een derde land is, bedoeld in de wet van 11 februari 2013 tot vaststelling van sancties en maatregelen voor werkgevers van illegaal verblijvende onderdanen van derde landen en zijn postadres en gegevens betreffende zijn bank- of postchequerekening zijn onbekend voor de werkgever, maakt laatstgenoemde, door middel van een overschrijving, het loon dat hij nog niet heeft betaald, over op de postcheque-rekening van de Deposito- en Consignatiekas."}],"actor":{"text":"The employer.","evidenceIds":["e1"]},"action":{"text":"Pays the wage in scriptural money: by circular cheque or by transfer to a bank or postal cheque account (royal decree of 5 March 1986, art. 1).","evidenceIds":["e2","e3","e4"]},"conditions":[{"text":"The worker may in any case choose a circular cheque rather than a transfer.","evidenceIds":["e5"]},{"text":"Postal or bank charges may not be deducted from the wage.","evidenceIds":["e6"]}],"exceptions":[{"text":"Cash payment by hand is allowed where a collective agreement concluded in a joint body, an implicit agreement or a custom in the sector provides for it.","evidenceIds":["e7"]},{"text":"On payment by hand the employer must present a receipt to the worker for signature.","evidenceIds":["e1"]},{"text":"Where the wage, or the bank or postal cheque account into which it is paid, is subject to attachment or transfer, the part of the wage that cannot be transferred or attached is paid, at the worker's request, by hand, by circular cheque or in another way set by the King (art. 5, § 6).","evidenceIds":["e10"]},{"text":"Where the worker is an illegally staying third-country national whose postal address and account details the employer does not know, the employer transfers the unpaid wage to the postal cheque account of the Deposit and Consignment Fund (art. 5, § 4/1).","evidenceIds":["e11"]}],"timing":[{"text":"The rule in this wording applies from 1 October 2016 (Act of 23 August 2015, art. 2; the consolidation footnote points to transitional rules in its art. 4). That Act is not archived.","evidenceIds":["e8"]},{"text":"Item 1° of the list in the royal decree of 5 March 1986 was deleted from 26 November 2026; its former content is not in the archived text.","evidenceIds":["e9"]}],"limitations":["Archived consolidated Justel text of the Act of 12 April 1965 on the protection of workers' wages (legislation; Justel text updated to 14 April 2026). The passages have no recorded versionId. The royal decrees of 5 March 1986 (arts. 1 and 3) and 26 December 2015 (arts. 1 to 5) were read and are cited; other implementing decrees, later amendments, the authentic Belgian Official Gazette wording and current applicability were not verified.","Whether an implicit agreement or custom on cash payment exists for joint committee 124, and whether a PC 124 collective agreement allows cash payment, was not established; whether a construction company may pay in cash is UNKNOWN. The moment at which a scriptural payment counts as made (art. 5 § 5 of the Act and art. 2 of the royal decree of 5 March 1986) is not covered.","Split on 23 December 2026 from lk-c20d2f0c-a3dc-4076-8657-4621c6776516; this record states only how wages are paid: scriptural money, the cash exception, the receipt and bank charges.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-c20d2f0c-a3dc-4076-8657-4621c6776516","evidenceIds":["e2"],"note":"Atomic successor: how wages are paid: scriptural money, the cash exception, the receipt and bank charges."},{"type":"DEPENDS_ON","target":"lk-973f8ede-2f38-43e8-ab1d-c1164f78f106","evidenceIds":["e2"],"note":"An implicit agreement or custom counts only if it was established and published under the royal decree of 26 December 2015."}]}
```

## lk-6151b72a-c291-41ba-99b0-febad2804ce7

- inputSha256: `1c5380e9d22e8b3ee4898b3c4b3540b6a5e8123d08cb75bf699e5e55ba064c57`
- dependencyDigests: `{}`
- passages: flemish-single-desk-premiums-decree-2022-02-04/p-8486f8462bd69beb9967c27f (context), flemish-single-desk-premiums-decree-2022-02-04/p-6ce5dd2390983c235d4ca200 (cited), flemish-single-desk-premiums-decree-2022-02-04/p-1a60af34109104b553abeeed (context), flemish-energy-decree-2010/p-5f2f75c60ef4b257fa83f0a1 (context), flemish-energy-decree-2010/p-00af2ccf78e3347a516ed916 (cited), flemish-energy-decree-2010/p-1a0a3b769c70f93de90eae32 (context), flemish-energy-climate-amending-decree-2026-05-29/p-0360603777c6b42f29da643f (context), flemish-energy-climate-amending-decree-2026-05-29/p-7369de9097f82bead196f68d (cited), flemish-energy-climate-amending-decree-2026-05-29/p-cb907779d5159db7e3920032 (context), flemish-energy-climate-amending-decree-2026-05-29/p-46045bb50572ae134e67d5df (context), flemish-energy-climate-amending-decree-2026-05-29/p-af3bdf0dcf39ffa497ece9d5 (cited), flemish-energy-climate-amending-decree-2026-05-29/p-737d3511083b71c08399e922 (context), flemish-energy-climate-amending-decree-2026-05-29/p-d4008760a7613849a8f92e98 (context), flemish-energy-climate-amending-decree-2026-05-29/p-1ba85ef08a11d2f6708239f4 (cited), flemish-energy-climate-amending-decree-2026-05-29/p-b4c1b17f3920475d6ff06b0f (context), flemish-single-desk-premiums-decree-2022-02-04/p-edceb24f1bbd94dae9296874 (cited), flemish-single-desk-premiums-decree-2022-02-04/p-4acd3ff82dcc79a686f5f91f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6151b72a-c291-41ba-99b0-febad2804ce7","kind":"financial","title":"Flemish single-desk premiums decree of 4 February 2022, art. 22 (Energy Decision art. 6.4.1/5/2, § 1): premium of at most 20,000 euro and 40% of the eligible costs for energy-efficient indoor lighting by a contractor in non-residential buildings at least 15 years old","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b"],"evidence":[{"id":"e1","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-6ce5dd2390983c235d4ca200","quote":"Elke elektriciteitsdistributienetbeheerder verleent aan investeerders in andere gebouwen dan woningen, wooneenheden of woongebouwen in het Vlaamse Gewest die aangesloten zijn"},{"id":"e2","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-6ce5dd2390983c235d4ca200","quote":"een premie van maximaal 20.000 euro voor de energiezuinige aanpassing van de binnenverlichting, uitgevoerd door een aannemer."},{"id":"e3","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-6ce5dd2390983c235d4ca200","quote":"die aangesloten zijn op het elektriciteitsdistributienet en op de aanvraagdatum minstens 15 jaar oud zijn"},{"id":"e4","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-6ce5dd2390983c235d4ca200","quote":"De minister stelt de hoogte van de premie vast aan de hand van de technische prestaties en het geïnstalleerde vermogen van de installatie."},{"id":"e5","sourceId":"flemish-energy-decree-2010","passageId":"p-00af2ccf78e3347a516ed916","versionId":"1536374","versionStart":"2026-01-01","versionEnd":"2026-12-31","quote":"een premie van maximaal 20.000 euro voor de energiezuinige aanpassing van de binnenverlichting, uitgevoerd door een aannemer."},{"id":"e6","sourceId":"flemish-energy-climate-amending-decree-2026-05-29","passageId":"p-7369de9097f82bead196f68d","quote":"1° paragraaf 1 wordt opgeheven;\n2° paragraaf 2 wordt opgeheven;\n3° paragraaf 4 wordt opgeheven;"},{"id":"e7","sourceId":"flemish-energy-climate-amending-decree-2026-05-29","passageId":"p-af3bdf0dcf39ffa497ece9d5","quote":"Artikelen 17, 18 en 26 treden in werking op 1 januari 2027."},{"id":"e8","sourceId":"flemish-energy-climate-amending-decree-2026-05-29","passageId":"p-1ba85ef08a11d2f6708239f4","quote":"Art. 66. Artikel 6.4.1/5/2 en artikel 6.4.1/6 van het Energiebesluit van 19 november 2010, zoals van kracht op 31 december 2026, blijven van toepassing op de aanvragen op grond van artikel 6.4.1/5/2, § 1, § 2 en § 4 die zijn aangevraagd vóór 1 januari 2027."},{"id":"e9","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-edceb24f1bbd94dae9296874","quote":"§ 5. De premie vermeld in paragraaf 1, wordt altijd begrensd tot maximum 40% van de in aanmerking komende investeringskosten, exclusief btw."},{"id":"e10","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-edceb24f1bbd94dae9296874","quote":"De premies, vermeld in paragraaf 1, kunnen alleen worden uitbetaald voor facturen die zijn gedateerd in de periode van 24 maanden die voorafgaan aan de datum van de indiening van de aanvraag."},{"id":"e11","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-edceb24f1bbd94dae9296874","quote":"§ 6. In afwijking van paragraaf 1, 2, 3 en 4 wordt de premie niet verleend aan een afnemer die behoort tot een doelgroep waarvoor de Vlaamse Regering een energiebeleidsovereenkomst definitief heeft goedgekeurd, die de afnemer niet heeft ondertekend of niet naleeft."}],"actor":{"text":"Investors in buildings other than dwellings, housing units or residential buildings in the Flemish Region.","evidenceIds":["e1"]},"action":{"text":"May receive from the electricity distribution system operator a premium for the energy-efficient adaptation of indoor lighting carried out by a contractor.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The building is connected to the electricity distribution grid and at least 15 years old on the application date.","evidenceIds":["e3"]},{"text":"The minister sets the amount of the premium from the technical performance and the installed power.","evidenceIds":["e4"]},{"text":"The premium is paid only for invoices dated in the 24 months before the application was filed.","evidenceIds":["e10"]}],"exceptions":[{"text":"No premium goes to a customer in a target group for which the Flemish Government has definitively approved an energy policy agreement that the customer has not signed or does not respect.","evidenceIds":["e11"]}],"timing":[{"text":"In the archived Energy Decision § 1 still reads this way in the version from 1 January to 31 December 2026. It is repealed from 1 January 2027 (decree of 29 May 2026, art. 17); applications made before that date keep the earlier text (art. 66).","evidenceIds":["e5","e6","e7","e8"]}],"quantities":[{"text":"At most EUR 20,000, and always at most 40% of the eligible investment costs excluding VAT.","evidenceIds":["e2","e9"]}],"limitations":["Source: Flemish Government decree of 4 February 2022 establishing a single desk for certain housing and energy premiums and amending the Energy Decision of 19 November 2010 and the Decision Flemish Housing Code 2021 (Belgian Official Journal 6 May 2022, no. 2022020665), archived consolidated text updated to 20 June 2025 (SHA-256 45e5fcbe…).","The premium is requested by the investor or resident, not by the contractor; a construction company's role is to issue compliant invoices and certificates. Flie should not compute or claim premium eligibility for a client.","The ministerial rules on technical requirements and amounts were not read.","Split on 23 December 2026 from lk-6b97a075-4b9c-4480-98af-c3eda83964c4; this record states only the indoor lighting premium (§ 1).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-6b97a075-4b9c-4480-98af-c3eda83964c4","evidenceIds":["e1"],"note":"Atomic successor: the indoor lighting premium (§ 1)."}]}
```

## lk-620cc963-8226-4486-8f3c-21d7ff28764e

- inputSha256: `4c6a6313530cfe052721b933d1572c177edb2de625dc4a71e1900800be1dc39b`
- dependencyDigests: `{}`
- passages: unemployment-royal-decree-1991/p-27b97e15f0e3639db444a94f (context), unemployment-royal-decree-1991/p-84f2f66f75d40a683bcd6e10 (cited), unemployment-royal-decree-1991/p-3ea12490a08480f257e205d9 (cited), unemployment-royal-decree-1991/p-ae8779dc25c0b4adcddaad6a (cited), unemployment-ministerial-decree-1991/p-5440eedbdc4c04b48bc75f61 (context), unemployment-ministerial-decree-1991/p-3307f104f5ebc0f2e7d7b0b5 (cited), unemployment-ministerial-decree-1991/p-1920858742278a965f7bd775 (context), unemployment-royal-decree-1991/p-b9e0d9e7c15c333cbc355a35 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-620cc963-8226-4486-8f3c-21d7ff28764e","kind":"definition","title":"Unemployment royal decree arts. 44 and 45: benefits require being without work and wage through circumstances beyond one's will; work includes activity for a third party for a wage or benefit that can contribute to the upkeep of the worker or the family and any own activity that can enter economic exchange","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"unemployment-royal-decree-1991","passageId":"p-84f2f66f75d40a683bcd6e10","quote":"Om uitkeringen te kunnen genieten moet de werkloze wegens omstandigheden onafhankelijk van zijn wil zonder arbeid en zonder loon zijn."},{"id":"e2","sourceId":"unemployment-royal-decree-1991","passageId":"p-3ea12490a08480f257e205d9","quote":"de activiteit verricht voor zichzelf die ingeschakeld kan worden in het economische ruilverkeer van goederen en diensten en die niet beperkt is tot het gewone beheer van het eigen bezit;"},{"id":"e3","sourceId":"unemployment-royal-decree-1991","passageId":"p-3ea12490a08480f257e205d9","quote":"de activiteit verricht voor een derde, waarvoor de werknemer enig loon of materieel voordeel ontvangt dat tot zijn levensonderhoud of dat van zijn gezin kan bijdragen."},{"id":"e4","sourceId":"unemployment-royal-decree-1991","passageId":"p-3ea12490a08480f257e205d9","quote":"Tot bewijs van het tegendeel wordt elke activiteit verricht voor een derde geacht een loon of een materieel voordeel op te leveren."},{"id":"e5","sourceId":"unemployment-royal-decree-1991","passageId":"p-3ea12490a08480f257e205d9","quote":"de vrijetijdsbesteding, indien de volgende voorwaarden gelijktijdig vervuld worden :"},{"id":"e6","sourceId":"unemployment-ministerial-decree-1991","passageId":"p-3307f104f5ebc0f2e7d7b0b5","quote":"Een werkloze kan, mits akkoord van de directeur, een vrijwillige en gratis activiteit voor een privé-persoon uitoefenen, indien deze activiteit niet plaats vindt in de professionele sfeer en de activiteit het voorwerp uitgemaakt heeft van een voorafgaandelijke aangifte bij het werkloosheidsbureau."},{"id":"e7","sourceId":"unemployment-ministerial-decree-1991","passageId":"p-3307f104f5ebc0f2e7d7b0b5","quote":"De voorafgaandelijke aangifte bedoeld in het vorig lid moet schriftelijk worden gedaan"},{"id":"e8","sourceId":"unemployment-ministerial-decree-1991","passageId":"p-3307f104f5ebc0f2e7d7b0b5","quote":"Bij gebrek aan beslissing binnen een termijn van 12 werkdagen na de ontvangst van een volledige aangifte, wordt de uitoefening van de onbezoldigde activiteit met behoud van uitkeringen, geacht aanvaard te zijn."},{"id":"e9","sourceId":"unemployment-royal-decree-1991","passageId":"p-3ea12490a08480f257e205d9","quote":"Wordt inzonderheid, voor de toepassing van artikel 44, niet als arbeid beschouwd :"},{"id":"e10","sourceId":"unemployment-royal-decree-1991","passageId":"p-3ea12490a08480f257e205d9","quote":"In afwijking van het eerste lid, 1°, mag de werkloze die zich voorbereidt op de vestiging als zelfstandige of op een oprichting van een onderneming en die terzake een voorafgaandelijke verklaring aflegt bij het bevoegde werkloosheidsbureau met behoud van uitkeringen de volgende activiteiten verrichten :\n1° studies betreffende de haalbaarheid van het vooropgestelde project;\n2° het inrichten van lokalen en het aanleggen van het materiaal;\n3° het leggen van contacten nodig voor de inwerkingstelling van het project."},{"id":"e11","sourceId":"unemployment-royal-decree-1991","passageId":"p-ae8779dc25c0b4adcddaad6a","quote":"De afwijking voorzien in het voorgaande lid geldt slechts gedurende ten hoogste zes maanden en kan slechts eenmaal verleend worden."}],"actor":{"text":"Any unemployed worker, including a temporarily unemployed worker.","evidenceIds":["e1"]},"action":{"text":"To receive benefits the worker must be without work and without wage through circumstances beyond his will; 'work' includes activity for oneself that can enter the economic exchange of goods and services (beyond ordinary management of one's own property) and activity for a third party for which the worker receives any wage or material benefit that can contribute to the upkeep of the worker or the family.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Activity for a third party is presumed, until proven otherwise, to yield a wage or material benefit.","evidenceIds":["e4"]}],"exceptions":[{"text":"Certain activities are not work, such as non-commercial leisure activities meeting cumulative conditions, unpaid artistic training, guardianship of unaccompanied minors and some volunteer firefighting.","evidenceIds":["e5","e9"]},{"text":"Ministerial rules (ministerial decree of 26 November 1991, art. 18): with the director's agreement an unemployed person may do a voluntary, unpaid activity for a private person if it is outside the professional sphere and was declared beforehand in writing to the unemployment office; no decision within 12 working days of a complete declaration counts as acceptance.","evidenceIds":["e6","e7","e8"]},{"text":"An unemployed person who prepares to set up as self-employed or to found an undertaking may, after a prior declaration to the unemployment office, keep benefits while doing feasibility studies, fitting out premises and installing equipment, and making the contacts needed to start (art. 45). This applies for at most six months and can be granted only once.","evidenceIds":["e10","e11"]}],"limitations":["Research package rq-76e886cae64e0bf6b79a52b2da500517 (p-84f2f66f75d40a683bcd6e10, p-3ea12490a08480f257e205d9).","Consolidated Dutch text of the royal decree of 25 November 1991 on unemployment regulations (Justel, text updated to 14 October 2026) as archived; the ministerial decree of 26 November 1991, RVA instructions and later amendments were not read unless stated. Legislation.","For Flie, attendance by a worker on a declared temporary-unemployment day may be work in this sense; Flie should show such a day as a conflict for the office rather than silently record it. Whether a given attendance is work under art. 45 is not decided here. 9 December 2026 follow-up: the ministerial rule on voluntary activity for a private person (art. 18 of the ministerial decree, source unemployment-ministerial-decree-1991) is now recorded.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from unemployment-ministerial-decree-1991 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: the upkeep element of art. 45, first paragraph, 2° and the derogation for preparing a self-employed activity are now stated."]}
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

### temporary-work-act-1987-recopy-2026-12 p-ba20600c9b24bbc92ae04aa0 (cited by lk-24ca045a-49c6-4a52-8e8b-182f70caabc7; excerpt; retrieve the complete passage with source.passages)

```text
Art. 4.(§ 1.) Deze overeenkomst moet schriftelijk worden vastgesteld uiterlijk op het tijdstip waarop de werknemer in dienst treedt. <W 2007-06-03/81, art. 8, 014; Inwerkingtreding : 02-08-2007>
De reden, alsmede in voorkomend geval, de duur van de overeenkomst en de reden van de vervanging moeten in de bij het eerste lid bedoelde overeenkomst worden opgenomen. [2 Deze overeenkomst vermeldt ook de duur en de nadere regels betreffende de proeftijd.]2
Bij ontstentenis van een geschrift overeenkomstig het eerste en tweede lid, gelden voor deze overeenkomst uitsluitend de regels inzake de voor onbepaalde tijd gesloten arbeidsovereenkomsten. In dat geval kan de werknemer echter binnen zeven dagen na de indiensttreding zonder opzegging noch vergoeding een einde maken aan de overeenkomst.
(§ 2. De arbeidsovereenkomst voor uitvoering van tijdelijke arbeid ondertekend met behulp van de elektronische handtekening die wordt gecreëerd door de elektronische identiteitskaart of door middel van een elektronische handtekening die voldoet aan dezelfde veiligheidswaarborgen als de elektronische handtekening die door de elektronische identiteitskaart wordt gecreëerd, wordt gelijkgesteld met de papieren arbeidsovereenkomst voor uitvoering van tijdelijke arbeid ondertekend door middel van een handgeschreven handtekening.
De Koning kan bij een besluit vastgesteld na overleg in de Ministerraad en na advies van de Nationale Arbeidsraad bepalen aan welke veiligheidswaarborgen andere systemen van elektronische handtekening dan de elektronische handtekening die door de elektronische identiteitskaart wordt gecreëerd dienen te voldoen.
Alle aanbieders van een systeem voor het gebruik van de elektronische handtekening kunnen door het Beheerscomité van de Kruispuntbank voor Sociale Zekerheid laten vaststellen dat hun systeem beantwoordt aan de voorwaarden gesteld door het in het vorige lid genoemd koninklijk besluit. Een lijst van aanbieders van een systeem voor het gebruik van de elektronische handtekening die hun vrijwillige aangifte voor een opname op deze lijst hebben gedaan en wier aangifte aanvaard is wordt door het Beheerscomité van de Kruispuntbank voor Sociale Zekerheid opgemaakt en ter bekrachtiging doorgestuurd naar de minister die Werk onder zijn bevoegdheid heeft. Indien de minister die Werk onder zijn bevoegdheid heeft, geen opmerkingen formuleert binnen een termijn van vijftien dagen te rekenen vanaf de datum van het versturen van de lijst, wordt ze als bekrachtigd beschouwd. De lijst wordt bekendgemaakt op de website van de Kruispuntbank voor Sociale Zekerheid.
Voor de toepassing van deze paragraaf worden verstaan onder :
1° " aanbieder van een systeem voor het gebruik van een elektronische handtekening " : elke natuurlijke of rechtspersoon die een systeem voor het gebruik van de elekt
[... 1881 characters]
er 2005 betreffende het generatiepact, met het oog op een overname van de elektronische archiveringsdienst.
Indien de door de Koning aangewezen ambtenaren erom verzoeken en de werkgever niet beschikt over een eigen elektronisch opgeslagen exemplaar van dezelfde arbeidsovereenkomst dat onmiddellijk kan worden voorgelegd, dan moet de werkgever onmiddellijk het exemplaar van de door middel van een elektronische handtekening aangegane arbeidsovereenkomst aan de door de Koning aangewezen ambtenaren kunnen voorleggen dat opgeslagen wordt bij de verlener van een elektronische archiveringsdienst die aangewezen is conform artikel 6, § 1, 17°, van de wet van 8 april 1965 tot instelling van de arbeidsreglementen.
Voor de toepassing van deze paragraaf wordt onder " verlener van een elektronische archiveringsdienst " verstaan : elke natuurlijke of rechtspersoon die, op verzoek van de werkgever, een dienst verleent in verband met het bewaren van elektronische gegevens, waarbij het bewaren van die elektronische gegevens een essentieel element uitmaakt van de aangeboden dienst.
De verlener van een elektronische archiveringsdienst dient te voldoen aan de voorwaarden inzake het verlenen van diensten [1 van gekwalificeerde elektronische archivering die gesteld worden door boek XII, titel 2, van het Wetboek van economisch recht]1.) <W 2007-06-03/81, art. 8, 014; Inwerkingtreding : 02-08-2007>
----------
(1)<W 2016-07-21/40, art. 38, 026; Inwerkingtreding : 28-09-2016 (KB 2016-09-14/06, art. 1)>
(2)<W 2022-10-07/09, art. 11, 032; Inwerkingtreding : 10-11-2022>
```

### temporary-work-act-1987-recopy-2026-12 p-e0b391030540aa808bfc3c8d (cited by lk-24ca045a-49c6-4a52-8e8b-182f70caabc7)

```text
Art. 5.Behoudens strijdige overeenkomst worden de eerste drie arbeidsdagen als proeftijd beschouwd. Tot bij het verstrijken van die tijdsduur mag ieder van de partijen de overeenkomst beëindigen, zonder opzegging noch vergoeding.
[2 De overeenkomst bedoeld in het eerste lid kan een afwijkende proeftijd voorzien op voorwaarde dat de duur van de overeengekomen proeftijd in verhouding staat tot de verwachte duur van de overeenkomst en de aard van het werk.]2
[1 Ingeval een uitzendkracht, via opeenvolgende arbeidsovereenkomsten voor uitzendarbeid, in dezelfde functie [2 ...]2 en bij dezelfde gebruiker tewerkgesteld wordt, zijn opeenvolgende proeftermijnen verboden.]1
[2 Wanneer een werknemer via opeenvolgende arbeidsovereenkomsten voor uitvoering van tijdelijke arbeid in dezelfde functie wordt tewerkgesteld, zijn opeenvolgende proefperiodes verboden.]2
----------
(1)<W 2013-12-26/08, art. 74, 019; Inwerkingtreding : 01-01-2014>
(2)<W 2022-10-07/09, art. 24, 032; Inwerkingtreding : 10-11-2022>
```

### temporary-work-act-1987-recopy-2026-12 p-d3bf8d3e6aeba27b4bbdac5e (cited by lk-24ca045a-49c6-4a52-8e8b-182f70caabc7)

```text
Art. 6. De bepalingen van dit hoofdstuk zijn niet van toepassing op de arbeidsovereenkomst die de uitvoering van de bij artikel 1 bedoelde tijdelijke arbeid tot doel heeft wanneer de partijen overeenkomen toepassing te maken van de algemene regelingen ingesteld door andere wetten inzake arbeidsovereenkomsten.
HOOFDSTUK II. - Reglementering van de uitzendarbeid.
Afdeling 1. - Arbeidsovereenkomst voor uitzendarbeid.
```

### temporary-work-act-1987-recopy-2026-12 p-526a541b0af27172ebb57bf7 (context by lk-24ca045a-49c6-4a52-8e8b-182f70caabc7)

```text
Art. 7. Voor de toepassing van deze wet, wordt verstaan onder :
1° uitzendbureau : de onderneming waarvan de activiteit erin bestaat uitzendkrachten in dienst te nemen om hen ter beschikking van gebruikers te stellen met het oog op de uitvoering van een bij of krachtens hoofdstuk I van deze wet toegelaten tijdelijke arbeid;
2° arbeidsovereenkomst voor uitzendarbeid : de overeenkomst waarbij een uitzendkracht zich tegenover een uitzendbureau verbindt om, tegen loon, een bij of krachtens hoofdstuk I van deze wet toegelaten tijdelijke arbeid bij een gebruiker te verrichten;
3° uitzendkracht : de werknemer die zich door een arbeidsovereenkomst voor uitzendarbeid verbindt om ter beschikking van één of meer gebruikers te worden gesteld.
```

### temporary-work-act-1987-recopy-2026-12 p-e2c6661cf82ab083d844f97b (cited by lk-24ca045a-49c6-4a52-8e8b-182f70caabc7)

```text
Art. 8.[1 § 1. Geen bewijs wordt toegelaten tegen het vermoeden dat de overeenkomst bedoeld onder artikel 7, 2°, een arbeidsovereenkomst is.
De bepalingen van de artikelen 2, 3 en 5 zijn van toepassing op de arbeidsovereenkomst voor uitzendarbeid.
§ 2.[2 ...]2
De arbeidsovereenkomst voor uitzendarbeid moet schriftelijk worden vastgesteld uiterlijk op het tijdstip waarop de uitzendkracht in dienst treedt.
Voor de toepassing van [2 het eerste lid]2 wordt de elektronisch ondertekende overeenkomst beschouwd als een schriftelijke overeenkomst, op voorwaarde dat de elektronische ondertekening gebeurt :
- door een gekwalificeerde elektronische handtekening of een gekwalificeerd elektronisch zegel, bedoeld in respectievelijk artikel 3.12. en 3.27. van Verordening (EU) nr. 910/2014 van het Europees Parlement en de Raad van 23 juli 2014 betreffende elektronische identificatie en vertrouwensdiensten voor elektronische transacties in de interne markt en tot intrekking van Richtlijn 1999/93/EG,
- of door een andere elektronische handtekening die toelaat de identiteit van de partijen, hun instemming met de inhoud van de overeenkomst en het behoud van de integriteit van die overeenkomst te verzekeren. In geval van betwisting is het aan het uitzendbureau om aan te tonen dat deze elektronische handtekening daadwerkelijk deze functies verzekert.
§ 3. Bij ontstentenis van een geschrift overeenkomstig de bepalingen van paragraaf 2 gelden voor de arbeidsovereenkomst voor uitzendarbeid uitsluitend de regels inzake de voor onbepaalde tijd gesloten arbeidsovereenkomsten. In dat geval kan de uitzendkracht echter binnen zeven dagen na de indiensttreding, zonder opzegging noch vergoeding, een einde maken aan de overeenkomst.
Het vorige lid is evenwel niet van toepassing wanneer de volgende voorwaarden cumulatief vervuld zijn:
1° [2 ...]2
2° het uitzendbureau heeft voorafgaand aan de indiensttreding een ontwerp van elektronische arbeidsovereenkomst ter ondertekening toegezonden aan de uitzendkracht, doch de uitzendkracht heeft dat ontwerp van elektronische arbeidsovereenkomst niet ondertekend uiterlijk op het tijdstip waarop hij in dienst treedt;
3° de uitzendkracht heeft zijn arbeidsprestaties bij de gebruiker aangevat op het tijdstip zoals bepaald in het ontwerp van arbeidsovereenkomst als bedoeld in de bepaling onder 2°;
4° het uitzendbureau heeft de indiensttreding van de uitzendkracht aangegeven, in overeenstemming met het koninklijk besluit van 5 november 2002 tot invoering van een onmiddellijke aangifte van tewerkstelling en met toepassing van artikel 38 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels, uiterlijk op het tijdstip waarop de uitzendkracht zijn arbeidsprestaties bij de gebruiker heeft aangevat.
§ 4. Een exemplaar van de door middel van een elektronische handtekening aangegane arbeidsovereenkomst voor uitzendarbeid wordt opgeslagen bij een verlener van een elektronische archiveringsdienst die of bij een uitzendbureau dat voor eigen rekening dergelijke dienst verleent. Deze elektronische opslag is kosteloos in hoofde van de uitzendkracht en dient ten minste gewaarborgd te worden totdat een termijn van vijf jaar te rekenen vanaf het einde van de arbeidsovereenkomst voor uitzendarbeid is verstreken. De toegang van de uitzendkracht tot het bewaarde exemplaar wordt op elk moment gewaarborgd. Drie maanden voor het verstrijken van deze periode vraagt de verlener van de elektronische archiveringsdienst of het uitzendbureau aan de uitzendkracht, via aangetekende zending, wat er dient te gebeuren met het bij hem bewaarde exemplaar van de door middel van een elektronische handtekening aangegane arbeidsovereenkomst voor uitzendarbeid.
Wanneer de uitzendkracht dit wenst, maakt de verlener van de elektronische archiveringsdienst of het uitzendbureau dit document, in een leesbare en gebruiksklare vorm, over aan de vzw SIGeDIS, opgericht overeenkomstig artikel 12 van het koninklijk besluit van 12 juni 2006 tot uitvoering van Titel III, hoofdstuk II, van de wet van 23 december 2005 betreffende het generatiepact, met het oog op een overname van de elektronische archiveringsdienst.
Indien de door de Koning aangewezen ambtenaren erom verzoeken, dan moet het uitzendbureau onmiddellijk het exemplaar van de door middel van een elektronische handtekening aangegane arbeidsovereenkomst aan hen kunnen voorleggen dat opgeslagen wordt bij de verlener van een elektronische archiveringsdienst die aangewezen is conform artikel 6, § 1, 17°, van de wet van 8 april 1965 tot instelling van de arbeidsreglementen, of bij haarzelf.
Voor de toepassing van deze paragraaf wordt onder "elektronische archiveringsdienst" verstaan: een dienst zoals bepaald bij artikel I.18.17° en 18°, van het Wetboek van economisch recht.
De elektronische archiveringsdienst dient te voldoen aan de voorwaarden inzake gekwalificeerde elektronische archivering die vastgesteld worden door boek XII, titel 2, van het Wetboek van economisch recht.]1
----------
(1)<W 2016-08-30/10, art. 2, 025; Inwerkingtreding : 01-10-2016>
```

### temporary-work-act-1987-recopy-2026-12 p-f4404edfb00680ee60e748e6 (cited by lk-24ca045a-49c6-4a52-8e8b-182f70caabc7)

```text
(2)<W 2026-05-18/10, art. 26, 035; Inwerkingtreding : 11-06-2026>
```

### temporary-work-act-1987-recopy-2026-12 p-a623cfed67fe2aa4855f623c (context by lk-24ca045a-49c6-4a52-8e8b-182f70caabc7)

```text
Art. 3. Wanneer de partijen, met inachtneming van de bepalingen van dit hoofdstuk, opeenvolgende arbeidsovereenkomsten sluiten voor de uitvoering van tijdelijke arbeid in de zin van deze wet, worden zij niet verondersteld een overeenkomst voor onbepaalde tijd te hebben aangegaan.
```

### temporary-work-act-1987-recopy-2026-12 p-f31e0476c3561a4cfde205b0 (context by lk-24ca045a-49c6-4a52-8e8b-182f70caabc7)

```text
Art. 8bis. [1 Opeenvolgende dagcontracten voor uitzendarbeid bij eenzelfde gebruiker zijn toegestaan voor zover de nood aan flexibiliteit voor het gebruik van dergelijke opeenvolgende dagcontracten kan worden aangetoond door de gebruiker. De nadere regels en voorwaarden waaronder de gebruiker de nood aan flexibiliteit kan aantonen worden bepaald bij een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst, afgesloten in de Nationale Arbeidsraad.
Wanneer de gebruiker de nood aan flexibiliteit niet kan aantonen overeenkomstig de bepalingen van de collectieve arbeidsovereenkomst bedoeld in het eerste lid, is het uitzendbureau aan de uitzendkracht die werd tewerkgesteld met opeenvolgende dagcontracten voor uitzendarbeid behalve het loon ook een vergoeding verschuldigd die overeenstemt met het loon dat had moeten worden betaald indien een arbeidsovereenkomst voor uitzendarbeid van twee weken zou zijn gesloten.
Onder opeenvolgende dagcontracten voor uitzendarbeid wordt verstaan de arbeidsovereenkomsten voor uitzendarbeid bij eenzelfde gebruiker die elk een looptijd van 24 uur niet overschrijden en die elkaar onmiddellijk opvolgen of hooguit gescheiden worden door een feestdag of door de gewone inactiviteitsdagen die binnen de onderneming van de gebruiker gelden voor de categorie van werknemers waartoe de uitzendkracht behoort.]1
----------
(1)<Ingevoegd bij W 2013-06-26/04, art. 3, 018; Inwerkingtreding : 01-09-2013>
```

### pc124-worker-categories-amendment-cao-binding-2022-10-14 p-1422bea9150c247e10453058 (context by lk-3bbabe7a-08ea-4b73-8829-5e0525d80a25)

```text
Art. 2. Deze collectieve arbeidsovereenkomst heeft tot doel de Art. 2. Cette convention collective de travail a pour but de modifier
collectieve arbeidsovereenkomst van 12 juni 2014 betreffende de la convention collective de travail du 12 juin 2014 relative aux
arbeiderscategorieën (registratienummer : 123570/CO/124) te wijzi- catégories d’ouvriers (numéro d’enregistrement : 123570/CO/124).
gen.
BELGISCH STAATSBLAD — 22.12.2022 — MONITEUR BELGE 98919
HOOFDSTUK II. — Wijzigende bepalingen CHAPITRE II. — Dispositions modificatives
```

### pc124-worker-categories-amendment-cao-binding-2022-10-14 p-d5274df2ba7ffa17e903f607 (cited by lk-3bbabe7a-08ea-4b73-8829-5e0525d80a25)

```text
Art. 3. In artikel 6 (categorie II) van de voormelde collectieve Art. 3. Dans l’article 6 (catégorie II) de la convention collective de
arbeidsovereenkomst van 12 juni 2014, wordt de bepalingen van het travail précitée du 12 juin 2014, les dispositions de l’alinéa 3, 3ème tiret,
3de lid, 3de streepje, vervangen door de volgende bepaling : sont remplacées par la disposition suivante :
″- Afbraak en/of verwijdering van asbest of van asbesthoudende ″- Démolition et/ou retrait d’amiante ou de matériaux contenant de
materialen : arbeiders die specifieke beschermingsmiddelen gebruiken l’amiante : les ouvriers qui utilisent des moyens de protection spécifi-
en die blootgesteld zijn aan het asbestrisico. Hun loon wordt verhoogd ques et qui sont exposés à l’amiante. Leur salaire est augmenté jusqu’au
tot minimaal dat van categorie II A voor zover zij het persoonscertifi- moins celui de la catégorie II A pour autant qu’ils ont obtenu le certificat
caat hebben behaald na 32 uur basisopleiding en na twee positieve de personne après une formation de base de 32 heures et après deux
evaluaties bij dezelfde werkgever (een eerste evaluatie 6 maanden na évaluations positives auprès du même employeur (une première
de opleiding, een tweede evaluatie 1 jaar na de opleiding). Na positieve évaluation 6 mois après la formation, une deuxième 1 an après la
evaluatie gaan ze na 2 jaar over naar categorie III. De evaluatie dient te formation). Après une évaluation positive ils passent après 2 ans en
gebeuren aan de hand van de criteria om tot een positieve evaluatie te catégorie III. L’évaluation doit se faire selon les critères pour arriver à
komen opgenomen in het standaard evaluatieformulier opgemaakt une évaluation positive définis dans le formulaire standard d’évalua-
door Constructiv, het fonds voor bestaanszekerheid opgericht voor de tion élaboré par Constructiv, le fonds de sécurité d’existence institué
sector van het bouwbedrijf. pour le secteur de la construction.
De nieuwkomers die binnen het jaar na aanwerving niet werden Les nouveaux entrants qui dans l’année suivant l’engagement n’ont
ingeschreven in een opleiding om het bedoelde persoonscertificaat te pas été inscrits à une formation afin d’obtenir le certificat de personne
halen, gaan na 1 jaar automatisch over naar categorie II A.″. visé, passent automatiquement après 1 an dans la catégorie II A.″.
Commentaar : Commentaire :
In uitvoering van het sectoraal akkoord 2021-2022 geven de onder- En exécution de l’accord sectoriel 2021-2022, les partenaires sociaux
```

### pc124-worker-categories-amendment-cao-binding-2022-10-14 p-aa3f24ea4fc3ae1b631f8777 (context by lk-3bbabe7a-08ea-4b73-8829-5e0525d80a25)

```text
tekende sociale partners de opdracht aan Constructiv een standaard signataires chargent Constructiv de l’élaboration d’un formulaire
evaluatieformulier op te maken, te bekrachtigen door de werkgroep standard d’évaluation, à valider par le groupe de travail amiante pour
asbest tegen uiterlijk 31 maart 2022. le 31 mars 2022 au plus tard.
```

### pc124-worker-categories-amendment-cao-binding-2022-10-14 p-db02e47b4ea6e71e7522cf8d (cited by lk-3bbabe7a-08ea-4b73-8829-5e0525d80a25)

```text
98918 BELGISCH STAATSBLAD — 22.12.2022 — MONITEUR BELGE
FEDERALE OVERHEIDSDIENST WERKGELEGENHEID, SERVICE PUBLIC FEDERAL EMPLOI,
ARBEID EN SOCIAAL OVERLEG TRAVAIL ET CONCERTATION SOCIALE
[2022/205886] [2022/205886]
14 OKTOBER 2022. — Koninklijk besluit waarbij algemeen verbin- 14 OCTOBRE 2022. — Arrêté royal rendant obligatoire la convention
dend wordt verklaard de collectieve arbeidsovereenkomst van collective de travail du 20 janvier 2022, conclue au sein de la
20 januari 2022, gesloten in het Paritair Comité voor het bouwbe- Commission paritaire de la construction, modifiant la convention
drijf, tot wijziging van de collectieve arbeidsovereenkomst van collective de travail du 12 juin 2014 relative aux catégories
12 juni 2014 betreffende de arbeiderscategorieën (1) d’ouvriers (1)
FILIP, Koning der Belgen, PHILIPPE, Roi des Belges,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet. A tous, présents et à venir, Salut.
Gelet op de wet van 5 december 1968 betreffende de collectieve Vu la loi du 5 décembre 1968 sur les conventions collectives de travail
arbeidsovereenkomsten en de paritaire comités, inzonderheid op et les commissions paritaires, notamment l’article 28;
```

### pc124-worker-categories-amendment-cao-binding-2022-10-14 p-e179d7d73ca70c0243586f34 (context by lk-3bbabe7a-08ea-4b73-8829-5e0525d80a25)

```text
artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf; Vu la demande de la Commission paritaire de la construction;
Op de voordracht van de Minister van Werk, Sur la proposition du Ministre du Travail,
Hebben Wij besloten en besluiten Wij : Nous avons arrêté et arrêtons :
```

### pc124-worker-categories-amendment-cao-binding-2022-10-14 p-6ea26f519e1685aa3a5966e0 (context by lk-3bbabe7a-08ea-4b73-8829-5e0525d80a25)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage Article 1er. Est rendue obligatoire la convention collective de travail
overgenomen collectieve arbeidsovereenkomst van 20 januari 2022, du 20 janvier 2022, reprise en annexe, conclue au sein de la Commission
gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van paritaire de la construction, modifiant la convention collective de
de collectieve arbeidsovereenkomst van 12 juni 2014 betreffende de travail du 12 juin 2014 relative aux catégories d’ouvriers.
arbeiderscategorieën.
```

### pc124-worker-categories-amendment-cao-binding-2022-10-14 p-24216094460bde8cffb9b40e (cited by lk-3bbabe7a-08ea-4b73-8829-5e0525d80a25)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering Art. 2. Le ministre qui a le Travail dans ses attributions est chargé
van dit besluit. de l’exécution du présent arrêté.
Gegeven te Brussel, 14 oktober 2022. Donné à Bruxelles, le 14 octobre 2022.
FILIP PHILIPPE
Van Koningswege : Par le Roi :
De Minister van Werk, Le Ministre du Travail,
P.-Y. DERMAGNE P.-Y. DERMAGNE
Nota Note
(1) Verwijzing naar het Belgisch Staatsblad : (1) Référence au Moniteur belge
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969. Loi du 5 décembre 1968, Moniteur belge du 15 janvier 1969.
Bijlage Annexe
Paritair Comité voor het bouwbedrijf Commission paritaire de la construction
Collectieve arbeidsovereenkomst van 20 januari 2022 Convention collective de travail du 20 janvier 2022
Wijziging van de collectieve arbeidsovereenkomst van 12 juni 2014 Modification de la convention collective de travail du 12 juin 2014
betreffende de arbeiderscategorieën (Overeenkomst geregistreerd op relative aux catégories d’ouvriers (Convention enregistrée le 9 mai 2022
9 mei 2022 onder het nummer 172483/CO/124) sous le numéro 172483/CO/124)
HOOFDSTUK I. — Toepassingsgebied CHAPITRE Ier. — Champ d’application
```

### pc124-worker-categories-amendment-cao-binding-2022-10-14 p-f55e6a8b622e2d2ada6db90b (context by lk-3bbabe7a-08ea-4b73-8829-5e0525d80a25)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing Article 1er. Cette convention collective de travail s’applique aux
op de werkgevers van de ondernemingen die ressorteren onder het employeurs des entreprises ressortissant à la Commission paritaire de
Paritair Comité voor het bouwbedrijf en op de arbeiders die zij la construction et aux ouvriers qu’ils occupent.
tewerkstellen.
Onder ″arbeiders″ verstaat men : de arbeiders en arbeidsters tewerk- On entend par ″ouvriers″ : les ouvriers et les ouvrières occupés en
gesteld krachtens een arbeidsovereenkomst voor werklieden, bedoeld vertu d’un contrat de travail d’ouvrier, visé à l’article 2 de la loi du
in artikel 2 van de wet van 3 juli 1978 betreffende de arbeidsovereen- 3 juillet 1978 relative aux contrats de travail.
komsten.
```

### pc124-worker-categories-amendment-cao-binding-2022-10-14 p-7ed1494b280638212ee21ad5 (context by lk-3bbabe7a-08ea-4b73-8829-5e0525d80a25)

```text
Art. 4. Hoofdstuk II van de voormelde collectieve arbeidsovereen- Art. 4. Le chapitre II de la convention collective de travail du
komst van 12 juni 2014 wordt aangevuld met een artikel 11bis luidende 12 juin 2014 précitée est complété avec un article 11bis rédigé comme
als volgt : suit :
″Art. 11bis. De bepalingen over de indeling in categorieën wat betreft ″Art. 11bis. Les dispositions concernant la répartition en catégories en
de arbeiders tewerkgesteld aan de afbraak en/of verwijdering van ce qui concerne les ouvriers occupés à la démolition et/ou retrait
asbest of van asbesthoudende materialen, zijn eveneens van toepassing d’amiante ou de matériaux contenant de l’amiante, sont également
op de arbeiders actief in de verwerking en het afvoeren van zwak d’application aux ouvriers actifs dans le traitement et le retrait des
gebonden asbestafval.″. déchets d’amiante faiblement lié.″.
HOOFDSTUK III. — Geldigheidsduur CHAPITRE III. — Durée de validité
```

### pc124-worker-categories-amendment-cao-binding-2022-10-14 p-4f2e07555a145042635f2497 (cited by lk-3bbabe7a-08ea-4b73-8829-5e0525d80a25)

```text
Art. 5. Deze collectieve arbeidsovereenkomst treedt in werking op Art. 5. Cette convention collective de travail entre en vigueur le 1er
1 december 2021. décembre 2021.
Zij heeft dezelfde geldigheidsduur en opzegmodaliteiten als de Sa durée de validité et ses modalités de dénonciation sont identiques
voormelde collectieve arbeidsovereenkomst van 12 juni 2014 betref- à celles de la convention collective de travail précitée du 12 juin 2014
fende de arbeiderscategorieën die zij wijzigt. relative aux catégories d’ouvriers qu’elle modifie.
```

### pc124-worker-categories-amendment-cao-binding-2022-10-14 p-edac956af605e33e22b2572b (cited by lk-3bbabe7a-08ea-4b73-8829-5e0525d80a25)

```text
Art. 6. De arbeiders bedoeld in artikel 3 van deze collectieve Art. 6. Les ouvriers visés à l’article 3 de la présente convention
arbeidsovereenkomst die in dienst zijn op de datum van inwerkingtre- collective de travail qui sont en service à la date de l’entrée en vigueur
ding van deze collectieve arbeidsovereenkomst, en die het bedoelde de cette convention collective de travail, et qui n’ont pas encore obtenu
persoonscertificaat nog niet behaald hebben, dienen vóór 1 april 2023 le certificat de personne visé, doivent être inscrits avant le 1er avril 2023
ingeschreven te worden in een opleiding om dit persoonscertificaat te dans une formation afin d’obtenir ce certificat de personne, sinon ils
halen, zo niet gaan zij op dat ogenblik automatisch over naar passent automatiquement à ce moment à la catégorie II A.
categorie II A.
Gezien om te worden gevoegd bij het koninklijk besluit van Vu pour être annexé à l’arrêté royal du 14 octobre 2022.
14 oktober 2022.
De Minister van Werk, Le Ministre du Travail,
P.-Y. DERMAGNE P.-Y. DERMAGNE
*
FEDERALE OVERHEIDSDIENST WERKGELEGENHEID, SERVICE PUBLIC FEDERAL EMPLOI,
ARBEID EN SOCIAAL OVERLEG TRAVAIL ET CONCERTATION SOCIALE
[2022/205865] [2022/205865]
14 OKTOBER 2022. — Koninklijk besluit waarbij algemeen verbin- 14 OCTOBRE 2022. — Arrêté royal rendant obligatoire la convention
dend wordt verklaard de collectieve arbeidsovereenkomst van collective de travail du 26 janvier 2022, conclue au sein de la
26 januari 2022, gesloten in het Paritair Comité voor het bont en Commission paritaire de la fourrure et de la peau en poil, relative
kleinvel, betreffende het stelsel van werkloosheid met bedrijfstoe- au régime de chômage avec complément d’entreprise pour les
slag voor de werknemers met een lange loopbaan (1) travailleurs ayant une carrière longue (1)
```

### collective-agreements-act-1968 p-577d811dd337a771f8867700 (context by lk-3bbabe7a-08ea-4b73-8829-5e0525d80a25)

```text
Art. 31. De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald.
```

### collective-agreements-act-1968 p-0bdd4ed71d11f396d4bbc92d (cited by lk-3bbabe7a-08ea-4b73-8829-5e0525d80a25)

```text
Art. 32. Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken.
```

### collective-agreements-act-1968 p-6f9801d9ef90a1d85a94b6e4 (context by lk-3bbabe7a-08ea-4b73-8829-5e0525d80a25)

```text
Art. 33. Het koninklijk besluit tot algemeen verbindend verklaring van een overeenkomst voor bepaalde tijd houdt op uitwerking te hebben bij het verstrijken van die tijd.
Wanneer een overeenkomst voor onbepaalde tijd of voor bepaalde tijd met verlengingsbeding regelmatig wordt opgezegd, heft de Koning het besluit tot algemeen verbindend verklaring op met ingang van de datum waarop de overeenkomst een einde neemt.
```

### pc124-worker-categories-amendment-cao-binding-2022-10-14 p-5f9ca06baa38584ef901f81b (context by lk-3bbabe7a-08ea-4b73-8829-5e0525d80a25)

```text
FILIP, Koning der Belgen, PHILIPPE, Roi des Belges,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet. A tous, présents et à venir, Salut.
Gelet op de wet van 5 december 1968 betreffende de collectieve Vu la loi du 5 décembre 1968 sur les conventions collectives de travail
arbeidsovereenkomsten en de paritaire comités, inzonderheid op et les commissions paritaires, notamment l’article 28;
```

### wellbeing-at-work-code-2017 p-5ebf4230e5610c2c0e0eaf06 (context by lk-463f2473-456a-4bcd-aec2-3424e28af1d4)

```text
Art. VII.1-20. In isolatieafdelingen met pati�nten of dieren die besmet zijn of zouden zijn met biologische agentia van groep 3 of 4 moeten passende beheersingsmaatregelen uit bijlage VII.1-2, kolom A, worden gekozen om de kans op infectie tot een minimum te beperken.
```

### wellbeing-at-work-code-2017 p-0ecf1865ee92b2d5d6d85987 (cited by lk-463f2473-456a-4bcd-aec2-3424e28af1d4)

```text
Art. VII.1-21. In laboratoria, met inbegrip van diagnoselaboratoria, en verblijven voor proefdieren die opzettelijk zijn besmet met biologische agentia van de groepen 2, 3 of 4 dan wel dragers zijn of zouden zijn van die agentia, dienen de volgende maatregelen te worden getroffen:
1� op grond van de risicoanalyse moeten in overeenstemming met bijlage VII.1-2 maatregelen worden vastgesteld, nadat het voor de biologische agentia vereiste fysieke beheersingsniveau is vastgesteld op basis van de classificatie bedoeld in artikel VII.1-3.
Activiteiten waarbij wordt gewerkt met een biologisch agens mogen slechts worden uitgevoerd:
- voor een biologisch agens van groep 2, in werkzones met ten minste een beheersingsniveau 2;
- voor een biologisch agens van groep 3, in werkzones met ten minste een beheersingsniveau 3;
- voor een biologisch agens van groep 4, in werkzones met ten minste een beheersingsniveau 4.
Activiteiten waarbij wordt gewerkt met meerdere biologische agentia mogen slechts worden uitgevoerd in werkzones met ten minste een beheersingsniveau overeenstemmend met het biologisch agens van de hoogste groep;
2� in de laboratoria die werkzaamheden verrichten waarbij met biologische agentia van de groepen 2, 3 of 4 wordt gewerkt met het oog op onderzoek, ontwikkeling, onderwijs of diagnose, moeten in overeenstemming met bijlage VII.1-2, beheersingsmaatregelen vastgesteld worden, om de kans op infectie tot een minimum te beperken;
3� in de laboratoria waar wordt omgegaan met materialen waarvan het onzeker is of hierin voor de mens mogelijk ziekteverwekkende biologische agentia aanwezig zijn, maar die zich niet ten doel stellen om met die biologische agentia als zodanig te werken (dat wil zeggen deze te kweken of te concentreren), dient ten minste beheersingsniveau 2 in aanmerking te worden genomen. Indien nodig moet beheersingsniveau 3 of 4 gelden wanneer bekend is of vermoed wordt dat dit noodzakelijk is, tenzij de Minister, op advies van de algemene directie TWW, bepaalt in welke gevallen en onder welke voorwaarden een lager beheersingsniveau mag worden gebruikt.
```

### wellbeing-at-work-code-2017 p-44781ddc99bef33ea9477538 (context by lk-463f2473-456a-4bcd-aec2-3424e28af1d4)

```text
Art. VII.1-22. Wanneer industri�le proced�s biologische agentia van de groepen 2, 3 of 4 gebruiken, moeten de volgende maatregelen worden genomen:
1� uitgaande van de materi�le en procedurele maatregelen van bijlage VII.1-3 gelden de beginselen inzake niveau van beheersing uiteengezet in artikel VII.1-21, 1�, tweede lid ook voor industri�le proced�s;
2� op grond van de risicobeoordeling in verband met het gebruik van biologische agentia van de groepen 2, 3 of 4 kan de Minister op advies van de door hem als bevoegd beschouwde instanties beslissen tot passende maatregelen die moeten worden toegepast op het industri�le gebruik van die biologische agentia.
```

### wellbeing-at-work-code-2017 p-42d5e1f238306a45eb0e9092 (context by lk-463f2473-456a-4bcd-aec2-3424e28af1d4)

```text
Art. VI.4-24. [1 De onderneming wordt van de in artikel VI.4-23 bedoelde lijst geschrapt:
1� indien blijkt dat de onderneming niet meer voldoet aan de voorwaarden gesteld in artikel VI.4-21;
2� indien de onderneming de bepalingen van titel 3 en titel 4 van dit boek niet naleeft;
3� indien de onderneming gedurende een periode van twee jaar, te rekenen vanaf de opname in de lijst, geen sloop- of verwijderingswerkzaamheden door middel van de techniek van de eenvoudige handelingen heeft gemeld aan de algemene directie TWW overeenkomstig artikel VI.3-27;
4� indien de algemene directie TWW heeft vastgesteld dat de onderneming sloop- of verwijderingswerkzaamheden door middel van de techniek van de eenvoudige handelingen heeft uitgevoerd zonder de melding zoals bedoeld in artikel VI.3-27 te doen.
Alvorens de onderneming van de in artikel VI.4-23 bedoelde lijst wordt geschrapt, wordt zij in de gelegenheid gesteld toelichting te verschaffen.]1
----------
(1)<Ingevoegd bij KB 2025-12-19/29, art. 56, 033; Inwerkingtreding : 22-12-2025>
BOEK VII.- BIOLOGISCHE AGENTIA
TITEL 1.-. ALGEMENE BEPALINGEN
HOOFDSTUK I. - Toepassingsgebied en definities
```

### wellbeing-at-work-code-2017 p-5a8148887b3828d1b19372f6 (cited by lk-463f2473-456a-4bcd-aec2-3424e28af1d4)

```text
Art. VII.1-1. Deze titel is van toepassing op werkzaamheden waarbij werknemers ten gevolge van het werk worden of kunnen worden blootgesteld aan biologische agentia.
```

### wellbeing-at-work-code-2017 p-e06c189fdf9cfc2e351ba298 (context by lk-463f2473-456a-4bcd-aec2-3424e28af1d4)

```text
Art. VII.1-2. Voor de toepassing van deze titel wordt verstaan onder:
1� micro-organisme: een al dan niet cellulaire microbiologische entiteit, met het vermogen van replicatie of overdracht van genetisch materiaal;
2� celcultuur: het resultaat van het in vitro kweken van cellen afkomstig van meercellige organismen;
3� scherp medisch instrument: een voor de uitoefening van bepaalde medische handelingen benodigd voorwerp of instrument dat kan snijden of prikken en verwondingen en/of infecties kan veroorzaken. Een scherp medisch instrument wordt beschouwd als een arbeidsmiddel in de zin van boek IV, titel 2.
HOOFDSTUK II. - Risicoanalyse
```

### wellbeing-at-work-code-2017 p-3f3e8ac18137d616e24b1270 (context by lk-463f2473-456a-4bcd-aec2-3424e28af1d4)

```text
Art. VII.1-23. Alle onder de artikelen VII.1-21 en VII.1-22 vallende werkzaamheden waaromtrent nog geen definitieve beoordeling van een biologisch agens mogelijk is geweest, maar waarvoor wel aanwijzingen bestaan dat het voorgenomen gebruik ervan tot een ernstig risico voor de gezondheid van de werknemers kan leiden, mogen slechts worden uitgevoerd op arbeidsplaatsen met ten minste een beheersingsniveau 3.
```

### wellbeing-at-work-code-2017 p-b6c52ac87b1b2fb09b9e1124 (cited by lk-463f2473-456a-4bcd-aec2-3424e28af1d4)

```text
Art. VII.1-24. Ingeval een stam verzwakt is of bekende virulentiegenen heeft verloren, zijn de uit de classificatie van de hoofdstam voortvloeiende beheersingsmaatregelen mogelijkerwijs niet noodzakelijk, afhankelijk van een nadere risicobeoordeling op de arbeidsplaats. Dit is het geval wanneer een dergelijke stam gebruikt wordt als een product of deel van een product voor profylactische of therapeutische doeleinden.
HOOFDSTUK VI. - Bijzondere bepalingen betreffende het gebruik van scherpe medische instrumenten in de ziekenhuis- en gezondheidszorgsector
Afdeling 1.-. Toepassingsgebied
```

### wellbeing-at-work-code-2017 p-91f31a1292ea3033c10b6e28 (context by lk-463f2473-456a-4bcd-aec2-3424e28af1d4)

```text
Art. VII.1-25. � 1. Dit hoofdstuk is van toepassing op de werkgevers die instaan voor het beheer, de organisatie en de verstrekking van gezondheidszorg en rechtstreeks daarmee samenhangende diensten of werkzaamheden, evenals op de werknemers die ze tewerkstellen.
� 2. In toepassing van artikel 9, � 1 van de wet is de werkgever, indien in zijn inrichting werkzaamheden worden uitgevoerd door aannemers en, in voorkomend geval, onderaannemers wiens werknemers worden blootgesteld aan het risico verwond en/of ge�nfecteerd te raken door een scherp medisch instrument tijdens de uitvoering van hun werk, ertoe gehouden:
1� informatie te verstrekken aan deze aannemers over de risico's van scherpe medische instrumenten en over de te nemen preventiemaatregelen bedoeld in de afdelingen 2 tot 4;
2� zich ervan te vergewissen dat deze werknemers van de aannemers en onderaannemers, de nodige opleiding en instructies in verband met scherpe medische instrumenten en de te nemen preventiemaatregelen hebben ontvangen;
3� de risico's van scherpe medische instrumenten en de te nemen preventiemaatregelen toe te lichten tijdens het aan zijn inrichting specifiek onthaal;
4� ervoor te zorgen dat deze aannemers de maatregelen inzake de preventie van verwonding en/of infectie door een scherp medisch instrument naleven.
Afdeling 2.-. Risicoanalyse en preventiemaatregelen
```

### nar-cao-108-temporary-work-coordinated p-9d414fa2ec0ba5d065f66d2d (context by lk-5120b853-166f-4dfb-95dc-ae10fa0ea05e)

```text
Artikel 40
De ondertekenende organisaties verbinden er zich toe het gebruik van opeenvolgende dagcontracten voor uit-
zendarbeid om de twee jaar te evalueren.
3
Aldus gewijzigd door de collectieve arbeidsovereenkomst nr. 108/2 van 24 juli 2018 (artikel 3).
4
Opgeheven door de collectieve arbeidsovereenkomst nr. 108/2 van 24 juli 2018 (artikel 3).
5
Tekst van § 3 is § 2 geworden door de collectieve arbeidsovereenkomst nr. 108/2 van 24 juli 2018 (artikel 3).
cao 108/19. 24.07.2018
[Deze evaluatie gebeurt op basis van onder meer de trimestriële schriftelijke rapportering van de RSZ-gegevens
aan de Nationale Arbeidsraad.]6
HOOFDSTUK VII - ARBEIDSOVEREENKOMST VOOR ONBEPAALDE TIJD
```

### nar-cao-108-temporary-work-coordinated p-a533d12b2cc87b0e69fa385a (cited by lk-5120b853-166f-4dfb-95dc-ae10fa0ea05e)

```text
Artikel 41
De arbeidsovereenkomst tussen het uitzendbureau en de uitzendkracht is beëindigd en die werknemer en de ge-
bruiker zijn verbonden door een arbeidsovereenkomst voor onbepaalde tijd in de navolgende gevallen :
- indien de gebruiker in strijd met de bepalingen van de artikelen 4 en 8 een uitzendkracht tewerkstelt of blijft
tewerkstellen om een werknemer wiens arbeidsovereenkomst werd beëindigd te vervangen;
- indien de gebruiker in strijd met de bepalingen van de artikelen 5, 10 en 11, § 2 een uitzendkracht tewerkstelt of
blijft tewerkstellen bij tijdelijke vermeerdering van werk;
- indien de gebruiker een uitzendkracht blijft tewerkstellen nadat het uitzendbureau kennis heeft gegeven van zijn
beslissing die werknemer, met toepassing van artikel 19, terug te trekken bij staking of lock-out;
- indien de gebruiker in strijd met de artikelen 26 en 27 een uitzendkracht tewerkstelt of blijft tewerkstellen in
het kader van het motief instroom;
- indien de gebruiker in strijd met de bepalingen van artikel 21 van de wet van 24 juli 1987 betreffende de tijde-
lijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van gebruikers een
uitzendkracht die hem ter beschikking is gesteld door een uitzendbureau tewerkstelt zonder dat er een arbeids-
overeenkomst is gesloten en/of met het oog op het verrichten van een andere dan de bij artikel 1 van de ge-
noemde wet en deze collectieve arbeidsovereenkomst bedoelde of toegelaten tijdelijke arbeid;
- indien de gebruiker een uitzendkracht tewerkstelt in strijd met de bepalingen van artikel 23 van de wet van 24
juli 1987 betreffende de tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten
behoeve van gebruikers.
HOOFDSTUK VIII - OPHEFFINGSBEPALINGEN
```

### nar-cao-108-temporary-work-coordinated p-79067585ff06d18e2dad1ae9 (context by lk-5120b853-166f-4dfb-95dc-ae10fa0ea05e)

```text
Artikel 42
```

### nar-cao-table-2026-04 p-e9b29f8ab1f67c39c515832d (context by lk-5120b853-166f-4dfb-95dc-ae10fa0ea05e)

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

### nar-cao-table-2026-04 p-6e9be9126afa307334abd45a (cited by lk-5120b853-166f-4dfb-95dc-ae10fa0ea05e)

```text
nachtarbeid hebben verricht of tewerkgesteld zijn in het
bouwbedrijf en arbeidsongeschikt zijn
107 28.03.2013 Cao betreffende het kliksysteem voor het behoud van de 10.04.2013 Algemeen verbindend verklaard bij KB van 7
aanvullende vergoeding in het kader van bepaalde stelsels van november 2013 (BS van 21 november 2013)
werkloosheid met bedrijfstoeslag
108 16.07.2013 Cao betreffende de tijdelijke arbeid en de uitzendarbeid 25.07.2013 Algemeen verbindend verklaard bij KB van 26
januari 2014 (BS van 10 februari 2014)
108/2 24.07.2018 Cao tot aanpassing van de cao nr. 108 van 16 juli 2013 betreffende 07.11.2018 Algemeen verbindend verklaard bij KB van 20
de tijdelijke arbeid en de uitzendarbeid januari 2019 (BS van 4 februari 2019)
108/3 29.11.2022 Cao tot wijziging van de cao nr. 108 van 16 juli 2013 betreffende 22.12.2022 Algemeen verbindend verklaard bij KB van 15
de tijdelijke arbeid en de uitzendarbeid januari 2023 (BS van 27 maart 2023)
109 12.02.2014 Cao betreffende de motivering van het ontslag 18.02.2014 Algemeen verbindend verklaard bij KB van 9
maart 2014 (BS van 20 maart 2014)
110 12.02.2014 Cao betreffende de techniek voor de omrekening van het "gezond- 18.02.2014 Algemeen verbindend verklaard bij KB van 9
heidsindexcijfer" (basis 2004 = 100) naar het "gezondheidsindex- maart 2014 (BS van 20 maart 2014)
cijfer" (basis 2013 = 100) in de collectieve arbeidsovereenkomsten
51.
Nr. Datum van ONDERWERP Datum van Eventuele algemeenverbindendverklaring
de cao registratie bij koninklijk besluit
111 27.04.2015 Cao tot vaststelling, voor 2015 en 2016, van de voorwaarden voor 19.05.2015 Algemeen verbindend verklaard bij KB van 19
```

### nar-cao-table-2026-04 p-b237403bf7baf1a15f91e78d (context by lk-5120b853-166f-4dfb-95dc-ae10fa0ea05e)

```text
de toekenning van een bedrijfstoeslag in het kader van het stelsel juni 2015 (BS van 15 juli 2015)
van werkloosheid met bedrijfstoeslag voor sommige oudere
werknemers die worden ontslagen en die 20 jaar hebben gewerkt in
een regeling van nachtarbeid, die hebben gewerkt in een zwaar
beroep of die hebben gewerkt in het bouwbedrijf en arbeids-
ongeschikt zijn
112 27.04.2015 Cao tot vaststelling op interprofessioneel niveau, voor 2015 en 19.05.2015 Algemeen verbindend verklaard bij KB van 19
2016, van de leeftijd vanaf welke een stelsel van werkloosheid met juni 2015 (BS van 15 juli 2015)
bedrijfstoeslag kan worden toegekend aan sommige oudere
werknemers die worden ontslagen en die 20 jaar hebben gewerkt in
een regeling van nachtarbeid, die hebben gewerkt in een zwaar
beroep of die hebben gewerkt in het bouwbedrijf en
arbeidsongeschikt zijn
113 27.04.2015 Cao tot vaststelling op interprofessioneel niveau, voor 2015-2016, 19.05.2015 Algemeen verbindend verklaard bij KB van 19
van de leeftijd vanaf welke een stelsel van werkloosheid met juni 2015 (BS van 15 juli 2015)
bedrijfstoeslag kan worden toegekend aan sommige oudere
werknemers in een zwaar beroep die worden ontslagen
114 27.04.2015 Cao tot vaststelling van de voorwaarden voor de toekenning van 19.05.2015 Algemeen verbindend verklaard bij KB van 19
een bedrijfstoeslag in het kader van de werkloosheid met juni 2015 (BS van 15 juli 2015)
bedrijfstoeslag voor sommige oudere mindervalide werknemers en
```

### nar-cao-108-temporary-work-coordinated p-a8c3897d91738003654b3b5e (context by lk-5120b853-166f-4dfb-95dc-ae10fa0ea05e)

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

### nar-cao-108-temporary-work-coordinated p-0a3fe81f43e9b68c13499ae7 (cited by lk-5120b853-166f-4dfb-95dc-ae10fa0ea05e)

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

### nar-cao-108-temporary-work-coordinated p-9c46e56f355fb9393d9ec7d1 (context by lk-5120b853-166f-4dfb-95dc-ae10fa0ea05e)

```text
Artikel 1, § 1 Artikel 2, § 5 I.A cao nr. 36 (opschrift) ; artikel 1
cao nr. 58 ; nieuwe bepaling
```

### wage-protection-act-1965 p-90e60a778c8216a697caccd1 (context by lk-549362eb-1ca2-47ed-9b0a-dd4be7848b09)

```text
Art. 4. Het loon in geld moet worden uitbetaald in munt die wettelijk gangbaar is in België, wanneer de werknemer er zijn activiteit uitoefent.
Wanneer deze activiteit wordt uitgeoefend in het buitenland, moet het loon in geld, op verzoek van de werknemer, geheel of gedeeltelijk worden uitbetaald, hetzij in munt die wettelijk gangbaar is in België, hetzij in munt die wettelijk gangbaar is in het land waar de werknemer zijn activiteit uitoefent.
De werkgever dient ervoor te waken dat de wisselwaarborg die hij verkrijgt voor zijn bestelling of aanbesteding, uitgebreid wordt tot het loon van de werknemer.
```

### wage-protection-act-1965 p-1c4839a7bdee55a6279a9b36 (cited by lk-549362eb-1ca2-47ed-9b0a-dd4be7848b09)

```text
Art. 5.<W 1985-06-27/32, art. 1, 003> § 1. [2 Het loon wordt in giraal geld betaald. Het loon kan evenwel van hand tot hand worden uitbetaald, voor zover deze modaliteit is bepaald bij een in een paritair orgaan gesloten collectieve arbeidsovereenkomst, of door een impliciet akkoord of een gebruik in de sector.]2
[3 De Koning bepaalt de procedure en de nadere regels voor de vaststelling en de bekendmaking van een akkoord of een gebruik inzake de uitbetaling van het loon van hand tot hand in de sector.]3
(Indien de uitbetaling van het loon van hand tot hand gebeurt, moet de werkgever een kwitantie van deze uitbetaling aan de werknemer ter ondertekening voorleggen.) <W 1992-06-26/30, art. 110, 007; Inwerkingtreding : 10-07-1992>
§ 2. [2 ...]2
§ 3. [2 ...]2
§ 4. [2 ...]2
[1 § 4/1. Als de werknemer een illegaal verblijvende onderdaan van een derde land is, bedoeld in de wet van 11 februari 2013 tot vaststelling van sancties en maatregelen voor werkgevers van illegaal verblijvende onderdanen van derde landen en zijn postadres en gegevens betreffende zijn bank- of postchequerekening zijn onbekend voor de werkgever, maakt laatstgenoemde, door middel van een overschrijving, het loon dat hij nog niet heeft betaald, over op de postcheque-rekening van de Deposito- en Consignatiekas.]1
De post- of banktaks mag niet worden afgetrokken van het loon.
§ 5. Bij uitbetaling in giraal geld stelt de Koning de toegelaten uitbetalingswijzen vast alsmede het ogenblik vanaf wanneer het loon geacht wordt te zijn uitbetaald aan de werknemer.
§ 6. Wanneer het loon van de werknemer of zijn bank- of postcheckrekening waarop zijn loon wordt gestort het voorwerp uitmaakt van beslag of overdracht, gebeurt de uitbetaling van het gedeelte van het loon dat niet voor overdracht of beslag vatbaar is (op verzoek van de werknemer) van hand tot hand, door middel van een [4 circulaire cheque]4 of volgens een andere wijze van betaling die door de Koning wordt bepaald. <W 2005-12-27/31, art. 8, 016; Inwerkingtreding : 01-01-2007>
Na het advies van de Nationale Arbeidsraad te hebben ingewonnen, stelt de Koning de procedure vast waarmee de werkgever van de overdracht van of het beslag op de rekening van de werknemer in kennis wordt gesteld.
----------
(1)<W 2013-02-11/13, art. 11, 023; Inwerkingtreding : 04-03-2013>
(2)<W 2015-08-23/23, art. 2, 025; Inwerkingtreding : 01-10-2016; zie ook overgangsbepalingen in art. 4>
(3)<W 2015-08-23/23, art. 2, 025; Inwerkingtreding : 01-10-2015>
(4)<W 2026-04-02/04, art. 9, 037; Inwerkingtreding : 01-01-2026>
```

### wage-protection-act-1965 p-3df9d7196edbf56881f4aee1 (context by lk-549362eb-1ca2-47ed-9b0a-dd4be7848b09)

```text
Art. 6. § 1. Een gedeelte van het loon mag in natura worden uitbetaald, wanneer deze wijze van betaling gebruikelijk of wenselijk is wegens de aard van de betrokken bedrijfstak of het betrokken beroep.
Dit gedeelte wordt schriftelijk geschat en ter kennis van de werknemer gebracht bij zijn indienstneming.
Het mag een vijfde van het totale bruto-loon niet overschrijden.
Het mag twee vijfde niet overschrijden, wanneer de werkgever een huis of een appartement ter beschikking van de werknemer stelt.
Het mag de helft niet overschrijden wanneer het de volgende werknemers betreft, die volledig bij de werkgever gehuisvest en gevoed worden:
1° het huispersoneel;
2° de huisbewaarders;
3° de leerlingen of de stagiairs.
§ 2. Als loon in natura mogen alleen worden verstrekt:
1° huisvesting;
2° gas, elektriciteit, water, verwarming en brandstof;
3° het genot van een grond;
4° voedsel gebruikt op de plaats waar de arbeid wordt verricht;
5° gereedschap, dienst- of werkkleding en het onderhoud ervan, voor zover de werkgever krachtens een wets- of reglementsbepaling niet verplicht is die te verstrekken of te onderhouden:
6° het voor de arbeid nodige materieel of materiaal dat ten laste van de werknemer is overeenkomstig zijn dienstbetrekking of het gebruik.
Het loon in natura mag geen sterke drank en geen voor de gezondheid van de werknemer en zijn gezin schadelijke produkten omvatten.
§ 3. Bij de betaling in natura mag de werkgever geen winst nastreven.
De voordelen genoemd in § 2, 2°, 5° en 6°, moeten worden geraamd tegen de kostprijs, die in geen geval meer dan de normale handelswaarde mag bedragen.
De waarde van de voeding alsook van de huisvesting behalve die waarvan sprake in § 1, vierde lid, moet forfaitair worden geraamd op de bedragen, bepaald voor de berekening van de bijdragen voor de sociale zekerheid. In dat geval is de levering van elektriciteit, verwarming en water begrepen in de forfaitaire raming.
Behalve voor de in het vorige lid bedoelde voeding en huisvesting, is het bewijs dat het bepaalde in deze paragraaf in acht is genomen, ten laste van de werkgever.
```

### scriptural-wage-payment-royal-decree-1986-03-05 p-904828c5f2299f8b4c74bf22 (context by lk-549362eb-1ca2-47ed-9b0a-dd4be7848b09)

```text
Tekst
```

### scriptural-wage-payment-royal-decree-1986-03-05 p-95c9d2c4246e69f302e6fbd9 (cited by lk-549362eb-1ca2-47ed-9b0a-dd4be7848b09)

```text
Artikel 1.§ 1. De betaling van het loon in giraal geld geschiedt uitsluitend door middel van :
1° [1 ...]1;
2° een circulaire check of
3° een overschrijving op een bank- of postcheckrekening.
§ 2. Bij betaling van het loon in giraal geld heeft de werknemer in ieder geval het recht te kiezen voor een betaling door middel van [1 ...]1 een circulaire check, eerder dan door middel van een overschrijving op een bank- of postcheckrekening.
----------
(1)<KB 2026-11-19/02, art. 10, 003; Inwerkingtreding : 26-11-2026>
```

### scriptural-wage-payment-royal-decree-1986-03-05 p-08d687e7c48e9bba1e238134 (context by lk-549362eb-1ca2-47ed-9b0a-dd4be7848b09)

```text
Art. 2.Bij betaling van het loon op één van de in artikel 1 vermelde uitbetalingswijzen, wordt het loon geacht aan de werknemer uitbetaald te zijn :
1° [2 ...]2;
2° de dag waarop de bankrekening of de postcheckrekening van de werknemer gecrediteerd is;
3° de derde werkdag volgend op de datum die op de circulaire check is vermeld wanneer hij per post aan de werknemer wordt gezonden;
4° de eerste werkdag volgend op de datum waarop de circulaire check aan de werknemer is overhandigd;
[15° de dag waarop de postchequerekening van de Deposito- en Consignatiekas gecrediteerd is, wanneer het een betaling betreft ten aanzien van een werknemer zoals bedoeld in artikel 5, § 4/1 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers.]1
----------
(1)<KB 2013-04-23/06, art. 1, 002; Inwerkingtreding : 04-03-2013>
(2)<KB 2026-11-19/02, art. 11, 003; Inwerkingtreding : 26-11-2026>
```

### flemish-single-desk-premiums-decree-2022-02-04 p-8486f8462bd69beb9967c27f (context by lk-6151b72a-c291-41ba-99b0-febad2804ce7)

```text
6) hoger dan 100 kW: 17.400 euro + 60 euro * (vermogen-100) met een maximum van 23.500 euro
";
2° in het vierde lid wordt de zinsnede "of een lucht-waterwarmtepomp" vervangen door de zinsnede ", een lucht-waterwarmtepomp of een hybride lucht-waterwarmtepomp".]1
----------
(1)<BVR 2022-05-20/19, art. 21, 002; Inwerkingtreding : 01-07-2022>
```

### flemish-single-desk-premiums-decree-2022-02-04 p-6ce5dd2390983c235d4ca200 (cited by lk-6151b72a-c291-41ba-99b0-febad2804ce7; excerpt; retrieve the complete passage with source.passages)

```text
Art. 22. In titel VI, hoofdstuk IV, afdeling I, onderafdeling 1, van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 23 september 2011 en het laatst gewijzigd bij het besluit van 9 juli 2021, wordt een artikel 6.4.1/5/2 ingevoegd, dat luidt als volgt:
"Art. 6.4.1/5/2. § 1. Elke elektriciteitsdistributienetbeheerder verleent aan investeerders in andere gebouwen dan woningen, wooneenheden of woongebouwen in het Vlaamse Gewest die aangesloten zijn op het elektriciteitsdistributienet en op de aanvraagdatum minstens 15 jaar oud zijn, een premie van maximaal 20.000 euro voor de energiezuinige aanpassing van de binnenverlichting, uitgevoerd door een aannemer.
De minister kan nadere regels bepalen en technische vereisten vastleggen waaraan de werkzaamheden, producten en installaties, vermeld in het eerste lid, of de uitvoerders respectievelijk aannemers van die werkzaamheden, producten en installaties moeten voldoen om in aanmerking te komen voor de premie voor de energiezuinige aanpassing van de binnenverlichting. De minister stelt de hoogte van de premie vast aan de hand van de technische prestaties en het geïnstalleerde vermogen van de installatie.
De ouderdom van het gebouw wordt gecontroleerd aan de hand van de aansluitingsdatum op het elektriciteitsdistributienet of op basis van de meest recente gegevens van de Federale Overheidsdienst Financiën. Bij betwisting geldt de oudste van de twee data.
§ 2. Elke elektriciteitsdistributienetbeheerder verleent aan investeerders in andere gebouwen dan woningen, wooneenheden of woongebouwen in het Vlaamse Gewest die op datum van de premieaanvraag minstens 5 jaar oud zijn, een premie als een uitgevoerde energiestudie of energieaudit aantoont dat een investering in het gebouw een belangrijke energiebesparing oplevert in vergelijking met de bestaande situatie en als die investering ook daadwerkelijk is uitgevoerd.
De premie bedraagt 0,035 euro per bespaarde kWh primaire energie, zoals berekend in de energiestudie of energieaudit, tot maximaal 25.000 euro per project en per jaar, als de terugverdientermijn van de investering langer is dan twee jaar. In geval van nieuwe installaties of uitbreidingen worden alleen de meerkosten en de meerbesparing ten opzichte van de standaardinvestering in rekening gebracht. De elektriciteitsdistributienetbeheerder voert een administratieve controle uit op de energiestudies of de energieaudits die bij een premieaanvraag zijn gevoegd. Het VEKA voert steekproefsgewijs inhoudelijke en technische controles uit op de energiestudies of de energieaudits die bij een premieaanvraag zijn gevoegd. De elektriciteitsdistributienetbeheerder houdt bij het verdere 
[... 5788 characters after]
```

### flemish-single-desk-premiums-decree-2022-02-04 p-1a60af34109104b553abeeed (context by lk-6151b72a-c291-41ba-99b0-febad2804ce7)

```text
1° het ingevulde aanvraagformulier met minstens de volgende vermeldingen:
a) het aantal nieuw geplaatste fotovoltaïsche zonnepanelen;
b) de oppervlakte per nieuw geplaatst fotovoltaïsch zonnepaneel;
c) het g-nummer dat door de elektriciteitsdistributienetbeheerder toegekend wordt aan de fotovoltaïsche installatie bij aanmelding;
d) een verklaring dat de fotovoltaïsche zonnepanelen werden geplaatst op het dak van een gebouw op de eigen site;
e) een verklaring dat de persoon die de kwaliteitsvolle uitvoering van de plaatsing van de fotovoltaïsche zonnepanelen valideert, beschikt over een certificaat van bekwaamheid, vermeld in artikel 8.5.1, § 1, 1°, alsook het certificeringsnummer van deze persoon;
2° de door de aannemer ingevulde en ondertekende attesten en de facturen die samen met het aanvraagformulier meegeleverd worden en die betrekking hebben op de verwijdering van de volledige asbesthoudende dakbedekking of het volledige asbesthoudend onderdak en de afvoer van het asbesthoudend materiaal, die samen minstens volgende vermeldingen bevatten:
a) de kostprijs van de verwijdering van de volledige asbesthoudende dakbedekking of het volledige asbesthoudend onderdak;
b) de kostprijs van de afvoer van het asbesthoudend materiaal;
c) de asbesthoudende dak- of onderdakoppervlakte in vierkante meter per type asbesthoudend materiaal (asbestcement onderdak, dakleien, golfplaten) dat werd verwijderd;
d) de datum van aangifte gevaarlijke werken 30bis bij de Sociale Zekerheid of de datum van melding van de uitvoering van de asbestverwijdering bij de FOD Werkgelegenheid, Arbeid en Sociaal Overleg, conform de bepalingen in de Codex over het welzijn op het werk;
e) een verklaring dat het asbest volledig werd verwijderd van het dak of onderdak;
f) een verklaring dat het volledige asbesthoudende dakdeel werd vernieuwd;
g) een verklaring dat de verwijdering van de volledige asbesthoudende dakbedekking of het volledige asbesthoudend onderdak betrekking heeft op een niet-verwarmd gebouw, dat geen woning, wooneenheid of woongebouw is;
h) een verklaring dat de persoon die de asbestverwijdering uitvoerde, beschikt over een geldig attest eenvoudige handelingen conform de bepalingen in de Codex over het welzijn op het werk op het moment van uitvoering van de werken;
i) een verklaring dat de uitvoerende werknemers of de zelfstandige aannemer het asbest verwijderde volgens de code van goede praktijk van OVAM "Veilig werken met asbestdaken en -gevels" ofwel de vermelding dat de aannemer lid is van het `Asbestcharter voor dakaannemers'.
In afwijking van het achtste lid, 2°, moeten investeerders die deelnemen aan een sectorprotocol asbestafbouwbeleid waar de aanbesteding voor de afvoer van het asbesthoudend materiaal mee deel van uitmaakt, geen factuur voorleggen voor wat betreft de afvoer van het asbesthoudend materiaal.
Per gebouw, vermeld in het eerste lid, kan maar één premie voor de gelijktijdige asbestverwijdering en plaatsing van een fotovoltaïsche installatie worden toegekend.
§ 4. De beheerder van het plaatselijk vervoernet van elektriciteit verleent aan investeerders in andere gebouwen dan woningen, wooneenheden, woongebouwen of collectieve woongebouwen die zijn aangesloten op het plaatselijk vervoernet van elektriciteit of die aangesloten zijn op gesloten distributienetten die gekoppeld zijn aan zijn plaatselijk vervoernet van elektriciteit, investeringssteun voor energiebesparende werkzaamheden in de gebouwen in kwestie, als die gebouwen in het Vlaamse Gewest liggen.
De investeringssteun kan alleen worden toegekend als een uitgevoerde energiestudie of energieaudit aantoont dat een investering in het gebouw een belangrijke energiebesparing oplevert in vergelijking met de bestaande situatie, als de investering een terugverdientermijn heeft die langer is dan twee jaar en als de investering ook daadwerkelijk is uitgevoerd.
```

### flemish-energy-decree-2010 p-5f2f75c60ef4b257fa83f0a1 (context by lk-6151b72a-c291-41ba-99b0-febad2804ce7)

```text
...
```

### flemish-energy-decree-2010 p-00af2ccf78e3347a516ed916 (cited by lk-6151b72a-c291-41ba-99b0-febad2804ce7)

```text
§ 1. Elke elektriciteitsdistributienetbeheerder verleent aan investeerders in andere gebouwen dan woningen, wooneenheden of woongebouwen in het Vlaamse Gewest die aangesloten zijn op het elektriciteitsdistributienet en op de aanvraagdatum minstens 15 jaar oud zijn, een premie van maximaal 20.000 euro voor de energiezuinige aanpassing van de binnenverlichting, uitgevoerd door een aannemer.
De minister kan nadere regels bepalen en technische vereisten vastleggen waaraan de werkzaamheden, producten en installaties, vermeld in het eerste lid, of de uitvoerders respectievelijk aannemers van die werkzaamheden, producten en installaties moeten voldoen om in aanmerking te komen voor de premie voor de energiezuinige aanpassing van de binnenverlichting. De minister stelt de hoogte van de premie vast aan de hand van de technische prestaties en het geïnstalleerde vermogen van de installatie.
De ouderdom van het gebouw wordt gecontroleerd aan de hand van de aansluitingsdatum op het elektriciteitsdistributienet of op basis van de meest recente gegevens van de Federale Overheidsdienst Financiën. Bij betwisting geldt de oudste
van de twee data.
```

### flemish-energy-decree-2010 p-1a0a3b769c70f93de90eae32 (context by lk-6151b72a-c291-41ba-99b0-febad2804ce7)

```text
§ 2. Elke elektriciteitsdistributienetbeheerder verleent aan investeerders in andere gebouwen dan woningen, wooneenheden of woongebouwen in het Vlaamse Gewest die op datum van de premie-activatie als vermeld in het tweede lid, minstens 5 jaar oud zijn, een premie als een uitgevoerde energiestudie of energieaudit aantoont dat een investering in het gebouw een belangrijke energiebesparing oplevert in vergelijking met de bestaande situatie en als die investering ook daadwerkelijk is uitgevoerd.
De premie, vermeld in het eerste lid, wordt geactiveerd zodra de investeerder de aanvraag indient en voordat de investering, vermeld in het eerste lid, is uitgevoerd. Om in aanmerking te komen voor de premie, moet de investeerder bij de activatie van de premie een uitgevoerde energiestudie of energieaudit voorleggen. De elektriciteitsdistributienetbeheerder kan een administratieve controle uitvoeren op de energiestudies of de energieaudits die bij een premie-activatie zijn gevoegd. Het VEKA voert na de premie-activatie inhoudelijke en technische controles uit op de premievoorwaarden en op de energiestudies of de energieaudits die bij de premie-activatie zijn gevoegd. Het VEKA beslist, na ontvangst van het ontvankelijke aanvraagdossier, of de investeerder in aanmerking kan komen voor de premie en brengt de aanvrager hiervan op de hoogte.
De aanvraag tot uitbetaling van de premie wordt ingediend nadat de investering is uitgevoerd. Bij de aanvraag tot uitbetaling van de premie worden facturen als bewijs van uitvoering van de investering door de aanvrager ingediend. Enkel investeringen die volledig worden uitgevoerd na de datum van de goedkeuring van de premie-activatie door het VEKA komen in aanmerking voor een definitieve toekenning van de premie. Investeringen in warmte-krachtkoppeling komen niet in aanmerking.
De premie, vermeld in het eerste lid, wordt berekend als een percentage van de meerkosten van de investering ten opzichte van de standaardinvestering. Bij een vervangingsinvestering wordt het louter vervangen van de bestaande situatie gezien als de standaardinvestering, en bedragen de meerkosten de extra kosten die gemaakt worden om meer energiebesparing te realiseren of energie-efficiëntie te verhogen ten opzichte van een standaard vervanging. Bij een nieuwe installatie wordt de volledige investering beschouwd als meerkosten. De premie, vermeld in het eerste lid, is afhankelijk van de berekende interne rentevoet van de maatregel in de energiestudie of energieaudit. Het steunpercentage bedraagt (13 - IRR) * 20 % van de meerkost van de investering, waar 0% steun wordt gegeven bij een investering met een IRR van 13% of hoger en maximaal 60% steun wordt gegeven bij een IRR van 10% of lager. De premie, vermeld in het eerste lid, bedraagt maximaal 100.000 euro per investering met een maximaal cumulatief plafond van 100.000 euro voor drie opeenvolgende belastingjaren per eindafnemer. Als na controle blijkt dat de IRR of de meerkosten verkeerd zijn berekend in de energiestudie of in de energieaudit, wordt de steun berekend op basis van de gecorrigeerde IRR of de meerkosten. Als na controle blijkt dat de interne rentevoet groter is dan of gelijk is aan 13%, wordt de premie tot 0 euro teruggebracht. De tijd tussen de goedkeuring van de premie-activatie door het VEKA en de aanvraag tot uitbetaling van de premie mag maximaal twee jaar bedragen. Bij een langere tijd tussen de goedkeuring van de premie-activatie door het VEKAen de aanvraag tot uitbetaling van de premie wordt de premie tot nul euro teruggebracht.
Het VEKA kan nadere regels vastleggen over de manier waarop de interne rentevoet en de finale energiebesparing in de energiestudie of energieaudit moeten worden berekend.
De minister kan nadere regels bepalen en technische vereisten vastleggen waaraan de werkzaamheden, producten en installaties of de uitvoerders respectievelijk plaatsers van die werkzaamheden, producten en installaties moeten voldoen om in aanmerking te komen voor de investeringssteun.
De premie kan niet worden toegekend voor de maatregelen, vermeld in artikel 6.4.1/5, artikel 6.4.1/5/1 en artikel 6.4.1/5/2, § 1, en kan niet worden gecumuleerd met andere premies of groenestroomcertificaten of warmtekrachtcertificaten van de Vlaamse overheid voor dezelfde investering. Cumulatie met waarborgen die verleend zijn door de Vlaamse overheid, of ecologiesteun voor dezelfde investering is wel toegelaten.
```

### flemish-energy-climate-amending-decree-2026-05-29 p-0360603777c6b42f29da643f (context by lk-6151b72a-c291-41ba-99b0-febad2804ce7)

```text
Art. 16. In artikel 5.7.1, eerste lid, 1°, o) van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 4 februari 2022, worden de woorden "professioneel invorderingsbureau" vervangen door de zinsnede "onderneming die voor rekening van de leverancier onbetaalde schulden minnelijk zal invorderen of die tegen betaling overgenomen schuldvorderingen minnelijk zal invorderen, in het kader van de toepassing van artikel XIX.20, § 1 van het Wetboek van economisch recht".
```

### flemish-energy-climate-amending-decree-2026-05-29 p-7369de9097f82bead196f68d (cited by lk-6151b72a-c291-41ba-99b0-febad2804ce7)

```text
Art. 17. In artikel 6.4.1/5/2 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 4 februari 2022 en het laatst gewijzigd bij het besluit van de Vlaamse Regering van 12 december 2025 worden de volgende wijzigingen aangebracht:
1° paragraaf 1 wordt opgeheven;
2° paragraaf 2 wordt opgeheven;
3° paragraaf 4 wordt opgeheven;
4° in paragraaf 5, eerste lid wordt de zin "De premie vermeld in paragraaf 1, wordt altijd begrensd tot maximum 40% van de in aanmerking komende investeringskosten, exclusief btw." opgeheven;
5° in paragraaf 5, eerste lid wordt de zinsnede "2," opgeheven;
6° in paragraaf 5, eerste lid wordt de zinsnede "en 4," opgeheven;
7° in paragraaf 5, worden het tweede lid tot en met het derde lid opgeheven;
8° in paragraaf 6 wordt de zinsnede "1, 2," opgeheven;
9° in paragraaf 6 wordt de zinsnede "en 4" opgeheven.
```

### flemish-energy-climate-amending-decree-2026-05-29 p-cb907779d5159db7e3920032 (context by lk-6151b72a-c291-41ba-99b0-febad2804ce7)

```text
Art. 18. In artikel 6.4.1/6, § 5, eerste lid van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 4 februari 2022, wordt de zinsnede "6.4.1/5/2, § 1," vervangen door de zinsnede "6.4.1/5/1,".
```

### flemish-energy-climate-amending-decree-2026-05-29 p-46045bb50572ae134e67d5df (context by lk-6151b72a-c291-41ba-99b0-febad2804ce7)

```text
Artikel 35 en 53 zijn uitsluitend van toepassing op alle EPB-dossiers waarvoor op de datum van inwerkingtreding van artikel 53 de definitieve EPB-aangifte nog niet werd ingediend.
```

### flemish-energy-climate-amending-decree-2026-05-29 p-af3bdf0dcf39ffa497ece9d5 (cited by lk-6151b72a-c291-41ba-99b0-febad2804ce7)

```text
Art. 69. Artikel 48 treedt in werking op de dag van de bekendmaking ervan in het Belgisch Staatsblad.
Artikelen 31 en 42 treden in werking op 1 juli 2026.
Artikelen 43 tot en met 47 treden in werking op 1 september 2026.
Artikelen 17, 18 en 26 treden in werking op 1 januari 2027.
```

### flemish-energy-climate-amending-decree-2026-05-29 p-737d3511083b71c08399e922 (context by lk-6151b72a-c291-41ba-99b0-febad2804ce7)

```text
Art. 70. De Vlaamse minister, bevoegd voor de energie, en de Vlaamse minister, bevoegd voor het klimaat, zijn, ieder wat de eigen bevoegdheid betreft, belast met de uitvoering van dit besluit.
Brussel, 29 mei 2026.
De minister-president van de Vlaamse Regering,
M. DIEPENDAELE
De Vlaamse minister van Wonen, Energie en Klimaat, Toerisme en Jeugd,
H. BONTE
```

### flemish-energy-climate-amending-decree-2026-05-29 p-d4008760a7613849a8f92e98 (context by lk-6151b72a-c291-41ba-99b0-febad2804ce7)

```text
Art. 65. Artikel 36 van het decreet van 27 februari 2026 houdende diverse bepalingen inzake energie en klimaat treedt in werking op 1 september 2026.
```

### flemish-energy-climate-amending-decree-2026-05-29 p-1ba85ef08a11d2f6708239f4 (cited by lk-6151b72a-c291-41ba-99b0-febad2804ce7)

```text
Art. 66. Artikel 6.4.1/5/2 en artikel 6.4.1/6 van het Energiebesluit van 19 november 2010, zoals van kracht op 31 december 2026, blijven van toepassing op de aanvragen op grond van artikel 6.4.1/5/2, § 1, § 2 en § 4 die zijn aangevraagd vóór 1 januari 2027.
```

### flemish-energy-climate-amending-decree-2026-05-29 p-b4c1b17f3920475d6ff06b0f (context by lk-6151b72a-c291-41ba-99b0-febad2804ce7)

```text
Art. 67. Artikel 7.4.4, § 1, eerste lid, laatste zin van het Energiebesluit van 19 november 2010, zoals van kracht vóór de datum van de inwerkingtreding van artikel 25, 2° van dit besluit, blijft van toepassing op projecten waarvoor de steunaanvragen voor de datum van de inwerkingtreding van artikel 25, 2° van dit besluit zijn ingediend.
```

### flemish-single-desk-premiums-decree-2022-02-04 p-edceb24f1bbd94dae9296874 (cited by lk-6151b72a-c291-41ba-99b0-febad2804ce7)

```text
De investeringssteun is afhankelijk van de berekende terugverdientermijn in de energiestudie of energieaudit die door de beheerder van het plaatselijk vervoernet van elektriciteit is goedgekeurd. Bij nieuwe installaties of uitbreidingen worden enkel de meerkosten en de meerbesparing ten opzichte van de standaardinvestering in rekening gebracht, met een totaal jaarlijks maximum van 200.000 euro per eindafnemer en per site. De afnemer die eigenaar, vruchtgebruiker, huurder of verhuurder is van andere gebouwen dan woningen, wooneenheden of woongebouwen die zijn aangesloten op het plaatselijk vervoernet van elektriciteit, moet de energiestudie of energieaudit, alvorens de investering uit te voeren, ter goedkeuring voorleggen aan de beheerder van het plaatselijk vervoernet van elektriciteit. Als na controle blijkt dat de bespaarde hoeveelheid primaire energie of de terugverdientermijn verkeerd is berekend in de energiestudie of energieaudit, wordt de steun toegekend op basis van de gecorrigeerde hoeveelheid primaire energiebesparing en de gecorrigeerde terugverdientermijn. Als na controle blijkt dat de terugverdientermijn kleiner is dan of gelijk aan twee jaar, wordt de premie niet toegekend. De minister kan de hoogte van de investeringssteun nader bepalen afhankelijk van de goedgekeurde terugverdientermijn.
De investeringssteun kan niet worden gecumuleerd met andere premies of groenestroomcertificaten of warmtekrachtcertificaten van de Vlaamse overheid voor dezelfde investering. Cumulatie met waarborgen die verleend zijn door de Vlaamse overheid, of ecologiesteun voor dezelfde investering is wel toegelaten.
De minister kan nadere regels bepalen en technische vereisten vastleggen waaraan de werkzaamheden, producten en installaties, vermeld in het eerste lid, of de uitvoerders respectievelijk aannemers van die werkzaamheden, producten en installaties moeten voldoen om in aanmerking te komen voor de investeringssteun.
§ 5. De premie vermeld in paragraaf 1, wordt altijd begrensd tot maximum 40% van de in aanmerking komende investeringskosten, exclusief btw. Elke individuele premie, vermeld in paragraaf 2, 3 en 4, kan nooit hoger zijn dan het factuurbedrag exclusief btw.
De premies, vermeld in paragraaf 1, kunnen alleen worden uitbetaald voor facturen die zijn gedateerd in de periode van 24 maanden die voorafgaan aan de datum van de indiening van de aanvraag.
De premies, vermeld in paragraaf 2 en 4, worden pas uitbetaald als de facturen voor de uitgevoerde investeringen die zijn aangegeven in de energiestudie of energieaudit, worden voorgelegd. Die facturen moeten gedateerd zijn na de datum van de uitvoering van de energieaudit of de energiestudie en mogen daarenboven maximaal één jaar oud zijn op de datum van de indiening van de factuur.
§ 6. In afwijking van paragraaf 1, 2, 3 en 4 wordt de premie niet verleend aan een afnemer die behoort tot een doelgroep waarvoor de Vlaamse Regering een energiebeleidsovereenkomst definitief heeft goedgekeurd, die de afnemer niet heeft ondertekend of niet naleeft.".
```

### flemish-single-desk-premiums-decree-2022-02-04 p-4acd3ff82dcc79a686f5f91f (context by lk-6151b72a-c291-41ba-99b0-febad2804ce7)

```text
Art. 23. Artikel 6.4.1/6 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 23 september 2011 en het laatst gewijzigd bij het besluit van de Vlaamse Regering van 9 juli 2021, wordt vervangen door wat volgt:
"Art. 6.4.1/6. § 1. De premies, vermeld in artikel 6.4.1/1, 6.4.1/1/1, 6.4.1/5 en 6.4.1/5/1, kunnen alleen worden aangevraagd via het unieke loket, vermeld in artikel 1 van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021.
§ 2. De gebouwen, vermeld artikel 6.4.1/1 en 6.4.1/5, moeten minstens 15 jaar oud zijn op de aanvraagdatum om in aanmerking te komen voor de premies, vermeld in artikel 6.4.1/1 en 6.4.1/5. De ouderdom van het gebouw wordt gecontroleerd aan de hand van de aansluitingsdatum op het elektriciteitsdistributienet of op basis van de meest recente gegevens van de Federale Overheidsdienst Financiën. Bij betwisting geldt de oudste van die twee data.
Een herbouw, vermeld in artikel 1.1.1, 47/2°, komt niet in aanmerking voor de premies, vermeld in artikel 6.4.1/1, artikel 6.4.1/1/4 en artikel 6.4.1/5.
De premies, vermeld in artikel 6.4.1/1/1, 6.4.1/1/2 en 6.4.1/5/1, worden alleen verleend aan de gebouwen, vermeld in deze afdeling, die voldoen aan een van de volgende voorwaarden:
1° ze zijn aangesloten op het elektriciteitsdistributienet vóór 1 januari 2014;
2° de omgevingsvergunning voor stedenbouwkundige handelingen is meer dan vijf jaar voor de datum van de eindfactuur verleend en het gebouw voldoet, als dat van toepassing is, aan de EPB-eisen die erop van toepassing zijn en de EPB-aangifte is ingediend binnen de termijn, vermeld in artikel 11.1.8, § 1, tweede lid, van het Energiedecreet van 8 mei 2009.
§ 3. De premies, vermeld in artikel 6.4.1/1, eerste lid, 2°, 3° en 4°, worden beschouwd als één categorie van werkzaamheden en kunnen slechts in eenzelfde premieaanvraag worden aangevraagd.
De premies, vermeld in artikel 6.4.1/5, eerste lid, 2°, 3° en 4°, worden beschouwd als één categorie van werkzaamheden en kunnen slechts in eenzelfde premieaanvraag worden aangevraagd.
Gedurende een periode van vijf jaar te rekenen vanaf de aanvraagdatum van de toegekende aanvraag van een premie, vermeld in artikel 6.4.1/1 en 6.4.1/5, kan dezelfde investeerder voor dezelfde categorie van werken waarvoor een premie is toegekend, niet opnieuw een premie aanvragen voor hetzelfde gebouw.
Gedurende een periode van tien jaar te rekenen vanaf de aanvraagdatum van de toegekende aanvraag van een premie, vermeld in artikel 6.4.1/1/1 en 6.4.1/5/1, kan dezelfde investeerder voor dezelfde categorie van werken waarvoor een premie is toegekend, niet opnieuw een premie aanvragen voor hetzelfde gebouw.
§ 4. De elektriciteitsdistributienetbeheerders kennen aan investeerders in andere gebouwen dan premiewoningen, woongebouwen of collectieve woongebouwen die aangesloten zijn op gesloten distributienetten die gekoppeld zijn aan hun net, de premies, vermeld in artikel 6.4.1/5, 6.4.1/5/1 en 6.4.1/5/2, § 1, § 2 en § 3, toe, als die gebouwen in het Vlaamse Gewest liggen. De inhoudelijke premievoorwaarden zijn van overeenkomstige toepassing.
De elektriciteitsdistributienetbeheerders kennen aan investeerders in gebouwen in het Vlaamse Gewest die aangesloten zijn op privédistributienetten, vermeld in artikel 4.7.1, § 2, eerste lid, 1°, van het Energiedecreet van 8 mei 2009, of aan investeerders in gebouwen in eilandwerking, de premies, vermeld in artikel 6.4.1/1 tot en met 6.4.1/5/2, toe. De inhoudelijke premievoorwaarden zijn van overeenkomstige toepassing.
De beheerder van het plaatselijk vervoernet van elektriciteit kent aan investeerders in andere gebouwen dan woningen, wooneenheden of woongebouwen die aangesloten zijn op gesloten distributienetten die gekoppeld zijn aan zijn net, de premies, vermeld in artikel 6.4.1/5/2, § 3, toe, als die gebouwen in het Vlaamse Gewest liggen. De inhoudelijke premievoorwaarden zijn van overeenkomstige toepassing.
§ 5. De premies, vermeld in artikel 6.4.1/1 tot en met 6.4.1/5/2, § 1, kunnen pas worden aangevraagd nadat de eindfactuur voor de uitgevoerde werkzaamheden is opgemaakt.
De premies, vermeld in artikel 6.4.1/1, 6.4.1/1/1, 6.4.1/5 en 6.4.1/5/1, kunnen alleen worden uitbetaald voor facturen die zijn gedateerd in de periode van 24 maanden die voorafgaan aan de aanvraagdatum.
Het ventilatiesysteem, vermeld in artikel 6.4.1/1/3, eerste lid, kan alleen worden aangemeld voor facturen die gedateerd zijn in de periode van 24 maanden die voorafgaan aan de datum van de aanmelding.
Elke individuele premie en de som van de uitbetaalde premies, vermeld in artikel 6.4.1/1, 6.4.1/1/1, 6.4.1/1/2, 6.4.1/1/3, 6.4.1/1/4, 6.4.1/1/5, 6.4.1/5, 6.4.1/5/1, 6.4.1/5/2 en 6.4.1/9, kan nooit hoger zijn dan het totale factuurbedrag, exclusief btw, dat betrekking heeft op de in aanmerking komende investeringskosten.
Het in aanmerking komend investeringsbedrag bedraagt minstens 1000 euro, exclusief btw, per categorie van energiebesparende werkzaamheden, vermeld in artikel 6.4.1/1, 6.4.1/1/1, 6.4.1/5 en 6.4.1/5/1.
§ 6. In afwijking van artikel 6.4.1/1 en 6.4.1/1/1 worden de premies niet verleend aan woonmaatschappijen voor woningen, wooneenheden en woongebouwen die het voorwerp uitmaken van hun opdrachten vermeld in artikel 4.40 van de Vlaamse Codex Wonen van 2021.".
```

### unemployment-royal-decree-1991 p-27b97e15f0e3639db444a94f (context by lk-620cc963-8226-4486-8f3c-21d7ff28764e)

```text
Art. 43.§ 1. Onverminderd de voorgaande bepalingen wordt de vreemde of staatloze werknemer slechts toegelaten tot het recht op uitkeringen indien hij voldoet aan de wetgeving die betrekking heeft op de vreemdelingen en op deze die betrekking heeft op de tewerkstelling van vreemde arbeidskrachten.
De in België verrichte arbeid komt slechts in aanmerking indien hij verricht werd overeenkomstig de wetgeving die betrekking heeft op de tewerkstelling van vreemde arbeidskrachten.
De artikelen 35, 36, 37, § 2 en 38, § 2, zijn slechts toepasselijk binnen de grenzen van een internationale overeenkomst. Nochtans zijn de artikelen 35 en 36 eveneens van toepassing op de onderdanen van de landen opgesomd in de wet van 13 december 1976 houdende goedkeuring van de bilaterale akkoorden betreffende de tewerkstelling in België van buitenlandse werknemers.
§ 2. [1 De vreemde of staatloze werknemer wiens arbeidsvergunning vervallen is en die na een termijn van 90 dagen de arbeid krachtens een nieuwe vergunning hervat heeft, moet op het ogenblik van de uitkeringsaanvraag opnieuw voldoen aan de voorwaarden van artikel 30 of 33 om tot het recht op uitkeringen te kunnen worden toegelaten.]1
Het voorgaande lid is niet toepasselijk op:
1° de werknemer die de toelating heeft zich met zijn gezin in België te vestigen;
2° de werknemer aan wie, in toepassing van de wetgeving die betrekking heeft op het in dienst hebben van vreemde arbeidskrachten, de arbeidsvergunning niet mag worden geweigerd;
3° de persoon die krachtens de toepasselijke wetgeving de hoedanigheid van vluchteling bezit.
----------
(1)<W 2025-07-18/06, art. 114, 329; Inwerkingtreding : 01-03-2026>
HOOFDSTUK III. - Toekenningsvoorwaarden.
Afdeling 1. - Onvrijwillig zonder arbeid en zonder loon zijn.
```

### unemployment-royal-decree-1991 p-84f2f66f75d40a683bcd6e10 (cited by lk-620cc963-8226-4486-8f3c-21d7ff28764e)

```text
Art. 44. Om uitkeringen te kunnen genieten moet de werkloze wegens omstandigheden onafhankelijk van zijn wil zonder arbeid en zonder loon zijn.
```

### unemployment-royal-decree-1991 p-3ea12490a08480f257e205d9 (cited by lk-620cc963-8226-4486-8f3c-21d7ff28764e)

```text
Art. 45.<KB 2006-07-28/33, art. 1, 154; Inwerkingtreding : 01-08-2006> Wordt voor de toepassing van artikel 44 als arbeid beschouwd :
1° de activiteit verricht voor zichzelf die ingeschakeld kan worden in het economische ruilverkeer van goederen en diensten en die niet beperkt is tot het gewone beheer van het eigen bezit;
2° de activiteit verricht voor een derde, waarvoor de werknemer enig loon of materieel voordeel ontvangt dat tot zijn levensonderhoud of dat van zijn gezin kan bijdragen.
Tot bewijs van het tegendeel wordt elke activiteit verricht voor een derde geacht een loon of een materieel voordeel op te leveren.
De Minister bepaalt na advies van het beheerscomité :
1° de voorwaarden en de modaliteiten die dienen vervuld te worden, zowel door de werkloze als door de begunstigde privé-persoon, opdat een vrijwillige en gratis activiteit voor een privé-persoon zou kunnen uitgeoefend worden met behoud van het recht op uitkeringen;
2° de gevallen waarin een vergoeding of een materieel voordeel dat aan een werkloze wordt toegekend in het kader van activiteiten die de werkloze verricht ten bate van een privé persoon of van sportieve activiteiten als amateuristische sportbeoefenaar, voor de toepassing van het eerste lid, 2° en van artikel 46 buiten beschouwing worden gelaten.
Wordt inzonderheid, voor de toepassing van artikel 44, niet als arbeid beschouwd :
1° [3 de niet bezoldigde activiteit in het kader van een artistieke vorming;]3
2° [3 de artistieke activiteit die als hobby wordt verricht;]3
3° [3 de aanwezigheid van de kunstenaar bij een publieke tentoonstelling van zijn artistieke creaties, niet bedoeld in artikel 188, § 1, tweede lid, 4°;]3
4° de voogdij over niet-begeleide minderjarige vreemdelingen zoals bedoeld in het koninklijk besluit van 22 december 2003 tot uitvoering van Titel XIII, Hoofdstuk 6 " Voogdij over niet-begeleide minderjarige vreemdelingen " van de programmawet van 24 december 2002, voor zover de voogdij beperkt blijft tot het equivalent van twee voltijdse voogdijschappen;
5° de vrijetijdsbesteding, indien de volgende voorwaarden gelijktijdig vervuld worden :
a) de activiteit kan gezien zijn aard en omvang niet ingeschakeld worden in het economische ruilverkeer van goederen en diensten;
b) de werkloze bewijst dat de activiteit geen commercieel karakter heeft;
6° de activiteiten als vrijwillige brandweerman of als vrijwilliger bij de civiele bescherming indien zij, overeenkomstig een door de Minister vastgestelde lijst, beschouwd worden als activiteiten waaraan levensgevaar verbonden is of indien geen enkel voordeel toegekend wordt [2 of indien zij verricht zijn tijdens een periode waarin tijdelijke maatregelen van toepassing zijn genomen op basis van de wet van 15 mei 2007 betreffende de civiele veiligheid of van de wet van 14 augustus 2021 betreffende de maatregelen van bestuurlijke politie tijdens een epidemische noodsituatie]2.
In afwijking van het eerste lid, 1°, mag de werkloze die zich voorbereidt op de vestiging als zelfstandige of op een oprichting van een onderneming en die terzake een voorafgaandelijke verklaring aflegt bij het bevoegde werkloosheidsbureau met behoud van uitkeringen de volgende activiteiten verrichten :
1° studies betreffende de haalbaarheid van het vooropgestelde project;
2° het inrichten van lokalen en het aanleggen van het materiaal;
3° het leggen van contacten nodig voor de inwerkingstelling van het project.
```

### unemployment-royal-decree-1991 p-ae8779dc25c0b4adcddaad6a (cited by lk-620cc963-8226-4486-8f3c-21d7ff28764e)

```text
De afwijking voorzien in het voorgaande lid geldt slechts gedurende ten hoogste zes maanden en kan slechts eenmaal verleend worden.
Een activiteit wordt voor de toepassing van het eerste lid, 1°, slechts beschouwd als een activiteit die beperkt is tot het gewone beheer van het eigen bezit indien gelijktijdig voldaan is aan de volgende voorwaarden :
1° de activiteit is niet daadwerkelijk ingeschakeld in het economisch ruilverkeer van goederen en diensten en wordt niet uitgeoefend met het oog op het verkrijgen van een opbrengst;
2° door de activiteit wordt de waarde van het bezit in stand gehouden of slechts in beperkte mate verhoogd;
3° de activiteit brengt door haar omvang het zoeken naar en het uitoefenen van een dienstbetrekking niet in het gedrang.
----------
(1)<KB 2022-07-30/10, art. 5, 305; Inwerkingtreding : 01-10-2022>
(2)<KB 2023-01-19/08, art. 1, 310; Inwerkingtreding : 07-02-2023>
(3)<KB 2024-06-20/02, art. 2, 321; Inwerkingtreding : 01-10-2022>
```

### unemployment-ministerial-decree-1991 p-5440eedbdc4c04b48bc75f61 (context by lk-620cc963-8226-4486-8f3c-21d7ff28764e)

```text
Art. 17. Wanneer niet voldaan werd aan de voorwaarden van artikel 16, tweede lid, 2°, worden de arbeidsdagen waavoor een loon werd betaald waarop de voorgeschreven inhoudingen voor de sociale zekerheid, niet of slechts ten dele werden verricht, niettemin in aanmerking genomen, met uitwerking op de datum van de uitkeringsaanvraag, indien gelijktijdig voldaan is aan de volgende voorwaarden :
1° de arbeidsprestaties werden verricht in een onder de sociale zekerheid, sector werkloosheid, vallend beroep of onderneming;
2° de werknemer levert het bewijs dat de werkgever werkelijk de ontbrekende inhoudingen aan de bevoegde instelling heeft gestort.
HOOFDSTUK V. - Bepalingen ter uitvoering van de artikelen 45, 46, 51 en 55 van het koninklijk besluit, betreffende de vereiste onvrijwillig zonder arbeid en zonder loon te zijn.
Afdeling I. - Zonder loon zijn.
```

### unemployment-ministerial-decree-1991 p-3307f104f5ebc0f2e7d7b0b5 (cited by lk-620cc963-8226-4486-8f3c-21d7ff28764e)

```text
Art. 18. <MB 2006-07-31/31, art. 1, 077; Inwerkingtreding : 01-08-2006> § 1. Een werkloze kan, mits akkoord van de directeur, een vrijwillige en gratis activiteit voor een privé-persoon uitoefenen, indien deze activiteit niet plaats vindt in de professionele sfeer en de activiteit het voorwerp uitgemaakt heeft van een voorafgaandelijke aangifte bij het werkloosheidsbureau.
De voorafgaandelijke aangifte bedoeld in het vorig lid moet schriftelijk worden gedaan en de identiteit van de partijen, de aard, de duur, de frequentie en de plaats van het werk vermelden en door beide partijen ondertekend worden.
Deze voorafgaandelijke aangifte kan terzijde geschoven worden wanneer zij door ernstige, nauwkeurige en overeenstemmende vermoedens wordt tegengesproken.
§ 2. Het akkoord van de directeur geldt voor onbepaalde duur, behalve indien :
1° de activiteit volgens de aangifte slechts uitgeoefend wordt gedurende een bepaalde duur, in welk geval het akkoord voor een bepaalde duur geldt;
2° de directeur het noodzakelijk acht na verloop van 12 maanden in functie van de criteria opgenomen in § 3, opnieuw na te gaan of de activiteit nog als vrijwilligerswerk kan beschouwd worden, in welk geval de aangifte geldt voor een periode van twaalf maanden. In geval van verdere uitoefening van het vrijwilligerswerk na deze twaalf maanden moet de werkloze een nieuwe aangifte indienen overeenkomstig § 1.
Bij gebrek aan beslissing binnen een termijn van 12 werkdagen na de ontvangst van een volledige aangifte, wordt de uitoefening van de onbezoldigde activiteit met behoud van uitkeringen, geacht aanvaard te zijn.
Een eventuele beslissing houdende een verbod of een beperking, heeft slechts gevolgen voor de toekomst, behalve indien de activiteit niet onbezoldigd was.
§ 3. De directeur kan zijn akkoord weigeren, inzonderheid wanneer de tewerkstelling of haar verlenging tot gevolg zou hebben dat de beschikbaarheid voor de arbeidsmarkt van de werkloze beduidend zou verminderen of wanneer de activiteit gezien haar aard, omvang en frequentie of gezien het kader waarin zij wordt uitgeoefend, niet of niet langer de kenmerken vertoont van een activiteit die gewoonlijk door vrijwilligers wordt verricht.
§ 4. Een vergoeding of een materieel voordeel, toegekend aan een werkloze, wordt voor de toepassing van artikel 45, eerste lid, 2°, en van artikel 46 van het koninklijk besluit buiten beschouwing gelaten indien de navermelde voorwaarden gelijktijdig vervuld zijn :
1° het voordeel wordt toegekend in het kader van activiteiten die de werkloze verricht ten bate van een privé-persoon of sportieve activiteiten als amateuristische sportbeoefenaar;
2° het voordeel dekt de kosten die door de werkloze in het kader van de voormelde activiteit werden gemaakt of het voordeel wordt door de fiscale wetgeving beschouwd als een niet belastbaar voordeel;
3° er werd voldaan aan de vereisten van §§ 1 tot 3 of de Rijksdienst heeft op eigen initiatief of op vraag van een belanghebbende overheid of vereniging, voorafgaandelijk op algemene wijze vastgesteld dat de betreffende activiteiten beantwoorden aan de omschrijving van punt 1° en dat de voordelen die worden toegekend in het kader van de betreffende activiteit voldoen aan de vereisten van punt 2°.
In de situatie bedoeld in het eerste lid, 3°, kan de Rijksdienst zijn algemene toelating afhankelijk stellen van de naleving van bepaalde voorwaarden; daarbij kan beslist worden dat bepalingen van § 1 inzake de aangifte en van de §§ 2 en 3 inzake het akkoord van de directeur, verder toepasselijk blijven.
```

### unemployment-ministerial-decree-1991 p-1920858742278a965f7bd775 (context by lk-620cc963-8226-4486-8f3c-21d7ff28764e)

```text
Art. 19.[1 [3 De voordelen die toegekend zijn in het kader van, tijdens of ten gevolge van een opleiding, studies, een stage of een leertijd, worden niet beschouwd als loon in de zin van artikel 46, § 1, eerste lid, 6°, van het koninklijk besluit, in hoofde van de werkloze die, overeenkomstig artikel 152quinquies van het koninklijk besluit, deze studies, opleiding,stage of leertijd mag volgen met behoud van de uitkeringen voor zover hij de studies, opleiding, stage of leertijd effectief volg]3.
De voordelen die toegekend zijn in het kader van, tijdens of ten gevolge van een opleiding, studies, een stage of een leertijd, worden niet beschouwd als loon in de zin van artikel 46, § 1, eerste lid, 6°, van het koninklijk besluit, in hoofde van de persoon met wie de werkloze samenwoont [3 ...]3.
[3 ...]3
[3 ...]3
[3 ...]3
[3 ...]3
[3 ...]3
In afwijking van de vorige leden, wordt een studiebeurs waarop inhoudingen voor de sociale zekerheid worden verricht wel als een loon beschouwd.
In afwijking [2 van het eerste [3 en tweede]3]2, worden de voordelen die toegekend zijn in het kader, tijdens of ten gevolge van een opleiding, studies, een stage of een leertijd, beschouwd als loon in hoofde van de werkloze en in hoofde van de persoon met wie de werkloze samenwoont wanneer de activiteit die deze voordelen verschaft, wordt uitgeoefend in het kader van een arbeidsovereenkomst of wordt uitgeoefend als zelfstandige.]1
----------
(1)<MB 2017-10-08/08, art. 2, 114; Inwerkingtreding : 16-11-2017>
(2)<MB 2019-06-23/06, art. 1, 120; Inwerkingtreding : 15-07-2019>
(3)<MB 2022-06-21/06, art. 1, 123; Inwerkingtreding : 01-09-2022>
```

### unemployment-royal-decree-1991 p-b9e0d9e7c15c333cbc355a35 (context by lk-620cc963-8226-4486-8f3c-21d7ff28764e)

```text
Art. 45bis. <Ingevoegd bij KB 2006-07-28/33, art. 2; Inwerkingtreding : 01-08-2006> § 1. Een uitkeringsgerechtigde werkloze kan, in afwijking van de artikelen 44, 45 en 46 met behoud van uitkeringen vrijwilligerswerk in de zin van de wet van 3 juli 2005 betreffende de rechten van vrijwilligers uitoefenen, op voorwaarde dat hij dit voorafgaandelijk schriftelijk aangeeft bij het werkloosheidsbureau.
De voorafgaandelijke aangifte vermeldt de identiteit van de werkloze en van de organisatie, de aard, de duur, de frequentie en de plaats van het werk en de toegekende materiële of financiële voordelen. Zij wordt door beide partijen ondertekend.
Deze voorafgaandelijke aangifte kan terzijde geschoven worden wanneer zij door ernstige, nauwkeurige en overeenstemmende vermoedens wordt tegengesproken.
§ 2. De directeur kan de uitoefening van de activiteit verbieden of slechts aanvaarden binnen bepaalde perken indien hij vaststelt dat één of meer van de volgende punten vervuld is :
1° de activiteit niet of niet langer de kenmerken vertoont van vrijwilligerswerk als bedoeld in de voormelde wet;
2° de activiteit gezien haar aard, omvang en frequentie of gezien het kader waarin zij wordt uitgeoefend, niet of niet langer de kenmerken vertoont van een activiteit die in het verenigingsleven gewoonlijk door vrijwilligers wordt verricht;
3° de toegekende materiële of financiële voordelen, overeenkomstig de voormelde wet van 3 juli 2005, of van de fiscale wetgeving, niet geneutraliseerd kunnen worden;
4° de beschikbaarheid voor de arbeidsmarkt van de werkloze beduidend zou verminderen, behalve indien de werkloze vrijgesteld is van de verplichting beschikbaar te zijn voor de arbeidsmarkt.5
Het akkoord van de directeur geldt voor onbepaalde duur, behalve indien :
1° de activiteit volgens de aangifte slechts uitgeoefend wordt gedurende een bepaalde duur, in welk geval het akkoord voor een bepaalde duur geldt;
2° de directeur het noodzakelijk acht na verloop van 12 maanden in functie van de criteria opgenomen in het eerste lid opnieuw na te gaan of de activiteit nog als vrijwilligerswerk kan beschouwd worden, in welk geval de aangifte geldt voor een periode van twaalf maanden. In geval van verdere uitoefening van het vrijwilligerswerk na deze twaalf maanden moet de werkloze een nieuwe aangifte indienen overeenkomstig § 1.
Bij gebrek aan beslissing binnen een termijn van 12 werkdagen na de ontvangst van een volledige aangifte, wordt de uitoefening van de onbezoldigde activiteit met behoud van uitkeringen, geacht aanvaard te zijn.
Een eventuele beslissing houdende een verbod of een beperking, heeft slechts gevolgen voor de toekomst, behalve indien de activiteit niet onbezoldigd was.
De directeur maakt een kopie van zijn beslissing over aan de werkloze en aan de organisatie bedoeld in § 1, tweede lid.
§ 3. Indien de Rijksdienst op eigen initiatief of op vraag van een belanghebbende, op algemene wijze vaststelt dat de betreffende activiteiten beantwoorden aan de definitie van vrijwilligerswerk, dat de uitoefening van de activiteit de beschikbaarheid voor de arbeidsmarkt niet in de weg staat en dat de toegekende materiële of financiële voordelen geen beletsel vormen voor de toekenning van werkloosheidsuitkeringen, dan kan hij op algemene voorafgaandelijke wijze de uitoefening van het vrijwilligerswerk toelaten en vrijstelling van aangifte van de betreffende activiteiten overeenkomstig § 1 verlenen.
```

