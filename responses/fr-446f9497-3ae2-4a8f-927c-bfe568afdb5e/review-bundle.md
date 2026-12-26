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
  "seconds": 13.6,
  "detail": "run by the remote factory executor at 3d160566c4c3407e3b12db3596947ba60d385f72"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 8.5,
  "detail": "run by the remote factory executor at 3d160566c4c3407e3b12db3596947ba60d385f72"
 }
]
```

## lk-b7ab3df9-84d2-48a5-b79d-0a1934cc001c

- inputSha256: `f4289941cf80ccbae503ebca2aecc033e3fc1ea90a67525db359c6297c66c340`
- dependencyDigests: `{}`
- passages: eu-tachograph-regulation-165-2014/p-5dd9dcbd9d05f24e844b3013 (context), eu-tachograph-regulation-165-2014/p-d381903e3d2e080597308407 (cited), eu-tachograph-regulation-165-2014/p-df90a8facb09d087c9dd5b32 (context), eu-tachograph-regulation-165-2014/p-506532382832644847f0cab1 (context), eu-tachograph-regulation-165-2014/p-b980b2e0a5d6cbeb78ffe389 (cited), eu-tachograph-regulation-165-2014/p-a926786f8325bec131cafe8b (context), eu-driving-times-regulation-561-2006/p-e60dff5f537b72c9c446f65b (context), eu-driving-times-regulation-561-2006/p-aad2f7fedae942cb597b69da (cited), eu-driving-times-regulation-561-2006/p-f9c0a2e986dd59ee5e9ad13e (context), eu-driving-times-regulation-561-2006/p-6569e28506651d81ff2aa429 (cited), eu-driving-times-regulation-561-2006/p-37b581470751bfb978f8e885 (cited), eu-driving-times-regulation-561-2006/p-5037a783b310e8cc0e78f73a (context), tachograph-royal-decree-2016/p-9707d77d8f34b88c93edfeff (context), tachograph-royal-decree-2016/p-d0077e18884318120fe35c05 (cited), tachograph-royal-decree-2016/p-b005550f4c13ca90ae565374 (context), tachograph-royal-decree-2016/p-6316fc95ea0abb21d980d630 (context), tachograph-royal-decree-2016/p-75afb259de943532efa038d0 (cited), tachograph-royal-decree-2016/p-c229ad25139764327c724ff8 (cited), tachograph-royal-decree-2016/p-3d3da42ac9bc06e3f5ed5c40 (context), eu-tachograph-regulation-165-2014/p-ead12ac5d76b15863689d31b (context), eu-tachograph-regulation-165-2014/p-667c3011a2b3a46e4605904e (cited), eu-tachograph-regulation-165-2014/p-6aabadef603f58ecdcb8b14c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b7ab3df9-84d2-48a5-b79d-0a1934cc001c","kind":"obligation","title":"Multi-driver digital tachograph card placement","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-d381903e3d2e080597308407","quote":"Indien het voertuig dat met een digitale tachograaf is uitgerust, door meer dan één bestuurder wordt bemand, zorgt elke bestuurder ervoor dat zijn bestuurderskaart in de juiste lezer in de tachograaf is ingebracht."},{"id":"e2","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-b980b2e0a5d6cbeb78ffe389","quote":"De tachografen worden geïnstalleerd en gebruikt in voertuigen, bestemd voor het vervoer van personen of goederen over de weg, die in een lidstaat zijn ingeschreven en waarop Verordening (EG) nr. 561/2006 van toepassing is."},{"id":"e3","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-aad2f7fedae942cb597b69da","quote":"van goederen waarbij de toegestane maximummassa van de voertuigen, dat van de aanhangwagens of opleggers inbegrepen, meer dan 3,5 ton bedraagt; of"},{"id":"e4","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-aad2f7fedae942cb597b69da","quote":"met ingang van 1 juli 2026, van goederen in het internationale vervoer of bij cabotage, waarbij de toegestane maximummassa van het voertuig, dat van aanhangwagens of opleggers inbegrepen, meer dan 2,5 ton bedraagt, of"},{"id":"e5","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-aad2f7fedae942cb597b69da","quote":"van personen door voertuigen die zijn gebouwd of permanent zijn toegerust om meer dan negen personen, de bestuurder daaronder begrepen, te kunnen vervoeren en die daartoe zijn bestemd."},{"id":"e6","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-aad2f7fedae942cb597b69da","quote":"uitsluitend binnen de Gemeenschap; of"},{"id":"e7","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-aad2f7fedae942cb597b69da","quote":"tussen de Gemeenschap, Zwitserland en de landen die partij zijn bij de Overeenkomst betreffende de Europese Economische Ruimte."},{"id":"e8","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-6569e28506651d81ff2aa429","quote":"Deze verordening is niet van toepassing op wegvervoer door:"},{"id":"e9","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-6569e28506651d81ff2aa429","quote":"voertuigen of een samenstel van voertuigen met een toegestane maximummassa van niet meer dan 7,5 ton die gebruikt worden voor:"},{"id":"e10","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-6569e28506651d81ff2aa429","quote":"het vervoer van materiaal, uitrusting of machines die de bestuurder nodig heeft voor de uitoefening van zijn beroep, of"},{"id":"e11","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-6569e28506651d81ff2aa429","quote":"voor het leveren van goederen die op ambachtelijke wijze zijn vervaardigd,"},{"id":"e12","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-6569e28506651d81ff2aa429","quote":"en die enkel binnen een straal van 100 km rond de vestigingsplaats van de onderneming worden geleverd en op voorwaarde dat het besturen van het voertuig niet de hoofdactiviteit van de bestuurder is en waarbij het vervoer niet voor rekening van derden gebeurt;"},{"id":"e13","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-37b581470751bfb978f8e885","quote":"voertuigen of een combinatie van voertuigen die worden gebruikt voor niet-commercieel goederenvervoer en waarvan de toegestane maximummassa niet meer dan 7,5 ton bedraagt;"},{"id":"e14","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-37b581470751bfb978f8e885","quote":"voertuigen met een toegestane maximummassa, dat van aanhangwagens of opleggers inbegrepen, van meer dan 2,5 ton maar niet meer dan 3,5 ton, die worden gebruikt voor het vervoer van goederen, indien het vervoer niet wordt verzorgd voor rekening van derden, maar voor rekening van de onderneming of de bestuurder, en het besturen van het voertuig niet de hoofdactiviteit is van de persoon die het voertuig bestuur;"},{"id":"e15","sourceId":"tachograph-royal-decree-2016","passageId":"p-d0077e18884318120fe35c05","quote":"Art. 3. De tachograaf moet niet geïnstalleerd zijn of moet, wanneer deze geïnstalleerd is, niet gebruikt worden in :\n- voertuigen die geen wegvervoer verrichten in de zin van artikel 2 van Verordening 561/2006;\n- voertuigen bedoeld in artikel 3 van Verordening 561/2006;\n- voertuigen bedoeld in artikel 40;\n- voertuigen bedoeld in artikel 2, lid 2 van de AETR."},{"id":"e16","sourceId":"tachograph-royal-decree-2016","passageId":"p-75afb259de943532efa038d0","quote":"f) voertuigen die worden gebruikt in verband met de rioleringsdienst, diensten ter bescherming tegen overstromingen, diensten met betrekking tot de water-, gas- of elektriciteitsvoorziening, het onderhoud van en het toezicht op wegen, de huis-aan-huisophaling en verwijdering van huishoudelijk afval, diensten van telegrafie en telefonie, radio- en televisie-uitzendingen, evenals voor de opsporing van zend- of ontvangstapparatuur voor radio en televisie;"},{"id":"e17","sourceId":"tachograph-royal-decree-2016","passageId":"p-75afb259de943532efa038d0","quote":"Art. 40.De artikelen 5 tot 9 van Verordening 561/2006 [1 en de artikelen 3 tot en met 6 van bijlage Road-1, deel B, afdeling 2 van de Handels- en Samenwerkingsovereenkomst tussen de Europese Unie en de Europese Gemeenschap voor Atoomenergie, enerzijds, en het Verenigd Koninkrijk van Groot-Brittannië en Noord-Ierland, anderzijds, gedaan te Brussel en Londen op 30 december 2020]1 zijn niet van toepassing op het vervoer dat wordt verricht met :"},{"id":"e18","sourceId":"tachograph-royal-decree-2016","passageId":"p-c229ad25139764327c724ff8","quote":"(2)<KB 2025-03-07/02, art. 1, 005; Inwerkingtreding : 19-03-2025>"},{"id":"e19","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-b980b2e0a5d6cbeb78ffe389","quote":"De lidstaten mogen de in artikel 13, leden 1 en 3, van Verordening (EG) nr. 561/2006 bedoelde voertuigen van de toepassing van deze verordening vrijstellen."},{"id":"e20","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-667c3011a2b3a46e4605904e","quote":"De artikelen 24, 34 en 45 zijn van toepassing met ingang van 2 maart 2015."}],"actor":{"text":"Each driver in a multi-manned vehicle equipped with a digital tachograph","evidenceIds":["e1"]},"action":{"text":"Ensure their driver card is inserted into the correct tachograph reader.","evidenceIds":["e1"]},"conditions":[{"text":"Scope (Art. 3(1)): the vehicle is registered in a Member State, is intended for road transport of persons or goods, and Regulation (EC) No 561/2006 applies. That is the case (its Art. 2) for goods transport where the maximum permissible mass of the vehicles, including any trailer or semi-trailer, is more than 3.5 tonnes; from 1 July 2026 also for goods in international transport or cabotage above 2.5 tonnes; and for passenger transport by vehicles built or permanently fitted to carry more than nine persons including the driver, and intended for that. The transport takes place only within the EU, or between the EU, Switzerland and the EEA countries.","evidenceIds":["e2","e3","e4","e5","e6","e7"]}],"exceptions":[{"text":"Regulation (EC) No 561/2006, and so the tachograph duty, does not apply to the transport listed in its Art. 3. Examples: point (aa), vehicles or combinations of not more than 7.5 tonnes used to carry materials, equipment or machinery that the driver needs for their work, or to deliver goods produced on a craft basis, only within a radius of 100 km from the base of the undertaking, if driving is not the driver's main activity and the transport is not for third parties; point (h), non-commercial goods transport with vehicles or combinations of not more than 7.5 tonnes; point (ha), own-account goods transport above 2.5 but not above 3.5 tonnes, trailers included, if driving is not the main activity of the person who drives. The other points are not restated.","evidenceIds":["e8","e9","e10","e11","e12","e13","e14","e2"]},{"text":"Belgium (Royal Decree of 17 October 2016, Art. 3): a tachograph need not be installed or, if installed, need not be used in vehicles that do no road transport within Art. 2 of Regulation 561/2006, in vehicles of its Art. 3, in vehicles listed in Art. 40 of the decree, and in vehicles of Art. 2(2) of the AETR. Art. 40 has its own limits per point; point (f), for example, covers vehicles used for sewerage, flood protection, water, gas or electricity services and road maintenance and inspection.","evidenceIds":["e15","e19","e17","e16"]}],"limitations":["Read in the archived Dutch consolidation of Regulation (EU) No 165/2014 of 31 December 2024, which is not the authentic text; later amendments are not archived and were not read. The English wording is a translation.","Transport partly outside the EU, Switzerland and the EEA can fall under the AETR instead, and goods journeys between the EU and the United Kingdom under Annex 31 of the EU-UK Trade and Cooperation Agreement; see lk-d1b3c72e-e17b-4a6c-9d32-f8b2a1c90003 and lk-776769e8-ddec-4564-8eed-fd960f1ef36c. Their tachograph rules are not stated here.","Research proposition, not validated. Empty arrays do not establish absence of other conditions or exceptions.","LR7 improvement 2026-12-26: scope and exemptions added; dated."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-01","evidenceIds":["e4","e20","e18"],"note":"Latest start among the parts of the record: Art. 2(1)(aa) of Regulation (EC) No 561/2006 adds goods vehicles above 2.5 tonnes in international transport or cabotage from 1 July 2026. For the other transport the rule applied earlier: Art. 34(4) is original text and applied from 2 March 2015 (Art. 48). Art. 40 of the Belgian decree was last amended from 19 March 2025."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived text shows no end date; changes after the consolidation of 31 December 2024 not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-b7ab3df9-84d2-48a5-b79d-0a1934cc001d

- inputSha256: `0fd842525dc797f110d820b701afba7c989324070dc12ac1bbfaef5159a59d64`
- dependencyDigests: `{}`
- passages: eu-tachograph-regulation-165-2014/p-5dd9dcbd9d05f24e844b3013 (context), eu-tachograph-regulation-165-2014/p-d381903e3d2e080597308407 (cited), eu-tachograph-regulation-165-2014/p-df90a8facb09d087c9dd5b32 (context), eu-tachograph-regulation-165-2014/p-506532382832644847f0cab1 (context), eu-tachograph-regulation-165-2014/p-b980b2e0a5d6cbeb78ffe389 (cited), eu-tachograph-regulation-165-2014/p-a926786f8325bec131cafe8b (context), eu-driving-times-regulation-561-2006/p-e60dff5f537b72c9c446f65b (context), eu-driving-times-regulation-561-2006/p-aad2f7fedae942cb597b69da (cited), eu-driving-times-regulation-561-2006/p-f9c0a2e986dd59ee5e9ad13e (context), eu-driving-times-regulation-561-2006/p-6569e28506651d81ff2aa429 (cited), eu-driving-times-regulation-561-2006/p-37b581470751bfb978f8e885 (cited), eu-driving-times-regulation-561-2006/p-5037a783b310e8cc0e78f73a (context), tachograph-royal-decree-2016/p-9707d77d8f34b88c93edfeff (context), tachograph-royal-decree-2016/p-d0077e18884318120fe35c05 (cited), tachograph-royal-decree-2016/p-b005550f4c13ca90ae565374 (context), tachograph-royal-decree-2016/p-6316fc95ea0abb21d980d630 (context), tachograph-royal-decree-2016/p-75afb259de943532efa038d0 (cited), tachograph-royal-decree-2016/p-c229ad25139764327c724ff8 (cited), tachograph-royal-decree-2016/p-3d3da42ac9bc06e3f5ed5c40 (context), eu-tachograph-regulation-165-2014/p-ead12ac5d76b15863689d31b (context), eu-tachograph-regulation-165-2014/p-667c3011a2b3a46e4605904e (cited), eu-tachograph-regulation-165-2014/p-6aabadef603f58ecdcb8b14c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b7ab3df9-84d2-48a5-b79d-0a1934cc001d","kind":"obligation","title":"Multi-driver analogue record sheet allocation","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-d381903e3d2e080597308407","quote":"Indien het voertuig dat met een analoge tachograaf is uitgerust, door meer dan één bestuurder wordt bemand, brengen de bestuurders op de registratiebladen de nodige wijzigingen aan zodat de relevante gegevens worden geregistreerd op het blad van de bestuurder die daadwerkelijk het voertuig bestuurt."},{"id":"e2","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-b980b2e0a5d6cbeb78ffe389","quote":"De tachografen worden geïnstalleerd en gebruikt in voertuigen, bestemd voor het vervoer van personen of goederen over de weg, die in een lidstaat zijn ingeschreven en waarop Verordening (EG) nr. 561/2006 van toepassing is."},{"id":"e3","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-aad2f7fedae942cb597b69da","quote":"van goederen waarbij de toegestane maximummassa van de voertuigen, dat van de aanhangwagens of opleggers inbegrepen, meer dan 3,5 ton bedraagt; of"},{"id":"e4","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-aad2f7fedae942cb597b69da","quote":"met ingang van 1 juli 2026, van goederen in het internationale vervoer of bij cabotage, waarbij de toegestane maximummassa van het voertuig, dat van aanhangwagens of opleggers inbegrepen, meer dan 2,5 ton bedraagt, of"},{"id":"e5","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-aad2f7fedae942cb597b69da","quote":"van personen door voertuigen die zijn gebouwd of permanent zijn toegerust om meer dan negen personen, de bestuurder daaronder begrepen, te kunnen vervoeren en die daartoe zijn bestemd."},{"id":"e6","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-aad2f7fedae942cb597b69da","quote":"uitsluitend binnen de Gemeenschap; of"},{"id":"e7","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-aad2f7fedae942cb597b69da","quote":"tussen de Gemeenschap, Zwitserland en de landen die partij zijn bij de Overeenkomst betreffende de Europese Economische Ruimte."},{"id":"e8","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-6569e28506651d81ff2aa429","quote":"Deze verordening is niet van toepassing op wegvervoer door:"},{"id":"e9","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-6569e28506651d81ff2aa429","quote":"voertuigen of een samenstel van voertuigen met een toegestane maximummassa van niet meer dan 7,5 ton die gebruikt worden voor:"},{"id":"e10","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-6569e28506651d81ff2aa429","quote":"het vervoer van materiaal, uitrusting of machines die de bestuurder nodig heeft voor de uitoefening van zijn beroep, of"},{"id":"e11","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-6569e28506651d81ff2aa429","quote":"voor het leveren van goederen die op ambachtelijke wijze zijn vervaardigd,"},{"id":"e12","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-6569e28506651d81ff2aa429","quote":"en die enkel binnen een straal van 100 km rond de vestigingsplaats van de onderneming worden geleverd en op voorwaarde dat het besturen van het voertuig niet de hoofdactiviteit van de bestuurder is en waarbij het vervoer niet voor rekening van derden gebeurt;"},{"id":"e13","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-37b581470751bfb978f8e885","quote":"voertuigen of een combinatie van voertuigen die worden gebruikt voor niet-commercieel goederenvervoer en waarvan de toegestane maximummassa niet meer dan 7,5 ton bedraagt;"},{"id":"e14","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-37b581470751bfb978f8e885","quote":"voertuigen met een toegestane maximummassa, dat van aanhangwagens of opleggers inbegrepen, van meer dan 2,5 ton maar niet meer dan 3,5 ton, die worden gebruikt voor het vervoer van goederen, indien het vervoer niet wordt verzorgd voor rekening van derden, maar voor rekening van de onderneming of de bestuurder, en het besturen van het voertuig niet de hoofdactiviteit is van de persoon die het voertuig bestuur;"},{"id":"e15","sourceId":"tachograph-royal-decree-2016","passageId":"p-d0077e18884318120fe35c05","quote":"Art. 3. De tachograaf moet niet geïnstalleerd zijn of moet, wanneer deze geïnstalleerd is, niet gebruikt worden in :\n- voertuigen die geen wegvervoer verrichten in de zin van artikel 2 van Verordening 561/2006;\n- voertuigen bedoeld in artikel 3 van Verordening 561/2006;\n- voertuigen bedoeld in artikel 40;\n- voertuigen bedoeld in artikel 2, lid 2 van de AETR."},{"id":"e16","sourceId":"tachograph-royal-decree-2016","passageId":"p-75afb259de943532efa038d0","quote":"f) voertuigen die worden gebruikt in verband met de rioleringsdienst, diensten ter bescherming tegen overstromingen, diensten met betrekking tot de water-, gas- of elektriciteitsvoorziening, het onderhoud van en het toezicht op wegen, de huis-aan-huisophaling en verwijdering van huishoudelijk afval, diensten van telegrafie en telefonie, radio- en televisie-uitzendingen, evenals voor de opsporing van zend- of ontvangstapparatuur voor radio en televisie;"},{"id":"e17","sourceId":"tachograph-royal-decree-2016","passageId":"p-75afb259de943532efa038d0","quote":"Art. 40.De artikelen 5 tot 9 van Verordening 561/2006 [1 en de artikelen 3 tot en met 6 van bijlage Road-1, deel B, afdeling 2 van de Handels- en Samenwerkingsovereenkomst tussen de Europese Unie en de Europese Gemeenschap voor Atoomenergie, enerzijds, en het Verenigd Koninkrijk van Groot-Brittannië en Noord-Ierland, anderzijds, gedaan te Brussel en Londen op 30 december 2020]1 zijn niet van toepassing op het vervoer dat wordt verricht met :"},{"id":"e18","sourceId":"tachograph-royal-decree-2016","passageId":"p-c229ad25139764327c724ff8","quote":"(2)<KB 2025-03-07/02, art. 1, 005; Inwerkingtreding : 19-03-2025>"},{"id":"e19","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-b980b2e0a5d6cbeb78ffe389","quote":"De lidstaten mogen de in artikel 13, leden 1 en 3, van Verordening (EG) nr. 561/2006 bedoelde voertuigen van de toepassing van deze verordening vrijstellen."},{"id":"e20","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-667c3011a2b3a46e4605904e","quote":"De artikelen 24, 34 en 45 zijn van toepassing met ingang van 2 maart 2015."}],"actor":{"text":"Drivers in a multi-manned vehicle equipped with an analogue tachograph","evidenceIds":["e1"]},"action":{"text":"Make necessary changes to sheets so relevant data are recorded on the sheet of the driver actually driving.","evidenceIds":["e1"]},"conditions":[{"text":"Scope (Art. 3(1)): the vehicle is registered in a Member State, is intended for road transport of persons or goods, and Regulation (EC) No 561/2006 applies. That is the case (its Art. 2) for goods transport where the maximum permissible mass of the vehicles, including any trailer or semi-trailer, is more than 3.5 tonnes; from 1 July 2026 also for goods in international transport or cabotage above 2.5 tonnes; and for passenger transport by vehicles built or permanently fitted to carry more than nine persons including the driver, and intended for that. The transport takes place only within the EU, or between the EU, Switzerland and the EEA countries.","evidenceIds":["e2","e3","e4","e5","e6","e7"]}],"exceptions":[{"text":"Regulation (EC) No 561/2006, and so the tachograph duty, does not apply to the transport listed in its Art. 3. Examples: point (aa), vehicles or combinations of not more than 7.5 tonnes used to carry materials, equipment or machinery that the driver needs for their work, or to deliver goods produced on a craft basis, only within a radius of 100 km from the base of the undertaking, if driving is not the driver's main activity and the transport is not for third parties; point (h), non-commercial goods transport with vehicles or combinations of not more than 7.5 tonnes; point (ha), own-account goods transport above 2.5 but not above 3.5 tonnes, trailers included, if driving is not the main activity of the person who drives. The other points are not restated.","evidenceIds":["e8","e9","e10","e11","e12","e13","e14","e2"]},{"text":"Belgium (Royal Decree of 17 October 2016, Art. 3): a tachograph need not be installed or, if installed, need not be used in vehicles that do no road transport within Art. 2 of Regulation 561/2006, in vehicles of its Art. 3, in vehicles listed in Art. 40 of the decree, and in vehicles of Art. 2(2) of the AETR. Art. 40 has its own limits per point; point (f), for example, covers vehicles used for sewerage, flood protection, water, gas or electricity services and road maintenance and inspection.","evidenceIds":["e15","e19","e17","e16"]}],"limitations":["Read in the archived Dutch consolidation of Regulation (EU) No 165/2014 of 31 December 2024, which is not the authentic text; later amendments are not archived and were not read. The English wording is a translation.","Transport partly outside the EU, Switzerland and the EEA can fall under the AETR instead, and goods journeys between the EU and the United Kingdom under Annex 31 of the EU-UK Trade and Cooperation Agreement; see lk-d1b3c72e-e17b-4a6c-9d32-f8b2a1c90003 and lk-776769e8-ddec-4564-8eed-fd960f1ef36c. Their tachograph rules are not stated here.","Research proposition, not validated. Empty arrays do not establish absence of other conditions or exceptions.","LR7 improvement 2026-12-26: scope and exemptions added; dated."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-01","evidenceIds":["e4","e20","e18"],"note":"Latest start among the parts of the record: Art. 2(1)(aa) of Regulation (EC) No 561/2006 adds goods vehicles above 2.5 tonnes in international transport or cabotage from 1 July 2026. For the other transport the rule applied earlier: Art. 34(4) is original text and applied from 2 March 2015 (Art. 48). Art. 40 of the Belgian decree was last amended from 19 March 2025."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived text shows no end date; changes after the consolidation of 31 December 2024 not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-be9bc141-2892-4625-8d3e-d017e040d40e

- inputSha256: `d2b72e410b18db39b202ca696d837685bbe75e50f81cbd959b489472cabe3b89`
- dependencyDigests: `{}`
- passages: flemish-exceptional-transport-road-protection-decree-2013/p-5735a62f2d011337dc9263ea (context), flemish-exceptional-transport-road-protection-decree-2013/p-22a16a19c987c1fa0c7b6c80 (cited), flemish-exceptional-transport-road-protection-decree-2013/p-8f82ff2c749227bbb7adc4ae (context)

```json
{"schemaVersion":"1.2.0","id":"lk-be9bc141-2892-4625-8d3e-d017e040d40e","kind":"exception","title":"Flemish decree of 20 December 2013 on exceptional transport, art. 13: an exceptional transport may leave the imposed route over at most 5 km as the crow flies between the actual start point or end point and the route, or over at most 5 km in total for force majeure or an unforeseeable obstacle blocking passage for at least six hours, provided axle loads stay within 7.5 t per metre per axle group and 12 t per axle (a group of exactly two axles at least 1.34 m apart may carry 12 t on each axle), no structures with an opening over 4.5 m or length over 5 m are crossed, prohibition signs are respected, speed is at most 30 km/h, the route is reconnoitred with a written or graphic description, the vehicle is alone on visible structures and all permit conditions are kept","jurisdiction":"BE-VLG","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-22a16a19c987c1fa0c7b6c80","quote":"over een afstand van maximaal vijf kilometer in vogelvlucht tussen het werkelijke vertrekpunt en de opgelegde reisweg;"},{"id":"e2","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-22a16a19c987c1fa0c7b6c80","quote":"over een totale afstand van maximaal vijf kilometer via andere wegen in geval van overmacht of van een hindernis die niet te voorzien is bij de verkenning en die de doorgang van het uitzonderlijk vervoer onmogelijk maakt gedurende een periode van minimaal zes uur."},{"id":"e3","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-22a16a19c987c1fa0c7b6c80","quote":"de aslasten blijven beperkt tot 7,5 ton per meter per asgroep en de aslasten per as bedragen niet meer dan 12 ton."},{"id":"e4","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-22a16a19c987c1fa0c7b6c80","quote":"er worden geen kunstwerken overreden met een opening van meer dan 4,5 meter of waarvan de totale lengte meer dan 5 meter bedraagt;"},{"id":"e5","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-22a16a19c987c1fa0c7b6c80","quote":"de maximale snelheid van het transport bedraagt 30 km per uur over het hele traject als afgeweken wordt van de opgelegde reisweg;\n5"},{"id":"e6","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-22a16a19c987c1fa0c7b6c80","quote":"het traject wordt vooraf verkend en er wordt een schriftelijke of grafische wegbeschrijving opgemaakt;"},{"id":"e7","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-22a16a19c987c1fa0c7b6c80","quote":"ook op de afwijkende reisweg worden alle vergunningsvoorwaarden nageleefd. Eisen in de vergunning die strenger zijn dan de eisen, vermeld in dit artikel, blijven onverminderd gelden."},{"id":"e8","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-22a16a19c987c1fa0c7b6c80","quote":"over een afstand van maximaal vijf kilometer in vogelvlucht tussen de opgelegde reisweg en het werkelijke eindpunt;"},{"id":"e9","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-22a16a19c987c1fa0c7b6c80","quote":"verbodstekens betreffende onder meer maximale massa, maximale hoogte en maximale breedte worden gerespecteerd;"},{"id":"e10","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-22a16a19c987c1fa0c7b6c80","quote":"het uitzonderlijk voertuig bevindt zich op de zichtbare kunstwerken zonder andere voertuigen;"},{"id":"e11","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-22a16a19c987c1fa0c7b6c80","quote":"Een asgroep is een groep assen die minder dan 1,8 meter uit elkaar staan. In een asgroep die bestaat uit precies twee assen die minimaal 1,34 meter uit elkaar staan, mag elk van die assen echter een last hebben van maximaal 12 ton. Een individuele as mag een aslast hebben van maximaal 12 ton."},{"id":"e12","sourceId":"flemish-exceptional-transport-road-protection-decree-2013","passageId":"p-22a16a19c987c1fa0c7b6c80","quote":"De last van een asgroep wordt als volgt berekend : voor alle assen uit de groep wordt de verhouding gemaakt tussen de grootste aslast in ton per kleinste tussenafstand en de volgende as in meter. Uit al die waarden wordt de grootste waarde genomen. Die waarde moet kleiner zijn dan 7,5 ton per meter;"}],"actor":{"text":"User and driver of an exceptional transport with an imposed route.","evidenceIds":["e1"]},"action":{"text":"Deviate from the imposed route only within the listed limits and conditions.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10"]},"conditions":[{"text":"Axle loads, structures, prohibition signs, 30 km/h, reconnaissance with a written or graphic route description, the vehicle alone on visible structures, permit conditions.","evidenceIds":["e3","e4","e5","e6","e7","e9","e10"]},{"text":"An axle group is a group of axles less than 1.8 m apart. Its load is the highest ratio, over the axles of the group, of axle load in tonnes to axle spacing in metres; that value must be below 7.5 t per metre.","evidenceIds":["e11","e12"]}],"exceptions":[{"text":"In a group of exactly two axles that are at least 1.34 m apart, each axle may carry up to 12 t, even where that exceeds 7.5 t per metre. A single axle may also carry up to 12 t.","evidenceIds":["e11"]}],"quantities":[{"text":"5 km; 6 hours; 7.5 t/m; 12 t; 4.5 m; 5 m; 30 km/h.","evidenceIds":["e1","e2","e3","e4","e5","e8"]},{"text":"Axle group: axles less than 1.8 m apart. Two-axle group with 12 t per axle: at least 1.34 m apart.","evidenceIds":["e11"]}],"limitations":["Archived Justel consolidation of the Flemish government decree of 20 December 2013 (SHA-256 4817eaa3…), text updated to 8 December 2020; the header states entry into force as 'onbepaald' (art. 14 links it to the enforcement decree on special road transport). Whether and since when each article applies, and later amendments, were not verified.","Typical construction use: reaching a site that lies off the imposed route. Flie cannot verify axle loads or structures.","LR7 improvement 2026-12-26: the exception for two-axle groups and the definition and calculation of an axle group (art. 13, § 2, 1°) were missing and are added. The start date is still not recorded: the decree to which art. 14 ties it is not archived.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-c8e4a5d2-8b19-4f37-9ca0-6e32f7b815d4

- inputSha256: `bce7fe888dbddbdd91501a9ddff022b8251d3c385851fe4c4e98d07fb6bc6d6f`
- dependencyDigests: `{}`
- passages: eu-tachograph-regulation-165-2014/p-5dd9dcbd9d05f24e844b3013 (context), eu-tachograph-regulation-165-2014/p-d381903e3d2e080597308407 (cited), eu-tachograph-regulation-165-2014/p-df90a8facb09d087c9dd5b32 (context), eu-tachograph-regulation-165-2014/p-506532382832644847f0cab1 (context), eu-tachograph-regulation-165-2014/p-b980b2e0a5d6cbeb78ffe389 (cited), eu-tachograph-regulation-165-2014/p-a926786f8325bec131cafe8b (context), eu-driving-times-regulation-561-2006/p-e60dff5f537b72c9c446f65b (context), eu-driving-times-regulation-561-2006/p-aad2f7fedae942cb597b69da (cited), eu-driving-times-regulation-561-2006/p-f9c0a2e986dd59ee5e9ad13e (context), eu-driving-times-regulation-561-2006/p-6569e28506651d81ff2aa429 (cited), eu-driving-times-regulation-561-2006/p-37b581470751bfb978f8e885 (cited), eu-driving-times-regulation-561-2006/p-5037a783b310e8cc0e78f73a (context), tachograph-royal-decree-2016/p-9707d77d8f34b88c93edfeff (context), tachograph-royal-decree-2016/p-d0077e18884318120fe35c05 (cited), tachograph-royal-decree-2016/p-b005550f4c13ca90ae565374 (context), tachograph-royal-decree-2016/p-6316fc95ea0abb21d980d630 (context), tachograph-royal-decree-2016/p-75afb259de943532efa038d0 (cited), tachograph-royal-decree-2016/p-c229ad25139764327c724ff8 (cited), tachograph-royal-decree-2016/p-3d3da42ac9bc06e3f5ed5c40 (context), eu-tachograph-regulation-165-2014/p-ead12ac5d76b15863689d31b (context), eu-tachograph-regulation-165-2014/p-667c3011a2b3a46e4605904e (cited), eu-tachograph-regulation-165-2014/p-6aabadef603f58ecdcb8b14c (context), eu-tachograph-regulation-165-2014/p-25f7eafceac9b6d7f8e22de2 (cited), eu-tachograph-regulation-165-2014/p-6eb37227a242840f9c76421a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c8e4a5d2-8b19-4f37-9ca0-6e32f7b815d4","kind":"obligation","title":"Daily use of driver cards or recording sheets","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-d381903e3d2e080597308407","quote":"Voor iedere dag dat hij rijdt, vanaf het tijdstip waarop hij het voertuig overneemt, gebruikt de bestuurder registratiebladen of bestuurderskaarten."},{"id":"e2","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-d381903e3d2e080597308407","quote":"Het registratieblad of de bestuurderskaart wordt niet vóór het einde van de dagelijkse werktijd uit het apparaat genomen, tenzij dit anderszins is toegestaan of noodzakelijk is om na een grensoverschrijding het landsymbool in te voeren."},{"id":"e3","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-d381903e3d2e080597308407","quote":"Het registratieblad of de bestuurderskaart mag niet worden gebruikt voor een langere periode dan die waarvoor het blad of de kaart bestemd is."},{"id":"e4","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-b980b2e0a5d6cbeb78ffe389","quote":"De tachografen worden geïnstalleerd en gebruikt in voertuigen, bestemd voor het vervoer van personen of goederen over de weg, die in een lidstaat zijn ingeschreven en waarop Verordening (EG) nr. 561/2006 van toepassing is."},{"id":"e5","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-aad2f7fedae942cb597b69da","quote":"van goederen waarbij de toegestane maximummassa van de voertuigen, dat van de aanhangwagens of opleggers inbegrepen, meer dan 3,5 ton bedraagt; of"},{"id":"e6","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-aad2f7fedae942cb597b69da","quote":"met ingang van 1 juli 2026, van goederen in het internationale vervoer of bij cabotage, waarbij de toegestane maximummassa van het voertuig, dat van aanhangwagens of opleggers inbegrepen, meer dan 2,5 ton bedraagt, of"},{"id":"e7","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-aad2f7fedae942cb597b69da","quote":"van personen door voertuigen die zijn gebouwd of permanent zijn toegerust om meer dan negen personen, de bestuurder daaronder begrepen, te kunnen vervoeren en die daartoe zijn bestemd."},{"id":"e8","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-aad2f7fedae942cb597b69da","quote":"uitsluitend binnen de Gemeenschap; of"},{"id":"e9","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-aad2f7fedae942cb597b69da","quote":"tussen de Gemeenschap, Zwitserland en de landen die partij zijn bij de Overeenkomst betreffende de Europese Economische Ruimte."},{"id":"e10","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-6569e28506651d81ff2aa429","quote":"Deze verordening is niet van toepassing op wegvervoer door:"},{"id":"e11","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-6569e28506651d81ff2aa429","quote":"voertuigen of een samenstel van voertuigen met een toegestane maximummassa van niet meer dan 7,5 ton die gebruikt worden voor:"},{"id":"e12","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-6569e28506651d81ff2aa429","quote":"het vervoer van materiaal, uitrusting of machines die de bestuurder nodig heeft voor de uitoefening van zijn beroep, of"},{"id":"e13","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-6569e28506651d81ff2aa429","quote":"voor het leveren van goederen die op ambachtelijke wijze zijn vervaardigd,"},{"id":"e14","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-6569e28506651d81ff2aa429","quote":"en die enkel binnen een straal van 100 km rond de vestigingsplaats van de onderneming worden geleverd en op voorwaarde dat het besturen van het voertuig niet de hoofdactiviteit van de bestuurder is en waarbij het vervoer niet voor rekening van derden gebeurt;"},{"id":"e15","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-37b581470751bfb978f8e885","quote":"voertuigen of een combinatie van voertuigen die worden gebruikt voor niet-commercieel goederenvervoer en waarvan de toegestane maximummassa niet meer dan 7,5 ton bedraagt;"},{"id":"e16","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-37b581470751bfb978f8e885","quote":"voertuigen met een toegestane maximummassa, dat van aanhangwagens of opleggers inbegrepen, van meer dan 2,5 ton maar niet meer dan 3,5 ton, die worden gebruikt voor het vervoer van goederen, indien het vervoer niet wordt verzorgd voor rekening van derden, maar voor rekening van de onderneming of de bestuurder, en het besturen van het voertuig niet de hoofdactiviteit is van de persoon die het voertuig bestuur;"},{"id":"e17","sourceId":"tachograph-royal-decree-2016","passageId":"p-d0077e18884318120fe35c05","quote":"Art. 3. De tachograaf moet niet geïnstalleerd zijn of moet, wanneer deze geïnstalleerd is, niet gebruikt worden in :\n- voertuigen die geen wegvervoer verrichten in de zin van artikel 2 van Verordening 561/2006;\n- voertuigen bedoeld in artikel 3 van Verordening 561/2006;\n- voertuigen bedoeld in artikel 40;\n- voertuigen bedoeld in artikel 2, lid 2 van de AETR."},{"id":"e18","sourceId":"tachograph-royal-decree-2016","passageId":"p-75afb259de943532efa038d0","quote":"f) voertuigen die worden gebruikt in verband met de rioleringsdienst, diensten ter bescherming tegen overstromingen, diensten met betrekking tot de water-, gas- of elektriciteitsvoorziening, het onderhoud van en het toezicht op wegen, de huis-aan-huisophaling en verwijdering van huishoudelijk afval, diensten van telegrafie en telefonie, radio- en televisie-uitzendingen, evenals voor de opsporing van zend- of ontvangstapparatuur voor radio en televisie;"},{"id":"e19","sourceId":"tachograph-royal-decree-2016","passageId":"p-75afb259de943532efa038d0","quote":"Art. 40.De artikelen 5 tot 9 van Verordening 561/2006 [1 en de artikelen 3 tot en met 6 van bijlage Road-1, deel B, afdeling 2 van de Handels- en Samenwerkingsovereenkomst tussen de Europese Unie en de Europese Gemeenschap voor Atoomenergie, enerzijds, en het Verenigd Koninkrijk van Groot-Brittannië en Noord-Ierland, anderzijds, gedaan te Brussel en Londen op 30 december 2020]1 zijn niet van toepassing op het vervoer dat wordt verricht met :"},{"id":"e20","sourceId":"tachograph-royal-decree-2016","passageId":"p-c229ad25139764327c724ff8","quote":"(2)<KB 2025-03-07/02, art. 1, 005; Inwerkingtreding : 19-03-2025>"},{"id":"e21","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-b980b2e0a5d6cbeb78ffe389","quote":"De lidstaten mogen de in artikel 13, leden 1 en 3, van Verordening (EG) nr. 561/2006 bedoelde voertuigen van de toepassing van deze verordening vrijstellen."},{"id":"e22","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-667c3011a2b3a46e4605904e","quote":"De artikelen 24, 34 en 45 zijn van toepassing met ingang van 2 maart 2015."},{"id":"e23","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-25f7eafceac9b6d7f8e22de2","quote":"02014R0165 — NL — 31.12.2024 — 003.001"}],"actor":{"text":"Drivers subject to tachograph rules","evidenceIds":["e1","e2"]},"action":{"text":"Use a record sheet or driver card on every day of driving, from the moment of taking over the vehicle; do not take it out of the tachograph before the end of the daily working period; and do not use it for longer than the period for which it is intended.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Scope (Art. 3(1)): the vehicle is registered in a Member State, is intended for road transport of persons or goods, and Regulation (EC) No 561/2006 applies. That is the case (its Art. 2) for goods transport where the maximum permissible mass of the vehicles, including any trailer or semi-trailer, is more than 3.5 tonnes; from 1 July 2026 also for goods in international transport or cabotage above 2.5 tonnes; and for passenger transport by vehicles built or permanently fitted to carry more than nine persons including the driver, and intended for that. The transport takes place only within the EU, or between the EU, Switzerland and the EEA countries.","evidenceIds":["e4","e5","e6","e7","e8","e9"]}],"exceptions":[{"text":"Early removal where otherwise permitted or necessary to enter country symbol after crossing a border.","evidenceIds":["e2"]},{"text":"Regulation (EC) No 561/2006, and so the tachograph duty, does not apply to the transport listed in its Art. 3. Examples: point (aa), vehicles or combinations of not more than 7.5 tonnes used to carry materials, equipment or machinery that the driver needs for their work, or to deliver goods produced on a craft basis, only within a radius of 100 km from the base of the undertaking, if driving is not the driver's main activity and the transport is not for third parties; point (h), non-commercial goods transport with vehicles or combinations of not more than 7.5 tonnes; point (ha), own-account goods transport above 2.5 but not above 3.5 tonnes, trailers included, if driving is not the main activity of the person who drives. The other points are not restated.","evidenceIds":["e10","e11","e12","e13","e14","e15","e16","e4"]},{"text":"Belgium (Royal Decree of 17 October 2016, Art. 3): a tachograph need not be installed or, if installed, need not be used in vehicles that do no road transport within Art. 2 of Regulation 561/2006, in vehicles of its Art. 3, in vehicles listed in Art. 40 of the decree, and in vehicles of Art. 2(2) of the AETR. Art. 40 has its own limits per point; point (f), for example, covers vehicles used for sewerage, flood protection, water, gas or electricity services and road maintenance and inspection.","evidenceIds":["e17","e21","e19","e18"]}],"timing":[{"text":"From taking over the vehicle each driving day until the end of daily working time.","evidenceIds":["e1","e2"]}],"limitations":["Read in the archived Dutch consolidation of Regulation (EU) No 165/2014 of 31 December 2024, which is not the authentic text; later amendments are not archived and were not read. The English wording is a translation.","Transport partly outside the EU, Switzerland and the EEA can fall under the AETR instead, and goods journeys between the EU and the United Kingdom under Annex 31 of the EU-UK Trade and Cooperation Agreement; see lk-d1b3c72e-e17b-4a6c-9d32-f8b2a1c90003 and lk-776769e8-ddec-4564-8eed-fd960f1ef36c. Their tachograph rules are not stated here.","Research proposition, not validated. Empty arrays do not establish absence of other conditions or exceptions.","LR7 improvement 2026-12-26: scope, exemptions and the two bans added; dated."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-01","evidenceIds":["e6","e23","e22","e20"],"note":"Latest start among the parts of the record: Art. 2(1)(aa) of Regulation (EC) No 561/2006 adds goods vehicles above 2.5 tonnes in international transport or cabotage from 1 July 2026. For the other transport the rule applied earlier: Art. 34(1) is marked as text of Regulation (EU) 2020/1054, so it applied in this wording by the consolidation of 31 December 2024 at the latest; the start clause of that regulation is not archived. Art. 40 of the Belgian decree was last amended from 19 March 2025."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived text shows no end date; changes after the consolidation of 31 December 2024 not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-d7b3e8c1-f549-4e0a-9c2b-8106d53a9ef4

- inputSha256: `7923eb46133b8628ab9d2b99361f974964023a775793b2de1b9f2bd3b3857d37`
- dependencyDigests: `{}`
- passages: eu-tachograph-regulation-165-2014/p-506532382832644847f0cab1 (context), eu-tachograph-regulation-165-2014/p-b980b2e0a5d6cbeb78ffe389 (cited), eu-tachograph-regulation-165-2014/p-a926786f8325bec131cafe8b (cited), eu-tachograph-regulation-165-2014/p-867b8a6f4df417b780a7e239 (context), eu-tachograph-regulation-165-2014/p-1bdee9ecbb511e02af69bfd2 (context), eu-tachograph-regulation-165-2014/p-94baddaa0727533b62f85bb8 (cited), eu-tachograph-regulation-165-2014/p-f8dd934d8f39f7ccd909d402 (context), eu-driving-times-regulation-561-2006/p-e60dff5f537b72c9c446f65b (context), eu-driving-times-regulation-561-2006/p-aad2f7fedae942cb597b69da (cited), eu-driving-times-regulation-561-2006/p-f9c0a2e986dd59ee5e9ad13e (context), eu-driving-times-regulation-561-2006/p-6569e28506651d81ff2aa429 (cited), eu-driving-times-regulation-561-2006/p-37b581470751bfb978f8e885 (cited), eu-driving-times-regulation-561-2006/p-5037a783b310e8cc0e78f73a (context), tachograph-royal-decree-2016/p-9707d77d8f34b88c93edfeff (context), tachograph-royal-decree-2016/p-d0077e18884318120fe35c05 (cited), tachograph-royal-decree-2016/p-b005550f4c13ca90ae565374 (context), tachograph-royal-decree-2016/p-6316fc95ea0abb21d980d630 (context), tachograph-royal-decree-2016/p-75afb259de943532efa038d0 (cited), tachograph-royal-decree-2016/p-c229ad25139764327c724ff8 (cited), tachograph-royal-decree-2016/p-3d3da42ac9bc06e3f5ed5c40 (context), eu-tachograph-regulation-165-2014/p-ead12ac5d76b15863689d31b (context), eu-tachograph-regulation-165-2014/p-667c3011a2b3a46e4605904e (cited), eu-tachograph-regulation-165-2014/p-6aabadef603f58ecdcb8b14c (context), eu-tachograph-regulation-165-2014/p-25f7eafceac9b6d7f8e22de2 (cited), eu-tachograph-regulation-165-2014/p-6eb37227a242840f9c76421a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d7b3e8c1-f549-4e0a-9c2b-8106d53a9ef4","kind":"obligation","title":"Scope of tachograph installation and use","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-b980b2e0a5d6cbeb78ffe389","quote":"De tachografen worden geïnstalleerd en gebruikt in voertuigen, bestemd voor het vervoer van personen of goederen over de weg, die in een lidstaat zijn ingeschreven en waarop Verordening (EG) nr. 561/2006 van toepassing is."},{"id":"e2","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-b980b2e0a5d6cbeb78ffe389","quote":"De lidstaten mogen de in artikel 13, leden 1 en 3, van Verordening (EG) nr. 561/2006 bedoelde voertuigen van de toepassing van deze verordening vrijstellen."},{"id":"e3","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-b980b2e0a5d6cbeb78ffe389","quote":"De lidstaten mogen voertuigen die bestemd zijn voor het overeenkomstig artikel 14, lid 1, van Verordening (EG) nr. 561/2006 bedoelde vervoer waarvoor een uitzondering is toegestaan, van de toepassing van deze verordening vrijstellen."},{"id":"e4","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-b980b2e0a5d6cbeb78ffe389","quote":"Uiterlijk drie jaar na het einde van het jaar van inwerkingtreding van de in artikel 11, tweede alinea, genoemde gedetailleerde bepalingen, worden de volgende categorieën voertuigen die in een andere lidstaat dan de lidstaat van inschrijving worden gebruikt, voorzien van een slimme tachograaf zoals bepaald in de artikelen 8, 9 en 10 van deze verordening:"},{"id":"e5","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-b980b2e0a5d6cbeb78ffe389","quote":"voertuigen uitgerust met een analoge tachograaf;"},{"id":"e6","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-b980b2e0a5d6cbeb78ffe389","quote":"voertuigen uitgerust met een digitale tachograaf die voldoet aan de specificaties van bijlage I B bij Verordening (EEG) nr. 3821/85, die tot en met 30 september 2011 van toepassing waren;"},{"id":"e7","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-b980b2e0a5d6cbeb78ffe389","quote":"voertuigen uitgerust met een digitale tachograaf die voldoet aan de specificaties van bijlage I B bij Verordening (EEG) nr. 3821/85, die sinds 1 oktober 2011 van toepassing zijn, en"},{"id":"e8","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-b980b2e0a5d6cbeb78ffe389","quote":"voertuigen uitgerust met een digitale tachograaf die voldoet aan de specificaties van bijlage I B bij Verordening (EEG) nr. 3821/85, die sinds 1 oktober 2012 van toepassing zijn."},{"id":"e9","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-a926786f8325bec131cafe8b","quote":"Uiterlijk vier jaar na de inwerkingtreding van de in artikel 11, tweede alinea, genoemde gedetailleerde bepalingen, worden voertuigen uitgerust met een slimme tachograaf die voldoet aan bijlage I C bij Uitvoeringsverordening (EU) 2016/799 van de Commissie ( 10 ), die in een andere lidstaat dan de lidstaat van inschrijving worden gebruikt, voorzien van een slimme tachograaf zoals bepaald in de artikelen 8, 9 en 10 van deze verordening."},{"id":"e10","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-a926786f8325bec131cafe8b","quote":"De lidstaten kunnen met betrekking tot binnenlands vervoer de installatie en het gebruik van tachografen in overeenstemming met deze verordening verplicht stellen in alle voertuigen waarvoor hun installatie en het gebruik daarvan niet op een andere wijze op grond van lid 1 verplicht is."},{"id":"e11","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-b980b2e0a5d6cbeb78ffe389","quote":"De lidstaten kunnen voertuigen die bestemd zijn voor het overeenkomstig artikel 14, lid 2, van Verordening (EG) nr. 561/2006 bedoelde vervoer waarvoor een uitzondering is toegestaan, van de toepassing van deze verordening vrijstellen; zij stellen de Commissie onmiddellijk in kennis van de vrijstelling."},{"id":"e12","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-94baddaa0727533b62f85bb8","quote":"Uiterlijk 21 augustus 2021 stelt de Commissie uitvoeringshandelingen vast"},{"id":"e13","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-aad2f7fedae942cb597b69da","quote":"van goederen waarbij de toegestane maximummassa van de voertuigen, dat van de aanhangwagens of opleggers inbegrepen, meer dan 3,5 ton bedraagt; of"},{"id":"e14","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-aad2f7fedae942cb597b69da","quote":"met ingang van 1 juli 2026, van goederen in het internationale vervoer of bij cabotage, waarbij de toegestane maximummassa van het voertuig, dat van aanhangwagens of opleggers inbegrepen, meer dan 2,5 ton bedraagt, of"},{"id":"e15","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-aad2f7fedae942cb597b69da","quote":"van personen door voertuigen die zijn gebouwd of permanent zijn toegerust om meer dan negen personen, de bestuurder daaronder begrepen, te kunnen vervoeren en die daartoe zijn bestemd."},{"id":"e16","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-aad2f7fedae942cb597b69da","quote":"uitsluitend binnen de Gemeenschap; of"},{"id":"e17","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-aad2f7fedae942cb597b69da","quote":"tussen de Gemeenschap, Zwitserland en de landen die partij zijn bij de Overeenkomst betreffende de Europese Economische Ruimte."},{"id":"e18","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-6569e28506651d81ff2aa429","quote":"Deze verordening is niet van toepassing op wegvervoer door:"},{"id":"e19","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-6569e28506651d81ff2aa429","quote":"voertuigen of een samenstel van voertuigen met een toegestane maximummassa van niet meer dan 7,5 ton die gebruikt worden voor:"},{"id":"e20","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-6569e28506651d81ff2aa429","quote":"het vervoer van materiaal, uitrusting of machines die de bestuurder nodig heeft voor de uitoefening van zijn beroep, of"},{"id":"e21","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-6569e28506651d81ff2aa429","quote":"voor het leveren van goederen die op ambachtelijke wijze zijn vervaardigd,"},{"id":"e22","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-6569e28506651d81ff2aa429","quote":"en die enkel binnen een straal van 100 km rond de vestigingsplaats van de onderneming worden geleverd en op voorwaarde dat het besturen van het voertuig niet de hoofdactiviteit van de bestuurder is en waarbij het vervoer niet voor rekening van derden gebeurt;"},{"id":"e23","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-37b581470751bfb978f8e885","quote":"voertuigen of een combinatie van voertuigen die worden gebruikt voor niet-commercieel goederenvervoer en waarvan de toegestane maximummassa niet meer dan 7,5 ton bedraagt;"},{"id":"e24","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-37b581470751bfb978f8e885","quote":"voertuigen met een toegestane maximummassa, dat van aanhangwagens of opleggers inbegrepen, van meer dan 2,5 ton maar niet meer dan 3,5 ton, die worden gebruikt voor het vervoer van goederen, indien het vervoer niet wordt verzorgd voor rekening van derden, maar voor rekening van de onderneming of de bestuurder, en het besturen van het voertuig niet de hoofdactiviteit is van de persoon die het voertuig bestuur;"},{"id":"e25","sourceId":"tachograph-royal-decree-2016","passageId":"p-d0077e18884318120fe35c05","quote":"Art. 3. De tachograaf moet niet geïnstalleerd zijn of moet, wanneer deze geïnstalleerd is, niet gebruikt worden in :\n- voertuigen die geen wegvervoer verrichten in de zin van artikel 2 van Verordening 561/2006;\n- voertuigen bedoeld in artikel 3 van Verordening 561/2006;\n- voertuigen bedoeld in artikel 40;\n- voertuigen bedoeld in artikel 2, lid 2 van de AETR."},{"id":"e26","sourceId":"tachograph-royal-decree-2016","passageId":"p-75afb259de943532efa038d0","quote":"f) voertuigen die worden gebruikt in verband met de rioleringsdienst, diensten ter bescherming tegen overstromingen, diensten met betrekking tot de water-, gas- of elektriciteitsvoorziening, het onderhoud van en het toezicht op wegen, de huis-aan-huisophaling en verwijdering van huishoudelijk afval, diensten van telegrafie en telefonie, radio- en televisie-uitzendingen, evenals voor de opsporing van zend- of ontvangstapparatuur voor radio en televisie;"},{"id":"e27","sourceId":"tachograph-royal-decree-2016","passageId":"p-75afb259de943532efa038d0","quote":"Art. 40.De artikelen 5 tot 9 van Verordening 561/2006 [1 en de artikelen 3 tot en met 6 van bijlage Road-1, deel B, afdeling 2 van de Handels- en Samenwerkingsovereenkomst tussen de Europese Unie en de Europese Gemeenschap voor Atoomenergie, enerzijds, en het Verenigd Koninkrijk van Groot-Brittannië en Noord-Ierland, anderzijds, gedaan te Brussel en Londen op 30 december 2020]1 zijn niet van toepassing op het vervoer dat wordt verricht met :"},{"id":"e28","sourceId":"tachograph-royal-decree-2016","passageId":"p-c229ad25139764327c724ff8","quote":"(2)<KB 2025-03-07/02, art. 1, 005; Inwerkingtreding : 19-03-2025>"},{"id":"e29","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-667c3011a2b3a46e4605904e","quote":"Zij is, onder voorbehoud van de in artikel 46 bedoelde overgangsmaatregelen, van toepassing met ingang van 2 maart 2016."},{"id":"e30","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-25f7eafceac9b6d7f8e22de2","quote":"02014R0165 — NL — 31.12.2024 — 003.001"}],"actor":{"text":"Those who install or use tachographs in vehicles registered in a Member State and intended for road transport of persons or goods, in particular the transport undertaking and the driver. Art. 3 names vehicles, not persons.","evidenceIds":["e1"]},"action":{"text":"Install and use a tachograph in vehicles to which Regulation (EC) No 561/2006 applies.","evidenceIds":["e1"]},"conditions":[{"text":"Scope (Art. 3(1)): the vehicle is registered in a Member State, is intended for road transport of persons or goods, and Regulation (EC) No 561/2006 applies. That is the case (its Art. 2) for goods transport where the maximum permissible mass of the vehicles, including any trailer or semi-trailer, is more than 3.5 tonnes; from 1 July 2026 also for goods in international transport or cabotage above 2.5 tonnes; and for passenger transport by vehicles built or permanently fitted to carry more than nine persons including the driver, and intended for that. The transport takes place only within the EU, or between the EU, Switzerland and the EEA countries.","evidenceIds":["e1","e13","e14","e15","e16","e17"]},{"text":"Older tachographs in vehicles used in a Member State other than the one of registration must be replaced by a smart tachograph under Arts. 8, 9 and 10: analogue tachographs and digital tachographs under Annex I B of Regulation (EEC) No 3821/85 by three years after the end of the year in which the detailed provisions of the second paragraph of Art. 11 entered into force; first-generation smart tachographs under Annex I C of Implementing Regulation (EU) 2016/799 by four years after that entry into force. Art. 11 gave the Commission until 21 August 2021 to adopt those provisions.","evidenceIds":["e4","e5","e6","e7","e8","e9","e12"]}],"exceptions":[{"text":"Member States may exempt vehicles of Art. 13(1) and (3) of Regulation 561/2006 and vehicles used for transport for which an exception was allowed under its Art. 14(1) or, with immediate notice to the Commission, Art. 14(2).","evidenceIds":["e2","e3","e11"]},{"text":"The other way round, a Member State may require tachographs for domestic transport in vehicles for which Art. 3(1) does not. No such Belgian rule was found in the archived Royal Decree of 17 October 2016.","evidenceIds":["e10"]},{"text":"Regulation (EC) No 561/2006, and so the tachograph duty, does not apply to the transport listed in its Art. 3. Examples: point (aa), vehicles or combinations of not more than 7.5 tonnes used to carry materials, equipment or machinery that the driver needs for their work, or to deliver goods produced on a craft basis, only within a radius of 100 km from the base of the undertaking, if driving is not the driver's main activity and the transport is not for third parties; point (h), non-commercial goods transport with vehicles or combinations of not more than 7.5 tonnes; point (ha), own-account goods transport above 2.5 but not above 3.5 tonnes, trailers included, if driving is not the main activity of the person who drives. The other points are not restated.","evidenceIds":["e18","e19","e20","e21","e22","e23","e24","e1"]},{"text":"Belgium (Royal Decree of 17 October 2016, Art. 3): a tachograph need not be installed or, if installed, need not be used in vehicles that do no road transport within Art. 2 of Regulation 561/2006, in vehicles of its Art. 3, in vehicles listed in Art. 40 of the decree, and in vehicles of Art. 2(2) of the AETR. Art. 40 has its own limits per point; point (f), for example, covers vehicles used for sewerage, flood protection, water, gas or electricity services and road maintenance and inspection.","evidenceIds":["e25","e2","e27","e26"]}],"limitations":["The exact end of the replacement periods of Art. 3(4) and (4a) is UNKNOWN here: the implementing act is not archived. Art. 11 told the Commission to adopt it by 21 August 2021; if it entered into force that year, the periods ended on 31 December 2024 and during 2025. Which tachograph new vehicles need, and vehicles of 2.5 to 3.5 tonnes that came under the rules on 1 July 2026, is not stated here.","Read in the archived Dutch consolidation of Regulation (EU) No 165/2014 of 31 December 2024, which is not the authentic text; later amendments are not archived and were not read. The English wording is a translation.","Transport partly outside the EU, Switzerland and the EEA can fall under the AETR instead, and goods journeys between the EU and the United Kingdom under Annex 31 of the EU-UK Trade and Cooperation Agreement; see lk-d1b3c72e-e17b-4a6c-9d32-f8b2a1c90003 and lk-776769e8-ddec-4564-8eed-fd960f1ef36c. Their tachograph rules are not stated here.","Research proposition, not validated. Empty arrays do not establish absence of other conditions or exceptions.","LR7 improvement 2026-12-26: scope, exemptions, the smart tachograph for use abroad and the persons bound added; dated."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-01","evidenceIds":["e14","e30","e29","e28"],"note":"Latest start among the parts of the record: Art. 2(1)(aa) of Regulation (EC) No 561/2006 adds goods vehicles above 2.5 tonnes in international transport or cabotage from 1 July 2026. For the other transport the rule applied earlier: Art. 3(1) is original text and applied from 2 March 2016, but Art. 3(4) and (4a) are marked as text of Regulation (EU) 2020/1054, so it applied in this wording by the consolidation of 31 December 2024 at the latest; the start clause of that regulation is not archived. Art. 40 of the Belgian decree was last amended from 19 March 2025."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived text shows no end date; changes after the consolidation of 31 December 2024 not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-f9011f22-d116-4de8-b33a-c13dc73441b1

- inputSha256: `43539f7165b61671d76a2622fc36fe3c0dcabeb639ae8cb4cc9a10e8188f6769`
- dependencyDigests: `{}`
- passages: eu-tachograph-regulation-165-2014/p-ca2b0c2de7b28806bce44ce4 (context), eu-tachograph-regulation-165-2014/p-239834d85500a9b5e18005e3 (cited), eu-tachograph-regulation-165-2014/p-1bdee9ecbb511e02af69bfd2 (context), eu-tachograph-regulation-165-2014/p-be308ffb30f4cdad8ff852ce (context), eu-tachograph-regulation-165-2014/p-8e08b05015801ad6f558a902 (cited), eu-tachograph-regulation-165-2014/p-506532382832644847f0cab1 (context), eu-tachograph-regulation-165-2014/p-b980b2e0a5d6cbeb78ffe389 (cited), eu-tachograph-regulation-165-2014/p-a926786f8325bec131cafe8b (context), eu-driving-times-regulation-561-2006/p-e60dff5f537b72c9c446f65b (context), eu-driving-times-regulation-561-2006/p-aad2f7fedae942cb597b69da (cited), eu-driving-times-regulation-561-2006/p-f9c0a2e986dd59ee5e9ad13e (context), eu-driving-times-regulation-561-2006/p-6569e28506651d81ff2aa429 (cited), eu-driving-times-regulation-561-2006/p-37b581470751bfb978f8e885 (cited), eu-driving-times-regulation-561-2006/p-5037a783b310e8cc0e78f73a (context), tachograph-royal-decree-2016/p-9707d77d8f34b88c93edfeff (context), tachograph-royal-decree-2016/p-d0077e18884318120fe35c05 (cited), tachograph-royal-decree-2016/p-b005550f4c13ca90ae565374 (context), tachograph-royal-decree-2016/p-6316fc95ea0abb21d980d630 (context), tachograph-royal-decree-2016/p-75afb259de943532efa038d0 (cited), tachograph-royal-decree-2016/p-c229ad25139764327c724ff8 (cited), tachograph-royal-decree-2016/p-3d3da42ac9bc06e3f5ed5c40 (context), eu-tachograph-regulation-165-2014/p-ead12ac5d76b15863689d31b (context), eu-tachograph-regulation-165-2014/p-667c3011a2b3a46e4605904e (cited), eu-tachograph-regulation-165-2014/p-6aabadef603f58ecdcb8b14c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f9011f22-d116-4de8-b33a-c13dc73441b1","kind":"obligation","title":"Notify drivers of possible remote tachograph screening","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-239834d85500a9b5e18005e3","quote":"Vervoersondernemingen die voertuigen gebruiken, moeten de bestuurders ervan in kennis stellen dat communicatie op afstand voor vroegtijdige detectie van vermoedelijke manipulatie of vermoedelijk misbruik van tachografen mogelijk is."},{"id":"e2","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-8e08b05015801ad6f558a902","quote":"Met het oog op gerichte controles langs de weg door de bevoegde controleautoriteiten, kunnen tachografen die worden geïnstalleerd in voertuigen die voor het eerst worden geregistreerd 36 maanden na de inwerkingtreding van de gedetailleerde bepalingen, bedoeld in artikel 11, gegevens uitwisselen met die autoriteiten terwijl het voertuig aan het rijden is."},{"id":"e3","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-b980b2e0a5d6cbeb78ffe389","quote":"De tachografen worden geïnstalleerd en gebruikt in voertuigen, bestemd voor het vervoer van personen of goederen over de weg, die in een lidstaat zijn ingeschreven en waarop Verordening (EG) nr. 561/2006 van toepassing is."},{"id":"e4","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-aad2f7fedae942cb597b69da","quote":"van goederen waarbij de toegestane maximummassa van de voertuigen, dat van de aanhangwagens of opleggers inbegrepen, meer dan 3,5 ton bedraagt; of"},{"id":"e5","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-aad2f7fedae942cb597b69da","quote":"met ingang van 1 juli 2026, van goederen in het internationale vervoer of bij cabotage, waarbij de toegestane maximummassa van het voertuig, dat van aanhangwagens of opleggers inbegrepen, meer dan 2,5 ton bedraagt, of"},{"id":"e6","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-aad2f7fedae942cb597b69da","quote":"van personen door voertuigen die zijn gebouwd of permanent zijn toegerust om meer dan negen personen, de bestuurder daaronder begrepen, te kunnen vervoeren en die daartoe zijn bestemd."},{"id":"e7","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-aad2f7fedae942cb597b69da","quote":"uitsluitend binnen de Gemeenschap; of"},{"id":"e8","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-aad2f7fedae942cb597b69da","quote":"tussen de Gemeenschap, Zwitserland en de landen die partij zijn bij de Overeenkomst betreffende de Europese Economische Ruimte."},{"id":"e9","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-6569e28506651d81ff2aa429","quote":"Deze verordening is niet van toepassing op wegvervoer door:"},{"id":"e10","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-6569e28506651d81ff2aa429","quote":"voertuigen of een samenstel van voertuigen met een toegestane maximummassa van niet meer dan 7,5 ton die gebruikt worden voor:"},{"id":"e11","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-6569e28506651d81ff2aa429","quote":"het vervoer van materiaal, uitrusting of machines die de bestuurder nodig heeft voor de uitoefening van zijn beroep, of"},{"id":"e12","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-6569e28506651d81ff2aa429","quote":"voor het leveren van goederen die op ambachtelijke wijze zijn vervaardigd,"},{"id":"e13","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-6569e28506651d81ff2aa429","quote":"en die enkel binnen een straal van 100 km rond de vestigingsplaats van de onderneming worden geleverd en op voorwaarde dat het besturen van het voertuig niet de hoofdactiviteit van de bestuurder is en waarbij het vervoer niet voor rekening van derden gebeurt;"},{"id":"e14","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-37b581470751bfb978f8e885","quote":"voertuigen of een combinatie van voertuigen die worden gebruikt voor niet-commercieel goederenvervoer en waarvan de toegestane maximummassa niet meer dan 7,5 ton bedraagt;"},{"id":"e15","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-37b581470751bfb978f8e885","quote":"voertuigen met een toegestane maximummassa, dat van aanhangwagens of opleggers inbegrepen, van meer dan 2,5 ton maar niet meer dan 3,5 ton, die worden gebruikt voor het vervoer van goederen, indien het vervoer niet wordt verzorgd voor rekening van derden, maar voor rekening van de onderneming of de bestuurder, en het besturen van het voertuig niet de hoofdactiviteit is van de persoon die het voertuig bestuur;"},{"id":"e16","sourceId":"tachograph-royal-decree-2016","passageId":"p-d0077e18884318120fe35c05","quote":"Art. 3. De tachograaf moet niet geïnstalleerd zijn of moet, wanneer deze geïnstalleerd is, niet gebruikt worden in :\n- voertuigen die geen wegvervoer verrichten in de zin van artikel 2 van Verordening 561/2006;\n- voertuigen bedoeld in artikel 3 van Verordening 561/2006;\n- voertuigen bedoeld in artikel 40;\n- voertuigen bedoeld in artikel 2, lid 2 van de AETR."},{"id":"e17","sourceId":"tachograph-royal-decree-2016","passageId":"p-75afb259de943532efa038d0","quote":"f) voertuigen die worden gebruikt in verband met de rioleringsdienst, diensten ter bescherming tegen overstromingen, diensten met betrekking tot de water-, gas- of elektriciteitsvoorziening, het onderhoud van en het toezicht op wegen, de huis-aan-huisophaling en verwijdering van huishoudelijk afval, diensten van telegrafie en telefonie, radio- en televisie-uitzendingen, evenals voor de opsporing van zend- of ontvangstapparatuur voor radio en televisie;"},{"id":"e18","sourceId":"tachograph-royal-decree-2016","passageId":"p-75afb259de943532efa038d0","quote":"Art. 40.De artikelen 5 tot 9 van Verordening 561/2006 [1 en de artikelen 3 tot en met 6 van bijlage Road-1, deel B, afdeling 2 van de Handels- en Samenwerkingsovereenkomst tussen de Europese Unie en de Europese Gemeenschap voor Atoomenergie, enerzijds, en het Verenigd Koninkrijk van Groot-Brittannië en Noord-Ierland, anderzijds, gedaan te Brussel en Londen op 30 december 2020]1 zijn niet van toepassing op het vervoer dat wordt verricht met :"},{"id":"e19","sourceId":"tachograph-royal-decree-2016","passageId":"p-c229ad25139764327c724ff8","quote":"(2)<KB 2025-03-07/02, art. 1, 005; Inwerkingtreding : 19-03-2025>"},{"id":"e20","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-b980b2e0a5d6cbeb78ffe389","quote":"De lidstaten mogen de in artikel 13, leden 1 en 3, van Verordening (EG) nr. 561/2006 bedoelde voertuigen van de toepassing van deze verordening vrijstellen."},{"id":"e21","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-667c3011a2b3a46e4605904e","quote":"Zij is, onder voorbehoud van de in artikel 46 bedoelde overgangsmaatregelen, van toepassing met ingang van 2 maart 2016."}],"actor":{"text":"Transport undertakings using vehicles","evidenceIds":["e1"]},"action":{"text":"Inform drivers that remote communication for early detection of suspected tachograph manipulation or misuse is possible.","evidenceIds":["e1"]},"conditions":[{"text":"Scope (Art. 3(1)): the vehicle is registered in a Member State, is intended for road transport of persons or goods, and Regulation (EC) No 561/2006 applies. That is the case (its Art. 2) for goods transport where the maximum permissible mass of the vehicles, including any trailer or semi-trailer, is more than 3.5 tonnes; from 1 July 2026 also for goods in international transport or cabotage above 2.5 tonnes; and for passenger transport by vehicles built or permanently fitted to carry more than nine persons including the driver, and intended for that. The transport takes place only within the EU, or between the EU, Switzerland and the EEA countries.","evidenceIds":["e3","e4","e5","e6","e7","e8"]},{"text":"Remote communication concerns tachographs in vehicles first registered 36 months after the detailed provisions of Article 11 entered into force (Art. 9(1)). Art. 9(7) itself speaks of undertakings that use vehicles, without this limit; that the notice matters only for vehicles with such a tachograph is a reading.","evidenceIds":["e2","e1"]}],"exceptions":[{"text":"Regulation (EC) No 561/2006, and so the tachograph duty, does not apply to the transport listed in its Art. 3. Examples: point (aa), vehicles or combinations of not more than 7.5 tonnes used to carry materials, equipment or machinery that the driver needs for their work, or to deliver goods produced on a craft basis, only within a radius of 100 km from the base of the undertaking, if driving is not the driver's main activity and the transport is not for third parties; point (h), non-commercial goods transport with vehicles or combinations of not more than 7.5 tonnes; point (ha), own-account goods transport above 2.5 but not above 3.5 tonnes, trailers included, if driving is not the main activity of the person who drives. The other points are not restated.","evidenceIds":["e9","e10","e11","e12","e13","e14","e15","e3"]},{"text":"Belgium (Royal Decree of 17 October 2016, Art. 3): a tachograph need not be installed or, if installed, need not be used in vehicles that do no road transport within Art. 2 of Regulation 561/2006, in vehicles of its Art. 3, in vehicles listed in Art. 40 of the decree, and in vehicles of Art. 2(2) of the AETR. Art. 40 has its own limits per point; point (f), for example, covers vehicles used for sewerage, flood protection, water, gas or electricity services and road maintenance and inspection.","evidenceIds":["e16","e20","e18","e17"]}],"limitations":["The date on which the detailed provisions entered into force is not archived, so the registration date from which vehicles have remote communication is UNKNOWN here.","Read in the archived Dutch consolidation of Regulation (EU) No 165/2014 of 31 December 2024, which is not the authentic text; later amendments are not archived and were not read. The English wording is a translation.","Transport partly outside the EU, Switzerland and the EEA can fall under the AETR instead, and goods journeys between the EU and the United Kingdom under Annex 31 of the EU-UK Trade and Cooperation Agreement; see lk-d1b3c72e-e17b-4a6c-9d32-f8b2a1c90003 and lk-776769e8-ddec-4564-8eed-fd960f1ef36c. Their tachograph rules are not stated here.","Research proposition, not validated. Empty arrays do not establish absence of other conditions or exceptions.","LR7 improvement 2026-12-26: scope, exemptions and the tachographs concerned added; dated."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-01","evidenceIds":["e5","e21","e19"],"note":"Latest start among the parts of the record: Art. 2(1)(aa) of Regulation (EC) No 561/2006 adds goods vehicles above 2.5 tonnes in international transport or cabotage from 1 July 2026. For the other transport the rule applied earlier: Art. 9(7) is original text and applied from 2 March 2016 (Art. 48). Art. 40 of the Belgian decree was last amended from 19 March 2025. In practice the notice matters only once vehicles with remote communication are used."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived text shows no end date; changes after the consolidation of 31 December 2024 not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-f9011f22-d116-4de8-b33a-c13dc73441b5

- inputSha256: `ac2fdf1af0b8d48e88b99d472930c0e6a8bce16eda4cc9485b71f5dc8ee682fd`
- dependencyDigests: `{}`
- passages: eu-tachograph-regulation-165-2014/p-81ea1865bb480c5a06a73166 (context), eu-tachograph-regulation-165-2014/p-b2a2f8c2de38ff3dea5fe30b (cited), eu-tachograph-regulation-165-2014/p-5dd9dcbd9d05f24e844b3013 (context), eu-tachograph-regulation-165-2014/p-ead12ac5d76b15863689d31b (context), eu-tachograph-regulation-165-2014/p-667c3011a2b3a46e4605904e (cited), eu-tachograph-regulation-165-2014/p-6aabadef603f58ecdcb8b14c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f9011f22-d116-4de8-b33a-c13dc73441b5","kind":"prohibition","title":"Tachograph record integrity","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-b2a2f8c2de38ff3dea5fe30b","quote":"Het is verboden gegevens op het registratieblad, op de tachograaf of op de bestuurderskaart opgeslagen gegevens, of afdrukken van de tachograaf te vervalsen, te verbergen, uit te wissen of te vernietigen. Manipulatie van de tachograaf, het registratieblad of de bestuurderskaart die kan leiden tot het vervalsen, uitwissen of vernietigen van de gegevens en/of afgedrukte informatie is verboden."},{"id":"e2","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-b2a2f8c2de38ff3dea5fe30b","quote":"In het voertuig mag geen voorziening aanwezig zijn die met dit doel kan worden gebruikt."},{"id":"e3","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-667c3011a2b3a46e4605904e","quote":"Zij is, onder voorbehoud van de in artikel 46 bedoelde overgangsmaatregelen, van toepassing met ingang van 2 maart 2016."}],"actor":{"text":"Everyone. The prohibition names no person; it reaches in particular the driver, the transport undertaking and the workshop.","evidenceIds":["e1"]},"action":{"text":"Do not falsify, conceal, erase or destroy data on the record sheet, data stored in the tachograph or on the driver card, or printouts. Do not manipulate the tachograph, the record sheet or the driver card in a way that can lead to data or printed information being falsified, erased or destroyed. No device that can be used for this purpose may be present in the vehicle.","evidenceIds":["e1","e2"]},"limitations":["Read in the archived Dutch consolidation of Regulation (EU) No 165/2014 of 31 December 2024, which is not the authentic text; later amendments are not archived and were not read. The English wording is a translation.","The rule presupposes a tachograph, record sheet or driver card. Which vehicles need a tachograph is in lk-d7b3e8c1-f549-4e0a-9c2b-8106d53a9ef4. Penalties are not stated here.","Research proposition, not validated. Empty arrays do not establish absence of other conditions or exceptions.","LR7 improvement 2026-12-26: wording of the manipulation ban corrected and the ban on devices added; dated."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2016-03-02","evidenceIds":["e3"],"note":"Art. 48 of Regulation (EU) No 165/2014 makes the Regulation apply from 2 March 2016, subject to the transitional measures of Art. 46. The consolidation marks Art. 32(3) as original text (▼B). An earlier regulation, (EEC) No 3821/85, may have held a similar rule before."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived text shows no end date; changes after the consolidation of 31 December 2024 not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-f9011f22-d116-4de8-b33a-c13dc73441b8

- inputSha256: `67137edab5f28cceb25ebdb750c5b53b01ea89a91017e9080d54dd0b82f76c80`
- dependencyDigests: `{}`
- passages: eu-tachograph-regulation-165-2014/p-5dd9dcbd9d05f24e844b3013 (context), eu-tachograph-regulation-165-2014/p-d381903e3d2e080597308407 (cited), eu-tachograph-regulation-165-2014/p-df90a8facb09d087c9dd5b32 (cited), eu-tachograph-regulation-165-2014/p-52d0c77698c0e5ef85f8c653 (context), eu-tachograph-regulation-165-2014/p-506532382832644847f0cab1 (context), eu-tachograph-regulation-165-2014/p-b980b2e0a5d6cbeb78ffe389 (cited), eu-tachograph-regulation-165-2014/p-a926786f8325bec131cafe8b (context), eu-driving-times-regulation-561-2006/p-e60dff5f537b72c9c446f65b (context), eu-driving-times-regulation-561-2006/p-aad2f7fedae942cb597b69da (cited), eu-driving-times-regulation-561-2006/p-f9c0a2e986dd59ee5e9ad13e (context), eu-driving-times-regulation-561-2006/p-6569e28506651d81ff2aa429 (cited), eu-driving-times-regulation-561-2006/p-37b581470751bfb978f8e885 (cited), eu-driving-times-regulation-561-2006/p-5037a783b310e8cc0e78f73a (context), tachograph-royal-decree-2016/p-9707d77d8f34b88c93edfeff (context), tachograph-royal-decree-2016/p-d0077e18884318120fe35c05 (cited), tachograph-royal-decree-2016/p-b005550f4c13ca90ae565374 (context), tachograph-royal-decree-2016/p-6316fc95ea0abb21d980d630 (context), tachograph-royal-decree-2016/p-75afb259de943532efa038d0 (cited), tachograph-royal-decree-2016/p-c229ad25139764327c724ff8 (cited), tachograph-royal-decree-2016/p-3d3da42ac9bc06e3f5ed5c40 (context), eu-tachograph-regulation-165-2014/p-ead12ac5d76b15863689d31b (context), eu-tachograph-regulation-165-2014/p-667c3011a2b3a46e4605904e (cited), eu-tachograph-regulation-165-2014/p-6aabadef603f58ecdcb8b14c (context), eu-tachograph-regulation-165-2014/p-25f7eafceac9b6d7f8e22de2 (cited), eu-tachograph-regulation-165-2014/p-6eb37227a242840f9c76421a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f9011f22-d116-4de8-b33a-c13dc73441b8","kind":"obligation","title":"Digital manual entry when away from vehicle","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-d381903e3d2e080597308407","quote":"Ingeval de bestuurder zich niet bij het voertuig bevindt en daardoor de tachograaf waarmee het voertuig is uitgerust, niet kan bedienen, worden de in lid 5, onder b), punten ii), iii) en iv), bedoelde tijden:"},{"id":"e2","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-d381903e3d2e080597308407","quote":"als het voertuig is uitgerust met een digitale tachograaf, op de bestuurderskaart geregistreerd met behulp van de voorziening voor handmatige invoer waarmee de tachograaf is uitgerust."},{"id":"e3","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-df90a8facb09d087c9dd5b32","quote":"„andere werkzaamheden”, waaronder wordt verstaan de tijd die wordt besteed aan alle andere bezigheden in de zin van artikel 3, punt a), van Richtlijn 2002/15/EG, behalve aan het rijden, alsmede aan alle werkzaamheden voor dezelfde of een andere werkgever in of buiten de vervoerssector,"},{"id":"e4","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-df90a8facb09d087c9dd5b32","quote":"„beschikbaarheidstijd” in de zin van artikel 3, punt b), van Richtlijn 2002/15/EG,"},{"id":"e5","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-df90a8facb09d087c9dd5b32","quote":"onderbrekingen, rust, jaarlijks verlof of ziekteverlof,"},{"id":"e6","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-d381903e3d2e080597308407","quote":"De lidstaten mogen de bestuurders niet verplichten tot het overleggen van documenten ter staving van hun bezigheden wanneer zij zich niet bij het voertuig bevinden."},{"id":"e7","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-b980b2e0a5d6cbeb78ffe389","quote":"De tachografen worden geïnstalleerd en gebruikt in voertuigen, bestemd voor het vervoer van personen of goederen over de weg, die in een lidstaat zijn ingeschreven en waarop Verordening (EG) nr. 561/2006 van toepassing is."},{"id":"e8","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-aad2f7fedae942cb597b69da","quote":"van goederen waarbij de toegestane maximummassa van de voertuigen, dat van de aanhangwagens of opleggers inbegrepen, meer dan 3,5 ton bedraagt; of"},{"id":"e9","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-aad2f7fedae942cb597b69da","quote":"met ingang van 1 juli 2026, van goederen in het internationale vervoer of bij cabotage, waarbij de toegestane maximummassa van het voertuig, dat van aanhangwagens of opleggers inbegrepen, meer dan 2,5 ton bedraagt, of"},{"id":"e10","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-aad2f7fedae942cb597b69da","quote":"van personen door voertuigen die zijn gebouwd of permanent zijn toegerust om meer dan negen personen, de bestuurder daaronder begrepen, te kunnen vervoeren en die daartoe zijn bestemd."},{"id":"e11","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-aad2f7fedae942cb597b69da","quote":"uitsluitend binnen de Gemeenschap; of"},{"id":"e12","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-aad2f7fedae942cb597b69da","quote":"tussen de Gemeenschap, Zwitserland en de landen die partij zijn bij de Overeenkomst betreffende de Europese Economische Ruimte."},{"id":"e13","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-6569e28506651d81ff2aa429","quote":"Deze verordening is niet van toepassing op wegvervoer door:"},{"id":"e14","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-6569e28506651d81ff2aa429","quote":"voertuigen of een samenstel van voertuigen met een toegestane maximummassa van niet meer dan 7,5 ton die gebruikt worden voor:"},{"id":"e15","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-6569e28506651d81ff2aa429","quote":"het vervoer van materiaal, uitrusting of machines die de bestuurder nodig heeft voor de uitoefening van zijn beroep, of"},{"id":"e16","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-6569e28506651d81ff2aa429","quote":"voor het leveren van goederen die op ambachtelijke wijze zijn vervaardigd,"},{"id":"e17","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-6569e28506651d81ff2aa429","quote":"en die enkel binnen een straal van 100 km rond de vestigingsplaats van de onderneming worden geleverd en op voorwaarde dat het besturen van het voertuig niet de hoofdactiviteit van de bestuurder is en waarbij het vervoer niet voor rekening van derden gebeurt;"},{"id":"e18","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-37b581470751bfb978f8e885","quote":"voertuigen of een combinatie van voertuigen die worden gebruikt voor niet-commercieel goederenvervoer en waarvan de toegestane maximummassa niet meer dan 7,5 ton bedraagt;"},{"id":"e19","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-37b581470751bfb978f8e885","quote":"voertuigen met een toegestane maximummassa, dat van aanhangwagens of opleggers inbegrepen, van meer dan 2,5 ton maar niet meer dan 3,5 ton, die worden gebruikt voor het vervoer van goederen, indien het vervoer niet wordt verzorgd voor rekening van derden, maar voor rekening van de onderneming of de bestuurder, en het besturen van het voertuig niet de hoofdactiviteit is van de persoon die het voertuig bestuur;"},{"id":"e20","sourceId":"tachograph-royal-decree-2016","passageId":"p-d0077e18884318120fe35c05","quote":"Art. 3. De tachograaf moet niet geïnstalleerd zijn of moet, wanneer deze geïnstalleerd is, niet gebruikt worden in :\n- voertuigen die geen wegvervoer verrichten in de zin van artikel 2 van Verordening 561/2006;\n- voertuigen bedoeld in artikel 3 van Verordening 561/2006;\n- voertuigen bedoeld in artikel 40;\n- voertuigen bedoeld in artikel 2, lid 2 van de AETR."},{"id":"e21","sourceId":"tachograph-royal-decree-2016","passageId":"p-75afb259de943532efa038d0","quote":"f) voertuigen die worden gebruikt in verband met de rioleringsdienst, diensten ter bescherming tegen overstromingen, diensten met betrekking tot de water-, gas- of elektriciteitsvoorziening, het onderhoud van en het toezicht op wegen, de huis-aan-huisophaling en verwijdering van huishoudelijk afval, diensten van telegrafie en telefonie, radio- en televisie-uitzendingen, evenals voor de opsporing van zend- of ontvangstapparatuur voor radio en televisie;"},{"id":"e22","sourceId":"tachograph-royal-decree-2016","passageId":"p-75afb259de943532efa038d0","quote":"Art. 40.De artikelen 5 tot 9 van Verordening 561/2006 [1 en de artikelen 3 tot en met 6 van bijlage Road-1, deel B, afdeling 2 van de Handels- en Samenwerkingsovereenkomst tussen de Europese Unie en de Europese Gemeenschap voor Atoomenergie, enerzijds, en het Verenigd Koninkrijk van Groot-Brittannië en Noord-Ierland, anderzijds, gedaan te Brussel en Londen op 30 december 2020]1 zijn niet van toepassing op het vervoer dat wordt verricht met :"},{"id":"e23","sourceId":"tachograph-royal-decree-2016","passageId":"p-c229ad25139764327c724ff8","quote":"(2)<KB 2025-03-07/02, art. 1, 005; Inwerkingtreding : 19-03-2025>"},{"id":"e24","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-b980b2e0a5d6cbeb78ffe389","quote":"De lidstaten mogen de in artikel 13, leden 1 en 3, van Verordening (EG) nr. 561/2006 bedoelde voertuigen van de toepassing van deze verordening vrijstellen."},{"id":"e25","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-667c3011a2b3a46e4605904e","quote":"De artikelen 24, 34 en 45 zijn van toepassing met ingang van 2 maart 2015."},{"id":"e26","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-25f7eafceac9b6d7f8e22de2","quote":"02014R0165 — NL — 31.12.2024 — 003.001"}],"actor":{"text":"Driver unable to operate the vehicle tachograph while away from it","evidenceIds":["e1","e2"]},"action":{"text":"Record these times on the driver card with the manual entry facility of the digital tachograph: other work, including any work for the same or another employer in or outside the transport sector; periods of availability; and breaks, rest, annual leave or sick leave.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"Scope (Art. 3(1)): the vehicle is registered in a Member State, is intended for road transport of persons or goods, and Regulation (EC) No 561/2006 applies. That is the case (its Art. 2) for goods transport where the maximum permissible mass of the vehicles, including any trailer or semi-trailer, is more than 3.5 tonnes; from 1 July 2026 also for goods in international transport or cabotage above 2.5 tonnes; and for passenger transport by vehicles built or permanently fitted to carry more than nine persons including the driver, and intended for that. The transport takes place only within the EU, or between the EU, Switzerland and the EEA countries.","evidenceIds":["e7","e8","e9","e10","e11","e12"]},{"text":"Driver away from vehicle and unable to operate tachograph; digital equipment.","evidenceIds":["e1","e2"]},{"text":"Member States may not require drivers to produce documents that prove what they did while away from the vehicle.","evidenceIds":["e6"]}],"exceptions":[{"text":"Regulation (EC) No 561/2006, and so the tachograph duty, does not apply to the transport listed in its Art. 3. Examples: point (aa), vehicles or combinations of not more than 7.5 tonnes used to carry materials, equipment or machinery that the driver needs for their work, or to deliver goods produced on a craft basis, only within a radius of 100 km from the base of the undertaking, if driving is not the driver's main activity and the transport is not for third parties; point (h), non-commercial goods transport with vehicles or combinations of not more than 7.5 tonnes; point (ha), own-account goods transport above 2.5 but not above 3.5 tonnes, trailers included, if driving is not the main activity of the person who drives. The other points are not restated.","evidenceIds":["e13","e14","e15","e16","e17","e18","e19","e7"]},{"text":"Belgium (Royal Decree of 17 October 2016, Art. 3): a tachograph need not be installed or, if installed, need not be used in vehicles that do no road transport within Art. 2 of Regulation 561/2006, in vehicles of its Art. 3, in vehicles listed in Art. 40 of the decree, and in vehicles of Art. 2(2) of the AETR. Art. 40 has its own limits per point; point (f), for example, covers vehicles used for sewerage, flood protection, water, gas or electricity services and road maintenance and inspection.","evidenceIds":["e20","e24","e22","e21"]}],"limitations":["With an analogue tachograph the same times are recorded legibly on the record sheet (Art. 34(3)(a)). Belgium has a declaration of activities for drivers who cannot show records for objective technical reasons (Royal Decree of 17 October 2016, Art. 38); how this fits with the ban on requiring documents was not examined.","Read in the archived Dutch consolidation of Regulation (EU) No 165/2014 of 31 December 2024, which is not the authentic text; later amendments are not archived and were not read. The English wording is a translation.","Transport partly outside the EU, Switzerland and the EEA can fall under the AETR instead, and goods journeys between the EU and the United Kingdom under Annex 31 of the EU-UK Trade and Cooperation Agreement; see lk-d1b3c72e-e17b-4a6c-9d32-f8b2a1c90003 and lk-776769e8-ddec-4564-8eed-fd960f1ef36c. Their tachograph rules are not stated here.","Research proposition, not validated. Empty arrays do not establish absence of other conditions or exceptions.","LR7 improvement 2026-12-26: scope, exemptions and the times to be entered added; dated."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-01","evidenceIds":["e9","e26","e25","e23"],"note":"Latest start among the parts of the record: Art. 2(1)(aa) of Regulation (EC) No 561/2006 adds goods vehicles above 2.5 tonnes in international transport or cabotage from 1 July 2026. For the other transport the rule applied earlier: Art. 34(3) is original text, but point (iv) of Art. 34(5)(b), with annual leave and sick leave, is marked as text of Regulation (EU) 2020/1054, so it applied in this wording by the consolidation of 31 December 2024 at the latest; the start clause of that regulation is not archived. Art. 40 of the Belgian decree was last amended from 19 March 2025."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived text shows no end date; changes after the consolidation of 31 December 2024 not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-f9011f22-d116-4de8-b33a-c13dc73441b9

- inputSha256: `ec81c5c09933cd329a5f48fd87ca05e148c890a53b4aa966c96c69a9ff323bb8`
- dependencyDigests: `{}`
- passages: eu-tachograph-regulation-165-2014/p-52d0c77698c0e5ef85f8c653 (context), eu-tachograph-regulation-165-2014/p-df2db74d0b8b34e1e274e169 (cited), eu-tachograph-regulation-165-2014/p-ec7c391134630582e6f1f026 (context), eu-tachograph-regulation-165-2014/p-506532382832644847f0cab1 (context), eu-tachograph-regulation-165-2014/p-b980b2e0a5d6cbeb78ffe389 (cited), eu-tachograph-regulation-165-2014/p-a926786f8325bec131cafe8b (context), eu-driving-times-regulation-561-2006/p-e60dff5f537b72c9c446f65b (context), eu-driving-times-regulation-561-2006/p-aad2f7fedae942cb597b69da (cited), eu-driving-times-regulation-561-2006/p-f9c0a2e986dd59ee5e9ad13e (context), eu-driving-times-regulation-561-2006/p-6569e28506651d81ff2aa429 (cited), eu-driving-times-regulation-561-2006/p-37b581470751bfb978f8e885 (cited), eu-driving-times-regulation-561-2006/p-5037a783b310e8cc0e78f73a (context), tachograph-royal-decree-2016/p-9707d77d8f34b88c93edfeff (context), tachograph-royal-decree-2016/p-d0077e18884318120fe35c05 (cited), tachograph-royal-decree-2016/p-b005550f4c13ca90ae565374 (context), tachograph-royal-decree-2016/p-6316fc95ea0abb21d980d630 (context), tachograph-royal-decree-2016/p-75afb259de943532efa038d0 (cited), tachograph-royal-decree-2016/p-c229ad25139764327c724ff8 (cited), tachograph-royal-decree-2016/p-3d3da42ac9bc06e3f5ed5c40 (context), eu-tachograph-regulation-165-2014/p-ead12ac5d76b15863689d31b (context), eu-tachograph-regulation-165-2014/p-667c3011a2b3a46e4605904e (cited), eu-tachograph-regulation-165-2014/p-6aabadef603f58ecdcb8b14c (context), eu-tachograph-regulation-165-2014/p-25f7eafceac9b6d7f8e22de2 (cited), eu-tachograph-regulation-165-2014/p-6eb37227a242840f9c76421a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f9011f22-d116-4de8-b33a-c13dc73441b9","kind":"obligation","title":"Driver enters country symbols in the digital tachograph: start and end of the daily working period, and after crossing a border","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-df2db74d0b8b34e1e274e169","quote":"De bestuurder vermeldt in de digitale tachograaf het symbool van het land waar de werkperiode van de dag respectievelijk is begonnen en geëindigd."},{"id":"e2","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-df2db74d0b8b34e1e274e169","quote":"De bestuurder is niet verplicht de gegevens bedoeld in de eerste alinea in te voeren als de tachograaf overeenkomstig artikel 8 de locatiegegevens automatisch registreert."},{"id":"e3","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-df2db74d0b8b34e1e274e169","quote":"Met ingang van 2 februari 2022 vermeldt de bestuurder ook het symbool van het land dat hij binnenrijdt nadat hij een grens van een lidstaat heeft overschreden, bij het begin van zijn eerste stop in die lidstaat. Die eerste stop wordt gemaakt bij de dichtstbijzijnde stopplaats aan of voorbij de grens. Wanneer de overschrijding van de grens van een lidstaat plaatsvindt op een veerboot of een trein, vermeldt de bestuurder het landsymbool aan de haven of het station van aankomst."},{"id":"e4","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-b980b2e0a5d6cbeb78ffe389","quote":"De tachografen worden geïnstalleerd en gebruikt in voertuigen, bestemd voor het vervoer van personen of goederen over de weg, die in een lidstaat zijn ingeschreven en waarop Verordening (EG) nr. 561/2006 van toepassing is."},{"id":"e5","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-aad2f7fedae942cb597b69da","quote":"van goederen waarbij de toegestane maximummassa van de voertuigen, dat van de aanhangwagens of opleggers inbegrepen, meer dan 3,5 ton bedraagt; of"},{"id":"e6","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-aad2f7fedae942cb597b69da","quote":"met ingang van 1 juli 2026, van goederen in het internationale vervoer of bij cabotage, waarbij de toegestane maximummassa van het voertuig, dat van aanhangwagens of opleggers inbegrepen, meer dan 2,5 ton bedraagt, of"},{"id":"e7","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-aad2f7fedae942cb597b69da","quote":"van personen door voertuigen die zijn gebouwd of permanent zijn toegerust om meer dan negen personen, de bestuurder daaronder begrepen, te kunnen vervoeren en die daartoe zijn bestemd."},{"id":"e8","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-aad2f7fedae942cb597b69da","quote":"uitsluitend binnen de Gemeenschap; of"},{"id":"e9","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-aad2f7fedae942cb597b69da","quote":"tussen de Gemeenschap, Zwitserland en de landen die partij zijn bij de Overeenkomst betreffende de Europese Economische Ruimte."},{"id":"e10","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-6569e28506651d81ff2aa429","quote":"Deze verordening is niet van toepassing op wegvervoer door:"},{"id":"e11","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-6569e28506651d81ff2aa429","quote":"voertuigen of een samenstel van voertuigen met een toegestane maximummassa van niet meer dan 7,5 ton die gebruikt worden voor:"},{"id":"e12","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-6569e28506651d81ff2aa429","quote":"het vervoer van materiaal, uitrusting of machines die de bestuurder nodig heeft voor de uitoefening van zijn beroep, of"},{"id":"e13","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-6569e28506651d81ff2aa429","quote":"voor het leveren van goederen die op ambachtelijke wijze zijn vervaardigd,"},{"id":"e14","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-6569e28506651d81ff2aa429","quote":"en die enkel binnen een straal van 100 km rond de vestigingsplaats van de onderneming worden geleverd en op voorwaarde dat het besturen van het voertuig niet de hoofdactiviteit van de bestuurder is en waarbij het vervoer niet voor rekening van derden gebeurt;"},{"id":"e15","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-37b581470751bfb978f8e885","quote":"voertuigen of een combinatie van voertuigen die worden gebruikt voor niet-commercieel goederenvervoer en waarvan de toegestane maximummassa niet meer dan 7,5 ton bedraagt;"},{"id":"e16","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-37b581470751bfb978f8e885","quote":"voertuigen met een toegestane maximummassa, dat van aanhangwagens of opleggers inbegrepen, van meer dan 2,5 ton maar niet meer dan 3,5 ton, die worden gebruikt voor het vervoer van goederen, indien het vervoer niet wordt verzorgd voor rekening van derden, maar voor rekening van de onderneming of de bestuurder, en het besturen van het voertuig niet de hoofdactiviteit is van de persoon die het voertuig bestuur;"},{"id":"e17","sourceId":"tachograph-royal-decree-2016","passageId":"p-d0077e18884318120fe35c05","quote":"Art. 3. De tachograaf moet niet geïnstalleerd zijn of moet, wanneer deze geïnstalleerd is, niet gebruikt worden in :\n- voertuigen die geen wegvervoer verrichten in de zin van artikel 2 van Verordening 561/2006;\n- voertuigen bedoeld in artikel 3 van Verordening 561/2006;\n- voertuigen bedoeld in artikel 40;\n- voertuigen bedoeld in artikel 2, lid 2 van de AETR."},{"id":"e18","sourceId":"tachograph-royal-decree-2016","passageId":"p-75afb259de943532efa038d0","quote":"f) voertuigen die worden gebruikt in verband met de rioleringsdienst, diensten ter bescherming tegen overstromingen, diensten met betrekking tot de water-, gas- of elektriciteitsvoorziening, het onderhoud van en het toezicht op wegen, de huis-aan-huisophaling en verwijdering van huishoudelijk afval, diensten van telegrafie en telefonie, radio- en televisie-uitzendingen, evenals voor de opsporing van zend- of ontvangstapparatuur voor radio en televisie;"},{"id":"e19","sourceId":"tachograph-royal-decree-2016","passageId":"p-75afb259de943532efa038d0","quote":"Art. 40.De artikelen 5 tot 9 van Verordening 561/2006 [1 en de artikelen 3 tot en met 6 van bijlage Road-1, deel B, afdeling 2 van de Handels- en Samenwerkingsovereenkomst tussen de Europese Unie en de Europese Gemeenschap voor Atoomenergie, enerzijds, en het Verenigd Koninkrijk van Groot-Brittannië en Noord-Ierland, anderzijds, gedaan te Brussel en Londen op 30 december 2020]1 zijn niet van toepassing op het vervoer dat wordt verricht met :"},{"id":"e20","sourceId":"tachograph-royal-decree-2016","passageId":"p-c229ad25139764327c724ff8","quote":"(2)<KB 2025-03-07/02, art. 1, 005; Inwerkingtreding : 19-03-2025>"},{"id":"e21","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-b980b2e0a5d6cbeb78ffe389","quote":"De lidstaten mogen de in artikel 13, leden 1 en 3, van Verordening (EG) nr. 561/2006 bedoelde voertuigen van de toepassing van deze verordening vrijstellen."},{"id":"e22","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-667c3011a2b3a46e4605904e","quote":"De artikelen 24, 34 en 45 zijn van toepassing met ingang van 2 maart 2015."},{"id":"e23","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-25f7eafceac9b6d7f8e22de2","quote":"02014R0165 — NL — 31.12.2024 — 003.001"}],"actor":{"text":"Driver using digital tachograph","evidenceIds":["e1","e2"]},"action":{"text":"Enter the symbol of the country where the daily working period begins and of the country where it ends. After crossing the border of a Member State, also enter the symbol of the country entered, at the start of the first stop there; that stop is made at the nearest possible stopping place at or after the border. If the border is crossed on a ferry or train, enter the symbol at the port or station of arrival.","evidenceIds":["e1","e3"]},"conditions":[{"text":"Scope (Art. 3(1)): the vehicle is registered in a Member State, is intended for road transport of persons or goods, and Regulation (EC) No 561/2006 applies. That is the case (its Art. 2) for goods transport where the maximum permissible mass of the vehicles, including any trailer or semi-trailer, is more than 3.5 tonnes; from 1 July 2026 also for goods in international transport or cabotage above 2.5 tonnes; and for passenger transport by vehicles built or permanently fitted to carry more than nine persons including the driver, and intended for that. The transport takes place only within the EU, or between the EU, Switzerland and the EEA countries.","evidenceIds":["e4","e5","e6","e7","e8","e9"]}],"exceptions":[{"text":"Start and end of the daily working period only: no entry is needed if the tachograph records location automatically in accordance with Article 8. The text does not extend this exception to the entry after a border crossing.","evidenceIds":["e2","e3"]},{"text":"Regulation (EC) No 561/2006, and so the tachograph duty, does not apply to the transport listed in its Art. 3. Examples: point (aa), vehicles or combinations of not more than 7.5 tonnes used to carry materials, equipment or machinery that the driver needs for their work, or to deliver goods produced on a craft basis, only within a radius of 100 km from the base of the undertaking, if driving is not the driver's main activity and the transport is not for third parties; point (h), non-commercial goods transport with vehicles or combinations of not more than 7.5 tonnes; point (ha), own-account goods transport above 2.5 but not above 3.5 tonnes, trailers included, if driving is not the main activity of the person who drives. The other points are not restated.","evidenceIds":["e10","e11","e12","e13","e14","e15","e16","e4"]},{"text":"Belgium (Royal Decree of 17 October 2016, Art. 3): a tachograph need not be installed or, if installed, need not be used in vehicles that do no road transport within Art. 2 of Regulation 561/2006, in vehicles of its Art. 3, in vehicles listed in Art. 40 of the decree, and in vehicles of Art. 2(2) of the AETR. Art. 40 has its own limits per point; point (f), for example, covers vehicles used for sewerage, flood protection, water, gas or electricity services and road maintenance and inspection.","evidenceIds":["e17","e21","e19","e18"]}],"timing":[{"text":"The entry after a border crossing applies since 2 February 2022.","evidenceIds":["e3"]}],"limitations":["Not restated: a Member State may require more detailed geographic data from drivers in domestic transport on its territory, if it notified these to the Commission before 1 April 1998. Whether Belgium did is UNKNOWN. For analogue tachographs Art. 34(6)(f) has a similar rule.","Read in the archived Dutch consolidation of Regulation (EU) No 165/2014 of 31 December 2024, which is not the authentic text; later amendments are not archived and were not read. The English wording is a translation.","Transport partly outside the EU, Switzerland and the EEA can fall under the AETR instead, and goods journeys between the EU and the United Kingdom under Annex 31 of the EU-UK Trade and Cooperation Agreement; see lk-d1b3c72e-e17b-4a6c-9d32-f8b2a1c90003 and lk-776769e8-ddec-4564-8eed-fd960f1ef36c. Their tachograph rules are not stated here.","Research proposition, not validated. Empty arrays do not establish absence of other conditions or exceptions.","LR7 improvement 2026-12-26: border crossing, scope and exemptions added; dated."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-01","evidenceIds":["e6","e23","e22","e20"],"note":"Latest start among the parts of the record: Art. 2(1)(aa) of Regulation (EC) No 561/2006 adds goods vehicles above 2.5 tonnes in international transport or cabotage from 1 July 2026. For the other transport the rule applied earlier: Art. 34(7) is marked as text of Regulation (EU) 2020/1054, so it applied in this wording by the consolidation of 31 December 2024 at the latest; the start clause of that regulation is not archived. Art. 40 of the Belgian decree was last amended from 19 March 2025."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived text shows no end date; changes after the consolidation of 31 December 2024 not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-2562eeb2-ccad-4bed-b1b4-3b0f37c586e2

- inputSha256: `f2d323ee49118764826f7bc3f183ff651b3f21913f1e9f6b71ff9290b0cb09de`
- dependencyDigests: `{}`
- passages: mvp-contractor-information-sheet/p-9cfea8d849d31da31e8a450b (cited), mvp-contractor-information-sheet/p-6d43f853bcb9d9c7fe0c44c9 (cited), mvp-contractor-information-sheet/p-617bd647639864e56b3e205a (cited), mvp-contractor-information-sheet/p-dac76564cedcc262e0f06524 (context), mvp-contractor-information-sheet/p-5ab7db4e0789ee47e0ddde69 (cited), mvp-contractor-information-sheet/p-80f5a5893488f50f5bd450a2 (cited), mvp-contractor-information-sheet/p-da2df13f6fb33d3ddcd407e3 (context), mvp-contractor-information-sheet/p-2357d544a5344ba4f15db658 (context), mvp-technical-ministerial-decree-2026/p-0239bd4a3f5e7803c12a6240 (context), mvp-technical-ministerial-decree-2026/p-0606e474f00fe97d63a01b4a (cited), mvp-technical-ministerial-decree-2026/p-64acc00a6cb6cabdeb957933 (cited), mvp-technical-ministerial-decree-2026/p-5a70408ba277ba7fcefa3b02 (cited), mvp-contractor-certificate-outer-wall-insulation/p-e9e5e2becee7b8e4c9a432c6 (cited), mvp-contractor-certificate-outer-wall-insulation/p-fec7157511f2ca759a3d25ba (context), mvp-contractor-certificate-outer-wall-insulation/p-263017744f54f92e05f93cdc (context), mvp-contractor-certificate-outer-wall-insulation/p-5a8c7078833d5d8bc1947762 (cited), mvp-contractor-certificate-outer-wall-insulation/p-c1bb121e812a192479522f44 (cited), mvp-guidance-outer-wall/p-1c2c820fd42a39a1fa200122 (context), mvp-guidance-outer-wall/p-1f320fce421604eae23ac2fc (cited), mvp-guidance-outer-wall/p-1c5117e576ce8a48dba4beca (context), mvp-technical-ministerial-decree-2026/p-7e3376ce720750c15229d546 (cited), mvp-technical-ministerial-decree-2026/p-7d58df3e39354d818e41cebc (cited), mvp-technical-ministerial-decree-2026/p-8df5cffd76635044c13ceb83 (cited), mvp-technical-ministerial-decree-2026/p-7663b6b1b853ccb496f6e27b (cited), mvp-technical-ministerial-decree-2026/p-f93bc197723d722760ce2cd6 (cited), mvp-technical-ministerial-decree-2026/p-fddcf9c3f713787d95b6f22f (cited), mvp-technical-ministerial-decree-2026/p-323910925b8c4d43a9782584 (cited), mvp-technical-ministerial-decree-2026/p-cd8986e39e69cf8f96d9bad2 (cited), mvp-technical-ministerial-decree-2026/p-ea710ca3a7ed2eac07b4f4c3 (context), mvp-technical-ministerial-decree-2026/p-c513345c6251cedab046f276 (context), mvp-technical-ministerial-decree-2026/p-c74da19f7d08e35c0cc05983 (cited), mvp-technical-ministerial-decree-2026/p-45779266db614dbeccc59c88 (cited), mvp-technical-ministerial-decree-2026/p-513ce14a605cc44ec0284e2d (cited), mvp-technical-ministerial-decree-2026/p-5a4c2e1b8e259c7b110d8d88 (context), flemish-single-desk-premiums-decree-2022-02-04/p-37b28655a808fcbd443e7d0f (context), flemish-single-desk-premiums-decree-2022-02-04/p-ac52bfad5e28fefa8e518381 (cited), flemish-single-desk-premiums-decree-2022-02-04/p-9d167620e95f83a986da6e62 (context), mvp-technical-ministerial-decree-2026/p-785b981678b3fbf508619d1c (cited), mvp-technical-ministerial-decree-2026/p-2c44e5eada698716c7a4b1b3 (cited), mvp-technical-ministerial-decree-2026/p-ecff76706f78f9991acda914 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2562eeb2-ccad-4bed-b1b4-3b0f37c586e2","kind":"obligation","title":"Mijn VerbouwPremie contractor information sheet (published 1 June 2026): for most categories of works the contractor fills in a contractor certificate after the works, signs or stamps it (otherwise it is not valid) and hands it to the customer; the certificate is filled in by the contractor who carries out the works, which may be a subcontractor; for insulation on the inside of an outer wall the outer-wall form is also filled in and signed by the architect who accompanied the works; other proof such as product labels or reports is the customer's responsibility, with which the contractor may help, and the certificates are required only for a premium application, not for a renovation loan application","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b"],"evidence":[{"id":"e1","sourceId":"mvp-contractor-information-sheet","passageId":"p-6d43f853bcb9d9c7fe0c44c9","quote":"Voor de meeste categorieën van werken moet u na de werken een aannemersattest invullen en aan uw klant afgeven."},{"id":"e2","sourceId":"mvp-contractor-information-sheet","passageId":"p-6d43f853bcb9d9c7fe0c44c9","quote":"Soms zijn ook andere bewijsstukken (bv. labels, rapporten) nodig, die de verantwoordelijkheid zijn van uw klant, maar\nwaarbij u uw klant kunt ondersteunen."},{"id":"e3","sourceId":"mvp-contractor-information-sheet","passageId":"p-5ab7db4e0789ee47e0ddde69","quote":"De aannemer die de werken uitvoert, vult het aannemersattest in. Het kan dus ook de onderaannemer zijn."},{"id":"e4","sourceId":"mvp-contractor-information-sheet","passageId":"p-6d43f853bcb9d9c7fe0c44c9","quote":"Enkel vereist bij een aanvraag MVP, niet bij een aanvraag MVL."},{"id":"e5","sourceId":"mvp-contractor-information-sheet","passageId":"p-9cfea8d849d31da31e8a450b","quote":"Naast facturen (en eventueel offertes), moet uw klant ook attesten en (soms) andere technische bewijsstukken aan zijn"},{"id":"e6","sourceId":"mvp-contractor-information-sheet","passageId":"p-617bd647639864e56b3e205a","quote":"aannemersattest i.v.m. plaatsing nieuwe ramen en deuren 3:"},{"id":"e7","sourceId":"mvp-contractor-information-sheet","passageId":"p-617bd647639864e56b3e205a","quote":"aannemersattest i.v.m. plaatsing nieuwe buitenmuurisolatie3:"},{"id":"e8","sourceId":"mvp-contractor-information-sheet","passageId":"p-617bd647639864e56b3e205a","quote":"aannemersattest i.v.m. plaatsing nieuwe isolatie3:"},{"id":"e9","sourceId":"mvp-contractor-information-sheet","passageId":"p-6d43f853bcb9d9c7fe0c44c9","quote":"aannemersattest i.v.m. plaatsing nieuwe dak- of zoldervloerisolat ie3:"},{"id":"e10","sourceId":"mvp-contractor-information-sheet","passageId":"p-80f5a5893488f50f5bd450a2","quote":"U bent als aannemer verplicht het aannemersattest te ondertekenen of af te stempelen, anders is het niet geldig."},{"id":"e11","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-0606e474f00fe97d63a01b4a","versionId":"1539776","versionStart":"2026-03-01","quote":"i) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken"},{"id":"e12","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-64acc00a6cb6cabdeb957933","versionId":"1539776","versionStart":"2026-03-01","quote":"c) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken"},{"id":"e13","sourceId":"mvp-contractor-certificate-outer-wall-insulation","passageId":"p-e9e5e2becee7b8e4c9a432c6","quote":"Bij plaatsing van de isolatie aan de binnenkant van de\nbuitenmuur, vult ook de begeleidende architect dit attest in."},{"id":"e14","sourceId":"mvp-contractor-certificate-outer-wall-insulation","passageId":"p-5a8c7078833d5d8bc1947762","quote":"De isolatie werd geplaatst door een gecertificeerd aannemer. Vul hieronder het certificaat van bekwaamheid in.\nHet nummer begint met BIM, gevolgd door een aantal cijfers.\nBIM\n"},{"id":"e15","sourceId":"mvp-contractor-certificate-outer-wall-insulation","passageId":"p-5a8c7078833d5d8bc1947762","quote":"De werken werden begeleid door een architect. Vul hieronder de gegevens van de architect in.\nnaam\nstamnummer\nondernemingsnummer"},{"id":"e16","sourceId":"mvp-contractor-certificate-outer-wall-insulation","passageId":"p-c1bb121e812a192479522f44","quote":"Ondertekening door de begeleidende architect\nIk verklaar buitenmuurisolatie aan de binnenkant van de buitenmuur te hebben begeleid op het bovenstaande\nuitvoeringsadres. De geplaatste buitenmuurisolatie aan de binnenkant van de buitenmuur voldoet aan de normen\nen eisen vermeld op www.vlaanderen.be/mijnverbouwpremie.\ndatum dag maand jaar\nhandtekening"},{"id":"e17","sourceId":"mvp-guidance-outer-wall","passageId":"p-1f320fce421604eae23ac2fc","quote":"of door een aannemer onder begeleiding van een architect die is ingeschreven in de tabel van de Orde van Architecten. Er moet dan ook een attest van de begeleidende architect worden toegevoegd."},{"id":"e18","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-7d58df3e39354d818e41cebc","versionId":"1539777","versionStart":"2026-03-01","quote":"10) een verklaring dat de werkzaamheden werden begeleid door een architect die ingeschreven is in de tabel van de Orde van Architecten en die een controletaak uitoefent op de werkzaamheden alsook het stamnummer van de begeleidende architect dan wel een verklaring dat het plaatsen van de isolatiematerialen werd uitgevoerd door een aannemer waarvan op het ogenblik van de uitvoering minstens de zaakvoerder of een werknemer beschikt over een certificaat van bekwaamheid, als vermeld in artikel 8.5.1, § 1, 8°, van het Energiebesluit van 19 november 2010, alsook het certificeringsnummer van de uitvoerende aannemer, zaakvoerder of werknemer;"},{"id":"e19","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-f93bc197723d722760ce2cd6","versionId":"1539780","versionStart":"2026-03-01","quote":"20) een verklaring dat de werkzaamheden werden begeleid door een architect die ingeschreven is in de tabel van de Orde van Architecten en die een controletaak uitoefent op de werkzaamheden alsook het stamnummer van de begeleidende architect dan wel een verklaring dat het plaatsen van de isolatiematerialen werd uitgevoerd door een aannemer waarvan op het ogenblik van de uitvoering minstens de zaakvoerder of een werknemer beschikt over een certificaat van bekwaamheid, als vermeld in artikel 8.5.1, § 1, 8°, van het Energiebesluit van 19 november 2010, alsook het certificeringsnummer van de uitvoerende aannemer, zaakvoerder of werknemer;"},{"id":"e20","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-5a70408ba277ba7fcefa3b02","versionId":"1539777","versionStart":"2026-03-01","quote":"h) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken"},{"id":"e21","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-323910925b8c4d43a9782584","versionId":"1539777","versionStart":"2026-03-01","quote":"i) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken"},{"id":"e22","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-7e3376ce720750c15229d546","versionId":"1539777","versionStart":"2026-03-01","quote":"f) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken"},{"id":"e23","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-7d58df3e39354d818e41cebc","versionId":"1539777","versionStart":"2026-03-01","quote":"f) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken"},{"id":"e24","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-8df5cffd76635044c13ceb83","versionId":"1539777","versionStart":"2026-03-01","quote":"e) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken"},{"id":"e25","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-8df5cffd76635044c13ceb83","versionId":"1539777","versionStart":"2026-03-01","quote":"f) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken"},{"id":"e26","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-cd8986e39e69cf8f96d9bad2","versionId":"1539777","versionStart":"2026-03-01","quote":"c) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken"},{"id":"e27","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-c74da19f7d08e35c0cc05983","versionId":"1539780","versionStart":"2026-03-01","quote":"p) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken"},{"id":"e28","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-45779266db614dbeccc59c88","versionId":"1539780","versionStart":"2026-03-01","quote":"r) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken"},{"id":"e29","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-7663b6b1b853ccb496f6e27b","versionId":"1539780","versionStart":"2026-03-01","quote":"l) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken"},{"id":"e30","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-f93bc197723d722760ce2cd6","versionId":"1539780","versionStart":"2026-03-01","quote":"l) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken"},{"id":"e31","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-fddcf9c3f713787d95b6f22f","versionId":"1539780","versionStart":"2026-03-01","quote":"j) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken"},{"id":"e32","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-fddcf9c3f713787d95b6f22f","versionId":"1539780","versionStart":"2026-03-01","quote":"l) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken"},{"id":"e33","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-513ce14a605cc44ec0284e2d","versionId":"1539780","versionStart":"2026-03-01","quote":"f) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken"},{"id":"e34","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-ac52bfad5e28fefa8e518381","quote":"4° een attest van de aannemer over de uitgevoerde werkzaamheden;"},{"id":"e35","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-785b981678b3fbf508619d1c","versionId":"1539782","versionStart":"2026-03-01","quote":"De bepalingen van het ministerieel besluit van 26 juni 2025 tot vaststelling van de nadere regels en technische vereisten, vermeld in artikels 6.4.1/1, 6.4.1/1/1, 6.4.1/5, 6.4.1/1/4 en 6.4.1/5/1 van het Energiebesluit van 19 november 2010 blijven van toepassing op de premie-aanvragen die zijn aangevraagd voor 1 maart 2026."},{"id":"e36","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-2c44e5eada698716c7a4b1b3","versionId":"1539783","versionStart":"2026-03-01","quote":"Dit besluit treedt in werking op 1 maart 2026."}],"actor":{"text":"The contractor who carries out the works, which may be a subcontractor. For insulation on the inside of an outer wall: also the architect who accompanied the works, where there is one (outer-wall form).","evidenceIds":["e3","e13","e14","e15","e16","e17"]},"action":{"text":"After the works, fills in the contractor certificate for the category of works, signs or stamps it (the sheet says it is otherwise not valid) and gives it to the customer, who adds it to the premium application. For insulation on the inside of an outer wall, an architect who accompanied the works also fills in and signs the outer-wall form; the sheet does not mention this.","evidenceIds":["e1","e5","e10","e13","e16"]},"conditions":[{"text":"Certificate forms are listed per category, among others roof or attic floor insulation, outer wall insulation, basement or floor insulation and new windows and doors.","evidenceIds":["e6","e7","e8","e9"]},{"text":"Other proof (labels, reports) is the customer's responsibility; the contractor may support the customer.","evidenceIds":["e2"]},{"text":"Law: an application at the single desk contains a contractor's certificate on the works carried out (Flemish Government decree of 4 February 2022, art. 3, second paragraph, 4°). For applications from 1 March 2026 the ministerial decree of 25 February 2026 lists 'het door de aannemer ingevulde en ondertekende attest' (filled in and signed by the contractor) among the documents of the premium file: art. 2, 1°, i) and 2°, c) for heat pumps and heat pump boilers, and arts. 3 and 6 for insulation, glazing and asbestos removal. The decree speaks of signing, so a stamp alone is accepted only by the sheet.","evidenceIds":["e34","e11","e12","e20","e21","e22","e23","e24","e25","e26","e27","e28","e29","e30","e31","e32","e33","e10","e35","e36"]},{"text":"Outer-wall form, insulation on the inside of an outer wall: the accompanying architect also fills in the certificate and signs a separate declaration of having accompanied the works. The form lets the contractor state either a certificate of competence or the architect who accompanied the works, so the architect signs only where an architect accompanied the works (reading, not stated in that sentence). The agency's outer-wall page likewise asks for a certificate of the accompanying architect in that case.","evidenceIds":["e13","e14","e15","e16","e17"]},{"text":"Law, for applications from 1 March 2026 (ministerial decree of 25 February 2026, art. 3, 4°, f), 10) and art. 6, 4°, l), 20)): for insulation on the inside of an outer wall the file holds either a declaration that the works were accompanied by an architect registered with the Order of Architects who exercises a control task over the works, with the architect's registration number, or a declaration that the insulation was placed by a contractor of whom, at the time of the works, at least the manager or an employee held a certificate of competence under Energiebesluit art. 8.5.1, § 1, 8°, with the certification number. The decree does not itself say that the architect signs the contractor's certificate; that is the form's wording.","evidenceIds":["e18","e19"]}],"exceptions":[{"text":"The certificates marked with footnote 3 are required only for a Mijn VerbouwPremie application, not for a Mijn VerbouwLening application.","evidenceIds":["e4"]}],"limitations":["Source: Flemish 'Informatieblad aannemers' for Mijn VerbouwPremie (MVP) and Mijn VerbouwLening (MVL), quotes, invoices and certificates, marked 'gepubliceerd op 1-jun-26', as archived (SHA-256 96b5ee5d…ed9b0). It is agency guidance (INSTRUCTION), not law; the binding conditions are in the Energiebesluit of 19 November 2010 (archived as flemish-energy-decree-2010), the Besluit Vlaamse Codex Wonen van 2021 and the ministerial decrees, and the guidance itself points to the agency web pages for the most recent information. Whether the sheet is still current on 9 December 2026 was not verified.","The sheet links to separate certificate forms by URL. Follow-up 10 December 2026: the forms for roof, floor and outer-wall insulation, heat pumps (residential and non-residential), heat pump boilers, asbestos roof removal, windows and doors and solar water heaters are archived (mvp-contractor-certificate-*, separate propositions); they were not compared with the sheet's links.","Research proposition only, not legal advice and not an executable rule; it does not establish that a company, building, work or person is covered, nor that anyone complies or that a premium will be granted. Empty arrays do not establish the absence of conditions or exceptions.","LR5 improvement 2026-12-25: added the sheet's statement that the contractor must sign or stamp the certificate or it is not valid (guidance), with the binding cross-reference to the signed contractor certificate of the ministerial decree of 25 February 2026, art. 2, 1°, i) and 2°, c) (heat pumps and heat pump boilers, version from 1 March 2026), and completed quotation e2, after two LR5 initial reviews (one MAJOR finding).","LR7 improvement 2026-12-26: the accompanying architect who also fills in and signs the outer-wall form is added, the binding requirement is extended to all categories and the period of application is recorded."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-03-01","evidenceIds":["e35","e36"],"note":"Art. 9 of the ministerial decree of 25 February 2026, which requires the certificate filled in and signed by the contractor. Under art. 8, applications made before 1 March 2026 stay under the ministerial decree of 26 June 2025. The information sheet is guidance published on 1 June 2026; the outer-wall form carries no start date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-8751857c-1324-44b2-ab4f-0d3d19aea378

- inputSha256: `db96ea0eed350c8144446927b0f86b76af132a1bd849d388439a00d87a4b0e5f`
- dependencyDigests: `{}`
- passages: flemish-energy-premiums-ministerial-decree-2022-05-20/p-e184a5b1c8e5234db390731e (cited), flemish-energy-premiums-ministerial-decree-2022-05-20/p-7cdb8370cb6fee163447277f (cited), flemish-energy-premiums-ministerial-decree-2022-05-20/p-b05cc8705d70beacb6c51f8f (cited), flemish-energy-premiums-ministerial-decree-2022-05-20/p-3aa2cbd231975e303c7fdc98 (cited), flemish-energy-premiums-ministerial-decree-2022-05-20/p-7b0c95757707b118b55623ef (cited), flemish-energy-premiums-ministerial-decree-2022-05-20/p-691ce4e670ac16b0c322dd9a (cited), flemish-energy-premiums-ministerial-decree-2022-05-20/p-cd29037bd9872a7456e34f8e (context), flemish-energy-premiums-ministerial-decree-2022-05-20/p-85aa32abeb9eed0bf289e596 (context), flemish-energy-premiums-ministerial-decree-2022-05-20/p-1b6870d6ae7d8452326ccb70 (cited), flemish-energy-premiums-ministerial-decree-2022-05-20/p-b670569378bf5169617d2c78 (cited), flemish-energy-premiums-ministerial-decree-2022-05-20/p-e1c7c5b5ac0ea440af1c2759 (context), flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26/p-d69db01ba6b96239a6a25c2f (context), flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26/p-56b1af6a0d609d6b5c4022f2 (cited), flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26/p-366ffa492b817df8c66ea865 (cited), flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26/p-46afd83410b5a3d2fc87313c (cited), flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26/p-ac4ba102efbf7ce21290d173 (context), flemish-energy-premiums-amendment-ministerial-decree-2024-04-15/p-e08aaae5e9c833ef840dcde3 (context), flemish-energy-premiums-amendment-ministerial-decree-2024-04-15/p-c14017dfad418b0fa86ae148 (cited), flemish-energy-premiums-amendment-ministerial-decree-2024-04-15/p-3fcb11d03e76e14679ede163 (context), flemish-energy-premiums-amendment-ministerial-decree-2024-04-15/p-84b6c25ce6ec732945340123 (cited), flemish-energy-premiums-amendment-ministerial-decree-2024-04-15/p-2f359b24198a90836dcdd65b (context), flemish-energy-premiums-ministerial-decree-2022-05-20-last-version/p-471adff1ea78faf71a4aa35d (context), flemish-energy-premiums-ministerial-decree-2022-05-20-last-version/p-9c980ec94c6b85f69c3db011 (cited), flemish-energy-premiums-ministerial-decree-2022-05-20-last-version/p-b3e986ea14f41a3c50e5ec65 (context), flemish-energy-premiums-ministerial-decree-2022-05-20/p-04f62a9842b7b00186b995a6 (context), flemish-single-desk-premiums-decree-2022-02-04/p-61f8ea6441524262bcf766f9 (context), flemish-single-desk-premiums-decree-2022-02-04/p-8737384beab149d8bd673e1c (cited), flemish-single-desk-premiums-decree-2022-02-04/p-028db72101fd64b00df505dc (context), flemish-single-desk-premiums-decree-2022-02-04/p-10b8243bc8adc8a568eddf2f (context), flemish-single-desk-premiums-decree-2022-02-04/p-4bd7238da36d2fdc080c179c (cited), flemish-single-desk-premiums-decree-2022-02-04/p-47db456af5ceb687e608594b (context), flemish-single-desk-premiums-decree-2022-02-04/p-e2f10d36345a7cc5ce3a3e76 (context), flemish-single-desk-premiums-decree-2022-02-04/p-83be7406a5bafaf5da70f3f8 (cited), flemish-single-desk-premiums-decree-2022-02-04/p-686931ac24f2021a5a9fbb07 (cited), flemish-single-desk-premiums-decree-2022-02-04/p-cb2bae041fa8eaa6e93c98cb (context), flemish-single-desk-premiums-decree-2022-02-04/p-c4f54c41d235926833206d26 (context), flemish-single-desk-premiums-decree-2022-02-04/p-1697e59ffd9b2af88223e8f9 (cited), flemish-single-desk-premiums-decree-2022-02-04/p-e0426e206c5b8e46200ec9d7 (context), flemish-single-desk-premiums-decree-2022-02-04/p-edceb24f1bbd94dae9296874 (context), flemish-single-desk-premiums-decree-2022-02-04/p-4acd3ff82dcc79a686f5f91f (cited), flemish-single-desk-premiums-decree-2022-02-04/p-6478303d359629789875e008 (context), mvp-technical-ministerial-decree-2026/p-513ce14a605cc44ec0284e2d (context), mvp-technical-ministerial-decree-2026/p-5a4c2e1b8e259c7b110d8d88 (cited), mvp-technical-ministerial-decree-2026/p-785b981678b3fbf508619d1c (cited), mvp-technical-ministerial-decree-2026/p-2c44e5eada698716c7a4b1b3 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8751857c-1324-44b2-ab4f-0d3d19aea378","kind":"obligation","title":"Historical rule, only for premium applications filed from 1 July 2022 to 30 June 2025: ministerial decree of 20 May 2022 on energy-premium technical requirements, art. 2, 1° to 5°, for roof or attic-floor, cavity-wall, outer-wall (outside and inside) and floor or basement-ceiling insulation: existing insulation and finishing layers did not count towards the minimum Rd value, only rooms heated directly or indirectly after the works counted and shared walls did not; a cavity was at least 50 mm wide, without earlier insulation and fully filled, with lambda at most 0.065 W/m.K and full compliance with the STS except point 5.5 of STS 71-1; for inside wall insulation the file declared supervision by an architect or placement by a certified contractor; and the application form, the contractor's signed certificate, the invoices and other evidence together held the listed data","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b"],"evidence":[{"id":"e1","sourceId":"flemish-energy-premiums-ministerial-decree-2022-05-20","passageId":"p-7cdb8370cb6fee163447277f","quote":"a) de Rd-waarde van een bestaande isolatielaag en van de afwerkingslaag mag niet mee worden verrekend om aan de minimumeis te komen;"},{"id":"e2","sourceId":"flemish-energy-premiums-ministerial-decree-2022-05-20","passageId":"p-7cdb8370cb6fee163447277f","quote":"het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken"},{"id":"e3","sourceId":"flemish-energy-premiums-ministerial-decree-2022-05-20","passageId":"p-b05cc8705d70beacb6c51f8f","quote":"a) de spouw heeft een minimale breedte van 50 millimeter;\nb) de volledige spouwbreedte moet worden opgevuld met het isolatiemateriaal;\nc) de lambdawaarde van het gebruikte isolatiemateriaal mag hoogstens 0,065 W/m.K bedragen;"},{"id":"e4","sourceId":"flemish-energy-premiums-ministerial-decree-2022-05-20","passageId":"p-3aa2cbd231975e303c7fdc98","quote":"e) het isoleren van gemeenschappelijke muren, in het geval van een halfopen of gesloten bebouwing, komt niet in aanmerking;"},{"id":"e5","sourceId":"flemish-energy-premiums-ministerial-decree-2022-05-20","passageId":"p-7b0c95757707b118b55623ef","quote":"10) een verklaring dat de werkzaamheden werden begeleid door een architect die ingeschreven is in de tabel van de Orde van Architecten en die een controletaak uitoefent op de werkzaamheden alsook het stamnummer van de begeleidende architect dan wel een verklaring dat het plaatsen van de isolatiematerialen werd uitgevoerd door een aannemer waarvan op het ogenblik van de uitvoering minstens de zaakvoerder of een werknemer beschikt over een certificaat van bekwaamheid, als vermeld in artikel 8.5.1, § 1, 8"},{"id":"e6","sourceId":"flemish-energy-premiums-ministerial-decree-2022-05-20","passageId":"p-691ce4e670ac16b0c322dd9a","quote":"c) de premie wordt berekend op basis van de vloeroppervlakte of kelderplafondoppervlakte die met het nieuw aangekochte isolatiemateriaal werd ge"},{"id":"e7","sourceId":"flemish-energy-premiums-ministerial-decree-2022-05-20","passageId":"p-1b6870d6ae7d8452326ccb70","quote":"Het Vlaams Energie en Klimaatagentschap kan richtlijnen bepalen betreffende de invulling van de in dit besluit vervatte technische vereisten"},{"id":"e8","sourceId":"flemish-energy-premiums-ministerial-decree-2022-05-20","passageId":"p-b670569378bf5169617d2c78","quote":"Art. 5. Dit besluit treedt in werking op 1 juli 2022."},{"id":"e9","sourceId":"flemish-energy-premiums-ministerial-decree-2022-05-20","passageId":"p-b05cc8705d70beacb6c51f8f","quote":"h) de gebruikte materialen, plaatsingstechnieken en plaatsers moeten volledig voldoen aan de STS, vermeld in artikel 1, 1"},{"id":"e10","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-56b1af6a0d609d6b5c4022f2","quote":"gewijzigd bij het ministerieel besluit van 29 juni 2022 en het ministerieel besluit van 15 april 2024, wordt opgeheven."},{"id":"e11","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-46afd83410b5a3d2fc87313c","quote":"Art. 8. Dit besluit treedt in werking op 1 juli 2025."},{"id":"e12","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-366ffa492b817df8c66ea865","quote":"blijven van toepassing op de premie-aanvragen die zijn aangevraagd voor 1 juli 2025."},{"id":"e13","sourceId":"flemish-energy-premiums-amendment-ministerial-decree-2024-04-15","passageId":"p-c14017dfad418b0fa86ae148","quote":"Art. 6. In artikel 4 van hetzelfde besluit, wordt tussen de zinsnede \"6.4.1/1/1,\" en de zinsnede \"6.4.1/5\" de zinsnede \"6.4.1/1/4,\" ingevoegd."},{"id":"e14","sourceId":"flemish-energy-premiums-amendment-ministerial-decree-2024-04-15","passageId":"p-84b6c25ce6ec732945340123","quote":"Art. 8. Artikel 1, 2, 5 en 6 treden in werking op 1 januari 2025."},{"id":"e15","sourceId":"flemish-energy-premiums-ministerial-decree-2022-05-20","passageId":"p-b05cc8705d70beacb6c51f8f","quote":"e) alleen isolatie van spouwmuren waarin nog geen isolatie aanwezig was, komt in aanmerking;\nf) alleen isolatie van ruimtes die na het aanbrengen van de isolatie direct of indirect verwarmd zijn komt in aanmerking;"},{"id":"e16","sourceId":"flemish-energy-premiums-ministerial-decree-2022-05-20","passageId":"p-b05cc8705d70beacb6c51f8f","quote":"h) de gebruikte materialen, plaatsingstechnieken en plaatsers moeten volledig voldoen aan de STS, vermeld in artikel 1, 1°, van het koninklijk besluit van 1 februari 2018 betreffende de statuten en de procedure voor de vaststelling van de Technische Specificaties. Punt 5.5 van de STS71-1 is daarbij niet van toepassing;"},{"id":"e17","sourceId":"flemish-energy-premiums-ministerial-decree-2022-05-20-last-version","passageId":"p-9c980ec94c6b85f69c3db011","quote":"Punt 5.5 van de STS71-1 is daarbij niet van toepassing;"},{"id":"e18","sourceId":"flemish-energy-premiums-ministerial-decree-2022-05-20","passageId":"p-7cdb8370cb6fee163447277f","quote":"1° wat betreft de nieuw geplaatste dak- of zoldervloerisolatie, vermeld in artikel 6.4.1/1, eerste lid, 1° en in artikel 6.4.1/5, eerste lid, 1° van het Energiebesluit van 19 november 2010:"},{"id":"e19","sourceId":"flemish-energy-premiums-ministerial-decree-2022-05-20","passageId":"p-b05cc8705d70beacb6c51f8f","quote":"2° wat betreft de nieuw geplaatste spouwmuurisolatie, vermeld in artikel 6.4.1/1, eerste lid, 2° en in artikel 6.4.1/5, eerste lid, 2° van het Energiebesluit van 19 november 2010:"},{"id":"e20","sourceId":"flemish-energy-premiums-ministerial-decree-2022-05-20","passageId":"p-3aa2cbd231975e303c7fdc98","quote":"3° wat betreft de nieuw geplaatste isolatie aan de buitenkant van een buitenmuur, vermeld in artikel 6.4.1/1, eerste lid, 3° en in artikel 6.4.1/5, eerste lid, 3° van het Energiebesluit van 19 november 2010:"},{"id":"e21","sourceId":"flemish-energy-premiums-ministerial-decree-2022-05-20","passageId":"p-7b0c95757707b118b55623ef","quote":"4° wat betreft de nieuw geplaatste isolatie aan de binnenkant van een buitenmuur, vermeld in artikel 6.4.1/1, eerste lid, 4° en in artikel 6.4.1/5, eerste lid, 4° van het Energiebesluit van 19 november 2010:"},{"id":"e22","sourceId":"flemish-energy-premiums-ministerial-decree-2022-05-20","passageId":"p-7b0c95757707b118b55623ef","quote":"5° wat betreft de nieuw geplaatste vloerisolatie op volle grond of nieuw geplaatste isolatie op het plafond van een kelder of een verluchte ruimte onder een verwarmde ruimte, vermeld in artikel 6.4.1/1, eerste lid, 5° en in artikel 6.4.1/5, eerste lid, 5° van het Energiebesluit van 19 november 2010:"},{"id":"e23","sourceId":"flemish-energy-premiums-ministerial-decree-2022-05-20","passageId":"p-3aa2cbd231975e303c7fdc98","quote":"a) de Rd-waarde van een bestaande isolatielaag en van de afwerkingslaag mag niet mee worden verrekend om aan de minimumeis te komen;"},{"id":"e24","sourceId":"flemish-energy-premiums-ministerial-decree-2022-05-20","passageId":"p-7b0c95757707b118b55623ef","quote":"a) de Rd-waarde van een bestaande isolatielaag en van de afwerkingslaag mag niet mee worden verrekend om aan de minimumeis te komen;"},{"id":"e25","sourceId":"flemish-energy-premiums-ministerial-decree-2022-05-20","passageId":"p-691ce4e670ac16b0c322dd9a","quote":"a) de Rd-waarde van een bestaande isolatielaag en van de afwerkingslaag mag niet mee worden verrekend om aan de minimumeis te komen;"},{"id":"e26","sourceId":"flemish-energy-premiums-ministerial-decree-2022-05-20","passageId":"p-7cdb8370cb6fee163447277f","quote":"b) de lambdawaarden die gebruikt worden voor de berekening van de Rd-waarde worden bepaald volgens de richtlijnen van NBN B 62-002 of ETA (Europese Technische Goedkeuring) of komen voor op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;"},{"id":"e27","sourceId":"flemish-energy-premiums-ministerial-decree-2022-05-20","passageId":"p-b05cc8705d70beacb6c51f8f","quote":"d) de lambdawaarden die gebruikt worden voor de berekening van de Rd-waarde worden bepaald volgens de richtlijnen van NBN B 62-002 of ETA (Europese Technische Goedkeuring) of komen voor op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;"},{"id":"e28","sourceId":"flemish-energy-premiums-ministerial-decree-2022-05-20","passageId":"p-3aa2cbd231975e303c7fdc98","quote":"b) de lambdawaarden die gebruikt worden voor de berekening van de Rd-waarde worden bepaald volgens de richtlijnen van NBN B 62-002 of ETA (Europese Technische Goedkeuring) of komen voor op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;"},{"id":"e29","sourceId":"flemish-energy-premiums-ministerial-decree-2022-05-20","passageId":"p-7b0c95757707b118b55623ef","quote":"b) de lambdawaarden die gebruikt worden voor de berekening van de Rd-waarde worden bepaald volgens de richtlijnen van NBN B 62-002 of ETA (Europese Technische Goedkeuring) of komen voor op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;"},{"id":"e30","sourceId":"flemish-energy-premiums-ministerial-decree-2022-05-20","passageId":"p-691ce4e670ac16b0c322dd9a","quote":"b) de lambdawaarden die gebruikt worden voor de berekening van de Rd-waarde worden bepaald volgens de richtlijnen van NBN B 62-002 of ETA (Europese Technische Goedkeuring) of komen voor op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;"},{"id":"e31","sourceId":"flemish-energy-premiums-ministerial-decree-2022-05-20","passageId":"p-7cdb8370cb6fee163447277f","quote":"c) de premie wordt berekend op basis van de dak- of zoldervloeroppervlakte die met het nieuw aangekochte isolatiemateriaal werd geïsoleerd en kan nooit het aantal vierkante meter aangekocht isolatiemateriaal overschrijden;"},{"id":"e32","sourceId":"flemish-energy-premiums-ministerial-decree-2022-05-20","passageId":"p-3aa2cbd231975e303c7fdc98","quote":"c) de premie wordt berekend op basis van de buitenmuuroppervlakte die met het nieuw aangekochte isolatiemateriaal werd geïsoleerd en kan nooit het aantal vierkante meter aangekocht isolatiemateriaal overschrijden;"},{"id":"e33","sourceId":"flemish-energy-premiums-ministerial-decree-2022-05-20","passageId":"p-7b0c95757707b118b55623ef","quote":"c) de premie wordt berekend op basis van de buitenmuuroppervlakte die met het nieuw aangekochte isolatiemateriaal werd geïsoleerd en kan nooit het aantal vierkante meter aangekocht isolatiemateriaal overschrijden;"},{"id":"e34","sourceId":"flemish-energy-premiums-ministerial-decree-2022-05-20","passageId":"p-691ce4e670ac16b0c322dd9a","quote":"c) de premie wordt berekend op basis van de vloeroppervlakte of kelderplafondoppervlakte die met het nieuw aangekochte isolatiemateriaal werd geïsoleerd en kan nooit het aantal vierkante meter aangekocht isolatiemateriaal overschrijden;"},{"id":"e35","sourceId":"flemish-energy-premiums-ministerial-decree-2022-05-20","passageId":"p-7cdb8370cb6fee163447277f","quote":"d) alleen isolatie van ruimtes die na het aanbrengen van de isolatie direct of indirect verwarmd zijn komt in aanmerking;"},{"id":"e36","sourceId":"flemish-energy-premiums-ministerial-decree-2022-05-20","passageId":"p-3aa2cbd231975e303c7fdc98","quote":"d) alleen isolatie van ruimtes die na het aanbrengen van de isolatie direct of indirect verwarmd zijn komt in aanmerking;"},{"id":"e37","sourceId":"flemish-energy-premiums-ministerial-decree-2022-05-20","passageId":"p-7b0c95757707b118b55623ef","quote":"d) alleen isolatie van ruimtes die na het aanbrengen van de isolatie direct of indirect verwarmd zijn komt in aanmerking;"},{"id":"e38","sourceId":"flemish-energy-premiums-ministerial-decree-2022-05-20","passageId":"p-691ce4e670ac16b0c322dd9a","quote":"d) alleen isolatie van ruimtes die na het aanbrengen van de isolatie direct of indirect verwarmd zijn komt in aanmerking;"},{"id":"e39","sourceId":"flemish-energy-premiums-ministerial-decree-2022-05-20","passageId":"p-e184a5b1c8e5234db390731e","quote":"2° direct verwarmde ruimte: elke ruimte voorzien van een gebouwgebonden warmteafgiftetoestel;\n3° indirect verwarmde ruimte: elke ruimte die zelf niet direct verwarmd wordt, maar die minstens één niet-permanente opening deelt met een direct verwarmde ruimte van dezelfde gebouweenheid. De openingen kunnen zich in horizontale, verticale en schuine scheidingsvlakken bevinden;"},{"id":"e40","sourceId":"flemish-energy-premiums-ministerial-decree-2022-05-20","passageId":"p-7cdb8370cb6fee163447277f","quote":"e) de premie is geldig voor ofwel dakisolatie ofwel zoldervloerisolatie binnen hetzelfde beschermd volume, niet voor beide;\nf) zoldervloerisolatie wordt alleen als dakisolatie beschouwd wanneer het de vloer van een onverwarmde zolder betreft;\ng) als het de isolatie van een hellend dak betreft, moet ook een dampscherm aanwezig zijn langs de binnenzijde van het gebouw;"},{"id":"e41","sourceId":"flemish-energy-premiums-ministerial-decree-2022-05-20","passageId":"p-b05cc8705d70beacb6c51f8f","quote":"g) het isoleren van gemeenschappelijke muren, in het geval van een halfopen of gesloten bebouwing, komt niet in aanmerking;"},{"id":"e42","sourceId":"flemish-energy-premiums-ministerial-decree-2022-05-20","passageId":"p-7b0c95757707b118b55623ef","quote":"e) het isoleren van gemeenschappelijke muren, in het geval van een halfopen of gesloten bebouwing, komt niet in aanmerking;"},{"id":"e43","sourceId":"flemish-energy-premiums-ministerial-decree-2022-05-20","passageId":"p-7cdb8370cb6fee163447277f","quote":"h) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken, vermeld in artikel 3, tweede lid, 7° van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021, bevatten samen minstens:"},{"id":"e44","sourceId":"flemish-energy-premiums-ministerial-decree-2022-05-20","passageId":"p-7cdb8370cb6fee163447277f","quote":"1) de datum waarop de werken werden uitgevoerd;\n2) de soort, het merk en het type van het isolatiemateriaal;\n3) de kostprijs van het materiaal en de plaatsing;\n4) het aantal vierkante meter isolatiemateriaal;\n5) de dikte van het geplaatste isolatiemateriaal;\n6) de Rd-waarde van het geplaatste isolatiemateriaal;\n7) de vermelding of de isolatie werd aangebracht in het dak dan wel op de zoldervloer;\n8) een verklaring dat de Rd-waarde van een bestaande isolatielaag en van de afwerkingslaag niet is mee verrekend;\n9) een verklaring dat de lambdawaarden die gebruikt werden voor de berekening van de Rd-waarde werden bepaald volgens de richtlijnen van NBN B 62-002 of ETA (Europese Technische Goedkeuring) of voorkomen op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;\n10) een verklaring dat de ingediende facturen enkel betrekking hebben op isolatie van direct of indirect verwarmde ruimtes;"},{"id":"e45","sourceId":"flemish-energy-premiums-ministerial-decree-2022-05-20","passageId":"p-b05cc8705d70beacb6c51f8f","quote":"11) een verklaring dat, als het de isolatie van een zoldervloer betreft, het de vloer van een onverwarmde zolder betreft;\n12) een verklaring dat, als het de isolatie van een hellend dak betreft, een dampscherm aanwezig is langs de binnenzijde;"},{"id":"e46","sourceId":"flemish-energy-premiums-ministerial-decree-2022-05-20","passageId":"p-b05cc8705d70beacb6c51f8f","quote":"i) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken, vermeld in artikel 3, tweede lid, 7° van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021, bevatten samen minstens:"},{"id":"e47","sourceId":"flemish-energy-premiums-ministerial-decree-2022-05-20","passageId":"p-b05cc8705d70beacb6c51f8f","quote":"1) de datum waarop de werken werden uitgevoerd;\n2) de soort, het merk en het type van het isolatiemateriaal;\n3) de kostprijs van het materiaal en de plaatsing;\n4) het aantal opgevulde vierkante meter;\n5) de dikte van het gebruikte isolatiemateriaal;\n6) de lambdawaarde van het gebruikte isolatiemateriaal;\n7) een verklaring dat de lambdawaarden bepaald worden volgens de richtlijnen van NBN B62-002 of ETA (Europese Technische Goedkeuring) of voorkomen op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;"},{"id":"e48","sourceId":"flemish-energy-premiums-ministerial-decree-2022-05-20","passageId":"p-3aa2cbd231975e303c7fdc98","quote":"8) een verklaring van overeenkomstigheid waaruit blijkt dat is voldaan aan de STS, vermeld in 2°, h);\n9) een verklaring dat de ingediende facturen enkel betrekking hebben op isolatie van een spouwmuur waarin nog geen isolatie aanwezig was;\n10) een verklaring dat de ingediende facturen enkel betrekking hebben op isolatie van direct of indirect verwarmde ruimtes;"},{"id":"e49","sourceId":"flemish-energy-premiums-ministerial-decree-2022-05-20","passageId":"p-3aa2cbd231975e303c7fdc98","quote":"f) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken, vermeld in artikel 3, tweede lid, 7° van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021, bevatten samen minstens:"},{"id":"e50","sourceId":"flemish-energy-premiums-ministerial-decree-2022-05-20","passageId":"p-3aa2cbd231975e303c7fdc98","quote":"1) de datum waarop de werken werden uitgevoerd;\n2) de soort, het merk en het type van het isolatiemateriaal;\n3) de kostprijs van het materiaal en de plaatsing;\n4) het aantal vierkante meter isolatiemateriaal;\n5) de dikte van het geplaatste isolatiemateriaal;\n6) de Rd-waarde van het geplaatste isolatiemateriaal;\n7) een verklaring dat de Rd-waarde van een bestaande isolatielaag en van de afwerkingslaag niet is mee verrekend;\n8) een verklaring dat de lambdawaarden die gebruikt werden voor de berekening van de Rd-waarde werden bepaald volgens de richtlijnen van NBN B 62-002 of ETA (Europese Technische Goedkeuring) of voorkomen op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;\n9) een verklaring dat de ingediende facturen enkel betrekking hebben op isolatie van direct of indirect verwarmde ruimtes;"},{"id":"e51","sourceId":"flemish-energy-premiums-ministerial-decree-2022-05-20","passageId":"p-7b0c95757707b118b55623ef","quote":"f) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken, vermeld in artikel 3, tweede lid, 7° van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021, bevatten samen minstens:"},{"id":"e52","sourceId":"flemish-energy-premiums-ministerial-decree-2022-05-20","passageId":"p-7b0c95757707b118b55623ef","quote":"1) de datum waarop de werken werden uitgevoerd;\n2) de soort, het merk en het type van het isolatiemateriaal;\n3) de kostprijs van het materiaal en de plaatsing;\n4) het aantal vierkante meter isolatiemateriaal;\n5) de dikte van het geplaatste isolatiemateriaal;\n6) de Rd-waarde van het geplaatste isolatiemateriaal;\n7) een verklaring dat de Rd-waarde van een bestaande isolatielaag en van de afwerkingslaag niet is mee verrekend;\n8) een verklaring dat de lambdawaarden die gebruikt werden voor de berekening van de Rd-waarde werden bepaald volgens de richtlijnen van NBN B 62-002 of ETA (Europese Technische Goedkeuring) of voorkomen op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;\n9) een verklaring dat de ingediende facturen enkel betrekking hebben op isolatie van direct of indirect verwarmde ruimtes;"},{"id":"e53","sourceId":"flemish-energy-premiums-ministerial-decree-2022-05-20","passageId":"p-691ce4e670ac16b0c322dd9a","quote":"e) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken, vermeld in artikel 3, tweede lid, 7° van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021, bevatten samen minstens:"},{"id":"e54","sourceId":"flemish-energy-premiums-ministerial-decree-2022-05-20","passageId":"p-691ce4e670ac16b0c322dd9a","quote":"1) de datum waarop de werken werden uitgevoerd;\n2) de soort, het merk en het type van het isolatiemateriaal;\n3) de kostprijs van het materiaal en de plaatsing;\n4) het aantal vierkante meter isolatiemateriaal;\n5) de dikte van het geplaatste isolatiemateriaal;\n6) de Rd-waarde van het geplaatste isolatiemateriaal;\n7) een verklaring dat de Rd-waarde van een bestaande isolatielaag en van de afwerkingslaag niet is mee verrekend;\n8) een verklaring dat de lambdawaarden die gebruikt werden voor de berekening van de Rd-waarde werden bepaald volgens de richtlijnen van NBN B 62-002 of ETA (Europese Technische Goedkeuring) of voorkomen op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;\n9) een verklaring dat de ingediende facturen enkel betrekking hebben op isolatie van direct of indirect verwarmde ruimtes;"},{"id":"e55","sourceId":"flemish-energy-premiums-ministerial-decree-2022-05-20","passageId":"p-7b0c95757707b118b55623ef","quote":"10) een verklaring dat de werkzaamheden werden begeleid door een architect die ingeschreven is in de tabel van de Orde van Architecten en die een controletaak uitoefent op de werkzaamheden alsook het stamnummer van de begeleidende architect dan wel een verklaring dat het plaatsen van de isolatiematerialen werd uitgevoerd door een aannemer waarvan op het ogenblik van de uitvoering minstens de zaakvoerder of een werknemer beschikt over een certificaat van bekwaamheid, als vermeld in artikel 8.5.1, § 1, 8° van het Energiebesluit van 19 november 2010, alsook het certificeringsnummer van de uitvoerende aannemer, zaakvoerder of werknemer;"},{"id":"e56","sourceId":"flemish-energy-premiums-ministerial-decree-2022-05-20","passageId":"p-b05cc8705d70beacb6c51f8f","quote":"13) als de dak- of zoldervloerisolatie werd aangebracht in een ander gebouw dan een premiewoning, woongebouw, collectief woongebouw of een nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw: een grondplan van het gebouw waar de isolatie werd aangebracht, met aanduiding van de betrokken oppervlaktes;"},{"id":"e57","sourceId":"flemish-energy-premiums-ministerial-decree-2022-05-20","passageId":"p-3aa2cbd231975e303c7fdc98","quote":"11) als de spouwmuurisolatie werd aangebracht in een ander gebouw dan een premiewoning, woongebouw, collectief woongebouw of een nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw: een grondplan van het gebouw waar de isolatie werd aangebracht, met aanduiding van de betrokken oppervlaktes;"},{"id":"e58","sourceId":"flemish-energy-premiums-ministerial-decree-2022-05-20","passageId":"p-7b0c95757707b118b55623ef","quote":"10) als de buitenmuurisolatie werd aangebracht aan de buitenzijde van een ander gebouw dan een premiewoning, woongebouw, collectief woongebouw of een nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw: een grondplan van het gebouw waar de isolatie werd aangebracht, met aanduiding van de betrokken oppervlaktes;"},{"id":"e59","sourceId":"flemish-energy-premiums-ministerial-decree-2022-05-20","passageId":"p-7b0c95757707b118b55623ef","quote":"11) als de buitenmuurisolatie werd aangebracht aan de binnenzijde van een ander gebouw dan een premiewoning, woongebouw, collectief woongebouw of een nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw: een grondplan van het gebouw waar de isolatie werd aangebracht, met aanduiding van de betrokken oppervlaktes;"},{"id":"e60","sourceId":"flemish-energy-premiums-ministerial-decree-2022-05-20","passageId":"p-691ce4e670ac16b0c322dd9a","quote":"10) als de vloerisolatie op volle grond of de isolatie op het plafond van een kelder werd aangebracht in een ander gebouw dan een premiewoning, woongebouw, collectief woongebouw of een nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw: een grondplan van het gebouw waar de isolatie werd aangebracht, met aanduiding van de betrokken oppervlaktes;"},{"id":"e61","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-8737384beab149d8bd673e1c","quote":"1° een premie van 4 euro per m2 voor door een aannemer nieuw geplaatste dak- of zoldervloerisolatie, op voorwaarde dat de warmteweerstand Rd van de nieuw aangebrachte isolatielaag minimaal 4,5 m2K/W bedraagt;"},{"id":"e62","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-8737384beab149d8bd673e1c","quote":"3° een premie van 30 euro per m2 voor door een aannemer nieuw geplaatste isolatie aan de buitenkant van een buitenmuur, op voorwaarde dat de warmteweerstand Rd van de nieuw aangebrachte isolatielaag minimaal 3 m2K/W bedraagt;"},{"id":"e63","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-8737384beab149d8bd673e1c","quote":"4° een premie van 15 euro per m2 voor door een aannemer nieuw geplaatste isolatie aan de binnenkant van een buitenmuur, op voorwaarde dat de warmteweerstand van de nieuw aangebrachte isolatielaag minimaal 2 m2K/W bedraagt. De uitgevoerde werkzaamheden moeten worden begeleid door een architect die ingeschreven is in de tabel van de Orde van Architecten en die een controletaak uitoefent op de werkzaamheden, of de isolatiematerialen moeten worden geplaatst door een aannemer waarvan op het ogenblik van de uitvoering minstens de zaakvoerder of een werknemer beschikt over een certificaat van bekwaamheid als vermeld in artikel 8.5.1, § 1, 8°, van dit besluit. Als de voormelde aannemer niet beschikt over het voormelde certificaat van bekwaamheid, moet de kwaliteitsvolle uitvoering gevalideerd worden door een persoon die beschikt over een certificaat van bekwaamheid als vermeld in artikel 8.5.1, § 1, 8° van dit besluit;"},{"id":"e64","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-8737384beab149d8bd673e1c","quote":"5° een premie van 6 euro per m2 voor door een aannemer nieuw geplaatste vloerisolatie op volle grond of nieuw geplaatste isolatie op het plafond van een kelder of een verluchte ruimte onder een verwarmde ruimte, op voorwaarde dat de warmteweerstand van de nieuw aangebrachte isolatielaag minimaal 2 m2K/W bedraagt;"},{"id":"e65","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-4bd7238da36d2fdc080c179c","quote":"\"Art. 6.4.1/5. Aan de investeerder die daarvoor een aanvraag indient, worden premies verleend voor de volgende categorieën van energiebesparende werkzaamheden in andere bestaande gebouwen dan premiewoningen, woongebouwen en collectieve woongebouwen, of gebouwen die geheel of gedeeltelijk worden herbestemd tot nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw, en die in het Vlaamse Gewest liggen:"},{"id":"e66","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-83be7406a5bafaf5da70f3f8","quote":"1° dakrenovatie:\na) het aanbrengen van dak- of zoldervloerisolatie die voldoet aan de criteria door of krachtens artikel 6.4.1/1, 1°, van het Energiebesluit van 19 november 2010;"},{"id":"e67","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-83be7406a5bafaf5da70f3f8","quote":"2° buitenmuurrenovatie:\na) het aanbrengen van buitenmuurisolatie volgens de criteria door of krachtens artikel 6.4.1/1, 2°, van het Energiebesluit van 19 november 2010;\nb) het aanbrengen van buitenmuurisolatie volgens de criteria door of krachtens artikel 6.4.1/1, 3°, van het Energiebesluit van 19 november 2010;\nc) het aanbrengen van buitenmuurisolatie volgens de criteria door of krachtens artikel 6.4.1/1, 4°, van het Energiebesluit van 19 november 2010;"},{"id":"e68","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-686931ac24f2021a5a9fbb07","quote":"4° renovatie van vloeren en funderingen:\na) nieuw geplaatste vloerisolatie op volle grond of nieuw geplaatste isolatie op het plafond van een kelder of een verluchte ruimte onder een verwarmde ruimte volgens de criteria door of krachtens artikel 6.4.1/1, 5°, van het Energiebesluit van 19 november 2010;"},{"id":"e69","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-1697e59ffd9b2af88223e8f9","quote":"Art. 46. Met behoud van toepassing van artikel 12.3.7 en 12.3.27 van het Energiebesluit van 19 november 2010 blijven artikel 6.4.1 tot en met 6.4.1/9 van het Energiebesluit van 19 november 2010, in de lezing voorafgaand aan het vervangen of wijzigen ervan bij artikel 6 tot en met 23 van dit besluit, van toepassing op de premies die bij de elektriciteitsdistributienetbeheerders zijn aangevraagd vóór 1 juli 2022."},{"id":"e70","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-4acd3ff82dcc79a686f5f91f","quote":"§ 5. De premies, vermeld in artikel 6.4.1/1 tot en met 6.4.1/5/2, § 1, kunnen pas worden aangevraagd nadat de eindfactuur voor de uitgevoerde werkzaamheden is opgemaakt.\nDe premies, vermeld in artikel 6.4.1/1, 6.4.1/1/1, 6.4.1/5 en 6.4.1/5/1, kunnen alleen worden uitbetaald voor facturen die zijn gedateerd in de periode van 24 maanden die voorafgaan aan de aanvraagdatum."},{"id":"e71","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-5a4c2e1b8e259c7b110d8d88","versionId":"1539781","versionStart":"2026-03-01","quote":"Het ministerieel besluit van 26 juni 2025 tot vaststelling van de nadere regels en technische vereisten, vermeld in artikels 6.4.1/1, 6.4.1/1/1, 6.4.1/5, 6.4.1/1/4 en 6.4.1/5/1 van het Energiebesluit van 19 november 2010 wordt opgeheven."},{"id":"e72","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-785b981678b3fbf508619d1c","versionId":"1539782","versionStart":"2026-03-01","quote":"De bepalingen van het ministerieel besluit van 26 juni 2025 tot vaststelling van de nadere regels en technische vereisten, vermeld in artikels 6.4.1/1, 6.4.1/1/1, 6.4.1/5, 6.4.1/1/4 en 6.4.1/5/1 van het Energiebesluit van 19 november 2010 blijven van toepassing op de premie-aanvragen die zijn aangevraagd voor 1 maart 2026."}],"actor":{"text":"Premium applicants, and the insulation contractors who fill in and sign the certificate, for applications filed from 1 July 2022 up to and including 30 June 2025.","evidenceIds":["e2","e8","e12"]},"action":{"text":"Past rule: the insulation works met the technical rules below, and the application form, the certificate filled in and signed by the contractor, the invoices and other evidence together contained at least the listed data and declarations.","evidenceIds":["e1","e2","e3","e4","e5","e6","e16","e43","e46","e49","e51","e53"]},"conditions":[{"text":"The agency could issue guidelines on the technical requirements (art. 4; from 1 January 2025 also for the label premium of art. 6.4.1/1/4 of the Energiebesluit).","evidenceIds":["e7","e13","e14"]},{"text":"Scope: new insulation for the energy premiums of Energiebesluit art. 6.4.1/1 (dwellings and residential buildings) and art. 6.4.1/5 (other buildings). From 1 July 2022 the housing allowance of Besluit Vlaamse Codex Wonen art. 5.189, § 2 also listed these insulation works 'volgens de criteria door of krachtens' art. 6.4.1/1; reading, not stated in the decree: the same technical rules therefore counted for that allowance.","evidenceIds":["e18","e19","e20","e21","e22","e65","e66","e67","e68"]},{"text":"Roof or attic floor, outer wall (outside and inside) and floor or basement ceiling: the Rd value of an existing insulation layer and of the finishing layer does not count towards the minimum. The minimum itself is in Energiebesluit art. 6.4.1/1, as replaced from 1 July 2022, for the new layer: 4.5 m²K/W for a roof or attic floor, 3 m²K/W on the outside and 2 m²K/W on the inside of an outer wall, and 2 m²K/W for a floor or basement ceiling.","evidenceIds":["e1","e23","e24","e25","e61","e62","e63","e64"]},{"text":"All five categories: the lambda values used to calculate the Rd value are determined under NBN B 62-002 or an ETA (European Technical Approval), or appear on the product's CE marking and declaration of performance (DoP).","evidenceIds":["e26","e27","e28","e29","e30"]},{"text":"Roof or attic floor, outer wall (outside and inside) and floor or basement ceiling: the premium is calculated on the area insulated with newly purchased insulation and never exceeds the square metres purchased.","evidenceIds":["e6","e31","e32","e33","e34"]},{"text":"All five categories: only insulation of rooms that are heated directly or indirectly after the works counts. A directly heated room has a building-bound heat emitter; an indirectly heated room shares at least one non-permanent opening with a directly heated room of the same building unit.","evidenceIds":["e35","e15","e36","e37","e38","e39"]},{"text":"Roof: the premium covers either roof insulation or attic-floor insulation within the same protected volume, not both; attic-floor insulation counts only for the floor of an unheated attic; a pitched roof also has a vapour barrier on the inside of the building.","evidenceIds":["e40"]},{"text":"Cavity wall: the cavity is at least 50 mm wide, had no insulation before and is fully filled; lambda at most 0.065 W/m.K; the materials, placing techniques and installers fully meet the STS of art. 1, 1° of the royal decree of 1 February 2018, except point 5.5 of STS 71-1.","evidenceIds":["e3","e9","e15","e16","e17"]},{"text":"Inside of an outer wall: the file holds either a declaration that the works were accompanied by an architect registered with the Order of Architects who exercises a control task over the works, with the architect's registration number, or a declaration that the insulation was placed by a contractor of whom, at the time of the works, at least the manager or an employee held a certificate of competence under Energiebesluit art. 8.5.1, § 1, 8°, with the certification number. Energiebesluit art. 6.4.1/1, first paragraph, 4° adds that, if that contractor has no such certificate, a person who holds it validates the quality of the work; the decree of 20 May 2022 does not say how the file shows this.","evidenceIds":["e5","e55","e63"]},{"text":"File, roof or attic floor, outer wall and floor or basement ceiling: date of the works; kind, brand and type of insulation; cost of material and placing; m² of insulation; thickness; Rd value; and declarations that existing and finishing layers were not counted, on the source of the lambda values and that the invoices concern only directly or indirectly heated rooms. For roofs also whether the roof or the attic floor was insulated, and declarations that the attic is unheated (attic floor) and that a vapour barrier is present on the inside (pitched roof).","evidenceIds":["e43","e44","e45","e49","e50","e51","e52","e53","e54"]},{"text":"File, cavity wall: date of the works; kind, brand and type of insulation; cost of material and placing; m² filled; thickness; lambda value; and declarations on the source of the lambda values, of conformity with the STS, that the invoices concern only a cavity wall without earlier insulation, and that they concern only directly or indirectly heated rooms.","evidenceIds":["e46","e47","e48"]},{"text":"For a building other than a (new) premium dwelling, residential building or collective residential building the file also holds a floor plan that marks the insulated areas.","evidenceIds":["e56","e57","e58","e59","e60"]}],"exceptions":[{"text":"Cavity walls and outer walls (outside and inside): shared walls of semi-detached or terraced buildings do not qualify.","evidenceIds":["e41","e4","e42"]},{"text":"Point 5.5 of STS 71-1 does not apply.","evidenceIds":["e16","e17"]}],"timing":[{"text":"The decree applied from 1 July 2022 and was repealed on 1 July 2025; it still applies to premium applications filed before 1 July 2025.","evidenceIds":["e8","e10","e11","e12"]},{"text":"Before: premiums applied for with the electricity distribution system operators before 1 July 2022 stay under the earlier wording of Energiebesluit arts. 6.4.1 to 6.4.1/9 (art. 46 of the Flemish Government decree of 4 February 2022), not under these rules.","evidenceIds":["e69","e8"]},{"text":"After: applications filed from 1 July 2025 follow the ministerial decree of 26 June 2025 and those filed from 1 March 2026 the ministerial decree of 25 February 2026. The repeal of the 2025 decree on 1 March 2026 keeps its provisions for applications filed before that date, so a file from before 1 July 2025 is still judged by the 2022 rules.","evidenceIds":["e11","e12","e71","e72"]},{"text":"The transitional rules look at the date of the application, not at the date of the works or the invoice. The invoice date matters separately: under Energiebesluit art. 6.4.1/6, § 5, as replaced from 1 July 2022, an application could be filed only after the final invoice was issued, and the premium was paid only for invoices dated in the 24 months before the application.","evidenceIds":["e12","e69","e70"]}],"quantities":[{"text":"Cavity width at least 50 mm; lambda at most 0.065 W/m.K.","evidenceIds":["e3"]},{"text":"Minimum Rd of the new layer (Energiebesluit art. 6.4.1/1): 4.5 m²K/W roof or attic floor; 3 m²K/W outside and 2 m²K/W inside of an outer wall; 2 m²K/W floor or basement ceiling.","evidenceIds":["e61","e62","e63","e64"]}],"limitations":["Quoted from the archived Belgian Official Gazette text (original publication) of the ministerial decree of 20 May 2022. Its amendments do not change art. 2, 1° to 5°: the ministerial decree of 29 June 2022 changes only art. 3, 2° and the annexes, and that of 15 April 2024 changes in art. 2 only point 7° (its art. 3). A text comparison with the last consolidated version before the repeal (Justel archived version 003) shows no difference in art. 2, 1° to 5°.","A text comparison shows that art. 2, 1° to 5° of the 2025 decree differs only in article references and punctuation. Applications from 1 July 2025 to 28 February 2026: lk-da520783-986a-4c9d-a01f-651c527ac2cd (roof), lk-992bb2c9-4ef6-432d-9849-4465359667d6 (cavity), lk-6b9fca99-f4a7-44e2-9b5e-c069549b3e2d (outside), lk-05e13421-2d95-43d6-b079-5b9c7dbbafec (inside) and lk-a7914ac8-3cf0-4fcf-afe2-5bfbb02f835c (floor). Art. 2, 6° (glazing) and 7° (asbestos) of the 2022 decree are in lk-d9540f79-45fd-4e03-afb1-3a9fb7366135 and lk-8e0e673a-e15a-46e5-b443-7ec53d79b31a.","The Energiebesluit and Codex Wonen passages are quoted from the Flemish Government decree of 4 February 2022 that inserted them from 1 July 2022. Their versions between then and 30 June 2025 are not archived; the Energiebesluit version from 1 January 2026 still prints the same minimum Rd values, and the validation route for inside wall insulation, for applications filed before 1 July 2025. The premium amounts, who could apply, the age of the building and the temporary exceptions on invoice age (such as art. 43 of that decree, for the housing allowance) are not restated. The STS and what their point 5.5 requires are not archived.","A premium file is the client's application; Flie could help the contractor keep the data its signed attestation must contain (dates, product, quantities, values, photos), but it must not file applications, decide eligibility or claim that a premium will be granted.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","LR7 improvement 2026-12-26: point 5.5 of STS 71-1 is excluded; the heated-room, lambda, existing-layer, area and roof rules, the file contents, the minimum Rd values and the roles of application and invoice date are added."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-07-01","evidenceIds":["e8"],"note":"Art. 5 of the ministerial decree of 20 May 2022."},"applicationUntil":{"status":"KNOWN","value":"2025-07-01","evidenceIds":["e10","e11","e12"],"note":"Exclusive, by date of the premium application. Art. 6 of the ministerial decree of 26 June 2025 repeals the decree and art. 8 sets 1 July 2025 as the start of that repeal."},"transitional":[{"text":"The rules stay applicable to premium applications filed before 1 July 2025, also after that date (art. 7 of the ministerial decree of 26 June 2025).","evidenceIds":["e12"]}],"verifiedOn":"2026-12-26"}}
```

## lk-8d665199-220d-43fd-bb11-31e554e87cd8

- inputSha256: `ddb973ef8528d04452e7b1e5a5d40d6a05e489b424cf02ebd12ea9057fb0d415`
- dependencyDigests: `{}`
- passages: mvp-contractor-certificate-asbestos-roof-removal/p-137b6716a2c4b691c50b33d8 (cited), mvp-contractor-certificate-asbestos-roof-removal/p-b300ee527a0f6db5ae8b17b9 (cited), mvp-contractor-certificate-asbestos-roof-removal/p-17fb2c74c2ca80954a66d410 (context), mvp-contractor-certificate-floor-insulation/p-68a0f0c9ad02c6908f877225 (cited), mvp-contractor-certificate-floor-insulation/p-93a40dcfd65f01503833296d (cited), mvp-contractor-certificate-floor-insulation/p-b20f385ec81284552fafe779 (context), mvp-contractor-certificate-heat-pump-boiler/p-68d48797b95bb3763f9e7aef (cited), mvp-contractor-certificate-heat-pump-boiler/p-3d3c499c64e49a15a3e8d0d0 (cited), mvp-contractor-certificate-heat-pump-boiler/p-67bcee9e967de2cb27fbc23b (context), mvp-contractor-certificate-heat-pump-non-residential/p-b6fdb0fddb664ee916406da7 (cited), mvp-contractor-certificate-heat-pump-non-residential/p-87a40191172b92bfbd487d15 (cited), mvp-contractor-certificate-heat-pump-non-residential/p-b092572db96f23784b2c0091 (context), mvp-contractor-certificate-heat-pump-residential/p-e5fa3f6a417e2bcaadb01998 (cited), mvp-contractor-certificate-heat-pump-residential/p-542f259396ebc80ab4022127 (cited), mvp-contractor-certificate-heat-pump-residential/p-090ed91dbb140ed9acb081a2 (context), mvp-contractor-certificate-outer-wall-insulation/p-e9e5e2becee7b8e4c9a432c6 (cited), mvp-contractor-certificate-outer-wall-insulation/p-fec7157511f2ca759a3d25ba (cited), mvp-contractor-certificate-outer-wall-insulation/p-9222545c952f7227151e35b2 (context), mvp-contractor-certificate-roof-insulation/p-0ced43d9ce297f92c3da6053 (cited), mvp-contractor-certificate-roof-insulation/p-4cff94df0f62584029a25609 (cited), mvp-contractor-certificate-roof-insulation/p-2b5aad74b4d1c7bb198e3617 (context), mvp-guidance-floor/p-c7c5407e7a0b4f80769f3843 (context), mvp-guidance-floor/p-781e64e75e9b60e55f455f5c (cited), mvp-guidance-floor/p-a6a9aa1e1c7f9a95ad00a089 (context), mvp-guidance-heat-pump/p-1fecca6130abf4b5716ed4c9 (context), mvp-guidance-heat-pump/p-c89aff7b2fd61f0b81d33df1 (cited), mvp-guidance-heat-pump/p-a368c615cde2faa6a35632cf (context), mvp-guidance-floor/p-33e0bb33e65eb12bc75b0a95 (context), mvp-guidance-floor/p-ea8a47e9bfa7b5c31b0f0cbc (cited), mvp-guidance-floor/p-ee0484c0498aadce75e02a4a (cited), mvp-contractor-certificate-outer-wall-insulation/p-263017744f54f92e05f93cdc (context), mvp-contractor-certificate-outer-wall-insulation/p-5a8c7078833d5d8bc1947762 (cited), mvp-contractor-certificate-outer-wall-insulation/p-c1bb121e812a192479522f44 (cited), mvp-guidance-outer-wall/p-1c2c820fd42a39a1fa200122 (context), mvp-guidance-outer-wall/p-1f320fce421604eae23ac2fc (cited), mvp-guidance-outer-wall/p-1c5117e576ce8a48dba4beca (context), mvp-technical-ministerial-decree-2026/p-7e3376ce720750c15229d546 (cited), mvp-technical-ministerial-decree-2026/p-7d58df3e39354d818e41cebc (cited), mvp-technical-ministerial-decree-2026/p-8df5cffd76635044c13ceb83 (cited), mvp-technical-ministerial-decree-2026/p-7663b6b1b853ccb496f6e27b (cited), mvp-technical-ministerial-decree-2026/p-f93bc197723d722760ce2cd6 (cited), mvp-technical-ministerial-decree-2026/p-fddcf9c3f713787d95b6f22f (cited), mvp-technical-ministerial-decree-2026/p-0239bd4a3f5e7803c12a6240 (context), mvp-technical-ministerial-decree-2026/p-0606e474f00fe97d63a01b4a (cited), mvp-technical-ministerial-decree-2026/p-64acc00a6cb6cabdeb957933 (cited), mvp-technical-ministerial-decree-2026/p-5a70408ba277ba7fcefa3b02 (cited), mvp-technical-ministerial-decree-2026/p-323910925b8c4d43a9782584 (cited), mvp-technical-ministerial-decree-2026/p-cd8986e39e69cf8f96d9bad2 (cited), mvp-technical-ministerial-decree-2026/p-ea710ca3a7ed2eac07b4f4c3 (context), mvp-technical-ministerial-decree-2026/p-c513345c6251cedab046f276 (context), mvp-technical-ministerial-decree-2026/p-c74da19f7d08e35c0cc05983 (cited), mvp-technical-ministerial-decree-2026/p-45779266db614dbeccc59c88 (cited), mvp-technical-ministerial-decree-2026/p-513ce14a605cc44ec0284e2d (cited), mvp-technical-ministerial-decree-2026/p-5a4c2e1b8e259c7b110d8d88 (context), flemish-single-desk-premiums-decree-2022-02-04/p-37b28655a808fcbd443e7d0f (context), flemish-single-desk-premiums-decree-2022-02-04/p-ac52bfad5e28fefa8e518381 (cited), flemish-single-desk-premiums-decree-2022-02-04/p-9d167620e95f83a986da6e62 (context), flemish-energy-premiums-ministerial-decree-2022-05-20/p-e184a5b1c8e5234db390731e (context), flemish-energy-premiums-ministerial-decree-2022-05-20/p-7cdb8370cb6fee163447277f (cited), flemish-energy-premiums-ministerial-decree-2022-05-20/p-b05cc8705d70beacb6c51f8f (context), flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26/p-caf03d8689a4368b86adcbd1 (context), flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26/p-30ed0be3a58bfa7ee522a6b0 (cited), flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26/p-e0d82d27d97c82f95c9bc70f (context), mvp-contractor-information-sheet/p-dac76564cedcc262e0f06524 (context), mvp-contractor-information-sheet/p-5ab7db4e0789ee47e0ddde69 (cited), mvp-contractor-information-sheet/p-80f5a5893488f50f5bd450a2 (cited), mvp-contractor-information-sheet/p-2357d544a5344ba4f15db658 (context), mvp-contractor-information-sheet/p-9cfea8d849d31da31e8a450b (context), mvp-contractor-information-sheet/p-6d43f853bcb9d9c7fe0c44c9 (cited), mvp-contractor-information-sheet/p-617bd647639864e56b3e205a (cited), mvp-contractor-certificate-floor-insulation/p-a036445ffee946cadd2507e3 (cited), mvp-contractor-certificate-heat-pump-residential/p-38203f32f22fc10aa9d90864 (context), mvp-contractor-certificate-heat-pump-residential/p-b51dce9c47e1c882511a81b6 (cited), mvp-contractor-certificate-heat-pump-non-residential/p-0a99b168a2919a52ecd8190b (context), mvp-contractor-certificate-heat-pump-non-residential/p-4450aeb3965c931ea249e7d5 (cited), mvp-guidance-floor/p-e6b67a7bcd9cc411ddb6b917 (context), mvp-guidance-floor/p-37402126d82b6829ca13f4fc (cited), mvp-guidance-floor/p-238b858c438d31fc07839a78 (context), flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26/p-366ffa492b817df8c66ea865 (cited), flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26/p-46afd83410b5a3d2fc87313c (cited), flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26/p-ac4ba102efbf7ce21290d173 (context), flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26/p-56b1af6a0d609d6b5c4022f2 (context), mvp-technical-ministerial-decree-2026/p-785b981678b3fbf508619d1c (cited), mvp-technical-ministerial-decree-2026/p-2c44e5eada698716c7a4b1b3 (cited), mvp-technical-ministerial-decree-2026/p-ecff76706f78f9991acda914 (context), flemish-energy-premiums-ministerial-decree-2022-05-20/p-1b6870d6ae7d8452326ccb70 (context), flemish-energy-premiums-ministerial-decree-2022-05-20/p-b670569378bf5169617d2c78 (cited), flemish-energy-premiums-ministerial-decree-2022-05-20/p-e1c7c5b5ac0ea440af1c2759 (context), mvp-guidance-floor/p-6b427b217d5c6782f3c38112 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8d665199-220d-43fd-bb11-31e554e87cd8","kind":"obligation","title":"Mijn VerbouwPremie contractor certificate forms (official forms, not law) for asbestos roof removal, cellar or floor insulation, heat pump boiler, heat pump in a residential building, outer wall insulation and roof or attic insulation, and, only for applications until 28 February 2026, for a heat pump in a non-residential building: the certificate is attached to the customer's premium application; the contractor who carries out the works, which may be a subcontractor, fills it in and must sign it; for insulation on the inside of an outer wall the architect who accompanied the works also fills in and signs the form; it asks for the company and KBO number, the works address, the placement date, the date and number of the final invoice and the amount including VAT; and an asbestos roof removal needs its own certificate next to the roof form","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b"],"evidence":[{"id":"e1","sourceId":"mvp-contractor-certificate-asbestos-roof-removal","passageId":"p-137b6716a2c4b691c50b33d8","quote":"Attest van de aannemer over asbestverwijdering"},{"id":"e2","sourceId":"mvp-contractor-certificate-asbestos-roof-removal","passageId":"p-137b6716a2c4b691c50b33d8","quote":"Dit attest moet gevoegd worden bij de aanvraag van Mijn VerbouwPremie voor asbestverwijdering in combinatie met\nde gelijktijdige isolatie van dak. Dit attest geldt voor woningen, appartementen en appartementsgebouwen."},{"id":"e3","sourceId":"mvp-contractor-certificate-asbestos-roof-removal","passageId":"p-137b6716a2c4b691c50b33d8","quote":"De aannemer die de werken uitvoert, vult het attest in."},{"id":"e4","sourceId":"mvp-contractor-certificate-asbestos-roof-removal","passageId":"p-137b6716a2c4b691c50b33d8","quote":"De aannemer is verplicht het attest te\nondertekenen."},{"id":"e5","sourceId":"mvp-contractor-certificate-asbestos-roof-removal","passageId":"p-137b6716a2c4b691c50b33d8","quote":"KBO-nummer BE - -"},{"id":"e6","sourceId":"mvp-contractor-certificate-asbestos-roof-removal","passageId":"p-137b6716a2c4b691c50b33d8","quote":"Vul het adres in waar de werken zijn uitgevoerd."},{"id":"e7","sourceId":"mvp-contractor-certificate-asbestos-roof-removal","passageId":"p-b300ee527a0f6db5ae8b17b9","quote":"plaatsingsdatum dag maand jaar\ndatum eindfactuur dag maand jaar\nfactuurnummer\nbedrag euro (incl. btw)"},{"id":"e8","sourceId":"mvp-contractor-certificate-floor-insulation","passageId":"p-68a0f0c9ad02c6908f877225","quote":"Attest van de aannemer over kelder- of vloerisolatie"},{"id":"e9","sourceId":"mvp-contractor-certificate-floor-insulation","passageId":"p-68a0f0c9ad02c6908f877225","quote":"Dit attest moet gevoegd worden bij de aanvraag van Mijn VerbouwPremie voor kelder- of vloerisolatie. Dit attest geldt\nvoor zowel woningen, appartementen, appartementsgebouwen en niet-woongebouwen."},{"id":"e10","sourceId":"mvp-contractor-certificate-floor-insulation","passageId":"p-68a0f0c9ad02c6908f877225","quote":"De aannemer die de werken uitvoert, vult het attest in."},{"id":"e11","sourceId":"mvp-contractor-certificate-floor-insulation","passageId":"p-68a0f0c9ad02c6908f877225","quote":"De aannemer is verplicht het attest te\nondertekenen."},{"id":"e12","sourceId":"mvp-contractor-certificate-floor-insulation","passageId":"p-68a0f0c9ad02c6908f877225","quote":"KBO-nummer BE - -"},{"id":"e13","sourceId":"mvp-contractor-certificate-floor-insulation","passageId":"p-68a0f0c9ad02c6908f877225","quote":"Vul het adres in waar de werken zijn uitgevoerd."},{"id":"e14","sourceId":"mvp-contractor-certificate-floor-insulation","passageId":"p-93a40dcfd65f01503833296d","quote":"plaatsingsdatum\ndag maand jaar\ndatum eindfactuur\ndag maand jaar\nfactuurnummer\nbedrag euro (incl. btw)"},{"id":"e15","sourceId":"mvp-contractor-certificate-heat-pump-boiler","passageId":"p-68d48797b95bb3763f9e7aef","quote":"Attest van de aannemer over een\nwarmtepompboiler in een woongebouw"},{"id":"e16","sourceId":"mvp-contractor-certificate-heat-pump-boiler","passageId":"p-68d48797b95bb3763f9e7aef","quote":"Dit attest moet gevoegd worden bij de aanvraag van Mijn VerbouwPremie voor de installatie van de\nwarmtepompboiler. Dit attest geldt voor woningen, appartementen en appartementsgebouwen."},{"id":"e17","sourceId":"mvp-contractor-certificate-heat-pump-boiler","passageId":"p-68d48797b95bb3763f9e7aef","quote":"De aannemer die de werken uitvoert, vult het attest in."},{"id":"e18","sourceId":"mvp-contractor-certificate-heat-pump-boiler","passageId":"p-68d48797b95bb3763f9e7aef","quote":"De aannemer is verplicht het attest\nte ondertekenen."},{"id":"e19","sourceId":"mvp-contractor-certificate-heat-pump-boiler","passageId":"p-68d48797b95bb3763f9e7aef","quote":"KBO-nummer BE - -"},{"id":"e20","sourceId":"mvp-contractor-certificate-heat-pump-boiler","passageId":"p-68d48797b95bb3763f9e7aef","quote":"Vul het adres in waar de werken zijn uitgevoerd."},{"id":"e21","sourceId":"mvp-contractor-certificate-heat-pump-boiler","passageId":"p-3d3c499c64e49a15a3e8d0d0","quote":"plaatsingsdatum\ndag maand jaar\ndatum eindfactuur\ndag maand jaar\nfactuurnummer\nbedrag euro (incl. btw)"},{"id":"e22","sourceId":"mvp-contractor-certificate-heat-pump-non-residential","passageId":"p-b6fdb0fddb664ee916406da7","quote":"Attest van de aannemer over een warmtepomp in\neen niet-woongebouw"},{"id":"e23","sourceId":"mvp-contractor-certificate-heat-pump-non-residential","passageId":"p-b6fdb0fddb664ee916406da7","quote":"Dit attest moet gevoegd worden bij de aanvraag van Mijn VerbouwPremie voor de installatie van een warmtepomp in\neen niet-woongebouw."},{"id":"e24","sourceId":"mvp-contractor-certificate-heat-pump-non-residential","passageId":"p-b6fdb0fddb664ee916406da7","quote":"De aannemer die de werken uitvoert, vult het attest in."},{"id":"e25","sourceId":"mvp-contractor-certificate-heat-pump-non-residential","passageId":"p-b6fdb0fddb664ee916406da7","quote":"De aannemer is verplicht het attest\nte ondertekenen."},{"id":"e26","sourceId":"mvp-contractor-certificate-heat-pump-non-residential","passageId":"p-b6fdb0fddb664ee916406da7","quote":"KBO-nummer BE - -"},{"id":"e27","sourceId":"mvp-contractor-certificate-heat-pump-non-residential","passageId":"p-b6fdb0fddb664ee916406da7","quote":"Vul het adres in waar de werken zijn uitgevoerd."},{"id":"e28","sourceId":"mvp-contractor-certificate-heat-pump-non-residential","passageId":"p-87a40191172b92bfbd487d15","quote":"plaatsingsdatum\ndag maand jaar\ndatum eindfactuur\ndag maand jaar\nfactuurnummer\nbedrag euro (incl. btw)"},{"id":"e29","sourceId":"mvp-contractor-certificate-heat-pump-residential","passageId":"p-e5fa3f6a417e2bcaadb01998","quote":"Attest van de aannemer over een warmtepomp"},{"id":"e30","sourceId":"mvp-contractor-certificate-heat-pump-residential","passageId":"p-e5fa3f6a417e2bcaadb01998","quote":"Dit attest moet gevoegd worden bij de aanvraag van Mijn VerbouwPremie voor de installatie van de warmtepomp. Dit\nattest geldt voor woningen, appartementen en appartementsgebouwen."},{"id":"e31","sourceId":"mvp-contractor-certificate-heat-pump-residential","passageId":"p-e5fa3f6a417e2bcaadb01998","quote":"De aannemer die de werken uitvoert, vult het attest in."},{"id":"e32","sourceId":"mvp-contractor-certificate-heat-pump-residential","passageId":"p-e5fa3f6a417e2bcaadb01998","quote":"De aannemer is verplicht het attest\nte ondertekenen."},{"id":"e33","sourceId":"mvp-contractor-certificate-heat-pump-residential","passageId":"p-e5fa3f6a417e2bcaadb01998","quote":"KBO-nummer BE - -"},{"id":"e34","sourceId":"mvp-contractor-certificate-heat-pump-residential","passageId":"p-e5fa3f6a417e2bcaadb01998","quote":"Vul het adres in waar de werken zijn uitgevoerd."},{"id":"e35","sourceId":"mvp-contractor-certificate-heat-pump-residential","passageId":"p-542f259396ebc80ab4022127","quote":"plaatsingsdatum\ndag maand jaar\ndatum eindfactuur\ndag maand jaar\nfactuurnummer\nbedrag euro (incl. btw)"},{"id":"e36","sourceId":"mvp-contractor-certificate-outer-wall-insulation","passageId":"p-e9e5e2becee7b8e4c9a432c6","quote":"Attest van de aannemer over buitenmuurisolatie"},{"id":"e37","sourceId":"mvp-contractor-certificate-outer-wall-insulation","passageId":"p-e9e5e2becee7b8e4c9a432c6","quote":"Dit attest moet gevoegd worden bij de aanvraag van Mijn VerbouwPremie voor kelder- of vloerisolatie. Dit attest geldt\nvoor woningen, appartementen en appartementsgebouwen."},{"id":"e38","sourceId":"mvp-contractor-certificate-outer-wall-insulation","passageId":"p-e9e5e2becee7b8e4c9a432c6","quote":"De aannemer die de werken uitvoert, vult het attest in."},{"id":"e39","sourceId":"mvp-contractor-certificate-outer-wall-insulation","passageId":"p-e9e5e2becee7b8e4c9a432c6","quote":"De aannemer is verplicht het attest\nte ondertekenen."},{"id":"e40","sourceId":"mvp-contractor-certificate-outer-wall-insulation","passageId":"p-e9e5e2becee7b8e4c9a432c6","quote":"KBO-nummer BE - -"},{"id":"e41","sourceId":"mvp-contractor-certificate-outer-wall-insulation","passageId":"p-e9e5e2becee7b8e4c9a432c6","quote":"Vul het adres in waar de werken zijn uitgevoerd."},{"id":"e42","sourceId":"mvp-contractor-certificate-outer-wall-insulation","passageId":"p-fec7157511f2ca759a3d25ba","quote":"plaatsingsdatum dag maand jaar\ndatum eindfactuur dag maand jaar\nfactuurnummer\nbedrag euro (incl. btw)"},{"id":"e43","sourceId":"mvp-contractor-certificate-roof-insulation","passageId":"p-0ced43d9ce297f92c3da6053","quote":"Attest van de aannemer over dak- of zolderisolatie"},{"id":"e44","sourceId":"mvp-contractor-certificate-roof-insulation","passageId":"p-0ced43d9ce297f92c3da6053","quote":"Dit attest moet gevoegd worden bij de aanvraag van Mijn VerbouwPremie voor dak- of zolderisolatie."},{"id":"e45","sourceId":"mvp-contractor-certificate-roof-insulation","passageId":"p-0ced43d9ce297f92c3da6053","quote":"De aannemer die de werken uitvoert, vult het attest in."},{"id":"e46","sourceId":"mvp-contractor-certificate-roof-insulation","passageId":"p-0ced43d9ce297f92c3da6053","quote":"De aannemer is verplicht het attest te\nondertekenen."},{"id":"e47","sourceId":"mvp-contractor-certificate-roof-insulation","passageId":"p-0ced43d9ce297f92c3da6053","quote":"KBO-nummer BE - -"},{"id":"e48","sourceId":"mvp-contractor-certificate-roof-insulation","passageId":"p-0ced43d9ce297f92c3da6053","quote":"Vul het adres in waar de werken zijn uitgevoerd."},{"id":"e49","sourceId":"mvp-contractor-certificate-roof-insulation","passageId":"p-4cff94df0f62584029a25609","quote":"plaatsingsdatum\ndag maand jaar\ndatum eindfactuur\ndag maand jaar\nfactuurnummer\nbedrag euro (incl. btw)"},{"id":"e50","sourceId":"mvp-guidance-floor","passageId":"p-781e64e75e9b60e55f455f5c","quote":"Het attest van de aannemer moet altijd ingevuld worden door de aannemer die de werken uitvoert."},{"id":"e51","sourceId":"mvp-guidance-floor","passageId":"p-781e64e75e9b60e55f455f5c","quote":"Als er meerdere aannemers isolatiewerken uitvoerden, dan moet elk van die aannemers een attest opmaken dat u dan toevoegt aan uw aanvraag Mijn VerbouwPremie."},{"id":"e52","sourceId":"mvp-guidance-heat-pump","passageId":"p-c89aff7b2fd61f0b81d33df1","quote":"Elke eigenaar en investeerder kon voor het plaatsen van een warmtepomp in een bestaand niet-woongebouwen (open definitie) tot en met 28 februari 2026 een premie aanvragen. Sinds 1 maart 2026 is het aanvragen van Mijn VerbouwPremie niet meer mogelijk voor niet-woongebouwen."},{"id":"e53","sourceId":"mvp-guidance-floor","passageId":"p-ea8a47e9bfa7b5c31b0f0cbc","quote":"Vanaf 1 maart 2026 komt een niet-woongebouw niet meer in aanmerking."},{"id":"e54","sourceId":"mvp-contractor-certificate-outer-wall-insulation","passageId":"p-e9e5e2becee7b8e4c9a432c6","quote":"Bij plaatsing van de isolatie aan de binnenkant van de\nbuitenmuur, vult ook de begeleidende architect dit attest in."},{"id":"e55","sourceId":"mvp-contractor-certificate-outer-wall-insulation","passageId":"p-5a8c7078833d5d8bc1947762","quote":"De isolatie werd geplaatst door een gecertificeerd aannemer. Vul hieronder het certificaat van bekwaamheid in.\nHet nummer begint met BIM, gevolgd door een aantal cijfers.\nBIM\n"},{"id":"e56","sourceId":"mvp-contractor-certificate-outer-wall-insulation","passageId":"p-5a8c7078833d5d8bc1947762","quote":"De werken werden begeleid door een architect. Vul hieronder de gegevens van de architect in.\nnaam\nstamnummer\nondernemingsnummer"},{"id":"e57","sourceId":"mvp-contractor-certificate-outer-wall-insulation","passageId":"p-c1bb121e812a192479522f44","quote":"Ondertekening door de begeleidende architect\nIk verklaar buitenmuurisolatie aan de binnenkant van de buitenmuur te hebben begeleid op het bovenstaande\nuitvoeringsadres. De geplaatste buitenmuurisolatie aan de binnenkant van de buitenmuur voldoet aan de normen\nen eisen vermeld op www.vlaanderen.be/mijnverbouwpremie.\ndatum dag maand jaar\nhandtekening"},{"id":"e58","sourceId":"mvp-guidance-outer-wall","passageId":"p-1f320fce421604eae23ac2fc","quote":"of door een aannemer onder begeleiding van een architect die is ingeschreven in de tabel van de Orde van Architecten. Er moet dan ook een attest van de begeleidende architect worden toegevoegd."},{"id":"e59","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-7d58df3e39354d818e41cebc","versionId":"1539777","versionStart":"2026-03-01","quote":"10) een verklaring dat de werkzaamheden werden begeleid door een architect die ingeschreven is in de tabel van de Orde van Architecten en die een controletaak uitoefent op de werkzaamheden alsook het stamnummer van de begeleidende architect dan wel een verklaring dat het plaatsen van de isolatiematerialen werd uitgevoerd door een aannemer waarvan op het ogenblik van de uitvoering minstens de zaakvoerder of een werknemer beschikt over een certificaat van bekwaamheid, als vermeld in artikel 8.5.1, § 1, 8°, van het Energiebesluit van 19 november 2010, alsook het certificeringsnummer van de uitvoerende aannemer, zaakvoerder of werknemer;"},{"id":"e60","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-f93bc197723d722760ce2cd6","versionId":"1539780","versionStart":"2026-03-01","quote":"20) een verklaring dat de werkzaamheden werden begeleid door een architect die ingeschreven is in de tabel van de Orde van Architecten en die een controletaak uitoefent op de werkzaamheden alsook het stamnummer van de begeleidende architect dan wel een verklaring dat het plaatsen van de isolatiematerialen werd uitgevoerd door een aannemer waarvan op het ogenblik van de uitvoering minstens de zaakvoerder of een werknemer beschikt over een certificaat van bekwaamheid, als vermeld in artikel 8.5.1, § 1, 8°, van het Energiebesluit van 19 november 2010, alsook het certificeringsnummer van de uitvoerende aannemer, zaakvoerder of werknemer;"},{"id":"e61","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-0606e474f00fe97d63a01b4a","versionId":"1539776","versionStart":"2026-03-01","quote":"i) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken"},{"id":"e62","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-64acc00a6cb6cabdeb957933","versionId":"1539776","versionStart":"2026-03-01","quote":"c) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken"},{"id":"e63","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-5a70408ba277ba7fcefa3b02","versionId":"1539777","versionStart":"2026-03-01","quote":"h) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken"},{"id":"e64","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-323910925b8c4d43a9782584","versionId":"1539777","versionStart":"2026-03-01","quote":"i) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken"},{"id":"e65","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-7e3376ce720750c15229d546","versionId":"1539777","versionStart":"2026-03-01","quote":"f) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken"},{"id":"e66","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-7d58df3e39354d818e41cebc","versionId":"1539777","versionStart":"2026-03-01","quote":"f) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken"},{"id":"e67","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-8df5cffd76635044c13ceb83","versionId":"1539777","versionStart":"2026-03-01","quote":"e) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken"},{"id":"e68","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-8df5cffd76635044c13ceb83","versionId":"1539777","versionStart":"2026-03-01","quote":"f) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken"},{"id":"e69","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-cd8986e39e69cf8f96d9bad2","versionId":"1539777","versionStart":"2026-03-01","quote":"c) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken"},{"id":"e70","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-c74da19f7d08e35c0cc05983","versionId":"1539780","versionStart":"2026-03-01","quote":"p) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken"},{"id":"e71","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-45779266db614dbeccc59c88","versionId":"1539780","versionStart":"2026-03-01","quote":"r) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken"},{"id":"e72","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-7663b6b1b853ccb496f6e27b","versionId":"1539780","versionStart":"2026-03-01","quote":"l) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken"},{"id":"e73","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-f93bc197723d722760ce2cd6","versionId":"1539780","versionStart":"2026-03-01","quote":"l) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken"},{"id":"e74","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-fddcf9c3f713787d95b6f22f","versionId":"1539780","versionStart":"2026-03-01","quote":"j) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken"},{"id":"e75","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-fddcf9c3f713787d95b6f22f","versionId":"1539780","versionStart":"2026-03-01","quote":"l) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken"},{"id":"e76","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-513ce14a605cc44ec0284e2d","versionId":"1539780","versionStart":"2026-03-01","quote":"f) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken"},{"id":"e77","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-ac52bfad5e28fefa8e518381","quote":"4° een attest van de aannemer over de uitgevoerde werkzaamheden;"},{"id":"e78","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-ac52bfad5e28fefa8e518381","quote":"Het elektronisch formulier, vermeld in het eerste lid, alsook iedere wijziging aan het elektronisch formulier en in voorkomend geval de bijbehorende attesten die moeten worden gebruikt om de premies en de tegemoetkomingen, vermeld in artikel 1, te verkrijgen, worden ter goedkeuring voorgelegd aan het agentschap en het VEKA."},{"id":"e79","sourceId":"flemish-energy-premiums-ministerial-decree-2022-05-20","passageId":"p-7cdb8370cb6fee163447277f","quote":"h) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken"},{"id":"e80","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-30ed0be3a58bfa7ee522a6b0","quote":"h) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken"},{"id":"e81","sourceId":"mvp-contractor-information-sheet","passageId":"p-5ab7db4e0789ee47e0ddde69","quote":"De aannemer die de werken uitvoert, vult het aannemersattest in. Het kan dus ook de onderaannemer zijn."},{"id":"e82","sourceId":"mvp-contractor-information-sheet","passageId":"p-80f5a5893488f50f5bd450a2","quote":"U bent als aannemer verplicht het aannemersattest te ondertekenen of af te stempelen, anders is het niet geldig."},{"id":"e83","sourceId":"mvp-contractor-information-sheet","passageId":"p-6d43f853bcb9d9c7fe0c44c9","quote":"Enkel vereist bij een aanvraag MVP, niet bij een aanvraag MVL."},{"id":"e84","sourceId":"mvp-contractor-information-sheet","passageId":"p-5ab7db4e0789ee47e0ddde69","quote":"o in een niet-woongebouw (voor aanvragen MVP t/m 28/02/2026):\nhttps://assets.vlaanderen.be/image/upload/v1757931612/repositories-prd/Attest_warmtepomp_niet-\nwoongebouw_08_2025_cedt2k.pdf"},{"id":"e85","sourceId":"mvp-contractor-information-sheet","passageId":"p-617bd647639864e56b3e205a","quote":"https://assets.vlaanderen.be/image/upload/v1770632419/repositories-\nprd/Attest__vloerisolatie_2026_Invulbaar_phjjdu.pdf"},{"id":"e86","sourceId":"mvp-contractor-certificate-floor-insulation","passageId":"p-a036445ffee946cadd2507e3","quote":"Ik verklaar dat de lambdawaarden die gebruikt worden voor de berekening van de Rd-waarde, zijn bepaald volgens\nde richtlijnen van NBN B 62-002 of ETA (Europese Technische Goedkeuring) of voorkomen op de CE-markering en de\nbijbehorende DOP (Verklaring van Prestatie) van het product."},{"id":"e87","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-8df5cffd76635044c13ceb83","versionId":"1539777","versionStart":"2026-03-01","quote":"8) een verklaring dat de lambdawaarden die gebruikt werden voor de berekening van de Rd-waarde werden bepaald volgens de richtlijnen van ETA (Europese Technische Goedkeuring) of voorkomen op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;"},{"id":"e88","sourceId":"mvp-contractor-information-sheet","passageId":"p-80f5a5893488f50f5bd450a2","quote":"U vindt de aannemersattesten ook terug op de website van Mijn VerbouwPremie:\nhttps://www.vlaanderen.be/premies-voor-renovatie/mijn-verbouwpremie/attesten-voor-de-aannemer."},{"id":"e89","sourceId":"mvp-contractor-certificate-roof-insulation","passageId":"p-0ced43d9ce297f92c3da6053","quote":"Als u asbest\nverwijdert, moet u ook het attest ‘Attest van de aannemer over asbestverwijdering’ laten invullen en toevoegen."},{"id":"e90","sourceId":"mvp-contractor-certificate-heat-pump-residential","passageId":"p-b51dce9c47e1c882511a81b6","quote":"Plaats in het vak hiernaast de stempel van uw onderneming."},{"id":"e91","sourceId":"mvp-contractor-certificate-heat-pump-non-residential","passageId":"p-4450aeb3965c931ea249e7d5","quote":"Plaats in het vak hiernaast de stempel van uw onderneming."},{"id":"e92","sourceId":"mvp-guidance-floor","passageId":"p-37402126d82b6829ca13f4fc","quote":"KBO-nummer is niet verplicht voor buitenlandse aannemers die werken uitvoeren in België. Het is voldoende dat ze in dat geval enkel het BTW-nummer invullen op de factuur en het attest."},{"id":"e93","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-46afd83410b5a3d2fc87313c","quote":"Art. 8. Dit besluit treedt in werking op 1 juli 2025."},{"id":"e94","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-366ffa492b817df8c66ea865","quote":"blijven van toepassing op de premie-aanvragen die zijn aangevraagd voor 1 juli 2025."},{"id":"e95","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-785b981678b3fbf508619d1c","versionId":"1539782","versionStart":"2026-03-01","quote":"De bepalingen van het ministerieel besluit van 26 juni 2025 tot vaststelling van de nadere regels en technische vereisten, vermeld in artikels 6.4.1/1, 6.4.1/1/1, 6.4.1/5, 6.4.1/1/4 en 6.4.1/5/1 van het Energiebesluit van 19 november 2010 blijven van toepassing op de premie-aanvragen die zijn aangevraagd voor 1 maart 2026."},{"id":"e96","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-2c44e5eada698716c7a4b1b3","versionId":"1539783","versionStart":"2026-03-01","quote":"Dit besluit treedt in werking op 1 maart 2026."},{"id":"e97","sourceId":"flemish-energy-premiums-ministerial-decree-2022-05-20","passageId":"p-b670569378bf5169617d2c78","quote":"Art. 5. Dit besluit treedt in werking op 1 juli 2022."},{"id":"e98","sourceId":"mvp-guidance-floor","passageId":"p-ee0484c0498aadce75e02a4a","quote":"U kunt de aanvraag pas indienen vanaf de datum van de eindfactuur."},{"id":"e99","sourceId":"mvp-guidance-floor","passageId":"p-ee0484c0498aadce75e02a4a","quote":"De facturen van isolatie en renovatie mogen op de aanvraagdatum (open definitie) van de premie maximaal 2 jaar oud zijn (24 maanden)."}],"actor":{"text":"The contractor who carries out the works (de aannemer die de werken uitvoert), which may be a subcontractor (information sheet). According to the category pages, where several contractors carried out insulation works each of them makes a certificate. For insulation on the inside of an outer wall: also the architect who accompanied the works, where there is one.","evidenceIds":["e3","e10","e17","e24","e31","e38","e45","e50","e51","e81","e54","e55","e56","e57","e58"]},"action":{"text":"Fills in and signs the contractor certificate for the category of works, which must be attached to the Mijn VerbouwPremie application. For insulation on the inside of an outer wall, an architect who accompanied the works also fills in and signs the outer-wall form. The form for a heat pump in a non-residential building served only for applications until 28 February 2026.","evidenceIds":["e1","e8","e15","e22","e29","e36","e43","e2","e9","e16","e23","e30","e37","e44","e4","e11","e18","e25","e32","e39","e46","e52","e54","e57","e84"]},"conditions":[{"text":"The forms ask for the company's KBO number and the address where the works were carried out.","evidenceIds":["e5","e12","e19","e26","e33","e40","e47","e6","e13","e20","e27","e34","e41","e48"]},{"text":"The forms ask for the placement date, the date of the final invoice (eindfactuur), the invoice number and the amount in euro including VAT.","evidenceIds":["e7","e14","e21","e28","e35","e42","e49"]},{"text":"Outer-wall form, insulation on the inside of an outer wall: the accompanying architect also fills in the certificate and signs a separate declaration of having accompanied the works. The form lets the contractor state either a certificate of competence or the architect who accompanied the works, so the architect signs only where an architect accompanied the works (reading, not stated in that sentence). The agency's outer-wall page likewise asks for a certificate of the accompanying architect in that case.","evidenceIds":["e54","e55","e56","e57","e58"]},{"text":"Law, for applications from 1 March 2026 (ministerial decree of 25 February 2026, art. 3, 4°, f), 10) and art. 6, 4°, l), 20)): for insulation on the inside of an outer wall the file holds either a declaration that the works were accompanied by an architect registered with the Order of Architects who exercises a control task over the works, with the architect's registration number, or a declaration that the insulation was placed by a contractor of whom, at the time of the works, at least the manager or an employee held a certificate of competence under Energiebesluit art. 8.5.1, § 1, 8°, with the certification number. The decree does not itself say that the architect signs the contractor's certificate; that is the form's wording.","evidenceIds":["e59","e60"]},{"text":"Law: an application at the single desk contains a contractor's certificate on the works carried out (Flemish Government decree of 4 February 2022, art. 3, second paragraph, 4°), and the certificates that must be used are submitted to the agency and VEKA for approval. The technical decrees list 'het door de aannemer ingevulde en ondertekende attest' (filled in and signed by the contractor) among the documents that together hold the required data: for applications from 1 March 2026 the ministerial decree of 25 February 2026, art. 2 (heat pumps and heat pump boilers) and arts. 3 and 6 (insulation, glazing and asbestos removal); for earlier applications the decrees of 26 June 2025 and 20 May 2022, for example for roof insulation in art. 2, 1°, h).","evidenceIds":["e77","e78","e61","e62","e63","e64","e65","e66","e67","e68","e69","e70","e71","e72","e73","e74","e75","e76","e80","e79"]},{"text":"Guidance (information sheet of 1 June 2026): the contractor must sign or stamp the certificate, otherwise it is not valid. The forms and the decrees speak of signing, so a stamp alone is accepted only by the sheet. The two heat pump forms also have a box for the company stamp.","evidenceIds":["e82","e4","e11","e18","e25","e32","e39","e46","e61","e90","e91"]},{"text":"Where asbestos is removed, the asbestos certificate ('Attest van de aannemer over asbestverwijdering') must also be filled in and added next to the roof certificate.","evidenceIds":["e89","e2"]},{"text":"The floor form (MVP-01-220523) has the contractor declare that the lambda values follow NBN B 62-002 or an ETA or appear on the CE marking and declaration of performance. For applications from 1 March 2026 the ministerial decree of 25 February 2026 names only the ETA and the CE marking with declaration of performance.","evidenceIds":["e86","e87","e85"]}],"exceptions":[{"text":"Guidance, not law: since 1 March 2026 no Mijn VerbouwPremie can be requested for non-residential buildings. The form for a heat pump in a non-residential building, and the floor-insulation form as far as it covers such buildings, therefore concern only applications until 28 February 2026.","evidenceIds":["e52","e53","e23","e9","e84"]},{"text":"Guidance: the certificates are required only for a Mijn VerbouwPremie application, not for a Mijn VerbouwLening application.","evidenceIds":["e83"]},{"text":"Guidance: a foreign contractor who carries out works in Belgium need not have a KBO number; the VAT number on the invoice and the certificate is enough.","evidenceIds":["e92"]}],"timing":[{"text":"Applications for non-residential buildings were possible until 28 February 2026 (guidance).","evidenceIds":["e52","e53","e84"]},{"text":"Which decree governs the file depends on the date of the application; the transitional rules do not mention the date of the works or the invoice. Applications before 1 July 2025: ministerial decree of 20 May 2022 (from 1 July 2022). From 1 July 2025 up to and including 28 February 2026: ministerial decree of 26 June 2025. From 1 March 2026: ministerial decree of 25 February 2026.","evidenceIds":["e97","e93","e94","e95","e96"]},{"text":"Form versions: only the form for a heat pump in a non-residential building has a stated period, applications up to and including 28 February 2026. None of the other forms says for which application dates it is meant, so this record does not tie them to a decree. The sheet refers to the page 'attesten voor de aannemer' for the certificates.","evidenceIds":["e84","e88"]},{"text":"Guidance: the application can be filed only from the date of the final invoice, and on the application date the invoices are at most two years (24 months) old.","evidenceIds":["e98","e99"]}],"limitations":["Source: Mijn VerbouwPremie form MVP-03-150926, MVP-01-220523, MVP-03-260301, MVP-01-220630, MVP-03-260501, MVP-03-010326 (outer wall) and MVP-03-010326 (roof) ('Attest van de aannemer ...'), an administrative model form of the Flemish Government archived as a PDF and extracted line by line; it is not law. From the single-desk decree and the technical ministerial decrees only the certificate, its signature, the architect or certified-contractor declaration and the periods are used here; the data the file must hold per category are in other records. The extracted forms carry no publication or validity date; whether each is the version currently in use, and for which application dates, was not verified.","The forms are completed for the customer's (owner's or investor's) application. What follows from an unsigned certificate is not stated in the forms or the decrees; only the information sheet, which is guidance, says that it is not valid.","The outer wall insulation form (MVP-03-010326) says it is attached to the application 'voor kelder- of vloerisolatie' although its title and content concern outer wall insulation; this looks like a drafting error in the form and is quoted as it stands. Three archived forms share the code MVP-03-010326 (outer wall, roof, and windows and doors, the last outside this batch).","The archived floor form (MVP-01-220523) still covers non-residential buildings and names NBN B 62-002 for the lambda values, which the ministerial decree of 25 February 2026 no longer names. The archive does not show that another form has replaced it: the floor form to which the information sheet of 1 June 2026 links has the same file name (Attest__vloerisolatie_2026_Invulbaar_phjjdu.pdf) as the file in the source register, only with another version number in the address. Whether the content differed is not known.","The scope lines differ: the floor insulation form covers houses, apartments, apartment buildings and non-residential buildings; the heat pump form MVP-01-220630 covers non-residential buildings; the others name houses, apartments and apartment buildings. The roof insulation scope line is quoted only in part.","The forms also ask for the owner's or investor's contact details and an EAN code; those fields are not part of this claim. Flie must not fill in, tick or sign an official form on a contractor's behalf.","The Mijn VerbouwPremie category pages are archived (mvp-guidance-roof, mvp-guidance-outer-wall, mvp-guidance-floor, mvp-guidance-heat-pump, mvp-guidance-heat-pump-boiler; guidance, not law, no version date). They confirm that the contractor who carries out the works fills in the certificate and add that each of several insulation contractors makes one; the same answer appears on each page, quoted here from the floor page. The pages also limit who can still apply since 1 March 2026, by income category and type of works; that is not stated here.","Research proposition only, not legal advice and not an executable rule; it does not establish that a company, site, work or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions.","LR7 improvement 2026-12-26: the accompanying architect, the subcontractor, the binding basis of the signature, the rule on signing or stamping, the asbestos certificate, the exceptions for the loan and foreign contractors and the periods by application date are added."],"legalValidity":{"applicationFrom":{"status":"UNKNOWN","note":"The forms and the guidance pages carry no start date. The codes on the forms look like version dates but no text explains them, so they are not used as a start. The decrees quoted next to them have their own periods, by application date (see timing)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date for the six forms for residential buildings. The form for a heat pump in a non-residential building concerns only applications until 28 February 2026 (guidance)."},"verifiedOn":"2026-12-26"}}
```

## lk-d88df858-7265-44d8-bf92-d9a2af248217

- inputSha256: `2a41e3fe8728e3030fb976249d2554a2b6a5a4f142ae50147687be3552db9ef8`
- dependencyDigests: `{}`
- passages: mvp-contractor-information-sheet/p-2357d544a5344ba4f15db658 (context), mvp-contractor-information-sheet/p-3152aadb08aa2a25ed353ea0 (cited), mvp-contractor-information-sheet/p-8c948d8513502838dffde146 (cited), mvp-contractor-information-sheet/p-4ac06c04c5e6d20a8f4c55e3 (cited), mvp-contractor-information-sheet/p-1a9de43adb7ae662175dc82e (cited), mvp-contractor-information-sheet/p-fd6bf2aa795b4c80d94a7264 (cited), mvp-contractor-information-sheet/p-a736bdfcb1d95dad4cb74267 (context), flemish-energy-decree-2010/p-215ae05d9965497802c88c0a (context), flemish-energy-decree-2010/p-893a202e173824c08b9cbd68 (cited), flemish-energy-decree-2010/p-648b5d0470274538d4c83dad (cited), flemish-housing-code-government-decree-2021/p-70e6b034a182ec8b5277bc78 (context), flemish-housing-code-government-decree-2021/p-bb91f6ed55f4cdc5f47e27bb (cited), flemish-housing-code-government-decree-2021/p-8570c1348485bbb5715fb9ec (context), flemish-energy-decree-2010/p-b3b72802621e5c71832fbe30 (context), flemish-energy-decree-2010/p-b8964b8e3f7dc529049cf371 (cited), flemish-energy-decree-2010/p-f207a6a863ab948fe1dcd86f (cited), flemish-energy-decree-2010-codex-2027-01-07/p-0701346fbc2d0336d4f08d08 (context), flemish-energy-decree-2010-codex-2027-01-07/p-77222a28c81c9cf7420abd61 (cited), flemish-energy-decree-2010-codex-2027-01-07/p-99c7033e1d61918d21fdaeac (context), flemish-housing-code-government-decree-2021/p-1459c0367d2506cff31218ce (cited), flemish-housing-code-government-decree-2021/p-9bce90d1d83e76fdcab6ad29 (cited), flemish-energy-decree-2010/p-a0e872d6c02bd59a51b7e71d (context), flemish-housing-code-government-decree-2021/p-935d6ecb506116c88a83fd09 (context), mvp-contractor-information-sheet/p-e4c3a4f87020307858e646a3 (context), mvp-contractor-information-sheet/p-e9aeaad294d0285faeac63b4 (cited), mvp-contractor-information-sheet/p-da2df13f6fb33d3ddcd407e3 (cited), mvp-contractor-information-sheet/p-9cfea8d849d31da31e8a450b (cited), mvp-contractor-information-sheet/p-6d43f853bcb9d9c7fe0c44c9 (cited), flemish-energy-decree-2010/p-f04ab4c63b1255d2da98e5bb (context), flemish-housing-code-government-decree-2021/p-c55b9d9fcc004167f51b3c87 (context), flemish-housing-code-government-decree-2021/p-1dead1df2975673193cba4d0 (cited), flemish-housing-code-government-decree-2021/p-ea8475f82e7225f793621610 (context), flemish-housing-code-government-decree-2021/p-e1129a990aaf95c3582fc549 (context), flemish-housing-code-government-decree-2021/p-b0fc5d43d00c7b7d45d39a2e (cited), flemish-housing-code-government-decree-2021/p-cdfec301d5909e7120e3380a (context), flemish-housing-code-government-decree-2021/p-3010681a894f7d09f07470be (context), flemish-housing-code-government-decree-2021/p-0022a405b68319ea46e11655 (cited), flemish-housing-code-government-decree-2021/p-6adef4ee871791f69adbffe5 (context), flemish-energy-decree-2010/p-4577b1a19432b7e0c57f1fbb (context), flemish-energy-decree-2010/p-2a6a4f4d9a382749bbaf7847 (cited), flemish-energy-decree-2010/p-88d80fe10190fb0e8ebef65d (context), flemish-energy-decree-2010/p-d7afa8c9e794645a045f69bf (cited), flemish-energy-decree-2010/p-9618b334e0927385f9876041 (context), mvp-technical-ministerial-decree-2026/p-5a70408ba277ba7fcefa3b02 (context), mvp-technical-ministerial-decree-2026/p-323910925b8c4d43a9782584 (cited), mvp-technical-ministerial-decree-2026/p-7e3376ce720750c15229d546 (context), mvp-technical-ministerial-decree-2026/p-c74da19f7d08e35c0cc05983 (context), mvp-technical-ministerial-decree-2026/p-45779266db614dbeccc59c88 (cited), mvp-technical-ministerial-decree-2026/p-7663b6b1b853ccb496f6e27b (context), flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26/p-30ed0be3a58bfa7ee522a6b0 (context), flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26/p-e0d82d27d97c82f95c9bc70f (cited), flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26/p-68bbcc3e8af818211a685ced (context), mvp-contractor-certificate-outer-wall-insulation/p-e9e5e2becee7b8e4c9a432c6 (cited), mvp-contractor-certificate-outer-wall-insulation/p-fec7157511f2ca759a3d25ba (context), mvp-contractor-certificate-outer-wall-insulation/p-263017744f54f92e05f93cdc (context), mvp-contractor-certificate-outer-wall-insulation/p-5a8c7078833d5d8bc1947762 (cited), mvp-contractor-certificate-outer-wall-insulation/p-c1bb121e812a192479522f44 (cited), mvp-guidance-outer-wall/p-1c2c820fd42a39a1fa200122 (context), mvp-guidance-outer-wall/p-1f320fce421604eae23ac2fc (cited), mvp-guidance-outer-wall/p-1c5117e576ce8a48dba4beca (context), mvp-technical-ministerial-decree-2026/p-7d58df3e39354d818e41cebc (cited), mvp-technical-ministerial-decree-2026/p-8df5cffd76635044c13ceb83 (context), mvp-technical-ministerial-decree-2026/p-f93bc197723d722760ce2cd6 (cited), mvp-technical-ministerial-decree-2026/p-fddcf9c3f713787d95b6f22f (context), flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26/p-366ffa492b817df8c66ea865 (context), flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26/p-46afd83410b5a3d2fc87313c (cited), flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26/p-ac4ba102efbf7ce21290d173 (context), mvp-technical-ministerial-decree-2026/p-5a4c2e1b8e259c7b110d8d88 (context), mvp-technical-ministerial-decree-2026/p-785b981678b3fbf508619d1c (cited), mvp-technical-ministerial-decree-2026/p-2c44e5eada698716c7a4b1b3 (cited), mvp-technical-ministerial-decree-2026/p-ecff76706f78f9991acda914 (context), mvp-contractor-information-sheet/p-617bd647639864e56b3e205a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d88df858-7265-44d8-bf92-d9a2af248217","kind":"threshold","title":"Mijn VerbouwPremie / Mijn VerbouwLening contractor information sheet (guidance, published 1 June 2026), outer walls, read with Energiebesluit art. 6.4.1/1, § 1, first paragraph, 2° to 4° and art. 7.9.2/0/12 and Besluit Vlaamse Codex Wonen art. 5.189, § 2, 2°: only walls of (in)directly heated spaces count; cavity filling under STS 71-1, except its point 5.5; inside insulation with Rd ≥ 2 m²K/W placed under architect supervision or by a contractor with the competence certificate; outside insulation with Rd ≥ 3 m²K/W; an extra layer below those values does not count for MVP; the sheet says it counts for MVL, but art. 7.9.2/0/12 grants the loan for additional inside or outside insulation placed by a contractor to reach the minimum Rd (2 or 3 m²K/W) and does not name cavity filling; for MVP applications from 1 March 2026 only owner-occupiers in income category 3 or 4, landlords letting to a housing company and works on common parts of residential buildings remain; from 1 January 2027 associations of co-owners can also get the loan for related works that the minister designates","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b","REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"mvp-contractor-information-sheet","passageId":"p-3152aadb08aa2a25ed353ea0","quote":"enkel werken aan buitenmuren van (in)direct verwarmde ruimtes"},{"id":"e2","sourceId":"mvp-contractor-information-sheet","passageId":"p-3152aadb08aa2a25ed353ea0","quote":"- navulling bestaande spouwmuur (spouwmuurisolatie) volgens STS 71-1"},{"id":"e3","sourceId":"mvp-contractor-information-sheet","passageId":"p-3152aadb08aa2a25ed353ea0","quote":"- plaatsing isolatie langs binnenkant van buitenmuur, met Rd ≥ 2 m²K/W, door gecertificeerd aannemer of\naannemer begeleid door architect"},{"id":"e4","sourceId":"mvp-contractor-information-sheet","passageId":"p-8c948d8513502838dffde146","quote":"- plaatsing isolatie langs buitenkant van buitenmuur met Rd 3 ≥ m²K/W"},{"id":"e5","sourceId":"mvp-contractor-information-sheet","passageId":"p-8c948d8513502838dffde146","quote":"renovatiewerken, op voorwaarde dat er voldoende nieuwe isolatie geplaatst wordt/werd:"},{"id":"e6","sourceId":"mvp-contractor-information-sheet","passageId":"p-8c948d8513502838dffde146","quote":"- een (bijkomende) isolatielaag met een Rd-waarde van minder dan 2 m²K/W (isolatie langs de binnenkant van"},{"id":"e7","sourceId":"mvp-contractor-information-sheet","passageId":"p-4ac06c04c5e6d20a8f4c55e3","quote":"de buitenmuur) of 3 m²K/W (isolatie langs de buitenkant van de buitenmuur) 5"},{"id":"e8","sourceId":"mvp-contractor-information-sheet","passageId":"p-4ac06c04c5e6d20a8f4c55e3","quote":"- werken aan gemeenschappelijke muren waar langs beide kanten tegen gebouwd is"},{"id":"e9","sourceId":"mvp-contractor-information-sheet","passageId":"p-1a9de43adb7ae662175dc82e","quote":"- nieuw geplaatste isolatie via spouw: merk, type, lambdawaarde en spouwbreedte, opgevulde\nmuuroppervlakte"},{"id":"e91","sourceId":"mvp-contractor-information-sheet","passageId":"p-fd6bf2aa795b4c80d94a7264","quote":"5\nKomt niet in aanmerking voor MVP, komt wel in aanmerking voor MVL."},{"id":"e11","sourceId":"flemish-energy-decree-2010","passageId":"p-893a202e173824c08b9cbd68","versionId":"1536065","versionStart":"2026-01-01","quote":"2° een premie voor nieuwe spouwmuurisolatie die door een aannemer in een buitenmuur is geplaatst."},{"id":"e12","sourceId":"flemish-energy-decree-2010","passageId":"p-893a202e173824c08b9cbd68","versionId":"1536065","versionStart":"2026-01-01","quote":"de gebruikte materialen, de plaatsingstechnieken en de plaatsers voldoen volledig aan de STS"},{"id":"e13","sourceId":"flemish-energy-decree-2010","passageId":"p-893a202e173824c08b9cbd68","versionId":"1536065","versionStart":"2026-01-01","quote":"3° een premie voor nieuwe isolatie die door een aannemer aan de buitenkant van een buitenmuur is geplaatst, op voorwaarde dat de warmteweerstand Rd van de nieuw aangebrachte isolatielaag minimaal 3 m2K/W bedraagt."},{"id":"e14","sourceId":"flemish-energy-decree-2010","passageId":"p-893a202e173824c08b9cbd68","versionId":"1536065","versionStart":"2026-01-01","quote":"4° een premie voor isolatie die een aannemer aan de binnenkant van een buitenmuur heeft geplaatst, op voorwaarde dat de warmteweerstand van de nieuw aangebrachte isolatielaag minimaal 2 m2K/W bedraagt."},{"id":"e15","sourceId":"flemish-energy-decree-2010","passageId":"p-893a202e173824c08b9cbd68","versionId":"1536065","versionStart":"2026-01-01","quote":"de uitgevoerde werkzaamheden worden begeleid door een architect die ingeschreven is in de tabel van de Orde van Architecten en die een controletaak uitoefent op de werkzaamheden, of de isolatiematerialen worden geplaatst door een aannemer waarvan op het ogenblik van de uitvoering de zaakvoerder of een werknemer beschikt over een certificaat van bekwaamheid voor de plaatsing van binnenmuurisolatie als vermeld in artikel 8.5.1, §1, 8°, van dit besluit. Als die aannemer niet beschikt over het certificaat van bekwaamheid voor de plaatsing van binnenmuurisolatie, vermeld in artikel 8.5.1, §1, 8°, van dit besluit, wordt de kwaliteitsvolle uitvoering gevalideerd door een persoon die beschikt over dat certificaat."},{"id":"e16","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-bb91f6ed55f4cdc5f47e27bb","versionId":"1535853","versionStart":"2026-01-01","quote":"2° buitenmuurrenovatie:\na) het aanbrengen van buitenmuurisolatie volgens de criteria door of krachtens artikel 6.4.1/1,§1, eerste lid, 2°"},{"id":"e21","sourceId":"flemish-energy-decree-2010","passageId":"p-b8964b8e3f7dc529049cf371","versionId":"1535839","versionStart":"2026-01-01","quote":"1° de investeringen in de categorieën van werkzaamheden, vermeld in artikel 5.189, §2, eerste lid, 1° tot en met 6°, van het Besluit Vlaamse Codex Wonen van 2021;"},{"id":"e22","sourceId":"flemish-energy-decree-2010","passageId":"p-b8964b8e3f7dc529049cf371","versionId":"1535839","versionStart":"2026-01-01","quote":"5° de investering in de plaatsing door een aannemer van bijkomende isolatie om te komen tot de minimale warmteweerstand Rd, vermeld in artikel 6.4.1/1, §1, eerste lid, 1°, 3°, 4° en 5°, van dit besluit;"},{"id":"e23","sourceId":"flemish-energy-decree-2010","passageId":"p-b8964b8e3f7dc529049cf371","versionId":"1535839","versionStart":"2026-01-01","quote":"De woning of het gebouw, vermeld in artikel 7.9.2/0/8, ligt in het Vlaamse Gewest en voldoet voor de investeringen, vermeld in het eerste lid, 1° en 5°, aan een van de volgende voorwaarden:\n1° de woning of het gebouw is voor 1 januari 2006 aangesloten op het elektriciteitsdistributienetwerk;\n2° de eerste ingebruikneming ervan dateert volgens de meest recente gegevens van de Federale Overheidsdienst Financiën van vóór 1 januari 2006."},{"id":"e24","sourceId":"flemish-energy-decree-2010-codex-2027-01-07","passageId":"p-77222a28c81c9cf7420abd61","quote":"5° de investering in de plaatsing door een aannemer van bijkomende isolatie om te komen tot de minimale warmteweerstand Rd, vermeld in artikel 6.4.1/1, §1, eerste lid, 1°, 3°, 4° en 5°, van dit besluit;"},{"id":"e25","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-1459c0367d2506cff31218ce","versionId":"1535853","versionStart":"2026-01-01","quote":"De werkzaamheden, vermeld in het eerste lid, 1° tot en met 6°, komen in aanmerking voor een verbouwlening als vermeld in artikel 5.162/1, eerste lid, 2°."},{"id":"e26","sourceId":"flemish-energy-decree-2010","passageId":"p-f207a6a863ab948fe1dcd86f","versionId":"1535839","versionStart":"2026-01-01","quote":"2° de werkzaamheden, vermeld in artikel 5.189, §2, eerste lid, 2°, e) en f), van het Besluit Vlaamse Codex Wonen van 2021, worden samen uitgevoerd met de werkzaamheden, vermeld in artikel 5.189, §2, eerste lid, 2°, a), b), of c), van het Besluit Vlaamse Codex Wonen van 2021, of de aanvrager kan aantonen dat de buitenmuur waarop de werkzaamheden, vermeld in artikel 5.189, §2, eerste lid, 2°, e), tot en met g), van het Besluit Vlaamse Codex Wonen van 2021, betrekking hebben, voldoet aan het niveau van isolatie, vermeld in artikel 6.4.1/1, eerste lid, 2°, 3° of 4°, van dit besluit;"},{"id":"e27","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-bb91f6ed55f4cdc5f47e27bb","versionId":"1535853","versionStart":"2026-01-01","quote":"d) de afbraak van buitenmuren en de vervanging door nieuwe muren, inclusief de dragende of steunende elementen in die muren, zoals kolommen, balken en lateien, samen met het aanbrengen van buitenmuurisolatie, vermeld in punt a), b), of c);\ne) de verwijdering van asbesthoudende gevelbekleding;\nf) de afbraak van borstweringen of balustrades bij balkons en de plaatsing van nieuwe borstweringen of balustrades bij balkons;\ng) de afwerking van buitenmuren met gevelsteen, gevelbekleding of bepleistering in materialen die daar speciaal voor bestemd zijn, samen met het aanbrengen van buitenmuurisolatie, vermeld in punt b);"},{"id":"e28","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-9bce90d1d83e76fdcab6ad29","versionId":"1535853","versionStart":"2026-01-01","quote":"De werkzaamheden, vermeld in paragraaf 2, eerste lid, 2°, e) en f), komen alleen in aanmerking voor een tegemoetkoming conform dit hoofdstuk als ze samen worden uitgevoerd met de werkzaamheden, vermeld in paragraaf 2, eerste lid, 2°, a), b), of c)."},{"id":"e31","sourceId":"mvp-contractor-information-sheet","passageId":"p-e9aeaad294d0285faeac63b4","quote":"Welke informatie moet verplicht op de offerte staan?"},{"id":"e32","sourceId":"mvp-contractor-information-sheet","passageId":"p-da2df13f6fb33d3ddcd407e3","quote":"Welke informatie moet de factuur verplicht vermelden?"},{"id":"e33","sourceId":"mvp-contractor-information-sheet","passageId":"p-9cfea8d849d31da31e8a450b","quote":"• de technische en energetische eigenschappen van de toegepaste materialen (bv. isolatie/hoogrendementsglas) en/of\nvan de geplaatste installatie (bv. warmtepomp(boiler)), zoals specifiek vermeld bij elke categorie van werken.1\n• de oppervlakte(n) van de gerenoveerde constructies (bij dak, buitenmuur, vloer, ramen en deuren)"},{"id":"e34","sourceId":"mvp-contractor-information-sheet","passageId":"p-da2df13f6fb33d3ddcd407e3","quote":"Meer details hierover vindt u in het overzicht in Bijlage (‘technische info sterk aangeraden om te vermelden op de offerte/factuur’"},{"id":"e92","sourceId":"flemish-energy-decree-2010","passageId":"p-648b5d0470274538d4c83dad","versionId":"1536065","versionStart":"2026-01-01","quote":"2° voor premieaanvragen ingediend vanaf 1 juli 2025 tot en met 28 februari 2026: 20% van de in aanmerking komende investeringskosten, exclusief btw."},{"id":"e93","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-1dead1df2975673193cba4d0","versionId":"1527418","versionStart":"2025-07-01","quote":"Alleen aanvragers waarvan het inkomen voldoet aan de voorwaarden van inkomenscategorie 3 en 4, vermeld in het tweede lid, komen in aanmerking voor een tegemoetkoming conform dit hoofdstuk."},{"id":"e94","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-b0fc5d43d00c7b7d45d39a2e","versionId":"1536102","versionStart":"2026-01-01","quote":"1° 50% voor de verhuurder;\n2° 50% voor de bewoner die voldoet aan de inkomensgrenzen van inkomenscategorie 4, vermeld in artikel 5.187, tweede lid, 4°;\n3° 35% voor de bewoner die voldoet aan de inkomensgrenzen van inkomenscategorie 3, vermeld in artikel 5.187, tweede lid, 3°."},{"id":"e95","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-0022a405b68319ea46e11655","versionId":"1448046","versionStart":"2022-07-01","quote":"8° verhuurder: de meerderjarige particulier of vennootschap die de premiewoning op de aanvraagdatum voor de duur van minstens negen jaar verhuurt aan een woonmaatschappij met het oog op de onderverhuring ervan."},{"id":"e96","sourceId":"flemish-energy-decree-2010","passageId":"p-2a6a4f4d9a382749bbaf7847","versionId":"1536095","versionStart":"2026-01-01","quote":"1° bij premieaanvragen die vanaf 1 maart 2026 zijn ingediend voor investeringen in de gemeenschappelijke delen in woongebouwen zijn de premies, vermeld in artikel 6.4.1/1, §2, die tot en met 28 februari 2026 kunnen worden ingediend, van toepassing."},{"id":"e97","sourceId":"flemish-energy-decree-2010-codex-2027-01-07","passageId":"p-77222a28c81c9cf7420abd61","quote":"Artikel 7.9.2/0/12. ( 01/01/2027 - ... )"},{"id":"e98","sourceId":"flemish-energy-decree-2010-codex-2027-01-07","passageId":"p-77222a28c81c9cf7420abd61","quote":"Aan de vereniging van mede-eigenaars, vermeld in artikel 7.9.2/0/8, eerste lid, 8°, wordt de verbouwlening ook verstrekt voor de werken die samenhangen met de werken, vermeld in het eerste lid. De minister bepaalt de werken die in aanmerking komen."},{"id":"e99","sourceId":"flemish-energy-decree-2010","passageId":"p-d7afa8c9e794645a045f69bf","versionId":"1535845","versionStart":"2026-01-01","quote":"De verbouwlening kan uiterlijk tot en met 31 juli 2032 worden aangevraagd."},{"id":"e100","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-323910925b8c4d43a9782584","versionId":"1539777","versionStart":"2026-03-01","quote":"h) de gebruikte materialen, plaatsingstechnieken en plaatsers moeten volledig voldoen aan de STS, vermeld in artikel 1, 1°, van het koninklijk besluit van 1 februari 2018 betreffende de statuten en de procedure voor de vaststelling van de Technische Specificaties. Punt 5.5 van de STS71-1 is daarbij niet van toepassing;"},{"id":"e101","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-45779266db614dbeccc59c88","versionId":"1539780","versionStart":"2026-03-01","quote":"q) de gebruikte materialen, plaatsingstechnieken en plaatsers moeten volledig voldoen aan de STS, vermeld in artikel 1, 1°, van het koninklijk besluit van 1 februari 2018 betreffende de statuten en de procedure voor de vaststelling van de Technische Specificaties. Punt 5.5 van de STS71-1 is daarbij niet van toepassing;"},{"id":"e102","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-e0d82d27d97c82f95c9bc70f","quote":"h) de gebruikte materialen, plaatsingstechnieken en plaatsers moeten volledig voldoen aan de STS, vermeld in artikel 1, 1°, van het koninklijk besluit van 1 februari 2018 betreffende de statuten en de procedure voor de vaststelling van de Technische Specificaties. Punt 5.5 van de STS71-1 is daarbij niet van toepassing;"},{"id":"e103","sourceId":"mvp-contractor-certificate-outer-wall-insulation","passageId":"p-e9e5e2becee7b8e4c9a432c6","quote":"Bij plaatsing van de isolatie aan de binnenkant van de\nbuitenmuur, vult ook de begeleidende architect dit attest in."},{"id":"e104","sourceId":"mvp-contractor-certificate-outer-wall-insulation","passageId":"p-5a8c7078833d5d8bc1947762","quote":"De isolatie werd geplaatst door een gecertificeerd aannemer. Vul hieronder het certificaat van bekwaamheid in.\nHet nummer begint met BIM, gevolgd door een aantal cijfers.\nBIM\n"},{"id":"e105","sourceId":"mvp-contractor-certificate-outer-wall-insulation","passageId":"p-5a8c7078833d5d8bc1947762","quote":"De werken werden begeleid door een architect. Vul hieronder de gegevens van de architect in.\nnaam\nstamnummer\nondernemingsnummer"},{"id":"e106","sourceId":"mvp-contractor-certificate-outer-wall-insulation","passageId":"p-c1bb121e812a192479522f44","quote":"Ondertekening door de begeleidende architect\nIk verklaar buitenmuurisolatie aan de binnenkant van de buitenmuur te hebben begeleid op het bovenstaande\nuitvoeringsadres. De geplaatste buitenmuurisolatie aan de binnenkant van de buitenmuur voldoet aan de normen\nen eisen vermeld op www.vlaanderen.be/mijnverbouwpremie.\ndatum dag maand jaar\nhandtekening"},{"id":"e107","sourceId":"mvp-guidance-outer-wall","passageId":"p-1f320fce421604eae23ac2fc","quote":"of door een aannemer onder begeleiding van een architect die is ingeschreven in de tabel van de Orde van Architecten. Er moet dan ook een attest van de begeleidende architect worden toegevoegd."},{"id":"e108","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-7d58df3e39354d818e41cebc","versionId":"1539777","versionStart":"2026-03-01","quote":"10) een verklaring dat de werkzaamheden werden begeleid door een architect die ingeschreven is in de tabel van de Orde van Architecten en die een controletaak uitoefent op de werkzaamheden alsook het stamnummer van de begeleidende architect dan wel een verklaring dat het plaatsen van de isolatiematerialen werd uitgevoerd door een aannemer waarvan op het ogenblik van de uitvoering minstens de zaakvoerder of een werknemer beschikt over een certificaat van bekwaamheid, als vermeld in artikel 8.5.1, § 1, 8°, van het Energiebesluit van 19 november 2010, alsook het certificeringsnummer van de uitvoerende aannemer, zaakvoerder of werknemer;"},{"id":"e109","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-f93bc197723d722760ce2cd6","versionId":"1539780","versionStart":"2026-03-01","quote":"20) een verklaring dat de werkzaamheden werden begeleid door een architect die ingeschreven is in de tabel van de Orde van Architecten en die een controletaak uitoefent op de werkzaamheden alsook het stamnummer van de begeleidende architect dan wel een verklaring dat het plaatsen van de isolatiematerialen werd uitgevoerd door een aannemer waarvan op het ogenblik van de uitvoering minstens de zaakvoerder of een werknemer beschikt over een certificaat van bekwaamheid, als vermeld in artikel 8.5.1, § 1, 8°, van het Energiebesluit van 19 november 2010, alsook het certificeringsnummer van de uitvoerende aannemer, zaakvoerder of werknemer;"},{"id":"e110","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-46afd83410b5a3d2fc87313c","quote":"Art. 8. Dit besluit treedt in werking op 1 juli 2025."},{"id":"e111","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-785b981678b3fbf508619d1c","versionId":"1539782","versionStart":"2026-03-01","quote":"De bepalingen van het ministerieel besluit van 26 juni 2025 tot vaststelling van de nadere regels en technische vereisten, vermeld in artikels 6.4.1/1, 6.4.1/1/1, 6.4.1/5, 6.4.1/1/4 en 6.4.1/5/1 van het Energiebesluit van 19 november 2010 blijven van toepassing op de premie-aanvragen die zijn aangevraagd voor 1 maart 2026."},{"id":"e112","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-2c44e5eada698716c7a4b1b3","versionId":"1539783","versionStart":"2026-03-01","quote":"Dit besluit treedt in werking op 1 maart 2026."},{"id":"e113","sourceId":"flemish-energy-decree-2010","passageId":"p-893a202e173824c08b9cbd68","versionId":"1536065","versionStart":"2026-01-01","quote":"premieaanvragen die vóór 1 juli 2025 zijn ingediend 15 euro per m2 / de uitgevoerde werkzaamheden worden begeleid door een architect die ingeschreven is in de tabel van de Orde van Architecten en die een controletaak uitoefent op de werkzaamheden, of de isolatiematerialen worden geplaatst door een aannemer waarvan op het ogenblik van de uitvoering de zaakvoerder of een werknemer beschikt over een certificaat van bekwaamheid voor de plaatsing van binnenmuurisolatie als vermeld in artikel 8.5.1, §1, 8°, van dit besluit. Als die aannemer niet beschikt over het certificaat van bekwaamheid voor de plaatsing van binnenmuurisolatie, vermeld in artikel 8.5.1, §1, 8°, van dit besluit, wordt de kwaliteitsvolle uitvoering gevalideerd door een persoon die beschikt over dat certificaat."},{"id":"e114","sourceId":"mvp-contractor-information-sheet","passageId":"p-6d43f853bcb9d9c7fe0c44c9","quote":"Enkel vereist bij een aanvraag MVP, niet bij een aanvraag MVL."}],"actor":{"text":"The contractor placing outer-wall insulation for a customer who applies for Mijn VerbouwPremie (MVP) or Mijn VerbouwLening (MVL).","evidenceIds":["e1","e3"]},"action":{"text":"For the work to count, insulates outer walls of (in)directly heated spaces: cavity filling with materials, techniques and installers fully meeting the STS, except point 5.5 of STS 71-1; inside insulation with a new layer of Rd at least 2 m²K/W; outside insulation with a new layer of Rd at least 3 m²K/W.","evidenceIds":["e1","e2","e11","e12","e13","e14","e100","e101"]},"conditions":[{"text":"Inside insulation: the sheet says 'by a certified contractor or a contractor supervised by an architect'; the binding text requires that the works are supervised by an architect registered with the Order of Architects who exercises a supervisory task, or that the materials are placed by a contractor whose manager or an employee holds, at the time of the works, the competence certificate for inside-wall insulation (art. 8.5.1, § 1, 8°). The sentence that a contractor without that certificate has the quality of the work validated by a holder of the certificate stands next to the row for applications filed before 1 July 2025; the ministerial decree of 25 February 2026 names no such route (see the next condition).","evidenceIds":["e3","e15","e113","e108","e109"]},{"text":"Law, for applications from 1 March 2026 (ministerial decree of 25 February 2026, art. 3, 4°, f), 10) and art. 6, 4°, l), 20)): for insulation on the inside of an outer wall the file holds either a declaration that the works were accompanied by an architect registered with the Order of Architects who exercises a control task over the works, with the architect's registration number, or a declaration that the insulation was placed by a contractor of whom, at the time of the works, at least the manager or an employee held a certificate of competence under Energiebesluit art. 8.5.1, § 1, 8°, with the certification number. The decree does not itself say that the architect signs the contractor's certificate; that is the form's wording.","evidenceIds":["e108","e109"]},{"text":"Outer-wall form, insulation on the inside of an outer wall: the accompanying architect also fills in the certificate and signs a separate declaration of having accompanied the works. The form lets the contractor state either a certificate of competence or the architect who accompanied the works, so the architect signs only where an architect accompanied the works (reading, not stated in that sentence). The agency's outer-wall page likewise asks for a certificate of the accompanying architect in that case. The certificate is needed for MVP only, not for MVL.","evidenceIds":["e103","e104","e105","e106","e107","e114"]},{"text":"Related outer-wall works count only if sufficient new insulation is placed (sheet). Binding: art. 5.189, § 2, first paragraph, 2°, d) and g) list wall replacement and facade finishing only together with the outer-wall insulation of a), b) or c), respectively b); e) asbestos cladding removal and f) balcony balustrades count for MVP only together with a), b) or c) (§ 3, second paragraph), and for MVL together with a), b) or c) or where the applicant shows that the outer wall concerned meets the insulation level of art. 6.4.1/1, first paragraph, 2°, 3° or 4° (art. 7.9.2/0/12, last paragraph, 2°).","evidenceIds":["e5","e27","e28","e26"]},{"text":"For MVP the Besluit Vlaamse Codex Wonen lists outer-wall insulation 'volgens de criteria door of krachtens' art. 6.4.1/1, § 1, first paragraph, 2° to 4°.","evidenceIds":["e16"]},{"text":"The sheet lists, under 'Welke informatie moet verplicht op de offerte staan?' and 'Welke informatie moet de factuur verplicht vermelden?', the technical and energy properties of the materials used, 'zoals specifiek vermeld bij elke categorie van werken', and the areas of the renovated constructions (roof, outer wall, floor, windows and doors); its footnote points for the details to the per-category annex, headed 'technische info sterk aangeraden om te vermelden op de offerte/factuur', which for this category lists, for cavity filling, brand, type, lambda value, cavity width and filled wall area. Agency guidance; this record does not establish which particulars a binding text requires.","evidenceIds":["e31","e32","e33","e34","e9"]},{"text":"For MVL, art. 7.9.2/0/12, first paragraph, 1° grants the loan for the categories of works of art. 5.189, § 2, first paragraph, 1° to 6°, which include the outer-wall insulation of 2°, a) to c) with the art. 6.4.1/1, § 1, first paragraph, 2° to 4° criteria; for those investments the dwelling or building must have been connected to the distribution network or first used before 1 January 2006.","evidenceIds":["e21","e16","e23","e25"]},{"text":"MVP, who can still apply: the premiums of art. 6.4.1/1 are fixed only for applications up to and including 28 February 2026. For applications from 1 March 2026 there remain the allowance of the Besluit Vlaamse Codex Wonen, for owner-occupiers in income category 3 or 4 (art. 5.187) and for landlords who let the dwelling to a housing company (woonmaatschappij) for at least nine years (arts. 5.186, 8° and 5.191, § 3), and the premium for works on the common parts of residential buildings (Energiebesluit art. 6.4.1/2, § 2). Other conditions for the applicant are not listed here.","evidenceIds":["e92","e93","e95","e94","e96"]}],"exceptions":[{"text":"An (additional) insulation layer with Rd below 2 m²K/W (inside) or 3 m²K/W (outside): the sheet's footnote 5 says it does not qualify for MVP but does qualify for MVL. The binding text is narrower for MVL: art. 7.9.2/0/12, first paragraph, 5° grants the verbouwlening for 'de plaatsing door een aannemer van bijkomende isolatie om te komen tot de minimale warmteweerstand Rd' of art. 6.4.1/1, § 1, first paragraph, 1°, 3°, 4° and 5°, that is 3 m²K/W outside and 2 m²K/W inside (cavity filling, 2°, is not named), for a dwelling or building connected to the electricity distribution network before 1 January 2006 or first used before that date; the sheet's unconditional statement is guidance and the instrument leads. How existing and additional insulation are assessed together to reach that minimum is not further specified in the text read.","evidenceIds":["e6","e7","e91","e22","e23","e13","e14","e24"]},{"text":"Not eligible according to the sheet, among others: works on shared walls built against on both sides.","evidenceIds":["e8"]},{"text":"Point 5.5 of STS 71-1 does not apply. The ministerial decrees of 26 June 2025 (applications from 1 July 2025 to 28 February 2026) and 25 February 2026 (applications from 1 March 2026, art. 3, 2°, h) and art. 6, 2°, q)) say this for the premium; the sheet leaves it out. Whether it also holds for a loan application is not stated.","evidenceIds":["e100","e101","e102","e110","e111","e112"]}],"timing":[{"text":"The version of art. 7.9.2/0/12 with these loan rules runs from 1 January 2026; the version from 1 January 2027 repeats the parts used here.","evidenceIds":["e26","e97","e24"]},{"text":"From 1 January 2027 a new second paragraph also grants the loan to an association of co-owners for works that are related to the works of the first paragraph; the minister designates them. Until 31 December 2026 the article has no such rule, and for outer-wall works of art. 5.189 the conditions of its last paragraph stay in both versions.","evidenceIds":["e97","e98"]},{"text":"Under the general scheme the loan can be applied for up to and including 31 July 2032 (art. 7.9.2/0/14; a smaller loan for listed borrowers follows).","evidenceIds":["e99"]}],"quantities":[{"text":"Rd ≥ 2 m²K/W (inside) and Rd ≥ 3 m²K/W (outside) for the new layer; cavity filling under the STS (the sheet names STS 71-1).","evidenceIds":["e13","e14","e3","e4","e2","e12"]}],"limitations":["Source: Flemish 'Informatieblad aannemers' for Mijn VerbouwPremie (MVP) and Mijn VerbouwLening (MVL), marked 'gepubliceerd op 1-jun-26' (mvp-contractor-information-sheet, SHA-256 96b5ee5d…ed9b0, authority INSTRUCTION): agency guidance, not law. Whether it is still current was not verified. The sheet numbers its footnotes across the document: footnote 3 (text on page 2/9) reads 'Enkel vereist bij een aanvraag MVP, niet bij een aanvraag MVL' and footnote 5 (text on pages 6/9 and 9/9) 'Komt niet in aanmerking voor MVP, komt wel in aanmerking voor MVL'; the markers are attached as quoted.","Binding criteria: Energiebesluit art. 6.4.1/1, § 1, first paragraph (flemish-energy-decree-2010, version 1536065 from 1 January 2026), whose premium rows in that version cover applications filed up to 28 February 2026; for Mijn VerbouwPremie the Besluit Vlaamse Codex Wonen van 2021 (flemish-housing-code-government-decree-2021, art. 5.189, § 2, version 1535853 from 1 January 2026) lists the works and refers to the criteria set 'door of krachtens' art. 6.4.1/1, § 1, first paragraph; the detailed rules from 1 March 2026 are in the ministerial decree of 25 February 2026 (separate records). For Mijn VerbouwLening, Energiebesluit art. 7.9.2/0/12 (flemish-energy-decree-2010, version 1535839 from 1 January 2026, no later version archived in that source) was read: first paragraph, 1° and 5°, the paragraph on buildings for the investments of 1° and 5° (connected to the distribution network or first used before 1 January 2006) and the last paragraph on related works; the version from 1 January 2027 (flemish-energy-decree-2010-codex-2027-01-07) has the same wording for these parts and adds a paragraph for associations of co-owners (see timing). No ministerial decree that designates the related works is archived, so which works count is not known; the other changes of 1 January 2027 for associations (number of loans and total amount) are not stated here. Art. 5.189, § 2 also states that works 1° to 6° 'komen in aanmerking voor een verbouwlening'. The other loan conditions (art. 7.9.2/0/8 and following, ministerial rules) were not read for this record; the sheet's MVL statements are guidance and the instrument leads where they differ. In the extracted art. 6.4.1/1 table the architect or certificate condition stands next to the row for applications filed before 1 July 2025; which application rows it covers is not clear from the extraction. The STS condition for cavity filling likewise stands in the 'bijkomende voorwaarden' column of the row for applications filed before 1 July 2025, with the same uncertainty. For later MVP applications the ministerial decrees of 2025 and 2026 themselves contain both the STS condition, without point 5.5 of STS 71-1, and the architect or certified-contractor declaration; the other cavity rules (width, full filling, lambda, no earlier insulation) are in lk-243bac97-6d47-4970-8f25-32ddf403b652. For MVP from 1 March 2026 see lk-0ebf1175-6fcd-4687-bda2-c974b674fd12 (inside) and lk-5672d69b-afc4-46a3-9214-48a49ab329ef (outside). STS 71-1 and art. 8.5.1 are not archived or were not read.","The extraction prints the outside value as 'Rd 3 ≥ m²K/W'; it is read as Rd ≥ 3 m²K/W, which matches 'minimaal 3 m2K/W' in art. 6.4.1/1, § 1, first paragraph, 3°.","The technical data the sheet lists for quotes and invoices are headed 'TECHNISCHE INFO STERK AANGERADEN OM TE VERMELDEN OP DE OFFERTE/FACTUUR': a strong recommendation of the agency for these details, while the sheet's general lists of what quotes and invoices 'verplicht' state include the technical and energy properties per category and the areas; both are agency guidance.","Research proposition only, not legal advice and not an executable rule; it does not establish that a work, building or person qualifies, that anyone complies or that a premium or loan will be granted.","LR7 improvement 2026-12-26: point 5.5 of STS 71-1 is excluded; the binding architect or certified-contractor declaration and the signature of the accompanying architect are added; validation by a certificate holder is bounded to applications before 1 July 2025."],"relationships":[{"type":"SPLIT_FROM","target":"lk-539fb210-c6d8-4956-a3f0-921d3d10f745","evidenceIds":["e2","e3","e4"],"note":"Atomic successor: outer-wall insulation (cavity, inside, outside)"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e11","e13","e14","e16","e21","e22","e26"],"note":"Start of the archived Codex versions of arts. 6.4.1/1 and 7.9.2/0/12 of the Energiebesluit and art. 5.189 of the Besluit Vlaamse Codex Wonen that hold these rules. Earlier versions may have applied before. The information sheet is guidance of 1 June 2026."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date for the minimum values. Art. 7.9.2/0/12 gets a new version on 1 January 2027 that repeats the parts used here and adds a rule for associations of co-owners. For most applicants the premium part closed after 28 February 2026 (see conditions)."},"verifiedOn":"2026-12-26"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-tachograph-regulation-165-2014 p-5dd9dcbd9d05f24e844b3013 (context by lk-b7ab3df9-84d2-48a5-b79d-0a1934cc001c, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc001d, lk-c8e4a5d2-8b19-4f37-9ca0-6e32f7b815d4, lk-f9011f22-d116-4de8-b33a-c13dc73441b5, lk-f9011f22-d116-4de8-b33a-c13dc73441b8)

```text
Artikel 33
Verantwoordelijkheden van vervoersondernemingen
1.
Vervoersondernemingen zijn verantwoordelijk voor het waarborgen dat hun bestuurders goed zijn opgeleid en geïnstrueerd met betrekking tot de correcte werking van digitale of analoge tachografen, voeren regelmatig controles uit om zich ervan te vergewissen dat hun bestuurders de tachograaf correct gebruiken, en mag haar bestuurders niet direct of indirect aanzetten tot misbruik van tachografen.
Vervoersondernemingen voorzien dat de bestuurder van een voertuig uitgerust met analoge tachografen met voldoende registratiebladen, rekening houdend met het persoonlijke karakter van deze bladen, de duur van de dienst en de mogelijkheid om eventueel beschadigde of door een bevoegde controleambtenaar in beslag genomen registratiebladen te vervangen. Vervoersondernemingen verstrekken de bestuurders slechts de registratiebladen van een goedgekeurd model, die geschikt zijn voor gebruik in het in het voertuig geïnstalleerde apparaat.
Indien een voertuig is uitgerust met een digitale tachograaf zien de vervoersonderneming en de bestuurder erop toe dat, rekening houdend met de duur van de dienst, de afdruk van gegevens van de tachograaf op verzoek van een controlerend ambtenaar in geval van controle correct kan worden gemaakt.
2.
De registratiebladen en in voorkomend geval de in artikel 35 bedoelde afdrukken worden door de vervoersondernemingen ten minste één jaar na het gebruik in chronologische volgorde en leesbare vorm bewaard; de onderneming verstrekt de betrokken bestuurder op diens verzoek een kopie. Vervoersondernemingen verstrekken de betrokken bestuurder op diens verzoek tevens een kopie van de gedownloade gegevens van de bestuurderskaart, samen met een papieren afdruk daarvan. De registratiebladen, afdrukken en overgebrachte gegevens moeten op verzoek van de met de controleambtenaren worden overgelegd of overhandigd.
3.
Vervoersondernemingen zijn aansprakelijk voor inbreuken op deze verordening die door bestuurders van het bedrijf of door ter beschikking gestelde bestuurders worden gepleegd. De lidstaten kunnen dergelijke aansprakelijkheid evenwel afhankelijk stellen van een inbreuk door de vervoersonderneming op lid 1 van dit artikel, eerste alinea, en op artikel 10, leden 1 en 2, van Verordening (EG) nr. 561/2006.
```

### eu-tachograph-regulation-165-2014 p-d381903e3d2e080597308407 (cited by lk-b7ab3df9-84d2-48a5-b79d-0a1934cc001c, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc001d, lk-c8e4a5d2-8b19-4f37-9ca0-6e32f7b815d4, lk-f9011f22-d116-4de8-b33a-c13dc73441b8)

```text
Artikel 34
Gebruik van bestuurderskaarten en registratiebladen
▼M1
1.
Voor iedere dag dat hij rijdt, vanaf het tijdstip waarop hij het voertuig overneemt, gebruikt de bestuurder registratiebladen of bestuurderskaarten. Het registratieblad of de bestuurderskaart wordt niet vóór het einde van de dagelijkse werktijd uit het apparaat genomen, tenzij dit anderszins is toegestaan of noodzakelijk is om na een grensoverschrijding het landsymbool in te voeren. Het registratieblad of de bestuurderskaart mag niet worden gebruikt voor een langere periode dan die waarvoor het blad of de kaart bestemd is.
▼B
2.
De bestuurder zorgt voor een passende bescherming van de registratiebladen en gebruikt geen bevuilde of beschadigde registratiebladen of bestuurderskaarten.
3.
Ingeval de bestuurder zich niet bij het voertuig bevindt en daardoor de tachograaf waarmee het voertuig is uitgerust, niet kan bedienen, worden de in lid 5, onder b), punten ii), iii) en iv), bedoelde tijden:
a)
als het voertuig is uitgerust met een analoge tachograaf, met de hand, door automatische registratie of anderszins, leesbaar op het registratieblad opgetekend zonder dat dit wordt bevuild, of
b)
als het voertuig is uitgerust met een digitale tachograaf, op de bestuurderskaart geregistreerd met behulp van de voorziening voor handmatige invoer waarmee de tachograaf is uitgerust.
De lidstaten mogen de bestuurders niet verplichten tot het overleggen van documenten ter staving van hun bezigheden wanneer zij zich niet bij het voertuig bevinden.
4.
Indien het voertuig dat met een digitale tachograaf is uitgerust, door meer dan één bestuurder wordt bemand, zorgt elke bestuurder ervoor dat zijn bestuurderskaart in de juiste lezer in de tachograaf is ingebracht.
Indien het voertuig dat met een analoge tachograaf is uitgerust, door meer dan één bestuurder wordt bemand, brengen de bestuurders op de registratiebladen de nodige wijzigingen aan zodat de relevante gegevens worden geregistreerd op het blad van de bestuurder die daadwerkelijk het voertuig bestuurt.
5.
De bestuurders moeten:
```

### eu-tachograph-regulation-165-2014 p-df90a8facb09d087c9dd5b32 (cited by lk-b7ab3df9-84d2-48a5-b79d-0a1934cc001c, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc001d, lk-c8e4a5d2-8b19-4f37-9ca0-6e32f7b815d4, lk-f9011f22-d116-4de8-b33a-c13dc73441b8)

```text
a)
erop toezien dat de tijdsaanduiding op het registratieblad overeenkomt met de wettelijke tijd in het land waar het voertuig is ingeschreven;
b)
de schakelorganen bedienen met behulp waarvan de volgende te registreren tijden kunnen worden onderscheiden:
i)
onder het teken: rijtijd,
ii)
onder het teken: „andere werkzaamheden”, waaronder wordt verstaan de tijd die wordt besteed aan alle andere bezigheden in de zin van artikel 3, punt a), van Richtlijn 2002/15/EG, behalve aan het rijden, alsmede aan alle werkzaamheden voor dezelfde of een andere werkgever in of buiten de vervoerssector,
iii)
onder het teken: „beschikbaarheidstijd” in de zin van artikel 3, punt b), van Richtlijn 2002/15/EG,
▼M1
iv)
onder het teken : onderbrekingen, rust, jaarlijks verlof of ziekteverlof,
▼M1
v)
onder het teken voor “veerboot/trein”: Naast het teken : de op een veerboot of trein doorgebrachte rusttijd als vereist in artikel 9 van Verordening (EG) nr. 561/2006.
▼B
6.
Elke bestuurder van een voertuig uitgerust met een analoge tachograaf, brengt op zijn registratieblad de volgende gegevens aan:
a)
```

### eu-tachograph-regulation-165-2014 p-506532382832644847f0cab1 (context by lk-b7ab3df9-84d2-48a5-b79d-0a1934cc001c, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc001d, lk-c8e4a5d2-8b19-4f37-9ca0-6e32f7b815d4, lk-d7b3e8c1-f549-4e0a-9c2b-8106d53a9ef4, lk-f9011f22-d116-4de8-b33a-c13dc73441b1, lk-f9011f22-d116-4de8-b33a-c13dc73441b8, lk-f9011f22-d116-4de8-b33a-c13dc73441b9)

```text
r)
„ongeldige kaart” : een kaart die gebrekkig is gebleken of waarvan de eerste authenticatie is mislukt, of waarvan de geldigheidsduur nog niet begonnen of reeds verstreken is;
s)
„periodieke controle” : een reeks verrichtingen die worden uitgevoerd om te controleren of de tachograaf goed werkt en de instellingen overeenkomen met de voertuigparameters en of er geen manipulatieapparatuur aan de tachograaf is bevestigd;
t)
„reparatie” : reparatie van een bewegingssensor of van een voertuigunit waarvoor de loskoppeling van de stroomvoorziening of, zijn loskoppeling van andere componenten van de tachograaf, of het openen van de bewegingssensor of de voertuigunit, nodig is;
u)
„typegoedkeuring” : een proces ter certificering, door een lidstaat, overeenkomstig artikel 13, dat de tachograaf, de belangrijke componenten ervan of de op de markt in te voeren tachograafkaart voldoen aan de eisen van deze verordening;
v)
„interoperabiliteit” : het vermogen van systemen en van de daaraan ten grondslag liggende bedrijfsprocessen om onderling gegevens uit te wisselen en informatie te delen;
w)
„interface” : een installatie tussen systemen die de communicatiemiddelen verschaft waardoor deze systemen zich met elkaar in verbinding kunnen stellen en met elkaar in wisselwerking kunnen treden;
x)
„tijdmeting” : een permanente digitale vastlegging van de gecoördineerde universele datum en tijd (UTC);
y)
„tijdafstelling” : een automatische afstelling van de lopende tijd met geregelde tussenpozen en binnen een maximale tolerantie van één minuut of een afstelling tijdens een kalibrering;
z)
„open norm” : een norm vastgelegd in een normspecificatiedocument, vrij van of tegen geringe kosten verkrijgbaar en die gratis of voor een gering bedrag gekopieerd, verspreid en gebruikt mag worden.
```

### eu-tachograph-regulation-165-2014 p-b980b2e0a5d6cbeb78ffe389 (cited by lk-b7ab3df9-84d2-48a5-b79d-0a1934cc001c, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc001d, lk-c8e4a5d2-8b19-4f37-9ca0-6e32f7b815d4, lk-d7b3e8c1-f549-4e0a-9c2b-8106d53a9ef4, lk-f9011f22-d116-4de8-b33a-c13dc73441b1, lk-f9011f22-d116-4de8-b33a-c13dc73441b8, lk-f9011f22-d116-4de8-b33a-c13dc73441b9)

```text
Artikel 3
Toepassingsgebied
1.
De tachografen worden geïnstalleerd en gebruikt in voertuigen, bestemd voor het vervoer van personen of goederen over de weg, die in een lidstaat zijn ingeschreven en waarop Verordening (EG) nr. 561/2006 van toepassing is.
2.
De lidstaten mogen de in artikel 13, leden 1 en 3, van Verordening (EG) nr. 561/2006 bedoelde voertuigen van de toepassing van deze verordening vrijstellen.
3.
De lidstaten mogen voertuigen die bestemd zijn voor het overeenkomstig artikel 14, lid 1, van Verordening (EG) nr. 561/2006 bedoelde vervoer waarvoor een uitzondering is toegestaan, van de toepassing van deze verordening vrijstellen.
De lidstaten kunnen voertuigen die bestemd zijn voor het overeenkomstig artikel 14, lid 2, van Verordening (EG) nr. 561/2006 bedoelde vervoer waarvoor een uitzondering is toegestaan, van de toepassing van deze verordening vrijstellen; zij stellen de Commissie onmiddellijk in kennis van de vrijstelling.
▼M1
4.
Uiterlijk drie jaar na het einde van het jaar van inwerkingtreding van de in artikel 11, tweede alinea, genoemde gedetailleerde bepalingen, worden de volgende categorieën voertuigen die in een andere lidstaat dan de lidstaat van inschrijving worden gebruikt, voorzien van een slimme tachograaf zoals bepaald in de artikelen 8, 9 en 10 van deze verordening:
a)
voertuigen uitgerust met een analoge tachograaf;
b)
voertuigen uitgerust met een digitale tachograaf die voldoet aan de specificaties van bijlage I B bij Verordening (EEG) nr. 3821/85, die tot en met 30 september 2011 van toepassing waren;
c)
voertuigen uitgerust met een digitale tachograaf die voldoet aan de specificaties van bijlage I B bij Verordening (EEG) nr. 3821/85, die sinds 1 oktober 2011 van toepassing zijn, en
d)
voertuigen uitgerust met een digitale tachograaf die voldoet aan de specificaties van bijlage I B bij Verordening (EEG) nr. 3821/85, die sinds 1 oktober 2012 van toepassing zijn.
```

### eu-tachograph-regulation-165-2014 p-a926786f8325bec131cafe8b (cited by lk-b7ab3df9-84d2-48a5-b79d-0a1934cc001c, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc001d, lk-c8e4a5d2-8b19-4f37-9ca0-6e32f7b815d4, lk-d7b3e8c1-f549-4e0a-9c2b-8106d53a9ef4, lk-f9011f22-d116-4de8-b33a-c13dc73441b1, lk-f9011f22-d116-4de8-b33a-c13dc73441b8, lk-f9011f22-d116-4de8-b33a-c13dc73441b9)

```text
4 bis.
Uiterlijk vier jaar na de inwerkingtreding van de in artikel 11, tweede alinea, genoemde gedetailleerde bepalingen, worden voertuigen uitgerust met een slimme tachograaf die voldoet aan bijlage I C bij Uitvoeringsverordening (EU) 2016/799 van de Commissie ( 10 ), die in een andere lidstaat dan de lidstaat van inschrijving worden gebruikt, voorzien van een slimme tachograaf zoals bepaald in de artikelen 8, 9 en 10 van deze verordening.
▼B
5.
De lidstaten kunnen met betrekking tot binnenlands vervoer de installatie en het gebruik van tachografen in overeenstemming met deze verordening verplicht stellen in alle voertuigen waarvoor hun installatie en het gebruik daarvan niet op een andere wijze op grond van lid 1 verplicht is.
```

### eu-driving-times-regulation-561-2006 p-e60dff5f537b72c9c446f65b (context by lk-b7ab3df9-84d2-48a5-b79d-0a1934cc001c, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc001d, lk-c8e4a5d2-8b19-4f37-9ca0-6e32f7b815d4, lk-d7b3e8c1-f549-4e0a-9c2b-8106d53a9ef4, lk-f9011f22-d116-4de8-b33a-c13dc73441b1, lk-f9011f22-d116-4de8-b33a-c13dc73441b8, lk-f9011f22-d116-4de8-b33a-c13dc73441b9)

```text
Artikel 1
Deze verordening geeft voorschriften voor de rijtijden, de onderbrekingen en de rusttijden van bestuurders in het wegvervoer van goederen en personen, met als doel de voorwaarden voor concurrentie tussen verschillende wijzen van vervoer over land te harmoniseren, met name met betrekking tot de wegvervoersector, en ter verbetering van de werkomstandigheden en de verkeersveiligheid. De verordening heeft tevens tot doel betere controle en handhaving door de lidstaten en betere arbeidsomstandigheden in de wegvervoerssector te bevorderen.
```

### eu-driving-times-regulation-561-2006 p-aad2f7fedae942cb597b69da (cited by lk-b7ab3df9-84d2-48a5-b79d-0a1934cc001c, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc001d, lk-c8e4a5d2-8b19-4f37-9ca0-6e32f7b815d4, lk-d7b3e8c1-f549-4e0a-9c2b-8106d53a9ef4, lk-f9011f22-d116-4de8-b33a-c13dc73441b1, lk-f9011f22-d116-4de8-b33a-c13dc73441b8, lk-f9011f22-d116-4de8-b33a-c13dc73441b9)

```text
Artikel 2
1.
Deze verordening is van toepassing op wegvervoer:
a)
van goederen waarbij de toegestane maximummassa van de voertuigen, dat van de aanhangwagens of opleggers inbegrepen, meer dan 3,5 ton bedraagt; of
▼M3
a bis)
met ingang van 1 juli 2026, van goederen in het internationale vervoer of bij cabotage, waarbij de toegestane maximummassa van het voertuig, dat van aanhangwagens of opleggers inbegrepen, meer dan 2,5 ton bedraagt, of
▼B
b)
van personen door voertuigen die zijn gebouwd of permanent zijn toegerust om meer dan negen personen, de bestuurder daaronder begrepen, te kunnen vervoeren en die daartoe zijn bestemd.
2.
Deze verordening is, ongeacht het land waar het voertuig is ingeschreven, van toepassing op wegvervoer dat plaatsvindt:
a)
uitsluitend binnen de Gemeenschap; of
b)
tussen de Gemeenschap, Zwitserland en de landen die partij zijn bij de Overeenkomst betreffende de Europese Economische Ruimte.
3.
De AETR is, in plaats van deze verordening, van toepassing op internationale vervoersactiviteiten over de weg die gedeeltelijk buiten de in lid 2 gedefinieerde gebieden plaatsvinden, met:
a)
```

### eu-driving-times-regulation-561-2006 p-f9c0a2e986dd59ee5e9ad13e (context by lk-b7ab3df9-84d2-48a5-b79d-0a1934cc001c, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc001d, lk-c8e4a5d2-8b19-4f37-9ca0-6e32f7b815d4, lk-d7b3e8c1-f549-4e0a-9c2b-8106d53a9ef4, lk-f9011f22-d116-4de8-b33a-c13dc73441b1, lk-f9011f22-d116-4de8-b33a-c13dc73441b8, lk-f9011f22-d116-4de8-b33a-c13dc73441b9)

```text
voertuigen die zijn ingeschreven in de Gemeenschap of in landen die overeenkomstsluitende partij zijn bij de AETR, voor de gehele rit.
b)
voertuigen die zijn ingeschreven in een derde land dat geen overeenkomstsluitende partij is bij de AETR, alleen voor het gedeelte van de rit dat plaatsvindt op het grondgebied van de Gemeenschap of van landen die overeenkomstsluitende partij zijn bij de AETR.
De bepalingen van de AETR dienen in overeenstemming gebracht te worden met de bepalingen van deze verordening, opdat de belangrijkste bepalingen van deze verordening, middels de AETR, van toepassing zouden zijn op zulke voertuigen voor enig deel van de rit dat wordt afgelegd binnen de Gemeenschap.
```

### eu-driving-times-regulation-561-2006 p-6569e28506651d81ff2aa429 (cited by lk-b7ab3df9-84d2-48a5-b79d-0a1934cc001c, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc001d, lk-c8e4a5d2-8b19-4f37-9ca0-6e32f7b815d4, lk-d7b3e8c1-f549-4e0a-9c2b-8106d53a9ef4, lk-f9011f22-d116-4de8-b33a-c13dc73441b1, lk-f9011f22-d116-4de8-b33a-c13dc73441b8, lk-f9011f22-d116-4de8-b33a-c13dc73441b9)

```text
Artikel 3
Deze verordening is niet van toepassing op wegvervoer door:
a)
voertuigen die gebruikt worden voor geregelde diensten van personenvervoer over een traject van niet meer dan 50 km;
▼M3
a bis)
voertuigen of een samenstel van voertuigen met een toegestane maximummassa van niet meer dan 7,5 ton die gebruikt worden voor:
i)
het vervoer van materiaal, uitrusting of machines die de bestuurder nodig heeft voor de uitoefening van zijn beroep, of
ii)
voor het leveren van goederen die op ambachtelijke wijze zijn vervaardigd,
en die enkel binnen een straal van 100 km rond de vestigingsplaats van de onderneming worden geleverd en op voorwaarde dat het besturen van het voertuig niet de hoofdactiviteit van de bestuurder is en waarbij het vervoer niet voor rekening van derden gebeurt;
▼B
b)
voertuigen waarvan de toegestane maximumsnelheid niet meer dan 40 km per uur bedraagt;
c)
voertuigen van, of zonder bestuurder gehuurd door, de strijdkrachten, civiele bescherming, brandweer en korpsen voor de handhaving van de openbare orde voorzover het vervoer plaatsvindt in het kader van de taak waarmee deze organen zijn belast en onder hun controle valt;
d)
voertuigen, met inbegrip van voertuigen gebruikt bij niet-commerciële vervoersoperaties met betrekking tot humanitaire hulp, die gebruikt worden in noodsituaties of voor reddingsoperaties;
e)
```

### eu-driving-times-regulation-561-2006 p-37b581470751bfb978f8e885 (cited by lk-b7ab3df9-84d2-48a5-b79d-0a1934cc001c, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc001d, lk-c8e4a5d2-8b19-4f37-9ca0-6e32f7b815d4, lk-d7b3e8c1-f549-4e0a-9c2b-8106d53a9ef4, lk-f9011f22-d116-4de8-b33a-c13dc73441b1, lk-f9011f22-d116-4de8-b33a-c13dc73441b8, lk-f9011f22-d116-4de8-b33a-c13dc73441b9)

```text
speciaal voor medische doeleinden gebruikte voertuigen;
f)
voertuigen die speciaal zijn uitgerust voor reparaties en wegslepen, binnen een straal van 100 km rond hun standplaats;
g)
voertuigen die op de weg worden beproefd met het oog op de technische ontwikkeling, reparatie of onderhoud, en nieuwe of vernieuwde voertuigen die nog niet in gebruik zijn genomen;
h)
voertuigen of een combinatie van voertuigen die worden gebruikt voor niet-commercieel goederenvervoer en waarvan de toegestane maximummassa niet meer dan 7,5 ton bedraagt;
▼M3
h bis)
voertuigen met een toegestane maximummassa, dat van aanhangwagens of opleggers inbegrepen, van meer dan 2,5 ton maar niet meer dan 3,5 ton, die worden gebruikt voor het vervoer van goederen, indien het vervoer niet wordt verzorgd voor rekening van derden, maar voor rekening van de onderneming of de bestuurder, en het besturen van het voertuig niet de hoofdactiviteit is van de persoon die het voertuig bestuur;
▼B
i)
commerciële voertuigen die krachtens de wetgeving van de lidstaat waar ermee wordt gereden een historisch statuut hebben, en die voor niet-commercieel vervoer van personen of goederen worden gebruikt.
```

### eu-driving-times-regulation-561-2006 p-5037a783b310e8cc0e78f73a (context by lk-b7ab3df9-84d2-48a5-b79d-0a1934cc001c, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc001d, lk-c8e4a5d2-8b19-4f37-9ca0-6e32f7b815d4, lk-d7b3e8c1-f549-4e0a-9c2b-8106d53a9ef4, lk-f9011f22-d116-4de8-b33a-c13dc73441b1, lk-f9011f22-d116-4de8-b33a-c13dc73441b8, lk-f9011f22-d116-4de8-b33a-c13dc73441b9)

```text
Artikel 4
Voor de toepassing van deze verordening gelden de volgende definities:
a)
„wegvervoer”: iedere verplaatsing die geheel of gedeeltelijk over voor openbaar gebruik toegankelijke wegen plaatsvindt, in lege of beladen toestand, door een voertuig, bestemd voor het vervoer van personen of goederen;
b)
„voertuig”: motorrijtuig, trekker, aanhangwagen of oplegger of een combinatie van deze voertuigen, zoals hierna omschreven:
—
„motorrijtuig”: ieder voertuig, gewoonlijk gebruikt voor het vervoer van personen of goederen, dat zich op eigen kracht over de weg beweegt, niet zijnde een voertuig dat zich permanent langs spoorstaven beweegt;
—
„trekker”: ieder voertuig, in het bijzonder gebouwd voor het trekken, duwen of in beweging brengen van aanhangwagens, opleggers, werktuigen of machines, dat zich op eigen kracht over de weg beweegt, niet zijnde een voertuig dat zich permanent langs spoorstaven beweegt;
—
„aanhangwagen”: ieder voertuig, bestemd om aan een motorrijtuig of aan een trekker te worden gekoppeld;
—
„oplegger”: een aanhangwagen welke geen vooras heeft en op zodanige wijze aan de trekker of het motorrijtuig wordt gekoppeld dat een belangrijk deel van zijn eigen gewicht en van het gewicht van zijn lading door de trekker of het motorrijtuig wordt gedragen;
c)
„bestuurder”: iedere persoon die het voertuig bestuurt, zelfs gedurende een korte periode, of die zich in het voertuig bevindt is om het, als onderdeel van zijn verplichtingen, zonodig te kunnen besturen;
d)
„onderbreking”: elke periode waarin de bestuurder niet mag rijden en ook geen andere werkzaamheden mag verrichten en die uitsluitend dient om te rusten;
e)
„andere werkzaamheden”: alle activiteiten die worden gedefinieerd als arbeidstijd in artikel 3, onder a), van Richtlijn 2002/15/EG, behalve „rijden”, met inbegrip van alle werkzaamheden voor dezelfde of voor een andere werkgever in of buiten de vervoerssector;
```

### tachograph-royal-decree-2016 p-9707d77d8f34b88c93edfeff (context by lk-b7ab3df9-84d2-48a5-b79d-0a1934cc001c, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc001d, lk-c8e4a5d2-8b19-4f37-9ca0-6e32f7b815d4, lk-d7b3e8c1-f549-4e0a-9c2b-8106d53a9ef4, lk-f9011f22-d116-4de8-b33a-c13dc73441b1, lk-f9011f22-d116-4de8-b33a-c13dc73441b8, lk-f9011f22-d116-4de8-b33a-c13dc73441b9)

```text
Art. 2.Voor de toepassing van dit besluit wordt verstaan onder :
1° Verordening 165/2014 : Verordening (EU) nr. 165/2014 van het Europees Parlement en van de Raad van 4 februari 2014 betreffende tachografen in het wegvervoer, tot intrekking van Verordening (EEG) nr. 3821/85 van de Raad betreffende het controleapparaat in het wegvervoer en tot wijziging van Verordening (EG) nr. 561/2006 van het Europees Parlement en de Raad tot harmonisatie van bepaalde voorschriften van sociale aard voor het wegvervoer;
2° Verordening 561/2006 : Verordening (EG) nr. 561/2006 van het Europees Parlement en de Raad van 15 maart 2006 tot harmonisatie van bepaalde voorschriften van sociale aard voor het wegvervoer, tot wijziging van Verordeningen (EEG) nr. 3821/85 en (EG) nr. 2135/98 van de Raad en tot intrekking van Verordening (EEG) nr. 3820/85 van de Raad;
3° AETR : Europese overeenkomst nopens de arbeidsvoorwaarden voor de bemanningen van motorrijtuigen in het internationale vervoer over de weg, ondertekend te Genève op 1 juli 1970, zoals gewijzigd bij amendementen 1 tot en met 6;
4° Richtlijn 2002/15 : Richtlijn 2002/15/EG van het Europees Parlement en de Raad van 11 maart 2002 betreffende de organisatie van de arbeidstijd van personen die mobiele werkzaamheden in het wegvervoer uitoefenen;
5° de administratie : het Directoraat-generaal Wegvervoer en Verkeersveiligheid van de Federale Overheidsdienst Mobiliteit en Vervoer;
6° de Minister : de minister die het wegvervoer en de verkeersveiligheid onder zijn bevoegdheden heeft;
7° de afgevaardigde van de Minister : de Directeur-generaal van het Directoraat-generaal Wegvervoer en Verkeersveiligheid bij de Federale Overheidsdienst Mobiliteit en Vervoer;
8° bevoegde instantie : de instantie die de uitgifte en de verdeling van de tachograafkaarten als opdracht heeft;
9° erkende werkplaats : ieder installateur of hersteller in bezit van de in artikel 6 bedoelde erkenning;
10° [1 tachograaflokaal : beveiligd lokaal in de erkende werkplaats waar de overeenkomstig dit besluit en zijn bijlagen vereiste zaken bewaard worden, waaronder gedownloade tachograafgegevens en werkplaatskaarten, evenals alle noodzakelijk materiaal voor tachograafwerkzaamheden (verzegeltangen, verzegelingen, installatieklevers, reserveonderdelen, ...) en dat bij afwezigheid in het lokaal van een erkende installateur of hersteller op slot moet zijn;]1
11° houder van het voertuig : hetzij de eigenaar, hetzij de tijdelijke gebruiker, hetzij de bestuurder;
12° zelfstandige bestuurder : eenieder wiens voornaamste beroepsactiviteit erin bestaat met een communautaire vergunning of een andere beroepsbevoegdheid wegvervoer te verrichten, tegen vergoeding personen of goederen over de weg te vervoeren en die gerechtigd is om voor eigen rekening te werken en die niet aan een werkgever gebonden is door een arbeidsovereenkomst of door enige andere arbeidsrechtelijke ondergeschiktheidsrelatie, die de bedoelde activiteiten vrij kan organiseren, wiens inkomsten rechtstreeks afhankelijk zijn van de gemaakte winst en die vrij is om individueel of in samenwerking met andere zelfstandige bestuurders handelsbetrekkingen met een of verscheidene klanten te onderhouden;
13° arbeidstijd van zelfstandige bestuurders : elke periode tussen het begin en het einde van het werk, waarin de zelfstandige bestuurder op de werkplek is, ter beschikking van de klant staat en zijn taken of activiteiten uitoefent, andere dan algemeen administratief werk dat niet direct verband houdt met het specifieke vervoer in kwestie;
14° week : de periode tussen maandag 00.00 uur en zondag 24.00 uur;
15° nachttijd : een periode van ten minste vijf uur, tussen 00.00 uur en 07.00 uur;
16° nachtarbeid : elk werk dat in de nachttijd wordt verricht.
----------
(1)<KB 2019-04-07/10, art. 1, 003; Inwerkingtreding : 04-05-2019>
```

### tachograph-royal-decree-2016 p-d0077e18884318120fe35c05 (cited by lk-b7ab3df9-84d2-48a5-b79d-0a1934cc001c, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc001d, lk-c8e4a5d2-8b19-4f37-9ca0-6e32f7b815d4, lk-d7b3e8c1-f549-4e0a-9c2b-8106d53a9ef4, lk-f9011f22-d116-4de8-b33a-c13dc73441b1, lk-f9011f22-d116-4de8-b33a-c13dc73441b8, lk-f9011f22-d116-4de8-b33a-c13dc73441b9)

```text
Art. 3. De tachograaf moet niet geïnstalleerd zijn of moet, wanneer deze geïnstalleerd is, niet gebruikt worden in :
- voertuigen die geen wegvervoer verrichten in de zin van artikel 2 van Verordening 561/2006;
- voertuigen bedoeld in artikel 3 van Verordening 561/2006;
- voertuigen bedoeld in artikel 40;
- voertuigen bedoeld in artikel 2, lid 2 van de AETR.
HOOFDSTUK 2. - Bepalingen inzake de tachograaf
Afdeling 1. - Productie en typegoedkeuringen van tachografen en hun accessoires
```

### tachograph-royal-decree-2016 p-b005550f4c13ca90ae565374 (context by lk-b7ab3df9-84d2-48a5-b79d-0a1934cc001c, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc001d, lk-c8e4a5d2-8b19-4f37-9ca0-6e32f7b815d4, lk-d7b3e8c1-f549-4e0a-9c2b-8106d53a9ef4, lk-f9011f22-d116-4de8-b33a-c13dc73441b1, lk-f9011f22-d116-4de8-b33a-c13dc73441b8, lk-f9011f22-d116-4de8-b33a-c13dc73441b9)

```text
Art. 4.§ 1. Elke aanvraag om goedkeuring van een type van tachograaf, registratieblad, interface of geheugenkaart wordt ingediend door de fabrikant of zijn gevolmachtigde bij de [1 Federale Overheidsdienst Mobiliteit en Vervoer, Directoraat Generaal Wegvervoer en Verkeersveiligheid, Directie Certificatie en Toezicht]1.
Deze dienst bepaalt de frequentie van de testen zoals bedoeld in artikel 20, lid 1 van Verordening 165/2014.
Deze dienst mag, onder zijn toezicht en zijn verantwoordelijkheid, de uitvoering van bepaalde voorafgaande proeven aan andere laboratoria toewijzen, voor zover deze erkend zijn conform de tot de reeks EN 17000 behorende normen. De accreditatie wordt verleend :
1° hetzij door BELAC, Belgische accreditatieinstelling;
2° hetzij door een accreditatieinstelling die lid is van de EA (European Cooperation for Accreditation).
De aanvraag gaat vergezeld van beschrijvende documenten die toelaten de gelijkvormigheid van het type aan de voorschriften bepaald in artikel 12 van Verordening 165/2014 controleren.
§ 2. [1 de Minister bevoegd voor Mobiliteit]1 of zijn afgevaardigde verleent de goedkeuring, schorst ze of trekt ze in. Hij kent het in artikel 14 van Verordening 165/2014 bedoelde typegoedkeuringsmerk toe.
----------
(1)<KB 2019-04-07/10, art. 2, 003; Inwerkingtreding : 04-05-2019>
```

### tachograph-royal-decree-2016 p-6316fc95ea0abb21d980d630 (context by lk-b7ab3df9-84d2-48a5-b79d-0a1934cc001c, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc001d, lk-c8e4a5d2-8b19-4f37-9ca0-6e32f7b815d4, lk-d7b3e8c1-f549-4e0a-9c2b-8106d53a9ef4, lk-f9011f22-d116-4de8-b33a-c13dc73441b1, lk-f9011f22-d116-4de8-b33a-c13dc73441b8, lk-f9011f22-d116-4de8-b33a-c13dc73441b9)

```text
Art. 39. Voor nationaal vervoer verricht binnen een straal van 50 kilometer rond de standplaats van het voertuig, met inbegrip van het grondgebied van de gemeenten waarvan het centrum binnen die straal ligt, wordt de minimumleeftijd van de bijrijders teruggebracht tot 16 jaar, op voorwaarde dat zulks geschiedt met het oog op de beroepsopleiding en binnen de grenzen van de nationale arbeidswetgeving.
```

### tachograph-royal-decree-2016 p-75afb259de943532efa038d0 (cited by lk-b7ab3df9-84d2-48a5-b79d-0a1934cc001c, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc001d, lk-c8e4a5d2-8b19-4f37-9ca0-6e32f7b815d4, lk-d7b3e8c1-f549-4e0a-9c2b-8106d53a9ef4, lk-f9011f22-d116-4de8-b33a-c13dc73441b1, lk-f9011f22-d116-4de8-b33a-c13dc73441b8, lk-f9011f22-d116-4de8-b33a-c13dc73441b9)

```text
Art. 40.De artikelen 5 tot 9 van Verordening 561/2006 [1 en de artikelen 3 tot en met 6 van bijlage Road-1, deel B, afdeling 2 van de Handels- en Samenwerkingsovereenkomst tussen de Europese Unie en de Europese Gemeenschap voor Atoomenergie, enerzijds, en het Verenigd Koninkrijk van Groot-Brittannië en Noord-Ierland, anderzijds, gedaan te Brussel en Londen op 30 december 2020]1 zijn niet van toepassing op het vervoer dat wordt verricht met :
a) voertuigen van, of zonder bestuurder gehuurd door, de overheid voor het verrichten van wegvervoer dat de particuliere vervoersondernemingen niet beconcurreert;
b) voertuigen voor goederenvervoer van, of zonder bestuurder gehuurd door, landbouw-, tuinbouw-, bosbouw-, veeteelt- of visserijbedrijven die in het kader van hun eigen bedrijvigheid worden gebruikt voor ritten binnen een straal van 100 km rond de vestigingsplaats van het bedrijf;
c) land- en bosbouwtrekkers die worden gebruikt voor land- of bosbouwwerkzaamheden, binnen een straal van 100 km rond de vestigingsplaats van het bedrijf dat het voertuig bezit, huurt of least;
d) voertuigen of combinaties van voertuigen met een toegestane maximummassa van ten hoogste 7,5 ton, die worden gebruikt door leveranciers van de universele dienst als gedefinieerd in artikel 2, punt 13, van Richtlijn 97/67/EG van het Europees Parlement en de Raad van 15 december 1997 betreffende gemeenschappelijke regels voor de ontwikkeling van de interne markt voor postdiensten in de Gemeenschap en de verbetering van de kwaliteit van de dienst voor het bezorgen van goederen in het kader van de universele dienst.
Deze voertuigen mogen alleen binnen een straal van 100 km rond de vestigingsplaats van het bedrijf worden gebruikt en op voorwaarde dat dit vervoer niet de hoofdactiviteit van de bestuurder is;
e) voertuigen die worden gebruikt voor autorijlessen en -examens met het oog op het behalen van een rijbewijs of een getuigschrift van vakbekwaamheid, voor zover ze niet worden gebruikt voor het commerciële goederen- of personenvervoer;
f) voertuigen die worden gebruikt in verband met de rioleringsdienst, diensten ter bescherming tegen overstromingen, diensten met betrekking tot de water-, gas- of elektriciteitsvoorziening, het onderhoud van en het toezicht op wegen, de huis-aan-huisophaling en verwijdering van huishoudelijk afval, diensten van telegrafie en telefonie, radio- en televisie-uitzendingen, evenals voor de opsporing van zend- of ontvangstapparatuur voor radio en televisie;
g) voertuigen met 10 tot 17 zitplaatsen die uitsluitend worden gebruikt voor niet-commercieel personenvervoer;
h) speciaal voor het vervoer van circus- of kermismateriaal uitgeruste voertuigen;
i) speciaal uitgeruste voertuigen voor mobiele projecten, die in stilstand voornamelijk als educatieve inrichting bedoeld zijn;
j) voertuigen voor het ophalen van melk op de boerderijen en het terugbrengen van melkbussen of zuivelproducten voor de veevoeding naar de boerderijen;
k) speciaal voor geld- en/of waardetransporten uitgeruste voertuigen;
l) voertuigen gebruikt voor het vervoer van niet voor menselijke consumptie bestemde geslachte dieren of slachtafval;
m) voertuigen die uitsluitend gebruikt worden op wegen binnen hubfaciliteiten, zoals havens, intermodale overslaghavens en spoorwegterminals;
n) voertuigen voor het vervoer van levende dieren van de boerderijen naar de plaatselijke markten en omgekeerd, of van de markten naar de plaatselijke slachthuizen binnen een straal van 100 km;
[2 o) voertuigen gebruikt voor goederenvervoer binnen een straal van 100 km rond de vestiging van de onderneming, met een maximale toegelaten massa van ten hoogste 4.250 kg, met een elektrische motor en die het voorwerp uitmaken van het proefproject voorzien bij het koninklijk besluit van 16 april 2023 betreffende het rijbewijs vereist voor door waterstof of met een elektrische motor aangedreven bestelwagens.
Deze vrijstelling geldt tot 31 augustus 2026.]2
----------
(1)<KB 2024-12-08/04, art. 9, 004; Inwerkingtreding : 01-02-2025>
```

### tachograph-royal-decree-2016 p-c229ad25139764327c724ff8 (cited by lk-b7ab3df9-84d2-48a5-b79d-0a1934cc001c, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc001d, lk-c8e4a5d2-8b19-4f37-9ca0-6e32f7b815d4, lk-d7b3e8c1-f549-4e0a-9c2b-8106d53a9ef4, lk-f9011f22-d116-4de8-b33a-c13dc73441b1, lk-f9011f22-d116-4de8-b33a-c13dc73441b8, lk-f9011f22-d116-4de8-b33a-c13dc73441b9)

```text
(2)<KB 2025-03-07/02, art. 1, 005; Inwerkingtreding : 19-03-2025>
```

### tachograph-royal-decree-2016 p-3d3da42ac9bc06e3f5ed5c40 (context by lk-b7ab3df9-84d2-48a5-b79d-0a1934cc001c, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc001d, lk-c8e4a5d2-8b19-4f37-9ca0-6e32f7b815d4, lk-d7b3e8c1-f549-4e0a-9c2b-8106d53a9ef4, lk-f9011f22-d116-4de8-b33a-c13dc73441b1, lk-f9011f22-d116-4de8-b33a-c13dc73441b8, lk-f9011f22-d116-4de8-b33a-c13dc73441b9)

```text
Art. 41. Het is niet verplicht om de verkorting van wekelijkse rusttijd te compenseren zoals voorzien in artikel 8, lid 6, tweede streepje van Verordening 561/2006, bij gebruik van voertuigen voor truckruns : parades met filantropisch en niet-commercieel karakter, waarbij vrachtwagenchauffeurs onbetaald en op trage snelheid een stad of meerdere dorpen in België met gehandicapte kinderen aan boord doorkruisen.
De bestuurders kunnen slechts eenmaal per jaar, op vrijwillige wijze, deelnemen aan deze truckruns, die zich enkel kunnen afspelen in het weekend.
Deze niet-commerciële verplaatsingen mogen noch een concurrentievoordeel opleveren voor de ondernemingen die eraan deelnemen, noch een negatieve invloed hebben op de verkeersveiligheid.
Zowel het ingevulde deelnemersformulier als een afschrift van het besluit van de Europese Commissie van 22 juni 2011 waarbij België wordt gemachtigd een uitzondering toe te staan op de toepassing van artikel 8 van Verordening 561/2006, dienen zich in het voertuig te bevinden. Beide documenten zijn beschikbaar op de website van de Federale Overheidsdienst Mobiliteit en Vervoer.
HOOFDSTUK 4. - Arbeidstijd van de zelfstandige bestuurders
```

### eu-tachograph-regulation-165-2014 p-ead12ac5d76b15863689d31b (context by lk-b7ab3df9-84d2-48a5-b79d-0a1934cc001c, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc001d, lk-c8e4a5d2-8b19-4f37-9ca0-6e32f7b815d4, lk-d7b3e8c1-f549-4e0a-9c2b-8106d53a9ef4, lk-f9011f22-d116-4de8-b33a-c13dc73441b1, lk-f9011f22-d116-4de8-b33a-c13dc73441b5, lk-f9011f22-d116-4de8-b33a-c13dc73441b8, lk-f9011f22-d116-4de8-b33a-c13dc73441b9)

```text
Artikel 47
Intrekking
Verordening (EEG) nr. 3821/85 wordt ingetrokken. Verwijzingen naar de ingetrokken verordening gelden als verwijzingen naar de onderhavige verordening.
```

### eu-tachograph-regulation-165-2014 p-667c3011a2b3a46e4605904e (cited by lk-b7ab3df9-84d2-48a5-b79d-0a1934cc001c, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc001d, lk-c8e4a5d2-8b19-4f37-9ca0-6e32f7b815d4, lk-d7b3e8c1-f549-4e0a-9c2b-8106d53a9ef4, lk-f9011f22-d116-4de8-b33a-c13dc73441b1, lk-f9011f22-d116-4de8-b33a-c13dc73441b5, lk-f9011f22-d116-4de8-b33a-c13dc73441b8, lk-f9011f22-d116-4de8-b33a-c13dc73441b9)

```text
Artikel 48
Inwerkingtreding
Deze verordening treedt in werking op de dag na die van de bekendmaking ervan in het Publicatieblad van de Europese Unie.
Zij is, onder voorbehoud van de in artikel 46 bedoelde overgangsmaatregelen, van toepassing met ingang van 2 maart 2016. De artikelen 24, 34 en 45 zijn van toepassing met ingang van 2 maart 2015.
Deze verordening is verbindend in al haar onderdelen en is rechtstreeks toepasselijk in elke lidstaat.
BIJLAGE I
CONSTRUCTIE-, BEPROEVINGS-, INSTALLATIE- EN CONTROLEVOORSCHRIFTEN VOOR ANALOGE TACHOGRAFEN
I. DEFINITIES
In deze bijlage wordt verstaan onder:
a)
„controleapparaat” of „analoge tachograaf” : in wegvoertuigen in te bouwen apparaat om gegevens betreffende het rijden van deze voertuigen en bepaalde werktijden van hun bestuurders te tonen en automatisch of semi-automatisch te registreren;
b)
„constante van het controleapparaat” : het getal dat de waarde aangeeft van het ingangssignaal dat nodig is ter aan wijzing en registratie van een afgelegde afstand van één kilometer; deze constante moet hetzij in omwentelingen per kilometer (k = … omw/km), hetzij in impulsen per kilometer (k = … imp/km) worden uitgedrukt;
c)
„kenmerkende coëfficiënten” : getal dat de waarde aangeeft van het uitgangssignaal van het op het voertuig aangebrachte onderdeel voor de aansluiting op het controleapparaat (uitgaande as van de versnellingsbak of wiel van het voertuig), wanneer het voertuig de afstand van één kilometer aflegt, gemeten onder normale beproevingsomstandigheden (zie deel VI, punt 4, van deze bijlage). De kenmerkende coëfficiënt wordt hetzij in omwentelingen per kilometer (w = … omw/km), hetzij in impulsen per kilometer (k = … imp/km) uitgedrukt;
d)
„effectieve omtrek der wielbanden” : gemiddelde der afstanden, afgelegd door elk der het voertuig aandrijvende wielen (aandrijfwielen) bij een volledige omwenteling. Het meten van deze afstanden moet plaats vinden onder normale beproevingsomstandigheden (zie deel VI, punt 4, van deze bijlage) en wordt als volgt uitgedrukt: 1 = … mm.
II. ALGEMENE KENMERKERN EN FUNCTIES VAN HET CONTROLEAPPARAAT
Het apparaat moet onderstaande gegevens registreren:
1.
```

### eu-tachograph-regulation-165-2014 p-6aabadef603f58ecdcb8b14c (context by lk-b7ab3df9-84d2-48a5-b79d-0a1934cc001c, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc001d, lk-c8e4a5d2-8b19-4f37-9ca0-6e32f7b815d4, lk-d7b3e8c1-f549-4e0a-9c2b-8106d53a9ef4, lk-f9011f22-d116-4de8-b33a-c13dc73441b1, lk-f9011f22-d116-4de8-b33a-c13dc73441b5, lk-f9011f22-d116-4de8-b33a-c13dc73441b8, lk-f9011f22-d116-4de8-b33a-c13dc73441b9)

```text
de afstand, afgelegd door het voertuig,
2.
de snelheid van het voertuig,
3.
de rijtijd,
4.
de overige werktijden en perioden van beschikbaarheid van de bestuurder(s),
5.
de arbeidsonderbrekingen en dagelijkse rusttijden,
6.
het openen van de kast die het registratieblad bevat,
7.
voor elektronische controleapparaten, zijnde apparaten die functioneren via signalen die vanaf de afstands- en snelheidsopnemer elektronisch worden overgebracht, elke onderbreking van meer dan 100 milliseconden in de stroomvoorziening van een controleapparaat (verlichting uitgezonderd) en in de stroomvoorziening van de afstands- en snelheidsopnemer, en elke onderbreking van de signaalverbinding naar de afstands- en snelheidsopnemer.
Bij voertuigen die worden gebruikt door twee bestuurders, moeten de onder 3, 4 en 5 van de eerste alinea genoemde gegevens voor twee bestuurders gelijktijdig en onderscheidbaar op twee aparte registratiebladen door het apparaat kunnen worden geregistreerd.
III. CONSTRUCTIE-EISEN VAN HET CONTROLEAPPARAAT
a) Algemeen
1. De volgende inrichtingen zijn voor het controleapparaat voorgeschreven:
1.1.
Afleesinstrumenten die het volgende aangeven:
—
```

### flemish-exceptional-transport-road-protection-decree-2013 p-5735a62f2d011337dc9263ea (context by lk-be9bc141-2892-4625-8d3e-d017e040d40e)

```text
Art. 12. § 1. In afwijking van artikel 7, met uitzondering van paragraaf 2, eerste lid, 5° tot en met 7°, en in afwijking van artikel 8 tot en met 11, mag een landbouwvoertuig alleen door een waarschuwingsvoertuig gesignaleerd worden als het aan de volgende cumulatieve voorwaarden voldoet :
1° het is een uitzonderlijk voertuig als vermeld in het decreet van 3 mei 2013 betreffende de bescherming van de verkeersinfrastructuur in geval van bijzonder wegtransport, waarvan de lengte kleiner is dan of gelijk is aan 27,00 meter, de breedte groter is dan 3,50 meter maar kleiner is dan of gelijk is aan 4,25 meter, en de hoogte en de massa's voldoen aan de bepalingen van het algemeen reglement op de politie van het wegverkeer en het technisch reglement;
2° het is een uitzonderlijk voertuig waarvan de lading uitsluitend bestaat uit een landbouwmachine of uit landbouwmaterieel.
§ 2. Het waarschuwingsvoertuig rijdt vooraan in het konvooi. Als het landbouwvoertuig echter op een weg rijdt die verdeeld is in vier of meer rijstroken, waarvan er ten minste twee bestemd zijn voor iedere rijrichting, rijdt het waarschuwingsvoertuig achteraan.
In uitzonderlijke omstandigheden mag er van het eerste lid worden afgeweken om de verplaatsing van het konvooi zonder gevaar voor het konvooi of voor de andere weggebruikers te laten verlopen.
HOOFDSTUK IV. - Afwijken van de reisweg
```

### flemish-exceptional-transport-road-protection-decree-2013 p-22a16a19c987c1fa0c7b6c80 (cited by lk-be9bc141-2892-4625-8d3e-d017e040d40e)

```text
Art. 13. § 1. In de volgende gevallen mag afgeweken worden van de opgelegde reiswegen :
1° over een afstand van maximaal vijf kilometer in vogelvlucht tussen het werkelijke vertrekpunt en de opgelegde reisweg;
2° over een afstand van maximaal vijf kilometer in vogelvlucht tussen de opgelegde reisweg en het werkelijke eindpunt;
3° over een totale afstand van maximaal vijf kilometer via andere wegen in geval van overmacht of van een hindernis die niet te voorzien is bij de verkenning en die de doorgang van het uitzonderlijk vervoer onmogelijk maakt gedurende een periode van minimaal zes uur.
§ 2. De afwijkingen, vermeld in paragraaf 1, zijn alleen toegelaten onder de volgende voorwaarden :
1° de aslasten blijven beperkt tot 7,5 ton per meter per asgroep en de aslasten per as bedragen niet meer dan 12 ton. Een asgroep is een groep assen die minder dan 1,8 meter uit elkaar staan. In een asgroep die bestaat uit precies twee assen die minimaal 1,34 meter uit elkaar staan, mag elk van die assen echter een last hebben van maximaal 12 ton. Een individuele as mag een aslast hebben van maximaal 12 ton. De last van een asgroep wordt als volgt berekend : voor alle assen uit de groep wordt de verhouding gemaakt tussen de grootste aslast in ton per kleinste tussenafstand en de volgende as in meter. Uit al die waarden wordt de grootste waarde genomen. Die waarde moet kleiner zijn dan 7,5 ton per meter;
2° er worden geen kunstwerken overreden met een opening van meer dan 4,5 meter of waarvan de totale lengte meer dan 5 meter bedraagt;
3° verbodstekens betreffende onder meer maximale massa, maximale hoogte en maximale breedte worden gerespecteerd;
4° de maximale snelheid van het transport bedraagt 30 km per uur over het hele traject als afgeweken wordt van de opgelegde reisweg;
5° het traject wordt vooraf verkend en er wordt een schriftelijke of grafische wegbeschrijving opgemaakt;
6° het uitzonderlijk voertuig bevindt zich op de zichtbare kunstwerken zonder andere voertuigen;
7° ook op de afwijkende reisweg worden alle vergunningsvoorwaarden nageleefd. Eisen in de vergunning die strenger zijn dan de eisen, vermeld in dit artikel, blijven onverminderd gelden.
HOOFDSTUK V. - Slotbepalingen
```

### flemish-exceptional-transport-road-protection-decree-2013 p-8f82ff2c749227bbb7adc4ae (context by lk-be9bc141-2892-4625-8d3e-d017e040d40e)

```text
Art. 14.Dit besluit treedt in werking op dezelfde datum als het besluit van de Vlaamse Regering betreffende de handhaving inzake de bescherming van de verkeersinfrastructuur in geval van bijzonder wegtransport[1 ...]1.
[1 Artikel 11, vervangen bij het besluit van de Vlaamse Regering 30 oktober 2020 houdende de erkenningsvoorwaarden van begeleidingsondernemingen en van begeleiders van uitzonderlijk vervoer en houdende wijziging van het besluit van de Vlaamse Regering van 20 december 2013 betreffende de bescherming van de verkeersinfrastructuur in geval van uitzonderlijk vervoer, treedt in werking op 1 april 2022.]1
----------
(1)<BVR 2020-10-30/20, art. 42, 003; Inwerkingtreding : 01-04-2022>
```

### eu-tachograph-regulation-165-2014 p-25f7eafceac9b6d7f8e22de2 (cited by lk-c8e4a5d2-8b19-4f37-9ca0-6e32f7b815d4, lk-d7b3e8c1-f549-4e0a-9c2b-8106d53a9ef4, lk-f9011f22-d116-4de8-b33a-c13dc73441b8, lk-f9011f22-d116-4de8-b33a-c13dc73441b9)

```text
02014R0165 — NL — 31.12.2024 — 003.001
Onderstaande tekst dient louter ter informatie en is juridisch niet bindend. De EU-instellingen zijn niet aansprakelijk voor de inhoud. Alleen de besluiten die zijn gepubliceerd in het Publicatieblad van de Europese Unie (te raadplegen in EUR-Lex) zijn authentiek. Deze officiële versies zijn rechtstreeks toegankelijk via de links in dit document
►B
VERORDENING (EU) Nr. 165/2014 VAN HET EUROPEES PARLEMENT EN VAN DE RAAD
van 4 februari 2014
betreffende tachografen in het wegvervoer, tot intrekking van Verordening (EEG) nr. 3821/85 van de Raad betreffende het controleapparaat in het wegvervoer en tot wijziging van Verordening (EG) nr. 561/2006 van het Europees Parlement en de Raad tot harmonisatie van bepaalde voorschriften van sociale aard voor het wegvervoer
(Voor de EER relevante tekst)
(PB L 060 van 28.2.2014, blz. 1)
Gewijzigd bij:
Publicatieblad
nr.
blz.
datum
►M1
VERORDENING (EU) 2020/1054 VAN HET EUROPEES PARLEMENT EN DE RAAD van 15 juli 2020
L 249
1
31.7.2020
►M2
VERORDENING (EU) 2024/1230 VAN HET EUROPEES PARLEMENT EN DE RAAD van 24 april 2024
```

### eu-tachograph-regulation-165-2014 p-6eb37227a242840f9c76421a (context by lk-c8e4a5d2-8b19-4f37-9ca0-6e32f7b815d4, lk-d7b3e8c1-f549-4e0a-9c2b-8106d53a9ef4, lk-f9011f22-d116-4de8-b33a-c13dc73441b8, lk-f9011f22-d116-4de8-b33a-c13dc73441b9)

```text
L 1230
1
29.4.2024
▼B
VERORDENING (EU) Nr. 165/2014 VAN HET EUROPEES PARLEMENT EN VAN DE RAAD
van 4 februari 2014
betreffende tachografen in het wegvervoer, tot intrekking van Verordening (EEG) nr. 3821/85 van de Raad betreffende het controleapparaat in het wegvervoer en tot wijziging van Verordening (EG) nr. 561/2006 van het Europees Parlement en de Raad tot harmonisatie van bepaalde voorschriften van sociale aard voor het wegvervoer
(Voor de EER relevante tekst)
HOOFDSTUK I
BEGINSELEN, TOEPASSINGSGEBIED EN VOORSCHRIFTEN
```

### eu-tachograph-regulation-165-2014 p-867b8a6f4df417b780a7e239 (context by lk-d7b3e8c1-f549-4e0a-9c2b-8106d53a9ef4)

```text
Artikel 4
Vereisten en te registreren gegevens
1.
Tachografen, inclusief externe componenten, tachograafkaarten en registratiebladen moeten, met het oog op de correcte toepassing van deze verordening, aan strenge technische en andere voorschriften voldoen.
2.
Tachografen en tachograafkaarten moeten aan de volgende vereisten voldoen:
—
precieze en betrouwbare gegevens registreren met betrekking tot de bestuurder, de bestuurdersactiviteiten en het voertuig;
—
veilig zijn, zodat met name de integriteit en de herkomst van de bron van de gegevens die geregistreerd worden door en verkregen zijn van voertuigunits en bewegingssensoren, worden gewaarborgd;
—
interoperabel zijn zoals tussen de verschillende generaties van voertuigunits en tachograafkaarten;
—
efficiënte verificatie mogelijk maken of deze verordening en andere toepasselijke rechtshandelingen worden nageleefd;
▼M1
—
beschikken over voldoende geheugencapaciteit om alle gegevens op te slaan die krachtens deze verordening vereist zijn;
▼B
—
gebruikersvriendelijk zijn.
```

### eu-tachograph-regulation-165-2014 p-1bdee9ecbb511e02af69bfd2 (context by lk-d7b3e8c1-f549-4e0a-9c2b-8106d53a9ef4, lk-f9011f22-d116-4de8-b33a-c13dc73441b1)

```text
Artikel 10
Interface met intelligente vervoerssystemen
Tachografen van voertuigen die voor het eerst worden geregistreerd 36 maanden na de inwerkingtreding van de gedetailleerde bepalingen, bedoeld in artikel 11, mogen worden uitgerust met een gestandaardiseerde interface die gebruik in operationele modus van de door de tachograaf geregistreerde of verstrekte gegevens door een extern apparaat mogelijk maakt, mits aan de volgende voorwaarden is voldaan:
a)
de interface doet geen afbreuk aan de authenticiteit en de integriteit van de gegevens van de tachograaf;
b)
de interface voldoet aan de gedetailleerde bepalingen in artikel 11;
c)
het externe apparaat dat is aangesloten op de interface krijgt alleen toegang tot de persoonsgegevens, inclusief positioneringsgegevens, na verifieerbare toestemming van de bestuurder op wie de gegevens betrekking hebben.
▼M1
Tachografen van voertuigen die voor het eerst in een lidstaat worden ingeschreven meer dan twee jaar na de inwerkingtreding van de in artikel 11, tweede alinea, bedoelde gedetailleerde bepalingen, worden uitgerust met de in lid 1 bedoelde interface.
▼B
```

### eu-tachograph-regulation-165-2014 p-94baddaa0727533b62f85bb8 (cited by lk-d7b3e8c1-f549-4e0a-9c2b-8106d53a9ef4)

```text
Artikel 11
Gedetailleerde bepalingen voor de slimme tachograaf
▼M1
Om te waarborgen dat de slimme tachografen voldoen aan de beginselen en vereisten van deze verordening stelt de Commissie, via uitvoeringshandelingen, gedetailleerde bepalingen vast die nodig zijn voor de eenvormige uitvoering van de artikelen 8, 9 en 10, maar geen bepalingen die de registratie van aanvullende gegevens door de tachograaf mogelijk maken.
Uiterlijk 21 augustus 2021 stelt de Commissie uitvoeringshandelingen vast met gedetailleerde bepalingen voor de eenvormige toepassing van de verplichting om te zorgen voor de registratie en de opslag van gegevens in verband met elke grensoverschrijding van het voertuig en activiteiten als bedoeld in artikel 8, lid 1, tweede en derde streepje, en in artikel 8, lid 1, tweede alinea.
Uiterlijk 21 februari 2022 stelt de Commissie uitvoeringshandelingen vast met gedetailleerde bepalingen die nodig zijn voor de eenvormige toepassing van voorschriften inzake gegevens en functies, met inbegrip van de artikelen 8, 9 en 10 van deze verordening, en de installatie van tachografen voor voertuigen als bedoeld in artikel 2, lid 1, onder a bis), van Verordening (EG) nr. 561/2006.
Die uitvoeringshandelingen worden vastgesteld overeenkomstig de in artikel 42, lid 3, bedoelde onderzoeksprocedure.
Voor de gedetailleerde bepalingen als bedoeld in de eerste, tweede en derde alinea’s van dit artikel geldt:
▼B
a)
met betrekking tot de uitvoering van de in dit hoofdstuk genoemde functies van de slimme tachograaf, moeten zij de noodzakelijke vereisten bevatten om de veiligheid, nauwkeurigheid en betrouwbaarheid te waarborgen van de gegevens die aan de tachograaf worden geleverd door de satellietpositioneringsdienst en de technologie voor communicatie op afstand, bedoeld in de artikelen 8 en 9;
b)
zij moeten de verschillende voorwaarden en vereisten specificeren voor de satellietpositioneringsdienst en de technologie voor communicatie op afstand, bedoeld in de artikelen 8 en 9, die zich in of buiten de tachograaf moeten bevinden, en als ze zich buiten de tachograaf bevinden, moeten zij de voorwaarden voor het gebruik van het satellietpositioneringssignaal als tweede bewegingssensor specificeren;
c)
ze moeten de noodzakelijke normen specificeren voor de in artikel 10 bedoelde interface. Die normen kunnen een bepaling omvatten over de verdeling van toegangsrechten voor bestuurders, werkplaatsen en vervoersondernemingen, en controlerollen voor de door de tachograaf geregistreerde gegevens, welke controlerollen gebaseerd zijn op een authenticatie-/toestemmingsmechanisme voor de interface, zoals een certificaat voor ieder toegangsniveau, afhankelijk van de technische haalbaarheid daarvan.
HOOFDSTUK III
TYPEGOEDKEURING
```

### eu-tachograph-regulation-165-2014 p-f8dd934d8f39f7ccd909d402 (context by lk-d7b3e8c1-f549-4e0a-9c2b-8106d53a9ef4)

```text
Artikel 12
Verzoeken
1.
De fabrikant of zijn agent dient de aanvraag voor typegoedkeuring van een voertuigunit, bewegingssensor, modelregistratieblad of tachograafkaart in bij de typegoedkeuringsautoriteiten die elke lidstaat daartoe heeft ingesteld.
2.
De lidstaten delen de naam en de contactgegevens van de in lid 1 bedoelde aangewezen autoriteiten tegen 2 maart 2015 mee aan de Commissie, en stelt vervolgens indien nodig, aanpassingen, vast. De Commissie publiceert een lijst van de voor de typegoedkeuring aangewezen autoriteiten op haar website en houdt deze lijst bij.
3.
De aanvraag voor een typegoedkeuring gaat vergezeld van de gepaste specificaties, onder meer de noodzakelijke informatie over de verzegelingen, en het beveiligings-, het functionele en het interoperabiliteitscertificaat. Het beveiligingscertificaat wordt afgegeven door een door de Commissie aangewezen erkende certificeringsautoriteit.
Functionele certificaten worden aan de fabrikant uitgereikt door de autoriteit die de typegoedkeuring doet.
Het interoperabiliteitscertificaat wordt in opdracht en onder verantwoordelijkheid van de Commissie door een enkel laboratorium uitgereikt.
4.
Met betrekking tot tachografen, de relevante onderdelen ervan, en tachograafkaarten geldt het volgende:
a)
het veiligheidscertificaat certificeert voor de voertuigunit, tachograafkaarten, bewegingssensor en aansluiting op de GNSS-ontvanger wanneer de GNSS niet in de voertuigunits zit:
i)
naleving van de veiligheidsdoelstellingen;
ii)
uitvoering van onderstaande veiligheidsfuncties: identificatie en authenticatie, toestemming, vertrouwelijkheid, verantwoording, integriteit, audit, nauwkeurigheid en betrouwbaarheid van de dienst;
b)
het functionele certificaat certificeert dat het geteste apparaat voldoet aan de nodige vereisten op het gebied van verrichte functies, milieukenmerken, kenmerken inzake elektromagnetische compatibiliteit, naleving van fysieke vereisten en andere geldende normen;
```

### eu-tachograph-regulation-165-2014 p-ca2b0c2de7b28806bce44ce4 (context by lk-f9011f22-d116-4de8-b33a-c13dc73441b1)

```text
—
tegenstrijdige bewegingsgegevens,
—
rijden zonder geldige kaart,
—
invoeren van kaart tijdens het rijden,
—
tijdafstellingsgegevens,
—
ijkgegevens, daaronder begrepen de gegevens van de jongste twee ijkingen,
—
kenteken,
—
de door de tachograaf geregistreerde snelheid,
▼M1
—
overschrijding van de maximale rijtijd.
▼B
5.
De uitgewisselde gegevens worden uitsluitend gebruikt om te verifiëren of deze verordening is nageleefd. Zij worden niet doorgezonden aan andere entiteiten dan de instanties die de rij- en rusttijden controleren en rechterlijke instanties in het kader van een lopende gerechtelijke procedure.
```

### eu-tachograph-regulation-165-2014 p-239834d85500a9b5e18005e3 (cited by lk-f9011f22-d116-4de8-b33a-c13dc73441b1)

```text
6.
De controleautoriteiten mogen de gegevens enkel bewaren voor de duur van de wegcontrole en dienen deze ten laatste drie uur nadat ze zijn medegedeeld te wissen, tenzij de gegevens wijzen op mogelijke manipulatie of misbruik van de tachograaf. Indien bij de wegcontrole die volgt de manipulatie of het misbruik niet wordt bevestigd, worden de gegevens gewist.
7.
Vervoersondernemingen die voertuigen gebruiken, moeten de bestuurders ervan in kennis stellen dat communicatie op afstand voor vroegtijdige detectie van vermoedelijke manipulatie of vermoedelijk misbruik van tachografen mogelijk is.
8.
In geen geval zal communicatie over vroegtijdige detectie op afstand van het in dit artikel beschreven type leiden tot automatische boeten of sancties voor de bestuurder of de vervoersonderneming. De bevoegde controleautoriteit kan, op basis van de uitgewisselde gegevens, beslissen het voertuig en de tachograaf te controleren. Het resultaat van de communicatie op afstand mag de controleautoriteiten er niet van weerhouden willekeurige controles langs de weg uit te voeren, gebaseerd op het in artikel 9 van Richtlijn 2006/22/EG geïntroduceerde risicoclassificatiesysteem.
```

### eu-tachograph-regulation-165-2014 p-be308ffb30f4cdad8ff852ce (context by lk-f9011f22-d116-4de8-b33a-c13dc73441b1)

```text
De aansluiting van de tachograaf op een positioneringssysteem op basis van satellietnavigatie als bedoeld in lid 1, geschiedt alleen op systemen die kosteloos positionering aanbieden. In de tachograaf worden geen andere positiegegevens permanent opgeslagen dan die, voor zover mogelijk, zijn uitgedrukt in de geografische coördinaten van de plaatsen zoals bedoeld in lid 1. Positiegegevens die tijdelijk moeten worden opgeslagen ten behoeve van de automatische registratie van de punten, bedoeld in lid 1, of die de informatie van de bewegingssensor moeten bevestigen, zijn voor geen enkele gebruiker toegankelijk en worden automatisch gewist zodra zijn niet meer voor die doelen nodig zijn.
```

### eu-tachograph-regulation-165-2014 p-8e08b05015801ad6f558a902 (cited by lk-f9011f22-d116-4de8-b33a-c13dc73441b1)

```text
Artikel 9
Vroegtijdige detectie op afstand van manipulatie of misbruik
1.
Met het oog op gerichte controles langs de weg door de bevoegde controleautoriteiten, kunnen tachografen die worden geïnstalleerd in voertuigen die voor het eerst worden geregistreerd 36 maanden na de inwerkingtreding van de gedetailleerde bepalingen, bedoeld in artikel 11, gegevens uitwisselen met die autoriteiten terwijl het voertuig aan het rijden is.
▼M1
2.
Drie jaar na de inwerkingtreding van de in artikel 11, eerste alinea, bedoelde gedetailleerde bepalingen, rusten de lidstaten hun controleautoriteiten in passende mate uit met apparatuur voor vroegtijdige detectie op afstand die noodzakelijk is om de in dit artikel bedoelde gegevensoverdracht mogelijk te maken, met inachtneming van hun specifieke handhavingsvoorschriften en -strategieën. Tot die tijd mogen de lidstaten beslissen of zij hun controleautoriteiten met dergelijke apparatuur voor vroegtijdige detectie op afstand uitrusten.
3.
De in lid 1 bedoelde communicatieverbinding met de tachograaf wordt uitsluitend tot stand gebracht door toedoen van het apparaat van de controleautoriteiten. Het apparaat wordt beveiligd om de gegevensintegriteit en de legitimatie van het registratie- en controleapparaat te garanderen. De toegang tot de uitgewisselde gegevens wordt beperkt tot controleautoriteiten die gemachtigd zijn inbreuken op de in artikel 7, lid 1, vermelde rechtshandelingen van de Unie en deze verordening te controleren, en tot werkplaatsen voor zover het noodzakelijk is te controleren of de tachograaf goed functioneert.
▼B
4.
Tijdens de communicatie worden uitsluitend gegevens uitgewisseld die nodig zijn voor gerichte wegcontrole van voertuigen met een tachograaf ten aanzien waarvan het vermoeden van manipulatie of misbruik bestaat. Die gegevens hebben betrekking op de volgende voorvallen of gegevens die door de tachograaf zijn geregistreerd:
—
de meest recente inbreuk op de beveiliging,
—
de langste stroomstoring,
—
fout in de sensor,
—
fout in de bewegingsgegevens,
```

### eu-tachograph-regulation-165-2014 p-81ea1865bb480c5a06a73166 (context by lk-f9011f22-d116-4de8-b33a-c13dc73441b5)

```text
5.
De Commissie stelt door middel van uitvoeringshandelingen de gemeenschappelijke procedures en specificaties voor de in lid 2 bedoelde verbinding vast, waaronder het formaat van de uitgewisselde gegevens, de technische procedures voor elektronische raadpleging van de nationale elektronische registers, de toegangsprocedures en de beveiligingsmechanismen. De uitvoeringshandelingen worden volgens de in artikel 42, lid 3, bedoelde onderzoeksprocedure vastgesteld.
HOOFDSTUK VI
GEBRUIK VAN APPARATUUR
```

### eu-tachograph-regulation-165-2014 p-b2a2f8c2de38ff3dea5fe30b (cited by lk-f9011f22-d116-4de8-b33a-c13dc73441b5)

```text
Artikel 32
Correct gebruik van de tachograaf
1.
Vervoersondernemingen en bestuurders zorgen ervoor dat digitale tachografen en bestuurderskaarten correct werken en correct worden gebruikt. Vervoersondernemingen en bestuurders die gebruikmaken van analoge tachografen, zorgen ervoor dat deze correct werken en dat de registratiebladen correct wordt gebruikt.
2.
Digitale tachografen mag niet zodanig ingesteld zijn dat zij automatisch overschakelen naar een specifieke activiteitencategorie wanneer de motor of de ontsteking wordt uitgeschakeld, tenzij de bestuurder in staat blijft manueel de juiste activiteitencategorie te kiezen.
3.
Het is verboden gegevens op het registratieblad, op de tachograaf of op de bestuurderskaart opgeslagen gegevens, of afdrukken van de tachograaf te vervalsen, te verbergen, uit te wissen of te vernietigen. Manipulatie van de tachograaf, het registratieblad of de bestuurderskaart die kan leiden tot het vervalsen, uitwissen of vernietigen van de gegevens en/of afgedrukte informatie is verboden. In het voertuig mag geen voorziening aanwezig zijn die met dit doel kan worden gebruikt.
4.
Behoudens voor de in artikel 21 bedoelde praktijktesten wordt een voertuig niet uitgerust met meer dan één tachograaf.
5.
De lidstaten verbieden de productie, de verdeling en de verkoop van, alsmede het maken van publiciteit voor apparaten die geconstrueerd en/of bestemd zijn voor het manipuleren van tachografen.
```

### eu-tachograph-regulation-165-2014 p-52d0c77698c0e5ef85f8c653 (context by lk-f9011f22-d116-4de8-b33a-c13dc73441b8, lk-f9011f22-d116-4de8-b33a-c13dc73441b9)

```text
naam en voornaam, bij het begin van het gebruik van het registratieblad;
b)
datum en plaats, bij het begin en aan het einde van het gebruik van het registratieblad;
c)
het kentekennummer van elk voertuig waarmee hij werkt, aan het begin van de eerste rit die op het registratieblad wordt geregistreerd, en vervolgens, indien van voertuig wordt gewisseld, tijdens het gebruik van het registratieblad;
d)
kilometerstand:
i)
vóór de eerste rit die op het registratieblad wordt geregistreerd,
ii)
aan het einde van de laatste rit die op het registratieblad wordt geregistreerd,
iii)
indien tijdens een werkdag van voertuig wordt gewisseld, de stand in het eerste voertuig waarmee de bestuurder heeft gewerkt en de stand in het volgende voertuig;
e)
het tijdstip waarop van voertuig wordt gewisseld;
▼M1
f)
het symbool van het land waar de werkperiode van de dag respectievelijk is begonnen en geëindigd. De bestuurder vermeldt ook het symbool van het land dat hij binnenrijdt nadat hij een grens van een lidstaat heeft overschreden, bij het begin van zijn eerste stop in die lidstaat. Die eerste stop wordt gemaakt bij de dichtstbijzijnde stopplaats aan of voorbij de grens. Wanneer de overschrijding van de grens van een lidstaat plaatsvindt op een veerboot of een trein, vermeldt de bestuurder het landsymbool aan de haven of het station van aankomst.
▼M1
7.
```

### eu-tachograph-regulation-165-2014 p-df2db74d0b8b34e1e274e169 (cited by lk-f9011f22-d116-4de8-b33a-c13dc73441b9)

```text
De bestuurder vermeldt in de digitale tachograaf het symbool van het land waar de werkperiode van de dag respectievelijk is begonnen en geëindigd.
Met ingang van 2 februari 2022 vermeldt de bestuurder ook het symbool van het land dat hij binnenrijdt nadat hij een grens van een lidstaat heeft overschreden, bij het begin van zijn eerste stop in die lidstaat. Die eerste stop wordt gemaakt bij de dichtstbijzijnde stopplaats aan of voorbij de grens. Wanneer de overschrijding van de grens van een lidstaat plaatsvindt op een veerboot of een trein, vermeldt de bestuurder het landsymbool aan de haven of het station van aankomst.
Een lidstaat kan de bestuurder van voertuigen die op zijn grondgebied binnenlands vervoer verrichten echter verplichten bij het landsymbool nadere geografische gegevens te verstrekken, mits deze nadere geografische gegevens door de betrokken lidstaat vóór 1 april 1998 aan de Commissie zijn meegedeeld.
De bestuurder is niet verplicht de gegevens bedoeld in de eerste alinea in te voeren als de tachograaf overeenkomstig artikel 8 de locatiegegevens automatisch registreert.
▼B
```

### eu-tachograph-regulation-165-2014 p-ec7c391134630582e6f1f026 (context by lk-f9011f22-d116-4de8-b33a-c13dc73441b9)

```text
Artikel 35
Beschadigde bestuurderskaarten en registratiebladen
1.
In geval van beschadiging van een registratieblad waarop gegevens zijn geregistreerd of van een bestuurderskaart, wordt het registratieblad of de bestuurderskaart door de bestuurders bewaard, samen met elk reserveblad dat als vervanging wordt gebruikt.
2.
Indien de bestuurderskaart beschadigd, defect, verloren of gestolen is, maakt de bestuurder:
a)
aan het begin van de rit een afdruk van de gegevens van het door hem bestuurde voertuig, waarop hij melding maakt van:
i)
gegevens waarmee hij kan worden geïdentificeerd (naam, nummer van de bestuurderskaart of het rijbewijs), voorzien van zijn handtekening;
ii)
de in artikel 34, lid 5, onder b), punten ii), iii) en iv), bedoelde tijden;
b)
aan het eind van de rit een afdruk van de gegevens betreffende de tijden die door de tachograaf zijn geregistreerd, tekent hij alle tijden op die aan andere werkzaamheden, beschikbaarheid en rust zijn besteed na de aan het begin van de rit gemaakte afdruk, indien deze niet door de tachograaf zijn geregistreerd, en vermeldt hij in dat document gegevens die zijn identificatie mogelijk maken (naam, nummer van de bestuurderskaart of het rijbewijs), voorzien van zijn handtekening.
```

### mvp-contractor-information-sheet p-9cfea8d849d31da31e8a450b (cited by lk-2562eeb2-ccad-4bed-b1b4-3b0f37c586e2, lk-8d665199-220d-43fd-bb11-31e554e87cd8, lk-d88df858-7265-44d8-bf92-d9a2af248217)

```text
• werfadres en (contact)gegevens van uw klant(en)
• prijzen excl. en incl. btw
• de technische en energetische eigenschappen van de toegepaste materialen (bv. isolatie/hoogrendementsglas) en/of
van de geplaatste installatie (bv. warmtepomp(boiler)), zoals specifiek vermeld bij elke categorie van werken.1
• de oppervlakte(n) van de gerenoveerde constructies (bij dak, buitenmuur, vloer, ramen en deuren)
Aandachtspunten
• Vermeld zoveel mogelijk details op de factuur. Is dat niet mogelijk, verwijs op de factuur dan naar de gedetailleerde
offerte en vermeld offertenummer en -datum.
• Splits (in de mate van het mogelijke) voor elke categorie van werken de informatie op volgens de deelwerken die
uitgevoerd werden.2 Splits de kostprijs voor isolatie/beglazing/(asbestverwijdering) en andere renovatiewerken in
één categorie van werken (vb. dak) op.
• Mogelijke kosten die ook in aanmerking komen en apart te vermelden zijn:
o werfinrichting -gebruik van containers, stellingen en hoogtewerkers
o door de aannemer (aan 6% btw) gehuurd materiaal om de werken uit te voeren
o parkeerverbod
• Vul de vereiste attesten correct in. De MVP-aanvraag moet altijd vergezeld worden van een (of meerdere) correct
ingevulde aannemersattesten (zie ‘Attesten’).
ATTESTEN EN ANDERE BEWIJSSTUKKEN
Naast facturen (en eventueel offertes), moet uw klant ook attesten en (soms) andere technische bewijsstukken aan zijn
aanvraag MVP toevoegen.
```

### mvp-contractor-information-sheet p-6d43f853bcb9d9c7fe0c44c9 (cited by lk-2562eeb2-ccad-4bed-b1b4-3b0f37c586e2, lk-8d665199-220d-43fd-bb11-31e554e87cd8, lk-d88df858-7265-44d8-bf92-d9a2af248217)

```text
Voor de meeste categorieën van werken moet u na de werken een aannemersattest invullen en aan uw klant afgeven.
Soms zijn ook andere bewijsstukken (bv. labels, rapporten) nodig, die de verantwoordelijkheid zijn van uw klant, maar
waarbij u uw klant kunt ondersteunen. Daarom werden ook die bewijsstukken toegevoegd aan het onderstaande
overzicht. Daar waar de bewijslast bij uw klant ligt, werd dit zo gespecifieerd.
Dak- of zoldervloerisolatie
• aannemersattest i.v.m. plaatsing nieuwe dak- of zoldervloerisolat ie3:
https://assets.vlaanderen.be/image/upload/v1770632352/repositories-
prd/Attest__dak_2026_Invulbaar_ccjcfy.pdf
aannemersattest i.v.m. asbestverwijdering bij gelijktijdige plaatsing van nieuwe
isolatie3 4: https://assets.vlaanderen.be/image/upload/v1772529724/repositories-
prd/Attest_asbestverwijdering_2025_p7hc6m.pdf
3
Enkel vereist bij een aanvraag MVP, niet bij een aanvraag MVL.
4
Als u of een werknemer van u asbest verwijdert, bent u onderhavig aan de veiligheidsplichten inzake asbest. Zie
https://www.asbestfonds.be/nl/topics/voor-professionals voor meer informatie. U bent onder andere verplicht om de werken tijdig
te melden bij de bevoegde instanties. Zie https://www.asbestfonds.be/nl/topics/voor-professionals/regionale-regels-rond-asbest.
instructies voor aannemers SNELSTARTKAART 2/9
OFFERTES, FACTUREN EN ATTESTEN gepubliceerd op 1-jun-26
INFORMATIEBLAD AANNEMERS Mijn VerbouwPremie (MVP)
```

### mvp-contractor-information-sheet p-617bd647639864e56b3e205a (cited by lk-2562eeb2-ccad-4bed-b1b4-3b0f37c586e2, lk-8d665199-220d-43fd-bb11-31e554e87cd8, lk-d88df858-7265-44d8-bf92-d9a2af248217)

```text
offertes, facturen en attesten Mijn VerbouwLening (MVL)
Buitenmuurisolatie
• aannemersattest i.v.m. plaatsing nieuwe buitenmuurisolatie3:
https://assets.vlaanderen.be/image/upload/v1772527625/repositories-
prd/Attest_buitenmuurisolatie_juli_2025_klgntd.pdf
Kelder- of vloerisolatie
• aannemersattest i.v.m. plaatsing nieuwe isolatie3:
https://assets.vlaanderen.be/image/upload/v1770632419/repositories-
prd/Attest__vloerisolatie_2026_Invulbaar_phjjdu.pdf
Ramen en deuren
• aannemersattest i.v.m. plaatsing nieuwe ramen en deuren 3:
https://assets.vlaanderen.be/image/upload/v1770629293/repositories-prd/Attest__ramen-
deuren_2026_Invulbaar_hq50rk.pdf
• in geval van niet-vergunningsplichtige werken en er worden/werden ramen vervangen in droge ruimtes:
o Voor de premieaanvraag: factuur (en eventueel offerte) die bewijst dat u nieuwe ramen met ventilatieroosters
plaatste. Voor de lening: teken van intentie dat men aan de ventilatie-eisen zal voldoen, bv. door de raamroosters
op te nemen in de offerte van de ramen.
o of, als u geen nieuwe ramen met ventilatieroosters zal plaatsen/plaatste, kunt u uw klant erop wijzen dat hij een
bewijs van ventilatiesysteem zal moeten bezorgen (via factuur, meetrapport of nr. EPB-aangifte en foto
voorblad EPB) of een EPC waaruit voldoende ventilatie blijkt. Voor de lening: teken van intentie dat men aan de
```

### mvp-contractor-information-sheet p-dac76564cedcc262e0f06524 (context by lk-2562eeb2-ccad-4bed-b1b4-3b0f37c586e2, lk-8d665199-220d-43fd-bb11-31e554e87cd8)

```text
ventilatie-eisen zal voldoen, door een aparte offerte voor het ventilatiesysteem.
Het bewijs dat bestaande (en behouden) ventilatieroosters aan de minimumeisen voldoen is ook de
verantwoordelijkheid van de aanvrager.
Voor meer informatie over de ventilatie-eisen bij plaatsing ramen en deuren:
▪ https://www.vlaanderen.be/premies-voor-renovatie/mijn-verbouwpremie/mijn-verbouwpremie-voor-
ramen-en-deuren/ventilatievoorwaarden-mijn-verbouwpremie
▪ https://www.vlaanderen.be/epb-pedia/epb-plichtig-toepassing-en-eisen/epb-eisen/ventilatie-eisen
Elektriciteit en sanitair
• indien van toepassing: bewijs dat de elektrische installatie AREI-conform is via een geldig keuringsattest3
o dat van toepassing is op de woning waarvoor de aanvraag MVP gebeurt,
o dat dateert van na de elektriciteitswerken en van voor de aanvraagdatum MVP,
o dat aangeeft dat de elektrische installatie conform het AREI is
o uitgeschreven is door een erkend keuringsorgaan
Warmtepompboiler
• aannemersattest i.v.m. de warmtepompboiler3:
https://assets.vlaanderen.be/image/upload/v1772528163/Attest_warmtepompboiler_bn4bu8.pdf
• Europees productlabel van het toestel (indien reeds gekend ook voor aanvraag MVL)
Warmtepomp
• aannemersattest i.v.m. de warmtepomp3:
o in een woongebouw: https://assets.vlaanderen.be/image/upload/v1772529604/repositories-
```

### mvp-contractor-information-sheet p-5ab7db4e0789ee47e0ddde69 (cited by lk-2562eeb2-ccad-4bed-b1b4-3b0f37c586e2, lk-8d665199-220d-43fd-bb11-31e554e87cd8)

```text
prd/Attest_warmtepomp_woongebouw_08_2025_k4xzwg.pdf
o in een niet-woongebouw (voor aanvragen MVP t/m 28/02/2026):
https://assets.vlaanderen.be/image/upload/v1757931612/repositories-prd/Attest_warmtepomp_niet-
woongebouw_08_2025_cedt2k.pdf
• Europees productlabel van het toestel (tenzij hybride lucht-waterwarmtepomp) (indiens reeds gekend ook voor
aanvraag MVL)
• in geval van hybride lucht-waterwarmtepomp: Europees pakketlabel van het toestel. Bestaat er geen
pakketlabel van de combinatie gascondensatieketel+luchtwaterwarmtepomp in kwestie, dan kunt u als aannemer
instructies voor aannemers SNELSTARTKAART 3/9
OFFERTES, FACTUREN EN ATTESTEN gepubliceerd op 1-jun-26
INFORMATIEBLAD AANNEMERS Mijn VerbouwPremie (MVP)
offertes, facturen en attesten Mijn VerbouwLening (MVL)
aan de fabrikant vragen er een op te maken (bv. via de website https://tool.label-pack-a-
plus.eu/packagelabel/spaceheater/calculateprefheatpump)
• indien van toepassing: productfiche en eventueel aankoopfactuur van de uitschakelingsoptie, als bewijs dat de
warmtepomp niet (meer) actief kan koelen (geen airconditioning)
• indien van toepassing -en de verantwoordelijkheid van uw klant: bewijs dat de warmtepomp de enige centrale
verwarming is, als bewijs dat het toestel actief mag koelen (wel airconditioning)
Aandachtspunten
• De aannemer die de werken uitvoert, vult het aannemersattest in. Het kan dus ook de onderaannemer zijn.
```

### mvp-contractor-information-sheet p-80f5a5893488f50f5bd450a2 (cited by lk-2562eeb2-ccad-4bed-b1b4-3b0f37c586e2, lk-8d665199-220d-43fd-bb11-31e554e87cd8)

```text
• U mag het aannemersattest digitaal of op papier invullen. Gebruik hoofdletters als u het formulier niet digitaal
invult. Als u een komma ziet staan in de invulvelden, vult u tot twee cijfers na de komma in.
• U bent als aannemer verplicht het aannemersattest te ondertekenen of af te stempelen, anders is het niet geldig.
• Het invullen van deze attesten en het opstellen van correcte en voldoende gedetailleerde offertes en facturen
behoort tot de normale, professionele dienstverlening van aannemers naar hun klanten toe. Het getuigt van een
goede praktijk dat deze activiteiten in de kosten inbegrepen zijn.
U vindt de aannemersattesten ook terug op de website van Mijn VerbouwPremie:
https://www.vlaanderen.be/premies-voor-renovatie/mijn-verbouwpremie/attesten-voor-de-aannemer.
instructies voor aannemers SNELSTARTKAART 4/9
OFFERTES, FACTUREN EN ATTESTEN gepubliceerd op 1-jun-26
INFORMATIEBLAD AANNEMERS Mijn VerbouwPremie (MVP)
offertes, facturen en attesten Mijn VerbouwLening (MVL)
BIJLAGE
Hierna vindt u voor elke categorie van werken een (niet exhaustief) overzicht van de deelwerken die wel en niet in
aanmerking komen voor MVL/MVP. Voor elke categorie van werken vermeldt u best de technische details (energetische
waarden, labels…) op de offertes en facturen. Welke details dat precies zijn, staat ook vermeld in de onderstaande tabel.
Dak
KOMT IN AANMERKING
enkel werken aan het dak van (in)direct verwarmde ruimtes
isolatiewerken:
```

### mvp-contractor-information-sheet p-da2df13f6fb33d3ddcd407e3 (cited by lk-2562eeb2-ccad-4bed-b1b4-3b0f37c586e2, lk-d88df858-7265-44d8-bf92-d9a2af248217)

```text
o werfinrichting -gebruik van containers, stellingen en hoogtewerkers
o door de aannemer (aan 6% btw) te huren materiaal om de werken uit te voeren
o parkeerverbod
1
Meer details hierover vindt u in het overzicht in Bijlage (‘technische info sterk aangeraden om te vermelden op de offerte/factuur’
van elke categorie van werken) op blz. 5 van dit instructieblad.
2
Een niet-exhaustief overzicht van de deelwerken per categorie van werken vindt u in bijlage van dit instructieblad.
instructies voor aannemers SNELSTARTKAART 1/9
OFFERTES, FACTUREN EN ATTESTEN gepubliceerd op 1-jun-26
INFORMATIEBLAD AANNEMERS Mijn VerbouwPremie (MVP)
offertes, facturen en attesten Mijn VerbouwLening (MVL)
FACTUREN
Waarvoor dienen de facturen?
Facturen zijn nodig om:
• een (stuk van) Mijn VerbouwLening uitbetaald te krijgen
• Mijn VerbouwPremie aan te vragen (max. 2 jaar oud, min. €1.000 excl. btw).
Welke informatie moet de factuur verplicht vermelden?
• uw adres- en bedrijfsgegevens en btw-nummer
• factuurnummer en -datum
```

### mvp-contractor-information-sheet p-2357d544a5344ba4f15db658 (context by lk-2562eeb2-ccad-4bed-b1b4-3b0f37c586e2, lk-8d665199-220d-43fd-bb11-31e554e87cd8, lk-d88df858-7265-44d8-bf92-d9a2af248217)

```text
- plaatsing van nieuwe dak- of zolderisolatie voor (in)direct verwarmde ruimtes met Rd ≥ 4,5 m²K/W, eventueel
samen met verwijdering van asbesthoudende materialen in de dakbedekking of het onderdak 4
Bij asbestverwijdering4 moet de aannemer die het asbest verwijdert, de werken verplicht melden bij de
bevoegde diensten en het aangiftenummer van werken 30bis bij de Rijksdienst Sociale Zekerheid waarin de
asbestverwijderingswerken correct zijn gemeld toevoegen.
renovatiewerken, op voorwaarde dat er voldoende nieuwe isolatie geplaatst is:
- verwijdering van asbesthoudende materialen in de dakbedekking of in het onderdak4
- een overzetdak, op voorwaarde dat de oorspronkelijke dakbedekking geen asbest bevat
- afbraak en plaatsing van dakstructuren en vervanging door draagkrachtige elementen (bv. kepers), incl. de
draagvloeren voor hellende/platte daken, de houten dakconstructie, de dakplaten en de hellingslagen
- plaatsing van onderdak bij hellende daken met het oog op wind- en waterdichtheid
- plaatsing van waterdichte bedekking, bv. dakpannen, leien, roofing, riet
- preventieve en curatieve behandeling van houten dakstructuren tegen zwammen en insecten (bv. drenken,
injecteren met schimmel- en insectendodende producten)
- plaatsing van dakdoorbrekingen zoals dakramen en lichtkoepels met Ug ≤ 1,0 W/m²K3 en lichtkokers
- vervanging en plaatsing van dakgoten en afvoerpijpen. Ook de bekleding van bestaande dakgoten indien
samen met nieuwe waterdichte dakbedekking
- hellingschape of hellingsbeton bij de plaatsing van plat dak
- schouwwerken die gecombineerd zijn met werken aan draagstructuur/dakbedekking
KOMT NIET IN AANMERKING
```

### mvp-technical-ministerial-decree-2026 p-0239bd4a3f5e7803c12a6240 (context by lk-2562eeb2-ccad-4bed-b1b4-3b0f37c586e2, lk-8d665199-220d-43fd-bb11-31e554e87cd8)

```text
In dit ministerieel besluit wordt verstaan onder:
1° beschermd volume: het beschermd volume zoals gedefinieerd in artikel 1.1.3, 14°, van het Energiedecreet van 8 mei 2009;
2° direct verwarmde ruimte: elke ruimte voorzien van een gebouwgebonden warmteafgiftetoestel;
3° indirect verwarmde ruimte: elke ruimte die zelf niet direct verwarmd wordt, maar die minstens één niet-permanente opening deelt met een direct verwarmde ruimte van dezelfde gebouweenheid. De openingen kunnen zich in horizontale, verticale en schuine scheidingsvlakken bevinden;
4° veranda: ruimte waarvan de dakbedekking voor minstens de helft transparant is en de toegevoegde wanden voor minstens de helft uit glas bestaan en die volledig kan afgesloten worden van de rest van de woning.
```

### mvp-technical-ministerial-decree-2026 p-0606e474f00fe97d63a01b4a (cited by lk-2562eeb2-ccad-4bed-b1b4-3b0f37c586e2, lk-8d665199-220d-43fd-bb11-31e554e87cd8)

```text
De technische eisen en nadere regels, vermeld in artikel 6.4.1/1/1, achtste en negende lid van het Energiebesluit van 19 november 2010, zijn de volgende:
1° wat betreft de warmtepompen, vermeld in artikel 6.4.1/1/1, eerste lid, 2° tot en met 4°, van het Energiebesluit van 19 november 2010:
a) de lucht-waterwarmtepomp inclusief eventuele geïntegreerde weerstandsverwarming voor legionellabescherming is de enige centrale verwarming voor de premiewoning, woongebouw, collectief woongebouw of nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw;
b) de hybride lucht-waterwarmtepomp is de combinatie van een nieuwe elektrische lucht-waterwarmtepomp die minstens gebruikt wordt voor ruimteverwarming, met een nieuwe of bestaande gascondensatieketel, aangesloten op hetzelfde afgiftesysteem, die beiden worden aangestuurd met een gemeenschappelijke regeling die de opwekker of opwekkers met het beste rendement selecteert;
c) de lucht-luchtwarmtepomp kan niet worden gebruikt voor actieve koeling. Als de lucht-luchtwarmtepomp over een actieve koelfunctie beschikt, moet de actieve koelfunctie onomkeerbaar uitgeschakeld zijn. Dit kan enkel aangetoond worden doordat 'omkeerbaar' een productoptie is die niet voorzien werd in de lucht-luchtwarmtepomp of de lucht-luchtwarmtepomp standaard niet omkeerbaar is. Als zijnde onomkeerbaar wordt niet beschouwd een softwarematige of andere tijdelijke manier van begrenzing;
d) in afwijking van 1°, c), mag de lucht-luchtwarmtepomp enkel gebruikt worden voor actieve koeling als deze lucht-luchtwarmtepomp de enige centrale verwarming is in de premiewoning, woongebouw, collectief woongebouw of nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw waar de lucht-luchtwarmtepomp wordt geplaatst en de premiewoning, woongebouw, collectief woongebouw of nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw waar de warmtepomp wordt geplaatst volledig fossielvrij is op de datum van de premieaanvraag;
e) de warmtepomp voldoet aan de minimale energie-efficiëntie eisen, zoals bepaald in bijlage 1 bij dit besluit;
f) de warmteafgifte moet gebeuren via een systeem met een maximale afgiftetemperatuur van 55° C;
g) de persoon die de kwaliteitsvolle uitvoering van de lucht-waterwarmtepomp, hybride lucht-waterwarmtepomp of de lucht-luchtwarmtepomp valideert moet beschikken over een certificaat van bekwaamheid, vermeld in artikel 8.5.1, §1, 6°, van het Energiebesluit van 19 november 2010;
h) de persoon die de kwaliteitsvolle uitvoering van de geothermische warmtepomp valideert moet beschikken over een certificaat van bekwaamheid, vermeld in artikel 8.5.1, § 1, 6° of 7°, van het Energiebesluit van 19 november 2010;
i) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken, vermeld in artikel 3, tweede lid, 7°, van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021, bevatten samen minstens:
1) de datum waarop de warmtepomp werd geplaatst;
2) de kostprijs van het materiaal en de plaatsing van de warmtepomp;
3) de soort, het merk en het type van de geplaatste warmtepomp;
4) het thermisch vermogen van de geplaatste warmtepomp;
5) in geval van elektrische warmtepompen: het elektrisch compressorvermogen;
6) in geval van gaswarmtepompen: het geïnstalleerd gasvermogen;
7) voor lucht-waterwarmtepompen: een verklaring dat de warmtepomp de enige centrale verwarming is voor het gebouw;
8) voor warmtepompen geplaatst in een premiewoning, woongebouw, collectief woongebouw of nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw: het Europees productlabel, Europese productfiche of het Europees pakketlabel met de minimale seizoensgebonden energie-efficiëntie of een bewijs van de minimale energie-efficiëntie, zoals vermeld in bijlage 1 bij dit besluit;
9) het certificeringsnummer van de persoon die de kwaliteitsvolle uitvoering van de installatie valideert, vermeld op het certificaat van bekwaamheid, vermeld in artikel 8.5.1, § 1, 6° of 7°, van het Energiebesluit van 19 november 2010, zoals vermeld in 1°, g) en h);
```

### mvp-technical-ministerial-decree-2026 p-64acc00a6cb6cabdeb957933 (cited by lk-2562eeb2-ccad-4bed-b1b4-3b0f37c586e2, lk-8d665199-220d-43fd-bb11-31e554e87cd8)

```text
10) voor lucht-lucht warmtepompen, in voorkomend geval: de technische fiche waarop wordt aangetoond dat de lucht-luchtwarmtepomp niet kan worden gebruikt voor actieve koeling, zoals vermeld in 1°, c);
11) voor lucht-lucht warmtepompen waarvan de koelfunctie niet onomkeerbaar is uitgeschakeld: een verklaring dat de warmtepomp de enige centrale verwarming is in de premiewoning, woongebouw, collectief woongebouw of nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw en de premiewoning, woongebouw, collectief woongebouw of nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw geen fossiele brandstoffen gebruikt, wat kan worden aangetoond door, onder andere maar niet gelimiteerd tot, een bewijsstuk dat de installatie voor gebruik van fossiele brandstof permanent werd verwijderd zoals, in geval van verwarming met stookolie, een attest van buitengebruikstelling van de stookolietank conform de toepasselijke VLAREM regelgeving of in het geval van een gasaansluiting, een bewijsstuk dat de gasaansluiting werd verzegeld of verwijderd;
12) een verklaring dat de warmteafgifte gebeurt via een systeem met een maximale afgiftetemperatuur van 55° C;
13) in voorkomend geval: een verklaring dat de warmtepomp werd geïnstalleerd ter vervanging van de bestaande elektrische weerstandsverwarming in een premiewoning, nieuwe premiewoning, woongebouw, nieuw woongebouw, collectief woongebouw of nieuw collectief woongebouw die op het elektriciteitsdistributienet is aangesloten met toepassing van het uitsluitend nachttarief;
14) in voorkomend geval en voor een geothermische, lucht-water of lucht-lucht warmtepomp: een verklaring dat de warmtepomp werd geïnstalleerd in een gebouw gelegen in een gebied waar geen aardgasdistributienet aanwezig is op het ogenblik van de uitvoering van de werken;
15) een verklaring dat de persoon die de kwaliteitsvolle uitvoering van de installatie valideert beschikt over een certificaat van bekwaamheid, vermeld in artikel 8.5.1, § 1, 6° of 7°, van het Energiebesluit van 19 november 2010;
16) het koelmiddel van de geplaatste warmtepomp.
2° wat betreft de warmtepompboiler, vermeld in artikel 6.4.1/1/1, eerste lid, 5°, van het Energiebesluit van 19 november 2010:
a) de warmtepompboiler beschikt over een Europees productlabel toegekend volgens de Gedelegeerde Verordening 812/2013 betreffende energie-etikettering van waterverwarmingstoestellen, warmwatertanks en pakketten van waterverwarmingstoestellen en zonne-energie-installaties van A+ of beter;
b) voor een woongebouw of collectief woongebouw komt de gelijktijdige installatie van meerdere warmtepompboilers in aanmerking;
c) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken, vermeld in artikel 3, tweede lid, 7°, van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021, bevatten samen minstens:
1) de datum waarop de warmtepompboiler werd geplaatst;
2) de kostprijs van het materiaal en de plaatsing van de warmtepompboiler;
3) het merk en het type van de warmtepompboiler;
4) het thermisch vermogen van de warmtepompboiler;
5) het elektrisch compressorvermogen van de warmtepompboiler;
6) het aantal liter van het opslagvat;
7) het Europees productlabel toegekend volgens de Gedelegeerde Verordening 812/2013 betreffende energie-etikettering van waterverwarmingstoestellen, warmwatertanks en pakketten van waterverwarmingstoestellen en zonne-energie-installaties;
8) een verklaring dat de geïnstalleerde warmtepompboiler of warmtepompboilers beschikken over een regeling om de warm watertemperatuur te verhogen bij een extern signaal om zo aan thermische opslag te doen;
9) het type koelmiddel van de warmtepompboiler.
```

### mvp-technical-ministerial-decree-2026 p-5a70408ba277ba7fcefa3b02 (cited by lk-2562eeb2-ccad-4bed-b1b4-3b0f37c586e2, lk-8d665199-220d-43fd-bb11-31e554e87cd8, lk-d88df858-7265-44d8-bf92-d9a2af248217)

```text
De nadere regels en technische vereisten, vermeld in artikel 6.4.1/2, §2, juncto artikel 6.4.1/1, §1, achtste en negende lid, van het Energiebesluit van 19 november 2010, zijn de volgende:
1° wat betreft de nieuw geplaatste dak- of zoldervloerisolatie, vermeld in artikel 6.4.1/1, §1, eerste lid, 1°, van het Energiebesluit van 19 november 2010:
a) de Rd-waarde van een bestaande isolatielaag en van de afwerkingslaag mag niet mee worden verrekend om aan de minimumeis te komen;
b) de lambdawaarden die gebruikt worden voor de berekening van de Rd-waarde worden bepaald volgens de richtlijnen van ETA (Europese Technische Goedkeuring) of komen voor op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
c) de premie wordt berekend op basis van de dak- of zoldervloeroppervlakte die met het nieuw aangekochte isolatiemateriaal werd geïsoleerd en kan nooit het aantal vierkante meter aangekocht isolatiemateriaal overschrijden;
d) alleen isolatie van ruimtes die na het aanbrengen van de isolatie direct of indirect verwarmd zijn komt in aanmerking;
e) de premie is geldig voor ofwel dakisolatie ofwel zoldervloerisolatie binnen hetzelfde beschermd volume, niet voor beide;
f) zoldervloerisolatie wordt alleen als dakisolatie beschouwd wanneer het de vloer van een onverwarmde zolder betreft;
g) als het de isolatie van een hellend dak betreft, moet ook een dampscherm aanwezig zijn langs de binnenzijde van het gebouw;
h) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken, vermeld in artikel 3, tweede lid, 7°, van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021, bevatten samen minstens:
1) de datum waarop de werken werden uitgevoerd;
2) de soort, het merk en het type van het isolatiemateriaal;
3) de kostprijs van het materiaal en de plaatsing;
4) het aantal vierkante meter isolatiemateriaal;
5) de dikte van het geplaatste isolatiemateriaal;
6) de Rd-waarde van het geplaatste isolatiemateriaal;
7) de vermelding of de isolatie werd aangebracht in het dak dan wel op de zoldervloer;
8) een verklaring dat de Rd-waarde van een bestaande isolatielaag en van de afwerkingslaag niet is mee verrekend;
9) een verklaring dat de lambdawaarden die gebruikt werden voor de berekening van de Rd-waarde werden bepaald volgens de richtlijnen van ETA (Europese Technische Goedkeuring) of voorkomen op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
10) een verklaring dat de ingediende facturen enkel betrekking hebben op isolatie van direct of indirect verwarmde ruimtes;
```

### mvp-contractor-certificate-outer-wall-insulation p-e9e5e2becee7b8e4c9a432c6 (cited by lk-2562eeb2-ccad-4bed-b1b4-3b0f37c586e2, lk-8d665199-220d-43fd-bb11-31e554e87cd8, lk-d88df858-7265-44d8-bf92-d9a2af248217)

```text
MVP-03-010326
Attest van de aannemer over buitenmuurisolatie
/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
Mijn VerbouwPremie
T 1700
www.vlaanderen.be/mijnverbouwpremie
Waarvoor dient dit attest?
Dit attest moet gevoegd worden bij de aanvraag van Mijn VerbouwPremie voor kelder- of vloerisolatie. Dit attest geldt
voor woningen, appartementen en appartementsgebouwen.
Wie vult dit attest in?
De aannemer die de werken uitvoert, vult het attest in. Bij plaatsing van de isolatie aan de binnenkant van de
buitenmuur, vult ook de begeleidende architect dit attest in. Gebruik hoofdletters als u het formulier niet digitaal invult.
Als u een komma ziet staan in de invulvelden, vult u tot twee cijfers na de komma in. De aannemer is verplicht het attest
te ondertekenen.
Gegevens van de aannemer
naam onderneming
KBO-nummer BE - -
voor- en achternaam
Gegevens van de eigenaar of investeerder
Vul het adres in waar de werken zijn uitgevoerd.
```

### mvp-contractor-certificate-outer-wall-insulation p-fec7157511f2ca759a3d25ba (cited by lk-2562eeb2-ccad-4bed-b1b4-3b0f37c586e2, lk-8d665199-220d-43fd-bb11-31e554e87cd8, lk-d88df858-7265-44d8-bf92-d9a2af248217)

```text
voor- en achternaam
straat en nummer
postnummer en gemeente
telefoonnummer gsm-nummer
e-mailadres
EAN code
U vindt de EAN-code op de elektriciteitsfactuur.
54144
Plaatsings- en factuurgegevens
plaatsingsdatum dag maand jaar
datum eindfactuur dag maand jaar
factuurnummer
bedrag euro (incl. btw)
Spouwmuurisolatie
Technische gegevens
Spouwmuurisolatie is de isolatie van een bestaande spouw door het inblazen of injecteren van isolatiemateriaal. De
spouw heeft een minimale breedte van 50 mm en moet volledig opgevuld worden met isolatiemateriaal. De
lambdawaarde van het gebruikte isolatiemateriaal mag hoogstens 0,065W/m.K bedragen. Voorafgaand aan het
isoleren mag er nog geen isolatiemateriaal aanwezig zijn in de spouw.
bio-ecologisch minerale wol EPS andere isolatie
```

### mvp-contractor-certificate-outer-wall-insulation p-263017744f54f92e05f93cdc (context by lk-2562eeb2-ccad-4bed-b1b4-3b0f37c586e2, lk-8d665199-220d-43fd-bb11-31e554e87cd8, lk-d88df858-7265-44d8-bf92-d9a2af248217)

```text
merk isolatie
type isolatie
Rd-waarde (m²K/W) , , , ,
aantal isolatielagen
totale dikte (cm) cm cm cm cm
geïsoleerde m² m² m² m² m²
aantal geïsoleerde m² m²
Attest van de aannemer over buitenmuurisolatie - pagina 2 van 4
Type gevels
Kruis aan welke gevel(s) u hebt geïsoleerd.
voorgevel achtergevel linkergevel rechtergevel
Buitenmuurisolatie langs de binnenkant van de buitengevel
Technische gegevens
De Rd-waarde geeft aan hoe goed het materiaal isoleert. Bij isolatie aan de binnenkant van de buitenmuur is de Rd-
waarde minstens 2 m²K/W en aan de buitenkant minstens 3 m²K/W. De Rd-waarde van een bestaande isolatielaag of
van de afwerkingslaag telt niet mee.
bio-ecologisch minerale wol PIR/PUR andere isolatie
(polyethuraan)
merk isolatie
type isolatie
```

### mvp-contractor-certificate-outer-wall-insulation p-5a8c7078833d5d8bc1947762 (cited by lk-2562eeb2-ccad-4bed-b1b4-3b0f37c586e2, lk-8d665199-220d-43fd-bb11-31e554e87cd8, lk-d88df858-7265-44d8-bf92-d9a2af248217)

```text
Rd-waarde (m²K/W) , , , ,
aantal isolatielagen
totale dikte (cm) cm cm cm cm
geïsoleerde m² m² m² m² m²
aantal geïsoleerde m² m²
Gegevens aannemer of architect
De isolatie werd geplaatst door een gecertificeerd aannemer. Vul hieronder het certificaat van bekwaamheid in.
Het nummer begint met BIM, gevolgd door een aantal cijfers.
BIM
De werken werden begeleid door een architect. Vul hieronder de gegevens van de architect in.
naam
stamnummer
ondernemingsnummer
Ondertekening door de aannemer
Ik verklaar:
o dat de gebruikte materialen, plaatsingstechnieken en plaatsers volledig voldoen aan de STS (zie arKkel 1, 1°,
van het koninklijk besluit van 1 februari 2018 betreﬀende de statuten en de procedure voor de vaststelling
van de Technische SpeciﬁcaKe);
o dat ik isolaKe heb geplaatst op het hierboven opgegeven uitvoeringsadres;
o dat de geplaatste isolaKe voldoet aan de normen en eisen vermeld op
```

### mvp-contractor-certificate-outer-wall-insulation p-c1bb121e812a192479522f44 (cited by lk-2562eeb2-ccad-4bed-b1b4-3b0f37c586e2, lk-8d665199-220d-43fd-bb11-31e554e87cd8, lk-d88df858-7265-44d8-bf92-d9a2af248217)

```text
www.vlaanderen.be/mijnverbouwpremie;
Attest van de aannemer over buitenmuurisolatie - pagina 3 van 4
o dat de lambdawaarden voor de berekening van de Rd-waarde zijn bepaald volgens de richtlijnen van ETA
(Europese Technische Goedkeuring) of voorkomen op de CE-markering en de bijbehorende DOP (Verklaring
van PrestaKe) van het product;
o dat de Rd-waarde van bestaande isolaKelagen of afwerkingslagen niet mee zijn verrekend;
o dat de isolaKefacturen alleen betrekking hebben op isolaKe van direct of indirect verwarmde ruimtes;
o dat de isolaKefacturen geen betrekking hebben op gemeenschappelijke muren van halfopen en gesloten
bebouwing.
datum dag maand jaar
handtekening
Ondertekening door de begeleidende architect
Ik verklaar buitenmuurisolatie aan de binnenkant van de buitenmuur te hebben begeleid op het bovenstaande
uitvoeringsadres. De geplaatste buitenmuurisolatie aan de binnenkant van de buitenmuur voldoet aan de normen
en eisen vermeld op www.vlaanderen.be/mijnverbouwpremie.
datum dag maand jaar
handtekening
Attest van de aannemer over buitenmuurisolatie - pagina 4 van 4
```

### mvp-guidance-outer-wall p-1c2c820fd42a39a1fa200122 (context by lk-2562eeb2-ccad-4bed-b1b4-3b0f37c586e2, lk-8d665199-220d-43fd-bb11-31e554e87cd8, lk-d88df858-7265-44d8-bf92-d9a2af248217)

```text
Voorwaarden
Algemene voorwaarden
De werken waarvoor u de premie aanvraagt zijn volledig uitgevoerd en u heeft hiervan een eindfactuur.
Enkel werken uitgevoerd door een aannemer komen in aanmerking.
U kunt slechts om de 5 jaar (na aanvraagdatum (open definitie) van een eerdere goedgekeurde Mijn VerbouwPremie voor deze categorie) een premie krijgen voor de categorie buitenmuur. Eerdere aanvragen bij Fluvius en de renovatiepremie bij Wonen-Vlaanderen tellen niet mee. Deze voorwaarde is woning- en persoonsgebonden (dus dezelfde eigenaar(s) en voor dezelfde woning):
Bij verandering van eigenaar kan de nieuwe eigenaar wel opnieuw een aanvraag doen, ook al zijn de 5 jaren nog niet verstreken.
U kunt wel voor een andere woning of gebouw een aanvraag doen binnen de 5 jaar.
U kunt een premie aanvragen voor het isoleren van een ruimte die verwarmd wordt of voor een ruimte die hieraan grenst ( beschermd volume (open definitie) ).
Behoort u als eigenaar-bewoner tot de inkomenscategorie 3 of 4 of verhuurt u aan een woonmaatschappij? Dan kunt u een premie krijgen voor renovatiewerken aan de buitenmuur, maar enkel als u ook een premie aanvraagt voor de plaatsing van nieuwe voldoende buitenmuurisolatie (zie technische voorwaarden). De eindfactuur van de geplaatste isolatie mag dus niet ouder zijn dan 2 jaar.
Voorwaarden na-isolatie van de spouwmuur
De maximale lambdawaarde van het gebruikte materiaal is 0,065W/m.K.
De lambdawaarden (open definitie) die gebruikt worden voor de berekening van de Rd-waarde (open definitie) worden bepaald volgens de richtlijnen van NBN B 62-002 of ETA (Europese Technische Goedkeuring) of komen voor op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product.
De spouw is volledig opgevuld en heeft een minimale breedte van 50 mm.
De na-isolatie van spouwmuren die al gedeeltelijk voorzien zijn van spouwmuurisolatie, komt niet in aanmerking.
De afwerking van buitenmuren met gevelsteen, gevelbekleding of -bepleistering in speciaal daartoe bestemde materialen telt alleen mee in combinatie met het aanbrengen van buitenmuurisolatie langs de binnen- of buitenkant van de buitengevel.
De spouwmuurisolatie moet geplaatst worden door een STS 71-1 erkende aannemer die een Verklaring van Overeenkomstigheid met STS 71-1 toevoegt. Punt 5.5 van de STS71-1 is daarbij niet van toepassing.
Waarschuwing - Na-isolatie van spouwmuren.
Deze waarschuwing heeft betrekking op het na-isoleren van bestaande spouwmuren, ongeacht het toegepaste isolatiemateriaal. Om deze risico’s zoveel mogelijk uit te sluiten en de toepassing van correcte uitvoering te voorzien is er een technische specificatie de STS 71-1 “Na-isolatie van spouwmuren door in-situ vullen van de luchtspouw met een nominale breedte van ten minste 50 mm”
Indien er ondanks de zorgvuldige richtlijnen, omschreven in de STS 71-1, onverhoopt toch schade optreedt, kunt u hiervoor het best contact opnemen met de uitvoerende aannemer.
Wanneer de schade van een dusdanige aard is, is het vaak mogelijk om het isolatiemateriaal terug uit de gevel te laten zuigen door een gespecialiseerde firma.
```

### mvp-guidance-outer-wall p-1f320fce421604eae23ac2fc (cited by lk-2562eeb2-ccad-4bed-b1b4-3b0f37c586e2, lk-8d665199-220d-43fd-bb11-31e554e87cd8, lk-d88df858-7265-44d8-bf92-d9a2af248217)

```text
Specifiek voor het na-isoleren van bestaande spouwmuren met minerale wol heeft het BCCA/Buildwise de afgelopen periode (2024-2025) aanvullende onderzoeken uitgevoerd. Waar nodig is de STS-71-1 aangescherpt. De herziene versie van de STS 71-1 is voorgelegd aan de FOD (publicatie oktober 2025). Voortaan zal rekening gehouden worden met de gewijzigde voorwaarden en de aangescherpte toelatingseisen waaraan het isolatieproduct moet voldoen. Dit moet ervoor zorgen dat na-isolatie van spouwmuren met minerale wol veilig en correct kan worden uitgevoerd onder de herziene STS 71-1.
Meer informatie over deze waarschuwing, vindt u terug op de website van de BCCA. U kunt er ook vochtproblemen of klachten melden.
Voorwaarden isolatie van de muur langs de buitengevel
De Rd-waarde (open definitie) bedraagt minstens 3 m² K/W. Het isolatiemateriaal mag in verschillende lagen geplaatst worden. De Rd-waarde (open definitie) van een bestaande isolatielaag of afwerkingslaag mag niet worden meegerekend. Indien de totale muur in verschillende delen (met verschillende materialen of verschillende diktes) werd geïsoleerd, moet de laagste Rd-waarde (open definitie) en het daarbij horende materiaal ingevuld worden met de totale muuroppervlakte van alle geïsoleerde delen.
De lambdawaarden die gebruikt worden voor de berekening van de Rd-waarde (open definitie) worden bepaald volgens de richtlijnen van NBN B 62-002 of ETA (Europese Technische Goedkeuring) of komen voor op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product.
Voorwaarden isolatie van de muur langs de binnenkant van de buitengevel
De Rd-waarde (open definitie) bedraagt minstens 2 m² K/W. Het isolatiemateriaal mag in verschillende lagen geplaatst worden. De Rd-waarde (open definitie) van een bestaande isolatielaag of afwerkingslaag mag niet worden meegerekend.
De lambdawaarden die gebruikt worden voor de berekening van de Rd-waarde (open definitie) worden bepaald volgens de richtlijnen van NBN B 62-002 of ETA (Europese Technische Goedkeuring) of komen voor op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product.
De isolatie moet geplaatst worden door:
een aannemer met certificaat van bekwaamheid (zie energiekaart) (of aspirant) zoals opgenomen in artikel 8.5.1, §1, 8° van het Energiebesluit van 19 november 2010
of door een aannemer onder begeleiding van een architect die is ingeschreven in de tabel van de Orde van Architecten. Er moet dan ook een attest van de begeleidende architect worden toegevoegd.
Voorwaarden voor facturen
U kunt de aanvraag pas indienen vanaf de datum van de eindfactuur. De eindfactuur voegt u altijd aan uw aanvraag toe. Heeft u voorschotten betaald, dan voegt u deze tussentijdse facturen ook toe.
De facturen van isolatie en renovatie mogen op de aanvraagdatum (open definitie) van de premie maximaal 2 jaar oud zijn (24 maanden). Is de eindfactuur voor isolatie ouder dan 2 jaar, dan worden ook de renovatiewerken niet aanvaard. Is enkel een tussentijdse factuur ouder dan 2 jaar, maar niet de eindfactuur, dan telt deze tussentijdse factuur niet mee voor de premieberekening.
Het totale factuurbedrag moet minimaal 1.000 euro (exclusief btw) zijn om in aanmerking te komen voor de premie.
Facturen zijn in het Nederlands, maar mogen ook in het Frans zijn.
Facturen mogen van een buitenlandse aannemer zijn als de Belgische btw op de factuur toegepast wordt.
```

### mvp-guidance-outer-wall p-1c5117e576ce8a48dba4beca (context by lk-2562eeb2-ccad-4bed-b1b4-3b0f37c586e2, lk-8d665199-220d-43fd-bb11-31e554e87cd8, lk-d88df858-7265-44d8-bf92-d9a2af248217)

```text
Premiebedrag
Benieuwd welke premies u in 2026/2027 kunt aanvragen en op welk premiebedrag u recht hebt? Raadpleeg de simulator.
De aanvraagdatum van Mijn VerbouwPremie bepaalt tot welke doelgroep (inkomenscategorie) u behoort en voor welk premiebedrag u in aanmerking komt.
Ga naar de simulator 2026 opent in nieuw venster
Ga naar de simulator 2027 opent in nieuw venster
1. Woningen en privatieve delen appartement
Eigenaar-bewoner uit inkomenscategorie 4 of verhuurder aan een woonmaatschappij
U kunt een premie krijgen tot 50% van de investering zonder btw voor isolatie en renovatie samen. De maximale premie bedraagt 5.000 euro.
Het totale factuurbedrag van de categorie buitenmuur dat in aanmerking komt is minimaal 1.000 en maximaal 10.000 euro (exclusief btw). Bij een factuurbedrag hoger dan 10.000 euro wordt er voor de berekening van de premie geen rekening gehouden worden met het bedrag boven 10.000 euro.
Eigenaar-bewoner uit inkomenscategorie 3
U kunt een premie krijgen tot 35% van de investering zonder btw voor isolatie en renovatie samen. De maximale premie bedraagt 3.500 euro.
Het totale factuurbedrag van de categorie buitenmuur dat in aanmerking komt is minimaal 1.000 en maximaal 10.000 euro (exclusief btw). Bij een factuurbedrag hoger dan 10.000 euro wordt er voor de berekening van de premie geen rekening gehouden worden met het bedrag boven 10.000 euro.
Eigenaar-bewoner uit inkomenscategorie 2
Voor aanvragen tot en met 28 februari 2026
U kunt een premie krijgen van 7,5 euro per m² spouwmuurisolatie, 15 euro per m² buitenmuurisolatie langs de binnenkant en 22,5 euro per m² buitenmuurisoaltie langs de buitenkant. Het aantal m² buitenmuurisolatie dat in aanmerking komt is begrensd op 100m². De premie bedraagt maximum 2.250 euro (afhankelijk van de wijze van isoleren) en niet meer dan 25% van het netto factuurbedrag.
Het totale factuurbedrag van de categorie buitenmuur moet minimaal 1.000 euro (exclusief btw) zijn.
Voor aanvragen vanaf 1 maart 2026
Er is geen premie meer mogelijk voor de categorie buitenmuur.
Totaalrenovatiebonus (BENO-pass)
Activeerde u voor 30 juni 2022 de BENO-pass bij Fluvius voor de totaalrenovatiebonus? Dan moet u wel Mijn VerbouwPremie aanvragen. Via Mijn VerbouwPremie zullen deze werken immers automatisch worden toegevoegd aan uw een bestaande BENO-pass. Op Mijn Fluvius kunt u nagaan of u een BENO-pass heeft.
```

### mvp-technical-ministerial-decree-2026 p-7e3376ce720750c15229d546 (cited by lk-2562eeb2-ccad-4bed-b1b4-3b0f37c586e2, lk-8d665199-220d-43fd-bb11-31e554e87cd8, lk-d88df858-7265-44d8-bf92-d9a2af248217)

```text
9) een verklaring dat de ingediende facturen enkel betrekking hebben op isolatie van een spouwmuur waarin nog geen isolatie aanwezig was;
10) een verklaring dat de ingediende facturen enkel betrekking hebben op isolatie van direct of indirect verwarmde ruimtes;
3° wat betreft de nieuw geplaatste isolatie aan de buitenkant van een buitenmuur, vermeld in artikel 6.4.1/1, §1, eerste lid, 3°, van het Energiebesluit van 19 november 2010:
a) de Rd-waarde van een bestaande isolatielaag en van de afwerkingslaag mag niet mee worden verrekend om aan de minimumeis te komen;
b) de lambdawaarden die gebruikt worden voor de berekening van de Rd-waarde worden bepaald volgens de richtlijnen van ETA (Europese Technische Goedkeuring) of komen voor op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
c) de premie wordt berekend op basis van de buitenmuuroppervlakte die met het nieuw aangekochte isolatiemateriaal werd geïsoleerd en kan nooit het aantal vierkante meter aangekocht isolatiemateriaal overschrijden;
d) alleen isolatie van ruimtes die na het aanbrengen van de isolatie direct of indirect verwarmd zijn, komt in aanmerking;
e) het isoleren van gemeenschappelijke muren, in het geval van een halfopen of gesloten bebouwing, komt niet in aanmerking;
f) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken, vermeld in artikel 3, tweede lid, 7°, van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021, bevatten samen minstens:
1) de datum waarop de werken werden uitgevoerd;
2) de soort, het merk en het type van het isolatiemateriaal;
3) de kostprijs van het materiaal en de plaatsing;
4) het aantal vierkante meter isolatiemateriaal;
5) de dikte van het geplaatste isolatiemateriaal;
6) de Rd-waarde van het geplaatste isolatiemateriaal;
7) een verklaring dat de Rd-waarde van een bestaande isolatielaag en van de afwerkingslaag niet is mee verrekend;
8) een verklaring dat de lambdawaarden die gebruikt werden voor de berekening van de Rd-waarde werden bepaald volgens de richtlijnen van ETA (Europese Technische Goedkeuring) of voorkomen op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
9) een verklaring dat de ingediende facturen enkel betrekking hebben op isolatie van direct of indirect verwarmde ruimtes;
4° wat betreft de nieuw geplaatste isolatie aan de binnenkant van een buitenmuur, vermeld in artikel 6.4.1/1, §1, eerste lid, 4°, van het Energiebesluit van 19 november 2010:
a) de Rd-waarde van een bestaande isolatielaag en van de afwerkingslaag mag niet mee worden verrekend om aan de minimumeis te komen;
```

### mvp-technical-ministerial-decree-2026 p-7d58df3e39354d818e41cebc (cited by lk-2562eeb2-ccad-4bed-b1b4-3b0f37c586e2, lk-8d665199-220d-43fd-bb11-31e554e87cd8, lk-d88df858-7265-44d8-bf92-d9a2af248217)

```text
b) de lambdawaarden die gebruikt worden voor de berekening van de Rd-waarde worden bepaald volgens de richtlijnen van ETA (Europese Technische Goedkeuring) of komen voor op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
c) de premie wordt berekend op basis van de buitenmuuroppervlakte die met het nieuw aangekochte isolatiemateriaal werd geïsoleerd en kan nooit het aantal vierkante meter aangekocht isolatiemateriaal overschrijden;
d) alleen isolatie van ruimtes die na het aanbrengen van de isolatie direct of indirect verwarmd zijn komt in aanmerking;
e) het isoleren van gemeenschappelijke muren, in het geval van een halfopen of gesloten bebouwing, komt niet in aanmerking;
f) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken, vermeld in artikel 3, tweede lid, 7°, van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021, bevatten samen minstens:
1) de datum waarop de werken werden uitgevoerd;
2) de soort, het merk en het type van het isolatiemateriaal;
3) de kostprijs van het materiaal en de plaatsing;
4) het aantal vierkante meter isolatiemateriaal;
5) de dikte van het geplaatste isolatiemateriaal;
6) de Rd-waarde van het geplaatste isolatiemateriaal;
7) een verklaring dat de Rd-waarde van een bestaande isolatielaag en van de afwerkingslaag niet is mee verrekend;
8) een verklaring dat de lambdawaarden die gebruikt werden voor de berekening van de Rd-waarde werden bepaald volgens de richtlijnen van ETA (Europese Technische Goedkeuring) of voorkomen op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
9) een verklaring dat de ingediende facturen enkel betrekking hebben op isolatie van direct of indirect verwarmde ruimtes;
10) een verklaring dat de werkzaamheden werden begeleid door een architect die ingeschreven is in de tabel van de Orde van Architecten en die een controletaak uitoefent op de werkzaamheden alsook het stamnummer van de begeleidende architect dan wel een verklaring dat het plaatsen van de isolatiematerialen werd uitgevoerd door een aannemer waarvan op het ogenblik van de uitvoering minstens de zaakvoerder of een werknemer beschikt over een certificaat van bekwaamheid, als vermeld in artikel 8.5.1, § 1, 8°, van het Energiebesluit van 19 november 2010, alsook het certificeringsnummer van de uitvoerende aannemer, zaakvoerder of werknemer;
5° wat betreft de nieuw geplaatste vloerisolatie op volle grond of nieuw geplaatste isolatie op het plafond van een kelder of een verluchte ruimte onder een verwarmde ruimte, vermeld in artikel 6.4.1/1, §1, eerste lid, 5°, van het Energiebesluit van 19 november 2010:
a) de Rd-waarde van een bestaande isolatielaag en van de afwerkingslaag mag niet mee worden verrekend om aan de minimumeis te komen;
b) de lambdawaarden die gebruikt worden voor de berekening van de Rd-waarde worden bepaald volgens de richtlijnen van ETA (Europese Technische Goedkeuring) of komen voor op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
c) de premie wordt berekend op basis van de vloeroppervlakte of kelderplafondoppervlakte die met het nieuw aangekochte isolatiemateriaal werd geïsoleerd en kan nooit het aantal vierkante meter aangekocht isolatiemateriaal overschrijden;
d) alleen isolatie van ruimtes die na het aanbrengen van de isolatie direct of indirect verwarmd zijn komt in aanmerking;
```

### mvp-technical-ministerial-decree-2026 p-8df5cffd76635044c13ceb83 (cited by lk-2562eeb2-ccad-4bed-b1b4-3b0f37c586e2, lk-8d665199-220d-43fd-bb11-31e554e87cd8, lk-d88df858-7265-44d8-bf92-d9a2af248217)

```text
e) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken, vermeld in artikel 3, tweede lid, 7°, van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021, bevatten samen minstens:
1) de datum waarop de werken werden uitgevoerd;
2) de soort, het merk en het type van het isolatiemateriaal;
3) de kostprijs van het materiaal en de plaatsing;
4) het aantal vierkante meter isolatiemateriaal;
5) de dikte van het geplaatste isolatiemateriaal;
6) de Rd-waarde van het geplaatste isolatiemateriaal;
7) een verklaring dat de Rd-waarde van een bestaande isolatielaag en van de afwerkingslaag niet is mee verrekend;
8) een verklaring dat de lambdawaarden die gebruikt werden voor de berekening van de Rd-waarde werden bepaald volgens de richtlijnen van ETA (Europese Technische Goedkeuring) of voorkomen op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
9) een verklaring dat de ingediende facturen enkel betrekking hebben op isolatie van direct of indirect verwarmde ruimtes;
6° wat betreft de oppervlakte beglazing, vermeld in artikel 6.4.1/1, §1, eerste lid, 6°, van het Energiebesluit van 19 november 2010:
a) de Ug-waarde van de nieuw geplaatste beglazing wordt berekend volgens de norm NBN EN 673 in overeenstemming met de CE-markering;
b) transparante kunststofplaten (polycarbonaat) en lichtkoepels komen eveneens in aanmerking indien voldaan wordt aan de overige eisen, de U-waarde van de nieuwe transparante kunststofplaat (polycarbonaat) en van de nieuwe lichtkoepel worden bepaald respectievelijk volgens de normen NBN EN 16153 en NBN EN 1873, telkens in overeenstemming met de CE-markering;
c) de premie wordt berekend op basis van de nieuw geplaatste oppervlakte beglazing, waarbij de oppervlakte van de raamprofielen niet in rekening wordt gebracht;
d) alleen beglazing in ruimtes die na het plaatsen van de beglazing direct of indirect verwarmd zijn komt in aanmerking;
e) beglazing geplaatst in veranda's komt niet in aanmerking;
f) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken, vermeld in artikel 3, tweede lid, 7°, van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021, bevatten samen minstens:
1) de datum waarop de werken werden uitgevoerd;
2) het merk en het type van de geplaatste beglazing, transparante kunststofplaten (polycarbonaat) of lichtkoepels;
3) de kostprijs van het materiaal en de plaatsing;
```

### mvp-technical-ministerial-decree-2026 p-7663b6b1b853ccb496f6e27b (cited by lk-2562eeb2-ccad-4bed-b1b4-3b0f37c586e2, lk-8d665199-220d-43fd-bb11-31e554e87cd8, lk-d88df858-7265-44d8-bf92-d9a2af248217)

```text
19) een verklaring dat de ingediende facturen enkel betrekking hebben op isolatie van een spouwmuur waarin nog geen isolatie aanwezig was;
20) een verklaring dat de ingediende facturen enkel betrekking hebben op isolatie van direct of indirect verwarmde ruimtes;
3° wat betreft de nieuw geplaatste isolatie aan de buitenkant van een buitenmuur, vermeld in artikel 5.189, §2, 2°, b), van het Besluit Vlaamse Codex Wonen van 2021 juncto artikel 6.4.1/1, §1, eerste lid, 3°, van het Energiebesluit van 19 november 2010:
g) de Rd-waarde van een bestaande isolatielaag en van de afwerkingslaag mag niet mee worden verrekend om aan de minimumeis te komen;
h) de lambdawaarden die gebruikt worden voor de berekening van de Rd-waarde worden bepaald volgens de richtlijnen van ETA (Europese Technische Goedkeuring) of komen voor op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
i) de premie wordt berekend op basis van de buitenmuuroppervlakte die met het nieuw aangekochte isolatiemateriaal werd geïsoleerd en kan nooit het aantal vierkante meter aangekocht isolatiemateriaal overschrijden;
j) alleen isolatie van ruimtes die na het aanbrengen van de isolatie direct of indirect verwarmd zijn, komt in aanmerking;
k) het isoleren van gemeenschappelijke muren, in het geval van een halfopen of gesloten bebouwing, komt niet in aanmerking;
l) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken, vermeld in artikel 3, tweede lid, 7°, van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021, bevatten samen minstens:
1) de datum waarop de werken werden uitgevoerd;
2) de soort, het merk en het type van het isolatiemateriaal;
3) de kostprijs van het materiaal en de plaatsing;
4) het aantal vierkante meter isolatiemateriaal;
5) de dikte van het geplaatste isolatiemateriaal;
6) de Rd-waarde van het geplaatste isolatiemateriaal;
7) een verklaring dat de Rd-waarde van een bestaande isolatielaag en van de afwerkingslaag niet is mee verrekend;
8) een verklaring dat de lambdawaarden die gebruikt werden voor de berekening van de Rd-waarde werden bepaald volgens de richtlijnen van ETA (Europese Technische Goedkeuring) of voorkomen op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
9) een verklaring dat de ingediende facturen enkel betrekking hebben op isolatie van direct of indirect verwarmde ruimtes;
4° wat betreft de nieuw geplaatste isolatie aan de binnenkant van een buitenmuur, vermeld in artikel 5.189, §2, 2°, c), van het Besluit Vlaamse Codex Wonen van 2021 juncto artikel 6.4.1/1, §1, eerste lid, 4°, van het Energiebesluit van 19 november 2010:
g) de Rd-waarde van een bestaande isolatielaag en van de afwerkingslaag mag niet mee worden verrekend om aan de minimumeis te komen;
```

### mvp-technical-ministerial-decree-2026 p-f93bc197723d722760ce2cd6 (cited by lk-2562eeb2-ccad-4bed-b1b4-3b0f37c586e2, lk-8d665199-220d-43fd-bb11-31e554e87cd8, lk-d88df858-7265-44d8-bf92-d9a2af248217)

```text
h) de lambdawaarden die gebruikt worden voor de berekening van de Rd-waarde worden bepaald volgens de richtlijnen van ETA (Europese Technische Goedkeuring) of komen voor op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
i) de premie wordt berekend op basis van de buitenmuuroppervlakte die met het nieuw aangekochte isolatiemateriaal werd geïsoleerd en kan nooit het aantal vierkante meter aangekocht isolatiemateriaal overschrijden;
j) alleen isolatie van ruimtes die na het aanbrengen van de isolatie direct of indirect verwarmd zijn komt in aanmerking;
k) het isoleren van gemeenschappelijke muren, in het geval van een halfopen of gesloten bebouwing, komt niet in aanmerking;
l) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken, vermeld in artikel 3, tweede lid, 7°, van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021, bevatten samen minstens:
11) de datum waarop de werken werden uitgevoerd;
12) de soort, het merk en het type van het isolatiemateriaal;
13) de kostprijs van het materiaal en de plaatsing;
14) het aantal vierkante meter isolatiemateriaal;
15) de dikte van het geplaatste isolatiemateriaal;
16) de Rd-waarde van het geplaatste isolatiemateriaal;
17) een verklaring dat de Rd-waarde van een bestaande isolatielaag en van de afwerkingslaag niet is mee verrekend;
18) een verklaring dat de lambdawaarden die gebruikt werden voor de berekening van de Rd-waarde werden bepaald volgens de richtlijnen van ETA (Europese Technische Goedkeuring) of voorkomen op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
19) een verklaring dat de ingediende facturen enkel betrekking hebben op isolatie van direct of indirect verwarmde ruimtes;
20) een verklaring dat de werkzaamheden werden begeleid door een architect die ingeschreven is in de tabel van de Orde van Architecten en die een controletaak uitoefent op de werkzaamheden alsook het stamnummer van de begeleidende architect dan wel een verklaring dat het plaatsen van de isolatiematerialen werd uitgevoerd door een aannemer waarvan op het ogenblik van de uitvoering minstens de zaakvoerder of een werknemer beschikt over een certificaat van bekwaamheid, als vermeld in artikel 8.5.1, § 1, 8°, van het Energiebesluit van 19 november 2010, alsook het certificeringsnummer van de uitvoerende aannemer, zaakvoerder of werknemer;
5° wat betreft de nieuw geplaatste vloerisolatie op volle grond of nieuw geplaatste isolatie op het plafond van een kelder of een verluchte ruimte onder een verwarmde ruimte, vermeld in artikel 5.189, §2, 4°, a), van het Besluit Vlaamse Codex Wonen 2021 juncto artikel 6.4.1/1, §1, eerste lid, 5°, van het Energiebesluit van 19 november 2010:
f) de Rd-waarde van een bestaande isolatielaag en van de afwerkingslaag mag niet mee worden verrekend om aan de minimumeis te komen;
g) de lambdawaarden die gebruikt worden voor de berekening van de Rd-waarde worden bepaald volgens de richtlijnen van ETA (Europese Technische Goedkeuring) of komen voor op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
h) de premie wordt berekend op basis van de vloeroppervlakte of kelderplafondoppervlakte die met het nieuw aangekochte isolatiemateriaal werd geïsoleerd en kan nooit het aantal vierkante meter aangekocht isolatiemateriaal overschrijden;
i) alleen isolatie van ruimtes die na het aanbrengen van de isolatie direct of indirect verwarmd zijn komt in aanmerking;
```

### mvp-technical-ministerial-decree-2026 p-fddcf9c3f713787d95b6f22f (cited by lk-2562eeb2-ccad-4bed-b1b4-3b0f37c586e2, lk-8d665199-220d-43fd-bb11-31e554e87cd8, lk-d88df858-7265-44d8-bf92-d9a2af248217)

```text
j) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken, vermeld in artikel 3, tweede lid, 7°, van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021, bevatten samen minstens:
10) de datum waarop de werken werden uitgevoerd;
11) de soort, het merk en het type van het isolatiemateriaal;
12) de kostprijs van het materiaal en de plaatsing;
13) het aantal vierkante meter isolatiemateriaal;
14) de dikte van het geplaatste isolatiemateriaal;
15) de Rd-waarde van het geplaatste isolatiemateriaal;
16) een verklaring dat de Rd-waarde van een bestaande isolatielaag en van de afwerkingslaag niet is mee verrekend;
17) een verklaring dat de lambdawaarden die gebruikt werden voor de berekening van de Rd-waarde werden bepaald volgens de richtlijnen van ETA (Europese Technische Goedkeuring) of voorkomen op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
18) een verklaring dat de ingediende facturen enkel betrekking hebben op isolatie van direct of indirect verwarmde ruimtes;
6° wat betreft de oppervlakte beglazing, vermeld in artikel 5.189, §2, 3°, a) en d), van het Besluit Vlaamse Codex Wonen van 2021 juncto artikel 6.4.1/1, §1, eerste lid, 6°, van het Energiebesluit van 19 november 2010:
g) de Ug-waarde van de nieuw geplaatste beglazing wordt berekend volgens de norm NBN EN 673 in overeenstemming met de CE-markering;
h) transparante kunststofplaten (polycarbonaat) en lichtkoepels komen eveneens in aanmerking indien voldaan wordt aan de overige eisen, de U-waarde van de nieuwe transparante kunststofplaat (polycarbonaat) en van de nieuwe lichtkoepel worden bepaald respectievelijk volgens de normen NBN EN 16153 en NBN EN 1873, telkens in overeenstemming met de CE-markering;
i) de premie wordt berekend op basis van de nieuw geplaatste oppervlakte beglazing, waarbij de oppervlakte van de raamprofielen niet in rekening wordt gebracht;
j) alleen beglazing in ruimtes die na het plaatsen van de beglazing direct of indirect verwarmd zijn komt in aanmerking;
k) beglazing geplaatst in veranda's komt niet in aanmerking;
l) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken, vermeld in artikel 3, tweede lid, 7°, van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021, bevatten samen minstens:
11) de datum waarop de werken werden uitgevoerd;
12) het merk en het type van de geplaatste beglazing, transparante kunststofplaten (polycarbonaat) of lichtkoepels;
13) de kostprijs van het materiaal en de plaatsing;
```

### mvp-technical-ministerial-decree-2026 p-323910925b8c4d43a9782584 (cited by lk-2562eeb2-ccad-4bed-b1b4-3b0f37c586e2, lk-8d665199-220d-43fd-bb11-31e554e87cd8, lk-d88df858-7265-44d8-bf92-d9a2af248217)

```text
11) een verklaring dat, als het de isolatie van een zoldervloer betreft, het de vloer van een onverwarmde zolder betreft;
12) een verklaring dat, als het de isolatie van een hellend dak betreft, een dampscherm aanwezig is langs de binnenzijde;
2° wat betreft de nieuw geplaatste spouwmuurisolatie, vermeld in artikel 6.4.1/1, §1, eerste lid, 2°, van het Energiebesluit van 19 november 2010:
a) de spouw heeft een minimale breedte van 50 millimeter;
b) de volledige spouwbreedte moet worden opgevuld met het isolatiemateriaal;
c) de lambdawaarde van het gebruikte isolatiemateriaal mag hoogstens 0,065 W/m.K bedragen;
d) de lambdawaarden die gebruikt worden voor de berekening van de Rd-waarde worden bepaald volgens de richtlijnen van ETA (Europese Technische Goedkeuring) of komen voor op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
e) alleen isolatie van spouwmuren waarin nog geen isolatie aanwezig was, komt in aanmerking;
f) alleen isolatie van ruimtes die na het aanbrengen van de isolatie direct of indirect verwarmd zijn komt in aanmerking;
g) het isoleren van gemeenschappelijke muren, in het geval van een halfopen of gesloten bebouwing, komt niet in aanmerking;
h) de gebruikte materialen, plaatsingstechnieken en plaatsers moeten volledig voldoen aan de STS, vermeld in artikel 1, 1°, van het koninklijk besluit van 1 februari 2018 betreffende de statuten en de procedure voor de vaststelling van de Technische Specificaties. Punt 5.5 van de STS71-1 is daarbij niet van toepassing;
i) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken, vermeld in artikel 3, tweede lid, 7°, van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021, bevatten samen minstens:
1) de datum waarop de werken werden uitgevoerd;
2) de soort, het merk en het type van het isolatiemateriaal;
3) de kostprijs van het materiaal en de plaatsing;
4) het aantal opgevulde vierkante meter;
5) de dikte van het gebruikte isolatiemateriaal;
6) de lambdawaarde van het gebruikte isolatiemateriaal;
7) een verklaring dat de lambdawaarden bepaald worden volgens de richtlijnen van ETA (Europese Technische Goedkeuring) of voorkomen op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
8) een verklaring van overeenkomstigheid waaruit blijkt dat is voldaan aan de STS, vermeld in 2°, h);
```

### mvp-technical-ministerial-decree-2026 p-cd8986e39e69cf8f96d9bad2 (cited by lk-2562eeb2-ccad-4bed-b1b4-3b0f37c586e2, lk-8d665199-220d-43fd-bb11-31e554e87cd8)

```text
4) het aantal vierkante meter geplaatste beglazing, transparante kunststofplaten (polycarbonaat) of lichtkoepels;
5) de Ug-waarde van het geplaatste glas, dan wel de U-waarde van de nieuwe transparante kunststofplaat (polycarbonaat) en van de nieuwe lichtkoepel;
6) in voorkomend geval: het type beglazing dat werd vervangen;
7) een verklaring dat het glas niet werd geplaatst in een veranda;
8) een verklaring dat de Ug-waarde van het geplaatste glas berekend werd volgens NBN EN 673 in overeenstemming met de CE-markering dan wel een verklaring dat de U-waarde van de nieuwe transparante kunststofplaat (polycarbonaat) en van de nieuwe lichtkoepel, bepaald werd respectievelijk volgens de normen NBN EN 16153 en NBN EN 1873, telkens in overeenstemming met de CE-markering;
9) een verklaring dat de ingediende facturen enkel betrekking hebben op het plaatsen van beglazing in direct of indirect verwarmde ruimtes;
10) een gedateerde foto van het geplaatste glas, waarbij ook het gebouw waarin het glas werd aangebracht duidelijk in beeld wordt gebracht;
7° wat betreft de asbestverwijdering, vermeld in artikel 6.4.1/1, §1, vijfde en zesde lid van het Energiebesluit van 19 november 2010:
a) de persoon die het asbest verwijdert beschikt over een geldig attest eenvoudige handelingen conform de bepalingen in de Codex over het welzijn op het werk op het moment van uitvoering van de werken;
b) de asbestverwijdering gebeurt volgens de code van goede praktijk van OVAM `Veilig werken met asbestdaken en -gevels' of de aannemer is lid van het `Asbestcharter voor dakaannemers';
c) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken, vermeld in artikel 3, tweede lid, 7°, van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021, bevatten samen minstens:
1) Indien op grond van artikel 30bis van de wet van 27 juni 1969 betreffende de maatschappelijke zekerheid der arbeiders een aangifte van de asbestverwijderingswerken vereist is: het aangiftenummer van de aangifte van werken 30bis bij de Rijksdienst Sociale Zekerheid waarin de asbestverwijderingswerken correct zijn gemeld;
2) Indien er geen aangifte van werken op grond van artikel 30bis van de wet van 27 juni 1969 betreffende de maatschappelijke zekerheid der arbeiders vereist is: de datum van melding van de uitvoering van asbestverwijdering bij de FOD werkgelegenheid, Arbeid en Sociaal Overleg, conform de bepalingen in de Codex over het welzijn op het werk;
3) de asbesthoudende dak- of onderdakoppervlakte in vierkante meter per type asbesthoudend materiaal (asbestcement onderdak, dakleien, golfplaten) dat werd verwijderd;
4) de kostprijs van de asbestverwijdering;
5) een verklaring dat het asbest werd verwijderd van het dak dan wel het onderdak;
6) een verklaring dat de persoon die de asbestverwijdering uitvoerde, beschikt over een geldig attest eenvoudige handelingen conform de bepalingen in de Codex over het welzijn op het werk op het moment van uitvoering van de werken;
7) een verklaring dat de uitvoerende werknemers of de zelfstandig aannemer het asbest verwijderde volgens de code van goede praktijk van OVAM `Veilig werken met asbestdaken en -gevels' ofwel de vermelding dat de aannemer lid is van het `Asbestcharter voor dakaannemers'.
```

### mvp-technical-ministerial-decree-2026 p-ea710ca3a7ed2eac07b4f4c3 (context by lk-2562eeb2-ccad-4bed-b1b4-3b0f37c586e2, lk-8d665199-220d-43fd-bb11-31e554e87cd8)

```text
De ventilatievoorzieningen, vermeld in artikel 6.4.1/1/4, §2, zesde lid van het Energiebesluit van 19 november 2010, moeten voldoen aan de minimale ventilatievoorzieningen bepaald in deel IX.2 van bijlage 18/4 bij het ministerieel besluit van 28 december 2018 houdende algemene bepalingen inzake de energieprestatieregelgeving, energieprestatiecertificaten en de certificering van aannemers en installateurs en zoals blijkt uit het energieprestatiecertificaat residentiële gebouwen.
```

### mvp-technical-ministerial-decree-2026 p-c513345c6251cedab046f276 (context by lk-2562eeb2-ccad-4bed-b1b4-3b0f37c586e2, lk-8d665199-220d-43fd-bb11-31e554e87cd8)

```text
Het Vlaams Energie en Klimaatagentschap kan richtlijnen bepalen betreffende de interpretatie van de in dit besluit vervatte technische vereisten waaraan de werkzaamheden, producten en installaties, vermeld in artikel 6.4.1/1/1, artikel 6.4.1/1/4 en artikel 6.4.1/2, §2 van het Energiebesluit van 19 november 2010, of de uitvoerders respectievelijk plaatsers van deze werkzaamheden, producten en installaties moeten voldoen om in aanmerking te komen voor de premies.
```

### mvp-technical-ministerial-decree-2026 p-c74da19f7d08e35c0cc05983 (cited by lk-2562eeb2-ccad-4bed-b1b4-3b0f37c586e2, lk-8d665199-220d-43fd-bb11-31e554e87cd8, lk-d88df858-7265-44d8-bf92-d9a2af248217)

```text
De nadere regels en technische vereisten, vermeld in artikel 5.189, §2, zesde lid, van het Besluit Vlaamse Codex Wonen van 2021, zijn de volgende:
1° wat betreft de nieuw geplaatste dak- of zoldervloerisolatie, vermeld in artikel 5.189, §2, 1°, a), van het Besluit Vlaamse Codex Wonen van 2021 juncto artikel 6.4.1/1, §1, eerste lid, 1°, van het Energiebesluit van 19 november 2010:
i) de Rd-waarde van een bestaande isolatielaag en van de afwerkingslaag mag niet mee worden verrekend om aan de minimumeis te komen;
j) de lambdawaarden die gebruikt worden voor de berekening van de Rd-waarde worden bepaald volgens de richtlijnen van ETA (Europese Technische Goedkeuring) of komen voor op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
k) de premie wordt berekend op basis van de dak- of zoldervloeroppervlakte die met het nieuw aangekochte isolatiemateriaal werd geïsoleerd en kan nooit het aantal vierkante meter aangekocht isolatiemateriaal overschrijden;
l) alleen isolatie van ruimtes die na het aanbrengen van de isolatie direct of indirect verwarmd zijn komt in aanmerking;
m) de premie is geldig voor ofwel dakisolatie ofwel zoldervloerisolatie binnen hetzelfde beschermd volume, niet voor beide;
n) zoldervloerisolatie wordt alleen als dakisolatie beschouwd wanneer het de vloer van een onverwarmde zolder betreft;
o) als het de isolatie van een hellend dak betreft, moet ook een dampscherm aanwezig zijn langs de binnenzijde van het gebouw;
p) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken, vermeld in artikel 3, tweede lid, 7°, van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021, bevatten samen minstens:
1) de datum waarop de werken werden uitgevoerd;
2) de soort, het merk en het type van het isolatiemateriaal;
3) de kostprijs van het materiaal en de plaatsing;
4) het aantal vierkante meter isolatiemateriaal;
5) de dikte van het geplaatste isolatiemateriaal;
6) de Rd-waarde van het geplaatste isolatiemateriaal;
7) de vermelding of de isolatie werd aangebracht in het dak dan wel op de zoldervloer;
8) een verklaring dat de Rd-waarde van een bestaande isolatielaag en van de afwerkingslaag niet is mee verrekend;
9) een verklaring dat de lambdawaarden die gebruikt werden voor de berekening van de Rd-waarde werden bepaald volgens de richtlijnen van ETA (Europese Technische Goedkeuring) of voorkomen op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
10) een verklaring dat de ingediende facturen enkel betrekking hebben op isolatie van direct of indirect verwarmde ruimtes;
```

### mvp-technical-ministerial-decree-2026 p-45779266db614dbeccc59c88 (cited by lk-2562eeb2-ccad-4bed-b1b4-3b0f37c586e2, lk-8d665199-220d-43fd-bb11-31e554e87cd8, lk-d88df858-7265-44d8-bf92-d9a2af248217)

```text
11) een verklaring dat, als het de isolatie van een zoldervloer betreft, het de vloer van een onverwarmde zolder betreft;
12) een verklaring dat, als het de isolatie van een hellend dak betreft, een dampscherm aanwezig is langs de binnenzijde;
2° wat betreft de nieuw geplaatste spouwmuurisolatie, vermeld in artikel 5.189, §2, 2°, a), van het Besluit Vlaamse Codex Wonen van 2021 juncto artikel 6.4.1/1, §1, eerste lid, 2°, van het Energiebesluit van 19 november 2010:
j) de spouw heeft een minimale breedte van 50 millimeter;
k) de volledige spouwbreedte moet worden opgevuld met het isolatiemateriaal;
l) de lambdawaarde van het gebruikte isolatiemateriaal mag hoogstens 0,065 W/m.K bedragen;
m) de lambdawaarden die gebruikt worden voor de berekening van de Rd-waarde worden bepaald volgens de richtlijnen van ETA (Europese Technische Goedkeuring) of komen voor op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
n) alleen isolatie van spouwmuren waarin nog geen isolatie aanwezig was, komt in aanmerking;
o) alleen isolatie van ruimtes die na het aanbrengen van de isolatie direct of indirect verwarmd zijn komt in aanmerking;
p) het isoleren van gemeenschappelijke muren, in het geval van een halfopen of gesloten bebouwing, komt niet in aanmerking;
q) de gebruikte materialen, plaatsingstechnieken en plaatsers moeten volledig voldoen aan de STS, vermeld in artikel 1, 1°, van het koninklijk besluit van 1 februari 2018 betreffende de statuten en de procedure voor de vaststelling van de Technische Specificaties. Punt 5.5 van de STS71-1 is daarbij niet van toepassing;
r) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken, vermeld in artikel 3, tweede lid, 7°, van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021, bevatten samen minstens:
11) de datum waarop de werken werden uitgevoerd;
12) de soort, het merk en het type van het isolatiemateriaal;
13) de kostprijs van het materiaal en de plaatsing;
14) het aantal opgevulde vierkante meter;
15) de dikte van het gebruikte isolatiemateriaal;
16) de lambdawaarde van het gebruikte isolatiemateriaal;
17) een verklaring dat de lambdawaarden bepaald worden volgens de richtlijnen van ETA (Europese Technische Goedkeuring) of voorkomen op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
18) een verklaring van overeenkomstigheid waaruit blijkt dat is voldaan aan de STS, vermeld in 2°, h);
```

### mvp-technical-ministerial-decree-2026 p-513ce14a605cc44ec0284e2d (cited by lk-2562eeb2-ccad-4bed-b1b4-3b0f37c586e2, lk-8751857c-1324-44b2-ab4f-0d3d19aea378, lk-8d665199-220d-43fd-bb11-31e554e87cd8)

```text
14) het aantal vierkante meter geplaatste beglazing, transparante kunststofplaten (polycarbonaat) of lichtkoepels;
15) de Ug-waarde van het geplaatste glas, dan wel de U-waarde van de nieuwe transparante kunststofplaat (polycarbonaat) en van de nieuwe lichtkoepel;
16) in voorkomend geval: het type beglazing dat werd vervangen;
17) een verklaring dat het glas niet werd geplaatst in een veranda;
18) een verklaring dat de Ug-waarde van het geplaatste glas berekend werd volgens NBN EN 673 in overeenstemming met de CE-markering dan wel een verklaring dat de U-waarde van de nieuwe transparante kunststofplaat (polycarbonaat) en van de nieuwe lichtkoepel, bepaald werd respectievelijk volgens de normen NBN EN 16153 en NBN EN 1873, telkens in overeenstemming met de CE-markering;
19) een verklaring dat de ingediende facturen enkel betrekking hebben op het plaatsen van beglazing in direct of indirect verwarmde ruimtes;
20) een gedateerde foto van het geplaatste glas, waarbij ook het gebouw waarin het glas werd aangebracht duidelijk in beeld wordt gebracht;
7° wat betreft de asbestverwijdering, vermeld in artikel 5.189, §2, 1°, c), en 2°, e), van het Besluit Vlaamse Codex Wonen van 2021 juncto artikel 6.4.1/6/1, tweede lid van het Energiebesluit van 19 november 2010:
d) de persoon die het asbest verwijdert beschikt over een geldig attest eenvoudige handelingen conform de bepalingen in de Codex over het welzijn op het werk op het moment van uitvoering van de werken;
e) de asbestverwijdering gebeurt volgens de code van goede praktijk van OVAM `Veilig werken met asbestdaken en -gevels' of de aannemer is lid van het `Asbestcharter voor dakaannemers';
f) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken, vermeld in artikel 3, tweede lid, 7°, van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021, bevatten samen minstens:
1) Indien op grond van artikel 30bis van de wet van 27 juni 1969 betreffende de maatschappelijke zekerheid der arbeiders een aangifte van de asbestverwijderingswerken vereist is: het aangiftenummer van de aangifte van werken 30bis bij de Rijksdienst Sociale Zekerheid waarin de asbestverwijderingswerken correct zijn gemeld;
2) Indien er geen aangifte van werken op grond van artikel 30bis van de wet van 27 juni 1969 betreffende de maatschappelijke zekerheid der arbeiders vereist is: de datum van melding van de uitvoering van asbestverwijdering bij de FOD werkgelegenheid, Arbeid en Sociaal Overleg, conform de bepalingen in de Codex over het welzijn op het werk;
3) de asbesthoudende dak- of onderdakoppervlakte in vierkante meter per type asbesthoudend materiaal (asbestcement onderdak, dakleien, golfplaten) dat werd verwijderd;
4) de kostprijs van de asbestverwijdering;
5) een verklaring dat het asbest werd verwijderd van het dak dan wel het onderdak;
6) een verklaring dat de persoon die de asbestverwijdering uitvoerde, beschikt over een geldig attest eenvoudige handelingen conform de bepalingen in de Codex over het welzijn op het werk op het moment van uitvoering van de werken;
7) een verklaring dat de uitvoerende werknemers of de zelfstandig aannemer het asbest verwijderde volgens de code van goede praktijk van OVAM `Veilig werken met asbestdaken en -gevels' ofwel de vermelding dat de aannemer lid is van het `Asbestcharter voor dakaannemers'.
```

### mvp-technical-ministerial-decree-2026 p-5a4c2e1b8e259c7b110d8d88 (cited by lk-2562eeb2-ccad-4bed-b1b4-3b0f37c586e2, lk-8751857c-1324-44b2-ab4f-0d3d19aea378, lk-8d665199-220d-43fd-bb11-31e554e87cd8, lk-d88df858-7265-44d8-bf92-d9a2af248217)

```text
Het ministerieel besluit van 26 juni 2025 tot vaststelling van de nadere regels en technische vereisten, vermeld in artikels 6.4.1/1, 6.4.1/1/1, 6.4.1/5, 6.4.1/1/4 en 6.4.1/5/1 van het Energiebesluit van 19 november 2010 wordt opgeheven.
```

### flemish-single-desk-premiums-decree-2022-02-04 p-37b28655a808fcbd443e7d0f (context by lk-2562eeb2-ccad-4bed-b1b4-3b0f37c586e2, lk-8d665199-220d-43fd-bb11-31e554e87cd8)

```text
Art. 2.Het intern verzelfstandigd agentschap zonder rechtspersoonlijkheid [1 Wonen in Vlaanderen dat is opgericht bij het besluit van de Vlaamse Regering van 16 december 2005 tot oprichting van het intern verzelfstandigd agentschap zonder rechtspersoonlijkheid Wonen in Vlaanderen]1, hierna agentschap genoemd, wordt conform artikel 12.6.1, § 2, eerste lid van het Energiedecreet en artikel 5.75/1, § 2 van de Vlaamse Codex Wonen van 2021, belast met de behandeling en verwerking van de aanvragen, vermeld in artikel 1, in het kader van het unieke loket.
[2 Het intern verzelfstandigd agentschap zonder rechtspersoonlijkheid Vlaams Energie- en Klimaatagentschap, dat is opgericht bij titel II van het Energiebesluit van 19 november 2010, hierna het VEKA genoemd, wordt conform artikel 12.6.1, § 2, eerste lid van het Energiedecreet van 8 mei 2009 en artikel 5.75/1, § 2 van de Vlaamse Codex Wonen van 2021, belast met de behandeling en verwerking van de aanvragen, vermeld in artikel 1, in het kader van het unieke loket.]2
De elektriciteitsdistributienetbeheerders of hun werkmaatschappij staan mee in voor de behandeling en de verwerking van de aanvragen, vermeld in artikel 1, in het kader van het unieke loket.
De elektriciteitsdistributienetbeheerders of hun werkmaatschappij staan in voor de uitbetaling van de tegemoetkomingen en de premies, vermeld in artikel 1, in het kader van het unieke loket.
De elektriciteitsdistributienetbeheerders of hun werkmaatschappij vorderen de onterecht uitbetaalde tegemoetkomingen en premies, vermeld in artikel 1, terug.
Als uitgekeerde tegemoetkomingen of premies worden teruggevorderd, gelden de volgende specifieke regelingen:
1° de teruggevorderde tegemoetkomingen waarvoor een vergoeding is toegekend conform artikel 5.192 van het Besluit Vlaamse Codex Wonen van 2021, worden met toepassing van artikel 5.2 van de Vlaamse Codex Wonen van 2021 toegewezen aan het Fonds voor de Huisvesting;
2° de teruggevorderde premies waarvoor een vergoeding is toegekend conform artikel 6.4.1/12 van het Energiebesluit van 19 november 2010, worden met toepassing van artikel 3.2.1, § 2, 2° van het Energiedecreet van 8 mei 2009 toegewezen aan het Energiefonds;
3° de teruggevorderde premies of tegemoetkomingen waarvoor geen vergoeding is toegekend conform punt 1° of 2°, worden toegewezen aan de elektriciteitsdistributienetbeheerder die is aangewezen voor het geografisch gebied waar het gebouw waarvoor de teruggevorderde premie of tegemoetkoming is uitgekeerd, ligt.
Als er voor een premie of tegemoetkoming een samenloop is tussen meerdere vergoedingen als vermeld in artikel 5.192 van het Besluit Vlaamse Codex Wonen van 2021 en artikel 6.4.1/12 van het Energiebesluit van 19 november 2010, wordt de teruggevorderde premie of tegemoetkoming, in afwijking van het vijfde lid, naar verhouding toegewezen aan het Fonds voor de Huisvesting, het Energiefonds, en de elektriciteitsdistributienetbeheerder, overeenkomstig het aandeel in de financiering ervan.
Het intern verzelfstandigd agentschap zonder rechtspersoonlijkheid Vlaams Energie- en Klimaatagentschap, dat is opgericht bij het besluit van de Vlaamse regering van 19 november 2010, [2 ...]2 genoemd, wordt, conform artikel 13.1.1 van het Energiedecreet, belast met de controle op de taken uitgevoerd door de elektriciteitsdistributienetbeheerders of hun werkmaatschappij.
De verdeling van de taken, vermeld in dit artikel, tussen het agentschap en de elektriciteitsdistributienetbeheerders of hun werkmaatschappij en het VEKA, binnen het unieke loket, wordt verder gedetailleerd vastgelegd in een samenwerkingsovereenkomst.
----------
(1)<BVR 2023-12-08/12, art. 33, 004; Inwerkingtreding : 08-01-2024>
(2)<BVR 2024-05-03/42, art. 104, 008; Inwerkingtreding : 05-07-2024>
Afdeling 2. - Procedure voor aanvragen ingediend via het unieke loket
```

### flemish-single-desk-premiums-decree-2022-02-04 p-ac52bfad5e28fefa8e518381 (cited by lk-2562eeb2-ccad-4bed-b1b4-3b0f37c586e2, lk-8d665199-220d-43fd-bb11-31e554e87cd8)

```text
Art. 3.De aanvragen, vermeld in artikel 1, kunnen bij het unieke loket worden ingediend vanaf [1 1 september 2025]1. Hiervoor stelt het unieke loket een elektronisch formulier ter beschikking.
De aanvragen, vermeld in artikel 1, bevatten:
1° het digitaal ondertekende en volledig ingevulde aanvraagformulier;
2° een gedetailleerde opsomming van de uitgevoerde werkzaamheden;
3° een kopie van de facturen die betrekking hebben op de in aanmerking komende investeringskosten;
4° een attest van de aannemer over de uitgevoerde werkzaamheden;
5° het huurcontract met een woonmaatschappij, vermeld in artikel 4.36 van de Vlaamse Codex Wonen van 2021, als de verhuurder, vermeld in artikel 5.186, eerste lid, 8° van het Besluit Vlaamse Codex Wonen van 2021, de aanvraag indient;
6° in voorkomend geval, het attest, vermeld in artikel 5.189, § 2, eerste lid, 6°, a) van het Besluit Vlaamse Codex Wonen van 2021;
7° alle bewijsstukken die opgelegd zijn door de Vlaamse minister, bevoegd voor de energie, en de Vlaamse minister, bevoegd voor het woonbeleid;
8° in voorkomend geval, de meest recente attesten van de werkgever, die de noodzakelijke gegevens bevatten op basis waarvan het belastbaar inkomen en de van belasting vrijgestelde beroepsinkomsten uit het buitenland of verworven bij een Europese of internationale instelling kunnen worden vastgesteld, als de aanvrager een ambtenaar van de Europese Unie of een andere internationale organisatie is;
9° in voorkomend geval, het meest recente buitenlandse aanslagbiljet waaruit het belastbaar inkomen en de van belasting vrijgestelde beroepsinkomsten kunnen worden vastgesteld, als de aanvrager in het buitenland werkt.
De aanvrager legt op eenvoudig verzoek van het unieke loket een kopie van de goedgekeurde plannen en de stedenbouwkundige vergunning, die dateren van voor de aanvang van de werkzaamheden, voor aan het unieke loket.
De aanvrager legt op eenvoudig verzoek van het unieke loket de originelen van de documenten, vermeld in het eerste lid, punt 3° tot en met 9°, voor.
De aanvrager legt op eenvoudig verzoek van het unieke loket aanvullende bewijsstukken voor om de uitvoering van de werkzaamheden te staven en de voorwaarden van de tegemoetkoming na te gaan.
Het elektronisch formulier, vermeld in het eerste lid, alsook iedere wijziging aan het elektronisch formulier en in voorkomend geval de bijbehorende attesten die moeten worden gebruikt om de premies en de tegemoetkomingen, vermeld in artikel 1, te verkrijgen, worden ter goedkeuring voorgelegd aan het agentschap en het VEKA.
----------
(1)<BVR 2025-05-23/10, art. 34, 009; Inwerkingtreding : 01-07-2025>
```

### flemish-single-desk-premiums-decree-2022-02-04 p-9d167620e95f83a986da6e62 (context by lk-2562eeb2-ccad-4bed-b1b4-3b0f37c586e2, lk-8d665199-220d-43fd-bb11-31e554e87cd8)

```text
Art. 4.§ 1. Het unieke loket bezorgt de aanvrager binnen een maand na de ontvangst van de aanvraag een ontvangstmelding met een elektronisch bericht of per brief, als de aanvrager daar expliciet om verzoekt, met vermelding van het verdere verloop van de procedure.
§ 2. Binnen [1 zes]1 maanden na de aanvraagdatum wordt het overzicht van de elementen die nuttig zijn voor de berekening van de tegemoetkoming of de premie, vermeld in artikel 1, desgevallend aangevuld met het overzicht van de facturen die in aanmerking worden genomen, of de beslissing tot weigering van de tegemoetkoming of de premie, vermeld in artikel 1, bezorgd aan de aanvrager via het unieke loket met een elektronisch bericht of per brief, als de aanvrager daar expliciet om vraagt.
§ 3. Als de aanvrager het niet eens is met het overzicht, vermeld in paragraaf 2, kan die binnen een maand na de ontvangst ervan met een elektronisch formulier dat door het unieke loket ter beschikking wordt gesteld, beroep instellen. Binnen drie maanden nadat de aanvrager het beroep heeft ingediend, wordt de beslissing in beroep overgemaakt aan de aanvrager via het unieke loket met een elektronisch bericht of per brief, als de aanvrager daar expliciet om vraagt. De beslissing bevat een verwijzing naar de bevoegde instantie bij betwisting.
De aanvrager kan een beslissing tot weigering van de tegemoetkoming of de premie, vermeld in artikel 1, betwisten door binnen een maand na de ontvangst ervan beroep in te stellen bij het unieke loket, met een elektronisch formulier dat door het unieke loket ter beschikking wordt gesteld. Binnen drie maanden nadat de aanvrager het beroep heeft ingediend, wordt de weigering bevestigd, of worden de aangepaste berekeningselementen aan de aanvrager bezorgd via het unieke loket met een elektronisch bericht of per brief, als de aanvrager daar expliciet om vraagt. De beslissing bevat een verwijzing naar de bevoegde instantie bij betwisting.
Als de aanvrager binnen [1 zes]1 maanden na de aanvraagdatum noch een beslissing tot weigering, noch het overzicht, vermeld in paragraaf 2, heeft ontvangen, kan de aanvrager binnen een maand, na deze termijn van [1 zes]1 maanden beroep aantekenen bij het unieke loket tegen het stilzitten met een elektronisch formulier dat door het unieke loket ter beschikking wordt gesteld. Binnen drie maanden nadat de aanvrager het beroep heeft ingediend, wordt de aanvraag geweigerd, of worden de berekeningselementen aan de aanvrager bezorgd. De beslissing bevat een verwijzing naar de bevoegde instantie bij betwisting.
§ 4. Het unieke loket bezorgt de definitieve beslissing tot het verlenen van de tegemoetkoming aan de aanvrager met een elektronisch bericht of per brief, als de aanvrager daar expliciet om verzoekt, en betaalt de tegemoetkoming uit binnen [1 tien]1 maanden na de aanvraagdatum. De tegemoetkoming wordt uitbetaald aan de aanvrager.
De aanvrager houdt de betalingsbewijzen gedurende twee jaar na de uitbetaling van de tegemoetkomingen ter beschikking van het unieke loket en legt ze onmiddellijk voor op eenvoudig verzoek van het unieke loket.
§ 5. [1 ...]1.
----------
(1)<BVR 2025-05-23/10, art. 35, 009; Inwerkingtreding : 01-07-2025>
```

### mvp-technical-ministerial-decree-2026 p-785b981678b3fbf508619d1c (cited by lk-2562eeb2-ccad-4bed-b1b4-3b0f37c586e2, lk-8751857c-1324-44b2-ab4f-0d3d19aea378, lk-8d665199-220d-43fd-bb11-31e554e87cd8, lk-d88df858-7265-44d8-bf92-d9a2af248217)

```text
De bepalingen van het ministerieel besluit van 26 juni 2025 tot vaststelling van de nadere regels en technische vereisten, vermeld in artikels 6.4.1/1, 6.4.1/1/1, 6.4.1/5, 6.4.1/1/4 en 6.4.1/5/1 van het Energiebesluit van 19 november 2010 blijven van toepassing op de premie-aanvragen die zijn aangevraagd voor 1 maart 2026.
```

### mvp-technical-ministerial-decree-2026 p-2c44e5eada698716c7a4b1b3 (cited by lk-2562eeb2-ccad-4bed-b1b4-3b0f37c586e2, lk-8751857c-1324-44b2-ab4f-0d3d19aea378, lk-8d665199-220d-43fd-bb11-31e554e87cd8, lk-d88df858-7265-44d8-bf92-d9a2af248217)

```text
Dit besluit treedt in werking op 1 maart 2026.
```

### mvp-technical-ministerial-decree-2026 p-ecff76706f78f9991acda914 (context by lk-2562eeb2-ccad-4bed-b1b4-3b0f37c586e2, lk-8d665199-220d-43fd-bb11-31e554e87cd8, lk-d88df858-7265-44d8-bf92-d9a2af248217)

```text
Minimale energie-efficiëntie eisen voor wat betreft de warmtepompen, vermeld in artikel 6.4.1/1/1, eerste lid, 2° tot en met 4°, van het Energiebesluit van 19 november 2010
Definities:
- Verordening (EU) Nr. 811/2013: de Gedelegeerde Verordening (EU) Nr. 811/2013 van de Commissie van 18 februari 2013 ter aanvulling van Richtlijn 2010/30/EU van het Europees Parlement en de Raad wat de energie-etikettering van ruimteverwarmingstoestellen, combinatieverwarmingstoestellen, pakketten van ruimteverwarmingstoestellen, temperatuurregelaars en zonne-energie-installaties en pakketten van combinatieverwarmingstoestellen, temperatuurregelaars en zonne-energie-installaties betreft;
- Verordening (EU) Nr. 626/2011: de Gedelegeerde Verordening (EU) van de Commissie nr. 626/2011 van 4 mei 2011 houdende aanvulling van Richtlijn 2010/30/EU van het Europees Parlement en de Raad met betrekking tot de energie-etikettering van airconditioners;
- Het Europees productlabel voor geothermische warmtepompen en lucht/water warmtepompen, vermeld in artikel 6.4.1/1/1, eerste lid, 2° tot en met 4°, van het Energiebesluit:
* Voor ruimteverwarmingstoestellen: het etiket dat in overeenstemming met punt 1 van bijlage III van de Verordening (EU) Nr. 811/2013 verstrekt wordt voor elk ruimteverwarmingstoestel, overeenkomstig de seizoensgebonden energie-efficiëntieklassen voor ruimteverwarming die in punt 1 van bijlage II van de Verordening (EU) Nr. 811/2013 zijn vastgesteld;
* Voor combinatieverwarmingstoestellen: het etiket dat in overeenstemming met punt 2 van bijlage III van de Verordening (EU) Nr. 811/2013 verstrekt wordt voor elk combinatieverwarmingstoestel, overeenkomstig de seizoensgebonden energie-efficiëntieklassen voor ruimteverwarming en de energie-efficiëntieklassen voor waterverwarming die in de punten 1 en 2 van bijlage II van de Verordening (EU) Nr. 811/2013 zijn vastgesteld;
- Het Europees productlabel voor lucht/lucht warmtepompen, vermeld in artikel 6.4.1/1/1, eerste lid, 2° tot en met 4°, van het Energiebesluit: het etiket dat in overeenstemming met bijlage III van de Verordening (EU) Nr. 626/2011 verstrekt wordt, overeenkomstig de energie-efficiëntieklassen als beschreven in bijlage II van de Verordening (EU) Nr. 626/2011 en die in bijlage VII van de Verordening (EU) Nr. 626/2011 zijn vastgesteld
- Het Europees pakketlabel voor hybride lucht/water warmtepompen, vermeld in artikel 6.4.1/1/1, eerste lid, 2° tot en met 4°, van het Energiebesluit:
* Voor pakketten van ruimteverwarmingstoestellen, warmteregelaars en zonne-energie-installaties: enerzijds het etiket dat in overeenstemming is met punt 3 van bijlage III van de Verordening (EU) nr. 811/2013 verstrekt wordt voor elk pakket van ruimteverwarmingstoestel, temperatuurregelaar en zonne-energie-installatie, overeenkomstig de seizoensgebonden energie-efficiëntieklassen voor ruimteverwarming die in punt 1 van bijlage II van de Verordening (EU) nr. 811/2013 zijn vastgesteld, en anderzijds de productkaart die voor elk pakket van ruimteverwarmingstoestel, temperatuurregelaar en zonne-energie-installatie, zoals vastgesteld in punt 5 van bijlage IV van de Verordening (EU) nr. 811/2013, wordt verstrekt, met daarop vermeld de seizoensgebonden energie-efficiëntie van ruimteverwarming door het pakket.
* Voor pakketten van combinatieverwarmingstoestellen, temperatuurregelaars en zonne-energieinstallaties: enerzijds het etiket dat in overeenstemming is met punt 4 van bijlage III van de Verordening (EU) nr. 811/2013 verstrekt wordt voor elk pakket van combinatieverwarmingstoestellen, temperatuurregelaar en zonne-energie-installatie overeenkomstig de seizoensgebonden energie-efficiëntieklassen voor ruimteverwarming die in punt 1 en punt 2 van bijlage II van de Verordening (EU) nr. 811/2013 zijn vastgesteld, en anderzijds de productkaart die voor elk pakket van combinatieverwarmingstoestel, temperatuurregelaar en zonne-energie-installatie, zoals vastgesteld in punt 6 van bijlage IV van de Verordening (EU) nr. 811/2013, wordt verstrekt, met daarop vermeld de seizoensgebonden energie-efficiëntie van ruimteverwarming door het pakket;
- Verordening (EU) Nr. 813/2013: de Gedelegeerde Verordening (EU) van de commissie nr. 813/2013 van 2 augustus 2013 tot uitvoering van Richtlijn 2009/125/EG van het Europees Parlement en de Raad wat eisen inzake ecologisch ontwerp voor ruimteverwarmingstoestellen en combinatieverwarmingstoestellen betreft;
- Verordening (EU) Nr. 2016/2281: de Gedelegeerde Verordening (EU) van de Commissie nr. 2016/2281 van 30 november 2016 tot uitvoering van Richtlijn 2009/125/EG van het Europees Parlement en de Raad betreffende de totstandbrenging van een kader voor het vaststellen van eisen inzake ecologisch ontwerp voor energiegerelateerde producten, wat betreft eisen inzake ecologisch ontwerp voor luchtverwarmingsproducten, koelproducten, hogetemperatuurproces-chillers en ventilatorluchtkoelers;
- De Europese productfiche voor geothermische en lucht/water warmtepompen: de productfiche die in overeenstemming met tabel 2 van bijlage II van de Verordening (EU) Nr. 813/2013 verstrekt wordt voor ruimteverwarmingstoestellen met warmtepomp en combinatieverwarmingstoestellen met warmtepomp;
- De Europese productfiche voor lucht/lucht warmtepompen: de productfiche die in overeenstemming met tabel 14 van bijlage II van de Verordening (EU) Nr. 2016/2281 verstrekt wordt voor lucht/lucht warmtepompen.
Tabel
Minimaal Europees productlabel voor
ruimteverwarming, minimale seizoensgebonden energie-efficiëntie of minimale Europese pakketlabeleis
Type warmtepomp <= 12 kW > 12kW & <= 70 kW > 70 kW
1.Geothermisch A++ A++ 150% <= Ns*
```

### flemish-energy-premiums-ministerial-decree-2022-05-20 p-e184a5b1c8e5234db390731e (cited by lk-8751857c-1324-44b2-ab4f-0d3d19aea378, lk-8d665199-220d-43fd-bb11-31e554e87cd8)

```text
Artikel 1. In dit ministerieel besluit wordt verstaan onder:
1° beschermd volume: het beschermd volume zoals gedefinieerd in artikel 1.1.3, 14° van het Energiedecreet van 8 mei 2009;
2° direct verwarmde ruimte: elke ruimte voorzien van een gebouwgebonden warmteafgiftetoestel;
3° indirect verwarmde ruimte: elke ruimte die zelf niet direct verwarmd wordt, maar die minstens één niet-permanente opening deelt met een direct verwarmde ruimte van dezelfde gebouweenheid. De openingen kunnen zich in horizontale, verticale en schuine scheidingsvlakken bevinden;
4° veranda: ruimte waarvan de dakbedekking voor minstens de helft transparant is en de toegevoegde wanden voor minstens de helft uit glas bestaan en die volledig kan afgesloten worden van de rest van de woning.
```

### flemish-energy-premiums-ministerial-decree-2022-05-20 p-7cdb8370cb6fee163447277f (cited by lk-8751857c-1324-44b2-ab4f-0d3d19aea378, lk-8d665199-220d-43fd-bb11-31e554e87cd8)

```text
Art. 2. De nadere regels en technische vereisten, vermeld in artikel 6.4.1/1 tiende lid en artikel 6.4.1/5 achtste lid, van het Energiebesluit van 19 november 2010, zijn de volgende:
1° wat betreft de nieuw geplaatste dak- of zoldervloerisolatie, vermeld in artikel 6.4.1/1, eerste lid, 1° en in artikel 6.4.1/5, eerste lid, 1° van het Energiebesluit van 19 november 2010:
a) de Rd-waarde van een bestaande isolatielaag en van de afwerkingslaag mag niet mee worden verrekend om aan de minimumeis te komen;
b) de lambdawaarden die gebruikt worden voor de berekening van de Rd-waarde worden bepaald volgens de richtlijnen van NBN B 62-002 of ETA (Europese Technische Goedkeuring) of komen voor op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
c) de premie wordt berekend op basis van de dak- of zoldervloeroppervlakte die met het nieuw aangekochte isolatiemateriaal werd geïsoleerd en kan nooit het aantal vierkante meter aangekocht isolatiemateriaal overschrijden;
d) alleen isolatie van ruimtes die na het aanbrengen van de isolatie direct of indirect verwarmd zijn komt in aanmerking;
e) de premie is geldig voor ofwel dakisolatie ofwel zoldervloerisolatie binnen hetzelfde beschermd volume, niet voor beide;
f) zoldervloerisolatie wordt alleen als dakisolatie beschouwd wanneer het de vloer van een onverwarmde zolder betreft;
g) als het de isolatie van een hellend dak betreft, moet ook een dampscherm aanwezig zijn langs de binnenzijde van het gebouw;
h) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken, vermeld in artikel 3, tweede lid, 7° van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021, bevatten samen minstens:
1) de datum waarop de werken werden uitgevoerd;
2) de soort, het merk en het type van het isolatiemateriaal;
3) de kostprijs van het materiaal en de plaatsing;
4) het aantal vierkante meter isolatiemateriaal;
5) de dikte van het geplaatste isolatiemateriaal;
6) de Rd-waarde van het geplaatste isolatiemateriaal;
7) de vermelding of de isolatie werd aangebracht in het dak dan wel op de zoldervloer;
8) een verklaring dat de Rd-waarde van een bestaande isolatielaag en van de afwerkingslaag niet is mee verrekend;
9) een verklaring dat de lambdawaarden die gebruikt werden voor de berekening van de Rd-waarde werden bepaald volgens de richtlijnen van NBN B 62-002 of ETA (Europese Technische Goedkeuring) of voorkomen op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
10) een verklaring dat de ingediende facturen enkel betrekking hebben op isolatie van direct of indirect verwarmde ruimtes;
```

### flemish-energy-premiums-ministerial-decree-2022-05-20 p-b05cc8705d70beacb6c51f8f (cited by lk-8751857c-1324-44b2-ab4f-0d3d19aea378, lk-8d665199-220d-43fd-bb11-31e554e87cd8)

```text
11) een verklaring dat, als het de isolatie van een zoldervloer betreft, het de vloer van een onverwarmde zolder betreft;
12) een verklaring dat, als het de isolatie van een hellend dak betreft, een dampscherm aanwezig is langs de binnenzijde;
13) als de dak- of zoldervloerisolatie werd aangebracht in een ander gebouw dan een premiewoning, woongebouw, collectief woongebouw of een nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw: een grondplan van het gebouw waar de isolatie werd aangebracht, met aanduiding van de betrokken oppervlaktes;
2° wat betreft de nieuw geplaatste spouwmuurisolatie, vermeld in artikel 6.4.1/1, eerste lid, 2° en in artikel 6.4.1/5, eerste lid, 2° van het Energiebesluit van 19 november 2010:
a) de spouw heeft een minimale breedte van 50 millimeter;
b) de volledige spouwbreedte moet worden opgevuld met het isolatiemateriaal;
c) de lambdawaarde van het gebruikte isolatiemateriaal mag hoogstens 0,065 W/m.K bedragen;
d) de lambdawaarden die gebruikt worden voor de berekening van de Rd-waarde worden bepaald volgens de richtlijnen van NBN B 62-002 of ETA (Europese Technische Goedkeuring) of komen voor op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
e) alleen isolatie van spouwmuren waarin nog geen isolatie aanwezig was, komt in aanmerking;
f) alleen isolatie van ruimtes die na het aanbrengen van de isolatie direct of indirect verwarmd zijn komt in aanmerking;
g) het isoleren van gemeenschappelijke muren, in het geval van een halfopen of gesloten bebouwing, komt niet in aanmerking;
h) de gebruikte materialen, plaatsingstechnieken en plaatsers moeten volledig voldoen aan de STS, vermeld in artikel 1, 1°, van het koninklijk besluit van 1 februari 2018 betreffende de statuten en de procedure voor de vaststelling van de Technische Specificaties. Punt 5.5 van de STS71-1 is daarbij niet van toepassing;
i) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken, vermeld in artikel 3, tweede lid, 7° van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021, bevatten samen minstens:
1) de datum waarop de werken werden uitgevoerd;
2) de soort, het merk en het type van het isolatiemateriaal;
3) de kostprijs van het materiaal en de plaatsing;
4) het aantal opgevulde vierkante meter;
5) de dikte van het gebruikte isolatiemateriaal;
6) de lambdawaarde van het gebruikte isolatiemateriaal;
7) een verklaring dat de lambdawaarden bepaald worden volgens de richtlijnen van NBN B62-002 of ETA (Europese Technische Goedkeuring) of voorkomen op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
```

### flemish-energy-premiums-ministerial-decree-2022-05-20 p-3aa2cbd231975e303c7fdc98 (cited by lk-8751857c-1324-44b2-ab4f-0d3d19aea378)

```text
8) een verklaring van overeenkomstigheid waaruit blijkt dat is voldaan aan de STS, vermeld in 2°, h);
9) een verklaring dat de ingediende facturen enkel betrekking hebben op isolatie van een spouwmuur waarin nog geen isolatie aanwezig was;
10) een verklaring dat de ingediende facturen enkel betrekking hebben op isolatie van direct of indirect verwarmde ruimtes;
11) als de spouwmuurisolatie werd aangebracht in een ander gebouw dan een premiewoning, woongebouw, collectief woongebouw of een nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw: een grondplan van het gebouw waar de isolatie werd aangebracht, met aanduiding van de betrokken oppervlaktes;
3° wat betreft de nieuw geplaatste isolatie aan de buitenkant van een buitenmuur, vermeld in artikel 6.4.1/1, eerste lid, 3° en in artikel 6.4.1/5, eerste lid, 3° van het Energiebesluit van 19 november 2010:
a) de Rd-waarde van een bestaande isolatielaag en van de afwerkingslaag mag niet mee worden verrekend om aan de minimumeis te komen;
b) de lambdawaarden die gebruikt worden voor de berekening van de Rd-waarde worden bepaald volgens de richtlijnen van NBN B 62-002 of ETA (Europese Technische Goedkeuring) of komen voor op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
c) de premie wordt berekend op basis van de buitenmuuroppervlakte die met het nieuw aangekochte isolatiemateriaal werd geïsoleerd en kan nooit het aantal vierkante meter aangekocht isolatiemateriaal overschrijden;
d) alleen isolatie van ruimtes die na het aanbrengen van de isolatie direct of indirect verwarmd zijn komt in aanmerking;
e) het isoleren van gemeenschappelijke muren, in het geval van een halfopen of gesloten bebouwing, komt niet in aanmerking;
f) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken, vermeld in artikel 3, tweede lid, 7° van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021, bevatten samen minstens:
1) de datum waarop de werken werden uitgevoerd;
2) de soort, het merk en het type van het isolatiemateriaal;
3) de kostprijs van het materiaal en de plaatsing;
4) het aantal vierkante meter isolatiemateriaal;
5) de dikte van het geplaatste isolatiemateriaal;
6) de Rd-waarde van het geplaatste isolatiemateriaal;
7) een verklaring dat de Rd-waarde van een bestaande isolatielaag en van de afwerkingslaag niet is mee verrekend;
8) een verklaring dat de lambdawaarden die gebruikt werden voor de berekening van de Rd-waarde werden bepaald volgens de richtlijnen van NBN B 62-002 of ETA (Europese Technische Goedkeuring) of voorkomen op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
9) een verklaring dat de ingediende facturen enkel betrekking hebben op isolatie van direct of indirect verwarmde ruimtes;
```

### flemish-energy-premiums-ministerial-decree-2022-05-20 p-7b0c95757707b118b55623ef (cited by lk-8751857c-1324-44b2-ab4f-0d3d19aea378)

```text
10) als de buitenmuurisolatie werd aangebracht aan de buitenzijde van een ander gebouw dan een premiewoning, woongebouw, collectief woongebouw of een nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw: een grondplan van het gebouw waar de isolatie werd aangebracht, met aanduiding van de betrokken oppervlaktes;
4° wat betreft de nieuw geplaatste isolatie aan de binnenkant van een buitenmuur, vermeld in artikel 6.4.1/1, eerste lid, 4° en in artikel 6.4.1/5, eerste lid, 4° van het Energiebesluit van 19 november 2010:
a) de Rd-waarde van een bestaande isolatielaag en van de afwerkingslaag mag niet mee worden verrekend om aan de minimumeis te komen;
b) de lambdawaarden die gebruikt worden voor de berekening van de Rd-waarde worden bepaald volgens de richtlijnen van NBN B 62-002 of ETA (Europese Technische Goedkeuring) of komen voor op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
c) de premie wordt berekend op basis van de buitenmuuroppervlakte die met het nieuw aangekochte isolatiemateriaal werd geïsoleerd en kan nooit het aantal vierkante meter aangekocht isolatiemateriaal overschrijden;
d) alleen isolatie van ruimtes die na het aanbrengen van de isolatie direct of indirect verwarmd zijn komt in aanmerking;
e) het isoleren van gemeenschappelijke muren, in het geval van een halfopen of gesloten bebouwing, komt niet in aanmerking;
f) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken, vermeld in artikel 3, tweede lid, 7° van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021, bevatten samen minstens:
1) de datum waarop de werken werden uitgevoerd;
2) de soort, het merk en het type van het isolatiemateriaal;
3) de kostprijs van het materiaal en de plaatsing;
4) het aantal vierkante meter isolatiemateriaal;
5) de dikte van het geplaatste isolatiemateriaal;
6) de Rd-waarde van het geplaatste isolatiemateriaal;
7) een verklaring dat de Rd-waarde van een bestaande isolatielaag en van de afwerkingslaag niet is mee verrekend;
8) een verklaring dat de lambdawaarden die gebruikt werden voor de berekening van de Rd-waarde werden bepaald volgens de richtlijnen van NBN B 62-002 of ETA (Europese Technische Goedkeuring) of voorkomen op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
9) een verklaring dat de ingediende facturen enkel betrekking hebben op isolatie van direct of indirect verwarmde ruimtes;
10) een verklaring dat de werkzaamheden werden begeleid door een architect die ingeschreven is in de tabel van de Orde van Architecten en die een controletaak uitoefent op de werkzaamheden alsook het stamnummer van de begeleidende architect dan wel een verklaring dat het plaatsen van de isolatiematerialen werd uitgevoerd door een aannemer waarvan op het ogenblik van de uitvoering minstens de zaakvoerder of een werknemer beschikt over een certificaat van bekwaamheid, als vermeld in artikel 8.5.1, § 1, 8° van het Energiebesluit van 19 november 2010, alsook het certificeringsnummer van de uitvoerende aannemer, zaakvoerder of werknemer;
11) als de buitenmuurisolatie werd aangebracht aan de binnenzijde van een ander gebouw dan een premiewoning, woongebouw, collectief woongebouw of een nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw: een grondplan van het gebouw waar de isolatie werd aangebracht, met aanduiding van de betrokken oppervlaktes;
5° wat betreft de nieuw geplaatste vloerisolatie op volle grond of nieuw geplaatste isolatie op het plafond van een kelder of een verluchte ruimte onder een verwarmde ruimte, vermeld in artikel 6.4.1/1, eerste lid, 5° en in artikel 6.4.1/5, eerste lid, 5° van het Energiebesluit van 19 november 2010:
```

### flemish-energy-premiums-ministerial-decree-2022-05-20 p-691ce4e670ac16b0c322dd9a (cited by lk-8751857c-1324-44b2-ab4f-0d3d19aea378)

```text
a) de Rd-waarde van een bestaande isolatielaag en van de afwerkingslaag mag niet mee worden verrekend om aan de minimumeis te komen;
b) de lambdawaarden die gebruikt worden voor de berekening van de Rd-waarde worden bepaald volgens de richtlijnen van NBN B 62-002 of ETA (Europese Technische Goedkeuring) of komen voor op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
c) de premie wordt berekend op basis van de vloeroppervlakte of kelderplafondoppervlakte die met het nieuw aangekochte isolatiemateriaal werd geïsoleerd en kan nooit het aantal vierkante meter aangekocht isolatiemateriaal overschrijden;
d) alleen isolatie van ruimtes die na het aanbrengen van de isolatie direct of indirect verwarmd zijn komt in aanmerking;
e) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken, vermeld in artikel 3, tweede lid, 7° van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021, bevatten samen minstens:
1) de datum waarop de werken werden uitgevoerd;
2) de soort, het merk en het type van het isolatiemateriaal;
3) de kostprijs van het materiaal en de plaatsing;
4) het aantal vierkante meter isolatiemateriaal;
5) de dikte van het geplaatste isolatiemateriaal;
6) de Rd-waarde van het geplaatste isolatiemateriaal;
7) een verklaring dat de Rd-waarde van een bestaande isolatielaag en van de afwerkingslaag niet is mee verrekend;
8) een verklaring dat de lambdawaarden die gebruikt werden voor de berekening van de Rd-waarde werden bepaald volgens de richtlijnen van NBN B 62-002 of ETA (Europese Technische Goedkeuring) of voorkomen op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
9) een verklaring dat de ingediende facturen enkel betrekking hebben op isolatie van direct of indirect verwarmde ruimtes;
10) als de vloerisolatie op volle grond of de isolatie op het plafond van een kelder werd aangebracht in een ander gebouw dan een premiewoning, woongebouw, collectief woongebouw of een nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw: een grondplan van het gebouw waar de isolatie werd aangebracht, met aanduiding van de betrokken oppervlaktes;
6° wat betreft de oppervlakte beglazing, vermeld in artikel 6.4.1/1, eerste lid, 6° en in artikel 6.4.1/5, eerste lid, 6° van het Energiebesluit van 19 november 2010:
a) de Ug-waarde van de nieuw geplaatste beglazing wordt berekend volgens de norm NBN EN 673 in overeenstemming met de CE-markering;
b) transparante kunststofplaten (polycarbonaat) en lichtkoepels komen eveneens in aanmerking indien voldaan wordt aan de overige eisen, de U-waarde van de nieuwe transparante kunststofplaat (polycarbonaat) en van de nieuwe lichtkoepel worden bepaald respectievelijk volgens de normen NBN EN 16153 en NBN EN 1873, telkens in overeenstemming met de CE-markering;
c) de premie wordt berekend op basis van de nieuw geplaatste oppervlakte beglazing, waarbij de oppervlakte van de raamprofielen niet in rekening wordt gebracht;
d) alleen beglazing in ruimtes die na het plaatsen van de beglazing direct of indirect verwarmd zijn komt in aanmerking;
```

### flemish-energy-premiums-ministerial-decree-2022-05-20 p-cd29037bd9872a7456e34f8e (context by lk-8751857c-1324-44b2-ab4f-0d3d19aea378)

```text
e) beglazing geplaatst in veranda's komt niet in aanmerking;
f) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken, vermeld in artikel 3, tweede lid, 7° van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021, bevatten samen minstens:
1) de datum waarop de werken werden uitgevoerd;
2) het merk en het type van de geplaatste beglazing, transparante kunststofplaten (polycarbonaat) of lichtkoepels;
3) de kostprijs van het materiaal en de plaatsing;
4) het aantal vierkante meter geplaatste beglazing, transparante kunststofplaten (polycarbonaat) of lichtkoepels;
5) de Ug-waarde van het geplaatste glas, dan wel de U-waarde van de nieuwe transparante kunststofplaat (polycarbonaat) en van de nieuwe lichtkoepel;
6) in voorkomend geval: het type beglazing dat werd vervangen;
7) een verklaring dat het glas niet werd geplaatst in een veranda;
8) een verklaring dat de Ug-waarde van het geplaatste glas berekend werd volgens NBN EN 673 in overeenstemming met de CE-markering dan wel een verklaring dat de U-waarde van de nieuwe transparante kunststofplaat (polycarbonaat) en van de nieuwe lichtkoepel, bepaald werd respectievelijk volgens de normen NBN EN 16153 en NBN EN 1873, telkens in overeenstemming met de CE-markering;
9) een verklaring dat de ingediende facturen enkel betrekking hebben op het plaatsen van beglazing in direct of indirect verwarmde ruimtes;
10) een gedateerde foto van het geplaatste glas, waarbij ook het gebouw waarin het glas werd aangebracht duidelijk in beeld wordt gebracht.
7° wat betreft de asbestverwijdering, vermeld in artikel 6.4.1/1, vijfde en zesde lid en in artikel 6.4.1/5, derde en vierde lid van het Energiebesluit van 19 november 2010:
a) de persoon die het asbest verwijdert beschikt over een geldig attest eenvoudige handelingen conform de bepalingen in de Codex over het welzijn op het werk op het moment van uitvoering van de werken;
b) de asbestverwijdering gebeurt volgens de code van goede praktijk van OVAM `Veilig werken met asbestdaken en -gevels' of de aannemer is lid van het `Asbestcharter voor dakaannemers';
c) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken, vermeld in artikel 3, tweede lid, 7° van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021, bevatten samen minstens:
1) voor werken uitgevoerd vanaf 1 oktober 2021: de datum van aangifte gevaarlijke werken 30bis bij de Sociale Zekerheid of de datum van melding van de uitvoering van de asbestverwijdering bij de FOD Werkgelegenheid, Arbeid en Sociaal Overleg, conform de bepalingen in de Codex over het welzijn op het werk;
2) de asbesthoudende dak-, onderdak- of geveloppervlakte in vierkante meter per type asbesthoudend materiaal (asbestcement onderdak, dakleien, golfplaten, gevelleien) dat werd verwijderd;
3) de kostprijs van de asbestverwijdering;
4) een verklaring dat het asbest werd verwijderd van het dak, onderdak dan wel de buitengevel;
```

### flemish-energy-premiums-ministerial-decree-2022-05-20 p-85aa32abeb9eed0bf289e596 (context by lk-8751857c-1324-44b2-ab4f-0d3d19aea378)

```text
12) voor warmtepompen waarvan de koelfunctie niet onomkeerbaar is uitgeschakeld: een verklaring dat de warmtepomp de enige verwarming is voor het gebouw en dat het gebouw beschikt over een fotovoltaïsche installatie;
13) een verklaring dat de warmteafgifte gebeurt via een systeem met een maximale afgiftetemperatuur van 55° C;
14) in voorkomend geval: een verklaring dat de warmtepomp werd geïnstalleerd ter vervanging van de bestaande elektrische weerstandsverwarming in een premiewoning, nieuwe premiewoning, collectief woongebouw of nieuw collectief woongebouw die op het elektriciteitsdistributienet is aangesloten met toepassing van het uitsluitend nachttarief;
15) in voorkomend geval: een verklaring dat de warmtepomp werd geïnstalleerd in een gebouw gelegen in een gebied waar geen aardgasdistributienet aanwezig is op het ogenblik van de uitvoering van de werken;
16) een verklaring dat de persoon die de kwaliteitsvolle uitvoering van de installatie valideert beschikt over een certificaat van bekwaamheid, vermeld in artikel 8.5.1, § 1, 6° of 7° van het Energiebesluit van 19 november 2010;
3° wat betreft de warmtepompboiler, vermeld in artikel 6.4.1/1/1, eerste lid, 5° en in artikel 6.4.1/5/1, eerste lid, 3° van het Energiebesluit van 19 november 2010:
a) de warmtepompboiler beschikt over een Europees productlabel toegekend volgens de Gedelegeerde Verordening 812/2013 betreffende energie-etikettering van waterverwarmingstoestellen, warmwatertanks en pakketten van waterverwarmingstoestellen en zonne-energie-installaties van A+ of beter;
b) voor een woongebouw, collectief woongebouw of ander gebouw dan een premiewoning of nieuwe premiewoning komt de gelijktijdige installatie van meerdere warmtepompboilers in aanmerking;
c) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken, vermeld in artikel 3, tweede lid, 7° van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021, bevatten samen minstens:
1) de datum waarop de warmtepompboiler werd geplaatst;
2) de kostprijs van het materiaal en de plaatsing van de warmtepompboiler;
3) het merk en het type van de warmtepompboiler;
4) het thermisch vermogen van de warmtepompboiler;
5) het elektrisch compressorvermogen van de warmtepompboiler;
6) het aantal liter van het opslagvat;
7) het Europees productlabel toegekend volgens de Gedelegeerde Verordening 812/2013 betreffende energie-etikettering van waterverwarmingstoestellen, warmwatertanks en pakketten van waterverwarmingstoestellen en zonne-energie-installaties;
8) een verklaring dat de geïnstalleerde warmtepompboiler of warmtepompboilers beschikken over een regeling om de warm watertemperatuur te verhogen bij een extern signaal om zo aan thermische opslag te doen.
```

### flemish-energy-premiums-ministerial-decree-2022-05-20 p-1b6870d6ae7d8452326ccb70 (cited by lk-8751857c-1324-44b2-ab4f-0d3d19aea378, lk-8d665199-220d-43fd-bb11-31e554e87cd8)

```text
Art. 4. Het Vlaams Energie en Klimaatagentschap kan richtlijnen bepalen betreffende de invulling van de in dit besluit vervatte technische vereisten waaraan de werkzaamheden, producten en installaties, vermeld in artikel 6.4.1/1, artikel 6.4.1/1/1, artikel 6.4.1/5 en artikel 6.4.1/5/1 van het Energiebesluit van 19 november 2010, of de uitvoerders respectievelijk plaatsers van deze werkzaamheden, producten en installaties moeten voldoen om in aanmerking te komen voor de premies.
HOOFDSTUK 2. - Slotbepalingen
```

### flemish-energy-premiums-ministerial-decree-2022-05-20 p-b670569378bf5169617d2c78 (cited by lk-8751857c-1324-44b2-ab4f-0d3d19aea378, lk-8d665199-220d-43fd-bb11-31e554e87cd8)

```text
Art. 5. Dit besluit treedt in werking op 1 juli 2022.
Brussel, 20 mei 2022.
De Vlaamse minister van Justitie en Handhaving, Omgeving, Energie en Toerisme,
Z. DEMIR
Bijlage 1. Minimale energie-efficiëntie eisen voor wat betreft de warmtepompen, vermeld in artikel 6.4.1/1/1, eerste lid, 2° tot en met 4° van het Energiebesluit van 19 november 2010
Tabel
Type warmtepomp Minimaal Europees
productlabel voor verwarming
1. Geothermisch A++
2. Lucht/water A+
3. Lucht/lucht A+
waarbij het productlabel is toegekend volgens de Gedelegeerde Verordening (EU) nr. 811/2013 van de Commissie van 18 februari 2013 ter aanvulling van Richtlijn 2010/30/EU van het Europees Parlement en de Raad wat de energie-etikettering van ruimteverwarmingstoestellen, combinatieverwarmingstoestellen, pakketten van ruimteverwarmingstoestellen, temperatuurregelaars en zonne-energie-installaties en pakketten van combinatieverwarmingstoestellen, temperatuurregelaars en zonne-energie-installaties betreft; of de Gedelegeerde Verordening (EU) van de Commissie nr. 626/2011 van 4 mei 2011 houdende aanvulling van Richtlijn 2010/30/EU van het Europees Parlement en de Raad met betrekking tot de energie-etikettering van de airconditioners.
In afwijking van het minimaal Europees productlabel voor verwarming, vermeld in punt 3 van de tabel, is voor lucht/lucht warmtepompen, vermeld in artikel 6.4.1/1/1, eerste lid, 4° van het Energiebesluit van 19 november 2010, waarvoor geen productlabel voor de combinatie van buiten- en binnenunits beschikbaar is, de berekeningswijze voor lucht/lucht warmtepompen, vermeld in punt 3 van de tabel uit bijlage 2 bij dit besluit van toepassing.
Gezien om gevoegd te worden bij het ministerieel besluit tot vaststelling van de nadere regels en technische vereisten, vermeld in artikels 6.4.1/1, artikel 6.4.1/1/1, artikel 6.4.1/5 en artikel 6.4.1/5/1 van het Energiebesluit van 19 november 2019.
Brussel, 20 mei 2022.
De Vlaamse minister van Justitie en Handhaving, Omgeving, Energie en Toerisme,
Z. DEMIR
Bijlage 2. Minimale energie-efficiëntie eisen voor wat betreft de warmtepompen, vermeld in artikel 6.4.1/5/1, eerste lid, 2° van het Energiebesluit van 19 november 2010
Tabel
Type warmtepomp Minimum eis voor verwarming
```

### flemish-energy-premiums-ministerial-decree-2022-05-20 p-e1c7c5b5ac0ea440af1c2759 (context by lk-8751857c-1324-44b2-ab4f-0d3d19aea378, lk-8d665199-220d-43fd-bb11-31e554e87cd8)

```text
<= 12 kW > 12kW & <= 70 kW > 70 kW
1. Geothermisch 150% <= Ns * 150% <= Ns * 150% <= Ns *
2. Lucht/water 123% <= Ns * 123% < = Ns * 123% <= Ns *
3. Lucht/lucht 160% <= Ns ** 137% <= Ns *** 137% <= Ns ***
waarin:
Ns de seizoensgebonden energie-efficiëntie is van de warmtepomp;
* bepaald wordt volgens Verordening 813/2013 van de Commissie van 2 augustus 2013 tot uitvoering van Richtlijn 2009/125/EG van het Europees Parlement en de Raad wat eisen inzake ecologisch ontwerp voor ruimteverwarmingstoestellen en combinatieverwarmingstoestellen betreft;
** bepaald wordt volgens Verordening (EU) 206/2012 van de Commissie van 6 maart 2012 tot uitvoering van Richtlijn 2009/125/EG van het Europees Parlement en de Raad wat eisen inzake ecologisch ontwerp voor airconditioners en ventilatoren betreft;
*** als volgt wordt vastgelegd:
Ns = COP/2,5
waarbij COP de prestatiecoëfficiënt is die gemeten wordt bij 6° C natte bol buitentemperatuur en 20° C binnentemperatuur, volgens EN 14511.
Gezien om gevoegd te worden bij het ministerieel besluit tot vaststelling van de nadere regels en technische vereisten, vermeld in artikels 6.4.1/1, artikel 6.4.1/1/1, artikel 6.4.1/5 en artikel 6.4.1/5/1 van het Energiebesluit van 19 november 2019.
Brussel, 20 mei 2022.
De Vlaamse minister van Justitie en Handhaving, Omgeving, Energie en Toerisme,
Z. DEMIR
```

### flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26 p-d69db01ba6b96239a6a25c2f (context by lk-8751857c-1324-44b2-ab4f-0d3d19aea378)

```text
Art. 5. Het Vlaams Energie en Klimaatagentschap kan richtlijnen bepalen betreffende de interpretatie van de in dit besluit vervatte technische vereisten waaraan de werkzaamheden, producten en installaties, vermeld in artikel 6.4.1/1, artikel 6.4.1/1/1, artikel 6.4.1/1/4, artikel 6.4.1/5 en artikel 6.4.1/5/1 van het Energiebesluit van 19 november 2010, of de uitvoerders respectievelijk plaatsers van deze werkzaamheden, producten en installaties moeten voldoen om in aanmerking te komen voor de premies.
HOOFDSTUK 2. - Slotbepalingen
```

### flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26 p-56b1af6a0d609d6b5c4022f2 (cited by lk-8751857c-1324-44b2-ab4f-0d3d19aea378, lk-8d665199-220d-43fd-bb11-31e554e87cd8)

```text
Art. 6. Het ministerieel besluit van 20 mei 2022 tot vaststelling van de nadere regels en technische vereisten, vermeld in artikels 6.4.1/1, 6.4.1/1/1, 6.4.1/5, 6.4.1/1/4 en 6.4.1/5/1 van het Energiebesluit van 19 november 2010, gewijzigd bij het ministerieel besluit van 29 juni 2022 en het ministerieel besluit van 15 april 2024, wordt opgeheven.
```

### flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26 p-366ffa492b817df8c66ea865 (cited by lk-8751857c-1324-44b2-ab4f-0d3d19aea378, lk-8d665199-220d-43fd-bb11-31e554e87cd8, lk-d88df858-7265-44d8-bf92-d9a2af248217)

```text
Art. 7. De bepalingen van het ministerieel besluit van 20 mei 2022 tot vaststelling van de nadere regels en technische vereisten, vermeld in artikels 6.4.1/1, 6.4.1/1/1, 6.4.1/5, 6.4.1/1/4 en 6.4.1/5/1 van het Energiebesluit van 19 november 2010, gewijzigd bij het ministerieel besluit van 29 juni 2022 en het ministerieel besluit van 15 april 2024, blijven van toepassing op de premie-aanvragen die zijn aangevraagd voor 1 juli 2025.
```

### flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26 p-46afd83410b5a3d2fc87313c (cited by lk-8751857c-1324-44b2-ab4f-0d3d19aea378, lk-8d665199-220d-43fd-bb11-31e554e87cd8, lk-d88df858-7265-44d8-bf92-d9a2af248217)

```text
Art. 8. Dit besluit treedt in werking op 1 juli 2025.
Brussel, 26 juni 2025.
De Vlaamse minister van Wonen, Energie en Klimaat, Toerisme en Jeugd,
M. DEPRAETERE
Bijlage 1. Minimale energie-efficiëntie eisen voor wat betreft de warmtepompen, vermeld in artikel 6.4.1/1/1, eerste lid, 2° tot en met 4°, van het Energiebesluit van 19 november 2010
Definities:
- Verordening (EU) Nr. 811/2013: de Gedelegeerde Verordening (EU) Nr. 811/2013 van de Commissie van 18 februari 2013 ter aanvulling van Richtlijn 2010/30/EU van het Europees Parlement en de Raad wat de energie-etikettering van ruimteverwarmingstoestellen, combinatieverwarmingstoestellen, pakketten van ruimteverwarmingstoestellen, temperatuurregelaars en zonne-energie-installaties en pakketten van combinatieverwarmingstoestellen, temperatuurregelaars en zonne-energie-installaties betreft;
- Verordening (EU) Nr. 626/2011: de Gedelegeerde Verordening (EU) van de Commissie nr. 626/2011 van 4 mei 2011 houdende aanvulling van Richtlijn 2010/30/EU van het Europees Parlement en de Raad met betrekking tot de energie-etikettering van airconditioners;
- Het Europees productlabel voor geothermische warmtepompen en lucht/water warmtepompen, vermeld in artikel 6.4.1/1/1, eerste lid, 2° tot en met 4°, van het Energiebesluit:
o Voor ruimteverwarmingstoestellen: het etiket dat in overeenstemming met punt 1 van bijlage III van de Verordening (EU) Nr. 811/2013 verstrekt wordt voor elk ruimteverwarmingstoestel, overeenkomstig de seizoensgebonden energie-efficiëntieklassen voor ruimteverwarming die in punt 1 van bijlage II van de Verordening (EU) Nr. 811/2013 zijn vastgesteld;
o Voor combinatieverwarmingstoestellen: het etiket dat in overeenstemming met punt 2 van bijlage III van de Verordening (EU) Nr. 811/2013 verstrekt wordt voor elk combinatieverwarmingstoestel, overeenkomstig de seizoensgebonden energie-efficiëntieklassen voor ruimteverwarming en de energie-efficiëntieklassen voor waterverwarming die in de punten 1 en 2 van bijlage II van de Verordening (EU) Nr. 811/2013 zijn vastgesteld;
- Het Europees productlabel voor lucht/lucht warmtepompen, vermeld in artikel 6.4.1/1/1, eerste lid, 2° tot en met 4°, van het Energiebesluit: het etiket dat in overeenstemming met bijlage III van de Verordening (EU) Nr. 626/2011 verstrekt wordt, overeenkomstig de energie-efficiëntieklassen als beschreven in bijlage II van de Verordening (EU) Nr. 626/2011 en die in bijlage VII van de Verordening (EU) Nr. 626/2011 zijn vastgesteld
- Het Europees pakketlabel voor hybride lucht/water warmtepompen, vermeld in artikel 6.4.1/1/1, eerste lid, 2° tot en met 4°, van het Energiebesluit:
o Voor pakketten van ruimteverwarmingstoestellen, warmteregelaars en zonne-energie-installaties: enerzijds het etiket dat in overeenstemming is met punt 3 van bijlage III van de Verordening (EU) nr. 811/2013 verstrekt wordt voor elk pakket van ruimteverwarmingstoestel, temperatuurregelaar en zonne-energie-installatie, overeenkomstig de seizoensgebonden energie-efficiëntieklassen voor ruimteverwarming die in punt 1 van bijlage II van de Verordening (EU) nr. 811/2013 zijn vastgesteld, en anderzijds de productkaart die voor elk pakket van ruimteverwarmingstoestel, temperatuurregelaar en zonne-energie-installatie, zoals vastgesteld in punt 5 van bijlage IV van de Verordening (EU) nr. 811/2013, wordt verstrekt, met daarop vermeld de seizoensgebonden energie-efficiëntie van ruimteverwarming door het pakket.
o Voor pakketten van combinatieverwarmingstoestellen, temperatuurregelaars en zonne-energieinstallaties: enerzijds het etiket dat in overeenstemming is met punt 4 van bijlage III van de Verordening (EU) nr. 811/2013 verstrekt wordt voor elk pakket van combinatieverwarmingstoestellen, temperatuurregelaar en zonne-energie-installatie overeenkomstig de seizoensgebonden energie-efficiëntieklassen voor ruimteverwarming die in punt 1 en punt 2 van bijlage II van de Verordening (EU) nr. 811/2013 zijn vastgesteld, en anderzijds de productkaart die voor elk pakket van combinatieverwarmingstoestel, temperatuurregelaar en zonne-energie-installatie, zoals vastgesteld in punt 6 van bijlage IV van de Verordening (EU) nr. 811/2013, wordt verstrekt, met daarop vermeld de seizoensgebonden energie-efficiëntie van ruimteverwarming door het pakket;
- Verordening (EU) Nr. 813/2013: de Gedelegeerde Verordening (EU) van de commissie nr. 813/2013 van 2 augustus 2013 tot uitvoering van Richtlijn 2009/125/EG van het Europees Parlement en de Raad wat eisen inzake ecologisch ontwerp voor ruimteverwarmingstoestellen en combinatieverwarmingstoestellen betreft;
- Verordening (EU) Nr. 2016/2281: de Gedelegeerde Verordening (EU) van de Commissie nr. 2016/2281 van 30 november 2016 tot uitvoering van Richtlijn 2009/125/EG van het Europees Parlement en de Raad betreffende de totstandbrenging van een kader voor het vaststellen van eisen inzake ecologisch ontwerp voor energiegerelateerde producten, wat betreft eisen inzake ecologisch ontwerp voor luchtverwarmingsproducten, koelproducten, hogetemperatuurproces-chillers en ventilatorluchtkoelers;
- De Europese productfiche voor geothermische en lucht/water warmtepompen: de productfiche die in overeenstemming met tabel 2 van bijlage II van de Verordening (EU) Nr. 813/2013 verstrekt wordt voor ruimteverwarmingstoestellen met warmtepomp en combinatieverwarmingstoestellen met warmtepomp;
- De Europese productfiche voor lucht/lucht warmtepompen: de productfiche die in overeenstemming met tabel 14 van bijlage II van de Verordening (EU) Nr. 2016/2281 verstrekt wordt voor lucht/lucht warmtepompen.
Tabel
```

### flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26 p-ac4ba102efbf7ce21290d173 (context by lk-8751857c-1324-44b2-ab4f-0d3d19aea378, lk-8d665199-220d-43fd-bb11-31e554e87cd8, lk-d88df858-7265-44d8-bf92-d9a2af248217)

```text
Minimaal Europees productlabel voor ruimteverwarming, minimale seizoensgebonden energie-efficiëntie of minimale Europese pakketlabeleis
Type warmtepomp < 12 kW > 12kW & <= 70 kW > 70 kW
1. Geothermisch A++ A++ 150% <= Ns
2. Lucht/water A+ A+ 123% <= Ns
3. Lucht/lucht A+ 137% <= Ns 137% <= Ns
4. Hybride lucht/water 110% <= Ns* 110% <= Ns* 110% <= Ns*
waarin: Ns de seizoensgebonden energie-efficiëntie is van de warmtepomp volgens de Europese productfiche.
* de hybride warmtepomp beschikt over een Europees pakketlabel voor ruimteverwarmingstoestellen met warmtepomp en combinatieverwarmingstoestellen met warmtepomp als hoofdverwarming met een minimale seizoensgebonden energie-efficiëntie voor ruimteverwarming Ns door het pakket onder gemiddelde klimaatomstandigheden van 110% voor de combinatie van een gasketel, lucht-waterwarmtepomp en regeling. Een eventueel zonthermisch systeem wordt niet beschouwd voor het behalen van deze minimale seizoensgebonden energie-efficiëntie.
In afwijking van het minimaal Europees productlabel voor verwarming, vermeld in punt 3 van de tabel, is voor lucht/lucht warmtepompen, vermeld in artikel 6.4.1/1/1, eerste lid, 4°, van het Energiebesluit van 19 november 2010, waarvoor geen Europees productlabel voor de combinatie van buiten- en binnenunits beschikbaar is, de berekeningswijze voor lucht/lucht warmtepompen, vermeld in punt 3 van de tabel uit bijlage 2 bij dit besluit van toepassing.
Gezien om gevoegd te worden bij het ministerieel besluit tot vaststelling van de nadere regels en technische vereisten, vermeld in artikels 6.4.1/1, 6.4.1/1/1, 6.4.1/5, 6.4.1/1/4 en 6.4.1/5/1 van het Energiebesluit van 19 november 2010.
Brussel, 26 juni 2025.
De Vlaamse minister van Wonen, Energie en Klimaat, Toerisme en Jeugd,
M. DEPRAETERE
Bijlage 2. Minimale energie-efficiëntie eisen voor wat betreft de warmtepompen, vermeld in artikel 6.4.1/5/1, eerste lid, 2°, van het Energiebesluit van 19 november 2010
Definities:
- Verordening (EU) Nr. 811/2013: de Gedelegeerde Verordening (EU) Nr. 811/2013 van de Commissie van 18 februari 2013 ter aanvulling van Richtlijn 2010/30/EU van het Europees Parlement en de Raad wat de energie-etikettering van ruimteverwarmingstoestellen, combinatieverwarmingstoestellen, pakketten van ruimteverwarmingstoestellen, temperatuurregelaars en zonne-energie-installaties en pakketten van combinatieverwarmingstoestellen, temperatuurregelaars en zonne-energie-installaties betreft;
- Het Europees pakketlabel voor hybride lucht/water warmtepompen, vermeld in artikel 6.4.1/5/1, eerste lid, 2°, van het Energiebesluit:
o Voor pakketten van ruimteverwarmingstoestellen, warmteregelaars en zonne-energie-installaties: enerzijds het etiket dat in overeenstemming is met punt 3 van bijlage III van de Verordening (EU) nr. 811/2013 verstrekt wordt voor elk pakket van ruimteverwarmingstoestel, temperatuurregelaar en zonne-energie-installatie, overeenkomstig de seizoensgebonden energie-efficiëntieklassen voor ruimteverwarming die in punt 1 van bijlage II van de Verordening (EU) nr. 811/2013 zijn vastgesteld, en anderzijds de productkaart die voor elk pakket van ruimteverwarmingstoestel, temperatuurregelaar en zonne-energie-installatie, zoals vastgesteld in punt 5 van bijlage IV van de Verordening (EU) nr. 811/2013, wordt verstrekt, met daarop vermeld de seizoensgebonden energie-efficiëntie van ruimteverwarming door het pakket.
o Voor pakketten van combinatieverwarmingstoestellen, temperatuurregelaars en zonne-energieinstallaties: enerzijds het etiket dat in overeenstemming is met punt 4 van bijlage III van de Verordening (EU) nr. 811/2013 verstrekt wordt voor elk pakket van combinatieverwarmingstoestellen, temperatuurregelaar en zonne-energie-installatie overeenkomstig de seizoensgebonden energie-efficiëntieklassen voor ruimteverwarming die in punt 1 en punt 2 van bijlage II van de Verordening (EU) nr. 811/2013 zijn vastgesteld, en anderzijds de productkaart die voor elk pakket van combinatieverwarmingstoestel, temperatuurregelaar en zonne-energie-installatie, zoals vastgesteld in punt 6 van bijlage IV van de Verordening (EU) nr. 811/2013, wordt verstrekt, met daarop vermeld de seizoensgebonden energie-efficiëntie van ruimteverwarming door het pakket.
Tabel
```

### flemish-energy-premiums-amendment-ministerial-decree-2024-04-15 p-e08aaae5e9c833ef840dcde3 (context by lk-8751857c-1324-44b2-ab4f-0d3d19aea378)

```text
Art. 5. Aan hetzelfde besluit wordt een artikel 3/1 ingevoegd, dat luidt als volgt:
"Art. 3/1. De ventilatievoorzieningen, vermeld in artikel 6.4.1/1/4, § 2, vierde lid van het Energiebesluit van 19 november 2010, moeten voldoen aan de minimale ventilatievoorzieningen bepaald in deel IX.2 van bijlage 18/4 bij het ministerieel besluit van 28 december 2018 houdende algemene bepalingen inzake de energieprestatieregelgeving, energieprestatiecertificaten en de certificering van aannemers en installateurs en zoals blijkt uit het energieprestatiecertificaat residentiële gebouwen.".
```

### flemish-energy-premiums-amendment-ministerial-decree-2024-04-15 p-c14017dfad418b0fa86ae148 (cited by lk-8751857c-1324-44b2-ab4f-0d3d19aea378)

```text
Art. 6. In artikel 4 van hetzelfde besluit, wordt tussen de zinsnede "6.4.1/1/1," en de zinsnede "6.4.1/5" de zinsnede "6.4.1/1/4," ingevoegd.
```

### flemish-energy-premiums-amendment-ministerial-decree-2024-04-15 p-3fcb11d03e76e14679ede163 (context by lk-8751857c-1324-44b2-ab4f-0d3d19aea378)

```text
Art. 7. In bijlage 1 bij hetzelfde besluit, gewijzigd bij het besluit van 29 juni 2022, worden de volgende wijzigingen aangebracht:
1° de volgende definities worden toegevoegd:
"- Verordening (EU) Nr. 813/2013: de Gedelegeerde Verordening (EU) van de commissie nr. 813/2013 van 2 augustus 2013 tot uitvoering van Richtlijn 2009/125/EG van het Europees Parlement en de Raad wat eisen inzake ecologisch ontwerp voor ruimteverwarmingstoestellen en combinatieverwarmingstoestellen betreft;
-Verordening (EU) Nr. 2016/2281: de Gedelegeerde Verordening (EU) van de Commissie nr. 2016/2281 van 30 november 2016 tot uitvoering van Richtlijn 2009/125/EG van het Europees Parlement en de Raad betreffende de totstandbrenging van een kader voor het vaststellen van eisen inzake ecologisch ontwerp voor energiegerelateerde producten, wat betreft eisen inzake ecologisch ontwerp voor luchtverwarmingsproducten, koelproducten, hogetemperatuurproces-chillers en ventilatorluchtkoelers;
- De Europese productfiche voor geothermische en lucht/water warmtepompen: de productfiche die in overeenstemming met tabel 2 van bijlage II van de Verordening (EU) Nr. 813/2013 verstrekt wordt voor ruimteverwarmingstoestellen met warmtepomp en combinatieverwarmingstoestellen met warmtepomp;
- De Europese productfiche voor lucht/lucht warmtepompen: de productfiche die in overeenstemming met tabel 14 van bijlage II van de Verordening (EU) Nr. 2016/2281 verstrekt wordt voor lucht/lucht warmtepompen.";
2° de tabel wordt vervangen door volgende tabel:
"
Minimaal Europees productlabel voor ruimteverwarming, minimale seizoensgebonden energie-efficiëntie of minimale Europese pakketlabeleis
Type warmtepomp < 12 kW > 12kW & <= 70 kW > 70 kW
1.Geothermisch A++ A++ 150% <= Ns
2. Lucht/water A+ A+ 123% <= Ns
3. Lucht/lucht A+ 137% <= Ns 137% <= Ns
4. Hybride lucht/water 110% <= Ns* 110% <= Ns* 110% <= Ns*
waarin: Ns de seizoensgebonden energie-efficiëntie is van de warmtepomp volgens de Europese productfiche.
".
```

### flemish-energy-premiums-amendment-ministerial-decree-2024-04-15 p-84b6c25ce6ec732945340123 (cited by lk-8751857c-1324-44b2-ab4f-0d3d19aea378)

```text
Art. 8. Artikel 1, 2, 5 en 6 treden in werking op 1 januari 2025.
```

### flemish-energy-premiums-amendment-ministerial-decree-2024-04-15 p-2f359b24198a90836dcdd65b (context by lk-8751857c-1324-44b2-ab4f-0d3d19aea378)

```text
Handtekening
Brussel, 15 april 2024.
De Vlaamse minister van Justitie en Handhaving, Omgeving, Energie en Toerisme,
Z. DEMIR
```

### flemish-energy-premiums-ministerial-decree-2022-05-20-last-version p-471adff1ea78faf71a4aa35d (context by lk-8751857c-1324-44b2-ab4f-0d3d19aea378)

```text
Art. 2.De nadere regels en technische vereisten, vermeld in artikel 6.4.1/1 tiende lid en artikel 6.4.1/5 achtste lid, van het Energiebesluit van 19 november 2010, zijn de volgende:
1° wat betreft de nieuw geplaatste dak- of zoldervloerisolatie, vermeld in artikel 6.4.1/1, eerste lid, 1° en in artikel 6.4.1/5, eerste lid, 1° van het Energiebesluit van 19 november 2010:
a) de Rd-waarde van een bestaande isolatielaag en van de afwerkingslaag mag niet mee worden verrekend om aan de minimumeis te komen;
b) de lambdawaarden die gebruikt worden voor de berekening van de Rd-waarde worden bepaald volgens de richtlijnen van NBN B 62-002 of ETA (Europese Technische Goedkeuring) of komen voor op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
c) de premie wordt berekend op basis van de dak- of zoldervloeroppervlakte die met het nieuw aangekochte isolatiemateriaal werd geïsoleerd en kan nooit het aantal vierkante meter aangekocht isolatiemateriaal overschrijden;
d) alleen isolatie van ruimtes die na het aanbrengen van de isolatie direct of indirect verwarmd zijn komt in aanmerking;
e) de premie is geldig voor ofwel dakisolatie ofwel zoldervloerisolatie binnen hetzelfde beschermd volume, niet voor beide;
f) zoldervloerisolatie wordt alleen als dakisolatie beschouwd wanneer het de vloer van een onverwarmde zolder betreft;
g) als het de isolatie van een hellend dak betreft, moet ook een dampscherm aanwezig zijn langs de binnenzijde van het gebouw;
h) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken, vermeld in artikel 3, tweede lid, 7° van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021, bevatten samen minstens:
1) de datum waarop de werken werden uitgevoerd;
2) de soort, het merk en het type van het isolatiemateriaal;
3) de kostprijs van het materiaal en de plaatsing;
4) het aantal vierkante meter isolatiemateriaal;
5) de dikte van het geplaatste isolatiemateriaal;
6) de Rd-waarde van het geplaatste isolatiemateriaal;
7) de vermelding of de isolatie werd aangebracht in het dak dan wel op de zoldervloer;
8) een verklaring dat de Rd-waarde van een bestaande isolatielaag en van de afwerkingslaag niet is mee verrekend;
9) een verklaring dat de lambdawaarden die gebruikt werden voor de berekening van de Rd-waarde werden bepaald volgens de richtlijnen van NBN B 62-002 of ETA (Europese Technische Goedkeuring) of voorkomen op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
10) een verklaring dat de ingediende facturen enkel betrekking hebben op isolatie van direct of indirect verwarmde ruimtes;
```

### flemish-energy-premiums-ministerial-decree-2022-05-20-last-version p-9c980ec94c6b85f69c3db011 (cited by lk-8751857c-1324-44b2-ab4f-0d3d19aea378)

```text
11) een verklaring dat, als het de isolatie van een zoldervloer betreft, het de vloer van een onverwarmde zolder betreft;
12) een verklaring dat, als het de isolatie van een hellend dak betreft, een dampscherm aanwezig is langs de binnenzijde;
13) als de dak- of zoldervloerisolatie werd aangebracht in een ander gebouw dan een premiewoning, woongebouw, collectief woongebouw of een nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw: een grondplan van het gebouw waar de isolatie werd aangebracht, met aanduiding van de betrokken oppervlaktes;
2° wat betreft de nieuw geplaatste spouwmuurisolatie, vermeld in artikel 6.4.1/1, eerste lid, 2° en in artikel 6.4.1/5, eerste lid, 2° van het Energiebesluit van 19 november 2010:
a) de spouw heeft een minimale breedte van 50 millimeter;
b) de volledige spouwbreedte moet worden opgevuld met het isolatiemateriaal;
c) de lambdawaarde van het gebruikte isolatiemateriaal mag hoogstens 0,065 W/m.K bedragen;
d) de lambdawaarden die gebruikt worden voor de berekening van de Rd-waarde worden bepaald volgens de richtlijnen van NBN B 62-002 of ETA (Europese Technische Goedkeuring) of komen voor op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
e) alleen isolatie van spouwmuren waarin nog geen isolatie aanwezig was, komt in aanmerking;
f) alleen isolatie van ruimtes die na het aanbrengen van de isolatie direct of indirect verwarmd zijn komt in aanmerking;
g) het isoleren van gemeenschappelijke muren, in het geval van een halfopen of gesloten bebouwing, komt niet in aanmerking;
h) de gebruikte materialen, plaatsingstechnieken en plaatsers moeten volledig voldoen aan de STS, vermeld in artikel 1, 1°, van het koninklijk besluit van 1 februari 2018 betreffende de statuten en de procedure voor de vaststelling van de Technische Specificaties. Punt 5.5 van de STS71-1 is daarbij niet van toepassing;
i) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken, vermeld in artikel 3, tweede lid, 7° van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021, bevatten samen minstens:
1) de datum waarop de werken werden uitgevoerd;
2) de soort, het merk en het type van het isolatiemateriaal;
3) de kostprijs van het materiaal en de plaatsing;
4) het aantal opgevulde vierkante meter;
5) de dikte van het gebruikte isolatiemateriaal;
6) de lambdawaarde van het gebruikte isolatiemateriaal;
7) een verklaring dat de lambdawaarden bepaald worden volgens de richtlijnen van NBN B62-002 of ETA (Europese Technische Goedkeuring) of voorkomen op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
```

### flemish-energy-premiums-ministerial-decree-2022-05-20-last-version p-b3e986ea14f41a3c50e5ec65 (context by lk-8751857c-1324-44b2-ab4f-0d3d19aea378)

```text
8) een verklaring van overeenkomstigheid waaruit blijkt dat is voldaan aan de STS, vermeld in 2°, h);
9) een verklaring dat de ingediende facturen enkel betrekking hebben op isolatie van een spouwmuur waarin nog geen isolatie aanwezig was;
10) een verklaring dat de ingediende facturen enkel betrekking hebben op isolatie van direct of indirect verwarmde ruimtes;
11) als de spouwmuurisolatie werd aangebracht in een ander gebouw dan een premiewoning, woongebouw, collectief woongebouw of een nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw: een grondplan van het gebouw waar de isolatie werd aangebracht, met aanduiding van de betrokken oppervlaktes;
3° wat betreft de nieuw geplaatste isolatie aan de buitenkant van een buitenmuur, vermeld in artikel 6.4.1/1, eerste lid, 3° en in artikel 6.4.1/5, eerste lid, 3° van het Energiebesluit van 19 november 2010:
a) de Rd-waarde van een bestaande isolatielaag en van de afwerkingslaag mag niet mee worden verrekend om aan de minimumeis te komen;
b) de lambdawaarden die gebruikt worden voor de berekening van de Rd-waarde worden bepaald volgens de richtlijnen van NBN B 62-002 of ETA (Europese Technische Goedkeuring) of komen voor op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
c) de premie wordt berekend op basis van de buitenmuuroppervlakte die met het nieuw aangekochte isolatiemateriaal werd geïsoleerd en kan nooit het aantal vierkante meter aangekocht isolatiemateriaal overschrijden;
d) alleen isolatie van ruimtes die na het aanbrengen van de isolatie direct of indirect verwarmd zijn komt in aanmerking;
e) het isoleren van gemeenschappelijke muren, in het geval van een halfopen of gesloten bebouwing, komt niet in aanmerking;
f) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken, vermeld in artikel 3, tweede lid, 7° van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021, bevatten samen minstens:
1) de datum waarop de werken werden uitgevoerd;
2) de soort, het merk en het type van het isolatiemateriaal;
3) de kostprijs van het materiaal en de plaatsing;
4) het aantal vierkante meter isolatiemateriaal;
5) de dikte van het geplaatste isolatiemateriaal;
6) de Rd-waarde van het geplaatste isolatiemateriaal;
7) een verklaring dat de Rd-waarde van een bestaande isolatielaag en van de afwerkingslaag niet is mee verrekend;
8) een verklaring dat de lambdawaarden die gebruikt werden voor de berekening van de Rd-waarde werden bepaald volgens de richtlijnen van NBN B 62-002 of ETA (Europese Technische Goedkeuring) of voorkomen op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
9) een verklaring dat de ingediende facturen enkel betrekking hebben op isolatie van direct of indirect verwarmde ruimtes;
```

### flemish-energy-premiums-ministerial-decree-2022-05-20 p-04f62a9842b7b00186b995a6 (context by lk-8751857c-1324-44b2-ab4f-0d3d19aea378)

```text
artikel 6.4.1/5 en artikel 6.4.1/5/1 van het Energiebesluit van 19 november 2010
```

### flemish-single-desk-premiums-decree-2022-02-04 p-61f8ea6441524262bcf766f9 (context by lk-8751857c-1324-44b2-ab4f-0d3d19aea378)

```text
Art. 8. Artikel 6.4.1, van hetzelfde besluit, vervangen bij het besluit van de Vlaamse Regering van 23 september 2011 en gewijzigd bij het besluit van de Vlaamse Regering van 29 november 2013, wordt vervangen door wat volgt:
"Art. 6.4.1. § 1. Elke elektriciteitsdistributienetbeheerder verleent de premies, vermeld in artikel 6.4.1/1 tot en met 6.4.1/5/2, § 2, van dit besluit. De beheerder van het plaatselijk vervoernet van elektriciteit verleent investeringssteun als vermeld in artikel 6.4.1/5/2, § 3, van dit besluit. De steun in deze onderafdeling wordt door de elektriciteitsdistributienetbeheerders en de beheerder van het plaatselijk vervoernet van elektriciteit verleend onder de voorwaarden, vermeld in de Verordening 1407/2013/EU.
§ 2. De begrippen en definities, vermeld in de volgende artikelen van de Vlaamse Codex Wonen van 2021 en het Besluit Vlaamse Codex Wonen van 2021, zijn van toepassing op artikel 6.4.1/1, 6.4.1/1/1, 6.4.1/5 en 6.4.1/5/1 van dit besluit:
1° de definitie van renovatie, vermeld in artikel 1.3, § 1, eerste lid, 41°, van de Vlaamse Codex Wonen van 2021;
2° de definitie van een woning, vermeld in artikel 1.3, § 1, eerste lid, 66°, van de Vlaamse Codex Wonen van 2021;
3° de definitie van een nieuwe premiewoning, vermeld in artikel 1.2, 86°, van het Besluit Vlaamse Codex Wonen van 2021;
4° de definitie van een premiewoning, vermeld in artikel 1.2, 105°, van het Besluit Vlaamse Codex Wonen van 2021;
5° de definitie van aanvraagdatum, vermeld in artikel 5.186, 1°, van het Besluit Vlaamse Codex Wonen van 2021.".
```

### flemish-single-desk-premiums-decree-2022-02-04 p-8737384beab149d8bd673e1c (cited by lk-8751857c-1324-44b2-ab4f-0d3d19aea378)

```text
Art. 9. Artikel 6.4.1/1 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 23 september 2011, vervangen bij het besluit van de Vlaamse Regering van 15 juli 2016, en het laatst gewijzigd bij het besluit van de Vlaamse Regering van 18 december 2020, wordt vervangen door wat volgt:
"Art. 6.4.1/1. Aan de investeerder die daarvoor een aanvraag indient, worden premies verleend voor de volgende categorieën van energiebesparende werkzaamheden in bestaande premiewoningen, woongebouwen en collectieve woongebouwen of andere gebouwen die geheel of gedeeltelijk worden herbestemd tot nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw, en die in het Vlaamse Gewest liggen:
1° een premie van 4 euro per m2 voor door een aannemer nieuw geplaatste dak- of zoldervloerisolatie, op voorwaarde dat de warmteweerstand Rd van de nieuw aangebrachte isolatielaag minimaal 4,5 m2K/W bedraagt;
2° een premie van 5 euro per m2 voor door een aannemer nieuw geplaatste spouwmuurisolatie in een buitenmuur, op voorwaarde dat de gebruikte materialen, de plaatsingstechnieken en de plaatsers volledig voldoen aan de STS, vermeld in artikel 1, 1°, van het Koninklijk Besluit van 1 februari 2018 betreffende de statuten en de procedure voor de vaststelling van de Technische Specificaties, voor de plaatsing van isolatie in spouwmuren;
3° een premie van 30 euro per m2 voor door een aannemer nieuw geplaatste isolatie aan de buitenkant van een buitenmuur, op voorwaarde dat de warmteweerstand Rd van de nieuw aangebrachte isolatielaag minimaal 3 m2K/W bedraagt;
4° een premie van 15 euro per m2 voor door een aannemer nieuw geplaatste isolatie aan de binnenkant van een buitenmuur, op voorwaarde dat de warmteweerstand van de nieuw aangebrachte isolatielaag minimaal 2 m2K/W bedraagt. De uitgevoerde werkzaamheden moeten worden begeleid door een architect die ingeschreven is in de tabel van de Orde van Architecten en die een controletaak uitoefent op de werkzaamheden, of de isolatiematerialen moeten worden geplaatst door een aannemer waarvan op het ogenblik van de uitvoering minstens de zaakvoerder of een werknemer beschikt over een certificaat van bekwaamheid als vermeld in artikel 8.5.1, § 1, 8°, van dit besluit. Als de voormelde aannemer niet beschikt over het voormelde certificaat van bekwaamheid, moet de kwaliteitsvolle uitvoering gevalideerd worden door een persoon die beschikt over een certificaat van bekwaamheid als vermeld in artikel 8.5.1, § 1, 8° van dit besluit;
5° een premie van 6 euro per m2 voor door een aannemer nieuw geplaatste vloerisolatie op volle grond of nieuw geplaatste isolatie op het plafond van een kelder of een verluchte ruimte onder een verwarmde ruimte, op voorwaarde dat de warmteweerstand van de nieuw aangebrachte isolatielaag minimaal 2 m2K/W bedraagt;
6° een premie van 16 euro per m2 voor door een aannemer nieuw geplaatste oppervlakte beglazing, op voorwaarde dat de nieuw geplaatste beglazing een warmtedoorgangscoëfficiënt U van maximaal 1,0 W/m2K heeft.
De premies, vermeld in het eerste lid, worden telkens begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw.
Voor huishoudelijke afnemers die zijn aangesloten op het elektriciteitsdistributienet met toepassing van het uitsluitend nachttarief, zijn de volgende verhogingen van toepassing op eindfacturen vanaf 1 januari 2021 en premieaanvragen ingediend tot en met 31 december 2025:
1° de premie, vermeld in het eerste lid, 1°, wordt verhoogd met 2 euro per m2;
2° de premie, vermeld in het eerste lid, 2°, wordt verhoogd met 2,5 euro per m2;
3° de premie, vermeld in het eerste lid, 3°, wordt verhoogd met 15 euro per m2;
4° de premie, vermeld in het eerste lid, 4°, wordt verhoogd met 7,5 euro per m2;
5° de premie, vermeld in het eerste lid, 5°, wordt verhoogd met 3 euro per m2;
6° de premie, vermeld in het eerste lid, 6°, wordt verhoogd met 8 euro per m2.
De som van de premie, vermeld in het eerste lid, en de verhoging, vermeld in het derde lid, is begrensd tot 50% van de investeringskosten, vermeld op de betreffende facturen, exclusief btw.
De premie voor nieuw geplaatste dak- of zoldervloerisolatie, vermeld in het eerste lid, 1°, wordt verhoogd met 8 euro per m2 als de plaatsing van de dak- of zoldervloerisolatie wordt voorafgegaan door de verwijdering van asbesthoudende dakbedekking of een asbesthoudend onderdak. De verhoging is van toepassing op eindfacturen vanaf 1 januari 2021. De som van de premie, vermeld in het eerste lid, 1°, de verhoging, vermeld in het derde lid, 1°, in voorkomend geval, en de verhoging, vermeld in dit lid, is begrensd tot 50% van de investeringskosten, vermeld op de betreffende facturen, exclusief btw.
De premie voor nieuw geplaatste isolatie aan de buitenkant van een buitenmuur, vermeld in het eerste lid, 3°, wordt verhoogd met 8 euro per m2 als de plaatsing van isolatie aan de buitenkant van een buitenmuur wordt voorafgegaan door de verwijdering van asbesthoudende gevelbekleding. De verhoging is van toepassing op eindfacturen vanaf 1 januari 2021 tot en met 31 december 2022. De som van de premie, vermeld in het eerste lid, 3°, de verhoging, vermeld in het derde lid, 3°, in voorkomend geval, en de verhoging, vermeld in dit lid, is begrensd tot 50% van de investeringskosten, vermeld op de betreffende facturen, exclusief btw.
Opdat de verwijdering van asbest, vermeld in het vijfde en zesde lid, wordt beschouwd als voorafgaand aan de plaatsing van nieuwe isolatie, moet voldaan zijn aan de volgende voorwaarden:
```

### flemish-single-desk-premiums-decree-2022-02-04 p-028db72101fd64b00df505dc (context by lk-8751857c-1324-44b2-ab4f-0d3d19aea378)

```text
1° de eindfacturen van de investeringen in enerzijds dak- of zoldervloerisolatie of muurisolatie en anderzijds asbestverwijdering liggen niet meer dan twaalf maanden uit elkaar;
2° de eindfactuur van de eerste investering is niet vroeger gedateerd dan 1 januari 2021.
In afwijking van het eerste lid, 3°, bedraagt de premie voor door een aannemer nieuw geplaatste isolatie aan de buitenkant van een buitenmuur 15 euro per m2 voor eindfacturen tot en met 31 december 2020. De premie is begrensd tot 40% van de investeringskosten, vermeld op de betreffende facturen, exclusief btw.
In afwijking van het eerste lid, 6°, bedraagt de premie voor door een aannemer nieuw geplaatste oppervlakte beglazing 8 euro per m2 voor eindfacturen tot en met 31 december 2020. De premie is begrensd tot 40% van de investeringskosten, vermeld op de betreffende facturen, exclusief btw.
De minister kan nadere regels bepalen en technische vereisten vastleggen waaraan de werkzaamheden, de producten en de gebouwschildelen, vermeld in het eerste, vijfde en zesde lid, of de uitvoerders van de werkzaamheden, respectievelijk de plaatsers van die werkzaamheden en producten moeten voldoen om in aanmerking te komen voor de premies, vermeld in het eerste lid, 1° tot en met 6°. De minister kan nadere regels bepalen en technische vereisten vastleggen waaraan de werkzaamheden, producten en installaties, of de uitvoerders respectievelijk plaatsers van de werkzaamheden, producten en installaties moeten voldoen om in aanmerking te komen voor de verhoogde premies, vermeld in het vijfde en zesde lid. De minister kan nadere regels bepalen voor de wijze waarop de asbestverwijdering kan worden aangetoond en kan de verhoogde isolatiepremies, vermeld in het vijfde lid, koppelen aan het onderzoek van de haalbaarheid van een zonnedak. De minister kan bepalen welke investeringskosten in aanmerking komen voor de premies, vermeld in het eerste lid.".
```

### flemish-single-desk-premiums-decree-2022-02-04 p-10b8243bc8adc8a568eddf2f (context by lk-8751857c-1324-44b2-ab4f-0d3d19aea378)

```text
Art. 18. Artikel 6.4.1/4 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 23 september 2011 en het laatst gewijzigd bij het besluit van de Vlaamse Regering van 11 december 2020, wordt vervangen door wat volgt:
"Art. 6.4.1/4. De elektriciteitsdistributienetbeheerder biedt een premie van 200 euro voor energiezuinige huishoudtoestellen:
1° aan elke beschermde afnemer die erom verzoekt, in de vorm van een kortingsbon ter waarde van 200 euro voor de aankoop van een nieuwe energiezuinige koelkast met of zonder vriesvak, een nieuwe energiezuinige wasmachine, een nieuwe energiezuinige diepvriezer of een nieuwe energiezuinige droogkast;
2° aan een niet-commerciële instelling of publiekrechtelijke rechtspersoon die erom verzoekt, in het kader van de verhuur met inbegrepen service- en reparatiekosten op een termijn van tien jaar van een nieuwe energiezuinige koelkast met of zonder vriesvak, een nieuwe energiezuinige wasmachine, een nieuwe energiezuinige diepvriezer of een nieuwe energiezuinige droogkast aan een beschermde afnemer en als die verhuur onderdeel vormt van een traject met het oog op begeleiding bij het aanpakken van energiearmoede.
Het VEKA bepaalt, rekening houdend met de Europese energielabels die aan koelkasten, diepvriezers, droogkasten en wasmachines worden toegekend, het minimale kwaliteitslabel waaraan de toestellen moeten voldoen.
Binnen een periode van vierentwintig maanden kan de premie vermeld in het eerste lid, in de vorm van een kortingsbon voor de aankoop per uitvoeringsadres niet meer dan vier keer worden aangevraagd en maar een keer voor hetzelfde type toestel. Bijkomende aanvragen binnen diezelfde periode komen in geen geval in aanmerking voor de kortingsbonnen vermeld in het eerste lid.".
```

### flemish-single-desk-premiums-decree-2022-02-04 p-4bd7238da36d2fdc080c179c (cited by lk-8751857c-1324-44b2-ab4f-0d3d19aea378; excerpt; retrieve the complete passage with source.passages)

```text
Art. 19. Artikel 6.4.1/5 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 23 september 2011 en het laatst gewijzigd bij het besluit van de Vlaamse Regering van 9 juli 2021, wordt vervangen door wat volgt:
"Art. 6.4.1/5. Aan de investeerder die daarvoor een aanvraag indient, worden premies verleend voor de volgende categorieën van energiebesparende werkzaamheden in andere bestaande gebouwen dan premiewoningen, woongebouwen en collectieve woongebouwen, of gebouwen die geheel of gedeeltelijk worden herbestemd tot nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw, en die in het Vlaamse Gewest liggen:
1° een premie van 4 euro per m2 voor door een aannemer nieuw geplaatste dak- of zoldervloerisolatie, op voorwaarde dat de warmteweerstand Rd van de nieuw aangebrachte isolatielaag minimaal 4,5 m2K/W bedraagt;
2° een premie van 5 euro per m2 voor door een aannemer nieuw geplaatste spouwmuurisolatie in een buitenmuur, op voorwaarde dat de gebruikte materialen, de plaatsingstechnieken en de plaatsers volledig voldoen aan de STS, vermeld in artikel 1, 1°, van het Koninklijk Besluit van 1 februari 2018 betreffende de statuten en de procedure voor de vaststelling van de Technische Specificaties, voor de plaatsing van isolatie in spouwmuren;
3° een premie van 30 euro per m2 voor door een aannemer nieuw geplaatste isolatie aan de buitenkant van een buitenmuur, op voorwaarde dat de warmteweerstand Rd van de nieuw aangebrachte isolatielaag minimaal 3 m2K/W bedraagt;
4° een premie van 15 euro per m2 voor door een aannemer nieuw geplaatste isolatie aan de binnenkant van een buitenmuur, op voorwaarde dat de warmteweerstand van de nieuw aangebrachte isolatielaag minimaal 2 m2K/W bedraagt. De uitgevoerde werkzaamheden moeten worden begeleid door een architect die ingeschreven is in de tabel van de Orde van Architecten en die een controletaak uitoefent op de werkzaamheden, of de isolatiematerialen moeten worden geplaatst door een aannemer waarvan op het ogenblik van de uitvoering minstens de zaakvoerder of een werknemer beschikt over een certificaat van bekwaamheid als vermeld in artikel 8.
[... 4197 characters after]
```

### flemish-single-desk-premiums-decree-2022-02-04 p-47db456af5ceb687e608594b (context by lk-8751857c-1324-44b2-ab4f-0d3d19aea378)

```text
Art. 20. In titel VI, hoofdstuk IV, afdeling I, onderafdeling 1, van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 23 september 2011 en het laatst gewijzigd bij het besluit van 9 juli 2021, wordt een artikel 6.4.1/5/1 ingevoegd, dat luidt als volgt:
"Art. 6.4.1/5/1. Aan de investeerder die daarvoor een aanvraag indient, worden de volgende premies verleend voor de volgende categorieën van energiebesparende werkzaamheden in andere bestaande gebouwen dan premiewoningen, woongebouwen of collectieve woongebouwen, of gebouwen die geheel of gedeeltelijk worden herbestemd tot nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw, en die in het Vlaamse Gewest liggen:
1° een premie van 200 euro per m2 apertuuroppervlakte voor een door een aannemer nieuw geplaatst thermisch zonnecollectorsysteem voor de productie van sanitair warm water, beperkt tot 20.000 euro per geplaatste installatie;
2° een premie voor een door een aannemer nieuw geplaatste warmtepomp, volgens de volgende criteria:
type warmtepomp premie naargelang het elektrische compressorvermogen dan wel het geïnstalleerde gasvermogen, uitgedrukt in kW
geothermische warmtepomp 1) tot en met 10 kW: 4000 euro
2) hoger dan 10 kW tot en met 25 kW: 4000 euro + 800 euro * (vermogen-10)
3) hoger dan 25 kW tot en met 45 kW: 16.000 euro + 600 euro (vermogen-25)
4) hoger dan 45 kW tot en met 60 kW: 28.000 euro + 400 euro * (vermogen-45)
5) hoger dan 60 kW tot en met 100 kW: 34.000 euro + 200 euro * (vermogen-60)
6) hoger dan 100 kW: 42.000 euro + 150 euro * (vermogen-100) met een maximum van 57.000 euro
lucht-waterwarmtepomp 1) tot en met 10 kW: 2250 euro
2) hoger dan 10 kW tot en met 25 kW: 2250 euro + 450 euro * (vermogen-10)
3) hoger dan 25 kW tot en met 45 kW: 9000 euro + 345 euro (vermogen-25)
4) hoger dan 45 kW tot en met 60 kW: 15.900 euro + 240 euro * (vermogen-45)
5) hoger dan 60 kW tot en met 100 kW: 19.500 euro + 165 euro * (vermogen-60)
6) hoger dan 100 kW: 26.100 euro + 90 euro * (vermogen-100) met een maximum van 32.250 euro
lucht-luchtwarmtepomp 1) tot en met 10 kW: 300 euro
2) hoger dan 10 kW tot en met 25 kW: 300 euro + 60 euro * (vermogen-10)
3) hoger dan 25 kW tot en met 45 kW: 1200 euro + 46 euro (vermogen-25)
```

### flemish-single-desk-premiums-decree-2022-02-04 p-e2f10d36345a7cc5ce3a3e76 (context by lk-8751857c-1324-44b2-ab4f-0d3d19aea378)

```text
Art. 5.188. De bewoner mag op de aanvraagdatum houder van het zakelijk recht zijn van een andere woning of een ander gebouw naast de premiewoning.
Afdeling 3. - Voorwaarden voor de premiewoning en de in aanmerking te nemen werkzaamheden
```

### flemish-single-desk-premiums-decree-2022-02-04 p-83be7406a5bafaf5da70f3f8 (cited by lk-8751857c-1324-44b2-ab4f-0d3d19aea378)

```text
Art. 5.189. § 1. De werkzaamheden moeten erop gericht zijn de premiewoning minstens te doen beantwoorden aan de normen die vastgesteld zijn met toepassing van artikel 3.1 van de Vlaamse Codex Wonen van 2021 en door of krachtens artikel 6.4.1/1 van het Energiebesluit van 19 november 2010.
§ 2. De werkzaamheden die in aanmerking komen voor een premie, worden hierna limitatief opgesomd in de volgende categorieën:
1° dakrenovatie:
a) het aanbrengen van dak- of zoldervloerisolatie die voldoet aan de criteria door of krachtens artikel 6.4.1/1, 1°, van het Energiebesluit van 19 november 2010;
b) de afbraak van dakstructuren en de vervanging door draagkrachtige elementen;
c) de verwijdering van asbesthoudende dakbedekking of een asbesthoudend onderdak;
d) het aanbrengen van een onderdak bij hellende daken en de waterdichte bedekking;
e) de behandeling van houten dakstructuren tegen zwammen en insecten;
f) het plaatsen van dakdoorbrekingen, zoals de dak(vlak)ramen, de lichtkoepels die voorzien zijn van glas met een warmtegeleidingscoëfficiënt (Ug) van maximaal 1,0 W/m2K en de lichtkokers;
g) het vervangen en plaatsen van dakgoten en afvoerpijpen;
2° buitenmuurrenovatie:
a) het aanbrengen van buitenmuurisolatie volgens de criteria door of krachtens artikel 6.4.1/1, 2°, van het Energiebesluit van 19 november 2010;
b) het aanbrengen van buitenmuurisolatie volgens de criteria door of krachtens artikel 6.4.1/1, 3°, van het Energiebesluit van 19 november 2010;
c) het aanbrengen van buitenmuurisolatie volgens de criteria door of krachtens artikel 6.4.1/1, 4°, van het Energiebesluit van 19 november 2010;
d) de afbraak van buitenmuren en de vervanging door nieuwe muren, inclusief de dragende of steunende elementen in die muren, zoals kolommen, balken en lateien, samen met het aanbrengen van buitenmuurisolatie, vermeld in punt a), b), of c);
e) de verwijdering van asbesthoudende gevelbekleding;
f) de behandeling van buitenmuren tegen optrekkend vocht door een waterkerende laag te plaatsen of de muren te injecteren met producten die de muur waterdicht maken;
g) de behandeling van de muren tegen kelder- of huiszwam;
h) de afbraak van borstweringen of balustrades bij balkons en de plaatsing van nieuwe borstweringen of balustrades bij balkons;
i) de natte of droge bepleistering op de binnenkant van de buitenmuren (gips-, kalk- en leembepleistering), samen met het aanbrengen van muurisolatie, vermeld in punt c);
```

### flemish-single-desk-premiums-decree-2022-02-04 p-686931ac24f2021a5a9fbb07 (cited by lk-8751857c-1324-44b2-ab4f-0d3d19aea378)

```text
j) de afwerking van buitenmuren met gevelsteen, gevelbekleding of -bepleistering in speciaal daartoe bestemde materialen, samen met het aanbrengen van buitenmuurisolatie, vermeld in punt b), en c);
3° renovatie van buitenschrijnwerk:
a) de afbraak van ramen en buitendeuren en de plaatsing van oppervlakte beglazing volgens de criteria door of krachtens artikel 6.4.1/1, 6°, van het Energiebesluit van 19 november 2010;
b) het plaatsen van volle buitendeuren met een maximale U-waarde van 2,0 W/m2K;
c) de afbraak van borstweringen of balustrades bij lage ramen en de plaatsing van nieuwe borstweringen of balustrades bij lage ramen;
4° renovatie van vloeren en funderingen:
a) nieuw geplaatste vloerisolatie op volle grond of nieuw geplaatste isolatie op het plafond van een kelder of een verluchte ruimte onder een verwarmde ruimte volgens de criteria door of krachtens artikel 6.4.1/1, 5°, van het Energiebesluit van 19 november 2010;
b) de afbraak en opbouw van draagvloeren op het gelijkvloers, met inbegrip van het verwijderen van asbest, samen met de werkzaamheden, vermeld in punt a) en d);
c) het aanbrengen van een dekvloer, ook chape genoemd, samen met de werkzaamheden, vermeld in punt b);
d) het plaatsen van fundering en de behandeling van stabiliteitsproblemen;
e) de behandeling van draagvloeren tegen zwammen en insecten;
f) de behandeling van ondergrondse muren tegen insijpelend vocht.
5° binnenrenovatie:
a) de afbraak van binnenmuren en de vervanging door nieuwe muren, inclusief de dragende of steunende elementen in die muren, zoals kolommen, balken en lateien;
b) de afbraak en opbouw van draagkrachtige vloerelementen en dekvloeren tussen de woonverdiepingen;
c) de behandeling van binnenmuren tegen optrekkend vocht door een waterkerende laag te plaatsen of de muren te injecteren met producten die de muur waterdicht maken;
d) de behandeling van de muren tegen kelder- of huiszwam;
e) de natte of droge bepleistering op de binnenmuren, de binnenkant van de buitenmuren met gips-, kalk- en leembepleistering, de onderkant van draagvloeren en de onderkant van de dakstructuren;
f) het plaatsen van vaste trappen in de woning zodat de verbinding tussen de verdiepingen veilig beloopbaar is, met inbegrip van het plaatsen van leuningen en borstweringen;
6° technische installaties: elektriciteit, leidingen en sanitair:
```

### flemish-single-desk-premiums-decree-2022-02-04 p-cb2bae041fa8eaa6e93c98cb (context by lk-8751857c-1324-44b2-ab4f-0d3d19aea378)

```text
a) elektrische installatie: het aanbrengen of vervangen van de elementen om stroom en telecommunicatie te verdelen in de woning, inclusief de aansluiting op het openbare net en de plaatsing van de meetinstallatie voor elektriciteit. De conformiteit van de installatie met het Algemeen Reglement op de Elektrische Installaties moet aangetoond worden met een attest van een erkend keuringsorgaan dat dateert van na de uitgevoerde werken en voor de aanvraagdatum;
b) het vervangen van de leidingen van de centrale verwarming;
c) sanitaire uitrusting:
1) het vernieuwen van leidingen en afvoeren;
2) het plaatsen en vervangen van een regenwaterinstallatie, samen met de werkzaamheden, vermeld in punt 1);
3) de vernieuwing van de bestaande sanitaire toestellen of de plaatsing van maximaal één douche, één ligbad, twee wastafels en één wc, als die nog niet aanwezig zijn in de woning, samen met de werkzaamheden, vermeld in punt 1);
Als de werkzaamheden, vermeld in het eerste lid, 3°, a), niet vergunningsplichtig zijn of niet onderworpen zijn aan de meldingsplicht, vermeld in de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009, moet voor buitenschrijnwerk voldaan worden aan de ventilatievoorzieningen in woongebouwen, vermeld in bijlage IX van het Energiebesluit van 19 november 2010.
De minister kan nadere regels bepalen en technische vereisten vastleggen waaraan de werkzaamheden, vermeld in het eerste lid, moeten voldoen.
§ 3. De werkzaamheden, vermeld in paragraaf 2, eerste lid, 1°, b), tot en met g), komen alleen in aanmerking als ze samen worden uitgevoerd met het werk, vermeld in paragraaf 2, eerste lid, 1°, a), of als de aanvrager kan aantonen dat de premiewoning al voldoet aan het niveau van isolatie, vermeld in artikel 6.4.1/1, 1° van het Energiebesluit van 19 november 2010.
De werkzaamheden, vermeld in paragraaf 2, eerste lid, 2°, e) tot en met h), komen alleen in aanmerking als ze samen worden uitgevoerd met de werkzaamheden, vermeld in paragraaf 2, eerste lid, 2°, a), b), of c), of als de aanvrager kan aantonen dat de buitenmuur waarop de werken, vermeld in paragraaf 2, eerste lid, 2°, e), tot en met h), betrekking hebben, voldoet aan het niveau van isolatie, vermeld in artikel 6.4.1/1, 2°, 3° of 4° van het Energiebesluit van 19 november 2010.
De werkzaamheden, vermeld in paragraaf 2, eerste lid, 3°, c), komen alleen in aanmerking als ze samen worden uitgevoerd met de werkzaamheden, vermeld in paragraaf 1, eerste lid, 3°, a), of als de aanvrager kan aantonen dat de lage ramen waarvoor de nieuwe borstwering of balustrade wordt geplaatst, voldoen aan het niveau van beglazing, vermeld in artikel 6.4.1/1, 6°, van het Energiebesluit van 19 november 2010.
De werkzaamheden, vermeld in paragraaf 2, eerste lid, 4°, d), tot en met f), komen alleen in aanmerking als ze samen worden uitgevoerd met de werkzaamheden, vermeld in paragraaf 2, eerste lid, 4°, a), of als de aanvrager kan aantonen dat de werkzaamheden, vermeld in paragraaf 2, eerste lid, 4°, a), al zijn uitgevoerd volgens het niveau van isolatie, vermeld in artikel 6.4.4/1, 5°, van het Energiebesluit van 19 november 2010.
§ 4. De werkzaamheden moeten worden uitgevoerd conform de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009 en het Energiedecreet van 8 mei 2009. Het agentschap kan een onderzoek ter plaatse instellen om na te gaan of de werken voldoen aan de voorwaarden en effectief zijn uitgevoerd.
§ 5. Als de werkzaamheden, vermeld in paragraaf 2, eerste lid, betrekking hebben op een bestaande of nieuwe zorgwoning met toepassing van artikel 4.2.4 van de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009, en waarbij de ondergeschikte wooneenheid zich bevindt in de premiewoning of in een vrijstaand bijgebouw van de premiewoning, wordt de tegemoetkoming voor de zorgwoning berekend per categorie van werkzaamheden, vermeld in paragraaf 2, eerste lid, ongeacht of de werkzaamheden betrekking hebben op de hoofdwooneenheid of op de ondergeschikte wooneenheid, of op beide samen.
§ 6. Het in aanmerking te nemen investeringsbedrag is de kostprijs van de werken, exclusief btw, zoals vermeld op de facturen, vermeld in artikel 5.191, § 1 en bedraagt minstens 1.000 euro, exclusief btw, per categorie van werkzaamheden, vermeld in paragraaf 2.
Het in aanmerking te nemen investeringsbedrag bedraagt maximaal:
1° 11.500,00 euro, exclusief btw voor de categorie, vermeld in paragraaf 2, eerste lid, 1° ;
2° 12.000,00 euro, exclusief btw, voor de categorie, vermeld in paragraaf 2, eerste lid, 2° ;
3° 11.000,00 euro, exclusief btw, voor de categorie, vermeld in paragraaf 2, eerste lid, 3° ;
4° 3.000,00 euro, exclusief btw, voor de categorie, vermeld in paragraaf 2, eerste lid, 4° ;
```

### flemish-single-desk-premiums-decree-2022-02-04 p-c4f54c41d235926833206d26 (context by lk-8751857c-1324-44b2-ab4f-0d3d19aea378)

```text
Art. 45. Tot en met 30 juni 2023 worden de erkende sociale verhuurkantoren die nog niet zijn omgevormd tot woonmaatschappijen, voor de toepassing van boek 5, deel 5, titel 3, hoofdstuk 1, van het Besluit Vlaamse Codex Wonen van 2021 en artikel 35 van dit besluit gelijkgesteld met woonmaatschappijen.
Tot en met 30 juni 2023 worden de erkende sociale huisvestingsmaatschappijen die nog niet zijn omgevormd tot woonmaatschappijen, voor de toepassing van artikel 6.4.1/6, § 6 van het Energiebesluit van 19 november 2010, gelijkgesteld met woonmaatschappijen.
```

### flemish-single-desk-premiums-decree-2022-02-04 p-1697e59ffd9b2af88223e8f9 (cited by lk-8751857c-1324-44b2-ab4f-0d3d19aea378)

```text
Art. 46. Met behoud van toepassing van artikel 12.3.7 en 12.3.27 van het Energiebesluit van 19 november 2010 blijven artikel 6.4.1 tot en met 6.4.1/9 van het Energiebesluit van 19 november 2010, in de lezing voorafgaand aan het vervangen of wijzigen ervan bij artikel 6 tot en met 23 van dit besluit, van toepassing op de premies die bij de elektriciteitsdistributienetbeheerders zijn aangevraagd vóór 1 juli 2022.
Investeringen waarvoor door de elektriciteitsdistributienetbeheerder een premie werd toegekend volgens de bepalingen van artikel 6.4.1 tot en met 6.4.1/9 en artikel 12.3.7 van het Energiebesluit van 19 november 2010, in de lezing voorafgaand aan het vervangen of wijzigen ervan bij artikel 6 tot en met 23 van dit besluit, komen niet in aanmerking voor een premie volgens artikel 6.4.1 tot en met 6.4.1/9 en artikel 12.3.7 van het Energiebesluit van 19 november 2010 zoals gewijzigd bij hoofdstuk 2 van dit besluit, noch voor een tegemoetkoming volgens Boek 5, Deel 5, Titel 3, hoofdstuk 1 van het Besluit Vlaamse Codex Wonen van 2021, zoals gewijzigd volgens hoofdstuk 3 van dit besluit.
```

### flemish-single-desk-premiums-decree-2022-02-04 p-e0426e206c5b8e46200ec9d7 (context by lk-8751857c-1324-44b2-ab4f-0d3d19aea378)

```text
Art. 47. De bepalingen van boek 5, deel 5, titel 3, hoofdstuk 1, van het Besluit Vlaamse Codex Wonen van 2021, zoals van kracht op 30 juni 2022, blijven van toepassing op de aanvragen tot tegemoetkoming die conform de vermelde bepalingen zijn aangevraagd vóór 1 juli 2022.
```

### flemish-single-desk-premiums-decree-2022-02-04 p-edceb24f1bbd94dae9296874 (context by lk-8751857c-1324-44b2-ab4f-0d3d19aea378)

```text
De investeringssteun is afhankelijk van de berekende terugverdientermijn in de energiestudie of energieaudit die door de beheerder van het plaatselijk vervoernet van elektriciteit is goedgekeurd. Bij nieuwe installaties of uitbreidingen worden enkel de meerkosten en de meerbesparing ten opzichte van de standaardinvestering in rekening gebracht, met een totaal jaarlijks maximum van 200.000 euro per eindafnemer en per site. De afnemer die eigenaar, vruchtgebruiker, huurder of verhuurder is van andere gebouwen dan woningen, wooneenheden of woongebouwen die zijn aangesloten op het plaatselijk vervoernet van elektriciteit, moet de energiestudie of energieaudit, alvorens de investering uit te voeren, ter goedkeuring voorleggen aan de beheerder van het plaatselijk vervoernet van elektriciteit. Als na controle blijkt dat de bespaarde hoeveelheid primaire energie of de terugverdientermijn verkeerd is berekend in de energiestudie of energieaudit, wordt de steun toegekend op basis van de gecorrigeerde hoeveelheid primaire energiebesparing en de gecorrigeerde terugverdientermijn. Als na controle blijkt dat de terugverdientermijn kleiner is dan of gelijk aan twee jaar, wordt de premie niet toegekend. De minister kan de hoogte van de investeringssteun nader bepalen afhankelijk van de goedgekeurde terugverdientermijn.
De investeringssteun kan niet worden gecumuleerd met andere premies of groenestroomcertificaten of warmtekrachtcertificaten van de Vlaamse overheid voor dezelfde investering. Cumulatie met waarborgen die verleend zijn door de Vlaamse overheid, of ecologiesteun voor dezelfde investering is wel toegelaten.
De minister kan nadere regels bepalen en technische vereisten vastleggen waaraan de werkzaamheden, producten en installaties, vermeld in het eerste lid, of de uitvoerders respectievelijk aannemers van die werkzaamheden, producten en installaties moeten voldoen om in aanmerking te komen voor de investeringssteun.
§ 5. De premie vermeld in paragraaf 1, wordt altijd begrensd tot maximum 40% van de in aanmerking komende investeringskosten, exclusief btw. Elke individuele premie, vermeld in paragraaf 2, 3 en 4, kan nooit hoger zijn dan het factuurbedrag exclusief btw.
De premies, vermeld in paragraaf 1, kunnen alleen worden uitbetaald voor facturen die zijn gedateerd in de periode van 24 maanden die voorafgaan aan de datum van de indiening van de aanvraag.
De premies, vermeld in paragraaf 2 en 4, worden pas uitbetaald als de facturen voor de uitgevoerde investeringen die zijn aangegeven in de energiestudie of energieaudit, worden voorgelegd. Die facturen moeten gedateerd zijn na de datum van de uitvoering van de energieaudit of de energiestudie en mogen daarenboven maximaal één jaar oud zijn op de datum van de indiening van de factuur.
§ 6. In afwijking van paragraaf 1, 2, 3 en 4 wordt de premie niet verleend aan een afnemer die behoort tot een doelgroep waarvoor de Vlaamse Regering een energiebeleidsovereenkomst definitief heeft goedgekeurd, die de afnemer niet heeft ondertekend of niet naleeft.".
```

### flemish-single-desk-premiums-decree-2022-02-04 p-4acd3ff82dcc79a686f5f91f (cited by lk-8751857c-1324-44b2-ab4f-0d3d19aea378)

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

### flemish-single-desk-premiums-decree-2022-02-04 p-6478303d359629789875e008 (context by lk-8751857c-1324-44b2-ab4f-0d3d19aea378)

```text
Art. 24. In titel VI, hoofdstuk IV, afdeling I, onderafdeling 1, van hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 4 februari 2022, wordt een artikel 6.4.1/6/1 ingevoegd, dat luidt als volgt:
"Art. 6.4.1/6/1. In afwijking van artikel 6.4.1/1, eerste lid, 1° tot en met 6°, worden voor de categorieën van energiebesparende werkzaamheden, vermeld in artikel 6.4.1/1, eerste lid, 1° tot en met 6°, de tegemoetkomingen, vermeld in artikel 5.191 van het Besluit Vlaamse Codex Wonen van 2021, toegekend aan:
1° de bewoners, vermeld in artikel 5.186, eerste lid, 3°, van het Besluit Vlaamse Codex Wonen van 2021, die voldoen aan de inkomensgrenzen, vermeld in artikel 5.187 van het Besluit Vlaamse Codex Wonen van 2021, met uitzondering van de energiebesparende werkzaamheden uitgevoerd in een woongebouw, vermeld in artikel 6.4.1/1, eerste lid, 1° tot en met 5° ;
2° de bewoners, vermeld in artikel 5.186, eerste lid, 3°, van het Besluit Vlaamse Codex Wonen van 2021, die voldoen aan de inkomensgrenzen, vermeld in artikel 5.187 van het Besluit Vlaamse Codex Wonen van 2021, met uitzondering van de energiebesparende werkzaamheden, vermeld in artikel 6.4.1/1, eerste lid, 6°, uitgevoerd in de gemeenschappelijke delen van een woongebouw;
3° de verhuurders, vermeld in artikel 5.186, eerste lid, 8° van het Besluit Vlaamse Codex Wonen van 2021.
In afwijking van het eerste lid komen de bewoners, vermeld in artikel 5.186, eerste lid, 3°, van het Besluit Vlaamse Codex Wonen van 2021, die voldoen aan de inkomensgrenzen, vermeld in artikel 5.187 van het Besluit Vlaamse Codex Wonen van 2021, en de verhuurders, vermeld in artikel 5.186, eerste lid, 8°, van het Besluit Vlaamse Codex Wonen van 2021, wel in aanmerking voor de premie, vermeld in artikel 6.4.1/1, eerste lid, 6°, als niet voldaan is aan de ventilatievoorzieningen in woongebouwen, vermeld in bijlage IX van het Energiebesluit van 19 november 2010, voor zover de plaatsing van de nieuwe oppervlaktebeglazing niet vergunningsplichtig is of niet onderworpen aan de meldingsplicht, conform de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009.
De verhogingen, vermeld in artikel 6.4.1/1, derde, vierde, vijfde en zesde lid, worden ook toegekend aan:
1° de bewoners, vermeld in artikel 5.186, eerste lid, 3°, van het Besluit Vlaamse Codex Wonen van 2021, die voldoen aan de inkomensgrenzen, vermeld in artikel 5.187 van het Besluit Vlaamse Codex Wonen van 2021, met uitzondering van de energiebesparende werkzaamheden, vermeld in artikel 6.4.1/1, eerste lid, 1° tot en met 5°, uitgevoerd in een woongebouw;
2° de bewoners, vermeld in artikel 5.186, eerste lid, 3°, van het Besluit Vlaamse Codex Wonen van 2021, die voldoen aan de inkomensgrenzen, vermeld in artikel 5.187 van het Besluit Vlaamse Codex Wonen van 2021, met uitzondering van de energiebesparende werkzaamheden, vermeld in artikel 6.4.1/1, eerste lid, 6°, uitgevoerd in de gemeenschappelijke delen van een woongebouw;
3° de verhuurders, vermeld in artikel 5.186, eerste lid, 8° van het Besluit Vlaamse Codex Wonen van 2021, met uitzondering van de energiebesparende werken, vermeld in artikel 6.4.1/1, 1° tot en met 5°, uitgevoerd in een woongebouw in gedwongen mede-eigendom waarvoor een vereniging van mede-eigenaars is opgericht;
4° de verhuurders, vermeld in artikel 5.186, eerste lid, 8° van het Besluit Vlaamse Codex Wonen van 2021, met uitzondering van de energiebesparende werken, vermeld in artikel 6.4.1/1, 6°, uitgevoerd in de gemeenschappelijke delen van een woongebouw in gedwongen mede-eigendom waarvoor een vereniging van mede-eigenaars is opgericht.
In dit artikel wordt verstaan onder gemeenschappelijke delen: de delen van een woongebouw die niet tot het privatieve gedeelte van een wooneenheid of niet-residentiële eenheid behoren.".
```

### mvp-contractor-certificate-asbestos-roof-removal p-137b6716a2c4b691c50b33d8 (cited by lk-8d665199-220d-43fd-bb11-31e554e87cd8)

```text
MVP-03-150926
Attest van de aannemer over asbestverwijdering
/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
Mijn VerbouwPremie
T 1700
www.vlaanderen.be/mijnverbouwpremie
Waarvoor dient dit attest?
Dit attest moet gevoegd worden bij de aanvraag van Mijn VerbouwPremie voor asbestverwijdering in combinatie met
de gelijktijdige isolatie van dak. Dit attest geldt voor woningen, appartementen en appartementsgebouwen.
Wie vult dit attest in?
De aannemer die de werken uitvoert, vult het attest in. Gebruik hoofdletters als u het formulier niet digitaal invult. Als u
een komma ziet staan in de invulvelden, vult u tot twee cijfers na de komma in. De aannemer is verplicht het attest te
ondertekenen.
Gegevens van de aannemer
naam onderneming
KBO-nummer BE - -
voor- en achternaam
Gegevens van de eigenaar of investeerder
Vul het adres in waar de werken zijn uitgevoerd.
voor- en achternaam
```

### mvp-contractor-certificate-asbestos-roof-removal p-b300ee527a0f6db5ae8b17b9 (cited by lk-8d665199-220d-43fd-bb11-31e554e87cd8)

```text
straat en nummer
postnummer en gemeente
telefoonnummer gsm-nummer
e-mailadres
EAN code
U vindt de EAN-code op de elektriciteitsfactuur.
54144
Plaatsings- en factuurgegevens
plaatsingsdatum dag maand jaar
datum eindfactuur dag maand jaar
factuurnummer
bedrag euro (incl. btw)
Technische gegevens
Het aangiftenummer1 van werken 30bis bij de Rijksdienst Sociale Zekerheid waarin de asbestverwijderingswerken
correct zijn gemeld, is verplicht bij de premieaanvraag. Enkel wanneer de werken niet aangifteplichtig zijn volgens 30bis,
volstaat de datum van de melding bij de FOD Waso. 2
type asbest datum aangifte/melding FOD Waso aangiftenummer aantal verwijderde
aangifte werken 30bis m² asbest
onderdak dag maand jaar
(vezelcementplaten) , m²
```

### mvp-contractor-certificate-asbestos-roof-removal p-17fb2c74c2ca80954a66d410 (context by lk-8d665199-220d-43fd-bb11-31e554e87cd8)

```text
dakbekleding dag maand jaar
(dakleien) , m²
dakbekleding dag maand jaar
(golfplaten) , m²
Ik, … ……………………………….., van de onderneming … …………………, verklaar hierbij dat de uitgevoerde
werken op hogergenoemd uitvoeringsadres niet onder de aangifteplicht 30bis bij de Rijksdienst Sociale
Zekerheid vallen. Ik verklaar hierbij dat de werken correct gemeld werden bij de FOD Waso en vermeld de datum
van deze melding.
1 Het aangiftenummer staat op de PDF die bij elke aangifte van werken30bis wordt gegenereerd. Zowel de hoofd- als onderaannemer
kunnen deze PDF raadplegen via de onlinetoepassing van de aangifte van werken.
2 Uitzondering vanaf 1 januari 2014: werkzaamheden in onroerende staat hoeven niet te worden aangegeven als:
• de aannemer geen gebruik maakt van onderaannemers en
• het totaalbedrag (uitgezonderd BTW) lager is dan €30 000,00
OF
• de aannemer een beroep doet op een enkele onderaannemer en
• het totaalbedrag (uitgezonderd BTW) lager is dan €5 000,00.
Als tijdens de uitvoering van de werken aan één van de uitzonderingsvoorwaarden niet meer voldaan wordt, moet de aannemer de
RSZ hiervan onmiddellijk op de hoogte brengen en alsnog de werken melden. Bij het inbrengen van een elektronische aangifte kan
aangevinkt worden dat bij de aanvang van de werken het totaalbedrag, BTW niet inbegrepen, lager was dan 30.000 EUR en er geen
beroep op onderaanneming was voorzien.
```

### mvp-contractor-certificate-floor-insulation p-68a0f0c9ad02c6908f877225 (cited by lk-8d665199-220d-43fd-bb11-31e554e87cd8)

```text
MVP-01-220523
Attest van de aannemer over kelder- of vloerisolatie
/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
Mijn VerbouwPremie
T 1700
www.vlaanderen.be/mijnverbouwpremie
Waarvoor dient dit attest?
Dit attest moet gevoegd worden bij de aanvraag van Mijn VerbouwPremie voor kelder- of vloerisolatie. Dit attest geldt
voor zowel woningen, appartementen, appartementsgebouwen en niet-woongebouwen.
Wie vult dit attest in?
De aannemer die de werken uitvoert, vult het attest in. Gebruik hoofdletters als u het formulier niet digitaal invult. Als u
een komma ziet staan in de invulvelden, vult u tot twee cijfers na de komma in. De aannemer is verplicht het attest te
ondertekenen.
Gegevens van de aannemer
naam onderneming
KBO-nummer BE - -
voor- en achternaam
Gegevens van de eigenaar of investeerder
Vul het adres in waar de werken zijn uitgevoerd.
voor- en achternaam
```

### mvp-contractor-certificate-floor-insulation p-93a40dcfd65f01503833296d (cited by lk-8d665199-220d-43fd-bb11-31e554e87cd8)

```text
straat en nummer
postnummer en gemeente
telefoonnummer gsm-nummer
e-mailadres
EAN-code
U vindt de EAN-code op de elektriciteitsfactuur.
54144
Plaatsings- en factuurgegevens
plaatsingsdatum
dag maand jaar
datum eindfactuur
dag maand jaar
factuurnummer
bedrag euro (incl. btw)
Technische gegevens
De Rd-waarde geeft aan hoe goed het materiaal isoleert. De vloer of het kelderplafond moet geïsoleerd worden met
een Rd-waarde van minstens 2 m²K/W. De Rd-waarde van een bestaande isolatielaag of afwerkingslaag telt niet mee.
Als de totale vloer in verschillende delen (met verschillende materialen en diktes) werd geïsoleerd, moet de laagste Rd-
waarde en het daarbij horende materiaal en dikte van het materiaal ingevuld worden met de totale vloeroppervlakte
van de geïsoleerde delen
```

### mvp-contractor-certificate-floor-insulation p-b20f385ec81284552fafe779 (context by lk-8d665199-220d-43fd-bb11-31e554e87cd8)

```text
Kelderplafondisolatie is de isolatie op het plafond van een kelder of een verluchte ruimte onder een verwarmde ruimte.
Vloerisolatie is de isolatie op volle grond.
vloerisolatie
bio-ecologisch minerale wol PIR/PUR andere isolatie
(polyurethaan)
merk isolatie
type isolatie
totale dikte materiaal , cm , cm , cm , cm
aantal geïsoleerde m² , m² , m² , m² , m²
Rd-waarde (m²K/W) , , , ,
totaal geïsoleerde vloeroppervlakte m²
kelderisolatie
bio-ecologisch minerale wol PIR/PUR andere isolatie
(polyurethaan)
merk isolatie
type isolatie
totale dikte materiaal , cm , cm , cm , cm
aantal geïsoleerde m² , m² , m² , m² , m²
Rd-waarde (m²K/W) , , , ,
totaal geïsoleerde kelderoppervlakte m²
```

### mvp-contractor-certificate-heat-pump-boiler p-68d48797b95bb3763f9e7aef (cited by lk-8d665199-220d-43fd-bb11-31e554e87cd8)

```text
MVP-03-260301
Attest van de aannemer over een
warmtepompboiler in een woongebouw
/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
Mijn VerbouwPremie
T 1700
www.vlaanderen.be/mijnverbouwpremie
Waarvoor dient dit attest?
Dit attest moet gevoegd worden bij de aanvraag van Mijn VerbouwPremie voor de installatie van de
warmtepompboiler. Dit attest geldt voor woningen, appartementen en appartementsgebouwen.
Wie vult dit attest in?
De aannemer die de werken uitvoert, vult het attest in. Gebruik hoofdletters als u het formulier niet digitaal invult.
Als u een komma ziet staan in de invulvelden, vult u tot twee cijfers na de komma in. De aannemer is verplicht het attest
te ondertekenen.
Gegevens van de aannemer
naam onderneming
KBO-nummer BE - -
voor- en achternaam
Gegevens van de eigenaar of investeerder
Vul het adres in waar de werken zijn uitgevoerd.
```

### mvp-contractor-certificate-heat-pump-boiler p-3d3c499c64e49a15a3e8d0d0 (cited by lk-8d665199-220d-43fd-bb11-31e554e87cd8)

```text
voor- en achternaam
straat en nummer
postnummer en gemeente
telefoonnummer gsm-nummer
e-mailadres
EAN-code
U vindt de EAN-code op de elektriciteitsfactuur.
54144
Plaatsings- en factuurgegevens
plaatsingsdatum
dag maand jaar
datum eindfactuur
dag maand jaar
factuurnummer
bedrag euro (incl. btw)
Technische gegevens
merk warmtepompboiler
type warmtepompboiler
thermisch vermogen , kW
elektrisch compressorvermogen pomp (kW) , kW
```

### mvp-contractor-certificate-heat-pump-boiler p-67bcee9e967de2cb27fbc23b (context by lk-8d665199-220d-43fd-bb11-31e554e87cd8)

```text
Europees productlabel A+ A++ A+++
Ondertekening door de aannemer
Ik verklaar dat
- ik de warmtepompboiler heb geïnstalleerd op het hierboven opgegeven uitvoeringsadres;
- de geïnstalleerde boiler voldoet aan de normen en eisen vermeld op
www.vlaanderen.be/mijnverbouwpremie;
- ik de verantwoordelijkheid en de aansprakelijkheid behoud voor de kwaliteit van de door mij volgens de
regels van de kunst uitgevoerde werken;
- de warmtepompboiler alleen gebruikt wordt voor sanitair warm water;
- de warmtepompboiler beschikt over een regeling om de warmwatertemperatuur te verhogen bij een extern
signaal om zo aan thermische opslag te kunnen doen (alleen voor investeringen met eindfactuur vanaf 2021).
datum dag maand jaar
handtekening
Attest van de aannemer over een warmtepomp in een woongebouw - pagina 2 van 2
```

### mvp-contractor-certificate-heat-pump-non-residential p-b6fdb0fddb664ee916406da7 (cited by lk-8d665199-220d-43fd-bb11-31e554e87cd8)

```text
MVP-01-220630
Attest van de aannemer over een warmtepomp in
een niet-woongebouw
/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
Mijn VerbouwPremie
T 1700
www.vlaanderen.be/mijnverbouwpremie
Waarvoor dient dit attest?
Dit attest moet gevoegd worden bij de aanvraag van Mijn VerbouwPremie voor de installatie van een warmtepomp in
een niet-woongebouw.
Wie vult dit attest in?
De aannemer die de werken uitvoert, vult het attest in. Gebruik hoofdletters als u het formulier niet digitaal invult.
Als u een komma ziet staan in de invulvelden, vult u tot twee cijfers na de komma in. De aannemer is verplicht het attest
te ondertekenen.
Gegevens van de aannemer
naam onderneming
KBO-nummer BE - -
voor- en achternaam
Gegevens van de eigenaar of investeerder
Vul het adres in waar de werken zijn uitgevoerd.
```

### mvp-contractor-certificate-heat-pump-non-residential p-87a40191172b92bfbd487d15 (cited by lk-8d665199-220d-43fd-bb11-31e554e87cd8)

```text
voor- en achternaam
straat en nummer
postnummer en gemeente
telefoonnummer gsm-nummer
e-mailadres
EAN-code
U vindt de EAN-code op de elektriciteitsfactuur.
54144
Plaatsings- en factuurgegevens
plaatsingsdatum
dag maand jaar
datum eindfactuur
dag maand jaar
factuurnummer
bedrag euro (incl. btw)
Technische gegevens
geothermische warmtepomp
merk type
elektrische warmtepomp: elektrisch compressorvermogen (kW) , kW
gaswarmtepomp: geïnstalleerd gasvermogen (kW) , kW
```

### mvp-contractor-certificate-heat-pump-non-residential p-b092572db96f23784b2c0091 (context by lk-8d665199-220d-43fd-bb11-31e554e87cd8)

```text
thermisch vermogen , kW
minimale energie-efficiëntie (Ns) , %
lucht-waterwarmtepomp
merk type
elektrische warmtepomp: elektrisch compressorvermogen (kW) , kW
gaswarmtepomp: geïnstalleerd gasvermogen (kW) , kW
thermisch vermogen , kW
minimale energie-efficiëntie (Ns) , %
lucht-luchtwarmtepomp
merk type
elektrische warmtepomp: elektrisch compressorvermogen (kW) , kW
gaswarmtepomp: geïnstalleerd gasvermogen (kW) , kW
thermisch vermogen , kW
minimale energie-efficiëntie (Ns) , %
hybride lucht-waterwarmtepomp
merk type
thermisch vermogen , kW
elektrische warmtepomp: elektrisch compressorvermogen (kW) , kW
gaswarmtepomp: geïnstalleerd gasvermogen (kW) , kW
Europees pakketlabel voor de combinatie van de warmtepomp, %
```

### mvp-contractor-certificate-heat-pump-residential p-e5fa3f6a417e2bcaadb01998 (cited by lk-8d665199-220d-43fd-bb11-31e554e87cd8)

```text
MVP-03-260501
Attest van de aannemer over een warmtepomp
////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
Mijn VerbouwPremie
T 1700
www.vlaanderen.be/mijnverbouwpremie
Waarvoor dient dit attest?
Dit attest moet gevoegd worden bij de aanvraag van Mijn VerbouwPremie voor de installatie van de warmtepomp. Dit
attest geldt voor woningen, appartementen en appartementsgebouwen.
Wie vult dit attest in?
De aannemer die de werken uitvoert, vult het attest in. Gebruik hoofdletters als u het formulier niet digitaal invult.
Als u een komma ziet staan in de invulvelden, vult u tot twee cijfers na de komma in. De aannemer is verplicht het attest
te ondertekenen.
Gegevens van de aannemer
naam onderneming
KBO-nummer BE - -
voor- en achternaam
Gegevens van de eigenaar of investeerder
Vul het adres in waar de werken zijn uitgevoerd.
voor- en achternaam
```

### mvp-contractor-certificate-heat-pump-residential p-542f259396ebc80ab4022127 (cited by lk-8d665199-220d-43fd-bb11-31e554e87cd8)

```text
straat en nummer
postnummer en gemeente
telefoonnummer gsm-nummer
e-mailadres
EAN-code
U vindt de EAN-code op de elektriciteitsfactuur.
54144
Plaatsings- en factuurgegevens
plaatsingsdatum
dag maand jaar
datum eindfactuur
dag maand jaar
factuurnummer
bedrag euro (incl. btw)
Technische gegevens
geothermische warmtepomp
merk type
thermisch vermogen , kW
elektrische warmtepomp: elektrisch compressorvermogen (kW) , kW
gaswarmtepomp: geïnstalleerd gasvermogen (kW) , kW
```

### mvp-contractor-certificate-heat-pump-residential p-090ed91dbb140ed9acb081a2 (context by lk-8d665199-220d-43fd-bb11-31e554e87cd8)

```text
Europees productlabel warmtepomp A+ A++ A+++
minimale energie-efficiëntie (Ns) bij thermisch vermogen groter
dan 70 kW (appartementsgebouwen) , %
lucht-waterwarmtepomp
merk type
thermisch vermogen , kW
elektrische warmtepomp: elektrisch compressorvermogen (kW) kW
,
gaswarmtepomp: geïnstalleerd gasvermogen (kW) kW
,
Europees productlabel warmtepomp A+ A++ A+++
minimale energie-efficiëntie (Ns) bij thermisch vermogen groter
dan 70 kW (appartementsgebouwen)
lucht-luchtwarmtepomp
merk type
thermisch vermogen , kW
elektrische warmtepomp: elektrisch compressorvermogen (kW) , kW
gaswarmtepomp: geïnstalleerd gasvermogen (kW) , kW
Europees productlabel warmtepomp A+ A++ A+++
minimale energie-efficiëntie (Ns)
```

### mvp-contractor-certificate-outer-wall-insulation p-9222545c952f7227151e35b2 (context by lk-8d665199-220d-43fd-bb11-31e554e87cd8)

```text
(thermparels)
merk isolatie
type isolatie
lambdawaarde (W/mK) , , , ,
totale dikte (cm) cm cm cm cm
geïsoleerde m² m² m² m² m²
aantal geïsoleerde m² m²
De gebruikte materialen, plaatsingstechnieken en plaatsers moeten voldoen aan STS 71-1. Vul het STS-nummer in.
STS-nummer
STS-nummer 71 . 1 - -
Type gevels
Kruis aan welke gevel(s) u hebt geïsoleerd.
voorgevel achtergevel linkergevel rechtergevel
Buitenmuurisolatie langs de buitengevel
Technische gegevens
De Rd-waarde geeft aan hoe goed het materiaal isoleert. De buitenmuur moet aan de binnenkant geïsoleerd worden
met een Rd-waarde van minstens 2 m²K/W en aan de buitenkant minstens 3 m²K/W. De Rd-waarde van een
bestaande isolatielaag of van de afwerkingslaag telt niet mee.
bio-ecologisch minerale wol PIR/PUR andere isolatie
(polyethuraan)
```

### mvp-contractor-certificate-roof-insulation p-0ced43d9ce297f92c3da6053 (cited by lk-8d665199-220d-43fd-bb11-31e554e87cd8)

```text
Attest van de aannemer over dak- of zolderisolatie
MVP-03-010326
/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
Mijn VerbouwPremie
T 1700
www.vlaanderen.be/mijnverbouwpremie
Waarvoor dient dit attest?
Dit attest moet gevoegd worden bij de aanvraag van Mijn VerbouwPremie voor dak- of zolderisolatie. Als u asbest
verwijdert, moet u ook het attest ‘Attest van de aannemer over asbestverwijdering’ laten invullen en toevoegen. Dit
attest geldt voor woningen, appartementen en appartementsgebouwen.
Wie vult dit attest in?
De aannemer die de werken uitvoert, vult het attest in. Gebruik hoofdletters als u het formulier niet digitaal invult. Als u
een komma ziet staan in de invulvelden, vult u tot twee cijfers na de komma in. De aannemer is verplicht het attest te
ondertekenen.
Gegevens van de aannemer
naam onderneming
KBO-nummer BE - -
voor- en achternaam
Gegevens van de eigenaar of investeerder
Vul het adres in waar de werken zijn uitgevoerd.
```

### mvp-contractor-certificate-roof-insulation p-4cff94df0f62584029a25609 (cited by lk-8d665199-220d-43fd-bb11-31e554e87cd8)

```text
voor- en achternaam
straat en nummer
postnummer en gemeente
telefoonnummer gsm-nummer
e-mailadres
EAN code
U vindt de EAN-code op de elektriciteitsfactuur.
54144
Plaatsings- en factuurgegevens
plaatsingsdatum
dag maand jaar
datum eindfactuur
dag maand jaar
factuurnummer
bedrag euro (incl. btw)
Technische gegevens
Gegevens dak- of zolderisolatie per dakdeel
Bij ‘isolatiemateriaal’ vult u een van de volgende materialen in: ‘bio-ecologisch materiaal’, ‘minerale wol’, ‘PIR/PUR
(polyurethaan)’ of ‘andere isolatie’. De Rd-waarde geeft aan hoe goed het materiaal isoleert en staat op de verpakking of
op het materiaal zelf. Het dak of de zoldervloer moet geïsoleerd worden met een Rd-waarde van minstens 4,5 m²K/W.
```

### mvp-contractor-certificate-roof-insulation p-2b5aad74b4d1c7bb198e3617 (context by lk-8d665199-220d-43fd-bb11-31e554e87cd8)

```text
Het isolatiemateriaal mag in verschillende lagen geplaatst worden. De Rd-waarde van een bestaande isolatielaag of van
een afwerkingslaag telt niet mee. Bij het isoleren van een hellend dak moet een dampscherm geplaatst worden aan de
binnenkant van het gebouw.
dakdeel 1 hellend dak plat dak zoldervloer
het isolatie- merk type totaal aantal Rd-
materiaal isolatie isolatie dikte geïsoleerde waarde
bestaat uit materiaal dakoppervlakte
laag 1 , cm , m² ,
laag 2 , cm , m² ,
laag 3 , cm , m² ,
dakdeel 2 hellend dak plat dak zoldervloer
het isolatie- merk type totaal aantal Rd-
materiaal isolatie isolatie dikte geïsoleerde waarde
bestaat uit materiaal dakoppervlakte
laag 1 , cm , m² ,
laag 2 , cm , m² ,
laag 3 , cm , m² ,
dakdeel 3 hellend dak plat dak zoldervloer
het isolatie- merk type totaal aantal Rd-
materiaal isolatie isolatie dikte geïsoleerde waarde
```

### mvp-guidance-floor p-c7c5407e7a0b4f80769f3843 (context by lk-8d665199-220d-43fd-bb11-31e554e87cd8)

```text
Meer informatie over de aangifte
Raadpleeg voor meer informatie over het kadaster en de aangifte van wijzigingen aan de woning de webpagina ‘Een nieuwbouw of wijziging aan mijn onroerend goed aangeven’.
Komt Mijn Verbouwpremie in aanmerking voor de BENO-pass?
De premie voor het plaatsen van:
nieuwe hoogrendementsbeglazing;
dakisolatie;
buitenmuurisolatie
vloerisolatie;
warmtepomp;
zonneboiler
komt in aanmerking voor de BENO-pass als er voor de woning of het appartement reeds een BENO-pass werd geactiveerd. Indien voor de woning of het appartement voor 1 juli 2022 geen premie werd aangevraagd en goedgekeurd bij Fluvius voor een eerste investering waarvan de laatste factuur dateert van 2021, kan de BENO-pass niet meer geactiveerd worden.
Kom ik in aanmerking voor de premie als ik het materiaal zelf aankocht maar laat plaatsen door een aannemer?
Als de plaatsing van het zelf aangekochte materiaal (bv. isolatie) door een aannemer gebeurt, is dit geen doe-het-zelf. Zowel de facturen voor de plaatsing van de aannemer als de facturen van het materiaal komen dan in aanmerking voor Mijn VerbouwPremie. De facturen mogen weliswaar niet ouder zijn dan 2 jaar op de datum van de premieaanvraag.
De facturen voor de aankoop van het materiaal moeten op naam van de aanvrager en het domicilieadres van de aanvrager staan (of op naam van de inwonende partner bij aanvraag als eigenaar-bewoner). Het materiaal mag ook aangekocht zijn in het buitenland (Belgische BTW hoeft niet toegepast te zijn voor materiaalfacturen). De factuur moet wel in het Nederlands (of het Frans) zijn.
Kom ik in aanmerking voor renovatiewerken aan dak, vloer of buitenmuur als mijn woning al voldoende isolatie heeft?
Voor aanvragen van Mijn VerbouwPremie vanaf 1 juli 2025, kan een aanvrager uit categorie 3 of 4 (laagste inkomenscategorieën en verhuurders aan woonmaatschappij) enkel een premie krijgen voor renovatiewerken aan dak, buitenmuur of vloer als er ook voldoende nieuwe isolatie werd geplaatst.
Wat aanvaarden we dan als nieuwe isolatie?
U heeft voor de isolatie een geldige factuur voor het plaatsen van isolatie (geen doe-het-zelf). De eindfactuur voor het isoleren is niet ouder dan 2 jaar op de datum van de premieaanvraag. De isolatiewerken moeten dus ook in aanmerking komen voor de premie.
Het volstaat dus niet dat de woning al voldoende isolatie heeft, die bijvoorbeeld 4 jaar geleden werd geplaatst.
De isolatie wordt uiteraard geplaatst op hetzelfde dak/buitenmuur of vloer als de renovatiewerken.
```

### mvp-guidance-floor p-781e64e75e9b60e55f455f5c (cited by lk-8d665199-220d-43fd-bb11-31e554e87cd8)

```text
Wie vult het attest in als meerdere aannemers de werken in één categorie uitvoerden?
Het attest van de aannemer moet altijd ingevuld worden door de aannemer die de werken uitvoert. Bijvoorbeeld in de categorie dak is dit de aannemer die de dakisolatie plaatste. Als er meerdere aannemers isolatiewerken uitvoerden, dan moet elk van die aannemers een attest opmaken dat u dan toevoegt aan uw aanvraag Mijn VerbouwPremie.
Stel uw woning heeft een zadeldak en een plat dak. U laat beide daken isoleren en renoveren door een verschillende aannemer. En u vraagt voor beide daken Mijn VerbouwPremie aan. Zowel de aannemer die de isolatie van het hellend dak plaatste als de aannemer die het plat dak isoleerde vullen elk een aannemersattest in.
Waar kan ik terecht voor ondersteuning en hulp bij het indienen van een aanvraag Mijn VerbouwPremie of Mijn VerbouwLening?
Heeft u hulp of ondersteuning nodig om een aanvraag Mijn VerbouwPremie of Mijn VerbouwLening in te dienen? Dan kunt u hiervoor terecht bij uw Energiehuis of het woonloket van uw gemeente. Het adres van de te verbouwen woning is daarbij bepalend voor het energiehuis dat bevoegd is.
Het Energiehuis neemt vooral de aanvragen Mijn VerbouwLening op, maar kan u ook begeleiden bij uw aanvraag van de premie. Het woonloket van uw gemeente biedt hulp bij het aanvragen van Mijn VerbouwPremie.
U kunt via de postcodezoeker nagaan bij welk Energiehuis u voor uw woning terecht kan. Voor de contactgegevens van het gemeentelijk woonloket, neemt u best een kijkje op de website van de gemeente.
Hoe toon ik aan dat een gebouw direct/indirect verwarmd is?
Bij Mijn VerbouwPremie komen enkel ruimten die direct of indirect verwarmd worden in aanmerking voor een premie in de categorie dak, ramen en deuren, vloer en buitenmuur.
Vraagt u een premie aan voor een niet woongebouw (vb. loods, garage,...) of een vrijstaand bijgebouw van uw woning? Dan krijgt u mogelijk de vraag om een bewijs van gebouwgebonden verwarming aan te leveren.
Een gebouwgebonden verwarming is verwarming via een vast toestel dat u niet kunt verplaatsen (vb. centrale verwarming, een gas- of houtkachel,...). De regel is: als je het kan verplaatsen of wegrollen is het niet toegestaan. Het moet permanent geïnstalleerd zijn.
De aanwezigheid van dergelijke gebouwgebonden verwarming kunt u aantonen via foto’s en/of een factuur van de installatie van de verwarming.
```

### mvp-guidance-floor p-a6a9aa1e1c7f9a95ad00a089 (context by lk-8d665199-220d-43fd-bb11-31e554e87cd8)

```text
Ook interessant
Mijn VerbouwLening
Mijn VerbouwLening Mijn VerbouwLening
Premies voor renovatie
Premies voor renovatiePremies voor renovatie
Huis verbouwen
Huis verbouwenHuis verbouwen
Privacyverklaring Mijn VerbouwPremie
Privacyverklaring Mijn VerbouwPremiePrivacyverklaring Mijn VerbouwPremie
Attesten voor de aannemer
Attesten voor de aannemerAttesten voor de aannemer
Sluit definitie
Zoekterm
Zoeken
ZOEKEN OP DE OFFICIËLE WEBSITE VAN VLAANDEREN
Er zijn geen resultaten gevonden voor uw zoekopdracht
Controleer de schrijfwijze van uw zoekopdracht
Probeer uw zoekopdracht anders te verwoorden
Sluiten
```

### mvp-guidance-heat-pump p-1fecca6130abf4b5716ed4c9 (context by lk-8d665199-220d-43fd-bb11-31e554e87cd8)

```text
doe-het-zelf (materialen zonder factuur voor plaatsing)
kosten voor het verwijderen van de bestaande installatie
montage van het afgiftesysteem
afgifte-elementen zoals vloerverwarming, radiatoren,..
```

### mvp-guidance-heat-pump p-c89aff7b2fd61f0b81d33df1 (cited by lk-8d665199-220d-43fd-bb11-31e554e87cd8)

```text
Wie de premie kan krijgen
Elke eigenaar (open definitie) en andere investeerder (open definitie) kan een premie aanvragen voor het plaatsen van een warmtepomp in een bestaande woning (open definitie) .
Bent u eigenaar-bewoner uit inkomenscategorie 1of 2, of bent u een investeerder in de woning? Dan kunt u de premie voor warmtepomp en warmtepompboiler aanvragen tot en met 31 december 2027. Voor de andere doelgroepen is er geen uiterste datum om de premie aan te vragen voorzien.
Bij een gemeenschappelijke warmtepomp die dient voor meerdere appartementen (open definitie) van een appartementsgebouw (open definitie) gaat de premie naar de investeerder voor het volledige appartementsgebouw. Is er een vereniging van mede-eigenaars (VME) opgericht? Dan krijgt die de premie.
Elke eigenaar en investeerder kon voor het plaatsen van een warmtepomp in een bestaand niet-woongebouwen (open definitie) tot en met 28 februari 2026 een premie aanvragen. Sinds 1 maart 2026 is het aanvragen van Mijn VerbouwPremie niet meer mogelijk voor niet-woongebouwen.
```

### mvp-guidance-heat-pump p-a368c615cde2faa6a35632cf (context by lk-8d665199-220d-43fd-bb11-31e554e87cd8)

```text
Gebouwen waarvoor u een premie kunt krijgen
Het gebouw moet aan een van deze voorwaarden voldoen:
Het gebouw was vóór 1 januari 2014 aangesloten op het elektriciteitsdistributienet.
De omgevingsvergunning voor stedenbouwkundige handelingen werd meer dan 5 jaar vóór de datum van de eindfactuur verleend. Het gebouw moet ook voldoen aan de geldende EPB-eisen en de EPB-aangifte moet op tijd zijn ingediend. Is de EPB-aangifte niet tijdig ingediend, dan mag de administratieve geldboete voor het niet naleven van de EPB-eisen niet meer dan 250 euro bedragen. Daarnaast moet:
het gebouw voldoen aan de EPB-eisen die erop van toepassing zijn;
de EPB-aangifte tijdig zijn ingediend. Is dat niet gebeurd, dan moet de administratieve geldboete voor het niet naleven van de EPB-eisen minder dan 250 euro bedragen.
Niet-woongebouwen komen voor aanvragen vanaf 1 maart 2026 niet meer in aanmerking voor Mijn VerbouwPremie.
```

### mvp-guidance-floor p-33e0bb33e65eb12bc75b0a95 (context by lk-8d665199-220d-43fd-bb11-31e554e87cd8)

```text
Wie de premie kan krijgen
U bent eigenaar-bewoner (open definitie) uit de inkomenscategorie 3 of 4 of een verhuurder aan een woonmaatschappij? Dan kunt u een premie krijgen voor het plaatsen van vloerisolatie op volle grond en kelderplafondisolatie en voor bepaalde renovatiewerken als u ook isoleert (zie rubriek ‘Welke werken’).
U bent eigenaar-bewoner (open definitie) uit de inkomenscategorie 3 of 4 of een investeerder (open definitie) in de woning/appartement? Dan kon u tot en met 28 februari 2026 een premie aanvragen voor vloerisolatie op volle grond en kelderplafondisolatie. Na deze datum is een premie voor u niet meer mogelijk.
Bij werken aan de gemeenschappelijke delen (open definitie) van het appartementsgebouw (open definitie) is er een basispremie voor vloerisolatie voor de investeerder van het volledige appartementsgebouw. Is er een vereniging van mede-eigenaars (VME) (open definitie) opgericht? dan krijgt die de premie. Bent u Eigenaar-bewoner uit inkomenscategorie 3 of 4 of verhuurder aan een woonmaatschappij? Dan kunt u een aanvullende Mijn VerbouwPremie aanvragen de renovatiewerken aan de vloer (zie rubriek ‘Welke werken’).
Niet-commerciële instellingen (open definitie) (zoals vzw’s) en coöperatieve vennootschappen konden tot en met 28 februari 2026 een premieaanvraag indienen voor buitenmuurisolatie van niet-woongebouwen. Sinds 1 maart 2026 komt een niet-woongebouw niet meer in aanmerking voor een premie.
```

### mvp-guidance-floor p-ea8a47e9bfa7b5c31b0f0cbc (cited by lk-8d665199-220d-43fd-bb11-31e554e87cd8)

```text
Gebouwen waarvoor u een premie kunt krijgen
De woning, appartement of gebouw moet:
in het Vlaams Gewest liggen;
voor 1 januari 2006 aangesloten zijn op het elektriciteitsdistributienet
of de eerste ingebruikname volgens de meest recente gegevens van de FOD Financiën dateert van voor 1 januari 2006.
Volledige nieuwbouw, al dan niet na sloop komt niet in aanmerking.
Vanaf 1 maart 2026 komt een niet-woongebouw niet meer in aanmerking.
```

### mvp-guidance-floor p-ee0484c0498aadce75e02a4a (cited by lk-8d665199-220d-43fd-bb11-31e554e87cd8)

```text
Voorwaarden
Algemene voorwaarden
De werken waarvoor u de premie aanvraagt zijn volledig uitgevoerd en u heeft hiervan een eindfactuur.
Enkel werken uitgevoerd door een aannemer komen in aanmerking.
U kunt slechts om de 5 jaar (na aanvraagdatum (open definitie) van een eerdere goedgekeurde Mijn VerbouwPremie voor deze categorie) een premie krijgen voor de categorie vloer. Eerdere aanvragen bij Fluvius en de renovatiepremie bij Wonen-Vlaanderen tellen niet mee. Deze voorwaarde is woning- en persoonsgebonden (dus dezelfde eigenaar(s) en voor dezelfde woning):
Bij verandering van eigenaar kan de nieuwe eigenaar wel opnieuw een aanvraag doen, ook al zijn de 5 jaren nog niet verstreken.
U kunt wel voor een andere woning of gebouw een aanvraag doen binnen de 5 jaar.
Behoort u als eigenaar-bewoner tot de inkomenscategorie 3 of 4 of verhuurt u aan een woonmaatschappij? Dan kunt u een premie krijgen voor renovatiewerken aan de vloer, maar enkel als u ook een premie aanvraagt voor de plaatsing van nieuwe voldoende vloerisolatie (zie technische voorwaarden). De eindfactuur van geplaatste isolatie mag dus niet ouder zijn dan 2 jaar.
Alleen werken in direct (open definitie) of indirect verwarmd (open definitie) e ruimtes komen in aanmerking.
Technische voorwaarden isolatie
De vloer of het kelderplafond moeten geïsoleerd worden/zijn met een Rd-waarde (open definitie) van minstens 2 m²K/W. Als de totale vloer in verschillende delen (met verschillende materialen of verschillende diktes) werd geïsoleerd, moet de laagste Rd-waarde (open definitie) en het daarbij horende materiaal ingevuld worden met de totale vloeroppervlakte van alle geïsoleerde delen.
Voorwaarden voor facturen
U kunt de aanvraag pas indienen vanaf de datum van de eindfactuur. De eindfactuur voegt u altijd aan uw aanvraag toe. Heeft u voorschotten betaald, dan voegt u deze tussentijdse facturen ook toe.
De facturen van isolatie en renovatie mogen op de aanvraagdatum (open definitie) van de premie maximaal 2 jaar oud zijn (24 maanden). Is de eindfactuur voor isolatie ouder dan 2 jaar, dan worden ook de renovatiewerken niet aanvaard. Is enkel een tussentijdse factuur ouder dan 2 jaar, maar niet de eindfactuur, dan telt deze tussentijdse factuur niet mee voor de premieberekening.
Het totale factuurbedrag (van de uitgevoerde werken per categorie) moet minimaal 1000 euro (exclusief btw) zijn om in aanmerking te komen voor de premie.
Facturen zijn in het Nederlands, maar mogen ook in het Frans zijn.
Facturen mogen van een buitenlandse aannemer zijn als de Belgische btw op de factuur toegepast wordt.
```

### flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26 p-caf03d8689a4368b86adcbd1 (context by lk-8d665199-220d-43fd-bb11-31e554e87cd8)

```text
Artikel 1. In dit ministerieel besluit wordt verstaan onder:
1° beschermd volume: het beschermd volume zoals gedefinieerd in artikel 1.1.3, 14°, van het Energiedecreet van 8 mei 2009;
2° direct verwarmde ruimte: elke ruimte voorzien van een gebouwgebonden warmteafgiftetoestel;
3° indirect verwarmde ruimte: elke ruimte die zelf niet direct verwarmd wordt, maar die minstens één niet-permanente opening deelt met een direct verwarmde ruimte van dezelfde gebouweenheid. De openingen kunnen zich in horizontale, verticale en schuine scheidingsvlakken bevinden;
4° veranda: ruimte waarvan de dakbedekking voor minstens de helft transparant is en de toegevoegde wanden voor minstens de helft uit glas bestaan en die volledig kan afgesloten worden van de rest van de woning.
```

### flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26 p-30ed0be3a58bfa7ee522a6b0 (cited by lk-8d665199-220d-43fd-bb11-31e554e87cd8, lk-d88df858-7265-44d8-bf92-d9a2af248217)

```text
Art. 2. De nadere regels en technische vereisten, vermeld in artikel 6.4.1/1, § 1, achtste lid en artikel 6.4.1/5 achtste lid, van het Energiebesluit van 19 november 2010, zijn de volgende:
1° wat betreft de nieuw geplaatste dak- of zoldervloerisolatie, vermeld in artikel 6.4.1/1, § 1, eerste lid, 1°, en in artikel 6.4.1/5, eerste lid, 1°, van het Energiebesluit van 19 november 2010:
a) de Rd-waarde van een bestaande isolatielaag en van de afwerkingslaag mag niet mee worden verrekend om aan de minimumeis te komen;
b) de lambdawaarden die gebruikt worden voor de berekening van de Rd-waarde worden bepaald volgens de richtlijnen van NBN B 62-002 of ETA (Europese Technische Goedkeuring) of komen voor op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
c) de premie wordt berekend op basis van de dak- of zoldervloeroppervlakte die met het nieuw aangekochte isolatiemateriaal werd geïsoleerd en kan nooit het aantal vierkante meter aangekocht isolatiemateriaal overschrijden;
d) alleen isolatie van ruimtes die na het aanbrengen van de isolatie direct of indirect verwarmd zijn komt in aanmerking;
e) de premie is geldig voor ofwel dakisolatie ofwel zoldervloerisolatie binnen hetzelfde beschermd volume, niet voor beide;
f) zoldervloerisolatie wordt alleen als dakisolatie beschouwd wanneer het de vloer van een onverwarmde zolder betreft;
g) als het de isolatie van een hellend dak betreft, moet ook een dampscherm aanwezig zijn langs de binnenzijde van het gebouw;
h) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken, vermeld in artikel 3, tweede lid, 7°, van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021, bevatten samen minstens:
1) de datum waarop de werken werden uitgevoerd;
2) de soort, het merk en het type van het isolatiemateriaal;
3) de kostprijs van het materiaal en de plaatsing;
4) het aantal vierkante meter isolatiemateriaal;
5) de dikte van het geplaatste isolatiemateriaal;
6) de Rd-waarde van het geplaatste isolatiemateriaal;
7) de vermelding of de isolatie werd aangebracht in het dak dan wel op de zoldervloer;
8) een verklaring dat de Rd-waarde van een bestaande isolatielaag en van de afwerkingslaag niet is mee verrekend;
9) een verklaring dat de lambdawaarden die gebruikt werden voor de berekening van de Rd-waarde werden bepaald volgens de richtlijnen van NBN B 62-002 of ETA (Europese Technische Goedkeuring) of voorkomen op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
10) een verklaring dat de ingediende facturen enkel betrekking hebben op isolatie van direct of indirect verwarmde ruimtes;
```

### flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26 p-e0d82d27d97c82f95c9bc70f (cited by lk-8d665199-220d-43fd-bb11-31e554e87cd8, lk-d88df858-7265-44d8-bf92-d9a2af248217)

```text
11) een verklaring dat, als het de isolatie van een zoldervloer betreft, het de vloer van een onverwarmde zolder betreft;
12) een verklaring dat, als het de isolatie van een hellend dak betreft, een dampscherm aanwezig is langs de binnenzijde;
13) als de dak- of zoldervloerisolatie werd aangebracht in een ander gebouw dan een premiewoning, woongebouw, collectief woongebouw of een nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw: een grondplan van het gebouw waar de isolatie werd aangebracht, met aanduiding van de betrokken oppervlaktes;
2° wat betreft de nieuw geplaatste spouwmuurisolatie, vermeld in artikel 6.4.1/1, § 1, eerste lid, 2°, en in artikel 6.4.1/5, eerste lid, 2°, van het Energiebesluit van 19 november 2010:
a) de spouw heeft een minimale breedte van 50 millimeter;
b) de volledige spouwbreedte moet worden opgevuld met het isolatiemateriaal;
c) de lambdawaarde van het gebruikte isolatiemateriaal mag hoogstens 0,065 W/m.K bedragen;
d) de lambdawaarden die gebruikt worden voor de berekening van de Rd-waarde worden bepaald volgens de richtlijnen van NBN B 62-002 of ETA (Europese Technische Goedkeuring) of komen voor op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
e) alleen isolatie van spouwmuren waarin nog geen isolatie aanwezig was, komt in aanmerking;
f) alleen isolatie van ruimtes die na het aanbrengen van de isolatie direct of indirect verwarmd zijn komt in aanmerking;
g) het isoleren van gemeenschappelijke muren, in het geval van een halfopen of gesloten bebouwing, komt niet in aanmerking;
h) de gebruikte materialen, plaatsingstechnieken en plaatsers moeten volledig voldoen aan de STS, vermeld in artikel 1, 1°, van het koninklijk besluit van 1 februari 2018 betreffende de statuten en de procedure voor de vaststelling van de Technische Specificaties. Punt 5.5 van de STS71-1 is daarbij niet van toepassing;
i) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken, vermeld in artikel 3, tweede lid, 7°, van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021, bevatten samen minstens:
1) de datum waarop de werken werden uitgevoerd;
2) de soort, het merk en het type van het isolatiemateriaal;
3) de kostprijs van het materiaal en de plaatsing;
4) het aantal opgevulde vierkante meter;
5) de dikte van het gebruikte isolatiemateriaal;
6) de lambdawaarde van het gebruikte isolatiemateriaal;
7) een verklaring dat de lambdawaarden bepaald worden volgens de richtlijnen van NBN B62-002 of ETA (Europese Technische Goedkeuring) of voorkomen op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
```

### mvp-contractor-certificate-floor-insulation p-a036445ffee946cadd2507e3 (cited by lk-8d665199-220d-43fd-bb11-31e554e87cd8)

```text
Ondertekening door de aannemer
Ik verklaar dat ik isolatie heb geplaatst op het hierboven opgegeven uitvoeringsadres.
Ik verklaar dat de geplaatste isolatie voldoet aan de normen en eisen die vermeld zijn op
www.vlaanderen.be/mijnverbouwpremie.
Ik verklaar dat de lambdawaarden die gebruikt worden voor de berekening van de Rd-waarde, zijn bepaald volgens
de richtlijnen van NBN B 62-002 of ETA (Europese Technische Goedkeuring) of voorkomen op de CE-markering en de
bijbehorende DOP (Verklaring van Prestatie) van het product.
Ik verklaar dat de Rd-waarde van bestaande isolatielagen of afwerkingslagen niet mee zijn verrekend.
Ik verklaar dat de isolatiefacturen alleen betrekking hebben op isolatie van direct of indirect verwarmde ruimtes.
datum
dag maand jaar
handtekening
Attest van de aannemer over kelder- of vloerisolatie - pagina 2 van 2
```

### mvp-contractor-certificate-heat-pump-residential p-38203f32f22fc10aa9d90864 (context by lk-8d665199-220d-43fd-bb11-31e554e87cd8)

```text
Ondertekening
Ik verklaar dat
- ik de warmtepomp heb geïnstalleerd op het hierboven opgegeven uitvoeringsadres;
- de geïnstalleerde pomp voldoet aan de normen en eisen vermeld op
www.vlaanderen.be/mijnverbouwpremie;
- de warmtepomp na installatie ter plaatse is gecontroleerd door een gecertificeerde installateur, al dan niet
ikzelf;
- ik en niet de eventueel controlerende gecertificeerde installateur de verantwoordelijkheid en de
aansprakelijkheid behoud voor de kwaliteit van de door mij volgens de regels van de kunst uitgevoerde
werken;
- de lucht-luchtwarmtepomp alleen gebruikt kan worden voor actieve koeling als de warmtepomp de enige
centrale verwarming is voor het gehele gebouw en het volledige gebouw fossielvrij is;
- als de lucht-luchtwarmtepomp niet de enige centrale verwarming is voor het hele gebouw,
o de warmtepomp standaard niet actief kan koelen
o of dat er een optie werd aangekocht en geïnstalleerd waardoor het toestel permanent niet meer
actief kan koelen;
Attest van de aannemer over een warmtepomp in een woongebouw (woning, appartement of appartementsgebouw) - pagina 3 van 4
- de minimale energie-efficiëntie eis van de warmtepomp berekend is als de COP (prestatiecoëfficient) gedeeld
door 2,5 waarbij de COP gemeten wordt bij 6°C natte bol buitentemperatuur en 20°C binnentemperatuur,
volgens EN 14511;
```

### mvp-contractor-certificate-heat-pump-residential p-b51dce9c47e1c882511a81b6 (cited by lk-8d665199-220d-43fd-bb11-31e554e87cd8)

```text
- de hybride lucht-waterwarmtepomp beschikt over een pakketlabel volgens gedelegeerde verordening (EU)
nr. 811/2013 van de commissie van 18 februari 2013 voor ruimteverwarmingstoestellen met warmtepomp en
combinatieverwarmingstoestellen met warmtepomp als hoofdverwarming met een minimale
seizoensgebonden energie-efficiëntie Ns door het pakket onder gemiddelde klimaatomstandigheden van
110% voor de combinatie van een gasketel, lucht-waterwarmtepomp en regeling. Een eventueel
zonthermisch systeem wordt niet beschouwd voor het behalen van deze minimale seizoensgebonden
energie-efficiëntie.
Plaats in het vak hiernaast de stempel van uw onderneming.
datum dag maand jaar
handtekening
Attest van de aannemer over een warmtepomp in een woongebouw (woning, appartement of appartementsgebouw) - pagina 4 van 4
```

### mvp-contractor-certificate-heat-pump-non-residential p-0a99b168a2919a52ecd8190b (context by lk-8d665199-220d-43fd-bb11-31e554e87cd8)

```text
RESCERT- 0
certificeringsnummer
voor- en achternaam
aannemer validatie
(indien van toepassing)
Ondertekening
Ik verklaar dat de geïnstalleerde warmtepomp voldoet aan de normen en eisen die vermeld zijn op
www.vlaanderen.be/mijnverbouwpremie.
Ik verklaar dat de warmtepomp na installatie ter plaatse is gecontroleerd door een gecertificeerde installateur, al
dan niet ikzelf.
Ik verklaar dat ik en niet de eventueel controlerende gecertificeerde installateur de verantwoordelijkheid en de
aansprakelijkheid behoud voor de kwaliteit van de door mij volgens de regels van de kunst uitgevoerde werken.
Ik verklaar dat de warmtepomp alleen gebruikt kan worden voor actieve koeling als de warmtepomp de enige
centrale verwarming is voor het gehele gebouw.
Ik verklaar dat als de warmtepomp niet de enige centrale verwarming is voor het hele gebouw, de warmtepomp
standaard niet actief kan koelen of dat er een optie werd aangekocht en geïnstalleerd waardoor het toestel
permanent niet meer actief kan koelen.
Ik verklaar dat de warmteafgifte gebeurt via een systeem met een maximale afgiftetemperatuur van 55°C.
Ik verklaar dat de minimale energie-efficiëntie eis van de warmtepomp berekend is als de COP (prestatiecoëfficient)
gedeeld door 2,5 waarbij de COP gemeten wordt bij 6°C natte bol buitentemperatuur en 20°C binnentemperatuur,
```

### mvp-contractor-certificate-heat-pump-non-residential p-4450aeb3965c931ea249e7d5 (cited by lk-8d665199-220d-43fd-bb11-31e554e87cd8)

```text
volgens EN 14511.
Ik verklaar dat de hybride lucht-waterwarmtepomp beschikt over een pakketlabel volgens gedelegeerde verordening
(EU) nr. 811/2013 van de commissie van 18 februari 2013 voor ruimteverwarmingstoestellen met warmtepomp en
combinatieverwarmingstoestellen met warmtepomp als hoofdverwarming met een minimale seizoensgebonden
energie-efficiëntie Ns door het pakket onder gemiddelde klimaatomstandigheden van 110% voor de combinatie van
een gasketel, lucht-waterwarmtepomp en regeling. Een eventueel zonthermisch systeem wordt niet beschouwd
voor het behalen van deze minimale seizoensgebonden energie-efficiëntie.
Plaats in het vak hiernaast de stempel van uw onderneming.
datum dag maand jaar
handtekening
Attest van de aannemer over een warmtepomp in een niet-woongebouw - pagina 3 van 3
```

### mvp-guidance-floor p-e6b67a7bcd9cc411ddb6b917 (context by lk-8d665199-220d-43fd-bb11-31e554e87cd8)

```text
Veelgestelde vragen
Mag ik de werken zelf uitvoeren?
De meeste werken van Mijn VerbouwPremie moeten uitgevoerd worden door een aannemer, in sommige gevallen door een gecertificeerd aannemer.
Voor aanvragen van Mijn VerbouwPremie tot en met 30 juni 2025 in de categorie ‘Elektriciteit en sanitair’ en de categorie ‘Binnenrenovatie’ is doe-het-zelf echter wel toegelaten. Voor aanvragen vanaf 1 juli 2025 is doe-het-zelf enkel toegelaten in de categorie ‘Voorbereidingswerken sanitair en elektriciteit’.
Zelfbouwpakketten met ondersteuning van het bedrijf vallen ook onder doe-het-zelf.
Als u zelf aannemer bent en werken in uw eigen woning wilt uitvoeren, valt u onder de categorie doe-het-zelver, tenzij u een factuur van de werken (van uw eigen bedrijf dus) toevoegt.
Welke gegevens moeten vermeld worden op een factuur?
De volgens de regelgeving verplichte informatie op een factuur is de volgende:
Naam en adres van leverancier of aannemer
B.T.W.-identificatienummer van leverancier
Factuurnummer
Naam en adres van de persoon die de premie aanvraagt.
Vraagt u de premie als eigenaar-bewoner aan? Dan mag de offerte/factuur ook op naam van een inwonende partner of gezinslid staan. Ook wanneer deze partner geen eigenaar of aanvrager is zullen deze facturen aanvaard worden.
Vraagt u de premie als andere investeerder aan (private verhuurder, verhuurder aan woonmaatschappij), dan moet de factuur wel op de naam van de aanvrager staan.
Datum van afgifte van de factuur
Datum en adres van de uitvoering van de werkzaamheden (verplicht vanaf 1-1-2014, ingevolge de Europese Factureringsrichtlijn)
Omschrijving van de geleverde goederen en werken.
Men mag op de factuur naar een, eerder uitgereikt, gedetailleerd document verwijzen zoals een offerte, een leveringsbon, e.a.. Dit document moet dan wel als bijlage bij de factuur gevoegd worden.
De kostprijs, inclusief en exclusief btw (volgens de regelgeving moet de BTW afzonderlijk vermeld worden)
Mag een buitenlandse aannemer de werken uitvoeren?
```

### mvp-guidance-floor p-37402126d82b6829ca13f4fc (cited by lk-8d665199-220d-43fd-bb11-31e554e87cd8)

```text
Omwille van vrij verkeer van goederen en diensten kunnen buitenlandse aannemers ook werken uitvoeren in België. Ze hoeven hiervoor geen zetel in België te hebben. Er zijn wel een aantal voorwaarden aan verbonden:
Facturen zijn in het Nederlands. Facturen in het Frans en eventueel Engels worden ook aanvaard. Facturen, offertes en attesten in andere talen voldoen niet.
Facturen zijn opgemaakt in euro en geen andere munteenheid.
Er moet altijd Belgische btw op de factuur aangerekend worden en niet de btw van het land van de aannemer. Sommige aannemers zijn hier niet van op de hoogte. Is er toch buitenlandse btw aangerekend, dan blijft u de Belgische btw verschuldigd. Deze factuur zal niet aanvaard worden in de premieaanvraag. De Belgische btw zal nadien ook nog worden ingevorderd waardoor een dubbele belasting ontstaat. U vraagt de buitenlandse aannemer dan best om een creditnota en een nieuwe factuur met Belgische btw. U kan hem ook een teruggave van de aan hem betaalde buitenlandse btw vragen, maar dit kan problemen met zich meebrengen.
KBO-nummer is niet verplicht voor buitenlandse aannemers die werken uitvoeren in België. Het is voldoende dat ze in dat geval enkel het BTW-nummer invullen op de factuur en het attest.
Kan ik Mijn VerbouwPremie en Mijn VerbouwLening aanvragen voor een aanbouw of uitbouw?
Een aanbouw of uitbouw is een uitbreiding van de woning: het uitbouwen van de woning/hoofdgebouw om een bestaande ruimte te vergroten of aanbouwen aan de woning/hoofdgebouw om een extra ruimte te creëren. Voor een aanbouw of uitbouw van de woning kunt u Mijn VerbouwLening aanvragen voor alle categorieën van werken (uitgezonderd een veranda). Mijn VerbouwPremie is afhankelijk van de doelgroep waartoe u behoort.
Voor een veranda is Mijn VerbouwPremie/Mijn VerbouwLening niet mogelijk. Een veranda is een ruimte waarvan de dakbedekking voor minstens de helft transparant is en de toegevoegde wanden voor minstens de helft uit glas bestaan, en die volledig kan worden afgesloten van de rest van de woning.
De deuren of (schuif)ramen die de hoofdwoning scheiden van een bijbouw, komen niet in aanmerking voor Mijn VerbouwPremie/Mijn VerbouwLening, behalve als die bijbouw een veranda is. In dit laatste geval maken de ramen en deuren van de gevel die uitkomen in deze veranda deel uit van het beschermd volume van de woning. Deze komen dan wel in aanmerking voor Mijn VerbouwPremie (afhankelijk van de doelgroep waartoe u behoort) en mijn VerbouwLening.
Moet ik renovatiewerken melden aan het kadaster?
Sommige renovatiewerken moet u spontaan en verplicht melden aan het kadaster (aangifteformulier 43B). Informeer u grondig over welke renovatiewerken u moet melden en wanneer u dit moet doen. Mijn VerbouwPremie stuurt geen gegevens door naar het kadaster.
```

### mvp-guidance-floor p-238b858c438d31fc07839a78 (context by lk-8d665199-220d-43fd-bb11-31e554e87cd8)

```text
Spontane aangifte is verplicht
Als u een bestaande woning grondig verbouwt, dan wordt het kadastraal inkomen van de woning (her)berekend. U moet zelf het Kadaster op de hoogte brengen binnen de 30 dagen na de voltooiing van de verbouwingswerken (vergroting, transformatie, samenvoeging met of splitsing van een ander onroerend goed).
```

### mvp-guidance-floor p-6b427b217d5c6782f3c38112 (context by lk-8d665199-220d-43fd-bb11-31e554e87cd8)

```text
Premiebedrag
Benieuwd welke premies u in 2026/2027 kunt aanvragen en op welk premiebedrag u recht hebt? Raadpleeg de simulator.
De aanvraagdatum van Mijn VerbouwPremie bepaalt tot welke doelgroep (inkomenscategorie) u behoort en voor welk premiebedrag u in aanmerking komt.
Ga naar de simulator 2026 opent in nieuw venster
Ga naar de simulator 2027 opent in nieuw venster
1. Woningen en privatieve delen appartementen
Eigenaar-bewoner uit inkomenscategorie 4 of verhuurder aan een woonmaatschappij
U kunt een premie krijgen tot 50% van de investering zonder btw voor de categorie vloer. De maximale premie bedraagt 1.500 euro.
Het totale factuurbedrag van de categorie vloer dat in aanmerking komt is minimaal 1.000 en maximaal 3.000 euro (exclusief btw). Bij een factuurbedrag hoger dan 3.000 euro wordt er voor de berekening van de premie geen rekening gehouden worden met het bedrag boven 3.000 euro.
Eigenaar-bewoner uit inkomenscategorie 3
U kunt een premie krijgen tot 35% van de investering zonder btw voor de categorie vloer. De maximale premie bedraagt 1.050 euro.
Het totale factuurbedrag van de categorie vloer dat in aanmerking komt is minimaal 1.000 en maximaal 3.000 euro (exclusief btw). Bij een factuurbedrag hoger dan 3.000 euro wordt er voor de berekening van de premie geen rekening gehouden worden met het bedrag boven 3.000 euro.
Eigenaar-bewoner uit inkomenscategorie 2
Voor aanvragen tot en met 28 februari 2026
U kunt een premie krijgen van 9 euro per m² vloerisolatie. Het aantal m² vloerisolatie dat in aanmerking komt is begrensd op 75m². De premie bedraagt maximum 675 euro en niet meer dan 25% van het netto factuurbedrag..
Het totale factuurbedrag van de categorie vloer moet minimaal 1.000 euro (exclusief btw) zijn.
Voor aanvragen vanaf 1 maart 2026
Er is geen premie meer mogelijk voor de categorie vloer.
Totaalrenovatiebonus (BENO-pass)
Activeerde u voor 30 juni 2022 de BENO-pass bij Fluvius voor de totaalrenovatiebonus? Dan moet u wel Mijn VerbouwPremie aanvragen. Via Mijn VerbouwPremie zullen deze werken immers automatisch worden toegevoegd aan uw een bestaande BENO-pass. Op Mijn Fluvius kunt u nagaan of u een BENO-pass heeft.
```

### mvp-contractor-information-sheet p-3152aadb08aa2a25ed353ea0 (cited by lk-d88df858-7265-44d8-bf92-d9a2af248217)

```text
- dakrenovatie zonder plaatsing voldoende nieuwe isolatie
- een (bijkomende) isolatielaag met een Rd-waarde van minder dan 4,5 m²K/W5
- afwerking binnenkant van dak (bv. gipsplaten)
- natte of droge kalkbepleistering (gyproc) op muren en plafonds
- afdak boven een niet-gesloten ruimte, bijvoorbeeld boven een terras
- vervangen van een deel van de dakbedekking door zonnepanelen
- reinigen van de dakbedekking en het voorzien van een waterdichte verflaag/coating
- wegnemen en terugplaatsen van zonnepanelen
- overzetdak over asbesthoudende dakbedekking
- isolatie zoldervloer na isolatie hellend dak van dezelfde ruimte (en omgekeerd)
TECHNISCHE INFO STERK AANGERADEN OM TE VERMELDEN OP DE OFFERTE/FACTUUR
- nieuw geplaatst isolatiemateriaal: oppervlakte, merk en type, lambdawaarde, Rd-waarde
- glas van dakramen en lichtkoepels: oppervlakte en Ug-waarde
Buitenmuur
KOMT IN AANMERKING
enkel werken aan buitenmuren van (in)direct verwarmde ruimtes
isolatiewerken:
- navulling bestaande spouwmuur (spouwmuurisolatie) volgens STS 71-1
- plaatsing isolatie langs binnenkant van buitenmuur, met Rd ≥ 2 m²K/W, door gecertificeerd aannemer of
aannemer begeleid door architect
```

### mvp-contractor-information-sheet p-8c948d8513502838dffde146 (cited by lk-d88df858-7265-44d8-bf92-d9a2af248217)

```text
- plaatsing isolatie langs buitenkant van buitenmuur met Rd 3 ≥ m²K/W
renovatiewerken, op voorwaarde dat er voldoende nieuwe isolatie geplaatst wordt/werd:
- verwijdering van asbesthoudende gevelbekleding4
- afbraak en plaatsing van borstweringen en balustrades bij balkons
- herstelling van betonrot bij balkons
- voegen van een nieuw aangebrachte gevelsteen
- dorpels, gevelplinten en venstertabletten
- afbraak en opbouw van buitenmuren, incl. dragende en steunende elementen
instructies voor aannemers SNELSTARTKAART 5/9
OFFERTES, FACTUREN EN ATTESTEN gepubliceerd op 1-jun-26
INFORMATIEBLAD AANNEMERS Mijn VerbouwPremie (MVP)
offertes, facturen en attesten Mijn VerbouwLening (MVL)
- naakte gemeenschappelijke muren (wachtmuren) waartegen niet gebouwd is/wordt
- bouwuitbreidingen, inclusief het afbreken en verplaatsen van een buitenmuur om de woning te vergroten
- plaatsing gevelsteen, gevelbekleding (bv. leien, pannen, plaatmateriaal, volkern, schroten…) en
gevelbepleistering (bv. siliconenhars, kurk…), indien isolatie langs buitenkant van de buitenmuur
- verwijderen oude spouwmuurisolatie bij het aanbrengen van nieuwe spouwmuurisolatie
- verbreden dakranden
KOMT NIET IN AANMERKING
- een (bijkomende) isolatielaag met een Rd-waarde van minder dan 2 m²K/W (isolatie langs de binnenkant van
```

### mvp-contractor-information-sheet p-4ac06c04c5e6d20a8f4c55e3 (cited by lk-d88df858-7265-44d8-bf92-d9a2af248217)

```text
de buitenmuur) of 3 m²K/W (isolatie langs de buitenkant van de buitenmuur) 5
- werken aan gemeenschappelijke muren waar langs beide kanten tegen gebouwd is
- behandeling tegen optrekkend vocht door waterkerende laag of injectie muren (zie categorie
voorbereidingswerken isolatie)
- behandeling tegen kelder- en huiszwam, incl. verwijderen aangetast hout, reinigen aangetaste delen,
vervangen verwijderd hout en chemische behandeling oppervlakken (zie categorie voorbereidingswerken
isolatie)
- (isolatie)werken aan gemeenschappelijke buitenmuren van gesloten/halfopen bebouwing
- kaleien
- spuitkurk indien niet samen aangebracht met nieuwe buitenmuurisolatie
- natte of droge bepleistering op binnenkant van buitenmuur (gips-, kalk-, en leembepleistering), ook niet
wanneer de isolatie langs de binnenkant van de buitenmuur wordt geplaatst
- bevloering van balkon
- muurbekledingen (lambriseringen), coatings, waterdichte cementeringen, elektro-osmose...
- siliconenharsbepleistering of andere niet-kalkgebonden bepleistering
- uitslijpen en hervoegen van een bestaande gevel
- vloer- en wanddrainage, pompinstallaties en pompputten
- na-isolatie van al deels geïsoleerde spouwen
- afwerking van buitenmuren (gevelbekleding) bij bestaande isolatie of nieuwe spouwmuurisolatie
TECHNISCHE INFO STERK AANGERADEN OM TE VERMELDEN OP DE OFFERTE/FACTUUR
```

### mvp-contractor-information-sheet p-1a9de43adb7ae662175dc82e (cited by lk-d88df858-7265-44d8-bf92-d9a2af248217)

```text
- nieuw geplaatste isolatie via spouw: merk, type, lambdawaarde en spouwbreedte, opgevulde
muuroppervlakte
- nieuw geplaatste isolatie langs binnen- of buitenkant: geïsoleerde oppervlakte, merk, type en Rd-waarde
Vloer
KOMT IN AANMERKING
isolatiewerken
- plaatsing van nieuwe vloerisolatie op volle grond of op plafond van kelder/verluchte ruimte onder een
verwarmde ruimte, met Rd ≥ 2 m²K/W
renovatiewerken, op voorwaarde dat er voldoende nieuwe isolatie geplaatst wordt/werd:
- fundering en behandeling stabiliteitsproblemen
- afbraak en opbouw van draagvloer op gelijkvloers
- aanbrengen van dekvloer (chape) op gelijkvloers
- asbestverwijdering
- wapening
KOMT NIET IN AANMERKING
- renovatie zonder plaatsing voldoende nieuwe isolatie
- een (bijkomende) isolatielaag met een Rd-waarde van minder dan 2 m²K/W5
- afwerking met vloerbekleding (tegels, parket, laminaat, vinyl…)
- werken aan vloeren van tussenverdiepingen (= binnenrenovatie)
- ondervloer (bv. bij laminaat)
```

### mvp-contractor-information-sheet p-fd6bf2aa795b4c80d94a7264 (cited by lk-d88df858-7265-44d8-bf92-d9a2af248217)

```text
- vloer- en wanddrainage, incl. plaatsing van pompinstallaties of pompputten.
TECHNISCHE INFO STERK AANGERADEN OM TE VERMELDEN OP DE OFFERTE/FACTUUR
- isolatiemateriaal: merk en type, lambdawaarde, Rd-waarde, geïsoleerde oppervlakte
5
Komt niet in aanmerking voor MVP, komt wel in aanmerking voor MVL.
instructies voor aannemers SNELSTARTKAART 6/9
OFFERTES, FACTUREN EN ATTESTEN gepubliceerd op 1-jun-26
INFORMATIEBLAD AANNEMERS Mijn VerbouwPremie (MVP)
offertes, facturen en attesten Mijn VerbouwLening (MVL)
Ramen en deuren
KOMT IN AANMERKING
enkel ramen en deuren van (in)direct verwarmde ruimtes
vermeld op offertes en facturen afzonderlijk de prijzen voor rolluiken, vliegenramen, zonwering, sierluiken,
garagepoorten, ventilatieroosters die niet in de nieuwe ramen verwerkt zijn
beglazing:
- plaatsing van hoogrendementsglas, transparante kunststofplaten (polycarbonaat) en lichtkoepels met een
U(g) waarde van maximum 1 W/m²K
- beglazing van voorzetramen die voldoet aan de maximale U(g)-waarde
- ventilatieroosters indien ze verwerkt zijn in de nieuwe ramen
buitenschrijnwerk
```

### mvp-contractor-information-sheet p-a736bdfcb1d95dad4cb74267 (context by lk-d88df858-7265-44d8-bf92-d9a2af248217)

```text
plaatsing van ramen en deuren met hoogrendementsglas/transparante kunststofplaten, eventueel met
ventilatieroosters in de ramen
de aanvrager moet aantonen dat aan de minimale ventilatie-eisen is voldaan. Als er niet aan minimale
ventilatie-eisen is voldaan, kan de aanvrager enkel een premie voor de beglazing krijgen, en niet voor het
schrijnwerk. Zie voor meer informatie: https://www.vlaanderen.be/premies-voor-renovatie/mijn-
verbouwpremie/mijn-verbouwpremie-voor-ramen-en-deuren/ventilatievoorwaarden-mijn-verbouwpremie
- https://www.vlaanderen.be/epb-pedia/epb-plichtig-toepassing-en-eisen/epb-eisen/ventilatie-eisen
- plaatsing van volle buitendeuren
- plaatsing van borstweringen of balustrades bij lage ramen mits plaatsing hoogrendementsglas
- voorzetramen met beglazing die voldoet aan de maximale U(g)-waarde
- ventilatieroosters indien ze verwerkt zijn in de nieuwe ramen
- afbraak en afvoer van oude ramen, vensters en buitendeuren en van oude borstweringen en balustrades bij
lage ramen
- plaatsing van nieuwe venstertabletten en dorpels bij nieuw schrijnwerk (met hoogrendemenstglas of volle
buitendeur)
- bijwerken van pleisterwerk en terugplaatsen van rolluiken
KOMT NIET IN AANMERKING
- ventilatieroosters die niet in de nieuwe ramen verwerkt zijn (bv. in rolluikkast of buitenmuur geplaatst)
- plaatsing beglazing en buitenschrijnwerk in veranda (dakbedekking voor minstens de helft transparant en de
toegevoegde wanden voor minstens de helft uit glas + kan volledig afgesloten worden van de rest van de
```

### flemish-energy-decree-2010 p-215ae05d9965497802c88c0a (context by lk-d88df858-7265-44d8-bf92-d9a2af248217)

```text
§ 7. In afwijking van paragraaf 1 tot en met 4 komen dossiers waarbij de omgevingsvergunning voor stedenbouwkundige handelingen werd aangevraagd vanaf de dag dat voor de werken en doelgroep die het voorwerp uitmaakt van deze premie een btw-verlaging van minder dan 21% in werking treedt, niet in aanmerking voor de sloop-en-heropbouwpremie indien zij op basis van de federale btw-wetgeving in aanmerking kunnen komen voor de btw-verlaging van minder dan 21% bij sloop en heropbouw.
```

### flemish-energy-decree-2010 p-893a202e173824c08b9cbd68 (cited by lk-d88df858-7265-44d8-bf92-d9a2af248217)

```text
§1. Aan de investeerder die daarvoor een aanvraag indient, worden premies verleend voor de volgende categorieën van energiebesparende werkzaamheden in bestaande premiewoningen, woongebouwen en collectieve woongebouwen of andere gebouwen die geheel of gedeeltelijk worden herbestemd tot nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw, en die in het Vlaamse Gewest liggen:
1° een premie voor nieuwe dak- of zoldervloerisolatie die door een aannemer is geplaatst, op voorwaarde dat de warmteweerstand Rd van de nieuw aangebrachte isolatielaag minimaal 4,5 m2K/W bedraagt. De premie wordt op de volgende wijze vastgesteld:
criterium premie bijkomende voorwaarden
premieaanvragen die vóór 1 juli 2025 zijn ingediend 4 euro/m2 /
premieaanvragen die vanaf 1 juli 2025 tot en met 28 februari 2026 zijn ingediend 8 euro/m2 begrensd op 100 m2
2° een premie voor nieuwe spouwmuurisolatie die door een aannemer in een buitenmuur is geplaatst. De premie wordt op de volgende wijze vastgesteld:
criterium premie bijkomende voorwaarden
premieaanvragen die vóór 1 juli 2025 zijn ingediend 5 euro/m2 / de gebruikte materialen, de plaatsingstechnieken en de plaatsers voldoen volledig aan de STS, vermeld in artikel 1, 1°, van het koninklijk besluit van 1 februari 2018 betreffende de statuten en de procedure voor de vaststelling van de Technische Specificaties, voor de plaatsing van isolatie in spouwmuren
premieaanvragen die vanaf 1 juli 2025 tot en met 28 februari 2026 zijn ingediend 5 euro/m2 de premies vermeld, in punt 2°, 3° en 4°, zijn samen begrensd op 100 m2
3° een premie voor nieuwe isolatie die door een aannemer aan de buitenkant van een buitenmuur is geplaatst, op voorwaarde dat de warmteweerstand Rd van de nieuw aangebrachte isolatielaag minimaal 3 m2K/W bedraagt. De premie wordt op de volgende wijze vastgesteld:
criterium premie bijkomende voorwaarden
premieaanvragen die vóór 1 juli 2025 zijn ingediend 30 euro per m2 /
premieaanvragen die vanaf 1 juli 2025 tot en met 28 februari 2026 zijn ingediend 15 euro per m2 de premies, vermeld in punt 2°, 3° en 4°, zijn samen begrensd op 100 m2
4° een premie voor isolatie die een aannemer aan de binnenkant van een buitenmuur heeft geplaatst, op voorwaarde dat de warmteweerstand van de nieuw aangebrachte isolatielaag minimaal 2 m2K/W bedraagt. De premie wordt op de volgende wijze vastgesteld:
criterium premie bijkomende voorwaarden
premieaanvragen die vóór 1 juli 2025 zijn ingediend 15 euro per m2 / de uitgevoerde werkzaamheden worden begeleid door een architect die ingeschreven is in de tabel van de Orde van Architecten en die een controletaak uitoefent op de werkzaamheden, of de isolatiematerialen worden geplaatst door een aannemer waarvan op het ogenblik van de uitvoering de zaakvoerder of een werknemer beschikt over een certificaat van bekwaamheid voor de plaatsing van binnenmuurisolatie als vermeld in artikel 8.5.1, §1, 8°, van dit besluit. Als die aannemer niet beschikt over het certificaat van bekwaamheid voor de plaatsing van binnenmuurisolatie, vermeld in artikel 8.5.1, §1, 8°, van dit besluit, wordt de kwaliteitsvolle uitvoering gevalideerd door een persoon die beschikt over dat certificaat.
premieaanvragen die vanaf 1 juli 2025 tot en met 28 februari 2026 zijn ingediend 10 euro per m2 de premies, vermeld in punt 2°, 3° en 4°, zijn samen begrensd op 100 m2
5° een premie voor nieuwe vloerisolatie die een aannemer op volle grond heeft geplaatst of nieuwe isolatie die een aannemer op het plafond van een kelder of een verluchte ruimte onder een verwarmde ruimte heeft geplaatst, op voorwaarde dat de warmteweerstand van de nieuw aangebrachte isolatielaag minimaal 2 m2K/W bedraagt. De premie wordt op de volgende wijze vastgesteld:
criterium premie bijkomende voorwaarden
premieaanvragen die vóór 1 juli 2025 zijn ingediend 6 euro/m2 /
```

### flemish-energy-decree-2010 p-648b5d0470274538d4c83dad (cited by lk-d88df858-7265-44d8-bf92-d9a2af248217)

```text
premieaanvragen die vanaf 1 juli 2025 tot en met 28 februari 2026 zijn ingediend 6 euro/m2 begrensd op 75 m2
6° een premie voor nieuwe oppervlaktebeglazing die een aannemer heeft geplaatst, op voorwaarde dat de nieuw geplaatste beglazing een warmtedoorgangscoëfficiënt U van maximaal 1,0 W/m2K heeft. De premie wordt op de volgende wijze vastgesteld:
criterium premie bijkomende voorwaarden
premieaanvragen die vóór 1 juli 2025 zijn ingediend 16 euro/m2 /
premieaanvragen die vanaf 1 juli 2025 tot en met 28 februari 2026 zijn ingediend 30 euro/m2 begrensd op 20 m2
De premies, vermeld in het eerste lid, worden op de volgende wijze begrensd:
1° voor premieaanvragen ingediend tot en met 30 juni 2025: 40% van de in aanmerking komende investeringskosten, exclusief btw;
2° voor premieaanvragen ingediend vanaf 1 juli 2025 tot en met 28 februari 2026: 20% van de in aanmerking komende investeringskosten, exclusief btw.
Voor huishoudelijke afnemers die zijn aangesloten op het elektriciteitsdistributienet met toepassing van het uitsluitend nachttarief, zijn de volgende verhogingen van toepassing op eindfacturen vanaf 1 januari 2021 en premieaanvragen die vóór 1 juli 2025 zijn ingediend:
1° de premie, vermeld in het eerste lid, 1°, wordt verhoogd met 2 euro per m2;
2° de premie, vermeld in het eerste lid, 2°, wordt verhoogd met 2,5 euro per m2;
3° de premie, vermeld in het eerste lid, 3°, wordt verhoogd met 15 euro per m2;
4° de premie, vermeld in het eerste lid, 4°, wordt verhoogd met 7,5 euro per m2;
5° de premie, vermeld in het eerste lid, 5°, wordt verhoogd met 3 euro per m2;
6° de premie, vermeld in het eerste lid, 6°, wordt verhoogd met 8 euro per m2.
De som van de premie, vermeld in het eerste lid, en de verhoging, vermeld in het derde lid, is begrensd tot 50% van de investeringskosten, vermeld op de betreffende facturen, exclusief btw.
De premie voor nieuw geplaatste dak- of zoldervloerisolatie, vermeld in het eerste lid, 1°, wordt verhoogd met 8 euro per m2 als de plaatsing van de dak- of zoldervloerisolatie wordt voorafgegaan door de verwijdering van asbesthoudende dakbedekking of een asbesthoudend onderdak. De verhoging is van toepassing op eindfacturen vanaf 1 januari 2021. De som van de premie, vermeld in het eerste lid, 1°, de verhoging, vermeld in het derde lid, 1°, in voorkomend geval, en de verhoging, vermeld in dit lid, is begrensd tot 50% van de investeringskosten, vermeld op de betreffende facturen, exclusief btw.
De premie voor nieuw geplaatste isolatie aan de buitenkant van een buitenmuur, vermeld in het eerste lid, 3°, wordt verhoogd met 8 euro per m2 als de plaatsing van isolatie aan de buitenkant van een buitenmuur wordt voorafgegaan door de verwijdering van asbesthoudende gevelbekleding. De verhoging is van toepassing op eindfacturen vanaf 1 januari 2021 en aanvragen die vóór 1 juli 2025 zijn ingediend. De som van de premie, vermeld in het eerste lid, 3°, de verhoging, vermeld in het derde lid, 3°, in voorkomend geval, en de verhoging, vermeld in dit lid, is begrensd tot 50% van de investeringskosten, vermeld op de betreffende facturen, exclusief btw.
Als de plaatsing van de nieuwe oppervlaktebeglazing, vermeld in het eerste lid, 6°, gepaard gaat met de vervanging van buitenschrijnwerk, wordt bij premieaanvragen die vanaf 1 juli 2025 tot en met 28 februari 2026 zijn ingediend ook voldaan aan tenminste een van de volgende eisen:
1° de luchttoevoereisen, vermeld in bijlage IX, die bij dit besluit is gevoegd, voor de woonkamers, slaapkamers, studeerkamers, speelkamers of analoge ruimten waarin het buitenschrijnwerk wordt geplaatst;
```

### flemish-housing-code-government-decree-2021 p-70e6b034a182ec8b5277bc78 (context by lk-d88df858-7265-44d8-bf92-d9a2af248217)

```text
§1. De werkzaamheden moeten erop gericht zijn de premiewoning minstens te doen beantwoorden aan de normen die vastgesteld zijn met toepassing van artikel 3.1 van de Vlaamse Codex Wonen van 2021 en door of krachtens artikel 6.4.1/1 van het Energiebesluit van 19 november 2010.
```

### flemish-housing-code-government-decree-2021 p-bb91f6ed55f4cdc5f47e27bb (cited by lk-d88df858-7265-44d8-bf92-d9a2af248217)

```text
§2. De werkzaamheden worden hierna limitatief opgesomd in de volgende categorieën:
1° dakrenovatie:
a) het aanbrengen van dak- of zoldervloerisolatie die voldoet aan de criteria door of krachtens artikel 6.4.1/1, §1, eerste lid, 1°, van het Energiebesluit van 19 november 2010;
b) de afbraak van dakstructuren en de vervanging door draagkrachtige elementen;
c) de verwijdering van asbesthoudende dakbedekking of een asbesthoudend onderdak;
d) het aanbrengen van een onderdak bij hellende daken en de waterdichte bedekking;
e) de behandeling van houten dakstructuren tegen zwammen en insecten;
f) het plaatsen van dakdoorbrekingen, zoals de dak(vlak)ramen, de lichtkoepels die voorzien zijn van glas met een warmtegeleidingscoëfficiënt (Ug) van maximaal 1,0 W/m2K en de lichtkokers;
g) het vervangen en plaatsen van dakgoten en afvoerpijpen;
2° buitenmuurrenovatie:
a) het aanbrengen van buitenmuurisolatie volgens de criteria door of krachtens artikel 6.4.1/1,§1, eerste lid, 2°, van het Energiebesluit van 19 november 2010;
b) het aanbrengen van buitenmuurisolatie volgens de criteria door of krachtens artikel 6.4.1/1, §1, eerste lid, 3°, van het Energiebesluit van 19 november 2010;
c) het aanbrengen van buitenmuurisolatie volgens de criteria door of krachtens artikel 6.4.1/1, §1, eerste lid, 4°, van het Energiebesluit van 19 november 2010;
d) de afbraak van buitenmuren en de vervanging door nieuwe muren, inclusief de dragende of steunende elementen in die muren, zoals kolommen, balken en lateien, samen met het aanbrengen van buitenmuurisolatie, vermeld in punt a), b), of c);
e) de verwijdering van asbesthoudende gevelbekleding;
f) de afbraak van borstweringen of balustrades bij balkons en de plaatsing van nieuwe borstweringen of balustrades bij balkons;
g) de afwerking van buitenmuren met gevelsteen, gevelbekleding of bepleistering in materialen die daar speciaal voor bestemd zijn, samen met het aanbrengen van buitenmuurisolatie, vermeld in punt b);
h) ...;
i) ...;
j) ...;
```

### flemish-housing-code-government-decree-2021 p-8570c1348485bbb5715fb9ec (context by lk-d88df858-7265-44d8-bf92-d9a2af248217)

```text
3° renovatie van buitenschrijnwerk:
a) de afbraak en plaatsing van buitenschrijnwerk met beglazing samen met de afbraak en plaatsing van oppervlakte beglazing volgens de criteria door of krachtens artikel 6.4.1/1, eerste lid, §1, 6°, van het Energiebesluit van 19 november 2010;
b) het plaatsen van volle buitendeuren met een maximale U-waarde van 2,0 W/m2K;
c) de afbraak van borstweringen of balustrades bij lage ramen en de plaatsing van nieuwe borstweringen of balustrades bij lage ramen;
d) de afbraak en plaatsing van oppervlakte beglazing volgens de criteria door of krachtens artikel 6.4.1/1, eerste lid, §1, 6°, van het Energiebesluit van 19 november 2010 in het bestaande buitenschrijnwerk;
4° renovatie van vloeren en funderingen:
a) nieuw geplaatste vloerisolatie op volle grond of nieuw geplaatste isolatie op het plafond van een kelder of een verluchte ruimte onder een verwarmde ruimte volgens de criteria door of krachtens artikel 6.4.1/1, §1, eerste lid, 5°, van het Energiebesluit van 19 november 2010;
b) de afbraak en opbouw van draagvloeren op het gelijkvloers, met inbegrip van het verwijderen van asbest, samen met de werkzaamheden, vermeld in punt a);
c) het aanbrengen van een dekvloer, ook chape genoemd, samen met de werkzaamheden, vermeld in punt a);
d) het plaatsen van fundering en de behandeling van stabiliteitsproblemen;
e) ...;
f) ....
5° voorbereiding in functie van isolatie:
a) de behandeling van muren tegen optrekkend vocht door een waterkerende laag te plaatsen of de muren te injecteren met de producten die de muur waterdicht maken;
b) de behandeling van muren tegen kelder- of huiszwam;
c) de behandeling van draagvloeren tegen zwammen en insecten;
d) de behandeling van ondergrondse muren tegen insijpelend vocht;
6° voorbereidingswerken in functie van elektriciteit en sanitair:
a) elektrische installatie: het aanbrengen of vervangen van de elementen om stroom en telecommunicatie te verdelen in de woning, inclusief de aansluiting op het openbare net en de plaatsing van de meetinstallatie voor elektriciteit. De conformiteit van de installatie met het Algemeen Reglement op de Elektrische Installaties moet aangetoond worden met een attest van een erkend keuringsorgaan dat dateert van na de uitgevoerde werken en voor de aanvraagdatum;
b) het vervangen van de leidingen van de centrale verwarming waaronder ook vloer- of wandverwarming;
```

### flemish-energy-decree-2010 p-b3b72802621e5c71832fbe30 (context by lk-d88df858-7265-44d8-bf92-d9a2af248217)

```text
Voor nieuwe aanvragen van de verbouwlening geldt de wettelijke rentevoet, verminderd met drie procent, vanaf de tweede werkdag na de bekendmaking van de wettelijke rentevoet in het Belgisch Staatsblad door de bevoegde federale instantie.
In afwijking van het eerste lid wordt voor de particulieren, vermeld in artikel 7.9.2/0/8, eerste lid, 1° en 2°, van dit besluit, die voldoen aan de inkomensgrenzen, vermeld in artikel 5.187, tweede lid, 3°, van het besluit Vlaamse Codex Wonen van 2021, de rentevoet van de verbouwlening, vermeld in het eerste lid, bijkomend verminderd met één procent.
In afwijking van het eerste lid wordt voor de particulieren, vermeld in artikel 7.9.2/0/8, eerste lid, 1° en 2°, van dit besluit, die voldoen aan de inkomensgrenzen, vermeld in artikel 5.187, tweede lid, 4°, van het Besluit Vlaamse Codex Wonen van 2021, en de particulieren, niet commerciële instellingen en coöperatieve vennootschappen, vermeld in artikel 7.9.2/0/8, eerste lid, 3° en 4°, van dit besluit, de rentevoet van de verbouwlening, vermeld in het eerste lid, bijkomend verminderd met twee procent.
De rentevoet van de verbouwlening, vermeld in het eerste tot en met het derde lid, is nooit negatief. Als de rentevoet van de verbouwlening die wordt berekend conform het eerste tot en met het derde lid, negatief is, bedraagt de rentevoet nul procent.
Het VEKA brengt PMV/z-Leningen op de hoogte van de toepasselijke rentevoeten.
```

### flemish-energy-decree-2010 p-b8964b8e3f7dc529049cf371 (cited by lk-d88df858-7265-44d8-bf92-d9a2af248217)

```text
De verbouwlening heeft een looptijd van ten hoogste driehonderd maanden en wordt verstrekt voor:
1° de investeringen in de categorieën van werkzaamheden, vermeld in artikel 5.189, §2, eerste lid, 1° tot en met 6°, van het Besluit Vlaamse Codex Wonen van 2021;
2° de investeringen, vermeld in artikel 6.4.1/1/1, eerste lid, 2° tot en met 5°, en artikel 6.4.1/5/1, eerste lid, 2° en 3°, van dit besluit, inclusief de voorbereidende werken en de bijbehorende afgifte-elementen;
3° de investering in een nieuwe op een dak geplaatste fotovoltaïsche installatie, als die voldoet aan de voorwaarden, vermeld in het tweede lid, inclusief de voorbereidende werken;
4° de investering in de aansluiting van de woning of het gebouw op een warmtenet, inclusief de voorbereidende werken;
5° de investering in de plaatsing door een aannemer van bijkomende isolatie om te komen tot de minimale warmteweerstand Rd, vermeld in artikel 6.4.1/1, §1, eerste lid, 1°, 3°, 4° en 5°, van dit besluit;
De investering, vermeld in het eerste lid, 3°, voldoet aan de volgende voorwaarden:
1° de omvormer heeft een maximaal AC-vermogen van 10 kVA;
2° als de fotovoltaïsche installatie geplaatst wordt op het dak van een gebouw dat wordt verwarmd, is het dak van dat gebouw geïsoleerd, zodat de totale isolatie van het dak en de zoldervloer een warmteweerstand Rd heeft van ten minste 4,5 m2K/W;
3° de persoon die de kwaliteitsvolle uitvoering van de installatie valideert, beschikt over een certificaat van bekwaamheid als vermeld in artikel 8.5.1, §1, 1°;
4° per gebouw kan maar één verbouwlening voor een fotovoltaïsche installatie worden toegekend, op voorwaarde dat achter het aansluitingspunt in kwestie nog geen andere fotovoltaïsche installatie in dienst is gesteld, met uitzondering van het geval van een eigendomsoverdracht waarbij voorafgaand aan de eigendomsoverdracht de installatie is verwijderd. De fotovoltaïsche installatie wordt gedurende een periode van minstens vijftien jaar na de indienstname niet verplaatst naar een ander perceel.
In afwijking van het tweede lid, 1°, kan de verbouwlening ook worden verstrekt aan de vereniging van mede-eigenaars, vermeld in artikel 7.9.2/0/8, 8°, voor een door een aannemer op het dak van het gebouw waarvoor de vereniging van mede-eigenaars verantwoordelijk is, nieuw te plaatsen fotovoltaïsche installatie met een maximaal AC-vermogen van de omvormer van meer dan 10 kVA, tenzij er voor de plaatsing van die fotovoltaïsche installatie reeds steun in de vorm van een investeringssubsidie werd toegekend conform het bepaalde in titel VII, hoofdstuk XI van dit besluit.
De woning of het gebouw, vermeld in artikel 7.9.2/0/8, ligt in het Vlaamse Gewest en voldoet voor de investeringen, vermeld in het eerste lid, 1° en 5°, aan een van de volgende voorwaarden:
1° de woning of het gebouw is voor 1 januari 2006 aangesloten op het elektriciteitsdistributienetwerk;
2° de eerste ingebruikneming ervan dateert volgens de meest recente gegevens van de Federale Overheidsdienst Financiën van vóór 1 januari 2006.
De woning of het gebouw, vermeld in artikel 7.9.2/0/8 van dit besluit, ligt in het Vlaamse Gewest en voldoet voor de investeringen, vermeld in het eerste lid, 2° tot en met 4°, aan een van de volgende voorwaarden:
1° de woning of het gebouw is vóór 1 januari 2014 aangesloten op het elektriciteitsdistributienet;
2° de omgevingsvergunning voor stedenbouwkundige handelingen is meer dan vijf jaar geleden verleend, de woning of het gebouw voldoet aan de op haar van toepassing zijnde EPB-eisen of de administratieve geldboete voor het niet-voldoen aan de EPB-eisen zoals vermeld in artikel 13.4.6 van het Energiedecreet van 8 mei 2009 bedraagt minder dan 250 euro.
De verbouwlening kan, in de gevallen vermeld in artikel 7.9.2/0/8, 1°, 3°, 4°, 6° en 8°, niet worden toegekend als er al een verbouwlening loopt voor hetzelfde onroerend goed, of voor een gedeelte ervan.
Met behoud van de toepassing van het eerste tot en met het vijfde lid kan voor de werkzaamheden, vermeld in artikel 5.189 van het Besluit Vlaamse Codex Wonen van 2021, alleen een verbouwlening worden toegekend als de volgende voorwaarden zijn vervuld:
```

### flemish-energy-decree-2010 p-f207a6a863ab948fe1dcd86f (cited by lk-d88df858-7265-44d8-bf92-d9a2af248217)

```text
1° de werkzaamheden, vermeld in artikel 5.189, §2, eerste lid, 1°, b), tot en met g), van het Besluit Vlaamse Codex Wonen van 2021, worden samen uitgevoerd met het werk, vermeld in artikel 5.189, §2, eerste lid, 1°, a), van het Besluit Vlaamse Codex Wonen van 2021, of de aanvrager kan aantonen dat de premiewoning al voldoet aan het niveau van isolatie, vermeld in artikel 6.4.1/1, eerste lid, 1°, van dit besluit;
2° de werkzaamheden, vermeld in artikel 5.189, §2, eerste lid, 2°, e) en f), van het Besluit Vlaamse Codex Wonen van 2021, worden samen uitgevoerd met de werkzaamheden, vermeld in artikel 5.189, §2, eerste lid, 2°, a), b), of c), van het Besluit Vlaamse Codex Wonen van 2021, of de aanvrager kan aantonen dat de buitenmuur waarop de werkzaamheden, vermeld in artikel 5.189, §2, eerste lid, 2°, e), tot en met g), van het Besluit Vlaamse Codex Wonen van 2021, betrekking hebben, voldoet aan het niveau van isolatie, vermeld in artikel 6.4.1/1, eerste lid, 2°, 3° of 4°, van dit besluit;
3° de werkzaamheden, vermeld in artikel 5.189, §2, eerste lid, 3°, c), van het Besluit Vlaamse Codex Wonen van 2021, worden samen uitgevoerd met de werkzaamheden, vermeld in artikel 5.189, §2, eerste lid, 3°, a), of d) van het Besluit Vlaamse Codex Wonen van 2021, of de aanvrager kan aantonen dat de lage ramen waarvoor de nieuwe borstwering of balustrade wordt geplaatst, voldoen aan het niveau van beglazing, vermeld in artikel 6.4.1/1, eerste lid, 6°, van dit besluit;
4° de werkzaamheden, vermeld in artikel 5.189, §2, eerste lid, 4°, d), van het Besluit Vlaamse Codex Wonen van 2021, worden samen uitgevoerd met de werkzaamheden, vermeld in artikel 5.189, §2, eerste lid, 4°, a), van het Besluit Vlaamse Codex Wonen van 2021, of de aanvrager kan aantonen dat de werkzaamheden, vermeld in artikel 5.189, §2, eerste lid, 4°, a), van het Besluit Vlaamse Codex Wonen van 2021, al zijn uitgevoerd volgens het niveau van isolatie, vermeld in artikel 6.4.1/1, eerste lid, 5°, van het dit besluit.
```

### flemish-energy-decree-2010-codex-2027-01-07 p-0701346fbc2d0336d4f08d08 (context by lk-d88df858-7265-44d8-bf92-d9a2af248217)

```text
Artikel 7.9.2/0/11. ( 01/01/2027 - ... )
Voor nieuwe aanvragen van de verbouwlening door de particulieren, niet-commerciële instellingen en coöperatieve vennootschappen, vermeld in artikel 7.9.2/0/8, eerste lid, 1° tot en met 7° geldt de wettelijke rentevoet, verminderd met drie procent, vanaf de tweede werkdag na de bekendmaking van de wettelijke rentevoet in het Belgisch Staatsblad door de bevoegde federale instantie.
In afwijking van het eerste lid wordt voor de particulieren, vermeld in artikel 7.9.2/0/8, eerste lid, 1° en 2°, van dit besluit, die voldoen aan de inkomensgrenzen, vermeld in artikel 5.187, tweede lid, 3°, van het besluit Vlaamse Codex Wonen van 2021, de rentevoet van de verbouwlening, vermeld in het eerste lid, bijkomend verminderd met één procent.
In afwijking van het eerste lid wordt voor de particulieren, vermeld in artikel 7.9.2/0/8, eerste lid, 1° en 2°, van dit besluit, die voldoen aan de inkomensgrenzen, vermeld in artikel 5.187, tweede lid, 4°, van het Besluit Vlaamse Codex Wonen van 2021, en de particulieren, niet commerciële instellingen en coöperatieve vennootschappen, vermeld in artikel 7.9.2/0/8, eerste lid, 3°, 4° en 5°, van dit besluit, de rentevoet van de verbouwlening, vermeld in het eerste lid, bijkomend verminderd met twee procent.
Voor nieuwe aanvragen van de verbouwlening door de vereniging van mede-eigenaars, vermeld in artikel 7.9.2/0/8, eerste lid, 8°, geldt de wettelijke rentevoet, verminderd met twee procent, vanaf de tweede werkdag na de bekendmaking van de wettelijk rentevoet in het Belgisch staatsblad door de bevoegde federale instantie.
De rentevoet van de verbouwlening, vermeld in het eerste tot en met het vierde lid, is nooit negatief. Als de rentevoet van de verbouwlening die wordt berekend conform het eerste tot en met het vierde lid, negatief is, bedraagt de rentevoet nul procent.
Het VEKA brengt PMV/z-Leningen op de hoogte van de toepasselijke rentevoeten.
```

### flemish-energy-decree-2010-codex-2027-01-07 p-77222a28c81c9cf7420abd61 (cited by lk-d88df858-7265-44d8-bf92-d9a2af248217)

```text
Artikel 7.9.2/0/12. ( 01/01/2027 - ... )
De verbouwlening heeft een looptijd van ten hoogste driehonderd maanden en wordt verstrekt voor:
1° de investeringen in de categorieën van werkzaamheden, vermeld in artikel 5.189, §2, eerste lid, 1° tot en met 6°, van het Besluit Vlaamse Codex Wonen van 2021;
2° de investeringen, vermeld in artikel 6.4.1/1/1, eerste lid, 2° tot en met 5°, en artikel 6.4.1/5/1, eerste lid, 2° en 3°, van dit besluit, inclusief de voorbereidende werken en de bijbehorende afgifte-elementen;
3° de investering in een nieuwe op een dak geplaatste fotovoltaïsche installatie, als die voldoet aan de voorwaarden, vermeld in het tweede lid, inclusief de voorbereidende werken;
4° de investering in de aansluiting van de woning of het gebouw op een warmtenet, inclusief de voorbereidende werken;
5° de investering in de plaatsing door een aannemer van bijkomende isolatie om te komen tot de minimale warmteweerstand Rd, vermeld in artikel 6.4.1/1, §1, eerste lid, 1°, 3°, 4° en 5°, van dit besluit;
Aan de vereniging van mede-eigenaars, vermeld in artikel 7.9.2/0/8, eerste lid, 8°, wordt de verbouwlening ook verstrekt voor de werken die samenhangen met de werken, vermeld in het eerste lid. De minister bepaalt de werken die in aanmerking komen.
De investering, vermeld in het eerste lid, 3°, voldoet aan de volgende voorwaarden:
1° de omvormer heeft een maximaal AC-vermogen van 10 kVA;
2° als de fotovoltaïsche installatie geplaatst wordt op het dak van een gebouw dat wordt verwarmd, is het dak van dat gebouw geïsoleerd, zodat de totale isolatie van het dak en de zoldervloer een warmteweerstand Rd heeft van ten minste 4,5 m2K/W;
3° de persoon die de kwaliteitsvolle uitvoering van de installatie valideert, beschikt over een certificaat van bekwaamheid als vermeld in artikel 8.5.1, §1, 1°;
4° per gebouw kan maar één verbouwlening voor een fotovoltaïsche installatie worden toegekend, op voorwaarde dat achter het aansluitingspunt in kwestie nog geen andere fotovoltaïsche installatie in dienst is gesteld, met uitzondering van het geval van een eigendomsoverdracht waarbij voorafgaand aan de eigendomsoverdracht de installatie is verwijderd. De fotovoltaïsche installatie wordt gedurende een periode van minstens vijftien jaar na de indienstname niet verplaatst naar een ander perceel.
In afwijking van het derde lid, 1°, kan de verbouwlening ook worden verstrekt aan de vereniging van mede-eigenaars, vermeld in artikel 7.9.2/0/8, 8°, voor een door een aannemer op het dak van het gebouw waarvoor de vereniging van mede-eigenaars verantwoordelijk is, nieuw te plaatsen fotovoltaïsche installatie met een maximaal AC-vermogen van de omvormer van meer dan 10 kVA, tenzij er voor de plaatsing van die fotovoltaïsche installatie reeds steun in de vorm van een investeringssubsidie werd toegekend conform het bepaalde in titel VII, hoofdstuk XI van dit besluit.
De woning of het gebouw, vermeld in artikel 7.9.2/0/8, ligt in het Vlaamse Gewest en voldoet voor de investeringen, vermeld in het eerste lid, 1° en 5°, aan een van de volgende voorwaarden:
1° de woning of het gebouw is voor 1 januari 2006 aangesloten op het elektriciteitsdistributienetwerk;
2° de eerste ingebruikneming ervan dateert volgens de meest recente gegevens van de Federale Overheidsdienst Financiën van vóór 1 januari 2006.
De woning of het gebouw, vermeld in artikel 7.9.2/0/8 van dit besluit, ligt in het Vlaamse Gewest en voldoet voor de investeringen, vermeld in het eerste lid, 2° tot en met 4°, aan een van de volgende voorwaarden:
1° de woning of het gebouw is vóór 1 januari 2014 aangesloten op het elektriciteitsdistributienet;
2° de omgevingsvergunning voor stedenbouwkundige handelingen is meer dan vijf jaar geleden verleend, de woning of het gebouw voldoet aan de op haar van toepassing zijnde EPB-eisen of de administratieve geldboete voor het niet-voldoen aan de EPB-eisen zoals vermeld in artikel 13.4.6 van het Energiedecreet van 8 mei 2009 bedraagt minder dan 250 euro.
```

### flemish-energy-decree-2010-codex-2027-01-07 p-99c7033e1d61918d21fdaeac (context by lk-d88df858-7265-44d8-bf92-d9a2af248217)

```text
De verbouwlening kan, in de gevallen vermeld in artikel 7.9.2/0/8, 1°, 3°, 4° en 6°, niet worden toegekend als er al een verbouwlening loopt voor hetzelfde onroerend goed, of voor een gedeelte ervan.
Aan de vereniging van mede-eigenaars, vermeld in artikel 7.9.2/0/8, eerste lid, 8°, worden maximaal drie verbouwleningen toegekend, die tegelijkertijd kunnen lopen. Het totaalbedrag van alle toegekende verbouwleningen aan een vereniging van mede-eigenaars kan nooit hoger zijn dan 60.000 euro, vermeerderd met 40.000 euro per wooneenheid in het gebouw waarvoor de vereniging van mede-eigenaars verantwoordelijk is.
Met behoud van de toepassing van het eerste tot en met het vijfde lid kan voor de werkzaamheden, vermeld in artikel 5.189 van het Besluit Vlaamse Codex Wonen van 2021, alleen een verbouwlening worden toegekend als de volgende voorwaarden zijn vervuld:
1° de werkzaamheden, vermeld in artikel 5.189, §2, eerste lid, 1°, b), tot en met g), van het Besluit Vlaamse Codex Wonen van 2021, worden samen uitgevoerd met het werk, vermeld in artikel 5.189, §2, eerste lid, 1°, a), van het Besluit Vlaamse Codex Wonen van 2021, of de aanvrager kan aantonen dat de premiewoning al voldoet aan het niveau van isolatie, vermeld in artikel 6.4.1/1, eerste lid, 1°, van dit besluit;
2° de werkzaamheden, vermeld in artikel 5.189, §2, eerste lid, 2°, e) en f), van het Besluit Vlaamse Codex Wonen van 2021, worden samen uitgevoerd met de werkzaamheden, vermeld in artikel 5.189, §2, eerste lid, 2°, a), b), of c), van het Besluit Vlaamse Codex Wonen van 2021, of de aanvrager kan aantonen dat de buitenmuur waarop de werkzaamheden, vermeld in artikel 5.189, §2, eerste lid, 2°, e), tot en met g), van het Besluit Vlaamse Codex Wonen van 2021, betrekking hebben, voldoet aan het niveau van isolatie, vermeld in artikel 6.4.1/1, eerste lid, 2°, 3° of 4°, van dit besluit;
3° de werkzaamheden, vermeld in artikel 5.189, §2, eerste lid, 3°, c), van het Besluit Vlaamse Codex Wonen van 2021, worden samen uitgevoerd met de werkzaamheden, vermeld in artikel 5.189, §2, eerste lid, 3°, a), of d) van het Besluit Vlaamse Codex Wonen van 2021, of de aanvrager kan aantonen dat de lage ramen waarvoor de nieuwe borstwering of balustrade wordt geplaatst, voldoen aan het niveau van beglazing, vermeld in artikel 6.4.1/1, eerste lid, 6°, van dit besluit;
4° de werkzaamheden, vermeld in artikel 5.189, §2, eerste lid, 4°, d), van het Besluit Vlaamse Codex Wonen van 2021, worden samen uitgevoerd met de werkzaamheden, vermeld in artikel 5.189, §2, eerste lid, 4°, a), van het Besluit Vlaamse Codex Wonen van 2021, of de aanvrager kan aantonen dat de werkzaamheden, vermeld in artikel 5.189, §2, eerste lid, 4°, a), van het Besluit Vlaamse Codex Wonen van 2021, al zijn uitgevoerd volgens het niveau van isolatie, vermeld in artikel 6.4.1/1, eerste lid, 5°, van het dit besluit.
```

### flemish-housing-code-government-decree-2021 p-1459c0367d2506cff31218ce (cited by lk-d88df858-7265-44d8-bf92-d9a2af248217)

```text
c) sanitaire uitrusting: het vernieuwen van leidingen en afvoeren;
7° sanitaire toestellen:
a) de vernieuwing van de bestaande sanitaire toestellen of de plaatsing van maximaal één douche, één ligbad, twee wastafels en één wc, als die nog niet aanwezig zijn in de woning;
b) het plaatsen en vervangen van een regenwaterinstallatie;
8° binnenrenovatie:
a) de afbraak van binnenmuren en de vervanging door nieuwe muren, inclusief de dragende of steunende elementen in die muren, zoals kolommen, balken en lateien;
b) de afbraak en opbouw van draagkrachtige vloerelementen en dekvloeren tussen de woonverdiepingen;
c) de natte of droge bepleistering op de binnenmuren, de binnenkant van de buitenmuren met gips-, kalk- en leembepleistering, de onderkant van draagvloeren en de onderkant van de dakstructuren;
d) het plaatsen van vaste trappen in de woning zodat de verbinding tussen de verdiepingen veilig beloopbaar is, met inbegrip van het plaatsen van leuningen en borstweringen.
De werkzaamheden, vermeld in het eerste lid, 1° tot en met 6°, komen in aanmerking voor een tegemoetkoming volgens dit hoofdstuk.
De werkzaamheden, vermeld in het eerste lid, 1° tot en met 6°, komen in aanmerking voor een verbouwlening als vermeld in artikel 5.162/1, eerste lid, 2°.
Als de werkzaamheden, vermeld in het eerste lid, 3°, a) en b), niet vergunningsplichtig zijn of niet onderworpen zijn aan de meldingsplicht, vermeld in de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009, en het buitenschrijnwerk wordt geplaatst in een woonkamer, slaapkamer, studeerkamer, speelkamer of analoge ruimte wordt voldaan aan tenminste één van de volgende eisen:
1° aan de luchttoevoereisen vermeld in bijlage IX van het Energiebesluit van 19 november 2010, voor de woonkamers, slaapkamers, studeerkamers, speelkamers of analoge ruimten waarin het buitenschrijnwerk wordt geplaatst;
2° aan de minimale ventilatievoorzieningen, vermeld in deel IX.2 van bijlage 18/4 van het ministerieel besluit van 28 december 2018 houdende algemene bepalingen inzake de energieprestatieregelgeving, energieprestatiecertificaten en de certificering van aannemers en installateurs.
De minister bepaalt met welk bewijsstuk de aanvrager aantoont dat aan de eisen vermeld in het vierde lid is voldaan.
De minister kan nadere regels bepalen en technische vereisten vastleggen waaraan de werkzaamheden, vermeld in het eerste lid, moeten voldoen.
```

### flemish-housing-code-government-decree-2021 p-9bce90d1d83e76fdcab6ad29 (cited by lk-d88df858-7265-44d8-bf92-d9a2af248217)

```text
§3. De werkzaamheden, vermeld in paragraaf 2, eerste lid, 1°, b) tot en met g), komen alleen in aanmerking voor een tegemoetkoming conform dit hoofdstuk als:
1° ze samen worden uitgevoerd met de dakisolatie, vermeld in paragraaf 2, eerste lid 1°, a) en voor zover de werkzaamheden, vermeld in paragraaf 2, eerste lid, 1°, worden uitgevoerd aan hetzelfde constructieonderdeel van de premiewoning zodat dit constructieonderdeel voldoet aan het niveau van isolatie zoals vermeld in artikel 6.4.1/1, §1, eerste lid, 1° van het Energiebesluit van 19 november 2010;
2° ze samen worden uitgevoerd met de zoldervloerisolatie, vermeld in paragraaf 2, eerste lid, 1°, a), en voor zover de werkzaamheden, vermeld in paragraaf 2, eerste lid, 1°, b) tot en g), betrekking hebben op het constructieonderdeel dat de geïsoleerde zoldervloer die voldoet aan het niveau van isolatie zoals vermeld in artikel 6.4.1/1, §1, eerste lid, 1° van het Energiebesluit van 19 november 2010, omhult.
De werkzaamheden, vermeld in paragraaf 2, eerste lid, 2°, e) en f), komen alleen in aanmerking voor een tegemoetkoming conform dit hoofdstuk als ze samen worden uitgevoerd met de werkzaamheden, vermeld in paragraaf 2, eerste lid, 2°, a), b), of c).
De werkzaamheden, vermeld in paragraaf 2, eerste lid, 3°, c), komen alleen in aanmerking voor een tegemoetkoming volgens dit hoofdstuk als ze samen worden uitgevoerd met de werkzaamheden, vermeld in paragraaf 1, eerste lid, 3°, a) of d).
De werkzaamheden, vermeld in paragraaf 2, eerste lid, 4°, d), komen alleen in aanmerking voor een tegemoetkoming conform dit hoofdstuk als ze samen worden uitgevoerd met de werkzaamheden, vermeld in paragraaf 2, eerste lid, 4°, a).
```

### flemish-energy-decree-2010 p-a0e872d6c02bd59a51b7e71d (context by lk-d88df858-7265-44d8-bf92-d9a2af248217)

```text
De verbouwlening bedraagt maximaal:
1° één keer het factuurbedrag voor de investeringen, vermeld in artikel 5.189, § 2, eerste lid, 1° tot en met 6°, van het Besluit Vlaamse Codex Wonen van 2021, inclusief de toepasselijke btw;
2° één keer het factuurbedrag voor de investeringen, vermeld in artikel 7.9.2/0/12, eerste lid, 2° tot en met 5°, van dit besluit, inclusief de toepasselijke btw;
3° ...;
4° ...
Met behoud van de toepassing van het eerste lid mag het maximale bedrag dat bij een energiehuis kan worden geleend, gecumuleerd niet hoger zijn dan 60.000 euro per woning en niet lager dan 4000 euro per woning.
Het deel van de verbouwlening dat aangewend wordt door de individuele lener, vermeld in artikel 7.9.2/0/8, 2° en 5°, voor de financiering van werken aan de gemene delen in een gebouw waarvoor er een vereniging van mede-eigenaars opgericht is, mag in elk geval niet meer bedragen dan het bedrag dat is vermeld in de offertes, verminderd met de inzet uit het reservefonds van de vereniging van mede-eigenaars voor de voormelde werken, vermenigvuldigd naar rato van het aandeel in duizendsten in mede-eigendom. Als er geen vereniging van mede-eigenaars is, bedraagt het deel van de verbouwlening dat aangewend wordt door de individuele lener, vermeld in artikel 7.9.2/0/8, 2° en 5°, voor de financiering van werken aan de gemene delen in elk geval niet meer dan het bedrag dat is vermeld in de offertes vermenigvuldigd naar rato van het aandeel in duizendsten in mede-eigendom.
In de gevallen vermeld in artikel 7.9.2/0/8, 1° tot en met 5°, en met behoud van de toepassing van het derde lid kan de toegekende verbouwlening aangewend worden voor de financiering van werken aan de woning en voor de financiering van werken aan de gemene delen. In elk geval mag de verbouwlening gecumuleerd niet meer bedragen dan het bedrag, vermeld in het tweede lid.
In afwijking van het tweede lid is het bedrag van de lening aan een vereniging van mede-eigenaars niet hoger dan 60.000 euro vermeerderd met 25.000 euro per wooneenheid in het gebouw waarvoor de vereniging van mede-eigenaars verantwoordelijk is, en is het niet lager dan 5.000 euro. De voormelde regel is van toepassing per gebouw waarvoor de vereniging van mede-eigenaars verantwoordelijk is.
In afwijking van het eerste lid en met behoud van de toepassing van het tweede tot en met het vijfde lid, kan aan een particulier, een niet-commerciële instelling of een coöperatieve vennootschap waaraan een energielening als vermeld in artikel 7.9.2, is toegekend, een verbouwlening worden toegestaan voor hetzelfde onroerend goed, of een gedeelte ervan, op voorwaarde dat het maximale leningsbedrag wordt verminderd met het bedrag van de eerder toegekende energielening.
```

### flemish-housing-code-government-decree-2021 p-935d6ecb506116c88a83fd09 (context by lk-d88df858-7265-44d8-bf92-d9a2af248217)

```text
§4. De werkzaamheden moeten worden uitgevoerd conform de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009 en het Energiedecreet van 8 mei 2009. Het agentschap kan een onderzoek ter plaatse instellen om na te gaan of de werken voldoen aan de voorwaarden en effectief zijn uitgevoerd.
```

### mvp-contractor-information-sheet p-e4c3a4f87020307858e646a3 (context by lk-d88df858-7265-44d8-bf92-d9a2af248217)

```text
INFORMATIEBLAD AANNEMERS Mijn VerbouwPremie (MVP)
offertes, facturen en attesten Mijn VerbouwLening (MVL)
WAARVOOR DIENT DIT INFORMATIEBLAD?
Doel
Wanneer een klant van u een aanvraag indient voor Mijn VerbouwLening (MVL)/Mijn VerbouwPremie (MVP), moet hij
stavingsstukken voorleggen om zijn aanvraag te ondersteunen. Dit informatieblad maakt u wegwijs in de
stavingsstukken die u als aannemer moet bezorgen, zoals de offertes, facturen en technische attesten.
Goede praktijken
• In elke categorie van werken gelden een aantal voorwaarden om aanspraak te kunnen maken op MVL/MVP. Denk
maar aan de Rd-waarde van dakisolatie, de Ug-waarde van beglazing, de energie-efficiëntie van een warmtepomp,
enz. Informeer uw klanten goed over deze voorwaarden.
• Voeg zoveel mogelijk details aan uw offertes en facturen toe. Hoe meer details, hoe sneller de aanvraag van uw
klant behandeld kan worden.
• Als u meerdere categorieën van werken (zoals bepaald bij MVL en MVP) in eenzelfde offerte of factuur opneemt, is
het belangrijk dat u de kosten duidelijk opsplitst.
Meer informatie
Op deze webpagina’s vindt u steeds de recentste informatie:
• Mijn VerbouwLening: https://www.vlaanderen.be/lenen-voor-een-woning/mijn-verbouwlening
• Mijn VerbouwPremie: https://www.vlaanderen.be/premies-voor-renovatie/mijn-verbouwpremie
• Vind het energiehuis van uw werf: https://mijnenergiehuis.be/#energyhous-map-section
```

### mvp-contractor-information-sheet p-e9aeaad294d0285faeac63b4 (cited by lk-d88df858-7265-44d8-bf92-d9a2af248217)

```text
OFFERTES
Waarvoor dienen de offertes?
Offertes zijn nodig om
• een Mijn VerbouwLening aan te vragen
• een aanvraag Mijn VerbouwPremie te ondersteunen als de facturen niet voldoende gedetailleerd zijn.
Welke informatie moet verplicht op de offerte staan?
• uw adres- en bedrijfsgegevens en btw-nummer
• offertenummer en -datum
• werfadres en (contact)gegevens van uw klant(en)
• prijzen excl. en incl. btw
• de technische en energetische eigenschappen van de te gebruiken materialen (bv. isolatie) en/of van het te plaatsen
toestel.1
• de oppervlakte(n) van de te renoveren constructies (bij dak, buitenmuur, vloer, ramen en deuren)
Aandachtspunten
• Vermeld zoveel mogelijk details op de offerte.
• Betreft de offerte meerdere categorieën van werken, splits de kosten dan op per categorie van werken.
• Splits (in de mate van het mogelijke) voor elke categorie van werken de informatie, inclusief de kostprijs, op volgens
de deelwerken die uitgevoerd zullen worden.2 Splits de kostprijs voor isolatie/beglazing/(asbestverwijdering) en
andere renovatiewerken op.
• Mogelijke kosten die ook in aanmerking komen en apart te vermelden zijn:
```

### flemish-energy-decree-2010 p-f04ab4c63b1255d2da98e5bb (context by lk-d88df858-7265-44d8-bf92-d9a2af248217)

```text
2° de minimale ventilatievoorzieningen, vermeld in deel IX.2 van bijlage 18/4 van het ministerieel besluit van 28 december 2018 houdende algemene bepalingen inzake de energieprestatieregelgeving, energieprestatiecertificaten, de certificering van aannemers en installateurs en de renovatieverplichting.
De minister kan nadere regels bepalen en technische vereisten vastleggen waaraan de werkzaamheden, de producten en de gebouwschildelen, vermeld in het eerste, vijfde en zesde lid, of de uitvoerders van de werkzaamheden, respectievelijk de plaatsers van die werkzaamheden en producten moeten voldoen om in aanmerking te komen voor de premies, vermeld in het eerste lid, 1° tot en met 6°. De minister kan nadere regels bepalen en technische vereisten vastleggen waaraan de werkzaamheden, producten en installaties, of de uitvoerders respectievelijk plaatsers van de werkzaamheden, producten en installaties moeten voldoen om in aanmerking te komen voor de verhoogde premies, vermeld in het vijfde en zesde lid. De minister kan nadere regels bepalen voor de wijze waarop de asbestverwijdering kan worden aangetoond en kan de verhoogde isolatiepremies, vermeld in het vijfde lid, koppelen aan het onderzoek van de haalbaarheid van een zonnedak. De minister kan bepalen welke investeringskosten in aanmerking komen voor de premies, vermeld in het eerste lid.
De minister bepaalt met welk bewijsstuk de aanvrager aantoont dat voldaan is aan de eisen, vermeld in het achtste lid.
```

### flemish-housing-code-government-decree-2021 p-c55b9d9fcc004167f51b3c87 (context by lk-d88df858-7265-44d8-bf92-d9a2af248217)

```text
§2. De kosten en lasten voor de verhuurder zijn de kosten en lasten die verbonden zijn aan de eigendom van de woning, zoals:
1° de kosten die verbonden zijn aan de berekening en opvolging van de maandelijkse voorafbetalingen en de jaarlijkse afrekening van de kosten en lasten, vermeld in artikel 1, §1;
2° de kosten die verbonden zijn aan:
a) de aanleg van groenruimten;
b) grote onderhoudswerken in de gemeenschappelijke delen en groenruimten, zoals het volledig (her)schilderen van de gemeenschappelijke delen en traphallen;
c) de aankoop, de installatie, het herstel en het groot onderhoud van liften, centraleverwarmingsinstallaties, ventilatiesystemen, regenwaterinstallaties, warmwatertoestellen, zonne-energiesystemen, zonneweersystemen en branddetectie-, brandbestrijdings- en beveiligingssystemen;
3° de belastingen, heffingen en retributies die verbonden zijn aan het bezit van de woning.
Art. 2. Als de verhuurder een onderhoudscontract heeft gesloten, kan het gedeelte van de kosten dat ten laste is van de huurder, aan hem worden doorgerekend.
Art. 3. De kosten en lasten die aan de huurder aangerekend worden, moeten overeenstemmen met de reële uitgaven van de verhuurder en worden aangerekend op basis van bewijskrachtige documenten.
Art. 4. Als de verhuurder de kosten of lasten, vermeld in artikel 1, §1, moet verdelen onder verschillende huurders, doet hij dat op de volgende wijze:
1° voor de kosten, vermeld in artikel 1, §1, 1°, wordt het verbruik per woningcomplex of per kostenplaats, als er individuele tellers per woning zijn, bepaald aan de hand van de tellerstand. De kosten van de huur, het onderhoud en het gebruik van de tellers worden gelijk verdeeld over de woningen. Als er alleen een collectieve teller met individuele meettoestellen in de woningen staat, worden de kosten van de huur, het onderhoud en het gebruik van de tellers verdeeld op basis van de opname van de individuele meterstand of op basis van de verdeelsleutel die wordt aanbevolen door de firma die de meters heeft geïnstalleerd. De kostprijs van de huur, het onderhoud en de opname van de meettoestellen wordt gelijk verdeeld over het aantal woningen, alsook eventuele andere vaste kosten. Als er een collectieve teller staat zonder individuele meettoestellen van water, worden de kosten verdeeld volgens het aantal bewoners per woning. Het verbruik van gas, stookolie, elektriciteit en andere energie wordt gelijk of proportioneel verdeeld op basis van de oppervlakte van de woningen, naargelang de beslissing van de verhuurder;
2° de kosten, vermeld in artikel 1, §1, 2°, worden per woningcomplex gelijk verdeeld over het aantal woningen. Als er alleen een collectieve teller staat zonder individuele meettoestellen en het verbruik van de gemene delen niet kan worden vastgesteld, worden de totale verbruikskosten per woningcomplex verdeeld overeenkomstig de werkwijze, vermeld in 1°;
3° de kosten, vermeld in artikel 1, §1, 3° en 4°, worden gelijk verdeeld over het aantal woningen waarvoor ze zijn gemaakt;
4° als de omniumbrandverzekering, vermeld in artikel 1, §1, 5°, betrekking heeft op verschillende woningen, verdeelt de verhuurder de kostprijs van de premie van de afstand van verhaal en de uitbreiding van het verhaal van derden gelijk over het aantal woningen, of volgens de sleutel die de verzekeraar aanbeveelt;
5° de kosten, vermeld in artikel 1, §1, 6°, worden gelijk verdeeld onder de huurders die van de antenne gebruikmaken;
6° als de kosten, vermeld in artikel 1, §1, 7° en 8°, samenhangen met de kosten, vermeld in artikel 1, §1, 1°, worden ze per woningcomplex verdeeld conform de verdeling van de desbetreffende verbruikspost. In de andere gevallen worden ze op basis van het aantal bewoners of de oppervlakte van de woningen gelijk of proportioneel verdeeld over het aantal woningen waarvoor de kosten zijn gemaakt, naargelang de beslissing van de verhuurder.
```

### flemish-housing-code-government-decree-2021 p-1dead1df2975673193cba4d0 (cited by lk-d88df858-7265-44d8-bf92-d9a2af248217)

```text
De tegemoetkoming conform dit hoofdstuk is afhankelijk van het inkomen van de bewoner en de gehuwde of wettelijk samenwonende partner die mee de premiewoning bewoont.
De volgende inkomenscategorieën zijn van toepassing:
1° inkomenscategorie 1: het inkomen bedraagt meer dan:
a) 53.880 euro voor een alleenstaande;
b) 76.980 euro voor een alleenstaande met één persoon ten laste, te verhogen met 4.320 euro per persoon ten laste vanaf de tweede persoon ten laste;
c) 76.980 euro voor andere personen, te verhogen met 4.320 euro per persoon ten laste;
2° inkomenscategorie 2: het inkomen bedraagt niet meer dan:
a) 53.880 euro voor een alleenstaande;
b) 76.980 euro voor een alleenstaande met één persoon ten laste, te verhogen met 4.320 euro per persoon ten laste vanaf de tweede persoon ten laste;
c) 76.980 euro voor andere personen, te verhogen met 4.320 euro per persoon ten laste;
3° inkomenscategorie 3: het inkomen bedraagt niet meer dan:
a) 42.340 euro voor een alleenstaande;
b) 59.270 euro voor een alleenstaande met één persoon ten laste, te verhogen met 4.320 euro per persoon ten laste vanaf de tweede persoon ten laste;
c) 59.270 euro voor andere personen, te verhogen met 4.320 euro per persoon ten laste;
4° inkomenscategorie 4: het inkomen bedraagt niet meer dan:
a) 24.230 euro voor een alleenstaande;
b) 36.340 euro voor een alleenstaande met één persoon ten laste, te verhogen met 4.320 euro per persoon ten laste vanaf de tweede persoon ten laste;
c) 36.340 euro voor andere personen, te verhogen met 4.320 euro per persoon ten laste.
Alleen aanvragers waarvan het inkomen voldoet aan de voorwaarden van inkomenscategorie 3 en 4, vermeld in het tweede lid, komen in aanmerking voor een tegemoetkoming conform dit hoofdstuk.
De bewoner die niet voldoet aan de voorwaarden, vermeld in artikel 5.188, wordt ingedeeld in inkomenscategorie 1 als vermeld in het tweede lid.
```

### flemish-housing-code-government-decree-2021 p-ea8475f82e7225f793621610 (context by lk-d88df858-7265-44d8-bf92-d9a2af248217)

```text
De bedragen vermeld in het tweede lid, worden gekoppeld aan het gezondheidsindexcijfer 132,96 van oktober 2024 (basisjaar 2013). Ze worden jaarlijks op 1 januari aangepast aan het gezondheidsindexcijfer van de maand oktober die voorafgaat aan de aanpassing en afgerond naar het hogere tiental.
In het vijfde lid wordt verstaan onder gezondheidsindexcijfer: het prijsindexcijfer dat berekend wordt voor de toepassing van artikel 2 van het koninklijk besluit van 24 december 1993 ter uitvoering van de wet van 6 januari 1989 tot vrijwaring van 's lands concurrentievermogen, bekrachtigd bij de wet van 30 maart 1994 houdende sociale bepalingen.
```

### flemish-housing-code-government-decree-2021 p-e1129a990aaf95c3582fc549 (context by lk-d88df858-7265-44d8-bf92-d9a2af248217)

```text
§2. De tegemoetkoming wordt berekend per categorie van werkzaamheden, vermeld in artikel 5.189, § 2, eerste lid, 1° tot en met 6°, op basis van het in aanmerking te nemen investeringsbedrag, vermeld in artikel 5.189, § 6.
```

### flemish-housing-code-government-decree-2021 p-b0fc5d43d00c7b7d45d39a2e (cited by lk-d88df858-7265-44d8-bf92-d9a2af248217)

```text
§3. Voor de werkzaamheden, vermeld in artikel 5.189, § 2, eerste lid, 1° tot en met 6°, wordt het bedrag van de tegemoetkoming naargelang het geval vastgesteld op 50% of 35% van het in aanmerking te nemen investeringsbedrag, vermeld in artikel 5.189, § 6.
Het percentage, vermeld in het eerste lid, bedraagt:
1° 50% voor de verhuurder;
2° 50% voor de bewoner die voldoet aan de inkomensgrenzen van inkomenscategorie 4, vermeld in artikel 5.187, tweede lid, 4°;
3° 35% voor de bewoner die voldoet aan de inkomensgrenzen van inkomenscategorie 3, vermeld in artikel 5.187, tweede lid, 3°.
§3/1. In afwijking van paragraaf 2 en 3 bedraagt de tegemoetkoming voor de werkzaamheden vermeld in artikel 5.189, §2, eerste lid, 3°, d), 64 euro/m² , begrensd op 50% van het in aanmerking te nemen investeringsbedrag, vermeld in artikel 5.189, §6, voor de verhuurder en voor de bewoner, vermeld in paragraaf 3, tweede lid, 2°, en begrensd op 35% voor de bewoner, vermeld in paragraaf 3, tweede lid, 3°.
Als de aanvraag van de tegemoetkoming naast de werkzaamheden vermeld in artikel 5.189, §2, eerste lid, 3°, d), ook andere werkzaamheden vermeld in artikel 5.189, §2, eerste lid, 3°, bevat, wordt de tegemoetkoming voor de categorie van werkzaamheden, vermeld in artikel 5.189, §2, eerste lid, 3°, begrensd op 50% van het in aanmerking te nemen investeringsbedrag, vermeld in artikel 5.189, §6, tweede lid, 3°, voor de verhuurder en de bewoner, vermeld in paragraaf 3, tweede lid, 2° en op 35% voor de bewoner, vermeld in paragraaf 3, tweede lid, 3°.
```

### flemish-housing-code-government-decree-2021 p-cdfec301d5909e7120e3380a (context by lk-d88df858-7265-44d8-bf92-d9a2af248217)

```text
§4. ...
```

### flemish-housing-code-government-decree-2021 p-3010681a894f7d09f07470be (context by lk-d88df858-7265-44d8-bf92-d9a2af248217)

```text
Bouwtechnische en conceptuele richtlijnen voor de realisatie en instandhouding van sociale woningen en voor de infrastructuuraanleg voor sociale woonprojecten als vermeld in artikel 4.3
```

### flemish-housing-code-government-decree-2021 p-0022a405b68319ea46e11655 (cited by lk-d88df858-7265-44d8-bf92-d9a2af248217)

```text
In dit hoofdstuk wordt verstaan onder:
1° aanvraagdatum: de datum van de digitale indiening van het aanvraagformulier bij het unieke loket;
2° aanvrager:
a) de particulier, houder van het zakelijk recht van de premiewoning, die de aanvraag indient in naam van de bewoner;
b) de verhuurder, vermeld in punt 8° ;
3° bewoner: de particulier, houder van het zakelijk recht over de premiewoning, die de premiewoning op de aanvraagdatum volgens het bevolkingsregister als hoofdverblijfplaats bewoont;
4° gemeenschappelijke delen: de delen van een appartementsgebouw die niet tot het privatieve gedeelte van de premiewoning behoren;
5° het unieke loket: het unieke loket dat is opgericht bij het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021;
6° inkomen: de som van de volgende inkomsten die ontvangen zijn in het jaar waarop het laatst beschikbare aanslagbiljet betrekking heeft:
a) het gezamenlijk belastbaar inkomen en de afzonderlijke belastbare inkomsten;
b) het leefloon;
c) de inkomensvervangende tegemoetkoming aan personen met een handicap;
d) de beroepsinkomsten uit het buitenland die van belasting vrijgesteld zijn, of de beroepsinkomsten die verworven zijn bij een Europese of internationale instelling en die van belasting vrijgesteld zijn;
7° persoon ten laste:
a) het kind dat bij de bewoner gedomicilieerd is en dat minderjarig is of dat recht geeft op gezinsbijslagen;
b) het kind van de bewoner dat niet gedomicilieerd is bij de bewoner, maar op regelmatige basis bij de bewoner verblijft en dat minderjarig is of dat recht geeft op gezinsbijslagen;
c) de persoon die beschouwd wordt als ernstig gehandicapt, of die beschouwd werd als ernstig gehandicapt op het ogenblik van oppensioenstelling;
8° verhuurder: de meerderjarige particulier of vennootschap die de premiewoning op de aanvraagdatum voor de duur van minstens negen jaar verhuurt aan een woonmaatschappij met het oog op de onderverhuring ervan.
Voor de bepaling van het gezamenlijk belastbaar inkomen, vermeld in het eerste lid, 6°, wordt rekening gehouden met de reële eigen beroepsinkomsten.
Om als persoon ten laste als vermeld in het eerste lid, 7°, c), te worden beschouwd, gelden dezelfde voorwaarden als de voorwaarden die bepaald zijn ter uitvoering van artikel 6.1, eerste lid, 4°, c).
```

### flemish-housing-code-government-decree-2021 p-6adef4ee871791f69adbffe5 (context by lk-d88df858-7265-44d8-bf92-d9a2af248217)

```text
Als een persoon ten laste als vermeld in het eerste lid, 7°, a) of b), ook een persoon ten laste is als vermeld in het eerste lid, 7°, c), telt die persoon voor twee personen ten laste.
```

### flemish-energy-decree-2010 p-4577b1a19432b7e0c57f1fbb (context by lk-d88df858-7265-44d8-bf92-d9a2af248217)

```text
§1. Bij woongebouwen in gedwongen mede-eigendom waarvoor een vereniging van mede-eigenaars is opgericht komen de premies, vermeld in artikel 6.4.1/1/2, artikel 6.4.1/1/5 en artikel 6.4.1/1/6, toe aan:
1° de vereniging van mede-eigenaars, voor werkzaamheden aan gemeenschappelijke delen, waarbij de in artikel 6.4.1/1/2 vermelde maximumpremies per wooneenheid of niet-residentiële eenheid vermenigvuldigd worden met het aantal wooneenheden en niet-residentiële eenheden;
2° de individuele investeerder, voor werkzaamheden aan privatieve delen.
In afwijking van het eerste lid, 2°, kan de vereniging van mede-eigenaars in geval van een gezamenlijke investering, een gezamenlijke factuur en het schriftelijke akkoord van alle individuele investeerders, in hun naam en voor hun rekening, de premie-aanvraag indienen.
```

### flemish-energy-decree-2010 p-2a6a4f4d9a382749bbaf7847 (cited by lk-d88df858-7265-44d8-bf92-d9a2af248217)

```text
§2. Voor appartementsgebouwen waarvoor een vereniging van mede-eigenaars is opgericht, komen de premies, vermeld in artikel 6.4.1/1 en artikel 6.4.1/1/1, toe aan:
1° de vereniging van mede-eigenaars, voor werkzaamheden aan gemeenschappelijke delen, waarbij de in artikel 6.4.1/1/1 vermelde maximumpremies per wooneenheid of niet-residentiële eenheid vermenigvuldigd worden met het aantal wooneenheden en niet-residentiële eenheden;
2° de individuele investeerder, voor werkzaamheden aan privatieve delen.
De premies voor werkzaamheden aan de gemeenschappelijke delen, vermeld in het eerste lid, 1°, worden aangevraagd door de vereniging van mede-eigenaars conform de aanvraagprocedure, vermeld in artikel 5.191, §5, en artikel 5.193 van het Besluit Vlaamse Codex Wonen van 2021. In afwijking van artikel 6.4.1/1, §1, eerste en tweede lid, zijn bij premieaanvragen die vanaf 1 juli 2025 zijn ingediend voor investeringen in de gemeenschappelijke delen in woongebouwen de premies, vermeld in artikel 6.4.1/1, §2, en artikel 6.4.1/1/1, tweede lid, van toepassing. In afwijking van artikel 6.4.1/1 en 6.4.1/1/1 worden die premies echter telkens begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw en is er geen begrenzing tot een maximaal aantal m2 die voor de premie in aanmerking komen.
De premies voor werkzaamheden aan de gemeenschappelijke delen, vermeld in het eerste lid, 1°, worden aangevraagd door de vereniging van mede-eigenaars conform de aanvraagprocedure, vermeld in artikel 5.191, §5, en artikel 5.193 van het Besluit Vlaamse Codex Wonen van 2021. In afwijking van het tweede lid en van artikel 6.4.1/1, §1, eerste en tweede lid, en artikel 6.4.1/1/1, is de volgende regeling van toepassing:
1° bij premieaanvragen die vanaf 1 maart 2026 zijn ingediend voor investeringen in de gemeenschappelijke delen in woongebouwen zijn de premies, vermeld in artikel 6.4.1/1, §2, die tot en met 28 februari 2026 kunnen worden ingediend, van toepassing. In afwijking van artikel 6.4.1/1 worden die premies echter begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw en is er geen begrenzing tot een maximaal aantal m2 die voor de premie in aanmerking komen.
2° bij premieaanvragen die vanaf 1 maart 2026 zijn ingediend voor investeringen in de gemeenschappelijke delen in woongebouwen zijn de premies, vermeld in artikel 6.4.1/1/1, tweede lid, die vanaf 1 maart 2026 tot en met 21 december 2027 kunnen worden ingediend, van toepassing. In afwijking van artikel 6.4.1/1/1 worden die premies echter begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw en is er geen begrenzing tot een maximaal aantal m2 die voor de premie in aanmerking komen.
De premies voor werkzaamheden aan de privatieve delen, vermeld in het eerste lid, 2°, moeten worden aangevraagd door de individuele investeerder per appartement.
Indien er geen vereniging van mede-eigenaars is opgericht voor het appartementsgebouw, worden de premies, vermeld in het eerste lid, aangevraagd door één individuele investeerder, met het schriftelijk akkoord van alle eigenaars van dat woongebouw conform artikel 5.191, §5, tweede lid van het Besluit Vlaamse Codex Wonen van 2021. De premie wordt in haar geheel uitbetaald aan deze aanvrager.
```

### flemish-energy-decree-2010 p-88d80fe10190fb0e8ebef65d (context by lk-d88df858-7265-44d8-bf92-d9a2af248217)

```text
...
```

### flemish-energy-decree-2010 p-d7afa8c9e794645a045f69bf (cited by lk-d88df858-7265-44d8-bf92-d9a2af248217)

```text
De verbouwlening kan uiterlijk tot en met 31 juli 2032 worden aangevraagd.
In afwijking van het eerste lid kunnen vanaf 1 augustus 2032 verbouwleningen van maximaal 15.000 euro en minimaal 1250 euro met een looptijd van ten hoogste honderdtwintig maanden aangevraagd worden door:
1° particulieren die behoren tot de prioritaire doelgroep van de verbouwlening;
2° particulieren, niet-commerciële instellingen en coöperatieve vennootschappen die de woning verhuren aan een woonmaatschappij conform de voorwaarden, vermeld in artikel 5.162/1 van het Besluit Vlaamse Codex Wonen van 2021;
3° niet-commerciële instellingen en coöperatieve vennootschappen voor de gebouwen waarop ze een zakelijk recht gevestigd hebben en die bestemd zijn voor eigen gebruik;
4° de verenigingen van mede-eigenaars, voor de gemene delen van de gebouwen waarvoor ze verantwoordelijk zijn.
In afwijking van het tweede lid mag het bedrag van de lening aan een vereniging van mede-eigenaars niet lager dan 1250 euro en niet hoger dan 15.000 euro zijn, vermeerderd met 7.500 euro per wooneenheid in het gebouw waarvoor de vereniging van mede-eigenaars verantwoordelijk is. De voormelde regel is van toepassing per gebouw waarvoor de vereniging van mede-eigenaars verantwoordelijk is.
```

### flemish-energy-decree-2010 p-9618b334e0927385f9876041 (context by lk-d88df858-7265-44d8-bf92-d9a2af248217)

```text
De verbouwlening wordt toegekend op basis van offertes of meetstaten die de lener aan het energiehuis voorlegt op moment van de aanvraag van de lening.
In afwijking van het tweede lid, wordt, als er voor het gebouw waar de werken worden uitgevoerd, een vereniging van mede-eigenaars is opgericht, de verbouwlening aan de individuele leners, vermeld in artikel 7.9.2/0/8, eerste lid, 2° en 5°, toegekend op basis van offertes of meetstaten, zoals opgenomen in het verslag van de algemene vergadering van de vereniging van mede-eigenaars, die de financiering van de werken aan de gemene delen staven. Als er geen vereniging van mede-eigenaars is, wordt de verbouwlening toegekend op basis van offertes of meetstaten die door de lener aan het energiehuis voorlegt op moment van de aanvraag van de lening.
De offertes en meetstaten, vermeld in het eerste en het tweede lid, dateren, voor de particulieren, niet-commerciële instellingen en coöperatieve vennootschappen, vermeld in artikel 7.9.2/0/8, eerste lid, 1°, 2°, 3°, 4°, 5°, 6° en 7°, van maximaal zes maanden voor de indiening van de aanvraag van de verbouwlening en voor de vereniging van mede-eigenaars, vermeld in artikel 7.9.2/0/8, eerste lid, 8°, van maximaal twaalf maanden voor de indiening van de aanvraag van de verbouwlening. De verbouwlening kan maximaal één keer op basis van dezelfde offerte of meetstaat worden toegekend.
De verbouwlening kan in maximaal drie verschillende schijven worden aangevraagd.
```

### flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26 p-68bbcc3e8af818211a685ced (context by lk-d88df858-7265-44d8-bf92-d9a2af248217)

```text
8) een verklaring van overeenkomstigheid waaruit blijkt dat is voldaan aan de STS, vermeld in 2°, h);
9) een verklaring dat de ingediende facturen enkel betrekking hebben op isolatie van een spouwmuur waarin nog geen isolatie aanwezig was;
10) een verklaring dat de ingediende facturen enkel betrekking hebben op isolatie van direct of indirect verwarmde ruimtes;
11) als de spouwmuurisolatie werd aangebracht in een ander gebouw dan een premiewoning, woongebouw, collectief woongebouw of een nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw: een grondplan van het gebouw waar de isolatie werd aangebracht, met aanduiding van de betrokken oppervlaktes;
3° wat betreft de nieuw geplaatste isolatie aan de buitenkant van een buitenmuur, vermeld in artikel 6.4.1/1, § 1, eerste lid, 3°, en in artikel 6.4.1/5, eerste lid, 3°, van het Energiebesluit van 19 november 2010:
a) de Rd-waarde van een bestaande isolatielaag en van de afwerkingslaag mag niet mee worden verrekend om aan de minimumeis te komen;
b) de lambdawaarden die gebruikt worden voor de berekening van de Rd-waarde worden bepaald volgens de richtlijnen van NBN B 62-002 of ETA (Europese Technische Goedkeuring) of komen voor op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
c) de premie wordt berekend op basis van de buitenmuuroppervlakte die met het nieuw aangekochte isolatiemateriaal werd geïsoleerd en kan nooit het aantal vierkante meter aangekocht isolatiemateriaal overschrijden;
d) alleen isolatie van ruimtes die na het aanbrengen van de isolatie direct of indirect verwarmd zijn, komt in aanmerking;
e) het isoleren van gemeenschappelijke muren, in het geval van een halfopen of gesloten bebouwing, komt niet in aanmerking;
f) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken, vermeld in artikel 3, tweede lid, 7°, van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021, bevatten samen minstens:
1) de datum waarop de werken werden uitgevoerd;
2) de soort, het merk en het type van het isolatiemateriaal;
3) de kostprijs van het materiaal en de plaatsing;
4) het aantal vierkante meter isolatiemateriaal;
5) de dikte van het geplaatste isolatiemateriaal;
6) de Rd-waarde van het geplaatste isolatiemateriaal;
7) een verklaring dat de Rd-waarde van een bestaande isolatielaag en van de afwerkingslaag niet is mee verrekend;
8) een verklaring dat de lambdawaarden die gebruikt werden voor de berekening van de Rd-waarde werden bepaald volgens de richtlijnen van NBN B 62-002 of ETA (Europese Technische Goedkeuring) of voorkomen op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
9) een verklaring dat de ingediende facturen enkel betrekking hebben op isolatie van direct of indirect verwarmde ruimtes;
```

