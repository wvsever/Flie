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
  "detail": "run by the remote factory executor at 4127be30033aeedfc55090e0999d8b948c425fcb"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 6.8,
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

## lk-151c7168-c1ff-48c7-8a03-8e8ceeb44e31

- inputSha256: `1f16bcac67109cbb9483947382b9b053d9679a83188846d661e62c2577a2a97e`
- dependencyDigests: `{}`
- passages: flexi-job-act-2015-11-16/p-f6d788e72396472b37b7e3fc (context), flexi-job-act-2015-11-16/p-f8eae5c28d960c8654cbb1c3 (cited), flexi-job-act-2015-11-16/p-e120ea10299a8aedf7039e1f (context), flexi-job-amendment-act-2026-06-28/p-15ae8ac41759c97e83b5db08 (context), flexi-job-amendment-act-2026-06-28/p-fdfbf393a43e7a6c6593fb10 (cited), flexi-job-amendment-act-2026-06-28/p-074b14f11a9ed9ae0afb2693 (context), flexi-job-amendment-act-2026-06-28/p-e8c2c4c81462d74c4d919076 (context), flexi-job-amendment-act-2026-06-28/p-0b37c0551110c6976e84df86 (cited), flexi-job-amendment-act-2026-06-28/p-333f981a6e34e58d16610be5 (context), programme-act-2023-12-22/p-9154f1ffffa8fa4dca85ce1d (context), programme-act-2023-12-22/p-c8b92979e91abdcd0887f4cd (cited), programme-act-2023-12-22/p-fe315faefa3700edbf2facb8 (context), programme-act-2023-12-22/p-80f36cd2ea2f1237dc3aaffc (context), programme-act-2023-12-22/p-16aab71845c2bb6471a5eab9 (cited), programme-act-2023-12-22/p-4fa31a2eeb171420f8845766 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-151c7168-c1ff-48c7-8a03-8e8ceeb44e31","kind":"financial","title":"Flexi-wage from 1 July 2026 (Act of 16 November 2015, art. 5): base wage at least equal to the CAO wage scale and a flexi-wage, without allowances under law, regulation or CAO, of at most 150 percent of the minimum base wage; a CAO can no longer set another ceiling","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"flexi-job-act-2015-11-16","passageId":"p-f8eae5c28d960c8654cbb1c3","quote":"§ 2. [4 Het basisloon als bedoeld in artikel 3, 2°, is minimaal gelijk aan het uurloon bepaald op basis van het baremieke loon dat geldt voor de door de flexi-jobwerknemer uitgeoefende functie en dat is bepaald door een collectieve arbeidsovereenkomst."},{"id":"e2","sourceId":"flexi-job-act-2015-11-16","passageId":"p-f8eae5c28d960c8654cbb1c3","quote":"Het flexiloon als bedoeld in artikel 3, 2°, met uitsluiting van de vergoedingen, premies en voordelen toegekend bij wettelijke of reglementaire bepalingen of collectieve arbeidsovereenkomsten, mag niet meer bedragen dan 150 % van het minimale basisloon zoals bepaald in paragraaf 2."},{"id":"e3","sourceId":"flexi-job-act-2015-11-16","passageId":"p-f8eae5c28d960c8654cbb1c3","quote":"Voor de flexi-jobwerknemers waarvoor geen baremiek loon is vastgesteld, is het basisloon minimaal gelijk aan het uurloon bepaald op basis van het gewaarborgd gemiddeld minimum maandinkomen zoals bepaald in de collectieve arbeidsovereenkomst nr. 43 van 2 mei 1988"},{"id":"e4","sourceId":"flexi-job-act-2015-11-16","passageId":"p-f8eae5c28d960c8654cbb1c3","quote":"is het basisloon minimaal gelijk aan het uurloon bepaald op basis van het baremieke loon dat geldt voor de door de werknemer uitgeoefende functie overeenkomstig de rechtspositieregeling die op hem van toepassing is."},{"id":"e5","sourceId":"flexi-job-act-2015-11-16","passageId":"p-f8eae5c28d960c8654cbb1c3","quote":"In afwijking van het eerste lid mag, voor activiteiten uitgevoerd binnen het paritair comité voor het hotelbedrijf (PC 302), het flexiloon niet meer bedragen dan 21 euro per uur. Dit bedrag wordt aangepast aan het indexcijfer der consumptieprijzen"},{"id":"e6","sourceId":"flexi-job-act-2015-11-16","passageId":"p-f8eae5c28d960c8654cbb1c3","quote":"In afwijking van het eerste lid bedraagt het basisloon als bedoeld in artikel 3, 2°, minimaal [5 11,19]5 euro per uur voor activiteiten uitgevoerd binnen het paritair comité voor het hotelbedrijf (PC 302)."},{"id":"e7","sourceId":"flexi-job-act-2015-11-16","passageId":"p-f8eae5c28d960c8654cbb1c3","quote":"Het aanvangsindexcijfer is dat van de maand januari 2024]6.]4"},{"id":"e8","sourceId":"flexi-job-act-2015-11-16","passageId":"p-f8eae5c28d960c8654cbb1c3","quote":"(6)<W 2026-06-28/03, art. 7, 019; Inwerkingtreding : 01-07-2026>"},{"id":"e9","sourceId":"flexi-job-amendment-act-2026-06-28","passageId":"p-fdfbf393a43e7a6c6593fb10","quote":"a) Paragraaf 1 wordt vervangen als volgt:"},{"id":"e10","sourceId":"flexi-job-amendment-act-2026-06-28","passageId":"p-0b37c0551110c6976e84df86","quote":"Art. 17. Deze wet treedt in werking op 1 juli 2026."},{"id":"e11","sourceId":"programme-act-2023-12-22","passageId":"p-c8b92979e91abdcd0887f4cd","quote":"tenzij een ander maximum is vastgesteld bij een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst."},{"id":"e12","sourceId":"flexi-job-act-2015-11-16","passageId":"p-f8eae5c28d960c8654cbb1c3","quote":"(4)<W 2023-12-22/06, art. 184, 014; Inwerkingtreding : 01-01-2024>"},{"id":"e13","sourceId":"programme-act-2023-12-22","passageId":"p-16aab71845c2bb6471a5eab9","quote":"in zoverre het ertoe leidt dat de artikelen 183, 2°, en 184 van die wet van toepassing zijn op flexi-jobarbeidsovereenkomsten gesloten vóór de bekendmaking van die wet in het Belgisch Staatsblad"}],"actor":{"text":"Employer paying a flexi-job worker.","evidenceIds":["e1","e2"]},"action":{"text":"Pay a base wage at least equal to the hourly wage derived from the CAO wage scale for the function exercised. The flexi-wage, not counting allowances, premiums and benefits granted by law, regulation or CAO, may not exceed 150 % of that minimum base wage. The earlier possibility of another ceiling by a generally binding CAO is no longer in the text.","evidenceIds":["e1","e2","e9","e11"]},"conditions":[{"text":"Where no wage scale has been set, the floor is the hourly wage derived from the guaranteed average minimum monthly income of national CAO no. 43; for workers outside the Act of 5 December 1968, the floor follows the wage scale under their statutory rules.","evidenceIds":["e3","e4"]}],"exceptions":[{"text":"For activities in the hotel and catering joint committee (PC 302) the flexi-wage has its own ceiling of EUR 21 per hour, indexed, instead of 150 % of the minimum base wage; the base wage there is at least EUR 11.19 per hour, indexed from January 2024.","evidenceIds":["e5","e6","e7"]}],"timing":[{"text":"The ceiling rule (art. 5, § 1, as replaced by art. 7 of the Act of 28 June 2026) applies from 1 July 2026.","evidenceIds":["e8","e9","e10"]},{"text":"The base-wage floor of § 2 was put in its present form by art. 184 of the Programme Act of 22 December 2023 from 1 January 2024. According to the Justel note under art. 194 of that Act, the Constitutional Court (judgment 8/2025) annulled that start insofar as art. 184 applied to flexi-job contracts concluded before the Act was published.","evidenceIds":["e12","e13"]}],"quantities":[{"text":"Ceiling 150 % of the minimum base wage; PC 302: ceiling EUR 21 per hour and minimum EUR 11.19 per hour (both before indexation).","evidenceIds":["e2","e5","e6"]}],"limitations":["Split on 25 December 2026 from lk-3d38dfbf-1900-4c07-9566-3b12f5a66ff9, which joined rules with different periods. This record holds the rule from 1 July 2026.","The rule from 1 January 2024 to 30 June 2026 is in lk-cdb90043-b5d4-4f6e-8333-844f0a4d060d.","The indexed PC 302 amounts are not in an archived legal text. The PC 302 amount is outside Flie's construction scope and recorded only as an exception. Applicability to construction: on the archived texts PC 124 is within the flexi-job scope from 1 July 2026 (flexi-job-act-2015-11-16 art. 2, p-c1e140d997c865da3fc9c4f9; flexi-job-scope-royal-decree-2026-08-30 art. 1, p-00a79072881f01be5483358c, which does not exclude PC 124). Cross-check 2026-12-08: the PC 124 agreement of 15 October 2026 excludes flexi-job work as a manual worker only for work to realise the structure on a temporary or mobile site within art. 50bis of the royal decree of 25 January 2001 for which the employer must provide basic safety training, except for pensioners meeting the basic safety training conditions; flexi-job contracts for all other activities remain possible. It denies flexi-job workers sector meal vouchers and subsistence-fund benefits (pc124-cao-2026-10-15-flexi-jobs arts. 3 to 6, p-6f96d149865dec9f0607a729, p-7298866a6eadbe7abb337dc1, p-fd31282f00801ccb013ac038, p-8b0f6ed37977fcfbed76c1f2, p-d4e3db47c08c1d863046aa36, p-7fba6b603f381e55e7e74f7c, p-aa28c3572e19e38f7dad0588); it sets no flexi-wage of its own. Whether that agreement has been made generally binding was not verified.","Cross-check 2026-12-08 (guidance, not law): fod-waso-flexi-job-contract confirms the archived art. 5 as amended from 1 July 2026: the basic wage is at least the hourly wage from the CAO or statutory wage scale for the function, or failing a scale, the hourly wage based on the guaranteed average minimum monthly income (p-3a45de8b31b14fddee31590d); the flexi-wage, excluding allowances, premiums and benefits granted by law, regulation or CAO, may not exceed 150 pct. of that minimum basic wage, while allowances granted under other sources (individual agreement or company policy) count toward the ceiling, and the ceiling is checked per pay period at each payment (p-bf97967a34eb7c838903f092). It gives the PC 302 floor as EUR 11.87 per hour from 1 March 2026 and the PC 302 ceiling, including allowances, as EUR 21 per hour from 1 July 2026, both indexed, which settles the indexed PC 302 floor only as guidance; flexi holiday pay is 7.67 pct. of the flexi-wage, paid with it (p-1d76f262cc08fadc971732e4). The guidance gives no PC 124 amount; a PC 124 floor would follow from the PC 124 wage scale for the function. Current force not certified.","Cross-check 2026-12-08 (parliamentary procedure page, not law): chamber-dossier-56k1526-flexi-jobs-act-2026 records the government bill on various flexi-job provisions as Chamber document 56K1526/001, filed 8 May 2026 under the art. 74 unicameral procedure (p-278dc5ace3cc1fd22fd571e4), urgency granted 13 May 2026 and adopted in plenary on 18 June 2026 (p-368910e35beffac6bab3f6af; adopted text 56K1526/009, p-307e6574642d962e9335739c), with the law dated 28 June 2026 and published in the Belgian Official Gazette of 2 July 2026, no. 144 (p-278dc5ace3cc1fd22fd571e4). This matches the archived Justel header of flexi-job-amendment-act-2026-06-28 (publication 2 July 2026, entry into force 1 July 2026, p-340eec42def611541c272f09). Current force not certified.","Cross-check 2026-12-09 (explanatory memorandum, not law; chamber-doc-56-1526-001-flexi-job-bill p-56bca15d94c0116030ebdfa8, p-95b3d10a7c74936c51f2ca9c; -006-flexi-job-second-report p-a56f0d9388c45e72385b57c3): the bill's art. 7 has the content of art. 7 of the Act of 28 June 2026 (the bill wrote '150 procent', the Act '150 %'); amendment 3 to art. 7 was rejected. The memorandum confirms the later-amendment line above and gives examples of what falls outside the ceiling when granted by law, regulation or CAO: overtime pay, premiums for night work or work on public holidays, and the year-end premium. Allowances, premiums and benefits granted individually on top of the basic wage stay under the 150 pct. ceiling, and the ceiling applies in the private and the public sector. The summary describes the ceiling as applying to the basic wage within the flexi-wage, whereas the Act's wording caps the flexi-wage excluding those allowances; the Act's wording governs. No PC 124 amount is given. Current force not certified.","Cross-check 2026-12-10 (Chamber documents, not law, and the French Justel text): chamber-doc-56-1526-008-flexi-job-plenary-amendment holds plenary amendments nos. 5 to 13 (e.g. no. 5 on art. 7, passage p-2c66aab763b6653acfce34c7), and chamber-doc-56-1526-009-flexi-job-text-plenary (passage p-0e1ad64bc585d4ec8cc1dd22) states that the text adopted by the plenary on 18 June 2026 'is dezelfde als de artikelen aangenomen in eerste lezing door de commissie (DOC 56 1526/004)', so none of those amendments changed the adopted text (an inference: 009 does not mention the amendments). This agrees with the 2026-12-09 line above, which found art. 7 of the bill to be art. 7 of the Act of 28 June 2026; the comparison of the Dutch text of 004 with the Act is recorded in lk-da1ed738-1dc5-438b-9676-17b76ec29844, not in this file. The French text of the Act (flexi-job-amendment-act-2026-06-28-fr) has the same art. 9 ('électronique', passage p-210a60781a586bdcc912e095), art. 14 ('sur la base trimestrielle', passage p-d273d0aadd11f816970ce730) and art. 17 (in force on 1 July 2026, passage p-4a7a012a6f054270c79469b0). Current force not certified.","Consolidated text of the Act of 16 November 2015 updated to 2 July 2026; later amendments were not checked. The Constitutional Court judgment mentioned under timing is not archived, only the Justel note.","Research proposition only; empty arrays do not establish the absence of conditions, exceptions or deadlines. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-3d38dfbf-1900-4c07-9566-3b12f5a66ff9","evidenceIds":["e2","e9"],"note":"This record holds the rule from 1 July 2026."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-01","evidenceIds":["e8","e10"],"note":"Art. 17 of the Act of 28 June 2026: in force 1 July 2026. The base-wage floor of § 2 is older (1 January 2024)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-17d16042-741b-4cb2-b832-ee1664c1d415

- inputSha256: `eb8a38a9bde565b839383c2490860c476eb80495edfa2595c89e43506d232342`
- dependencyDigests: `{}`
- passages: income-tax-code-art-275-5-income-2026/p-4500cac5b5f4a47e21e163d6 (context), income-tax-code-art-275-5-income-2026/p-8e67ee0e9ea68f8ac2f18d59 (cited), income-tax-code-art-275-5-income-2026/p-5df3128b5bbbadbb8420ed5f (context), fisconet-automatic-indexation-aj-2027/p-c805368b9ec2a5a4d4a78269 (context), fisconet-automatic-indexation-aj-2027/p-7e08c58e363af5664ffd56ef (cited), fisconet-automatic-indexation-aj-2027/p-71e6c7b8afdc8753127f4750 (context), income-tax-code-art-275-5-income-2026/p-d7356a0779aadeba1702d2fc (cited), income-tax-code-art-275-5-income-2026/p-54f596b7fda72274795960da (context), circular-2020-c-38-withholding-exemption-construction-teams/p-6490e9c4b767e939e1318d64 (context), circular-2020-c-38-withholding-exemption-construction-teams/p-4378bc5f9a5a0216fceb0c33 (cited), circular-2020-c-38-withholding-exemption-construction-teams/p-78e3f990d86dfb99d9e909a6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-17d16042-741b-4cb2-b832-ee1664c1d415","kind":"threshold","title":"Until 31 December 2026: minimum gross hourly wage of EUR 17.64 for the construction team-work exemption (art. 275/5, § 5 WIB 92, indexed amount for income 2026)","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"income-tax-code-art-275-5-income-2026","passageId":"p-8e67ee0e9ea68f8ac2f18d59","quote":"en in zover deze ondernemingen aan de betrokken werknemers in de voormelde ploeg een bruto-uurloon toekennen of betalen, voor inhouding van de persoonlijke sociale zekerheidsbijdrage, van minstens 17,64 euro (geïndexeerd bedrag)."},{"id":"e2","sourceId":"fisconet-automatic-indexation-aj-2027","passageId":"p-7e08c58e363af5664ffd56ef","quote":"Minimumbedrag van het bruto-uurloon dat wordt gelijkgesteld met een ploegenpremie 13,75 17,64"},{"id":"e3","sourceId":"income-tax-code-art-275-5-income-2026","passageId":"p-d7356a0779aadeba1702d2fc","quote":"[geïndexeerde bedragen - inkomsten 2026 - Automatische indexering - aanslagjaar 2027"},{"id":"e4","sourceId":"circular-2020-c-38-withholding-exemption-construction-teams","passageId":"p-4378bc5f9a5a0216fceb0c33","quote":"Op 1 januari van elk jaar wordt dat bedrag, desgevallend verhoogd bij toepassing van het achtste lid, aangepast"}],"actor":{"text":"Employer claiming the construction team-work withholding exemption of art. 275/5, § 5 WIB 92.","evidenceIds":["e1"]},"action":{"text":"Can apply the exemption in 2026 only insofar as it pays or grants the team employees concerned a gross hourly wage, before deduction of the personal social security contribution, of at least EUR 17.64.","evidenceIds":["e1","e2"]},"quantities":[{"text":"EUR 17.64 per hour (base amount EUR 13.75).","evidenceIds":["e1","e2"]}],"limitations":["LR5 improvement 2026-12-25: split from lk-3efcbd27-046d-4ef6-a470-6639d8fc0ebe, which joined rules with different periods. This record holds the indexed amount for 2026. The original keeps its text and history.","The amount for 2027 is not in the archive. Do not use EUR 17.64 from 1 January 2027 without checking the figure FOD Financiën publishes. The lasting rule is in lk-9d9c2292-bbc0-4915-94b3-6c6d2b0ac5f8.","The FOD Financiën indexation notice for assessment year 2027 lists the amount under the heading 'Aj. 2026'; for withholding tax that means remuneration paid in 2026. 13.75 x 132.68 / 103.42 = 17.64, so it follows from indexation alone. The amount for 2025 was EUR 17.27 (notice for assessment year 2026).","Read in the FisconetPlus versions of art. 275/5 WIB 92 (administrative consolidation, not the authentic Gazette text). Circular 2020/C/38 of 2 March 2020 is guidance; it does not bind courts.","The other conditions of the exemption are in lk-e43c62b9-0e40-4c9a-86ab-810506fca10b; the rule that not every team member must reach the wage is in lk-947a7889-0c75-4b3d-8346-cc35af856a2b.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"MIXED","relationships":[{"type":"SPLIT_FROM","target":"lk-3efcbd27-046d-4ef6-a470-6639d8fc0ebe","evidenceIds":["e1","e2"],"note":"This record holds the indexed amount for 2026."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e3","e4"],"note":"Indexed amount for income 2026; the amount is adjusted on 1 January each year."},"applicationUntil":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e4","e3"],"note":"Exclusive: a newly indexed amount applies from 1 January 2027."},"verifiedOn":"2026-12-25"}}
```

## lk-1d432c5d-54b7-4a26-ad8e-9decc879404a

- inputSha256: `d0bfb0d19c9460e07d88df2b3f4559edb5a01711a4f946b5e68671823a9a4e75`
- dependencyDigests: `{}`
- passages: flexi-job-amendment-act-2026-06-28/p-6d63e52d6e4c10e7e1cdb7e3 (cited), flexi-job-amendment-act-2026-06-28/p-c6f5a0242ba0c52a62d3e73c (cited), flexi-job-amendment-act-2026-06-28/p-15ae8ac41759c97e83b5db08 (context), flexi-job-amendment-act-2026-06-28-fr/p-fa011d5df092221a5d769d93 (context), flexi-job-amendment-act-2026-06-28-fr/p-6008674264da69b33a37f904 (cited), flexi-job-amendment-act-2026-06-28-fr/p-07b6008f6f9431ce412c520d (context), flexi-job-amendment-act-2026-06-28/p-79157afd5e9b7db46ba5f6a2 (context), fod-waso-flexi-job-contract/p-7148357db7f06282180cde17 (context), fod-waso-flexi-job-contract/p-a23911c037ba3c8ee0e6a138 (cited), fod-waso-flexi-job-contract/p-b8f789237b07cf1cb8cb899f (cited), fod-waso-flexi-job-contract/p-fc929c8e20320e1c90ae2658 (context), rsz-dmfa-flexi-scope/p-c4667aa2aa34afeee11a7ada (context), rsz-dmfa-flexi-scope/p-360445ae29d66f378a6bf956 (cited), rsz-dmfa-flexi-scope/p-db705241c5996aa45b0ad458 (cited), rsz-dmfa-flexi-scope/p-b89e5a0d356db49b73c46d42 (cited), rsz-dmfa-flexi-scope/p-9a308c5acea8b3510aa09e02 (context), rsz-dmfa-flexi-scope/p-ff6d88289049ddd57931dc16 (context), rsz-dmfa-flexi-scope/p-bf42e845795e588c17b7dfc4 (cited), rsz-dmfa-flexi-scope/p-298d563123627eabaf6d1f93 (context), chamber-doc-56-1526-001-flexi-job-bill/p-d205a8479b657bcc6e9e69b2 (context), chamber-doc-56-1526-001-flexi-job-bill/p-402f4fc8e31602263e1fe3ce (cited), chamber-doc-56-1526-001-flexi-job-bill/p-dd7c54d9d43c96410da25f0b (context), chamber-doc-56-1526-001-flexi-job-bill/p-074a1167b9357cd31c5bece3 (cited), chamber-doc-56-1526-001-flexi-job-bill/p-323c783c06d6c4f1ec893b8a (context), liantis-flexi-job-sector-exclusions/p-a64cb4ac99c9a9123b0b9c69 (context), liantis-flexi-job-sector-exclusions/p-deb2cae32b43a721a85a259f (cited), liantis-flexi-job-sector-exclusions/p-c85733714548a265aab1e442 (context), flexi-job-amendment-act-2026-06-28/p-e8c2c4c81462d74c4d919076 (context), flexi-job-amendment-act-2026-06-28/p-0b37c0551110c6976e84df86 (cited), flexi-job-amendment-act-2026-06-28/p-333f981a6e34e58d16610be5 (context), flexi-job-amendment-act-2026-06-28/p-4eff45fa94dc893726873988 (context), flexi-job-amendment-act-2026-06-28/p-6c98ee97b849e4e100b44a4d (cited), flexi-job-amendment-act-2026-06-28/p-d8bf1fc0357583b71a5cc000 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-1d432c5d-54b7-4a26-ad8e-9decc879404a","kind":"definition","title":"From 1 July 2026: the flexi-job rules apply to all employers and workers under the Act of 27 June 1969 unless a royal decree excludes them wholly or partly; a sector exclusion needs a sector agreement and a unanimous request to RSZ by 30 September (Act of 16 November 2015, art. 2, as replaced by the Act of 28 June 2026)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"flexi-job-amendment-act-2026-06-28","passageId":"p-c6f5a0242ba0c52a62d3e73c","quote":"Dit hoofdstuk is van toepassing op werknemers en werkgevers die onderworpen zijn aan de wet van 27 juni 1969"},{"id":"e2","sourceId":"flexi-job-amendment-act-2026-06-28","passageId":"p-c6f5a0242ba0c52a62d3e73c","quote":"kunnen de sociale partners overeenkomen om flexi-job tewerkstelling geheel of gedeeltelijk uit te sluiten"},{"id":"e3","sourceId":"flexi-job-amendment-act-2026-06-28","passageId":"p-c6f5a0242ba0c52a62d3e73c","quote":"De gehele of gedeeltelijke uitsluiting of toelating gebeurt bij in Ministerraad overlegd koninklijk besluit op unanieme vraag van het bevoegde paritair"},{"id":"e4","sourceId":"flexi-job-amendment-act-2026-06-28","passageId":"p-c6f5a0242ba0c52a62d3e73c","quote":"en op voorwaarde dat de sociale partners hierover een collectieve arbeidsovereenkomst hebben afgesloten op het niveau van het paritair"},{"id":"e5","sourceId":"flexi-job-amendment-act-2026-06-28","passageId":"p-c6f5a0242ba0c52a62d3e73c","quote":"De vraag tot uitsluiting of toelating bedoeld in voorgaande paragrafen wordt uiterlijk op 30 september aan de Rijksdienst voor sociale zekerheid tegen ontvangstbevestiging overgemaakt om te kunnen worden opgenomen in het eerstvolgende koninklijk besluit dat op 1 januari van het daaropvolgende jaar in werking treedt."},{"id":"e6","sourceId":"flexi-job-amendment-act-2026-06-28-fr","passageId":"p-6008674264da69b33a37f904","quote":"la demande unanime de la commission ou sous-commission paritaire"},{"id":"e7","sourceId":"flexi-job-amendment-act-2026-06-28","passageId":"p-c6f5a0242ba0c52a62d3e73c","quote":"een koninklijk besluit bepaalt de datum van inwerkingtreding van de toelating of uitsluiting telkens op 1 januari van het volgende kalenderjaar"},{"id":"e8","sourceId":"flexi-job-amendment-act-2026-06-28","passageId":"p-6d63e52d6e4c10e7e1cdb7e3","quote":"uitgesloten zijn van de in hoofdstuk 2 van diezelfde wet bedoelde flexi-jobregeling en niet opnieuw toegelaten zijn"},{"id":"e9","sourceId":"fod-waso-flexi-job-contract","passageId":"p-a23911c037ba3c8ee0e6a138","quote":"Daarnaast kunnen bepaalde sectoren of categorieën van werkgevers geheel of gedeeltelijk uitgesloten zijn."},{"id":"e10","sourceId":"fod-waso-flexi-job-contract","passageId":"p-a23911c037ba3c8ee0e6a138","quote":"De mogelijkheid bestaat evenwel voor de sectoren (of de bevoegde overheden in de publieke sector) om een gehele of gedeeltelijke uitsluiting te vragen."},{"id":"e11","sourceId":"fod-waso-flexi-job-contract","passageId":"p-b8f789237b07cf1cb8cb899f","quote":"Daarnaast moet er een systeem van toepassing zijn dat al de prestaties van de flexi-jobwerknemer registreert en bijhoudt."},{"id":"e12","sourceId":"rsz-dmfa-flexi-scope","passageId":"p-360445ae29d66f378a6bf956","quote":"Vanaf 1 juli 2026 wordt het systeem van de flexi-jobs in principe uitgebreid naar de gehele private en publieke sector. Een beperkt aantal sectoren of activiteiten blijft echter uitgesloten."},{"id":"e13","sourceId":"rsz-dmfa-flexi-scope","passageId":"p-db705241c5996aa45b0ad458","quote":"moet uiterlijk op 30 september aan de RSZ tegen ontvangstbevestiging worden overgemaakt om te kunnen worden opgenomen in het eerstvolgende koninklijk besluit dat op 1 januari van het daaropvolgende jaar in werking treedt"},{"id":"e14","sourceId":"rsz-dmfa-flexi-scope","passageId":"p-b89e5a0d356db49b73c46d42","quote":"op basis van door de RSZ controleerbare criteria"},{"id":"e15","sourceId":"rsz-dmfa-flexi-scope","passageId":"p-bf42e845795e588c17b7dfc4","quote":"Instructies 2026/4"},{"id":"e16","sourceId":"chamber-doc-56-1526-001-flexi-job-bill","passageId":"p-402f4fc8e31602263e1fe3ce","quote":"18. Gevraagd of de uiterlijke datum van 30 september voor"},{"id":"e17","sourceId":"chamber-doc-56-1526-001-flexi-job-bill","passageId":"p-074a1167b9357cd31c5bece3","quote":"Een lichte overschrijding van de termijn leidt dus"},{"id":"e18","sourceId":"chamber-doc-56-1526-001-flexi-job-bill","passageId":"p-074a1167b9357cd31c5bece3","quote":"Indien de aanvraag nog kan"},{"id":"e19","sourceId":"liantis-flexi-job-sector-exclusions","passageId":"p-deb2cae32b43a721a85a259f","quote":"Sectoren kunnen het gebruik van flexi-jobs uitsluiten of beperken. Dit gebeurt jaarlijks op 1 januari via een koninklijk besluit."},{"id":"e20","sourceId":"flexi-job-amendment-act-2026-06-28","passageId":"p-c6f5a0242ba0c52a62d3e73c","quote":"§ 7. In alle gevallen worden de artistieke, artistiek-technische en artistiek-ondersteunende functies die activiteiten omvatten zoals bepaald bij de wet van 16 december 2022 tot oprichting van de Kunstwerkcommissie en tot verbetering van de sociale bescherming van kunstwerkers uitgesloten van de flexi-jobs."},{"id":"e21","sourceId":"flexi-job-amendment-act-2026-06-28","passageId":"p-0b37c0551110c6976e84df86","quote":"Deze wet treedt in werking op 1 juli 2026."},{"id":"e22","sourceId":"flexi-job-amendment-act-2026-06-28","passageId":"p-6c98ee97b849e4e100b44a4d","quote":"Voor het jaar 2026 is een gehele of gedeeltelijke uitsluiting of toelating van sectoren mogelijk op kwartaalbasis."},{"id":"e23","sourceId":"flexi-job-amendment-act-2026-06-28","passageId":"p-d8bf1fc0357583b71a5cc000","quote":"kan de Koning, bij in Ministerraad overlegd besluit en tot uiterlijk 31 augustus 2026:"}],"actor":{"text":"Employers and workers subject to the Act of 27 June 1969 on social security for workers; for exclusions, the social partners of the joint committee or subcommittee.","evidenceIds":["e1","e2"]},"action":{"text":"The flexi-job chapter of the Act of 16 November 2015 applies to them, unless they are wholly or partly excluded. The social partners can agree to exclude flexi-jobs wholly or partly, or to allow them again; this takes a royal decree deliberated in the Council of Ministers.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Exclusion procedure in the Act (legislation, art. 2, §§ 2 and 5 of the Act of 16 November 2015 as replaced by art. 5 of the Act of 28 June 2026, Dutch and French texts): a whole or partial exclusion of a joint committee's sector takes a royal decree deliberated in the Council of Ministers, on the unanimous request of the competent joint committee or subcommittee and on condition that the social partners concluded a collective agreement on it at that level; the request must reach RSZ, against acknowledgement of receipt, by 30 September at the latest to be taken into the next royal decree entering into force on 1 January of the following year.","evidenceIds":["e3","e4","e5","e6"]},{"text":"An exclusion or new admission starts on 1 January of the next calendar year, on a date set by royal decree.","evidenceIds":["e7"]},{"text":"Art. 38, § 5/1 of the Income Tax Code 1992, as replaced by art. 4 of the 2026 Act, denies the flexi-job tax exemption on pay of workers excluded under art. 2, §§ 2-8 of the 2015 Act and not readmitted.","evidenceIds":["e8"]},{"text":"FOD WASO guidance (INSTRUCTION, not law): sectors (or public authorities) may request whole or partial exclusion, and certain sectors or categories of employers may be wholly or partly excluded; for the current scope it refers to the RSZ administrative instructions. It also says a system must apply that records and keeps all of the flexi-job worker's work.","evidenceIds":["e9","e10","e11"]},{"text":"RSZ DmfA instructions 2026/4 (INSTRUCTION, not law): from 1 July 2026 flexi-jobs are in principle open to the whole private and public sector with a limited number of sectors or activities excluded; a private-sector request for exclusion or readmission must reach RSZ by 30 September to be taken into the next royal decree in force on 1 January; exclusions must be defined by criteria RSZ can check.","evidenceIds":["e12","e13","e14","e15"]},{"text":"Parliamentary document (SECONDARY, not law): in the Council of State advice printed in bill 56K1526/001, asked whether the 30 September date is a time limit of order, the government's delegate answered that the remaining time is needed to draft and publish the royal decree, that a slight overrun does not automatically lead to exclusion from that decree, and that a request that can still be processed will be.","evidenceIds":["e16","e17","e18"]},{"text":"Liantis (SECONDARY_SOURCE, commentary, article dated 2 October 2026): sectors exclude or limit flexi-jobs each year on 1 January by royal decree after a sector agreement.","evidenceIds":["e19"]}],"exceptions":[{"text":"Artistic, artistic-technical and artistic-support functions that cover activities under the Act of 16 December 2022 on the Arts Work Commission are excluded from flexi-jobs in all cases (art. 2, § 7).","evidenceIds":["e20"]}],"timing":[{"text":"In force from 1 July 2026 (art. 17 of the Act of 28 June 2026).","evidenceIds":["e21"]},{"text":"For the year 2026 only, a whole or partial exclusion or admission of sectors was possible on a quarterly basis (art. 14).","evidenceIds":["e22"]},{"text":"Until 31 August 2026 at the latest the King could turn the partial admissions of the royal decree of 18 April 2024 into partial exclusions and keep the whole or partial exclusions of that decree (art. 15).","evidenceIds":["e23"]}],"limitations":["LR5 improvement 2026-12-25: split from lk-6c692831-196c-4578-9d02-624ca5cb7e9e, which joined rules with different periods. This record holds the general scope rule and the exclusion procedure from 1 July 2026. The original keeps its text and history.","Sources: flexi-job-amendment-act-2026-06-28 (the amending act as published, arts. 4, 5, 14, 15 and 17) and its French text. The consolidated Act of 16 November 2015 (flexi-job-act-2015-11-16) was not read here. Art. 2, §§ 3 and 4 set separate request routes for public employers; they are not summarised here.","The rule until 30 June 2026 is in lk-da1ed738-1dc5-438b-9676-17b76ec29844. Exclusions: lk-2be18f92-0652-46d2-b406-1ac7506c488a (royal decree of 30 August 2026, from 1 July 2026), lk-a1027d0e-c2b8-466e-b6e2-e7060bf88df8 (PC 121 from 1 January 2027) and lk-006307b3-6551-48dd-8636-663c23e1dee2 (PC 124 sector agreement, 1 July 2026 to 30 June 2027). The duty to send flexi-wage data to RSZ is in lk-65c5f8f4-794e-4220-9107-dac8a2359c7a.","Tax side: the Income Tax Code wording cited is the amending text, not a consolidated version; how that applies to the PC 124 exclusion was not analysed here.","White-collar workers in construction (PC 200) and other field-service sectors were checked only against the RSZ list, which does not name PC 200.","The Chamber documents 56K1526/001 to /009 are preparatory, not law; only the delegate's answer on the 30 September date is quoted.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"MIXED","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-01","evidenceIds":["e1","e21"],"note":"Act of 28 June 2026, arts. 5 and 17: the new art. 2 is in force from 1 July 2026."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived Act; later amendments not checked."},"verifiedOn":"2026-12-25"},"relationships":[{"type":"SPLIT_FROM","target":"lk-6c692831-196c-4578-9d02-624ca5cb7e9e","evidenceIds":["e1"],"note":"This record holds the general scope rule and the exclusion procedure from 1 July 2026."}]}
```

## lk-292aa63b-f3f3-44cf-910e-240daf39896e

