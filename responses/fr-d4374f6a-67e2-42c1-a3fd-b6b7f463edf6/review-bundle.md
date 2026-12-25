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
  "seconds": 10.7,
  "detail": "run by the remote factory executor at 4127be30033aeedfc55090e0999d8b948c425fcb"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 6.7,
  "detail": "run by the remote factory executor at 4127be30033aeedfc55090e0999d8b948c425fcb"
 }
]
```

## lk-06e5c1aa-2473-4ae2-9202-ad8fd4dbac64

- inputSha256: `3dbb1f85ac65331f4c1dde57f5cbba44784ebb0dfc920516941953474bef8dd4`
- dependencyDigests: `{}`
- passages: income-tax-code-art-275-1-income-2026/p-0c61dd0d642cda39f6a10ef7 (cited), income-tax-code-art-275-1-income-2026/p-7be0f569a2c820eb982d6790 (cited), itc-royal-decree-art-95-1-income-2026/p-d599d9e6f359c5d379e8c418 (cited), welfare-act-1996/p-e8f95c7194d40eae7e49cb27 (context), welfare-act-1996/p-339778fe3192c901481f11f3 (cited), welfare-act-1996/p-d03fc06e3dd6188a0260f476 (context), welfare-act-1996/p-fee3bfac3d569f2235fc79c7 (cited), welfare-act-1996/p-0a8f45901d2b6dd94223209b (context), circular-2026-c-40-overtime-road-rail-works/p-0aed704a21af0181cc9f28b5 (context), circular-2026-c-40-overtime-road-rail-works/p-649b141c8c5c9cf338028392 (cited), circular-2026-c-40-overtime-road-rail-works/p-1156b18bc7e5d201eeb89536 (context), circular-2026-c-40-overtime-road-rail-works/p-5f0ad1f52094601c3f81fb45 (context), circular-2026-c-40-overtime-road-rail-works/p-aa00c3b5da4207dc76905d84 (cited), circular-2026-c-40-overtime-road-rail-works/p-c2a7d7af22e58996220b598b (context), income-tax-code-art-154bis-income-2026/p-bd5564e7bd99a335b4e4526d (cited), income-tax-code-art-154bis-income-2026/p-4d5df833993fc858c5ad4607 (cited), income-tax-code-art-154bis-income-2025/p-9a454a626b374c263eaa3d4b (cited), fisconet-notice-fiche-281-10-income-2025/p-c4a58f715d789a081de4b71c (context), fisconet-notice-fiche-281-10-income-2025/p-d832065191867d7d9993b566 (cited), fisconet-notice-fiche-281-10-income-2025/p-341cfb54b8a62127c6573d6c (cited), fisconet-notice-fiche-281-10-income-2025/p-099f1005484ad9b5a1718916 (context), interprofessional-agreement-2023-2024-act-2023-07-31/p-287dc36de1a066891c939948 (context), interprofessional-agreement-2023-2024-act-2023-07-31/p-164afd79d7277336e2973557 (cited), interprofessional-agreement-2023-2024-act-2023-07-31/p-a371fb6c2402026b724af2f5 (context), various-fiscal-provisions-act-2026-02-10/p-9538f5ae2620ff4d1798990a (context), various-fiscal-provisions-act-2026-02-10/p-ce8b9af85c8cd411f28dd9ee (cited), various-fiscal-provisions-act-2026-02-10/p-6b41d99aff1ab9f8a49869ef (context), personal-income-tax-reform-act-2026-07-15/p-d8667bfabf2ab633b8052b27 (context), personal-income-tax-reform-act-2026-07-15/p-6e409bb31c9deec5af3084c8 (cited), personal-income-tax-reform-act-2026-07-15/p-37e6893031054149d376ced9 (cited), personal-income-tax-reform-act-2026-07-15/p-7a782c83d8bbe0f03aaf18e5 (context), circular-2025-c-53-overtime/p-5ca3ab2c55771c7ce4a503a5 (context), circular-2025-c-53-overtime/p-8c40651a50904483d3e73b2c (cited), circular-2025-c-53-overtime/p-a780695f01af65c62d75ac6e (context), chamber-dossier-56k1243-income-tax-reform-2026/p-a219aa9f9f3b7515f2aa4ca5 (context), chamber-dossier-56k1243-income-tax-reform-2026/p-855b1ab689f05542785bbe94 (cited), chamber-dossier-56k1243-income-tax-reform-2026/p-ca4414abd44e00e733ddbaae (context), itc-royal-decree-annex-iiibis-historical/p-63318b3a00eec1fbd1b23616 (context), itc-royal-decree-annex-iiibis-historical/p-fdf04d67218e38d0a9377643 (cited), itc-royal-decree-annex-iiibis-historical/p-c6f0ff5b4d0f53e88c0f72a8 (context), itc-royal-decree-annex-iiibis-income-2026/p-04f192827b5759a767bad39a (cited), itc-royal-decree-annex-iiibis-income-2026/p-8663481c0926d7a1f5c35eba (context), itc-royal-decree-annex-iiibis-income-2026/p-3c3723f0d83080f73482911a (cited), income-tax-code-art-275-1-income-2027/p-813cbf9ad5acd7fb4020ffc9 (cited), programme-act-2026/p-f77dbd677a25736631d407d1 (context), programme-act-2026/p-12bd71bb5e282e08996dcfb9 (cited), programme-act-2026/p-dd0dc6844b499ac3b1b91071 (context), programme-act-2026/p-7db90b6cf7cf296e77c7f072 (context), programme-act-2026/p-6ddb6a41b98cf86ba71cdfda (cited), programme-act-2026/p-c413117258a104c27d2b409b (context), belcotax-on-web-brochure-income-2026/p-581af3c5ca5dec61c9a66ecf (context), belcotax-on-web-brochure-income-2026/p-c4744937c4791291d85ce7b3 (cited), belcotax-on-web-brochure-income-2026/p-fd78dc21f837146b00ebff0c (context), belcotax-on-web-brochure-income-2026/p-5e937fcdbfb72eace5211a40 (context), belcotax-on-web-brochure-income-2026/p-68b8dea96f0711f9909810aa (cited), belcotax-on-web-brochure-income-2026/p-e0fb99b1e554fddba33d510f (context), belcotax-on-web-preopening-brochure-2026-11-03/p-d4746d6912de6bd21fe8499d (context), belcotax-on-web-preopening-brochure-2026-11-03/p-5013211c0d252f68cd16cbb2 (cited), belcotax-on-web-preopening-brochure-2026-11-03/p-550cbdea13f890c28cadcbee (context), belcotax-on-web-preopening-brochure-2026-11-03/p-a06e8cbed55152bc87a1b237 (context), belcotax-on-web-preopening-brochure-2026-11-03/p-11e0e4d719a414ac3588a05c (cited), belcotax-on-web-preopening-brochure-2026-11-03/p-509609b217de41d0a18b5d09 (context), belcotax-on-web-preopening-brochure-2026-11-03/p-5aac1e9053e3076afadbcfa4 (context), belcotax-on-web-preopening-brochure-2026-11-03/p-7a1c200cd6f590523eb6c7e9 (cited), belcotax-on-web-preopening-brochure-2026-11-03/p-c1784c77592bc74a72c6741d (context), overtime-relief-royal-decree-2007-06-03/p-4e0078011b25912abfd88bcb (context), overtime-relief-royal-decree-2007-06-03/p-bea7f67a54af61edaa9fa887 (cited), overtime-relief-royal-decree-2007-06-03/p-94a0dd1733abe485aebb82e7 (cited), overtime-relief-royal-decree-2007-06-03/p-12d0667663bae88f93a24b65 (context), overtime-relief-royal-decree-2007-06-03/p-e272379ab8be5c3c3ec53da1 (context), overtime-relief-royal-decree-2007-06-03/p-3b23947bba14cfd5a81936e5 (cited), overtime-relief-royal-decree-2007-06-03/p-97b370dea0edd7267137080f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-06e5c1aa-2473-4ae2-9202-ad8fd4dbac64","kind":"threshold","title":"Art. 275^1 WIB 92, from 1 January 2026 until 31 December 2026 (overtime worked from 1 January 2026): overtime withholding exemption of the statutory 24.75% of the overtime-premium base, raised by art. 95/1 KB/WIB 92 to 32.19% for hours with a 20% premium and 41.25% for hours with a 50 or 100% premium, for the first 180 hours, 280 hours for imposed road/rail night or weekend works with electronic presence registration","jurisdiction":"BE","regulatoryIds":["REG-2c4bad74-a7af-4510-89b3-81d0c6065a48","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"income-tax-code-art-275-1-income-2026","passageId":"p-7be0f569a2c820eb982d6790","quote":"recht geeft op een wettelijke overwerktoeslag, in de Schatkist te storten, op voorwaarde dat de genoemde voorheffing volledig op die bezoldigingen wordt ingehouden"},{"id":"e2","sourceId":"income-tax-code-art-275-1-income-2026","passageId":"p-7be0f569a2c820eb982d6790","quote":"die vallen onder categorie 1 zoals bedoeld in artikel 330 van de programmawet van 24 december 2002"},{"id":"e3","sourceId":"income-tax-code-art-275-1-income-2026","passageId":"p-7be0f569a2c820eb982d6790","quote":"artikel 7 van het koninklijk besluit nr. 213 van 26 september 1983 betreffende de arbeidsduur in de ondernemingen die onder het paritair comité voor het bouwbedrijf ressorteren"},{"id":"e4","sourceId":"income-tax-code-art-275-1-income-2026","passageId":"p-7be0f569a2c820eb982d6790","quote":"De niet te storten bedrijfsvoorheffing bedraagt 24,75 % van het bruto bedrag van de bezoldigingen dat als berekeningsgrondslag heeft gediend voor de berekening van de overwerktoeslag."},{"id":"e5","sourceId":"itc-royal-decree-art-95-1-income-2026","passageId":"p-d599d9e6f359c5d379e8c418","quote":"In uitvoering van artikel 2751, vierde lid, van het Wetboek van de inkomstenbelastingen 1992, wordt het in het derde lid van datzelfde artikel vermelde percentage van 24,75 % verhoogd tot:"},{"id":"e6","sourceId":"itc-royal-decree-art-95-1-income-2026","passageId":"p-d599d9e6f359c5d379e8c418","quote":"- 32,19 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 20 % van toepassing is;"},{"id":"e7","sourceId":"itc-royal-decree-art-95-1-income-2026","passageId":"p-d599d9e6f359c5d379e8c418","quote":"- 41,25 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 50 of 100 % van toepassing is."},{"id":"e8","sourceId":"income-tax-code-art-275-1-income-2026","passageId":"p-7be0f569a2c820eb982d6790","quote":"voor de werkgevers die hoofdzakelijk wegenwerken, met uitsluiting van het aanleggen van ondergrondse leidingen en kabels, of spoorwegwerken uitvoeren waarvoor de overheid rechtstreeks of onrechtstreeks oplegt om in het weekend, op feestdagen of"},{"id":"e9","sourceId":"income-tax-code-art-275-1-income-2026","passageId":"p-7be0f569a2c820eb982d6790","quote":"op voorwaarde dat zij gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk bedoeld elektronisch aanwezigheidsregistratiesysteem"},{"id":"e10","sourceId":"income-tax-code-art-275-1-income-2026","passageId":"p-7be0f569a2c820eb982d6790","quote":"op voorwaarde dat het verhoogde maximum enkel wordt toegepast voor de werknemers die daadwerkelijk deze wegenwerken of spoorwegwerken hebben uitgevoerd tijdens alle overuren waarvoor de vrijstelling wordt gevraagd"},{"id":"e11","sourceId":"income-tax-code-art-275-1-income-2026","passageId":"p-7be0f569a2c820eb982d6790","quote":"voor de ondernemingen die erkend zijn voor uitzendarbeid op voorwaarde dat het verhoogde maximum enkel wordt toegepast voor de uitzendkrachten die ter beschikking zijn gesteld van de in het eerste streepje bedoelde werkgevers"},{"id":"e12","sourceId":"welfare-act-1996","passageId":"p-339778fe3192c901481f11f3","quote":"Aanwezigheidsregistratiesysteem"},{"id":"e13","sourceId":"welfare-act-1996","passageId":"p-fee3bfac3d569f2235fc79c7","quote":"Voor elke tijdelijke of mobiele bouwplaats wordt de aanwezigheid van elke natuurlijke persoon"},{"id":"e14","sourceId":"income-tax-code-art-275-1-income-2026","passageId":"p-7be0f569a2c820eb982d6790","quote":"moet de werkgever, ter gelegenheid van zijn aangifte in de bedrijfsvoorheffing, het bewijs leveren dat de werknemers in hoofde van wie de vrijstelling wordt gevraagd overwerk hebben gepresteerd"},{"id":"e15","sourceId":"circular-2026-c-40-overtime-road-rail-works","passageId":"p-649b141c8c5c9cf338028392","quote":"Wat de onderaannemers betreft, is het in dat verband niet vereist dat de overheid die verplichting rechtstreeks aan hen oplegt."},{"id":"e16","sourceId":"circular-2026-c-40-overtime-road-rail-works","passageId":"p-649b141c8c5c9cf338028392","quote":"Het volstaat dat in het kader van een aanbestedingsprocedure deze verplichting door de overheid wordt opgelegd aan de hoofdaannemer."},{"id":"e17","sourceId":"circular-2026-c-40-overtime-road-rail-works","passageId":"p-aa00c3b5da4207dc76905d84","quote":"Deze circulaire heeft betrekking op de bezoldigingen betaald of toegekend voor fiscaal voordelige overuren met overwerktoeslag die tot 31.12.2025 worden gepresteerd"},{"id":"e18","sourceId":"income-tax-code-art-154bis-income-2026","passageId":"p-bd5564e7bd99a335b4e4526d","quote":"heeft uitwerking op 01.01.2026 en is van toepassing op de overuren die vanaf die datum worden gepresteerd"},{"id":"e19","sourceId":"income-tax-code-art-154bis-income-2026","passageId":"p-4d5df833993fc858c5ad4607","quote":"Indien meer dan 180 uren als overwerk zijn gepresteerd"},{"id":"e20","sourceId":"income-tax-code-art-154bis-income-2026","passageId":"p-4d5df833993fc858c5ad4607","quote":"op voorwaarde dat die werkgevers gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk bedoeld elektronisch aanwezigheidsregistratiesysteem en in de mate dat die werknemers en uitzendkrachten daadwerkelijk deze wegenwerken of spoorwegwerken hebben uitgevoerd"},{"id":"e21","sourceId":"income-tax-code-art-154bis-income-2025","passageId":"p-9a454a626b374c263eaa3d4b","quote":"op voorwaarde en in de mate dat die werknemers daadwerkelijk wegenwerken of spoorwegwerken waarvoor de overheid oplegt om in het weekend, op feestdagen of 's nachts te werken hebben uitgevoerd"},{"id":"e22","sourceId":"income-tax-code-art-154bis-income-2025","passageId":"p-9a454a626b374c263eaa3d4b","quote":"180 uren voor de werknemers tewerkgesteld bij werkgevers die werken in onroerende staat verrichten op voorwaarde dat zij gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk bedoeld elektronisch aanwezigheidsregistratiesysteem"},{"id":"e23","sourceId":"fisconet-notice-fiche-281-10-income-2025","passageId":"p-d832065191867d7d9993b566","quote":"Het betreft hier enkel de tijdens het belastbaar tijdperk effectief gepresteerde overuren"},{"id":"e24","sourceId":"fisconet-notice-fiche-281-10-income-2025","passageId":"p-341cfb54b8a62127c6573d6c","quote":"noch wanneer deze betaling gebeurde"},{"id":"e25","sourceId":"fisconet-notice-fiche-281-10-income-2025","passageId":"p-341cfb54b8a62127c6573d6c","quote":"die in aanmerking komen voor de begrenzing tot 180 uren (bouw met"},{"id":"e26","sourceId":"income-tax-code-art-275-1-income-2026","passageId":"p-7be0f569a2c820eb982d6790","quote":"De vrijstelling van doorstorting van de bedrijfsvoorheffing is niet van toepassing op het overwerk dat in aanmerking komt voor de toepassing van artikel 38, § 1, eerste lid, 29°/1 en 30°."},{"id":"e27","sourceId":"income-tax-code-art-275-1-income-2026","passageId":"p-0c61dd0d642cda39f6a10ef7","quote":"elfde lid, treedt in werking op 01.04.2026 en is van toepassing op de overuren die vanaf die datum worden gepresteerd"},{"id":"e28","sourceId":"interprofessional-agreement-2023-2024-act-2023-07-31","passageId":"p-164afd79d7277336e2973557","quote":"de vrijstelling van doorstorten van bedrijfsvoorheffing bedoeld in artikel 2751 van hetzelfde Wetboek"},{"id":"e29","sourceId":"interprofessional-agreement-2023-2024-act-2023-07-31","passageId":"p-164afd79d7277336e2973557","quote":"zijn niet van toepassing op het overwerk dat in aanmerking komt voor de in paragraaf 1 bedoelde vrijstelling."},{"id":"e30","sourceId":"various-fiscal-provisions-act-2026-02-10","passageId":"p-ce8b9af85c8cd411f28dd9ee","quote":"\"4° de bezoldigingen met betrekking tot 120 vrijwillige overuren die tijdens de periode van 1 januari 2026 tot en met 31 maart 2026 overeenkomstig artikel 2 worden gepresteerd.\""},{"id":"e31","sourceId":"income-tax-code-art-275-1-income-2026","passageId":"p-7be0f569a2c820eb982d6790","quote":"heeft uitwerking op 01.01.2026 en is van toepassing op de overuren die vanaf die datum worden gepresteerd"},{"id":"e32","sourceId":"personal-income-tax-reform-act-2026-07-15","passageId":"p-6e409bb31c9deec5af3084c8","quote":"het zevende lid wordt opgeheven"},{"id":"e33","sourceId":"personal-income-tax-reform-act-2026-07-15","passageId":"p-37e6893031054149d376ced9","quote":"Dit hoofdstuk heeft uitwerking op 1 januari 2026 en is van toepassing op de overuren die vanaf die datum worden gepresteerd."},{"id":"e34","sourceId":"personal-income-tax-reform-act-2026-07-15","passageId":"p-6e409bb31c9deec5af3084c8","quote":"het achtste lid, dat het zevende lid wordt, wordt vervangen als volgt"},{"id":"e35","sourceId":"circular-2025-c-53-overtime","passageId":"p-8c40651a50904483d3e73b2c","quote":"wordt opgetrokken tot 180 uren voor de bezoldigingen die vanaf 1 januari 2019 tot en met 31 december 2020 en vanaf 1 januari 2022 tot en met 31 december 2025 worden betaald of toegekend"},{"id":"e36","sourceId":"circular-2025-c-53-overtime","passageId":"p-8c40651a50904483d3e73b2c","quote":"180 uren voor de werkgevers die werken in onroerende staat verrichten op voorwaarde dat deze werkgevers gebruik maken van een in hoofdstuk V, afdeling 4"},{"id":"e37","sourceId":"chamber-dossier-56k1243-income-tax-reform-2026","passageId":"p-855b1ab689f05542785bbe94","quote":"Stemming Kamer 09/07/2026"},{"id":"e38","sourceId":"chamber-dossier-56k1243-income-tax-reform-2026","passageId":"p-855b1ab689f05542785bbe94","quote":"Staatsblad datum 15/07/2026"},{"id":"e39","sourceId":"chamber-dossier-56k1243-income-tax-reform-2026","passageId":"p-855b1ab689f05542785bbe94","quote":"Datum wet 29/07/2026"},{"id":"e40","sourceId":"income-tax-code-art-275-1-income-2026","passageId":"p-7be0f569a2c820eb982d6790","quote":"W 15.07.2026 - B.S. 29.07.2026; Numac: 2026005724"},{"id":"e41","sourceId":"itc-royal-decree-annex-iiibis-historical","passageId":"p-fdf04d67218e38d0a9377643","quote":"is van toepassing op het overwerk dat vanaf 01.06.2024 wordt gepresteerd"},{"id":"e42","sourceId":"itc-royal-decree-annex-iiibis-income-2026","passageId":"p-04f192827b5759a767bad39a","quote":"is van toepassing op de bezoldigingen die vanaf 01.01.2026 worden betaald of toegekend"},{"id":"e43","sourceId":"itc-royal-decree-annex-iiibis-income-2026","passageId":"p-3c3723f0d83080f73482911a","quote":"die betrekking heeft op overwerk dat in de loop van het kalenderjaar 2026 werd gepresteerd"},{"id":"e44","sourceId":"income-tax-code-art-275-1-income-2027","passageId":"p-813cbf9ad5acd7fb4020ffc9","quote":"wordt gereduceerd in verhouding tot de in artikel 2750/2 bedoelde correctiefactor"},{"id":"e45","sourceId":"income-tax-code-art-275-1-income-2027","passageId":"p-813cbf9ad5acd7fb4020ffc9","quote":"treedt in werking op 01.01.2027"},{"id":"e46","sourceId":"programme-act-2026","passageId":"p-12bd71bb5e282e08996dcfb9","quote":"Het bedrag van de bedrijfsvoorheffing dat op grond van de overige bepalingen van dit artikel niet in de Schatkist moet worden gestort, wordt gereduceerd in verhouding tot de in artikel 2750/2 bedoelde correctiefactor."},{"id":"e47","sourceId":"programme-act-2026","passageId":"p-6ddb6a41b98cf86ba71cdfda","quote":"Art. 33. Deze afdeling treedt in werking op 1 januari 2027."},{"id":"e48","sourceId":"income-tax-code-art-275-1-income-2026","passageId":"p-7be0f569a2c820eb982d6790","quote":"De vrijstelling geldt per jaar en per werknemer slechts voor de eerste 180 uren die hij als overwerk presteert."},{"id":"e49","sourceId":"income-tax-code-art-275-1-income-2026","passageId":"p-7be0f569a2c820eb982d6790","quote":"wordt opgetrokken tot 360 uren voor de werkgevers die ressorteren onder het paritair comité voor het hotelbedrijf"},{"id":"e50","sourceId":"belcotax-on-web-brochure-income-2026","passageId":"p-c4744937c4791291d85ce7b3","quote":"(bouw met registratiesysteem)"},{"id":"e51","sourceId":"belcotax-on-web-brochure-income-2026","passageId":"p-68b8dea96f0711f9909810aa","quote":"2.142 = 2.118+2.176"},{"id":"e52","sourceId":"belcotax-on-web-preopening-brochure-2026-11-03","passageId":"p-5013211c0d252f68cd16cbb2","quote":"(bouw met registratiesysteem) (*)"},{"id":"e53","sourceId":"belcotax-on-web-preopening-brochure-2026-11-03","passageId":"p-11e0e4d719a414ac3588a05c","quote":"2.142 = 2.118+2.176"},{"id":"e54","sourceId":"belcotax-on-web-preopening-brochure-2026-11-03","passageId":"p-7a1c200cd6f590523eb6c7e9","quote":"beschreven en deze enkel voor inkomstenjaar 2026."},{"id":"e55","sourceId":"belcotax-on-web-preopening-brochure-2026-11-03","passageId":"p-5013211c0d252f68cd16cbb2","quote":"Deze brochure is een tijdelijke versie ter ondersteuning van het uitvoeren van uw testen"},{"id":"e56","sourceId":"overtime-relief-royal-decree-2007-06-03","passageId":"p-bea7f67a54af61edaa9fa887","quote":"wordt het in het derde lid van datzelfde artikel vermelde percentage van 24,75 pct. verhoogd tot :"},{"id":"e57","sourceId":"overtime-relief-royal-decree-2007-06-03","passageId":"p-94a0dd1733abe485aebb82e7","quote":"Dit besluit is van toepassing op de vanaf 1 april 2007 betaalde of toegekende bezoldigingen betreffende uren die als overwerk zijn gepresteerd."},{"id":"e58","sourceId":"overtime-relief-royal-decree-2007-06-03","passageId":"p-3b23947bba14cfd5a81936e5","quote":"Bekrachtigd met uitwerking op de datum van zijn inwerkingtreding bij W 2008-07-24/35, art. 12, 10"}],"actor":{"text":"Employers subject to the Act of 5 December 1968 for workers under the Labour Act of 16 March 1971 in category 1 (art. 330 Programme Act of 24 December 2002), recognised temporary work agencies for such workers, and the listed public companies, that withhold payroll tax on remuneration for overtime.","evidenceIds":["e1","e2"]},"action":{"text":"Are exempted from paying over to the Treasury part of the payroll withholding tax on remuneration for overtime that gives right to a legal overtime premium under art. 29 Labour Act or art. 7 of royal decree no. 213 (construction joint committee): the statutory 24.75% of the gross remuneration used as the basis for the overtime premium (third paragraph), which art. 95/1 KB/WIB 92, under the fourth paragraph, raises to 32.19% for an hour with a 20% statutory overtime premium and 41.25% for an hour with a 50 or 100% premium.","evidenceIds":["e1","e3","e4","e5","e6","e7"]},"conditions":[{"text":"The payroll withholding tax must be withheld in full on that remuneration.","evidenceIds":["e1"]},{"text":"The 280-hour ceiling applies only to employers mainly carrying out road works (excluding laying underground pipes and cables) or rail works that the authorities directly or indirectly require at weekends, on public holidays or at night, that use the electronic presence registration system of chapter V, section 4 of the Welfare Act of 4 August 1996, and only for workers who actually performed those works during all overtime hours for which the exemption is claimed; temporary work agencies qualify for agency workers placed with such employers on the same condition of actual works.","evidenceIds":["e8","e9","e10","e11"]},{"text":"Chapter V, section 4 of the Welfare Act is the section 'Aanwezigheidsregistratiesysteem' on presence registration on temporary or mobile construction sites (arts. 31bis ff.).","evidenceIds":["e12","e13"]},{"text":"The employer must prove, with its withholding-tax declaration, that the workers concerned performed overtime giving right to a legal overtime premium in the declared period; the King sets the proof details.","evidenceIds":["e14"]},{"text":"Guidance (circular 2026/C/40, written for overtime performed until 31 December 2025): a subcontractor meets the imposed-schedule condition when the authority imposed weekend, holiday or night work on the main contractor in the tender, because the obligation passes indirectly to subcontractors. The 2026 statute now reads 'rechtstreeks of onrechtstreeks oplegt', which is consistent with that reading; the circular itself does not address the 2026 text.","evidenceIds":["e8","e15","e16","e17"]},{"text":"Employee side, legislation (art. 154bis WIB 92, income-2026 version, for overtime performed from 1 January 2026): the employee's tax reduction uses the same ceilings, 180 hours generally and 280 hours for qualifying road/rail works on condition that the employer uses the presence registration system of chapter V, section 4 of the Welfare Act, but only 'in de mate dat' (to the extent) the workers actually did those works during the overtime hours, not for all exempted hours as art. 2751 requires. The previous version (income 2025) read 'op voorwaarde en in de mate dat' and still had the 180-hour immovable-works ceiling with registration.","evidenceIds":["e18","e19","e20","e21","e22"]},{"text":"Guidance (FOD Financiën notice to employers on fiche 281.10, income 2025, version 1 of 23 January 2026, INSTRUCTION): box 18 covers only overtime hours actually performed during the taxable period, regardless of whether or when the premium was paid or converted into rest, and still has a line for the 180-hour ceiling for construction with a registration system. This concerns the employee's fiche (art. 154bis), not the employer's withholding-tax declaration.","evidenceIds":["e23","e24","e25"]}],"exceptions":[{"text":"The exemption does not apply to overtime that qualifies for the income-tax exemption of art. 38, § 1, first paragraph, 29°/1 (240 voluntary overtime hours) and 30°. The reference to 29°/1 applies to overtime performed from 1 April 2026 (arts. 45 and 46 of the Act of 15 July 2026); before that the paragraph excluded only 30°.","evidenceIds":["e26","e27"]},{"text":"The exemption does not apply either to voluntary overtime that qualifies for the income-tax exemption of the 'relance' hours (art. 9, § 3 of the Act of 31 July 2023); for 2026 that exemption covers 120 such hours performed from 1 January to 31 March 2026 (art. 9, § 1, 4°, added by art. 54 of the Act of 10 February 2026).","evidenceIds":["e28","e29","e30"]}],"timing":[{"text":"For overtime worked from 1 January 2026 the Act of 15 July 2026 (art. 48) makes 180 hours the base (before: 130), repeals the temporary 180-hour paragraph and replaces the paragraph on immovable works with registration and road or rail works by a 280-hour paragraph for road and rail works only (art. 49). The temporary paragraph and its history are recorded in lk-dce3d43b-2196-4423-9978-b7db8309f0fb.","evidenceIds":["e31","e32","e33","e34","e35","e36"]},{"text":"Parliamentary record (SECONDARY, not law): the Chamber fiche of dossier 56K1243 shows the bill adopted in plenary on 9 July 2026; it gives 'Staatsblad datum 15/07/2026' and 'Datum wet 29/07/2026', which swaps the two dates: the Act is dated 15 July 2026 and was published on 29 July 2026, according to the FisconetPlus note. The archived fiche holds only procedural data, not the explanatory memorandum or reports, so it gives no reason for the 2026 overtime changes.","evidenceIds":["e37","e38","e39","e40"]},{"text":"Declaration codes (legislation, annex IIIbis KB/WIB 92 as consolidated by FisconetPlus): the 2024 version (royal decree of 20 December 2024, codes 51/52 for immovable works and 58/59 for the temporary raise) applies to overtime performed from 1 June 2024; the version of the royal decree of 22 July 2026, which repeals codes 51, 52, 58 and 59, applies to remuneration paid or granted from 1 January 2026, and its conversion of a filed 51 or 52 into 44 or 45 covers only overtime performed in calendar year 2026.","evidenceIds":["e41","e42","e43"]},{"text":"For pay paid or granted from 1 January 2027 the amount that need not be paid over is reduced by the correction factor of art. 2750/2 WIB 92.","evidenceIds":["e44","e45","e46","e47"]}],"quantities":[{"text":"24.75% of the overtime-premium base; 180 hours per worker per year; 280 hours for qualifying road/rail works; 360 hours applies to the hotel joint committee (not construction).","evidenceIds":["e4","e48","e8","e49"]},{"text":"Guidance (Belcotax-on-web brochure, income 2026): fiche 281.10 item 17.6 still splits overtime hours eligible for the 180-hour ceiling into a general field (2.118) and a 'construction with registration system' field (2.176), totalled in code 305 (field 2.142).","evidenceIds":["e50","e51"]},{"text":"Guidance (Belcotax-on-web pre-opening brochure, version 2.0 of 3 November 2026, a temporary test version limited to income 2026): the same split as the final brochure, field 2.176 'construction with registration system' beside field 2.118, with 2.142 = 2.118 + 2.176.","evidenceIds":["e52","e53","e54","e55"]},{"text":"Rates actually applied (legislation, art. 95/1 KB/WIB 92, version for income 2026): the 24.75% of the third paragraph is raised to 32.19% for an hour with a 20% statutory overtime premium and 41.25% for an hour with a 50 or 100% premium, the maxima art. 2751, fourth paragraph, allows.","evidenceIds":["e5","e6","e7"]},{"text":"The 32.19% and 41.25% rates were set by art. 2 of the royal decree of 3 June 2007 (legislation), which put the overtime paragraph at the head of art. 95/1 KB/WIB 92 for remuneration paid or granted from 1 April 2007 for hours performed as overtime (art. 3); the Justel title note says it was ratified by the Act of 24 July 2008 with effect from its entry into force (that Act is not archived).","evidenceIds":["e56","e57","e58"]}],"limitations":["Sources: FisconetPlus consolidated text of art. 2751 WIB 92 for income 2026 and the Act of 15 July 2026 (arts. 45, 46, 48 and 49). FisconetPlus is an administrative consolidation; the Belgian Official Gazette text governs. Circulars 2025/C/53 and 2026/C/40, the notice on fiche 281.10 and the Belcotax-on-web brochures are guidance, not law; the Chamber fiche is a procedural record.","For overtime worked from 1 January 2026 every eligible employer has 180 hours without a registration condition; the registration condition remains only for the 280-hour road/rail ceiling. The statute names chapter V, section 4 of the Welfare Act (construction-site presence registration, arts. 31bis ff.), not a named service; whether an equivalent 'other automatic registration method' under art. 31ter, § 1, 2° satisfies the condition, and how 'use' is proven, are not stated.","Open: overtime worked in 2025 and paid in 2026. The temporary 180-hour paragraph ends with remuneration paid or granted up to 31 December 2025 and the 2026 text covers only overtime worked from 1 January 2026. Read together, such pay would fall under the pre-2026 text without the temporary paragraph: 130 hours generally and 180 hours for immovable works with use of the presence registration system. That is a reading; no archived text states it, nor how pre-2026 and 2026 hours combine against one yearly ceiling. Annex IIIbis in its 2026 version applies to all remuneration paid from 1 January 2026 and has no code left for such hours.","Guidance and legislation differ, unresolved: both income-2026 Belcotax brochures keep field 2.176 'construction with registration system' under the 180-hour ceiling, which the 2026 statute no longer has. Neither brochure gives a reason or defines its '(*)' note. The notice on fiche 281.10 for income 2025 counts hours in the year they were worked, whenever paid; it concerns the employee's fiche, not the withholding exemption.","Guidance on the 280-hour ceiling (circular 2026/C/40, overtime worked until 31 December 2025) is recorded in lk-d4b2a9d3-7ab1-47fa-b89a-aa141d232b29; whether the administration applies it unchanged to the 2026 text is not stated.","Employee side: art. 154bis (lk-afe1853b-9049-4d80-aa73-173dbe78ea04) and annex III no. 45.2 KB/WIB 92 (withholding-rules-royal-decree-2026-07-24, art. 2) word the 280-hour rule as 'in de mate dat', whereas art. 2751 requires the road or rail works during all exempted overtime hours; the employer exemption follows art. 2751.","Declaration codes are in annex IIIbis KB/WIB 92 as amended by overtime-withholding-royal-decree-2026-07-22 (codes 51/52/58/59 repealed, 44/45 for the first 180 hours, 82/83 for road/rail); see lk-7801bf03-6473-42f5-a903-064dd8a2c1dd. Flie could at most supply overtime hour totals per worker and work type, and must not claim eligibility. Withholding-tax declarations and fiches 281.10 are made by the employer or social secretariat, not by Flie.","The gloss '240 voluntary overtime hours' comes from art. 43 of the Act of 15 July 2026, not from the quoted paragraph.","The rule for pay from 1 January 2027 is in lk-9961669c-8a82-4e68-95fb-433361188495.","'Art. 2751' in the extracted texts and in the claims is art. 275^1 (275/1); the superscript was lost in extraction.","Research proposition, not validated; empty arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"MIXED","relationships":[{"type":"SPLIT_FROM","target":"lk-d90aedcc-e5a2-4a6d-afa3-801a2fda39e7","evidenceIds":["e1","e4"],"note":"Successor for the period from 1 January 2026 to 31 December 2026, before the correction factor."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e31","e33"],"note":"Overtime worked from 1 January 2026 (art. 49 of the Act of 15 July 2026 and the FisconetPlus note). The exclusion of art. 38, 29°/1, starts on 1 April 2026 and the exclusion of the relance hours concerns 1 January to 31 March 2026, as the exceptions say."},"applicationUntil":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e44","e45","e46","e47"],"note":"Exclusive, for pay paid or granted from 1 January 2027: a twelfth paragraph then reduces the amount by the correction factor (arts. 19, 20 and 33 of the Programme Act of 30 May 2026). Ceilings and percentages stay the same."},"verifiedOn":"2026-12-25"}}
```

## lk-12f34629-cbf7-4f6f-9c93-d9bab7c81bbe

- inputSha256: `b0dded7186bcbc1452e6aaf8f8c5e07ec07bdfa9db4082740e411935dffb98cf`
- dependencyDigests: `{}`
- passages: itc-royal-decree-art-95-2-income-2026/p-8680ee2853a89adc54c50116 (context), itc-royal-decree-art-95-2-income-2026/p-7a7ad7f03c554ca6470be45e (cited), itc-royal-decree-art-95-2-income-2026/p-463b9794f97994f65d8a0df2 (context), itc-royal-decree-art-95-2-income-2026/p-7a64d1f99b5bfda8d0517202 (cited), itc-royal-decree-art-95-2-income-2026/p-0657d7cfdcfc0b5e880833df (context), circular-2020-c-38-withholding-exemption-construction-teams/p-be9a75684acc2399f2128642 (context), circular-2020-c-38-withholding-exemption-construction-teams/p-d30da88df3cd0277dbb441b3 (cited), circular-2020-c-38-withholding-exemption-construction-teams/p-b48bf6f85b557ca01570ac17 (cited), itc-royal-decree-annex-iiibis-income-2026/p-04f192827b5759a767bad39a (context), itc-royal-decree-annex-iiibis-income-2026/p-8663481c0926d7a1f5c35eba (cited), itc-royal-decree-annex-iiibis-income-2026/p-3c3723f0d83080f73482911a (context), itc-royal-decree-art-95-2-income-2027/p-ed9f06387940ebb2ca22f7fd (cited), itc-royal-decree-art-95-2-income-2027/p-f93b8491d5cb2174a6e1be9c (cited), itc-royal-decree-art-95-2-income-2027/p-9fd48b4cf2b22094bd37c3f8 (context), circular-2020-c-38-withholding-exemption-construction-teams/p-32b36fa593396f42b8bf341e (context), itc-royal-decree-art-95-2-income-2026/p-e39b278de038908f1da27f48 (cited), itc-royal-decree-art-95-2-income-2026/p-b76d7228b827c0f68b12b85e (context), itc-royal-decree-art-95-2-historical/p-32066e4eb1ef9733b390d30f (context), itc-royal-decree-art-95-2-historical/p-e79243d24847a147c2edd324 (cited), itc-royal-decree-art-95-2-historical/p-97ee3b20d507fdb3b1c1fca5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-12f34629-cbf7-4f6f-9c93-d9bab7c81bbe","kind":"obligation","title":"Until 31 December 2026: two withholding-tax returns to claim the construction team-work exemption (art. 95/2 KB/WIB 92, income code 57)","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"itc-royal-decree-art-95-2-income-2026","passageId":"p-7a7ad7f03c554ca6470be45e","quote":"twee afzonderlijke aangiften in de bedrijfsvoorheffing overleggen volgens het in §§ 2 en 3 vermelde onderscheid"},{"id":"e2","sourceId":"itc-royal-decree-art-95-2-income-2026","passageId":"p-7a64d1f99b5bfda8d0517202","quote":"§ 2. De eerste aangifte in de bedrijfsvoorheffing heeft betrekking op de aan al de werknemers betaalde of toegekende bezoldigingen"},{"id":"e3","sourceId":"circular-2020-c-38-withholding-exemption-construction-teams","passageId":"p-d30da88df3cd0277dbb441b3","quote":"Er moeten twee aangiftes in de bedrijfsvoorheffing worden opgesteld."},{"id":"e4","sourceId":"circular-2020-c-38-withholding-exemption-construction-teams","passageId":"p-d30da88df3cd0277dbb441b3","quote":"De te gebruiken code in het vak 'aard inkomen' is 57."},{"id":"e5","sourceId":"circular-2020-c-38-withholding-exemption-construction-teams","passageId":"p-d30da88df3cd0277dbb441b3","quote":"In de eerste aangifte die betrekking heeft op alle werknemers komt in het vak 'belastbare inkomsten' de door de werkgever voor die periode betaalde of toegekende belastbare bezoldigingen en in het vak 'verschuldigde BV', de ingehouden BV."},{"id":"e6","sourceId":"itc-royal-decree-annex-iiibis-income-2026","passageId":"p-8663481c0926d7a1f5c35eba","quote":"57 ploegenarbeid werken in onroerende staat (art. 2755, § 5, WIB 92)"},{"id":"e7","sourceId":"itc-royal-decree-art-95-2-income-2027","passageId":"p-f93b8491d5cb2174a6e1be9c","quote":"e) de in artikel 2755, § 5, van hetzelfde Wetboek, beoogde ondernemingen waarin in ploegverband werken in onroerende staat op locatie worden verricht"},{"id":"e8","sourceId":"circular-2020-c-38-withholding-exemption-construction-teams","passageId":"p-b48bf6f85b557ca01570ac17","quote":"De werkgever die of het uitzendkantoor dat aanspraak wenst te maken op de vrijstelling van doorstorting van de bedrijfsvoorheffing voor ploegenarbeid, draagt de bewijslast ervan."},{"id":"e9","sourceId":"itc-royal-decree-art-95-2-income-2027","passageId":"p-ed9f06387940ebb2ca22f7fd","quote":"treedt in werking op 01.01.2027 en is van toepassing op de bezoldigingen die vanaf die datum worden betaald of toegekend"},{"id":"e10","sourceId":"itc-royal-decree-art-95-2-income-2026","passageId":"p-e39b278de038908f1da27f48","quote":"7°/4 voor de in § 1, derde lid, 5°, e), bedoelde schuldenaars: een negatief bedrag gelijk aan het laagste van de volgende twee bedragen:"},{"id":"e11","sourceId":"itc-royal-decree-art-95-2-income-2026","passageId":"p-e39b278de038908f1da27f48","quote":"- 18 %, van de overeenkomstig artikel 31, tweede lid, 1° en 2°, van hetzelfde Wetboek, vastgestelde belastbare bezoldigingen van de in artikel 2755, § 5, van hetzelfde Wetboek bedoelde werknemers met uitsluiting van de premies, het dubbel vakantiegeld, de eindejaarspremie en de achterstallige bezoldigingen;"},{"id":"e12","sourceId":"itc-royal-decree-art-95-2-income-2026","passageId":"p-e39b278de038908f1da27f48","quote":"- de bedrijfsvoorheffing die werd ingehouden op de in het vorige streepje bedoelde bezoldigingen, in de mate dat deze zonder de toepassing van de in artikel 2755, § 5, van hetzelfde Wetboek, bedoelde vrijstelling, daadwerkelijk aan de Schatkist zou zijn doorgestort;"},{"id":"e13","sourceId":"itc-royal-decree-art-95-2-historical","passageId":"p-e79243d24847a147c2edd324","quote":"is van toepassing op de vanaf 01.04.2022 betaalde of toegekende bezoldigingen"},{"id":"e14","sourceId":"itc-royal-decree-art-95-2-income-2027","passageId":"p-f93b8491d5cb2174a6e1be9c","quote":"drie afzonderlijke aangiften in de bedrijfsvoorheffing overleggen volgens het in de paragrafen 2, 3 en 3/1 vermelde onderscheid"}],"actor":{"text":"Employer (withholding-tax debtor) or recognised temporary-work agency claiming the construction team-work exemption of art. 275/5, § 5 WIB 92.","evidenceIds":["e3","e7","e8"]},"action":{"text":"Files two separate withholding-tax returns for the period in which it paid or granted the remuneration: a first for all employees, with their taxable remuneration and the withholding tax withheld; a second only for the employees for whom the exemption is claimed, with income code 57, their eligible taxable remuneration and a negative amount of tax due.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"timing":[{"text":"Applies to remuneration paid or granted up to 31 December 2026.","evidenceIds":["e9"]}],"quantities":[{"text":"Second return: the negative amount is the lower of (a) 18 pct. of the taxable remuneration determined under art. 31, second paragraph, 1° and 2° WIB 92 of the workers of art. 275/5, § 5, excluding premiums, double holiday pay, the end-of-year bonus and arrears, and (b) the withholding tax withheld on that remuneration, to the extent that without the exemption it would actually have been paid over to the Treasury.","evidenceIds":["e10","e11","e12"]}],"limitations":["LR5 improvement 2026-12-25: split from lk-88603477-78d9-4482-abd9-18294a907d8b, which joined rules with different periods. This record holds the two returns for remuneration paid or granted from 1 April 2022 to 31 December 2026. The original keeps its text and history.","Filing is a task for payroll or the social secretariat, outside Flie. Art. 95/2 KB/WIB 92 and annex IIIbis are read in the FisconetPlus versions (administrative consolidation, not the authentic Gazette text).","The conditions for the exemption are in lk-e43c62b9-0e40-4c9a-86ab-810506fca10b; the amount per period is in lk-3117214e-6aa6-4ecf-9145-dca406be4374, lk-527d4839-b4d6-4135-ad4f-080da99733ce, lk-05454704-4d1f-4ba7-94f5-080ba88ab062, lk-beda6ec3-e0fc-4f2f-b2a7-4ec0d9306eb4 and lk-6b67c2de-1de1-4267-b035-744c7577f464.","The three returns from 1 January 2027 are in lk-5b44de28-dfa3-4721-8eee-189cd88224b7. Before 1 April 2022 the second return showed a percentage of the taxable remuneration without this lower-of rule (lk-3117214e-6aa6-4ecf-9145-dca406be4374, lk-527d4839-b4d6-4135-ad4f-080da99733ce, lk-05454704-4d1f-4ba7-94f5-080ba88ab062). Code 57 was added to annex IIIbis by the royal decree of 20 December 2020; which code was used before is not stated.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"MIXED","relationships":[{"type":"SPLIT_FROM","target":"lk-88603477-78d9-4482-abd9-18294a907d8b","evidenceIds":["e1","e2"],"note":"This record holds the two returns for remuneration paid or granted from 1 April 2022 to 31 December 2026."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-04-01","evidenceIds":["e13"],"note":"The separate item for construction team work and the rule for its negative amount apply to remuneration paid or granted from 1 April 2022. The duty to file two returns is older (royal decree of 22 August 2006)."},"applicationUntil":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e9","e14"],"note":"Exclusive: three returns are required for remuneration paid or granted from 1 January 2027."},"verifiedOn":"2026-12-25"}}
```

## lk-17d16042-741b-4cb2-b832-ee1664c1d415

- inputSha256: `eb8a38a9bde565b839383c2490860c476eb80495edfa2595c89e43506d232342`
- dependencyDigests: `{}`
- passages: income-tax-code-art-275-5-income-2026/p-4500cac5b5f4a47e21e163d6 (context), income-tax-code-art-275-5-income-2026/p-8e67ee0e9ea68f8ac2f18d59 (cited), income-tax-code-art-275-5-income-2026/p-5df3128b5bbbadbb8420ed5f (context), fisconet-automatic-indexation-aj-2027/p-c805368b9ec2a5a4d4a78269 (context), fisconet-automatic-indexation-aj-2027/p-7e08c58e363af5664ffd56ef (cited), fisconet-automatic-indexation-aj-2027/p-71e6c7b8afdc8753127f4750 (context), income-tax-code-art-275-5-income-2026/p-d7356a0779aadeba1702d2fc (cited), income-tax-code-art-275-5-income-2026/p-54f596b7fda72274795960da (context), circular-2020-c-38-withholding-exemption-construction-teams/p-6490e9c4b767e939e1318d64 (context), circular-2020-c-38-withholding-exemption-construction-teams/p-4378bc5f9a5a0216fceb0c33 (cited), circular-2020-c-38-withholding-exemption-construction-teams/p-78e3f990d86dfb99d9e909a6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-17d16042-741b-4cb2-b832-ee1664c1d415","kind":"threshold","title":"Until 31 December 2026: minimum gross hourly wage of EUR 17.64 for the construction team-work exemption (art. 275/5, § 5 WIB 92, indexed amount for income 2026)","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"income-tax-code-art-275-5-income-2026","passageId":"p-8e67ee0e9ea68f8ac2f18d59","quote":"en in zover deze ondernemingen aan de betrokken werknemers in de voormelde ploeg een bruto-uurloon toekennen of betalen, voor inhouding van de persoonlijke sociale zekerheidsbijdrage, van minstens 17,64 euro (geïndexeerd bedrag)."},{"id":"e2","sourceId":"fisconet-automatic-indexation-aj-2027","passageId":"p-7e08c58e363af5664ffd56ef","quote":"Minimumbedrag van het bruto-uurloon dat wordt gelijkgesteld met een ploegenpremie 13,75 17,64"},{"id":"e3","sourceId":"income-tax-code-art-275-5-income-2026","passageId":"p-d7356a0779aadeba1702d2fc","quote":"[geïndexeerde bedragen - inkomsten 2026 - Automatische indexering - aanslagjaar 2027"},{"id":"e4","sourceId":"circular-2020-c-38-withholding-exemption-construction-teams","passageId":"p-4378bc5f9a5a0216fceb0c33","quote":"Op 1 januari van elk jaar wordt dat bedrag, desgevallend verhoogd bij toepassing van het achtste lid, aangepast"}],"actor":{"text":"Employer claiming the construction team-work withholding exemption of art. 275/5, § 5 WIB 92.","evidenceIds":["e1"]},"action":{"text":"Can apply the exemption in 2026 only insofar as it pays or grants the team employees concerned a gross hourly wage, before deduction of the personal social security contribution, of at least EUR 17.64.","evidenceIds":["e1","e2"]},"quantities":[{"text":"EUR 17.64 per hour (base amount EUR 13.75).","evidenceIds":["e1","e2"]}],"limitations":["LR5 improvement 2026-12-25: split from lk-3efcbd27-046d-4ef6-a470-6639d8fc0ebe, which joined rules with different periods. This record holds the indexed amount for 2026. The original keeps its text and history.","The amount for 2027 is not in the archive. Do not use EUR 17.64 from 1 January 2027 without checking the figure FOD Financiën publishes. The lasting rule is in lk-9d9c2292-bbc0-4915-94b3-6c6d2b0ac5f8.","The FOD Financiën indexation notice for assessment year 2027 lists the amount under the heading 'Aj. 2026'; for withholding tax that means remuneration paid in 2026. 13.75 x 132.68 / 103.42 = 17.64, so it follows from indexation alone. The amount for 2025 was EUR 17.27 (notice for assessment year 2026).","Read in the FisconetPlus versions of art. 275/5 WIB 92 (administrative consolidation, not the authentic Gazette text). Circular 2020/C/38 of 2 March 2020 is guidance; it does not bind courts.","The other conditions of the exemption are in lk-e43c62b9-0e40-4c9a-86ab-810506fca10b; the rule that not every team member must reach the wage is in lk-947a7889-0c75-4b3d-8346-cc35af856a2b.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"MIXED","relationships":[{"type":"SPLIT_FROM","target":"lk-3efcbd27-046d-4ef6-a470-6639d8fc0ebe","evidenceIds":["e1","e2"],"note":"This record holds the indexed amount for 2026."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e3","e4"],"note":"Indexed amount for income 2026; the amount is adjusted on 1 January each year."},"applicationUntil":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e4","e3"],"note":"Exclusive: a newly indexed amount applies from 1 January 2027."},"verifiedOn":"2026-12-25"}}
```

## lk-292aa63b-f3f3-44cf-910e-240daf39896e

- inputSha256: `19a359f64c49976e1c3d631c13e2bbd32d61b2b08741c2921cd5fd2d3ffd393c`
- dependencyDigests: `{}`
- passages: pc124-cao-2005-12-22-working-time/p-1cb175964a2c8a4ba378d5e7 (context), pc124-cao-2005-12-22-working-time/p-6a4a6acde2616fc0174c6872 (cited), pc124-cao-2005-12-22-working-time/p-13b09560f1ab1d8787bbded3 (context), pc124-cao-2005-12-22-working-time/p-5e30c0204028d7a496562ce2 (context), pc124-cao-2005-12-22-working-time/p-5b4bec81a6f29b54a9e07fb5 (cited), pc124-cao-2005-12-22-working-time/p-ea9a12fc8486400494fa0966 (context), pc124-cao-2005-12-22-working-time/p-f1b48c3367ead4ddac11371f (context), pc124-cao-2005-12-22-working-time/p-58aaff95c440fed03e42dc72 (cited), pc124-cao-2005-12-22-working-time/p-a0583a6602a169e2ac122523 (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-cfa653571ac8d1b9138c018e (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-b705527a45529e9b8f0c366d (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-9d7b8f1f72cfec6d4f68f80c (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-87feb53f60354fd0b4c92e82 (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-74f189313191ff89daab2d55 (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-66a1e38918ef52bef0ce542a (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-5c09db3f4534820de13fceff (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-3edf293105fda25cbf24b70d (context), collective-agreements-act-1968/p-a7ce1092ff0d21bb87c13459 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (cited), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-cao-2009-10-08-working-time-amendment/p-cbb77b635638f7e296100605 (context), pc124-cao-2009-10-08-working-time-amendment/p-185983b95ce1a685f9468f56 (cited), pc124-cao-2009-10-08-working-time-amendment/p-dcbce402e73e173f235012f8 (context), pc124-working-time-cao-binding-2010-06-13/p-23b8e09ba284f61f6ec9d16d (context), pc124-working-time-cao-binding-2010-06-13/p-322805a475836fc11b80d51f (cited), pc124-working-time-cao-binding-2010-06-13/p-737de68523fec37119a5d17e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-292aa63b-f3f3-44cf-910e-240daf39896e","kind":"exception","title":"Historical (1 January 2006 to 30 September 2009): PC 124 working-time CAO 2005 art. 54 (original 2005 wording, replaced from 1 October 2009): Saturday work in building-materials trade with the worker's consent and joint-committee authorisation; equal compensatory rest the next week","actor":{"text":"Building-materials trading undertaking within PC 124 and its manual worker serving customers on Saturday.","evidenceIds":["e5","e6"]},"action":{"text":"HISTORICAL wording (1 January 2006 - 30 September 2009): May derogate from the mandatory Saturday rest (art. 8) for that worker, with the worker's agreement and authorisation of the joint committee requested from its chair via a signatory employers' organisation or directly on a special form; the worker employed on Saturday is entitled to compensatory rest equal to the Saturday hours, granted on a fixed day in the following week.","evidenceIds":["e1","e2","e3","e4","e7","e8","e9","e10","e11","e12","e13"]},"conditions":[{"text":"Worker consent and prior PC authorisation.","evidenceIds":["e1","e2"]}],"timing":[{"text":"Compensatory rest during the following week on a fixed day; CAO in force 1 January 2006.","evidenceIds":["e12","e14"]},{"text":"General binding force: the agreement (78810/CO/124) was made generally binding by the royal decree of 24 September 2006 (Belgian Official Gazette of 15 December 2006, Ed. 2), which reproduces it as its annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement entered into force on 1 January 2006, less than a year before 15 December 2006, so it binds all PC 124 employers and workers within its scope (art. 31 of that Act) from 1 January 2006, for art. 54 in this wording until it was replaced from 1 October 2009.","evidenceIds":["e15","e16","e17","e18","e19","e20","e21","e22","e23"]},{"text":"Art. 54 in this wording ended on 30 September 2009: art. 3 of the agreement of 8 October 2009 replaces it, in force from 1 October 2009 (art. 4).","evidenceIds":["e24","e26","e25"]}],"quantities":[{"text":"Rest equal to the hours worked on Saturday.","evidenceIds":["e10","e11"]}],"limitations":["Research package rq-9e1edc5299b4526ed466fff784e030a6. Deposited bilingual PC 124 CAO of 22 December 2005 on the organisation of working time (78810/CO/124; FOD WASO copy, authority CAO). It was made generally binding by the royal decree of 24 September 2006 (Belgian Official Gazette of 15 December 2006, Ed. 2), archived as pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 (see timing). In force 1 January 2006 for an indefinite period (art. 58). The PDF interleaves Dutch and French columns line by line; quotes are exact Dutch line fragments including OCR errors (e.g. \"ondememingen\", \"tôt\", \"période\").","Art. 54 is cited here in its original 2005 wording, kept as a historical record; it is no longer the text in force. The CAO of 8 October 2009 (96322/CO/124, now archived as source pc124-cao-2009-10-08-working-time-amendment) replaced art. 54 with effect from 1 October 2009; the current wording is the subject of proposition lk-beeeaf8e-832c-4e0d-afe2-508c519f9396. The replacement keeps the worker's agreement, the Joint Committee authorisation and the request procedure (first and second paragraphs) in substance and changes the third paragraph: the compensatory rest of equal duration is granted either on a fixed day in the following week or, per block of 8 hours, as full days on a Monday. The CAO of 26 June 2023 (source pc124-cao-2023-06-26-working-time-organisation, art. 5) then adds a paragraph allowing Saturday delivery of building materials (ready-mixed concrete excepted) by specific authorisation under the same procedure and conditions, with at least the category II wage for workers serving customers in undertakings that actually deliver on Saturday (separate proposition lk-8d11ab0d-fdc4-4460-86a0-bbcbdcb0bed0). The CAO of 12 June 2014 inserts an art. 53bis on Saturday work by students (replaced in 2023). Flie records hours and schedules only; it computes no pay and approves no regime. No executable rule; empty collections do not imply absence.","Only for building-materials trade, not general construction sites. Art. 53 (spreading over six days by agreement for tide-dependent works, etc.) and art. 53bis (added 2014, Saturday students) are not covered. Art. 8 (e13) is context."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-6a4a6acde2616fc0174c6872","quote":"Artikel 54. In akkoord met de arbeider en mits"},{"id":"e2","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-6a4a6acde2616fc0174c6872","quote":"machtiging van het Paritair Comité voor het"},{"id":"e3","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-6a4a6acde2616fc0174c6872","quote":"Bouwbedrijf, mag er afgeweken worden van de"},{"id":"e4","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-6a4a6acde2616fc0174c6872","quote":"verplichte rust op zaterdag voor de arbeider die die"},{"id":"e5","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-6a4a6acde2616fc0174c6872","quote":"dag ten dienste staat van het cliënteel in de"},{"id":"e6","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-6a4a6acde2616fc0174c6872","quote":"ondernemingen voor de handel in bouwmaterialen."},{"id":"e7","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-6a4a6acde2616fc0174c6872","quote":"De aanvraag tôt machtiging moet worden"},{"id":"e8","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-6a4a6acde2616fc0174c6872","quote":"een bijzonder formulier."},{"id":"e9","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-6a4a6acde2616fc0174c6872","quote":"De werkman die op zaterdag wordt tewerkgesteld"},{"id":"e10","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-6a4a6acde2616fc0174c6872","quote":"heeft recht op een inhaalrust waarvan de duur"},{"id":"e11","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-6a4a6acde2616fc0174c6872","quote":"gelijk is aan de op zaterdag gepresteerde uren die"},{"id":"e12","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-6a4a6acde2616fc0174c6872","quote":"op een vaste dag in de loop van de volgende week"},{"id":"e13","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-5b4bec81a6f29b54a9e07fb5","quote":"eerste vijf dagen van de week met verplichte rust"},{"id":"e14","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-58aaff95c440fed03e42dc72","quote":"treedt in werking op 1 januari 2006. Zij wordt"},{"id":"e15","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-cfa653571ac8d1b9138c018e","quote":"BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE"},{"id":"e16","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-cfa653571ac8d1b9138c018e","quote":"24 SEPTEMBER 2006. — Koninklijk besluit waarbij algemeen"},{"id":"e17","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-9d7b8f1f72cfec6d4f68f80c","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage"},{"id":"e18","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-9d7b8f1f72cfec6d4f68f80c","quote":"overgenomen collectieve arbeidsovereenkomst van 22 december 2005,"},{"id":"e19","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-87feb53f60354fd0b4c92e82","quote":"op 23 februari 2006 onder het nummer 78810/CO/124)"},{"id":"e20","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-5c09db3f4534820de13fceff","quote":"1 januari 2006. Zij wordt gesloten voor een onbepaalde tijd."},{"id":"e21","sourceId":"collective-agreements-act-1968","passageId":"p-577d811dd337a771f8867700","quote":"De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald."},{"id":"e22","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e23","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e24","sourceId":"pc124-cao-2009-10-08-working-time-amendment","passageId":"p-185983b95ce1a685f9468f56","quote":"Artikel 3. Artikel 54 van de voormelde CAO van 22"},{"id":"e25","sourceId":"pc124-working-time-cao-binding-2010-06-13","passageId":"p-322805a475836fc11b80d51f","quote":"Art. 4. Deze overeenkomst treedt in werking op 1 oktober 2009."},{"id":"e26","sourceId":"pc124-cao-2009-10-08-working-time-amendment","passageId":"p-185983b95ce1a685f9468f56","quote":"vervangen: suivante:"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2006-01-01","evidenceIds":["e14","e20"],"note":"Art. 58: the agreement is in force from 1 January 2006."},"applicationUntil":{"status":"KNOWN","value":"2009-10-01","evidenceIds":["e24","e26","e25"],"note":"Exclusive. Arts. 3 and 4 of the agreement of 8 October 2009 (96322) replace art. 54 from 1 October 2009. The later wording is in lk-beeeaf8e-832c-4e0d-afe2-508c519f9396."},"verifiedOn":"2026-12-25"}}
```

## lk-3f95a6e5-1b6a-4307-aeb2-a4a37adf6401

- inputSha256: `5ed7750d98fc98a46f2d78a5cd96d356bcbe11409dc848ae83c8241dd1264312`
- dependencyDigests: `{}`
- passages: itc-royal-decree-annex-iiibis-income-2026/p-04f192827b5759a767bad39a (cited), itc-royal-decree-annex-iiibis-income-2026/p-8663481c0926d7a1f5c35eba (context), overtime-withholding-royal-decree-2026-07-22/p-056780904c0878de4286d6ae (context), overtime-withholding-royal-decree-2026-07-22/p-04d36f9705bd1ab1fca0244d (cited), overtime-withholding-royal-decree-2026-07-22/p-44c09e65fd94fa4aac29182f (context), itc-royal-decree-annex-iiibis-income-2026/p-3c3723f0d83080f73482911a (cited), withholding-exemption-amendment-royal-decree-2024-12-20/p-937f57b53049c12c6c380756 (context), withholding-exemption-amendment-royal-decree-2024-12-20/p-2a18768ecc7480fcd23b5f2e (cited), withholding-exemption-amendment-royal-decree-2024-12-20/p-b3345a16e9a0b9bd58730c9c (context), overtime-withholding-royal-decree-2026-07-22/p-4db185bab5149d44f46b82c4 (context), overtime-withholding-royal-decree-2026-07-22/p-f8057eeefdf33518ea44b49c (cited), overtime-withholding-royal-decree-2026-07-22/p-d4e1fb73e1584bd41554b6e5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3f95a6e5-1b6a-4307-aeb2-a4a37adf6401","kind":"obligation","title":"From 1 January 2026: withholding-tax codes 44 and 45 cover the first 180 overtime hours of a worker, also for construction employers; codes 51, 52, 58 and 59 are repealed (annex IIIbis KB/WIB 92, remuneration paid or granted from 1 January 2026)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"itc-royal-decree-annex-iiibis-income-2026","passageId":"p-04f192827b5759a767bad39a","quote":"44 overwerk - eerste 180 uren - 50 of 100 pct. overwerktoeslag (Art. 2751, vierde lid, tweede streepje, en zesde lid, WIB 92)"},{"id":"e2","sourceId":"itc-royal-decree-annex-iiibis-income-2026","passageId":"p-04f192827b5759a767bad39a","quote":"45 overwerk - eerste 180 uren - 20 pct. overwerktoeslag (Art. 2751, vierde lid, eerste streepje, en zesde lid, WIB 92)"},{"id":"e3","sourceId":"itc-royal-decree-annex-iiibis-income-2026","passageId":"p-04f192827b5759a767bad39a","quote":"51 (opgeheven), 52 (opgeheven)"},{"id":"e4","sourceId":"overtime-withholding-royal-decree-2026-07-22","passageId":"p-04d36f9705bd1ab1fca0244d","quote":"nog geen toepassing heeft gevraagd van de vrijstelling van doorstorting van bedrijfsvoorheffing voor overwerk door middel van de overlegging van een in artikel 952"},{"id":"e5","sourceId":"itc-royal-decree-annex-iiibis-income-2026","passageId":"p-3c3723f0d83080f73482911a","quote":"bedoelde aangifte met vermelding van de code '55' wanneer deze werkgever in hetzelfde jaar voor dezelfde werknemer reeds de toepassing heeft gevraagd van de vrijstelling van doorstorting van bedrijfsvoorheffing voor de eerste 180 uren aan overwerk"},{"id":"e6","sourceId":"itc-royal-decree-annex-iiibis-income-2026","passageId":"p-3c3723f0d83080f73482911a","quote":"bedoelde aangifte met vermelding van de code '44';"},{"id":"e7","sourceId":"overtime-withholding-royal-decree-2026-07-22","passageId":"p-04d36f9705bd1ab1fca0244d","quote":"vermelde code '51' van rechtswege omgezet in code"},{"id":"e8","sourceId":"overtime-withholding-royal-decree-2026-07-22","passageId":"p-04d36f9705bd1ab1fca0244d","quote":"vermelde code '52' van rechtswege omgezet in code"},{"id":"e9","sourceId":"overtime-withholding-royal-decree-2026-07-22","passageId":"p-04d36f9705bd1ab1fca0244d","quote":"die betrekking heeft op overwerk dat in de loop van het kalenderjaar 2026 werd gepresteerd"},{"id":"e10","sourceId":"overtime-withholding-royal-decree-2026-07-22","passageId":"p-04d36f9705bd1ab1fca0244d","quote":"c) de code 51 wordt opgeheven;"},{"id":"e11","sourceId":"overtime-withholding-royal-decree-2026-07-22","passageId":"p-04d36f9705bd1ab1fca0244d","quote":"d) de code 52 wordt opgeheven;"},{"id":"e12","sourceId":"itc-royal-decree-annex-iiibis-income-2026","passageId":"p-04f192827b5759a767bad39a","quote":"58 (opgeheven), 59 (opgeheven)"},{"id":"e13","sourceId":"itc-royal-decree-annex-iiibis-income-2026","passageId":"p-04f192827b5759a767bad39a","quote":"is van toepassing op de bezoldigingen die vanaf 01.01.2026 worden betaald of toegekend"},{"id":"e14","sourceId":"overtime-withholding-royal-decree-2026-07-22","passageId":"p-04d36f9705bd1ab1fca0244d","quote":"in de code 44 worden de woorden \"eerste 130 uren\" vervangen door \"eerste 180 uren\""},{"id":"e15","sourceId":"withholding-exemption-amendment-royal-decree-2024-12-20","passageId":"p-2a18768ecc7480fcd23b5f2e","quote":"44 overwerk - eerste 130 uren - 50 of 100 pct. overwerktoeslag"},{"id":"e16","sourceId":"overtime-withholding-royal-decree-2026-07-22","passageId":"p-f8057eeefdf33518ea44b49c","quote":"is van toepassing op de bezoldigingen die vanaf 1 januari 2026 worden betaald of toegekend"}],"actor":{"text":"Employer claiming the overtime withholding-tax exemption of art. 275/1 WIB 92.","evidenceIds":["e4"]},"action":{"text":"Uses code 44 (overtime premium of 50 or 100 pct.) or code 45 (premium of 20 pct.) in the second withholding-tax return for the first 180 overtime hours. There is no separate code any more for works in immovable property.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Code 55 (hotel sector, not construction) may be used only once the first 180 overtime hours for that worker in that year were claimed under code 44.","evidenceIds":["e5","e6"]}],"timing":[{"text":"A return already filed with code 51 or 52 for overtime performed in calendar year 2026 is converted by law into code 44 or 45.","evidenceIds":["e7","e8","e9"]},{"text":"Codes 51, 52, 58 and 59 are repealed for remuneration paid or granted from 1 January 2026.","evidenceIds":["e10","e11","e12","e13"]}],"quantities":[{"text":"First 180 overtime hours under codes 44/45 (130 hours in the version for overtime performed from 1 June 2024).","evidenceIds":["e14","e1","e2","e15"]}],"limitations":["LR5 improvement 2026-12-25: split from lk-7801bf03-6473-42f5-a903-064dd8a2c1dd, which joined rules with different periods. This record holds codes 44 and 45 from 1 January 2026 and the repeal of codes 51, 52, 58 and 59. The original keeps its text and history.","Open: overtime performed in 2025 and paid in 2026. The 2024 version is keyed to overtime performed from 1 June 2024, the 2026 version to remuneration paid or granted from 1 January 2026; no archived text says which applies, and the 2026 version has no code for hours 131 to 180 performed in 2025. Ask the administration or a social secretariat before using a code for such hours.","The repealed codes are in lk-10b367f4-7483-4d30-ab19-98c0d31f5004; codes 82 and 83 for road and rail works are in lk-686c4323-4652-483d-8367-9b17a6aac0be; the 180-hour ceiling is in lk-d90aedcc-e5a2-4a6d-afa3-801a2fda39e7. From 1 January 2027 the exempted amount is reduced by a correction factor (lk-711fc805-b672-4921-a249-07837543b912), which does not change the codes.","Flie could at most supply overtime totals per worker, work type and month; the declaration and the choice of code remain with payroll or the social secretariat.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-7801bf03-6473-42f5-a903-064dd8a2c1dd","evidenceIds":["e1","e2"],"note":"This record holds codes 44 and 45 from 1 January 2026 and the repeal of codes 51, 52, 58 and 59."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e16","e13"],"note":"The royal decree of 22 July 2026 applies to remuneration paid or granted from 1 January 2026."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-4d53400f-1ff3-4224-b91c-e31202ee1f29

- inputSha256: `1c676a4bce5229430a7d8324b838114f3ca9283f7470a00deb6a083da4386ba7`
- dependencyDigests: `{}`
- passages: income-tax-code-art-289ter-1-income-2026/p-1a0398a7103f4a848e1a2c56 (cited), personal-income-tax-reform-act-2026-07-15/p-b66657c7c6c251484b74ca46 (context), personal-income-tax-reform-act-2026-07-15/p-fa3fb45a8c3744853caf3d1b (cited), personal-income-tax-reform-act-2026-07-15/p-7859d7db058d7e63c7598e94 (cited), personal-income-tax-reform-act-2026-07-15/p-c486a94a1427985de9fc7365 (cited), personal-income-tax-reform-act-2026-07-15/p-c708f3fc23bfc785426a8d62 (context), personal-income-tax-reform-act-2026-07-15/p-7fdd67ac7c15bfe6f32e0c53 (context), personal-income-tax-reform-act-2026-07-15/p-ce67732fa90dc08251bebdae (cited), personal-income-tax-reform-act-2026-07-15/p-d60998e122ddb597493b1ca8 (context), fisconet-automatic-indexation-aj-2027/p-f9e71d864cd94e08ae35842d (context), fisconet-automatic-indexation-aj-2027/p-a4e2b0ff2393f69ec7418336 (cited), fisconet-automatic-indexation-aj-2027/p-b34422692e57aaf6d43ed478 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4d53400f-1ff3-4224-b91c-e31202ee1f29","kind":"financial","title":"Fiscal work bonus (CIT 92, art. 289ter/1) for assessment years 2027 and 2028 (income 2026 and 2027): 33.14% of part A and 63% of part B of the social work bonus, base maximum EUR 970 (EUR 2,000 indexed for income 2026 only)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"income-tax-code-art-289ter-1-income-2026","passageId":"p-1a0398a7103f4a848e1a2c56","quote":"- 33,14 % van het bedrag van het luik A van de vermindering van de persoonlijke bijdragen van sociale zekerheid"},{"id":"e2","sourceId":"income-tax-code-art-289ter-1-income-2026","passageId":"p-1a0398a7103f4a848e1a2c56","quote":"- 63 % van het bedrag van het luik B van de vermindering van de persoonlijke bijdragen van sociale zekerheid"},{"id":"e3","sourceId":"income-tax-code-art-289ter-1-income-2026","passageId":"p-1a0398a7103f4a848e1a2c56","quote":"Het belastingkrediet mag per belastbaar tijdperk niet meer bedragen dan 2.000 euro (geïndexeerd bedrag)."},{"id":"e4","sourceId":"income-tax-code-art-289ter-1-income-2026","passageId":"p-1a0398a7103f4a848e1a2c56","quote":"inkomsten 2026 - Automatische indexering - aanslagjaar 2027"},{"id":"e5","sourceId":"personal-income-tax-reform-act-2026-07-15","passageId":"p-fa3fb45a8c3744853caf3d1b","quote":"2° in het tweede lid wordt in de bepaling onder het tweede streepje het percentage \"52,54 pct.\" vervangen door het percentage \"63 pct.\";"},{"id":"e6","sourceId":"personal-income-tax-reform-act-2026-07-15","passageId":"p-fa3fb45a8c3744853caf3d1b","quote":"4° in het derde lid wordt het bedrag \"765 euro\" vervangen door het bedrag \"970 euro\"."},{"id":"e7","sourceId":"personal-income-tax-reform-act-2026-07-15","passageId":"p-7859d7db058d7e63c7598e94","quote":"Art. 97. Artikel 96, 2° en 4°, is van toepassing vanaf aanslagjaar 2027."},{"id":"e8","sourceId":"personal-income-tax-reform-act-2026-07-15","passageId":"p-fa3fb45a8c3744853caf3d1b","quote":"1° in het tweede lid wordt in de bepaling onder het eerste streepje het percentage \"33,14 pct.\" vervangen door het percentage \"35 pct.\";"},{"id":"e9","sourceId":"personal-income-tax-reform-act-2026-07-15","passageId":"p-fa3fb45a8c3744853caf3d1b","quote":"3° in het tweede lid wordt in de bepaling onder het tweede streepje het percentage \"63 pct.\" vervangen door het percentage \"72 pct.\";"},{"id":"e10","sourceId":"personal-income-tax-reform-act-2026-07-15","passageId":"p-c486a94a1427985de9fc7365","quote":"Artikel 96, 1° en 3°, treedt in werking op 31 december 2027 en is van toepassing vanaf aanslagjaar 2029."},{"id":"e11","sourceId":"personal-income-tax-reform-act-2026-07-15","passageId":"p-ce67732fa90dc08251bebdae","quote":"de inkomsten die worden behaald vanaf 1 januari 2028 en verbonden zijn aan het aanslagjaar 2029"},{"id":"e12","sourceId":"fisconet-automatic-indexation-aj-2027","passageId":"p-a4e2b0ff2393f69ec7418336","quote":"3de lid Maximumbedrag van het belastingkrediet: 970 2.000"},{"id":"e13","sourceId":"income-tax-code-art-289ter-1-income-2026","passageId":"p-1a0398a7103f4a848e1a2c56","quote":"Er wordt een belastingkrediet verleend aan rijksinwoners en niet-inwoners voor wie de belasting overeenkomstig artikel 243/1 of 244 wordt berekend met lage lonen die onderworpen zijn:"}],"actor":{"text":"Employees receiving the social work bonus (reduction of personal social security contributions) under the Act of 20 December 1999.","evidenceIds":["e1","e2"]},"action":{"text":"The tax credit equals 33.14% of the part A reduction and 63% of the part B reduction actually granted on pay of the taxable period, up to a base maximum of EUR 970 (EUR 2,000 indexed for income 2026).","evidenceIds":["e1","e2","e3","e5","e6","e12"]},"conditions":[{"text":"For residents and for non-residents taxed under art. 243/1 or 244 CIT 92, with low wages under the social security schemes for employees or merchant seafarers that art. 289ter/1 names.","evidenceIds":["e13"]}],"timing":[{"text":"The 63% for part B and the base maximum of EUR 970 apply from assessment year 2027.","evidenceIds":["e5","e6","e7"]},{"text":"From assessment year 2029 part A becomes 35% and part B 72% (lk-20579d4c-31e2-421c-a3d8-64584c36e1ed).","evidenceIds":["e8","e9","e10"]}],"quantities":[{"text":"33.14% (part A), 63% (part B); base maximum EUR 970; indexed maximum EUR 2,000 for income 2026.","evidenceIds":["e1","e2","e3","e6","e12"]}],"limitations":["Split on 25 December 2026 from lk-0e3b8cbe-40ec-4a34-9e08-bfae85a2fbed, which joined rules with different periods. This record holds assessment years 2027 and 2028.","Years before: lk-5f4a6518-01f7-4386-b787-09ed1438a54e (income 2025) and lk-e59ceb7a-77fa-49a9-ad6a-f345f3a86a63 (income 2024). From income 2028: lk-20579d4c-31e2-421c-a3d8-64584c36e1ed.","The indexed maximum of EUR 2,000 is for income 2026 only, until 31 December 2026. The indexed maximum for income 2027 is not archived; the percentages and the base maximum of EUR 970 stay the same in 2027.","In practice the fiscal work bonus is granted through payroll withholding tax; that mechanism is in the withholding tax rules, not in these passages. Cross-check 2026-12-08: the preamble of withholding-rules-royal-decree-2026-07-24 (p-2c6e9e669a5b4fe02f66341f) cites the Act of 15 July 2026, art. 96, and states that the work bonus is strengthened from assessment year 2027, the very-low-wage component rising from 52.54 to 63 pct. for assessment years 2027 and 2028. Flie does not compute withholding tax; context for payroll export only.","Cross-check 2026-12-08 (parliamentary procedure page, not law): chamber-dossier-56k1243-income-tax-reform-2026 records the government bill reforming personal income tax as Chamber document 56K1243/001, filed 17 December 2025 under the art. 74 unicameral procedure (p-855b1ab689f05542785bbe94), urgency granted 15 January 2026 and adopted in plenary on 9 July 2026 (p-b89bef2a190eac73c06201e9; adopted text 56K1243/011, p-c282f9e40e3408e25619549b), Belgian Official Gazette no. 167. Contradiction: the same page gives 'Datum wet 29/07/2026' and 'Staatsblad datum 15/07/2026' (p-855b1ab689f05542785bbe94), whereas the archived Justel text personal-income-tax-reform-act-2026-07-15 is signed on 15 July 2026 (p-861875ccb1937cf26f7383f6) and published on 29 July 2026 (p-46da0a28d6f85078fc5b1bf1); the dossier page appears to swap the two dates, and the Justel text is followed. Current force not certified.","Cross-check 2026-12-09 (administrative notice, not law): fisconet-automatic-indexation-aj-2027 (FOD Financiën notice on the automatic indexation for assessment year 2027, updated to the Act of 15 July 2026) lists art. 289ter/1, third paragraph, 'Maximumbedrag van het belastingkrediet' with base amount 970 and indexed amount 2,000 for assessment year 2027, that is income 2026 (p-a4e2b0ff2393f69ec7418336), in table III.C, indexed with the coefficient of 2.0592 that the notice names for art. 289ter/1, third paragraph (p-64929b3aa53c805c97f76268). On the administration's reading the EUR 970 of the Act of 15 July 2026, like the bill's EUR 710 and 765, is a base amount that is indexed, not a nominal maximum; 970 times 2.0592 gives 1,997.42, and the rounding to 2,000 follows from art. 178 WIB 92 (next limitation). Flie does not compute withholding tax.","Cross-check 2026-12-09: income-tax-code-art-178-income-2026 (FisconetPlus consolidated art. 178 WIB 92; administrative publication) § 2, third paragraph (p-29ce69903a2d0c7516f60a93), rounds amounts after applying the coefficient to the nearest multiple of EUR 10, except amounts it lists (arts. 21, first paragraph, 14°, 66bis, third paragraph, 145/35, sixth paragraph, the kilometre allowance of art. 38, § 1, first paragraph, 14°, a, and art. 147); art. 289ter/1 is not among them, so 970 × 2.0592 = 1,997.42 rounds to EUR 2,000, provided the art. 289ter/1, third paragraph, maximum is indexed under art. 178 as the notice states. fisconet-automatic-indexation-aj-2026 (administrative notice, not law) lists the art. 289ter/1, third paragraph, maximum with base amount 765 and indexed amount 1,540 for assessment year 2026, that is income 2025 (p-1f5eda4bbb410d10884ae809), coefficient 2.0096 (p-8a2fa6b30136cecec1f1bd5c); 765 × 2.0096 = 1,537.34, rounded to 1,540. The bill's EUR 765 was thus also a base amount, not a nominal maximum. Flie does not compute withholding tax. Current force not certified.","Cross-check 2026-12-09 (round N): art. 289ter/1 is archived in two FisconetPlus versions (administrative publication, not the authentic Gazette text), income-tax-code-art-289ter-1-income-2026 (p-1a0398a7103f4a848e1a2c56) and income-tax-code-art-289ter-1-income-2027 (p-c3e416f82c27f37cdf49764a). Both read: tax credit for residents and non-residents taxed under art. 243/1 or 244 with low wages under the employee or merchant-seafarer social security schemes, equal to 33.14 % of part A and 63 % of part B of the reduction of personal social security contributions actually granted under art. 2, §§ 1/1 and 1/2, of the Act of 20 December 1999, at most EUR 2,000 (indexed amount) per taxable period, with arts. 174/1 and 178, § 3, first paragraph, 2°, applying to that amount; their note says the 63 % and the maximum paragraph apply from assessment year 2027 (Act of 15 July 2026, arts. 96 and 97). This confirms the figures from assessment year 2027 (part B 63 pct., part A still 33.14 pct.) and the EUR 2,000 indexed maximum from the indexation notice. The income-2027 version still shows the indexed amounts headed 'Inkomsten 2026', so no indexed maximum for income 2027 is archived. Flie does not compute withholding tax. Current force not certified.","Research proposition only; empty arrays do not establish the absence of conditions, exceptions or deadlines. Not legal advice and no executable rule."],"authorityType":"MIXED","relationships":[{"type":"SPLIT_FROM","target":"lk-0e3b8cbe-40ec-4a34-9e08-bfae85a2fbed","evidenceIds":["e1","e2","e3"],"note":"This record holds assessment years 2027 and 2028."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e7","e4","e5","e6"],"note":"Art. 97 of the Act of 15 July 2026: from assessment year 2027, which is income 2026."},"applicationUntil":{"status":"KNOWN","value":"2028-01-01","evidenceIds":["e10","e11"],"note":"Exclusive. Art. 97: other percentages apply from assessment year 2029. That this is income from 1 January 2028 is quoted from art. 95 of the same Act, which concerns another levy."},"verifiedOn":"2026-12-25"}}
```

## lk-5b44de28-dfa3-4721-8eee-189cd88224b7

- inputSha256: `d657feda9d7f4e63a1dc56d6ec4d09529f8e68590f0361ba4e0b83d2e6340408`
- dependencyDigests: `{}`
- passages: itc-royal-decree-art-95-2-income-2027/p-ed9f06387940ebb2ca22f7fd (cited), itc-royal-decree-art-95-2-income-2027/p-f93b8491d5cb2174a6e1be9c (cited), itc-royal-decree-art-95-2-income-2027/p-9fd48b4cf2b22094bd37c3f8 (context), itc-royal-decree-art-95-2-income-2027/p-0e777326a0300cb9dd479221 (cited), itc-royal-decree-art-95-2-income-2027/p-1a6940b9484865d0605f22d2 (cited), itc-royal-decree-art-95-2-income-2027/p-ce01a72912f7ca22d0a9d84b (context), itc-royal-decree-art-95-2-income-2027/p-04874a40738880a6503735a0 (cited), itc-royal-decree-art-95-2-income-2027/p-1c7be6c8c7e228d5c82032b9 (cited), itc-royal-decree-annex-iiibis-income-2026/p-04f192827b5759a767bad39a (context), itc-royal-decree-annex-iiibis-income-2026/p-8663481c0926d7a1f5c35eba (cited), itc-royal-decree-annex-iiibis-income-2026/p-3c3723f0d83080f73482911a (context), circular-2020-c-38-withholding-exemption-construction-teams/p-d30da88df3cd0277dbb441b3 (context), circular-2020-c-38-withholding-exemption-construction-teams/p-b48bf6f85b557ca01570ac17 (cited), circular-2020-c-38-withholding-exemption-construction-teams/p-32b36fa593396f42b8bf341e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5b44de28-dfa3-4721-8eee-189cd88224b7","kind":"obligation","title":"From 1 January 2027: three withholding-tax returns to claim the construction team-work exemption, the third for the correction factor (art. 95/2 KB/WIB 92 as amended by the royal decree of 20 November 2026)","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"itc-royal-decree-art-95-2-income-2027","passageId":"p-f93b8491d5cb2174a6e1be9c","quote":"drie afzonderlijke aangiften in de bedrijfsvoorheffing overleggen volgens het in de paragrafen 2, 3 en 3/1 vermelde onderscheid"},{"id":"e2","sourceId":"itc-royal-decree-art-95-2-income-2027","passageId":"p-1a6940b9484865d0605f22d2","quote":"§ 3/1. De derde aangifte in de bedrijfsvoorheffing heeft uitsluitend betrekking op de correctie van het bedrag van de bedrijfsvoorheffing dat ten gevolge van de toepassing van de in artikel 2750/2 van het Wetboek van de inkomstenbelastingen 1992 bedoelde correctiefactor effectief niet in de Schatkist moet worden gestort."},{"id":"e3","sourceId":"itc-royal-decree-art-95-2-income-2027","passageId":"p-1c7be6c8c7e228d5c82032b9","quote":"a) in het vak \"aard der inkomsten\": de code die is opgenomen in bijlage IIIbis;"},{"id":"e4","sourceId":"itc-royal-decree-annex-iiibis-income-2026","passageId":"p-8663481c0926d7a1f5c35eba","quote":"57 ploegenarbeid werken in onroerende staat (art. 2755, § 5, WIB 92)"},{"id":"e5","sourceId":"itc-royal-decree-art-95-2-income-2027","passageId":"p-04874a40738880a6503735a0","quote":"De eerste aangifte in de bedrijfsvoorheffing heeft betrekking op de aan al de werknemers betaalde of toegekende bezoldigingen"},{"id":"e6","sourceId":"itc-royal-decree-art-95-2-income-2027","passageId":"p-f93b8491d5cb2174a6e1be9c","quote":"e) de in artikel 2755, § 5, van hetzelfde Wetboek, beoogde ondernemingen waarin in ploegverband werken in onroerende staat op locatie worden verricht"},{"id":"e7","sourceId":"circular-2020-c-38-withholding-exemption-construction-teams","passageId":"p-b48bf6f85b557ca01570ac17","quote":"De werkgever die of het uitzendkantoor dat aanspraak wenst te maken op de vrijstelling van doorstorting van de bedrijfsvoorheffing voor ploegenarbeid, draagt de bewijslast ervan."},{"id":"e8","sourceId":"itc-royal-decree-art-95-2-income-2027","passageId":"p-1a6940b9484865d0605f22d2","quote":"1° voor de bezoldigingen die worden betaald of toegekend tussen 1 januari 2027 en 31 december 2027: code 92;\n2° voor de bezoldigingen die worden betaald of toegekend tussen 1 januari 2028 en 31 december 2028: code 93;\n3° voor de bezoldigingen die worden betaald of toegekend vanaf 1 januari 2029: code 94;"},{"id":"e9","sourceId":"itc-royal-decree-art-95-2-income-2027","passageId":"p-0e777326a0300cb9dd479221","quote":"7°/4 voor de in § 1, derde lid, 5°, e), bedoelde schuldenaars: een negatief bedrag gelijk aan het laagste van de volgende twee bedragen:"},{"id":"e10","sourceId":"itc-royal-decree-art-95-2-income-2027","passageId":"p-0e777326a0300cb9dd479221","quote":"- 18 %, van de overeenkomstig artikel 31, tweede lid, 1° en 2°, van hetzelfde Wetboek, vastgestelde belastbare bezoldigingen van de in artikel 2755, § 5, van hetzelfde Wetboek bedoelde werknemers met uitsluiting van de premies, het dubbel vakantiegeld, de eindejaarspremie en de achterstallige bezoldigingen;"},{"id":"e11","sourceId":"itc-royal-decree-art-95-2-income-2027","passageId":"p-0e777326a0300cb9dd479221","quote":"- de bedrijfsvoorheffing die werd ingehouden op de in het vorige streepje bedoelde bezoldigingen, in de mate dat deze zonder de toepassing van de in artikel 2755, § 5, van hetzelfde Wetboek, bedoelde vrijstelling, daadwerkelijk aan de Schatkist zou zijn doorgestort;"},{"id":"e12","sourceId":"itc-royal-decree-art-95-2-income-2027","passageId":"p-1a6940b9484865d0605f22d2","quote":"b) in het vak \"belastbare inkomsten\" een positief bedrag gelijk aan het totaal van het bedrag van de vrijstelling van doorstorting van bedrijfsvoorheffing dat voor die periode in het vak “verschuldigde bedrijfsvoorheffing” van één of meerdere in paragraaf 3 bedoelde tweede aangiftes werd opgenomen;\nc) in het vak \"verschuldigde bedrijfsvoorheffing\" een positief bedrag gelijk aan het bedrag dat in het vak \"belastbare inkomsten\" werd ingevuld, vermenigvuldigd met het percentage dat wordt bekomen door 100 pct. te verminderen met de in artikel 2750/2 van het Wetboek van de inkomstenbelastingen 1992 bedoelde correctiefactor."},{"id":"e13","sourceId":"itc-royal-decree-art-95-2-income-2027","passageId":"p-ed9f06387940ebb2ca22f7fd","quote":"treedt in werking op 01.01.2027 en is van toepassing op de bezoldigingen die vanaf die datum worden betaald of toegekend"}],"actor":{"text":"Employer (withholding-tax debtor) or recognised temporary-work agency claiming the construction team-work exemption of art. 275/5, § 5 WIB 92.","evidenceIds":["e1","e6","e7"]},"action":{"text":"Files three separate withholding-tax returns for the period in which it paid or granted the remuneration: a first for all employees, with their taxable remuneration and the withholding tax withheld; a second only for the employees for whom the exemption is claimed, with the code of annex IIIbis (57) and a negative amount of tax due; and a third only for the correction that follows from the correction factor of art. 275/0/2 WIB 92.","evidenceIds":["e1","e2","e3","e4","e5"]},"timing":[{"text":"The third return carries income code 92 for remuneration paid or granted in 2027, code 93 for 2028 and code 94 from 1 January 2029.","evidenceIds":["e8"]}],"quantities":[{"text":"Second return: the negative amount is the lower of (a) 18 pct. of the taxable remuneration determined under art. 31, second paragraph, 1° and 2° WIB 92 of the workers of art. 275/5, § 5, excluding premiums, double holiday pay, the end-of-year bonus and arrears, and (b) the withholding tax withheld on that remuneration, to the extent that without the exemption it would actually have been paid over to the Treasury.","evidenceIds":["e9","e10","e11"]},{"text":"Third return: the box 'belastbare inkomsten' shows a positive amount equal to the total exemption entered in the second return or returns for that period; the box 'verschuldigde bedrijfsvoorheffing' shows that amount multiplied by the percentage obtained by reducing 100 pct. by the correction factor.","evidenceIds":["e12"]}],"limitations":["LR5 improvement 2026-12-25: split from lk-88603477-78d9-4482-abd9-18294a907d8b, which joined rules with different periods. This record holds the three returns for remuneration paid or granted from 1 January 2027. The original keeps its text and history.","Filing is a task for payroll or the social secretariat, outside Flie. Art. 95/2 KB/WIB 92 and annex IIIbis are read in the FisconetPlus versions (administrative consolidation, not the authentic Gazette text).","The conditions for the exemption are in lk-e43c62b9-0e40-4c9a-86ab-810506fca10b; the amount per period is in lk-3117214e-6aa6-4ecf-9145-dca406be4374, lk-527d4839-b4d6-4135-ad4f-080da99733ce, lk-05454704-4d1f-4ba7-94f5-080ba88ab062, lk-beda6ec3-e0fc-4f2f-b2a7-4ec0d9306eb4 and lk-6b67c2de-1de1-4267-b035-744c7577f464.","The two returns until 31 December 2026 are in lk-12f34629-cbf7-4f6f-9c93-d9bab7c81bbe. The correction factor and its percentages per year are in lk-711fc805-b672-4921-a249-07837543b912.","Code 57 is read in the annex for income 2026; no archived text changes it for 2027.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"MIXED","relationships":[{"type":"SPLIT_FROM","target":"lk-88603477-78d9-4482-abd9-18294a907d8b","evidenceIds":["e1","e2"],"note":"This record holds the three returns for remuneration paid or granted from 1 January 2027."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e13"],"note":"In force on 1 January 2027 for remuneration paid or granted from that day (royal decree of 20 November 2026, art. 2)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-686c4323-4652-483d-8367-9b17a6aac0be

- inputSha256: `80ba65e9de5d47bae2f05458390fc834f72bc1567e3d87acdd07a4840ce4fbdc`
- dependencyDigests: `{}`
- passages: itc-royal-decree-annex-iiibis-income-2026/p-8663481c0926d7a1f5c35eba (context), itc-royal-decree-annex-iiibis-income-2026/p-3c3723f0d83080f73482911a (cited), overtime-withholding-royal-decree-2026-07-22/p-056780904c0878de4286d6ae (context), overtime-withholding-royal-decree-2026-07-22/p-04d36f9705bd1ab1fca0244d (cited), overtime-withholding-royal-decree-2026-07-22/p-44c09e65fd94fa4aac29182f (context), personal-income-tax-reform-act-2026-07-15/p-d8667bfabf2ab633b8052b27 (context), personal-income-tax-reform-act-2026-07-15/p-6e409bb31c9deec5af3084c8 (cited), personal-income-tax-reform-act-2026-07-15/p-37e6893031054149d376ced9 (cited), circular-2026-c-40-overtime-road-rail-works/p-54a4292a98469e7f1caf0de4 (context), circular-2026-c-40-overtime-road-rail-works/p-622059d831de21185a08567e (cited), circular-2026-c-40-overtime-road-rail-works/p-c35789d6576604266c7d7b47 (context), circular-2026-c-40-overtime-road-rail-works/p-6020d3f6273baf0bde43375b (context), circular-2026-c-40-overtime-road-rail-works/p-71d51ec4984d0c1bd8aae3db (cited), circular-2026-c-40-overtime-road-rail-works/p-d96ed5a6fd1e310303291a05 (context), overtime-withholding-royal-decree-2026-07-22/p-4db185bab5149d44f46b82c4 (context), overtime-withholding-royal-decree-2026-07-22/p-f8057eeefdf33518ea44b49c (cited), overtime-withholding-royal-decree-2026-07-22/p-d4e1fb73e1584bd41554b6e5 (context), itc-royal-decree-annex-iiibis-income-2026/p-04f192827b5759a767bad39a (cited), personal-income-tax-reform-act-2026-07-15/p-7a782c83d8bbe0f03aaf18e5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-686c4323-4652-483d-8367-9b17a6aac0be","kind":"obligation","title":"From 1 January 2026: withholding-tax codes 82 and 83 for overtime on road or rail works under the 280-hour ceiling (annex IIIbis KB/WIB 92, version for remuneration paid or granted from 1 January 2026)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"itc-royal-decree-annex-iiibis-income-2026","passageId":"p-3c3723f0d83080f73482911a","quote":"82 overwerk - wegen- of spoorwegwerken - 20 pct. overwerktoeslag (Art. 2751, vierde lid, eerste streepje en zevende lid, WIB 92)"},{"id":"e2","sourceId":"itc-royal-decree-annex-iiibis-income-2026","passageId":"p-3c3723f0d83080f73482911a","quote":"83 overwerk - wegen- of spoorwegwerken - 50 of 100 pct. overwerktoeslag (Art. 2751, vierde lid, tweede streepje en zevende lid, WIB 92)"},{"id":"e3","sourceId":"itc-royal-decree-annex-iiibis-income-2026","passageId":"p-3c3723f0d83080f73482911a","quote":"bedoelde aangifte met vermelding van de code '44', '45', of '55'."},{"id":"e4","sourceId":"overtime-withholding-royal-decree-2026-07-22","passageId":"p-04d36f9705bd1ab1fca0244d","quote":"nog geen toepassing heeft gevraagd van de vrijstelling van doorstorting van bedrijfsvoorheffing voor overwerk door middel van de overlegging van een in artikel 952"},{"id":"e5","sourceId":"personal-income-tax-reform-act-2026-07-15","passageId":"p-6e409bb31c9deec5af3084c8","quote":"voor de werkgevers die hoofdzakelijk wegenwerken, met uitsluiting van het aanleggen van ondergrondse leidingen en kabels, of spoorwegwerken uitvoeren waarvoor de overheid rechtstreeks of onrechtstreeks oplegt om in het weekend, op feestdagen of `s nachts te werken, op voorwaarde dat zij gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996"},{"id":"e6","sourceId":"personal-income-tax-reform-act-2026-07-15","passageId":"p-6e409bb31c9deec5af3084c8","quote":"voor de ondernemingen die erkend zijn voor uitzendarbeid op voorwaarde dat het verhoogde maximum enkel wordt toegepast voor de uitzendkrachten die ter beschikking zijn gesteld van de in het eerste streepje bedoelde werkgevers"},{"id":"e7","sourceId":"personal-income-tax-reform-act-2026-07-15","passageId":"p-6e409bb31c9deec5af3084c8","quote":"op voorwaarde dat het verhoogde maximum enkel wordt toegepast voor de werknemers die daadwerkelijk deze wegenwerken of spoorwegwerken hebben uitgevoerd tijdens alle overuren waarvoor de vrijstelling wordt gevraagd"},{"id":"e8","sourceId":"circular-2026-c-40-overtime-road-rail-works","passageId":"p-622059d831de21185a08567e","quote":"Deze keuzemogelijkheid mag niet leiden tot het uitstellen van het indienen van een tweede aangifte in de bedrijfsvoorheffing"},{"id":"e9","sourceId":"circular-2026-c-40-overtime-road-rail-works","passageId":"p-622059d831de21185a08567e","quote":"dus binnen de 15 dagen na het verstrijken van de maand waarin de bezoldigingen zijn betaald of toegekend"},{"id":"e10","sourceId":"circular-2026-c-40-overtime-road-rail-works","passageId":"p-622059d831de21185a08567e","quote":"Er zijn dan automatisch nalatigheidsintresten verschuldigd"},{"id":"e11","sourceId":"circular-2026-c-40-overtime-road-rail-works","passageId":"p-71d51ec4984d0c1bd8aae3db","quote":"elk jaar en per werknemer een keuze moet maken tussen de toepassing van:"},{"id":"e12","sourceId":"overtime-withholding-royal-decree-2026-07-22","passageId":"p-04d36f9705bd1ab1fca0244d","quote":"in de code 82 worden de woorden \"Art. 2751, vierde lid, eerste streepje en achtste lid, tweede streepje, WIB 92\" vervangen door de woorden \"Art. 2751, vierde lid, eerste streepje en zevende lid, WIB 92\""},{"id":"e13","sourceId":"overtime-withholding-royal-decree-2026-07-22","passageId":"p-04d36f9705bd1ab1fca0244d","quote":"in de code 83 worden de woorden \"Art. 2751, vierde lid, tweede streepje en achtste lid, tweede streepje, WIB 92\" vervangen door de woorden \"Art. 2751, vierde lid, tweede streepje en zevende lid, WIB 92\""},{"id":"e14","sourceId":"personal-income-tax-reform-act-2026-07-15","passageId":"p-6e409bb31c9deec5af3084c8","quote":"bepaalde maximum van 180 uren overwerk wordt opgetrokken tot 280 uren overwerk:"},{"id":"e15","sourceId":"overtime-withholding-royal-decree-2026-07-22","passageId":"p-f8057eeefdf33518ea44b49c","quote":"is van toepassing op de bezoldigingen die vanaf 1 januari 2026 worden betaald of toegekend"},{"id":"e16","sourceId":"itc-royal-decree-annex-iiibis-income-2026","passageId":"p-04f192827b5759a767bad39a","quote":"is van toepassing op de bezoldigingen die vanaf 01.01.2026 worden betaald of toegekend"},{"id":"e17","sourceId":"personal-income-tax-reform-act-2026-07-15","passageId":"p-37e6893031054149d376ced9","quote":"Dit hoofdstuk heeft uitwerking op 1 januari 2026 en is van toepassing op de overuren die vanaf die datum worden gepresteerd."}],"actor":{"text":"Employer or recognised temporary-work agency claiming the overtime withholding-tax exemption of art. 275/1 WIB 92 for road or rail works.","evidenceIds":["e4","e5","e6"]},"action":{"text":"Uses code 82 (overtime premium of 20 pct.) or code 83 (premium of 50 or 100 pct.) in the second withholding-tax return.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Only for employers that mainly carry out road works (excluding the laying of underground pipes and cables) or rail works for which the authorities directly or indirectly impose work at weekends, on public holidays or at night, that use the electronic presence registration system of chapter V, section 4 of the Welfare Act, and only for workers who actually carried out those works during all the overtime hours for which the exemption is claimed (art. 275/1, seventh paragraph, first dash). Recognised temporary-work agencies qualify for agency workers placed with such employers who meet the same condition (second dash).","evidenceIds":["e5","e7","e6"]},{"text":"Only if no overtime exemption under codes 44, 45 or 55 was yet claimed for that worker in that year.","evidenceIds":["e4","e3"]},{"text":"Guidance (circular 2026/C/40, written for the 2024 version): the employer chooses each year and per worker between the ordinary ceiling and the 280-hour route, and may not postpone the second return until the hours of the year are known. That return is in principle filed with the first, within 15 days after the month of payment. A later change is possible by corrective returns, with automatic late-payment interest where more withholding tax becomes due.","evidenceIds":["e8","e9","e10","e11"]}],"timing":[{"text":"The royal decree of 22 July 2026 keeps both codes: it only changes their reference from art. 275/1, eighth paragraph, second dash, to the seventh paragraph and corrects 'spoorwerkwerken' to 'spoorwegwerken'.","evidenceIds":["e12","e13"]}],"quantities":[{"text":"Ceiling of 280 overtime hours per worker and per year, instead of 180.","evidenceIds":["e14"]}],"limitations":["LR5 improvement 2026-12-25: split from lk-7801bf03-6473-42f5-a903-064dd8a2c1dd, which joined rules with different periods. This record holds codes 82 and 83 (road and rail works) in the version of the royal decree of 22 July 2026. The original keeps its text and history.","The earlier version is in lk-90b4e56a-0a80-46de-aeaf-a9ea56fbd925; codes 44 and 45 are in lk-3f95a6e5-1b6a-4307-aeb2-a4a37adf6401; the 280-hour ceiling itself is in lk-d90aedcc-e5a2-4a6d-afa3-801a2fda39e7. From 1 January 2027 the exempted amount is reduced by a correction factor (lk-711fc805-b672-4921-a249-07837543b912), which does not change the codes.","Flie could at most supply overtime totals per worker, work type and month; the declaration and the choice of code remain with payroll or the social secretariat.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"MIXED","relationships":[{"type":"SPLIT_FROM","target":"lk-7801bf03-6473-42f5-a903-064dd8a2c1dd","evidenceIds":["e1","e2"],"note":"This record holds codes 82 and 83 (road and rail works) in the version of the royal decree of 22 July 2026."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e15","e16","e17"],"note":"The royal decree of 22 July 2026 applies to remuneration paid or granted from 1 January 2026. The statutory conditions apply to overtime performed from the same day (Act of 15 July 2026, art. 49)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-6b67c2de-1de1-4267-b035-744c7577f464

- inputSha256: `78d932aa03fa08e6737c64a50689d09d71672977262d3409e06e26b05eb7db4e`
- dependencyDigests: `{}`
- passages: income-tax-code-art-275-5-income-2027/p-260e749426cb893288df202a (context), income-tax-code-art-275-5-income-2027/p-42491392f68060728172f5e4 (cited), income-tax-code-art-275-5-income-2027/p-05c5ecaf689b1bf8e6a66cf4 (context), programme-act-2026-05-30-justel/p-d84001388ad2d9bd15290314 (context), programme-act-2026-05-30-justel/p-6e7ef91816540a1536bef8d5 (cited), programme-act-2026-05-30-justel/p-7629edeb2b331e62b24af4f8 (context), income-tax-code-art-275-5-income-2027/p-02caee5fd1a4a2f5bfa30278 (cited), income-tax-code-art-275-5-income-2027/p-e708ee3c0dc9ad5bb8633cef (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6b67c2de-1de1-4267-b035-744c7577f464","kind":"financial","title":"From 1 January 2027: construction team-work exemption of 18% of the eligible taxable remuneration, at most the withholding tax withheld, then reduced by the correction factor (97% in 2027) (art. 275/5, § 5 WIB 92)","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"income-tax-code-art-275-5-income-2027","passageId":"p-42491392f68060728172f5e4","quote":"bepaald op 18 % van het totaal van de belastbare bezoldigingen van al de betrokken werknemers samen."},{"id":"e2","sourceId":"income-tax-code-art-275-5-income-2027","passageId":"p-42491392f68060728172f5e4","quote":"Het bedrag van de bedrijfsvoorheffing dat op grond van de bepalingen van deze paragraaf niet in de Schatkist moet worden gestort, en dat in geen geval hoger kan zijn dan de bedrijfsvoorheffing die op de bezoldigingen van de werknemers op wie deze paragraaf van toepassing is, wordt ingehouden, wordt gereduceerd in verhouding tot de in artikel 2750/2 bedoelde correctiefactor."},{"id":"e3","sourceId":"programme-act-2026-05-30-justel","passageId":"p-6e7ef91816540a1536bef8d5","quote":"- tussen 1 januari 2027 en 31 december 2027: 97 pct.;\n- tussen 1 januari 2028 en 31 december 2028: 93,35 pct.;\n- vanaf 1 januari 2029: 95,9 pct."},{"id":"e4","sourceId":"programme-act-2026-05-30-justel","passageId":"p-6e7ef91816540a1536bef8d5","quote":"De Koning kan jaarlijks bij een besluit vastgesteld na overleg in de Ministerraad en ten laatste op 31 december van het jaar dat voorafgaat aan het jaar waar de correctiefactor betrekking op heeft en dat ten laatste op 31 december 2028 de in het eerste lid bedoelde percentages aanpassen"},{"id":"e5","sourceId":"income-tax-code-art-275-5-income-2027","passageId":"p-02caee5fd1a4a2f5bfa30278","quote":"en § 5, twaalfde lid (ingevoegd), treedt in werking op 01.01.2027 (art. 24 en 33, progW 30.05.2026 - B.S. 01.06.2026; Numac: 2026003986)"}],"actor":{"text":"Qualifying employer in construction team work (art. 275/5, § 5 WIB 92).","evidenceIds":["e1"]},"action":{"text":"Need not pay over to the Treasury an amount of withheld withholding tax equal to 18 per cent of the total taxable remuneration of all the employees concerned together. That amount may never exceed the withholding tax withheld on their remuneration and is reduced in proportion to the correction factor of art. 275/0/2.","evidenceIds":["e1","e2"]},"quantities":[{"text":"18 per cent of the eligible remuneration, at most the withholding tax withheld.","evidenceIds":["e1","e2"]},{"text":"Correction factor: 97 per cent for remuneration paid or granted in 2027, 93.35 per cent in 2028 and 95.9 per cent from 1 January 2029. The King may adjust these percentages yearly by decree, for each year at the latest by 31 December of the preceding year and no later than 31 December 2028.","evidenceIds":["e3","e4"]}],"limitations":["LR5 improvement 2026-12-25: split from lk-f9606072-baa0-40f5-bc8b-616f45a5b745, which joined rules with different periods. This record holds the 18 per cent with the limit and the correction factor from 1 January 2027. The original keeps its text and history.","Other periods: 3 per cent in 2018 (lk-3117214e-6aa6-4ecf-9145-dca406be4374), 6 per cent in 2019 (lk-527d4839-b4d6-4135-ad4f-080da99733ce), 18 per cent from 1 January 2020 (lk-05454704-4d1f-4ba7-94f5-080ba88ab062), from 1 April 2022 (lk-beda6ec3-e0fc-4f2f-b2a7-4ec0d9306eb4) and from 1 January 2027 with a correction factor (lk-6b67c2de-1de1-4267-b035-744c7577f464). This record is one of them.","The calculation base is in lk-af28442c-efe7-45ce-b7b3-15ea6f595905 and the conditions are in lk-e43c62b9-0e40-4c9a-86ab-810506fca10b. The 2018 and 2022 Acts are read as Justel texts, art. 275/5 and art. 95/2 KB/WIB 92 as FisconetPlus versions, not as authentic Gazette images.","The correction factor for all exemptions is in lk-711fc805-b672-4921-a249-07837543b912; whether the King has adjusted its percentages was not verified. The third return for the correction is in lk-5b44de28-dfa3-4721-8eee-189cd88224b7. The factor changes the amount, not the 18 per cent.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-f9606072-baa0-40f5-bc8b-616f45a5b745","evidenceIds":["e1","e2"],"note":"This record holds the 18 per cent with the limit and the correction factor from 1 January 2027."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e5"],"note":"The twelfth paragraph of § 5 enters into force on 1 January 2027 (Programme Act of 30 May 2026, arts. 24 and 33)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-805d9412-7638-4f5c-bc2a-66b157e7c063

- inputSha256: `5dc008d4c71d82c13b29546d5bc8baa2f55714bb3e3f035ce45c341faeca3031`
- dependencyDigests: `{}`
- passages: income-tax-code-art-275-1-income-2026/p-0c61dd0d642cda39f6a10ef7 (cited), income-tax-code-art-275-1-income-2026/p-7be0f569a2c820eb982d6790 (cited), itc-royal-decree-art-95-1-income-2026/p-d599d9e6f359c5d379e8c418 (cited), overtime-relief-royal-decree-2007-06-03/p-bea7f67a54af61edaa9fa887 (context), overtime-relief-royal-decree-2007-06-03/p-94a0dd1733abe485aebb82e7 (cited), overtime-relief-royal-decree-2007-06-03/p-12d0667663bae88f93a24b65 (context), overtime-relief-royal-decree-2007-06-03/p-e272379ab8be5c3c3ec53da1 (context), overtime-relief-royal-decree-2007-06-03/p-3b23947bba14cfd5a81936e5 (cited), overtime-relief-royal-decree-2007-06-03/p-97b370dea0edd7267137080f (context), income-tax-code-art-275-1-income-2027/p-813cbf9ad5acd7fb4020ffc9 (cited), interprofessional-agreement-2023-2024-act-2023-07-31/p-287dc36de1a066891c939948 (context), interprofessional-agreement-2023-2024-act-2023-07-31/p-164afd79d7277336e2973557 (cited), interprofessional-agreement-2023-2024-act-2023-07-31/p-a371fb6c2402026b724af2f5 (context), various-fiscal-provisions-act-2026-02-10/p-9538f5ae2620ff4d1798990a (context), various-fiscal-provisions-act-2026-02-10/p-ce8b9af85c8cd411f28dd9ee (cited), various-fiscal-provisions-act-2026-02-10/p-6b41d99aff1ab9f8a49869ef (context), programme-act-2026/p-7db90b6cf7cf296e77c7f072 (context), programme-act-2026/p-6ddb6a41b98cf86ba71cdfda (cited), programme-act-2026/p-c413117258a104c27d2b409b (context), programme-act-2026/p-f77dbd677a25736631d407d1 (context), programme-act-2026/p-12bd71bb5e282e08996dcfb9 (cited), programme-act-2026/p-dd0dc6844b499ac3b1b91071 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-805d9412-7638-4f5c-bc2a-66b157e7c063","kind":"financial","title":"KB/WIB 92 art. 95/1, from 1 January 2026 until 31 December 2026 (before the correction factor of 2027): the part of payroll withholding tax on overtime that the employer need not pay over (art. 275/1 ITC 1992) is raised from 24.75% to 32.19% for an hour with a 20% statutory premium and to 41.25% for an hour with a 50 or 100% premium","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"income-tax-code-art-275-1-income-2026","passageId":"p-7be0f569a2c820eb982d6790","quote":"bezoldigingen betalen of toekennen die betrekking hebben op door de werknemer gepresteerd overwerk, en die krachtens artikel 270, eerste lid, 1°, schuldenaar zijn van de bedrijfsvoorheffing op die bezoldigingen, worden ervan vrijgesteld een deel van de bedrijfsvoorheffing die verschuldigd is op de belastbare bezoldigingen waarin de bezoldigingen zijn begrepen die betrekking hebben op door de werknemer gepresteerd overwerk dat, overeenkomstig artikel 29 van de arbeidswet van 16 maart 1971 of artikel 7 van het koninklijk besluit nr. 213 van 26 september 1983 betreffende de arbeidsduur in de ondernemingen die onder het paritair comité voor het bouwbedrijf ressorteren, recht geeft op een wettelijke overwerktoeslag, in de Schatkist te storten, op voorwaarde dat de genoemde voorheffing volledig op die bezoldigingen wordt ingehouden."},{"id":"e2","sourceId":"income-tax-code-art-275-1-income-2026","passageId":"p-7be0f569a2c820eb982d6790","quote":"De niet te storten bedrijfsvoorheffing bedraagt 24,75 % van het bruto bedrag van de bezoldigingen dat als berekeningsgrondslag heeft gediend voor de berekening van de overwerktoeslag."},{"id":"e3","sourceId":"itc-royal-decree-art-95-1-income-2026","passageId":"p-d599d9e6f359c5d379e8c418","quote":"In uitvoering van artikel 2751, vierde lid, van het Wetboek van de inkomstenbelastingen 1992, wordt het in het derde lid van datzelfde artikel vermelde percentage van 24,75 % verhoogd tot:"},{"id":"e4","sourceId":"itc-royal-decree-art-95-1-income-2026","passageId":"p-d599d9e6f359c5d379e8c418","quote":"- 32,19 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 20 % van toepassing is;"},{"id":"e5","sourceId":"itc-royal-decree-art-95-1-income-2026","passageId":"p-d599d9e6f359c5d379e8c418","quote":"- 41,25 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 50 of 100 % van toepassing is."},{"id":"e6","sourceId":"income-tax-code-art-275-1-income-2026","passageId":"p-7be0f569a2c820eb982d6790","quote":"De vrijstelling geldt per jaar en per werknemer slechts voor de eerste 180 uren die hij als overwerk presteert."},{"id":"e7","sourceId":"income-tax-code-art-275-1-income-2026","passageId":"p-7be0f569a2c820eb982d6790","quote":"Het in het zesde lid bepaalde maximum van 180 uren overwerk wordt opgetrokken tot 280 uren overwerk:"},{"id":"e8","sourceId":"income-tax-code-art-275-1-income-2026","passageId":"p-7be0f569a2c820eb982d6790","quote":"De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, het in het derde lid bedoelde percentage verhogen tot maximaal:"},{"id":"e9","sourceId":"income-tax-code-art-275-1-income-2026","passageId":"p-7be0f569a2c820eb982d6790","quote":"De vrijstelling van doorstorting van de bedrijfsvoorheffing is niet van toepassing op het overwerk dat in aanmerking komt voor de toepassing van artikel 38, § 1, eerste lid, 29°/1 en 30°."},{"id":"e10","sourceId":"overtime-relief-royal-decree-2007-06-03","passageId":"p-94a0dd1733abe485aebb82e7","quote":"Dit besluit is van toepassing op de vanaf 1 april 2007 betaalde of toegekende bezoldigingen betreffende uren die als overwerk zijn gepresteerd."},{"id":"e11","sourceId":"overtime-relief-royal-decree-2007-06-03","passageId":"p-3b23947bba14cfd5a81936e5","quote":"Bekrachtigd met uitwerking op de datum van zijn inwerkingtreding bij W 2008-07-24/35, art. 12"},{"id":"e12","sourceId":"itc-royal-decree-art-95-1-income-2026","passageId":"p-d599d9e6f359c5d379e8c418","quote":"Art. 951, tweede lid (opgeheven), is van toepassing op de bezoldigingen die vanaf 01.01.2022 worden betaald of toegekend (art. 3 en 12, 2de lid, progW 27.12.2021 - B.S. 31.12.2021; Numac: 2021043625)"},{"id":"e13","sourceId":"income-tax-code-art-275-1-income-2027","passageId":"p-813cbf9ad5acd7fb4020ffc9","quote":"wordt gereduceerd in verhouding tot de in artikel 2750/2 bedoelde correctiefactor"},{"id":"e14","sourceId":"income-tax-code-art-275-1-income-2027","passageId":"p-813cbf9ad5acd7fb4020ffc9","quote":"treedt in werking op 01.01.2027"},{"id":"e15","sourceId":"income-tax-code-art-275-1-income-2026","passageId":"p-7be0f569a2c820eb982d6790","quote":"op voorwaarde dat de genoemde voorheffing volledig op die bezoldigingen wordt ingehouden."},{"id":"e16","sourceId":"income-tax-code-art-275-1-income-2026","passageId":"p-7be0f569a2c820eb982d6790","quote":"wordt opgetrokken tot 360 uren voor de werkgevers die ressorteren onder het paritair comité voor het hotelbedrijf"},{"id":"e17","sourceId":"income-tax-code-art-275-1-income-2026","passageId":"p-7be0f569a2c820eb982d6790","quote":"heeft uitwerking op 01.01.2026 en is van toepassing op de overuren die vanaf die datum worden gepresteerd"},{"id":"e18","sourceId":"income-tax-code-art-275-1-income-2026","passageId":"p-0c61dd0d642cda39f6a10ef7","quote":"elfde lid, treedt in werking op 01.04.2026 en is van toepassing op de overuren die vanaf die datum worden gepresteerd"},{"id":"e19","sourceId":"interprofessional-agreement-2023-2024-act-2023-07-31","passageId":"p-164afd79d7277336e2973557","quote":"de vrijstelling van doorstorten van bedrijfsvoorheffing bedoeld in artikel 2751 van hetzelfde Wetboek"},{"id":"e20","sourceId":"interprofessional-agreement-2023-2024-act-2023-07-31","passageId":"p-164afd79d7277336e2973557","quote":"zijn niet van toepassing op het overwerk dat in aanmerking komt voor de in paragraaf 1 bedoelde vrijstelling."},{"id":"e21","sourceId":"various-fiscal-provisions-act-2026-02-10","passageId":"p-ce8b9af85c8cd411f28dd9ee","quote":"\"4° de bezoldigingen met betrekking tot 120 vrijwillige overuren die tijdens de periode van 1 januari 2026 tot en met 31 maart 2026 overeenkomstig artikel 2 worden gepresteerd.\""},{"id":"e22","sourceId":"programme-act-2026","passageId":"p-6ddb6a41b98cf86ba71cdfda","quote":"Art. 33. Deze afdeling treedt in werking op 1 januari 2027."},{"id":"e23","sourceId":"programme-act-2026","passageId":"p-12bd71bb5e282e08996dcfb9","quote":"Het bedrag van de bedrijfsvoorheffing dat op grond van de overige bepalingen van dit artikel niet in de Schatkist moet worden gestort, wordt gereduceerd in verhouding tot de in artikel 2750/2 bedoelde correctiefactor."}],"actor":{"text":"Employers that withhold payroll tax on the pay for overtime that gives a right to an overtime premium under art. 29 of the Labour Act of 16 March 1971 or art. 7 of royal decree no. 213 of 26 September 1983 (construction joint committee), within the scope of art. 275/1 ITC 1992.","evidenceIds":["e1","e2"]},"action":{"text":"Need not pay over a part of the withholding tax, at a percentage of the gross pay used as the calculation base for the overtime premium that art. 95/1 raises above the 24.75% of the Code.","evidenceIds":["e2","e3","e4","e5"]},"conditions":[{"text":"The payroll tax must be withheld in full on the pay concerned (art. 275/1, first paragraph, of the Code).","evidenceIds":["e15"]},{"text":"The raised rates apply within the hour ceilings of the Code, which the decree does not change: 180 hours per year and worker, 280 hours in the cases the Code lists, 360 hours under the hotel joint committee (not construction). The ceilings are recorded in lk-d90aedcc-e5a2-4a6d-afa3-801a2fda39e7.","evidenceIds":["e6","e7","e16"]},{"text":"No construction-specific rate: the decree distinguishes only by the statutory overtime premium of the hour (20%, or 50 or 100%). Construction enters only through art. 7 of royal decree no. 213 as a source of a statutory premium and through the hour ceilings.","evidenceIds":["e4","e5","e1"]},{"text":"The rates are the maxima the Code allows the King to set (art. 275/1, fourth paragraph, which art. 95/1 cites).","evidenceIds":["e3","e8"]}],"exceptions":[{"text":"Not for overtime that qualifies for the exemption of art. 38, § 1, first paragraph, 29°/1 or 30° (exempt voluntary overtime). The reference to 29°/1 applies to overtime worked from 1 April 2026; before that date only 30° was excluded.","evidenceIds":["e9","e18"]},{"text":"Nor for voluntary overtime that qualifies for the income-tax exemption of the 'relance' hours (art. 9, § 3, of the Act of 31 July 2023): for 2026, 120 hours worked from 1 January to 31 March 2026.","evidenceIds":["e19","e20","e21"]}],"timing":[{"text":"Set by the royal decree of 3 June 2007 for overtime pay paid or granted from 1 April 2007, confirmed by the Act of 24 July 2008 (art. 12).","evidenceIds":["e10","e11"]},{"text":"In the version for income 2026 the overtime rates are the only paragraph left; the second paragraph was repealed for remuneration from 1 January 2022. The amendment history of art. 95/1 is recorded in lk-61fd2755-c590-4499-aa69-d5eb053452ee.","evidenceIds":["e12"]},{"text":"From 1 January 2027 the amount not paid over is reduced in proportion to the correction factor of art. 2750/2 ITC (version for income 2027; recorded in lk-711fc805-b672-4921-a249-07837543b912).","evidenceIds":["e13","e14"]}],"quantities":[{"text":"32.19% for an overtime hour with a 20% statutory premium; 41.25% for an hour with a 50 or 100% premium; instead of 24.75%.","evidenceIds":["e4","e5","e2"]}],"limitations":["Source: FisconetPlus consolidated text of the royal decree implementing the Income Tax Code 1992 (KB/WIB 92), version for income 2026, read with the FisconetPlus versions of the Code and the Justel text of the royal decree of 3 June 2007. FisconetPlus is an administrative consolidation; the Belgian Official Gazette text governs. Read 9 December 2026.","From 1 January 2027 the same rates are followed by the reduction with the correction factor. The successor of lk-d90aedcc-e5a2-4a6d-afa3-801a2fda39e7 that starts on that date states the rule for that period, and lk-711fc805-b672-4921-a249-07837543b912 holds the percentages of the factor.","Which statutory premium an hour carries (20%, 50% or 100%), and therefore which rate applies, follows from the Labour Act and royal decree no. 213, not from this decree; not examined here.","For Flie: overtime hours recorded in approved time entries can be totalled per worker for payroll, but the tax reduction and the withholding exemption are computed by the employer or social secretariat; Flie must not compute or claim them.","Split on 23 December 2026 from lk-6132bfd7-107a-4814-b28f-b4ae1d584ba7; this record states only the employer's withholding tax not paid over (art. 95/1).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-6132bfd7-107a-4814-b28f-b4ae1d584ba7","evidenceIds":["e2"],"note":"Atomic successor: the employer's withholding tax not paid over (art. 95/1)."},{"type":"IMPLEMENTS","target":"lk-d90aedcc-e5a2-4a6d-afa3-801a2fda39e7","evidenceIds":["e2"],"note":"Art. 95/1 implements art. 275/1 ITC 1992, whose hour ceilings that record holds."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e17"],"note":"Latest start among the parts this record states for the whole period: the ceilings of 180, 280 and 360 hours of art. 275/1 as amended by the Act of 15 July 2026 apply to overtime worked from 1 January 2026. The rates of art. 95/1 themselves have applied to pay from 1 April 2007, with other ceilings. The exclusion of art. 38, 29°/1, starts later, on 1 April 2026, as the exception says."},"applicationUntil":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e13","e14","e22","e23"],"note":"Exclusive, for pay paid or granted from 1 January 2027: from then the amount that need not be paid over is reduced by a correction factor (arts. 19, 20 and 33 of the Programme Act of 30 May 2026). The 32.19% and 41.25% rates themselves are not repealed."},"verifiedOn":"2026-12-25"}}
```

## lk-9961669c-8a82-4e68-95fb-433361188495

- inputSha256: `f609e96af4345babac30c8c63fab27925373e3c948f3062d9546922250cd519e`
- dependencyDigests: `{}`
- passages: income-tax-code-art-275-1-income-2027/p-813cbf9ad5acd7fb4020ffc9 (cited), itc-royal-decree-art-95-1-income-2026/p-d599d9e6f359c5d379e8c418 (cited), programme-act-2026/p-f77dbd677a25736631d407d1 (cited), programme-act-2026/p-12bd71bb5e282e08996dcfb9 (cited), programme-act-2026/p-dd0dc6844b499ac3b1b91071 (context), welfare-act-1996/p-e8f95c7194d40eae7e49cb27 (context), welfare-act-1996/p-339778fe3192c901481f11f3 (cited), welfare-act-1996/p-d03fc06e3dd6188a0260f476 (context), welfare-act-1996/p-fee3bfac3d569f2235fc79c7 (cited), welfare-act-1996/p-0a8f45901d2b6dd94223209b (context), programme-act-2026/p-73f552ae7e0c95023b28fbf8 (context), programme-act-2026/p-7db90b6cf7cf296e77c7f072 (context), programme-act-2026/p-6ddb6a41b98cf86ba71cdfda (cited), programme-act-2026/p-c413117258a104c27d2b409b (context), kb-wib-92-amendment-royal-decree-2026-11-20-correction-factor/p-160e4420d8f4ab4e68a49326 (context), kb-wib-92-amendment-royal-decree-2026-11-20-correction-factor/p-d0d0aaaf4afae404c69d6a0b (cited), kb-wib-92-amendment-royal-decree-2026-11-20-correction-factor/p-cecef2ba15bc42409d3b7211 (cited), kb-wib-92-amendment-royal-decree-2026-11-20-correction-factor/p-2f6bf02d128c6d1fbd1d1c1d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9961669c-8a82-4e68-95fb-433361188495","kind":"threshold","title":"Art. 275^1 WIB 92, from 1 January 2027 (pay paid or granted from that date): overtime withholding exemption of 24.75% of the overtime-premium base, raised by art. 95/1 KB/WIB 92 to 32.19% for hours with a 20% premium and 41.25% for hours with a 50 or 100% premium, for the first 180 hours (280 hours for imposed road/rail works with electronic presence registration), then reduced by the correction factor of art. 275^0/2","jurisdiction":"BE","regulatoryIds":["REG-2c4bad74-a7af-4510-89b3-81d0c6065a48","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"income-tax-code-art-275-1-income-2027","passageId":"p-813cbf9ad5acd7fb4020ffc9","quote":"recht geeft op een wettelijke overwerktoeslag, in de Schatkist te storten, op voorwaarde dat de genoemde voorheffing volledig op die bezoldigingen wordt ingehouden"},{"id":"e2","sourceId":"income-tax-code-art-275-1-income-2027","passageId":"p-813cbf9ad5acd7fb4020ffc9","quote":"die vallen onder categorie 1 zoals bedoeld in artikel 330 van de programmawet van 24 december 2002"},{"id":"e3","sourceId":"income-tax-code-art-275-1-income-2027","passageId":"p-813cbf9ad5acd7fb4020ffc9","quote":"artikel 7 van het koninklijk besluit nr. 213 van 26 september 1983 betreffende de arbeidsduur in de ondernemingen die onder het paritair comité voor het bouwbedrijf ressorteren"},{"id":"e4","sourceId":"income-tax-code-art-275-1-income-2027","passageId":"p-813cbf9ad5acd7fb4020ffc9","quote":"De niet te storten bedrijfsvoorheffing bedraagt 24,75 % van het bruto bedrag van de bezoldigingen dat als berekeningsgrondslag heeft gediend voor de berekening van de overwerktoeslag."},{"id":"e5","sourceId":"itc-royal-decree-art-95-1-income-2026","passageId":"p-d599d9e6f359c5d379e8c418","quote":"In uitvoering van artikel 2751, vierde lid, van het Wetboek van de inkomstenbelastingen 1992, wordt het in het derde lid van datzelfde artikel vermelde percentage van 24,75 % verhoogd tot:"},{"id":"e6","sourceId":"itc-royal-decree-art-95-1-income-2026","passageId":"p-d599d9e6f359c5d379e8c418","quote":"- 32,19 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 20 % van toepassing is;"},{"id":"e7","sourceId":"itc-royal-decree-art-95-1-income-2026","passageId":"p-d599d9e6f359c5d379e8c418","quote":"- 41,25 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 50 of 100 % van toepassing is."},{"id":"e8","sourceId":"income-tax-code-art-275-1-income-2027","passageId":"p-813cbf9ad5acd7fb4020ffc9","quote":"wordt gereduceerd in verhouding tot de in artikel 2750/2 bedoelde correctiefactor"},{"id":"e9","sourceId":"programme-act-2026","passageId":"p-12bd71bb5e282e08996dcfb9","quote":"Het bedrag van de bedrijfsvoorheffing dat op grond van de overige bepalingen van dit artikel niet in de Schatkist moet worden gestort, wordt gereduceerd in verhouding tot de in artikel 2750/2 bedoelde correctiefactor."},{"id":"e10","sourceId":"income-tax-code-art-275-1-income-2027","passageId":"p-813cbf9ad5acd7fb4020ffc9","quote":"voor de werkgevers die hoofdzakelijk wegenwerken, met uitsluiting van het aanleggen van ondergrondse leidingen en kabels, of spoorwegwerken uitvoeren waarvoor de overheid rechtstreeks of onrechtstreeks oplegt om in het weekend, op feestdagen of"},{"id":"e11","sourceId":"income-tax-code-art-275-1-income-2027","passageId":"p-813cbf9ad5acd7fb4020ffc9","quote":"op voorwaarde dat zij gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk bedoeld elektronisch aanwezigheidsregistratiesysteem"},{"id":"e12","sourceId":"income-tax-code-art-275-1-income-2027","passageId":"p-813cbf9ad5acd7fb4020ffc9","quote":"op voorwaarde dat het verhoogde maximum enkel wordt toegepast voor de werknemers die daadwerkelijk deze wegenwerken of spoorwegwerken hebben uitgevoerd tijdens alle overuren waarvoor de vrijstelling wordt gevraagd"},{"id":"e13","sourceId":"income-tax-code-art-275-1-income-2027","passageId":"p-813cbf9ad5acd7fb4020ffc9","quote":"voor de ondernemingen die erkend zijn voor uitzendarbeid op voorwaarde dat het verhoogde maximum enkel wordt toegepast voor de uitzendkrachten die ter beschikking zijn gesteld van de in het eerste streepje bedoelde werkgevers"},{"id":"e14","sourceId":"welfare-act-1996","passageId":"p-339778fe3192c901481f11f3","quote":"Aanwezigheidsregistratiesysteem"},{"id":"e15","sourceId":"welfare-act-1996","passageId":"p-fee3bfac3d569f2235fc79c7","quote":"Voor elke tijdelijke of mobiele bouwplaats wordt de aanwezigheid van elke natuurlijke persoon"},{"id":"e16","sourceId":"income-tax-code-art-275-1-income-2027","passageId":"p-813cbf9ad5acd7fb4020ffc9","quote":"moet de werkgever, ter gelegenheid van zijn aangifte in de bedrijfsvoorheffing, het bewijs leveren dat de werknemers in hoofde van wie de vrijstelling wordt gevraagd overwerk hebben gepresteerd"},{"id":"e17","sourceId":"programme-act-2026","passageId":"p-f77dbd677a25736631d407d1","quote":"- tussen 1 januari 2027 en 31 december 2027: 97 pct.;"},{"id":"e18","sourceId":"programme-act-2026","passageId":"p-f77dbd677a25736631d407d1","quote":"die wordt ingehouden op de bezoldigingen die worden betaald of toegekend"},{"id":"e19","sourceId":"income-tax-code-art-275-1-income-2027","passageId":"p-813cbf9ad5acd7fb4020ffc9","quote":"De vrijstelling van doorstorting van de bedrijfsvoorheffing is niet van toepassing op het overwerk dat in aanmerking komt voor de toepassing van artikel 38, § 1, eerste lid, 29°/1 en 30°."},{"id":"e20","sourceId":"income-tax-code-art-275-1-income-2027","passageId":"p-813cbf9ad5acd7fb4020ffc9","quote":"treedt in werking op 01.01.2027"},{"id":"e21","sourceId":"programme-act-2026","passageId":"p-6ddb6a41b98cf86ba71cdfda","quote":"Art. 33. Deze afdeling treedt in werking op 1 januari 2027."},{"id":"e22","sourceId":"kb-wib-92-amendment-royal-decree-2026-11-20-correction-factor","passageId":"p-d0d0aaaf4afae404c69d6a0b","quote":"De derde aangifte in de bedrijfsvoorheffing heeft uitsluitend betrekking op de correctie van het bedrag van de bedrijfsvoorheffing"},{"id":"e23","sourceId":"kb-wib-92-amendment-royal-decree-2026-11-20-correction-factor","passageId":"p-cecef2ba15bc42409d3b7211","quote":"Dit besluit treedt in werking op 1 januari 2027 en is van toepassing op de bezoldigingen die vanaf die datum worden betaald of toegekend."},{"id":"e24","sourceId":"income-tax-code-art-275-1-income-2027","passageId":"p-813cbf9ad5acd7fb4020ffc9","quote":"De vrijstelling geldt per jaar en per werknemer slechts voor de eerste 180 uren die hij als overwerk presteert."},{"id":"e25","sourceId":"income-tax-code-art-275-1-income-2027","passageId":"p-813cbf9ad5acd7fb4020ffc9","quote":"wordt opgetrokken tot 360 uren voor de werkgevers die ressorteren onder het paritair comité voor het hotelbedrijf"}],"actor":{"text":"Employers subject to the Act of 5 December 1968 for workers under the Labour Act of 16 March 1971 in category 1 (art. 330 Programme Act of 24 December 2002), recognised temporary work agencies for such workers, and the listed public companies, that withhold payroll tax on remuneration for overtime.","evidenceIds":["e1","e2"]},"action":{"text":"Are exempted from paying over to the Treasury part of the payroll withholding tax on remuneration for overtime that gives right to a legal overtime premium under art. 29 Labour Act or art. 7 of royal decree no. 213 (construction joint committee): the statutory 24.75% of the gross remuneration used as the basis for the overtime premium (third paragraph), which art. 95/1 KB/WIB 92, under the fourth paragraph, raises to 32.19% for an hour with a 20% statutory overtime premium and 41.25% for an hour with a 50 or 100% premium. The resulting amount is then reduced in proportion to the correction factor of art. 2750/2 (twelfth paragraph).","evidenceIds":["e1","e3","e4","e5","e6","e7","e8","e9"]},"conditions":[{"text":"The payroll withholding tax must be withheld in full on that remuneration.","evidenceIds":["e1"]},{"text":"The 280-hour ceiling applies only to employers mainly carrying out road works (excluding laying underground pipes and cables) or rail works that the authorities directly or indirectly require at weekends, on public holidays or at night, that use the electronic presence registration system of chapter V, section 4 of the Welfare Act of 4 August 1996, and only for workers who actually performed those works during all overtime hours for which the exemption is claimed; temporary work agencies qualify for agency workers placed with such employers on the same condition of actual works.","evidenceIds":["e10","e11","e12","e13"]},{"text":"Chapter V, section 4 of the Welfare Act is the section 'Aanwezigheidsregistratiesysteem' on presence registration on temporary or mobile construction sites (arts. 31bis ff.).","evidenceIds":["e14","e15"]},{"text":"The employer must prove, with its withholding-tax declaration, that the workers concerned performed overtime giving right to a legal overtime premium in the declared period; the King sets the proof details.","evidenceIds":["e16"]},{"text":"The correction factor depends on when the pay is paid or granted, not on when the overtime was worked: 97% for pay in 2027. The percentages for later years and the power of the King to change them are in lk-711fc805-b672-4921-a249-07837543b912.","evidenceIds":["e17","e18"]}],"exceptions":[{"text":"The exemption does not apply to overtime that qualifies for the income-tax exemption of art. 38, § 1, first paragraph, 29°/1 (240 voluntary overtime hours) and 30°.","evidenceIds":["e19"]}],"timing":[{"text":"The twelfth paragraph of art. 2751 (reduction by the correction factor) enters into force on 1 January 2027 (Programme Act of 30 May 2026, arts. 20 and 33). The other paragraphs are the same as for overtime worked from 1 January 2026.","evidenceIds":["e20","e9","e21"]},{"text":"From 1 January 2027 the royal decree of 20 November 2026 adds a third withholding-tax return used only to correct the amount that, because of the correction factor of art. 2750/2, effectively need not be paid over; it applies to remuneration paid or granted from that date.","evidenceIds":["e22","e23"]}],"quantities":[{"text":"24.75% of the overtime-premium base, raised to 32.19% for an hour with a 20% statutory premium and 41.25% for an hour with a 50 or 100% premium; correction factor 97% for pay in 2027; 180 hours per worker per year; 280 hours for qualifying road/rail works; 360 hours applies to the hotel joint committee (not construction).","evidenceIds":["e4","e5","e6","e7","e17","e24","e10","e25"]}],"limitations":["Sources: FisconetPlus consolidated text of art. 2751 WIB 92 for income 2027 and the Programme Act of 30 May 2026. FisconetPlus is an administrative consolidation; the Belgian Official Gazette text governs.","Art. 95/1 KB/WIB 92 is archived only in the version for income 2026, which shows no end date; the royal decree of 20 November 2026 amends only art. 95/2. Other changes to art. 95/1 for 2027 were not checked.","The statute names chapter V, section 4 of the Welfare Act (construction-site presence registration, arts. 31bis ff.), not a named service; whether an equivalent 'other automatic registration method' under art. 31ter, § 1, 2° satisfies the condition, and how 'use' is proven, are not stated.","Guidance on the 280-hour ceiling (circular 2026/C/40, overtime worked until 31 December 2025) is recorded in lk-d4b2a9d3-7ab1-47fa-b89a-aa141d232b29; whether it also holds for later years is not stated. The employee side (art. 154bis) is in lk-afe1853b-9049-4d80-aa73-173dbe78ea04.","The gloss '240 voluntary overtime hours' comes from art. 43 of the Act of 15 July 2026, not from the quoted paragraph.","The declaration codes for 2027 were not checked. Flie could at most supply overtime hour totals per worker and work type, and must not claim eligibility. Withholding-tax declarations and fiches 281.10 are made by the employer or social secretariat, not by Flie.","The rule for pay until 31 December 2026 is in lk-06e5c1aa-2473-4ae2-9202-ad8fd4dbac64.","'Art. 2751' in the extracted texts and in the claims is art. 275^1 (275/1); the superscript was lost in extraction.","Research proposition, not validated; empty arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-d90aedcc-e5a2-4a6d-afa3-801a2fda39e7","evidenceIds":["e8","e4"],"note":"Successor for the period from 1 January 2027, with the correction factor."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e20","e21","e18"],"note":"Arts. 19, 20 and 33 of the Programme Act of 30 May 2026: the correction factor applies to pay paid or granted from 1 January 2027, also for overtime worked earlier. The same exemption without the factor applied before."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text. The correction factor changes by year (lk-711fc805-b672-4921-a249-07837543b912); later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-beda6ec3-e0fc-4f2f-b2a7-4ec0d9306eb4

- inputSha256: `a1fc6d43c9b789c0f82eda4be3b9ac820bcdeecef63648381d9c5d345cde1e98`
- dependencyDigests: `{}`
- passages: income-tax-code-art-275-5-income-2026/p-4500cac5b5f4a47e21e163d6 (context), income-tax-code-art-275-5-income-2026/p-8e67ee0e9ea68f8ac2f18d59 (cited), income-tax-code-art-275-5-income-2026/p-5df3128b5bbbadbb8420ed5f (context), itc-royal-decree-art-95-2-income-2026/p-0657d7cfdcfc0b5e880833df (context), itc-royal-decree-art-95-2-income-2026/p-e39b278de038908f1da27f48 (cited), itc-royal-decree-art-95-2-income-2026/p-b76d7228b827c0f68b12b85e (context), tax-financial-provisions-act-2022-11-20/p-5faa41b7d15c0bd78de7ff1e (context), tax-financial-provisions-act-2022-11-20/p-0aa0eaf49c8a3796dbdc04f4 (cited), tax-financial-provisions-act-2022-11-20/p-039fb0b7577a7852610495b6 (context), economic-growth-social-cohesion-act-2018-03-26/p-25fe60fca0642f935065d107 (context), economic-growth-social-cohesion-act-2018-03-26/p-2a1735492197e926af86c112 (cited), economic-growth-social-cohesion-act-2018-03-26/p-3e5318dd317914cb8317a67e (context), itc-royal-decree-art-95-2-historical/p-32066e4eb1ef9733b390d30f (context), itc-royal-decree-art-95-2-historical/p-e79243d24847a147c2edd324 (cited), itc-royal-decree-art-95-2-historical/p-97ee3b20d507fdb3b1c1fca5 (context), income-tax-code-art-275-5-income-2027/p-02caee5fd1a4a2f5bfa30278 (cited), income-tax-code-art-275-5-income-2027/p-e708ee3c0dc9ad5bb8633cef (context)

```json
{"schemaVersion":"1.2.0","id":"lk-beda6ec3-e0fc-4f2f-b2a7-4ec0d9306eb4","kind":"financial","title":"1 April 2022 to 31 December 2026: construction team-work exemption of 18% of the eligible taxable remuneration, at most the withholding tax withheld (art. 275/5, § 5 WIB 92; art. 95/2 KB/WIB 92)","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"income-tax-code-art-275-5-income-2026","passageId":"p-8e67ee0e9ea68f8ac2f18d59","quote":"Voor de ondernemingen bedoeld in het eerste lid wordt de vrijstelling bedoeld in paragraaf 1 bepaald op 18 % van het totaal van de belastbare bezoldigingen van al de betrokken werknemers samen."},{"id":"e2","sourceId":"itc-royal-decree-art-95-2-income-2026","passageId":"p-e39b278de038908f1da27f48","quote":"7°/4 voor de in § 1, derde lid, 5°, e), bedoelde schuldenaars: een negatief bedrag gelijk aan het laagste van de volgende twee bedragen:"},{"id":"e3","sourceId":"itc-royal-decree-art-95-2-income-2026","passageId":"p-e39b278de038908f1da27f48","quote":"- 18 %, van de overeenkomstig artikel 31, tweede lid, 1° en 2°, van hetzelfde Wetboek, vastgestelde belastbare bezoldigingen van de in artikel 2755, § 5, van hetzelfde Wetboek bedoelde werknemers met uitsluiting van de premies, het dubbel vakantiegeld, de eindejaarspremie en de achterstallige bezoldigingen;"},{"id":"e4","sourceId":"itc-royal-decree-art-95-2-income-2026","passageId":"p-e39b278de038908f1da27f48","quote":"- de bedrijfsvoorheffing die werd ingehouden op de in het vorige streepje bedoelde bezoldigingen, in de mate dat deze zonder de toepassing van de in artikel 2755, § 5, van hetzelfde Wetboek, bedoelde vrijstelling, daadwerkelijk aan de Schatkist zou zijn doorgestort;"},{"id":"e5","sourceId":"tax-financial-provisions-act-2022-11-20","passageId":"p-0aa0eaf49c8a3796dbdc04f4","quote":"2° in het derde lid worden de woorden \"3 pct.\" vervangen door de woorden \"18 pct.\";"},{"id":"e6","sourceId":"economic-growth-social-cohesion-act-2018-03-26","passageId":"p-2a1735492197e926af86c112","quote":"Vanaf 1 januari 2019 bedraagt het percentage bedoeld in het derde lid 6 pct. en vanaf 1 januari 2020 bedraagt het percentage 18 pct."},{"id":"e7","sourceId":"itc-royal-decree-art-95-2-historical","passageId":"p-e79243d24847a147c2edd324","quote":"is van toepassing op de vanaf 01.04.2022 betaalde of toegekende bezoldigingen"},{"id":"e8","sourceId":"income-tax-code-art-275-5-income-2027","passageId":"p-02caee5fd1a4a2f5bfa30278","quote":"en § 5, twaalfde lid (ingevoegd), treedt in werking op 01.01.2027 (art. 24 en 33, progW 30.05.2026 - B.S. 01.06.2026; Numac: 2026003986)"}],"actor":{"text":"Qualifying employer in construction team work (art. 275/5, § 5 WIB 92).","evidenceIds":["e1"]},"action":{"text":"Need not pay over to the Treasury an amount of withheld withholding tax equal to 18 per cent of the total taxable remuneration of all the employees concerned together, and at most the withholding tax withheld on that remuneration.","evidenceIds":["e1","e2","e3","e4"]},"timing":[{"text":"Since 10 December 2022 the 18 per cent stands in § 5, third paragraph itself; before, it followed from the phasing rule of the Act of 26 March 2018 (Act of 20 November 2022, art. 50).","evidenceIds":["e5","e6"]}],"quantities":[{"text":"The lower of 18 per cent of the eligible remuneration and the withholding tax withheld on it, to the extent that without the exemption it would actually have been paid over to the Treasury.","evidenceIds":["e2","e3","e4"]}],"limitations":["LR5 improvement 2026-12-25: split from lk-f9606072-baa0-40f5-bc8b-616f45a5b745, which joined rules with different periods. This record holds the 18 per cent from 1 April 2022 to 31 December 2026. The original keeps its text and history.","Other periods: 3 per cent in 2018 (lk-3117214e-6aa6-4ecf-9145-dca406be4374), 6 per cent in 2019 (lk-527d4839-b4d6-4135-ad4f-080da99733ce), 18 per cent from 1 January 2020 (lk-05454704-4d1f-4ba7-94f5-080ba88ab062), from 1 April 2022 (lk-beda6ec3-e0fc-4f2f-b2a7-4ec0d9306eb4) and from 1 January 2027 with a correction factor (lk-6b67c2de-1de1-4267-b035-744c7577f464). This record is one of them.","The calculation base is in lk-af28442c-efe7-45ce-b7b3-15ea6f595905 and the conditions are in lk-e43c62b9-0e40-4c9a-86ab-810506fca10b. The 2018 and 2022 Acts are read as Justel texts, art. 275/5 and art. 95/2 KB/WIB 92 as FisconetPlus versions, not as authentic Gazette images.","The return itself (two returns, code 57) is in lk-12f34629-cbf7-4f6f-9c93-d9bab7c81bbe.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-f9606072-baa0-40f5-bc8b-616f45a5b745","evidenceIds":["e1","e2"],"note":"This record holds the 18 per cent from 1 April 2022 to 31 December 2026."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-04-01","evidenceIds":["e7"],"note":"The return rule with the lower of the two amounts applies to remuneration paid or granted from 1 April 2022."},"applicationUntil":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e8"],"note":"Exclusive: from 1 January 2027 § 5 itself states the limit and a correction factor reduces the amount."},"verifiedOn":"2026-12-25"}}
```

## lk-f8bfb664-d06f-4fe4-b4b1-d9bf6652bec5

- inputSha256: `f9780af74ce436fcd45d29743a6035c32e45c4b8c3e262f78e2dceb0e452cd7e`
- dependencyDigests: `{}`
- passages: pc124-cao-2006-02-09-fbz-contribution-binding-royal-decree-2006-08-05/p-1c03b2465496a3f867e6b7fd (context), pc124-cao-2006-02-09-fbz-contribution-binding-royal-decree-2006-08-05/p-54a45c9dc22841b49021946f (cited), pc124-cao-2006-02-09-fbz-contribution-binding-royal-decree-2006-08-05/p-afa9a84d7aecffce3f4adb75 (context), pc124-cao-2006-02-09-fbz-contribution/p-a62aae002e3b01b86450b873 (context), pc124-cao-2006-02-09-fbz-contribution/p-e2ae9596a79c95bbe4ce20b7 (cited), pc124-cao-2006-02-09-fbz-contribution/p-4d18492c68a21af2dc5df3ff (context), pc124-cao-2026-10-15-flexi-jobs/p-7fba6b603f381e55e7e74f7c (context), pc124-cao-2026-10-15-flexi-jobs/p-aa28c3572e19e38f7dad0588 (cited), pc124-cao-2026-10-15-flexi-jobs/p-81adee40570179287ab541c3 (context), pc124-cao-2026-10-15-flexi-jobs/p-b8fbfff853629a0e54116226 (context), pc124-cao-2026-10-15-flexi-jobs/p-43803c41e23c3814476710f5 (cited), pc124-cao-2026-10-15-flexi-jobs/p-f1240f4a203a0decb3b246ad (context), pc124-cao-2026-10-15-flexi-jobs/p-e94e3231a2fd2049aec1685c (cited), rsz-fbz-table-2027-1/p-e5faa90d231c9c411bc0b653 (cited), rsz-fbz-table-2027-1/p-e193ee9a801d2969ed8c7dda (cited), rsz-fbz-table-2027-1/p-b23d576641723cb8ce5c2895 (context), rsz-fbz-table-2027-1/p-dfed7e1544efde0d449a6201 (cited), rsz-fbz-table-2027-1/p-38f4bc3f882cf86bc8b4c4f1 (cited), rsz-fbz-table-2027-1/p-344628f79df41f2dd359507d (context), rsz-fbz-table-2027-1/p-4ad85ce4595efc006c48d26b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f8bfb664-d06f-4fe4-b4b1-d9bf6652bec5","kind":"financial","title":"RSZ table (instruction, not law): flat-rate contribution to Constructiv for the first quarter of 2027 (1 January to 31 March 2027): EUR 644.00 (A), 633.00 (B and C) or 553.00 (D), with a new reduced amount for new PC 124 workers hired after 31 December 2026","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2006-02-09-fbz-contribution-binding-royal-decree-2006-08-05","passageId":"p-54a45c9dc22841b49021946f","quote":"gelijk is aan 024, 026, 044, 054, 224, 226, 244 of 254 en met uitzondering pour lesquelles la caractéristique ″type de contrat d’apprentissage″\nvan de tewerkstellingen waarvoor het kenmerk ″type leercontract″ is est mentionnée, comme suit :\naangeduid, als volgt berekend :\nF x u (c) F x u (c)"},{"id":"e2","sourceId":"pc124-cao-2006-02-09-fbz-contribution","passageId":"p-e2ae9596a79c95bbe4ce20b7","quote":"226, 244 of 254 en met uitzondering van de caractéristique 'type de contrat d'apprentissage'\ntewerkstellingen waarvoor het kenmerk 'type est mentionnée, comme suit :\nleerovereenkomst' is aangeduid, als volgt"},{"id":"e3","sourceId":"pc124-cao-2026-10-15-flexi-jobs","passageId":"p-aa28c3572e19e38f7dad0588","quote":"Artikel 6. Voor de arbeiders tewerkgesteld met Article 6. Pour les ouvriers occupés sous\neen flexi-job overeenkomst door een contrat flexi-job par une entreprise visée à\nonderneming bedoeld in artikel 1 zijn de l'article 1er, les cotisations sectorielles de\nsectorale bestaanszekerheidsbijdragen, sécurité d'existence, y compris les cotisations\ninclusief de bijdragen voor getrouwheidszegels pour les timbres fidélité et les timbres\nen weerverletzegels, niet verschuldigd. intempéries, ne sont pas dues."},{"id":"e4","sourceId":"pc124-cao-2026-10-15-flexi-jobs","passageId":"p-43803c41e23c3814476710f5","quote":"Ze treedt in werking op 1juli 2026 en verstrijkt op entre en vigueur le 1er juillet 2026 et expire le 30\n30juni 2027. juin 2027."},{"id":"e5","sourceId":"pc124-cao-2026-10-15-flexi-jobs","passageId":"p-e94e3231a2fd2049aec1685c","quote":"komst van 16juli 2026 betreffende de flexi-jobs travail du 16 juillet 2026 relative aux flexi-jobs"},{"id":"e6","sourceId":"rsz-fbz-table-2027-1","passageId":"p-e193ee9a801d2969ed8c7dda","quote":"De forfaitaire en procentuele bestaanszekerheidsbijdragen worden niet geïnd voor de flexi werknemers. (CAO van 16 juli 2026)"},{"id":"e7","sourceId":"rsz-fbz-table-2027-1","passageId":"p-38f4bc3f882cf86bc8b4c4f1","quote":"024 | forfaitaire bijdrage Bouw | cotisation forfaitaire Construction\n- Algemeen | - Général | µ(c) x 644,00 EUR | -\n- Forfaitaire bijdrage werknemers -25 | - Cotisation forfaitaire travailleurs -25 | µ(c) x 444,00 EUR\n- Forfaitaire bijdrage nieuwe werknemer | - Cotisation forfaitaire nouveau travailleur | µ(c) x 384,00 EUR"},{"id":"e8","sourceId":"rsz-fbz-table-2027-1","passageId":"p-38f4bc3f882cf86bc8b4c4f1","quote":"026 | forfaitaire bijdrage Bouw | cotisation forfaitaire Construction\n- Algemeen | - Général | µ(c) x 553,00 EUR | -\n- Forfaitaire bijdrage werknemers -25 | - cotisation forfaitaire travailleur -25 | µ(c) x 353,00 EUR\n- Forfaitaire bijdrage nieuwe werknemer | - Cotisation forfaitaire nouveau travailleur | µ(c) x 293,00 EUR"},{"id":"e9","sourceId":"rsz-fbz-table-2027-1","passageId":"p-38f4bc3f882cf86bc8b4c4f1","quote":"044 en 054 | forfaitaire bijdrage Bouw | cotisation forfaitaire Construction\n- Algemeen | - Général | µ(c) x 633,00 EUR | -\n- Forfaitaire bijdrage werknemers -25 | - cotisation forfaitaire travailleurs -25 | µ(c) x 433,00 EUR\n- Forfaitaire bijdrage nieuwe werknemer | - Cotisation forfaitaire nouveau travailleur | µ(c) x 373,00 EUR"},{"id":"e10","sourceId":"rsz-fbz-table-2027-1","passageId":"p-e193ee9a801d2969ed8c7dda","quote":"Deze verlaagde forfaitaire bijdrage is van toepassing voor arbeiders die na 31 december 2026 in dienst getreden zijn en die in de 12 maanden voorafgaand aan de eerste indiensttreding bij de betrokken werkgever niet tewerkgesteld waren als arbeider ressorterend onder PC 124."},{"id":"e11","sourceId":"rsz-fbz-table-2027-1","passageId":"p-e193ee9a801d2969ed8c7dda","quote":"De verlaagde forfaitaire bijdrage is van toepassing in het kwartaal van de eerste indiensttreding bij de betrokken werkgever en in de 4 daaropvolgende kwartalen. Deze bijdrage is enkel van toepassing op tewerkstellingen binnen de werkgeverscategorieën 024, 026, 044 en 054 en niet op tewerkstellingen binnen de werkgeverscategorieën 224, 226, 244 en 254 van de uitzendsector."},{"id":"e12","sourceId":"rsz-fbz-table-2027-1","passageId":"p-e193ee9a801d2969ed8c7dda","quote":"Deze bijdrage geldt uitsluitend nog voor indiensttredingen tot uiterlijk 31 december 2026 en dit voor het kwartaal van indiensttreding bij de betrokken werkgever en de 7 daaropvolgende kwartalen."},{"id":"e13","sourceId":"rsz-fbz-table-2027-1","passageId":"p-e193ee9a801d2969ed8c7dda","quote":"De nieuwe verlaagde forfaitaire bijdrage wordt niet geïnd voor leerlingen met werknemerskengetal 035, noch voor leerlingen die vanaf 1 januari van het jaar waarin ze 19 worden, aangegeven worden onder het werknemerskengetal 015 (met vermelding van type leerling)."},{"id":"e14","sourceId":"rsz-fbz-table-2027-1","passageId":"p-dfed7e1544efde0d449a6201","quote":"Kwartaal 01/2027 Trimestre 01/2027"},{"id":"e15","sourceId":"rsz-fbz-table-2027-1","passageId":"p-e5faa90d231c9c411bc0b653","quote":"Het Paritair Comité voor de bouwsector (PC 124) voert vanaf het eerste kwartaal 2027 een nieuwe verlaagde forfaitaire bijdrage in."}],"actor":{"text":"PC 124 employers (employer categories 024, 026, 044 and 054) and, except for the new reduced amount, temporary-work agencies (224, 226, 244 and 254).","evidenceIds":["e7","e8","e9","e11","e12"]},"action":{"text":"Owe the flat-rate contribution on the basis of the quarterly amounts in the RSZ table for the first quarter of 2027. The amount due per worker follows from the performance in the quarter (lk-4e73aa46-efcb-4919-897d-d59f6222cddf).","evidenceIds":["e7","e8","e9","e14"]},"exceptions":[{"text":"New reduced amount: EUR 384.00 (A), 373.00 (B and C) or 293.00 (D) for workers hired after 31 December 2026 who were not employed as PC 124 manual workers in the 12 months before their first hiring by the employer, in the quarter of first hiring and the 4 following quarters. It does not apply to temporary-work agencies and is not collected for the apprentices the table names.","evidenceIds":["e7","e8","e9","e10","e11","e13","e15"]},{"text":"Reduced amount for workers under 25: EUR 444.00 (A), 433.00 (B and C) or 353.00 (D), only for workers hired up to 31 December 2026, in the quarter of hiring and the 7 following quarters.","evidenceIds":["e7","e8","e9","e12"]},{"text":"Employments with the DmfA characteristic 'type of apprenticeship contract' are left out of the flat-rate contribution (art. 3, first paragraph, of the agreement of 3 June 2004, as replaced by the agreement of 9 February 2006).","evidenceIds":["e1","e2"]},{"text":"Flexi-job workers: neither the flat-rate nor the percentage contributions are collected (RSZ table, which names the agreement of 16 July 2026; replaced by that of 15 October 2026, in force until 30 June 2027).","evidenceIds":["e6","e3","e4","e5"]}],"timing":[{"text":"The table is that of the first quarter of 2027.","evidenceIds":["e14"]}],"quantities":[{"text":"Full amounts EUR 644.00 (024), 633.00 (044 and 054) and 553.00 (026) a quarter.","evidenceIds":["e7","e8","e9"]}],"limitations":["The agreement that sets these amounts is not archived; they are known here only from the RSZ table.","The amounts from 1 April 2027 are unknown. The reduced amounts run on for workers who qualified, as far as the table says, for the 4 or 7 quarters after the quarter of hiring; whether their amount changes is unknown.","The amounts for the fourth quarter of 2026 are in lk-3d73761e-43ca-47c3-9e79-2ad477b9ac9d.","The categories are read from their letters and construction index codes; their activities are listed, not exhaustively, in art. 6 of agreement 134503/CO/124 (p-a47b22687a78f24f2fc904b6, p-7dd61f137c45625004635435, p-4d4d4aca91b26b8b74889527, p-be9067242cae9414e4c1d12f).","No royal decree making agreement 202768/CO/124 or 201194/CO/124 generally binding was found in the archive, so whether the flexi-job exception binds employers that are not members of a signatory organisation is not settled here.","Split on 25 December 2026 from lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45; this record states only the flat-rate amounts for the first quarter of 2027.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions, exceptions or deadlines. Not legal advice and not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e14","e15"],"note":"First day of the quarter to which the table applies."},"applicationUntil":{"status":"KNOWN","value":"2027-04-01","evidenceIds":["e14"],"note":"Exclusive: the table covers only the first quarter of 2027. The next amounts are not known."},"verifiedOn":"2026-12-25"},"relationships":[{"type":"SPLIT_FROM","target":"lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45","evidenceIds":["e14"],"note":"Successor for the flat-rate amounts for the first quarter of 2027."}]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### income-tax-code-art-275-1-income-2026 p-0c61dd0d642cda39f6a10ef7 (cited by lk-06e5c1aa-2473-4ae2-9202-ad8fd4dbac64, lk-805d9412-7638-4f5c-bc2a-66b157e7c063)

```text
Art. 2751, elfde lid, treedt in werking op 01.04.2026 en is van toepassing op de overuren die vanaf die datum worden gepresteerd (art. 45 en 46, 1ste lid, W 15.07.2026 - B.S. 29.07.2026; Numac: 2026005724)
```

### income-tax-code-art-275-1-income-2026 p-7be0f569a2c820eb982d6790 (cited by lk-06e5c1aa-2473-4ae2-9202-ad8fd4dbac64, lk-805d9412-7638-4f5c-bc2a-66b157e7c063)

```text
Art. 2751, zesde lid, en zevende lid (opgeheven), en achtste lid, dat zevende lid wordt (vervangen), en negende lid, dat achtste lid wordt, en tiende lid, dat negende lid wordt, heeft uitwerking op 01.01.2026 en is van toepassing op de overuren die vanaf die datum worden gepresteerd (art. 48 en 49, W 15.07.2026 - B.S. 29.07.2026; Numac: 2026005724)
De in het tweede lid omschreven werkgevers die bezoldigingen betalen of toekennen die betrekking hebben op door de werknemer gepresteerd overwerk, en die krachtens artikel 270, eerste lid, 1°, schuldenaar zijn van de bedrijfsvoorheffing op die bezoldigingen, worden ervan vrijgesteld een deel van de bedrijfsvoorheffing die verschuldigd is op de belastbare bezoldigingen waarin de bezoldigingen zijn begrepen die betrekking hebben op door de werknemer gepresteerd overwerk dat, overeenkomstig artikel 29 van de arbeidswet van 16 maart 1971 of artikel 7 van het koninklijk besluit nr. 213 van 26 september 1983 betreffende de arbeidsduur in de ondernemingen die onder het paritair comité voor het bouwbedrijf ressorteren, recht geeft op een wettelijke overwerktoeslag, in de Schatkist te storten, op voorwaarde dat de genoemde voorheffing volledig op die bezoldigingen wordt ingehouden.
De bepalingen van dit artikel zijn van toepassing op:
- werkgevers onderworpen aan de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités wat de werknemers betreft die zijn onderworpen aan de arbeidswet van 16 maart 1971 en die vallen onder categorie 1 zoals bedoeld in artikel 330 van de programmawet van 24 december 2002;
- de ondernemingen die erkend zijn voor uitzendarbeid die uitzendkrachten ter beschikking stellen van in het eerste streepje bedoelde ondernemingen voorzover de uitzendkrachten worden tewerkgesteld in de functie van een werknemer van categorie 1 en voorzover zij overwerk presteren;
- de volgende autonome overheidsbedrijven: de naamloze vennootschap van publiek recht Proximus en de naamloze vennootschap van publiek recht bpost;
- de naamloze vennootschap van publiek recht HR Rail met uitzondering van het door haar ter beschikking gesteld personeel aan de naamloze vennootschap van publiek recht NMBS en de naamloze vennootschap van publiek recht Infrabel in het kader van hun activiteiten van openbare dienstverlening.
De niet te storten bedrijfsvoorheffing bedraagt 24,75 % van het bruto bedrag van de bezoldigingen dat als berekeningsgrondslag heeft gediend voor de berekening van de overwerktoeslag.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, het in het derde lid bedoelde percentage verhogen tot maximaal:
- 32,19 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 20 % van toepassing is;
- 41,25 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 50 of 100 % van toepassing is.
De Koning zal bij de Kamer van volksvertegenwoordigers, onmiddellijk indien ze in zitting is, zo niet bij de opening van de eerstvolgende zitting, een wetsontwerp indienen tot bekrachtiging van de in uitvoering van het vorige lid genomen besluiten. Deze besluiten worden geacht geen uitwerking te hebben gehad indien ze niet bij wet zijn bekrachtigd binnen de 12 maanden na de datum van hun bekendmaking in het Belgisch Staatsblad.
De vrijstelling geldt per jaar en per werknemer slechts voor de eerste 180 uren die hij als overwerk presteert.
(...)
Het in het zesde lid bepaalde maximum van 180 uren overwerk wordt opgetrokken tot 280 uren overwerk:
- voor de werkgevers die hoofdzakelijk wegenwerken, met uitsluiting van het aanleggen van ondergrondse leidingen en kabels, of spoorwegwerken uitvoeren waarvoor de overheid rechtstreeks of onrechtstreeks oplegt om in het weekend, op feestdagen of 's nachts te werken, op voorwaarde dat zij gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk bedoeld elektronisch aanwezigheidsregistratiesysteem en op voorwaarde dat het verhoogde maximum enkel wordt toegepast voor de werknemers die daadwerkelijk deze wegenwerken of spoorwegwerken hebben uitgevoerd tijdens alle overuren waarvoor de vrijstelling wordt gevraagd;
- voor de ondernemingen die erkend zijn voor uitzendarbeid op voorwaarde dat het verhoogde maximum enkel wordt toegepast voor de uitzendkrachten die ter beschikking zijn gesteld van de in het eerste streepje bedoelde werkgevers en die daadwerkelijk de in het eerste streepje bedoelde wegenwerken of spoorwegwerken, hebben uitgevoerd tijdens alle overuren waarvoor de vrijstelling wordt gevraagd.
Het in het zesde lid bepaalde maximum van 180 uren overwerk wordt opgetrokken tot 360 uren voor de werkgevers die ressorteren onder het paritair comité voor het hotelbedrijf en voor de ondernemingen die erkend zijn voor uitzendarbeid voor de uitzendkrachten die ter beschikking gesteld zijn aan de werkgevers die ressorteren onder het paritair comité voor het hotelbedrijf.
Om de in het eerste lid bedoelde vrijstelling van storting van de bedrijfsvoorheffing te verkrijgen, moet de werkgever, ter gelegenheid van zijn aangifte in de bedrijfsvoorheffing, het bewijs leveren dat de werknemers in hoofde van wie de vrijstelling wordt gevraagd overwerk hebben gepresteerd dat overeenkomstig het eerste lid recht geeft op een wettelijke overwerktoeslag tijdens de periode waarop die aangifte betrekking heeft. De Koning bepaalt de nadere modaliteiten voor het leveren van dit bewijs. De Koning kan eveneens de nadere modaliteiten bepalen voor de toepassing van het zevende lid.
De vrijstelling van doorstorting van de bedrijfsvoorheffing is niet van toepassing op het overwerk dat in aanmerking komt voor de toepassing van artikel 38, § 1, eerste lid, 29°/1 en 30°.
```

### itc-royal-decree-art-95-1-income-2026 p-d599d9e6f359c5d379e8c418 (cited by lk-06e5c1aa-2473-4ae2-9202-ad8fd4dbac64, lk-805d9412-7638-4f5c-bc2a-66b157e7c063, lk-9961669c-8a82-4e68-95fb-433361188495)

```text
Art. 951, tweede lid (opgeheven), is van toepassing op de bezoldigingen die vanaf 01.01.2022 worden betaald of toegekend (art. 3 en 12, 2de lid, progW 27.12.2021 - B.S. 31.12.2021; Numac: 2021043625)
In uitvoering van artikel 2751, vierde lid, van het Wetboek van de inkomstenbelastingen 1992, wordt het in het derde lid van datzelfde artikel vermelde percentage van 24,75 % verhoogd tot:
- 32,19 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 20 % van toepassing is;
- 41,25 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 50 of 100 % van toepassing is.
(...)
```

### welfare-act-1996 p-e8f95c7194d40eae7e49cb27 (context by lk-06e5c1aa-2473-4ae2-9202-ad8fd4dbac64, lk-9961669c-8a82-4e68-95fb-433361188495)

```text
Art. 30.[1 ...]1
----------
(1)<Opgeheven bij W 2009-05-06/03, art. 52, 019; Inwerkingtreding : 29-05-2009>
```

### welfare-act-1996 p-339778fe3192c901481f11f3 (cited by lk-06e5c1aa-2473-4ae2-9202-ad8fd4dbac64, lk-9961669c-8a82-4e68-95fb-433361188495)

```text
Art. 31. De werkgever is er toe gehouden alle maatregelen vastgesteld ter uitvoering van de artikelen 23,5° en 24 na te leven en te doen naleven door zijn werknemers.
Afdeling 4. [1 - Aanwezigheidsregistratiesysteem]1
----------
(1)<Ingevoegd bij W 2013-12-08/07, art. 6, 026; Inwerkingtreding : 01-01-2014
```

### welfare-act-1996 p-d03fc06e3dd6188a0260f476 (context by lk-06e5c1aa-2473-4ae2-9202-ad8fd4dbac64, lk-9961669c-8a82-4e68-95fb-433361188495)

```text
Art. 31bis.[1 § 1. Deze afdeling is van toepassing op :
1° de werkgevers bedoeld in artikel 2, § 1, en de daarmee gelijkgestelde personen die in de hoedanigheid van aannemer of onderaannemer activiteiten verrichten tijdens de uitvoering van de verwezenlijking van het bouwwerk;
2° de werknemers en de daarmee gelijkgestelde personen bedoeld in artikel 2, § 1, tweede lid, die opdrachten uitvoeren voor de in 1° bedoelde werkgevers;
3° de zelfstandigen die in de hoedanigheid van aannemer of onderaannemer activiteiten verrichten tijdens de uitvoering van de verwezenlijking van het bouwwerk;
4° de bouwdirectie belast met het ontwerp, zoals gedefinieerd in artikel 3, § 1, 8° ;
5° de bouwdirectie belast met de uitvoering, zoals gedefinieerd in artikel 3, § 1, 9° ;
6° de bouwdirectie belast met de controle op de uitvoering, zoals gedefinieerd in artikel 3, § 1, 10° ;
7° de coördinator inzake veiligheid en gezondheid tijdens de uitwerkingsfase van het ontwerp van het bouwwerk, zoals gedefinieerd in artikel 3, § 1, 12° ;
8° de coördinator inzake veiligheid en gezondheid tijdens de verwezenlijking van het bouwwerk, zoals gedefinieerd in artikel 3, § 1, 13°.
De aannemer die de aangifte moet doen met toepassing van artikel 30bis van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, wordt, voor de toepassing van deze afdeling, gelijkgesteld met de bouwdirectie belast met de uitvoering.
§ 2. Deze afdeling is van toepassing op de tijdelijke of mobiele bouwplaatsen waar werken worden uitgevoerd waarvan het totale bedrag exclusief btw gelijk is aan of hoger is dan [2 500.000]2 euro.
Voor de toepassing van deze afdeling wordt onder tijdelijke of mobiele bouwplaats verstaan : elke plaats waar de werken bedoeld in artikel 30bis, § 1, 1°, a) van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders worden uitgevoerd.
De Koning kan het bedrag bedoeld in het eerste lid wijzigen.]1
----------
(1)<Ingevoegd bij W 2013-12-08/07, art. 7, 026; Inwerkingtreding : 01-04-2014>
(2)<KB 2016-02-15/04, art. 1, 033; Inwerkingtreding : 01-03-2016>
```

### welfare-act-1996 p-fee3bfac3d569f2235fc79c7 (cited by lk-06e5c1aa-2473-4ae2-9202-ad8fd4dbac64, lk-9961669c-8a82-4e68-95fb-433361188495)

```text
Art. 31ter.[1 § 1. Voor elke tijdelijke of mobiele bouwplaats wordt de aanwezigheid van elke natuurlijke persoon, zoals bepaald in artikel 31bis, § 1, eerste lid, geregistreerd :
1° door middel van een elektronisch aanwezigheidsregistratiesysteem, hierna het registratiesysteem genoemd, of;
2° door een andere automatische registratiewijze te gebruiken of ter beschikking te stellen van hun onderaannemers, indien dit apparaat gelijkwaardige waarborgen biedt als het registratiesysteem bedoeld in 1° en het bewijs geleverd wordt dat de personen die zich aanbieden op de tijdelijke of mobiele bouwplaats daadwerkelijk worden geregistreerd.
De Koning bepaalt, bij een besluit vastgesteld na overleg in de Ministerraad, de gelijkwaardige waarborgen waaraan de in het eerste lid, 2° bedoelde registratie ten minste moet beantwoorden.
Het registratiesysteem, bedoeld in het eerste lid, 1°, omvat :
1° een gegevensbank : de gegevensbank beheerd door de overheid die bepaalde gegevens verzamelt met het oog op de controle en de exploitatie van deze gegevens;
2° een registratieapparaat : het apparaat waarin de gegevens kunnen geregistreerd worden en dat toelaat om deze gegevens door te zenden naar de gegevensbank of een systeem dat toelaat om de voormelde gegevens te registreren en door te zenden naar de gegevensbank;
3° een registratiemiddel : het middel dat elke natuurlijke persoon moet gebruiken om zijn identiteit te bewijzen bij de registratie.
§ 2. Het registratiesysteem bedoeld in § 1, eerste lid, 1°, en de registratiewijze, bedoeld in § 1, eerste lid, 2°, geeft de volgende gegevens weer :
1° de identificatiegegevens van de natuurlijke persoon;
2° al naargelang het geval, het adres of de geografische omschrijving van de ligging van de tijdelijke of mobiele bouwplaats;
3° de hoedanigheid waarin een natuurlijke persoon prestaties verricht op de tijdelijke of mobiele bouwplaats;
4° de identificatiegegevens van de werkgever, wanneer de natuurlijke persoon een werknemer is;
5° [4 wanneer de natuurlijke persoon een zelfstandige of een helper is, het ondernemingsnummer van diens onderneming of van de onderneming die hij helpt;]4
6° [4 het tijdstip van de registratie van elke aankomst op de tijdelijke of mobiele bouwplaats en dat van elk vertrek van de tijdelijke of mobiele bouwplaats;]4
[4 7° het identificatienummer van de melding van werken bedoeld in artikel 30 van het koninklijk besluit van 27 december 2007 tot uitvoering van het artikel 53 van het Wetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen en van de artikelen 12, 30bis en 30ter van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en van artikel 6ter van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk.]4
De gegevens bedoeld in dit artikel zijn sociale gegevens van persoonlijke aard als bedoeld in artikel 2, eerste lid, 6°, van de wet van 15 januari 1990 houdende oprichting en organisatie van een Kruispuntbank van de sociale zekerheid.
De gegevens worden doorgestuurd naar een gegevensbank die bijgehouden wordt door de door de Koning aangeduide overheid.
De Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg is de [2 verwerkingsverantwoordelijke zoals bedoeld in artikel 4, 7), van de verordening 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van richtlijn 95/46/EG (algemene verordening gegevensbescherming)]2.
Het registratiesysteem waarborgt dat de gegevens niet meer onmerkbaar gewijzigd kunnen worden na het doorsturen ervan en dat hun integriteit gehandhaafd wordt.
```

### welfare-act-1996 p-0a8f45901d2b6dd94223209b (context by lk-06e5c1aa-2473-4ae2-9202-ad8fd4dbac64, lk-9961669c-8a82-4e68-95fb-433361188495)

```text
§ 3. [3 Na advies van de Gegevensbeschermingsautoriteit, overeenkomstig artikel 36, lid 4, van de Verordening (EU) 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG en de wet van 30 juli 2018 betreffende de bescherming van natuurlijke personen met betrekking tot de verwerking van persoonsgegevens]3, bepaalt de Koning, bij een besluit vastgesteld na overleg in de Ministerraad, de voorwaarden en de nadere regels waaraan het registratiesysteem moet beantwoorden inzonderheid :
1° de eigenschappen van het systeem;
2° de nadere regels betreffende het bijhouden van het systeem;
3° de inlichtingen die het systeem moet bevatten betreffende de op te nemen gegevens;
4° de nadere regels voor het doorsturen van de gegevens, inzonderheid het tijdstip van doorsturen;
5° de verschillende registratiemiddelen en hun technische specificaties die toegelaten zijn om zich te registreren;
6° welke gegevens niet moeten geregistreerd worden indien ze reeds op elektronische wijze elders beschikbaar zijn voor de overheid en gebruikt kunnen worden in het kader van deze wet.]1
----------
(1)<Ingevoegd bij W 2013-12-08/07, art. 8, 026; Inwerkingtreding : 01-04-2014>
(2)<W 2018-12-21/49, art. 53, 037; Inwerkingtreding : 01-10-2018>
(3)<W 2022-12-26/33, art. 6, 044; Inwerkingtreding : 25-02-2023>
(4)<W 2026-05-30/01, art. 124, 051; Inwerkingtreding : 01-01-2027>
```

### circular-2026-c-40-overtime-road-rail-works p-0aed704a21af0181cc9f28b5 (context by lk-06e5c1aa-2473-4ae2-9202-ad8fd4dbac64)

```text
4. Inkomstenjaar 2024, aanslagjaar 2025
23. Voor het inkomstenjaar 2024, aanslagjaar 2025, gaat die verhoging evenwel pas in vanaf 01.06.2024.
24. Concreet betekent dit dat enkel de overuren die recht geven op een wettelijke overwerktoeslag en die betrekking hebben op de uitvoering van wegenwerken of spoorwegwerken waarvoor de overheid heeft opgelegd om in het weekend, op feestdagen of 's nachts te werken, gepresteerd in de periode van 01.06.2024 tot en met 31.12.2024, in aanmerking komen voor de verhoging van 180 naar 280 overuren.
Voorbeeld
Een werknemer is in 2024 tewerkgesteld bij een werkgever die hoofdzakelijk wegenwerken uitvoert en dus ook werken in onroerende staat verricht. Die werkgever maakt altijd gebruik van een elektronisch aanwezigheidsregistratiesysteem. In de periode van 01.01.2024 tot en met 31.05.2024 presteert de werknemer het volgende overwerk met recht op een wettelijke overwerktoeslag:
- 75 overuren in het kader van wegenwerken zonder overheidsverplichting om in het weekend, op feestdagen of 's nachts te werken
- 80 overuren in het kader van wegenwerken met overheidsverplichting om in het weekend, op feestdagen of 's nachts te werken.
In de periode van 01.06.2024 tot en met 31.12.2024 presteert de werknemer het volgende overwerk met recht op een wettelijke overwerktoeslag:
- 90 overuren in het kader van wegenwerken zonder overheidsverplichting om in het weekend, op feestdagen of 's nachts te werken
- 103 overuren in het kader van wegenwerken met overheidsverplichting om in het weekend, op feestdagen of 's nachts te werken en effectief gepresteerd in het weekend, op feestdagen of 's nachts
- 2 overuren in het kader van wegenwerken met overheidsverplichting om in het weekend, op feestdagen of 's nachts te werken maar niet effectief gepresteerd in het weekend, op feestdagen of 's nachts.
Deze werknemer kan voor het belastbaar tijdperk 2024 aanspraak maken op een belastingvermindering voor de gepresteerde overuren. Die belastingvermindering wordt proportioneel beperkt tot 280 overuren van de in totaal 350 gepresteerde overuren. Dit maximum van 280 overuren is als volgt vastgesteld: enkel de 103 en de 2 overuren komen in beginsel in aanmerking voor de verhoging naar 280 overuren, de 75, 80 en 90 overuren worden beperkt tot 180 overuren (245 overuren > begrenzing van 180 overuren), en vervolgens worden de 105 overuren beperkt tot 100 overuren (180 en 105 overuren > begrenzing van 280 overuren).
```

### circular-2026-c-40-overtime-road-rail-works p-649b141c8c5c9cf338028392 (cited by lk-06e5c1aa-2473-4ae2-9202-ad8fd4dbac64)

```text
5. Onderaannemers
25. Eén van de voorwaarden voor de verhoging van het aantal overuren naar 280 uren voor wegenwerken en spoorwegwerken is dat het moet gaan om werkgevers voor wie de overheid oplegt om in het weekend, op feestdagen of 's nachts te werken.
26. Wat de onderaannemers betreft, is het in dat verband niet vereist dat de overheid die verplichting rechtstreeks aan hen oplegt. Het volstaat dat in het kader van een aanbestedingsprocedure deze verplichting door de overheid wordt opgelegd aan de hoofdaannemer. Aangezien de hoofdaannemer aansprakelijk is voor al zijn aangestelde onderaannemers werkt deze verplichting dan ook door naar die onderaannemers (onrechtstreekse verplichting). Kortom, om te kunnen voldoen aan deze voorwaarde, moet er op de onderaannemer rechtstreeks of onrechtstreeks een door de overheid opgelegde verplichting rusten om in het weekend, op feestdagen of 's nachts te werken.
```

### circular-2026-c-40-overtime-road-rail-works p-1156b18bc7e5d201eeb89536 (context by lk-06e5c1aa-2473-4ae2-9202-ad8fd4dbac64)

```text
6. Uitzendarbeid
27. De verhoging van het aantal overuren naar 280 uren voor wegenwerken en spoorwegwerken is eveneens van toepassing op uitzendarbeid.
28. De specifieke voorwaarden die voor de werkgevers gelden, moeten in dat geval dan niet vervuld zijn in hoofde van het erkende uitzendkantoor maar wel in hoofde van de gebruiker aan wie het erkende uitzendkantoor de uitzendkracht ter beschikking stelt. Concreet betekent dit dat:
- de gebruiker hoofdzakelijk wegenwerken, met uitsluiting van het aanleggen van ondergrondse leidingen of kabels, of spoorwegwerken moet uitvoeren
- de overheid aan de gebruiker de verplichting moet hebben opgelegd om de werken in het weekend, op feestdagen of 's nachts uit te voeren
- de gebruiker gebruik moet maken van een elektronisch aanwezigheidsregistratiesysteem.
```

### circular-2026-c-40-overtime-road-rail-works p-5f0ad1f52094601c3f81fb45 (context by lk-06e5c1aa-2473-4ae2-9202-ad8fd4dbac64)

```text
2. Werkgever die hoofdzakelijk wegenwerken of spoorwegwerken uitvoert
3. Op voorwaarde dat
4. Bezoldigingen betaald of toegekend in 2024
5. Onderaannemers
6. Uitzendarbeid
7. Aangifte in de bedrijfsvoorheffing
III. Inwerkingtreding
IV. W 12.05.2024 – gecoördineerde versie van het WIB 92
V. KB 20.12.2024 – gecoördineerde versie van het KB/WIB 92
VI. Regelgeving
```

### circular-2026-c-40-overtime-road-rail-works p-aa00c3b5da4207dc76905d84 (cited by lk-06e5c1aa-2473-4ae2-9202-ad8fd4dbac64)

```text
I. Inleiding
OPGELET: Deze circulaire heeft betrekking op de bezoldigingen betaald of toegekend voor fiscaal voordelige overuren met overwerktoeslag die tot 31.12.2025 worden gepresteerd en houdt geen rekening met de wijzigingen aangebracht aan de artikelen 154bis en 2751, WIB 92 na de programmawet van 18.07.2025 (BS 29.07.2025 – Numac: 2025005578) noch met de wijzigingen aangebracht aan bijlage III, KB/WIB 92 na het KB 18.08.2025 tot wijziging van de bijlage III van het KB/WIB 92 inzake overwerk (BS 22.08.2025, Ed. 3 – Numac: 2025005810).
1. Om tegemoet te komen aan de vraag van de sociale partners in het Paritair comité voor het bouwbedrijf besliste de regering in 2021 om:
- het aantal fiscaal voordelige overuren in de bouwsector te verhogen naar 220 uren en
- het aantal fiscaal voordelige overuren te verhogen naar 280 uren voor de werknemers die tewerkgesteld zijn bij werkgevers die hoofzakelijk wegenwerken (met uitsluiting van het aanleggen van ondergrondse leidingen en kabels) of spoorwegwerken verrichten en aan wie de overheid oplegt om in het weekend, op feestdagen of 's nachts te werken voor die werkgevers (1).
(1) Art. 154bis, vierde lid van het Wetboek van de inkomstenbelastingen 1992 (WIB 92) en art. 2751, achtste lid, WIB 92 zoals gewijzigd door respectievelijk art. 29 en 30 van de programmawet van 27.12.2021 (BS 31.12.2021 – Numac: 2021043625) (hierna PW 27.12.2021).
2. Die maatregelen konden pas in werking treden nadat de Europese Commissie haar goedkeuring had gegeven (2).
(2) Art. 31, PW 27.12.2021 bepaalde dan ook: 'De inwerkingtreding van deze afdeling wordt door de Koning bepaald op de eerste dag van de tweede maand die volgt op de voorafgaande goedkeuring door de Europese Commissie en is van toepassing op het overwerk dat vanaf die datum wordt gepresteerd.'.
Verhoging fiscaal voordelige overuren in de bouwsector naar 220 overuren
3. Volgens de Europese Commissie valt de gewenste verhoging van het aantal fiscaal voordelige overuren in de bouwsector naar 220 uren niet in overeenstemming te brengen met de Europese staatssteunregels.
4. Logischerwijs besliste de regering dan ook om deze verhoging geen uitwerking te laten hebben (3).
(3) Art. 64 van de wet van 12.05.2024 houdende diverse fiscale bepalingen (BS 29.05.2024 - Numac: 2024004641) (hierna W 12.05.2024) heeft de art. 29 tot en met 31, PW 27.12.2021 dan ook ingetrokken.
5. De bestaande sectorspecifieke verhoging voor de bouwsector van het aantal fiscaal voordelige overuren van 130 naar 180 uren (4) blijft wel behouden (5).
(4) Zoals die destijds werd ingevoerd door art. 33, 1° en 34, 1° van de wet van 16.11.2015 houdende diverse bepalingen inzake sociale zaken (BS 26.11.2015 – Numac: 2015205102).
(5) Art. 154bis, vierde lid, eerste streepje, WIB 92 en art. 2751, achtste lid, eerste streepje, WIB 92 zoals vervangen door de art. 65 en 66, W 12.05.2024.
Verhoging fiscaal voordelige overuren naar 280 overuren voor werknemers tewerkgesteld bij werkgevers die hoofzakelijk wegenwerken of spoorwegwerken verrichten
6. Wat de verhoging betreft van de fiscaal voordelige overuren naar 280 uren voor de werknemers die tewerkgesteld zijn bij werkgevers die hoofzakelijk wegenwerken of spoorwegwerken verrichten, oordeelde de Europese Commissie dat deze maatregel in principe wel in overeenstemming te brengen valt met de Europese staatssteunregels voor zover kruissubsidiëring met, of indirecte subsidiëring van andere economische activiteiten wordt vermeden.
7. Om tegemoet te komen aan deze bezorgdheid van de Europese Commissie werden art. 154bis, vierde lid, tweede streepje, WIB 92 en art. 2751, achtste lid, tweede streepje, WIB 92 aangepast (6).
(6) Art 65 en 66, W 12.05.2024.
8. Die maatregel wordt hierna besproken.
```

### circular-2026-c-40-overtime-road-rail-works p-c2a7d7af22e58996220b598b (context by lk-06e5c1aa-2473-4ae2-9202-ad8fd4dbac64)

```text
II. Verhoging fiscaal voordelige overuren naar 280 overuren voor werknemers tewerkgesteld bij werkgevers die hoofzakelijk wegenwerken of spoorwegwerken verrichten
```

### income-tax-code-art-154bis-income-2026 p-bd5564e7bd99a335b4e4526d (cited by lk-06e5c1aa-2473-4ae2-9202-ad8fd4dbac64)

```text
Art. 154bis, eerste lid, vierde streepje (ingevoerd), en tweede lid, en derde lid (opgeheven), en vierde lid, dat derde lid wordt (vervangen), en vijfde lid, dat vierde lid wordt, heeft uitwerking op 01.01.2026 en is van toepassing op de overuren die vanaf die datum worden gepresteerd (art. 47 en 49, W 15.07.2026 - B.S. 29.07.2026; Numac: 2026005724)
```

### income-tax-code-art-154bis-income-2026 p-4d5df833993fc858c5ad4607 (cited by lk-06e5c1aa-2473-4ae2-9202-ad8fd4dbac64)

```text
Art. 154bis, negende lid, a), treedt in werking op 01.04.2026 en is van toepassing op de overuren die vanaf die datum worden gepresteerd (art. 44 en 46, 1ste lid, W 15.07.2026 - B.S. 29.07.2026; Numac: 2026005724)
Er wordt een belastingvermindering verleend aan de werknemers die gedurende het belastbare tijdperk overwerk hebben gepresteerd dat, overeenkomstig artikel 29 van de arbeidswet van 16 maart 1971 of artikel 7 van het koninklijk besluit nr. 213 van 26 september 1983 betreffende de arbeidsduur in de ondernemingen die onder het paritair comité voor het bouwbedrijf ressorteren, recht geeft op een overwerktoeslag en die:
- hetzij onderworpen zijn aan de arbeidswet van 16 maart 1971 en die tewerkgesteld zijn door een werkgever onderworpen aan de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités;
- hetzij als de contractuele of statutaire werknemers tewerkgesteld zijn door één van de volgende autonome overheidsbedrijven: de naamloze vennootschap van publiek recht Proximus, de naamloze vennootschap van publiek recht bpost, de naamloze vennootschap van publiek recht NMBS en de naamloze vennootschap van publiek recht Infrabel;
- hetzij als de contractuele of statutaire werknemers tewerkgesteld zijn door de naamloze vennootschap van publiek recht HR Rail
- hetzij als uitzendkrachten tewerkgesteld zijn en ter beschikking worden gesteld van de in het eerste streepje bedoelde werkgevers.
De belastingvermindering is gelijk aan 24,75 % van het totaal van de berekeningsgrondslagen voor de overwerktoeslag betreffende de uren die de werknemer tijdens het belastbare tijdperk als overwerk heeft gepresteerd. Indien meer dan 180 uren als overwerk zijn gepresteerd, wordt dat totaal slechts in aanmerking genomen ten belope van een deel dat wordt bepaald door de verhouding tussen, eensdeels, 180 uren en, anderdeels, het totaal van de uren die als overwerk zijn gepresteerd.
(...)
Het in het tweede lid bepaalde maximum van 180 uren overwerk wordt opgetrokken tot 280 uren voor de werknemers en de uitzendkrachten die respectievelijk tewerkgesteld zijn bij of ter beschikking gesteld zijn van werkgevers die hoofdzakelijk wegenwerken, met uitsluiting van het aanleggen van ondergrondse leidingen en kabels, of spoorwegwerken uitvoeren en waarvoor de overheid rechtstreeks of onrechtstreeks oplegt om in het weekend, op feestdagen of 's nachts te werken, op voorwaarde dat die werkgevers gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk bedoeld elektronisch aanwezigheidsregistratiesysteem en in de mate dat die werknemers en uitzendkrachten daadwerkelijk deze wegenwerken of spoorwegwerken hebben uitgevoerd tijdens de overuren die voor die werkgevers worden gepresteerd. De Koning kan de nadere regels bepalen voor de toepassing van dit lid.
Het in het tweede lid bepaalde maximum van 180 uren overwerk wordt opgetrokken tot 360 uren voor de werknemers en de uitzendkrachten die respectievelijk tewerkgesteld zijn bij of ter beschikking gesteld zijn van werkgevers die ressorteren onder het paritair comité voor het hotelbedrijf.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, het in het tweede lid bedoelde percentage verhogen tot maximaal:
- 66,81 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 20 % van toepassing is;
- 57,75 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 50 of 100 % van toepassing is.
De Koning zal bij de Kamer van volksvertegenwoordigers, onmiddellijk indien ze in zitting is, zo niet bij de opening van de eerstvolgende zitting, een ontwerp van wet indienen tot bekrachtiging van de ter uitvoering van het zesde lid genomen besluiten. Deze besluiten houden op uitwerking te hebben indien ze niet bij wet zijn bekrachtigd binnen twaalf maanden na de datum van de bekendmaking ervan in het Belgisch Staatsblad. De bekrachtiging heeft uitwerking vanaf die datum. Bij gebreke van deze bekrachtiging binnen de voormelde termijn worden de besluiten geacht nooit uitwerking te hebben gehad.
De belastingvermindering mag evenwel niet meer bedragen dan de belasting Staat met betrekking tot het netto bedrag van de in artikel 30, 1°, bedoelde bezoldigingen die overeenkomstig artikel 130 zijn belast, andere dan de vergoedingen verkregen tot volledig of gedeeltelijk herstel van een tijdelijke derving van bezoldigingen.
De belastingvermindering is niet van toepassing op het overwerk:
a) dat in aanmerking komt voor de toepassing van artikel 38, § 1, eerste lid, 29°/1 en 30°;
b) waarvoor de belasting op de bezoldiging die erop betrekking heeft, wordt verminderd bij toepassing van de artikelen 155 of 156.
```

### income-tax-code-art-154bis-income-2025 p-9a454a626b374c263eaa3d4b (cited by lk-06e5c1aa-2473-4ae2-9202-ad8fd4dbac64)

```text
Art. 154bis, derde lid, is van toepassing vanaf 01.07.2025 (art. 65 en 69; progW 18.07.2025; B.S. 29.07.2025; Numac: 2025005578)
Er wordt een belastingvermindering verleend aan de werknemers die gedurende het belastbare tijdperk overwerk hebben gepresteerd dat, overeenkomstig artikel 29 van de arbeidswet van 16 maart 1971 of artikel 7 van het koninklijk besluit nr. 213 van 26 september 1983 betreffende de arbeidsduur in de ondernemingen die onder het paritair comité voor het bouwbedrijf ressorteren, recht geeft op een overwerktoeslag en die:
- hetzij onderworpen zijn aan de arbeidswet van 16 maart 1971 en die tewerkgesteld zijn door een werkgever onderworpen aan de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités;
- hetzij als de contractuele of statutaire werknemers tewerkgesteld zijn door één van de volgende autonome overheidsbedrijven: de naamloze vennootschap van publiek recht Proximus, de naamloze vennootschap van publiek recht bpost, de naamloze vennootschap van publiek recht NMBS en de naamloze vennootschap van publiek recht Infrabel;
- hetzij als de contractuele of statutaire werknemers tewerkgesteld zijn door de naamloze vennootschap van publiek recht HR Rail
De belastingvermindering is gelijk aan 24,75 % van het totaal van de berekeningsgrondslagen voor de overwerktoeslag betreffende de uren die de werknemer tijdens het belastbare tijdperk als overwerk heeft gepresteerd. Indien meer dan 130 uren als overwerk zijn gepresteerd, wordt dat totaal slechts in aanmerking genomen ten belope van een deel dat wordt bepaald door de verhouding tussen, eensdeels, 130 uren en, anderdeels, het totaal van de uren die als overwerk zijn gepresteerd.
Het in het tweede lid bepaalde maximum van 130 uren overwerk wordt opgetrokken tot 180 uren voor de aanslagjaren 2020, 2021, 2023, 2024, 2025 en 2026. Het in het tweede lid bepaalde maximum van 130 uren overwerk wordt eveneens opgetrokken tot 180 uren voor het aanslagjaar 2022 voor zover dat die bijkomende 50 uren overwerk worden gepresteerd in de periode van 1 juli 2021 tot en met 31 december 2021 (...).
Het in het tweede lid bepaalde maximum van 130 uren overwerk wordt opgetrokken tot:
- 180 uren voor de werknemers tewerkgesteld bij werkgevers die werken in onroerende staat verrichten op voorwaarde dat zij gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk bedoeld elektronisch aanwezigheidsregistratiesysteem;
- 280 uren voor de werknemers tewerkgesteld bij werkgevers die hoofdzakelijk wegenwerken uitvoeren, met uitsluiting van het aanleggen van ondergrondse leidingen en kabels, of spoorwegwerken en voor wie de overheid oplegt om in het weekend, op feestdagen of 's nachts te werken, op voorwaarde dat die werkgevers gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk bedoeld elektronisch aanwezigheidsregistratiesysteem en op voorwaarde en in de mate dat die werknemers daadwerkelijk wegenwerken of spoorwegwerken waarvoor de overheid oplegt om in het weekend, op feestdagen of 's nachts te werken hebben uitgevoerd tijdens de overuren die voor die werkgevers worden gepresteerd. De Koning kan de nadere regels bepalen voor de toepassing van dit streepje.
Het in het tweede lid bepaalde maximum van 130 uren overwerk wordt opgetrokken tot 360 uren voor de werknemers tewerkgesteld bij werkgevers die ressorteren onder het paritair comité voor het hotelbedrijf of onder het paritair comité voor de uitzendarbeid indien de gebruiker ressorteert onder het paritair comité voor het hotelbedrijf.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, het in het tweede lid bedoelde percentage verhogen tot maximaal:
- 66,81 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 20 % van toepassing is;
- 57,75 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 50 of 100 % van toepassing is.
De Koning zal bij de Kamer van volksvertegenwoordigers, onmiddellijk indien ze in zitting is, zo niet bij de opening van de eerstvolgende zitting, een ontwerp van wet indienen tot bekrachtiging van de ter uitvoering van het zesde lid genomen besluiten. Deze besluiten houden op uitwerking te hebben indien ze niet bij wet zijn bekrachtigd binnen twaalf maanden na de datum van de bekendmaking ervan in het Belgisch Staatsblad. De bekrachtiging heeft uitwerking vanaf die datum. Bij gebreke van deze bekrachtiging binnen de voormelde termijn worden de besluiten geacht nooit uitwerking te hebben gehad.
De belastingvermindering mag evenwel niet meer bedragen dan de belasting Staat met betrekking tot het netto bedrag van de in artikel 30, 1°, bedoelde bezoldigingen die overeenkomstig artikel 130 zijn belast, andere dan de vergoedingen verkregen tot volledig of gedeeltelijk herstel van een tijdelijke derving van bezoldigingen.
De belastingvermindering is niet van toepassing op het overwerk:
a) dat in aanmerking komt voor de toepassing van artikel 38, § 1, eerste lid, 30°;
b) waarvoor de belasting op de bezoldiging die erop betrekking heeft, wordt verminderd bij toepassing van de artikelen 155 of 156.
```

### fisconet-notice-fiche-281-10-income-2025 p-c4a58f715d789a081de4b71c (context by lk-06e5c1aa-2473-4ae2-9202-ad8fd4dbac64)

```text
de code 337 vermelde achterstallen betrekking hebben.
bij werkgevers met een geregistreerd kassasysteem
Gewone bezoldigingen (code 395)
Vermeld hier het totale bedrag van de bezoldigingen betaald of toegekend aan
werknemers voor ‘overuren in de horecasector’ gepresteerd bij werkgevers die
gebruik maken van een geregistreerd kassasysteem49.
Aantal overuren (code 396)
Vermeld hier het totale aantal ‘overuren in de horecasector’ waarop de tegenover
de code 395 vermelde bezoldigingen betrekking hebben.
Achterstallen (code 397)
Vermeld hier het totale bedrag van de afzonderlijk belastbare achterstallen van
de bezoldigingen betaald of toegekend aan werknemers voor ‘overuren in de
horecasector’ gepresteerd bij werkgevers die gebruik maken van een
geregistreerd kassasysteem50.
44 Als bedoeld in art. 26bis, § 2bis, geconsolideerde Arbeidswet 16.03.1971 (BS 30.03.1971).
45 Als bedoeld in art. 25bis, geconsolideerde Arbeidswet 16.03.1971 (BS 30.03.1971).
46 Art. 3, 5°, geconsolideerde W 16.11.2015 houdende diverse bepalingen inzake sociale zaken (BS 26.11.2015) en circulaire
2018/C/113 van 02.10.2018.
47 Geconsolideerd KB 30.12.2009 tot het bepalen van de definitie en de voorwaarden waaraan een geregistreerd
kassasysteem in de horecasector moet voldoen (BS 31.12.2009, Ed. 3).
```

### fisconet-notice-fiche-281-10-income-2025 p-d832065191867d7d9993b566 (cited by lk-06e5c1aa-2473-4ae2-9202-ad8fd4dbac64)

```text
48 Geconsolideerd KB 30.12.2009 tot het bepalen van de definitie en de voorwaarden waaraan een geregistreerd
kassasysteem in de horecasector moet voldoen (BS 31.12.2009, Ed. 3).
49 Geconsolideerd KB 30.12.2009 tot het bepalen van de definitie en de voorwaarden waaraan een geregistreerd
kassasysteem in de horecasector moet voldoen (BS 31.12.2009, Ed. 3).
50 Geconsolideerd KB 30.12.2009 tot het bepalen van de definitie en de voorwaarden waaraan een geregistreerd
kassasysteem in de horecasector moet voldoen (BS 31.12.2009, Ed. 3).
40/65
Versie 1 – 23 januari 2026.
Aantal overuren (code 398)
Vermeld hier het totale aantal ‘overuren in de horecasector’ waarop de tegenover
code 397 vermelde achterstallen betrekking hebben.
Fracties van overuren
Druk gedeelten van overuren uit in decimalen en rond honderdsten af naargelang het
cijfer van de duizendsten al dan niet 5 overschrijdt (vb. 3 overuren en 20 minuten =
3,333 afgerond tot 3,33 en 6 overuren en 40 minuten = 6,666 afgerond tot 6,67).
Vermeld steeds de decimalen (vb. 3,33 + 6,67 = 10,00).
VAK 18
Overuren die recht geven op een overwerktoeslag
Welke overuren worden hier beoogd?
Het betreft hier enkel de tijdens het belastbaar tijdperk effectief gepresteerde overuren
```

### fisconet-notice-fiche-281-10-income-2025 p-341cfb54b8a62127c6573d6c (cited by lk-06e5c1aa-2473-4ae2-9202-ad8fd4dbac64)

```text
die recht geven op een wettelijke overwerktoeslag en die in aanmerking komen voor
belastingvermindering51.
Het is daarbij van geen belang of die toeslag werd betaald of toegekend dan wel in
inhaalrust werd omgezet, noch wanneer deze betaling gebeurde of de inhaalrust werd
genomen.
Welke overuren mag u hier niet vermelden?
Vermeld hier in geen geval
• de overuren waarvan de bezoldigingen waarop ze betrekking hebben,
onderworpen zijn aan een verminderde belasting in uitvoering van art. 155 of
156, WIB 92.
• de overuren in de horecasector zoals bedoeld in vak 17.
Totaal aantal werkelijk gepresteerde overuren
die in aanmerking komen voor de begrenzing tot 180 uren:
Vermeld hier het totale aantal overuren dat recht geeft op een wettelijke
overwerktoeslag en dat effectief gepresteerd werd in het belastbaar tijdperk en
dat voorheen beperkt werd tot 130 uren maar tijdelijk verhoogd is tot 180 uren52.
die in aanmerking komen voor de begrenzing tot 180 uren (bouw met
registratiesysteem)
Vermeld hier het totale aantal overuren dat recht geeft op een wettelijke
overwerktoeslag en dat effectief gepresteerd werd in het belastbaar tijdperk
```

### fisconet-notice-fiche-281-10-income-2025 p-099f1005484ad9b5a1718916 (context by lk-06e5c1aa-2473-4ae2-9202-ad8fd4dbac64)

```text
voor een werkgever die werken in onroerende staat verricht en die gebruik maakt
van een elektronisch aanwezigheidsregistratiesysteem.
Totaal (code 305)
Vermeld hier de som van de hiervoor vermelde overuren.
51 Art. 154bis, WIB 92 en circulaire Ci.RH.244/573.732 (AOIF 34/2008) van 26.09.2008.
52 Art. 65 t.e.m. 68, Programmawet 18.07.2025 (BS 29.07.2025) en circulaire 2025/C/53 van 018.09.2025.
41/65
Versie 1 – 23 januari 2026.
die in aanmerking komen voor de begrenzing tot 280 uren (code 238)
Vermeld hier het totale aantal overuren dat recht geeft op een wettelijke
overwerktoeslag en dat t effectief gepresteerd werd in het belastbaar tijdperk bij
een werkgever die hoofdzakelijk wegenwerken uitvoert, met uitsluiting van het
aanleggen van ondergrondse leidingen en kabels, of spoorwegwerken en voor
wie de overheid oplegt om in het weekend, op feestdagen of ’s nachts te werken,
op voorwaarde dat die werkgever gebruik maakt van een elektronisch
aanwezigheidsregistratiesysteem en op voorwaarde en in de mate dat het
overwerk daadwerkelijk werd gepresteerd tijdens de hiervoor omschreven
werkzaamheden waarvoor de overheid oplegt om in het weekend, op feestdagen
of ’s nachts te werken53.
die in aanmerking komen voor de begrenzing tot 360 uren (code 317)
```

### interprofessional-agreement-2023-2024-act-2023-07-31 p-287dc36de1a066891c939948 (context by lk-06e5c1aa-2473-4ae2-9202-ad8fd4dbac64, lk-805d9412-7638-4f5c-bc2a-66b157e7c063)

```text
§ 2. Wanneer de belastingplichtige bijkomende vrijwillige overuren heeft gepresteerd:
1° in 2023 en niet alle bezoldigingen voor die in 2023 gepresteerde overuren in hetzelfde belastbare tijdperk worden betaald of toegekend, wordt de vrijstelling eerst aangerekend op de bezoldigingen voor de bijkomende vrijwillige overuren die in het belastbare tijdperk verbonden met het inkomstenjaar 2023 worden betaald of toegekend, en, desgevallend, vervolgens op de bezoldigingen voor die overuren die in elk van de volgende twee belastbare tijdperken worden betaald of toegekend;
2° in 2024 en niet alle bezoldigingen voor die in 2024 gepresteerde overuren in hetzelfde belastbare tijdperk worden betaald of toegekend, wordt de vrijstelling eerst aangerekend op de bezoldigingen voor de bijkomende vrijwillige overuren die in het belastbare tijdperk verbonden met het inkomstenjaar 2024 worden betaald of toegekend, en, desgevallend, vervolgens op de bezoldigingen voor die overuren die in elk van de volgende twee belastbare tijdperken worden betaald of toegekend;
3° in 2025 en niet alle bezoldigingen voor die in 2025 gepresteerde overuren in hetzelfde belastbare tijdperk worden betaald of toegekend, wordt de vrijstelling eerst aangerekend op de bezoldigingen voor de bijkomende vrijwillige overuren die in het belastbare tijdperk verbonden met het inkomstenjaar 2025 worden betaald of toegekend, en, desgevallend, vervolgens op de bezoldigingen voor die overuren die in elk van de volgende twee belastbare tijdperken worden betaald of toegekend.
Wanneer in een belastbaar tijdperk bezoldigingen worden betaald of toegekend voor meer dan het aantal voor dat belastbare tijdperk vrijstelbare bijkomende vrijwillige overuren, wordt de vrijstelling verhoudingsgewijs aangerekend op de bezoldigingen voor de respectievelijk in 2023, 2024 of 2025, gepresteerde bijkomende vrijwillige overuren.
```

### interprofessional-agreement-2023-2024-act-2023-07-31 p-164afd79d7277336e2973557 (cited by lk-06e5c1aa-2473-4ae2-9202-ad8fd4dbac64, lk-805d9412-7638-4f5c-bc2a-66b157e7c063)

```text
§ 3. De belastingvermindering voor bezoldigingen ingevolge het presteren van overwerk dat recht geeft op een overwerktoeslag bedoeld in artikel 154bis van het Wetboek van de inkomstenbelastingen 1992 en de vrijstelling van doorstorten van bedrijfsvoorheffing bedoeld in artikel 2751 van hetzelfde Wetboek zijn niet van toepassing op het overwerk dat in aanmerking komt voor de in paragraaf 1 bedoelde vrijstelling.
```

### interprofessional-agreement-2023-2024-act-2023-07-31 p-a371fb6c2402026b724af2f5 (context by lk-06e5c1aa-2473-4ae2-9202-ad8fd4dbac64, lk-805d9412-7638-4f5c-bc2a-66b157e7c063)

```text
§ 4. De in paragraaf 1 bedoelde bezoldigingen worden vermeld op de berekeningsnota die gevoegd is bij het aanslagbiljet inzake personenbelasting van de genieter.
```

### various-fiscal-provisions-act-2026-02-10 p-9538f5ae2620ff4d1798990a (context by lk-06e5c1aa-2473-4ae2-9202-ad8fd4dbac64, lk-805d9412-7638-4f5c-bc2a-66b157e7c063)

```text
Art. 53. In artikel 2 van de wet van 31 juli 2023 tot uitvoering van het afsprakenkader in het kader van de interprofessionele onderhandelingen voor de periode 2023-2024, gewijzigd bij de programmawet van 18 juli 2025, worden de volgende wijzigingen aangebracht:
1° in paragraaf 1 worden de woorden "en in de periode van 1 januari 2025 tot en met 31 december 2025" vervangen door de woorden ", in de periode van 1 januari 2025 tot en met 31 december 2025 en in de periode van 1 januari 2026 tot en met 31 maart 2026";
2° in paragraaf 2 worden de woorden "en tijdens de periode van 1 januari 2025 tot en met 31 december 2025" vervangen door de woorden ", tijdens de periode van 1 januari 2025 tot en met 31 december 2025 en tijdens de periode van 1 januari 2026 tot en met 31 maart 2026";
3° in paragraaf 3 worden de woorden "en tijdens de periode van 1 januari 2025 tot en met 31 december 2025" vervangen door de woorden ", tijdens de periode van 1 januari 2025 tot en met 31 december 2025 en tijdens de periode van 1 januari 2026 tot en met 31 maart 2026".
```

### various-fiscal-provisions-act-2026-02-10 p-ce8b9af85c8cd411f28dd9ee (cited by lk-06e5c1aa-2473-4ae2-9202-ad8fd4dbac64, lk-805d9412-7638-4f5c-bc2a-66b157e7c063)

```text
Art. 54. Artikel 9, § 1, eerste lid, van dezelfde wet, gewijzigd bij de programmawet van 18 juli 2025, wordt aangevuld met een bepaling onder 4°, luidende:
"4° de bezoldigingen met betrekking tot 120 vrijwillige overuren die tijdens de periode van 1 januari 2026 tot en met 31 maart 2026 overeenkomstig artikel 2 worden gepresteerd."
```

### various-fiscal-provisions-act-2026-02-10 p-6b41d99aff1ab9f8a49869ef (context by lk-06e5c1aa-2473-4ae2-9202-ad8fd4dbac64, lk-805d9412-7638-4f5c-bc2a-66b157e7c063)

```text
Art. 55. De artikelen 53 en 54 hebben uitwerking met ingang van 1 januari 2026.
TITEL 9. - AUTOFISCALITEIT
```

### personal-income-tax-reform-act-2026-07-15 p-d8667bfabf2ab633b8052b27 (context by lk-06e5c1aa-2473-4ae2-9202-ad8fd4dbac64, lk-686c4323-4652-483d-8367-9b17a6aac0be)

```text
Art. 47. In artikel 154bis van hetzelfde Wetboek, ingevoegd bij de wet van 3 juli 2005 en laatstelijk gewijzigd bij artikel 44 van deze wet, worden de volgende wijzigingen aangebracht:
1° het eerste lid wordt aangevuld met een streepje, luidende:
"- hetzij als uitzendkrachten tewerkgesteld zijn en ter beschikking worden gesteld van de in het eerste streepje bedoelde werkgevers.";
2° in het tweede lid worden de woorden "130 uren" telkens vervangen door de woorden "180 uren";
3° het derde lid wordt opgeheven;
4° het vierde lid, dat het derde lid wordt, wordt vervangen als volgt:
"Het in het tweede lid bepaalde maximum van 180 uren overwerk wordt opgetrokken tot 280 uren voor de werknemers en de uitzendkrachten die respectievelijk tewerkgesteld zijn bij of ter beschikking gesteld zijn van werkgevers die hoofdzakelijk wegenwerken, met uitsluiting van het aanleggen van ondergrondse leidingen en kabels, of spoorwegwerken uitvoeren en waarvoor de overheid rechtstreeks of onrechtstreeks oplegt om in het weekend, op feestdagen of `s nachts te werken, op voorwaarde dat die werkgevers gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk bedoeld elektronisch aanwezigheidsregistratiesysteem en in de mate dat die werknemers en uitzendkrachten daadwerkelijk deze wegenwerken of spoorwegwerken hebben uitgevoerd tijdens de overuren die voor die werkgevers worden gepresteerd. De Koning kan de nadere regels bepalen voor de toepassing van dit lid.";
5° in het vijfde lid, dat het vierde lid wordt, worden de woorden "130 uren" vervangen door de woorden "180 uren" en worden de woorden "voor de werknemers tewerkgesteld bij werkgevers die ressorteren onder het paritair comité voor het hotelbedrijf of onder het paritair comité voor de uitzendarbeid indien de gebruiker ressorteert onder het paritair comité voor het hotelbedrijf" vervangen door de woorden "voor de werknemers en de uitzendkrachten die respectievelijk tewerkgesteld zijn bij of ter beschikking gesteld zijn van werkgevers die ressorteren onder het paritair comité voor het hotelbedrijf".
```

### personal-income-tax-reform-act-2026-07-15 p-6e409bb31c9deec5af3084c8 (cited by lk-06e5c1aa-2473-4ae2-9202-ad8fd4dbac64, lk-686c4323-4652-483d-8367-9b17a6aac0be)

```text
Art. 48. In artikel 2751, van hetzelfde Wetboek, ingevoegd bij de wet van 3 juli 2005 en laatstelijk gewijzigd bij artikel 45 van deze wet, worden de volgende wijzigingen aangebracht:
1° in het zesde lid worden de woorden "eerste 130 uren" vervangen door de woorden "eerste 180 uren";
2° het zevende lid wordt opgeheven;
3° het achtste lid, dat het zevende lid wordt, wordt vervangen als volgt:
"Het in het zesde lid bepaalde maximum van 180 uren overwerk wordt opgetrokken tot 280 uren overwerk:
- voor de werkgevers die hoofdzakelijk wegenwerken, met uitsluiting van het aanleggen van ondergrondse leidingen en kabels, of spoorwegwerken uitvoeren waarvoor de overheid rechtstreeks of onrechtstreeks oplegt om in het weekend, op feestdagen of `s nachts te werken, op voorwaarde dat zij gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk bedoeld elektronisch aanwezigheidsregistratiesysteem en op voorwaarde dat het verhoogde maximum enkel wordt toegepast voor de werknemers die daadwerkelijk deze wegenwerken of spoorwegwerken hebben uitgevoerd tijdens alle overuren waarvoor de vrijstelling wordt gevraagd;
- voor de ondernemingen die erkend zijn voor uitzendarbeid op voorwaarde dat het verhoogde maximum enkel wordt toegepast voor de uitzendkrachten die ter beschikking zijn gesteld van de in het eerste streepje bedoelde werkgevers en die daadwerkelijk de in het eerste streepje bedoelde wegenwerken of spoorwegwerken, hebben uitgevoerd tijdens alle overuren waarvoor de vrijstelling wordt gevraagd.";
4° in het negende lid, dat het achtste lid wordt, worden de woorden "maximum van 130 uren overwerk" vervangen door de woorden "maximum van 180 uren overwerk" en worden de woorden "of onder het paritair comité voor de uitzendarbeid indien de gebruiker ressorteert onder het paritair comité voor het hotelbedrijf" vervangen door de woorden "en voor de ondernemingen die erkend zijn voor uitzendarbeid voor de uitzendkrachten die ter beschikking gesteld zijn aan de werkgevers die ressorteren onder het paritair comité voor het hotelbedrijf";
5° het tiende lid, dat het negende lid wordt, wordt aangevuld met de zin "De Koning kan eveneens de nadere modaliteiten bepalen voor de toepassing van het zevende lid."
```

### personal-income-tax-reform-act-2026-07-15 p-37e6893031054149d376ced9 (cited by lk-06e5c1aa-2473-4ae2-9202-ad8fd4dbac64, lk-686c4323-4652-483d-8367-9b17a6aac0be)

```text
Art. 49. Dit hoofdstuk heeft uitwerking op 1 januari 2026 en is van toepassing op de overuren die vanaf die datum worden gepresteerd.
TITEL 8. - BEZOLDIGINGEN VAN JONGE SPORTERS
```

### personal-income-tax-reform-act-2026-07-15 p-7a782c83d8bbe0f03aaf18e5 (context by lk-06e5c1aa-2473-4ae2-9202-ad8fd4dbac64, lk-686c4323-4652-483d-8367-9b17a6aac0be)

```text
Art. 50. In artikel 171, 4°, j), van hetzelfde Wetboek, ingevoegd bij de wet van 4 mei 2007 en laatstelijk gewijzigd bij de programmawet van 27 december 2021, worden de woorden "16 jaar" vervangen door de woorden "15 jaar".
```

### circular-2025-c-53-overtime p-5ca3ab2c55771c7ce4a503a5 (context by lk-06e5c1aa-2473-4ae2-9202-ad8fd4dbac64)

```text
V. PW 18.07.2025 – gecoördineerde versie van het WIB 92
16. De gecoördineerde versie van art. 154bis, WIB 92, met de wijzigingen door art. 65, PW 18.07.2025 aangeduid in vet, luidt als volgt:
Er wordt een belastingvermindering verleend aan de werknemers die gedurende het belastbare tijdperk overwerk hebben gepresteerd dat, overeenkomstig artikel 29 van de arbeidswet van 16 maart 1971 of artikel 7 van het koninklijk besluit nr. 213 van 26 september 1983 betreffende de arbeidsduur in de ondernemingen die onder het paritair comité voor het bouwbedrijf ressorteren, recht geeft op een overwerktoeslag en die:
- hetzij onderworpen zijn aan de arbeidswet van 16 maart 1971 en die tewerkgesteld zijn door een werkgever onderworpen aan de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités;
- hetzij als de contractuele of statutaire werknemers tewerkgesteld zijn door één van de volgende autonome overheidsbedrijven: de naamloze vennootschap van publiek recht Proximus, de naamloze vennootschap van publiek recht bpost, de naamloze vennootschap van publiek recht NMBS en de naamloze vennootschap van publiek recht Infrabel;
- hetzij als de contractuele of statutaire werknemers tewerkgesteld zijn door de naamloze vennootschap van publiek recht HR Rail.
De belastingvermindering is gelijk aan 24,75 % van het totaal van de berekeningsgrondslagen voor de overwerktoeslag betreffende de uren die de werknemer tijdens het belastbare tijdperk als overwerk heeft gepresteerd. Indien meer dan 130 uren als overwerk zijn gepresteerd, wordt dat totaal slechts in aanmerking genomen ten belope van een deel dat wordt bepaald door de verhouding tussen, eensdeels, 130 uren en, anderdeels, het totaal van de uren die als overwerk zijn gepresteerd.
Het in het tweede lid bepaalde maximum van 130 uren overwerk wordt opgetrokken tot 180 uren voor de aanslagjaren 2020, 2021, 2023, 2024, 2025 en 2026. Het in het tweede lid bepaalde maximum van 130 uren overwerk wordt eveneens opgetrokken tot 180 uren voor het aanslagjaar 2022 voor zover dat die bijkomende 50 uren overwerk worden gepresteerd in de periode van 1 juli 2021 tot en met 31 december 2021.
Het in het tweede lid bepaalde maximum van 130 uren overwerk wordt opgetrokken tot:
- 180 uren voor de werknemers tewerkgesteld bij werkgevers die werken in onroerende staat verrichten op voorwaarde dat zij gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk bedoeld elektronisch aanwezigheidsregistratiesysteem;
- 280 uren voor de werknemers tewerkgesteld bij werkgevers die hoofdzakelijk wegenwerken uitvoeren, met uitsluiting van het aanleggen van ondergrondse leidingen en kabels, of spoorwegwerken en voor wie de overheid oplegt om in het weekend, op feestdagen of 's nachts te werken, op voorwaarde dat die werkgevers gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk bedoeld elektronisch aanwezigheidsregistratiesysteem en op voorwaarde en in de mate dat die werknemers daadwerkelijk wegenwerken of spoorwegwerken waarvoor de overheid oplegt om in het weekend, op feestdagen of 's nachts te werken hebben uitgevoerd tijdens de overuren die voor die werkgevers worden gepresteerd. De Koning kan de nadere regels bepalen voor de toepassing van dit streepje.
Het in het tweede lid bepaalde maximum van 130 uren overwerk wordt opgetrokken tot 360 uren voor de voor de werknemers tewerkgesteld bij werkgevers die ressorteren onder het paritair comité voor het hotelbedrijf of onder het paritair comité voor de uitzendarbeid indien de gebruiker ressorteert onder het paritair comité voor het hotelbedrijf.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, het in het tweede lid bedoelde percentage verhogen tot maximaal:
- 66,81 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 20 % van toepassing is;
- 57,75 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 50 of 100 % van toepassing is.
De Koning zal bij de Kamer van volksvertegenwoordigers, onmiddellijk indien ze in zitting is, zo niet bij de opening van de eerstvolgende zitting, een ontwerp van wet indienen tot bekrachtiging van de ter uitvoering van het zesde lid genomen besluiten. Deze besluiten houden op uitwerking te hebben indien ze niet bij wet zijn bekrachtigd binnen twaalf maanden na de datum van de bekendmaking ervan in het Belgisch Staatsblad. De bekrachtiging heeft uitwerking vanaf die datum. Bij gebreke van deze bekrachtiging binnen de voormelde termijn worden de besluiten geacht nooit uitwerking te hebben gehad.
De belastingvermindering mag evenwel niet meer bedragen dan de belasting Staat met betrekking tot het netto bedrag van de in artikel 30, 1°, bedoelde bezoldigingen die overeenkomstig artikel 130 zijn belast, andere dan de vergoedingen verkregen tot volledig of gedeeltelijk herstel van een tijdelijke derving van bezoldigingen.
De belastingvermindering is niet van toepassing op het overwerk:
a) dat in aanmerking komt voor de toepassing van artikel 38, § 1, eerste lid, 30°;
b) waarvoor de belasting op de bezoldiging die erop betrekking heeft, wordt verminderd bij toepassing van de artikelen 155 of 156.
```

### circular-2025-c-53-overtime p-8c40651a50904483d3e73b2c (cited by lk-06e5c1aa-2473-4ae2-9202-ad8fd4dbac64; excerpt; retrieve the complete passage with source.passages)

```text
[... 1748 characters before]
iek recht Proximus en de naamloze vennootschap van publiek recht bpost;
- de naamloze vennootschap van publiek recht HR Rail met uitzondering van het door haar ter beschikking gesteld personeel aan de naamloze vennootschap van publiek recht NMBS en de naamloze vennootschap van publiek recht Infrabel in het kader van hun activiteiten van openbare dienstverlening.
De niet te storten bedrijfsvoorheffing bedraagt 24,75 % van het bruto bedrag van de bezoldigingen dat als berekeningsgrondslag heeft gediend voor de berekening van de overwerktoeslag.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, het in het derde lid bedoelde percentage verhogen tot maximaal:
- 32,19 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 20 % van toepassing is;
- 41,25 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 50 of 100 % van toepassing is.
De Koning zal bij de Kamer van volksvertegenwoordigers, onmiddellijk indien ze in zitting is, zo niet bij de opening van de eerstvolgende zitting, een wetsontwerp indienen tot bekrachtiging van de in uitvoering van het vorige lid genomen besluiten. Deze besluiten worden geacht geen uitwerking te hebben gehad indien ze niet bij wet zijn bekrachtigd binnen de 12 maanden na de datum van hun bekendmaking in het Belgisch Staatsblad.
De vrijstelling geldt per jaar en per werknemer slechts voor de eerste 130 uren die hij als overwerk presteert.
Het in het zesde lid bepaalde maximum van 130 uren overwerk wordt opgetrokken tot 180 uren voor de bezoldigingen die vanaf 1 januari 2019 tot en met 31 december 2020 en vanaf 1 januari 2022 tot en met 31 december 2025 worden betaald of toegekend. Het in het zesde lid bepaalde maximum van 130 uren overwerk wordt eveneens opgetrokken tot 180 uren voor de bezoldigingen die in 2021 worden betaald of toegekend voor zover dat die bijkomende 50 uren overwerk worden gepresteerd in de periode van 1 juli 2021 tot en met 31 december 2021. Om te bepalen of het om de eerste 180 uren gaat die als overwerk worden gepresteerd in 2021, worden voor de uren overwerk gepresteerd in de periode van 1 januari 2021 tot 30 juni 2021 voor maximum 130 uren in rekening gebracht.
Het in het zesde lid bepaalde maximum van 130 uren overwerk wordt opgetrokken tot:
- 180 uren voor de werkgevers die werken in onroerende staat verrichten op voorwaarde dat deze werkgevers gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk bedoeld elektronisch aanwezigheidsregistratiesysteem;
- 280 uren voor de werkgevers die hoofdzakelijk wegenwerken uitvoeren, met uitsluiting van het aanleggen van ondergrondse leidingen en kabels, of spoorwegwerken en voor wie de overheid oplegt om in het weekend, op feestdagen of 's nachts te werken, op voorwaarde dat zij gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk bedoeld elektronisch aanwezigheidsregistratiesysteem en op voorwaarde dat het verhoogde maximum enkel wordt toegepast voor de werknemers die daadwerkelijk wegenwerken of spoorwegwerken waarvoor de overheid oplegt om in het weekend, op feestdagen of 's nachts te werken, hebben uitgevoerd tijdens alle overuren waarvoor de vrijstelling wordt gevraagd. De Koning kan de nadere modaliteiten bepalen voor de toepassing van dit streepje.
Het in het zesde lid bepaalde maximum van 130 uren overwerk wordt opgetrokken tot 360 uren voor de werkgevers die ressorteren onder het paritair comité voor het hotelbedrijf of onder het paritair comité voor de uitzendarbeid indien de gebruiker ressorteert onder het paritair comité voor het hotelbedrijf.
Om de in het eerste lid bedoelde vrijstelling van storting van de bedrijfsvoorheffing te verkrijgen, moet de werkgever, ter gelegenheid van zijn aangifte in de bedrijfsvoorheff
[... 508 characters after]
```

### circular-2025-c-53-overtime p-a780695f01af65c62d75ac6e (context by lk-06e5c1aa-2473-4ae2-9202-ad8fd4dbac64)

```text
VI. Wetgeving
- Art. 65, 66 en 69, PW 18.07.2025 (BS 29.07.2025 – Numac: 2025005578)
- Art. 154bis, derde lid, WIB92
- Art. 2751, zevende lid, WIB 92
- KB 18.08.2025 (BS 22.08.2025, Ed. 3 – Numac: 2025005810).
Interne ref.: 745.975
```

### chamber-dossier-56k1243-income-tax-reform-2026 p-a219aa9f9f3b7515f2aa4ca5 (context by lk-06e5c1aa-2473-4ae2-9202-ad8fd4dbac64)

```text
Parlementair Document 56K1243
```

### chamber-dossier-56k1243-income-tax-reform-2026 p-855b1ab689f05542785bbe94 (cited by lk-06e5c1aa-2473-4ae2-9202-ad8fd4dbac64)

```text
Wetsontwerp tot hervorming van de personenbelasting.
Volledige Fiche
AANGENOMEN KAMER
Indieningsdatum 17/12/2025
Artikel Grondwet 74 monocamerale procedure
Stemming Kamer 09/07/2026
Datum wet 29/07/2026
Staatsblad datum 15/07/2026
Staatsblad nr. 167
Hoofddocumenten 00/000-K1243/001-2025/2026-0
Document Kamer 56K1243001 3985 Kb
WETSONTWERP - KAMER
Zittingsperiode : 56 - Zitting : 2025/2026-0
Indieningsdatum 17/12/2025
Document type 02 WETSONTWERP
Datum ronddeling 13/01/2026
Verzendingsdatum 17/12/2025
Auteur(s) Gouvernement/Regering (AUTEUR)
Einddatum 09/07/2026
Status 16 AANGENOMEN
```

### chamber-dossier-56k1243-income-tax-reform-2026 p-ca4414abd44e00e733ddbaae (context by lk-06e5c1aa-2473-4ae2-9202-ad8fd4dbac64)

```text
Subdocumenten
002 [108 Kb] 20/05/2026 AMENDEMENT
Datum ronddeling 21/05/2026
Auteur(s) Hugues, Bayet PS (AUTEUR)
Fr�d�ric, Daerden PS (AUTEUR)
003 [473 Kb] 05/06/2026 AMENDEMENT
Datum ronddeling 10/06/2026
Auteur(s) Vincent, Van Quickenborne Anders. (AUTEUR)
004 [4969 Kb] 16/06/2026 VERSLAG
Datum ronddeling 16/06/2026
Auteur(s) Beno�t, Piedboeuf MR (AUTEUR)
Vincent, Van Quickenborne Anders. (AUTEUR)
EERSTE LEZING/PREMI�RE LECTURE
005 [537 Kb] 16/06/2026 ARTIKELEN BIJ 1E STEMMING AANGENOMEN
Datum ronddeling 16/06/2026
EERSTE LEZING/PREMI�RE LECTURE
006 [481 Kb] 23/06/2026 AMENDEMENT
Datum ronddeling 24/06/2026
Auteur(s) Vincent, Van Quickenborne Anders. (AUTEUR)
007 [64 Kb] 24/06/2026 AMENDEMENT
```

### itc-royal-decree-annex-iiibis-historical p-63318b3a00eec1fbd1b23616 (context by lk-06e5c1aa-2473-4ae2-9202-ad8fd4dbac64)

```text
60 starters (art. 27510, 1ste lid, WIB 92)
61 starters (art. 27510, 4de lid, WIB 92)
62 startersjobs voor jongeren (Art. 27511, WIB 92)
63 ploegenarbeid systeemvaart (art. 2755, § 4, WIB 92)
64 opleiding van werknemers (art. 27512, § 1, WIB 92)
74 ploegenarbeid (art. 2755, § 1, WIB 92)
75 nachtarbeid (art. 2755, § 2, WIB 92)
(...)
77 werkgevers die schade hebben geleden ten gevolge van een natuurramp (Art. 2759/1, § 2, WIB 92)
78 gelegenheidsarbeid fruit- en groenteteelt (art. 27513, WIB 92)
80 steunzone - niet behoud van arbeidsplaats gedurende de minimale behoudsduur (art. 2758, § 1, zesde lid, WIB 92)
81 steunzone (artikel 2758, § 1, 1ste lid, WIB 92)
82 overwerk - wegen- of spoorwegwerken - 20 pct. overwerktoeslag (Art. 2751, vierde lid, eerste streepje en zevende lid, WIB 92)
83 overwerk - wegen- of spoorwegwerken - 50 of 100 pct. overwerktoeslag (Art. 2751, vierde lid, tweede streepje en zevende lid, WIB 92)
90 steunzone - niet behoud van arbeidsplaats gedurende de minimale behoudsduur (art. 2759, § 1, zesde lid, WIB 92)
91 steunzone (artikel 2759, § 1, 1ste lid, WIB 92)
Bijzondere regels met betrekking tot de toepassing van de codes voor overwerk
De in artikel 2751, tweede lid, van het Wetboek van de inkomstenbelastingen 1992 bedoelde werkgever kan in geval van overwerk gepresteerd door zijn werknemer de toepassing van de in artikel 2751 van hetzelfde Wetboek bedoelde vrijstelling van doorstorting van bedrijfsvoorheffing enkel vragen door middel van:
- de overlegging van een in artikel 952, § 3, bedoelde aangifte met vermelding van de code '55' wanneer deze werkgever in hetzelfde jaar voor dezelfde werknemer reeds de toepassing heeft gevraagd van de vrijstelling van doorstorting van bedrijfsvoorheffing voor de eerste 180 uren aan overwerk door middel van de overlegging van een in artikel 952, § 3, bedoelde aangifte met vermelding van de code '44';
- de overlegging van een in artikel 952, § 3, bedoelde aangifte met vermelding van de code '82' of '83', indien deze werkgever in hetzelfde jaar voor dezelfde werknemer nog geen toepassing heeft gevraagd van de vrijstelling van doorstorting van bedrijfsvoorheffing voor overwerk door middel van de overlegging van een in artikel 952, § 3, bedoelde aangifte met vermelding van de code '44', '45', of '55'.
```

### itc-royal-decree-annex-iiibis-historical p-fdf04d67218e38d0a9377643 (cited by lk-06e5c1aa-2473-4ae2-9202-ad8fd4dbac64)

```text
Indien de in artikel 2751, tweede lid, van hetzelfde Wetboek bedoelde werkgever een in artikel 952, § 3, bedoelde aangifte heeft overgelegd met vermelding van de code '51' die betrekking heeft op overwerk dat in de loop van het kalenderjaar 2026 werd gepresteerd, dan wordt de op de aangifte vermelde code '51' van rechtswege omgezet in code `44'.
Indien de in artikel 2751, tweede lid, van hetzelfde Wetboek bedoelde werkgever een in artikel 952, § 3, bedoelde aangifte heeft overgelegd met vermelding van de code '52' die betrekking heeft op overwerk dat in de loop van het kalenderjaar 2026 werd gepresteerd, dan wordt de op de aangifte vermelde code '52' van rechtswege omgezet in code `45'.
Indien de in artikel 2751, tweede lid, van hetzelfde Wetboek bedoelde werkgever één of meerdere in artikel 952, § 3, bedoelde aangiften heeft overgelegd met vermelding van de codes `44' of '55' die betrekking hebben op het overwerk dat in de loop van het kalenderjaar 2026 werd gepresteerd, dan wordt het bedrag van de vrijstelling evenals het bedrag van de belastbare grondslag waarop die vrijstelling betrekking heeft, dat verbonden is met de eerste 180 gepresteerde overuren, van rechtswege geacht te zijn aangegeven met een aangifte waarop code `44' wordt vermeld.
Bijlage IIIbis, 44, 45, 51, 52, 55, 58, 59, 82, 83 en aanvulling, treedt in werking op 10.01.2025 en is van toepassing op het overwerk dat vanaf 01.06.2024 wordt gepresteerd (art. 2 en 4, KB 20.12.2024 - B.S. 31.12.2024; Numac: 2024011886)
01 koopvaardij (Art. 2752, WIB 92)
02 bagger (Art. 2752, WIB 92)
03 zeesleepvaart (Art. 2752, WIB 92)
04 zeevisserij (Art. 2754, WIB 92)
05 wetenschappelijk onderzoek (Art. 2753, § 1, 1ste lid, WIB 92)
(...)
07 wetenschappelijk onderzoek (Art. 2753, § 1, 2de lid, WIB 92)
09 wetenschappelijk onderzoek (Art. 2753, § 1, 3de lid, 1°, WIB 92)
31 wetenschappelijk onderzoek (Art. 2753, § 1, 3de lid, 2°, WIB 92)
32 wetenschappelijk onderzoek (Art. 2753, § 1, 3de lid, 3°, WIB 92) - diploma's art. 2753, § 2, 1°, WIB 92
33 wetenschappelijk onderzoek (Art. 2753, § 1, 3de lid, 3°, WIB 92) - diploma's art. 2753, § 2, 2°, WIB 92
34 wetenschappelijk onderzoek (art. 2753, § 1, 6de lid, WIB 92) diploma's art. 2753, § 2, 3° en 4°, WIB 92
41 sportbeoefenaars (Art. 2756, 1ste lid, WIB 92)
42 sportbeoefenaars (Art. 2756, 2de lid, WIB 92)
44 overwerk - eerste 130 uren - 50 of 100 pct. overwerktoeslag (Art. 2751, vierde lid, tweede streepje, en zesde lid, WIB 92)
45 overwerk - eerste 130 uren - 20 pct. overwerktoeslag (Art. 2751, vierde lid, eerste streepje, en zesde lid, WIB 92)
```

### itc-royal-decree-annex-iiibis-historical p-c6f0ff5b4d0f53e88c0f72a8 (context by lk-06e5c1aa-2473-4ae2-9202-ad8fd4dbac64)

```text
46 algemene maatregel (Art. 2757, derde lid, b, 1° en c, WIB 92)
48 sportbeoefenaars - niet inwoner (Art. 2756, 1ste en 7de lid, WIB 92)
49 sportbeoefenaars - niet inwoner (Art. 2756, 2de en 7de lid, WIB 92)
51 overwerk - werk in onroerende staat - 50 of 100 pct. overwerktoeslag (Art. 2751, vierde lid, tweede streepje en achtste lid, eerste streepje, WIB 92)
52 overwerk - werk in onroerende staat - 20 pct. overwerktoeslag (Art. 2751, vierde lid, eerste streepje en achtste lid, eerste streepje, WIB 92)
53 volcontinu ploegenarbeid (art. 2755, § 3, WIB 92)
54 algemene maatregel (Art. 2757, derde lid, b, 2°, WIB 92)
55 overwerk - hotelbedrijf - 50 of 100 pct. overwerktoeslag (Art. 2751, vierde lid, tweede streepje, en negende lid, WIB 92)
56 Algemene regel (Art. 2757, derde lid, a, WIB 92)
57 ploegenarbeid werken in onroerende staat (art. 2755, § 5, WIB 92)
58 overwerk - optrekking tot 180 uren - 50 of 100 pct. overwerktoeslag (Art. 2751, vierde lid, tweede streepje, en zevende lid, WIB 92)
59 overwerk - optrekking tot 180 uren - 20 pct. overwerktoeslag (Art. 2751, vierde lid, eerste streepje, en zevende lid, WIB 92)
60 starters (art. 27510, 1ste lid, WIB 92)
61 starters (art. 27510, 4de lid, WIB 92)
62 startersjobs voor jongeren (Art. 27511, WIB 92)
63 ploegenarbeid systeemvaart (art. 2755, § 4, WIB 92)
64 opleiding van werknemers (art. 27512, § 1, WIB 92)
74 ploegenarbeid (art. 2755, § 1, WIB 92)
75 nachtarbeid (art. 2755, § 2, WIB 92)
76 gelegenheidsarbeid fruit- en groenteteelt (art. 27513, WIB 92)
```

### itc-royal-decree-annex-iiibis-income-2026 p-04f192827b5759a767bad39a (cited by lk-06e5c1aa-2473-4ae2-9202-ad8fd4dbac64, lk-12f34629-cbf7-4f6f-9c93-d9bab7c81bbe, lk-3f95a6e5-1b6a-4307-aeb2-a4a37adf6401, lk-5b44de28-dfa3-4721-8eee-189cd88224b7, lk-686c4323-4652-483d-8367-9b17a6aac0be)

```text
Bijlage IIIbis, 44, 45, 51 (opgeheven), 52 (opgeheven), 55, 58 (opgeheven), 59 (opgeheven), 76 (ingetrokken), 78 (toevoeging), 82, 83 en de bijzondere regels, treedt in werking op de datum van de bekendmaking ervan in het Belgisch Staatsblad (05.08.2026) en is van toepassing op de bezoldigingen die vanaf 01.01.2026 worden betaald of toegekend (art. 3 en 5, KB 22.07.2026 - B.S. 05.08.2026; Numac: 2026005926)
01 koopvaardij (Art. 2752, WIB 92)
02 bagger (Art. 2752, WIB 92)
03 zeesleepvaart (Art. 2752, WIB 92)
04 zeevisserij (Art. 2754, WIB 92)
05 wetenschappelijk onderzoek (Art. 2753, § 1, 1ste lid, WIB 92)
(...)
07 wetenschappelijk onderzoek (Art. 2753, § 1, 2de lid, WIB 92)
09 wetenschappelijk onderzoek (Art. 2753, § 1, 3de lid, 1°, WIB 92)
31 wetenschappelijk onderzoek (Art. 2753, § 1, 3de lid, 2°, WIB 92)
32 wetenschappelijk onderzoek (Art. 2753, § 1, 3de lid, 3°, WIB 92) - diploma's art. 2753, § 2, 1°, WIB 92
33 wetenschappelijk onderzoek (Art. 2753, § 1, 3de lid, 3°, WIB 92) - diploma's art. 2753, § 2, 2°, WIB 92
34 wetenschappelijk onderzoek (art. 2753, § 1, 6de lid, WIB 92) diploma's art. 2753, § 2, 3° en 4°, WIB 92
41 sportbeoefenaars (Art. 2756, 1ste lid, WIB 92)
42 sportbeoefenaars (Art. 2756, 2de lid, WIB 92)
44 overwerk - eerste 180 uren - 50 of 100 pct. overwerktoeslag (Art. 2751, vierde lid, tweede streepje, en zesde lid, WIB 92)
45 overwerk - eerste 180 uren - 20 pct. overwerktoeslag (Art. 2751, vierde lid, eerste streepje, en zesde lid, WIB 92)
46 algemene maatregel (Art. 2757, derde lid, b, 1° en c, WIB 92)
48 sportbeoefenaars - niet inwoner (Art. 2756, 1ste en 7de lid, WIB 92)
49 sportbeoefenaars - niet inwoner (Art. 2756, 2de en 7de lid, WIB 92)
```

### itc-royal-decree-annex-iiibis-income-2026 p-8663481c0926d7a1f5c35eba (cited by lk-06e5c1aa-2473-4ae2-9202-ad8fd4dbac64, lk-12f34629-cbf7-4f6f-9c93-d9bab7c81bbe, lk-3f95a6e5-1b6a-4307-aeb2-a4a37adf6401, lk-5b44de28-dfa3-4721-8eee-189cd88224b7, lk-686c4323-4652-483d-8367-9b17a6aac0be)

```text
(...)
(...)
53 volcontinu ploegenarbeid (art. 2755, § 3, WIB 92)
54 algemene maatregel (Art. 2757, derde lid, b, 2°, WIB 92)
55 overwerk - hotelbedrijf - 50 of 100 pct. overwerktoeslag (Art. 2751, vierde lid, tweede streepje, en achtste lid, WIB 92)
56 Algemene regel (Art. 2757, derde lid, a, WIB 92)
57 ploegenarbeid werken in onroerende staat (art. 2755, § 5, WIB 92)
(...)
(...)
60 starters (art. 27510, 1ste lid, WIB 92)
61 starters (art. 27510, 4de lid, WIB 92)
62 startersjobs voor jongeren (Art. 27511, WIB 92)
63 ploegenarbeid systeemvaart (art. 2755, § 4, WIB 92)
64 opleiding van werknemers (art. 27512, § 1, WIB 92)
74 ploegenarbeid (art. 2755, § 1, WIB 92)
75 nachtarbeid (art. 2755, § 2, WIB 92)
(...)
77 werkgevers die schade hebben geleden ten gevolge van een natuurramp (Art. 2759/1, § 2, WIB 92)
78 gelegenheidsarbeid fruit- en groenteteelt (art. 27513, WIB 92)
80 steunzone - niet behoud van arbeidsplaats gedurende de minimale behoudsduur (art. 2758, § 1, zesde lid, WIB 92)
```

### itc-royal-decree-annex-iiibis-income-2026 p-3c3723f0d83080f73482911a (cited by lk-06e5c1aa-2473-4ae2-9202-ad8fd4dbac64, lk-12f34629-cbf7-4f6f-9c93-d9bab7c81bbe, lk-3f95a6e5-1b6a-4307-aeb2-a4a37adf6401, lk-5b44de28-dfa3-4721-8eee-189cd88224b7, lk-686c4323-4652-483d-8367-9b17a6aac0be)

```text
81 steunzone (artikel 2758, § 1, 1ste lid, WIB 92)
82 overwerk - wegen- of spoorwegwerken - 20 pct. overwerktoeslag (Art. 2751, vierde lid, eerste streepje en zevende lid, WIB 92)
83 overwerk - wegen- of spoorwegwerken - 50 of 100 pct. overwerktoeslag (Art. 2751, vierde lid, tweede streepje en zevende lid, WIB 92)
90 steunzone - niet behoud van arbeidsplaats gedurende de minimale behoudsduur (art. 2759, § 1, zesde lid, WIB 92)
91 steunzone (artikel 2759, § 1, 1ste lid, WIB 92)
Bijzondere regels met betrekking tot de toepassing van de codes voor overwerk
De in artikel 2751, tweede lid, van het Wetboek van de inkomstenbelastingen 1992 bedoelde werkgever kan in geval van overwerk gepresteerd door zijn werknemer de toepassing van de in artikel 2751 van hetzelfde Wetboek bedoelde vrijstelling van doorstorting van bedrijfsvoorheffing enkel vragen door middel van:
- de overlegging van een in artikel 952, § 3, bedoelde aangifte met vermelding van de code '55' wanneer deze werkgever in hetzelfde jaar voor dezelfde werknemer reeds de toepassing heeft gevraagd van de vrijstelling van doorstorting van bedrijfsvoorheffing voor de eerste 180 uren aan overwerk door middel van de overlegging van een in artikel 952, § 3, bedoelde aangifte met vermelding van de code '44';
- de overlegging van een in artikel 952, § 3, bedoelde aangifte met vermelding van de code '82' of '83', indien deze werkgever in hetzelfde jaar voor dezelfde werknemer nog geen toepassing heeft gevraagd van de vrijstelling van doorstorting van bedrijfsvoorheffing voor overwerk door middel van de overlegging van een in artikel 952, § 3, bedoelde aangifte met vermelding van de code '44', '45', of '55'.
Indien de in artikel 2751, tweede lid, van hetzelfde Wetboek bedoelde werkgever een in artikel 952, § 3, bedoelde aangifte heeft overgelegd met vermelding van de code '51' die betrekking heeft op overwerk dat in de loop van het kalenderjaar 2026 werd gepresteerd, dan wordt de op de aangifte vermelde code '51' van rechtswege omgezet in code `44'.
Indien de in artikel 2751, tweede lid, van hetzelfde Wetboek bedoelde werkgever een in artikel 952, § 3, bedoelde aangifte heeft overgelegd met vermelding van de code '52' die betrekking heeft op overwerk dat in de loop van het kalenderjaar 2026 werd gepresteerd, dan wordt de op de aangifte vermelde code '52' van rechtswege omgezet in code `45'.
Indien de in artikel 2751, tweede lid, van hetzelfde Wetboek bedoelde werkgever één of meerdere in artikel 952, § 3, bedoelde aangiften heeft overgelegd met vermelding van de codes `44' of '55' die betrekking hebben op het overwerk dat in de loop van het kalenderjaar 2026 werd gepresteerd, dan wordt het bedrag van de vrijstelling evenals het bedrag van de belastbare grondslag waarop die vrijstelling betrekking heeft, dat verbonden is met de eerste 180 gepresteerde overuren, van rechtswege geacht te zijn aangegeven met een aangifte waarop code `44' wordt vermeld.
```

### income-tax-code-art-275-1-income-2027 p-813cbf9ad5acd7fb4020ffc9 (cited by lk-06e5c1aa-2473-4ae2-9202-ad8fd4dbac64, lk-805d9412-7638-4f5c-bc2a-66b157e7c063, lk-9961669c-8a82-4e68-95fb-433361188495)

```text
Art. 2751, twaalfde lid (ingevoegd), treedt in werking op 01.01.2027 (art. 20 en 33, progW 30.05.2026 - B.S. 01.06.2026; Numac: 2026003986)
De in het tweede lid omschreven werkgevers die bezoldigingen betalen of toekennen die betrekking hebben op door de werknemer gepresteerd overwerk, en die krachtens artikel 270, eerste lid, 1°, schuldenaar zijn van de bedrijfsvoorheffing op die bezoldigingen, worden ervan vrijgesteld een deel van de bedrijfsvoorheffing die verschuldigd is op de belastbare bezoldigingen waarin de bezoldigingen zijn begrepen die betrekking hebben op door de werknemer gepresteerd overwerk dat, overeenkomstig artikel 29 van de arbeidswet van 16 maart 1971 of artikel 7 van het koninklijk besluit nr. 213 van 26 september 1983 betreffende de arbeidsduur in de ondernemingen die onder het paritair comité voor het bouwbedrijf ressorteren, recht geeft op een wettelijke overwerktoeslag, in de Schatkist te storten, op voorwaarde dat de genoemde voorheffing volledig op die bezoldigingen wordt ingehouden.
De bepalingen van dit artikel zijn van toepassing op:
- werkgevers onderworpen aan de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités wat de werknemers betreft die zijn onderworpen aan de arbeidswet van 16 maart 1971 en die vallen onder categorie 1 zoals bedoeld in artikel 330 van de programmawet van 24 december 2002;
- de ondernemingen die erkend zijn voor uitzendarbeid die uitzendkrachten ter beschikking stellen van in het eerste streepje bedoelde ondernemingen voorzover de uitzendkrachten worden tewerkgesteld in de functie van een werknemer van categorie 1 en voorzover zij overwerk presteren;
- de volgende autonome overheidsbedrijven: de naamloze vennootschap van publiek recht Proximus en de naamloze vennootschap van publiek recht bpost;
- de naamloze vennootschap van publiek recht HR Rail met uitzondering van het door haar ter beschikking gesteld personeel aan de naamloze vennootschap van publiek recht NMBS en de naamloze vennootschap van publiek recht Infrabel in het kader van hun activiteiten van openbare dienstverlening.
De niet te storten bedrijfsvoorheffing bedraagt 24,75 % van het bruto bedrag van de bezoldigingen dat als berekeningsgrondslag heeft gediend voor de berekening van de overwerktoeslag.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, het in het derde lid bedoelde percentage verhogen tot maximaal:
- 32,19 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 20 % van toepassing is;
- 41,25 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 50 of 100 % van toepassing is.
De Koning zal bij de Kamer van volksvertegenwoordigers, onmiddellijk indien ze in zitting is, zo niet bij de opening van de eerstvolgende zitting, een wetsontwerp indienen tot bekrachtiging van de in uitvoering van het vorige lid genomen besluiten. Deze besluiten worden geacht geen uitwerking te hebben gehad indien ze niet bij wet zijn bekrachtigd binnen de 12 maanden na de datum van hun bekendmaking in het Belgisch Staatsblad.
De vrijstelling geldt per jaar en per werknemer slechts voor de eerste 180 uren die hij als overwerk presteert.
Het in het zesde lid bepaalde maximum van 180 uren overwerk wordt opgetrokken tot 280 uren overwerk:
- voor de werkgevers die hoofdzakelijk wegenwerken, met uitsluiting van het aanleggen van ondergrondse leidingen en kabels, of spoorwegwerken uitvoeren waarvoor de overheid rechtstreeks of onrechtstreeks oplegt om in het weekend, op feestdagen of 's nachts te werken, op voorwaarde dat zij gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk bedoeld elektronisch aanwezigheidsregistratiesysteem en op voorwaarde dat het verhoogde maximum enkel wordt toegepast voor de werknemers die daadwerkelijk deze wegenwerken of spoorwegwerken hebben uitgevoerd tijdens alle overuren waarvoor de vrijstelling wordt gevraagd;
- voor de ondernemingen die erkend zijn voor uitzendarbeid op voorwaarde dat het verhoogde maximum enkel wordt toegepast voor de uitzendkrachten die ter beschikking zijn gesteld van de in het eerste streepje bedoelde werkgevers en die daadwerkelijk de in het eerste streepje bedoelde wegenwerken of spoorwegwerken, hebben uitgevoerd tijdens alle overuren waarvoor de vrijstelling wordt gevraagd.
Het in het zesde lid bepaalde maximum van 180 uren overwerk wordt opgetrokken tot 360 uren voor de werkgevers die ressorteren onder het paritair comité voor het hotelbedrijf en voor de ondernemingen die erkend zijn voor uitzendarbeid voor de uitzendkrachten die ter beschikking gesteld zijn aan de werkgevers die ressorteren onder het paritair comité voor het hotelbedrijf.
Om de in het eerste lid bedoelde vrijstelling van storting van de bedrijfsvoorheffing te verkrijgen, moet de werkgever, ter gelegenheid van zijn aangifte in de bedrijfsvoorheffing, het bewijs leveren dat de werknemers in hoofde van wie de vrijstelling wordt gevraagd overwerk hebben gepresteerd dat overeenkomstig het eerste lid recht geeft op een wettelijke overwerktoeslag tijdens de periode waarop die aangifte betrekking heeft. De Koning bepaalt de nadere modaliteiten voor het leveren van dit bewijs. De Koning kan eveneens de nadere modaliteiten bepalen voor de toepassing van het zevende lid.
De vrijstelling van doorstorting van de bedrijfsvoorheffing is niet van toepassing op het overwerk dat in aanmerking komt voor de toepassing van artikel 38, § 1, eerste lid, 29°/1 en 30°.
Het bedrag van de bedrijfsvoorheffing dat op grond van de overige bepalingen van dit artikel niet in de Schatkist moet worden gestort, wordt gereduceerd in verhouding tot de in artikel 2750/2 bedoelde correctiefactor.
```

### programme-act-2026 p-f77dbd677a25736631d407d1 (cited by lk-06e5c1aa-2473-4ae2-9202-ad8fd4dbac64, lk-805d9412-7638-4f5c-bc2a-66b157e7c063, lk-9961669c-8a82-4e68-95fb-433361188495)

```text
Art. 19. In titel VI, hoofdstuk I, afdeling 4, onderafdeling 3, van het Wetboek van de inkomstenbelastingen 1992, wordt een artikel 2750/2 ingevoegd, luidende:
"Art. 2750/2. De correctiefactor die in rekening moet worden gebracht bij de bepaling van het in dit hoofdstuk vastgestelde bedrag van de bedrijfsvoorheffing dat niet in de Schatkist moet worden doorgestort, bedraagt voor de berekening van deze van doorstorting vrijgestelde bedrijfsvoorheffing die wordt ingehouden op de bezoldigingen die worden betaald of toegekend:
- tussen 1 januari 2027 en 31 december 2027: 97 pct.;
- tussen 1 januari 2028 en 31 december 2028: 93,35 pct.;
- vanaf 1 januari 2029: 95,9 pct.
De Koning kan jaarlijks bij een besluit vastgesteld na overleg in de Ministerraad en ten laatste op 31 december van het jaar dat voorafgaat aan het jaar waar de correctiefactor betrekking op heeft en dat ten laatste op 31 december 2028 de in het eerste lid bedoelde percentages aanpassen in functie van de evolutie van de niet doorgestorte bedragen in de Schatkist ten opzichte van het kalenderjaar 2026.
De Koning kan de wijze bepalen waarop de werkgevers die een in dit hoofdstuk bedoelde vrijstelling vragen waarop de in dit artikel bedoelde correctiefactor van toepassing is, het bewijs leveren dat de correctiefactor correct in rekening werd gebracht op het bedrag van de bedrijfsvoorheffing dat niet in de Schatkist moet worden gestort.".
```

### programme-act-2026 p-12bd71bb5e282e08996dcfb9 (cited by lk-06e5c1aa-2473-4ae2-9202-ad8fd4dbac64, lk-805d9412-7638-4f5c-bc2a-66b157e7c063, lk-9961669c-8a82-4e68-95fb-433361188495)

```text
Art. 20. Artikel 2751, van hetzelfde Wetboek, ingevoegd bij de wet van 3 juli 2005, en laatstelijk gewijzigd bij de wet van 18 juli 2025, wordt aangevuld met een lid, luidende:
"Het bedrag van de bedrijfsvoorheffing dat op grond van de overige bepalingen van dit artikel niet in de Schatkist moet worden gestort, wordt gereduceerd in verhouding tot de in artikel 2750/2 bedoelde correctiefactor.".
```

### programme-act-2026 p-dd0dc6844b499ac3b1b91071 (context by lk-06e5c1aa-2473-4ae2-9202-ad8fd4dbac64, lk-805d9412-7638-4f5c-bc2a-66b157e7c063, lk-9961669c-8a82-4e68-95fb-433361188495)

```text
Art. 21. Artikel 2752, § 2, van hetzelfde Wetboek, ingevoegd bij de wet van 3 juli 2005 en gewijzigd bij de wet van 28 maart 2022, wordt aangevuld met een lid, luidende:
"Het bedrag van de bedrijfsvoorheffing dat op grond van het eerste lid niet in de Schatkist moet worden gestort, wordt gereduceerd in verhouding tot de in artikel 2750/2 bedoelde correctiefactor.".
```

### programme-act-2026 p-7db90b6cf7cf296e77c7f072 (context by lk-06e5c1aa-2473-4ae2-9202-ad8fd4dbac64, lk-805d9412-7638-4f5c-bc2a-66b157e7c063, lk-9961669c-8a82-4e68-95fb-433361188495)

```text
Art. 32. Artikel 27512, § 5, van hetzelfde Wetboek, ingevoegd bij de wet van 20 december 2020, wordt aangevuld met een lid, luidende:
"Het bedrag van de bedrijfsvoorheffing dat, op grond van het eerste lid niet in de Schatkist moet worden gestort, wordt gereduceerd in verhouding tot de in artikel 2750/2 bedoelde correctiefactor.".
```

### programme-act-2026 p-6ddb6a41b98cf86ba71cdfda (cited by lk-06e5c1aa-2473-4ae2-9202-ad8fd4dbac64, lk-805d9412-7638-4f5c-bc2a-66b157e7c063, lk-9961669c-8a82-4e68-95fb-433361188495)

```text
Art. 33. Deze afdeling treedt in werking op 1 januari 2027.
Afdeling 4. - Vrijstelling van doorstorting van bedrijfsvoorheffing voor ploegen en nachtarbeid
```

### programme-act-2026 p-c413117258a104c27d2b409b (context by lk-06e5c1aa-2473-4ae2-9202-ad8fd4dbac64, lk-805d9412-7638-4f5c-bc2a-66b157e7c063, lk-9961669c-8a82-4e68-95fb-433361188495)

```text
Art. 34. In artikel 2755 van het Wetboek van inkomstenbelastingen 1992, ingevoegd bij de wet van 23 december 2005 en laatstelijk gewijzigd bij de wet van 12 mei 2024, worden de volgende wijzigen aangebracht:
1° paragraaf 1, zevende lid, wordt vervangen als volgt:
"Voor de toepassing van deze paragraaf en paragraaf 3 wordt onder ploegenpremie, een premie verstaan die wordt toegekend naar aanleiding van de uitoefening van ploegenarbeid, die de bezoldiging die aan de werknemer wordt toegekend voor een in ploegenarbeid gepresteerd uur ten minste 2 pct. doet toenemen en indien deze bij cao, in het arbeidsreglement of in een arbeidsovereenkomst tussen de werkgever en de werknemer is vastgelegd. Een nachtpremie bedoeld in paragraaf 2, zesde lid, wordt voor de toepassing van deze paragraaf en paragraaf 3 eveneens als ploegenpremie aangemerkt.";
2° in paragraaf 2, tweede lid, worden de woorden "prestaties verrichten tussen 20 uur en 6 uur" vervangen door de woorden "nachtarbeid verrichten, zoals bedoeld in artikel 35, § 1, van de arbeidswet van 16 maart 1971";
3° paragraaf 2, zesde lid, wordt vervangen als volgt:
"Voor de toepassing van deze paragraaf wordt onder nachtpremie, een premie begrepen die in overeenstemming met de bepalingen van artikel 35, §§ 2 tot 5, van de arbeidswet van 16 maart 1971, wordt toegekend naar aanleiding van de nachtarbeid, die de bezoldiging die aan de werknemer wordt toegekend voor een in nachtarbeid gepresteerd uur ten minste 12 pct. doet toenemen en die bij cao, in het arbeidsreglement of in een arbeidsovereenkomst tussen de werkgever en de werknemer is vastgelegd.".
```

### belcotax-on-web-brochure-income-2026 p-581af3c5ca5dec61c9a66ecf (context by lk-06e5c1aa-2473-4ae2-9202-ad8fd4dbac64)

```text
e) 9. Tegen 33% belastbaar:
1) Gelegenheidswerknemer in de horecasector ................................................... 2.132
2) Gepensioneerde werkzaam in de zorgsector ................................................... 2.178
TOTAAL (2.132 + 2.178) ............................................................... 263 read-only (2.141)
f) 14. Premie van het Impulsfonds voor de huisartsengeneeskunde verkregen door een erkend
huisarts om zich te vestigen in een ‘prioritaire’ zone ...................................... 267 .................. 2.066
10. 4. Door sportbeoefenaars voor hun sportieve activiteiten verkregen:
a) Bezoldigingen ...................................................................................... 273 .................. 2.119
b) Vervroegd vakantiegeld ....................................................................... 274 .................. 2.120
c) Achterstallen ........................................................................................ 275 .................. 2.121
d) Opzeggingsvergoedingen .................................................................... 276 .................. 2.122
11. 5. Door scheidsrechters voor hun activiteiten als scheidsrechter tijdens sportwedstrijden of
door opleiders, trainers en begeleiders voor hun activiteiten ten behoeve van sportbeoefenaars
verkregen bezoldigingen:
a) Bezoldigingen ...................................................................................... 277 .................. 2.123
b) Vervroegd vakantiegeld ....................................................................... 278 .................. 2.124
c) Achterstallen ........................................................................................ 279 .................. 2.125
d) Opzeggingsvergoedingen .................................................................... 280 .................. 2.126
17. 6. Overuren die recht geven op een overwerktoeslag
a) Totaal aantal werkelijk gepresteerde overuren:
```

### belcotax-on-web-brochure-income-2026 p-c4744937c4791291d85ce7b3 (cited by lk-06e5c1aa-2473-4ae2-9202-ad8fd4dbac64)

```text
1) - die in aanmerking komen voor de begrenzing tot 180 uren (*) ............................. 2.118
- die in aanmerking komen voor de begrenzing tot 180 uren
(bouw met registratiesysteem) (*) ........................................................................ 2.176
die in aanmerking komen voor de begrenzing van 180 uren (*)..... 305 ...... 2.142
2) die in aanmerking komen voor de begrenzing van 280 uren (*):.... 238 .................. 2.209
3) die in aanmerking komen voor de begrenzing tot 360 uren (*) ...... 317 .................. 2.110
74/241
b) Berekeningsgrondslag van de overwerktoeslag voor overuren die recht geven op een
vermindering van:
1) 66,81% ..................................................................................... 233 .................. 2.067
- Aantal uren (*) .................................................................................................... 2.095
2) 57,75% ..................................................................................... 234 .................. 2.068
- Aantal uren (*) ........................................................................... ........................ 2.097
24. 7. Werkbonus
a) Die in aanmerking komt voor het belastingkrediet van 33,14% ............ 284 .................. 2.115
b) Die in aanmerking komt voor het belastingkrediet van 63% ................. 360 .................. 2.210
8. Voor vrijstelling in aanmerking komende bezoldigingen, vergoedingen en voordelen
8. a) Niet-recurrente resultaatgebonden voordelen
a) 1) Voordelen ........................................................................................ 242 .................. 2.117
b) 2) Achterstallen ................................................................................... 243 .................. 2.127
```

### belcotax-on-web-brochure-income-2026 p-fd78dc21f837146b00ebff0c (context by lk-06e5c1aa-2473-4ae2-9202-ad8fd4dbac64)

```text
13. b) Vergoedingen en voordelen voor woon-werkverkeer
a) 1) Openbaar gemeenschappelijk vervoer..................................................................... 2.086
b) 2) Georganiseerd gemeenschappelijk vervoer:
Bedrag .............................................................................................................. 2.087
Individuele overeenkomst ter beschikking gehouden ...................................... 2.040
(1 = ja, 0 = niet van toepassing)
c) 3) Ander vervoermiddel ................................................................................................. 2.088
d) 4) Verplaatsingen met een rijwiel of speed pedelec:
Bedrag .............................................................................................................. 2.207
Aantal km .......................................................................................................... 2.226
e) 5) Voordeel ontstaan uit de terbeschikkingstelling van een rijwiel of speed pedelec: . 2.208
6) Tijdelijke verhoging van de vergoedingen voor woon-werkverkeer ......................... 2.211
f) 7) TOTAAL........................................................................................... 254 read-only (2.077)
16. c) Bezoldigingen voor overuren in de horeca:
a) 1) Bij werkgevers zonder geregistreerd kassasysteem:
1) a. Gewone bezoldigingen:
Bedrag................................................................................. 335 .................. 2.061
Aantal overuren................................................................... 336 .................. 2.167
2) b. Achterstallen:
Bedrag................................................................................. 337 .................. 2.111
```

### belcotax-on-web-brochure-income-2026 p-5e937fcdbfb72eace5211a40 (context by lk-06e5c1aa-2473-4ae2-9202-ad8fd4dbac64)

```text
2.042 0, 1, 2 of 3
Zeeman pool/niet pool
Bezoldiging bestaat
2.045 00, 01, 02 of 03
geheel, hoofdzakelijk of
bijkomstig uit fooien
2.060, 2.062, 2.069, 2.076, 2.062 = 2.060 + 2.076 + 2.204 + 2.069 +
2.082, 2.083, 2.204 2.082 +2.083 Totaal vergoeding
2.074, 2.131, 2.133 2.074 = 2.131 + 2.133
Totaal bedrijfsvoorheffing
2.077, 2.086, 2.087, 2.088,
2.077 = 2.086 + 2.087 + 2.088 +2.207+2.208 Totaal
2.207, 2.208 verplaatsingskosten
Code dient 3 cijfers te
4.020 Binnen 4.020 moeten de zones 2.092
bevatten
telkens 3 cijfers bevatten
Rij van karakters met enkel de waarde A tot
2.099
K of Z Voordelen van alle aard
```

### belcotax-on-web-brochure-income-2026 p-68b8dea96f0711f9909810aa (cited by lk-06e5c1aa-2473-4ae2-9202-ad8fd4dbac64)

```text
Totaal
2.118, 2.142, 2.176 2.142 = 2.118+2.176
2.130 2.130 ≤ 111000 PC privé: max bedrag per
jaar per schuldenaar
Totaal
2.132, 2.141, 2.178 2.141 = 2.132 + 2.178
2.138 2.138 <= 12000
Maximaal 120 uur
84/241
Vergoeding voor overuren
2.167, 2.168 2.167 en 2.168 ≤ 300 uur
in de horeca, beperkt tot
300 uur.
Vergoeding voor overuren
2.169, 2.170 2.169 en 2.170 ≤ 360 uur
in de horeca, beperkt tot
360 uur.
De vrijstelling bedraagt
2.180 2.180 <= 7720
maximum 7720 euro voor
```

### belcotax-on-web-brochure-income-2026 p-e0fb99b1e554fddba33d510f (context by lk-06e5c1aa-2473-4ae2-9202-ad8fd4dbac64)

```text
het inkomstenjaar 2026
2.196 2.196 <= 120 uur
Maximaal 120 uur
2.198 2.198 <= 18440,00 EUR Maximum flexi-job niet
gepensioneerd
2.228 2.228<=120 uur
Maximum 120 uur
2.095 2.095 <= 2000,00
Maximumaantal uren
2.097 2.097 <= 2000,00
Maximumaantal uren
12.6.2.3 Waarschuwingen
2.082, 2.083, 4.220 Als 2.082>0 of 2.083>0, dan 4.220 niet leeg Percentage aandelenoptie
2.036, b Het nationaal nummer van de genieter b is
Het nationaal nummer is
verplicht indien verplicht bij
2.036 = 1 of 2 grensarbeiders
Waarschuwing: Voor
ALS 2.038 = 1, DAN 2.074 >= buitenlandse
seizoenarbeiders in de
```

### belcotax-on-web-preopening-brochure-2026-11-03 p-d4746d6912de6bd21fe8499d (context by lk-06e5c1aa-2473-4ae2-9202-ad8fd4dbac64)

```text
Deze brochure is een tijdelijke versie ter ondersteuning van het uitvoeren van uw testen
tijdens de pre-opening van de nieuwe versie van de toepassing Belcotax-On-Web.
7. 2. Weerverletzegels ................................................................................... 271 .................. 2.116
6. 3. Afzonderlijk belastbare inkomsten
a) Vervroegd vakantiegeld (ander dan bedoeld in 10b en 11b) .............. 251 .................. 2.063
b) Achterstallen (andere dan bedoeld in 8b, 10c en 11c) ........................ 252 .................. 2.064
c) Opzeggingsvergoedingen (andere dan bedoeld in 10d en 11d)
en inschakelingsvergoedingen ............................................................ 308 .................. 2.065
d) Bezoldigingen van de maand december (Overheid) ......................... 247 .................. 2.070
e) 9. Tegen 33% belastbaar:
1) Gelegenheidswerknemer in de horecasector ................................................... 2.132
2) Gepensioneerde werkzaam in de zorgsector ................................................... 2.178
Totaal (2.132 + 2.178).................................................................... 263 read-only
(2.141)
f) 14. Premie van het Impulsfonds voor de huisartsengeneeskunde verkregen door een
erkend huisarts om zich te vestigen in een ‘prioritaire’ zone ...... 267 .................. 2.066
10. 4. Door sportbeoefenaars voor hun sportieve activiteiten verkregen:
a) Bezoldigingen ...................................................................................... 273 .................. 2.119
b) Vervroegd vakantiegeld ....................................................................... 274 .................. 2.120
c) Achterstallen ........................................................................................ 275 .................. 2.121
```

### belcotax-on-web-preopening-brochure-2026-11-03 p-5013211c0d252f68cd16cbb2 (cited by lk-06e5c1aa-2473-4ae2-9202-ad8fd4dbac64)

```text
d) Opzeggingsvergoedingen .................................................................... 276 .................. 2.122
11. 5. Door scheidsrechters voor hun activiteiten als scheidsrechter tijdens
sportwedstrijden of door opleiders, trainers en begeleiders voor hun activiteiten ten
behoeve van sportbeoefenaars verkregen bezoldigingen:
a) Bezoldigingen ...................................................................................... 277 .................. 2.123
b) Vervroegd vakantiegeld ....................................................................... 278 .................. 2.124
c) Achterstallen ........................................................................................ 279 .................. 2.125
d) Opzeggingsvergoedingen .................................................................... 280 .................. 2.126
17. 6. Overuren die recht geven op een overwerktoeslag
a) Totaal aantal werkelijk gepresteerde overuren:
1) - die in aanmerking komen voor de begrenzing tot 180 uren (*) ............................. 2.118
- die in aanmerking komen voor de begrenzing tot 180 uren
(bouw met registratiesysteem) (*) ........................................................................ 2.176
die in aanmerking komen voor de begrenzing van 180 uren (*)..... 305 ...... 2.142
2) die in aanmerking komen voor de begrenzing van 280 uren (*):.... 238 .................. 2.209
3) die in aanmerking komen voor de begrenzing tot 360 uren (*) ...... 317 .................. 2.110
32/170
Deze brochure is een tijdelijke versie ter ondersteuning van het uitvoeren van uw testen
tijdens de pre-opening van de nieuwe versie van de toepassing Belcotax-On-Web.
b) Berekeningsgrondslag van de overwerktoeslag voor overuren die recht geven op een
```

### belcotax-on-web-preopening-brochure-2026-11-03 p-550cbdea13f890c28cadcbee (context by lk-06e5c1aa-2473-4ae2-9202-ad8fd4dbac64)

```text
vermindering van:
- 66,81% ....................................................................................... 233 .................. 2.067
- Aantal uren (*) .................................................................................................... 2.095
- 57,75% ....................................................................................... 234 .................. 2.068
- Aantal uren (*) ........................................................................... ........................ 2.097
24. 7. Werkbonus
a) Die in aanmerking komt voor het belastingkrediet van 33,14% ............ 284 .................. 2.115
b) Die in aanmerking komt voor het belastingkrediet van 52,54% ............ 360 .................. 2.210
8. Voor vrijstelling in aanmerking komende bezoldigingen, vergoedingen
en voordelen
8. a) Niet-recurrente resultaatgebonden voordelen
a) 1) Voordelen ........................................................................................ 242 .................. 2.117
b) 2) Achterstallen ................................................................................... 243 .................. 2.127
13. b) Vergoedingen en voordelen voor woon-werkverkeer
a) 1) Openbaar gemeenschappelijk vervoer..................................................................... 2.086
b) 2) Georganiseerd gemeenschappelijk vervoer:
Bedrag .............................................................................................................. 2.087
Individuele overeenkomst ter beschikking gehouden ...................................... 2.040
(1 = ja, 0 = niet van toepassing)
c) 3) Ander vervoermiddel ................................................................................................. 2.088
```

### belcotax-on-web-preopening-brochure-2026-11-03 p-a06e8cbed55152bc87a1b237 (context by lk-06e5c1aa-2473-4ae2-9202-ad8fd4dbac64)

```text
0.1
0.99
0.031
0.0001
2.029 = 0 of 1 Enkel opgave 325
2.031 2.031 = 0 or 1 Prestaties voor
verenigingsactiviteiten
2.036 = 0, 1 of 2 Franse grensarbeider
2.037 = 1 of 2 Vergoeding kosten
2.041 = 0 of 1 Overheidspersoneel
2.042 0, 1, 2 of 3 Zeeman pool/niet pool
Bezoldiging bestaat
2.045 00, 01, 02 of 03 geheel, hoofdzakelijk of
bijkomstig uit fooien
41/170
Deze brochure is een tijdelijke versie ter ondersteuning van het uitvoeren van uw testen
tijdens de pre-opening van de nieuwe versie van de toepassing Belcotax-On-Web.
2.060, 2.062, 2.069, 2.076, 2.062 = 2.060 + 2.076 + 2.204 + 2.069 +
Totaal vergoeding
2.082, 2.083, 2.204 2.082 +2.083
```

### belcotax-on-web-preopening-brochure-2026-11-03 p-11e0e4d719a414ac3588a05c (cited by lk-06e5c1aa-2473-4ae2-9202-ad8fd4dbac64)

```text
2.074, 2.131, 2.133 2.074 = 2.131 + 2.133 Totaal bedrijfsvoorheffing
2.077, 2.086, 2.087, 2.088,
2.077 = 2.086 + 2.087 + 2.088 +2.207+2.208 Totaal
2.207, 2.208 verplaatsingskosten
4.020 Binnen 4.020 moeten de zones 2.092 Code dient 3 cijfers te
bevatten
telkens 3 cijfers bevatten
Rij van karakters met enkel de waarde A tot
2.099 Voordelen van alle aard
K of Z
2.118, 2.142, 2.176 2.142 = 2.118+2.176 totaal
2.130 2.130 ≤ 111000 PC privé: max bedrag per
jaar per schuldenaar
2.132, 2.141, 2.178 2.141 = 2.132 + 2.178 totaal
2.138 2.138 <= 12000 Maximaal 120 uur
Vergoeding voor overuren
2.167, 2.168 2.167 en 2.168 ≤ 300 uur in de horeca, beperkt tot
300 uur.
Vergoeding voor overuren
2.169, 2.170 2.169 en 2.170 ≤ 360 uur in de horeca, beperkt tot
```

### belcotax-on-web-preopening-brochure-2026-11-03 p-509609b217de41d0a18b5d09 (context by lk-06e5c1aa-2473-4ae2-9202-ad8fd4dbac64)

```text
360 uur.
De vrijstelling bedraagt
2.180 2.180 <= 754000 maximum 7.540 euro voor
het inkomstenjaar 2026
2.196 2.196 <= 12000 Maximaal 120 uur
2.198 2.198 <= 18000,00 EUR Maximum flexi-job niet
gepensioneerd
2.228 2.228<=12000 Maximum 120u
(overtimehours2025)
42/170
Deze brochure is een tijdelijke versie ter ondersteuning van het uitvoeren van uw testen
tijdens de pre-opening van de nieuwe versie van de toepassing Belcotax-On-Web.
6.6.2.3 Waarschuwingen
2.082, 2.083, 4.220 Als 2.082>0 of 2.083>0, dan 4.220 niet leeg Percentage aandelenoptie
2.036, b Het nationaal nummer van de genieter b is
Het nationaal nummer is
verplicht indien verplicht bij
2.036 = 1 of 2 grensarbeiders
Waarschuwing: Voor
ALS 2.038 = 1, DAN 2.074 >= buitenlandse
```

### belcotax-on-web-preopening-brochure-2026-11-03 p-5aac1e9053e3076afadbcfa4 (context by lk-06e5c1aa-2473-4ae2-9202-ad8fd4dbac64)

```text
via manuele encodage in de schermen in te voeren.
Tijdens deze pre-opening van de toepassing zullen nog niet alle functionaliteiten kunnen getest
worden.
1. Verloop van de testen tijdens de pre-opening van de toepassing
Belcotax-On-Web.
1.1 Inlog procedure
Het inloggen tijdens de pre-opening verloopt zoals in de huidige toepassing.
1) Meer informatie kan u vinden op volgende pagina: https://financien.belgium.be/nl/E-
services/Belcotaxonweb/hoe-toegang-krijgen-tot-belcotax-on-web#q1.
Eenmaal de login geslaagd is, moet u uw contactgegevens invullen alvorens u de
toepassing kan gebruiken.
Gelieve voor het GSM-nummer en vaste telefoonnummer een prefix te willen voorzien.
10/170
Deze brochure is een tijdelijke versie ter ondersteuning van het uitvoeren van uw testen
tijdens de pre-opening van de nieuwe versie van de toepassing Belcotax-On-Web.
1.2 Beperkingen van de testen
Tijdens de pre-opening gelden enkele belangrijke beperkingen waarmee u rekening moet houden bij
het uitvoeren van uw testen.
Het kan gebeuren dat tijdens de testperiode de applicatie tijdelijk niet beschikbaar is vanwege een
update of het verhelpen van bugs.
```

### belcotax-on-web-preopening-brochure-2026-11-03 p-7a1c200cd6f590523eb6c7e9 (cited by lk-06e5c1aa-2473-4ae2-9202-ad8fd4dbac64)

```text
Ten slotte is de reikwijdte van de testen beperkt tot de soorten fiches die in deze documentatie worden
beschreven en deze enkel voor inkomstenjaar 2026.
1.3 Wat te doen bij vragen of problemen?
Indien u problemen ondervindt bij het gebruik van de testmodule of u heeft bijkomende vragen, dan
kan u steeds onze dienst contacteren via het e-mailadres: belcotax@minfin.fed.be
met als onderwerp: ‘NIEUWE BELCOTAX-ON-WEB – TESTFASE PRE-OPENING’ .
Op deze manier kunnen we de binnenkomende vragen of problemen beter opvolgen en sneller
behandelen.
2. Enkele nieuwigheden
2.1 Verzending
Een verzending kan worden opgedeeld in drie soorten ‘Zendingen’. Voor elke soort werd een apart
submenu voorzien.
- Een verzending dat werd ingediend via jsonlines-bestand in de toepassing of via API is
consulteerbaar in de rubriek ‘Zending per bestand’
11/170
Deze brochure is een tijdelijke versie ter ondersteuning van het uitvoeren van uw testen
tijdens de pre-opening van de nieuwe versie van de toepassing Belcotax-On-Web.
- Een testbestand in jsonlines-formaat dat in de toepassing wordt ingeladen, zal consulteerbaar
zijn in de rubriek ‘Zending per testbestand’.
- Een fiche dat werd aangemaakt via de schermen, zal consulteerbaar zijn via ‘Zending via
```

### belcotax-on-web-preopening-brochure-2026-11-03 p-c1784c77592bc74a72c6741d (context by lk-06e5c1aa-2473-4ae2-9202-ad8fd4dbac64)

```text
formulier’.
2.2 Structuur van een bestand
Het gebruik van de aangiftestructuur van de oude Belcotax is niet toegestaan voor zendingen per
bestand en mag dus niet worden toegepast. Deze structuur bestond uit de volgende opeenvolgende
onderdelen:
- 1. verzendingstags type ‘v’
- 2. aangiftetags type ‘a’
- 3. fichetags type ‘f’
- 4. controletags type ‘r’.
U kunt kiezen om alleen fiches van hetzelfde types te versturen of een combinatie van verschillende
typefiches.
Een verzending kan bestaan uit:
- Verzending van de preambule: Dit is een zending waarbij een pakket aan entiteiten worden
overgemaakt. Dit kan ook één entiteit zijn.
Deze entiteiten kunnen slaan op contactgegevens van de afzender, maar ook schuldenaars en
begunstigden, die op hun beurt ofwel een ‘Persoon’ of ‘Organisatie kunnen zijn.
- Verzending van de fiches: Dit is een zending waarbij de fiches (inhoudelijke zones) worden
overgemaakt, samen met de referenties van de beoogde entiteiten.
- Verzending van de preambule en de fiches: Dit is een zending waarbij een pakket aan
entiteiten en fiches worden overgemaakt.
```

### overtime-relief-royal-decree-2007-06-03 p-4e0078011b25912abfd88bcb (context by lk-06e5c1aa-2473-4ae2-9202-ad8fd4dbac64)

```text
Art. 63. 19. In uitvoering van artikel 154bis, derde lid, van het Wetboek van de inkomstenbelastingen 1992, wordt het in het tweede lid van datzelfde artikel vermelde percentage van 24,75 pct. verhoogd tot :
- 66,81 pct. voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 20 pct. van toepassing is;
- 57,75 pct. voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 50 of 100 pct. van toepassing is. ".
```

### overtime-relief-royal-decree-2007-06-03 p-bea7f67a54af61edaa9fa887 (cited by lk-06e5c1aa-2473-4ae2-9202-ad8fd4dbac64, lk-805d9412-7638-4f5c-bc2a-66b157e7c063)

```text
Art. 2. In artikel 95.1 van hetzelfde koninklijk besluit, ingevoegd bij koninklijk besluit van 22 augustus 2006 en gewijzigd bij koninklijke besluiten van 21 december 2006 en 12 maart 2007, worden volgende wijzigingen aangebracht :
1° vóór het eerste lid wordt het volgende lid toegevoegd :
" In uitvoering van artikel 275.1, vierde lid, van het Wetboek van de inkomstenbelastingen 1992, wordt het in het derde lid van datzelfde artikel vermelde percentage van 24,75 pct. verhoogd tot :
- 32,19 pct. voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 20 pct. van toepassing is;
- 41,25 pct. voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 50 of 100 pct. van toepassing is. ".
2° in het tweede lid worden de woorden " van het Wetboek van de inkomstenbelastingen 1992 " vervangen door de woorden " van hetzelfde Wetboek ".
```

### overtime-relief-royal-decree-2007-06-03 p-94a0dd1733abe485aebb82e7 (cited by lk-06e5c1aa-2473-4ae2-9202-ad8fd4dbac64, lk-805d9412-7638-4f5c-bc2a-66b157e7c063)

```text
Art. 3. Dit besluit is van toepassing op de vanaf 1 april 2007 betaalde of toegekende bezoldigingen betreffende uren die als overwerk zijn gepresteerd.
```

### overtime-relief-royal-decree-2007-06-03 p-12d0667663bae88f93a24b65 (context by lk-06e5c1aa-2473-4ae2-9202-ad8fd4dbac64, lk-805d9412-7638-4f5c-bc2a-66b157e7c063)

```text
Art. 4. Onze Vice-Eerste Minister en Minister van Financiën is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 3 juni 2007.
ALBERT
Van Koningswege :
De Vice-Eerste Minister en Minister van Financiën,
D. REYNDERS.
```

### overtime-relief-royal-decree-2007-06-03 p-e272379ab8be5c3c3ec53da1 (context by lk-06e5c1aa-2473-4ae2-9202-ad8fd4dbac64, lk-805d9412-7638-4f5c-bc2a-66b157e7c063)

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
Dossiernummer : 2007060351
Naar boven
Naar boven
```

### overtime-relief-royal-decree-2007-06-03 p-3b23947bba14cfd5a81936e5 (cited by lk-06e5c1aa-2473-4ae2-9202-ad8fd4dbac64, lk-805d9412-7638-4f5c-bc2a-66b157e7c063)

```text
Titel
2007003204
3 JUNI 2007. - Koninklijk besluit tot uitvoering van de artikelen 154bis, derde lid, en 275.1, vierde lid, van het Wetboek van de inkomstenbelastingen 1992. (NOTA : Bekrachtigd met uitwerking op de datum van zijn inwerkingtreding bij W 2008-07-24/35, art. 12, 10).
Bron: Financiën
Publicatie: 19 juni 2007
Nummer: 2007003204
bladzijde: 33485
Dossiernummer: 2007-06-03/51
Inwerkingtreding : 29 juni 2007
```

### overtime-relief-royal-decree-2007-06-03 p-97b370dea0edd7267137080f (context by lk-06e5c1aa-2473-4ae2-9202-ad8fd4dbac64, lk-805d9412-7638-4f5c-bc2a-66b157e7c063)

```text
Inhoudstafel
```

### itc-royal-decree-art-95-2-income-2026 p-8680ee2853a89adc54c50116 (context by lk-12f34629-cbf7-4f6f-9c93-d9bab7c81bbe)

```text
Art. 952, §1, derde lid, 13° (ingetrokken en hersteld), en §3, enig lid, b), 7° (ingetrokken en hersteld), en §3, enig lid, c), 14° (ingetrokken en hersteld), treedt in werking op de datum van de bekendmaking ervan in het Belgisch Staatsblad (05.08.2026) en is van toepassing op de bezoldigingen die vanaf 01.01.2026 worden betaald of toegekend(art. 1, a), b), c), d), e) en f) en art. 5, KB 22.07.2026 - B.S. 05.08.2026; Numac : 2026005926)
```

### itc-royal-decree-art-95-2-income-2026 p-7a7ad7f03c554ca6470be45e (cited by lk-12f34629-cbf7-4f6f-9c93-d9bab7c81bbe)

```text
§ 1. De in het derde lid vermelde schuldenaars van bedrijfsvoorheffing moeten voor de periode waarin zij bezoldigingen hebben toegekend waarvoor zij een deel of het geheel van de verschuldigde bedrijfsvoorheffing niet in de Schatkist moeten storten, twee afzonderlijke aangiften in de bedrijfsvoorheffing overleggen volgens het in §§ 2 en 3 vermelde onderscheid.
De in artikel 2757 van het Wetboek van de inkomstenbelastingen 1992 beoogde werkgevers van werknemers die ressorteren onder het toepassingsgebied van de paritaire comités en subcomités opgesomd in artikel 1, 1°, a) tot en met p), van het koninklijk besluit van 18 juli 2002 houdende maatregelen met het oog op de bevordering van de tewerkstelling in de non-profit sector, die een deel van de vrijstelling van doorstorting van bedrijfsvoorheffing onmiddellijk moeten besteden aan de financiering van de Sociale Maribelfondsen, zijn er evenwel toe gehouden drie afzonderlijke aangiften in de bedrijfsvoorheffing over te leggen volgens het in de §§ 2, 3 en 3bis vermelde onderscheid.
De in het eerste lid bedoelde schuldenaars zijn:
1° de werkgevers omschreven in artikel 2751, tweede lid, van hetzelfde Wetboek die bezoldigingen betalen of toekennen die betrekking hebben op door een werknemer gepresteerd overwerk;
2° de werkgevers beoogd in artikel 2752 van hetzelfde Wetboek die behoren tot de koopvaardij-, de bagger- en de sleepvaartsector;
3° a) de universiteiten en hogescholen beoogd in artikel 2753, § 1, eerste lid, van hetzelfde Wetboek, die bezoldigingen uitbetalen of toekennen aan assistentonderzoekers en het Federaal Fonds voor Wetenschappelijk Onderzoek - het Fonds fédéral de la Recherche scientifique - FFWO/FFRS, het Fonds voor Wetenschappelijk Onderzoek-Vlaanderen - FWO en het Fonds de la Recherche scientifique - FNRS - FRS-FNRS die bezoldigingen uitbetalen of toekennen aan postdoctorale onderzoekers;
b) de wetenschappelijke instellingen beoogd in artikel 2753, § 1, tweede lid, van hetzelfde Wetboek, die daartoe worden erkend bij een besluit vastgesteld na overleg in de Ministerraad en die bezoldigingen uitbetalen of toekennen ofwel aan assistent-onderzoekers ofwel aan postdoctorale onderzoekers;
c) de ondernemingen beoogd in artikel 2753, § 1, derde lid, 1°, van hetzelfde Wetboek, die bezoldigingen uitbetalen of toekennen aan onderzoekers die aan onderzoeksprojecten werken ter uitvoering van samenwerkingsovereenkomsten afgesloten met in a) en b) bedoelde universiteiten of hogescholen, gevestigd in de Europese Economische Ruimte, of erkende wetenschappelijke instellingen;
d) de vennootschappen beoogd in artikel 2753, § 1, derde lid, 2°, van hetzelfde Wetboek, die onder de definitie van "Young Innovative Company" vallen en die bezoldigingen uitbetalen of toekennen aan wetenschappelijk personeel dat als werknemer door deze vennootschap wordt tewerkgesteld;
e) de ondernemingen beoogd in artikel 2753, § 1, derde lid, 3°, van hetzelfde Wetboek, die bezoldigingen uitbetalen of toekennen aan onderzoekers die zijn tewerkgesteld in onderzoeks- en ontwikkelingsprogramma's en die een in artikel 2753, § 2, 1° of 2°, vermeld diploma hebben.
f) de ondernemingen beoogd in artikel 2753, § 1, zesde lid, van hetzelfde Wetboek, die bezoldigingen uitbetalen of toekennen aan onderzoekers die zijn tewerkgesteld in onderzoeks- en ontwikkelingsprogramma's en die een in artikel 2753, § 2, 3° of 4°, vermeld diploma hebben.
g) de ondernemingen beoogd in artikel 2753, § 1, zesde lid, van hetzelfde Wetboek, die bezoldigingen uitbetalen of toekennen aan onderzoekers die zijn tewerkgesteld in onderzoeks- en ontwikkelingsprogramma's en die een in artikel 2753, § 2, 3° of 4°, vermeld diploma hebben, en die op grond van artikel 1:24, §§ 1 tot 6, van het Wetboek van vennootschappen en verenigingen als kleine vennootschappen worden aangemerkt voor het aanslagjaar dat verbonden is aan het belastbaar tijdperk waarin de bezoldigingen zijn betaald.
4° de werkgevers beoogd in artikel 2754 van hetzelfde Wetboek, die behoren tot de sector van de zeevisserij;
5°
a) de in artikel 2755, § 1 of § 1/1, van hetzelfde Wetboek, beoogde ondernemingen waarin ploegenarbeid wordt verricht;
b) de in artikel 2755, § 2, van hetzelfde Wetboek, beoogde ondernemingen waarin nachtarbeid wordt verricht;
c) de in artikel 2755, § 3 of § 3/1, van hetzelfde Wetboek, beoogde ondernemingen waarin ploegenarbeid wordt verricht in een volcontinu arbeidssysteem;
d) de in artikel 2755, § 4, van hetzelfde Wetboek, beoogde ondernemingen waarin wordt gewerkt onder het regime van systeemvaart;
e) de in artikel 2755, § 5, van hetzelfde Wetboek, beoogde ondernemingen waarin in ploegverband werken in onroerende staat op locatie worden verricht;";
6° de schuldenaars beoogd in artikel 2756 van hetzelfde Wetboek, die bezoldigingen betalen of toekennen aan sportbeoefenaars;
```

### itc-royal-decree-art-95-2-income-2026 p-463b9794f97994f65d8a0df2 (context by lk-12f34629-cbf7-4f6f-9c93-d9bab7c81bbe)

```text
7° de werkgevers omschreven in artikel 2757, tweede lid, van hetzelfde Wetboek die bezoldigingen betalen of toekennen;
8° de in artikel 2758, § 1, eerste lid, van hetzelfde Wetboek beoogde werkgevers, de hiermee in toepassing van artikel 2758, § 1, negende lid, van hetzelfde Wetboek gelijkgestelde vennootschappen en de in artikel 2758, § 1, achtste lid, van hetzelfde Wetboek beoogde ondernemingen die erkend zijn voor uitzendarbeid, die bezoldigingen bedoeld in artikel 2758, § 4, van hetzelfde Wetboek betalen of toekennen;
9° de in artikel 2759, § 1, eerste lid, van hetzelfde Wetboek beoogde werkgevers, de hiermee in toepassing van artikel 2759, § 1, tiende lid, van hetzelfde Wetboek gelijkgestelde vennootschappen en de in artikel 2759, § 1, negende lid, van hetzelfde Wetboek beoogde ondernemingen die erkend zijn voor uitzendarbeid, die bezoldigingen bedoeld in artikel 2758, § 4, van hetzelfde Wetboek betalen of toekennen;
9° /1 de in artikel 2759/1 van hetzelfde Wetboek beoogde werkgevers die getroffen werden door de in artikel 957 bedoelde natuurramp;
10° de werkgevers beoogd in artikel 27510, tweede lid, van hetzelfde Wetboek, die bezoldigingen betalen of toekennen;
11° de werkgevers beoogd in artikel 27511 van hetzelfde Wetboek, die compenserende toeslagen als bedoeld in artikel 33bis, § 4, van de wet van 24 december 1999 ter bevordering van de werkgelegenheid betalen of toekennen;
12° de werkgevers beoogd in artikel 27512, tweede lid, van hetzelfde Wetboek, die bezoldigingen betalen of toekennen.
13° de werkgevers beoogd in artikel 27513, van hetzelfde Wetboek, die bezoldigingen betalen of toekennen aan gelegenheidsarbeiders.
```

### itc-royal-decree-art-95-2-income-2026 p-7a64d1f99b5bfda8d0517202 (cited by lk-12f34629-cbf7-4f6f-9c93-d9bab7c81bbe)

```text
§ 2. De eerste aangifte in de bedrijfsvoorheffing heeft betrekking op de aan al de werknemers betaalde of toegekende bezoldigingen en moet de volgende specifieke vermeldingen bevatten:
a) in het vak "belastbare inkomsten": de door de werkgever voor die periode betaalde of toegekende belastbare bezoldigingen;
b) in het vak "verschuldigde bedrijfsvoorheffing": de ingehouden bedrijfsvoorheffing.
```

### itc-royal-decree-art-95-2-income-2026 p-0657d7cfdcfc0b5e880833df (context by lk-12f34629-cbf7-4f6f-9c93-d9bab7c81bbe, lk-beda6ec3-e0fc-4f2f-b2a7-4ec0d9306eb4)

```text
§ 3. De tweede aangifte in de bedrijfsvoorheffing heeft uitsluitend betrekking op de bezoldigingen van werknemers waarvoor een deel of het geheel van de verschuldigde bedrijfsvoorheffing niet in de Schatkist moet worden gestort en moet, afhankelijk van de schuldenaars, de volgende specifieke vermeldingen bevatten:
a) in het vak "aard der inkomsten": de code die is opgenomen in bijlage IIIbis;
b) in het vak "belastbare inkomsten":
1° voor de in § 1, derde lid, 1°, bedoelde schuldenaars: de berekeningsgrondslag die heeft gediend voor de berekening van de overwerktoeslag van de werkelijk gepresteerde overuren in die periode;
2° voor de in § 1, derde lid, 2°, bedoelde schuldenaars: de door de werkgever voor die periode betaalde of toegekende belastbare bezoldigingen aan hun werknemers die zij als communautaire zeelieden tewerkstellen aan boord van in een lidstaat van de Europese Economische Ruimte geregistreerde schepen waarvoor een zeebrief wordt voorgelegd;
3° voor de in § 1, derde lid, 3° tot 6° en 10°, bedoelde schuldenaars: de door de werkgever voor die periode betaalde of toegekende belastbare bezoldigingen;
4° voor de schuldenaars bedoeld in § 1, derde lid, 7°:
- het totaal van de bruto bezoldigingen vóór inhouding van de persoonlijke bijdragen voor de sociale zekerheid wanneer die bezoldigingen of een deel ervan aan de sociale zekerheid zijn onderworpen;
- het totaal van de bruto belastbare bezoldigingen zoals die in aanmerking worden genomen voor de berekening van de bedrijfsvoorheffing wanneer die bezoldigingen niet aan de sociale zekerheid zijn onderworpen;
4°/1 voor de in § 1, derde lid, 8° tot 9°, bedoelde schuldenaars: de door de werkgever voor die periode betaalde of toegekende belastbare bezoldigingen die voldoen aan de voorwaarden van artikel 2758, § 4, van hetzelfde Wetboek;
4° /2 voor de in paragraaf 1, derde lid, 9° /1, bedoelde schuldenaars: de door de werkgever voor die periode betaalde of toegekende belastbare bezoldigingen die voldoen aan de voorwaarden van artikel 2759/1, § 2, van hetzelfde Wetboek;
5° voor de in § 1, derde lid, 11°, bedoelde schuldenaars: het bedrag van de door de werkgever in die periode betaalde of toegekende compenserende toeslagen als bedoeld in artikel 33bis, § 4, van de wet van 24 december 1999 ter bevordering van de werkgelegenheid;
6° voor de in § 1, derde lid, 12°, bedoelde schuldenaars: de door de werkgever voor die periode betaalde of toegekende belastbare bezoldigingen die voldoen aan de voorwaarden van artikel 27512, § 4, van hetzelfde Wetboek;
7° voor de in § 1, derde lid, 13°, bedoelde schuldenaars: het aantal uren gepresteerd als gelegenheidsarbeider in de fruit- of groenteteelt waarvoor in de betrokken aangifteperiode voor het eerst bezoldigingen worden betaald of toegekend;
c) in het vak "verschuldigde bedrijfsvoorheffing":
1° voor de in § 1, derde lid, 1°, bedoelde schuldenaars: een negatief bedrag gelijk aan:
- 32,19 % van het bruto bedrag van de bezoldigingen dat als berekeningsgrondslag heeft gediend voor de berekening van de overwerktoeslag wanneer een wettelijke overwerktoeslag van 20 % is toegepast;
- 41,25 % van het bruto bedrag van de bezoldigingen dat als berekeningsgrondslag heeft gediend voor de berekening van de overwerktoeslag wanneer een wettelijke overwerktoeslag van 50 of 100 % is toegepast;
2° voor de in § 1, derde lid, 2°, bedoelde schuldenaars: een negatief bedrag gelijk aan de ingehouden bedrijfsvoorheffing op de belastbare bezoldigingen betaald of toegekend aan hun werknemers die zijn tewerkgesteld aan boord van in een lidstaat van de Europese Unie geregistreerde schepen waarvoor een zeebrief wordt voorgelegd;
3° voor de in § 1, derde lid, 3°, a tot e, bedoelde schuldenaars: een negatief bedrag gelijk aan 80 % van de ingehouden bedrijfsvoorheffing op de belastbare bezoldigingen;
```

### circular-2020-c-38-withholding-exemption-construction-teams p-be9a75684acc2399f2128642 (context by lk-12f34629-cbf7-4f6f-9c93-d9bab7c81bbe)

```text
20. Kan deze steunmaatregel gecombineerd worden met andere vrijstellingsregelingen van doorstorting van de bedrijfsvoorheffing?
Deze steunmaatregel kan gecombineerd worden met alle andere vrijstellingsregelingen van doorstorting van de bedrijfsvoorheffing, evenwel rekening houdend met het cumulverbod vermeld in FAQ 15.
```

### circular-2020-c-38-withholding-exemption-construction-teams p-d30da88df3cd0277dbb441b3 (cited by lk-12f34629-cbf7-4f6f-9c93-d9bab7c81bbe, lk-5b44de28-dfa3-4721-8eee-189cd88224b7)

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

### circular-2020-c-38-withholding-exemption-construction-teams p-b48bf6f85b557ca01570ac17 (cited by lk-12f34629-cbf7-4f6f-9c93-d9bab7c81bbe, lk-5b44de28-dfa3-4721-8eee-189cd88224b7)

```text
22. Welke bewijsstukken moet de werkgever of het uitzendkantoor kunnen voorleggen?
De werkgever die of het uitzendkantoor dat aanspraak wenst te maken op de vrijstelling van doorstorting van de bedrijfsvoorheffing voor ploegenarbeid, draagt de bewijslast ervan. De werkgever of het uitzendkantoor moet het bewijs kunnen leveren van de feitelijke elementen die aanleiding geven voor de vrijstelling. Registratie op de werven is daarbij een mogelijk bewijsmiddel.
De werkgever en het uitzendkantoor kunnen ook een nominatieve lijst ter beschikking van de administratie houden met daarin, voor elke werknemer, de volledige identiteit en de periode van het jaar gedurende dewelke die werknemer ploegenarbeid heeft verricht. De administratie kan steeds de juistheid van de gegevens vermeld in dit document nagaan en daartoe de nodige bewijsstukken opvragen en onderzoeken.
```

### itc-royal-decree-art-95-2-income-2027 p-ed9f06387940ebb2ca22f7fd (cited by lk-12f34629-cbf7-4f6f-9c93-d9bab7c81bbe, lk-5b44de28-dfa3-4721-8eee-189cd88224b7)

```text
Art. 952, §1, eerste lid, en §1, tweede lid, en §3/1 (toevoeging), en §3bis, enig lid, inleidende zin, en §3bis, enig lid, b) en §3bis, enig lid, c), treedt in werking op 01.01.2027 en is van toepassing op de bezoldigingen die vanaf die datum worden betaald of toegekend(art. 1, a), b), c), d), e) en f) en art. 2, KB 20.11.2026 - B.S. 01.12.2026; Numac : 2026008789)
```

### itc-royal-decree-art-95-2-income-2027 p-f93b8491d5cb2174a6e1be9c (cited by lk-12f34629-cbf7-4f6f-9c93-d9bab7c81bbe, lk-5b44de28-dfa3-4721-8eee-189cd88224b7)

```text
§ 1. De in het derde lid vermelde schuldenaars van bedrijfsvoorheffing moeten voor de periode waarin zij bezoldigingen hebben toegekend waarvoor zij een deel of het geheel van de verschuldigde bedrijfsvoorheffing niet in de Schatkist moeten storten, drie afzonderlijke aangiften in de bedrijfsvoorheffing overleggen volgens het in de paragrafen 2, 3 en 3/1 vermelde onderscheid.
De in artikel 2757 van het Wetboek van de inkomstenbelastingen 1992 beoogde werkgevers van werknemers die ressorteren onder het toepassingsgebied van de paritaire comités en subcomités opgesomd in artikel 1, 1°, a) tot en met p), van het koninklijk besluit van 18 juli 2002 houdende maatregelen met het oog op de bevordering van de tewerkstelling in de non-profit sector, die een deel van de vrijstelling van doorstorting van bedrijfsvoorheffing onmiddellijk moeten besteden aan de financiering van de Sociale Maribelfondsen, zijn er evenwel toe gehouden vier afzonderlijke aangiften in de bedrijfsvoorheffing over te leggen volgens het in de paragrafen 2, 3, 3/1 en 3bis vermelde onderscheid.
De in het eerste lid bedoelde schuldenaars zijn:
1° de werkgevers omschreven in artikel 2751, tweede lid, van hetzelfde Wetboek die bezoldigingen betalen of toekennen die betrekking hebben op door een werknemer gepresteerd overwerk;
2° de werkgevers beoogd in artikel 2752 van hetzelfde Wetboek die behoren tot de koopvaardij-, de bagger- en de sleepvaartsector;
3° a) de universiteiten en hogescholen beoogd in artikel 2753, § 1, eerste lid, van hetzelfde Wetboek, die bezoldigingen uitbetalen of toekennen aan assistentonderzoekers en het Federaal Fonds voor Wetenschappelijk Onderzoek - het Fonds fédéral de la Recherche scientifique - FFWO/FFRS, het Fonds voor Wetenschappelijk Onderzoek-Vlaanderen - FWO en het Fonds de la Recherche scientifique - FNRS - FRS-FNRS die bezoldigingen uitbetalen of toekennen aan postdoctorale onderzoekers;
b) de wetenschappelijke instellingen beoogd in artikel 2753, § 1, tweede lid, van hetzelfde Wetboek, die daartoe worden erkend bij een besluit vastgesteld na overleg in de Ministerraad en die bezoldigingen uitbetalen of toekennen ofwel aan assistent-onderzoekers ofwel aan postdoctorale onderzoekers;
c) de ondernemingen beoogd in artikel 2753, § 1, derde lid, 1°, van hetzelfde Wetboek, die bezoldigingen uitbetalen of toekennen aan onderzoekers die aan onderzoeksprojecten werken ter uitvoering van samenwerkingsovereenkomsten afgesloten met in a) en b) bedoelde universiteiten of hogescholen, gevestigd in de Europese Economische Ruimte, of erkende wetenschappelijke instellingen;
d) de vennootschappen beoogd in artikel 2753, § 1, derde lid, 2°, van hetzelfde Wetboek, die onder de definitie van "Young Innovative Company" vallen en die bezoldigingen uitbetalen of toekennen aan wetenschappelijk personeel dat als werknemer door deze vennootschap wordt tewerkgesteld;
e) de ondernemingen beoogd in artikel 2753, § 1, derde lid, 3°, van hetzelfde Wetboek, die bezoldigingen uitbetalen of toekennen aan onderzoekers die zijn tewerkgesteld in onderzoeks- en ontwikkelingsprogramma's en die een in artikel 2753, § 2, 1° of 2°, vermeld diploma hebben.
f) de ondernemingen beoogd in artikel 2753, § 1, zesde lid, van hetzelfde Wetboek, die bezoldigingen uitbetalen of toekennen aan onderzoekers die zijn tewerkgesteld in onderzoeks- en ontwikkelingsprogramma's en die een in artikel 2753, § 2, 3° of 4°, vermeld diploma hebben.
g) de ondernemingen beoogd in artikel 2753, § 1, zesde lid, van hetzelfde Wetboek, die bezoldigingen uitbetalen of toekennen aan onderzoekers die zijn tewerkgesteld in onderzoeks- en ontwikkelingsprogramma's en die een in artikel 2753, § 2, 3° of 4°, vermeld diploma hebben, en die op grond van artikel 1:24, §§ 1 tot 6, van het Wetboek van vennootschappen en verenigingen als kleine vennootschappen worden aangemerkt voor het aanslagjaar dat verbonden is aan het belastbaar tijdperk waarin de bezoldigingen zijn betaald.
4° de werkgevers beoogd in artikel 2754 van hetzelfde Wetboek, die behoren tot de sector van de zeevisserij;
5°
a) de in artikel 2755, § 1 of § 1/1, van hetzelfde Wetboek, beoogde ondernemingen waarin ploegenarbeid wordt verricht;
b) de in artikel 2755, § 2, van hetzelfde Wetboek, beoogde ondernemingen waarin nachtarbeid wordt verricht;
c) de in artikel 2755, § 3 of § 3/1, van hetzelfde Wetboek, beoogde ondernemingen waarin ploegenarbeid wordt verricht in een volcontinu arbeidssysteem;
d) de in artikel 2755, § 4, van hetzelfde Wetboek, beoogde ondernemingen waarin wordt gewerkt onder het regime van systeemvaart;
e) de in artikel 2755, § 5, van hetzelfde Wetboek, beoogde ondernemingen waarin in ploegverband werken in onroerende staat op locatie worden verricht;";
6° de schuldenaars beoogd in artikel 2756 van hetzelfde Wetboek, die bezoldigingen betalen of toekennen aan sportbeoefenaars;
```

### itc-royal-decree-art-95-2-income-2027 p-9fd48b4cf2b22094bd37c3f8 (context by lk-12f34629-cbf7-4f6f-9c93-d9bab7c81bbe, lk-5b44de28-dfa3-4721-8eee-189cd88224b7)

```text
7° de werkgevers omschreven in artikel 2757, tweede lid, van hetzelfde Wetboek die bezoldigingen betalen of toekennen;
8° de in artikel 2758, § 1, eerste lid, van hetzelfde Wetboek beoogde werkgevers, de hiermee in toepassing van artikel 2758, § 1, negende lid, van hetzelfde Wetboek gelijkgestelde vennootschappen en de in artikel 2758, § 1, achtste lid, van hetzelfde Wetboek beoogde ondernemingen die erkend zijn voor uitzendarbeid, die bezoldigingen bedoeld in artikel 2758, § 4, van hetzelfde Wetboek betalen of toekennen;
9° de in artikel 2759, § 1, eerste lid, van hetzelfde Wetboek beoogde werkgevers, de hiermee in toepassing van artikel 2759, § 1, tiende lid, van hetzelfde Wetboek gelijkgestelde vennootschappen en de in artikel 2759, § 1, negende lid, van hetzelfde Wetboek beoogde ondernemingen die erkend zijn voor uitzendarbeid, die bezoldigingen bedoeld in artikel 2758, § 4, van hetzelfde Wetboek betalen of toekennen;
9° /1 de in artikel 2759/1 van hetzelfde Wetboek beoogde werkgevers die getroffen werden door de in artikel 957 bedoelde natuurramp;
10° de werkgevers beoogd in artikel 27510, tweede lid, van hetzelfde Wetboek, die bezoldigingen betalen of toekennen;
11° de werkgevers beoogd in artikel 27511 van hetzelfde Wetboek, die compenserende toeslagen als bedoeld in artikel 33bis, § 4, van de wet van 24 december 1999 ter bevordering van de werkgelegenheid betalen of toekennen;
12° de werkgevers beoogd in artikel 27512, tweede lid, van hetzelfde Wetboek, die bezoldigingen betalen of toekennen.
13° de werkgevers beoogd in artikel 27513, van hetzelfde Wetboek, die bezoldigingen betalen of toekennen aan gelegenheidsarbeiders.
```

### circular-2020-c-38-withholding-exemption-construction-teams p-32b36fa593396f42b8bf341e (context by lk-12f34629-cbf7-4f6f-9c93-d9bab7c81bbe, lk-5b44de28-dfa3-4721-8eee-189cd88224b7)

```text
23. Vanaf wanneer kan deze steunmaatregel worden toegepast?
Deze nieuwe steunmaatregel is van toepassing op de bezoldigingen betaald of toegekend vanaf 01.01.2018.
Interne ref.: 713.455/3
```

### itc-royal-decree-art-95-2-income-2026 p-e39b278de038908f1da27f48 (cited by lk-12f34629-cbf7-4f6f-9c93-d9bab7c81bbe, lk-beda6ec3-e0fc-4f2f-b2a7-4ec0d9306eb4)

```text
4° voor de in § 1, derde lid, 3°, f, bedoelde schuldenaars: een negatief bedrag gelijk aan 40 % van de ingehouden bedrijfsvoorheffing op de belastbare bezoldigingen, evenwel beperkt tot 25 % van het totale bedrag van de vrijstelling van storting van de bedrijfsvoorheffing voor de ondernemingen die bezoldigingen uitbetalen of toekennen aan onderzoekers die zijn tewerkgesteld in onderzoeks- of ontwikkelingsprojecten of -programma's en die een in artikel 2753, § 2, 1° of 2°, van hetzelfde Wetboek bedoeld diploma hebben;
5° voor de in § 1, derde lid, 3°, g, bedoelde schuldenaars: een negatief bedrag gelijk aan 40 % van de ingehouden bedrijfsvoorheffingop de belastbare bezoldigingen, evenwel beperkt tot 50 % van het totale bedrag van de vrijstelling van storting van de bedrijfsvoorheffing voor de vennootschappen die op grond van artikel 1:24, §§ 1 tot 6, van het Wetboek van vennootschappen en verenigingen als kleine vennootschappen worden aangemerkt voor het aanslagjaar dat verbonden is aan het belastbaar tijdperk waarin de bezoldigingen zijn betaald;
6° voor de in § 1, derde lid, 4°, bedoelde schuldenaars: een negatief bedrag gelijk aan de ingehouden bedrijfsvoorheffing op de belastbare bezoldigingen, volgens het volgende onderscheid:
- wanneer het bedrag van de ingehouden bedrijfsvoorheffing lager is dan het bedrag van de fictieve bedrijfsvoorheffing als bedoeld in artikel 2754, § 1, derde lid, van hetzelfde Wetboek, dan moet uitsluitend het positieve verschil worden vermeld tussen de fictieve bedrijfsvoorheffing en de ingehouden bedrijfsvoorheffing;
- wanneer het bedrag van de ingehouden bedrijfsvoorheffing meer bedraagt dan het bedrag van de fictieve bedrijfsvoorheffing als bedoeld in artikel 2754, § 1, vijfde lid, van hetzelfde Wetboek, moet uitsluitend het negatieve verschil worden vermeld tussen de fictieve bedrijfsvoorheffing en de ingehouden bedrijfsvoorheffing;
7° voor de in § 1, derde lid, 5°, a), bedoelde schuldenaars: een negatief bedrag gelijk aan het laagste van de volgende twee bedragen dat in voorkomend geval vervolgens wordt verminderd overeenkomstig artikel 2755, § 1/1, vierde lid, van hetzelfde Wetboek:
- 22,8 % van de van de overeenkomstig artikel 31, tweede lid, 1° en 2°, van hetzelfde Wetboek, vastgestelde belastbare bezoldigingen van de in artikel 2755, § 1, van hetzelfde Wetboek, bedoelde werknemers met uitsluiting van het dubbel vakantiegeld, de eindejaarspremie en de achterstallige bezoldigingen;
- de bedrijfsvoorheffing die werd ingehouden op de in het vorige streepje bedoelde bezoldigingen, in de mate dat deze zonder de toepassing van de in artikel 2755, § 1, van hetzelfde Wetboek bedoelde vrijstelling, daadwerkelijk aan de Schatkist zou zijn doorgestort;
7°/1 voor de in § 1, derde lid, 5°, b), bedoelde schuldenaars: een negatief bedrag gelijk aan het laagste van de volgende twee bedragen:
- 22,8 % van de overeenkomstig artikel 31, tweede lid, 1° en 2°, van hetzelfde Wetboek, vastgestelde belastbare bezoldigingen van de in artikel 2755, § 2, van hetzelfde Wetboek bedoelde werknemers met uitsluiting van het dubbel vakantiegeld, de eindejaarspremie en de achterstallige bezoldigingen;
- de bedrijfsvoorheffing die werd ingehouden op de in het vorige streepje bedoelde bezoldigingen, in de mate dat deze zonder de toepassing van de in artikel 2755, § 2, van hetzelfde Wetboek bedoelde vrijstelling, daadwerkelijk aan de Schatkist zou zijn doorgestort;
7° /2 voor de in § 1, derde lid, 5°, c), bedoelde schuldenaars: een negatief bedrag gelijk aan het laagste van de volgende twee bedragen dat in voorkomend geval vervolgens wordt verminderd overeenkomstig artikel 2755, § 1/1, vierde lid, van hetzelfde Wetboek:
- 25 % van de overeenkomstig artikel 31, tweede lid, 1° en 2°, van hetzelfde Wetboek vastgestelde belastbare bezoldigingen van de in artikel 2755, § 3, van hetzelfde Wetboek, bedoelde werknemers met uitsluiting van het dubbel vakantiegeld, de eindejaarspremie en de achterstallige bezoldigingen;
- de bedrijfsvoorheffing die werd ingehouden op de in het vorige streepje bedoelde bezoldigingen, in de mate dat deze zonder de toepassing van de in artikel 2755, § 3, van hetzelfde Wetboek bedoelde vrijstelling, daadwerkelijk aan de Schatkist zou zijn doorgestort;
7°/3 voor de in § 1, derde lid, 5°, d), bedoelde schuldenaars: een negatief bedrag gelijk aan het laagste van de volgende twee bedragen:
- 22,8 % van de overeenkomstig artikel 31, tweede lid, 1° en 2°, van hetzelfde Wetboek, vastgestelde belastbare bezoldigingen van de in artikel 2755, § 4, van hetzelfde Wetboek bedoelde werknemers met uitsluiting van het dubbel vakantiegeld, de eindejaarspremie en de achterstallige bezoldigingen;
- de bedrijfsvoorheffing die werd ingehouden op de in het vorige streepje bedoelde bezoldigingen, in de mate dat deze zonder de toepassing van de in artikel 2755, § 4, van hetzelfde Wetboek bedoelde vrijstelling, daadwerkelijk aan de Schatkist zou zijn doorgestort;
7°/4 voor de in § 1, derde lid, 5°, e), bedoelde schuldenaars: een negatief bedrag gelijk aan het laagste van de volgende twee bedragen:
- 18 %, van de overeenkomstig artikel 31, tweede lid, 1° en 2°, van hetzelfde Wetboek, vastgestelde belastbare bezoldigingen van de in artikel 2755, § 5, van hetzelfde Wetboek bedoelde werknemers met uitsluiting van de premies, het dubbel vakantiegeld, de eindejaarspremie en de achterstallige bezoldigingen;
- de bedrijfsvoorheffing die werd ingehouden op de in het vorige streepje bedoelde bezoldigingen, in de mate dat deze zonder de toepassing van de in artikel 2755, § 5, van hetzelfde Wetboek, bedoelde vrijstelling, daadwerkelijk aan de Schatkist zou zijn doorgestort;
```

### itc-royal-decree-art-95-2-income-2026 p-b76d7228b827c0f68b12b85e (context by lk-12f34629-cbf7-4f6f-9c93-d9bab7c81bbe, lk-beda6ec3-e0fc-4f2f-b2a7-4ec0d9306eb4)

```text
8° voor de in § 1, derde lid, 6°, bedoelde schuldenaars: een negatief bedrag gelijk aan 75 % van de ingehouden bedrijfsvoorheffing op de belastbare bezoldigingen;
9° voor de in § 1, derde lid, 7°, bedoelde schuldenaars: een negatief bedrag gelijk aan 0,12 % of, voor de in artikel 2757, tweede lid, b en c, van het voormelde Wetboek bedoelde werkgevers, een negatief bedrag gelijk aan 1 %, of, voor de in artikel 2757, derde lid, b, 2°, van hetzelfde Wetboek bedoelde werkgevers, een negatief bedrag gelijk aan 1,12 % van:
- het totaal van de bruto bezoldigingen vóór inhouding van de persoonlijke bijdragen voor de sociale zekerheid wanneer die bezoldigingen of een deel ervan aan de sociale zekerheid zijn onderworpen;
- het totaal van de bruto belastbare bezoldigingen zoals die in aanmerking worden genomen voor de berekening van de bedrijfsvoorheffing wanneer die bezoldigingen niet aan de sociale zekerheid zijn onderworpen;
10° voor de in § 1, derde lid, 8° en 9° bedoelde schuldenaars: een negatief bedrag gelijk aan 25 % van de ingehouden bedrijfsvoorheffing op de belastbare bezoldigingen;
10° /1 voor de in paragraaf 1, derde lid, 9° /1 bedoelde schuldenaars: een negatief bedrag gelijk aan 30 pct. van de ingehouden bedrijfsvoorheffing op de belastbare bezoldigingen, in de mate dat het totale bedrag aan vrijstelling van doorstorting van bedrijfsvoorheffing, die krachtens artikel 2759/1, § 3, van hetzelfde Wetboek per werkgever en per natuurramp wordt toegestaan, niet overschreden wordt;
11° voor de in § 1, derde lid, 10°, bedoelde schuldenaars: een negatief bedrag gelijk aan 10 % of, voor de in artikel 27510, vierde lid, van hetzelfde Wetboek beoogde werkgevers, gelijk aan 20 % van de ingehouden bedrijfsvoorheffing op de belastbare bezoldigingen;
12° voor de in § 1, derde lid, 11°, bedoelde schuldenaars: een negatief bedrag gelijk aan de in die periode betaalde of toegekende compenserende toeslagen als bedoeld in artikel 33bis, § 4, van de wet van 24 december 1999 ter bevordering van de werkgelegenheid die effectief in mindering worden gebracht van de voor die periode verschuldigde bedrijfsvoorheffing, desgevallend vermeerderd met de compenserende toeslagen als bedoeld in artikel 33bis, § 4, van de wet van 24 december 1999 ter bevordering van de werkgelegenheid die werden betaald of toegekend in een vorige periode die tot hetzelfde kalenderjaar behoort en nog niet in mindering konden worden gebracht van de voor een vorige periode verschuldigde bedrijfsvoorheffing;
13° voor de in § 1, derde lid, 12°, bedoelde schuldenaars: een negatief bedrag gelijk aan 11,75 % van het totaal van de in artikel 27512, § 4, van hetzelfde Wetboek, bedoelde bezoldigingen van alle in artikel 27512, § 2, van hetzelfde Wetboek, bedoelde werknemers.
14° voor de in § 1, derde lid, 13°, bedoelde schuldenaars: een negatief bedrag gelijk aan het aantal in het vak "belastbare inkomsten" vermelde uren vermenigvuldigd met het overeenkomstig artikel 27513, § 5, van het Wetboek van de inkomstenbelastingen 1992 geïndexeerde bedrag van 1,30 euro per uur, desgevallend beperkt tot de beschikbare bedrijfsvoorheffing.
```

### itc-royal-decree-art-95-2-historical p-32066e4eb1ef9733b390d30f (context by lk-12f34629-cbf7-4f6f-9c93-d9bab7c81bbe, lk-beda6ec3-e0fc-4f2f-b2a7-4ec0d9306eb4)

```text
§ 5. De in uitvoering van artikel 2753, § 1, tweede lid, van het Wetboek van de inkomstenbelastingen 1992 erkende instellingen zijn opgenomen in bijlage IIIquater bij dit besluit.
```

### itc-royal-decree-art-95-2-historical p-e79243d24847a147c2edd324 (cited by lk-12f34629-cbf7-4f6f-9c93-d9bab7c81bbe, lk-beda6ec3-e0fc-4f2f-b2a7-4ec0d9306eb4)

```text
Art. 952,§ 1, derde lid, 5°, en §3, eerste lid, c), 7°, en §3, eerste lid, c), 7°/1, 7°/2, 7°/3 en 7°/4, is van toepassing op de vanaf 01.04.2022 betaalde of toegekende bezoldigingen (art. 1 en 4, 1ste lid, KB 19.05.2022 - B.S. 30.05.2022; Numac : 2022020919)
```

### itc-royal-decree-art-95-2-historical p-97ee3b20d507fdb3b1c1fca5 (context by lk-12f34629-cbf7-4f6f-9c93-d9bab7c81bbe, lk-beda6ec3-e0fc-4f2f-b2a7-4ec0d9306eb4)

```text
§ 1. De in het derde lid vermelde schuldenaars van bedrijfsvoorheffing moeten voor de periode waarin zij bezoldigingen hebben toegekend waarvoor zij een deel of het geheel van de verschuldigde bedrijfsvoorheffing niet in de Schatkist moeten storten, twee afzonderlijke aangiften in de bedrijfsvoorheffing overleggen volgens het in §§ 2 en 3 vermelde onderscheid.
De in artikel 2757 van het Wetboek van de inkomstenbelastingen 1992 beoogde werkgevers van werknemers die ressorteren onder het toepassingsgebied van de paritaire comités en subcomités opgesomd in artikel 1, 1°, a) tot en met p), van het koninklijk besluit van 18 juli 2002 houdende maatregelen met het oog op de bevordering van de tewerkstelling in de non-profit sector, die een deel van de vrijstelling van doorstorting van bedrijfsvoorheffing onmiddellijk moeten besteden aan de financiering van de Sociale Maribelfondsen, zijn er evenwel toe gehouden drie afzonderlijke aangiften in de bedrijfsvoorheffing over te leggen volgens het in de §§ 2, 3 en 3bis vermelde onderscheid.
De in het eerste lid bedoelde schuldenaars zijn:
1° de werkgevers omschreven in artikel 2751, tweede lid, van hetzelfde Wetboek die bezoldigingen betalen of toekennen die betrekking hebben op door een werknemer gepresteerd overwerk;
2° de werkgevers beoogd in artikel 2752 van hetzelfde Wetboek die behoren tot de koopvaardij-, de bagger- en de sleepvaartsector;
3° a) de universiteiten en hogescholen beoogd in artikel 2753, § 1, eerste lid, van hetzelfde Wetboek, die bezoldigingen uitbetalen of toekennen aan assistentonderzoekers en het Federaal Fonds voor Wetenschappelijk Onderzoek - het Fonds fédéral de la Recherche scientifique - FFWO/FFRS, het Fonds voor Wetenschappelijk Onderzoek-Vlaanderen - FWO en het Fonds de la Recherche scientifique - FNRS - FRS-FNRS die bezoldigingen uitbetalen of toekennen aan postdoctorale onderzoekers;
b) de wetenschappelijke instellingen beoogd in artikel 2753, § 1, tweede lid, van hetzelfde Wetboek, die daartoe worden erkend bij een besluit vastgesteld na overleg in de Ministerraad en die bezoldigingen uitbetalen of toekennen ofwel aan assistent-onderzoekers ofwel aan postdoctorale onderzoekers;
c) de ondernemingen beoogd in artikel 2753, § 1, derde lid, 1°, van hetzelfde Wetboek, die bezoldigingen uitbetalen of toekennen aan onderzoekers die aan onderzoeksprojecten werken ter uitvoering van samenwerkingsovereenkomsten afgesloten met in a) en b) bedoelde universiteiten of hogescholen, gevestigd in de Europese Economische Ruimte, of erkende wetenschappelijke instellingen;
d) de vennootschappen beoogd in artikel 2753, § 1, derde lid, 2°, van hetzelfde Wetboek, die onder de definitie van "Young Innovative Company" vallen en die bezoldigingen uitbetalen of toekennen aan wetenschappelijk personeel dat als werknemer door deze vennootschap wordt tewerkgesteld;
e) de ondernemingen beoogd in artikel 2753, § 1, derde lid, 3°, van hetzelfde Wetboek, die bezoldigingen uitbetalen of toekennen aan onderzoekers die zijn tewerkgesteld in onderzoeks- en ontwikkelingsprogramma's en die een in artikel 2753, § 2, 1° of 2°, vermeld diploma hebben.
f) de ondernemingen beoogd in artikel 2753, § 1, zesde lid, van hetzelfde Wetboek, die bezoldigingen uitbetalen of toekennen aan onderzoekers die zijn tewerkgesteld in onderzoeks- en ontwikkelingsprogramma's en die een in artikel 2753, § 2, 3° of 4°, vermeld diploma hebben.
g ) de ondernemingen beoogd in artikel 2753, § 1, zesde lid, van hetzelfde Wetboek, die bezoldigingen uitbetalen of toekennen aan onderzoekers die zijn tewerkgesteld in onderzoeks- en ontwikkelingsprogramma's en die een in artikel 2753, § 2, 3° of 4°, vermeld diploma hebben, en die op grond van artikel 1:24, §§ 1 tot 6, van het Wetboek van vennootschappen en verenigingen als kleine vennootschappen worden aangemerkt voor het aanslagjaar dat verbonden is aan het belastbaar tijdperk waarin de bezoldigingen zijn betaald.
4° de werkgevers beoogd in artikel 2754 van hetzelfde Wetboek, die behoren tot de sector van de zeevisserij;
5°
a) de in artikel 2755, § 1, van hetzelfde Wetboek, beoogde ondernemingen waarin ploegenarbeid wordt verricht;
b) de in artikel 2755, § 2, van hetzelfde Wetboek, beoogde ondernemingen waarin nachtarbeid wordt verricht;
c) de in artikel 2755, § 3, van hetzelfde Wetboek, beoogde ondernemingen waarin ploegenarbeid wordt verricht in een volcontinu arbeidssysteem;
d) de in artikel 2755, § 4, van hetzelfde Wetboek, beoogde ondernemingen waarin wordt gewerkt onder het regime van systeemvaart;
e) de in artikel 2755, § 5, van hetzelfde Wetboek, beoogde ondernemingen waarin in ploegverband werken in onroerende staat op locatie worden verricht;";
6° de schuldenaars beoogd in artikel 2756 van hetzelfde Wetboek, die bezoldigingen betalen of toekennen aan sportbeoefenaars;
```

### income-tax-code-art-275-5-income-2026 p-4500cac5b5f4a47e21e163d6 (context by lk-17d16042-741b-4cb2-b832-ee1664c1d415, lk-beda6ec3-e0fc-4f2f-b2a7-4ec0d9306eb4)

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

### income-tax-code-art-275-5-income-2026 p-8e67ee0e9ea68f8ac2f18d59 (cited by lk-17d16042-741b-4cb2-b832-ee1664c1d415, lk-beda6ec3-e0fc-4f2f-b2a7-4ec0d9306eb4; excerpt; retrieve the complete passage with source.passages)

```text
§ 5. Voor de toepassing van dit artikel worden de volgende ondernemingen, indien die krachtens artikel 270, eerste lid, 1°, schuldenaar zijn van de bedrijfsvoorheffing op de in vierde en vijfde lid bedoelde belastbare bezoldigingen en op voorwaarde dat de genoemde voorheffing volledig op die bezoldigingen wordt ingehouden, eveneens aangemerkt als ondernemingen waar ploegenarbeid wordt verricht:
- de ondernemingen waar het werk wordt verricht in één of meerdere ploegen van minstens twee personen, zonder rekening te houden met studenten zoals bedoeld in titel VII van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten en leerlingen in een alternerende opleiding als bedoeld in artikel 1bis van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, die hetzelfde of complementair werk doen zowel qua inhoud als qua omvang;
- en in zover het gaat om werken bedoeld in artikel 20, § 2, van het koninklijk besluit nr. 1 van 29 december 1992 met betrekking tot de regeling voor de voldoening van de belasting over de toegevoegde waarde die, indien ze onder het toepassingsgebied van artikel 30bis van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders vallen, overeenkomstig dat artikel bij de Rijksdienst van Sociale Zekerheid werden aangemeld;
- en in zover deze ondernemingen aan de betrokken werknemers in de voormelde ploeg een bruto-uurloon toekennen of betalen, voor inhouding van de persoonlijke sociale zekerheidsbijdrage, van minstens 17,64 euro (geïndexeerd bedrag).
Indien deze ondernemingen het in het vorige lid beoogde bruto uurloon, voor inhouding van de persoonlijke sociale zekerheidsbijdrage, van minstens 17,64 euro (geïndexeerd bedrag), betalen of toekennen, worden zij geacht een ploegenpremie als bedoeld in § 1, eerste lid te hebben betaald of toegekend.
Voor de ondernemingen bedoeld in het eerste lid wordt de vrijstelling bedoeld in paragraaf 1 bepaald op 18 % van het totaal van de belastbare bezoldigingen van al de betrokken werknemers samen.
De in deze paragraaf bedoelde vrijstelling van doorstorting van bedrijfsvoorheffing geldt enkel voor de belastbare bezoldigingen van de werknemers die in ploegverband werken in onroerende staat verrichten op locatie.
De in het vorige lid bedoelde belastbare bezoldigingen, ploegenpremies inbegrepen, zijn de overeenkomstig artikel 31, tweede lid, 1° en 2°, vastgestelde belastbare bezoldigingen van de werknemers met uitsluiting van de premies, het vakantiegeld, de eindejaarspremie en de achterstallige bezoldigingen.
De in deze paragraaf bedoelde vrijstelling van doorstorting van bedrijfsvoorheffing wordt enkel toegekend voor zover het bezoldigingen betreft voor werknemers die, overeenkomstig de arbeidsregeling waarin zij tewerkgesteld zijn, over de betrokken maand waarvoor het voordeel wordt gevraagd, tenminste een derde van hun arbeidstijd in ploegverband werken in onroerende staat verrichten op locatie. Perioden van schorsing van de uitvoering van de arbeidsovereenkomst zonder loon, worden niet in aanmerking genomen. Voor de toepassing van deze norm omvat:
- de teller: het aantal effectief in ploegverband gepresteerde arbeidsuren evenals de uren waarvoor de uitvoering van de arbeidsovereenkomst werd geschorst en waarvoor het loon door de werkgever werd doorbetaald, indien kan worden aangetoond dat de betrokken werknemer, overeenkomstig zijn arbeidsregeling, in ploegverband werken in onroerende staat op locatie zou verrichten;
- de noemer: het totaal aantal effectief geprestee
[... 2991 characters after]
```

### income-tax-code-art-275-5-income-2026 p-5df3128b5bbbadbb8420ed5f (context by lk-17d16042-741b-4cb2-b832-ee1664c1d415, lk-beda6ec3-e0fc-4f2f-b2a7-4ec0d9306eb4)

```text
§ 6. De Koning bepaalt de formaliteiten die moeten worden vervuld voor de toepassing van dit artikel. Hij bepaalt inzonderheid de nadere regels en modaliteiten voor het indienen van de in paragraaf 4, zevende lid, bedoelde verklaring.
```

### fisconet-automatic-indexation-aj-2027 p-c805368b9ec2a5a4d4a78269 (context by lk-17d16042-741b-4cb2-b832-ee1664c1d415)

```text
Art. 2755,
```

### fisconet-automatic-indexation-aj-2027 p-7e08c58e363af5664ffd56ef (cited by lk-17d16042-741b-4cb2-b832-ee1664c1d415)

```text
§ 5,
1ste lid,
3de str. Vrijstelling van doorstorting van bedrijfsvoorheffing voor ploegenarbeid
en 2de lid Minimumbedrag van het bruto-uurloon dat wordt gelijkgesteld met een ploegenpremie 13,75 17,64
G. Bijzondere regel art. 27513, § 5, WIB 92
Artikel
WIB 92 Omschrijving Basisbedrag Geïndexeerd bedrag
Aj. 2026
```

### fisconet-automatic-indexation-aj-2027 p-71e6c7b8afdc8753127f4750 (context by lk-17d16042-741b-4cb2-b832-ee1664c1d415)

```text
Art. 27513,
```

### income-tax-code-art-275-5-income-2026 p-d7356a0779aadeba1702d2fc (cited by lk-17d16042-741b-4cb2-b832-ee1664c1d415)

```text
Art. 2755, § 1, zevende lid (vervangen), en § 2, tweede lid, en zesde lid (vervangen), is van toepassing op de bezoldigingen die vanaf 01.06.2026 worden betaald of toegekend (art. 34 en 35, progW 30.05.2026 - B.S. 01.06.2026; Numac: 2026003986)
[geïndexeerde bedragen - inkomsten 2026 - Automatische indexering - aanslagjaar 2027​​]
```

### income-tax-code-art-275-5-income-2026 p-54f596b7fda72274795960da (context by lk-17d16042-741b-4cb2-b832-ee1664c1d415; excerpt; retrieve the complete passage with source.passages)

```text
§ 1. De ondernemingen waarin ploegenarbeid wordt verricht, die een ploegenpremie betalen of toekennen en die krachtens artikel 270, eerste lid, 1°, schuldenaar zijn van de bedrijfsvoorheffing op die premie, worden ervan vrijgesteld een bedrag aan bedrijfsvoorheffing gelijk aan 22,8 % van het totaal van de belastbare bezoldigingen van al de werknemers op wie deze paragraaf van toepassing is samen waarin die ploegenpremies zijn begrepen, in de Schatkist te storten, op voorwaarde dat de genoemde voorheffing volledig op die bezoldigingen en premies wordt ingehouden.
Voor de toepassing van het eerste lid wordt onder ondernemingen waar ploegenarbeid wordt verricht, de ondernemingen begrepen waar het werk wordt verricht in minstens twee ploegen van minstens twee werknemers, die hetzelfde werk doen, zowel qua inhoud als qua omvang en die elkaar in de loop van de dag opvolgen zonder dat er een onderbreking is tussen de opeenvolgende ploegen, zonder dat de overlapping meer bedraagt dan een vierde van hun dagtaak en waarbij alle werknemers die ploegenarbeid verrichten een ploegenpremie ontvangen:
a) hetzij door werknemers van categorie 1 bedoeld in artikel 330 van de programmawet (I) van 24 december 2002;
b) hetzij door statutaire werknemers bij de volgende autonome overheidsbedrijven: de naamloze vennootschap van publiek recht Proximus en de naamloze vennootschap van publiek recht bpost;
c) hetzij door werknemers bij de naamloze vennootschap van publiek recht HR Rail met uitzondering van de door haar ter beschikking gestelde werknemers aan de naamloze vennootschap van publiek recht NMBS en de naamloze vennootschap van publiek recht Infrabel in het kader van hun activiteiten van openbare dienstverlening;
Voor de toepassing van het tweede lid wordt een onderbreking tussen de opeenvolgende ploegen die 15 minuten of minder bedraagt, niet in aanmerking genomen.
De in het eerste lid bedoelde belastbare bezoldigingen, ploegenpremies inbegrepen, zijn de overeenkomstig artikel 31, tweede lid, 1° en 2°, vastgestelde belastbare bezoldigingen van de werknemers met uitsluiting van het dubbel vakantiegeld, de eindejaarspremie en de achterstallige bezoldigingen.
De in deze paragraaf bedoelde vrijstelling van doorstorting van bedrijfsvoorheffing wordt enkel toegekend voor zover het bezoldigingen betreft voor werknemers die, overeenkomstig de arbeidsregeling waarin zij tewerkgesteld zijn, over de betrokken maand waarvoor het voordeel wordt gevraagd, tenminste een derde van hun arbeidstijd in ploegenarbeid zijn tewerkgesteld. Perioden van schorsing van de uitvoering van de arbeidsovereenkomst zonder loon, worden niet in aanmerking genomen. Voor de toepassing van deze norm omvat:
- de teller: het aantal effectief in ploegenarbeid gepresteerde arbeidsuren waarvoor de werknemer eveneens een ploegenpremie heeft verkregen evenals de uren waarvoor de uitvoering van de arbeidsovereenkomst werd geschorst en waarvoor het loon door de werkgever werd doorbetaald, indien kan worden aangetoond dat de betrokken werknemer, overeenkomstig zijn arbeidsregeling, zou tewerkgesteld zijn in ploegenarbeid en hiervoor eveneens een ploegenpremie zou hebben verkregen;
- de noemer: het totaal aantal effectief gepresteerde arbeidsuren evenals het totale aantal uren waarvoor de uitvoering van de arbeidsovereenkomst werd geschorst maar waarvoor het loon wordt doorbetaald.
De in deze paragraaf bedoelde vrijstelling van doorstorting kan niet worden verleend indien een in paragraaf 2, 4 of 5 bedoelde vrijstelling op dezelfde bezoldiging wordt toegepast.
Voor de toepassing van deze paragraaf en paragraaf 3 wordt onder ploegenpremie, een premie verstaan die wordt toegekend naar aanleiding van de uitoefening van ploegenarbeid, die de bezoldiging die aan de werknemer wordt toegekend voor een in ploegenarbeid gepresteerd uur ten minste 2 % doet toenemen en indien deze bij cao, in het arbeidsreglement of in een arbeidsovereenkomst tussen de werkgever en de werknemer is vastgelegd. Een nachtpremie bedoeld in paragraaf 2, zesde lid, wordt voor de toepassing van deze paragraaf en paragraaf 3 eveneens als ploegenpremie aangemerkt.
De ondernemingen die erkend zijn voor uitzendarbeid die uitzendkrachten ter beschikking stellen van de in deze paragraaf bedoelde ondernemingen die deze uitzendkrachten tewerkstellen in een systeem van ploegenarbeid in de functie van een werknemer van categorie 1, worden, wat de vrijstelling van doorstorting van bedrijfsvoorheffing op de belastbare bezoldigingen van die uitzendkrachten waarin ploegenpremies zijn begrepen, betreft, gelijkgesteld met die ondernemingen, op voorwaarde dat zij het bewijs kunnen leveren dat zij aan al de toepassingsvoorwaarden van dit artikel voldoen. De in dit lid bedoelde gelijkstelling van de ondernemingen die erkend zijn voor uitzendarbeid wordt voor de belastbare bezoldigingen van uitzendkrachten die vanaf 1 oktober 2022 worden betaald of toegekend bovendien enkel toegestaan op voorwaarde dat zij op de door de Koning bepaalde wijze het akkoord hebben gekregen van de onderneming waarin de uitzendkrachten zijn tewerkgesteld om de in deze paragraaf bedoelde vrijstelling toe te passen.
Om de in deze paragraaf bedoelde vrijstelling van doorstorting van bedrijfsvoorheffing te verkrijgen, moet de werkgever, ter gelegenheid van zijn aangifte in de bedrijfsvoorheffing, het bewijs leveren dat de werknemers voor wie de vrijstelling wordt gevraagd ploegenarbeid hebben verricht en voor deze prestaties ploegenpremies hebben verkregen tijdens de periode waarop die aangifte betrekking heeft. De Koning bepaalt de nadere modaliteiten voor het leveren van dit bewijs.
§ 1/1. De ondernemingen waarin ploegenarbeid wordt verricht, die een ploegenpremie betalen of toekennen en die krachtens artikel 270, eerste lid, 1°, schuldenaar zijn van de bedrijfsvoorheffing op die premie, worden ervan vrijgesteld het in het vierde lid bedoelde bedrag aan bedrijfsvoorheffing in de Schatkist te storten, op voorwaarde dat de genoemde v
[... 1358 more characters]
```

### circular-2020-c-38-withholding-exemption-construction-teams p-6490e9c4b767e939e1318d64 (context by lk-17d16042-741b-4cb2-b832-ee1664c1d415)

```text
§ 1. De ondernemingen waarin ploegenarbeid of nachtarbeid wordt verricht, die een ploegenpremie betalen of toekennen en die krachtens artikel 270, eerste lid, 1°, schuldenaar zijn van de bedrijfsvoorheffing op die premie, worden ervan vrijgesteld een bedrag aan bedrijfsvoorheffing gelijk aan 22,8 pct. van het totaal van de belastbare bezoldigingen van al de werknemers op wie deze paragraaf van toepassing is samen waarin die ploegenpremies zijn begrepen, in de Schatkist te storten, op voorwaarde dat de genoemde voorheffing volledig op die bezoldigingen en premies wordt ingehouden.
De in het vorige lid bedoelde belastbare bezoldigingen, ploegenpremies inbegrepen, zijn de overeenkomstig artikel 31, tweede lid, 1° en 2°, vastgestelde belastbare bezoldigingen van de werknemers met uitsluiting van het vakantiegeld, de eindejaarspremie en de achterstallige bezoldigingen.
Om de in het eerste lid bedoelde vrijstelling van storting van de bedrijfsvoorheffing te verkrijgen, moet de werkgever, ter gelegenheid van zijn aangifte in de bedrijfsvoorheffing, het bewijs leveren dat de werknemers voor wie de vrijstelling voorzien in dit artikel wordt gevraagd ploegenarbeid hebben verricht tijdens de periode waarop die aangifte betrekking heeft. De Koning bepaalt de nadere modaliteiten voor het leveren van dit bewijs.
Deze vrijstelling van doorstorting van de bedrijfsvoorheffing wordt enkel toegekend voor zover het bezoldigingen betreft voor werknemers die, overeenkomstig de arbeidsregeling waarin zij tewerkgesteld zijn, over de betrokken maand waarvoor het voordeel wordt gevraagd, tenminste een derde van hun arbeidstijd in ploegen- of nachtarbeid zijn tewerkgesteld. Voor de toepassing van deze norm worden, naast de effectieve arbeidsprestaties, ook de schorsingen van de uitvoering van de arbeidsovereenkomst waarvoor het loon wordt doorbetaald, mee in de teller opgenomen. Perioden van schorsing van de uitvoering van de arbeidsovereenkomst zonder loon, worden niet meegerekend in de noemer.
…
```

### circular-2020-c-38-withholding-exemption-construction-teams p-4378bc5f9a5a0216fceb0c33 (cited by lk-17d16042-741b-4cb2-b832-ee1664c1d415)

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

### circular-2020-c-38-withholding-exemption-construction-teams p-78e3f990d86dfb99d9e909a6 (context by lk-17d16042-741b-4cb2-b832-ee1664c1d415)

```text
V. Commentaar
```

### pc124-cao-2005-12-22-working-time p-1cb175964a2c8a4ba378d5e7 (context by lk-292aa63b-f3f3-44cf-910e-240daf39896e)

```text
Artikel 53. De in artikel 8 bedoelde wekelijkse Article 53. La répartition de la durée
arbeidsduur mag worden gespreid over de zes hebdomadaire des prestations de travail visée à
dagen van de week volgens een akkoord tussen l'article 8 peut s'effectuer sur les six jours de la
de werkgever en de vakbondsafvaardiging in de semaine de commun accord entre l'employeur et la
volgende gevallen: délégation syndicale dans les cas suivants:
• werken die worden beïnvloed door de getijden; • les travaux subissant l'influence des marées;
• werken die, wegens hun bijzondere aard, on- • les travaux qui, en raison de leur nature
derhevig zijn aan onderbrekingen van verschil- particulière, subissent des interruptions de
lende duur; durée variable;
• werken die worden uitgevoerd door gespeciali- • les travaux effectués par des équipes
seerde ploegen voor het onderhoud en de her- spécialisées chargées de procéder à l'entretien
stelling van bedrijfsmaterieel. et à la réparation du matériel d'entreprise.
Bij ontstentenis van een vakbondsafvaardiging kan A défaut d'une délégation syndicale, la répartition
de spreiding bedoeld in lid 1 gebeuren volgens een visée à l'alinéa 1 e r s'effectue de commun accord
akkoord tussen de werkgever en de arbeider. entre l'employeur et l'ouvrier.
```

### pc124-cao-2005-12-22-working-time p-6a4a6acde2616fc0174c6872 (cited by lk-292aa63b-f3f3-44cf-910e-240daf39896e)

```text
Artikel 54. In akkoord met de arbeider en mits Article 54. Avec l'accord de l'ouvrier et moyennant
machtiging van het Paritair Comité voor het l'autorisation de la Commission paritaire de la
Bouwbedrijf, mag er afgeweken worden van de Construction, il peut être dérogé au repos
verplichte rust op zaterdag voor de arbeider die die obligatoire du samedi pour l'ouvrier au service de
dag ten dienste staat van het cliënteel in de la clientèle ce jour dans les entreprises de négoce
ondernemingen voor de handel in bouwmaterialen. de matériaux de construction.
CAO 22/12/2005 15 CCT 22/12/2005
Arbeidstijdorganisatie Organisation temps de travail
De aanvraag tôt machtiging moet worden La demande d'autorisation doit être introduite
ingediend bij de voorzitter van net Paritair Comité auprès du président de la Commission paritaire de
voor net Bouwbedrijf door toedoen van een la construction à l'intervention d'une organisation
werkgeversorganisatie die deze collectieve patronale signataire de cette convention collective
arbeidsovereenkomst heeft ondertekend of door de de travail ou directement par l'entreprise
betrokken ondememing rechtstreeks bij middel van intéressée, à l'aide d'un formulaire spécial.
een bijzonder formulier.
De werkman die op zaterdag wordt tewerkgesteld L'ouvrier occupé le samedi a droit à un repos
heeft recht op een inhaalrust waarvan de duur compensatoire d'une durée équivalente aux
gelijk is aan de op zaterdag gepresteerde uren die heures prestées le samedi octroyée un jour fixe
op een vaste dag in de loop van de volgende week dans le courant de la semaine suivante.
wordt toegekend.
```

### pc124-cao-2005-12-22-working-time p-13b09560f1ab1d8787bbded3 (context by lk-292aa63b-f3f3-44cf-910e-240daf39896e)

```text
Hoofdstuk 8 - Verlegging van de grenzen Chapitre 8 - Elargissement des limites de
van het begin en het einde van de arbeids- début et de fin de la journée de travail
dag
```

### pc124-cao-2005-12-22-working-time p-5e30c0204028d7a496562ce2 (context by lk-292aa63b-f3f3-44cf-910e-240daf39896e)

```text
§ 2 De termijn voor de bekendmaking in geval van § 2. Le délai d'avertissement en cas de
wijziging van uurregeling moet ook in het arbeids- changement d'horaire de travail doit également
reglement van de onderneming worden opgeno- être repris dans le règlement de travail de
men. Behoudens uitzonderlijke situaties bedraagt l'entreprise. Sauf situations exceptionnelles, le
de termijn voor de bekendmaking ten minste 24 délai d'avertissement est d'au moins 24 heures à
uren vooraf. l'avance.
Hoofdstuk 2 - Gewoon arbeidsregime Chapitre 2 - Régime normal de travail
8 uren perdag 8 heures par jour
```

### pc124-cao-2005-12-22-working-time p-5b4bec81a6f29b54a9e07fb5 (cited by lk-292aa63b-f3f3-44cf-910e-240daf39896e)

```text
Artikel 8. De normale wekelijkse arbeidsduur is Article 8. La durée hebdomadaire normale du
vastgesteld op 40 uren en is verdeeld over de travail est fixée à 40 heures et est répartie sur les
eerste vijf dagen van de week met verplichte rust cinq premiers jours de la semaine avec repos
op zaterdag en op zondag. obligatoire le samedi et le dimanche.
CAO 22/12/2005 CCT 22/12/2005
Arbeidstijdorganisatie Organisation temps de travail
Hoofdstuk 3 - 9 uren per dag Chapitre 3 - 9 heures par jour.
Uitvoering van artikel 7 van KB nr 213 Mise en œuvre de l'article 7 de l'arrêté
royal n° 213
```

### pc124-cao-2005-12-22-working-time p-ea9a12fc8486400494fa0966 (context by lk-292aa63b-f3f3-44cf-910e-240daf39896e)

```text
Artikel 9. Overeenkomstig artikel 7 van koninklijk Article 9. Conformément à l'article 7 de l'arrêté
besluit nr 213 van 26 september 1983 kan de da- royal n° 213 du 26 septembre 1983, la durée du
gelijkse arbeidsduur worden vastgesteld op 9 uren. travail peut être portée à 9 heures par jour.
```

### pc124-cao-2005-12-22-working-time p-f1b48c3367ead4ddac11371f (context by lk-292aa63b-f3f3-44cf-910e-240daf39896e)

```text
Artikel 57. De collectieve arbeidsovereenkomst Article 57. La convention collective de travail du 5
van 5 juli 2001 betreffende de organisatie van de juillet 2001 portant organisation du régime sectoriel
sectorale regeling van de flexibele arbeidsweek, de la semaine flexible, prolongée pour une durée
verlengd voor een jaar van 1 juli 2005 tôt 30 juni d'un an du 1 e r juillet 2005 au 30 juin 2006, par la
2006 door de collectieve arbeidsovereenkomst van convention collective de travail du 24 juin 2005 est
24 juni 2005, wordt opgeheven op de datum van abrogée à la date d'entrée en vigueur de la cette
inwerkingtreding van deze collectieve arbeidsover- convention collective de travail.
eenkomst.
Zij blijft evenwel van toepassing tijdens de geldig- Elle reste toutefois d'application pendant la durée
heidsduur tôt 31 december 2007 voor aile goedge- de validité jusqu'au 31 décembre 2007 pour toutes
keurde toetredingen die vôôr 2 december 2005 les adhésions approuvées qui ont été introduites
werden ingediend. avant le 2 décembre 2005.
Het verlengen van een toetredingsakte of collectie- La prolongation d'un acte ou d'une convention
ve toetredingsovereenkomst gebeurt overeenkom- collective d'adhésion s'effectue conformément aux
stig de bepalingen van deze collectieve arbeids- dispositions de cette convention collective de
overeenkomst. travail.
```

### pc124-cao-2005-12-22-working-time p-58aaff95c440fed03e42dc72 (cited by lk-292aa63b-f3f3-44cf-910e-240daf39896e)

```text
Artikel 58. Deze collectieve arbeidsovereenkomst Article 58. La présente convention collective de
treedt in werking op 1 januari 2006. Zij wordt travail entre en vigueur le 1 e ' janvier 2006. Elle est
gesloten voor een onbepaalde tijd. conclue pour une durée indéterminée.
Zij kan worden opgezegd door één der partijen met Elle peut être dénoncée par chacune des parties
een opzegtermijn van zes maanden betekend bij moyennant un préavis de six mois notifié par lettre
een ter post aangetekende brief gericht aan de recommandée adressée au Président de la
Voorzitter van het Paritair Comité voor het Commission paritaire de la construction.
Bouwbedrijf.
CAO 22/12/2005 17 CCT 22/12/2005
Arbeidstijdorganisatie Organisation temps de travail
PARITAIR COMITÉ VOOR HET BOUWBEDRIJF
COLLECTIEVE TOETREDINGSOVEREENKOMST TOT DE
SECTORALE REGELING VAN DE 10 UREN PER DAG1
2
Collectieve toetredingsovereenkomst van van
de onderneming
Deze toetredingsovereenkomst moet behoorlijk ingevuld, gedateerd en ondertekend, in
dubbel exemplaar (origineel en een door de werkgever voor eensluidend verkiaarde kopie),
voor goedkeuring door het Beperkt Comité van het Paritair Comité voor het Bouwbedrijf
worden verstuurd naar:
```

### pc124-cao-2005-12-22-working-time p-a0583a6602a169e2ac122523 (context by lk-292aa63b-f3f3-44cf-910e-240daf39896e)

```text
De Voorzitter van het Paritair Comité voor het Bouwbedrijf
Fonds voor Bestaanszekerheid van de Werklieden uit het Bouwbedrijf
Koningstraat 132 bus 1
1000 Brussel
```

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-cfa653571ac8d1b9138c018e (cited by lk-292aa63b-f3f3-44cf-910e-240daf39896e)

```text
72200 BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE
FEDERALE OVERHEIDSDIENST WERKGELEGENHEID, SERVICE PUBLIC FEDERAL EMPLOI,
ARBEID EN SOCIAAL OVERLEG TRAVAIL ET CONCERTATION SOCIALE
N. 2006 — 5091 [C − 2006/12428] F. 2006 — 5091 [C − 2006/12428]
24 SEPTEMBER 2006. — Koninklijk besluit waarbij algemeen 24 SEPTEMBRE 2006. — Arrêté royal rendant obligatoire la conven-
verbindend wordt verklaard de collectieve arbeidsovereenkomst tion collective de travail du 22 décembre 2005, conclue au sein de la
van 22 december 2005, gesloten in het Paritair Comité voor het Commission paritaire de la construction, relative à l’organisation
bouwbedrijf, betreffende de arbeidstijdorganisatie (1) du temps de travail (1)
ALBERT II, Koning der Belgen, ALBERT II, Roi des Belges,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet. A tous, présents et à venir, Salut.
Gelet op de wet van 5 december 1968 betreffende de collectieve Vu la loi du 5 décembre 1968 sur les conventions collectives de travail
arbeidsovereenkomsten en de paritaire comités, inzonderheid op et les commissions paritaires, notamment l’article 28;
```

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-b705527a45529e9b8f0c366d (context by lk-292aa63b-f3f3-44cf-910e-240daf39896e)

```text
artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf; Vu la demande de la Commission paritaire de la construction;
Op de voordracht van Onze Minister van Werk, Sur la proposition de Notre Ministre de l’Emploi,
Hebben Wij besloten en besluiten Wij : Nous avons arrêté et arrêtons :
```

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-9d7b8f1f72cfec6d4f68f80c (cited by lk-292aa63b-f3f3-44cf-910e-240daf39896e)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage Article 1er. Est rendue obligatoire la convention collective de travail
overgenomen collectieve arbeidsovereenkomst van 22 december 2005, du 22 décembre 2005, reprise en annexe, conclue au sein de la
gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de Commission paritaire de la construction, relative à l’organisation du
arbeidstijdorganisatie. temps de travail.
```

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-87feb53f60354fd0b4c92e82 (cited by lk-292aa63b-f3f3-44cf-910e-240daf39896e)

```text
Art. 2. Onze Minister van Werk is belast met de uitvoering van dit Art. 2. Notre Ministre de l’Emploi est chargé de l’exécution du
besluit. présent arrêté.
Gegeven te Brussel, 24 september 2006. Donné à Bruxelles, le 24 septembre 2006.
ALBERT ALBERT
Van Koningswege : Par le Roi :
De Minister van Werk, Le Ministre de l’Emploi,
P. VANVELTHOVEN P. VANVELTHOVEN
Nota’s Notes
(1) Verwijzing naar het Belgisch Staatsblad : (1) Référence au Moniteur belge :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969. Loi du 5 décembre 1968, Moniteur belge du 15 janvier 1969.
Bijlage Annexe
Paritair Comité voor het bouwbedrijf Commission paritaire de la construction
Collectieve arbeidsovereenkomst van 22 december 2005 Convention collective de travail du 22 décembre 2005
Arbeidstijdorganisatie (Overeenkomst geregistreerd Organisation du temps de travail (Convention enregistrée
op 23 februari 2006 onder het nummer 78810/CO/124) le 23 février 2006 sous le numéro 78810/CO/124)
HOOFDSTUK I. — Algemene beginselen CHAPITRE Ier. — Principes généraux
er
```

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-74f189313191ff89daab2d55 (context by lk-292aa63b-f3f3-44cf-910e-240daf39896e)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing op Article 1 . La présente convention collective de travail s’applique
de werkgevers en de arbeiders van de ondernemingen die onder de aux employeurs et aux ouvriers des entreprises qui ressortissent à la
bevoegdheid van het Paritair Comité voor het bouwbedrijf ressorteren. Commission paritaire de la construction.
Onder ″arbeiders″ wordt verstaan : de arbeiders en de arbeidsters. Par ″ouvriers″, on entend : les ouvriers et les ouvrières.
```

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-66a1e38918ef52bef0ce542a (context by lk-292aa63b-f3f3-44cf-910e-240daf39896e)

```text
Art. 57. De collectieve arbeidsovereenkomst van 5 juli 2001 betref- Art. 57. La convention collective de travail du 5 juillet 2001 portant
fende de organisatie van de sectorale regeling van de flexibele organisation du régime sectoriel de la semaine flexible, prolongée pour
arbeidsweek, verlengd voor een jaar van 1 juli 2005 tot 30 juni 2006 door une durée d’un an du 1er juillet 2005 au 30 juin 2006, par la convention
de collectieve arbeidsovereenkomst van 24 juni 2005, wordt opgeheven collective de travail du 24 juin 2005 est abrogée à la date d’entrée en
op de datum van inwerkingtreding van deze collectieve arbeidsover- vigueur de la présente convention collective de travail.
eenkomst.
Zij blijft evenwel van toepassing tijdens de geldigheidsduur tot Elle reste toutefois d’application pendant la durée de validité
31 december 2007 voor alle goedgekeurde toetredingen die vóór jusqu’au 31 décembre 2007 pour toutes les adhésions approuvées qui
2 december 2005 werden ingediend. ont été introduites avant le 2 décembre 2005.
Het verlengen van een toetredingsakte of collectieve toetredingsover- La prolongation d’un acte ou d’une convention collective d’adhésion
eenkomst gebeurt overeenkomstig de bepalingen van deze collectieve s’effectue conformément aux dispositions de cette convention collective
arbeidsovereenkomst. de travail.
```

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-5c09db3f4534820de13fceff (cited by lk-292aa63b-f3f3-44cf-910e-240daf39896e)

```text
Art. 58. Deze collectieve arbeidsovereenkomst treedt in werking op Art. 58. La présente convention collective de travail entre en vigueur
1 januari 2006. Zij wordt gesloten voor een onbepaalde tijd. le 1er janvier 2006. Elle est conclue pour une durée indéterminée.
Zij kan worden opgezegd door één van de partijen met een Elle peut être dénoncée par chacune des parties moyennant un
opzegtermijn van zes maanden betekend bij een ter post aangetekende préavis de six mois notifié par lettre recommandée adressée au
brief gericht aan de voorzitter van het Paritair Comité voor het président de la Commission paritaire de la construction.
bouwbedrijf.
Gezien om te worden gevoegd bij het koninklijk besluit van Vu pour être annexé à l’arrêté royal du 24 septembre 2006.
24 september 2006.
De Minister van Werk, Le Ministre de l’Emploi,
P. VANVELTHOVEN P. VANVELTHOVEN
72208 BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE
BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE 72209
72210 BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE
BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE 72211
Gezien om te worden gevoegd bij het koninklijk besluit van 24 september 2006.
De Minister van Werk,
P. VANVELTHOVEN
72212 BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE
BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE 72213
72214 BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE
```

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-3edf293105fda25cbf24b70d (context by lk-292aa63b-f3f3-44cf-910e-240daf39896e)

```text
BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE 72215
Gezien om te worden gevoegd bij het koninklijk besluit van 24 september 2006.
De Minister van Werk,
P. VANVELTHOVEN
72216 BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE
BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE 72217
72218 BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE
BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE 72219
Gezien om te worden gevoegd bij het koninklijk besluit van 24 september 2006.
De Minister van Werk,
P. VANVELTHOVEN
72220 BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE
BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE 72221
72222 BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE
BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE 72223
Gezien om te worden gevoegd bij het koninklijk besluit van 24 september 2006.
De Minister van Werk,
P. VANVELTHOVEN
72224 BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE
BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE 72225
```

### collective-agreements-act-1968 p-a7ce1092ff0d21bb87c13459 (context by lk-292aa63b-f3f3-44cf-910e-240daf39896e)

```text
Art. 30. Het beschikkend gedeelte van de algemeen verbindend verklaarde overeenkomst wordt als bijlage bij het koninklijk besluit tot algemeen verbindend verklaring in het Belgisch Staatsblad bekendgemaakt.
Wanneer de overeenkomst in een taal is gesteld, geschiedt de bekendmaking ervan evenwel in het Nederlands en in het Frans.
```

### collective-agreements-act-1968 p-577d811dd337a771f8867700 (cited by lk-292aa63b-f3f3-44cf-910e-240daf39896e)

```text
Art. 31. De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald.
```

### collective-agreements-act-1968 p-0bdd4ed71d11f396d4bbc92d (cited by lk-292aa63b-f3f3-44cf-910e-240daf39896e)

```text
Art. 32. Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken.
```

### collective-agreements-act-1968 p-6f9801d9ef90a1d85a94b6e4 (context by lk-292aa63b-f3f3-44cf-910e-240daf39896e)

```text
Art. 33. Het koninklijk besluit tot algemeen verbindend verklaring van een overeenkomst voor bepaalde tijd houdt op uitwerking te hebben bij het verstrijken van die tijd.
Wanneer een overeenkomst voor onbepaalde tijd of voor bepaalde tijd met verlengingsbeding regelmatig wordt opgezegd, heft de Koning het besluit tot algemeen verbindend verklaring op met ingang van de datum waarop de overeenkomst een einde neemt.
```

### pc124-cao-2009-10-08-working-time-amendment p-cbb77b635638f7e296100605 (context by lk-292aa63b-f3f3-44cf-910e-240daf39896e)

```text
Artikel 2. Deze overeenkomst heeft tôt doel de CAO Article 2. La présente convention a pour objet de
van 22 december 2005 betreffende de modifier la CCT du 22 décembre 2005 relative à
arbeidstijdorganisatie te wijzigen. l'organisation du temps de travail.
```

### pc124-cao-2009-10-08-working-time-amendment p-185983b95ce1a685f9468f56 (cited by lk-292aa63b-f3f3-44cf-910e-240daf39896e)

```text
Artikel 3. Artikel 54 van de voormelde CAO van 22 Article 3. L'article 54 de la CCT du 22 décembre
december 2005 wordt door volgende bepaling 2005 précitée est remplacé par la disposition
vervangen: suivante:
"Artikel 54. In akkoord met de arbeider en mits "Article 54. Avec l'accord de l'ouvrier et moyennant
machtiging van het Paritair Comité voor het l'autorisation de la Commission paritaire de la
Bouwbedrijf, mag er afgeweken worden van de Construction, il peut être dérogé au repos obligatoire
verplichte rust op zaterdag voor de arbeider die die du samedi pour l'ouvrier au service de la clientèle ce
dag ten dienste staat van het cliënteel in de jour dans les entreprises de négoce de matériaux de
ondernemingen voor de handel in bouwmaterialen. construction.
De aanvraag tôt machtiging moet worden ingediend La demande d'autorisation doit être introduite auprès
bij de voorzitter van het Paritair Comité voor het du président de la Commission paritaire de la
Bouwbedrijf door toedoen van een werkgeversorga- construction à l'intervention d'une organisation
nisatie die deze collectieve arbeidsovereenkomst patronale signataire de cette convention collective
heeft ondertekend of door de betrokken onderne- de travail ou directement par l'entreprise intéressée,
ming rechtstreeks bij middel van een bijzonder à l'aide d'un formulaire spécial.
formulier.
De werkman die op zaterdag wordt tewerkgesteld L'ouvrier occupé le samedi a droit à un repos
heeft recht op een inhaairust waarvan de duur gelijk compensatoire d'une durée équivalente aux heures
is aan de op zaterdag gepresteerde uren. De prestées le samedi. Ce repos compensatoire d'une
inhaairust van gelijke duur wordt toegekend hetzij op durée équivalente est octroyé soit un jour fixe dans
```

### pc124-cao-2009-10-08-working-time-amendment p-dcbce402e73e173f235012f8 (context by lk-292aa63b-f3f3-44cf-910e-240daf39896e)

```text
een vaste dag in de loop van de volgende week, le courant de la semaine suivante soit, par tranches
hetzij, per schijf van 8 uur, in voile dagen op een de 8 heures, sous forme de journées complètes un
maandag." lundi."
```

### pc124-working-time-cao-binding-2010-06-13 p-23b8e09ba284f61f6ec9d16d (context by lk-292aa63b-f3f3-44cf-910e-240daf39896e)

```text
Art. 3. Artikel 54 van de voormelde collectieve arbeidsovereenkomst van 22 december 2005 wordt door volgende bepaling vervangen :
"Art. 54. In akkoord met de arbeider en mits machtiging van het Paritair Comité voor het bouwbedrijf, mag er afgeweken worden van de verplichte rust op zaterdag voor de arbeider die die dag ten dienste staat van het cliënteel in de ondernemingen voor de handel in bouwmaterialen.
De aanvraag tot machtiging moet worden ingediend bij de voorzitter van het Paritair Comité voor het bouwbedrijf door toedoen van een werkgeversorganisatie die deze collectieve arbeidsovereenkomst heeft ondertekend of door de betrokken onderneming rechtstreeks bij middel van een bijzonder formulier.
De werkman die op zaterdag wordt tewerkgesteld heeft recht op een inhaalrust waarvan de duur gelijk is aan de op zaterdag gepresteerde uren. De inhaalrust van gelijke duur wordt toegekend hetzij op een vaste dag in de loop van de volgende week, hetzij, per schijf van 8 uur, in volle dagen op een maandag.".
```

### pc124-working-time-cao-binding-2010-06-13 p-322805a475836fc11b80d51f (cited by lk-292aa63b-f3f3-44cf-910e-240daf39896e)

```text
Art. 4. Deze overeenkomst treedt in werking op 1 oktober 2009. Zij heeft dezelfde geldigheidsduur en dezelfde opzeggingsmodaliteiten als de collectieve arbeidsovereenkomst die zij wijzigt.
Gezien om te worden gevoegd bij het koninklijk besluit van 13 juni 2010.
De Vice-Eerste Minister en Minister van Werk en Gelijke Kansen, belast met het Migratie- en asielbeleid,
Mevr. J. MILQUET
```

### pc124-working-time-cao-binding-2010-06-13 p-737de68523fec37119a5d17e (context by lk-292aa63b-f3f3-44cf-910e-240daf39896e)

```text
Links :
https://www.ejustice.just.fgov.be/cgi/article.pl?language=nl&sum_date=2010-08-20&lg_txt=n&numac_search=2010202987 Link kopiëren
Beeld van het Belgisch Staatsblad (pdf) van 20 augustus 2010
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

### overtime-withholding-royal-decree-2026-07-22 p-056780904c0878de4286d6ae (context by lk-3f95a6e5-1b6a-4307-aeb2-a4a37adf6401, lk-686c4323-4652-483d-8367-9b17a6aac0be)

```text
Art. 2. In artikel 954/2 van hetzelfde besluit, ingevoegd bij het koninklijk besluit van 16 september 2024, worden de volgende wijzigingen aangebracht:
a) in het eerste lid worden de woorden "de in dit artikel bedoelde" vervangen door de woorden "de in deze paragraaf bedoelde";
b) in het tweede lid, inleidende zin, worden in de Franse tekst de woorden "ou incluent dans le contrat commercial" vervangen door de woorden "ou incluent des dispositions dans le contrat commercial", worden in de Franse tekst de woorden "les modalités d'application de la dispense de versement du précompte professionnel visée à l'alinéa 1er sont fixées et à la manière dont la preuve doit être apportée" vervangen door de woorden "les modalités d'application de la dispense de versement du précompte professionnel visée à l'alinéa 1er et la manière dont la preuve doit être apportée" en worden in de Franse tekst de woorden "Cet accord comporte" vervangen door de woorden "Ce contrat comporte";
c) in het tweede lid, eerste streepje, wordt in de Franse tekst de woorden "dans lequel il est confirmé" vervangen door de woorden "dans laquelle il est confirmé";
d) in het derde lid, worden in de Franse tekst de woorden "les dispositions du cadre procédural visé à l'alinéa 2 qui sont inclus dans le contrat visé à l'alinéa 2" vervangen door de woorden "les dispositions du cadre procédural visé à l'alinéa 2 qui sont reprises dans le contrat visé à l'alinéa 2";
e) het artikel waarvan de bestaande tekst paragraaf 1 zal vormen, wordt aangevuld met een paragraaf 2, luidende:
" § 2. Een onderneming die erkend is voor uitzendarbeid, die één of meerdere uitzendkrachten ter beschikking stelt aan een in artikel 27513, § 1, enig lid, eerste streepje, van het Wetboek van de inkomstenbelastingen 1992 bedoelde werkgever, toont voor de prestatie die door deze uitzendkrachten wordt geleverd aan, dat zij het akkoord hebben verkregen van deze werkgever die de uitzendkrachten tewerkstelt om de in artikel 27513 van hetzelfde Wetboek bedoelde vrijstelling van doorstorting van bedrijfsvoorheffing toe te passen wanneer aan de in deze paragraaf bedoelde voorwaarden wordt voldaan.
De in het eerste lid bedoelde onderneming die erkend is voor uitzendarbeid en de in artikel 27513, § 1, enig lid, eerste streepje, van hetzelfde Wetboek bedoelde werkgever die de uitzendkracht van deze voormelde onderneming tewerkstelt, sluiten op schriftelijke wijze een overeenkomst, of nemen bepalingen op in de commerciële overeenkomst die beide partijen met elkaar sluiten, waarin het procedureel kader wordt vastgelegd dat voorziet op welke wijze de in het eerste lid bedoelde vrijstelling van doorstorting van bedrijfsvoorheffing wordt toegepast en op welke wijze het bewijs wordt geleverd dat aan alle toepassingsvoorwaarden van deze vrijstelling wordt voldaan. Deze overeenkomst omvat ten minste de volgende bepalingen:
- er wordt overeengekomen dat de in het eerste lid bedoelde onderneming die erkend is voor uitzendarbeid de in het eerste lid bedoelde vrijstelling van doorstorting van bedrijfsvoorheffing enkel kan toepassen voor zover het prestaties betreft waarvoor de in het eerste lid bedoelde werkgever die de uitzendkracht tewerkstelt, na de uitvoering van de prestatie, een verklaring heeft opgemaakt waaruit ondubbelzinnig blijkt dat de uitzendkracht voor die prestatie daadwerkelijk als gelegenheidsarbeider in de fruit- of groenteteelt werd tewerkgesteld en waarin wordt bevestigd dat deze werkgever in de mogelijkheid is om het bewijs daarvan te leveren;
- de wijze wordt vastgelegd waarop de in het eerste lid bedoelde onderneming die erkend is voor uitzendarbeid schriftelijk en ondubbelzinnig aan de fiscale administratie het bestaan en het tijdstip kan aantonen van de in het eerste streepje bedoelde verklaring;
- er wordt overeengekomen dat de medewerking wordt gegarandeerd door de in het eerste lid bedoelde werkgever aan de in het eerste lid bedoelde onderneming die erkend is voor uitzendarbeid voor het leveren van het bewijs, in het bijzonder in het geval dat de fiscale administratie aan de in het eerste lid bedoelde onderneming die erkend is voor uitzendarbeid vraagt het bewijs te leveren dat de uitzendkracht daadwerkelijk werd tewerkgesteld voor de in het eerste lid bedoelde prestatie als gelegenheidsarbeider in de fruit- of groenteteelt;
- de aansprakelijkheid wordt vastgelegd van de in het eerste lid bedoelde werkgever die de uitzendkracht tewerkstelt ten aanzien van de in het eerste lid bedoelde onderneming die erkend is voor uitzendarbeid voor de schade die wordt geleden door deze voormelde onderneming in het geval de voormelde werkgever foutief heeft verklaard dat de uitzendkracht werd tewerkgesteld zoals bedoeld in het eerste streepje.
Indien de administratie vaststelt dat de bepalingen van het in het tweede lid bedoelde procedurele kader die in de tweede lid bedoelde overeenkomst zijn opgenomen, niet daadwerkelijk worden toegepast, wordt het in het eerste lid bedoelde akkoord geacht niet te zijn verkregen.
In afwijking van het eerste lid kan de onderneming die erkend is voor uitzendarbeid voor de prestaties die tussen 1 januari 2026 en 31 oktober 2026 worden geleverd, het akkoord retroactief verkrijgen tot uiterlijk 31 oktober 2026.".
```

### overtime-withholding-royal-decree-2026-07-22 p-04d36f9705bd1ab1fca0244d (cited by lk-3f95a6e5-1b6a-4307-aeb2-a4a37adf6401, lk-686c4323-4652-483d-8367-9b17a6aac0be)

```text
Art. 3. In de bijlage IIIbis van hetzelfde besluit, vervangen bij het koninklijk besluit van 31 juli 2009 en laatstelijk gewijzigd bij het koninklijk besluit van 20 december 2024, worden de volgende wijzigingen aangebracht:
a) in de code 44 worden de woorden "eerste 130 uren" vervangen door "eerste 180 uren";
b) in de code 45 worden de woorden "eerste 130 uren" vervangen door "eerste 180 uren";
c) de code 51 wordt opgeheven;
d) de code 52 wordt opgeheven;
e) in de code 55 worden de woorden "Art. 2751, vierde lid, tweede streepje, en negende lid, WIB 92" vervangen door de woorden "Art. 2751, vierde lid, tweede streepje, en achtste lid, WIB 92";
f) de code 58 wordt opgeheven;
g) de code 59 wordt opgeheven;
h) de code 76 wordt ingetrokken;
i) tussen de code 77 en de code 80 wordt een code 78 ingevoegd, luidende:
"78 gelegenheidsarbeid fruit- en groenteteelt (art. 27513, WIB 92)";
j) in de code 82 worden de woorden "Art. 2751, vierde lid, eerste streepje en achtste lid, tweede streepje, WIB 92" vervangen door de woorden "Art. 2751, vierde lid, eerste streepje en zevende lid, WIB 92" en wordt het woord "spoorwerkwerken" vervangen door het woord "spoorwegwerken";
k) in de code 83 worden de woorden "Art. 2751, vierde lid, tweede streepje en achtste lid, tweede streepje, WIB 92" vervangen door de woorden "Art. 2751, vierde lid, tweede streepje en zevende lid, WIB 92" en wordt het woord "spoorwerkwerken" vervangen door het woord "spoorwegwerken";
l) de "bijzondere regels met betrekking tot de toepassing van de codes voor overwerk" worden vervangen als volgt:
"Bijzondere regels met betrekking tot de toepassing van de codes voor overwerk
De in artikel 2751, tweede lid, van het Wetboek van de inkomstenbelastingen 1992 bedoelde werkgever kan in geval van overwerk gepresteerd door zijn werknemer de toepassing van de in artikel 2751 van hetzelfde Wetboek bedoelde vrijstelling van doorstorting van bedrijfsvoorheffing enkel vragen door middel van:
- de overlegging van een in artikel 952, § 3, bedoelde aangifte met vermelding van de code '55' wanneer deze werkgever in hetzelfde jaar voor dezelfde werknemer reeds de toepassing heeft gevraagd van de vrijstelling van doorstorting van bedrijfsvoorheffing voor de eerste 180 uren aan overwerk door middel van de overlegging van een in artikel 952, § 3, bedoelde aangifte met vermelding van de code '44';
- de overlegging van een in artikel 952, § 3, bedoelde aangifte met vermelding van de code '82' of '83', indien deze werkgever in hetzelfde jaar voor dezelfde werknemer nog geen toepassing heeft gevraagd van de vrijstelling van doorstorting van bedrijfsvoorheffing voor overwerk door middel van de overlegging van een in artikel 952, § 3, bedoelde aangifte met vermelding van de code '44', '45', of '55'.
Indien de in artikel 2751, tweede lid, van hetzelfde Wetboek bedoelde werkgever een in artikel 952, § 3, bedoelde aangifte heeft overgelegd met vermelding van de code '51' die betrekking heeft op overwerk dat in de loop van het kalenderjaar 2026 werd gepresteerd, dan wordt de op de aangifte vermelde code '51' van rechtswege omgezet in code `44'.
Indien de in artikel 2751, tweede lid, van hetzelfde Wetboek bedoelde werkgever een in artikel 952, § 3, bedoelde aangifte heeft overgelegd met vermelding van de code '52' die betrekking heeft op overwerk dat in de loop van het kalenderjaar 2026 werd gepresteerd, dan wordt de op de aangifte vermelde code '52' van rechtswege omgezet in code `45'.
```

### overtime-withholding-royal-decree-2026-07-22 p-44c09e65fd94fa4aac29182f (context by lk-3f95a6e5-1b6a-4307-aeb2-a4a37adf6401, lk-686c4323-4652-483d-8367-9b17a6aac0be)

```text
Indien de in artikel 2751, tweede lid, van hetzelfde Wetboek bedoelde werkgever één of meerdere in artikel 952, § 3, bedoelde aangiften heeft overgelegd met vermelding van de codes `44' of '55' die betrekking hebben op het overwerk dat in de loop van het kalenderjaar 2026 werd gepresteerd, dan wordt het bedrag van de vrijstelling evenals het bedrag van de belastbare grondslag waarop die vrijstelling betrekking heeft, dat verbonden is met de eerste 180 gepresteerde overuren, van rechtswege geacht te zijn aangegeven met een aangifte waarop code `44' wordt vermeld.".
```

### withholding-exemption-amendment-royal-decree-2024-12-20 p-937f57b53049c12c6c380756 (context by lk-3f95a6e5-1b6a-4307-aeb2-a4a37adf6401)

```text
Artikel 1. In artikel 952, van het KB/WIB 92, ingevoegd bij het koninklijk besluit van 22 augustus 2006 en laatstelijk gewijzigd bij het koninklijk besluit van 9 april 2024 worden de volgende wijzigingen aangebracht:
a) in paragraaf 1, derde lid, 5°, wordt de bepaling onder a) vervangen als volgt:
"a) de in artikel 2755, § 1 of § 1/1, van hetzelfde Wetboek, beoogde ondernemingen waarin ploegenarbeid wordt verricht;";
b) in paragraaf 1, derde lid, 5°, wordt de bepaling onder c) vervangen als volgt:
"c) de in artikel 2755, § 3 of § 3/1, van hetzelfde Wetboek, beoogde ondernemingen waarin ploegenarbeid wordt verricht in een volcontinu arbeidssysteem;";
c) in paragraaf 1, derde lid, wordt een bepaling onder 9° /1 ingevoegd, luidende:
"9° /1 de in artikel 2759/1 van hetzelfde Wetboek beoogde werkgevers die getroffen werden door de in artikel 957 bedoelde natuurramp;";
d) in paragraaf 3, enig lid, b), wordt een bepaling onder 4° /2 ingevoegd, luidende:
"4° /2 voor de in paragraaf 1, derde lid, 9° /1, bedoelde schuldenaars: de door de werkgever voor die periode betaalde of toegekende belastbare bezoldigingen die voldoen aan de voorwaarden van artikel 2759/1, § 2, van hetzelfde Wetboek;";
e) in paragraaf 3, enig lid, c), 7°, wordt de inleidende zin vervangen als volgt:
"7° voor de in § 1, derde lid, 5°, a), bedoelde schuldenaars: een negatief bedrag gelijk aan het laagste van de volgende twee bedragen dat in voorkomend geval vervolgens wordt verminderd overeenkomstig artikel 2755, § 1/1, vierde lid, van hetzelfde Wetboek:";
f) in paragraaf 3, enig lid, c), 7° /2, wordt de inleidende zin vervangen als volgt:
"7° /2 voor de in § 1, derde lid, 5°, c), bedoelde schuldenaars: een negatief bedrag gelijk aan het laagste van de volgende twee bedragen dat in voorkomend geval vervolgens wordt verminderd overeenkomstig artikel 2755, § 1/1, vierde lid, van hetzelfde Wetboek:";
g) in paragraaf 3, enig lid, c), wordt een bepaling onder 10° /1 ingevoegd, luidende:
"10° /1 voor de in paragraaf 1, derde lid, 9° /1 bedoelde schuldenaars: een negatief bedrag gelijk aan 30 pct. van de ingehouden bedrijfsvoorheffing op de belastbare bezoldigingen, in de mate dat het totale bedrag aan vrijstelling van doorstorting van bedrijfsvoorheffing, die krachtens artikel 2759/1, § 3, van hetzelfde Wetboek per werkgever en per natuurramp wordt toegestaan, niet overschreden wordt;".
```

### withholding-exemption-amendment-royal-decree-2024-12-20 p-2a18768ecc7480fcd23b5f2e (cited by lk-3f95a6e5-1b6a-4307-aeb2-a4a37adf6401)

```text
Art. 2. In bijlage IIIbis, van hetzelfde besluit, ingevoegd bij het koninklijk besluit van 22 augustus 2006 en laatstelijk gewijzigd bij het koninklijk besluit van 9 april 2024 worden de volgende wijzigingen aangebracht:
a) de code "44 overuren (Art. 2751, 4de lid, 2de streepje, en 6de lid, WIB 92)" wordt vervangen door de code "44 overwerk - eerste 130 uren - 50 of 100 pct. overwerktoeslag (Art. 2751, vierde lid, tweede streepje, en zesde lid, WIB 92)";
b) de code "45 overuren (Art. 2751, 4de lid, 1ste streepje, en 6de lid, WIB 92)" wordt vervangen door de code "45 overwerk - eerste 130 uren - 20 pct. overwerktoeslag (Art. 2751, vierde lid, eerste streepje, en zesde lid, WIB 92)";
c) de code "51 overuren (Art. 2751, 4de lid, 2de streepje, en 8e lid, WIB 92)" wordt vervangen door de code "51 overwerk - werk in onroerende staat - 50 of 100 pct. overwerktoeslag (Art. 2751, vierde lid, tweede streepje en achtste lid, eerste streepje, WIB 92)";
d) de code "52 overuren (Art. 2751, 4de lid, 1ste streepje, en 8e lid, WIB 92)" wordt vervangen door de code "52 overwerk - werk in onroerende staat - 20 pct. overwerktoeslag (Art. 2751, vierde lid, eerste streepje en achtste lid, eerste streepje, WIB 92)";
e) de code "55 horeca (Art. 2751, 4de lid, 2de streepje, en 9e lid, WIB 92)" wordt vervangen door de code "55 overwerk - hotelbedrijf - 50 of 100 pct. overwerktoeslag (Art. 2751, vierde lid, tweede streepje, en negende lid, WIB 92)";
f) de code "58 overuren (Art. 2751, 4de lid, 2de streepje, en 7de lid, WIB 92)" wordt vervangen door de code "58 overwerk - optrekking tot 180 uren - 50 of 100 pct. overwerktoeslag (Art. 2751, vierde lid, tweede streepje, en zevende lid, WIB 92)";
g) de code "59 overuren (Art. 2751, 4de lid, 1e streepje, en 7de lid, WIB 92)" wordt vervangen door de code "59 overwerk - optrekking tot 180 uren - 20 pct. overwerktoeslag (Art. 2751, vierde lid, eerste streepje, en zevende lid, WIB 92)";
h) de code "77 werkgevers die schade hebben geleden ten gevolge van een natuurramp (Art. 2759/1, § 2, WIB 92)" wordt ingevoegd tussen de code "76 gelegenheidsarbeid fruit- en groenteteelt (art. 27513, WIB 92)" en de code "80 steunzone - niet behoud van arbeidsplaats gedurende de minimale behoudsduur (Art. 2758, § 1, zesde lid, WIB 92)";
i) de code "82 overwerk - wegen- of spoorwerkwerken - 20 pct. overwerktoeslag (Art. 2751, vierde lid, eerste streepje en achtste lid, tweede streepje, WIB 92)" en de code "83 overwerk - wegen- of spoorwerkwerken - 50 of 100 pct. overwerktoeslag (Art. 2751, vierde lid, tweede streepje en achtste lid, tweede streepje, WIB 92)" worden ingevoegd tussen de code "81 steunzone (Art. 2758, § 1, eerste lid, WIB 92)" en de code "90 steunzone - niet behoud van arbeidsplaats gedurende de minimale behoudsduur (Art. 2759, § 1, zesde lid, WIB 92)";
j) de bijlage wordt aangevuld als volgt:
"Bijzondere regels met betrekking tot de toepassing van de codes voor overwerk
De in artikel 2751, tweede lid, van het Wetboek van de inkomstenbelastingen 1992 bedoelde werkgever kan in geval van overwerk gepresteerd door zijn werknemer de toepassing van de in artikel 2751 van hetzelfde Wetboek bedoelde vrijstelling van doorstorting van bedrijfsvoorheffing enkel vragen door middel van:
- de overlegging van een in artikel 952, § 3, bedoelde aangifte met vermelding van de code '51', '52', '55', '58' of '59', wanneer deze werkgever in hetzelfde jaar voor dezelfde werknemer reeds de toepassing heeft gevraagd van de vrijstelling van doorstorting van bedrijfsvoorheffing voor de eerste 130 uren aan overwerk door middel van de overlegging van een in artikel 952, § 3, bedoelde aangifte met vermelding van de code '44' of '45';
- de overlegging van een in artikel 952, § 3, bedoelde aangifte met vermelding van de code '82' of '83', indien deze werkgever in hetzelfde jaar voor dezelfde werknemer nog geen toepassing heeft gevraagd van de vrijstelling van doorstorting van bedrijfsvoorheffing voor overwerk door middel van de overlegging van een in artikel 952, § 3, bedoelde aangifte met vermelding van de code '44', '45', '51', '52', '55', '58' of '59'.".
```

### withholding-exemption-amendment-royal-decree-2024-12-20 p-b3345a16e9a0b9bd58730c9c (context by lk-3f95a6e5-1b6a-4307-aeb2-a4a37adf6401)

```text
Art. 3. In bijlage IIIter, van hetzelfde besluit, ingevoegd bij het koninklijk besluit van 22 augustus 2006 en laatstelijk gewijzigd bij het koninklijk besluit van 9 april 2024, wordt een bepaling onder VIII/1 ingevoegd, luidende:
"VIII/1. De in artikel 952, § 1, derde lid, 9° /1, bedoelde schuldenaars:
Deze schuldenaars moeten een nominatieve lijst ter beschikking van de administratie houden met daarin voor elke werknemer aan wie een bezoldiging wordt betaald of toegekend waarvan de ingehouden bedrijfsvoorheffing op grond van artikel 2759/1 van het Wetboek van de inkomstenbelastingen 1992 gedeeltelijk niet aan de Schatkist wordt doorgestort:
- de volledige identiteit;
- het nationaal nummer;
- de in de arbeidsovereenkomst voorziene plaats van tewerkstelling;
- de plaats waar de prestaties daadwerkelijk werden geleverd, indien deze afwijkt van de in de arbeidsovereenkomst voorziene plaats van tewerkstelling;
- het bedrag van de in aanmerking komende betaalde of toegekende bezoldigingen;
- het bedrag van de op die bezoldigingen ingehouden bedrijfsvoorheffing;
- in voorkomend geval, het bedrag van de bedrijfsvoorheffing dat aanvullend wordt ingehouden bovenop de bedrijfsvoorheffing die reglementair minimaal op deze bezoldigingen verschuldigd is.".
```

### overtime-withholding-royal-decree-2026-07-22 p-4db185bab5149d44f46b82c4 (context by lk-3f95a6e5-1b6a-4307-aeb2-a4a37adf6401, lk-686c4323-4652-483d-8367-9b17a6aac0be)

```text
Art. 4. In de bijlage IIIter van hetzelfde besluit, ingevoegd bij het koninklijk besluit van 22 augustus 2006 en laatstelijk gewijzigd bij het koninklijk besluit van 20 december 2024, worden de volgende wijzigingen aangebracht:
a) het punt XII wordt ingetrokken;
b) het punt XII wordt hersteld als volgt:
"XII. De in artikel 952, § 1, derde lid, 13°, bedoelde schuldenaars:
Deze schuldenaars moeten de volgende documenten ter beschikking houden van de administratie:
1° documenten die aantonen dat ofwel:
- de werkgever ressorteert onder het paritair comité voor het tuinbouwbedrijf en zich in hoofdzaak bezighoudt met fruitteelt of groenteteelt;
- de werkgever erkend is voor uitzendarbeid en overeenkomstig artikel 954/2, § 2, een akkoord heeft gesloten met elke in het eerste streepje bedoelde werkgever waarbij de uitzendkrachten als gelegenheidsarbeider in de fruit- of groenteteelt zijn tewerkgesteld;
2° een nominatieve lijst met daarin per maand voor elke gelegenheidsarbeider:
- de volledige identiteit van de gelegenheidsarbeider alsmede, naar gelang het geval, zijn nationaal nummer of bis-identificatienummer toegekend door de Kruispuntbank van de sociale zekerheid;
- het bedrag van de aan de gelegenheidsarbeider betaalde of toegekende bruto belastbare bezoldigingen;
- het bedrag van de op die bezoldigingen ingehouden bedrijfsvoorheffing;
- het totaal aantal uren gepresteerd als gelegenheidsarbeider in de fruit- of groenteteelt waarvoor in de betrokken maand voor het eerst bezoldigingen worden betaald of toegekend;
- indien de gelegenheidsarbeider een uitzendkracht is, de naam van elke werkgever waarbij de prestaties als gelegenheidsarbeider in de fruit- of groenteteelt werd geleverd.".
```

### overtime-withholding-royal-decree-2026-07-22 p-f8057eeefdf33518ea44b49c (cited by lk-3f95a6e5-1b6a-4307-aeb2-a4a37adf6401, lk-686c4323-4652-483d-8367-9b17a6aac0be)

```text
Art. 5. Dit besluit treedt in werking op de datum van de bekendmaking ervan in het Belgisch Staatsblad en is van toepassing op de bezoldigingen die vanaf 1 januari 2026 worden betaald of toegekend.
```

### overtime-withholding-royal-decree-2026-07-22 p-d4e1fb73e1584bd41554b6e5 (context by lk-3f95a6e5-1b6a-4307-aeb2-a4a37adf6401, lk-686c4323-4652-483d-8367-9b17a6aac0be)

```text
Art. 6. De minister die bevoegd is voor Financiën is belast met de uitvoering van dit besluit.
```

### income-tax-code-art-289ter-1-income-2026 p-1a0398a7103f4a848e1a2c56 (cited by lk-4d53400f-1ff3-4224-b91c-e31202ee1f29)

```text
Art. 289ter/1, tweede lid, tweede streepje, en derde lid, is van toepassing vanaf aanslagjaar 2027 (art. 96, 2° en 4°, en 97, 1ste lid, W 15.07.2026 - B.S. 29.07.2026; Numac: 2026005724)
[geïndexeerde bedragen - inkomsten 2026 - Automatische indexering - aanslagjaar 2027​​]
Er wordt een belastingkrediet verleend aan rijksinwoners en niet-inwoners voor wie de belasting overeenkomstig artikel 243/1 of 244 wordt berekend met lage lonen die onderworpen zijn:
- ofwel aan de regelingen bedoeld in artikel 21, § 1, 1° tot 3° en 5°, van de wet van 29 juni 1981 houdende de algemene beginselen van de sociale zekerheid voor werknemers,
- ofwel aan de regelingen bedoeld in artikel 1, 1° tot 3°, van de besluitwet van 7 februari 1945 betreffende de maatschappelijke veiligheid van de zeelieden ter koopvaardij.
Het belastingkrediet is gelijk aan:
- 33,14 % van het bedrag van het luik A van de vermindering van de persoonlijke bijdragen van sociale zekerheid op de tijdens het belastbaar tijdperk verkregen bezoldigingen die daadwerkelijk is verleend met toepassing van artikel 2, § 1/1, van de wet van 20 december 1999 tot toekenning van een werkbonus aan werknemers met lage lonen en van andere verminderingen van de persoonlijke bijdragen van sociale zekerheid; en
- 63 % van het bedrag van het luik B van de vermindering van de persoonlijke bijdragen van sociale zekerheid op de tijdens het belastbaar tijdperk verkregen bezoldigingen die daadwerkelijk is verleend met toepassing van artikel 2, § 1/2 van de voormelde wet van 20 december 1999.
Het belastingkrediet mag per belastbaar tijdperk niet meer bedragen dan 2.000 euro (geïndexeerd bedrag). De bepalingen van artikel 174/1 en 178, § 3, eerste lid, 2°, zijn van toepassing op dit bedrag.
```

### personal-income-tax-reform-act-2026-07-15 p-b66657c7c6c251484b74ca46 (context by lk-4d53400f-1ff3-4224-b91c-e31202ee1f29)

```text
Artikel 94 treedt in werking op 1 januari 2028 en is van toepassing op de bijdragejaren die vanaf die datum aanvangen.
TITEL 16. - FISCALE WERKBONUS
```

### personal-income-tax-reform-act-2026-07-15 p-fa3fb45a8c3744853caf3d1b (cited by lk-4d53400f-1ff3-4224-b91c-e31202ee1f29)

```text
Art. 96. In artikel 289ter/1, van het Wetboek van de inkomstenbelastingen 1992, ingevoegd bij de wet van 19 juni 2011 en laatstelijk gewijzigd bij de programmawet van 22 december 2023, worden de volgende wijzigingen aangebracht:
1° in het tweede lid wordt in de bepaling onder het eerste streepje het percentage "33,14 pct." vervangen door het percentage "35 pct.";
2° in het tweede lid wordt in de bepaling onder het tweede streepje het percentage "52,54 pct." vervangen door het percentage "63 pct.";
3° in het tweede lid wordt in de bepaling onder het tweede streepje het percentage "63 pct." vervangen door het percentage "72 pct.";
4° in het derde lid wordt het bedrag "765 euro" vervangen door het bedrag "970 euro".
```

### personal-income-tax-reform-act-2026-07-15 p-7859d7db058d7e63c7598e94 (cited by lk-4d53400f-1ff3-4224-b91c-e31202ee1f29)

```text
Art. 97. Artikel 96, 2° en 4°, is van toepassing vanaf aanslagjaar 2027.
```

### personal-income-tax-reform-act-2026-07-15 p-c486a94a1427985de9fc7365 (cited by lk-4d53400f-1ff3-4224-b91c-e31202ee1f29)

```text
Artikel 96, 1° en 3°, treedt in werking op 31 december 2027 en is van toepassing vanaf aanslagjaar 2029.
TITEL 17. - CORRECTIE VAN DE BEREKENINGSGRONDSLAG VAN DE AANVULLENDE GEMEENTEBELASTING
```

### personal-income-tax-reform-act-2026-07-15 p-c708f3fc23bfc785426a8d62 (context by lk-4d53400f-1ff3-4224-b91c-e31202ee1f29)

```text
Art. 98. In artikel 245, eerste lid, 2°, van hetzelfde Wetboek, vervangen bij de wet van 8 mei 2014, worden de woorden "artikel 466" vervangen door de woorden "artikel 466, eerste lid".
```

### personal-income-tax-reform-act-2026-07-15 p-7fdd67ac7c15bfe6f32e0c53 (context by lk-4d53400f-1ff3-4224-b91c-e31202ee1f29)

```text
Art. 94. In artikel 125, 2°, van dezelfde wet, worden de woorden "die deel uitmaken van een gezin waarin zij zelf noch hun echtgenoot, op 1 januari van het jaar waarvoor de bijdrage wordt geheven, benevens de beroepsactiviteit als zelfstandige, gewoonlijk en hoofdzakelijk" vervangen door de woorden "die op 1 januari van het jaar waarvoor de bijdrage wordt geheven, benevens de beroepsactiviteit als zelfstandige, niet gewoonlijk en hoofdzakelijk" en worden de woorden "de personen die deel uitmaken van een gezin waarvan de leden, op 1 januari van het bijdragejaar, enkel pensioenen genieten" vervangen door de woorden "die op 1 januari van het bijdragejaar enkel pensioenen genieten".
```

### personal-income-tax-reform-act-2026-07-15 p-ce67732fa90dc08251bebdae (cited by lk-4d53400f-1ff3-4224-b91c-e31202ee1f29)

```text
Art. 95. De artikelen 89 tot 91 en 93 treden in werking op 31 december 2027 en zijn van toepassing op de bijzondere bijdragen die verschuldigd zijn op de inkomsten die worden behaald vanaf 1 januari 2028 en verbonden zijn aan het aanslagjaar 2029 of een later aanslagjaar.
```

### personal-income-tax-reform-act-2026-07-15 p-d60998e122ddb597493b1ca8 (context by lk-4d53400f-1ff3-4224-b91c-e31202ee1f29)

```text
Artikel 92 treedt in werking op 1 januari 2028.
```

### fisconet-automatic-indexation-aj-2027 p-f9e71d864cd94e08ae35842d (context by lk-4d53400f-1ff3-4224-b91c-e31202ee1f29)

```text
§ 2,
2de lid,
1° tot 3°, Bedrag van het belastingkrediet: 440 910
4de lid
Grensbedragen van de activiteitsinkomsten voor de berekening van het bedrag van het belastingkrediet: 3.260 6.710
4.350 8.960
Verschil: 1.090 2.250
10.880 22.400
14.140 29.120
Verschil: 3.260 6.720
```

### fisconet-automatic-indexation-aj-2027 p-a4e2b0ff2393f69ec7418336 (cited by lk-4d53400f-1ff3-4224-b91c-e31202ee1f29)

```text
§ 2, 5de lid Bedrag van het belastingkrediet:
* voor meewerkende echtgenoten: 200 410
* voor werknemers die anders dan krachtens een arbeidsovereenkomst arbeid verrichten in de overheidssector: 485 1.000
Art. 289ter/1,
3de lid Maximumbedrag van het belastingkrediet: 970 2.000
```

### fisconet-automatic-indexation-aj-2027 p-b34422692e57aaf6d43ed478 (context by lk-4d53400f-1ff3-4224-b91c-e31202ee1f29)

```text
Art. 292bis, Belastingkrediet voor onderzoek en ontwikkeling:
```

### itc-royal-decree-art-95-2-income-2027 p-0e777326a0300cb9dd479221 (cited by lk-5b44de28-dfa3-4721-8eee-189cd88224b7)

```text
4° voor de in § 1, derde lid, 3°, f, bedoelde schuldenaars: een negatief bedrag gelijk aan 40 % van de ingehouden bedrijfsvoorheffing op de belastbare bezoldigingen, evenwel beperkt tot 25 % van het totale bedrag van de vrijstelling van storting van de bedrijfsvoorheffing voor de ondernemingen die bezoldigingen uitbetalen of toekennen aan onderzoekers die zijn tewerkgesteld in onderzoeks- of ontwikkelingsprojecten of -programma's en die een in artikel 2753, § 2, 1° of 2°, van hetzelfde Wetboek bedoeld diploma hebben;
5° voor de in § 1, derde lid, 3°, g, bedoelde schuldenaars: een negatief bedrag gelijk aan 40 % van de ingehouden bedrijfsvoorheffingop de belastbare bezoldigingen, evenwel beperkt tot 50 % van het totale bedrag van de vrijstelling van storting van de bedrijfsvoorheffing voor de vennootschappen die op grond van artikel 1:24, §§ 1 tot 6, van het Wetboek van vennootschappen en verenigingen als kleine vennootschappen worden aangemerkt voor het aanslagjaar dat verbonden is aan het belastbaar tijdperk waarin de bezoldigingen zijn betaald;
6° voor de in § 1, derde lid, 4°, bedoelde schuldenaars: een negatief bedrag gelijk aan de ingehouden bedrijfsvoorheffing op de belastbare bezoldigingen, volgens het volgende onderscheid:
- wanneer het bedrag van de ingehouden bedrijfsvoorheffing lager is dan het bedrag van de fictieve bedrijfsvoorheffing als bedoeld in artikel 2754, § 1, derde lid, van hetzelfde Wetboek, dan moet uitsluitend het positieve verschil worden vermeld tussen de fictieve bedrijfsvoorheffing en de ingehouden bedrijfsvoorheffing;
- wanneer het bedrag van de ingehouden bedrijfsvoorheffing meer bedraagt dan het bedrag van de fictieve bedrijfsvoorheffing als bedoeld in artikel 2754, § 1, vijfde lid, van hetzelfde Wetboek, moet uitsluitend het negatieve verschil worden vermeld tussen de fictieve bedrijfsvoorheffing en de ingehouden bedrijfsvoorheffing;
7° voor de in § 1, derde lid, 5°, a), bedoelde schuldenaars: een negatief bedrag gelijk aan het laagste van de volgende twee bedragen dat in voorkomend geval vervolgens wordt verminderd overeenkomstig artikel 2755, § 1/1, vierde lid, van hetzelfde Wetboek:
- 22,8 % van de van de overeenkomstig artikel 31, tweede lid, 1° en 2°, van hetzelfde Wetboek, vastgestelde belastbare bezoldigingen van de in artikel 2755, § 1, van hetzelfde Wetboek, bedoelde werknemers met uitsluiting van het dubbel vakantiegeld, de eindejaarspremie en de achterstallige bezoldigingen;
- de bedrijfsvoorheffing die werd ingehouden op de in het vorige streepje bedoelde bezoldigingen, in de mate dat deze zonder de toepassing van de in artikel 2755, § 1, van hetzelfde Wetboek bedoelde vrijstelling, daadwerkelijk aan de Schatkist zou zijn doorgestort;
7°/1 voor de in § 1, derde lid, 5°, b), bedoelde schuldenaars: een negatief bedrag gelijk aan het laagste van de volgende twee bedragen:
- 22,8 % van de overeenkomstig artikel 31, tweede lid, 1° en 2°, van hetzelfde Wetboek, vastgestelde belastbare bezoldigingen van de in artikel 2755, § 2, van hetzelfde Wetboek bedoelde werknemers met uitsluiting van het dubbel vakantiegeld, de eindejaarspremie en de achterstallige bezoldigingen;
- de bedrijfsvoorheffing die werd ingehouden op de in het vorige streepje bedoelde bezoldigingen, in de mate dat deze zonder de toepassing van de in artikel 2755, § 2, van hetzelfde Wetboek bedoelde vrijstelling, daadwerkelijk aan de Schatkist zou zijn doorgestort;
7° /2 voor de in § 1, derde lid, 5°, c), bedoelde schuldenaars: een negatief bedrag gelijk aan het laagste van de volgende twee bedragen dat in voorkomend geval vervolgens wordt verminderd overeenkomstig artikel 2755, § 1/1, vierde lid, van hetzelfde Wetboek:
- 25 % van de overeenkomstig artikel 31, tweede lid, 1° en 2°, van hetzelfde Wetboek vastgestelde belastbare bezoldigingen van de in artikel 2755, § 3, van hetzelfde Wetboek, bedoelde werknemers met uitsluiting van het dubbel vakantiegeld, de eindejaarspremie en de achterstallige bezoldigingen;
- de bedrijfsvoorheffing die werd ingehouden op de in het vorige streepje bedoelde bezoldigingen, in de mate dat deze zonder de toepassing van de in artikel 2755, § 3, van hetzelfde Wetboek bedoelde vrijstelling, daadwerkelijk aan de Schatkist zou zijn doorgestort;
7°/3 voor de in § 1, derde lid, 5°, d), bedoelde schuldenaars: een negatief bedrag gelijk aan het laagste van de volgende twee bedragen:
- 22,8 % van de overeenkomstig artikel 31, tweede lid, 1° en 2°, van hetzelfde Wetboek, vastgestelde belastbare bezoldigingen van de in artikel 2755, § 4, van hetzelfde Wetboek bedoelde werknemers met uitsluiting van het dubbel vakantiegeld, de eindejaarspremie en de achterstallige bezoldigingen;
- de bedrijfsvoorheffing die werd ingehouden op de in het vorige streepje bedoelde bezoldigingen, in de mate dat deze zonder de toepassing van de in artikel 2755, § 4, van hetzelfde Wetboek bedoelde vrijstelling, daadwerkelijk aan de Schatkist zou zijn doorgestort;
7°/4 voor de in § 1, derde lid, 5°, e), bedoelde schuldenaars: een negatief bedrag gelijk aan het laagste van de volgende twee bedragen:
- 18 %, van de overeenkomstig artikel 31, tweede lid, 1° en 2°, van hetzelfde Wetboek, vastgestelde belastbare bezoldigingen van de in artikel 2755, § 5, van hetzelfde Wetboek bedoelde werknemers met uitsluiting van de premies, het dubbel vakantiegeld, de eindejaarspremie en de achterstallige bezoldigingen;
- de bedrijfsvoorheffing die werd ingehouden op de in het vorige streepje bedoelde bezoldigingen, in de mate dat deze zonder de toepassing van de in artikel 2755, § 5, van hetzelfde Wetboek, bedoelde vrijstelling, daadwerkelijk aan de Schatkist zou zijn doorgestort;
```

### itc-royal-decree-art-95-2-income-2027 p-1a6940b9484865d0605f22d2 (cited by lk-5b44de28-dfa3-4721-8eee-189cd88224b7)

```text
8° voor de in § 1, derde lid, 6°, bedoelde schuldenaars: een negatief bedrag gelijk aan 75 % van de ingehouden bedrijfsvoorheffing op de belastbare bezoldigingen;
9° voor de in § 1, derde lid, 7°, bedoelde schuldenaars: een negatief bedrag gelijk aan 0,12 % of, voor de in artikel 2757, tweede lid, b en c, van het voormelde Wetboek bedoelde werkgevers, een negatief bedrag gelijk aan 1 %, of, voor de in artikel 2757, derde lid, b, 2°, van hetzelfde Wetboek bedoelde werkgevers, een negatief bedrag gelijk aan 1,12 % van:
- het totaal van de bruto bezoldigingen vóór inhouding van de persoonlijke bijdragen voor de sociale zekerheid wanneer die bezoldigingen of een deel ervan aan de sociale zekerheid zijn onderworpen;
- het totaal van de bruto belastbare bezoldigingen zoals die in aanmerking worden genomen voor de berekening van de bedrijfsvoorheffing wanneer die bezoldigingen niet aan de sociale zekerheid zijn onderworpen;
10° voor de in § 1, derde lid, 8° en 9° bedoelde schuldenaars: een negatief bedrag gelijk aan 25 % van de ingehouden bedrijfsvoorheffing op de belastbare bezoldigingen;
10° /1 voor de in paragraaf 1, derde lid, 9° /1 bedoelde schuldenaars: een negatief bedrag gelijk aan 30 pct. van de ingehouden bedrijfsvoorheffing op de belastbare bezoldigingen, in de mate dat het totale bedrag aan vrijstelling van doorstorting van bedrijfsvoorheffing, die krachtens artikel 2759/1, § 3, van hetzelfde Wetboek per werkgever en per natuurramp wordt toegestaan, niet overschreden wordt;
11° voor de in § 1, derde lid, 10°, bedoelde schuldenaars: een negatief bedrag gelijk aan 10 % of, voor de in artikel 27510, vierde lid, van hetzelfde Wetboek beoogde werkgevers, gelijk aan 20 % van de ingehouden bedrijfsvoorheffing op de belastbare bezoldigingen;
12° voor de in § 1, derde lid, 11°, bedoelde schuldenaars: een negatief bedrag gelijk aan de in die periode betaalde of toegekende compenserende toeslagen als bedoeld in artikel 33bis, § 4, van de wet van 24 december 1999 ter bevordering van de werkgelegenheid die effectief in mindering worden gebracht van de voor die periode verschuldigde bedrijfsvoorheffing, desgevallend vermeerderd met de compenserende toeslagen als bedoeld in artikel 33bis, § 4, van de wet van 24 december 1999 ter bevordering van de werkgelegenheid die werden betaald of toegekend in een vorige periode die tot hetzelfde kalenderjaar behoort en nog niet in mindering konden worden gebracht van de voor een vorige periode verschuldigde bedrijfsvoorheffing;
13° voor de in § 1, derde lid, 12°, bedoelde schuldenaars: een negatief bedrag gelijk aan 11,75 % van het totaal van de in artikel 27512, § 4, van hetzelfde Wetboek, bedoelde bezoldigingen van alle in artikel 27512, § 2, van hetzelfde Wetboek, bedoelde werknemers.
14° voor de in § 1, derde lid, 13°, bedoelde schuldenaars: een negatief bedrag gelijk aan het aantal in het vak "belastbare inkomsten" vermelde uren vermenigvuldigd met het overeenkomstig artikel 27513, § 5, van het Wetboek van de inkomstenbelastingen 1992 geïndexeerde bedrag van 1,30 euro per uur, desgevallend beperkt tot de beschikbare bedrijfsvoorheffing.
§ 3/1. De derde aangifte in de bedrijfsvoorheffing heeft uitsluitend betrekking op de correctie van het bedrag van de bedrijfsvoorheffing dat ten gevolge van de toepassing van de in artikel 2750/2 van het Wetboek van de inkomstenbelastingen 1992 bedoelde correctiefactor effectief niet in de Schatkist moet worden gestort. Deze aangifte moet de volgende specifieke vermeldingen bevatten:
a) in het vak "aard der inkomsten":
1° voor de bezoldigingen die worden betaald of toegekend tussen 1 januari 2027 en 31 december 2027: code 92;
2° voor de bezoldigingen die worden betaald of toegekend tussen 1 januari 2028 en 31 december 2028: code 93;
3° voor de bezoldigingen die worden betaald of toegekend vanaf 1 januari 2029: code 94;
b) in het vak "belastbare inkomsten" een positief bedrag gelijk aan het totaal van het bedrag van de vrijstelling van doorstorting van bedrijfsvoorheffing dat voor die periode in het vak “verschuldigde bedrijfsvoorheffing” van één of meerdere in paragraaf 3 bedoelde tweede aangiftes werd opgenomen;
c) in het vak "verschuldigde bedrijfsvoorheffing" een positief bedrag gelijk aan het bedrag dat in het vak "belastbare inkomsten" werd ingevuld, vermenigvuldigd met het percentage dat wordt bekomen door 100 pct. te verminderen met de in artikel 2750/2 van het Wetboek van de inkomstenbelastingen 1992 bedoelde correctiefactor.
```

### itc-royal-decree-art-95-2-income-2027 p-ce01a72912f7ca22d0a9d84b (context by lk-5b44de28-dfa3-4721-8eee-189cd88224b7)

```text
§ 3bis. De vierde aangifte in de bedrijfsvoorheffing van de in § 1, tweede lid, beoogde werkgevers heeft uitsluitend betrekking op het bedrag van de vrijstelling van doorstorting van bedrijfsvoorheffing dat onmiddellijk wordt besteed aan de financiering van de Sociale Maribelfondsen, en moet de volgende specifieke vermeldingen bevatten:
a) in het vak "aard van de inkomsten": code 47;
b) in het vak "belastbare inkomsten": het deel van de in § 3, c, 9°, bedoelde vrijstelling van doorstorting van bedrijfsvoorheffing dat uitsluitend betrekking heeft op de werknemers die ressorteren onder het toepassingsgebied van de paritaire comités en subcomités opgesomd in artikel 1, 1°, a) tot en met p), van het koninklijk besluit van 18 juli 2002 houdende maatregelen met het oog op de bevordering van de tewerkstelling in de non-profit sector, gereduceerd in verhouding tot de in artikel 2750/2 van hetzelfde Wetboek bedoelde correctiefactor;
c) in het vak "verschuldigde bedrijfsvoorheffing": een positief bedrag dat gelijk is aan drie vierden van de in b vermelde vrijstelling van doorstorting van de bedrijfsvoorheffing, gereduceerd in verhouding tot de in artikel 2750/2 van hetzelfde Wetboek bedoelde correctiefactor.
```

### itc-royal-decree-art-95-2-income-2027 p-04874a40738880a6503735a0 (cited by lk-5b44de28-dfa3-4721-8eee-189cd88224b7)

```text
§ 2. De eerste aangifte in de bedrijfsvoorheffing heeft betrekking op de aan al de werknemers betaalde of toegekende bezoldigingen en moet de volgende specifieke vermeldingen bevatten:
a) in het vak "belastbare inkomsten": de door de werkgever voor die periode betaalde of toegekende belastbare bezoldigingen;
b) in het vak "verschuldigde bedrijfsvoorheffing": de ingehouden bedrijfsvoorheffing.
```

### itc-royal-decree-art-95-2-income-2027 p-1c7be6c8c7e228d5c82032b9 (cited by lk-5b44de28-dfa3-4721-8eee-189cd88224b7)

```text
§ 3. De tweede aangifte in de bedrijfsvoorheffing heeft uitsluitend betrekking op de bezoldigingen van werknemers waarvoor een deel of het geheel van de verschuldigde bedrijfsvoorheffing niet in de Schatkist moet worden gestort en moet, afhankelijk van de schuldenaars, de volgende specifieke vermeldingen bevatten:
a) in het vak "aard der inkomsten": de code die is opgenomen in bijlage IIIbis;
b) in het vak "belastbare inkomsten":
1° voor de in § 1, derde lid, 1°, bedoelde schuldenaars: de berekeningsgrondslag die heeft gediend voor de berekening van de overwerktoeslag van de werkelijk gepresteerde overuren in die periode;
2° voor de in § 1, derde lid, 2°, bedoelde schuldenaars: de door de werkgever voor die periode betaalde of toegekende belastbare bezoldigingen aan hun werknemers die zij als communautaire zeelieden tewerkstellen aan boord van in een lidstaat van de Europese Economische Ruimte geregistreerde schepen waarvoor een zeebrief wordt voorgelegd;
3° voor de in § 1, derde lid, 3° tot 6° en 10°, bedoelde schuldenaars: de door de werkgever voor die periode betaalde of toegekende belastbare bezoldigingen;
4° voor de schuldenaars bedoeld in § 1, derde lid, 7°:
- het totaal van de bruto bezoldigingen vóór inhouding van de persoonlijke bijdragen voor de sociale zekerheid wanneer die bezoldigingen of een deel ervan aan de sociale zekerheid zijn onderworpen;
- het totaal van de bruto belastbare bezoldigingen zoals die in aanmerking worden genomen voor de berekening van de bedrijfsvoorheffing wanneer die bezoldigingen niet aan de sociale zekerheid zijn onderworpen;
4°/1 voor de in § 1, derde lid, 8° tot 9°, bedoelde schuldenaars: de door de werkgever voor die periode betaalde of toegekende belastbare bezoldigingen die voldoen aan de voorwaarden van artikel 2758, § 4, van hetzelfde Wetboek;
4° /2 voor de in paragraaf 1, derde lid, 9° /1, bedoelde schuldenaars: de door de werkgever voor die periode betaalde of toegekende belastbare bezoldigingen die voldoen aan de voorwaarden van artikel 2759/1, § 2, van hetzelfde Wetboek;
5° voor de in § 1, derde lid, 11°, bedoelde schuldenaars: het bedrag van de door de werkgever in die periode betaalde of toegekende compenserende toeslagen als bedoeld in artikel 33bis, § 4, van de wet van 24 december 1999 ter bevordering van de werkgelegenheid;
6° voor de in § 1, derde lid, 12°, bedoelde schuldenaars: de door de werkgever voor die periode betaalde of toegekende belastbare bezoldigingen die voldoen aan de voorwaarden van artikel 27512, § 4, van hetzelfde Wetboek;
7° voor de in § 1, derde lid, 13°, bedoelde schuldenaars: het aantal uren gepresteerd als gelegenheidsarbeider in de fruit- of groenteteelt waarvoor in de betrokken aangifteperiode voor het eerst bezoldigingen worden betaald of toegekend;
c) in het vak "verschuldigde bedrijfsvoorheffing":
1° voor de in § 1, derde lid, 1°, bedoelde schuldenaars: een negatief bedrag gelijk aan:
- 32,19 % van het bruto bedrag van de bezoldigingen dat als berekeningsgrondslag heeft gediend voor de berekening van de overwerktoeslag wanneer een wettelijke overwerktoeslag van 20 % is toegepast;
- 41,25 % van het bruto bedrag van de bezoldigingen dat als berekeningsgrondslag heeft gediend voor de berekening van de overwerktoeslag wanneer een wettelijke overwerktoeslag van 50 of 100 % is toegepast;
2° voor de in § 1, derde lid, 2°, bedoelde schuldenaars: een negatief bedrag gelijk aan de ingehouden bedrijfsvoorheffing op de belastbare bezoldigingen betaald of toegekend aan hun werknemers die zijn tewerkgesteld aan boord van in een lidstaat van de Europese Unie geregistreerde schepen waarvoor een zeebrief wordt voorgelegd;
3° voor de in § 1, derde lid, 3°, a tot e, bedoelde schuldenaars: een negatief bedrag gelijk aan 80 % van de ingehouden bedrijfsvoorheffing op de belastbare bezoldigingen;
```

### circular-2026-c-40-overtime-road-rail-works p-54a4292a98469e7f1caf0de4 (context by lk-686c4323-4652-483d-8367-9b17a6aac0be)

```text
6. Uitzendarbeid
49. De verduidelijkingen die voor uitzendarbeid opgenomen zijn in de randnrs 27 en 28 van deze circulaire gelden ook wanneer de werkgever op het vlak van de vrijstelling van doorstorting van bedrijfsvoorheffing kiest voor de toepassing van het specifieke plafond van 280 overuren in het kader van wegenwerken of spoorwegwerken.
```

### circular-2026-c-40-overtime-road-rail-works p-622059d831de21185a08567e (cited by lk-686c4323-4652-483d-8367-9b17a6aac0be)

```text
7. Aangifte in de bedrijfsvoorheffing
50. Om aanspraak te maken op de verhoging van het plafond tot 280 uren moet de werkgever voor de maanden of kwartalen waarin deze overuren zijn betaald (en gepresteerd vanaf 01.06.2024) een tweede aangifte in de bedrijfsvoorheffing indienen met vermelding van de code 82 (voor overuren met een wettelijke overwerktoeslag van 20 %) en/of de code 83 (voor overuren met een wettelijke overwerktoeslag van 50 of 100 %) (15). Dit wordt geïllustreerd in de voorbeelden in de randnrs 43 en 47.
(15) Art. 2, i) van het koninklijk besluit van 20.12.2024 tot wijziging van de bepalingen inzake de vrijstelling van doorstorting van bedrijfsvoorheffing in het KB/WIB 92 (BS 31.12.2024 – Numac: 2024011886)(hierna KB 20.12.2024).
51. Teneinde de naleving van de bij wet vastgelegde voorwaarden voor de toepassing van het verhoogde plafond van de vrijstelling van doorstorting van bedrijfsvoorheffing voor overwerk goed te kunnen opvolgen, zijn de opschriften van de andere codes voor overwerk (nl. codes 44, 45, 51, 52, 55, 58, 59), die opgenomen zijn in de bijlage IIIbis, KB/WIB 92, gewijzigd (16).
(16) Art. 2, a) tot en met g), KB 20.12.2024.
52. Aangezien de wijze waarop de toepassing van het verhoogde plafond van 280 overuren in de tweede aangifte van de bedrijfsvoorheffing moet worden verwerkt, afwijkt van de reeds bestaande regelingen voor overwerk, zijn er bijzondere regels toegevoegd in de bijlage IIIbis, KB/WIB 92 (17). Deze regels verduidelijken:
- enerzijds dat de indiening van een aangifte in de bedrijfsvoorheffing met vermelding van de code '51', '52', '55', '58' of '59' enkel mogelijk is wanneer de werkgever in hetzelfde jaar voor dezelfde werknemer reeds de toepassing vroeg van de vrijstelling van doorstorting van bedrijfsvoorheffing voor de eerste 130 uren aan overwerk door indiening van een aangifte in de bedrijfsvoorheffing met vermelding van de code '44' of '45'
- anderzijds dat de indiening van een aangifte in de bedrijfsvoorheffing met vermelding van de code '82' of '83' enkel mogelijk is indien de werkgever in hetzelfde jaar voor dezelfde werknemer nog geen toepassing vroeg van de vrijstelling van doorstorting van bedrijfsvoorheffing voor overwerk door indiening van een aangifte in de bedrijfsvoorheffing met vermelding van de code '44', '45', '51', '52', '55', '58' of '59'.'
(17) Art. 2, j), KB 20.12.2024.
53. Uit de formulering van deze bijzondere regels blijkt ook dat een werkgever die voldoet aan de voorwaarden vermeld in art. 2751, achtste lid, tweede streepje, WIB 92 en die de vrijstelling van doorstorting van bedrijfsvoorheffing voor overwerk wil toepassen steeds een keuzemogelijkheid heeft zoals omschreven in de randnrs 42 en 46 van deze circulaire.
54. Deze keuzemogelijkheid mag niet leiden tot het uitstellen van het indienen van een tweede aangifte in de bedrijfsvoorheffing met een code voor overwerk tot op het moment dat de werkgever kennis heeft van het aantal overuren die door de werknemer zijn gepresteerd gedurende het volledige jaar en de aard van deze overuren.
Zoals bevestigd in het antwoord op de schriftelijke parlementaire vraag nr. 1201 van Wouter Vermeersch van 25.10.2022 (18) moet in principe de tweede aangifte in de bedrijfsvoorheffing waarbij de toepassing wordt gevraagd van een vrijstelling van doorstorting van de bedrijfsvoorheffing, worden gedaan op hetzelfde moment en voor dezelfde periode als de eerste aangifte in de bedrijfsvoorheffing waarop de bezoldigingen betrekking hebben (dus binnen de 15 dagen na het verstrijken van de maand waarin de bezoldigingen zijn betaald of toegekend).
(18) QRVA, Kamer, 2019-2024, nr. 099, p 131- 133.
55. Indien op een later tijdstip blijkt dat de aanvankelijk door de werkgever gemaakte keuze niet de beste keuze is, blijven uiteraard wel correcties op de reeds ingediende tweede aangiften in de bedrijfsvoorheffing met een code voor overwerk mogelijk.
56. Deze correcties kunnen gebeuren via het indienen van corrigerende tweede aangiften in de bedrijfsvoorheffing in de toepassing FinprofLegacy en dit per aangifteperiode en zolang deze toepassing voor het betreffende inkomstenjaar nog niet gesloten is. Er zijn dan automatisch nalatigheidsintresten verschuldigd wanneer deze keuzewijziging voor een bepaalde aangifteperiode resulteert in een extra bedrag aan te betalen bedrijfsvoorheffing.
```

### circular-2026-c-40-overtime-road-rail-works p-c35789d6576604266c7d7b47 (context by lk-686c4323-4652-483d-8367-9b17a6aac0be)

```text
III. Inwerkingtreding
57. Deze wijzigingen treden in werking op 01.06.2024 en zijn van toepassing op het overwerk dat vanaf 01.06.2024 wordt gepresteerd (19).
(19) Art. 67, W 12.05.2024 en art. 4, derde lid, KB 20.12.2024.
```

### circular-2026-c-40-overtime-road-rail-works p-6020d3f6273baf0bde43375b (context by lk-686c4323-4652-483d-8367-9b17a6aac0be)

```text
2. Werkgever die hoofdzakelijk wegenwerken of spoorwegwerken uitvoert
37. De werkgever moet hoofdzakelijk wegenwerken, met uitsluiting van het aanleggen van ondergrondse leidingen en kabels, of spoorwegwerken uitvoeren.
38. Noch de regelgeving noch de voorbereidende werken verduidelijken hoe het begrip 'hoofdzakelijk' in deze voorwaarde moet worden beoordeeld. Bijgevolg is dit een feitenkwestie waarbij de werkgever moet aantonen dat deze voorwaarde vervuld is, bijvoorbeeld aan de hand van het aandeel van de wegen- en spoorwegwerken in de omzet of in het totaal aantal door de werknemers gepresteerde uren.
```

### circular-2026-c-40-overtime-road-rail-works p-71d51ec4984d0c1bd8aae3db (cited by lk-686c4323-4652-483d-8367-9b17a6aac0be)

```text
3. Op voorwaarde dat
39. Dit betekent dat de verhoging van het plafond van 180 (12) naar 280 uren enkel wordt toegestaan op voorwaarde dat alle door een werknemer in een bepaald jaar gepresteerde overuren waarvoor de vrijstelling van doorstorting van bedrijfsvoorheffing wordt gevraagd, daadwerkelijk betrekking hebben op de uitvoering van wegenwerken of spoorwegwerken waarvoor de overheid heeft opgelegd om in het weekend, op feestdagen of 's nachts te werken.
(12) Als bedoeld in art. 2751, zevende lid en achtste lid, eerste streepje, WIB 92.
40. Hierbij is het niet vereist dat die overuren ook effectief gepresteerd zijn in het weekend, op feestdagen of 's nachts. Het volstaat dat de overuren zijn gepresteerd bij de uitvoering van wegenwerken of spoorwegwerken waarvoor de overheid heeft opgelegd om in het weekend, op feestdagen of 's nachts te werken.
41. De overuren moeten wel effectief zijn gepresteerd bij de uitvoering van wegenwerken of spoorwegwerken. Zo komen bijvoorbeeld overuren gepresteerd tijdens de uitvoering van onderhoudswerkzaamheden of voorbereidende werkzaamheden in het atelier van de werkgever niet in aanmerking.
42. Concreet houdt dit in dat een werkgever die voldoet aan de voorwaarden vermeld in art. 2751, achtste lid, tweede streepje, WIB 92 en die de vrijstelling van doorstorting van bedrijfsvoorheffing voor overwerk wil toepassen, elk jaar en per werknemer een keuze moet maken tussen de toepassing van:
- het 'normale' plafond van 180 overuren (13) of
- het specifieke plafond van 280 overuren in het kader van de wegenwerken of spoorwegwerken.
(13) Als bedoeld in art. 2751, zevende lid en achtste lid, eerste streepje, WIB 92.
43. Dit heeft tot gevolg dat een volledige benutting van het plafond van 280 uren enkel mogelijk is indien de werknemer ten minste 280 overuren heeft gepresteerd die betrekking hebben op de uitvoering van wegenwerken of spoorwegwerken waarvoor de overheid heeft opgelegd om in het weekend, op feestdagen of 's nachts te werken.
Voorbeelden
Een werknemer presteert tijdens de periode van 01.01.2025 tot en met 30.09.2025 voor zijn werkgever 200 overuren in het kader van werken in onroerende staat die recht geven op een wettelijke overwerktoeslag. Vervolgens presteert die werknemer tijdens de periode van 01.10.2025 tot en met 31.12.2025 voor dezelfde werkgever nog 70 overuren die recht geven op een wettelijke overwerktoeslag en die betrekking hebben op de uitvoering van wegenwerken waarvoor de overheid heeft opgelegd om in het weekend, op feestdagen of 's nachts te werken. De werkgever gebruikt altijd een elektronisch aanwezigheidsregistratiesysteem en voert maandelijks hoofdzakelijk wegenwerken uit waardoor hij ook werken in onroerende staat verricht. Hij betaalt de bezoldigingen voor deze overuren uit in de maand waarin de overuren zijn gepresteerd.
Deze werkgever heeft de keuze:
- ofwel vraagt hij voor deze werknemer de toepassing van de vrijstelling van doorstorting van bedrijfsvoorheffing voor in totaal 180 overuren (de 200 overuren gepresteerd vóór 01.10.2025 worden beperkt tot het plafond van 180 overuren) door in de maanden waarin de eerste 130 overuren zijn gepresteerd telkens een tweede aangifte in de bedrijfsvoorheffing in te dienen met als code 44 of 45 en door in de maanden waarin de eerstvolgende 50 overuren in het kader van werken in onroerende staat zijn gepresteerd telkens een tweede aangifte in de bedrijfsvoorheffing in te dienen met als code 51 of 52
- ofwel vraagt hij voor deze werknemer de toepassing van de vrijstelling van doorstorting van bedrijfsvoorheffing voor in totaal 70 overuren in het kader van wegenwerken (de 70 overuren hoeven niet te worden beperkt) door in de maanden waarin deze 70 overuren zijn gepresteerd telkens een tweede aangifte in de bedrijfsvoorheffing in te dienen met als code 82 of 83.
Een werknemer presteert tijdens de periode van 01.01.2025 tot en met 30.09.2025 voor zijn werkgever 120 overuren in het kader van werken in onroerende staat die recht geven op een wettelijke overwerktoeslag. Vervolgens presteert die werknemer tijdens de periode van 01.10.2025 tot en met 31.12.2025 voor dezelfde werkgever nog 200 overuren die recht geven op een wettelijke overwerktoeslag en die betrekking hebben op de uitvoering van wegenwerken waarvoor de overheid heeft opgelegd om in het weekend, op feestdagen of 's nachts te werken. De werkgever gebruikt altijd een elektronisch aanwezigheidsregistratiesysteem en voert maandelijks hoofdzakelijk wegenwerken uit waardoor hij ook werken in onroerende staat verricht. Hij betaalt de bezoldigingen voor deze overuren uit in de maand waarin de overuren zijn gepresteerd.
Deze werkgever heeft de keuze:
- ofwel vraagt hij voor deze werknemer de toepassing van de vrijstelling van doorstorting van bedrijfsvoorheffing voor in totaal 180 overuren (de 120 overuren gepresteerd vóór 01.10.2025 hoeven niet te worden beperkt en de 200 overuren gepresteerd vanaf 01.10.2025 moeten worden beperkt tot 60 overuren) door in de maanden waarin de eerste 130 overuren zijn gepresteerd telkens een tweede aangifte in de bedrijfsvoorheffing in te dienen met als code 44 of 45 en door in de maanden waarin de eerstvolgende 50 overuren in het kader van werken in onroerende staat zijn gepresteerd telkens een tweede aangifte in de bedrijfsvoorheffing in te dienen met als code 51 of 52
- ofwel vraagt hij voor deze werknemer de toepassing van de vrijstelling van doorstorting van bedrijfsvoorheffing voor in totaal 200 overuren in het kader van wegenwerken (de 200 overuren hoeven niet te worden beperkt) door in de maanden waarin deze 200 overuren zijn gepresteerd telkens een tweede aangifte in de bedrijfsvoorheffing in te dienen met als code 82 of 83.
```

### circular-2026-c-40-overtime-road-rail-works p-d96ed5a6fd1e310303291a05 (context by lk-686c4323-4652-483d-8367-9b17a6aac0be)

```text
4. Bezoldigingen betaald of toegekend in 2024
44. Voor de bezoldigingen die in 2024 worden betaald of toegekend, gaat die verhoging pas in vanaf 01.06.2024.
45. Concreet betekent dit dat enkel de overuren die recht geven op een wettelijke overwerktoeslag en die betrekking hebben op de uitvoering van wegenwerken of spoorwegwerken waarvoor de overheid heeft opgelegd om in het weekend, op feestdagen of 's nachts te werken, gepresteerd in de periode van 01.06.2024 tot en met 31.12.2024, in aanmerking komen voor de verhoging van 180 naar 280 overuren.
46. In 2024 moet een werkgever die voldoet aan de voorwaarden vermeld in art. 2751, achtste lid, tweede streepje, WIB 92 en die de vrijstelling van doorstorting van bedrijfsvoorheffing voor overwerk wil toepassen, bijgevolg per werknemer een keuze maken tussen de toepassing van:
- het 'normale' plafond van 180 overuren (14) of
- het specifieke plafond van 280 overuren in het kader van wegenwerken of spoorwegwerken maar dan alleen voor de overuren die vanaf 01.06.2024 zijn gepresteerd.
(14) Als bedoeld in art. 2751, zevende lid en achtste lid, eerste streepje, WIB 92.
47. Dit heeft tot gevolg dat een volledige benutting van het plafond van 280 uren in 2024 enkel mogelijk is indien de werknemer vanaf 01.06.2024 ten minste 280 overuren heeft gepresteerd die betrekking hebben op de uitvoering van wegenwerken of spoorwegwerken waarvoor de overheid heeft opgelegd om in het weekend, op feestdagen of 's nachts te werken.
Voorbeeld
Een werknemer is tewerkgesteld bij een werkgever die in 2024 maandelijks hoofdzakelijk wegenwerken uitvoert en dus ook werken in onroerende staat verricht. Die werkgever maakt altijd gebruik van een elektronisch aanwezigheidsregistratiesysteem. Hij betaalt de bezoldigingen voor deze overuren uit in de maand waarin de overuren zijn gepresteerd. In de periode van 01.01.2024 tot en met 31.05.2024 presteert de werknemer het volgende overwerk met recht op een wettelijke overwerktoeslag:
- 75 overuren in het kader van wegenwerken zonder overheidsverplichting om in het weekend, op feestdagen of 's nachts te werken
- 80 overuren in het kader van wegenwerken met overheidsverplichting om in het weekend, op feestdagen of 's nachts te werken.
In de periode van 01.06.2024 tot en met 31.12.2024 presteert de werknemer het volgende overwerk met recht op een wettelijke overwerktoeslag:
- 90 overuren in het kader van wegenwerken zonder overheidsverplichting om in het weekend, op feestdagen of 's nachts te werken
- 103 overuren in het kader van wegenwerken met overheidsverplichting om in het weekend, op feestdagen of 's nachts te werken en effectief gepresteerd in het weekend, op feestdagen of 's nachts
- 2 overuren in het kader van wegenwerken met overheidsverplichting om in het weekend, op feestdagen of 's nachts te werken maar niet effectief gepresteerd in het weekend, op feestdagen of 's nachts.
De werkgever heeft in 2024 de keuze:
- ofwel vraagt hij voor deze werknemer de toepassing van de vrijstelling van doorstorting van bedrijfsvoorheffing voor in totaal 180 overuren (de 75 en 80 overuren gepresteerd vóór 01.06.2024 hoeven niet te worden beperkt en de 90 daaropvolgende overuren moeten worden beperkt tot 25 overuren) door in de maanden waarin de eerste 130 overuren zijn gepresteerd en betaald telkens een tweede aangifte in de bedrijfsvoorheffing in te dienen met als code 44 of 45 en door in de maanden waarin de eerstvolgende 50 overuren in het kader van werken in onroerende staat zijn gepresteerd telkens een tweede aangifte in de bedrijfsvoorheffing in te dienen met als code 51 of 52
- ofwel vraagt hij voor deze werknemer de toepassing van de vrijstelling van doorstorting van bedrijfsvoorheffing voor in totaal 105 overuren in het kader van wegenwerken (enkel de 103 en de 2 overuren komen in aanmerking voor de verhoging naar 280 overuren en hoeven niet te worden beperkt) door in de maanden waarin deze 105 overuren zijn gepresteerd en betaald telkens een tweede aangifte in de bedrijfsvoorheffing in te dienen met als code 82 of 83.
```

### income-tax-code-art-275-5-income-2027 p-260e749426cb893288df202a (context by lk-6b67c2de-1de1-4267-b035-744c7577f464)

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
Het bedrag van de bedrijfsvoorheffing dat op grond van de bepalingen van de samenlezing van deze paragraaf en paragraaf 1 niet in de Schatkist moet worden gestort, en dat in geen geval hoger kan zijn dan de bedrijfsvoorheffing die op de bezoldigingen van de werknemers op wie deze paragraaf van toepassing is, wordt ingehouden, wordt gereduceerd in verhouding tot de in artikel 2750/2 bedoelde correctiefactor.
```

### income-tax-code-art-275-5-income-2027 p-42491392f68060728172f5e4 (cited by lk-6b67c2de-1de1-4267-b035-744c7577f464; excerpt; retrieve the complete passage with source.passages)

```text
[... 594 characters before]
 betreffende de arbeidsovereenkomsten en leerlingen in een alternerende opleiding als bedoeld in artikel 1bis van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, die hetzelfde of complementair werk doen zowel qua inhoud als qua omvang;
- en in zover het gaat om werken bedoeld in artikel 20, § 2, van het koninklijk besluit nr. 1 van 29 december 1992 met betrekking tot de regeling voor de voldoening van de belasting over de toegevoegde waarde die, indien ze onder het toepassingsgebied van artikel 30bis van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders vallen, overeenkomstig dat artikel bij de Rijksdienst van Sociale Zekerheid werden aangemeld;
- en in zover deze ondernemingen aan de betrokken werknemers in de voormelde ploeg een bruto-uurloon toekennen of betalen, voor inhouding van de persoonlijke sociale zekerheidsbijdrage, van minstens 13,75 euro (basisbedrag).
Indien deze ondernemingen het in het vorige lid beoogde bruto uurloon, voor inhouding van de persoonlijke sociale zekerheidsbijdrage, van minstens 13,75 euro (basisbedrag), betalen of toekennen, worden zij geacht een ploegenpremie als bedoeld in § 1, eerste lid te hebben betaald of toegekend.
Voor de ondernemingen bedoeld in het eerste lid wordt de vrijstelling bedoeld in paragraaf 1 bepaald op 18 % van het totaal van de belastbare bezoldigingen van al de betrokken werknemers samen.
De in deze paragraaf bedoelde vrijstelling van doorstorting van bedrijfsvoorheffing geldt enkel voor de belastbare bezoldigingen van de werknemers die in ploegverband werken in onroerende staat verrichten op locatie.
De in het vorige lid bedoelde belastbare bezoldigingen, ploegenpremies inbegrepen, zijn de overeenkomstig artikel 31, tweede lid, 1° en 2°, vastgestelde belastbare bezoldigingen van de werknemers met uitsluiting van de premies, het vakantiegeld, de eindejaarspremie en de achterstallige bezoldigingen.
De in deze paragraaf bedoelde vrijstelling van doorstorting van bedrijfsvoorheffing wordt enkel toegekend voor zover het bezoldigingen betreft voor werknemers die, overeenkomstig de arbeidsregeling waarin zij tewerkgesteld zijn, over de betrokken maand waarvoor het voordeel wordt gevraagd, tenminste een derde van hun arbeidstijd in ploegverband werken in onroerende staat verrichten op locatie. Perioden van schorsing van de uitvoering van de arbeidsovereenkomst zonder loon, worden niet in aanmerking genomen. Voor de toepassing van deze norm omvat:
- de teller: het aantal effectief in ploegverband gepresteerde arbeidsuren evenals de uren waarvoor de uitvoering van de arbeidsovereenkomst werd geschorst en waarvoor het loon door de werkgever werd doorbetaald, indien kan worden aangetoond dat de betrokken werknemer, overeenkomstig zijn arbeidsregeling, in ploegverband werken in onroerende staat op locatie zou verrichten;
- de noemer: het totaal aantal effectief geprestee
[... 1492 characters]
ij toepassing van het achtste lid, aangepast door het te vermenigvuldigen met het cijfer van de afgevlakte gezondheidsindex voor de maand september van het jaar voorafgaand aan het jaar waarin het nieuwe bedrag van toepassing zal zijn en gedeeld door het cijfer van de afgevlakte gezondheidsindex voor de maand september 2017. Het aldus bekomen bedrag wordt afgerond tot de hogere of lagere eurocent naargelang het cijfer van de duizendsten al dan niet 5 bereikt.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, het in het eerste lid, derde streepje, en tweede lid vermelde bedrag, verhogen. Die verhoging mag telkens niet meer bedragen dan 10 % van het in het eerste lid, derde streepje en tweede lid vermelde bedrag, desgevallend na toepassing van reeds in uitvoering van dit lid toegepaste verhogingen die overeenkomstig het volgende lid zijn bekrachtigd.
De Koning zal bij de Kamer van volksvertegenwoordigers, onmiddellijk indien ze in zitting is, zo niet bij de opening van de eerstvolgende zitting, een wetsontwerp indienen tot bekrachtiging van de ter uitvoering van het vorige lid genomen besluiten. Deze besluiten worden geacht geen uitwerking te hebben gehad indien ze niet bij wet zijn bekrachtigd binnen twaalf maanden na de datum van hun bekendmaking in het Belgisch Staatsblad.
De in deze paragraaf bedoelde vrijstelling van doorstorting kan niet worden verleend indien een andere in dit artikel bedoelde vrijstelling op dezelfde bezoldiging wordt toegepast.
Het bedrag van de bedrijfsvoorheffing dat op grond van de bepalingen van deze paragraaf niet in de Schatkist moet worden gestort, en dat in geen geval hoger kan zijn dan de bedrijfsvoorheffing die op de bezoldigingen van de werknemers op wie deze paragraaf van toepassing is, wordt ingehouden, wordt gereduceerd in verhouding tot de in artikel 2750/2 bedoelde correctiefactor.
```

### income-tax-code-art-275-5-income-2027 p-05c5ecaf689b1bf8e6a66cf4 (context by lk-6b67c2de-1de1-4267-b035-744c7577f464)

```text
§ 6. De Koning bepaalt de formaliteiten die moeten worden vervuld voor de toepassing van dit artikel. Hij bepaalt inzonderheid de nadere regels en modaliteiten voor het indienen van de in paragraaf 4, zevende lid, bedoelde verklaring.
```

### programme-act-2026-05-30-justel p-d84001388ad2d9bd15290314 (context by lk-6b67c2de-1de1-4267-b035-744c7577f464)

```text
Artikel 13, 14, 1°, 15, 4°, en 16 treden in werking op de eerste dag van de maand die volgt op de maand waarin deze wet in het Belgisch Staatsblad wordt bekendgemaakt en is van toepassing op vanaf diezelfde datum toegekende of betaalbaar gestelde dividenden.
Voor dividenden zoals bedoeld in artikel 171, 3° septies, van hetzelfde Wetboek, voortkomend uit liquidatiereserves toegevoegd op 31 december 2025 én betaalbaar gesteld voor de inwerkingtreding bedoeld in het eerste lid, blijft de aanslagvoet vermeld in artikel 171, 3° septies, a), derde streepje, van hetzelfde Wetboek van toepassing.
Voor dividenden zoals bedoeld in artikel 269, § 1, 8°, van hetzelfde Wetboek, voortkomend uit liquidatiereserves toegevoegd op 31 december 2025 én betaalbaar gesteld voor de inwerkingtreding bedoeld in het eerste lid, blijft de aanslagvoet vermeld in artikel 269, § 1, 8°, a), derde streepje, van hetzelfde Wetboek, van toepassing.
Afdeling 3. - Vrijstelling doorstorting bedrijfsvoorheffing
```

### programme-act-2026-05-30-justel p-6e7ef91816540a1536bef8d5 (cited by lk-6b67c2de-1de1-4267-b035-744c7577f464)

```text
Art. 19. In titel VI, hoofdstuk I, afdeling 4, onderafdeling 3, van het Wetboek van de inkomstenbelastingen 1992, wordt een artikel 2750/2 ingevoegd, luidende:
"Art. 2750/2. De correctiefactor die in rekening moet worden gebracht bij de bepaling van het in dit hoofdstuk vastgestelde bedrag van de bedrijfsvoorheffing dat niet in de Schatkist moet worden doorgestort, bedraagt voor de berekening van deze van doorstorting vrijgestelde bedrijfsvoorheffing die wordt ingehouden op de bezoldigingen die worden betaald of toegekend:
- tussen 1 januari 2027 en 31 december 2027: 97 pct.;
- tussen 1 januari 2028 en 31 december 2028: 93,35 pct.;
- vanaf 1 januari 2029: 95,9 pct.
De Koning kan jaarlijks bij een besluit vastgesteld na overleg in de Ministerraad en ten laatste op 31 december van het jaar dat voorafgaat aan het jaar waar de correctiefactor betrekking op heeft en dat ten laatste op 31 december 2028 de in het eerste lid bedoelde percentages aanpassen in functie van de evolutie van de niet doorgestorte bedragen in de Schatkist ten opzichte van het kalenderjaar 2026.
De Koning kan de wijze bepalen waarop de werkgevers die een in dit hoofdstuk bedoelde vrijstelling vragen waarop de in dit artikel bedoelde correctiefactor van toepassing is, het bewijs leveren dat de correctiefactor correct in rekening werd gebracht op het bedrag van de bedrijfsvoorheffing dat niet in de Schatkist moet worden gestort.".
```

### programme-act-2026-05-30-justel p-7629edeb2b331e62b24af4f8 (context by lk-6b67c2de-1de1-4267-b035-744c7577f464)

```text
Art. 20. Artikel 2751, van hetzelfde Wetboek, ingevoegd bij de wet van 3 juli 2005, en laatstelijk gewijzigd bij de wet van 18 juli 2025, wordt aangevuld met een lid, luidende:
"Het bedrag van de bedrijfsvoorheffing dat op grond van de overige bepalingen van dit artikel niet in de Schatkist moet worden gestort, wordt gereduceerd in verhouding tot de in artikel 2750/2 bedoelde correctiefactor.".
```

### income-tax-code-art-275-5-income-2027 p-02caee5fd1a4a2f5bfa30278 (cited by lk-6b67c2de-1de1-4267-b035-744c7577f464, lk-beda6ec3-e0fc-4f2f-b2a7-4ec0d9306eb4)

```text
Art. 2755, § 1, tiende lid (ingevoegd), § 2, negende lid (ingevoegd), § 3, vierde lid (ingevoegd), § 4, negende lid (ingevoegd), en § 5, twaalfde lid (ingevoegd), treedt in werking op 01.01.2027 (art. 24 en 33, progW 30.05.2026 - B.S. 01.06.2026; Numac: 2026003986)
```

### income-tax-code-art-275-5-income-2027 p-e708ee3c0dc9ad5bb8633cef (context by lk-6b67c2de-1de1-4267-b035-744c7577f464, lk-beda6ec3-e0fc-4f2f-b2a7-4ec0d9306eb4; excerpt; retrieve the complete passage with source.passages)

```text
§ 1. De ondernemingen waarin ploegenarbeid wordt verricht, die een ploegenpremie betalen of toekennen en die krachtens artikel 270, eerste lid, 1°, schuldenaar zijn van de bedrijfsvoorheffing op die premie, worden ervan vrijgesteld een bedrag aan bedrijfsvoorheffing gelijk aan 22,8 % van het totaal van de belastbare bezoldigingen van al de werknemers op wie deze paragraaf van toepassing is samen waarin die ploegenpremies zijn begrepen, in de Schatkist te storten, op voorwaarde dat de genoemde voorheffing volledig op die bezoldigingen en premies wordt ingehouden.
Voor de toepassing van het eerste lid wordt onder ondernemingen waar ploegenarbeid wordt verricht, de ondernemingen begrepen waar het werk wordt verricht in minstens twee ploegen van minstens twee werknemers, die hetzelfde werk doen, zowel qua inhoud als qua omvang en die elkaar in de loop van de dag opvolgen zonder dat er een onderbreking is tussen de opeenvolgende ploegen, zonder dat de overlapping meer bedraagt dan een vierde van hun dagtaak en waarbij alle werknemers die ploegenarbeid verrichten een ploegenpremie ontvangen:
a) hetzij door werknemers van categorie 1 bedoeld in artikel 330 van de programmawet (I) van 24 december 2002;
b) hetzij door statutaire werknemers bij de volgende autonome overheidsbedrijven: de naamloze vennootschap van publiek recht Proximus en de naamloze vennootschap van publiek recht bpost;
c) hetzij door werknemers bij de naamloze vennootschap van publiek recht HR Rail met uitzondering van de door haar ter beschikking gestelde werknemers aan de naamloze vennootschap van publiek recht NMBS en de naamloze vennootschap van publiek recht Infrabel in het kader van hun activiteiten van openbare dienstverlening;
Voor de toepassing van het tweede lid wordt een onderbreking tussen de opeenvolgende ploegen die 15 minuten of minder bedraagt, niet in aanmerking genomen.
De in het eerste lid bedoelde belastbare bezoldigingen, ploegenpremies inbegrepen, zijn de overeenkomstig artikel 31, tweede lid, 1° en 2°, vastgestelde belastbare bezoldigingen van de werknemers met uitsluiting van het dubbel vakantiegeld, de eindejaarspremie en de achterstallige bezoldigingen.
De in deze paragraaf bedoelde vrijstelling van doorstorting van bedrijfsvoorheffing wordt enkel toegekend voor zover het bezoldigingen betreft voor werknemers die, overeenkomstig de arbeidsregeling waarin zij tewerkgesteld zijn, over de betrokken maand waarvoor het voordeel wordt gevraagd, tenminste een derde van hun arbeidstijd in ploegenarbeid zijn tewerkgesteld. Perioden van schorsing van de uitvoering van de arbeidsovereenkomst zonder loon, worden niet in aanmerking genomen. Voor de toepassing van deze norm omvat:
- de teller: het aantal effectief in ploegenarbeid gepresteerde arbeidsuren waarvoor de werknemer eveneens een ploegenpremie heeft verkregen evenals de uren waarvoor de uitvoering van de arbeidsovereenkomst werd geschorst en waarvoor het loon door de werkgever werd doorbetaald, indien kan worden aangetoond dat de betrokken werknemer, overeenkomstig zijn arbeidsregeling, zou tewerkgesteld zijn in ploegenarbeid en hiervoor eveneens een ploegenpremie zou hebben verkregen;
- de noemer: het totaal aantal effectief gepresteerde arbeidsuren evenals het totale aantal uren waarvoor de uitvoering van de arbeidsovereenkomst werd geschorst maar waarvoor het loon wordt doorbetaald.
De in deze paragraaf bedoelde vrijstelling van doorstorting kan niet worden verleend indien een in paragraaf 2, 4 of 5 bedoelde vrijstelling op dezelfde bezoldiging wordt toegepast.
Voor de toepassing van deze paragraaf en paragraaf 3 wordt onder ploegenpremie, een premie verstaan die wordt toegekend naar aanleiding van de uitoefening van ploegenarbeid, die de bezoldiging die aan de werknemer wordt toegekend voor een in ploegenarbeid gepresteerd uur ten minste 2 % doet toenemen en indien deze bij cao, in het arbeidsreglement of in een arbeidsovereenkomst tussen de werkgever en de werknemer is vastgelegd. Een nachtpremie bedoeld in paragraaf 2, zesde lid, wordt voor de toepassing van deze paragraaf en paragraaf 3 eveneens als ploegenpremie aangemerkt.
De ondernemingen die erkend zijn voor uitzendarbeid die uitzendkrachten ter beschikking stellen van de in deze paragraaf bedoelde ondernemingen die deze uitzendkrachten tewerkstellen in een systeem van ploegenarbeid in de functie van een werknemer van categorie 1, worden, wat de vrijstelling van doorstorting van bedrijfsvoorheffing op de belastbare bezoldigingen van die uitzendkrachten waarin ploegenpremies zijn begrepen, betreft, gelijkgesteld met die ondernemingen, op voorwaarde dat zij het bewijs kunnen leveren dat zij aan al de toepassingsvoorwaarden van dit artikel voldoen. De in dit lid bedoelde gelijkstelling van de ondernemingen die erkend zijn voor uitzendarbeid wordt voor de belastbare bezoldigingen van uitzendkrachten die vanaf 1 oktober 2022 worden betaald of toegekend bovendien enkel toegestaan op voorwaarde dat zij op de door de Koning bepaalde wijze het akkoord hebben gekregen van de onderneming waarin de uitzendkrachten zijn tewerkgesteld om de in deze paragraaf bedoelde vrijstelling toe te passen.
Om de in deze paragraaf bedoelde vrijstelling van doorstorting van bedrijfsvoorheffing te verkrijgen, moet de werkgever, ter gelegenheid van zijn aangifte in de bedrijfsvoorheffing, het bewijs leveren dat de werknemers voor wie de vrijstelling wordt gevraagd ploegenarbeid hebben verricht en voor deze prestaties ploegenpremies hebben verkregen tijdens de periode waarop die aangifte betrekking heeft. De Koning bepaalt de nadere modaliteiten voor het leveren van dit bewijs.
Het bedrag van de bedrijfsvoorheffing dat op grond van de bepalingen van deze paragraaf niet in de Schatkist moet worden gestort, en dat in geen geval hoger kan zijn dan de bedrijfsvoorheffing die op de bezoldigingen van de werknemers op wie deze paragraaf van toepassing is, wordt ingehouden, wordt gereduceerd in verhouding tot de in artikel 2750/2 bedo
[... 1579 more characters]
```

### programme-act-2026 p-73f552ae7e0c95023b28fbf8 (context by lk-9961669c-8a82-4e68-95fb-433361188495)

```text
Artikel 13, 14, 1°, 15, 4°, en 16 treden in werking op de eerste dag van de maand die volgt op de maand waarin deze wet in het Belgisch Staatsblad wordt bekendgemaakt en is van toepassing op vanaf diezelfde datum toegekende of betaalbaar gestelde dividenden.
Voor dividenden zoals bedoeld in artikel 171, 3° septies, van hetzelfde Wetboek, voortkomend uit liquidatiereserves toegevoegd op 31 december 2025 én betaalbaar gesteld voor de inwerkingtreding bedoeld in het eerste lid, blijft de aanslagvoet vermeld in artikel 171, 3° septies, a), derde streepje, van hetzelfde Wetboek van toepassing.
Voor dividenden zoals bedoeld in artikel 269, § 1, 8°, van hetzelfde Wetboek, voortkomend uit liquidatiereserves toegevoegd op 31 december 2025 én betaalbaar gesteld voor de inwerkingtreding bedoeld in het eerste lid, blijft de aanslagvoet vermeld in artikel 269, § 1, 8°, a), derde streepje, van hetzelfde Wetboek, van toepassing.
Afdeling 3. - Vrijstelling doorstorting bedrijfsvoorheffing
```

### kb-wib-92-amendment-royal-decree-2026-11-20-correction-factor p-160e4420d8f4ab4e68a49326 (context by lk-9961669c-8a82-4e68-95fb-433361188495)

```text
Tekst
```

### kb-wib-92-amendment-royal-decree-2026-11-20-correction-factor p-d0d0aaaf4afae404c69d6a0b (cited by lk-9961669c-8a82-4e68-95fb-433361188495)

```text
Artikel 1. In artikel 952, van het KB/WIB 92, ingevoegd bij het koninklijk besluit van 22 augustus 2006 en laatstelijk gewijzigd bij het koninklijk besluit van 22 juli 2026 worden de volgende wijzigingen aangebracht:
a) in paragraaf 1, eerste lid, worden de woorden "twee afzonderlijke aangiften in de bedrijfsvoorheffing overleggen volgens het in §§ 2 en 3 vermelde onderscheid" vervangen door de woorden "drie afzonderlijke aangiften in de bedrijfsvoorheffing overleggen volgens het in de paragrafen 2, 3 en 3/1 vermelde onderscheid";
b) in paragraaf 1, tweede lid, worden de woorden "drie afzonderlijke aangiften in de bedrijfsvoorheffing over te leggen volgens het in de §§ 2, 3 en 3bis vermelde onderscheid" vervangen door de woorden "vier afzonderlijke aangiften in de bedrijfsvoorheffing over te leggen volgens het in de paragrafen 2, 3, 3/1 en 3bis vermelde onderscheid";
c) er wordt een paragraaf 3/1 ingevoegd, luidende:
" § 3/1. De derde aangifte in de bedrijfsvoorheffing heeft uitsluitend betrekking op de correctie van het bedrag van de bedrijfsvoorheffing dat ten gevolge van de toepassing van de in artikel 2750/2 van het Wetboek van de inkomstenbelastingen 1992 bedoelde correctiefactor effectief niet in de Schatkist moet worden gestort. Deze aangifte moet de volgende specifieke vermeldingen bevatten:
a) in het vak "aard der inkomsten":
1° voor de bezoldigingen die worden betaald of toegekend tussen 1 januari 2027 en 31 december 2027: code 92;
2° voor de bezoldigingen die worden betaald of toegekend tussen 1 januari 2028 en 31 december 2028: code 93;
3° voor de bezoldigingen die worden betaald of toegekend vanaf 1 januari 2029: code 94;
b) in het vak "belastbare inkomsten" een positief bedrag gelijk aan het totaal van het bedrag van de vrijstelling van doorstorting van bedrijfsvoorheffing dat voor die periode in het vak "verschuldigde bedrijfsvoorheffing" van één of meerdere in paragraaf 3 bedoelde tweede aangiftes werd opgenomen;
c) in het vak "verschuldigde bedrijfsvoorheffing" een positief bedrag gelijk aan het bedrag dat in het vak "belastbare inkomsten" werd ingevuld, vermenigvuldigd met het percentage dat wordt bekomen door 100 pct. te verminderen met de in artikel 2750/2 van het Wetboek van de inkomstenbelastingen 1992 bedoelde correctiefactor.";
d) in paragraaf 3bis, enig lid, inleidende zin, worden de woorden "derde aangifte in de bedrijfsvoorheffing" vervangen door de woorden "vierde aangifte in de bedrijfsvoorheffing";
e) paragraaf 3bis, enig lid, b), wordt aangevuld met de woorden ", gereduceerd in verhouding tot de in artikel 2750/2 van hetzelfde Wetboek bedoelde correctiefactor";
f) paragraaf 3bis, enig lid, c), wordt aangevuld met de woorden ", gereduceerd in verhouding tot de in artikel 2750/2 van hetzelfde Wetboek bedoelde correctiefactor".
```

### kb-wib-92-amendment-royal-decree-2026-11-20-correction-factor p-cecef2ba15bc42409d3b7211 (cited by lk-9961669c-8a82-4e68-95fb-433361188495)

```text
Art. 2. Dit besluit treedt in werking op 1 januari 2027 en is van toepassing op de bezoldigingen die vanaf die datum worden betaald of toegekend.
```

### kb-wib-92-amendment-royal-decree-2026-11-20-correction-factor p-2f6bf02d128c6d1fbd1d1c1d (context by lk-9961669c-8a82-4e68-95fb-433361188495)

```text
Art. 3. De minister die bevoegd is voor Financiën is belast met de uitvoering van dit besluit.
```

### tax-financial-provisions-act-2022-11-20 p-5faa41b7d15c0bd78de7ff1e (context by lk-beda6ec3-e0fc-4f2f-b2a7-4ec0d9306eb4)

```text
Art. 49. In artikel 2752, § 4, laatstelijk gewijzigd bij de wet van 28 maart 2022, worden tussen het derde en het vierde lid, twee leden ingevoegd, luidende:
"Voor de vaststelling van de tijd die betrekking heeft op het zeevervoersgedeelte wordt enkel het gedeelte dat betrekking heeft op het vervoer op zee in aanmerking genomen. Het vervoer op rivieren of kanalen wordt niet als zeevervoer aangemerkt. Het vervoer op waterwegen van maritieme aard, wordt evenmin als zeevervoer aangemerkt, behalve indien het deel uitmaakt van een langer traject over zee.
Voor de toepassing van dit artikel moet onder zee, de zee worden begrepen die wordt begrensd door de laagwaterlijn van de kust van België als bedoeld in de wet van 6 oktober 1987 tot bepaling van de breedte van de territoriale zee van België evenals de basislijn van de territoriale zee van elke andere Staat, zoals bedoeld in het Verdrag van de Verenigde Naties inzake het recht van de zee.".
```

### tax-financial-provisions-act-2022-11-20 p-0aa0eaf49c8a3796dbdc04f4 (cited by lk-beda6ec3-e0fc-4f2f-b2a7-4ec0d9306eb4)

```text
Art. 50. In artikel 275-5, § 5, van hetzelfde Wetboek, laatstelijk gewijzigd bij de wet van 28 maart 2022, worden de volgende wijzigingen aangebracht: (ERR van 05-12-2022, p. 89221)
1° in het eerste lid wordt de inleidende zin vervangen door wat volgt:
"Voor de toepassing van dit artikel worden de volgende ondernemingen, indien die krachtens artikel 270, eerste lid, 1°, schuldenaar zijn van de bedrijfsvoorheffing op de in vierde en vijfde lid bedoelde belastbare bezoldigingen en op voorwaarde dat de genoemde voorheffing volledig op die bezoldigingen wordt ingehouden, eveneens aangemerkt als ondernemingen waar ploegenarbeid wordt verricht:";
2° in het derde lid worden de woorden "3 pct." vervangen door de woorden "18 pct.";
3° in het vierde lid worden de woorden "In afwijking van paragraaf 1 geldt de vrijstelling van bedrijfsvoorheffing" vervangen door de woorden "De in deze paragraaf bedoelde vrijstelling van doorstorting van bedrijfsvoorheffing geldt";
4° tussen het vijfde en het zesde lid wordt een lid ingevoegd, luidende:
"De in deze paragraaf bedoelde vrijstelling van doorstorting van bedrijfsvoorheffing wordt enkel toegekend voor zover het bezoldigingen betreft voor werknemers die, overeenkomstig de arbeidsregeling waarin zij tewerkgesteld zijn, over de betrokken maand waarvoor het voordeel wordt gevraagd, tenminste een derde van hun arbeidstijd in ploegverband werken in onroerende staat verrichten op locatie. Perioden van schorsing van de uitvoering van de arbeidsovereenkomst zonder loon, worden niet in aanmerking genomen. Voor de toepassing van deze norm omvat:
- de teller: het aantal effectief in ploegverband gepresteerde arbeidsuren evenals de uren waarvoor de uitvoering van de arbeidsovereenkomst werd geschorst en waarvoor het loon door de werkgever werd doorbetaald, indien kan worden aangetoond dat de betrokken werknemer, overeenkomstig zijn arbeidsregeling, in ploegverband werken in onroerende staat op locatie zou verrichten;
- de noemer: het totaal aantal effectief gepresteerde arbeidsuren evenals het totale aantal uren waarvoor de uitvoering van de arbeidsovereenkomst werd geschorst maar waarvoor het loon wordt doorbetaald.";
5° het tiende lid wordt opgeheven.
```

### tax-financial-provisions-act-2022-11-20 p-039fb0b7577a7852610495b6 (context by lk-beda6ec3-e0fc-4f2f-b2a7-4ec0d9306eb4)

```text
Art. 51. In artikel 27512 van hetzelfde Wetboek, ingevoegd bij de wet van 20 december 2020 en gewijzigd bij de wetten van 27 juni 2021 en 21 januari 2022, worden de volgende wijzigingen aangebracht:
1° in paragraaf 2, derde lid, worden de woorden "WIB 92" opgeheven;
2° paragraaf 3, tweede lid, wordt aangevuld met de zin "Opleidingen die geheel of gedeeltelijk worden gefinancierd via een door de overheid gesubsidieerd opleidingsverlof, komen niet in aanmerking.";
3° in paragraaf 4, derde lid, worden de woorden "de totale bezoldiging" vervangen door de woorden "de in deze paragraaf bedoelde belastbare bezoldigingen".
```

### economic-growth-social-cohesion-act-2018-03-26 p-25fe60fca0642f935065d107 (context by lk-beda6ec3-e0fc-4f2f-b2a7-4ec0d9306eb4)

```text
Art. 73. Artikel 72 treedt in werking op de eerste dag van de maand die volgt op het verstrijken van een termijn van tien dagen die ingaat de dag na de bekendmaking ervan in het Belgisch Staatsblad en is van toepassing op de vergoedingen die worden betaald of toegekend vanaf 1 januari 2018, met uitzondering van de vergoedingen tot volledig of gedeeltelijk herstel van een tijdelijke derving van winst of baten die reeds vóór 1 januari 2018 werden vastgesteld of vermoed en van de vergoedingen tot volledig of gedeeltelijk herstel van een tijdelijke derving van winst of baten die vanaf 1 januari 2018 werden vastgesteld of vermoed en verbonden zijn aan een belastbaar tijdperk dat vóór de datum van inwerkingtreding van het artikel wordt afgesloten.
HOOFDSTUK 7. - Vrijstelling van doorstorting van bedrijfsvoorheffing
```

### economic-growth-social-cohesion-act-2018-03-26 p-2a1735492197e926af86c112 (cited by lk-beda6ec3-e0fc-4f2f-b2a7-4ec0d9306eb4)

```text
Art. 74. In artikel 2755 van het Wetboek van de inkomstenbelastingen 1992, ingevoegd bij de wet van 23 december 2005 en laatstelijk gewijzigd bij de wet van 26 december 2015 worden de volgende wijzigingen aangebracht :
1° in paragraaf 1, eerste lid, worden de woorden "van de belastbare bezoldigingen" vervangen door de woorden "van het totaal van de belastbare bezoldigingen van al de werknemers op wie deze paragraaf van toepassing is samen";
2° in paragraaf 1, derde lid, worden de woorden "in hoofde van wie de vrijstelling wordt gevraagd" vervangen door de woorden "voor wie de vrijstelling voorzien in dit artikel wordt gevraagd";
3° in paragraaf 1, vierde lid, worden de woorden "voor zover het bezoldigingen betreft" ingevoegd tussen de woorden "wordt enkel toegekend" en de woorden "voor werknemers die";
4° het artikel wordt aangevuld met een paragraaf 5 luidende :
" § 5. In afwijking van de vorige paragrafen worden voor de toepassing van dit artikel eveneens verstaan onder ondernemingen waar ploegenarbeid wordt verricht :
- de ondernemingen waar het werk wordt verricht in één of meerdere ploegen van minstens twee personen, die hetzelfde of complementair werk doen zowel qua inhoud als qua omvang;
- en in zover het gaat om werken bedoeld in artikel 20, § 2, van het koninklijk besluit nr. 1 van 29 december 1992 met betrekking tot de regeling voor de voldoening van de belasting over de toegevoegde waarde.
Voor de ondernemingen bedoeld in het eerste lid, wordt een bruto-uurloon van minstens 13,75 euro gelijkgesteld met een ploegenpremie als bedoeld in § 1, eerste lid.
Voor de ondernemingen bedoeld in het eerste lid wordt de vrijstelling bedoeld in paragraaf 1 bepaald op 3 pct. van het totaal van de belastbare bezoldigingen van al de betrokken werknemers samen.
In afwijking van paragraaf 1 geldt de vrijstelling van bedrijfsvoorheffing enkel voor de belastbare bezoldigingen van de werknemers die in ploegverband werken in onroerende staat verrichten op locatie.
De in het vorige lid bedoelde belastbare bezoldigingen, ploegenpremies inbegrepen, zijn de overeenkomstig artikel 31, tweede lid, 1° en 2°, vastgestelde belastbare bezoldigingen van de werknemers met uitsluiting van de premies, het vakantiegeld, de eindejaarspremie en de achterstallige bezoldigingen.
De ondernemingen die erkend zijn voor uitzendarbeid die uitzendkrachten ter beschikking stellen van ondernemingen bedoeld in het eerste lid, zijn voor wat betreft de vrijstelling van doorstorting van bedrijfsvoorheffing op de belastbare bezoldigingen van deze uitzendkrachten, gelijkgesteld met die ondernemingen.
Het bedrag bedoeld in het tweede lid wordt jaarlijks geïndexeerd overeenkomstig artikel 178, § 4.
Vanaf 1 januari 2019 bedraagt het percentage bedoeld in het derde lid 6 pct. en vanaf 1 januari 2020 bedraagt het percentage 18 pct.".
```

### economic-growth-social-cohesion-act-2018-03-26 p-3e5318dd317914cb8317a67e (context by lk-beda6ec3-e0fc-4f2f-b2a7-4ec0d9306eb4)

```text
Art. 75. Dit hoofdstuk is van toepassing op de bezoldigingen die vanaf 1 januari 2018 worden betaald of toegekend.
HOOFDSTUK 8. - Financiële bepalingen
Afdeling 1. - Wijziging van het koninklijk besluit van 14 november 2008 tot uitvoering van de crisismaatregelen voorzien in de wet van 22 februari 1998 tot vaststelling van het organiek statuut van de Nationale Bank van België, voor wat betreft de oprichting van het Garantiefonds voor financiële diensten
```

### pc124-cao-2006-02-09-fbz-contribution-binding-royal-decree-2006-08-05 p-1c03b2465496a3f867e6b7fd (context by lk-f8bfb664-d06f-4fe4-b4b1-d9bf6652bec5)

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

### pc124-cao-2006-02-09-fbz-contribution-binding-royal-decree-2006-08-05 p-54a45c9dc22841b49021946f (cited by lk-f8bfb664-d06f-4fe4-b4b1-d9bf6652bec5)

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

### pc124-cao-2006-02-09-fbz-contribution-binding-royal-decree-2006-08-05 p-afa9a84d7aecffce3f4adb75 (context by lk-f8bfb664-d06f-4fe4-b4b1-d9bf6652bec5)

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

### pc124-cao-2006-02-09-fbz-contribution p-a62aae002e3b01b86450b873 (context by lk-f8bfb664-d06f-4fe4-b4b1-d9bf6652bec5)

```text
Artikel 1. Deze CAO is van toepassing op de Article 1 e r . La présente CCT est applicable aux
werkgevers van de ondernemingen die onder het employeurs des entreprises ressortissant à la
Paritair Comité voor het Bouwbedrijf ressorteren Commission paritaire de la construction et aux
en op de arbeiders die zij tewerkstellen, alsook op ouvriers qu'ils occupent, ainsi qu'aux agences
de uitzendkantoren voor de arbeiders die zij ter d'intérim qui mettent des intérimaires à la
beschikking stellen van bouwbedrijven. disposition des entreprises de construction.
Ze heeft tôt doel de berekeningswijze van de Elle a pour but de modifier le mode de calcul de la
forfaitaire bijdrage, bepaald in artikel 3 van de CAO cotisation forfaitaire, défini par l'article 3 de la CCT
van 3 juni 2004 tôt vaststelling van de forfaitaire du 3 juin 2004 fixant la cotisation forfaitaire due au
bijdrage aan het Fonds voor bestaanszekerheid Fonds de sécurité d'existence des ouvriers de la
van de werklieden uit het bouwbedrijf, te wijzigen. construction.
Ze stelt tevens, in uitvoering van artikel 4 van de Elle fixe également, en exécution de l'article 4 de
voormelde CAO van 3 juni 2004, het la CCT du 3 juin 2004 précitée, le montant
kwartaalbedrag vast van de forfaitaire bijdrage aan trimestriel de la cotisation forfaitaire due au Fonds
het Fonds voor bestaanszekerheid van de de sécurité d'existence des ouvriers de la
werklieden uit het bouwbedrijf voor het 2 e , 3e en 4e construction pour les 2e, 3e et 4e trimestres de
kwartaal van 2006. 2006.
```

### pc124-cao-2006-02-09-fbz-contribution p-e2ae9596a79c95bbe4ce20b7 (cited by lk-f8bfb664-d06f-4fe4-b4b1-d9bf6652bec5)

```text
Artikel 2. Artikel 3 van de CAO van 3 juni 2004 tôt Article 2. L'article 3 de la CCT du 3 juin 2004
vaststelling van de forfaitaire bijdrage aan het fixant la cotisation forfaitaire au Fonds de sécurité
Fonds voor bestaanszekerheid van de werklieden d'existence des ouvriers de la construction est
uit het bouwbedrijf wordt vervangen door de remplacé par les dispositions suivantes:
volgende bepalingen:
"De verschuldigde bijdrage wordt voor het geheel "La cotisation due est calculée pour l'ensemble des
van de tewerkstellingen, in de zin van artikel 2, 1° occupations, au sens de l'article 2, 1° de l'AR du
van het KB van 16 mei 2003 tôt uitvoering van 16 mai 2003 pris en exécution du Chapitre 7 du
hoofdstuk 7 van titel IV van de programmawet van Titre IV de la loi-programme du 24 décembre 2002
24 december 2002 (I), betreffende de (I), visant à harmoniser et à simplifier les régimes
harmonisering en vereenvoudiging van de de réductions de cotisations de sécurité sociale,
regelingen inzake verminderingen van de sociale dont la catégorie d'employeur est égale à 024,
zekerheidsbijdragen, waarvoor de werkgevers- 026, 044, 054, 224, 226, 244 ou 254 et à
categorie gelijk is aan 024, 026, 044, 054, 224, l'exception des occupations pour lesquelles la
226, 244 of 254 en met uitzondering van de caractéristique 'type de contrat d'apprentissage'
tewerkstellingen waarvoor het kenmerk 'type est mentionnée, comme suit :
leerovereenkomst' is aangeduid, als volgt
BEGISTR.-ENREGiSTR.
CAO 09/02/2006
Forfaitaire bijdrage FBZ
```

### pc124-cao-2006-02-09-fbz-contribution p-4d18492c68a21af2dc5df3ff (context by lk-f8bfb664-d06f-4fe4-b4b1-d9bf6652bec5)

```text
0 7 -03- 2006 CCT 09/02/2006
otisation forfaitaire FSE
1 3 -02- 200$, N°
berekend:
F x u (c) F x |J
Waarbij: Dont:
F = net kwartaalbedrag van de forfaitaire F = le montant trimestriel de la cotisation
bijdrage bedoeld in artikel 4 van deze forfaitaire, visé à l'article 4 de la présente
overeenkomst; convention;
|j = de prestatiebreuk bedoeld in artikel 2, 2° u = la fraction des prestations visée à l'article
van het KB van 16 mei 2003 tôt uitvoering van 2, 2° de l'AR du 16 mai 2003 pris en exécution
hoofdstuk 7 van titel IV van de programmawet du Chapitre 7 du Titre IV de la loi-programme
van 24 december 2002 (I), betreffende de du 24 décembre 2002 (I), visant à harmoniser
harmonisering en vereenvoudiging van de et à simplifier les régimes de réductions de
regelingen inzake verminderingen van de cotisations de sécurité sociale;
sociale zekerheidsbijdragen;
u (C) = de som, per werkgeverscategorie, van u (c) = la somme, par catégorie d'employeur, de
aile tewerkstellingen bedoeld in dit artikel. |j (c) toutes les occupations visées au présent
kan nietgroterzijn dan 1. article, u (C) ne peut être supérieur à 1.
In afwijking echter op de bepalingen van het Toutefois, par dérogation aux dispositions de
```

### pc124-cao-2026-10-15-flexi-jobs p-7fba6b603f381e55e7e74f7c (context by lk-f8bfb664-d06f-4fe4-b4b1-d9bf6652bec5)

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

### pc124-cao-2026-10-15-flexi-jobs p-aa28c3572e19e38f7dad0588 (cited by lk-f8bfb664-d06f-4fe4-b4b1-d9bf6652bec5)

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

### pc124-cao-2026-10-15-flexi-jobs p-81adee40570179287ab541c3 (context by lk-f8bfb664-d06f-4fe4-b4b1-d9bf6652bec5)

```text
artikel 1 zijn bijgevolg uitgesloten van alle conséquent exclus de tous les avantages
sectorale bestaanszekerheidsvoordelen. sectoriels de sécurité d'existence.
CAO flexi-jobs -15/10/2026 — CCT flexi-jobs - 4
```

### pc124-cao-2026-10-15-flexi-jobs p-b8fbfff853629a0e54116226 (context by lk-f8bfb664-d06f-4fe4-b4b1-d9bf6652bec5)

```text
Artikel 7. In de ondernemingen met een Article 7. Dans les entreprises disposant d'une
syndicale afvaardiging, wordt deze afvaardiging délégation syndicale, cette délégation est
geïnformeerd over het inzetten van flexi-jobs in informée du recours aux flexi-jobs dans
de onderneming. l'entreprise.
Hoofdstuk 4 - Geldigheidsduur Chapitre 4- Durée de validité
```

### pc124-cao-2026-10-15-flexi-jobs p-43803c41e23c3814476710f5 (cited by lk-f8bfb664-d06f-4fe4-b4b1-d9bf6652bec5)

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

### pc124-cao-2026-10-15-flexi-jobs p-f1240f4a203a0decb3b246ad (context by lk-f8bfb664-d06f-4fe4-b4b1-d9bf6652bec5)

```text
overeenkomst bepaalde uitsluitingen in elk convention cessent en tout état de cause de
gevalte vervallen. produire leurs effets.
```

### pc124-cao-2026-10-15-flexi-jobs p-e94e3231a2fd2049aec1685c (cited by lk-f8bfb664-d06f-4fe4-b4b1-d9bf6652bec5)

```text
Artikel 9. Deze collectieve arbeidsovereen­ Article 9. La présente convention collective de
komst vervangt de collectieve arbeidsovereen­ travail remplace la convention collective de
komst van 16juli 2026 betreffende de flexi-jobs travail du 16 juillet 2026 relative aux flexi-jobs
(registratienummer: 201194/CO/1240000). (numéro d'enregistrement : 201194/CO/
1240000).
CAO flexi-jobs -15/10/2026 — CCT flexi-jobs - 5
```

### rsz-fbz-table-2027-1 p-e5faa90d231c9c411bc0b653 (cited by lk-f8bfb664-d06f-4fe4-b4b1-d9bf6652bec5)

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

### rsz-fbz-table-2027-1 p-e193ee9a801d2969ed8c7dda (cited by lk-f8bfb664-d06f-4fe4-b4b1-d9bf6652bec5; excerpt; retrieve the complete passage with source.passages)

```text
Deze verlaagde forfaitaire bijdrage is van toepassing voor arbeiders die na 31 december 2026 in dienst getreden zijn en die in de 12 maanden voorafgaand aan de eerste indiensttreding bij de betrokken werkgever niet tewerkgesteld waren als arbeider ressorterend onder PC 124. | Cette cotisation forfaitaire réduite s'applique aux ouvriers entrés en service après le 31/12/2026 qui n'étaient pas occupés en tant qu'ouvriers relevant de la CP 124 dans les douze mois précédent la première entrée en service auprès de l'employeur concerné.
Om deze voorwaarde te controleren is een nieuwe controle tussen Dimona en DmfA ontwikkeld. Voor meer informatie hierover verwijzen we naar het tussentijds bericht in onze administratieve instructies | Une nouvelle mesure de contrôle a été développée entre la Dimona et la DmfA en vue de vérifier cette condition. Pour plus de renseignements à ce sujet, nous vous renvoyons à la communication intermédiaire de nos instructions administratives.
https://www.socialsecurity.be/employer/instructions/dmfa/nl/2026-3/intermediates#nieuwe-verlaagde-forfaitaire-bijdrage-bouwsector-20-10-2026 | https://www.socialsecurity.be/employer/instructions/dmfa/fr/2026-3/intermediates#nouvelle-cotisation-forfaitaire-reduite-dans-le-secteur-de-la-construction-20-10-2026
De verlaagde forfaitaire bijdrage is van toepassing in het kwartaal van de eerste indiensttreding bij de betrokken werkgever en in de 4 daaropvolgende kwartalen. Deze bijdrage is enkel van toepassing op tewerkstellingen binnen de werkgeverscategorieën 024, 026, 044 en 054 en niet op tewerkstellingen binnen de werkgeverscategorieën 224, 226, 244 en 254 van de uitzendsector. | La cotisation forfaitaire réduite s'applique au trimestre de la première entrée en service auprès de l’employeur concerné et au cours des 4 trimestres suivants. Cette cotisation s’applique exclusivement aux occupations relevant des catégories d’employeur 024, 026, 044 et 054, et pas aux occupations sous les catégories d’employeur 224, 226, 244 et 254 du secteur intérimaire.
In de DmfA wordt vanaf 2027/1 onder de bijdragecode 826 een type 3 voorzien. De nieuwe verlaagde forfaitaire bijdrage wordt niet geïnd voor leerlingen met werknemerskengetal 035, noch voor leerlingen die vanaf 1 januari van het jaar waarin ze 19 worden, aangegeven worden onder het werknemerskengetal 015 (met vermelding van type leerling). Deze forfaitaire bijdrage wordt niet geïnd voor de flexi werknemers. | À partir du 1er trimestre 2027, un type 3 sera prévu en DmfA sous le code cotisation 826. La nouvelle cotisation forfaitaire réduite n’est pas perçue pour les apprentis déclarés avec l’indice travailleur 035 ni pour les apprentis qui sont déclarés sous l’indice travailleur 015 à partir du 1er janvier de l’année au cours de laquelle ils atteignent 19 ans (avec indication du type d'apprenti). Cette cotisation forfaitaire n'est pas perçue pour les flexi-travailleurs.
De bestaande verlaagde forfaitaire bijdrage voor arbeiders -25 jaar die na 30 juni 2007 in dienst zijn getreden, wordt in alle werkgeverscategorieën (024/224/026/226/044/054/244/254) geleidelijk uitgefaseerd. Deze bijdrage geldt uitsluitend nog voor indiensttredingen tot uiterlijk 31 december 2026 en dit voor het kwartaal van indiensttreding bij de betrokken werkgever en de 7 daaropvolgende kwartalen. | La cotisation forfaitaire réduite existante pour les ouvriers de moins de 25 ans entrés en service après le 30/06/2007 est progressivement supprimée dans toutes les catégories d'employeurs (024/224/026/226/044/054/244/254). Cette cotisation ne reste valable que pour les entrées en service jusqu'au 31/12/2026, ce pour le trimestre d'entrée en service auprès de l'employeur concerné et au cours des 7 trimestres suivants.
De forfaitaire en procentuele bestaanszekerheidsbijdragen worden niet geïnd voor de flexi werknemers. (CAO van 16 juli 2026) | Les cotisations de sécurité d'existence forfaitaires et exprimées en pourcentage ne sont pas perçues pour les flexi-travailleurs (CCT du 16 juillet 2026).
BIJDRAGE BESTAANSZEKERHEID – COMMERCIËLE NEDERLANDSTALIGE WERKGEVERS PODIUMKUNSTEN | COTISATION DE SÉCURITÉ D'EXISTENCE – EMPLOYEURS COMMERCIAUX NEÉRLANDOPHONE
WERKGEVERSCATEGORIE 561 | CATÉGORIE EMPLOYEUR 561
Vanaf het eerste kwartaal 2027 wordt de RSZ belast met een extra inning voor de Nederlandstalige commerciële werkgevers van de podiumkunsten (PC 304). Deze bijdrage komt bovenop de reeds bestaande bijdragen binnen de sector. | À partir du premier trimestre 2027, l'ONSS sera chargé d'assurer une perception supplémentaire à l'encontre des employeurs commerciaux néerlandophones des arts de la scène (CP 304). Cette cotisation s'ajoute aux cotisations existantes dans le secteur.
Om de commerciële werkgevers van de podiumkunsten te kunnen onderscheiden van de andere werkgevers binnen de sector is een nieuwe werkgeverscategorie “561” gecreëerd. Het sociaal Fonds voor de Podiumkunsten van de Vlaamse Gemeenschap is de authentieke bron om de lijst van werkgevers samen te stellen. | Une nouvelle catégorie d'employeurs « 561 » a été créée afin de distinguer les employeurs commerciaux des arts de la scène des autres employeurs du secteur. Le sociaal Fonds voor de Podiumkunsten van de Vlaamse Gemeenschap fait office de source authentique en vue de constituer la liste des employeurs.
In de DmfA worden vanaf het eerste kwartaal 20
[... 2333 characters after]
```

### rsz-fbz-table-2027-1 p-b23d576641723cb8ce5c2895 (context by lk-f8bfb664-d06f-4fe4-b4b1-d9bf6652bec5)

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

### rsz-fbz-table-2027-1 p-dfed7e1544efde0d449a6201 (cited by lk-f8bfb664-d06f-4fe4-b4b1-d9bf6652bec5)

```text
Kwartaal 01/2027 Trimestre 01/2027
Tabel Fondsen voor Bestaanszekerheid
Tableau Fonds de Sécurité d'existence
Nieuw dit kwartaal
Nouveau ce trimestre
Gewijzigde bijdragen
Cotisations modifiées
Vanaf 1/2016 is dit een tweetalig document
A partir de 1/2016 ce document est bilingue
BIJDRAGEN VOOR BESTAANSZEKERHEID | TERUG | VOLGENDE
COTISATIONS DESTINÉES AU FONDS DE SÉCURITÉ D'EXISTENCE | RETOUR | SUIVANT
De RSZ int de werkgeversbijdragen voor fondsen voor bestaanszekerheid.
L'O.N.S.S. perçoit des cotisations patronales destinées aux fonds de sécurité d'existence.
De volgende tabel geeft een overzicht van deze fondsen (toestand op 1 januari 2027) met vermelding van het kengetal van de werkgeverscategorie.
Le tableau suivant donne un aperçu de ces fonds (situation au 1er janvier 2027) avec mention de l'indice de catégorie des employeurs.
Kolom A bevat de toepasselijke bijdragevoeten of de forfaitaire bedragen voor de arbeiders, kolom B deze voor bedienden. De categorieën met een (1) zijn voor sommige bedienden niet bijdrageplichtig.
La colonne A reprend les taux applicables ou les cotisations forfaitaires pour les ouvriers, la colonne B reprend les taux applicables pour les employés. Les catégories suivies de (1) ne sont pas redevables de cette cotisation pour certains employés.
Categorie | Benaming | Dénomination | onbegrensde lonen
Rémunérations non limitées
A | B
```

### rsz-fbz-table-2027-1 p-38f4bc3f882cf86bc8b4c4f1 (cited by lk-f8bfb664-d06f-4fe4-b4b1-d9bf6652bec5)

```text
024,026,044 en 054 | procentuele bijdrage Bouw | cotisation en pourcentage Construction
- 20 en meer | - 20 et plus | 13.27 | S.F./F.S.
- minder dan 20 | - moins de 20 | 14.77 | S.F./F.S.
Aanvullend pensioen | Pension sectorielle | - | 2.31
224,226,244 en 254 | procentuele bijdrage Bouw - Interim | cotisation en pourcentage Construction-Interim
- 20 en meer | - 20 et plus | 13.27 | -
- minder dan 20 | - moins de 20 | 14.77
- Sociaal Fonds Uitzendkrachten | - Fonds social intérimaires | 0
024 | forfaitaire bijdrage Bouw | cotisation forfaitaire Construction
- Algemeen | - Général | µ(c) x 644,00 EUR | -
- Forfaitaire bijdrage werknemers -25 | - Cotisation forfaitaire travailleurs -25 | µ(c) x 444,00 EUR
- Forfaitaire bijdrage nieuwe werknemer | - Cotisation forfaitaire nouveau travailleur | µ(c) x 384,00 EUR
026 | forfaitaire bijdrage Bouw | cotisation forfaitaire Construction
- Algemeen | - Général | µ(c) x 553,00 EUR | -
- Forfaitaire bijdrage werknemers -25 | - cotisation forfaitaire travailleur -25 | µ(c) x 353,00 EUR
- Forfaitaire bijdrage nieuwe werknemer | - Cotisation forfaitaire nouveau travailleur | µ(c) x 293,00 EUR
044 en 054 | forfaitaire bijdrage Bouw | cotisation forfaitaire Construction
- Algemeen | - Général | µ(c) x 633,00 EUR | -
- Forfaitaire bijdrage werknemers -25 | - cotisation forfaitaire travailleurs -25 | µ(c) x 433,00 EUR
- Forfaitaire bijdrage nieuwe werknemer | - Cotisation forfaitaire nouveau travailleur | µ(c) x 373,00 EUR
```

### rsz-fbz-table-2027-1 p-344628f79df41f2dd359507d (context by lk-f8bfb664-d06f-4fe4-b4b1-d9bf6652bec5)

```text
224 | forfaitaire bijdrage Bouw - Interim | cotisation forfaitaire Construction - Interim
- Algemeen | - Général | µ(c) x 644,00 EUR | -
- Forfaitaire bijdrage werknemers -25 | - Cotisation forfaitaire travailleurs -25 | µ(c) x 444,00 EUR
226 | forfaitaire bijdrage Bouw - Interim | cotisation forfaitaire Construction - Interim
- Algemeen | - Général | µ(c) x 553,00 EUR | -
- Forfaitaire bijdrage werknemers -25 | - Cotisation forfaitaire travailleurs -25 | µ(c) x 353,00 EUR
244 en 254 | forfaitaire bijdrage Bouw - Interim | cotisation forfaitaire Construction - Interim
- Algemeen | - Général | µ(c) x 633,00 EUR | -
- Forfaitaire bijdrage werknemers -25 | - Cotisation forfaitaire travailleurs -25 | µ(c) x 433,00 EUR
002 | Fond voor de vorming van de arbeiders in het aanvullend paritair comité van de werklieden (F.V.) | Fonds pour la formation des ouvriers en complément de la commission paritaire auxilliaire pour ouvriers (F.F.) | 0.15 | -
012 | Fond voor de vorming van de arbeiders in het aanvullend paritair comité van de werklieden | Fonds pour la formation des ouvriers en complément de la commission paritaire auxilliaire pour ouvriers | F.V. / F.F. | S.F./F.S.
210 | Fond voor de vorming van de arbeiders in het aanvullend paritair comité van de werklieden (F.V.) | Fonds pour la formation des ouvriers en complément de la commission paritaire auxilliaire pour ouvriers (F.F.) | 0.15 | S.F./F.S.
007 | Bank- en beleggingsdiensten | Services bancaires et d'investissement | 0.75 | 0.75
008 | Dienstverlening aan en de ondersteuning van het bedrijfsleven en de zelfstandigen | Prestation de services et de soutine aux entreprises et aux indépendants | 0.1 | 0.1
010,013(1),029, 059 | Sociaal Fonds der Bedienden (S.F.) | Fonds social des Employés (F.S.) | - | 0.23
017 en 417 | Horeca | Horeca
Sectoraal aanvullend pensioen volledige bijdrage | Fonds sectoriel de pension cotisation complète | 1.1000000000000001 | 1.1000000000000001
017, 317 en 417 | Horeca | Horeca
50 en meer werknemers | - 50 travailleurs et plus | 1.45 | 1.45
minder dan 50 werknemers | - moins de 50 travailleurs | 1.4 | 1.4
```

### rsz-fbz-table-2027-1 p-4ad85ce4595efc006c48d26b (context by lk-f8bfb664-d06f-4fe4-b4b1-d9bf6652bec5)

```text
373 | Sociale Werkplaatsen en maatwerkbedrijven (Vlaamse Gemeenschap) | Ateliers sociaux et entreprises de travail adapté (Communauté flamande) | 0.6 | 0.6
Sectoraal aanvullend pensioen volledige bijdrage | Pension sectorielle complémentaire cotisation complète | 0 | 0
473 | Beschutte werkplaatsen Vlaamse Gemeenschap | Entreprises de travail adapté (Communauté flamande) | 0.6 | 0.6
Sectoraal aanvullend pensioen volledige bijdrage | Pension sectorielle complémentaire cotisation complète | 0 | 0
200 | Sociaal fonds internationale handel | Fonds social du commerce international | F.V. / F.F. | 0.5
+
Pensioen volledige bijdrage volledige bijdrage | Pension sectorielle complémentaire cotisation complète | 1
211 | Gezins- en bejaardenhulp | Aide aux familles et aux personnes âgées
Sectoraal aanvullend pensioen volledige bijdrage | Pension sectorielle complémentaire cotisation complète | 0 | 0
230 | Petroleumsector | Secteur du pétrole | 0.2 | 0.2
Syndicale premie | Prime syndicale | 25,00 EUR | 25,00 EUR
283 | Afhandeling op luchthavens | Assistance dans les aéroports | 0.87 | 0.5
+
Sectoraal aanvullend pensioen volledige bijdrage | Pension sectorielle complémentaire cotisation complète | - | 1
303 | Filmproductie | Production de films | 0.32 | 0.32
320 | Begrafenisondernemingen | Entreprises de pompes funèbres | 13 | 13
Sectoraal aanvullend pensioen volledige bijdrage | Pension sectorielle complémentaire cotisation complète | 0.54 | 0.54
321 | Groothandelaars- verdelers in geneesmiddelen | Grossistes-répartiteurs en médicaments | 0.1 | 0.1
323 | Bioscoopzalen | Salles de cinéma | 0.35 | 0.35
369 | Orthopedische technologieën | Technologies orthopédiques | 0.4 | 0.4
```