- inputSha256: `19a359f64c49976e1c3d631c13e2bbd32d61b2b08741c2921cd5fd2d3ffd393c`
- dependencyDigests: `{}`
- passages: pc124-cao-2005-12-22-working-time/p-1cb175964a2c8a4ba378d5e7 (context), pc124-cao-2005-12-22-working-time/p-6a4a6acde2616fc0174c6872 (cited), pc124-cao-2005-12-22-working-time/p-13b09560f1ab1d8787bbded3 (context), pc124-cao-2005-12-22-working-time/p-5e30c0204028d7a496562ce2 (context), pc124-cao-2005-12-22-working-time/p-5b4bec81a6f29b54a9e07fb5 (cited), pc124-cao-2005-12-22-working-time/p-ea9a12fc8486400494fa0966 (context), pc124-cao-2005-12-22-working-time/p-f1b48c3367ead4ddac11371f (context), pc124-cao-2005-12-22-working-time/p-58aaff95c440fed03e42dc72 (cited), pc124-cao-2005-12-22-working-time/p-a0583a6602a169e2ac122523 (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-cfa653571ac8d1b9138c018e (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-b705527a45529e9b8f0c366d (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-9d7b8f1f72cfec6d4f68f80c (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-87feb53f60354fd0b4c92e82 (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-74f189313191ff89daab2d55 (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-66a1e38918ef52bef0ce542a (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-5c09db3f4534820de13fceff (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-3edf293105fda25cbf24b70d (context), collective-agreements-act-1968/p-a7ce1092ff0d21bb87c13459 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (cited), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-cao-2009-10-08-working-time-amendment/p-cbb77b635638f7e296100605 (context), pc124-cao-2009-10-08-working-time-amendment/p-185983b95ce1a685f9468f56 (cited), pc124-cao-2009-10-08-working-time-amendment/p-dcbce402e73e173f235012f8 (context), pc124-working-time-cao-binding-2010-06-13/p-23b8e09ba284f61f6ec9d16d (context), pc124-working-time-cao-binding-2010-06-13/p-322805a475836fc11b80d51f (cited), pc124-working-time-cao-binding-2010-06-13/p-737de68523fec37119a5d17e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-292aa63b-f3f3-44cf-910e-240daf39896e","kind":"exception","title":"Historical (1 January 2006 to 30 September 2009): PC 124 working-time CAO 2005 art. 54 (original 2005 wording, replaced from 1 October 2009): Saturday work in building-materials trade with the worker's consent and joint-committee authorisation; equal compensatory rest the next week","actor":{"text":"Building-materials trading undertaking within PC 124 and its manual worker serving customers on Saturday.","evidenceIds":["e5","e6"]},"action":{"text":"HISTORICAL wording (1 January 2006 - 30 September 2009): May derogate from the mandatory Saturday rest (art. 8) for that worker, with the worker's agreement and authorisation of the joint committee requested from its chair via a signatory employers' organisation or directly on a special form; the worker employed on Saturday is entitled to compensatory rest equal to the Saturday hours, granted on a fixed day in the following week.","evidenceIds":["e1","e2","e3","e4","e7","e8","e9","e10","e11","e12","e13"]},"conditions":[{"text":"Worker consent and prior PC authorisation.","evidenceIds":["e1","e2"]}],"timing":[{"text":"Compensatory rest during the following week on a fixed day; CAO in force 1 January 2006.","evidenceIds":["e12","e14"]},{"text":"General binding force: the agreement (78810/CO/124) was made generally binding by the royal decree of 24 September 2006 (Belgian Official Gazette of 15 December 2006, Ed. 2), which reproduces it as its annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement entered into force on 1 January 2006, less than a year before 15 December 2006, so it binds all PC 124 employers and workers within its scope (art. 31 of that Act) from 1 January 2006, for art. 54 in this wording until it was replaced from 1 October 2009.","evidenceIds":["e15","e16","e17","e18","e19","e20","e21","e22","e23"]},{"text":"Art. 54 in this wording ended on 30 September 2009: art. 3 of the agreement of 8 October 2009 replaces it, in force from 1 October 2009 (art. 4).","evidenceIds":["e24","e26","e25"]}],"quantities":[{"text":"Rest equal to the hours worked on Saturday.","evidenceIds":["e10","e11"]}],"limitations":["Research package rq-9e1edc5299b4526ed466fff784e030a6. Deposited bilingual PC 124 CAO of 22 December 2005 on the organisation of working time (78810/CO/124; FOD WASO copy, authority CAO). It was made generally binding by the royal decree of 24 September 2006 (Belgian Official Gazette of 15 December 2006, Ed. 2), archived as pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 (see timing). In force 1 January 2006 for an indefinite period (art. 58). The PDF interleaves Dutch and French columns line by line; quotes are exact Dutch line fragments including OCR errors (e.g. \"ondememingen\", \"tôt\", \"période\").","Art. 54 is cited here in its original 2005 wording, kept as a historical record; it is no longer the text in force. The CAO of 8 October 2009 (96322/CO/124, now archived as source pc124-cao-2009-10-08-working-time-amendment) replaced art. 54 with effect from 1 October 2009; the current wording is the subject of proposition lk-beeeaf8e-832c-4e0d-afe2-508c519f9396. The replacement keeps the worker's agreement, the Joint Committee authorisation and the request procedure (first and second paragraphs) in substance and changes the third paragraph: the compensatory rest of equal duration is granted either on a fixed day in the following week or, per block of 8 hours, as full days on a Monday. The CAO of 26 June 2023 (source pc124-cao-2023-06-26-working-time-organisation, art. 5) then adds a paragraph allowing Saturday delivery of building materials (ready-mixed concrete excepted) by specific authorisation under the same procedure and conditions, with at least the category II wage for workers serving customers in undertakings that actually deliver on Saturday (separate proposition lk-8d11ab0d-fdc4-4460-86a0-bbcbdcb0bed0). The CAO of 12 June 2014 inserts an art. 53bis on Saturday work by students (replaced in 2023). Flie records hours and schedules only; it computes no pay and approves no regime. No executable rule; empty collections do not imply absence.","Only for building-materials trade, not general construction sites. Art. 53 (spreading over six days by agreement for tide-dependent works, etc.) and art. 53bis (added 2014, Saturday students) are not covered. Art. 8 (e13) is context."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-6a4a6acde2616fc0174c6872","quote":"Artikel 54. In akkoord met de arbeider en mits"},{"id":"e2","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-6a4a6acde2616fc0174c6872","quote":"machtiging van het Paritair Comité voor het"},{"id":"e3","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-6a4a6acde2616fc0174c6872","quote":"Bouwbedrijf, mag er afgeweken worden van de"},{"id":"e4","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-6a4a6acde2616fc0174c6872","quote":"verplichte rust op zaterdag voor de arbeider die die"},{"id":"e5","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-6a4a6acde2616fc0174c6872","quote":"dag ten dienste staat van het cliënteel in de"},{"id":"e6","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-6a4a6acde2616fc0174c6872","quote":"ondernemingen voor de handel in bouwmaterialen."},{"id":"e7","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-6a4a6acde2616fc0174c6872","quote":"De aanvraag tôt machtiging moet worden"},{"id":"e8","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-6a4a6acde2616fc0174c6872","quote":"een bijzonder formulier."},{"id":"e9","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-6a4a6acde2616fc0174c6872","quote":"De werkman die op zaterdag wordt tewerkgesteld"},{"id":"e10","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-6a4a6acde2616fc0174c6872","quote":"heeft recht op een inhaalrust waarvan de duur"},{"id":"e11","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-6a4a6acde2616fc0174c6872","quote":"gelijk is aan de op zaterdag gepresteerde uren die"},{"id":"e12","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-6a4a6acde2616fc0174c6872","quote":"op een vaste dag in de loop van de volgende week"},{"id":"e13","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-5b4bec81a6f29b54a9e07fb5","quote":"eerste vijf dagen van de week met verplichte rust"},{"id":"e14","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-58aaff95c440fed03e42dc72","quote":"treedt in werking op 1 januari 2006. Zij wordt"},{"id":"e15","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-cfa653571ac8d1b9138c018e","quote":"BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE"},{"id":"e16","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-cfa653571ac8d1b9138c018e","quote":"24 SEPTEMBER 2006. — Koninklijk besluit waarbij algemeen"},{"id":"e17","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-9d7b8f1f72cfec6d4f68f80c","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage"},{"id":"e18","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-9d7b8f1f72cfec6d4f68f80c","quote":"overgenomen collectieve arbeidsovereenkomst van 22 december 2005,"},{"id":"e19","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-87feb53f60354fd0b4c92e82","quote":"op 23 februari 2006 onder het nummer 78810/CO/124)"},{"id":"e20","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-5c09db3f4534820de13fceff","quote":"1 januari 2006. Zij wordt gesloten voor een onbepaalde tijd."},{"id":"e21","sourceId":"collective-agreements-act-1968","passageId":"p-577d811dd337a771f8867700","quote":"De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald."},{"id":"e22","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e23","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e24","sourceId":"pc124-cao-2009-10-08-working-time-amendment","passageId":"p-185983b95ce1a685f9468f56","quote":"Artikel 3. Artikel 54 van de voormelde CAO van 22"},{"id":"e25","sourceId":"pc124-working-time-cao-binding-2010-06-13","passageId":"p-322805a475836fc11b80d51f","quote":"Art. 4. Deze overeenkomst treedt in werking op 1 oktober 2009."},{"id":"e26","sourceId":"pc124-cao-2009-10-08-working-time-amendment","passageId":"p-185983b95ce1a685f9468f56","quote":"vervangen: suivante:"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2006-01-01","evidenceIds":["e14","e20"],"note":"Art. 58: the agreement is in force from 1 January 2006."},"applicationUntil":{"status":"KNOWN","value":"2009-10-01","evidenceIds":["e24","e26","e25"],"note":"Exclusive. Arts. 3 and 4 of the agreement of 8 October 2009 (96322) replace art. 54 from 1 October 2009. The later wording is in lk-beeeaf8e-832c-4e0d-afe2-508c519f9396."},"verifiedOn":"2026-12-25"}}
```

## lk-2be18f92-0652-46d2-b406-1ac7506c488a

- inputSha256: `324f1fab3356a782e381a2930bf593e330052e6c0c30975e4d59cc11c204597c`
- dependencyDigests: `{}`
- passages: flexi-job-scope-royal-decree-2026-08-30/p-c0b328941813338028eb2e5a (context), flexi-job-scope-royal-decree-2026-08-30/p-00a79072881f01be5483358c (cited), flexi-job-scope-royal-decree-2026-08-30/p-e0dd85a907d3aa755f5684bf (context), rsz-dmfa-flexi-scope/p-def10e3e03c60e253fc4498f (context), rsz-dmfa-flexi-scope/p-370723642dec6a3e1d4aba54 (cited), rsz-dmfa-flexi-scope/p-911fa25ed8f1c1f0e3be4805 (context), rsz-dmfa-flexi-scope/p-ff6d88289049ddd57931dc16 (context), rsz-dmfa-flexi-scope/p-bf42e845795e588c17b7dfc4 (cited), rsz-dmfa-flexi-scope/p-298d563123627eabaf6d1f93 (context), flexi-job-scope-royal-decree-2026-08-30/p-06c0cf11838503d22d364829 (cited), flexi-job-scope-royal-decree-2026-08-30/p-1acae199663bcc13ec02e9b9 (context), news-flexi-job-scope-2026-06-22/p-f85f7a146ad51b701c895a7e (cited), news-flexi-job-scope-2026-06-22/p-cab3707f2a4dbc3f0b087ef7 (cited), news-flexi-job-scope-2026-06-22/p-383fd6fa27d169f3295488cc (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2be18f92-0652-46d2-b406-1ac7506c488a","kind":"exception","title":"From 1 July 2026: private sectors excluded from flexi-jobs by the royal decree of 30 August 2026: domestic workers (PC 323), agriculture (PC 144) and, in part, funeral undertakers (PC 320), horticulture (PC 145) and sea fishing (PC 143)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"flexi-job-scope-royal-decree-2026-08-30","passageId":"p-00a79072881f01be5483358c","quote":"Worden uitgesloten van het toepassingsgebied van hoofdstuk 2, afdelingen 1 tot 4, van de wet van 16 november 2015"},{"id":"e2","sourceId":"flexi-job-scope-royal-decree-2026-08-30","passageId":"p-00a79072881f01be5483358c","quote":"1° de dienstboden en hun werkgevers"},{"id":"e3","sourceId":"flexi-job-scope-royal-decree-2026-08-30","passageId":"p-00a79072881f01be5483358c","quote":"2° het paritair comité voor de begrafenisondernemers (PC 320), met uitzondering van de handarbeiders die activiteiten uitoefenen zoals bedoeld in artikel 2/4, tweede lid, van de wet van 27 juni 1969"},{"id":"e4","sourceId":"flexi-job-scope-royal-decree-2026-08-30","passageId":"p-00a79072881f01be5483358c","quote":"3° het paritair comité voor de landbouw (PC 144);"},{"id":"e5","sourceId":"flexi-job-scope-royal-decree-2026-08-30","passageId":"p-00a79072881f01be5483358c","quote":"4° het paritair comité voor het tuinbouwbedrijf (PC 145), met uitzondering van de in artikel 1, § 1, van het koninklijk besluit van 17 maart 1972"},{"id":"e6","sourceId":"flexi-job-scope-royal-decree-2026-08-30","passageId":"p-00a79072881f01be5483358c","quote":"5° het paritair comité voor de zeevisserij (PC 143), met uitzondering van het walpersoneel tewerkgesteld bij werkgevers onder de werkgeverscategorie 019 en het personeel van de pakhuizen tewerkgesteld bij werkgevers onder de werkgeverscategorie 086."},{"id":"e7","sourceId":"rsz-dmfa-flexi-scope","passageId":"p-370723642dec6a3e1d4aba54","quote":"Geheel of gedeeltelijke sectoruitsluitingen (Opt-outs)"},{"id":"e8","sourceId":"rsz-dmfa-flexi-scope","passageId":"p-370723642dec6a3e1d4aba54","quote":"Dienstboden (PC 323 - werkgeverscategorie 037)"},{"id":"e9","sourceId":"rsz-dmfa-flexi-scope","passageId":"p-bf42e845795e588c17b7dfc4","quote":"Instructies 2026/4"},{"id":"e10","sourceId":"flexi-job-scope-royal-decree-2026-08-30","passageId":"p-00a79072881f01be5483358c","quote":"a) het aanleggen en/of onderhouden van parken, tuinen, sportterreinen, recreatieterreinen, groene zones, begraafplaatsen, met inbegrip van begraafplaatsen van vreemde militairen in België;"},{"id":"e11","sourceId":"flexi-job-scope-royal-decree-2026-08-30","passageId":"p-00a79072881f01be5483358c","quote":"b) het aanleggen en/of onderhouden in eigen beheer van parken, tuinen, sportterreinen, recreatieterreinen of groene zones, wanneer de werklieden van de onderneming hoofdzakelijk aan deze activiteiten zijn tewerkgesteld;"},{"id":"e12","sourceId":"flexi-job-scope-royal-decree-2026-08-30","passageId":"p-06c0cf11838503d22d364829","quote":"Dit besluit treedt in werking op 1 juli 2026."},{"id":"e13","sourceId":"news-flexi-job-scope-2026-06-22","passageId":"p-f85f7a146ad51b701c895a7e","quote":"Hoort bij Ministerraad van 20 juni 2026"},{"id":"e14","sourceId":"news-flexi-job-scope-2026-06-22","passageId":"p-f85f7a146ad51b701c895a7e","quote":"kan daarbij tot uiterlijk 31 augustus 2026 de gedeeltelijke toelatingen omvormen tot gedeeltelijke"},{"id":"e15","sourceId":"news-flexi-job-scope-2026-06-22","passageId":"p-f85f7a146ad51b701c895a7e","quote":"Het huidige ontwerp van koninklijk besluit voert deze delegatie uit voor de sectoren die aangaven dat ze"},{"id":"e16","sourceId":"news-flexi-job-scope-2026-06-22","passageId":"p-cab3707f2a4dbc3f0b087ef7","quote":"Het ontwerp wordt ter advies voorgelegd aan de Raad van State."}],"actor":{"text":"Employers and workers of the private sectors named in art. 1 of the royal decree of 30 August 2026.","evidenceIds":["e1"]},"action":{"text":"Are excluded from chapter 2, sections 1 to 4, of the Act of 16 November 2015, so no flexi-jobs under it: (1) domestic workers and their employers (PC 323); (2) funeral undertakers (PC 320), in part; (3) agriculture (PC 144); (4) horticulture (PC 145), in part; (5) sea fishing (PC 143), in part.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"conditions":[{"text":"RSZ DmfA instructions 2026/4 (INSTRUCTION, not law): the list of whole or partial sector exclusions names PC 323, PC 320, PC 144, PC 145 and PC 143, and neither PC 124 nor PC 121.","evidenceIds":["e7","e8","e9"]}],"exceptions":[{"text":"PC 320: manual workers doing the activities of art. 2/4, second paragraph, of the Act of 27 June 1969 are not excluded.","evidenceIds":["e3"]},{"text":"PC 145: employers and workers whose activity is laying out and/or maintaining parks, gardens, sports grounds, recreation grounds, green zones and cemeteries are not excluded; the same holds for doing so under own management where the undertaking's workers are mainly employed on it.","evidenceIds":["e5","e10","e11"]},{"text":"PC 143: shore staff of employers in category 019 and warehouse staff of employers in category 086 are not excluded.","evidenceIds":["e6"]}],"timing":[{"text":"In force from 1 July 2026.","evidenceIds":["e12"]},{"text":"Government press release (news.belgium.be, 22 June 2026, INSTRUCTION, not law): after the Council of Ministers of 20 June 2026 the draft decree used the government's delegation, open until 31 August 2026 at the latest, to turn partial admissions into partial exclusions and keep earlier exclusions, for the sectors that said they wanted to keep their flexi-job rules; the draft was sent to the Council of State for advice.","evidenceIds":["e13","e14","e15","e16"]}],"limitations":["LR5 improvement 2026-12-25: split from lk-6c692831-196c-4578-9d02-624ca5cb7e9e, which joined rules with different periods. This record holds the sector exclusions of the royal decree of 30 August 2026. The original keeps its text and history.","The decree does not name PC 124 (construction). For PC 124 there is only a sector agreement: see lk-006307b3-6551-48dd-8636-663c23e1dee2. PC 121 (cleaning) is added from 1 January 2027: see lk-a1027d0e-c2b8-466e-b6e2-e7060bf88df8. General rule: lk-1d432c5d-54b7-4a26-ad8e-9decc879404a.","Art. 2 of the decree (a maximum share of flexi-jobs in Flemish childcare) concerns another sector and is not summarised here.","The decree was published on 9 September 2026 and is in force from 1 July 2026. The Council of State held that such a retroactive exclusion was not allowed (opinion 79.644/16, as cited in its later opinion 80.148/16, p-7c92197b40e659f5648a8cdf). Whether the decree has been challenged was not researched.","The government release of 22 June 2026 is a press release on a draft, not law. It names the royal decree being repealed as of 18 April 2026 in one sentence and 18 April 2024 in another; that decree is not archived here.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"MIXED","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-01","evidenceIds":["e12"],"note":"Art. 3 of the royal decree of 30 August 2026."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date. The royal decree of 29 November 2026 only adds PC 121 from 1 January 2027; later amendments not checked."},"verifiedOn":"2026-12-25"},"relationships":[{"type":"SPLIT_FROM","target":"lk-6c692831-196c-4578-9d02-624ca5cb7e9e","evidenceIds":["e1"],"note":"This record holds the sector exclusions of the royal decree of 30 August 2026."}]}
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

## lk-510c865b-c1e9-480f-b076-0cf8d9f5900f

- inputSha256: `0c24c0f5d68e2cd5d2186a82da5f93928d324f1f61a781c8617e4a8759ce865c`
- dependencyDigests: `{}`
- passages: fps-employment-posting-sheet-pc124-en/p-477c493de4364d36d50e2b60 (context), fps-employment-posting-sheet-pc124-en/p-b42c5c5e1624312c1f06590e (cited), fps-employment-posting-sheet-pc124-en/p-5667e278739321fae39d34b3 (context), fps-employment-posting-sheet-pc124-fr/p-9465024ee3ca76d85f4b172c (context), fps-employment-posting-sheet-pc124-fr/p-96fb8e07d1421538dc84a3f1 (cited), fps-employment-posting-sheet-pc124-fr/p-a870c1b45e7d3a0799c769cc (context), fps-employment-posting-sheet-pc124-en/p-f7e1aa2f4aacb1961feeb337 (context), fps-employment-posting-sheet-pc124-en/p-0f121f79560c13055d43ef34 (cited), fps-employment-posting-sheet-pc124-en/p-5de34b6f9f8ab9ab550d87ac (context), pc124-cao-2014-06-12-worker-categories/p-4450e199c96195c8fbfb7918 (cited), pc124-cao-2014-06-12-worker-categories/p-217e707b42c30b48cca0c5cc (cited), pc124-cao-2014-06-12-worker-categories/p-eb71579dab24306c596eab3f (context), pc124-worker-categories-cao-binding-2015-04-10/p-56365ba80b77603adfd856eb (context), pc124-worker-categories-cao-binding-2015-04-10/p-643781e84eff6d4a22698310 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-11b8609f9cb61900f1cfb7d0 (context), pc124-worker-categories-cao-binding-2015-04-10/p-f027bc07e4321f64ce4aee15 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-d2909e4e07183525c5114f89 (context), pc124-worker-categories-cao-binding-2015-04-10/p-efaeb3e59ae2406a53feeb19 (context), pc124-worker-categories-cao-binding-2015-04-10/p-e0e0d220b057ce1e1d426af6 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-d5a322884fb004722f7e3360 (context), pc124-worker-categories-cao-binding-2015-04-10/p-84506925f001df52996d2eb0 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-24e406a644ff851ff24c1896 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-4962b864d41cbe12267d8ccc (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), fps-employment-posting-sheet-pc124-nl/p-f8c1742789f3c973337305d5 (context), fps-employment-posting-sheet-pc124-nl/p-c3ae467862c992d21a3236fe (cited), fps-employment-posting-sheet-pc124-nl/p-7887b7561a443442f336a316 (context), pc124-wage-scales-cao-binding-2015-04-10/p-372a1a2ae52f30f5b81e6fbd (cited), pc124-wage-scales-cao-binding-2015-04-10/p-d5eba4aea34d80da9eaa7685 (cited), pc124-wage-scales-cao-binding-2015-04-10/p-efd654be7d561dbf05b1eae7 (context), pc124-wage-scales-cao-binding-2015-04-10/p-39ac4e92aa0e38a268a17fbc (cited), pc124-wage-scales-cao-binding-2015-04-10/p-91216db11f3c844809c0464c (context), pc124-wage-scales-cao-binding-2015-04-10/p-99713c8655cb1befaf26bedd (context), pc124-wage-scales-cao-binding-2015-04-10/p-069a7d65cf9989efc6ed0de6 (cited), pc124-wage-scales-cao-binding-2015-04-10/p-6926ea9932cf28451ca813cd (context), pc124-wage-scales-cao-binding-2015-04-10/p-8434fbfd7071750e6c344477 (context), pc124-wage-scales-cao-binding-2015-04-10/p-5872aa79f2686d24bb20b939 (cited), pc124-wage-scales-cao-binding-2015-04-10/p-e2b8c5b88e47eeee9a034075 (context), pc124-wage-scales-cao-binding-2022-06-26/p-dce33af843210f7f8a82fe78 (cited), pc124-wage-scales-cao-binding-2022-06-26/p-25154a729133bc0b02244d12 (cited), pc124-wage-scales-cao-binding-2022-06-26/p-09d75c42e1e96ef92fe2846d (context), pc124-wage-scales-cao-binding-2022-06-26/p-a90602765f170b64dab9f219 (cited), pc124-wage-scales-cao-binding-2022-06-26/p-86ff8fcd7b4920358855000e (context), pc124-wage-scales-cao-binding-2022-06-26/p-40a19888b24ca0e8a707c694 (context), pc124-wage-scales-cao-binding-2022-06-26/p-e9c98a354ead7d5e1d9c9af9 (cited), pc124-wage-scales-cao-binding-2022-06-26/p-5e0243256b29c7ef4865a0ed (cited), pc124-wage-scales-cao-binding-2022-06-26/p-96ca72e06051364ecfa27a67 (context), programme-act-2026/p-f213934d6810efc081cd4681 (cited), programme-act-2026/p-4706fdcae1579d7590d21e03 (cited), programme-act-2026/p-d42c6588c92330adc657a591 (cited), programme-act-2026/p-92c633ae72c8adfefd68aa51 (context), programme-act-2026/p-7112f73158e086df0f18ea08 (context), programme-act-2026/p-da9119f4a57261d0a5799a49 (cited), programme-act-2026/p-385220488e8a6cbcf6a31f8f (context), programme-act-2026/p-b6ccf84820ed6d103e96b3a9 (cited), programme-act-2026/p-385d25ca99d1d9232e71ebd3 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-510c865b-c1e9-480f-b076-0cf8d9f5900f","kind":"financial","title":"PC 124 team leader pay: at least 10% above the wage of the worker's own category (or of the highest-qualified team member); index adjustments since 1 June 2026 fall under the statutory wage moderation (Programme Act of 30 May 2026)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-b42c5c5e1624312c1f06590e","quote":"The hourly wage of the Head of a team has to be at least 10% higher than the wage."},{"id":"e2","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-b42c5c5e1624312c1f06590e","quote":"wage paid to the head of a team may not be inferior to the conventional wage of the blue collar"},{"id":"e3","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-b42c5c5e1624312c1f06590e","quote":"This CLA comes into effect on 1 July 2014 for an indefinite period"},{"id":"e5","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-96fb8e07d1421538dc84a3f1","quote":"Le chef d'équipe a droit à un salaire horaire dépassant d'au moins 10% celui correspondant à sa"},{"id":"e6","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-96fb8e07d1421538dc84a3f1","quote":"Cette CCT entre en vigueur le 1er janvier 2009 pour une durée indéterminée."},{"id":"e11","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-0f121f79560c13055d43ef34","quote":"Art. 14.. Under “team-leader” is to be understood: the blue-collar worker who is assisted by various"},{"id":"e12","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-217e707b42c30b48cca0c5cc","quote":"Artikel 15. Deze CAO treedt in werking op 1 juli 2014"},{"id":"e13","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-217e707b42c30b48cca0c5cc","quote":"l er juillet 2014 et remplace les chapitres 3, 4 et 9 de"},{"id":"e14","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-4450e199c96195c8fbfb7918","quote":"professionnelle la plus élevée, majoré de 10%."},{"id":"e15","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-4450e199c96195c8fbfb7918","quote":"Le chef d'équipe est celui qui est aidé de plusieurs"},{"id":"e17","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-643781e84eff6d4a22698310","quote":"10 APRIL 2015. — Koninklijk besluit waarbij algemeen verbindend"},{"id":"e18","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-643781e84eff6d4a22698310","quote":"wordt verklaard de collectieve arbeidsovereenkomst van 12 juni 2014,"},{"id":"e19","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-f027bc07e4321f64ce4aee15","quote":"MONITEUR BELGE — 29.04.2015 — BELGISCH STAATSBLAD"},{"id":"e20","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-e0e0d220b057ce1e1d426af6","quote":"onder het nummer 123570/CO/124)"},{"id":"e21","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-24e406a644ff851ff24c1896","quote":"1 juli 2014 en vervangt de hoofdstukken III, IV en IX van de collectieve"},{"id":"e22","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-84506925f001df52996d2eb0","quote":"De ploegbaas heeft recht op een uurloon dat ten minste 10 pct. hoger"},{"id":"e23","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e24","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e25","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-4450e199c96195c8fbfb7918","quote":"ouvriers et qui surveille un travail requérant sa parti-"},{"id":"e26","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-4450e199c96195c8fbfb7918","quote":"handenarbeid pleegt te verrichten."},{"id":"e27","sourceId":"fps-employment-posting-sheet-pc124-nl","passageId":"p-c3ae467862c992d21a3236fe","quote":"Deze CAO treedt in werking op 1 juli 2014 voor een onbepaalde duur"},{"id":"e28","sourceId":"fps-employment-posting-sheet-pc124-nl","passageId":"p-c3ae467862c992d21a3236fe","quote":"De Ploegbaas heeft recht op een uurloon dat ten minste 10% hoger ligt dan datgene wat overeenkomt"},{"id":"e32","sourceId":"pc124-wage-scales-cao-binding-2015-04-10","passageId":"p-d5eba4aea34d80da9eaa7685","quote":"10 APRIL 2015. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 12 juni 2014"},{"id":"e33","sourceId":"pc124-wage-scales-cao-binding-2015-04-10","passageId":"p-39ac4e92aa0e38a268a17fbc","quote":"(Overeenkomst geregistreerd op 19 augustus 2014 onder het nummer 123027/CO/124)"},{"id":"e34","sourceId":"pc124-wage-scales-cao-binding-2015-04-10","passageId":"p-372a1a2ae52f30f5b81e6fbd","quote":"Inhoudstafel van 6 mei 2015"},{"id":"e35","sourceId":"pc124-wage-scales-cao-binding-2015-04-10","passageId":"p-069a7d65cf9989efc6ed0de6","quote":"Deze collectieve arbeidsovereenkomst treedt in werking op 1 juli 2014"},{"id":"e36","sourceId":"pc124-wage-scales-cao-binding-2015-04-10","passageId":"p-5872aa79f2686d24bb20b939","quote":"De in artikel 4 opgenomen minimumlonen worden per kwartaal aangepast aan de evolutie van het gezondheidsindexcijfer"},{"id":"e37","sourceId":"pc124-wage-scales-cao-binding-2022-06-26","passageId":"p-25154a729133bc0b02244d12","quote":"26 JUNI 2022. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 1 december 2021"},{"id":"e38","sourceId":"pc124-wage-scales-cao-binding-2022-06-26","passageId":"p-dce33af843210f7f8a82fe78","quote":"Inhoudstafel van 23 november 2022"},{"id":"e39","sourceId":"pc124-wage-scales-cao-binding-2022-06-26","passageId":"p-a90602765f170b64dab9f219","quote":"onder het nummer 170263/CO/124)"},{"id":"e40","sourceId":"pc124-wage-scales-cao-binding-2022-06-26","passageId":"p-e9c98a354ead7d5e1d9c9af9","quote":"zijn de minimumlonen van de arbeiders tewerkgesteld in de ondernemingen bedoeld in artikel 1, per 1 december 2021 als volgt vastgesteld :"},{"id":"e41","sourceId":"pc124-wage-scales-cao-binding-2022-06-26","passageId":"p-5e0243256b29c7ef4865a0ed","quote":"Deze collectieve arbeidsovereenkomst treedt in werking op 1 december 2021."},{"id":"e42","sourceId":"programme-act-2026","passageId":"p-4706fdcae1579d7590d21e03","quote":"Vanaf 1 juni 2026 hebben de wettelijke, reglementaire en statutaire bepalingen evenals de bedingen van de individuele en collectieve arbeidsovereenkomsten en eenzijdige beslissingen, die voorzien in de koppeling van de baremieke en reële basislonen aan een indexeringsmechanisme, slechts uitwerking ten belope van 2 procent van het referteloon begrensd tot een bedrag van 4000 euro."},{"id":"e43","sourceId":"programme-act-2026","passageId":"p-f213934d6810efc081cd4681","quote":"Art. 58. De bepalingen van dit hoofdstuk zijn van toepassing op de personen bedoeld in artikel 57 wiens referteloon het bedrag van 4000 euro overschrijdt.\nOm de in het eerste lid bedoelde overschrijding te bepalen, wordt het referteloon beoordeeld op het moment waarop het indexeringsmechanisme wordt toegepast."},{"id":"e44","sourceId":"programme-act-2026","passageId":"p-f213934d6810efc081cd4681","quote":"Dit hoofdstuk is eveneens van toepassing op de loonschalen, bedragen en barema's vastgesteld op sectoraal of ondernemingsniveau"},{"id":"e45","sourceId":"programme-act-2026","passageId":"p-da9119f4a57261d0a5799a49","quote":"of wanneer het contractueel loon hoger is dan het baremiek basisloon."},{"id":"e46","sourceId":"programme-act-2026","passageId":"p-da9119f4a57261d0a5799a49","quote":"bepaald door het uurloon te vermenigvuldigen met de voltijdse wekelijkse arbeidsduur voor de functie, vermenigvuldigd met dertien en gedeeld door drie."},{"id":"e47","sourceId":"programme-act-2026","passageId":"p-4706fdcae1579d7590d21e03","quote":"door de optelling van de indexpercentages die sinds de aanvang van de matigingsperiode van toepassing zijn, zou zijn geïndexeerd tot een totaal van 2 procent."},{"id":"e48","sourceId":"programme-act-2026","passageId":"p-4706fdcae1579d7590d21e03","quote":"hoger is dan 2 procent, wordt het volledige referteloon geïndexeerd ten belope van het verschil tussen dit reële indexeringspercentage en 2 procent.\n§ 5. Vanaf het ogenblik waarop het effect van de loonmatiging overeenkomstig paragrafen 2 en 3 is bereikt, hebben de in paragraaf 1 bedoelde indexeringsmechanismen opnieuw volledige uitwerking."},{"id":"e49","sourceId":"programme-act-2026","passageId":"p-b6ccf84820ed6d103e96b3a9","quote":"toe te passen overeenkomstig de bepalingen van deze wet. Elk tegenstrijdig beding wordt als niet-bestaande beschouwd."},{"id":"e50","sourceId":"programme-act-2026","passageId":"p-d42c6588c92330adc657a591","quote":"Art. 60. § 1. Vanaf 1 januari 2028 hebben de wettelijke, reglementaire en statutaire bepalingen evenals de bedingen van de individuele en collectieve arbeidsovereenkomsten en eenzijdige beslissingen"},{"id":"e51","sourceId":"programme-act-2026","passageId":"p-da9119f4a57261d0a5799a49","quote":"5° tweede matigingsperiode: periode die aanvangt op 1 januari 2028 of op de dag vastgesteld door de Koning in toepassing van artikel 60, § 7"}],"actor":{"text":"Employer of a PC 124 manual worker acting as team leader (\"chef d'équipe\").","evidenceIds":["e1","e5","e11"]},"action":{"text":"Must pay the team leader an hourly wage at least 10% above the wage of his own qualification; for a team of workers with different qualifications, at least the conventional wage of the highest-qualified worker plus 10%.","evidenceIds":["e1","e2","e5","e14","e28"]},"conditions":[{"text":"A team leader is a manual worker who is assisted by several workers and supervises work in which he himself takes part manually (FR: 'requérant sa participation manuelle'; NL: 'waarbij hij handenarbeid pleegt te verrichten').","evidenceIds":["e11","e15","e25","e26"]}],"exceptions":[{"text":"Since 1 June 2026 the index adjustment of these wages is limited for workers whose reference wage exceeds EUR 4,000 a month at the moment the index is applied (Programme Act of 30 May 2026, arts. 56 to 61; see lk-9c245777-4bd8-40a0-b16b-6098eb3df50e). A clause of a collective agreement that links scale and real basic wages to an index then has effect only up to 2 percent of the reference wage capped at EUR 4,000, until, for that worker, the index percentages since the start of the moderation period add up to 2 percent; any part above 2 percent is then applied to the whole reference wage, and indexation again has full effect. The contractual wage is the reference wage where it is higher than the scale wage; for hourly wages it is the hourly wage multiplied by the full-time weekly working time for the function, multiplied by thirteen and divided by three (at 40 hours a week, EUR 4,000 is about EUR 23.08 an hour). Contrary clauses are treated as non-existent. The chapter also applies to wage scales and amounts set at sector level (art. 58, third paragraph). How the moderation affects the 10% floor of art. 14 is not settled by an archived text (see limitations).","evidenceIds":["e42","e43","e44","e45","e46","e47","e48","e49"]}],"timing":[{"text":"Agreement 123570 of 12 June 2014 enters into force on 1 July 2014 (art. 15) and replaces chapters 3, 4 and 9 of the agreement of 13 October 2011 on working conditions (106851); the EN and NL sheets give the same date. The FR sheet gives 1 January 2009 for the same CLA reference, which the agreement does not support.","evidenceIds":["e3","e6","e12","e13","e27"]},{"text":"Binding force: agreement 123570/CO/124 was made generally binding by the royal decree of 10 April 2015 (Gazette of 29 April 2015), which reproduces the agreement as annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement starts on 1 July 2014, less than a year before 29 April 2015, so it binds all PC 124 employers and workers from 1 July 2014.","evidenceIds":["e17","e18","e19","e20","e21","e22","e23","e24"]},{"text":"Statutory wage moderation: first period from 1 June 2026 until the end date set by the King; a second period, with the EUR 4,000 limit first adjusted to the index, from 1 January 2028 or a later date set by the King (Programme Act of 30 May 2026, arts. 56, 59 and 60).","evidenceIds":["e42","e50","e51"]}],"quantities":[{"text":"Binding minimum (art. 14 of agreement 123570): the team leader's hourly wage is at least 1.10 x the wage of his own category, and in a team of workers with different qualifications at least 1.10 x the conventional wage of the highest-qualified worker. The category minimum wages and their quarterly indexation are set by archived binding instruments: agreement 123027/CO/124 of 12 June 2014 (arts. 4 and 5; royal decree of 10 April 2015, Gazette of 6 May 2015, generally binding from 1 July 2014) and its amendment 170263/CO/124 of 1 December 2021 (art. 3: art. 4, § 5, with the minimums on 1 December 2021; royal decree of 26 June 2022, Gazette of 23 November 2022, generally binding from 1 December 2021). The amounts change every quarter, so no minimum in euro is stated here. For index adjustments since 1 June 2026, see the exceptions.","evidenceIds":["e1","e2","e5","e14","e22","e28","e32","e33","e34","e35","e36","e37","e38","e39","e40","e41","e23","e24","e42"]}],"limitations":["Research packages rq-71b508a05695838280846127844d2d4f, rq-7ced6afe4056f7cb5631b0145eae8fc5 (batch P1-034). Passages cited as surrounding context or as the parallel language version, outside these packages: p-477c493de4364d36d50e2b60.","Source: FPS Employment (FOD WASO) posting information sheet for joint committee 124, English version (latest modification 13/10/2026) and FPS Employment (SPF ETCS) posting information sheet for joint committee 124, French version (dernière adaptation 13/10/2026). Official guidance (INSTRUCTION), not law: it summarises collective labour agreements (CLAs) and royal decrees of joint committee 124. Check the underlying CLA text, the royal decree declaring it generally binding, its Gazette publication and later amendments before relying on this reading.","Sheet error: EN p-b42c5c5e1624312c1f06590e says the CLA of 12 June 2014 (123570) \"comes into effect on 1 July 2014\"; FR p-96fb8e07d1421538dc84a3f1 says \"entre en vigueur le 1er janvier 2009\" for the same CLA. Art. 15 of the agreement says 1 July 2014 in Dutch and French, so the French sheet is wrong on this point.","Current applicability and effective period are unverified unless stated otherwise above. No executable rule; empty collections do not imply absence of conditions or exceptions.","Text update 2026-12-08: checked against the deposited text of agreement 123570/CO/124 (pc124-cao-2014-06-12-worker-categories). Art. 15 settles the start date (1 July 2014); art. 14 confirms the team-leader definition and the two 10% rules, and art. 13 the foreman's 20% above category IV. The royal decree declaring 123570 binding is archived separately (see the update of 9 December). The archived 2019 amendment (pc124-cao-2019-09-30-worker-categories-amendment) changes art. 5 only; for the 2020 and 2022 amendments see the second text update. The hourly amounts come from the sheet only.","Text update 2026-12-08 (second): the 2020 and 2022 amending agreements are now archived and were read. Neither touches the subject of this proposition: The agreement of 9 January 2020 (157427/CO/124, pc124-cao-2020-01-09-worker-categories-amendment) replaces only the last indent of art. 5 (category IA, workers hired after an individual vocational training), and the agreement of 20 January 2022 (172483/CO/124, pc124-cao-2022-01-20-worker-categories-amendment) replaces only the asbestos indent of art. 6 and adds art. 11bis. Arts. 13, 14 and 15 of 123570 are unchanged by the 2019, 2020 and 2022 amendments; no claim changed. The binding royal decrees are archived separately (see the update of 9 December).","Update 2026-12-09: the royal decree of 10 April 2015 is now archived as pc124-worker-categories-cao-binding-2015-04-10 (Gazette of 29 April 2015, Dutch and French in two columns) and was read. Agreement 123570 is generally binding from 1 July 2014, and the Gazette annex contains art. 14 (team leader, 10%) and art. 13 (foreman, 20% above category IV) as read here. A timing entry with quotes from the decree and art. 32 of the Act of 5 December 1968 was added. The effective dates follow from applying art. 32 to the dates in the decrees; the decrees do not state them. The decrees binding the amendments of 9 January 2020 and 20 January 2022 are archived as pc124-worker-categories-amendment-cao-binding-2020-06-22 and pc124-worker-categories-amendment-cao-binding-2022-10-14; neither amendment touches the subject of this proposition. The royal decree of 6 March 2020 (Gazette of 13 May 2020) binding the amendment of 30 September 2019 (155214/CO/124) is archived as pc124-cao-binding-2020-03-06-worker-categories-155214; its art. 3 only adds an indent to art. 5 (category IA) and does not touch arts. 13 to 15. Amendments after 2022 were not searched for.","Update 2026-12-10: the Dutch posting sheet (fps-employment-posting-sheet-pc124-nl, passage p-c3ae467862c992d21a3236fe) is now archived and was read. Under the heading 'CAO van 12 juni 2014 (123570) K.B. 10/04/2015 - B.S. 29/04/2015' it says 'Deze CAO treedt in werking op 1 juli 2014', as the English sheet and art. 15 of the agreement do, which confirms that the French sheet's 1 January 2009 is an error of that version only; the team-leader rules and the hourly amounts read the same.","The value recorded here is the binding percentage rule of art. 14. The binding agreements 123027/CO/124 and 170263/CO/124 give earlier category amounts and the indexation formula. The foreman rule is recorded in lk-97bd6450-8ae7-420f-bd35-e9bff2754e74.","Which amount is the minimum for a category IV team leader is not settled by an archived text: art. 14 of the worker-categories agreement sets a floor of 10% above the category wage and contains no index clause of its own, while the Programme Act of 30 May 2026 limits the effect of index links on wages above EUR 4,000 a month, also for sector scales (art. 58, third paragraph), and treats contrary clauses as non-existent (art. 61). The official amount listed for the fourth quarter of 2026 is lower than 1.10 x category IV; the figures and the calculation that explains them are in lk-9cf39851-dd75-45ad-a20b-92193a11f351. No royal decree under art. 62, and none ending the first period, was found in the archive. Have the social secretariat confirm the amount. Q-e694eb3e-46b8-4934-af39-ec38bd4aeb8d row 65 (docs/open-questions-details.md, under D-047877e9-2593-41f5-8123-bc55b8264a28) lists the difference as documentation only; guidance never sets the value.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from collective-agreements-act-1968 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","LR5 improvement 2026-12-25: the euro amounts of the posting sheet were removed, because they apply only until 31 December 2026 and change every quarter. The same amounts are in lk-9cf39851-dd75-45ad-a20b-92193a11f351. The foreman's 20% is in lk-97bd6450-8ae7-420f-bd35-e9bff2754e74. lk-33d17f42-06f7-4089-a4cc-99aaca8bf209 states the same 10 per cent rule from the worker's side, without the moderation."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-06-01","evidenceIds":["e42"],"note":"Start of this version, with the wage moderation. The 10 per cent rule itself has been generally binding since 1 July 2014 (see timing)."},"applicationUntil":{"status":"OPEN_ENDED","note":"The agreement runs for an indefinite period. The end of the first moderation period is still to be set by the King."},"verifiedOn":"2026-12-25"}}
```

## lk-51d63c46-6b1d-4e38-83c8-90ab8a07118d

- inputSha256: `181c86b311b3dd1d9d33f8ed5bff07911c916a4073650d9684ee8d99614108ac`
- dependencyDigests: `{}`
- passages: income-tax-code-art-154bis-income-2026/p-bd5564e7bd99a335b4e4526d (cited), income-tax-code-art-154bis-income-2026/p-4d5df833993fc858c5ad4607 (cited), income-tax-code-art-154bis-income-2025/p-9a454a626b374c263eaa3d4b (cited), interprofessional-agreement-2023-2024-act-2023-07-31/p-287dc36de1a066891c939948 (context), interprofessional-agreement-2023-2024-act-2023-07-31/p-164afd79d7277336e2973557 (cited), interprofessional-agreement-2023-2024-act-2023-07-31/p-a371fb6c2402026b724af2f5 (context), various-fiscal-provisions-act-2026-02-10/p-9538f5ae2620ff4d1798990a (context), various-fiscal-provisions-act-2026-02-10/p-ce8b9af85c8cd411f28dd9ee (cited), various-fiscal-provisions-act-2026-02-10/p-6b41d99aff1ab9f8a49869ef (context), income-tax-code-art-154bis-income-2027/p-35121709d459f320b5bdbdd0 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-51d63c46-6b1d-4e38-83c8-90ab8a07118d","kind":"threshold","title":"Overtime performed from 1 January to 31 December 2026: hour ceilings of the employee's overtime tax reduction (art. 154bis WIB 92, income 2026) — 180 hours, 280 hours for road or rail works with presence registration, 360 hours for hotels","jurisdiction":"BE","regulatoryIds":["REG-2c4bad74-a7af-4510-89b3-81d0c6065a48","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"income-tax-code-art-154bis-income-2026","passageId":"p-4d5df833993fc858c5ad4607","quote":"De belastingvermindering is gelijk aan 24,75 %"},{"id":"e2","sourceId":"income-tax-code-art-154bis-income-2026","passageId":"p-4d5df833993fc858c5ad4607","quote":"Indien meer dan 180 uren als overwerk zijn gepresteerd"},{"id":"e3","sourceId":"income-tax-code-art-154bis-income-2026","passageId":"p-4d5df833993fc858c5ad4607","quote":"de uren die de werknemer tijdens het belastbare tijdperk als overwerk heeft gepresteerd"},{"id":"e4","sourceId":"income-tax-code-art-154bis-income-2026","passageId":"p-4d5df833993fc858c5ad4607","quote":"hetzij als uitzendkrachten tewerkgesteld zijn en ter beschikking worden gesteld van de in het eerste streepje bedoelde werkgevers."},{"id":"e5","sourceId":"income-tax-code-art-154bis-income-2026","passageId":"p-4d5df833993fc858c5ad4607","quote":"wordt opgetrokken tot 280 uren voor de werknemers en de uitzendkrachten"},{"id":"e6","sourceId":"income-tax-code-art-154bis-income-2026","passageId":"p-4d5df833993fc858c5ad4607","quote":"waarvoor de overheid rechtstreeks of onrechtstreeks oplegt om in het weekend, op feestdagen of 's nachts te werken"},{"id":"e7","sourceId":"income-tax-code-art-154bis-income-2026","passageId":"p-4d5df833993fc858c5ad4607","quote":"op voorwaarde dat die werkgevers gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk bedoeld elektronisch aanwezigheidsregistratiesysteem en in de mate dat die werknemers en uitzendkrachten daadwerkelijk deze wegenwerken of spoorwegwerken hebben uitgevoerd"},{"id":"e8","sourceId":"income-tax-code-art-154bis-income-2026","passageId":"p-4d5df833993fc858c5ad4607","quote":"wordt opgetrokken tot 360 uren voor de werknemers en de uitzendkrachten"},{"id":"e9","sourceId":"income-tax-code-art-154bis-income-2026","passageId":"p-4d5df833993fc858c5ad4607","quote":"De belastingvermindering mag evenwel niet meer bedragen dan de belasting Staat met betrekking tot het netto bedrag van de in artikel 30, 1°, bedoelde bezoldigingen die overeenkomstig artikel 130 zijn belast"},{"id":"e10","sourceId":"income-tax-code-art-154bis-income-2026","passageId":"p-4d5df833993fc858c5ad4607","quote":"b) waarvoor de belasting op de bezoldiging die erop betrekking heeft, wordt verminderd bij toepassing van de artikelen 155 of 156."},{"id":"e11","sourceId":"income-tax-code-art-154bis-income-2026","passageId":"p-4d5df833993fc858c5ad4607","quote":"a) dat in aanmerking komt voor de toepassing van artikel 38, § 1, eerste lid, 29°/1 en 30°;"},{"id":"e12","sourceId":"income-tax-code-art-154bis-income-2026","passageId":"p-4d5df833993fc858c5ad4607","quote":"Art. 154bis, negende lid, a), treedt in werking op 01.04.2026"},{"id":"e13","sourceId":"income-tax-code-art-154bis-income-2025","passageId":"p-9a454a626b374c263eaa3d4b","quote":"a) dat in aanmerking komt voor de toepassing van artikel 38, § 1, eerste lid, 30°;"},{"id":"e14","sourceId":"interprofessional-agreement-2023-2024-act-2023-07-31","passageId":"p-164afd79d7277336e2973557","quote":"De belastingvermindering voor bezoldigingen ingevolge het presteren van overwerk dat recht geeft op een overwerktoeslag bedoeld in artikel 154bis van het Wetboek van de inkomstenbelastingen 1992"},{"id":"e15","sourceId":"interprofessional-agreement-2023-2024-act-2023-07-31","passageId":"p-164afd79d7277336e2973557","quote":"zijn niet van toepassing op het overwerk dat in aanmerking komt voor de in paragraaf 1 bedoelde vrijstelling."},{"id":"e16","sourceId":"various-fiscal-provisions-act-2026-02-10","passageId":"p-ce8b9af85c8cd411f28dd9ee","quote":"\"4° de bezoldigingen met betrekking tot 120 vrijwillige overuren die tijdens de periode van 1 januari 2026 tot en met 31 maart 2026 overeenkomstig artikel 2 worden gepresteerd.\""},{"id":"e17","sourceId":"income-tax-code-art-154bis-income-2026","passageId":"p-bd5564e7bd99a335b4e4526d","quote":"heeft uitwerking op 01.01.2026 en is van toepassing op de overuren die vanaf die datum worden gepresteerd"},{"id":"e18","sourceId":"income-tax-code-art-154bis-income-2027","passageId":"p-35121709d459f320b5bdbdd0","quote":"treedt in werking op 31.12.2026 en is van toepassing op de overuren die vanaf 01.01.2027 worden gepresteerd"}],"actor":{"text":"Employees who performed overtime giving right to an overtime premium under art. 29 of the Labour Act of 16 March 1971 or art. 7 of royal decree no. 213 (construction joint committee), employed by an employer subject to the Act of 5 December 1968 or by listed public companies; also agency workers placed with employers subject to the Act of 5 December 1968 (not those placed with the listed public companies).","evidenceIds":["e1","e4"]},"action":{"text":"Receive a tax reduction calculated on the total calculation base for the overtime premium for the hours worked as overtime during the taxable period; above the ceiling (180 hours in general), that total counts only in the ratio of the ceiling to the total overtime hours. The Act states 24.75%, which art. 63/19 KB/WIB 92 raises (lk-35e63822-750a-4e53-ae39-93cc11489579).","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"280 hours for employees and agency workers of employers that mainly carry out road works (excluding underground pipes and cables) or rail works for which the authority directly or indirectly imposes weekend, holiday or night work, on condition that the employers use the electronic presence registration system of chapter V, section 4 of the Welfare Act of 4 August 1996, and to the extent that the workers actually did those works during the overtime hours. There is no separate ceiling for works on immovable property.","evidenceIds":["e5","e6","e7"]},{"text":"360 hours for employees of, and agency workers placed with, employers of the hotel joint committee. Not construction.","evidenceIds":["e8"]},{"text":"Cap: the reduction may not exceed the State tax on the net amount of the remuneration of art. 30, 1° that is taxed under art. 130, other than compensation for a temporary loss of remuneration.","evidenceIds":["e9"]}],"exceptions":[{"text":"No reduction for overtime whose tax is reduced under arts. 155 or 156, or that qualifies for art. 38, § 1, first paragraph, 30°. For overtime performed from 1 April 2026 the same goes for overtime that qualifies for 29°/1 of that paragraph (exempt voluntary overtime).","evidenceIds":["e10","e11","e12","e13"]},{"text":"No reduction for voluntary overtime that qualifies for the income-tax exemption of the 'relance' hours: 120 hours from 1 January to 31 March 2026 (art. 54 of the Act of 10 February 2026).","evidenceIds":["e14","e15","e16"]}],"quantities":[{"text":"180 hours in general; 280 hours (road or rail works with registration); 360 hours (hotels).","evidenceIds":["e2","e5","e8"]}],"limitations":["LR5 improvement 2026-12-25: split from lk-afe1853b-9049-4d80-aa73-173dbe78ea04, which joined rules with different periods. This record holds the text for overtime performed in 2026. The original keeps its text and history.","Read in the FisconetPlus versions of art. 154bis WIB 92 (administrative consolidation; the Gazette text governs).","Overtime performed in 2025 is in lk-cab7f308-6082-41a7-a14e-1002084106b5, with the open point on such overtime paid in 2026; overtime performed from 1 January 2027 is in lk-58ad0456-690b-4cb3-9fc4-940571cedf30.","The temporary raise to 180 hours for all sectors is repealed because 180 hours is now the general ceiling.","The employer's withholding exemption is a separate rule (lk-d90aedcc-e5a2-4a6d-afa3-801a2fda39e7). It requires the road or rail works for all exempted hours, whereas art. 154bis says 'to the extent'.","Flie's approved time records could supply overtime totals per worker, month performed and site or work type. Flie must not decide the ceiling category, 'mainly' or whether the registration condition is met; returns and fiches 281.10 are made by the employer or social secretariat.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-afe1853b-9049-4d80-aa73-173dbe78ea04","evidenceIds":["e1","e2"],"note":"This record holds the text for overtime performed in 2026."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e17"],"note":"Applies to overtime performed from this day (Act of 15 July 2026, arts. 47 and 49)."},"applicationUntil":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e18"],"note":"Exclusive: the income-2027 version, which adds an exclusion, applies to overtime performed from 1 January 2027."},"verifiedOn":"2026-12-25"}}
```

## lk-58ad0456-690b-4cb3-9fc4-940571cedf30

- inputSha256: `a7cdacaef37a8df916242fb7437d7832029bcfe80fbee9e712e1596bef58f86c`
- dependencyDigests: `{}`
- passages: income-tax-code-art-154bis-income-2027/p-35121709d459f320b5bdbdd0 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-58ad0456-690b-4cb3-9fc4-940571cedf30","kind":"threshold","title":"Overtime performed from 1 January 2027: hour ceilings and exclusions of the employee's overtime tax reduction (art. 154bis WIB 92, income 2027) — 180 hours, 280 hours for road or rail works with presence registration, 360 hours for hotels","jurisdiction":"BE","regulatoryIds":["REG-2c4bad74-a7af-4510-89b3-81d0c6065a48","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"income-tax-code-art-154bis-income-2027","passageId":"p-35121709d459f320b5bdbdd0","quote":"De belastingvermindering is gelijk aan 24,75 % van het totaal van de berekeningsgrondslagen voor de overwerktoeslag betreffende de uren die de werknemer tijdens het belastbare tijdperk als overwerk heeft gepresteerd."},{"id":"e2","sourceId":"income-tax-code-art-154bis-income-2027","passageId":"p-35121709d459f320b5bdbdd0","quote":"Indien meer dan 180 uren als overwerk zijn gepresteerd"},{"id":"e3","sourceId":"income-tax-code-art-154bis-income-2027","passageId":"p-35121709d459f320b5bdbdd0","quote":"- hetzij als uitzendkrachten tewerkgesteld zijn en ter beschikking worden gesteld van de in het eerste streepje bedoelde werkgevers."},{"id":"e4","sourceId":"income-tax-code-art-154bis-income-2027","passageId":"p-35121709d459f320b5bdbdd0","quote":"wordt opgetrokken tot 280 uren voor de werknemers en de uitzendkrachten"},{"id":"e5","sourceId":"income-tax-code-art-154bis-income-2027","passageId":"p-35121709d459f320b5bdbdd0","quote":"waarvoor de overheid rechtstreeks of onrechtstreeks oplegt om in het weekend, op feestdagen of 's nachts te werken, op voorwaarde dat die werkgevers gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996"},{"id":"e6","sourceId":"income-tax-code-art-154bis-income-2027","passageId":"p-35121709d459f320b5bdbdd0","quote":"en in de mate dat die werknemers en uitzendkrachten daadwerkelijk deze wegenwerken of spoorwegwerken hebben uitgevoerd tijdens de overuren"},{"id":"e7","sourceId":"income-tax-code-art-154bis-income-2027","passageId":"p-35121709d459f320b5bdbdd0","quote":"wordt opgetrokken tot 360 uren voor de werknemers en de uitzendkrachten"},{"id":"e8","sourceId":"income-tax-code-art-154bis-income-2027","passageId":"p-35121709d459f320b5bdbdd0","quote":"De belastingvermindering mag evenwel niet meer bedragen dan de belasting Staat met betrekking tot het netto bedrag van de in artikel 30, 1°, bedoelde bezoldigingen die overeenkomstig artikel 130 zijn belast"},{"id":"e9","sourceId":"income-tax-code-art-154bis-income-2027","passageId":"p-35121709d459f320b5bdbdd0","quote":"a) dat in aanmerking komt voor de toepassing van artikel 38, § 1, eerste lid, 29°/1 en 30°;\nb) waarvoor de belasting op de bezoldiging die erop betrekking heeft, wordt verminderd bij toepassing van de artikelen 155 of 156."},{"id":"e10","sourceId":"income-tax-code-art-154bis-income-2027","passageId":"p-35121709d459f320b5bdbdd0","quote":"c) dat in aanmerking komt voor de toepassing van artikel 171, 1°, e) of k)."},{"id":"e11","sourceId":"income-tax-code-art-154bis-income-2027","passageId":"p-35121709d459f320b5bdbdd0","quote":"treedt in werking op 31.12.2026 en is van toepassing op de overuren die vanaf 01.01.2027 worden gepresteerd"}],"actor":{"text":"Employees who performed overtime giving right to an overtime premium under art. 29 of the Labour Act of 16 March 1971 or art. 7 of royal decree no. 213 (construction joint committee), employed by an employer subject to the Act of 5 December 1968 or by listed public companies; also agency workers placed with employers subject to the Act of 5 December 1968 (not those placed with the listed public companies).","evidenceIds":["e1","e3"]},"action":{"text":"Receive a tax reduction calculated on the total calculation base for the overtime premium for the hours worked as overtime during the taxable period; above the ceiling (180 hours in general), that total counts only in the ratio of the ceiling to the total overtime hours. The Act states 24.75%, which art. 63/19 KB/WIB 92 raises (lk-35e63822-750a-4e53-ae39-93cc11489579).","evidenceIds":["e1","e2"]},"conditions":[{"text":"280 hours for employees and agency workers of employers that mainly carry out road works (excluding underground pipes and cables) or rail works for which the authority directly or indirectly imposes weekend, holiday or night work, on condition that the employers use the electronic presence registration system of chapter V, section 4 of the Welfare Act of 4 August 1996, and to the extent that the workers actually did those works during the overtime hours. There is no separate ceiling for works on immovable property.","evidenceIds":["e4","e5","e6"]},{"text":"360 hours for employees of, and agency workers placed with, employers of the hotel joint committee. Not construction.","evidenceIds":["e7"]},{"text":"Cap: the reduction may not exceed the State tax on the net amount of the remuneration of art. 30, 1° that is taxed under art. 130, other than compensation for a temporary loss of remuneration.","evidenceIds":["e8"]}],"exceptions":[{"text":"No reduction for overtime that qualifies for art. 38, § 1, first paragraph, 29°/1 or 30°, or whose tax is reduced under arts. 155 or 156.","evidenceIds":["e9"]},{"text":"New from 1 January 2027: no reduction for overtime that qualifies for art. 171, 1°, e) or k) WIB 92.","evidenceIds":["e10","e11"]}],"quantities":[{"text":"180 hours in general; 280 hours (road or rail works with registration); 360 hours (hotels).","evidenceIds":["e2","e4","e7"]}],"limitations":["LR5 improvement 2026-12-25: split from lk-afe1853b-9049-4d80-aa73-173dbe78ea04, which joined rules with different periods. This record holds the text for overtime performed from 1 January 2027. The original keeps its text and history.","Read in the FisconetPlus versions of art. 154bis WIB 92 (administrative consolidation; the Gazette text governs).","The text for 2026 is in lk-51d63c46-6b1d-4e38-83c8-90ab8a07118d; the ceilings are the same. What art. 171, 1°, e) and k) cover is not examined here.","The employer's withholding exemption is a separate rule (lk-d90aedcc-e5a2-4a6d-afa3-801a2fda39e7). It requires the road or rail works for all exempted hours, whereas art. 154bis says 'to the extent'.","Flie's approved time records could supply overtime totals per worker, month performed and site or work type. Flie must not decide the ceiling category, 'mainly' or whether the registration condition is met; returns and fiches 281.10 are made by the employer or social secretariat.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-afe1853b-9049-4d80-aa73-173dbe78ea04","evidenceIds":["e1","e2"],"note":"This record holds the text for overtime performed from 1 January 2027."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e11"],"note":"The added exclusion takes effect on 31 December 2026 and applies to overtime performed from 1 January 2027 (Act of 15 July 2026, arts. 52 and 54)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-5b44de28-dfa3-4721-8eee-189cd88224b7

- inputSha256: `d657feda9d7f4e63a1dc56d6ec4d09529f8e68590f0361ba4e0b83d2e6340408`
- dependencyDigests: `{}`
- passages: itc-royal-decree-art-95-2-income-2027/p-ed9f06387940ebb2ca22f7fd (cited), itc-royal-decree-art-95-2-income-2027/p-f93b8491d5cb2174a6e1be9c (cited), itc-royal-decree-art-95-2-income-2027/p-9fd48b4cf2b22094bd37c3f8 (context), itc-royal-decree-art-95-2-income-2027/p-0e777326a0300cb9dd479221 (cited), itc-royal-decree-art-95-2-income-2027/p-1a6940b9484865d0605f22d2 (cited), itc-royal-decree-art-95-2-income-2027/p-ce01a72912f7ca22d0a9d84b (context), itc-royal-decree-art-95-2-income-2027/p-04874a40738880a6503735a0 (cited), itc-royal-decree-art-95-2-income-2027/p-1c7be6c8c7e228d5c82032b9 (cited), itc-royal-decree-annex-iiibis-income-2026/p-04f192827b5759a767bad39a (context), itc-royal-decree-annex-iiibis-income-2026/p-8663481c0926d7a1f5c35eba (cited), itc-royal-decree-annex-iiibis-income-2026/p-3c3723f0d83080f73482911a (context), circular-2020-c-38-withholding-exemption-construction-teams/p-d30da88df3cd0277dbb441b3 (context), circular-2020-c-38-withholding-exemption-construction-teams/p-b48bf6f85b557ca01570ac17 (cited), circular-2020-c-38-withholding-exemption-construction-teams/p-32b36fa593396f42b8bf341e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5b44de28-dfa3-4721-8eee-189cd88224b7","kind":"obligation","title":"From 1 January 2027: three withholding-tax returns to claim the construction team-work exemption, the third for the correction factor (art. 95/2 KB/WIB 92 as amended by the royal decree of 20 November 2026)","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"itc-royal-decree-art-95-2-income-2027","passageId":"p-f93b8491d5cb2174a6e1be9c","quote":"drie afzonderlijke aangiften in de bedrijfsvoorheffing overleggen volgens het in de paragrafen 2, 3 en 3/1 vermelde onderscheid"},{"id":"e2","sourceId":"itc-royal-decree-art-95-2-income-2027","passageId":"p-1a6940b9484865d0605f22d2","quote":"§ 3/1. De derde aangifte in de bedrijfsvoorheffing heeft uitsluitend betrekking op de correctie van het bedrag van de bedrijfsvoorheffing dat ten gevolge van de toepassing van de in artikel 2750/2 van het Wetboek van de inkomstenbelastingen 1992 bedoelde correctiefactor effectief niet in de Schatkist moet worden gestort."},{"id":"e3","sourceId":"itc-royal-decree-art-95-2-income-2027","passageId":"p-1c7be6c8c7e228d5c82032b9","quote":"a) in het vak \"aard der inkomsten\": de code die is opgenomen in bijlage IIIbis;"},{"id":"e4","sourceId":"itc-royal-decree-annex-iiibis-income-2026","passageId":"p-8663481c0926d7a1f5c35eba","quote":"57 ploegenarbeid werken in onroerende staat (art. 2755, § 5, WIB 92)"},{"id":"e5","sourceId":"itc-royal-decree-art-95-2-income-2027","passageId":"p-04874a40738880a6503735a0","quote":"De eerste aangifte in de bedrijfsvoorheffing heeft betrekking op de aan al de werknemers betaalde of toegekende bezoldigingen"},{"id":"e6","sourceId":"itc-royal-decree-art-95-2-income-2027","passageId":"p-f93b8491d5cb2174a6e1be9c","quote":"e) de in artikel 2755, § 5, van hetzelfde Wetboek, beoogde ondernemingen waarin in ploegverband werken in onroerende staat op locatie worden verricht"},{"id":"e7","sourceId":"circular-2020-c-38-withholding-exemption-construction-teams","passageId":"p-b48bf6f85b557ca01570ac17","quote":"De werkgever die of het uitzendkantoor dat aanspraak wenst te maken op de vrijstelling van doorstorting van de bedrijfsvoorheffing voor ploegenarbeid, draagt de bewijslast ervan."},{"id":"e8","sourceId":"itc-royal-decree-art-95-2-income-2027","passageId":"p-1a6940b9484865d0605f22d2","quote":"1° voor de bezoldigingen die worden betaald of toegekend tussen 1 januari 2027 en 31 december 2027: code 92;\n2° voor de bezoldigingen die worden betaald of toegekend tussen 1 januari 2028 en 31 december 2028: code 93;\n3° voor de bezoldigingen die worden betaald of toegekend vanaf 1 januari 2029: code 94;"},{"id":"e9","sourceId":"itc-royal-decree-art-95-2-income-2027","passageId":"p-0e777326a0300cb9dd479221","quote":"7°/4 voor de in § 1, derde lid, 5°, e), bedoelde schuldenaars: een negatief bedrag gelijk aan het laagste van de volgende twee bedragen:"},{"id":"e10","sourceId":"itc-royal-decree-art-95-2-income-2027","passageId":"p-0e777326a0300cb9dd479221","quote":"- 18 %, van de overeenkomstig artikel 31, tweede lid, 1° en 2°, van hetzelfde Wetboek, vastgestelde belastbare bezoldigingen van de in artikel 2755, § 5, van hetzelfde Wetboek bedoelde werknemers met uitsluiting van de premies, het dubbel vakantiegeld, de eindejaarspremie en de achterstallige bezoldigingen;"},{"id":"e11","sourceId":"itc-royal-decree-art-95-2-income-2027","passageId":"p-0e777326a0300cb9dd479221","quote":"- de bedrijfsvoorheffing die werd ingehouden op de in het vorige streepje bedoelde bezoldigingen, in de mate dat deze zonder de toepassing van de in artikel 2755, § 5, van hetzelfde Wetboek, bedoelde vrijstelling, daadwerkelijk aan de Schatkist zou zijn doorgestort;"},{"id":"e12","sourceId":"itc-royal-decree-art-95-2-income-2027","passageId":"p-1a6940b9484865d0605f22d2","quote":"b) in het vak \"belastbare inkomsten\" een positief bedrag gelijk aan het totaal van het bedrag van de vrijstelling van doorstorting van bedrijfsvoorheffing dat voor die periode in het vak “verschuldigde bedrijfsvoorheffing” van één of meerdere in paragraaf 3 bedoelde tweede aangiftes werd opgenomen;\nc) in het vak \"verschuldigde bedrijfsvoorheffing\" een positief bedrag gelijk aan het bedrag dat in het vak \"belastbare inkomsten\" werd ingevuld, vermenigvuldigd met het percentage dat wordt bekomen door 100 pct. te verminderen met de in artikel 2750/2 van het Wetboek van de inkomstenbelastingen 1992 bedoelde correctiefactor."},{"id":"e13","sourceId":"itc-royal-decree-art-95-2-income-2027","passageId":"p-ed9f06387940ebb2ca22f7fd","quote":"treedt in werking op 01.01.2027 en is van toepassing op de bezoldigingen die vanaf die datum worden betaald of toegekend"}],"actor":{"text":"Employer (withholding-tax debtor) or recognised temporary-work agency claiming the construction team-work exemption of art. 275/5, § 5 WIB 92.","evidenceIds":["e1","e6","e7"]},"action":{"text":"Files three separate withholding-tax returns for the period in which it paid or granted the remuneration: a first for all employees, with their taxable remuneration and the withholding tax withheld; a second only for the employees for whom the exemption is claimed, with the code of annex IIIbis (57) and a negative amount of tax due; and a third only for the correction that follows from the correction factor of art. 275/0/2 WIB 92.","evidenceIds":["e1","e2","e3","e4","e5"]},"timing":[{"text":"The third return carries income code 92 for remuneration paid or granted in 2027, code 93 for 2028 and code 94 from 1 January 2029.","evidenceIds":["e8"]}],"quantities":[{"text":"Second return: the negative amount is the lower of (a) 18 pct. of the taxable remuneration determined under art. 31, second paragraph, 1° and 2° WIB 92 of the workers of art. 275/5, § 5, excluding premiums, double holiday pay, the end-of-year bonus and arrears, and (b) the withholding tax withheld on that remuneration, to the extent that without the exemption it would actually have been paid over to the Treasury.","evidenceIds":["e9","e10","e11"]},{"text":"Third return: the box 'belastbare inkomsten' shows a positive amount equal to the total exemption entered in the second return or returns for that period; the box 'verschuldigde bedrijfsvoorheffing' shows that amount multiplied by the percentage obtained by reducing 100 pct. by the correction factor.","evidenceIds":["e12"]}],"limitations":["LR5 improvement 2026-12-25: split from lk-88603477-78d9-4482-abd9-18294a907d8b, which joined rules with different periods. This record holds the three returns for remuneration paid or granted from 1 January 2027. The original keeps its text and history.","Filing is a task for payroll or the social secretariat, outside Flie. Art. 95/2 KB/WIB 92 and annex IIIbis are read in the FisconetPlus versions (administrative consolidation, not the authentic Gazette text).","The conditions for the exemption are in lk-e43c62b9-0e40-4c9a-86ab-810506fca10b; the amount per period is in lk-3117214e-6aa6-4ecf-9145-dca406be4374, lk-527d4839-b4d6-4135-ad4f-080da99733ce, lk-05454704-4d1f-4ba7-94f5-080ba88ab062, lk-beda6ec3-e0fc-4f2f-b2a7-4ec0d9306eb4 and lk-6b67c2de-1de1-4267-b035-744c7577f464.","The two returns until 31 December 2026 are in lk-12f34629-cbf7-4f6f-9c93-d9bab7c81bbe. The correction factor and its percentages per year are in lk-711fc805-b672-4921-a249-07837543b912.","Code 57 is read in the annex for income 2026; no archived text changes it for 2027.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"MIXED","relationships":[{"type":"SPLIT_FROM","target":"lk-88603477-78d9-4482-abd9-18294a907d8b","evidenceIds":["e1","e2"],"note":"This record holds the three returns for remuneration paid or granted from 1 January 2027."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e13"],"note":"In force on 1 January 2027 for remuneration paid or granted from that day (royal decree of 20 November 2026, art. 2)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-61abf022-af54-4387-833c-667afbb277c7

- inputSha256: `1d9afd3ec2f97214055e7b319dac4f0ee4054b18b6c6f01b2da02435f5fdb0bb`
- dependencyDigests: `{}`
- passages: fps-employment-posting-sheet-pc124-fr/p-9f7d8f191112eff5ba181e25 (context), fps-employment-posting-sheet-pc124-fr/p-5be6f579d881e0acb628296a (cited), fps-employment-posting-sheet-pc124-fr/p-b32f6e9e59dd2a628dce8751 (context), labour-act-2026-05-18/p-0e2672651bd0c1030ac0dcd7 (context), labour-act-2026-05-18/p-f3bbac31fd30bbde2ace9ece (cited), labour-act-2026-05-18/p-85e756603e1922d816b60b99 (cited), labour-act-2026-05-18/p-76ba830dd18525c1bbaad57c (context), labour-act-2026-05-18/p-ddac4ba095c1cfb9a5c6b7ed (context), labour-act-2026-05-18/p-c7941fd8be18b89d8707f501 (cited), labour-act-2026-05-18/p-478bf5d4b733f9310fa538a1 (context), construction-works-act-1960/p-0c102377645fc933f9e8f671 (context), construction-works-act-1960/p-986609faabbe7913c762783c (cited), construction-works-act-1960/p-971950b6d9bd33b7075df9f9 (cited), construction-works-act-1960/p-fe1d1ca5e81626ec3fc990c0 (context), pc124-cao-2005-12-22-working-time/p-13b09560f1ab1d8787bbded3 (context), pc124-cao-2005-12-22-working-time/p-1de8b83df9bf153836d7bebf (cited), pc124-cao-2005-12-22-working-time/p-4722a4a5a9950d808c06d5d2 (context), pc124-cao-2005-12-22-working-time/p-f1b48c3367ead4ddac11371f (context), pc124-cao-2005-12-22-working-time/p-58aaff95c440fed03e42dc72 (cited), pc124-cao-2005-12-22-working-time/p-a0583a6602a169e2ac122523 (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-66a1e38918ef52bef0ce542a (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-5c09db3f4534820de13fceff (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-3edf293105fda25cbf24b70d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-61abf022-af54-4387-833c-667afbb277c7","kind":"threshold","title":"PC 124 posting sheet (FR, guidance), derogation until 31 May 2026: working day between 06:00 and 19:00 by derogation from art. 4 of the 1960 Act; whether the limits bind from 1 June 2026 is unknown","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-5be6f579d881e0acb628296a","quote":"Art. 55. § 1er. Par dérogation à l'article 4 de la loi du 6 avril 1960 concernant l'exécution des travaux de"},{"id":"e2","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-5be6f579d881e0acb628296a","quote":"construction, les limites de début et de fin de la journée de travail dans les entreprises visées à l'article"},{"id":"e3","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-5be6f579d881e0acb628296a","quote":"1er, sont fixées à 6 heures et à 19 heures."},{"id":"e4","sourceId":"labour-act-2026-05-18","passageId":"p-f3bbac31fd30bbde2ace9ece","quote":"Art. 19. In artikel 4 van de wet van 6 april 1960 betreffende de uitvoering van bouwwerken wordt de bepaling onder 1° opgeheven."},{"id":"e5","sourceId":"labour-act-2026-05-18","passageId":"p-85e756603e1922d816b60b99","quote":"Art. 20. Artikel 4bis van dezelfde wet, ingevoegd bij koninklijk besluit van 23 oktober 1978, wordt opgeheven."},{"id":"e6","sourceId":"labour-act-2026-05-18","passageId":"p-c7941fd8be18b89d8707f501","quote":"De afdelingen 1, 2, en 4 treden in werking op 1 juni 2026."},{"id":"e7","sourceId":"construction-works-act-1960","passageId":"p-986609faabbe7913c762783c","quote":"(1)<W 2026-05-18/10, art. 19, 005; Inwerkingtreding : 01-06-2026>"},{"id":"e8","sourceId":"construction-works-act-1960","passageId":"p-971950b6d9bd33b7075df9f9","quote":"<Opgeheven bij W 2026-05-18/10, art. 20, 005; Inwerkingtreding : 01-06-2026>"},{"id":"e9","sourceId":"construction-works-act-1960","passageId":"p-986609faabbe7913c762783c","quote":"'s zaterdags of gedurende het gedeelte van de zaterdag tijdens hetwelk"},{"id":"e10","sourceId":"construction-works-act-1960","passageId":"p-986609faabbe7913c762783c","quote":"'s zondags;"},{"id":"e11","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-1de8b83df9bf153836d7bebf","quote":"Artikel 55. §1. In afwijking op artikel 4 van de wet"},{"id":"e12","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-58aaff95c440fed03e42dc72","quote":"treedt in werking op 1 januari 2006. Zij wordt"},{"id":"e13","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-5c09db3f4534820de13fceff","quote":"1 januari 2006. Zij wordt gesloten voor een onbepaalde tijd."}],"actor":{"text":"PC 124 undertakings covered by art. 1 of the working-time agreement 78810 (as reproduced in the sheet).","evidenceIds":["e1","e2"]},"action":{"text":"HISTORICAL (1 January 2006 - 31 May 2026): could set working days within the limits of 06:00 (start) and 19:00 (end), by derogation from art. 4 of the Act of 6 April 1960 on the execution of construction works. From 1 June 2026 art. 4, 1° and art. 4bis of that Act are repealed and the remaining art. 4, 2° to 4° concern Saturdays, Sundays and public holidays; whether the agreement's 06:00-19:00 limits still bind from that date (for example as the agreement's own sectoral limits) is unknown and is not inferred either way.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e12"]},"timing":[{"text":"Derogation reading only for periods up to 31 May 2026. Art. 19 of the Act of 18 May 2026 repeals art. 4, 1° of the Act of 6 April 1960 and art. 20 repeals its art. 4bis; both sit in section 4 of that Act, which art. 27 brings into force on 1 June 2026, and the consolidated 1960 Act gives the same date for both repeals.","evidenceIds":["e4","e5","e6","e7","e8"]},{"text":"From 1 June 2026: whether the 06:00 and 19:00 limits still bind is unknown; no saved text settles it.","evidenceIds":["e4","e6"]}],"quantities":[{"text":"Start no earlier than 06:00; end no later than 19:00.","evidenceIds":["e3"]}],"limitations":["Research package rq-47a039915a638966f625d5618acf2aa1; FPS Employment (FOD WASO / SPF ETCS) posting information sheet for joint committee 124, French PDF, page footer 'Dernière adaptation: 13/10/2026'. Official guidance (INSTRUCTION) that reproduces or summarises PC 124 collective agreements for posted workers; not law and not the authentic agreement text.","The sheet's own references to agreements, binding royal decrees and pending 'force obligatoire' requests must be checked against the deposited agreements and Gazette publications; for art. 55 the agreement (78810) and its binding decree of 24 September 2006 are archived and are recorded in lk-acf396ee-61f0-4885-9c8e-2e95433f5aff.","The sheet's § 2 (not in this passage) widens the limits to 05:00-19:30 from 1 April to 31 October for building-materials delivery staff on request to the committee. Art. 4 of the 1960 Act and the royal decree of 30 May 1960 are not in this source. The delivery exception is recorded in lk-acf396ee-61f0-4885-9c8e-2e95433f5aff.","Flie may show a note, never a block, for entries outside these limits; for dates from 1 June 2026 the note must say that whether the limits still bind is unknown.","Written for foreign employers posting workers to Belgium; the same agreements bind Belgian PC 124 employers only within their scope and once binding. Flie computes no pay.","No executable rule; empty collections do not imply absence of further conditions or exceptions.","The wording of art. 4, 1°, and art. 4bis of the Act of 6 April 1960 before their repeal is not archived, so no claim is made about what they provided. Whether the royal decree of 30 May 1960 or the binding decree of the agreement keeps the limits in force from 1 June 2026 was not checked; the company administrator, not Flie, would settle the value the company applies."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2006-01-01","evidenceIds":["e11","e12","e13"],"note":"Start of the rule that the sheet reproduces: art. 55 of the PC 124 agreement of 22 December 2005 (78810), in force from 1 January 2006 (art. 58). The sheet itself is guidance without a period of its own."},"applicationUntil":{"status":"KNOWN","value":"2026-06-01","evidenceIds":["e4","e5","e6","e7","e8"],"note":"Exclusive, only for the derogation stated here: art. 4, 1°, and art. 4bis of the Act of 6 April 1960 were repealed from 1 June 2026, so from then there is nothing left to derogate from on the hours of the working day. Whether the 06:00 and 19:00 limits of the agreement still bind on their own is unknown; lk-acf396ee-61f0-4885-9c8e-2e95433f5aff records the agreement and keeps that question open."},"verifiedOn":"2026-12-25"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### income-tax-code-art-275-1-income-2026 p-0c61dd0d642cda39f6a10ef7 (cited by lk-06e5c1aa-2473-4ae2-9202-ad8fd4dbac64)

```text
Art. 2751, elfde lid, treedt in werking op 01.04.2026 en is van toepassing op de overuren die vanaf die datum worden gepresteerd (art. 45 en 46, 1ste lid, W 15.07.2026 - B.S. 29.07.2026; Numac: 2026005724)
```

### income-tax-code-art-275-1-income-2026 p-7be0f569a2c820eb982d6790 (cited by lk-06e5c1aa-2473-4ae2-9202-ad8fd4dbac64)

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

### itc-royal-decree-art-95-1-income-2026 p-d599d9e6f359c5d379e8c418 (cited by lk-06e5c1aa-2473-4ae2-9202-ad8fd4dbac64)

```text
Art. 951, tweede lid (opgeheven), is van toepassing op de bezoldigingen die vanaf 01.01.2022 worden betaald of toegekend (art. 3 en 12, 2de lid, progW 27.12.2021 - B.S. 31.12.2021; Numac: 2021043625)
In uitvoering van artikel 2751, vierde lid, van het Wetboek van de inkomstenbelastingen 1992, wordt het in het derde lid van datzelfde artikel vermelde percentage van 24,75 % verhoogd tot:
- 32,19 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 20 % van toepassing is;
- 41,25 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 50 of 100 % van toepassing is.
(...)
```

### welfare-act-1996 p-e8f95c7194d40eae7e49cb27 (context by lk-06e5c1aa-2473-4ae2-9202-ad8fd4dbac64)

```text
Art. 30.[1 ...]1
----------
(1)<Opgeheven bij W 2009-05-06/03, art. 52, 019; Inwerkingtreding : 29-05-2009>
```

### welfare-act-1996 p-339778fe3192c901481f11f3 (cited by lk-06e5c1aa-2473-4ae2-9202-ad8fd4dbac64)

```text
Art. 31. De werkgever is er toe gehouden alle maatregelen vastgesteld ter uitvoering van de artikelen 23,5° en 24 na te leven en te doen naleven door zijn werknemers.
Afdeling 4. [1 - Aanwezigheidsregistratiesysteem]1
----------
(1)<Ingevoegd bij W 2013-12-08/07, art. 6, 026; Inwerkingtreding : 01-01-2014
```

### welfare-act-1996 p-d03fc06e3dd6188a0260f476 (context by lk-06e5c1aa-2473-4ae2-9202-ad8fd4dbac64)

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

### welfare-act-1996 p-fee3bfac3d569f2235fc79c7 (cited by lk-06e5c1aa-2473-4ae2-9202-ad8fd4dbac64)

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

### welfare-act-1996 p-0a8f45901d2b6dd94223209b (context by lk-06e5c1aa-2473-4ae2-9202-ad8fd4dbac64)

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

### income-tax-code-art-154bis-income-2026 p-bd5564e7bd99a335b4e4526d (cited by lk-06e5c1aa-2473-4ae2-9202-ad8fd4dbac64, lk-51d63c46-6b1d-4e38-83c8-90ab8a07118d)

```text
Art. 154bis, eerste lid, vierde streepje (ingevoerd), en tweede lid, en derde lid (opgeheven), en vierde lid, dat derde lid wordt (vervangen), en vijfde lid, dat vierde lid wordt, heeft uitwerking op 01.01.2026 en is van toepassing op de overuren die vanaf die datum worden gepresteerd (art. 47 en 49, W 15.07.2026 - B.S. 29.07.2026; Numac: 2026005724)
```

### income-tax-code-art-154bis-income-2026 p-4d5df833993fc858c5ad4607 (cited by lk-06e5c1aa-2473-4ae2-9202-ad8fd4dbac64, lk-51d63c46-6b1d-4e38-83c8-90ab8a07118d)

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

### income-tax-code-art-154bis-income-2025 p-9a454a626b374c263eaa3d4b (cited by lk-06e5c1aa-2473-4ae2-9202-ad8fd4dbac64, lk-51d63c46-6b1d-4e38-83c8-90ab8a07118d)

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

### interprofessional-agreement-2023-2024-act-2023-07-31 p-287dc36de1a066891c939948 (context by lk-06e5c1aa-2473-4ae2-9202-ad8fd4dbac64, lk-51d63c46-6b1d-4e38-83c8-90ab8a07118d)

```text
§ 2. Wanneer de belastingplichtige bijkomende vrijwillige overuren heeft gepresteerd:
1° in 2023 en niet alle bezoldigingen voor die in 2023 gepresteerde overuren in hetzelfde belastbare tijdperk worden betaald of toegekend, wordt de vrijstelling eerst aangerekend op de bezoldigingen voor de bijkomende vrijwillige overuren die in het belastbare tijdperk verbonden met het inkomstenjaar 2023 worden betaald of toegekend, en, desgevallend, vervolgens op de bezoldigingen voor die overuren die in elk van de volgende twee belastbare tijdperken worden betaald of toegekend;
2° in 2024 en niet alle bezoldigingen voor die in 2024 gepresteerde overuren in hetzelfde belastbare tijdperk worden betaald of toegekend, wordt de vrijstelling eerst aangerekend op de bezoldigingen voor de bijkomende vrijwillige overuren die in het belastbare tijdperk verbonden met het inkomstenjaar 2024 worden betaald of toegekend, en, desgevallend, vervolgens op de bezoldigingen voor die overuren die in elk van de volgende twee belastbare tijdperken worden betaald of toegekend;
3° in 2025 en niet alle bezoldigingen voor die in 2025 gepresteerde overuren in hetzelfde belastbare tijdperk worden betaald of toegekend, wordt de vrijstelling eerst aangerekend op de bezoldigingen voor de bijkomende vrijwillige overuren die in het belastbare tijdperk verbonden met het inkomstenjaar 2025 worden betaald of toegekend, en, desgevallend, vervolgens op de bezoldigingen voor die overuren die in elk van de volgende twee belastbare tijdperken worden betaald of toegekend.
Wanneer in een belastbaar tijdperk bezoldigingen worden betaald of toegekend voor meer dan het aantal voor dat belastbare tijdperk vrijstelbare bijkomende vrijwillige overuren, wordt de vrijstelling verhoudingsgewijs aangerekend op de bezoldigingen voor de respectievelijk in 2023, 2024 of 2025, gepresteerde bijkomende vrijwillige overuren.
```

### interprofessional-agreement-2023-2024-act-2023-07-31 p-164afd79d7277336e2973557 (cited by lk-06e5c1aa-2473-4ae2-9202-ad8fd4dbac64, lk-51d63c46-6b1d-4e38-83c8-90ab8a07118d)

```text
§ 3. De belastingvermindering voor bezoldigingen ingevolge het presteren van overwerk dat recht geeft op een overwerktoeslag bedoeld in artikel 154bis van het Wetboek van de inkomstenbelastingen 1992 en de vrijstelling van doorstorten van bedrijfsvoorheffing bedoeld in artikel 2751 van hetzelfde Wetboek zijn niet van toepassing op het overwerk dat in aanmerking komt voor de in paragraaf 1 bedoelde vrijstelling.
```

### interprofessional-agreement-2023-2024-act-2023-07-31 p-a371fb6c2402026b724af2f5 (context by lk-06e5c1aa-2473-4ae2-9202-ad8fd4dbac64, lk-51d63c46-6b1d-4e38-83c8-90ab8a07118d)

```text
§ 4. De in paragraaf 1 bedoelde bezoldigingen worden vermeld op de berekeningsnota die gevoegd is bij het aanslagbiljet inzake personenbelasting van de genieter.
```

### various-fiscal-provisions-act-2026-02-10 p-9538f5ae2620ff4d1798990a (context by lk-06e5c1aa-2473-4ae2-9202-ad8fd4dbac64, lk-51d63c46-6b1d-4e38-83c8-90ab8a07118d)

```text
Art. 53. In artikel 2 van de wet van 31 juli 2023 tot uitvoering van het afsprakenkader in het kader van de interprofessionele onderhandelingen voor de periode 2023-2024, gewijzigd bij de programmawet van 18 juli 2025, worden de volgende wijzigingen aangebracht:
1° in paragraaf 1 worden de woorden "en in de periode van 1 januari 2025 tot en met 31 december 2025" vervangen door de woorden ", in de periode van 1 januari 2025 tot en met 31 december 2025 en in de periode van 1 januari 2026 tot en met 31 maart 2026";
2° in paragraaf 2 worden de woorden "en tijdens de periode van 1 januari 2025 tot en met 31 december 2025" vervangen door de woorden ", tijdens de periode van 1 januari 2025 tot en met 31 december 2025 en tijdens de periode van 1 januari 2026 tot en met 31 maart 2026";
3° in paragraaf 3 worden de woorden "en tijdens de periode van 1 januari 2025 tot en met 31 december 2025" vervangen door de woorden ", tijdens de periode van 1 januari 2025 tot en met 31 december 2025 en tijdens de periode van 1 januari 2026 tot en met 31 maart 2026".
```

### various-fiscal-provisions-act-2026-02-10 p-ce8b9af85c8cd411f28dd9ee (cited by lk-06e5c1aa-2473-4ae2-9202-ad8fd4dbac64, lk-51d63c46-6b1d-4e38-83c8-90ab8a07118d)

```text
Art. 54. Artikel 9, § 1, eerste lid, van dezelfde wet, gewijzigd bij de programmawet van 18 juli 2025, wordt aangevuld met een bepaling onder 4°, luidende:
"4° de bezoldigingen met betrekking tot 120 vrijwillige overuren die tijdens de periode van 1 januari 2026 tot en met 31 maart 2026 overeenkomstig artikel 2 worden gepresteerd."
```

### various-fiscal-provisions-act-2026-02-10 p-6b41d99aff1ab9f8a49869ef (context by lk-06e5c1aa-2473-4ae2-9202-ad8fd4dbac64, lk-51d63c46-6b1d-4e38-83c8-90ab8a07118d)

```text
Art. 55. De artikelen 53 en 54 hebben uitwerking met ingang van 1 januari 2026.
TITEL 9. - AUTOFISCALITEIT
```

### personal-income-tax-reform-act-2026-07-15 p-d8667bfabf2ab633b8052b27 (context by lk-06e5c1aa-2473-4ae2-9202-ad8fd4dbac64)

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

### personal-income-tax-reform-act-2026-07-15 p-6e409bb31c9deec5af3084c8 (cited by lk-06e5c1aa-2473-4ae2-9202-ad8fd4dbac64)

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

### personal-income-tax-reform-act-2026-07-15 p-37e6893031054149d376ced9 (cited by lk-06e5c1aa-2473-4ae2-9202-ad8fd4dbac64)

```text
Art. 49. Dit hoofdstuk heeft uitwerking op 1 januari 2026 en is van toepassing op de overuren die vanaf die datum worden gepresteerd.
TITEL 8. - BEZOLDIGINGEN VAN JONGE SPORTERS
```

### personal-income-tax-reform-act-2026-07-15 p-7a782c83d8bbe0f03aaf18e5 (context by lk-06e5c1aa-2473-4ae2-9202-ad8fd4dbac64)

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

### itc-royal-decree-annex-iiibis-income-2026 p-04f192827b5759a767bad39a (cited by lk-06e5c1aa-2473-4ae2-9202-ad8fd4dbac64, lk-12f34629-cbf7-4f6f-9c93-d9bab7c81bbe, lk-3f95a6e5-1b6a-4307-aeb2-a4a37adf6401, lk-5b44de28-dfa3-4721-8eee-189cd88224b7)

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

### itc-royal-decree-annex-iiibis-income-2026 p-8663481c0926d7a1f5c35eba (cited by lk-06e5c1aa-2473-4ae2-9202-ad8fd4dbac64, lk-12f34629-cbf7-4f6f-9c93-d9bab7c81bbe, lk-3f95a6e5-1b6a-4307-aeb2-a4a37adf6401, lk-5b44de28-dfa3-4721-8eee-189cd88224b7)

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

### itc-royal-decree-annex-iiibis-income-2026 p-3c3723f0d83080f73482911a (cited by lk-06e5c1aa-2473-4ae2-9202-ad8fd4dbac64, lk-12f34629-cbf7-4f6f-9c93-d9bab7c81bbe, lk-3f95a6e5-1b6a-4307-aeb2-a4a37adf6401, lk-5b44de28-dfa3-4721-8eee-189cd88224b7)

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

### income-tax-code-art-275-1-income-2027 p-813cbf9ad5acd7fb4020ffc9 (cited by lk-06e5c1aa-2473-4ae2-9202-ad8fd4dbac64)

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

### programme-act-2026 p-f77dbd677a25736631d407d1 (context by lk-06e5c1aa-2473-4ae2-9202-ad8fd4dbac64)

```text
Art. 19. In titel VI, hoofdstuk I, afdeling 4, onderafdeling 3, van het Wetboek van de inkomstenbelastingen 1992, wordt een artikel 2750/2 ingevoegd, luidende:
"Art. 2750/2. De correctiefactor die in rekening moet worden gebracht bij de bepaling van het in dit hoofdstuk vastgestelde bedrag van de bedrijfsvoorheffing dat niet in de Schatkist moet worden doorgestort, bedraagt voor de berekening van deze van doorstorting vrijgestelde bedrijfsvoorheffing die wordt ingehouden op de bezoldigingen die worden betaald of toegekend:
- tussen 1 januari 2027 en 31 december 2027: 97 pct.;
- tussen 1 januari 2028 en 31 december 2028: 93,35 pct.;
- vanaf 1 januari 2029: 95,9 pct.
De Koning kan jaarlijks bij een besluit vastgesteld na overleg in de Ministerraad en ten laatste op 31 december van het jaar dat voorafgaat aan het jaar waar de correctiefactor betrekking op heeft en dat ten laatste op 31 december 2028 de in het eerste lid bedoelde percentages aanpassen in functie van de evolutie van de niet doorgestorte bedragen in de Schatkist ten opzichte van het kalenderjaar 2026.
De Koning kan de wijze bepalen waarop de werkgevers die een in dit hoofdstuk bedoelde vrijstelling vragen waarop de in dit artikel bedoelde correctiefactor van toepassing is, het bewijs leveren dat de correctiefactor correct in rekening werd gebracht op het bedrag van de bedrijfsvoorheffing dat niet in de Schatkist moet worden gestort.".
```

### programme-act-2026 p-12bd71bb5e282e08996dcfb9 (cited by lk-06e5c1aa-2473-4ae2-9202-ad8fd4dbac64)

```text
Art. 20. Artikel 2751, van hetzelfde Wetboek, ingevoegd bij de wet van 3 juli 2005, en laatstelijk gewijzigd bij de wet van 18 juli 2025, wordt aangevuld met een lid, luidende:
"Het bedrag van de bedrijfsvoorheffing dat op grond van de overige bepalingen van dit artikel niet in de Schatkist moet worden gestort, wordt gereduceerd in verhouding tot de in artikel 2750/2 bedoelde correctiefactor.".
```

### programme-act-2026 p-dd0dc6844b499ac3b1b91071 (context by lk-06e5c1aa-2473-4ae2-9202-ad8fd4dbac64)

```text
Art. 21. Artikel 2752, § 2, van hetzelfde Wetboek, ingevoegd bij de wet van 3 juli 2005 en gewijzigd bij de wet van 28 maart 2022, wordt aangevuld met een lid, luidende:
"Het bedrag van de bedrijfsvoorheffing dat op grond van het eerste lid niet in de Schatkist moet worden gestort, wordt gereduceerd in verhouding tot de in artikel 2750/2 bedoelde correctiefactor.".
```

### programme-act-2026 p-7db90b6cf7cf296e77c7f072 (context by lk-06e5c1aa-2473-4ae2-9202-ad8fd4dbac64)

```text
Art. 32. Artikel 27512, § 5, van hetzelfde Wetboek, ingevoegd bij de wet van 20 december 2020, wordt aangevuld met een lid, luidende:
"Het bedrag van de bedrijfsvoorheffing dat, op grond van het eerste lid niet in de Schatkist moet worden gestort, wordt gereduceerd in verhouding tot de in artikel 2750/2 bedoelde correctiefactor.".
```

### programme-act-2026 p-6ddb6a41b98cf86ba71cdfda (cited by lk-06e5c1aa-2473-4ae2-9202-ad8fd4dbac64)

```text
Art. 33. Deze afdeling treedt in werking op 1 januari 2027.
Afdeling 4. - Vrijstelling van doorstorting van bedrijfsvoorheffing voor ploegen en nachtarbeid
```

### programme-act-2026 p-c413117258a104c27d2b409b (context by lk-06e5c1aa-2473-4ae2-9202-ad8fd4dbac64)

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

### overtime-relief-royal-decree-2007-06-03 p-bea7f67a54af61edaa9fa887 (cited by lk-06e5c1aa-2473-4ae2-9202-ad8fd4dbac64)

```text
Art. 2. In artikel 95.1 van hetzelfde koninklijk besluit, ingevoegd bij koninklijk besluit van 22 augustus 2006 en gewijzigd bij koninklijke besluiten van 21 december 2006 en 12 maart 2007, worden volgende wijzigingen aangebracht :
1° vóór het eerste lid wordt het volgende lid toegevoegd :
" In uitvoering van artikel 275.1, vierde lid, van het Wetboek van de inkomstenbelastingen 1992, wordt het in het derde lid van datzelfde artikel vermelde percentage van 24,75 pct. verhoogd tot :
- 32,19 pct. voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 20 pct. van toepassing is;
- 41,25 pct. voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 50 of 100 pct. van toepassing is. ".
2° in het tweede lid worden de woorden " van het Wetboek van de inkomstenbelastingen 1992 " vervangen door de woorden " van hetzelfde Wetboek ".
```

### overtime-relief-royal-decree-2007-06-03 p-94a0dd1733abe485aebb82e7 (cited by lk-06e5c1aa-2473-4ae2-9202-ad8fd4dbac64)

```text
Art. 3. Dit besluit is van toepassing op de vanaf 1 april 2007 betaalde of toegekende bezoldigingen betreffende uren die als overwerk zijn gepresteerd.
```

### overtime-relief-royal-decree-2007-06-03 p-12d0667663bae88f93a24b65 (context by lk-06e5c1aa-2473-4ae2-9202-ad8fd4dbac64)

```text
Art. 4. Onze Vice-Eerste Minister en Minister van Financiën is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 3 juni 2007.
ALBERT
Van Koningswege :
De Vice-Eerste Minister en Minister van Financiën,
D. REYNDERS.
```

### overtime-relief-royal-decree-2007-06-03 p-e272379ab8be5c3c3ec53da1 (context by lk-06e5c1aa-2473-4ae2-9202-ad8fd4dbac64)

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

### overtime-relief-royal-decree-2007-06-03 p-3b23947bba14cfd5a81936e5 (cited by lk-06e5c1aa-2473-4ae2-9202-ad8fd4dbac64)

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

### overtime-relief-royal-decree-2007-06-03 p-97b370dea0edd7267137080f (context by lk-06e5c1aa-2473-4ae2-9202-ad8fd4dbac64)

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

### itc-royal-decree-art-95-2-income-2026 p-0657d7cfdcfc0b5e880833df (context by lk-12f34629-cbf7-4f6f-9c93-d9bab7c81bbe)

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

### itc-royal-decree-art-95-2-income-2026 p-e39b278de038908f1da27f48 (cited by lk-12f34629-cbf7-4f6f-9c93-d9bab7c81bbe)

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

### itc-royal-decree-art-95-2-income-2026 p-b76d7228b827c0f68b12b85e (context by lk-12f34629-cbf7-4f6f-9c93-d9bab7c81bbe)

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

### itc-royal-decree-art-95-2-historical p-32066e4eb1ef9733b390d30f (context by lk-12f34629-cbf7-4f6f-9c93-d9bab7c81bbe)

```text
§ 5. De in uitvoering van artikel 2753, § 1, tweede lid, van het Wetboek van de inkomstenbelastingen 1992 erkende instellingen zijn opgenomen in bijlage IIIquater bij dit besluit.
```

### itc-royal-decree-art-95-2-historical p-e79243d24847a147c2edd324 (cited by lk-12f34629-cbf7-4f6f-9c93-d9bab7c81bbe)

```text
Art. 952,§ 1, derde lid, 5°, en §3, eerste lid, c), 7°, en §3, eerste lid, c), 7°/1, 7°/2, 7°/3 en 7°/4, is van toepassing op de vanaf 01.04.2022 betaalde of toegekende bezoldigingen (art. 1 en 4, 1ste lid, KB 19.05.2022 - B.S. 30.05.2022; Numac : 2022020919)
```

### itc-royal-decree-art-95-2-historical p-97ee3b20d507fdb3b1c1fca5 (context by lk-12f34629-cbf7-4f6f-9c93-d9bab7c81bbe)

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

### flexi-job-act-2015-11-16 p-f6d788e72396472b37b7e3fc (context by lk-151c7168-c1ff-48c7-8a03-8e8ceeb44e31)

```text
(2)<W 2022-04-01/09, art. 2, 009; Inwerkingtreding : 07-05-2022>
(3)<W 2023-12-22/06, art. 183, 014; Inwerkingtreding : 01-01-2024>
(4)<W 2026-06-28/03, art. 6, 019; Inwerkingtreding : 01-07-2026>
```

### flexi-job-act-2015-11-16 p-f8eae5c28d960c8654cbb1c3 (cited by lk-151c7168-c1ff-48c7-8a03-8e8ceeb44e31)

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

### flexi-job-act-2015-11-16 p-e120ea10299a8aedf7039e1f (context by lk-151c7168-c1ff-48c7-8a03-8e8ceeb44e31)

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

### flexi-job-amendment-act-2026-06-28 p-15ae8ac41759c97e83b5db08 (context by lk-151c7168-c1ff-48c7-8a03-8e8ceeb44e31, lk-1d432c5d-54b7-4a26-ad8e-9decc879404a)

```text
Art. 6. In artikel 4, van dezelfde wet, laatstelijk gewijzigd bij de wet van 22 december 2023, worden de volgende wijzigingen aangebracht:
a) In de Franse tekst van paragraaf 1, eerste lid, worden de woorden "travailleur salarié" telkens vervangen door het woord "travailleur";
b) Paragraaf 1, eerste lid, a), wordt aangevuld met de volgende zin:
"Deze voorwaarde is niet van toepassing op uitzendkrachten voor zover het uitzendkantoor hen niet aan dezelfde gebruiker ter beschikking stelt als uitzendkracht en als flexi-jobwerknemer.";
c) In paragraaf 1 wordt tussen het eerste en het tweede lid, een lid ingevoegd, luidende:
"De bepaling voorzien in het eerste lid, e), is evenwel niet van toepassing indien de werknemer die tewerkgesteld is bij een verbonden onderneming reeds een reguliere voltijdse tewerkstelling heeft bij die verbonden onderneming of bij één of meer andere, al dan niet verbonden ondernemingen.";
d) In paragraaf 3, worden de woorden "T-2" vervangen door het woord "T".
```

### flexi-job-amendment-act-2026-06-28 p-fdfbf393a43e7a6c6593fb10 (cited by lk-151c7168-c1ff-48c7-8a03-8e8ceeb44e31)

```text
Art. 7. In artikel 5 van dezelfde wet, laatstelijk gewijzigd bij de wet van 21 maart 2024, worden de volgende wijzigingen aangebracht:
a) Paragraaf 1 wordt vervangen als volgt:
" § 1. Het flexiloon als bedoeld in artikel 3, 2°, met uitsluiting van de vergoedingen, premies en voordelen toegekend bij wettelijke of reglementaire bepalingen of collectieve arbeidsovereenkomsten, mag niet meer bedragen dan 150 % van het minimale basisloon zoals bepaald in paragraaf 2.
In afwijking van het eerste lid mag, voor activiteiten uitgevoerd binnen het paritair comité voor het hotelbedrijf (PC 302), het flexiloon niet meer bedragen dan 21 euro per uur. Dit bedrag wordt aangepast aan het indexcijfer der consumptieprijzen, overeenkomstig de bepalingen van de wet van 2 augustus 1971 houdende inrichting van een stelsel waarbij de wedden, lonen, pensioenen, toelagen en tegemoetkomingen ten laste van de Openbare Schatkist, sommige sociale uitkeringen, de bezoldigingsgrenzen waarmede rekening dient gehouden bij de berekening van sommige bijdragen van de sociale zekerheid der arbeiders, alsmede de verplichtingen op sociaal gebied opgelegd aan de zelfstandigen, aan het indexcijfer van de consumptieprijzen worden gekoppeld. Het aanvangsindexcijfer is dat van de maand van inwerkingtreding van deze bepaling."
b) In paragraaf 2 wordt de laatste zin vervangen als volgt:
"Dit minimaal bedrag wordt aangepast aan het indexcijfer der consumptieprijzen, overeenkomstig de bepalingen van de voormelde wet van 2 augustus 1971. Het aanvangsindexcijfer is dat van de maand januari 2024."
```

### flexi-job-amendment-act-2026-06-28 p-074b14f11a9ed9ae0afb2693 (context by lk-151c7168-c1ff-48c7-8a03-8e8ceeb44e31)

```text
Art. 8. In dezelfde wet wordt een artikel 12/2 ingevoegd, luidende:
"Art. 12/2. Met het oog op het verzekeren van veilige arbeidsomstandigheden en het voorkomen van arbeidsongevallen, bezorgen de bevoegde comités van de private en de publieke sector, één jaar na de inwerkingtreding van deze wet aan de minister van Werk en de minister van Sociale Zaken een evaluatie over het gebruik van flexi-jobwerknemers binnen hun sector, onder meer met betrekking tot het aantal door de flexi-jobwerknemers gepresteerde arbeidsuren. Zij kunnen hiervoor onder meer gebruikmaken van de nodige gegevens die door de Rijksdienst voor Sociale Zekerheid ter beschikking worden gesteld van de sectoren. Indien bij de opmaak van het rapport vermoedens zijn van ernstige inbreuken op veilige arbeidsomstandigheden, zullen deze voor verder onderzoek overgemaakt worden aan de bevoegde diensten. Tevens zullen de daartoe bevoegde comités van de private en publieke sector in het rapport de nodige aanbevelingen formuleren om veilige arbeidsomstandigheden te waarborgen."
```

### flexi-job-amendment-act-2026-06-28 p-e8c2c4c81462d74c4d919076 (context by lk-151c7168-c1ff-48c7-8a03-8e8ceeb44e31, lk-1d432c5d-54b7-4a26-ad8e-9decc879404a)

```text
Art. 16. De bezoldigingen betaald of toegekend voor prestaties die vóór 1 juli 2026 worden geleverd in uitvoering van een flexi-jobarbeidsovereenkomst, blijven onderworpen aan artikel 38, § 1, eerste lid, 29°, en § 5/1, van het Wetboek van de inkomstenbelastingen 1992, zoals van toepassing vóór 1 juli 2026.
HOOFDSTUK 8. - Inwerkingtreding
```

### flexi-job-amendment-act-2026-06-28 p-0b37c0551110c6976e84df86 (cited by lk-151c7168-c1ff-48c7-8a03-8e8ceeb44e31, lk-1d432c5d-54b7-4a26-ad8e-9decc879404a)

```text
Art. 17. Deze wet treedt in werking op 1 juli 2026.
```

### flexi-job-amendment-act-2026-06-28 p-333f981a6e34e58d16610be5 (context by lk-151c7168-c1ff-48c7-8a03-8e8ceeb44e31, lk-1d432c5d-54b7-4a26-ad8e-9decc879404a)

```text
Parlementaire werkzaamheden
Kamer van volksvertegenwoordigers (www.dekamer.be) Stukken. - 56K1526/009 Integraal Verslag : 17 juni 2026
```

### programme-act-2023-12-22 p-9154f1ffffa8fa4dca85ce1d (context by lk-151c7168-c1ff-48c7-8a03-8e8ceeb44e31)

```text
Art. 183. In artikel 4, § 1, van dezelfde wet, laatstelijk gewijzigd door de wet van 1 april 2022, worden de volgende wijzigingen aangebracht:
1° de bepaling onder a) wordt vervangen als volgt:
"a) niet voorafgaandelijk, noch bijkomend is tewerkgesteld onder een andere arbeidsovereenkomst of statutaire aanstelling bij de werkgever bij wie hij de flexi-job uitoefent;";
2° er wordt aangevuld met de bepaling onder e), luidende:
"e) niet is tewerkgesteld bij een onderneming die verbonden is, zoals gedefinieerd in artikel 1.20 van het Wetboek van Vennootschappen en Verenigingen, aan de onderneming waarbij men een arbeidsovereenkomst heeft voor een tewerkstelling van minimaal 4/5e van een voltijdse job van een referentiepersoon van de sector.";
3° paragraaf 1 wordt aangevuld met één lid, luidende:
"Personen die in T-3 4/5de van een voltijdse job van een referentiepersoon van de sector waarin de 4/5de tewerkstelling wordt gepresteerd werkten en in T-4 voltijds werkten, kunnen geen flexi-job uitoefenen in T en T+1.".
```

### programme-act-2023-12-22 p-c8b92979e91abdcd0887f4cd (cited by lk-151c7168-c1ff-48c7-8a03-8e8ceeb44e31)

```text
Art. 184. In artikel 5 van dezelfde wet, laatstelijk gewijzigd bij de wet van 16 oktober 2023, worden de volgende wijzigingen aangebracht:
1° paragraaf 1 wordt aangevuld met de volgende zin:
"Het mag niet meer bedragen dan 150 procent van het minimale basisloon zoals bepaald in paragraaf 2, tenzij een ander maximum is vastgesteld bij een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst.";
2° paragraaf 2 wordt vervangen als volgt:
" § 2. Het basisloon als bedoeld in artikel 3, 2°, is minimaal gelijk aan het uurloon bepaald op basis van het baremieke loon dat geldt voor de door de flexi-jobwerknemer uitgeoefende functie en dat is bepaald door een collectieve arbeidsovereenkomst.
Voor de flexi-jobwerknemers die niet onderworpen zijn aan de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités is het basisloon minimaal gelijk aan het uurloon bepaald op basis van het baremieke loon dat geldt voor de door de werknemer uitgeoefende functie overeenkomstig de rechtspositieregeling die op hem van toepassing is.
Voor de flexi-jobwerknemers waarvoor geen baremiek loon is vastgesteld, is het basisloon minimaal gelijk aan het uurloon bepaald op basis van het gewaarborgd gemiddeld minimum maandinkomen zoals bepaald in de collectieve arbeidsovereenkomst nr. 43 van 2 mei 1988 betreffende de waarborg van een gemiddeld minimum maandinkomen.
In afwijking van het eerste lid bedraagt het basisloon als bedoeld in artikel 3, 2°, minimaal 10,97 euro per uur voor activiteiten uitgevoerd binnen het paritair comité voor het hotelbedrijf (PC 302). Dit minimaal bedrag wordt aangepast aan het indexcijfer der consumptieprijzen, overeenkomstig de bepalingen van de wet van 2 augustus 1971 houdende inrichting van een stelsel waarbij de wedden, lonen, pensioenen, toelagen en tegemoetkomingen ten laste van de Openbare Schatkist, sommige sociale uitkeringen, de bezoldigingsgrenzen waarmede rekening dient gehouden bij de berekening van sommige bijdragen van de sociale zekerheid der arbeiders, alsmede de verplichtingen op sociaal gebied opgelegd aan de zelfstandigen, aan het indexcijfer van de consumptieprijzen worden gekoppeld.".
```

### programme-act-2023-12-22 p-fe315faefa3700edbf2facb8 (context by lk-151c7168-c1ff-48c7-8a03-8e8ceeb44e31)

```text
Art. 185. In hoofdstuk 2 van dezelfde wet wordt een afdeling 3/1 ingevoegd, luidende "Overleg over de toepassing van de flexi-jobs".
```

### programme-act-2023-12-22 p-80f36cd2ea2f1237dc3aaffc (context by lk-151c7168-c1ff-48c7-8a03-8e8ceeb44e31)

```text
Art. 193. Voor het jaar 2024 is een gehele of gedeeltelijke toelating (of uitsluiting) van sectoren mogelijk op kwartaalbasis.
Afdeling 8. - Inwerkingtreding
```

### programme-act-2023-12-22 p-16aab71845c2bb6471a5eab9 (cited by lk-151c7168-c1ff-48c7-8a03-8e8ceeb44e31)

```text
Art. 194.Dit hoofdstuk treedt in werking op 1 januari 2024.
(NOTA : bij arrest nr. 8/2025 van 30 januari 2025 (<AGH 2025-01-30/17, art. M; Inwerkingtreding : 22-12-2023> , p. 50496), het Grondwettelijk Hof vernietigt artikel 194 van de programmawet van 22 december 2023, in zoverre het ertoe leidt dat de artikelen 183, 2°, en 184 van die wet van toepassing zijn op flexi-jobarbeidsovereenkomsten gesloten vóór de bekendmaking van die wet in het Belgisch Staatsblad;
- verwerpt het beroep voor het overige.
(NOTA : bij arrest nr. 66/2025 van 24 april 2025 (<AGH 2025-04-24/04, art. 1; Inwerkingtreding : 22-12-2023> , p. 50496), het Grondwettelijk Hof vernietigt artikel 194 van de programmawet van 22 december 2023, in zoverre het ertoe leidt dat artikel 183, 3°, van die wet van toepassing is op flexi-jobarbeidsovereenkomsten gesloten vóór de bekendmaking van die wet in het Belgisch Staatsblad)
TITEL 11. - Justitie
ENIG HOOFDSTUK. - Wijziging van de wet van 3 april 1953 betreffende de rechterlijke inrichting
```

### programme-act-2023-12-22 p-4fa31a2eeb171420f8845766 (context by lk-151c7168-c1ff-48c7-8a03-8e8ceeb44e31)

```text
Art. 195. In de tabel "III. Rechtbanken van eerste aanleg" gevoegd bij de wet van 3 april 1953 betreffende de rechterlijke inrichting, vervangen bij de wet van 1 december 2013 en gewijzigd bij de wetten van 6 januari 2014, 25 april 2014 en 1 juli 2016, worden in de kolom met als opschrift "Kader Parket Substituten" de volgende wijzigingen aangebracht:
1° het cijfer "21" dat voorkomt tegenover "Brussel Nederlandstalig" wordt vervangen door het cijfer "22";
2° het cijfer "98" dat voorkomt tegenover "Brussel Franstalig" wordt vervangen door het cijfer "102".
(Beeld niet opgenomen om technische redenen, zie B.St. van 29-12-2023, p. 124044)
```

### income-tax-code-art-275-5-income-2026 p-4500cac5b5f4a47e21e163d6 (context by lk-17d16042-741b-4cb2-b832-ee1664c1d415)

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

### income-tax-code-art-275-5-income-2026 p-8e67ee0e9ea68f8ac2f18d59 (cited by lk-17d16042-741b-4cb2-b832-ee1664c1d415; excerpt; retrieve the complete passage with source.passages)

```text
§ 5. Voor de toepassing van dit artikel worden de volgende ondernemingen, indien die krachtens artikel 270, eerste lid, 1°, schuldenaar zijn van de bedrijfsvoorheffing op de in vierde en vijfde lid bedoelde belastbare bezoldigingen en op voorwaarde dat de genoemde voorheffing volledig op die bezoldigingen wordt ingehouden, eveneens aangemerkt als ondernemingen waar ploegenarbeid wordt verricht:
- de ondernemingen waar het werk wordt verricht in één of meerdere ploegen van minstens twee personen, zonder rekening te houden met studenten zoals bedoeld in titel VII van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten en leerlingen in een alternerende opleiding als bedoeld in artikel 1bis van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, die hetzelfde of complementair werk doen zowel qua inhoud als qua omvang;
- en in zover het gaat om werken bedoeld in artikel 20, § 2, van het koninklijk besluit nr. 1 van 29 december 1992 met betrekking tot de regeling voor de voldoening van de belasting over de toegevoegde waarde die, indien ze onder het toepassingsgebied van artikel 30bis van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders vallen, overeenkomstig dat artikel bij de Rijksdienst van Sociale Zekerheid werden aangemeld;
- en in zover deze ondernemingen aan de betrokken werknemers in de voormelde ploeg een bruto-uurloon toekennen of betalen, voor inhouding van de persoonlijke sociale zekerheidsbijdrage, van minstens 17,64 euro (geïndexeerd bedrag).
Indien deze ondernemingen het in het vorige lid beoogde bruto uurloon, voor inhouding van de persoonlijke sociale zekerheidsbijdrage, van minstens 17,64 euro (geïndexeerd bedrag), betalen of toekennen, worden zij geacht een ploegenpremie als bedoeld in § 1, eerste lid te hebben betaald of toegekend.
Voor de ondernemingen bedoeld in het eerste lid wordt de vrijstelling bedoeld in paragraaf 1 bepaald op 18 % van het totaal van de belastbare bezoldigingen van al de betrokken werknemers samen.
De in deze paragraaf bedoelde vrijstelling van doorstorting van bedrijfsvoorheffing geldt enkel voor de belastbare bezoldigingen van de werknemers die in ploegverband werken in onroerende staat verrichten op locatie.
De in het vorige lid bedoelde belastbare bezoldigingen, ploegenpremies inbegrepen, zijn de overeenkomstig artikel 31, tweede lid, 1° en 2°, vastgestelde belastbare bezoldigingen van de werknemers met uitsluiting van de premies, het vakantiegeld, de eindejaarspremie en de achterstallige bezoldigingen.
De in deze paragraaf bedoelde vrijstelling van doorstorting van bedrijfsvoorheffing wordt enkel toegekend voor zover het bezoldigingen betreft voor werknemers die, overeenkomstig de arbeidsregeling waarin zij tewerkgesteld zijn, over de betrokken maand waarvoor het voordeel wordt gevraagd, tenminste een derde van hun arbeidstijd in ploegverband werken in onroerende staat verrichten op locatie. Perioden van schorsing van de uitvoering van de arbeidsovereenkomst zonder loon, worden 
[... 3486 characters after]
```

### income-tax-code-art-275-5-income-2026 p-5df3128b5bbbadbb8420ed5f (context by lk-17d16042-741b-4cb2-b832-ee1664c1d415)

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

### flexi-job-amendment-act-2026-06-28 p-6d63e52d6e4c10e7e1cdb7e3 (cited by lk-1d432c5d-54b7-4a26-ad8e-9decc879404a)

```text
Art. 4. Artikel 38, § 5/1, van hetzelfde Wetboek, ingevoegd bij de programmawet van 22 december 2023, wordt vervangen als volgt:
"De in paragraaf 1, eerste lid, 29°, bedoelde vrijstelling is niet van toepassing op de bezoldigingen voor prestaties door werknemers die bij toepassing van artikel 2, §§ 2 tot 8, van de wet van 16 november 2015 houdende diverse bepalingen inzake sociale zaken uitgesloten zijn van de in hoofdstuk 2 van diezelfde wet bedoelde flexi-jobregeling en niet opnieuw toegelaten zijn."
HOOFDSTUK 4. - Wijzigingen van de wet van 16 november 2015 houdende diverse bepalingen inzake sociale zaken
```

### flexi-job-amendment-act-2026-06-28 p-c6f5a0242ba0c52a62d3e73c (cited by lk-1d432c5d-54b7-4a26-ad8e-9decc879404a)

```text
Art. 5. Artikel 2 van de wet van 16 november 2015 houdende diverse bepalingen inzake sociale zaken, vervangen bij de wet van 25 december 2017 en laatstelijk gewijzigd bij de wet van 14 januari 2026, wordt vervangen als volgt:
"Art. 2. § 1. Dit hoofdstuk is van toepassing op werknemers en werkgevers die onderworpen zijn aan de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, met uitzondering van artikel 1ter, behoudens gehele of gedeeltelijke uitsluiting zoals bepaald in dit artikel.
§ 2. Voor wat de in paragraaf 1 bedoelde werknemers en werkgevers betreft die ressorteren onder de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, kunnen de sociale partners overeenkomen om flexi-job tewerkstelling geheel of gedeeltelijk uit te sluiten of geheel of gedeeltelijk opnieuw toe te laten.
De gehele of gedeeltelijke uitsluiting of toelating gebeurt bij in Ministerraad overlegd koninklijk besluit op unanieme vraag van het bevoegde paritair comité of subcomité en op voorwaarde dat de sociale partners hierover een collectieve arbeidsovereenkomst hebben afgesloten op het niveau van het paritair comité of subcomité.
§ 3. Voor wat de in paragraaf 1 bedoelde werknemers en werkgevers betreft die opgenomen zijn in artikel 1, § 1 en § 3, 1°, van de wet van 19 december 1974 tot regeling van de betrekkingen tussen de overheid en de vakbonden van haar personeel of in de wet van 21 maart 1991 betreffende de hervorming van sommige economische overheidsbedrijven, kunnen de bevoegde ministers van de federale of gefedereerde entiteiten vragen om flexi-job tewerkstelling geheel of gedeeltelijk uit te sluiten of geheel of gedeeltelijk opnieuw toe te laten.
De gehele of gedeeltelijke uitsluiting of toelating gebeurt bij een in Ministerraad overlegd koninklijk besluit op vraag van de bevoegde ministers van de federale of gefedereerde entiteiten. De vraag wordt enkel in overweging genomen door de federale overheid op voorwaarde dat de vraag voorafgaandelijk werd onderhandeld in het onderhandelingscomité, dat opgericht werd in uitvoering van Titel III van het koninklijk besluit van 28 september 1984 tot uitvoering van de wet van 19 december 1974 tot regeling van de betrekkingen tussen de overheid en de vakbonden van haar personeel of, voor het geval van de autonome overheidsbedrijven, bedoeld in artikel 1, § 4, 1°, 3° en 4° van de voormelde wet van 21 maart 1991, de paritaire comités in uitvoering van artikel 30 van dezelfde wet of, voor het geval van de NMBS, Infrabel en HR Rail, de Nationale Paritaire Commissie, bedoeld in artikel 115 van de wet van 23 juli 1926 betreffende de NMBS en het personeel van de Belgische Spoorwegen.
§ 4. Voor wat de in paragraaf 1 bedoelde werknemers en werkgevers betreft die opgenomen zijn in artikel 1, § 2, van de voormelde wet van 19 december 1974, kan de voor deze werknemers en werkgevers bevoegde bestuursmacht vragen om flexi-job tewerkstelling geheel of gedeeltelijk uit te sluiten of geheel of gedeeltelijk opnieuw toe te laten.
De gehele of gedeeltelijke uitsluiting of toelating gebeurt bij een in Ministerraad overlegd koninklijk besluit op vraag van deze bevoegde bestuursmacht. De vraag wordt enkel in overweging genomen door de federale overheid op voorwaarde dat de vraag voorafgaandelijk werd onderhandeld overeenkomstig de regels en procedures voorgeschreven in de toepasselijke regeling van de betrekkingen tussen deze overheid en de vakbonden van haar personeel.
§ 5. De vraag tot uitsluiting of toelating bedoeld in voorgaande paragrafen wordt uiterlijk op 30 september aan de Rijksdienst voor sociale zekerheid tegen ontvangstbevestiging overgemaakt om te kunnen worden opgenomen in het eerstvolgende koninklijk besluit dat op 1 januari van het daaropvolgende jaar in werking treedt.
§ 6. Onder een gehele of gedeeltelijke uitsluiting of toelating naar de bedrijfstak van werknemers en werkgevers die ressorteren onder de openbare instellingen en diensten met als NACE-code 86.101, 86.102, 86.103, 86.104, 86.109, 86.210, 86.910, 86.920, 86.931, 86.932, 86.933, 86.939, 86.940, 86.951, 86.952, 86.959, 86.991, 86.993, 86.994, 86.995, 86.996, 86.999, 87.101, 87.109, 87.201, 87.202, 87.203, 87.204, 87.205, 87.209, 87.301, 87.302, 87.303, 87.304, 87.309, 87.991, 87.992, 87.999, 88.101, 88.102, 88.103, 88.104, 88.105, 88.106, 88.109, 88.911, 88.912, 88.919, 88.991, 88.992, 88.994 en 88.999, of onder de paritaire comités voor de Gezondheidsinrichtingen en -diensten (PC 330), voor de Vlaamse welzijns- en gezondheidssector (PC 331) of voor de Franstalige en Duitstalige welzijns- en gezondheidssector (PC 332), wordt verstaan het uitsluiten of toelaten van een gehele bedrijfstak, van een deel van een bedrijfstak of van een proportioneel deel van het totale arbeidsvolume bij een werkgever binnen de bedrijfstak.
§ 7. In alle gevallen worden de artistieke, artistiek-technische en artistiek-ondersteunende functies die activiteiten omvatten zoals bepaald bij de wet van 16 december 2022 tot oprichting van de Kunstwerkcommissie en tot verbetering van de sociale bescherming van kunstwerkers uitgesloten van de flexi-jobs.
§ 8. Het geheel of gedeeltelijk uitsluiten of het geheel of gedeeltelijke opnieuw toelaten van bedrijfstakken voldoet steeds aan de volgende voorwaarden:
1° de afbakening gebeurt op basis van door de Rijksdienst voor sociale zekerheid controleerbare gegevens, zoals:
a) het paritair comité of subcomité;
b) de hoofdactiviteiten die beantwoorden aan de omschrijving van NACE-codes;
c) de ondernemingen van een bedrijfstak waarvoor een Fonds voor Bestaanszekerheid bevoegd is en waarvoor de Rijksdienst voor sociale zekerheid een bijdrage int op basis van artikel 7 van de wet van 7 januari 1958 betreffende de Fondsen voor bestaanszekerheid;
d) andere criteria die in onderling akkoord afgesproken worden met de Rijksdienst voor sociale zekerheid;
2° een koninklijk besluit bepaalt de datum van inwerkingtreding van de toelating of uitsluiting telkens op 1 januari van het volgende kalenderjaar;
3° het koninklijk besluit groepeert alle toelatingen en uitsluitingen die het volgende kalenderjaar in werking treden.".
```

### flexi-job-amendment-act-2026-06-28-fr p-fa011d5df092221a5d769d93 (context by lk-1d432c5d-54b7-4a26-ad8e-9decc879404a)

```text
Art. 4. L'article 38, § 5/1, du même Code, inséré par la loi programme du 22 décembre 2023, est remplacé par ce qui suit:
"L'exonération visée au paragraphe 1er, alinéa 1er, 29°, ne s'applique pas aux rémunérations des prestations fournies par les travailleurs qui, par application de l'article 2, §§ 2 à 8, de la loi du 16 novembre 2015 portant des dispositions diverses en matière sociale, sont exclus du régime flexi-job visé au chapitre 2 de la même loi et n'ont pas été autorisé à nouveau."
CHAPITRE 4. - Modifications de la loi du 16 novembre 2015 portant des dispositions diverses en matière sociale
```

### flexi-job-amendment-act-2026-06-28-fr p-6008674264da69b33a37f904 (cited by lk-1d432c5d-54b7-4a26-ad8e-9decc879404a; excerpt; retrieve the complete passage with source.passages)

```text
Art. 5. L'article 2 de la loi du 16 novembre 2015 portant des dispositions diverses en matière sociale, remplacé par la loi du 25 décembre 2017 et modifié en dernier lieu par la loi du 14 janvier 2026, est remplacé par ce qui suit:
"Art. 2. § 1er. Le présent chapitre s'applique aux travailleurs et aux employeurs qui sont soumis à la loi du 27 juin 1969 révisant l'arrêté-loi du 28 décembre 1944 concernant la sécurité sociale des travailleurs, à l'exception de l'article 1ter, sauf en cas d'exclusion totale ou partielle tel que défini dans le présent article.
§ 2. En ce qui concerne les travailleurs et les employeurs visés au paragraphe 1er qui ressortent de la loi du 5 décembre 1968 sur les conventions collectives de travail et les commissions paritaires, les partenaires sociaux peuvent convenir d'exclure en tout ou en partie l'emploi via flexi-jobs ou de les autoriser à nouveau en tout ou en partie.
L'exclusion ou l'autorisation totale ou partielle se fait par arrêté royal, délibéré en Conseil des ministres, à la demande unanime de la commission ou sous-commission paritaire compétente et à condition que les partenaires sociaux aient conclu une convention collective de travail à ce sujet au niveau de la commission ou sous-commission paritaire.
§ 3. En ce qui concerne les travailleurs et les employeurs visés au paragraphe 1er qui sont énumérés à l'article 1er, § 1er et § 3, 1°, de la loi du 19 décembre 1974 organisant les relations entre les autorités publiques et les syndicats des agents relevant de ces autorités ou à la loi du 21 mars 1991 portant réforme de certaines entreprises publiques économiques, les ministres compétents de l'entité fédérale et des entités fédérées peuvent demander d'exclure en tout ou en partie l'emploi via flexi-jobs ou de les autoriser à nouveau en tout ou en partie.
L'exclusion ou l'autorisation totale ou partielle se fait par arrêté royal, délibéré en Conseil des ministres, à la demande des ministres compétents de l'entité fédérale ou des entités fédérées. La demande n'est prise en considération par le gouvernement fédéral qu'à la condition que la demande a été négocié au préalable au sein du comité de négociation, qui a été institué en application du Titre III de l'arrêté royal du 28 septembre 1984 portant exécution de la loi du 19 décembre 1974 organisant les relations entre les autorités publiques et les syndicats des agents relevant de ces autorités ou, en ce qui concerne les entreprises publiques autonomes visées à l'article 1, § 4, 1°, 3° et 4° de la loi du 21 mars 1991 précitée, les commissions paritaires en a
[... 3880 characters after]
```

### flexi-job-amendment-act-2026-06-28-fr p-07b6008f6f9431ce412c520d (context by lk-1d432c5d-54b7-4a26-ad8e-9decc879404a)

```text
Art. 6. A l'article 4, de la même loi, modifié en dernier lieu par la loi du 22 décembre 2023, les modifications suivantes sont apportées:
a) Dans le texte français du paragraphe 1er, alinéa 1er, les mots "travailleur salarié" sont chaque fois remplacés par le mot "travailleur";
b) Le paragraphe 1er, alinéa 1er, a), est complété par la phrase suivante:
"Cette condition ne s'applique pas aux intérimaires dans la mesure où l'entreprise de travail intérimaire ne les met pas à la disposition du même utilisateur en tant qu'intérimaire et en tant que travailleur exerçant un flexi-job.";
c) Dans le paragraphe 1er, un alinéa rédigé comme suit est inséré entre les alinéas 1er et 2:
"La disposition prévue à l'alinéa 1er, e), n'est pas applicable si le travailleur qui est occupé auprès d'une entreprise affiliée a déjà un emploi régulier à temps plein auprès de cette entreprise affiliée ou auprès d'une ou plusieurs autres entreprises affiliées ou non.";
d) Dans le paragraphe 3, les mots "T-2" sont remplacés par le mot "T".
```

### flexi-job-amendment-act-2026-06-28 p-79157afd5e9b7db46ba5f6a2 (context by lk-1d432c5d-54b7-4a26-ad8e-9decc879404a)

```text
Art. 3. In artikel 38, § 1, eerste lid, 29°, Wetboek van de inkomstenbelastingen 1992, laatstelijk gewijzigd bij de wet van 18 december 2025, worden de woorden "eerste tot vijfde lid," opgeheven.
```

### fod-waso-flexi-job-contract p-7148357db7f06282180cde17 (context by lk-1d432c5d-54b7-4a26-ad8e-9decc879404a)

```text
Wat is een flexi-jobarbeidsovereenkomst?
Een flexi-jobarbeidsovereenkomst is een overeenkomst waarbij een werknemer zich verbindt een bijkomende job uit te oefenen voor een werkgever op voorwaarde dat deze werknemer reeds tewerkgesteld is bij één of meerdere andere werkgever(s) ten belope van 4/5e van een voltijdse job. Deze voorwaarde is niet van toepassing wanneer de werknemer met een flexi-job gepensioneerd is.
Zoals hierboven reeds vermeld, zijn op de flexi-jobarbeidsovereenkomst een aantal van het algemene arbeidsrecht afwijkende regels van toepassing, die hieronder toegelicht worden.
```

### fod-waso-flexi-job-contract p-a23911c037ba3c8ee0e6a138 (cited by lk-1d432c5d-54b7-4a26-ad8e-9decc879404a)

```text
Welke werkgevers kunnen een flexi-jobarbeidsovereenkomst sluiten?
Vanaf 1 juli 2026 werd het systeem van de flexi-jobs in principe uitgebreid naar de gehele private en publieke sector. De mogelijkheid bestaat evenwel voor de sectoren (of de bevoegde overheden in de publieke sector) om een gehele of gedeeltelijke uitsluiting te vragen. Daarnaast dient rekening te worden gehouden met bepaalde regels voor de toegang tot beschermde beroepen.
Er is tevens een algemene uitsluiting voorzien voor:
tewerkstellingen zoals omschreven in de wet van 3 mei 2024 (sekswerk)
artistieke, artistiek-technische en artistiek-ondersteunende functies
Daarnaast kunnen bepaalde sectoren of categorieën van werkgevers geheel of gedeeltelijk uitgesloten zijn. Voor actuele informatie over het toepassingsgebied van het stelsel van de flexi-jobs kan verwezen worden naar de administratieve instructies van de RSZ. Verdere inlichtingen kunnen bekomen worden bij de bevoegde administraties, m.n. de FOD Sociale Zekerheid of de RSZ.
```

### fod-waso-flexi-job-contract p-b8f789237b07cf1cb8cb899f (cited by lk-1d432c5d-54b7-4a26-ad8e-9decc879404a)

```text
Welke werknemers kunnen een flexi-jobarbeidsovereenkomst sluiten?
Zowel werknemers als gepensioneerden kunnen onder bepaalde voorwaarden een flexi-jobarbeidsovereenkomst sluiten. Voor werknemers gelden volgende voorwaarden:
Basisvoorwaarde (in kwartaal T-3):
Een tewerkstelling hebben die minimaal gelijk is aan 4/5e van een voltijdse job bij één of meerdere andere werkgever(s) gedurende het referentiekwartaal T-3.
Om een flexi-jobarbeidsovereenkomst te sluiten moet de werknemer een tewerkstelling hebben die minimaal gelijk is aan 4/5e van een voltijdse job bij één of meerdere andere werkgever(s) gedurende het derde kwartaal dat de flexi-job voorafgaat (referentiekwartaal : T-3).
Bijvoorbeeld, een werknemer beslist om een flexi-job uit te oefenen bij een werkgever die ressorteert onder één van de toegelaten sectoren, vanaf de maand juli 2023 (derde kwartaal van 2023). De werknemer zal enkel kunnen tewerkgesteld worden met een flexi-jobarbeidsovereenkomst wanneer hij minimaal 4/5e van een voltijdse job gewerkt heeft bij een andere werkgever gedurende het vierde kwartaal van 2022 (de maanden oktober, november en december 2022).
Om te bepalen of er een 4/5e tewerkstelling was gedurende het referentiekwartaal T-3, wordt rekening gehouden met alle door de werkgever betaalde periodes, evenals met een bepaald aantal limitatief opgesomde niet door de werkgever betaalde periodes van schorsing van de uitvoering van de arbeidsovereenkomst. Een bepaald aantal prestaties worden uitdrukkelijk uitgesloten.
Bijkomende voorwaarden (in kwartaal T):
De werknemer mag gedurende dezelfde periode:
geen flexi-job uitoefenen bij de werkgever bij wie hij reeds is tewerkgesteld in het kader van een andere (contractuele of statutaire) arbeidsrelatie; deze voorwaarde is niet van toepassing op uitzendkrachten voor zover het uitzendkantoor hen niet aan dezelfde gebruiker ter beschikking stelt als uitzendkracht en als flexi-jobwerknemer.
geen flexi-job uitoefenen binnen een onderneming die verbonden is met een vennootschap waar de werknemer een arbeidsovereenkomst heeft voor een tewerkstelling van 4/5e of meer van een voltijdse tewerkstelling van een referentiepersoon van de sector; deze voorwaarde is niet van toepassing als deze werknemers reeds bij één of meer andere al dan niet verbonden ondernemingen voltijds tewerkgesteld zijn.
geen flexi-job uitoefenen via een uitzendkantoor bij een gebruiker waar hij reeds tewerkgesteld is met een gewone arbeidsovereenkomst.
zich niet bevinden in een opzeggingstermijn of in een periode gedekt door een verbrekingsvergoeding of een ontslagcompensatievergoeding ten laste van de werkgever bij wie hij de flexi-job uitoefent.
Werknemers die hun arbeidsvolume verlagen van een voltijdse tewerkstelling in (T-4) naar 4/5 in (T-3), mogen gedurende 2 kwartalen (T) en (T+1) geen flexi-job uitoefenen.
Daarnaast moet er een systeem van toepassing zijn dat al de prestaties van de flexi-jobwerknemer registreert en bijhoudt. Op dit vlak voorziet de regelgeving verschillende mogelijkheden.
Voor meer informatie over voormelde voorwaarden om een flexi-job uit te oefenen kan verwezen worden naar de administratieve instructies van de RSZ. Verdere inlichtingen kunnen bekomen worden bij de bevoegde administraties, m.n. de FOD Sociale Zekerheid of de RSZ.
```

### fod-waso-flexi-job-contract p-fc929c8e20320e1c90ae2658 (context by lk-1d432c5d-54b7-4a26-ad8e-9decc879404a)

```text
Welke afwijkende bepalingen zijn van toepassing in het arbeidsrecht?
In het kader van een flexi-job moeten twee overeenkomsten gesloten worden: een voorafgaandelijke raamovereenkomst en een flexi-jobarbeidsovereenkomst. Na het sluiten van de raamovereenkomst wordt een flexi-jobarbeidsovereenkomst gesloten voor elke tewerkstelling van de werknemer.
```

### rsz-dmfa-flexi-scope p-c4667aa2aa34afeee11a7ada (context by lk-1d432c5d-54b7-4a26-ad8e-9decc879404a)

```text
Toepassingsgebied en beperkingen
```

### rsz-dmfa-flexi-scope p-360445ae29d66f378a6bf956 (cited by lk-1d432c5d-54b7-4a26-ad8e-9decc879404a)

```text
Werkgevers
Alle werkgevers uit de horecasector en de uitzendkantoren voor de werknemers die ze ter beschikking stellen van een gebruiker uit de horeca, kunnen van dit systeem gebruik maken. Sinds de introductie van de flexitewerkstelling eind 2015, werd het toepassingsgebied geleidelijk verder uitgebreid.
Vanaf 1 juli 2026 wordt het systeem van de flexi-jobs in principe uitgebreid naar de gehele private en publieke sector. Een beperkt aantal sectoren of activiteiten blijft echter uitgesloten.
Flexi-jobs zijn dus ook mogelijk in de dienstenchequesector, maar alleen tijdens de eerste 3 maanden na de eerste Dimona-aangifte bij de onderneming. Daarna kan een verdere tewerkstelling enkel met een gewone arbeidsovereenkomst van onbepaalde duur met de klassieke socialezekerheidsbijdragen.
```

### rsz-dmfa-flexi-scope p-db705241c5996aa45b0ad458 (cited by lk-1d432c5d-54b7-4a26-ad8e-9decc879404a)

```text
Opt-out en opt-in
De sectoren behouden de mogelijkheid om een gehele of gedeeltelijke uitsluiting te vragen en nadien opnieuw een gehele of gedeeltelijke toelating.
Voor de private sector blijven de bestaande modaliteiten ongewijzigd:
De vraag tot uitsluiting uit of toelating tot het systeem van de flexi-jobs moet uiterlijk op 30 september aan de RSZ tegen ontvangstbevestiging worden overgemaakt om te kunnen worden opgenomen in het eerstvolgende koninklijk besluit dat op 1 januari van het daaropvolgende jaar in werking treedt.
Tot uiterlijk 31 augustus 2026 kunnen via een koninklijk besluit de gedeeltelijke toelatingen worden omgevormd tot gedeeltelijke uitsluitingen en bestaande gehele of gedeeltelijke uitsluitingen worden behouden.
Verzoeken van ondernemingen tot wijziging van het toepassingsgebied dienen te worden gericht aan de betrokken sectoren.
Voor de publieke sector wordt daarentegen een specifieke regeling ingevoerd:
Voor de klassieke overheidsdiensten en publiekrechtelijke instellingen bedoeld in artikel 1, §1 en §3, 1° van de wet van 19 december 1974, alsook voor de betrokken autonome overheidsbedrijven, kan een dergelijke uitsluiting worden gevraagd door de bevoegde minister(s). De vraag moet vooraf worden besproken binnen het bevoegde onderhandelingscomité met de representatieve vakorganisaties. Pas na dit voorafgaand sociaal overleg kan de federale overheid de aanvraag in overweging nemen. Een uitsluiting of herinvoering van flexi-jobs wordt vervolgens vastgesteld bij een in Ministerraad overlegd koninklijk besluit.
Voor de overheidsdiensten en instellingen die vallen onder artikel 1, § 2, van de wet van 19 december 1974 geldt een gelijkaardige regeling. In dat geval kan de bevoegde bestuursmacht verzoeken om flexi-jobs geheel of gedeeltelijk uit te sluiten of opnieuw toe te laten. Ook hier is voorafgaand overleg met de vakorganisaties vereist overeenkomstig de toepasselijke regels inzake syndicale betrekkingen. De uiteindelijke beslissing wordt eveneens genomen bij een in Ministerraad overlegd koninklijk besluit.
```

### rsz-dmfa-flexi-scope p-b89e5a0d356db49b73c46d42 (cited by lk-1d432c5d-54b7-4a26-ad8e-9decc879404a)

```text
Criteria:
Het toepassingsgebied van de uitsluitingen (opt-out) en toelatingen (opt-in) moet in het koninklijk besluit worden omschreven op basis van door de RSZ controleerbare criteria:
paritair comité of paritair subcomité
werkgeverscategorie
NACE-code van de hoofdactiviteit
andere controleerbare criteria te overleggen met de RSZ
komen dus o.a. niet in aanmerking als uitzondering voor een gedeeltelijke opt-out:
anciënniteits- en ervaringsvoorwaarden in de sector
situaties met uitzonderlijke werktoename
aanwervingsproblemen op de reguliere arbeidsmarkt.
Voortaan is het ook mogelijk het arbeidsvolume aan flexitewerkstellingen te beperken tot een maximumpercentage van het totale arbeidsvolume, maar enkel voor de publieke en private welzijns- en gezondheidssector, met inbegrip van de kinderopvang:
Gezondheidsinrichtingen en -diensten (PC 330)
Vlaamse welzijns- en gezondheidssector (PC 331)
Franstalige en Duitstalige welzijns- en gezondheidssector (PC 332)
openbare instellingen en diensten met NACE-codes 86.101, 86.102, 86.103, 86.104, 86.109, 86.210, 86.910, 86.920, 86.931, 86.932, 86.933, 86.939, 86.940, 86.951, 86.952, 86.959, 86.991, 86.993, 86.994, 86.995, 86.996, 86.999, 87.101, 87.109, 87.201, 87.202, 87.203, 87.204, 87.205, 87.209, 87.301, 87.302, 87.303, 87.304, 87.309, 87.991, 87.992, 87.999, 88.101, 88.102, 88.103, 88.104, 88.105, 88.106, 88.109, 88.911, 88.912, 88.919, 88.991, 88.992, 88.994 en 88.999
NACE-codes
86.101 - Algemene ziekenhuizen, m.u.v. geriatrische en gespecialiseerde ziekenhuizen
86.102 - Geriatrische ziekenhuizen
86.103 - Gespecialiseerde ziekenhuizen
86.104 - Psychiatrische ziekenhuizen
```

### rsz-dmfa-flexi-scope p-9a308c5acea8b3510aa09e02 (context by lk-1d432c5d-54b7-4a26-ad8e-9decc879404a)

```text
86.109 - Overige hospitalisatiediensten
86.210 - Huisartspraktijken
86.910 - Medische beeldvorming en medische laboratoria
86.920 - Patiëntenvervoer per ambulance
86.931 – Activiteiten op het gebied van psychologie
86.932 - Activiteiten op het gebied van psychotherapie
86.933 - Activiteiten van centra voor geestelijke gezondheidszorg
86.939 – Andere activiteiten op het gebied van geestelijke gezondheidszorg
86.940 - Verpleegkundigen en verloskundigen
86.951 - Kinesitherapie
86.952 - Ergotherapie
86.959 - Andere ambulante revalidatieactiviteiten
86.991 - Mondzorg, m.u.v. tandartsactiviteiten
86.993 - Oogzorg
86.994 - Voetzorg en voetproblematiek
86.995 - Voedingsactiviteiten
86.996 - Logopedie
86.999 - Overige activiteiten menselijke gezondheidszorg, n.e.g.
87.101 - Rust- en verzorgingstehuizen
87.109 - Overige verpleeginstellingen met huisvesting
```

### rsz-dmfa-flexi-scope p-ff6d88289049ddd57931dc16 (context by lk-1d432c5d-54b7-4a26-ad8e-9decc879404a, lk-2be18f92-0652-46d2-b406-1ac7506c488a)

```text
e-Gov 3.0 Flexi-jobs Fonds Sociale Maribel van de overheidssector Werkgevers en de RSZ Beveiligde toegang
Ondersteuning
Eerste keer hier Zich registreren Mandaten TechLib FAQ's Kalender Administratieve instructies Technische hulp
Contact
Zoeken
Over de Sociale zekerheid
Onderneming
Burger Ambtenaren en andere professionelen International
Nederlands
Français Deutsch
Zijbalk tonen/verbergen
```

### rsz-dmfa-flexi-scope p-bf42e845795e588c17b7dfc4 (cited by lk-1d432c5d-54b7-4a26-ad8e-9decc879404a, lk-2be18f92-0652-46d2-b406-1ac7506c488a)

```text
Instructies 2026/4
Kwartaal
2026/42026/32026/22026/12025/42025/32025/22025/12024/42024/32024/22024/12023/42023/32023/22023/12022/42022/32022/22022/12021/42021/32021/22021/12020/42020/32020/22020/12019/42019/32019/22019/12018/42018/32018/22018/12017/42017/32017/22017/12016/42016/32016/22016/12015/42015/32015/22015/12014/42014/32014/22014/12013/42013/32013/22013/12012/42012/32012/22012/12011/42011/32011/22011/12010/4
Go!
Zoeken 2026/4
Go!
De werkgevers
Omschrijving en inningsstelsel
KBO-nummer en vestigingseenheid
KBO-nummer
Vestigingseenheid
RSZ en KBO
Aansluiting en schrapping
NIeuwe werkgever
Geen personeel meer
Opnieuw werkgever
Inlichtingen
Mandatarissen
Omschrijving
Sociale secretariaten en dienstverrichters
```

### rsz-dmfa-flexi-scope p-298d563123627eabaf6d1f93 (context by lk-1d432c5d-54b7-4a26-ad8e-9decc879404a, lk-2be18f92-0652-46d2-b406-1ac7506c488a)

```text
Mandaat
Werkgeversrepertorium
De personen
Algemene regels
Specifieke gevallen
Flexi-jobbers
Uitzendkrachten
Studenten
Geneesheren in opleiding
Bursalen
Leerlingen
Stagiairs
Personen met een arbeidshandicap of een psychosociale beperking
Jongeren
Sporters
Socioculturele sector en sport
Kunstenaars
Huisarbeiders
Personenvervoerders
Goederenvervoerders
```

### chamber-doc-56-1526-001-flexi-job-bill p-d205a8479b657bcc6e9e69b2 (context by lk-1d432c5d-54b7-4a26-ad8e-9decc879404a)

```text
dat de uitbreiding ervan tot de gehele publieke sector geen l’extension de ce régime à l’ensemble du secteur public ne
afbreuk doet aan de bijzondere voorwaarden die gelden om porte pas atteinte aux conditions particulières applicables pour
een beroep te kunnen doen op contractuele tewerkstelling pouvoir recourir à l’emploi contractuel au sein de ce secteur44.
binnen die sector.44 De gemachtigde stelde voor om dat in de Le délégué a proposé de préciser ce point dans l’exposé des
memorie van toelichting te verduidelijken, evenals de nood- motifs, ainsi que la nécessité de prendre en considération le
zaak om de rechtspositieregeling en de bestaande wetgeving statut juridique et la législation existante en matière d’accès
inzake de toegang tot en uitoefening van de betreffende aux fonctions concernées et d’exercice de celles-ci, comme
functies in acht te nemen, zoals bijvoorbeeld met betrekking par exemple en ce qui concerne les incompatibilités.
tot onverenigbaarheden.
Het is niet zinvol om de regeling van de flexi-jobs principieel Il n’est pas judicieux d’étendre en principe le régime des
uit te breiden tot functies die zich sowieso slechts lenen tot flexi-jobs à des fonctions qui ne se prêtent de toute façon
statutaire tewerkstelling. Dat geldt alvast voor verschillende qu’à un emploi statutaire. Cela s’applique d’ores et déjà à
van de functies bedoeld in artikel 1, § 2, van de wet van plusieurs des fonctions visées à l’article 1er, § 2, de la loi du
19 december 1974. Ter wille van de rechtszekerheid is het 19 décembre 1974. Dans un souci de sécurité juridique, il
wenselijk dat de wetgever dergelijke functies zelf van het est souhaitable que le législateur exclue lui-même de telles
toepassingsgebied van de regeling uitsluit, in plaats van in het fonctions du champ d’application du régime, plutôt que de
ontworpen artikel 2, §§ 3 en 4, van de wet van 16 november ne prévoir que la possibilité d’une exclusion à l’article 2, §§ 3
2015 slechts in de mogelijkheid van een uitsluiting te voorzien. et 4, en projet, de la loi du 16 novembre 2015.
17. Gevraagd wat wordt bedoeld met de “bevoegde be- 17. À la question de savoir ce que l’on entend par “l’auto-
stuursmacht” van wie naar luid van het ontworpen artikel 2, rité administrative compétente” dont émane, aux termes
```

### chamber-doc-56-1526-001-flexi-job-bill p-402f4fc8e31602263e1fe3ce (cited by lk-1d432c5d-54b7-4a26-ad8e-9decc879404a)

```text
§ 4, van de wet van 16 november 2015 een verzoek tot gehele de l’article 2, § 4, en projet, de la loi du 16 novembre 2015,
of gedeeltelijke uitsluiting van (of hernieuwde toelating tot) une demande d’exclusion totale ou partielle du régime (ou
de regeling uitgaat wanneer het werknemers en werkgevers de réadmission à celui-ci) lorsqu’il s’agit de travailleurs et
betreft die opgenomen zijn in artikel 1, § 2, van de wet van d’employeurs visés à l’article 1er, § 2, de la loi du 19 décembre
19 december 1974, antwoordde de gemachtigde: 1974, le délégué a répondu ce qui suit:
“Met bevoegde bestuursmacht wordt bedoeld de politiek “Met bevoegde bestuursmacht wordt bedoeld de politiek
bevoegde bestuursmacht. De term ‘bestuursmacht’ is geko- bevoegde bestuursmacht. De term ‘bestuursmacht’ is geko-
zen omdat het niet alleen om personeel gaat dat onder de zen omdat het niet alleen om personeel gaat dat onder de
uitvoerende macht valt, maar ook om personeel dat onder de uitvoerende macht valt, maar ook om personeel dat onder de
wetgevende en rechterlijke macht valt.” wetgevende en rechterlijke macht valt”.
Dat neemt niet weg dat voldoende zeker moet vaststaan Il n’en demeure pas moins qu’il faut établir avec suffisamment
welke “bestuursmacht” bevoegd is om de vraag in kwestie de certitude quelle “autorité administrative” est compétente
te stellen. Minstens dient in de memorie van toelichting voor pour faire la demande en question. Il convient à tout le moins
elk van de categorieën onder artikel 1, § 2, van de wet van d’indiquer dans l’exposé des motifs de qui il s’agit pour cha-
19 december 1974 aangegeven te worden om wie het gaat. cune des catégories mentionnées à l’article 1er, § 2, de la loi
Daarbij is overigens ook rekening te houden met opmerkingen du 19 décembre 1974. À cet égard, il conviendra par ailleurs
15.2 en 16. de tenir compte également des observations 15.2 et 16.
18. Gevraagd of de uiterlijke datum van 30 september voor 18. À la question de savoir si la date limite du 30 sep-
de indiening van de vraag tot uitsluiting of hernieuwde toelating tembre pour l’introduction de la demande d’exclusion ou de
in het ontworpen artikel 2, § 5, van de wet van 16 november réadmission, prévue à l’article 2, § 5, en projet, de la loi du
```

### chamber-doc-56-1526-001-flexi-job-bill p-dd7c54d9d43c96410da25f0b (context by lk-1d432c5d-54b7-4a26-ad8e-9decc879404a)

```text
2015 een termijn van orde betreft, antwoordde de gemachtigde: 16 novembre 2015, est un délai d’ordre, le délégué a répondu:
44
Zie met name artikel 4 § 1, van de wet van 22 juli 1993 ‘houdende 44
Voir notamment l’article 4, § 1er, de la loi du 22 juillet 1993 ‘portant
bepaalde maatregelen inzake ambtenarenzaken’ en artikel 29, certaines mesures en matière de fonction publique’ et l’article 29,
```

### chamber-doc-56-1526-001-flexi-job-bill p-074a1167b9357cd31c5bece3 (cited by lk-1d432c5d-54b7-4a26-ad8e-9decc879404a)

```text
§ 1, van de wet van 21 maart 1991. § 1er, de la loi du 21 mars 1991.
K A M E R • 3 e Z I T T I N G VA N D E 5 6 e Z I T T I N G S P E R I O D E 2025 2026 CHAMBRE 3 e S E S S I O N D E L A 5 6 e L É G I S L AT U R E
54 DOC 56 1526/001
“De resterende tijd is nodig om de procedure van de re- “De resterende tijd is nodig om de procedure van de redactie
dactie tot de publicatie van het betreffende KB te kunnen tot de publicatie van het betreffende KB te kunnen doorlopen.
doorlopen. Een lichte overschrijding van de termijn leidt dus Een lichte overschrijding van de termijn leidt dus niet auto-
niet automatisch tot uitsluiting. Indien de aanvraag nog kan matisch tot uitsluiting. Indien de aanvraag nog kan worden
worden verwerkt, doen we dit.” verwerkt, doen we dit”.
19. Luidens het ontworpen artikel 2, § 6, van de wet van 19. Selon l’article 2, § 6, en projet, de la loi du 16 novembre
16 november 2015 is het mogelijk om, voor de sectoren van 2015, il est possible, pour les secteurs de l’accueil d’enfants et
de kinderopvang en de publieke en private gezondheid, te de la santé publique et privée, de préciser que l’exclusion du
bepalen dat de uitsluiting van (of hernieuwde toelating tot) champ d’application du régime (ou l’autorisation d’y accéder
het toepassingsgebied van de regeling betrekking heeft op à nouveau) concerne “une partie proportionnelle du volume
“een proportioneel deel van het totale arbeidsvolume bij een total d’emploi d’un employeur de la branche d’activité”. Invité à
werkgever binnen de bedrijfstak”. Gevraagd naar de ver- justifier la limitation de cette possibilité aux secteurs précités,
antwoording voor de beperking van die mogelijkheid tot de le délégué a répondu ce qui suit:
genoemde sectoren, antwoordde de gemachtigde:
“Deze mogelijkheid is op heden al voorzien voor de sector “Deze mogelijkheid is op heden al voorzien voor de sector
van de kinderopvang en wordt door het wetsontwerp uitgebreid van de kinderopvang en wordt door het wetsontwerp uitgebreid
naar de volledige private en publieke gezondheidssector, naar de volledige private en publieke gezondheidssector,
```

### chamber-doc-56-1526-001-flexi-job-bill p-323c783c06d6c4f1ec893b8a (context by lk-1d432c5d-54b7-4a26-ad8e-9decc879404a)

```text
met inbegrip van de kinderopvangsector. Deze mogelijkheid met inbegrip van de kinderopvangsector. Deze mogelijkheid
is ingevoegd in navolging van het advies van de NAR. De is ingevoegd in navolging van het advies van de NAR. De
vraag hiertoe is ook enkel gesteld door de gezondheidssector. vraag hiertoe is ook enkel gesteld door de gezondheidssector.
In de gezondheidssector is het noodzakelijk dat er in piek- In de gezondheidssector is het noodzakelijk dat er in piek-
momenten een flexi-jobwerknemer ingezet kan worden. momenten een flexi-jobwerknemer ingezet kan worden.
Anderzijds zorgt de beperking tot een proportioneel deel van Anderzijds zorgt de beperking tot een proportioneel deel van
het arbeidsvolume bij de werkgever ervoor dat de basiszorg het arbeidsvolume bij de werkgever ervoor dat de basiszorg
verzekerd wordt door reguliere werknemers.” verzekerd wordt door reguliere werknemers”.
In zoverre deze mogelijkheid bedoeld is als waarborg voor Dans la mesure où cette possibilité est destinée à garantir
de kwaliteit van de verrichte activiteiten, rijst de vraag of die la qualité des activités exercées, la question se pose de savoir
verantwoording ook niet opgaat voor andere sectoren. De si cette justification ne s’applique pas également à d’autres
stellers van het voorontwerp doen er dus goed aan een beter secteurs. Les auteurs de l’avant-projet seraient donc bien
uitgewerkte verantwoording in de memorie van toelichting op avisés d’intégrer une justification mieux circonstanciée dans
te nemen, dan wel deze mogelijkheid niet te beperken tot de l’exposé des motifs, ou de ne pas limiter cette possibilité aux
voormelde sectoren. secteurs précités.
20. Het ontworpen artikel 2, § 8, 2°, van de wet van 16 no- 20. L’article 2, § 8, 2°, en projet, de la loi du 16 novembre
vember 2015 bepaalt dat een koninklijk besluit strekkende tot 2015 dispose qu’un arrêté royal visant à exclure des branches
de uitsluiting van bedrijfstakken van (of hernieuwde toelating d’activité du régime (ou à les y réadmettre) entre en vigueur
tot) de regeling in werking treedt op 1 januari “van het volgende le 1er janvier “de l’année civile suivante”. Le délégué a précisé
kalenderjaar”. De gemachtigde verduidelijkte dat het gaat om qu’il s’agit de l’année civile suivant la demande à cet effet. Il
```

### liantis-flexi-job-sector-exclusions p-a64cb4ac99c9a9123b0b9c69 (context by lk-1d432c5d-54b7-4a26-ad8e-9decc879404a)

```text
Meest gezocht
hervorming vennootschapsrecht
Klantenadviseur
mobiliteitsbudget
ondernemingsnummer aanvragen
zaak starten
My Liantis
Kruimelpad
/
Nieuws /
Wachten op nieuwe sectoren die flexi-jobs uitsluiten
```

### liantis-flexi-job-sector-exclusions p-deb2cae32b43a721a85a259f (cited by lk-1d432c5d-54b7-4a26-ad8e-9decc879404a)

```text
Wachten op nieuwe sectoren die flexi-jobs uitsluiten
Sinds 1 juli 2026 zijn flexi-jobs mogelijk in alle sectoren. Sectoren kunnen het gebruik van flexi-jobs uitsluiten of beperken. Dit gebeurt jaarlijks op 1 januari via een koninklijk besluit.
2 minuten leestijd 02 oktober 2026
Nadat sectoren hierover een sectorale cao sloten, moeten deze volledige of gedeeltelijke uitsluitingen worden vastgesteld bij koninklijk besluit. Het koninklijk besluit dat de nieuwe uitsluitingen vanaf 1 oktober 2026 bevat, doorloopt momenteel nog het wetgevend proces.
Op basis van de informatie waarover we vandaag beschikken, zou het koninklijk besluit vermelden dat flexi-jobs in de schoonmaaksector (PC 121) enkel nog mogelijk zijn voor gepensioneerden. Zolang het koninklijk besluit niet gepubliceerd is, kan de RSZ de uitsluiting niet controleren.
Voorlopig zijn er geen andere sectoren bekend waarvoor dit koninklijk besluit een uitsluiting of beperking zou invoeren, ook al zijn er hierover in bepaalde sectoren al afspraken gemaakt in een sectoraal akkoord of cao. Hoewel de RSZ deze uitsluiting of beperking niet kan controleren en flexi-jobs dus zal aanvaarden, moet je deze akkoorden of cao’s in principe wel naleven. De vraag is of de inspectie toezicht sociale wetten een werkgever zal sanctioneren als hij of zij flexi-jobwerknemers tewerkstelt als die uitsluiting enkel in een cao en niet expliciet in het KB is opgenomen.
Meer info over de tewerkstelling van flexi-jobs vind je hier.
```

### liantis-flexi-job-sector-exclusions p-c85733714548a265aab1e442 (context by lk-1d432c5d-54b7-4a26-ad8e-9decc879404a)

```text
Vragen?
Heb je hier vragen over? Aarzel dan niet om ons te contacteren.
```

### flexi-job-amendment-act-2026-06-28 p-4eff45fa94dc893726873988 (context by lk-1d432c5d-54b7-4a26-ad8e-9decc879404a)

```text
Art. 13. Een jaar na de inwerkingtreding van deze wet vindt voor de volledige private en publieke sector een evaluatie van de wet van 16 november 2015 houdende diverse bepalingen inzake sociale zaken plaats. Deze evaluatie heeft tot doel om na te gaan in welke functies en voor welk arbeidsvolume flexi-jobwerknemers tewerkgesteld worden, of het systeem van de flexi-jobs haar doelstellingen bereikt en wat de impact ervan is, met name op de begroting van de sociale zekerheid, de publieke inkomsten en uitgaven, de evolutie en de structuur van de tewerkstelling, de evolutie van de tewerkstellingsbreuk van de vaste werknemers in de onderneming, alsook de arbeidspieken, de arbeidsmarktkrapte en de gezondheid van de werknemers. De analyses voor deze evaluatie worden uitgevoerd door het Federaal Planbureau, de Rijksdienst voor sociale zekerheid en de FOD Financiën. De analyse wordt overgemaakt aan de Nationale Arbeidsraad en Comité A, die elk voor de sectoren die onder hun bevoegdheid ressorteren, een finaal rapport als advies aan de regering opmaken ten laatste 18 maanden na de inwerkingtreding van deze wet.
Na deze eerste evaluatie zullen jaarlijkse opvolgevaluaties plaatsvinden.
HOOFDSTUK 7. - Overgangsbepalingen
```

### flexi-job-amendment-act-2026-06-28 p-6c98ee97b849e4e100b44a4d (cited by lk-1d432c5d-54b7-4a26-ad8e-9decc879404a)

```text
Art. 14. Voor het jaar 2026 is een gehele of gedeeltelijke uitsluiting of toelating van sectoren mogelijk op kwartaalbasis.
```

### flexi-job-amendment-act-2026-06-28 p-d8bf1fc0357583b71a5cc000 (cited by lk-1d432c5d-54b7-4a26-ad8e-9decc879404a)

```text
Art. 15. In afwijking van de nadere regels voor toelating en uitsluiting uit het toepassingsgebied, bepaald bij artikel 2, § 2 tot en met 6, van de wet van 16 november 2015 houdende diverse bepalingen inzake sociale zaken, zoals gewijzigd bij de huidige wet, kan de Koning, bij in Ministerraad overlegd besluit en tot uiterlijk 31 augustus 2026:
1° gedeeltelijke toelatingen zoals ze voorkwamen in het koninklijk besluit van 18 april 2024 tot uitvoering van artikel 2, §§ 1 en 2, van de voormelde wet van 16 november 2015, met betrekking tot het toepassingsgebied van de flexi-jobs, wijzigen in gedeeltelijke uitsluitingen van sectorale activiteiten die niet onder deze gedeeltelijke toelatingen vielen;
2° gehele of gedeeltelijke uitsluitingen zoals ze voorkwamen in hetzelfde besluit behouden.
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

### pc124-cao-2005-12-22-working-time p-13b09560f1ab1d8787bbded3 (context by lk-292aa63b-f3f3-44cf-910e-240daf39896e, lk-61abf022-af54-4387-833c-667afbb277c7)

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

### pc124-cao-2005-12-22-working-time p-f1b48c3367ead4ddac11371f (context by lk-292aa63b-f3f3-44cf-910e-240daf39896e, lk-61abf022-af54-4387-833c-667afbb277c7)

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

### pc124-cao-2005-12-22-working-time p-58aaff95c440fed03e42dc72 (cited by lk-292aa63b-f3f3-44cf-910e-240daf39896e, lk-61abf022-af54-4387-833c-667afbb277c7)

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

### pc124-cao-2005-12-22-working-time p-a0583a6602a169e2ac122523 (context by lk-292aa63b-f3f3-44cf-910e-240daf39896e, lk-61abf022-af54-4387-833c-667afbb277c7)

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

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-66a1e38918ef52bef0ce542a (context by lk-292aa63b-f3f3-44cf-910e-240daf39896e, lk-61abf022-af54-4387-833c-667afbb277c7)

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

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-5c09db3f4534820de13fceff (cited by lk-292aa63b-f3f3-44cf-910e-240daf39896e, lk-61abf022-af54-4387-833c-667afbb277c7)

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

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-3edf293105fda25cbf24b70d (context by lk-292aa63b-f3f3-44cf-910e-240daf39896e, lk-61abf022-af54-4387-833c-667afbb277c7)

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

### collective-agreements-act-1968 p-577d811dd337a771f8867700 (cited by lk-292aa63b-f3f3-44cf-910e-240daf39896e, lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
Art. 31. De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald.
```

### collective-agreements-act-1968 p-0bdd4ed71d11f396d4bbc92d (cited by lk-292aa63b-f3f3-44cf-910e-240daf39896e, lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
Art. 32. Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken.
```

### collective-agreements-act-1968 p-6f9801d9ef90a1d85a94b6e4 (context by lk-292aa63b-f3f3-44cf-910e-240daf39896e, lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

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

### flexi-job-scope-royal-decree-2026-08-30 p-c0b328941813338028eb2e5a (context by lk-2be18f92-0652-46d2-b406-1ac7506c488a)

```text
Tekst
HOOFDSTUK 1. - Uitsluitingen uit het toepassingsgebied van de flexi-jobs in de privésector
```

### flexi-job-scope-royal-decree-2026-08-30 p-00a79072881f01be5483358c (cited by lk-2be18f92-0652-46d2-b406-1ac7506c488a)

```text
Artikel 1. Worden uitgesloten van het toepassingsgebied van hoofdstuk 2, afdelingen 1 tot 4, van de wet van 16 november 2015 houdende diverse bepalingen inzake sociale zaken:
1° de dienstboden en hun werkgevers zoals bepaald in artikel 2, tweede en derde lid, van het koninklijk besluit van 1 juni 1978 tot oprichting en tot vaststelling van de benaming en van de bevoegdheid van het Paritair Comité voor het beheer van gebouwen, de vastgoedmakelaars en de dienstboden, die deel uitmaken van het paritair comité voor het beheer van gebouwen, de vastgoedmakelaars en de dienstboden (PC 323);
2° het paritair comité voor de begrafenisondernemers (PC 320), met uitzondering van de handarbeiders die activiteiten uitoefenen zoals bedoeld in artikel 2/4, tweede lid, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders;
3° het paritair comité voor de landbouw (PC 144);
4° het paritair comité voor het tuinbouwbedrijf (PC 145), met uitzondering van de in artikel 1, § 1, van het koninklijk besluit van 17 maart 1972 tot oprichting van sommige paritaire comités en tot vaststelling van de benaming en de bevoegdheid ervan bedoelde werknemers en werkgevers van het tuinbouwbedrijf waarvan de activiteit bestaat uit:
a) het aanleggen en/of onderhouden van parken, tuinen, sportterreinen, recreatieterreinen, groene zones, begraafplaatsen, met inbegrip van begraafplaatsen van vreemde militairen in België;
b) het aanleggen en/of onderhouden in eigen beheer van parken, tuinen, sportterreinen, recreatieterreinen of groene zones, wanneer de werklieden van de onderneming hoofdzakelijk aan deze activiteiten zijn tewerkgesteld;
5° het paritair comité voor de zeevisserij (PC 143), met uitzondering van het walpersoneel tewerkgesteld bij werkgevers onder de werkgeverscategorie 019 en het personeel van de pakhuizen tewerkgesteld bij werkgevers onder de werkgeverscategorie 086.
HOOFDSTUK 2. - Uitsluitingen uit het toepassingsgebied van de flexi-jobs in de publieke sector
```

### flexi-job-scope-royal-decree-2026-08-30 p-e0dd85a907d3aa755f5684bf (context by lk-2be18f92-0652-46d2-b406-1ac7506c488a)

```text
Art. 2. Van het toepassingsgebied van hoofdstuk 2, afdelingen 1 tot 4, van de wet van 16 november 2015 houdende diverse bepalingen inzake sociale zaken worden uitgesloten:
1° werknemers en werkgevers die onder de in de volgende zin bedoelde sectoren ressorteren, voor zover het hierna genoemde toegelaten maximumpercentage van het totaal jaarlijks arbeidsvolume van de werkgever wordt overschreden. Het jaarlijks toegelaten totaal arbeidsvolume aan flexi-jobtewerkstelling bij de werkgever die ressorteert onder het paritair comité voor de Vlaamse welzijns- en gezondheidssector (PC 331) met als hoofdactiviteit kinderopvang (NACE 88.91), en bij de werkgever die niet ressorteert onder de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités met als hoofdactiviteit kinderopvang (NACE 88.91) en die gevestigd is in het Nederlandse taalgebied of afhangt van de Vlaamse Gemeenschap op het grondgebied van het tweetalige gebied Brussel Hoofdstad, mag maximaal 20 procent van het totaal jaarlijks arbeidsvolume gepresteerd door alle werknemers bij die werkgever bedragen. Voor de toepassing van deze bepaling wordt onder het totaal jaarlijks arbeidsvolume verstaan: de som van de "µ (glob)'s", van alle bij dezelfde werkgever in dienst zijnde werknemers, voor alle kwartalen van een kalenderjaar. Onder de "µ (glob)" wordt verstaan de µ (glob) zoals gedefinieerd in artikel 2, 2°, h), van het koninklijk besluit van 16 mei 2003 tot uitvoering van het Hoofdstuk 7 van Titel IV van de programmawet van 24 december 2002 (I), betreffende de harmonisering en vereenvoudiging van de regelingen inzake verminderingen van de sociale zekerheidsbijdragen, eveneens toegepast op de prestaties geleverd in het kader van de in artikel 3, 4°, van de wet van 16 november 2015 houdende diverse bepalingen inzake sociale zaken bedoelde flexi-job-arbeidsovereenkomst.
HOOFDSTUK 3. - Slotbepalingen
```

### rsz-dmfa-flexi-scope p-def10e3e03c60e253fc4498f (context by lk-2be18f92-0652-46d2-b406-1ac7506c488a)

```text
Functie-uitsluitingen
De artistieke, artistiek-technische en artistiek-ondersteunende functies die activiteiten omvatten zoals bepaald door de wet van 16 december 2022 tot oprichting van de Kunstwerkcommissie en tot verbetering van de sociale bescherming van kunstwerkers;
een tewerkstelling zoals omschreven in de wet van 3 mei 2024.
```

### rsz-dmfa-flexi-scope p-370723642dec6a3e1d4aba54 (cited by lk-2be18f92-0652-46d2-b406-1ac7506c488a)

```text
Geheel of gedeeltelijke sectoruitsluitingen (Opt-outs)
Dienstboden (PC 323 - werkgeverscategorie 037)
Begrafenisondernemers (PC 320 - werkgeverscategorie 320), met uitzondering van de arbeiders die activiteiten zoals die van een gelegenheidswerknemer uitoefenen (en die met de notie ‘E’ worden aangegeven in de zone ‘Extra’ in ‘Tewerkstelling – Inlichtingen’).
PC 144 (landbouw - werkgeverscategorieën 193 en 293)
PC 145 (tuinbouw), met uitzondering van aanleg en/of onderhoud van parken en tuinen. Concreet zijn de werkgeverscategorieën 194, 494 en 594 uitgesloten.
PC 143 (zeevisserij), met uitzondering van het walpersoneel onder werkgeverscategorie 019 en het personeel van de pakhuizen onder werkgeverscategorie 086. De tewerkstelling van flexi-arbeiders is niet mogelijk in de werkgeverscategorie 186 (visveilingen).
```

### rsz-dmfa-flexi-scope p-911fa25ed8f1c1f0e3be4805 (context by lk-2be18f92-0652-46d2-b406-1ac7506c488a)

```text
Uitsluitingen van de flexi-jobregeling wanneer een toegelaten maximumpercentage van het totaal jaarlijks arbeidsvolume van de werkgever wordt overschreden
de Vlaamse welzijns- en gezondheidssector (PC 331) met als hoofdactiviteit kinderopvang (NACE 88.91)
het jaarlijks toegelaten totaal arbeidsvolume aan flexi-jobtewerkstelling bedraagt maximaal 20% van het totaal arbeidsvolume gepresteerd door alle werknemers bij de werkgever
werkgevers die niet onder de wet van 5 december 1968 vallen met als hoofdactiviteit kinderopvang (NACE 88.91), gevestigd in Vlaanderen of afhangend van de Vlaamse gemeenschap en gevestigd in het Brussels Hoofdstedelijke Gewest
het jaarlijks toegelaten totaal arbeidsvolume aan flexi-jobtewerkstelling bedraagt eveneens maximaal 20% van het totaal arbeidsvolume gepresteerd door alle werknemers bij de werkgever
onder het totaal jaarlijks arbeidsvolume wordt verstaan: de som van de 'µ (glob)'s' van alle werknemers die bij dezelfde werkgever in dienst zijn, voor alle kwartalen van een kalenderjaar, met inbegrip van de prestaties als flexi-jobber; die 20 % wordt dan getoetst aan:
{µflexi (kw 1 + kw 2 + kw 3 + kw 4)} / {(µflexi (kw 1 + kw 2 + kw 3 + kw 4) + µgewone werknemers (kw 1 + kw 2 + kw 3 + kw 4)} =< 0,20.
Gebruikersreglement voor ondernemingenVoorwaarden voor het hergebruikPersoonsgegevensCookiebeleidToegankelijkheidsverklaring
© socialezekerheid.be
```

### flexi-job-scope-royal-decree-2026-08-30 p-06c0cf11838503d22d364829 (cited by lk-2be18f92-0652-46d2-b406-1ac7506c488a)

```text
Art. 3. Dit besluit treedt in werking op 1 juli 2026.
```

### flexi-job-scope-royal-decree-2026-08-30 p-1acae199663bcc13ec02e9b9 (context by lk-2be18f92-0652-46d2-b406-1ac7506c488a)

```text
Art. 4. De minister bevoegd voor Werk en de minister bevoegd voor Sociale Zaken zijn, ieder wat hem betreft, belast met de uitvoering van dit besluit.
```

### news-flexi-job-scope-2026-06-22 p-f85f7a146ad51b701c895a7e (cited by lk-2be18f92-0652-46d2-b406-1ac7506c488a)

```text
1/2
22 jun 2026 -14:38
Hoort bij Ministerraad van 20 juni 2026
Wijzigingen inzake het toepassingsgebied van de ﬂexi-jobs
De ministerraad keurt op voorstel van minister van Werk David Clarinval en minister van Sociale
Zaken Frank Vandenbroucke een ontwerp van koninklijk besluit goed ter bepaling van het
toepassingsgebied van de ﬂexi-jobs.
Het voorontwerp houdende diverse bepalingen inzake ﬂexi-jobs voorziet onder meer in de opheﬃng van
het koninklijk besluit van 18 april 2026 tot uitvoering van artikel 2, §§ 1 en 2, van de wet van 16 november
2015 houdende diverse bepalingen inzake sociale zaken, met betrekking tot het toepassingsgebied van de
ﬂexi-jobs, op 1 juli 2026.
Er werd een delegatie aan de regering gegeven om het bestaande toepassingsgebied voor de uitoefening
van ﬂexi-jobs te bestendigen voor de sectoren die opgenomen zijn in het vermelde koninklijk besluit. Ze
kan daarbij tot uiterlijk 31 augustus 2026 de gedeeltelijke toelatingen omvormen tot gedeeltelijke
uitsluitingen en de gehele of gedeeltelijke uitsluitingen zoals ze voorkwamen in het koninklijk besluit
behouden.
Het huidige ontwerp van koninklijk besluit voert deze delegatie uit voor de sectoren die aangaven dat ze
de geldende regeling voor ﬂexi-jobs in hun sector wensen te behouden. De andere sectoren die
opgenomen zijn in het koninklijk besluit van 18 april van 2024 en de regeling omtrent de ﬂexi-jobs niet
wensten te behouden, zullen na de uitbreiding van de ﬂexi-jobs naar alle sectoren ingevolge het
```

### news-flexi-job-scope-2026-06-22 p-cab3707f2a4dbc3f0b087ef7 (cited by lk-2be18f92-0652-46d2-b406-1ac7506c488a)

```text
voorontwerp van wet geheel onder het toepassingsgebied ressorteren.
Het ontwerp wordt ter advies voorgelegd aan de Raad van State.
Ontwerp van koninklijk besluit tot uitvoering van artikel 2, §§ 1 tot en met 4, van de wet van 16 november
2015 houdende diverse bepalingen inzake sociale zaken, met betrekking tot het toepassingsgebied van de
ﬂexi-jobs
Gepubliceerd door FOD Kanselarij van de Eerste Minister - algemene directie Externe Communicatie
2/2
David Clarinval, vice-eersteminister en minister van Werk, Koen Peumans
Economie en Landbouw Woordvoerder (NL)
Hertogstraat 61 +32 473 81 11 06
1000 Brussel koen.peumans@clarinval.belgium.be
België
https://clarinval.belgium.be Caroline Dubois
info@clarinval.belgium.be
Woordvoerder (FR)
+32 471 81 84 00
caroline.dubois@clarinval.belgium.be
Frank Vandenbroucke, vice-eersteminister en minister van Arne Brinckman
Sociale Zaken en Volksgezondheid, belast met Woordvoerder (NL)
Armoedebestrijding +32 476 28 83 13
```

### news-flexi-job-scope-2026-06-22 p-383fd6fa27d169f3295488cc (context by lk-2be18f92-0652-46d2-b406-1ac7506c488a)

```text
Wetstraat 23 arne.brinckman@vandenbroucke.fed.be
1040 Brussel
België Billy Buyse
https://vandenbroucke.belgium.be
Woordvoerster (NL)
info@vandenbroucke.fed.be
+32 496 47 44 87
billy.buyse@vandenbroucke.fed.be
Cheryl Isenge
Woordvoerder (FR)
+32 479 15 67 58
Cheryl.Isenge@vandenbroucke.fed.be
© 2026 - news.belgium.be
Powered by TCPDF (www.tcpdf.org)
```

### overtime-withholding-royal-decree-2026-07-22 p-056780904c0878de4286d6ae (context by lk-3f95a6e5-1b6a-4307-aeb2-a4a37adf6401)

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

### overtime-withholding-royal-decree-2026-07-22 p-04d36f9705bd1ab1fca0244d (cited by lk-3f95a6e5-1b6a-4307-aeb2-a4a37adf6401)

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

### overtime-withholding-royal-decree-2026-07-22 p-44c09e65fd94fa4aac29182f (context by lk-3f95a6e5-1b6a-4307-aeb2-a4a37adf6401)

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

### overtime-withholding-royal-decree-2026-07-22 p-4db185bab5149d44f46b82c4 (context by lk-3f95a6e5-1b6a-4307-aeb2-a4a37adf6401)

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

### overtime-withholding-royal-decree-2026-07-22 p-f8057eeefdf33518ea44b49c (cited by lk-3f95a6e5-1b6a-4307-aeb2-a4a37adf6401)

```text
Art. 5. Dit besluit treedt in werking op de datum van de bekendmaking ervan in het Belgisch Staatsblad en is van toepassing op de bezoldigingen die vanaf 1 januari 2026 worden betaald of toegekend.
```

### overtime-withholding-royal-decree-2026-07-22 p-d4e1fb73e1584bd41554b6e5 (context by lk-3f95a6e5-1b6a-4307-aeb2-a4a37adf6401)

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

### fps-employment-posting-sheet-pc124-en p-477c493de4364d36d50e2b60 (context by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
January 2026: indexation%: 0.2185875
For companies where the payment periods do not begin to run on the first day of the month, the rule is
that wage adjustments resulting from the linking to the index apply with effect from the next payment
period onwards after the change.
CLA of 12 June 2014 (123 027) (R.D. 10/04/2015 – B.O.G. 06/05/2015)
This CLA comes into effect on 1 July 2014 for an indefinite period.
CLA of 1 December 2021 (170263) R.D. 26/06/2022 – B.O.G. 23/11/2022
This CLA comes into effect on 1 December 2021 for an indefinite period
2.1.1 Adults
Hourly schedule (on weekly basis) 40 hours/week – (Last update: 01/10/2026)
Category Hourly wage
Cat. I 18,747 €
Cat. IA (Cat. I + 5%) 19,680 €
Cat. II 19,985 €
Cat. IIA (Cat. II + 5%) 20,984 €
Cat. III 21,254 €
Cat. IV 22,561 €
Head of team (III) (Cat. III + 10%) 23,379 €
Head of team (IV) (Cat. IV + 10%) 24,790 €
Foreman (Cat. IV + 20%) 27,003 €
```

### fps-employment-posting-sheet-pc124-en p-b42c5c5e1624312c1f06590e (cited by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
The hourly wage of the Head of a team has to be at least 10% higher than the wage.
For the head of a team consisting of blue collar workers with different professional qualifications, the
wage paid to the head of a team may not be inferior to the conventional wage of the blue collar
workers with the highest professional qualifications, plus 10 %.
CLA of 12 June 2014 (123570) (R.D. 10/04/2015 – B.O.G. 29/04/2015)
This CLA comes into effect on 1 July 2014 for an indefinite period
The seniority of a manual worker who, after a fixed-term contract or a replacement contract, is hired
by the same employer with an open-ended contract, is taken into account for the determination of the
salary scale and the notice period.
No new probationary period can be agreed upon if, after several fixed-term or replacement contracts
of at least 6 months, a manual worker is hired for the same job with an open-ended contract.
CLA of 13 September 2007 (85650) R.D. 18/05/2008 – B.O.G. 03/07/2008
This CLA comes into effect on 1 November 2007 for an indefinite period.
JC 124 7
Latest modification: 13/10/2026
2.1.2 Job classification
CLA of 12 June 2014 (123570) (R.D. 10/04/2015 - B.O.G.29/04/2015)
amended by CLA of 30 September 2019 (155 214) (R.D. 06/03/2020 - B.O.G.13/05/2020)
amended by CLA of 9 January 2020 (157.427) (R.D. 22/06/2020 - B.O.G.03/08/2020)
amended by CLA of 20 January 2022 (172.483) (R.D.14/10/2022 - B.O.G.22/12/2022)
```

### fps-employment-posting-sheet-pc124-en p-5667e278739321fae39d34b3 (context by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
art.5 is amended by CLA 155214 et CLA 157427
Art.6, 3rd paragraph, 3rd indent is amended by CLA 172483
Art.11bis added by CLA 172483
2.1.2.1 Scope
```

### fps-employment-posting-sheet-pc124-fr p-9465024ee3ca76d85f4b172c (context by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
leur propre compte avec des ouvriers du bâtiment spécialement engagés à cet effet et en vue de
CP 124 6
Dernière adaptation: 13/10/2026
vendre cette construction en tout ou en partie. La compétence de la commission paritaire se limite à
la durée de ces travaux de construction et aux ouvriers précités.
La commission paritaire n’est pas compétente pour le personnel navigant des entreprises qui
effectuent des travaux de dragage sur mer.
2 Rémunération
2.1 Barème salarial (brut)
Pour les entreprises où les périodes de paiement ne prennent pas cours le premier jour du mois, les
adaptations salariales découlant de la liaison à l’index prennent cours à la première période de
paiement suivant la modification.
CCT du 12 juin 2014 (123027) (A.R. 10/04/2015 – M.B. 06/05/2015)
Cette CCT entre en vigueur le 1er juillet 2014 pour une durée indéterminée.
CCT du 1er décembre 2021 (170263) (A.R. 26/06/2022 – M.B. 23/11/2022)
Cette CCT entre en vigueur le 1er décembre 2021 pour une durée indéterminée
2.1.1 Majeurs
Régime (sur base hebdomadaire) 40 heures/semaine – (Dernière indexation : 01/10/2026)
Catégorie Salaire horaire
Cat. I 18,747 €
```

### fps-employment-posting-sheet-pc124-fr p-96fb8e07d1421538dc84a3f1 (cited by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
Cat. IA (Cat. I + 5%) 19,680 €
Cat. II 19,985 €
Cat. IIA (Cat. II + 5%) 20,984 €
Cat. III 21,254 €
Cat. IV 22,561 €
Chef d'équipe (III) (Cat. III + 10%) 23,379 €
Chef d'équipe (IV) (Cat. IV + 10%) 24,790 €
Contremaître (Cat. IV + 20%) 27,003 €
Le chef d'équipe a droit à un salaire horaire dépassant d'au moins 10% celui correspondant à sa
propre qualification professionnelle.
Dans le cas du chef d'une équipe composée d'ouvriers de qualifications professionnelles différentes,
le salaire dû à ce chef d'équipe ne peut être inférieur au salaire conventionnel de l'ouvrier de la
qualification professionnelle la plus élevée, majoré de 10%.
CCT du 12 juin 2014 (123570) (A.R. 10/04/2015 – M.B. 29/04/2015)
Cette CCT entre en vigueur le 1er janvier 2009 pour une durée indéterminée.
CP 124 7
Dernière adaptation: 13/10/2026
L'ancienneté d'un ouvrier qui, à l'issue d'un contrat à durée déterminée ou d'un contrat de
remplacement, est engagé chez le même employeur dans le cadre d'un contrat à durée indéterminée,
est prise en considération pour la fixation du barème salarial et du délai de préavis.
```

### fps-employment-posting-sheet-pc124-fr p-a870c1b45e7d3a0799c769cc (context by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
Une nouvelle période d'essai ne peut être convenue, si à l'issue de plusieurs contrats à durée
déterminée ou de remplacement de 6 mois au moins, un ouvrier est engagé pour la même fonction
avec un contrat à durée indéterminée.
CCT du 13 septembre 2007 (85650) (A.R. 18/05/2008 – M.B. 03/07/2008)
Cette CCT entre en vigueur le 1er novembre 2007 pour une durée indéterminée
2.1.2 Classification des fonctions
CCT du 12 juin 2014 (123570) (A.R. 10/04/2015 - M.B. 29/04/2015)
modifiée par la CCT du 30 septembre 2019 (155214) (A.R. 06/03/2020 - M.B. 13/05/2020)
modifiée par la CCT du 9 janvier 2020 (157427) (A.R 22/06/2020 – M.B. 03/08/2020)
modifiée par la CCT du 20 janvier 2022 (172483) (A.R.14/10/2022 – M.B. 22/12/2022)
```

### fps-employment-posting-sheet-pc124-en p-f7e1aa2f4aacb1961feeb337 (context by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
Art. 13. The blue collar worker demonstrating his competence and executing his function as a
foreman.
This competence will be assessed in the light of the qualities that may normally be expected of a
worker who has been designated as a "foreman", in particular:
• technical and practical knowledge necessary for organizing, conducting and co-ordinating the
activities of various working teams;
• taking into account the guidelines received from his superior and being capable to solve
personally the thereof resulting implementation difficulties;
• taking the responsibility for the appropriate execution of the work carried out by the personnel
under his authority.
2.1.4.2 The team-leaders
```

### fps-employment-posting-sheet-pc124-en p-0f121f79560c13055d43ef34 (cited by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
Art. 14.. Under “team-leader” is to be understood: the blue-collar worker who is assisted by various
workers and who supervises the activities, which normally shall be pursued manually.
2.1.5 Validity
Art.15. This CLA comes into effect on 1 July 2014 and is concluded for an indefinite period.
2.2 Bonuses/Allocations
2.2.1 Fidelity stamps
CLA of 12 September 2013 (117345), (R.D.28/04/2014 - B.O.G.19/08/2014)
amended by the CLA of 14 February 2019 (151099) (R.D.23/06/2019 – B.O.G.11/07/2019)
Art.1§2 is amended by CLA 151099
```

### fps-employment-posting-sheet-pc124-en p-5de34b6f9f8ab9ab550d87ac (context by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
art 1§3 is added by CLA 151099
2.2.1.1 Scope of application
```

### pc124-cao-2014-06-12-worker-categories p-4450e199c96195c8fbfb7918 (cited by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
Artikel 14. De ploegbazen Article 14. Les chefs d'équipe
Onder ploegbaas wordt verstaan de arbeider die ge- Le chef d'équipe est celui qui est aidé de plusieurs
holpen wordt door verschillende arbeiders en die toe- ouvriers et qui surveille un travail requérant sa parti-
zicht houdt op de uit te voeren werken waarbij hij cipation manuelle.
handenarbeid pleegt te verrichten.
De ploegbaas heeft recht op een uurloon dat ten Le chef d'équipe a droit à un salaire horaire dépas-
minste 10% hoger Iigt dan datgene wat overeenkomt sant d'au moins 10% celui correspondant à sa propre
met zijn eigen beroepsbekwaamheid. qualification professionnelle.
Wanneer het een ploegbaas betreft die aan het hoofd Dans le cas du chef d'une équipe composée d'ou-
staat van een ploeg bestaande uit arbeiders met ver- vriers de qualifications professionnelles différentes, le
schillende beroepsbekwaamheden dan mag het aan salaire dû à ce chef d'équipe ne peut être inférieur au
deze ploegbaas verschuldigde bon niet lager liggen salaire conventionnel de l'ouvrier de la qualification
dan het regelingsloon van de arbeider met de hoog- professionnelle la plus élevée, majoré de 10%.
ste beroepsbekwaamheid, verhoogd met 10%.
Hoofdstuk 5 - Geldigheidsduur Chapitre 5 — Durée de validité
```

### pc124-cao-2014-06-12-worker-categories p-217e707b42c30b48cca0c5cc (cited by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
Artikel 15. Deze CAO treedt in werking op 1 juli 2014 Article 15 La présente CCT entre en vigueur le
.
en vervangt de hoofdstukken 3, 4 en 9 van de CAO l er juillet 2014 et remplace les chapitres 3, 4 et 9 de
van 13 oktober 2011 betreffende de la CCT du 13 octobre 2011 relative aux conditions de
arbeidsvoorwaarden (registratienummer: 106851/C0/ travail (numéro d'enregistrement :
1240000). 106851/C0/1240000).
Zij wordt gesloten voor een onbepaalde tijd met dien Elle est conclue pour une durée indéterminée, étant
verstande dat ze te allen tijde kan worden aangepast entendu qu'elle peut, en tout temps, être mise en
aan bepalingen van andere in het Paritair Comité concordance avec les dispositions d'autres CCT
voor het Bouwbedrijf gesloten CAO's. conclues au sein de la Commission Paritaire de la
Construction.
Zij kan door één der partijen worden opgezegd met in Elle peut être dénoncée par une des parties, moyen-
achtneming van een opzeggingstermijn van zes nant un préavis de six mois. La dénonciation est si-
maanden. De opzegging wordt betekend bij gnifiée par lettre recommandée, adressée au Prési-
aarigetekend schrijven, gericht aan de Voorzitter van dent de la Commission Paritaire de la Construction.
het Pàritair Comité voor het Bouwbedrijf.
Arbeiderscategorien - CAO - 12/06/2014 - CCT - Catégories d'ouvriers -10
```

### pc124-cao-2014-06-12-worker-categories p-eb71579dab24306c596eab3f (context by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
Arbeiderscategorieên — CAO — 12/06/2014 — CCT — Catégories d'ouvriers —9
...feede/e" ..efeilier.e.e.OEMffeeffffeeleMeNgWeee,
SY ./.4.ffeeffle Me:Z.7 /Are
```

### pc124-worker-categories-cao-binding-2015-04-10 p-56365ba80b77603adfd856eb (context by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
Art. 8. La présente convention collective de travail entre en vigueur Art. 8. Deze collectieve arbeidsovereenkomst treedt in werking op
le 1er juillet 2014 et remplace les chapitres XI, XIV, XVI et XVII de la 1 juli 2014 en vervangt de hoofdstukken XI, XIV, XVI en XVII van de
convention collective de travail du 13 octobre 2011 relative aux collectieve arbeidsovereenkomst van 13 oktober 2011 betreffende de
conditions de travail (numéro d’enregistrement : 106851/CO/124). arbeidsvoorwaarden (registratienummer : 106851/CO/124).
Elle est conclue pour une durée indéterminée, étant entendu qu’elle Zij wordt gesloten voor een onbepaalde tijd met dien verstande dat
peut, en tout temps, être mise en concordance avec les dispositions ze te allen tijde kan worden aangepast aan bepalingen van andere in het
d’autres conventions collectives de travail conclues au sein de la Paritair Comité voor het bouwbedrijf gesloten collectieve arbeids-
Commission paritaire de la construction. overeenkomsten.
Elle peut être dénoncée par une des parties, moyennant un préavis de Zij kan door één der partijen worden opgezegd met in achtneming
six mois. La dénonciation est signifiée par lettre recommandée, adressée van een opzeggingstermijn van zes maanden. De opzegging wordt
au président de la Commission paritaire de la construction. betekend bij aangetekend schrijven, gericht aan de voorzitter van het
Paritair Comité voor het bouwbedrijf.
Vu pour être annexé à l’arrêté royal du 10 avril 2015. Gezien om te worden gevoegd bij het koninklijk besluit van
10 april 2015.
Le Ministre de l’Emploi, De Minister van Werk,
K. PEETERS K. PEETERS
*
SERVICE PUBLIC FEDERAL EMPLOI, FEDERALE OVERHEIDSDIENST WERKGELEGENHEID,
TRAVAIL ET CONCERTATION SOCIALE ARBEID EN SOCIAAL OVERLEG
[2015/201228] [2015/201228]
```

### pc124-worker-categories-cao-binding-2015-04-10 p-643781e84eff6d4a22698310 (cited by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
10 AVRIL 2015. — Arrêté royal rendant obligatoire la convention 10 APRIL 2015. — Koninklijk besluit waarbij algemeen verbindend
collective de travail du 12 juin 2014, conclue au sein de la wordt verklaard de collectieve arbeidsovereenkomst van 12 juni 2014,
Commission paritaire de la construction, relative aux catégories gesloten in het Paritair Comité voor het bouwbedrijf, betreffende
d’ouvriers (1) de arbeiderscategorieën (1)
PHILIPPE, Roi des Belges, FILIP, Koning der Belgen,
A tous, présents et à venir, Salut. Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Vu la loi du 5 décembre 1968 sur les conventions collectives de travail Gelet op de wet van 5 december 1968 betreffende de collectieve
et les commissions paritaires, notamment l’article 28; arbeidsovereenkomsten en de paritaire comités, inzonderheid op
```

### pc124-worker-categories-cao-binding-2015-04-10 p-11b8609f9cb61900f1cfb7d0 (context by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
artikel 28;
Vu la demande de la Commission paritaire de la construction; Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Sur la proposition du Ministre de l’Emploi, Op de voordracht van de Minister van Werk,
Nous avons arrêté et arrêtons : Hebben Wij besloten en besluiten Wij :
```

### pc124-worker-categories-cao-binding-2015-04-10 p-f027bc07e4321f64ce4aee15 (cited by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
23728 MONITEUR BELGE — 29.04.2015 — BELGISCH STAATSBLAD
```

### pc124-worker-categories-cao-binding-2015-04-10 p-d2909e4e07183525c5114f89 (context by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
Art. 7. L’employeur prend à sa charge les frais liés à la carte Art. 7. De werkgever neemt de kosten op zich die verbonden zijn
personnelle pour l’utilisation du tachygraphe. Si l’ouvrier concerné aan de persoonlijke kaart voor het gebruik van de tachograaf. Indien de
quitte volontairement l’entreprise ou est licencié pour motif grave dans betrokken arbeider binnen de 5 jaar de onderneming verlaat of
les 5 ans, il doit alors rembourser une partie de ces frais à l’employeur ontslagen wordt om dringende redenen, dan dient hij een deel van deze
(proportionnellement au temps écoulé). kost (pro rata temporis) terug te betalen.
CHAPITRE VI. — Durée de validité HOOFDSTUK VI. — Geldigheidsduur
```

### pc124-worker-categories-cao-binding-2015-04-10 p-efaeb3e59ae2406a53feeb19 (context by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
Article 1er. Est rendue obligatoire la convention collective de travail Artikel 1. Algemeen verbindend wordt verklaard de als bijlage
du 12 juin 2014, reprise en annexe, conclue au sein de la Commission overgenomen collectieve arbeidsovereenkomst van 12 juni 2014, geslo-
paritaire de la construction, relative aux catégories d’ouvriers. ten in het Paritair Comité voor het bouwbedrijf, betreffende de
arbeiderscategorieën.
```

### pc124-worker-categories-cao-binding-2015-04-10 p-e0e0d220b057ce1e1d426af6 (cited by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
Art. 2. Le ministre qui a l’Emploi dans ses attributions est chargé de Art. 2. De minister bevoegd voor Werk is belast met de uitvoering
l’exécution du présent arrêté. van dit besluit.
Donné à Bruxelles, le 10 avril 2015. Gegeven te Brussel, 10 april 2015.
PHILIPPE FILIP
Par le Roi : Van Koningswege :
Le Ministre de l’Emploi, De Minister van Werk,
K. PEETERS K. PEETERS
Note Nota
(1) Référence au Moniteur belge : (1) Verwijzing naar het Belgisch Staatsblad :
Loi du 5 décembre 1968, Moniteur belge du 15 janvier 1969. Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
MONITEUR BELGE — 29.04.2015 — BELGISCH STAATSBLAD 23729
Annexe Bijlage
Commission paritaire de la construction Paritair Comité voor het bouwbedrijf
Convention collective de travail du 12 juin 2014 Collectieve arbeidsovereenkomst van 12 juni 2014
Catégories d’ouvriers Arbeiderscategorieën
(Convention enregistrée le 25 septembre 2014 (Overeenkomst geregistreerd op 25 september 2014
sous le numéro 123570/CO/124) onder het nummer 123570/CO/124)
CHAPITRE Ier. — Champ d’application HOOFDSTUK I. — Toepassingsgebied
```

### pc124-worker-categories-cao-binding-2015-04-10 p-d5a322884fb004722f7e3360 (context by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
Article 1er. La présente convention collective de travail s’applique Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing
aux employeurs des entreprises ressortissant à la Commission paritaire op de werkgevers van de ondernemingen die ressorteren onder het
de la construction et aux ouvriers qu’ils occupent. Paritair Comité voor het bouwbedrijf en op de arbeiders die zij
tewerkstellen.
On entend par ″ouvriers″ : les ouvriers et les ouvrières occupés en Onder ″arbeiders″ verstaat men : de arbeiders en arbeidsters tewerk-
vertu d’un contrat de travail d’ouvrier, visé à l’article 2 de la loi du gesteld krachtens een arbeidsovereenkomst voor werklieden, bedoeld
3 juillet 1978 relative aux contrats de travail. in artikel 2 van de wet van 3 juli 1978 betreffende de arbeidsovereen-
komsten.
```

### pc124-worker-categories-cao-binding-2015-04-10 p-84506925f001df52996d2eb0 (cited by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
Art. 14. Les chefs d’équipe. Art. 14. De ploegbazen.
Le chef d’équipe est celui qui est aidé de plusieurs ouvriers et qui Onder ″ploegbaas″ wordt verstaan : de arbeider die geholpen wordt
surveille un travail requérant sa participation manuelle. door verschillende arbeiders en die toezicht houdt op de uit te voeren
werken waarbij hij handenarbeid pleegt te verrichten.
Le chef d’équipe a droit à un salaire horaire dépassant d’au moins De ploegbaas heeft recht op een uurloon dat ten minste 10 pct. hoger
10 p.c. celui correspondant à sa propre qualification professionnelle. ligt dan datgene wat overeenkomt met zijn eigen beroepsbekwaam-
heid.
Dans le cas du chef d’une équipe composée d’ouvriers de qualifica- Wanneer het een ploegbaas betreft die aan het hoofd staat van een
tions professionnelles différentes, le salaire dû à ce chef d’équipe ne ploeg bestaande uit arbeiders met verschillende beroepsbekwaamhe-
peut être inférieur au salaire conventionnel de l’ouvrier de la qualifi- den dan mag het aan deze ploegbaas verschuldigde loon niet lager
cation professionnelle la plus élevée, majoré de 10 p.c. liggen dan het regelingsloon van de arbeider met de hoogste beroeps-
bekwaamheid, verhoogd met 10 pct.
CHAPITRE V. — Durée de validité HOOFDSTUK V. — Geldigheidsduur
```

### pc124-worker-categories-cao-binding-2015-04-10 p-24e406a644ff851ff24c1896 (cited by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
Art. 15. La présente convention collective de travail entre en vigueur Art. 15. Deze collectieve arbeidsovereenkomst treedt in werking op
le 1er juillet 2014 et remplace les chapitres III, IV et IX de la convention 1 juli 2014 en vervangt de hoofdstukken III, IV en IX van de collectieve
collective de travail du 13 octobre 2011 relative aux conditions de travail arbeidsovereenkomst van 13 oktober 2011 betreffende de arbeidsvoor-
(numéro d’enregistrement : 106851/CO/124). waarden (registratienummer : 106851/CO/124).
Elle est conclue pour une durée indéterminée, étant entendu qu’elle Zij wordt gesloten voor een onbepaalde tijd met dien verstande dat
peut, en tout temps, être mise en concordance avec les dispositions ze te allen tijde kan worden aangepast aan bepalingen van andere in het
d’autres conventions collectives de travail conclues au sein de la Paritair Comité voor het bouwbedrijf gesloten collectieve arbeidsover-
Commission paritaire de la construction. eenkomsten.
Elle peut être dénoncée par une des parties, moyennant un préavis de Zij kan door één der partijen worden opgezegd met in achtneming
six mois. La dénonciation est signifiée par lettre recommandée, adressée van een opzeggingstermijn van zes maanden. De opzegging wordt
au président de la Commission paritaire de la construction. betekend bij aangetekend schrijven, gericht aan de voorzitter van het
van het Paritair Comité voor het bouwbedrijf.
Vu pour être annexé à l’arrêté royal du 10 avril 2015. Gezien om te worden gevoegd bij het koninklijk besluit van
10 april 2015.
Le Ministre de l’Emploi, De Minister van Werk,
K. PEETERS K. PEETERS
```

### pc124-worker-categories-cao-binding-2015-04-10 p-4962b864d41cbe12267d8ccc (context by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
Art. 13. Les contremaîtres. Art. 13. De meestergasten.
L’ouvrier qui justifie de sa capacité professionnelle et exerce la De arbeider die blijk geeft van zijn vakbekwaamheid en de functie
fonction de contremaître a droit à un salaire horaire dépassant d’au van meestergast uitoefent, heeft recht op een uurloon dat ten minste
moins 20 p.c. le salaire de l’ouvrier de la catégorie IV. 20 pct. hoger ligt dan het loon van de arbeider van de categorie IV.
Cette capacité professionnelle est appréciée par référence aux Deze vakbekwaamheid wordt beoordeeld in het licht van de
qualités pouvant être normalement attendues de l’ouvrier dénommé kwaliteiten die normaliter van een als ″meestergast″ aangeduide
″contremaître″, et notamment : arbeider mogen verwacht worden, inzonderheid :
- connaissances techniques et pratiques nécessaires pour organiser, - technische en praktische kennis nodig voor het organiseren, het
diriger et coordonner le travail de plusieurs équipes d’ouvriers; leiden en coördineren van het werk van verschillende arbeiders-
ploegen;
- compte tenu des directives reçues de son supérieur, être en mesure - rekening houdend met de vanwege zijn chef ontvangen richtlijnen
de résoudre personnellement les difficultés d’exécution qui en résultent; in staat zijn om persoonlijk de daaruit voortvloeiende uitvoeringsmoei-
lijkheden op te lossen;
- assumer la responsabilité de la bonne exécution des ouvrages - de verantwoordelijkheid op zich nemen voor de goede uitvoering
réalisés par le personnel placé sous son autorité. van de werken die door het onder zijn gezag gestelde personeel worden
verricht.
```

### fps-employment-posting-sheet-pc124-nl p-f8c1742789f3c973337305d5 (context by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
PC 124 6
Laatste aanpassing: 13/10/2026
of gedeeltelijk te verkopen. De bevoegdheid van het paritair comité is beperkt tot de duur van die
bouwwerken en tot voormelde werklieden.
Het paritair comité is niet bevoegd voor het varend personeel van de ondernemingen die
baggerwerken op zee uitvoeren.
2 Beloning
2.1 Loonbarema (bruto)
Voor de ondernemingen waar de betaalperioden niet op de eerste dag van de maand beginnen te
lopen, geldt de regel dat de loonaanpassingen ten gevolge van de koppeling aan het indexcijfer van
kracht worden met ingang van de eerstkomende betaalperiode na de wijziging.
CAO van 12 juni 2014 (123027) (K.B. 10/04/2015 – B.S. 06/05/2015)
Deze CAO treedt in werking op 1 juli 2014 voor onbepaalde duur.
CAO van 1 december 2021 (170263) (K.B. 26/06/2022 – B.S. 23/11/2022)
Deze CAO treedt in werking op 1 december 2021 voor onbepaalde duur.
2.1.1 Meerderjarigen
Uurstelsel (op weekbasis) 40 uur/week (Laatste indexering: 01/10/2026)
Categorie Uurloon
Cat. I 18,747 €
Cat. IA (Cat. I + 5%) 19,680 €
```

### fps-employment-posting-sheet-pc124-nl p-c3ae467862c992d21a3236fe (cited by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
Cat. II 19,985 €
Cat. IIA (Cat. II + 5%) 20,984 €
Cat. III 21,254 €
Cat. IV 22,561 €
Ploegbaas (III) (Cat. III + 10%) 23,379 €
Ploegbaas (IV) (Cat. IV + 10%) 24,790 €
Meestergast (Cat. IV + 20%) 27,003 €
De Ploegbaas heeft recht op een uurloon dat ten minste 10% hoger ligt dan datgene wat overeenkomt
met zijn eigen beroepsbekwaamheid.
Wanneer het een ploegbaas betreft die aan het hoofd staat van een ploeg bestaande uit arbeiders met
verschillende beroepsbekwaamheden, dan mag het aan deze ploegbaas verschuldigde loon niet lager
liggen dan het conventioneel loon van de arbeider met de hoogste beroepsbekwaamheid, verhoogd
met 10%.
CAO van 12 juni 2014 (123570) K.B. 10/04/2015 - B.S. 29/04/2015
Deze CAO treedt in werking op 1 juli 2014 voor een onbepaalde duur
PC 124 7
Laatste aanpassing: 13/10/2026
De anciënniteit van een arbeider die bij eenzelfde werkgever, na afloop van een contract van bepaalde
duur of een vervangingsovereenkomst, wordt aangeworven met een contract van onbepaalde duur,
wordt mee in rekening genomen voor de vaststelling van het loonbarema.
```

### fps-employment-posting-sheet-pc124-nl p-7887b7561a443442f336a316 (context by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
Er kan geen nieuwe proefperiode worden overeengekomen indien een arbeider na afloop van
opeenvolgende contracten van bepaalde duur of vervangingsovereenkomsten van telkens minstens 6
maanden, voor dezelfde functie wordt aangeworven in een contract van onbepaalde duur.
CAO van 13 september 2007 (85650) (K.B. 18/05/2008 - B.S. 03/07/2008)
Deze CAO treedt in werking op 1 november 2007 voor een onbepaalde duur
2.1.2 Functieclassificatie
CAO van 12 juni 2014 (123570) (K.B. 10/04/2015 - B.S. 29/04/2015)
gewijzigd door CAO van 30 september 2019 (155.214) (K.B. 06/03/2020 - B.S 13/05/2020)
gewijzigd door CAO van 9 januari 2020 (157.427) (K.B. 22/06/2020 - B.S. 03/08/2020)
gewijzigd door CAO van 20 januari 2022 (172.483) (K.B.14/10/2022 - B.S 22/12/2022)
Art.5. is gewijzigd door CAO 155214 en door CAO 157427
Art.6 3de lid 3de streepje is gewijzigd door CAO 172483
```

### pc124-wage-scales-cao-binding-2015-04-10 p-372a1a2ae52f30f5b81e6fbd (cited by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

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
Inhoudstafel van 6 mei 2015
Numac : 2015012048
2015012048
```

### pc124-wage-scales-cao-binding-2015-04-10 p-d5eba4aea34d80da9eaa7685 (cited by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
10 APRIL 2015. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 12 juni 2014, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de sectorale loonschalen (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### pc124-wage-scales-cao-binding-2015-04-10 p-efd654be7d561dbf05b1eae7 (context by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 12 juni 2014, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de sectorale loonschalen.
```

### pc124-wage-scales-cao-binding-2015-04-10 p-39ac4e92aa0e38a268a17fbc (cited by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 10 april 2015.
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
Collectieve arbeidsovereenkomst van 12 juni 2014
Sectorale loonschalen
(Overeenkomst geregistreerd op 19 augustus 2014 onder het nummer 123027/CO/124)
HOOFDSTUK I. - Toepassingsgebied
```

### pc124-wage-scales-cao-binding-2015-04-10 p-91216db11f3c844809c0464c (context by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing op de werkgevers van de ondernemingen die ressorteren onder het Paritair Comité voor het bouwbedrijf en op de arbeiders die zij tewerkstellen.
Onder "arbeiders" verstaat men : de arbeiders en arbeidsters tewerkgesteld krachtens een arbeidsovereenkomst voor werklieden, bedoeld in artikel 2 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten.
```

### pc124-wage-scales-cao-binding-2015-04-10 p-99713c8655cb1befaf26bedd (context by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
Art. 10. Het minimum uurloon voor de studenten die tewerkgesteld zijn in het kader van een overeenkomst voor studenten, bedoeld bij titel VII van de wet van 3 juli 1978 op de arbeidsovereenkomsten, wordt per 1 juli 2014 als volgt vastgesteld, ongeacht de periode van tewerkstelling :
- voor de studenten die een bouwopleiding volgen : 9,775 EUR;
- voor de overige studenten : 8,967 EUR.
Deze uurlonen worden ieder jaar per 1 juli geïndexeerd. Het nieuwe minimumloon is gelijk aan het basisbedrag vermenigvuldigd met het nieuwe indexcijfer en gedeeld door het aanvangsindexcijfer.
Voor de toepassing van het 2de lid wordt verstaan onder :
- "basisbedrag" : het bedrag geldig op 1 juli 2014;
- het "nieuwe indexcijfer" : het gemiddelde van de viermaandelijkse gezondheidsindexcijfers voor april en mei van het jaar waarin de aanpassing gebeurt;
- het "aanvangsindexcijfer" : 100,61.
HOOFDSTUK VII. - Geldigheidsduur
```

### pc124-wage-scales-cao-binding-2015-04-10 p-069a7d65cf9989efc6ed0de6 (cited by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
Art. 11. Deze collectieve arbeidsovereenkomst treedt in werking op 1 juli 2014 en vervangt de hoofdstukken 2, 5, 6, 7 en 8 van de collectieve arbeidsovereenkomst van 13 oktober 2011 betreffende de arbeidsvoorwaarden (registratienummer : 106851/CO/124).
Zij wordt gesloten voor een onbepaalde tijd met dien verstande dat ze te allen tijde kan worden aangepast aan bepalingen van andere in het Paritair Comité voor het bouwbedrijf gesloten collectieve arbeidsovereenkomsten.
Zij kan door één der partijen worden opgezegd met in achtneming van een opzeggingstermijn van zes maanden. De opzegging wordt betekend bij aangetekend schrijven, gericht aan de voorzitter van het Paritair Comité voor het bouwbedrijf.
```

### pc124-wage-scales-cao-binding-2015-04-10 p-6926ea9932cf28451ca813cd (context by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
Art. 12. In afwijking op artikel 11, 1ste lid heeft artikel 8, 3de lid van deze overeenkomst pas uitwerking nadat een koninklijk besluit in uitvoering van artikel 19 van de arbeidswet van 16 maart 1971 werd genomen op verzoek van het paritair comité.
Gezien om te worden gevoegd bij het koninklijk besluit van 10 april 2015.
De Minister van Werk,
K. PEETERS
```

### pc124-wage-scales-cao-binding-2015-04-10 p-8434fbfd7071750e6c344477 (context by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
Art. 4. De minimumlonen van de arbeiders tewerkgesteld in de ondernemingen bedoeld in artikel 1, zijn per 1 juli 2014 als volgt vastgesteld :
Categorie/Catégorie I : 13,379 EUR
Categorie/Catégorie I A : 14,045 EUR
Categorie/Catégorie II : 14,261 EUR
Categorie/Catégorie II A : 14,973 EUR
Categorie/Catégorie III : 15,168 EUR
Categorie/Catégorie IV : 16,099 EUR
HOOFDSTUK III. - Koppeling aan het gezondheidsindexcijfer
```

### pc124-wage-scales-cao-binding-2015-04-10 p-5872aa79f2686d24bb20b939 (cited by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
Art. 5. De in artikel 4 opgenomen minimumlonen worden per kwartaal aangepast aan de evolutie van het gezondheidsindexcijfer waarbij het indexpercentage gelijk is aan de breuk van het gemiddelde van de eerste twee maanden van het laatste kwartaal gedeeld door het gemiddelde van de eerste twee maanden van het voorlaatste kwartaal, hetzij :
a) de minimumlonen voor het 1ste kwartaal (januari, februari, maart) worden verkregen door de minimumlonen van het 4de kwartaal te vermenigvuldigen met het gemiddelde van de viermaandelijkse indexcijfers voor oktober en november, gedeeld door het gemiddelde van de viermaandelijkse indexcijfers voor juli en augustus;
b) de minimumlonen voor het 2de kwartaal (april, mei, juni) worden verkregen door de minimumlonen van het 1ste kwartaal te vermenigvuldigen met het gemiddelde van de viermaandelijkse indexcijfers voor januari en februari, gedeeld door het gemiddelde van de viermaandelijkse indexcijfers voor oktober en november;
c) de minimumlonen voor het 3de kwartaal (juli, augustus, september) worden verkregen door de minimumlonen van het 2de kwartaal te vermenigvuldigen met het gemiddelde van de viermaandelijkse indexcijfers voor april en mei, gedeeld door het gemiddelde van de viermaandelijkse indexcijfers voor januari en februari;
d) de minimumlonen voor het 4de kwartaal (oktober, november, december) worden verkregen door de minimumlonen van het 3de kwartaal te vermenigvuldigden met het gemiddelde van de viermaandelijkse indexcijfer van juli en augustus, gedeeld door het gemiddelde van de viermaandelijkse indexcijfers voor april en mei.
Indien het resultaat van deze berekening een negatief bedrag geeft, wordt dit bedrag niet toegepast, maar verrekend met het volgend kwartaal. In dit geval worden de minimumlonen van dat volgend kwartaal aangepast, rekening houdend met het feit dat de noemer van de breuk gevormd wordt door de noemer dienstig voor de berekening van de lonen van het voorgaand kwartaal.
Het op deze wijze verkregen uurloon, wordt afgerond tot op drie decimalen volgens volgende methode :
- indien de vierde decimaal gelijk is aan of kleiner dan 4, blijft de derde decimaal ongewijzigd;
- indien de vierde decimaal gelijk is aan of hoger dan 5, wordt de derde decimaal met één eenheid vermeerderd.
HOOFDSTUK IV. - Verschillende modaliteiten
```

### pc124-wage-scales-cao-binding-2015-04-10 p-e2b8c5b88e47eeee9a034075 (context by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
Art. 6. De loonsverhogingen ten gevolge van de wijzigingen van de minimumlonen en de effectieve lonen gaan in op de in artikel 4 opgegeven datum.
Voor de ondernemingen waar de betaalperioden niet op de eerste dag van de maand beginnen te lopen, geldt de regel dat de loonaanpassingen ten gevolge van de koppeling aan het gezondheidsindexcijfer van kracht worden met ingang van de eerstkomende betaalperiode na de wijziging.
Onverminderd het bepaalde in de volgende zin, is de werkgever in orde met zijn verplichtingen, zodra hij de lonen welke voorkomen in artikel 4 betaalt; de toekenning van hogere lonen wordt alleen door de werkgever beoordeeld.
Zo de werkgever hogere lonen uitkeert, dan moeten de bij overeenkomst bepaalde verhogingen, inclusief de kwartaalaanpassingen ten gevolge van de koppeling van de minimumlonen aan het gezondheidsindexcijfer, gevoegd worden bij al de lonen die werkelijk uitbetaald worden op het ogenblik waarop de wijziging intreedt.
Wanneer een arbeider van een vorige werkgever een hoger loon verkregen heeft dan in artikel 4 is vastgelegd, bestaat er voor de nieuwe werkgever geen verplichting hem hetzelfde loon uit te betalen.
De indienstneming mag bijgevolg altijd geschieden met strikte toepassing van de bedragen die voorkomen in artikel 4.
De uitbetaling van het loon aan de arbeiders geschiedt normaal vóór het einde van de arbeidsdag tijdens dewelke het loon overeenkomstig het arbeidsreglement wordt betaald.
Onverminderd de bepalingen van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers wordt, in geval van afdanking van een arbeider, het hem verschuldigde loon vereffend op het einde van de opzeggingstermijn of uiterlijk binnen vier dagen na het einde van deze termijn.
Binnen de termijnen bepaald bij de desbetreffende overeenkomst, moet hem eveneens zijn "weerverletkaart" en zijn "getrouwheidskaart" voorzien van de nodige zegels, overhandigd worden.
Overeenkomstig artikel 141 van het Verdrag van 25 maart 1957 tot oprichting van de europese Gemeenschap wordt de gelijke beloning verzekerd aan de arbeiders en arbeidsters die hetzelfde werk verrichten.
Gelijkheid van beloning in de zin van vorig lid houdt in :
a) dat de beloning voor gelijke arbeid in stukloon wordt vastgesteld op basis van eenzelfde maatstaf;
b) dat de beloning voor arbeid in tijdloon dezelfde is voor eenzelfde functie.
HOOFDSTUK V. - Vaststelling van de lonen
```

### pc124-wage-scales-cao-binding-2022-06-26 p-dce33af843210f7f8a82fe78 (cited by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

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
Inhoudstafel van 23 november 2022
Numac : 2022041493
2022041493
```

### pc124-wage-scales-cao-binding-2022-06-26 p-25154a729133bc0b02244d12 (cited by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
26 JUNI 2022. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 1 december 2021, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de wijziging van de collectieve arbeidsovereenkomst van 12 juni 2014 betreffende de sectorale loonschalen (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### pc124-wage-scales-cao-binding-2022-06-26 p-09d75c42e1e96ef92fe2846d (context by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 1 december 2021, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de wijziging van de collectieve arbeidsovereenkomst van 12 juni 2014 betreffende de sectorale loonschalen.
```

### pc124-wage-scales-cao-binding-2022-06-26 p-a90602765f170b64dab9f219 (cited by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 26 juni 2022.
FILIP
Van Koningswege :
De Minister van Werk,
P.-Y. DERMAGNE
_______
Nota
(1) Verwijzing naar het Belgisch Staatsblad :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Bijlage
Paritair Comité voor het bouwbedrijf
Collectieve arbeidsovereenkomst van 1 december 2021
Wijziging van de collectieve arbeidsovereenkomst van 12 juni 2014 betreffende de sectorale loonschalen (Overeenkomst geregistreerd op 16 februari 2022 onder het nummer 170263/CO/124)
HOOFDSTUK I. - Toepassingsgebied
```

### pc124-wage-scales-cao-binding-2022-06-26 p-86ff8fcd7b4920358855000e (context by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing op de werkgevers van de ondernemingen die ressorteren onder het Paritair Comité voor het bouwbedrijf en op de arbeiders die zij tewerkstellen.
Onder "arbeiders" verstaat men : de arbeiders en arbeidsters tewerkgesteld krachtens een arbeidsovereenkomst voor werklieden, bedoeld in artikel 2 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten.
```

### pc124-wage-scales-cao-binding-2022-06-26 p-40a19888b24ca0e8a707c694 (context by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
Art. 2. Deze collectieve arbeidsovereenkomst wordt gesloten in het kader en met naleving van het koninklijk besluit van 30 juli 2021 dat de maximale marge voor de loonkostontwikkeling bepaalt voor de periode 2021-2022.
Zij heeft tot doel de collectieve arbeidsovereenkomst van 12 juni 2014 betreffende de sectorale loonschalen (registratienummer : 123027/CO/124) te wijzigen.
HOOFDSTUK II. - Wijzigende bepalingen
```

### pc124-wage-scales-cao-binding-2022-06-26 p-e9c98a354ead7d5e1d9c9af9 (cited by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
Art. 3. Artikel 4 van de voormelde collectieve arbeidsovereenkomst van 12 juni 2014 betreffende de sectorale loonschalen wordt aangevuld met de volgende paragraaf :
" § 5. De minimumlonen en de effectieve lonen van de arbeiders tewerkgesteld in de ondernemingen bedoeld in artikel 1, worden per 1 december 2021 met 0,4 pct. verhoogd.
Ingevolge de verhoging bepaald in het vorige lid, zijn de minimumlonen van de arbeiders tewerkgesteld in de ondernemingen bedoeld in artikel 1, per 1 december 2021 als volgt vastgesteld :
Categorie I : 14,994 EUR Catégorie I : 14,994 EUR
Categorie I A : 15,740 EUR Catégorie I A : 15,740 EUR
Categorie II : 15,985 EUR Catégorie II : 15,985 EUR
Categorie II A : 16,782 EUR Catégorie II A : 16,782 EUR
Categorie III : 16,999 EUR Catégorie III : 16,999 EUR
Categorie IV : 18,044 EUR Catégorie IV : 18,044 EUR
HOOFDSTUK III. - Geldigheidsduur
```

### pc124-wage-scales-cao-binding-2022-06-26 p-5e0243256b29c7ef4865a0ed (cited by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
Art. 4. Deze collectieve arbeidsovereenkomst treedt in werking op 1 december 2021.
Zij heeft dezelfde geldigheidsduur en opzegmodaliteiten als de voormelde collectieve arbeidsovereenkomst van 12 juni 2014 betreffende de sectorale loonschalen die zij wijzigt.
Gezien om te worden gevoegd bij het koninklijk besluit van 26 juni 2022.
De Minister van Werk,
P.-Y. DERMAGNE
```

### pc124-wage-scales-cao-binding-2022-06-26 p-96ca72e06051364ecfa27a67 (context by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
Links :
https://www.ejustice.just.fgov.be/cgi/article.pl?language=nl&sum_date=2022-11-23&lg_txt=n&numac_search=2022041493 Link kopiëren
Beeld van het Belgisch Staatsblad (pdf) van 23 november 2022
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

### programme-act-2026 p-f213934d6810efc081cd4681 (cited by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
Art. 58. De bepalingen van dit hoofdstuk zijn van toepassing op de personen bedoeld in artikel 57 wiens referteloon het bedrag van 4000 euro overschrijdt.
Om de in het eerste lid bedoelde overschrijding te bepalen, wordt het referteloon beoordeeld op het moment waarop het indexeringsmechanisme wordt toegepast.
Dit hoofdstuk is eveneens van toepassing op de loonschalen, bedragen en barema's vastgesteld op sectoraal of ondernemingsniveau Binnen sectoren en ondernemingen die onder het toepassingsgebied van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités vallen.
```

### programme-act-2026 p-4706fdcae1579d7590d21e03 (cited by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
Art. 59. § 1. Vanaf 1 juni 2026 hebben de wettelijke, reglementaire en statutaire bepalingen evenals de bedingen van de individuele en collectieve arbeidsovereenkomsten en eenzijdige beslissingen, die voorzien in de koppeling van de baremieke en reële basislonen aan een indexeringsmechanisme, slechts uitwerking ten belope van 2 procent van het referteloon begrensd tot een bedrag van 4000 euro.
Het in het eerste lid vastgestelde grensbedrag van 4000 euro is een vast bedrag dat gedurende de eerste matigingsperiode niet wordt geïndexeerd.
§ 2. Het effect van de loonmatiging bestaat, per werknemer, in het verschil tussen:
1° het loon dat de werknemer zou hebben ontvangen indien geen loonmatiging was toegepast verhoogd met de daarop verschuldigde globale werkgeversbijdrage; en
2° het overeenkomstig paragraaf 1 gematigde loon verschuldigd aan de werknemer, verhoogd met de daarop verschuldigde globale werkgeversbijdrage.
§ 3. Het in paragraaf 2 bedoelde effect van de loonmatiging wordt geacht te zijn bereikt op het ogenblik waarop het referteloon van de betrokken werknemer, zonder toepassing van de loonmatiging, door de optelling van de indexpercentages die sinds de aanvang van de matigingsperiode van toepassing zijn, zou zijn geïndexeerd tot een totaal van 2 procent.
§ 4. Indien op het in paragraaf 3 bedoelde ogenblik het reële cumulatieve indexpercentage, hoger is dan 2 procent, wordt het volledige referteloon geïndexeerd ten belope van het verschil tussen dit reële indexeringspercentage en 2 procent.
§ 5. Vanaf het ogenblik waarop het effect van de loonmatiging overeenkomstig paragrafen 2 en 3 is bereikt, hebben de in paragraaf 1 bedoelde indexeringsmechanismen opnieuw volledige uitwerking.
De volgende indexaanpassingen geschieden op basis van de lonen, geïndexeerd overeenkomstig de bepalingen van dit hoofdstuk.
§ 6. Het referteloon van de personen bedoeld in artikel 57 die in dienst zijn getreden na de aanvangsdatum van de eerste matigingsperiode, wordt geacht de indexaanpassingen te hebben ondergaan vanaf de aanvangsdatum van de eerste matigingsperiode.
```

### programme-act-2026 p-d42c6588c92330adc657a591 (cited by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
Art. 60. § 1. Vanaf 1 januari 2028 hebben de wettelijke, reglementaire en statutaire bepalingen evenals de bedingen van de individuele en collectieve arbeidsovereenkomsten en eenzijdige beslissingen, die voorzien in een koppeling van de baremieke en reële basislonen aan een indexeringsmechanisme, slechts uitwerking ten belope van 2 procent van het referteloon begrensd tot een bedrag van 4000 euro.
Op de eerste dag van de tweede matigingsperiode wordt het in het eerste lid en het in artikel 58, eerste lid, bedoelde grensbedrag van 4000 euro, gekoppeld aan de spilindex die van kracht is op 1 juni 2026 en wordt het geïndexeerd overeenkomstig de bepalingen van de wet van 2 augustus 1971 houdende inrichting van een stelsel waarbij de wedden, lonen, pensioenen, toelagen en tegemoetkomingen ten laste van de openbare schatkist, sommige sociale uitkeringen, de bezoldigingsgrenzen waarmee rekening dient gehouden bij de berekening van sommige bijdragen van de sociale zekerheid der arbeiders, alsmede de verplichtingen op sociaal gebied opgelegd aan de zelfstandigen, aan het indexcijfer van de consumptieprijzen worden gekoppeld.
Het overeenkomstig het eerste en tweede lid vastgestelde grensbedrag betreft een vast bedrag dat gedurende de tweede matigingsperiode niet wordt geïndexeerd.
§ 2. Het effect van de loonmatiging bestaat, per werknemer in het verschil tussen:
1° het loon dat de werknemer zou hebben ontvangen indien geen loonmatiging was toegepast verhoogd met de daarop verschuldigde globale werkgeversbijdrage; en
2° het overeenkomstig paragraaf 1 gematigd loon verschuldigd aan de werknemer, verhoogd met de daarop verschuldigde globale werkgeversbijdrage.
§ 3. Het in paragraaf 2 bedoelde effect van de loonmatiging wordt geacht te zijn bereikt op het ogenblik waarop het referteloon van de betrokken werknemer, zonder toepassing van de loonmatiging, door de optelling van de indexpercentages die sinds de aanvang van de matigingsperiode van toepassing zijn, zou zijn geïndexeerd tot een totaal van 2 procent.
§ 4. Indien op het in paragraaf 3 bedoelde ogenblik het reële cumulatieve indexpercentage hoger is dan 2 procent, wordt het volledige referteloon geïndexeerd ten belope van het verschil tussen dit reële indexpercentage en 2 procent.
§ 5. Vanaf het ogenblik waarop het effect van de loonmatiging overeenkomstig paragrafen 2 en 3 is bereikt, hebben de in paragraaf 1 bedoelde indexeringsmechanismen opnieuw volledige uitwerking.
De volgende indexaanpassingen geschieden op basis van de lonen, geïndexeerd overeenkomstig de bepalingen van dit hoofdstuk.
§ 6. Het referteloon van de in artikel 57 bedoelde personen die na 1 januari 2028 in dienst zijn getreden bij betreffende werkgever, wordt geacht de indexaanpassingen te hebben ondergaan vanaf de aanvang van de tweede matigingsperiode op 1 januari 2028.
§ 7. Wanneer het in artikel 59 beoogde matigingseffect nog niet op 1 januari 2028 werd bereikt voor alle lonen waarop een indexmechanisme van toepassing is, dan wordt de in dit artikel vermelde datum van 1 januari 2028, bij een besluit vastgesteld na overleg in de Ministerraad, telkens vervangen door de datum vastgesteld door de Koning.
```

### programme-act-2026 p-92c633ae72c8adfefd68aa51 (context by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
§ 4. De Koning kan het toepassingsgebied van deze bepaling nader bepalen bij een besluit vastgesteld na overleg in de Ministerraad.
```

### programme-act-2026 p-7112f73158e086df0f18ea08 (context by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
Art. 55. In dezelfde wet wordt een artikel 28/1 ingevoegd, luidende:
"Art. 28/1. In afwijking van artikel 22 worden de in bewaring gegeven goederen waarvan de in artikel 22, eerste lid, 1° en 2° bedoelde verjaringstermijnen op het moment van de inwerkingtreding van dit artikel zijn verstreken, onmiddellijk aan de Schatkist toegewezen.".
TITEL 3. - Maatregelen met betrekking tot de index
HOOFDSTUK 1. - Loonmatiging door tijdelijke beperking van de aanpassing van de lonen overeenkomstig een indexeringsmechanisme
```

### programme-act-2026 p-da9119f4a57261d0a5799a49 (cited by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
Art. 56. Voor de toepassing van dit hoofdstuk wordt verstaan onder:
1° referteloon: het geïndexeerd vast baremiek maandelijks basisloon of, in voorkomend geval, het geïndexeerd contractueel maandelijks basisloon uitgedrukt op voltijdse basis.
Het in het eerste lid, 1°, bedoelde referteloon wordt bepaald op basis van het geïndexeerd contractueel basisloon wanneer geen baremiek basisloon werd vastgesteld of wanneer het contractueel loon hoger is dan het baremiek basisloon.
Het in het eerste lid, 1°, bedoelde referteloon wordt voor deeltijdse werknemers bepaald door het deeltijds loon overeenkomstig de tewerkstellingsbreuk om te rekenen naar voltijdse basis.
Het in het eerste lid, 1°, bedoelde referteloon wordt voor werknemers voor wie het basisloon wordt uitgedrukt als uurloon, bepaald door het uurloon te vermenigvuldigen met de voltijdse wekelijkse arbeidsduur voor de functie, vermenigvuldigd met dertien en gedeeld door drie.
Voor werknemers van wie het basisloon wordt uitgedrukt als dagloon wordt het maandloon in een vijfdagenweek bepaald door het dagloon te vermenigvuldigen met vijfenzestig en te delen door drie.
2° tewerkstellingsbreuk: de verhouding tussen het gemiddeld aantal uren per week gedurende dewelke de werknemer geacht wordt arbeid te verrichten en het gemiddeld aantal uren per week gedurende dewelke de maatpersoon geacht wordt deze arbeid te verrichten;
3° globale werkgeversbijdrage: de som van de basiswerkgeversbijdrage bedoeld in artikel 38, § 3, eerste lid, 1°, 2° of 3°, van de wet van 29 juni 1981 houdende de algemene beginselen van de sociale zekerheid voor werknemers, en de loonmatigingsbijdrage bedoeld in artikel 38, § 3bis, van dezelfde wet;
4° eerste matigingsperiode: periode die aanvangt op 1 juni 2026 en eindigt op de dag waarop het in artikel 59 beoogde matigingseffect werd bereikt voor alle lonen waarop een indexeringsmechanisme van toepassing is, zoals vastgesteld door de Koning bij een besluit vastgesteld na overleg in de Ministerraad;
5° tweede matigingsperiode: periode die aanvangt op 1 januari 2028 of op de dag vastgesteld door de Koning in toepassing van artikel 60, § 7, en die eindigt op de dag waarop het in artikel 60 beoogde matigingseffect werd bereikt voor alle lonen waarop een indexeringsmechanisme van toepassing is, zoals vastgesteld door de Koning bij een besluit vastgesteld na overleg in de Ministerraad.
```

### programme-act-2026 p-385220488e8a6cbcf6a31f8f (context by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
Art. 57. § 1. De bepalingen van dit hoofdstuk zijn van toepassing op de werknemers en de werkgevers verbonden door een arbeidsovereenkomst en op de hiermee gelijkgestelde personen als bedoeld in de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en diens uitvoeringsbesluiten.
§ 2. De bepalingen van dit hoofdstuk zijn eveneens van toepassing op de in vast verband benoemde, stagedoende, contractuele en hulppersoneelsleden van de werkgevers van de publieke sector, met name:
1° de administraties en andere diensten van de federale overheid, met inbegrip van het Ministerie van Defensie, de federale politie, de rechterlijke macht, de Raad van State en het Grondwettelijk Hof;
2° de instellingen van openbaar nut en de openbare instellingen onderworpen aan het toezicht van de federale overheid;
3° de autonome overheidsbedrijven die vallen onder het toepassingsgebied van de wet van 21 maart 1991 betreffende de hervorming van sommige economische overheidsbedrijven en HR Rail;
4° de administraties en andere diensten van de Gemeenschappen en de Gewesten;
5° de instellingen van openbaar nut en de openbare instellingen onderworpen aan het toezicht van de gemeenschappen en de gewesten, de Gemeenschappelijke Gemeenschapscommissie, de Vlaamse Gemeenschapscommissie en de Franse Gemeenschapscommissie;
6° de administraties en diensten van de provincies en gemeenten, evenals de instellingen van openbaar nut en publiekrechtelijke verenigingen onderworpen aan hun toezicht of voogdij, de agglomeraties en federaties van gemeenten en van elke publiekrechtelijke rechtspersoon opgericht en ingericht door of krachtens een wet, een decreet of een ordonnantie;
7° de door de gemeenschappen of de federale overheid gesubsidieerde officiële en vrije onderwijsinrichtingen, met daarin begrepen het universitair onderwijs en de door de gemeenschappen gesubsidieerde officiële en vrije psycho-medico-sociale centra;
8° de verenigingen van openbare besturen of gemengde economie, de verenigingen zonder winstoogmerk en de instellingen van openbaar nut in wiens oprichting of beheer een overwicht van de openbare overheid aanwezig is;
9° de lokale politie;
10° de administratieve rechtscolleges ingesteld krachtens artikel 161 van de Grondwet;
11° de wetgevende vergaderingen en de diensten die ervan afhangen behoudens andersluidende wettelijke, reglementaire of statutaire bepalingen die voorzien in een meer verregaande beperking van de indexering.
§ 3. De bepalingen van dit hoofdstuk zijn eveneens van toepassing op:
1° de ministers en Staatssecretarissen behoudens andersluidende wettelijke, reglementaire of statutaire bepalingen die voorzien in een meer verregaande beperking van de indexering, de magistraten van de hoven en rechtbanken en van de Raad van State, de leden van het Rekenhof en het Grondwettelijk Hof en van de Vaste Comités van toezicht op de politie- en inlichtingendiensten;
2° de Gemeenschaps- en Gewestministers, de gewestelijke Staatssecretarissen behoudens andersluidende wettelijke, reglementaire of statutaire bepalingen die voorzien in een meer verregaande beperking van de indexering;
3° de bedienaars van erkende erediensten en de lekenraadgevers die op de begroting van een ministerieel departement zijn ingeschreven;
4° de provinciegouverneurs, de vice-gouverneur van Brabant, de leden van de bestendige deputaties, de arrondissementscommissarissen, en adjunct-arrondissementscommissarissen, de provinciale griffiers, de gewestelijke ontvangers, de burgemeesters en de schepenen, de voorzitters van de Raden voor maatschappelijk welzijn en op het geheel der mandatarissen die genieten van een wedde ten laste van de in paragraaf 2, 2°, 3°, 4° en 6° bedoelde rechtspersonen;
5° de leden van de raad van bestuur, het beheerscomité en andere beheersorganen van de in paragraaf 2, 2°, 3°, 5°, 6° en 8° bedoelde rechtspersonen;
6° de werknemers, werkgevers en hiermee gelijkgestelde personen die onder het toepassingsgebied vallen van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, voor zover zij niet reeds door de paragrafen 1 tot 3, 1° tot 5°, zijn omvat.
```

### programme-act-2026 p-b6ccf84820ed6d103e96b3a9 (cited by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
Art. 61. De in artikel 57 bedoelde werkgevers worden voor de toepassing van dit hoofdstuk geacht de wettelijke en reglementaire bepalingen, evenals de bedingen van de individuele en collectieve arbeidsovereenkomsten, waardoor baremieke en reële basislonen gekoppeld worden aan een indexmechanisme, toe te passen overeenkomstig de bepalingen van deze wet. Elk tegenstrijdig beding wordt als niet-bestaande beschouwd.
```

### programme-act-2026 p-385d25ca99d1d9232e71ebd3 (context by lk-510c865b-c1e9-480f-b076-0cf8d9f5900f)

```text
Art. 62. De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, de nadere regels en voorwaarden voor de loonmatiging bepalen.
```

### income-tax-code-art-154bis-income-2027 p-35121709d459f320b5bdbdd0 (cited by lk-51d63c46-6b1d-4e38-83c8-90ab8a07118d, lk-58ad0456-690b-4cb3-9fc4-940571cedf30)

```text
Art. 154bis, achtste lid, c) (ingevoegd), treedt in werking op 31.12.2026 en is van toepassing op de overuren die vanaf 01.01.2027 worden gepresteerd (art. 52 en 54, 1ste en 2de lid, W 15.07.2026 - B.S. 29.07.2026; Numac: 2026005724)
Er wordt een belastingvermindering verleend aan de werknemers die gedurende het belastbare tijdperk overwerk hebben gepresteerd dat, overeenkomstig artikel 29 van de arbeidswet van 16 maart 1971 of artikel 7 van het koninklijk besluit nr. 213 van 26 september 1983 betreffende de arbeidsduur in de ondernemingen die onder het paritair comité voor het bouwbedrijf ressorteren, recht geeft op een overwerktoeslag en die:
- hetzij onderworpen zijn aan de arbeidswet van 16 maart 1971 en die tewerkgesteld zijn door een werkgever onderworpen aan de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités;
- hetzij als de contractuele of statutaire werknemers tewerkgesteld zijn door één van de volgende autonome overheidsbedrijven: de naamloze vennootschap van publiek recht Proximus, de naamloze vennootschap van publiek recht bpost, de naamloze vennootschap van publiek recht NMBS en de naamloze vennootschap van publiek recht Infrabel;
- hetzij als de contractuele of statutaire werknemers tewerkgesteld zijn door de naamloze vennootschap van publiek recht HR Rail
- hetzij als uitzendkrachten tewerkgesteld zijn en ter beschikking worden gesteld van de in het eerste streepje bedoelde werkgevers.
De belastingvermindering is gelijk aan 24,75 % van het totaal van de berekeningsgrondslagen voor de overwerktoeslag betreffende de uren die de werknemer tijdens het belastbare tijdperk als overwerk heeft gepresteerd. Indien meer dan 180 uren als overwerk zijn gepresteerd, wordt dat totaal slechts in aanmerking genomen ten belope van een deel dat wordt bepaald door de verhouding tussen, eensdeels, 180 uren en, anderdeels, het totaal van de uren die als overwerk zijn gepresteerd.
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
c) dat in aanmerking komt voor de toepassing van artikel 171, 1°, e) of k).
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

### fps-employment-posting-sheet-pc124-fr p-9f7d8f191112eff5ba181e25 (context by lk-61abf022-af54-4387-833c-667afbb277c7)

```text
Art. 54. Avec l'accord de l'ouvrier et moyennant l'autorisation de la Commission paritaire de la
construction, il peut être dérogé au repos obligatoire du samedi pour l'ouvrier au service de la clientèle
ce jour dans les entreprises de négoce de matériaux de construction
L'ouvrier occupé le samedi a droit à un repos compensatoire d'une durée équivalente aux heures
prestées le samedi.
4.4.8 Elargissement des limites de début et de fin de la journée de travail
```

### fps-employment-posting-sheet-pc124-fr p-5be6f579d881e0acb628296a (cited by lk-61abf022-af54-4387-833c-667afbb277c7)

```text
Art. 55. § 1er. Par dérogation à l'article 4 de la loi du 6 avril 1960 concernant l'exécution des travaux de
construction, les limites de début et de fin de la journée de travail dans les entreprises visées à l'article
1er, sont fixées à 6 heures et à 19 heures.
```

### fps-employment-posting-sheet-pc124-fr p-b32f6e9e59dd2a628dce8751 (context by lk-61abf022-af54-4387-833c-667afbb277c7)

```text
§ 2. Par dérogation au § 1er, les limites de début et de fin de la journée de travail dans les entreprises
du négoce des matériaux de construction, sont fixées, pendant la période allant du 1er avril au 31
octobre inclus, à 5 heures et 19 heures 30 pour les ouvriers préposés à la livraison des matériaux de
construction. Ce régime ne peut cependant être appliqué que si l'employeur en a introduit la demande
auprès de la Commission paritaire124.
4.4.9 Dispositions finales
```

### labour-act-2026-05-18 p-0e2672651bd0c1030ac0dcd7 (context by lk-61abf022-af54-4387-833c-667afbb277c7)

```text
Art. 18. Hoofdstuk 7 van de wet van 3 oktober 2022 houdende diverse arbeidsbepalingen, dat de artikelen 27 en 28 bevat, wordt opgeheven.
Onderafdeling 4. - Wijziging van de wet van 6 april 1960 betreffende de uitvoering van bouwwerken
```

### labour-act-2026-05-18 p-f3bbac31fd30bbde2ace9ece (cited by lk-61abf022-af54-4387-833c-667afbb277c7)

```text
Art. 19. In artikel 4 van de wet van 6 april 1960 betreffende de uitvoering van bouwwerken wordt de bepaling onder 1° opgeheven.
```

### labour-act-2026-05-18 p-85e756603e1922d816b60b99 (cited by lk-61abf022-af54-4387-833c-667afbb277c7)

```text
Art. 20. Artikel 4bis van dezelfde wet, ingevoegd bij koninklijk besluit van 23 oktober 1978, wordt opgeheven.
Onderafdeling 5. - Wijziging van het koninklijk besluit van 30 mei 1960 getroffen in uitvoering van de wet van 6 april 1960 betreffende de uitvoering van bouwwerken
```

### labour-act-2026-05-18 p-76ba830dd18525c1bbaad57c (context by lk-61abf022-af54-4387-833c-667afbb277c7)

```text
Art. 21. Artikel 1bis van het koninklijk besluit van 30 mei 1960, getroffen in uitvoering van de wet van 6 april 1960 betreffende de uitvoering van bouwwerken, ingevoegd bij koninklijk besluit van 20 mei 1980, wordt opgeheven.
Onderafdeling 6. - Wijziging van de wet van 17 maart 1987 betreffende de invoering van nieuwe arbeidsregelingen in de ondernemingen
```

### labour-act-2026-05-18 p-ddac4ba095c1cfb9a5c6b7ed (context by lk-61abf022-af54-4387-833c-667afbb277c7)

```text
Art. 26. In artikel 8 van de wet van 24 juli 1987 betreffende de tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van gebruikers, vervangen bij de wet van 30 augustus 2016, worden de volgende wijzigingen aangebracht:
a) in paragraaf 2 wordt het eerste lid opgeheven;
b) in paragraaf 2, derde lid, worden de woorden "de vorige twee leden" vervangen door de woorden "het eerste lid";
c) in paragraaf 3, tweede lid, wordt de bepaling onder 1° opgeheven.
Afdeling 7. - Inwerkingtreding
```

### labour-act-2026-05-18 p-c7941fd8be18b89d8707f501 (cited by lk-61abf022-af54-4387-833c-667afbb277c7)

```text
Art. 27. De afdelingen 1, 2, en 4 treden in werking op 1 juni 2026.
In afwijking van het vorige lid, heeft artikel 6 uitwerking met ingang van 1 maart 2026.
HOOFDSTUK 3. - Collectieve arbeidsbetrekkingen
```

### labour-act-2026-05-18 p-478bf5d4b733f9310fa538a1 (context by lk-61abf022-af54-4387-833c-667afbb277c7)

```text
Art. 28. In artikel 8, § 1 van de wet van 21 december 2007 betreffende de uitvoering van het interprofessioneel akkoord 2007-2008 wordt de volgende aanpassing aangebracht:
Aan het einde van de eerste paragraaf worden de volgende woorden toegevoegd: "via een digitale applicatie die de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg daartoe ter beschikking stelt op zijn website".
```

### construction-works-act-1960 p-0c102377645fc933f9e8f671 (context by lk-61abf022-af54-4387-833c-667afbb277c7)

```text
Art. 3. Deze wet is niet van toepassing op :
1° De werken uitgevoerd door de meester van het werk zelf, alleen of slechts bijgestaan door zijn echtgenote of bloed- of aanverwanten tot en met de 4° graad;
2° De gelegenheidswerken die uitgevoerd worden met een medewerking welke verleend wordt om niet hetzij als onderlinge hulp bij het bouwen, het verbeteren of het onderhoud van de eigen woning, hetzij uit sociaal dienstbetoon;
3° De gelegenheidswerken van huishoudelijke aard, waarvan de waarde, duur en herhaling de door de Koning vast te stellen maxima niet overschrijden;
4° De werken die als bijkomende bedrijvigheid worden uitgevoerd in een onderneming waarvan de hoofdzakelijke bedrijvigheid niet bestaat in de onder het eerste artikel van deze wet genoemde werken, voor zover zij door het personeel van die onderneming worden uitgevoerd (en het geen werken betreft voor rekening van derden;) <KBN5 23-10-1978, art. 21.>5° de prestaties die door de zelfstandige arbeider alleen of bijgestaan door gezinsleden-helpers verricht worden, zo hij ingeschreven is in het handels- of ambachtsregister als aannemer of zich als zodanig aan het publiek voorstelt door middel van een uithangbord, van publiciteit of op een andere wijze.
```

### construction-works-act-1960 p-986609faabbe7913c762783c (cited by lk-61abf022-af54-4387-833c-667afbb277c7)

```text
Art. 4.De werken waarop deze wet van toepassing is mogen niet uitgevoerd worden :
1°[1 ...]1
2° 's zaterdags of gedurende het gedeelte van de zaterdag tijdens hetwelk, door of krachtens de wet of bij toepassing van een bij koninklijk besluit algemeen verbindend verklaarde (in het paritair comité gesloten collectieve arbeidsovereenkomst) aan de werknemers van de bouwnijverheid of van een tak ervan rust is toegestaan; <KB 01-03-1971, art. 11>
3° 's zondags;
4° op een feestdag of een dag ter vervanging voor de welke belanghebbende zijn loon ontvangt bij toepassing of krachtens (de wet van 4 januari 1974 betreffende de feestdagen.) <KBN5 23-10-1978, art. 22.>
----------
(1)<W 2026-05-18/10, art. 19, 005; Inwerkingtreding : 01-06-2026>
```

### construction-works-act-1960 p-971950b6d9bd33b7075df9f9 (cited by lk-61abf022-af54-4387-833c-667afbb277c7)

```text
Art. 4bis.
<Opgeheven bij W 2026-05-18/10, art. 20, 005; Inwerkingtreding : 01-06-2026>
```

### construction-works-act-1960 p-fe1d1ca5e81626ec3fc990c0 (context by lk-61abf022-af54-4387-833c-667afbb277c7)

```text
Art. 5. Er wordt geen afbreuk gedaan aan de afwijkende bepalingen, vervat in de wetten en besluiten betreffende de arbeidsduur en de rustdagen.
Wanneer bij toepassing van deze afwijkende bepalingen het werk wordt uitgevoerd buiten de in artikel 4 gestelde perken, moet de Minister tot wiens bevoegdheid de arbeid behoort, op de hoogte worden gebracht op de wijze en binnen de termijn door de Koning vastgesteld, tenzij het een in het (arbeidsreglement) voorziene arbeidsregeling betreft. <KBN5 23-10-1978, art. 24, § 1>
(De werkgever die geen arbeidsreglement ter beschikking heeft op de plaats waar de werken worden uitgevoerd waarop deze wet van toepassing is, kan de afwijkingen bedoeld in het eerste lid niet inroepen.) <KBN5 23-10-1978, art. 24, § 2.>
```

### pc124-cao-2005-12-22-working-time p-1de8b83df9bf153836d7bebf (cited by lk-61abf022-af54-4387-833c-667afbb277c7)

```text
Artikel 55. §1. In afwijking op artikel 4 van de wet Article 55. § 1 e r . Par dérogation à l'article 4 de la
van 6 april 1960 betreffende de uitvoering van loi du 6 avril 1960 concernant l'exécution des
bouwwerken, worden de grenzen voor het begin travaux de construction, les limites de début et de
en het einde van de arbeidsdag voor de in artikel 1 fin de la journée de travail dans les entreprises
bedoelde ondernemingen, vastgesteld op 6 uur en visées à l'article 1 e r , sont fixées à 6 heures et à 19
19 uur. heures.
```

### pc124-cao-2005-12-22-working-time p-4722a4a5a9950d808c06d5d2 (context by lk-61abf022-af54-4387-833c-667afbb277c7)

```text
§ 2. In afwijking van §1 worden de grenzen voor § 2. Par dérogation au § 1 e r , les limites de début et
het begin en einde van de arbeidsdag voor de de fin de la journée de travail dans les entreprises
ondernemingen van de bouwmaterialenhandel, du négoce des matériaux de construction, sont
vastgesteld, tijdens de période gaande van 1 april fixées, pendant la période allant du 1 er avril au 31
tôt en met 31 oktober op 5 uur en 19 u 30 uur voor octobre inclus, à 5 heures et 19 heures 30 pour les
de arbeiders die betrokken worden bij de levering ouvriers préposés à la livraison des matériaux de
van de bouwmaterialen. Deze regeling kan echter construction. Ce régime ne peut cependant être
maar ingaan indien de werkgever daaromtrent een appliqué que si l'employeur en a introduit la
aanvraag heeft ingediend bij het Paritair Comité demande auprès de la Commission paritaire de la
voor het Bouwbedrijf. Construction.
Hoofdstuk 9 - Slotbepalingen Chapitre 9 - Dispositions finales
```

